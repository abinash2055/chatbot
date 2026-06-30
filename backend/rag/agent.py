import logging
from pathlib import Path
from typing import Dict, Any, List, Optional
from google import genai
from google.genai import types

from config import (
    GEMINI_API_KEY,
    GEMINI_MODEL,
    TEMPERATURE,
    SYSTEM_PROMPT_PATH,
)

from rag.retriever import retriever

logger = logging.getLogger(__name__)


class WebsiteAgent:
    """
    AI Agent for answering questions about the company website using Google Gemini.
    """

    def __init__(self):
        self.client = genai.Client(api_key=GEMINI_API_KEY)
        self.model = GEMINI_MODEL
        self.temperature = TEMPERATURE
        self.system_prompt = self.load_system_prompt()

    def load_system_prompt(self) -> str:
        """
        Load system prompt from file.
        """

        if Path(SYSTEM_PROMPT_PATH).exists():
            return Path(SYSTEM_PROMPT_PATH).read_text(
                encoding="utf-8"
            ).strip()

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

        if not context.strip():
            context = "No relevant information found in the knowledge base."

        return f"""{self.system_prompt}

{context}

User Question: {question}

Instructions:
- Answer based ONLY on the context above.
- If the context does not contain the answer, say: "I couldn't find that information in our knowledge base. Please contact our team for further assistance."
- Use Markdown formatting.
- Be concise, professional, and helpful.
"""

    def format_history(self, history: Optional[List] = None) -> str:
        """
        Format conversation history for context.
        """

        if not history:
            return ""

        formatted = "\n=== CONVERSATION HISTORY ===\n"

        for msg in history:
            role = msg.get("role", "user") if isinstance(msg, dict) else msg.role
            content = msg.get("content", "") if isinstance(msg, dict) else msg.content

            if role == "user":
                formatted += f"\nUser: {content}\n"
            else:
                formatted += f"\nAssistant: {content}\n"

        formatted += "\n=== END HISTORY ===\n"

        return formatted

    def ask(
        self,
        question: str,
        history: Optional[List] = None,
    ) -> Dict[str, Any]:
        """
        Ask the AI using Gemini API.
        """

        try:
            documents = retriever.retrieve(question)
            context = retriever.format_context(documents)
            sources = retriever.get_sources(documents)

            history_context = self.format_history(history)

            full_context = context
            if history_context:
                full_context = history_context + "\n" + context

            prompt = self.build_prompt(
                context=full_context,
                question=question,
            )

            logger.info(f"Sending prompt to Gemini (model={self.model})")

            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt,
                config=types.GenerateContentConfig(
                temperature=self.temperature,
                max_output_tokens=2048,
                )
            )

            answer = response.text.strip()

            if not answer:
                answer = "I couldn't find that information in our knowledge base. Please contact our team for further assistance."

            return {
                "answer": answer,
                "sources": sources,
            }

        except Exception as e:
            logger.exception("Error generating response")
            raise Exception(f"Error generating response: {str(e)}")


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
