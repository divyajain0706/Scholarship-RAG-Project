import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  CircleHelp,
  FileText,
  Search,
  UserRound,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";

const quickActions = [
  {
    title: "Find scholarships",
    description: "Explore schemes using eligibility filters.",
    href: "/schemes",
    icon: Search,
  },
  {
    title: "Ask the AI assistant",
    description: "Ask about criteria, benefits, or application steps.",
    href: "/assistant",
    icon: CircleHelp,
  },
  {
    title: "Update your profile",
    description: "Add the details used to assess eligibility.",
    href: "/profile",
    icon: UserRound,
  },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeading
        eyebrow="Student workspace"
        title="Your education journey, organized."
        description="Discover opportunities, check requirements, and keep your next steps in view."
        action={<Link href="/schemes"><Button>Explore schemes <ArrowRight size={16} /></Button></Link>}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Profile setup</p>
            <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-900"><UserRound size={19} /></span>
          </div>
          <p className="mt-4 text-xl font-bold text-slate-950">Personalize your search</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Add your education and eligibility details to make scheme discovery more relevant.</p>
          <Link href="/profile" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-900">Complete profile <ArrowRight size={15} /></Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Saved opportunities</p>
            <span className="rounded-xl bg-teal-50 p-2.5 text-teal-900"><Bookmark size={19} /></span>
          </div>
          <p className="mt-4 text-xl font-bold text-slate-950">Keep promising schemes close</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Bookmark opportunities as you explore them. Saved items will require persistence integration.</p>
          <Link href="/schemes" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-900">Browse schemes <ArrowRight size={15} /></Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Application progress</p>
            <span className="rounded-xl bg-amber-50 p-2.5 text-amber-900"><CalendarClock size={19} /></span>
          </div>
          <p className="mt-4 text-xl font-bold text-slate-950">Stay on top of next steps</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Use your tracker to organize documents, reviews, and award updates.</p>
          <Link href="/tracker" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-900">Open tracker <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Quick actions</h2>
              <p className="mt-1 text-sm text-slate-500">Start with the task you need today.</p>
            </div>
            <span className="rounded-xl bg-slate-100 p-2 text-slate-600"><CheckCircle2 size={20} /></span>
          </div>
          <div className="mt-5 space-y-3">
            {quickActions.map(({ title, description, href, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40">
                <span className="rounded-xl bg-indigo-50 p-3 text-indigo-900"><Icon size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-950">{title}</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="inline-flex rounded-xl bg-teal-50 p-3 text-teal-900"><FileText size={21} /></span>
          <h2 className="mt-4 text-lg font-bold text-slate-950">Verify before you apply</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Scheme rules and deadlines can change. Check the official notice, required documents, and application portal before relying on any summary.</p>
          <Link href="/assistant"><Button variant="outline" className="mt-5 w-full">Ask about a scheme <ArrowRight size={16} /></Button></Link>
        </aside>
      </section>
      <p className="mt-6 text-xs leading-5 text-slate-500">This initial dashboard uses explanatory content only. Live scheme counts, match scores, deadlines, and application data should be displayed after verified backend integration.</p>
    </AppShell>
  );
}
