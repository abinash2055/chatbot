from pathlib import Path
from typing import Dict, Any

from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage, SystemMessage

from config import (
    OLLAMA_MODEL,
    OLLAMA_BASE_URL,
    SYSTEM_PROMPT_PATH,
)

from rag.retriever import retriever


class WebsiteAgent:
    """
    AI Agent for answering questions about the company website.
    """

    def __init__(self):
        self.llm = ChatOllama(
            model=OLLAMA_MODEL,
            base_url=OLLAMA_BASE_URL,
            temperature=0.2,
        )

        self.system_prompt = self.load_system_prompt()

    def load_system_prompt(self) -> str:
        """
        Load system prompt from file.
        """

        if Path(SYSTEM_PROMPT_PATH).exists():
            return Path(SYSTEM_PROMPT_PATH).read_text(
                encoding="utf-8"
            )

        return (
            "You are the official AI assistant of the company. "
            "Answer using only the provided website context."
        )

    def build_prompt(
        self,
        context: str,
        question: str,
    ) -> str:
        """
        Build the prompt for the LLM.
        """

        return f"""
Website Context
====================

{context}

====================

User Question:

{question}

====================

Answer:
"""

    def ask(
        self,
        question: str,
    ) -> Dict[str, Any]:
        """
        Ask the AI.
        """

        # Retrieve documents
        documents = retriever.retrieve(question)

        # Convert into context
        context = retriever.format_context(documents)

        # Sources for frontend
        sources = retriever.get_sources(documents)

        # Final prompt
        prompt = self.build_prompt(
            context=context,
            question=question,
        )

        # Invoke model
        response = self.llm.invoke(
            [
                SystemMessage(content=self.system_prompt),
                HumanMessage(content=prompt),
            ]
        )

        answer = response.content.strip()

        return {
            "answer": answer,
            "sources": sources,
        }


agent = WebsiteAgent()


if __name__ == "__main__":

    while True:

        question = input("\nYou : ")

        if question.lower() in ["exit", "quit"]:
            break

        result = agent.ask(question)
        print("\nAssistant:\n")
        print(result["answer"])
        print("\nSources:\n")

        for source in result["sources"]:
            print(source)