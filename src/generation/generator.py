import os
from typing import Any, Dict, List, Optional
from dotenv import load_dotenv
from groq import Groq


class GroundedAnswerGenerator:
    """Synthesizes clear, source-grounded answers from retrieved PDF chunks using Groq."""

    def __init__(
        self,
        api_key: Optional[str] = None,
        model: str = "openai/gpt-oss-20b",
    ):
        load_dotenv(override=True)
        self.api_key = (api_key or os.environ.get("GROQ_API_KEY") or "").strip()
        self.model = model
        self.client = Groq(api_key=self.api_key) if self.api_key else None

    def translate_for_search(self, query: str) -> str:
        """If query is non-English (e.g., Hindi/Marathi), return English search keywords."""
        if all(ord(c) < 128 for c in query) or not self.client:
            return query
        try:
            resp = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {
                        "role": "system",
                        "content": (
                            "Translate the following scholarship question into a concise English "
                            "search query. Output ONLY the English query, nothing else."
                        ),
                    },
                    {"role": "user", "content": query},
                ],
                temperature=0.0,
                max_tokens=80,
            )
            return resp.choices[0].message.content.strip() or query
        except Exception:
            return query

    def _format_context(self, chunks: List[Any]) -> tuple[str, List[Dict[str, str]]]:
        """Normalize chunks (dicts or objects) into numbered context blocks and citations."""
        context_blocks = []
        citations = []

        for idx, chunk in enumerate(chunks, start=1):
            if isinstance(chunk, dict):
                text = (
                    chunk.get("text")
                    or chunk.get("content")
                    or chunk.get("page_content")
                    or ""
                )
                meta = chunk.get("metadata", {}) if isinstance(chunk.get("metadata"), dict) else {}
                source = chunk.get("source") or meta.get("source") or f"Document {idx}"
                page = chunk.get("page") or meta.get("page") or ""
            else:
                text = getattr(chunk, "text", None) or getattr(chunk, "page_content", None) or str(chunk)
                source = getattr(chunk, "source", f"Document {idx}")
                page = getattr(chunk, "page", "")

            label = f"{source}" + (f" (Page {page})" if page else "")
            context_blocks.append(f"[{idx}] Source: {label}\n{text.strip()}")
            citations.append({"index": idx, "source": label, "excerpt": text.strip()[:220]})

        return "\n\n---\n\n".join(context_blocks), citations

    def generate_answer(self, query: str, chunks: List[Any]) -> Dict[str, Any]:
        """Generate a synthesized, grounded answer from retrieved chunks."""
        if not chunks:
            return {
                "answer": "I could not find relevant official scheme documents matching your question. Try rephrasing or checking your filters.",
                "citations": [],
            }

        if not self.client:
            return {
                "answer": "⚠️ **GROQ_API_KEY is missing.** Add `GROQ_API_KEY=gsk_...` to your `.env` file and restart the app.",
                "citations": [],
            }

        context_text, citations = self._format_context(chunks)

        system_prompt = (
            "You are ScholarNav, an expert Indian government scholarship and scheme eligibility assistant.\n"
            "Rules:\n"
            "1. Answer the user's question clearly in natural, easy-to-understand language — DO NOT copy-paste raw PDF paragraphs.\n"
            "2. Synthesize the rules, limits, and conditions into clean bullet points or a short structured explanation.\n"
            "3. Base EVERY fact strictly on the provided official extracts. If a detail is not in the extracts, say so honestly.\n"
            "4. Cite supporting extracts inline using [1], [2], etc.\n"
            "5. ALWAYS reply in the exact same language as the user's question (e.g., Marathi for Marathi, Hindi for Hindi, English for English), even if the extracts are in English or information is missing."
        )

        user_prompt = (
            f"User Question:\n{query}\n\n"
            f"Official Scheme Extracts:\n{context_text}\n\n"
            "Provide a clear, well-structured, synthesized answer:"
        )

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.2,
                max_tokens=1024,
            )
            answer_text = response.choices[0].message.content.strip()
            return {"answer": answer_text, "citations": citations}
        except Exception as e:
            return {
                "answer": f"⚠️ **Groq LLM Error ({self.model}):** {e}",
                "citations": citations,
            }