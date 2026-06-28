from typing import List, Literal
from uuid import uuid4

from pydantic import BaseModel, Field, ConfigDict


# Chat Message
class ChatMessage(BaseModel):

    model_config = ConfigDict(
        extra="ignore",
        str_strip_whitespace=True,
    )

    role: Literal["user", "assistant"]

    content: str = Field(
        min_length=1,
        max_length=10000,
    )


# Chat Request
class ChatRequest(BaseModel):

    model_config = ConfigDict(
        extra="ignore",
    )

    request_id: str = Field(
        default_factory=lambda: str(uuid4())
    )

    message: str = Field(
        min_length=1,
        max_length=5000,
    )

    history: List[ChatMessage] = Field(
        default_factory=list
    )


# Source
class Source(BaseModel):

    source: str
    category: str | None = None
    route: str | None = None
    chunk: int | None = None


# Chat Response
class ChatResponse(BaseModel):

    answer: str
    sources: List[Source] = Field(
        default_factory=list
    )
    request_id: str | None = None


# Error Response
class ErrorResponse(BaseModel):
    detail: str