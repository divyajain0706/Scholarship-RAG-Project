"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellRing,
  BookOpenCheck,
  Compass,
  LayoutDashboard,
  MessageCircle,
  UserRound,
  BookmarkCheck,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/schemes", label: "Find schemes", icon: Compass },
  { href: "/assistant", label: "AI assistant", icon: MessageCircle },
  { href: "/tracker", label: "My applications", icon: BookOpenCheck },
  { href: "/deadlines", label: "Deadlines", icon: BellRing },
  { href: "/profile", label: "My profile", icon: UserRound },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = (
    <>
      <Link href="/" className="mb-9 flex items-center gap-3 px-2" onClick={() => setMobileOpen(false)}>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-900 text-white">
          <GraduationCap size={23} />
        </span>
        <span>
          <span className="block text-sm font-bold text-slate-950">ScholarPath</span>
          <span className="block text-xs text-slate-500">Scholarship navigator</span>
        </span>
      </Link>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
        Workspace
      </p>
      <nav aria-label="Main navigation" className="space-y-1">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href === "/schemes" && pathname.startsWith("/schemes/"));
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition",
                active
                  ? "bg-indigo-50 text-indigo-950"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
              )}
            >
              <Icon size={18} strokeWidth={1.8} />
              {label}
              {href === "/deadlines" ? (
                <span className="ml-auto h-2 w-2 rounded-full bg-amber-500" aria-label="Upcoming deadlines" />
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-2xl border border-teal-100 bg-teal-50 p-4">
        <div className="mb-2 flex items-center gap-2 text-teal-950">
          <BookmarkCheck size={17} />
          <span className="text-sm font-semibold">Your next step</span>
        </div>
        <p className="text-xs leading-5 text-teal-900">
          Complete your profile to help identify schemes that may fit your circumstances.
        </p>
        <Link href="/profile" className="mt-3 inline-flex text-xs font-bold text-teal-900 underline underline-offset-4">
          Complete profile
        </Link>
      </div>
    </>
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-950">
          <GraduationCap className="text-indigo-900" size={23} />
          ScholarPath
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-slate-200 bg-white px-4 py-6 transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {links}
      </aside>
    </>
  );
}
