"""Document Q&A chat endpoint."""

from typing import List, Optional

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.ai.rag_pipeline import rag_pipeline

router = APIRouter(prefix="/api/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    """Question payload for document-grounded Q&A."""

    question: str = Field(..., min_length=1, max_length=2000)
    document_id: Optional[str] = None


class SourceReference(BaseModel):
    """Retrieved document passage citation."""

    id: str
    documentName: str
    pageNumber: int
    relevance: str
    excerpt: str


class ChatResponse(BaseModel):
    """Answer payload grounded in retrieved document passages."""

    answer: str
    document_id: Optional[str] = None
    document_name: Optional[str] = None
    sources: List[SourceReference] = []


@router.post("", response_model=ChatResponse)
async def ask_document(payload: ChatRequest) -> ChatResponse:
    """Answer a question using retrieved passages from the selected document."""
    result = rag_pipeline.answer_question(
        question=payload.question.strip(),
        document_id=payload.document_id,
    )
    return ChatResponse(**result)
