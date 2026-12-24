
import Link from "next/link";

export interface Scheme {
  id: string;
  name: string;
  description: string;
  provider: string;
  category: string;
  award: string;
  eligibility: string;
  deadline: string;
  tags?: string[];
}

interface SchemeCardProps {
  scheme: Scheme;
}

export default function SchemeCard({ scheme }: SchemeCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
          🎓
        </div>

        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          {scheme.category}
        </span>
      </div>

      <p className="mb-1 text-sm font-medium text-blue-700">
        {scheme.provider}
      </p>

      <h2 className="mb-2 text-lg font-semibold text-gray-900">
        {scheme.name}
      </h2>

      <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">
        {scheme.description}
      </p>

      <div className="mb-4 space-y-3 rounded-xl bg-gray-50 p-4">
        <div>
          <p className="text-xs text-gray-500">Award / Benefits</p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            {scheme.award}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Eligibility</p>
          <p className="mt-1 text-sm text-gray-700">
            {scheme.eligibility}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Application deadline</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {scheme.deadline}
          </p>
        </div>
      </div>

      {scheme.tags && scheme.tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {scheme.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-2">
        <Link
          href={`/schemes/${scheme.id}`}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          View Details
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
