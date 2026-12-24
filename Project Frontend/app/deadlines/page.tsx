
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Application {
  id: string;
  schemeName: string;
  deadline: string;
  status: "Saved" | "Planning" | "Applied" | "Completed";
  notes: string;
}

export default function DeadlinesPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("scholarship-applications");

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          setApplications(parsed as Application[]);
        }
      }
    } catch {
      setApplications([]);
    } finally {
      setLoaded(true);
    }
  }, []);

  const datedApplications = applications
    .filter((application) => application.deadline)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function getDeadlineLabel(deadline: string) {
    const date = new Date(`${deadline}T00:00:00`);
    const difference = Math.ceil(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
      return { label: "Past deadline", style: "bg-red-100 text-red-700" };
    }

    if (difference === 0) {
      return { label: "Due today", style: "bg-amber-100 text-amber-800" };
    }

    if (difference <= 7) {
      return {
        label: `${difference} day${difference === 1 ? "" : "s"} left`,
        style: "bg-amber-100 text-amber-800",
      };
    }

    return {
      label: `${difference} days left`,
      style: "bg-green-100 text-green-700",
    };
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/tracker"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <span aria-hidden="true">←</span>
          Application tracker
        </Link>

        <section className="mb-8 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-blue-100">
            Stay on schedule
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Scholarship Deadlines
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            View upcoming dates for the scholarships you are tracking and
            plan your applications in advance.
          </p>
        </section>

        {!loaded ? (
          <div className="rounded-2xl bg-white p-6 text-sm text-gray-500">
            Loading deadlines...
          </div>
        ) : datedApplications.length === 0 ? (
          <section className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mb-3 text-4xl" aria-hidden="true">
              📅
            </div>

            <h2 className="text-lg font-semibold text-gray-900">
              No deadlines added yet
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Add scholarship applications and their dates in the tracker
              to see them here.
            </p>

            <Link
              href="/tracker"
              className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              Open application tracker
            </Link>
          </section>
        ) : (
          <section className="space-y-4">
            {datedApplications.map((application) => {
              const deadline = getDeadlineLabel(application.deadline);

              return (
                <article
                  key={application.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h2 className="break-words text-lg font-semibold text-gray-900">
                      {application.schemeName}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      Deadline:{" "}
                      <time dateTime={application.deadline}>
                        {new Date(
                          `${application.deadline}T00:00:00`
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Application status: {application.status}
                    </p>
                  </div>

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${deadline.style}`}
                  >
                    {deadline.label}
                  </span>
                </article>
              );
            })}
          </section>
        )}

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>Important:</strong> These dates come from your manually
          entered tracker records. This page does not yet fetch official
          government deadlines or send automatic reminders. Verify each
          deadline with the official scheme source.
        </div>
      </div>
    </main>
  );
}
