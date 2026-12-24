
"use client";

interface SchemeFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
}

export default function SchemeFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: SchemeFiltersProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_240px]">
        <div>
          <label
            htmlFor="scheme-search"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Search scholarships
          </label>

          <div className="relative">
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            >
              🔍
            </span>

            <input
              id="scheme-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by scheme name, provider, or keyword..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="scheme-category"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Scheme category
          </label>

          <select
            id="scheme-category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          >
            <option value="All">All categories</option>

            {categories
              .filter((item) => item !== "All")
              .map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-gray-500">
          Find schemes that match your education and financial needs.
        </p>

        {(search || category !== "All") && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              onCategoryChange("All");
            }}
            className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
