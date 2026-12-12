import { CREATOR_STEPS } from "@/constants/creator";
import { SectionHeading } from "../base/SectionHeading";

export default function CreatorWorkflow() {
  return (
    <section id="workflow" className="py-16 sm:py-20 scroll-mt-4 sm:scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
          <SectionHeading index="04" eyebrow="Cách em làm việc" title="Quy trình sản xuất" />
        </div>

        <ol className="relative max-w-3xl mx-auto pl-6 sm:pl-8 border-l-2 border-emerald-500/30 dark:border-emerald-500/20 space-y-8">
          {CREATOR_STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[41px] sm:-left-[49px] top-4 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-500 flex items-center justify-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {i + 1}
              </span>
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500/40 transition-all">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
