"use client";

import { CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CREATOR_PROFILE } from "@/constants/creator";
import { SectionHeading } from "../base/SectionHeading";
import { TiltCard } from "../effects/TiltCard";

export default function CreatorAbout() {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-20 scroll-mt-4 sm:scroll-mt-6 bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
          <SectionHeading index="01" eyebrow="Giới thiệu bản thân" title="Kể chuyện bằng hình ảnh" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/portrait.jpg"
                alt={personal.name}
                className="w-20 h-20 rounded-full object-cover object-[center_20%] border-2 border-emerald-500/50 shadow-lg"
              />
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">{personal.name}</h3>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{CREATOR_PROFILE.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{personal.location}</p>
              </div>
            </div>

            <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {CREATOR_PROFILE.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CREATOR_PROFILE.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {CREATOR_PROFILE.stats.map((stat) => (
              <TiltCard key={stat.label} className="rounded-2xl" maxTilt={10}>
                <div className="p-6 h-full rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 shadow-sm hover:border-emerald-500/40 transition-all text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
