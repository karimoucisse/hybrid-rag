from unicodedata import name

from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
import json
from app.rag import stream_answer
from app.schemas import UserQuestion
from app.retriever import get_documents_name, get_bm25_retriever
from app.vector_store import get_vector_store
app = FastAPI()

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
