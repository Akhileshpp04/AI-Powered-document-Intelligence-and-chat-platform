"""System and health check routes for DocuMind AI."""

from datetime import datetime, timezone

from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.common import HealthResponse, RootResponse

router = APIRouter(tags=["System"])


@router.get(
    "/",
    response_model=RootResponse,
    summary="Service overview",
    description="Returns basic metadata and navigation links for the DocuMind AI API.",
)
async def read_root() -> RootResponse:
    """Return top-level API metadata."""
    settings = get_settings()
    return RootResponse(
        service=settings.app_name,
        version=settings.app_version,
        status="running",
        module="Module 1 - Foundation & UI Shell",
        docs_url="/docs",
        health_url="/health",
    )


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health check",
    description="Returns service health and current module readiness status.",
)
async def health_check() -> HealthResponse:
    """Return service health diagnostics."""
    settings = get_settings()
    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        timestamp=datetime.now(timezone.utc),
        modules={
            "api_core": "active",
            "database_postgresql": "planned",
            "auth_jwt": "planned",
            "document_processing": "active",
            "rag_pipeline": "active",
        },
    )
