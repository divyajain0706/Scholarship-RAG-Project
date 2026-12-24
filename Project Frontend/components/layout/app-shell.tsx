import type { ReactNode } from "react";
import { Bell, Search } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <Sidebar />
      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 hidden h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-8 backdrop-blur lg:flex">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Search size={17} />
            <span>Find support for your education</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-950">
                S
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Student workspace</p>
                <p className="text-xs text-slate-500">Personal scholarship hub</p>
              </div>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pt-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white px-6 py-5 text-center text-xs text-slate-500 lg:ml-0">
          Scholarship Navigator · Verify eligibility and deadlines against official sources.
        </footer>
      </div>
    </div>
  );
}
