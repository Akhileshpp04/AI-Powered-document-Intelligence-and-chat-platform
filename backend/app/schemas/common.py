"""Common API response schemas for system and health endpoints."""

from datetime import datetime
from typing import Dict

from pydantic import BaseModel, Field


class RootResponse(BaseModel):
    """Response payload for the GET / service overview endpoint."""

    service: str = Field(..., examples=["DocuMind AI API"])
    version: str = Field(..., examples=["0.1.0"])
    status: str = Field(..., examples=["running"])
    module: str = Field(..., examples=["Module 1 - Foundation & UI Shell"])
    docs_url: str = Field(..., examples=["/docs"])
    health_url: str = Field(..., examples=["/health"])


class HealthResponse(BaseModel):
    """Response payload for the GET /health diagnostics endpoint."""

    status: str = Field(..., examples=["healthy"])
    service: str = Field(..., examples=["DocuMind AI API"])
    version: str = Field(..., examples=["0.1.0"])
    environment: str = Field(..., examples=["development"])
    timestamp: datetime
    modules: Dict[str, str] = Field(
        ...,
        description="Implementation readiness status of platform modules.",
    )
