"""Embedding generation service placeholder (Sentence Transformers)."""


class EmbeddingService:
    """Generates dense vector embeddings for document chunks and queries."""

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        """Encode text strings into embedding vectors."""
        raise NotImplementedError("Embedding generation will be implemented in a future module.")
