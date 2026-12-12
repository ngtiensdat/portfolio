"use client";

import { portfolioData } from "@/data/portfolioData";
import { CREATOR_PROFILE } from "@/constants/creator";
import { ScrambleText } from "../effects/ScrambleText";

export default function CreatorHero() {
  const { personal } = portfolioData;

  return (
    <section className="relative pt-28 pb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent">
            <ScrambleText text={personal.name} />
          </span>
        </h1>
        <p className="mt-2 text-lg font-bold text-slate-700 dark:text-slate-200">{CREATOR_PROFILE.title}</p>
        <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {CREATOR_PROFILE.subtitle}
        </p>
      </div>
    </section>
  );
}
