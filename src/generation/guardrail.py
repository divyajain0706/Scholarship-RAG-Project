import logging
from typing import List, Dict, Any

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

class RelevanceGuardrail:
    """
    Lightweight relevance auditor that inspects retrieved chunks 
    and filters out off-topic text before LLM generation.
    """
    def __init__(self, min_relevance_score: float = 0.015):
        self.min_relevance_score = min_relevance_score

    def filter_chunks(self, query: str, chunks: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Filters chunks based on composite relevance threshold and query-keyword overlap.
        """
        if not chunks:
            return []

        filtered = []
        query_terms = set(query.lower().split())

        for chunk in chunks:
            rrf_score = chunk.get("rrf_score", 0.0)
            content_lower = chunk.get("content", "").lower()
            
            # Check basic relevance threshold
            if rrf_score >= self.min_relevance_score:
                # Ensure at least minimal query term overlap or section match
                overlap = any(term in content_lower for term in query_terms if len(term) > 2)
                if overlap or rrf_score > 0.025:
                    filtered.append(chunk)

        logging.info(f"🛡️ Guardrail: Filtered {len(chunks)} chunks down to {len(filtered)} high-relevance chunks.")
        return filtered if filtered else chunks[:1]  # Fallback to top-1 if strict filtering removes all

if __name__ == "__main__":
    guardrail = RelevanceGuardrail()
    test_chunks = [
        {"rrf_score": 0.032, "content": "Income ceiling for OBC candidates is Rs 1.5 Lakhs."},
        {"rrf_score": 0.005, "content": "Random footer text from document."}
    ]
    result = guardrail.filter_chunks("income ceiling OBC", test_chunks)
    print(f"Passed chunks: {len(result)}")