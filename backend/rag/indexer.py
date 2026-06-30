from rag.loader import load_documents
from rag.splitter import split_documents
from rag.vector_store import build_vector_store


class ProjectIndexer:
    """
    Creates a FAISS vector database from the React project.
    """

    def __init__(self):
        pass

    def build_index(self):

        print("\n")
        print("=" * 60)
        print("STEP 1 : Loading React Project")
        print("=" * 60)

        documents = load_documents()

        print(f"Loaded {len(documents)} documents.")

        print("\n")
        print("=" * 60)
        print("STEP 2 : Splitting Documents")
        print("=" * 60)

        chunks = split_documents(documents)

        print(f"Created {len(chunks)} chunks.")

        print("\n")
        print("=" * 60)
        print("STEP 3 : Creating FAISS Index")
        print("=" * 60)

        build_vector_store(chunks)

        print("\n")
        print("=" * 60)
        print("SUCCESS")
        print("=" * 60)

        print(f"Documents : {len(documents)}")
        print(f"Chunks    : {len(chunks)}")
        print("FAISS index created successfully.")

        return chunks


if __name__ == "__main__":

    indexer = ProjectIndexer()

    indexer.build_index()