from app.config import get_settings
from langchain_community.retrievers import BM25Retriever
from langchain_core.documents import Document
from app.ingestion import ingest_file, chunk_docs
from app.schemas import UserQuestion
from app.vector_store import get_vector_store
from langchain_classic.retrievers import EnsembleRetriever

import re
import unicodedata


def tokenize(text: str) -> list[str]:
    text = unicodedata.normalize("NFKD", text.lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.findall(r"\w+(?:-\w+)*", text)

def bm25_retriever(query: str) -> BM25Retriever:
	settings = get_settings()
	vector_store = get_vector_store()
	datas = vector_store.get(include=["documents", "metadatas"])
	docs = [Document(page_content=text) for text in datas["documents"]]
	k = settings.k_retriever
	return  BM25Retriever.from_documents(docs, preprocess_func=tokenize, k=k)
	# return retriever.invoke(query)



def vector_retriever(query: str) -> list[Document]:
	settings = get_settings()
	vector_store = get_vector_store()
	k = settings.k_retriever
	return vector_store.as_retriever(search_kwargs={"k": k})
	# chunks = vector_store.similarity_search(query, k=settings.k_retriever)
	# return chunks

def get_relevant_chunks(query: str) -> EnsembleRetriever:
	settings = get_settings()
	vector_store = get_vector_store()
	k = settings.k_retriever
	data = vector_store.get(include=["documents", "metadatas"])
	docs = [
        Document(page_content=text, metadata=meta or {})
        for text, meta in zip(data["documents"], data["metadatas"])
    ]
	bm25 = BM25Retriever.from_documents(docs, preprocess_func=tokenize, k=k)
	dense = vector_store.as_retriever(search_kwargs={"k": k})
	return EnsembleRetriever(retrievers=[bm25, dense], weights=[0.5, 0.5])



query = "Quand est ce que la première guerre mondiale a commencé ?"
test = get_relevant_chunks(query)
print(test[0])
# vector_retriever(query)
