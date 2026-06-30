from typing import List, Dict, Any

from langchain_core.documents import Document

from config import TOP_K
from rag.vector_store import get_vector_store


class WebsiteRetriever:
    """
    Retrieves the most relevant documents from the FAISS vector store.
    """

    def __init__(self):
        self.vector_store = get_vector_store()

    def retrieve(
        self,
        query: str,
        top_k: int = TOP_K,
    ) -> List[Document]:
        """
        Retrieve relevant documents.
        """

        retriever = self.vector_store.as_retriever(
            search_type="similarity",
            search_kwargs={
                "k": top_k,
            },
        )

        documents = retriever.invoke(query)

        return documents

    def retrieve_with_scores(
        self,
        query: str,
        top_k: int = TOP_K,
    ):
        """
        Retrieve documents with similarity scores.
        """

        return self.vector_store.similarity_search_with_score(
            query=query,
            k=top_k,
        )

    def format_context(
        self,
        documents: List[Document],
    ) -> str:
        """
        Convert retrieved documents into context for the LLM.
        """

        contexts = []

        for i, doc in enumerate(documents, start=1):

            metadata = doc.metadata

            context = f"""
========== DOCUMENT {i} ==========
Source: {metadata.get("source")}
Category: {metadata.get("category")}
Route: {metadata.get("route")}
Chunk: {metadata.get("chunk")}

Content:
{doc.page_content}
"""

            contexts.append(context)

        return "\n".join(contexts)

    def get_sources(
        self,
        documents: List[Document],
    ) -> List[Dict[str, Any]]:
        """
        Extract source metadata and content preview for frontend display.
        """

        sources = []

        seen = set()

        for doc in documents:

            metadata = doc.metadata

            content = doc.page_content
            preview_text = self._extract_preview(content)

            source = {
                "source": metadata.get("source"),
                "category": metadata.get("category"),
                "route": metadata.get("route"),
                "chunk": metadata.get("chunk"),
                "content_preview": preview_text,
            }

            key = (
                source["source"],
                source["chunk"],
            )

            if key not in seen:
                seen.add(key)
                sources.append(source)

        return sources

    def _extract_preview(self, content: str) -> str:
        """Extract meaningful preview from document content."""
        lines = content.split("\n")

        # Priority 1: Look for contact info lines (even short ones)
        for line in lines:
            line = line.strip()
            if not line:
                continue
            # Check for contact-related keywords or patterns
            lower = line.lower()
            if any(kw in lower for kw in ["email", "phone", "contact", "address", "@", "+", "-"]):
                return line[:200]

        # Priority 2: Look for array/object sections with data
        for line in lines:
            line = line.strip()
            if line.startswith("[") and len(line) > 10:
                # This is a data section header like [contactDetails]
                continue  # Skip to get the actual values
            if ":" in line and len(line) > 15:
                return line[:200]

        # Priority 3: First substantial content
        for line in lines:
            line = line.strip()
            if not line or len(line) < 10:
                continue
            if line.startswith("#"):
                continue
            return line[:200]

        return ""


retriever = WebsiteRetriever()


if __name__ == "__main__":

    query = "What AI services do you provide?"
    docs = retriever.retrieve(query)
    print("=" * 80)
    print(f"Retrieved {len(docs)} documents.\n")

    for doc in docs:
        print(doc.metadata)

    print("=" * 80)
    print(retriever.format_context(docs))