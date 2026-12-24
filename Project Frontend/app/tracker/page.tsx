
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

type ApplicationStatus = "Saved" | "Planning" | "Applied" | "Completed";

interface Application {
  id: string;
  schemeName: string;
  deadline: string;
  status: ApplicationStatus;
  notes: string;
}

const columns: ApplicationStatus[] = [
  "Saved",
  "Planning",
  "Applied",
  "Completed",
];

const statusStyles: Record<ApplicationStatus, string> = {
  Saved: "bg-gray-100 text-gray-700",
  Planning: "bg-blue-100 text-blue-700",
  Applied: "bg-amber-100 text-amber-800",
  Completed: "bg-green-100 text-green-700",
};

export default function TrackerPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [schemeName, setSchemeName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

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
      setError("Could not load saved applications from this browser.");
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(
        "scholarship-applications",
        JSON.stringify(applications)
      );
    } catch {
      setError("Could not save changes in this browser.");
    }
  }, [applications, loaded]);

  function addApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = schemeName.trim();

    if (!name) return;

    const newApplication: Application = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      schemeName: name,
      deadline,
      status: "Saved",
      notes: notes.trim(),
    };

    setApplications((previous) => [...previous, newApplication]);
    setSchemeName("");
    setDeadline("");
    setNotes("");
    setError("");
  }

  function updateStatus(id: string, status: ApplicationStatus) {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, status }
          : application
      )
    );
  }

  function updateNotes(id: string, newNotes: string) {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, notes: newNotes }
          : application
      )
    );
  }

  function deleteApplication(id: string) {
    setApplications((previous) =>
      previous.filter((application) => application.id !== id)
    );
  }

  const appliedCount = applications.filter(
    (application) =>
      application.status === "Applied" ||
      application.status === "Completed"
  ).length;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <Link
            href="/schemes"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            <span aria-hidden="true">←</span>
            Scholarship explorer
          </Link>
        </div>

        <section className="mb-8 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-blue-100">
            Stay organized
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Application Tracker
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            Keep track of scholarship opportunities, application deadlines,
            progress, and personal notes in one place.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-lg">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-2xl font-bold">{applications.length}</p>
              <p className="text-sm text-blue-100">Total tracked</p>
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-2xl font-bold">{appliedCount}</p>
              <p className="text-sm text-blue-100">
                Applied / completed
              </p>
            </div>
          </div>
        </section>

        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-1 text-xl font-semibold text-gray-900">
            Add an application
          </h2>

          <p className="mb-5 text-sm text-gray-500">
            Start tracking a scholarship you want to apply for.
          </p>

          <form onSubmit={addApplication} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="schemeName"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Scholarship name
                </label>

                <input
                  id="schemeName"
                  value={schemeName}
                  onChange={(event) => setSchemeName(event.target.value)}
                  placeholder="Enter scholarship name"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="deadline"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Application deadline (optional)
                </label>

                <input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(event) => setDeadline(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Notes (optional)
              </label>

              <textarea
                id="notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Documents needed, next steps, or reminders..."
                rows={3}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Add application
            </button>
          </form>
        </section>

        {error && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mb-5">
          <h2 className="text-xl font-semibold text-gray-900">
            Your application board
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update each application as you make progress.
          </p>
        </div>

        {!loaded ? (
          <p className="rounded-xl bg-white p-6 text-sm text-gray-500">
            Loading your applications...
          </p>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <div className="mb-3 text-4xl" aria-hidden="true">
              📋
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              Your tracker is empty
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Add your first scholarship above to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
            {columns.map((column) => {
              const columnApplications = applications.filter(
                (application) => application.status === column
              );

              return (
                <section
                  key={column}
                  className="min-w-0 rounded-2xl border border-gray-200 bg-gray-100/70 p-3"
                >
                  <div className="mb-3 flex items-center justify-between gap-2 px-1 py-2">
                    <h3 className="font-semibold text-gray-800">
                      {column}
                    </h3>

                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-gray-600">
                      {columnApplications.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {columnApplications.map((application) => (
                      <article
                        key={application.id}
                        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                      >
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[column]}`}
                        >
                          {column}
                        </span>

                        <h4 className="mt-3 break-words font-semibold text-gray-900">
                          {application.schemeName}
                        </h4>

                        {application.deadline && (
                          <p className="mt-2 text-xs text-gray-500">
                            Deadline: {application.deadline}
                          </p>
                        )}

                        <label
                          htmlFor={`notes-${application.id}`}
                          className="mb-1 mt-4 block text-xs font-medium text-gray-600"
                        >
                          Notes
                        </label>

                        <textarea
                          id={`notes-${application.id}`}
                          value={application.notes}
                          onChange={(event) =>
                            updateNotes(application.id, event.target.value)
                          }
                          rows={2}
                          placeholder="Add a note..."
                          className="w-full resize-y rounded-lg border border-gray-200 p-2 text-xs outline-none focus:border-blue-500"
                        />

                        <label
                          htmlFor={`status-${application.id}`}
                          className="mb-1 mt-3 block text-xs font-medium text-gray-600"
                        >
                          Update status
                        </label>

                        <select
                          id={`status-${application.id}`}
                          value={application.status}
                          onChange={(event) =>
                            updateStatus(
                              application.id,
                              event.target.value as ApplicationStatus
                            )
                          }
                          className="w-full rounded-lg border border-gray-200 bg-white p-2 text-xs outline-none focus:border-blue-500"
                        >
                          {columns.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => deleteApplication(application.id)}
                          className="mt-3 text-xs font-medium text-red-600 hover:text-red-800"
                        >
                          Remove application
                        </button>
                      </article>
                    ))}

                    {columnApplications.length === 0 && (
                      <p className="rounded-xl border border-dashed border-gray-300 bg-white/60 px-3 py-6 text-center text-xs text-gray-400">
                        No applications here yet
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <p className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
          <strong>Storage:</strong> Applications are saved in this browser
          using local storage. They are not synced between devices or
          accounts, and deadline reminders are not sent automatically.
        </p>
      </div>
    </main>
  );
}
