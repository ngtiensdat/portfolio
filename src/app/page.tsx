import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clapperboard, Code2 } from "lucide-react";
import { PERSONAL_DATA } from "@/constants/portfolio";

export const metadata: Metadata = {
  title: `${PERSONAL_DATA.name} | Developer & AI Video Creator`,
};

const TRACKS = [
  { href: "/dev", icon: Code2, label: "Developer" },
  { href: "/creator", icon: Clapperboard, label: "AI Video Creator" },
];

export default function Gateway() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50 dark:bg-[#060e0a] text-slate-900 dark:text-slate-100">
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-center">{PERSONAL_DATA.name}</h1>

      <nav aria-label="Chọn hồ sơ" className="mt-10 grid w-full max-w-2xl gap-5 sm:grid-cols-2">
        {TRACKS.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col items-center gap-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-6 py-12 shadow-sm outline-none transition-all hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-xl focus-visible:border-emerald-500"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
              <Icon className="h-8 w-8" />
            </span>
            <span className="inline-flex items-center gap-2 text-lg font-bold">
              {label}
              <ArrowRight className="h-4 w-4 text-emerald-500 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
