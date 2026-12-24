
import Link from "next/link";

const features = [
  {
    icon: "🔎",
    title: "Scholarship Explorer",
    description:
      "Search and filter scholarship opportunities by category and eligibility.",
    href: "/schemes",
    action: "Explore schemes",
  },
  {
    icon: "🤖",
    title: "Multilingual AI Assistant",
    description:
      "Ask questions about scholarship rules and receive document-grounded answers when the RAG backend is connected.",
    href: "/assistant",
    action: "Ask the assistant",
  },
  {
    icon: "👤",
    title: "Student Eligibility Profile",
    description:
      "Maintain the education and financial details used for personalized scheme matching.",
    href: "/profile",
    action: "Set up profile",
  },
  {
    icon: "📋",
    title: "Application Tracker",
    description:
      "Organize scholarships and monitor your application progress in one place.",
    href: "/tracker",
    action: "Track applications",
  },
  {
    icon: "📅",
    title: "Deadline Dashboard",
    description:
      "Review the dates you have recorded and plan your next steps.",
    href: "/deadlines",
    action: "View deadlines",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              Your education. More opportunities.
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Find the support you need to{" "}
              <span className="text-blue-600">move forward.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600">
              Explore government scholarships, understand eligibility
              requirements, ask questions about scheme documents, and
              organize your applications with one student-focused
              scholarship navigator.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/schemes"
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Explore scholarships →
              </Link>

              <Link
                href="/assistant"
                className="rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Ask AI Assistant
              </Link>
            </div>

            <p className="mt-5 text-xs leading-5 text-gray-500">
              Always verify eligibility and deadlines against official
              government documents before applying.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
              <div className="text-4xl" aria-hidden="true">
                🎓
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                Your scholarship journey, organized.
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                From discovering opportunities to tracking applications,
                keep your next steps in one place.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-lg font-bold text-gray-900">Discover</p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Find relevant schemes
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-lg font-bold text-gray-900">Understand</p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Review requirements
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-lg font-bold text-gray-900">Track</p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Manage your progress
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Platform features
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Everything starts with the right information.
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Explore the tools available in your scholarship navigator.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.href}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                  {feature.icon}
                </div>

                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                  {feature.description}
                </p>

                <Link
                  href={feature.href}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  {feature.action} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <h2 className="font-semibold text-amber-900">
            Information and eligibility notice
          </h2>

          <p className="mt-2 text-sm leading-6 text-amber-800">
            This project currently contains demonstration scholarship
            records. Real scheme data, verified official citations,
            personalized eligibility matching, and automatic deadline
            alerts depend on integrating the relevant backend services.
          </p>
        </div>
      </section>
    </main>
  );
}
