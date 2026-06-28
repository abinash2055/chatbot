from typing import List

from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

from config import (
    CHUNK_SIZE,
    CHUNK_OVERLAP,
)


def get_text_splitter():
    """
    Create the text splitter used for RAG.
    """

    return RecursiveCharacterTextSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
        separators=[
            "\n\n",
            "\n",
            " ",
            "",
        ],
        keep_separator=True,
    )


def split_documents(documents: List[Document]) -> List[Document]:
    """
    Split all documents into chunks while preserving metadata.
    """

    splitter = get_text_splitter()
    chunks = splitter.split_documents(documents)

    for index, chunk in enumerate(chunks):
        metadata = dict(chunk.metadata)

        metadata["chunk"] = index + 1
        metadata["chunk_size"] = len(chunk.page_content)

        chunk.metadata = metadata

    print(f"Created {len(chunks)} chunks.")

    return chunks


def split_single_document(document: Document) -> List[Document]:
    """
    Split one document only.
    """

    splitter = get_text_splitter()
    chunks = splitter.split_documents([document])

    for index, chunk in enumerate(chunks):
        metadata = dict(chunk.metadata)

        metadata["chunk"] = index + 1
        metadata["chunk_size"] = len(chunk.page_content)

        chunk.metadata = metadata

    return chunks


if __name__ == "__main__":

    from rag.loader import load_documents

    docs = load_documents()
    chunks = split_documents(docs)

    print("-" * 60)

    print("Documents :", len(docs))
    print("Chunks    :", len(chunks))

    print("-" * 60)

    if chunks:
        print(chunks[0].metadata)
        print()
        print(chunks[0].page_content[:600])