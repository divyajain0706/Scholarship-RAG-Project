
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "ScholarGuide | Scholarship Navigator",
  description:
    "Explore scholarships, understand eligibility, ask questions about scheme documents, and track applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        {children}

        <footer className="border-t border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-500">
          <p>
            ScholarGuide — Scholarship & Government Scheme Eligibility
            Navigator
          </p>
          <p className="mt-1 text-xs">
            Verify scheme information with official sources before applying.
          </p>
        </footer>
      </body>
    </html>
  );
}
