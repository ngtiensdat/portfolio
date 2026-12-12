"use client";

import Image from "next/image";
import { CheckCircle, Play } from "lucide-react";
import { CREATOR_CAPABILITIES, type Capability } from "@/constants/creator";
import { SectionHeading } from "../base/SectionHeading";
import { TiltCard } from "../effects/TiltCard";

function Evidence({ title, video }: { title: string; video: NonNullable<Capability["video"]> }) {
  const frame = (
    <div className="relative h-72 bg-slate-950">
      <Image src={video.image} alt={`Khung hình minh chứng: ${title}`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-contain" />
      {video.url && (
        <span className="absolute inset-0 flex items-center justify-center bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl group-hover:scale-110 transition-transform">
            <Play className="h-6 w-6 fill-current" />
          </span>
        </span>
      )}
    </div>
  );

  if (!video.url) return frame;
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Xem video: ${title}`} className="group block">
      {frame}
    </a>
  );
}

export default function CreatorCapabilities() {
  return (
    <section id="capabilities" className="py-16 sm:py-20 scroll-mt-4 sm:scroll-mt-6 bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
          <SectionHeading index="03" eyebrow="Năng lực theo công việc" title="Em làm được gì trong một tập phim" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CREATOR_CAPABILITIES.map((item) => (
            <TiltCard key={item.title} className="rounded-2xl" maxTilt={6}>
              <article className="h-full overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500/40 transition-all">
                {item.video && <Evidence title={item.title} video={item.video} />}
                <div className="p-6">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">{item.title}</h3>
                <ul className="space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
