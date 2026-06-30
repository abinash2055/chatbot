from fastapi import APIRouter, HTTPException
from models.chat import ChatRequest, ChatResponse, ErrorResponse
from rag.agent import agent


router = APIRouter(
    prefix="/api",
    tags=["Chatbot"],
)


# Chat Endpoint
@router.post(
    "/chat",
    response_model=ChatResponse,
    responses={500: {"model": ErrorResponse}},
)
async def chat(request: ChatRequest):
    """
    Chat endpoint that processes user messages and returns AI responses.
    
    Request:
        - message: User's question
        - history: Previous conversation messages (optional)
        - request_id: Unique request identifier (auto-generated)
    
    Response:
        - answer: AI's response
        - request_id: Echo of the request ID for tracking
    """

    try:
        # Ask the agent
        result = agent.ask(
            question=request.message,
            history=request.history,
        )

        # Return formatted response
        return ChatResponse(
            answer=result["answer"],
            request_id=request.request_id,
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing request: {str(e)}",
        )


# Health Check
@router.get("/health")
async def health():
    """
    Health check endpoint to verify backend is running.
    """

    return {
        "status": "ok",
        "message": "Backend is running.",
    }