"""Architectural entity blueprints for future SQLAlchemy ORM models.

Module 1 intentionally defers PostgreSQL persistence; these Pydantic schemas
document the planned relational schema and foreign-key relationships for:
Users, Collections, Documents, DocumentChunks, Conversations, and Messages.
"""

from datetime import datetime
from enum import Enum
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class DocumentStatus(str, Enum):
    """Lifecycle states for uploaded documents."""

    UPLOADED = "Uploaded"
    PROCESSING = "Processing"
    COMPLETED = "Completed"
    FAILED = "Failed"


class MessageRole(str, Enum):
    """Author roles inside a document conversation."""

    USER = "user"
    ASSISTANT = "assistant"


class UserEntity(BaseModel):
    """Planned Users table schema."""

    id: UUID
    email: str
    full_name: str
    role: str = "member"
    created_at: datetime


class CollectionEntity(BaseModel):
    """Planned Collections table schema (belongs to Users)."""

    id: UUID
    user_id: UUID = Field(..., description="Foreign key -> users.id")
    name: str
    description: Optional[str] = None
    created_at: datetime


class DocumentEntity(BaseModel):
    """Planned Documents table schema (belongs to Users and optionally Collections)."""

    id: UUID
    user_id: UUID = Field(..., description="Foreign key -> users.id")
    collection_id: Optional[UUID] = Field(None, description="Foreign key -> collections.id")
    file_name: str
    file_type: str
    file_size_bytes: int
    page_count: int = 0
    status: DocumentStatus = DocumentStatus.UPLOADED
    storage_key: str
    uploaded_at: datetime


class DocumentChunkEntity(BaseModel):
    """Planned DocumentChunks table schema (belongs to Documents)."""

    id: UUID
    document_id: UUID = Field(..., description="Foreign key -> documents.id")
    chunk_index: int
    page_number: int
    content: str
    vector_id: Optional[str] = None


class ConversationEntity(BaseModel):
    """Planned Conversations table schema (belongs to Users and optionally Documents)."""

    id: UUID
    user_id: UUID = Field(..., description="Foreign key -> users.id")
    document_id: Optional[UUID] = Field(None, description="Foreign key -> documents.id")
    title: str
    created_at: datetime


class MessageEntity(BaseModel):
    """Planned Messages table schema (belongs to Conversations)."""

    id: UUID
    conversation_id: UUID = Field(..., description="Foreign key -> conversations.id")
    role: MessageRole
    content: str
    created_at: datetime
