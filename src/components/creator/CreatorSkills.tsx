"use client";

import { CheckCircle, Clapperboard, ImageIcon, Scissors, Users } from "lucide-react";
import { CREATOR_SKILLS } from "@/constants/creator";
import { SectionHeading } from "../base/SectionHeading";
import { TiltCard } from "../effects/TiltCard";

const ICONS = [Clapperboard, ImageIcon, Scissors, Users];

export default function CreatorSkills() {
  return (
    <section id="skills" className="py-16 sm:py-20 scroll-mt-4 sm:scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
          <SectionHeading index="02" eyebrow="Hộp công cụ sáng tạo" title="Kỹ năng" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CREATOR_SKILLS.map((group, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <TiltCard key={group.title} className="rounded-3xl" maxTilt={6}>
                <div className="p-7 h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500/40 transition-all">
                  <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{group.title}</h3>
                  </div>

                  <ul className="space-y-3">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex items-center justify-between gap-2"
                      >
                        <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 shrink-0">
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
