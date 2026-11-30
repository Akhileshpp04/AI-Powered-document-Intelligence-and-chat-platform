"""LLM inference client placeholder for grounded answer generation."""


class LLMService:
    """Interfaces with an external LLM API for streaming and standard completions."""

    def generate_answer(self, prompt: str, context_passages: list[dict]) -> str:
        """Generate a grounded response strictly from retrieved context."""
        raise NotImplementedError("LLM integration will be implemented in a future module.")
