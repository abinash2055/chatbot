import torch
from functools import lru_cache
from langchain_community.embeddings import HuggingFaceEmbeddings
from config import EMBEDDING_MODEL


@lru_cache(maxsize=1)
def get_embeddings():
    """
    Load the embedding model only once.
    Auto-detects GPU if available.
    """

    device = "cpu"

    if torch.cuda.is_available():
        device = "cuda"
    elif torch.backends.mps.is_available():
        device = "mps"

    print(f"\nLoading embedding model: {EMBEDDING_MODEL}")
    print(f"Using device: {device}")

    embeddings = HuggingFaceEmbeddings(
        model_name=EMBEDDING_MODEL,
        model_kwargs={
            "device": device,
        },
        encode_kwargs={
            "normalize_embeddings": True,
        },
    )
    print("Embedding model loaded successfully.\n")
    return embeddings


if __name__ == "__main__":

    model = get_embeddings()
    vector = model.embed_query(
        "What services does the company provide?"
    )
    print("Vector length:", len(vector))
