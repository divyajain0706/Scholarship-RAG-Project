
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type Citation = {
  title: string;
  page?: number;
  excerpt?: string;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
};

const suggestedQuestions = [
  "Which scholarships may I qualify for?",
  "What documents are required for a scholarship?",
  "Explain post-matric scholarship eligibility.",
  "Are there scholarships for engineering students?",
];

const languages = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" },
];

export default function AssistantPage() {
  const [language, setLanguage] = useState("en");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeCitations, setActiveCitations] = useState<Citation[] | null>(
    null
  );

  async function sendMessage(
    event?: FormEvent<HTMLFormElement>,
    suggestedQuestion?: string
  ) {
    event?.preventDefault();

    const text = (suggestedQuestion ?? question).trim();

    if (!text || loading) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      content: text,
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: text,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "The assistant API is not connected yet. Connect your RAG backend to /api/assistant."
            : `The assistant request failed (${response.status}). Please try again.`
        );
      }

      const data = await response.json();

      if (typeof data.answer !== "string") {
        throw new Error(
          "The API response is missing an 'answer' string."
        );
      }

      const citations: Citation[] = Array.isArray(data.citations)
        ? data.citations.filter(
            (item: unknown): item is Citation =>
              typeof item === "object" &&
              item !== null &&
              "title" in item &&
              typeof item.title === "string"
          )
        : [];

      const assistantMessage: Message = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content: data.answer,
        citations,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/schemes"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            <span aria-hidden="true">←</span>
            Scholarship explorer
          </Link>

          <label className="flex items-center gap-2 text-sm text-gray-600">
            Language
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-blue-500"
            >
              {languages.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                🤖
              </div>

              <div>
                <p className="text-sm font-medium text-blue-100">
                  AI-powered scholarship discovery
                </p>

                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Scholarship Assistant
                </h1>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100">
              Ask questions about scholarships, eligibility, required
              documents, and application procedures. Responses should be
              grounded in your connected scheme documents.
            </p>
          </div>

          <div className="border-b border-gray-100 bg-blue-50/70 p-5 sm:p-6">
            <p className="mb-3 text-sm font-semibold text-gray-800">
              Suggested questions
            </p>

            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(undefined, item)}
                  className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-left text-sm text-blue-800 transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5 p-4 sm:p-6">
            {messages.length === 0 && (
              <div className="py-10 text-center">
                <div className="mb-4 text-4xl" aria-hidden="true">
                  💬
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                  How can I help you?
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Ask in your preferred language. Once connected, the
                  assistant will use retrieved scheme documents to answer
                  your questions.
                </p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl p-4 sm:max-w-[80%] ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 bg-gray-50 text-gray-800"
                  }`}
                >
                  <p className="mb-2 text-xs font-semibold opacity-70">
                    {message.role === "user" ? "You" : "AI Assistant"}
                  </p>

                  <p className="whitespace-pre-wrap text-sm leading-7">
                    {message.content}
                  </p>

                  {message.role === "assistant" &&
                    message.citations &&
                    message.citations.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCitations(message.citations ?? [])
                        }
                        className="mt-4 rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                      >
                        View sources ({message.citations.length})
                      </button>
                    )}
                </div>
              </div>
            ))}

            {loading && (
              <div
                role="status"
                className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500"
              >
                <span className="mr-2 inline-block animate-pulse">●</span>
                Searching scheme documents and preparing an answer...
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {error}
              </div>
            )}

            <form
              onSubmit={sendMessage}
              className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row"
            >
              <label htmlFor="assistant-question" className="sr-only">
                Ask a scholarship question
              </label>

              <input
                id="assistant-question"
                type="text"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about eligibility, documents, or deadlines..."
                disabled={loading}
                className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Thinking..." : "Send question"}
              </button>
            </form>

            <p className="text-xs leading-5 text-gray-500">
              Always verify important eligibility requirements and
              application deadlines against official documents.
            </p>
          </div>
        </section>

        {activeCitations !== null && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
            onClick={() => setActiveCitations(null)}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="citations-heading"
              className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2
                  id="citations-heading"
                  className="text-xl font-semibold text-gray-900"
                >
                  Sources and citations
                </h2>

                <button
                  type="button"
                  onClick={() => setActiveCitations(null)}
                  aria-label="Close citations"
                  className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {activeCitations.map((citation, index) => (
                  <article
                    key={`${citation.title}-${index}`}
                    className="rounded-xl border border-gray-200 p-4"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {citation.title}
                    </h3>

                    {citation.page !== undefined && (
                      <p className="mt-1 text-xs font-medium text-blue-700">
                        Page {citation.page}
                      </p>
                    )}

                    {citation.excerpt && (
                      <p className="mt-3 text-sm leading-6 text-gray-600">
                        {citation.excerpt}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
