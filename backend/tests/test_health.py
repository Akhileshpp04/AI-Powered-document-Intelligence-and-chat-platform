"""Tests for system root and health endpoints."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_read_root() -> None:
    """GET / should return service metadata with HTTP 200."""
    response = client.get("/")
    assert response.status_code == 200
    payload = response.json()
    assert payload["service"] == "DocuMind AI API"
    assert payload["status"] == "running"
    assert payload["health_url"] == "/health"


def test_health_check() -> None:
    """GET /health should return healthy status and module readiness."""
    response = client.get("/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "healthy"
    assert payload["modules"]["api_core"] == "active"
    assert "timestamp" in payload
