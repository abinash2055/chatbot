from typing import List, Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from rag.agent import agent


router = APIRouter(
    prefix="/api",
    tags=["Chatbot"],
)

# Request Model
class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Message]] = []


# Response Model
class ChatResponse(BaseModel):
    answer: str
    sources: list

# Chat Endpoint
@router.post(
    "/chat",
    response_model=ChatResponse,
)
async def chat(request: ChatRequest):

    try:

        result = agent.ask(request.message)
        return ChatResponse(
            answer=result["answer"],
            sources=result["sources"],
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )

# Health Check
@router.get("/health")
async def health():

    return {
        "status": "ok",
        "message": "Backend is running."
    }