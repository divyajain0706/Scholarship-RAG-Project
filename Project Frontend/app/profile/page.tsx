
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

interface StudentProfile {
  fullName: string;
  education: string;
  state: string;
  category: string;
  annualIncome: string;
  percentage: string;
  gender: string;
  disability: string;
}

const initialProfile: StudentProfile = {
  fullName: "",
  education: "",
  state: "",
  category: "",
  annualIncome: "",
  percentage: "",
  gender: "",
  disability: "No",
};

export default function ProfilePage() {
  const [profile, setProfile] =
    useState<StudentProfile>(initialProfile);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem("scholarship-profile");

      if (storedProfile) {
        setProfile({
          ...initialProfile,
          ...JSON.parse(storedProfile),
        });
      }
    } catch {
      localStorage.removeItem("scholarship-profile");
    }
  }, []);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      localStorage.setItem(
        "scholarship-profile",
        JSON.stringify(profile)
      );

      setSaved(true);
    } catch {
      setSaved(false);
      alert("Unable to save your profile in this browser.");
    }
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

        <section className="mb-8 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-blue-100">
            Personalized discovery
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your student profile
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            Enter your details to help identify scholarship opportunities
            that may fit your circumstances.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
        >
          <section>
            <h2 className="mb-1 text-xl font-semibold text-gray-900">
              Personal information
            </h2>

            <p className="mb-5 text-sm text-gray-500">
              Provide only the information needed for scheme matching.
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  State / UT
                </label>

                <select
                  id="state"
                  name="state"
                  value={profile.state}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select state / UT</option>
                  {[
                    "Andhra Pradesh",
                    "Arunachal Pradesh",
                    "Assam",
                    "Bihar",
                    "Chhattisgarh",
                    "Goa",
                    "Gujarat",
                    "Haryana",
                    "Himachal Pradesh",
                    "Jharkhand",
                    "Karnataka",
                    "Kerala",
                    "Madhya Pradesh",
                    "Maharashtra",
                    "Manipur",
                    "Meghalaya",
                    "Mizoram",
                    "Nagaland",
                    "Odisha",
                    "Punjab",
                    "Rajasthan",
                    "Sikkim",
                    "Tamil Nadu",
                    "Telangana",
                    "Tripura",
                    "Uttar Pradesh",
                    "Uttarakhand",
                    "West Bengal",
                    "Delhi",
                    "Jammu and Kashmir",
                    "Ladakh",
                    "Puducherry",
                  ].map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Gender (if relevant to eligibility)
                </label>

                <select
                  id="gender"
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Prefer not to specify</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Social category (if applicable)
                </label>

                <select
                  id="category"
                  name="category"
                  value={profile.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Prefer not to specify</option>
                  <option value="General">General</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="OBC">OBC</option>
                  <option value="EWS">EWS</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </section>

          <section className="border-t border-gray-100 pt-7">
            <h2 className="mb-5 text-xl font-semibold text-gray-900">
              Education and financial details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="education"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Current education level
                </label>

                <select
                  id="education"
                  name="education"
                  value={profile.education}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select education level</option>
                  <option value="School">School</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Undergraduate">Undergraduate degree</option>
                  <option value="Postgraduate">Postgraduate degree</option>
                  <option value="PhD">PhD / Research</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="annualIncome"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Annual family income (₹)
                </label>

                <input
                  id="annualIncome"
                  name="annualIncome"
                  type="number"
                  min="0"
                  step="1"
                  value={profile.annualIncome}
                  onChange={handleChange}
                  placeholder="e.g. 250000"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="percentage"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Latest percentage / equivalent
                </label>

                <input
                  id="percentage"
                  name="percentage"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={profile.percentage}
                  onChange={handleChange}
                  placeholder="e.g. 85.5"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="disability"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Disability-related eligibility
                </label>

                <select
                  id="disability"
                  name="disability"
                  value={profile.disability}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                  <option value="Prefer not to specify">
                    Prefer not to specify
                  </option>
                </select>
              </div>
            </div>
          </section>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
            <strong>Privacy note:</strong> This version saves your profile
            in this browser's local storage. It does not yet send your
            information to the RAG backend. Avoid entering sensitive
            identification numbers or documents.
          </div>

          {saved && (
            <p
              role="status"
              className="rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700"
            >
              Profile saved successfully in this browser.
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Save profile
            </button>

            <Link
              href="/schemes"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Explore scholarships
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
