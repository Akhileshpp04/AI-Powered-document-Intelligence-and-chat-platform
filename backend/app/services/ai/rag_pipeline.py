"""Document store and grounded question-answering pipeline."""

import re
import uuid
from datetime import datetime
from typing import Dict, List, Optional

from app.services.ai.document_processor import DocumentProcessor
from app.services.ai.retrieval_service import RetrievalService
from app.services.ai.text_chunker import TextChunker


def _format_size(num_bytes: int) -> str:
    if num_bytes < 1024:
        return f"{num_bytes} B"
    if num_bytes < 1024 * 1024:
        return f"{num_bytes / 1024:.1f} KB"
    return f"{num_bytes / (1024 * 1024):.1f} MB"


def _extract_key_lines(text: str, max_lines: int = 4) -> List[str]:
    """Pull clean, concise sentences or bullet points from an extracted chunk."""
    lines = [line.strip(" -•\t") for line in re.split(r"\n+|(?<=[.!?])\s+", text) if line.strip()]
    filtered = [line for line in lines if len(line) >= 18]
    if not filtered:
        return [text[:240].strip()]
    return filtered[:max_lines]


class RAGPipeline:
    """Manages uploaded documents and answers queries strictly from extracted text."""

    def __init__(self) -> None:
        self.processor = DocumentProcessor()
        self.chunker = TextChunker()
        self.retriever = RetrievalService()
        self.documents: Dict[str, Dict] = {}

    def ingest_document(self, filename: str, content: bytes) -> Dict:
        """Extract pages, chunk text, and store metadata for retrieval."""
        pages = self.processor.extract_pages_from_bytes(filename, content)
        chunks = self.chunker.chunk_pages(pages)
        non_empty_pages = [p for p in pages if p.get("text")]

        doc_id = f"doc-{uuid.uuid4().hex[:10]}"
        ext = "PDF" if filename.lower().endswith(".pdf") else "DOCX"

        if not chunks:
            status = "Failed"
            summary = "No extractable text layer was found in this file (it may be a scanned image-only document)."
            excerpt = "No embedded text could be extracted from the uploaded pages."
        else:
            status = "Completed"
            first_text = chunks[0]["text"]
            summary_lines = _extract_key_lines(first_text, max_lines=3)
            summary = " ".join(summary_lines)[:360]
            excerpt = first_text[:420]

        record = {
            "id": doc_id,
            "fileName": filename,
            "fileType": ext,
            "fileSize": _format_size(len(content)),
            "fileSizeBytes": len(content),
            "uploadDate": datetime.now().strftime("%b %d, %Y"),
            "status": status,
            "pages": len(pages),
            "indexedPages": len(non_empty_pages),
            "collectionId": "col-uploads",
            "collectionName": "My Uploads",
            "summary": summary,
            "previewExcerpt": excerpt,
            "chunks": chunks,
        }
        self.documents[doc_id] = record
        return self._public_doc(record)

    def list_documents(self) -> List[Dict]:
        """Return all uploaded documents ordered newest first."""
        return [self._public_doc(doc) for doc in reversed(list(self.documents.values()))]

    def delete_document(self, doc_id: str) -> bool:
        """Delete a document from the in-memory store."""
        return self.documents.pop(doc_id, None) is not None

    def answer_question(self, question: str, document_id: Optional[str] = None) -> Dict:
        """Retrieve matching passages from the target document and compose a grounded reply."""
        if not self.documents:
            return {
                "answer": "No documents have been uploaded yet. Upload a PDF or DOCX file in My Documents first, then ask your question.",
                "document_id": None,
                "document_name": None,
                "sources": [],
            }

        target = self.documents.get(document_id) if document_id else None
        if target is None:
            target = list(self.documents.values())[-1]

        chunks = target.get("chunks", [])
        if not chunks:
            return {
                "answer": f"I could not find extractable text inside \"{target['fileName']}\". Please upload a text-based PDF or DOCX document.",
                "document_id": target["id"],
                "document_name": target["fileName"],
                "sources": [],
            }

        retrieved = self.retriever.retrieve_context(question, chunks, top_k=4)
        if not retrieved:
            return {
                "answer": f"I searched all {target['pages']} pages of \"{target['fileName']}\", but couldn't find passages closely matching \"{question}\". Try asking with keywords from the document or ask to summarize the main concepts.",
                "document_id": target["id"],
                "document_name": target["fileName"],
                "sources": [],
            }

        is_overview = self.retriever.is_overview_query(question)
        intro = (
            f"Here are the key concepts and points extracted from **{target['fileName']}**:"
            if is_overview
            else f"Based on **{target['fileName']}**, here is what the document states:"
        )

        bullet_sections: List[str] = []
        sources: List[Dict] = []

        for idx, passage in enumerate(retrieved, start=1):
            page_num = passage["page_number"]
            key_lines = _extract_key_lines(passage["text"], max_lines=2)
            snippet = " ".join(key_lines)
            if len(snippet) > 260:
                snippet = snippet[:257].rstrip() + "..."

            bullet_sections.append(f"- **Page {page_num}:** {snippet}")
            sources.append(
                {
                    "id": f"src-{target['id']}-{idx}",
                    "documentName": target["fileName"],
                    "pageNumber": page_num,
                    "relevance": passage.get("relevance", "90%"),
                    "excerpt": passage["text"][:340] + ("..." if len(passage["text"]) > 340 else ""),
                }
            )

        answer = f"{intro}\n\n" + "\n".join(bullet_sections)
        return {
            "answer": answer,
            "document_id": target["id"],
            "document_name": target["fileName"],
            "sources": sources,
        }

    @staticmethod
    def _public_doc(record: Dict) -> Dict:
        return {k: v for k, v in record.items() if k != "chunks"}


rag_pipeline = RAGPipeline()
