import logging
from unicodedata import name

from fastapi import FastAPI, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
import json
from app.rag import stream_answer
from app.schemas import UserQuestion
from app.retriever import get_documents_name, get_bm25_retriever
from app.ingestion import ingest_file
from app.vector_store import get_vector_store
from app.config import get_settings
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = get_settings().cors_origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat/stream")
def chat_stream(query: UserQuestion):
	return StreamingResponse(
		stream_answer(query),
		media_type="text/event-stream",
		headers={
			"Cache-Control": "no-cache",
			"X-Accel-Buffering": "no",
		},
	)

@app.post("/uploadfile")
def upload_file(file: UploadFile):
	if not (file.filename or "").lower().endswith((".pdf", ".txt")):
		raise HTTPException(status_code=415, detail="Unsupported file type")
	try:
		chunks = ingest_file(file)
		logging.info(f"File {file.filename} uploaded successfully with {len(chunks)} chunks.")
	except Exception as e:
		logging.error(f"Error uploading file {file.filename}: {e}")
		raise HTTPException(status_code=422, detail="This file could not be read.") from e
	if not chunks:
		raise HTTPException(status_code=422, detail="No text found in this file.")
	return {"message": f"File {file.filename} uploaded successfully.", "chunks": len(chunks), "name": file.filename}

@app.get("/documents")
def get_documents():
	documents = get_documents_name()
	return {"documents": documents}


@app.delete("/documents")
def delete_documents(name: str):
	vector_store = get_vector_store()
	try:
		vector_store._collection.delete(where={"source": {"$eq": name}})
		get_bm25_retriever.cache_clear()  # Clear the cache to ensure the retriever is updated after deletion
	except Exception as e:
		raise HTTPException(status_code=500, detail=f"Error deleting documents: {e}")
	return {"message": f"Documents {name} deleted successfully."}
# POST document
# GET document
# DELETE document

