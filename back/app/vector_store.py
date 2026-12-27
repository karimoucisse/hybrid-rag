from langchain_chroma import Chroma
from langchain_ollama import OllamaEmbeddings
from langchain_openai import OpenAIEmbeddings
from app.config import get_settings


def get_vector_store() -> Chroma:
	s = get_settings()
	embeddings = OpenAIEmbeddings(model=s.embedding_model, api_key=s.openai_api_key)
	vector_store = Chroma(
		collection_name=s.vector_store_name,
		embedding_function=embeddings,
		persist_directory=s.vector_store_path,
	)
	return vector_store
