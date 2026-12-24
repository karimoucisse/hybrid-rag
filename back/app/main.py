from fastapi import FastAPI
from fastapi.responses import StreamingResponse
import json
from app.rag import stream_answer
from app.schemas import UserQuestion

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

