
import Link from "next/link";
import { notFound } from "next/navigation";
import { demoSchemes } from "@/lib/demo-schemes";

interface SchemeDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function SchemeDetailsPage({
  params,
}: SchemeDetailsPageProps) {
  const { id } = await params;

  const scheme = demoSchemes.find((item) => item.id === id);

  if (!scheme) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/schemes"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <span aria-hidden="true">←</span>
          Back to scholarships
        </Link>

        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
              🎓
            </div>

            <p className="mb-2 text-sm font-medium text-blue-100">
              {scheme.provider}
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {scheme.name}
            </h1>

            <span className="mt-4 inline-block rounded-full bg-white/15 px-3 py-1 text-sm">
              {scheme.category}
            </span>
          </div>

          <div className="space-y-8 p-6 sm:p-10">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                About this scheme
              </h2>

              <p className="leading-7 text-gray-600">
                {scheme.description}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-blue-50 p-5">
                <p className="text-sm text-blue-700">
                  Award / Benefits
                </p>

                <p className="mt-2 text-lg font-semibold text-gray-900">
                  {scheme.award}
                </p>
              </div>

              <div className="rounded-2xl bg-indigo-50 p-5">
                <p className="text-sm text-indigo-700">
                  Application deadline
                </p>

                <p className="mt-2 text-lg font-semibold text-gray-900">
                  {scheme.deadline}
                </p>
              </div>
            </div>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Eligibility criteria
              </h2>

              <p className="rounded-xl border border-gray-200 bg-gray-50 p-5 leading-7 text-gray-700">
                {scheme.eligibility}
              </p>
            </section>

            {scheme.tags && scheme.tags.length > 0 && (
              <section>
                <h2 className="mb-3 text-xl font-semibold text-gray-900">
                  Categories and keywords
                </h2>

                <div className="flex flex-wrap gap-2">
                  {scheme.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-semibold text-amber-900">
                Verify before applying
              </h2>

              <p className="mt-2 text-sm leading-6 text-amber-800">
                This is a demonstration record. Official eligibility rules,
                award amounts, application links, and deadlines have not
                been verified. Check the official scheme documents before
                making an application.
              </p>
            </section>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/profile"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Check my eligibility
              </Link>

              <Link
                href="/schemes"
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Explore other schemes
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
