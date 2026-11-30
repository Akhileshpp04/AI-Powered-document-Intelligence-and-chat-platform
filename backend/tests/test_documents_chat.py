"""Tests for document upload, listing, deletion, and grounded chat retrieval."""

import io

from docx import Document
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def _make_sample_docx_bytes(text: str) -> bytes:
    doc = Document()
    doc.add_paragraph(text)
    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()


def test_upload_chat_and_delete_document() -> None:
    """Uploading a DOCX extracts text, answers grounded questions, and deletes cleanly."""
    sample_text = (
        "SQL joins combine rows from two or more tables based on a related column. "
        "INNER JOIN returns matching rows, while LEFT JOIN keeps all rows from the left table."
    )
    file_bytes = _make_sample_docx_bytes(sample_text)

    upload_resp = client.post(
        "/api/documents/upload",
        files={
            "file": (
                "sql_notes.docx",
                file_bytes,
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            )
        },
    )
    assert upload_resp.status_code == 201
    doc = upload_resp.json()["document"]
    assert doc["fileName"] == "sql_notes.docx"
    assert doc["status"] == "Completed"
    assert doc["pages"] >= 1

    chat_resp = client.post(
        "/api/chat",
        json={"document_id": doc["id"], "question": "Explain INNER JOIN and LEFT JOIN"},
    )
    assert chat_resp.status_code == 200
    chat_data = chat_resp.json()
    assert "INNER JOIN" in chat_data["answer"]
    assert len(chat_data["sources"]) >= 1
    assert chat_data["sources"][0]["documentName"] == "sql_notes.docx"

    del_resp = client.delete(f"/api/documents/{doc['id']}")
    assert del_resp.status_code == 200
    assert del_resp.json()["deleted"] is True
