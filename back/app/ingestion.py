from collections.abc import Callable
import logging
from pathlib import Path

from fastapi import UploadFile
from pypdf import PdfReader
from langchain_core.document_loaders import BaseLoader
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.vector_store import get_vector_store
from app.config import get_settings
from app.retriever import get_bm25_retriever

import hashlib

def chunk_id(chunk: Document) -> str:
        key = f"{chunk.metadata['source']}|{chunk.metadata['page']}|{chunk.page_content}"
        return hashlib.sha256(key.encode()).hexdigest()


def chunk_upload(file: UploadFile) -> list[Document]:
	logging.info(f"Loading file: {file.filename}")
	settings = get_settings()
	name = Path(file.filename or "").name
	if name.lower().endswith(".pdf"):
		texts = [page.extract_text() for page in PdfReader(file.file).pages]
	else:
		texts = [file.file.read().decode("utf-8")]
	splitter = RecursiveCharacterTextSplitter(
			chunk_size=settings.chunk_size, chunk_overlap=settings.chunk_overlap
		)
	metadatas = [{"source": name, "page": i} for i in range(len(texts))]
	return splitter.create_documents(texts, metadatas=metadatas)

def ingest_file(file: UploadFile) -> list[Document]:
	chunks = chunk_upload(file)
	if not chunks:
			return []

	vector_store = get_vector_store()
	source = chunks[0].metadata["source"]
	by_id = {chunk_id(c): c for c in chunks}
	existing = set(vector_store.get(where={"source": source}, include=[])["ids"])

	new_ids = [i for i in by_id if i not in existing]
	if new_ids:
			vector_store.add_documents([by_id[i] for i in new_ids], ids=new_ids)

	stale_ids = list(existing - by_id.keys())
	if stale_ids:
			vector_store.delete(ids=stale_ids)

	get_bm25_retriever.cache_clear()
	return chunks
