from pathlib import Path
from typing import List

from langchain_core.documents import Document

from config import (
    REACT_PROJECT_PATH,
    SUPPORTED_EXTENSIONS,
)

# Ignore folders that don't contain useful source code
IGNORE_FOLDERS = {
    "node_modules",
    ".git",
    "dist",
    "build",
    ".vite",
    ".next",
    "coverage",
    "__pycache__",
    "backend",
    "vector_db",
    "data",
}

# Ignore files
IGNORE_FILES = {
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
}


def should_skip(path: Path) -> bool:
    """Return True if the file should be skipped."""

    parts = set(path.parts)

    if parts & IGNORE_FOLDERS:
        return True

    if path.name in IGNORE_FILES:
        return True

    if path.suffix.lower() not in SUPPORTED_EXTENSIONS:
        return True

    return False


def detect_category(relative_path: Path) -> str:
    """Categorize the document."""

    path = str(relative_path).replace("\\", "/").lower()

    if "pages/" in path:
        return "Pages"

    if "components/" in path:
        return "Components"

    if "services/" in path:
        return "Services"

    if "hooks/" in path:
        return "Hooks"

    if "utils/" in path:
        return "Utilities"

    if "assets/" in path:
        return "Assets"

    if "public/" in path:
        return "Public"

    return "Other"


def guess_route(relative_path: Path):
    """
    Guess website route from file location.
    """

    path = relative_path.as_posix()

    if "pages/" not in path:
        return None

    page = path.split("pages/")[-1]

    page = page.replace(".jsx", "")
    page = page.replace(".js", "")
    page = page.replace(".tsx", "")
    page = page.replace(".ts", "")

    if page.lower() == "home":
        return "/"

    return "/" + page.replace("\\", "/").replace("Page", "").lower()


def load_documents() -> List[Document]:
    """
    Load every supported frontend file into LangChain Documents.
    """

    documents = []

    for file in REACT_PROJECT_PATH.rglob("*"):

        if not file.is_file():
            continue

        if should_skip(file):
            continue

        try:
            text = file.read_text(
                encoding="utf-8",
                errors="ignore",
            )

        except Exception:
            continue

        relative = file.relative_to(REACT_PROJECT_PATH)

        metadata = {
            "source": str(relative).replace("\\", "/"),
            "filename": file.name,
            "extension": file.suffix,
            "category": detect_category(relative),
            "route": guess_route(relative),
        }

        documents.append(
            Document(
                page_content=text,
                metadata=metadata,
            )
        )

    print(f"Loaded {len(documents)} documents.")

    return documents


if __name__ == "__main__":
    docs = load_documents()

    print("-" * 60)
    print("Total Documents:", len(docs))
    print("-" * 60)

    if docs:
        print(docs[0].metadata)
        print()
        print(docs[0].page_content[:500])