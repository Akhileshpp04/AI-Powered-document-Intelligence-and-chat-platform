"""Document parsing service for extracting page-indexed text from PDF and DOCX files."""

import io
import re
from pathlib import Path
from typing import Dict, List

from docx import Document as DocxDocument
from pypdf import PdfReader


def _normalize_text(raw: str) -> str:
    """Collapse excessive whitespace while keeping readable paragraph breaks."""
    cleaned = raw.replace("\r\n", "\n").replace("\r", "\n")
    cleaned = re.sub(r"[ \t]+", " ", cleaned)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


class DocumentProcessor:
    """Extracts page-indexed text from uploaded PDF and DOCX documents."""

    def extract_pages_from_bytes(self, filename: str, content: bytes) -> List[Dict]:
        """Extract normalized text per page from raw file bytes."""
        ext = Path(filename).suffix.lower()
        if ext == ".pdf":
            return self._extract_pdf(content)
        if ext == ".docx":
            return self._extract_docx(content)
        raise ValueError(f"Unsupported file type: {ext}")

    def _extract_pdf(self, content: bytes) -> List[Dict]:
        reader = PdfReader(io.BytesIO(content))
        pages: List[Dict] = []
        for idx, page in enumerate(reader.pages):
            text = _normalize_text(page.extract_text() or "")
            pages.append({"page_number": idx + 1, "text": text})
        return pages

    def _extract_docx(self, content: bytes) -> List[Dict]:
        doc = DocxDocument(io.BytesIO(content))
        paragraphs = [_normalize_text(p.text) for p in doc.paragraphs if p.text and p.text.strip()]
        if not paragraphs:
            return [{"page_number": 1, "text": ""}]

        pages: List[Dict] = []
        buffer: List[str] = []
        char_count = 0
        page_num = 1

        for para in paragraphs:
            buffer.append(para)
            char_count += len(para)
            if char_count >= 1800:
                pages.append({"page_number": page_num, "text": "\n\n".join(buffer)})
                buffer = []
                char_count = 0
                page_num += 1

        if buffer:
            pages.append({"page_number": page_num, "text": "\n\n".join(buffer)})

        return pages
