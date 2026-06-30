import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import VECTOR_DB_PATH
from pathlib import Path
from functools import lru_cache
from langchain_community.vectorstores import FAISS
from rag.splitter import split_documents
from rag.embeddings import get_embeddings

# Import combined loader instead of just React loader
try:
    from combined_loader import load_all_documents
    USE_COMBINED_LOADER = True
except ImportError:
    print("Warning: combined_loader not found, falling back to React-only loader")
    from rag.loader import load_documents as load_all_documents
    USE_COMBINED_LOADER = False


INDEX_NAME = "website_index"


def _index_exists() -> bool:
    """
    Check whether a FAISS index already exists.
    """
    return (
        (VECTOR_DB_PATH / f"{INDEX_NAME}.faiss").exists()
        and
        (VECTOR_DB_PATH / f"{INDEX_NAME}.pkl").exists()
    )


def build_vector_store(chunks=None):
    """
    Build a brand-new vector database from pre-split chunks.
    If chunks is None, loads documents first.
    """

    if chunks is None:
        print("\n" + "=" * 60)
        print("BUILDING VECTOR DATABASE")
        print("=" * 60)
        
        if USE_COMBINED_LOADER:
            print("\nLoading documents from React project AND website...\n")
            documents = load_all_documents()
        else:
            print("\nLoading documents from React project...\n")
            documents = load_all_documents()
        
        print(f"Splitting {len(documents)} documents into chunks...")
        chunks = split_documents(documents)

    print("\nCreating FAISS index...")
    embeddings = get_embeddings()

    vector_store = FAISS.from_documents(
        documents=chunks,
        embedding=embeddings,
    )

    VECTOR_DB_PATH.mkdir(
        parents=True,
        exist_ok=True,
    )

    vector_store.save_local(
        folder_path=str(VECTOR_DB_PATH),
        index_name=INDEX_NAME,
    )

    print("\n✓ Vector database created successfully.")
    print(f"✓ Total vectors: {vector_store.index.ntotal}")

    return vector_store


def load_vector_store():
    """
    Load the existing FAISS database.
    """

    embeddings = get_embeddings()
    print("\nLoading existing vector database...")

    return FAISS.load_local(
        folder_path=str(VECTOR_DB_PATH),
        embeddings=embeddings,
        index_name=INDEX_NAME,
        allow_dangerous_deserialization=True,
    )


@lru_cache(maxsize=1)
def get_vector_store():
    """
    Return the vector database.
    Automatically builds it if it doesn't exist.
    """

    if _index_exists():
        return load_vector_store()

    return build_vector_store()


def rebuild_vector_store():
    """
    Force rebuilding the vector database with fresh data.
    """

    print("\n" + "=" * 60)
    print("REBUILDING VECTOR DATABASE")
    print("=" * 60)
    
    # Delete existing index
    index_path = VECTOR_DB_PATH / f"{INDEX_NAME}.faiss"
    pkl_path = VECTOR_DB_PATH / f"{INDEX_NAME}.pkl"
    
    if index_path.exists():
        index_path.unlink()
        print(f"✓ Deleted old index: {index_path}")
    
    if pkl_path.exists():
        pkl_path.unlink()
        print(f"✓ Deleted old pickle: {pkl_path}")
    
    # Clear cache
    get_vector_store.cache_clear()
    
    # Rebuild
    store = build_vector_store()
    
    print("\n✓ Vector database rebuilt successfully!")
    return store


if __name__ == "__main__":
    print("\n" + "=" * 60)
    print("INITIALIZING VECTOR DATABASE")
    print("=" * 60)
    
    store = get_vector_store()
    print("\n✓ Vector database ready.")
    print(f"✓ Total vectors: {store.index.ntotal}")