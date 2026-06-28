from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import (
    HOST,
    PORT,
    DEBUG,
    FRONTEND_URL,
    print_config,
)

from routes.chat import router as chat_router
from rag.vector_store import get_vector_store


# ==========================================
# Startup / Shutdown
# ==========================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Startup tasks.
    """

    print("\n========================================")
    print("Starting AI Chatbot Backend")
    print("========================================\n")

    print_config()

    # Load or build FAISS index
    get_vector_store()

    print("Backend is ready.\n")

    yield

    print("\nBackend stopped.\n")


# ==========================================
# FastAPI App
# ==========================================

app = FastAPI(
    title="Tech Company AI Chatbot",
    version="1.0.0",
    lifespan=lifespan,
)


# ==========================================
# CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        FRONTEND_URL,
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# Routes
# ==========================================

app.include_router(chat_router)


# ==========================================
# Root
# ==========================================

@app.get("/")
async def root():

    return {
        "name": "Tech Company AI Chatbot",
        "version": "1.0.0",
        "status": "running",
    }


# ==========================================
# Run Server
# ==========================================

if __name__ == "__main__":

    uvicorn.run(
        "app:app",
        host=HOST,
        port=PORT,
        reload=DEBUG,
    )