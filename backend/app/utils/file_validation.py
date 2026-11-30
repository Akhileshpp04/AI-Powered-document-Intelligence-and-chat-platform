"""File validation constants and placeholders for future upload handling."""

from pathlib import Path

ALLOWED_EXTENSIONS = {".pdf", ".docx"}
MAX_UPLOAD_SIZE_BYTES = 25 * 1024 * 1024  # 25 MB


def is_supported_document_extension(filename: str) -> bool:
    """Return True if the filename has an allowed document extension."""
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS
