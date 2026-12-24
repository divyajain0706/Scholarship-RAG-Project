
"use client";

import { useMemo, useState } from "react";
import SchemeCard from "@/components/schemes/scheme-card";
import SchemeFilters from "@/components/schemes/scheme-filters";
import {
  demoSchemes,
  schemeCategories,
} from "@/lib/demo-schemes";

export default function SchemesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [savedSchemes, setSavedSchemes] = useState<string[]>([]);

  const filteredSchemes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoSchemes.filter((scheme) => {
      const matchesCategory =
        category === "All" || scheme.category === category;

      const searchableText = [
        scheme.name,
        scheme.description,
        scheme.provider,
        scheme.category,
        scheme.eligibility,
        ...(scheme.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        query.length === 0 || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  function toggleSaved(id: string) {
    setSavedSchemes((previous) =>
      previous.includes(id)
        ? previous.filter((savedId) => savedId !== id)
        : [...previous, id]
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-blue-100">
            Scholarship Navigator
          </p>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Discover opportunities for your education
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            Explore scholarships and government assistance opportunities
            in one place. Search, filter, and save schemes you want to
            investigate.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-xl bg-white/10 px-4 py-3">
              <p className="text-2xl font-bold">{demoSchemes.length}</p>
              <p className="text-xs text-blue-100">Demo records</p>
            </div>

            <div className="rounded-xl bg-white/10 px-4 py-3">
              <p className="text-2xl font-bold">{savedSchemes.length}</p>
              <p className="text-xs text-blue-100">Saved schemes</p>
            </div>
          </div>
        </section>

        <div className="mb-6">
          <SchemeFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            categories={schemeCategories}
          />
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Explore scholarships
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredSchemes.length}{" "}
              {filteredSchemes.length === 1 ? "result" : "results"} found
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Reset search
          </button>
        </div>

        {filteredSchemes.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredSchemes.map((scheme) => (
              <div key={scheme.id} className="relative">
                <SchemeCard scheme={scheme} />

                <button
                  type="button"
                  onClick={() => toggleSaved(scheme.id)}
                  aria-pressed={savedSchemes.includes(scheme.id)}
                  aria-label={
                    savedSchemes.includes(scheme.id)
                      ? `Unsave ${scheme.name}`
                      : `Save ${scheme.name}`
                  }
                  className="absolute right-4 top-4 z-10 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm transition hover:bg-gray-50"
                >
                  {savedSchemes.includes(scheme.id) ? "♥ Saved" : "♡ Save"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mb-3 text-4xl" aria-hidden="true">
              🔎
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              No scholarships found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try a different keyword or select another category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              Clear filters
            </button>
          </div>
        )}

        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>Demo mode:</strong> The displayed records are sample data,
          not verified official schemes. Confirm eligibility, award details,
          and deadlines using the official scheme documents before applying.
        </p>
      </div>
    </main>
  );
}
