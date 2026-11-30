"""Document upload, listing, and deletion endpoints."""

from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.services.ai.rag_pipeline import rag_pipeline
from app.utils.file_validation import MAX_UPLOAD_SIZE_BYTES, is_supported_document_extension

router = APIRouter(prefix="/api/documents", tags=["Documents"])


@router.get("")
async def list_documents() -> dict:
    """Return all uploaded documents in the current session."""
    return {"documents": rag_pipeline.list_documents()}


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_document(file: UploadFile = File(...)) -> dict:
    """Upload a PDF or DOCX file, extract its pages, and index its passages."""
    filename = file.filename or "document.pdf"
    if not is_supported_document_extension(filename):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file type. Please upload a .pdf or .docx file.",
        )

    content = await file.read()
    if not content:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )
    if len(content) > MAX_UPLOAD_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File exceeds the 25 MB upload limit.",
        )

    try:
        document = rag_pipeline.ingest_document(filename, content)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Unable to read document: {exc}",
        ) from exc

    return {"document": document}


@router.delete("/{document_id}")
async def delete_document(document_id: str) -> dict:
    """Remove an uploaded document from the active store."""
    deleted = rag_pipeline.delete_document(document_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found.",
        )
    return {"deleted": True, "id": document_id}
