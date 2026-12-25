from app.config import get_settings
from langchain_community.retrievers import BM25Retriever
from langchain_core.documents import Document
from app.schemas import UserQuestion
from app.vector_store import get_vector_store
from langchain_classic.retrievers import EnsembleRetriever
from langchain_community.cross_encoders import HuggingFaceCrossEncoder
from functools import lru_cache
import re
import unicodedata


def tokenize(text: str) -> list[str]:
    text = unicodedata.normalize("NFKD", text.lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.findall(r"\w+(?:-\w+)*", text)

def get_documents_name() -> list[str]:
    vector_store = get_vector_store()
    data = vector_store.get(include=["metadatas"])
    print(f"Retrieved data: {data["metadatas"][0]}")
    documents_name = [meta.get("source", "Unknown") for meta in data["metadatas"]]
    return list(set(documents_name))

@lru_cache(maxsize=1)
def get_bm25_retriever() -> BM25Retriever:
    settings = get_settings()
    vector_store = get_vector_store()
    k = settings.k_retriever
    data = vector_store.get(include=["documents", "metadatas"])
    docs = [
        Document(page_content=text, metadata=meta or {})
        for text, meta in zip(data["documents"], data["metadatas"])
    ]
    return BM25Retriever.from_documents(docs, preprocess_func=tokenize, k=k)

def build_hybrid_retriever() -> EnsembleRetriever:
    settings = get_settings()
    vector_store = get_vector_store()
    k = settings.k_retriever
    bm25 = get_bm25_retriever()
    dense = vector_store.as_retriever(search_kwargs={"k": k})
    return EnsembleRetriever(retrievers=[bm25, dense], weights=[0.5, 0.5])

@lru_cache(maxsize=1)
def get_reranker() -> HuggingFaceCrossEncoder:
    return HuggingFaceCrossEncoder(
        model_name="cross-encoder/mmarco-mMiniLMv2-L12-H384-v1"
    )

def rerank(question: str, docs: list[Document], top_n: int = 4):
    if not docs:
        return []
    scores = get_reranker().score([(question, d.page_content) for d in docs])
    ranked = sorted(zip(docs, scores), key=lambda x: x[1], reverse=True)
    return ranked[:top_n]


def retrieve_relevant_chunks(query: str) -> list[Document]:
	emsemble_retriever = build_hybrid_retriever()
	ensemble_relevant_docs = emsemble_retriever.invoke(query)
	return rerank(query, ensemble_relevant_docs)

get_documents_name()
