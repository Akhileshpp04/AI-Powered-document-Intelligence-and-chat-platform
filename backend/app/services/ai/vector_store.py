"""Vector database adapter placeholder (ChromaDB)."""


class VectorStoreService:
    """Manages storage and similarity search over document chunk embeddings."""

    def upsert_chunks(self, collection_name: str, chunks: list[dict], embeddings: list[list[float]]) -> None:
        """Persist document chunk vectors into the vector store."""
        raise NotImplementedError("Vector store integration will be implemented in a future module.")
