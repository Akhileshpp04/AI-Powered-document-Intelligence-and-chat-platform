"""Text chunking service for splitting extracted document pages into passages."""

from typing import Dict, List


class TextChunker:
    """Splits page text into overlapping chunks for passage retrieval."""

    def chunk_pages(
        self,
        pages: List[Dict],
        chunk_size: int = 750,
        overlap: int = 120,
    ) -> List[Dict]:
        """Split extracted pages into page-referenced text chunks."""
        chunks: List[Dict] = []
        chunk_idx = 0

        for page in pages:
            text = (page.get("text") or "").strip()
            page_num = int(page.get("page_number", 1))
            if not text:
                continue

            start = 0
            text_len = len(text)
            while start < text_len:
                end = min(start + chunk_size, text_len)
                if end < text_len:
                    # Prefer breaking cleanly at a newline or sentence boundary
                    split_at = max(
                        text.rfind("\n", start + chunk_size // 2, end),
                        text.rfind(". ", start + chunk_size // 2, end),
                        text.rfind(" ", start + chunk_size // 2, end),
                    )
                    if split_at > start:
                        end = split_at + 1

                chunk_text = text[start:end].strip()
                if chunk_text:
                    chunks.append(
                        {
                            "chunk_index": chunk_idx,
                            "page_number": page_num,
                            "text": chunk_text,
                        }
                    )
                    chunk_idx += 1

                if end >= text_len:
                    break
                start = max(end - overlap, start + 1)

        return chunks
