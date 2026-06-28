from rag.loader import ReactProjectLoader
from rag.splitter import DocumentSplitter
from rag.vector_store import VectorStore


class ProjectIndexer:
    """
    Creates a FAISS vector database from the React project.
    """

    def __init__(self):

        self.loader = ReactProjectLoader()

        self.splitter = DocumentSplitter()

        self.vector_store = VectorStore()

    def build_index(self):

        print("\n")
        print("=" * 60)
        print("STEP 1 : Loading React Project")
        print("=" * 60)

        documents = self.loader.load()

        print(f"Loaded {len(documents)} documents.")

        print("\n")
        print("=" * 60)
        print("STEP 2 : Splitting Documents")
        print("=" * 60)

        chunks = self.splitter.split_documents(documents)

        print(f"Created {len(chunks)} chunks.")

        print("\n")
        print("=" * 60)
        print("STEP 3 : Creating FAISS Index")
        print("=" * 60)

        self.vector_store.create(chunks)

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