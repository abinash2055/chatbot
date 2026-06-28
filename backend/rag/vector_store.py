import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import VECTOR_DB_PATH
from pathlib import Path
from functools import lru_cache
from langchain_community.vectorstores import FAISS
from config import VECTOR_DB_PATH
from rag.loader import load_documents
from rag.splitter import split_documents
from rag.embeddings import get_embeddings

import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import VECTOR_DB_PATH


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


def build_vector_store():
    """
    Build a brand-new vector database.
    """

    print("\nLoading website documents...")
    documents = load_documents()

    if not documents:
        raise RuntimeError("No documents found.")

    print(f"Loaded {len(documents)} documents.")
    print("\nSplitting documents...")
    chunks = split_documents(documents)
    print(f"Generated {len(chunks)} chunks.")
    embeddings = get_embeddings()
    print("\nCreating FAISS index...")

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

    print("\nVector database created successfully.")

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
    Force rebuilding the vector database.
    """

    print("\nRebuilding vector database...")
    return build_vector_store()


if __name__ == "__main__":
    store = get_vector_store()
    print("\nVector database ready.")
    print("Total vectors:", store.index.ntotal)