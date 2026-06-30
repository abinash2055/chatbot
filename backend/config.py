import os
import logging
from pathlib import Path
from dotenv import load_dotenv

logger = logging.getLogger(__name__)

# BASE PATHS
BASE_DIR = Path(__file__).resolve().parent

# Load .env
load_dotenv(BASE_DIR / ".env")

# SERVER
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 5000))
DEBUG = os.getenv("DEBUG", "True").lower() == "true"

# GEMINI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-pro")

if not GEMINI_API_KEY:
    raise ValueError(
        "GEMINI_API_KEY is not set in .env file. "
        "Get it from https://aistudio.google.com/app/apikey"
    )

# EMBEDDINGS
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "BAAI/bge-base-en-v1.5")

# REACT PROJECT
REACT_PROJECT_PATH = (
    BASE_DIR / os.getenv(
        "REACT_PROJECT_PATH",
        os.getenv("PROJECT_PATH", "../frontend")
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

# TEMPERATURE
TEMPERATURE = float(
    os.getenv("TEMPERATURE", 0.2)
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

    print("MODEL:", GEMINI_MODEL)
    print("EMBEDDINGS:", EMBEDDING_MODEL)

    print("PROJECT:", REACT_PROJECT_PATH)
    print("VECTOR DB:", VECTOR_DB_PATH)

    print("CHUNK SIZE:", CHUNK_SIZE)
    print("CHUNK OVERLAP:", CHUNK_OVERLAP)

    print("TOP K:", TOP_K)

    logger.info(
        "Config loaded: model=%s, embeddings=%s, chunk_size=%d, top_k=%d",
        GEMINI_MODEL,
        EMBEDDING_MODEL,
        CHUNK_SIZE,
        TOP_K,
    )