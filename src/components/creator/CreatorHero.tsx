"use client";

import { ArrowDown, Clapperboard, Mail, Send, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CREATOR_PROFILE } from "@/constants/creator";
import { ScrambleText } from "../effects/ScrambleText";

export default function CreatorHero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-gradient-to-tr from-emerald-500/20 via-teal-500/15 to-emerald-400/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{personal.status}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Xin chào anh chị ạ, em là <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent">
              <ScrambleText text={personal.name} />
            </span>
          </h1>

          <div className="mt-4 flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-700 dark:text-slate-200">
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
            <ScrambleText text={CREATOR_PROFILE.title} hoverTrigger={false} />
          </div>

          <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            {CREATOR_PROFILE.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-700 hover:to-teal-700 rounded-xl shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-all"
            >
              <span>Xem năng lực</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-xl hover:-translate-y-0.5 transition-all"
            >
              <span>Liên hệ phỏng vấn</span>
              <Send className="w-4 h-4 text-emerald-500" />
            </a>
          </div>

          <a
            href={`mailto:${personal.email}`}
            className="mt-8 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-emerald-500"
          >
            <Mail className="w-4 h-4" />
            {personal.email}
          </a>
        </div>

        {/* Khung quy trình, cùng kiểu cửa sổ terminal của phần Dev */}
        <div className="lg:col-span-6 w-full rounded-2xl border border-emerald-500/20 bg-[#0c1a14] shadow-2xl overflow-hidden font-mono">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-emerald-500/20">
            <span className="w-3 h-3 rounded-full bg-rose-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Clapperboard className="w-3.5 h-3.5" /> quy-trinh-san-xuat
            </span>
          </div>
          <ol className="p-5 space-y-2.5 text-sm text-slate-300">
            {CREATOR_PROFILE.pipeline.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="text-emerald-400">{String(i + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
