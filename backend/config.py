import os
from pathlib import Path
from dotenv import load_dotenv

# BASE PATHS
BASE_DIR = Path(__file__).resolve().parent

# Load .env
load_dotenv(BASE_DIR / ".env")

# SERVER
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 5000))
DEBUG = os.getenv("DEBUG", "True").lower() == "true"

# OLLAMA
OLLAMA_BASE_URL = os.getenv(
    "OLLAMA_BASE_URL",
    "http://localhost:11434"
)

OLLAMA_MODEL = os.getenv(
    "OLLAMA_MODEL",
    "llama3.2:latest"
)

# EMBEDDINGS
EMBEDDING_MODEL = os.getenv(
    "EMBEDDING_MODEL",
    "BAAI/bge-base-en-v1.5"
)

# REACT PROJECT
REACT_PROJECT_PATH = (
    BASE_DIR / os.getenv(
        "REACT_PROJECT_PATH",
        "../frontend"
    )
).resolve()

# VECTOR DATABASE
VECTOR_DB_PATH = (
    BASE_DIR /
    os.getenv("VECTOR_DB_PATH", "vector_db")
).resolve()

# DOCUMENT STORAGE
DOCUMENT_DIRECTORY = (
    BASE_DIR /
    os.getenv(
        "DOCUMENT_DIRECTORY",
        "data/website_docs"
    )
).resolve()

# SYSTEM PROMPT
SYSTEM_PROMPT_PATH = (
    BASE_DIR /
    os.getenv(
        "SYSTEM_PROMPT",
        "prompts/system_prompt.txt"
    )
).resolve()

# CHUNKING
CHUNK_SIZE = int(
    os.getenv("CHUNK_SIZE", 1000)
)

CHUNK_OVERLAP = int(
    os.getenv("CHUNK_OVERLAP", 200)
)

# RETRIEVAL
TOP_K = int(
    os.getenv("TOP_K", 5)
)

# FILE TYPES
SUPPORTED_EXTENSIONS = [
    ext.strip()
    for ext in os.getenv(
        "SUPPORTED_EXTENSIONS",
        ".jsx,.js,.tsx,.ts,.md,.html,.css,.json"
    ).split(",")
]

# FRONTEND URL
FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

# AUTO CREATE DIRECTORIES
VECTOR_DB_PATH.mkdir(
    parents=True,
    exist_ok=True
)

DOCUMENT_DIRECTORY.mkdir(
    parents=True,
    exist_ok=True
)

SYSTEM_PROMPT_PATH.parent.mkdir(
    parents=True,
    exist_ok=True
)

# VALIDATION
if not REACT_PROJECT_PATH.exists():
    raise FileNotFoundError(
        f"React project not found:\n{REACT_PROJECT_PATH}"
    )

# HELPER
def print_config():
    print("\n CONFIG")

    print("MODEL:", OLLAMA_MODEL)
    print("EMBEDDINGS:", EMBEDDING_MODEL)

    print("PROJECT:", REACT_PROJECT_PATH)
    print("VECTOR DB:", VECTOR_DB_PATH)

    print("CHUNK SIZE:", CHUNK_SIZE)
    print("CHUNK OVERLAP:", CHUNK_OVERLAP)

    print("TOP K:", TOP_K)