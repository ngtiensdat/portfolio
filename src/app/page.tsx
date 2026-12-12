import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clapperboard, Code2 } from "lucide-react";
import { PERSONAL_DATA } from "@/constants/portfolio";

export const metadata: Metadata = {
  title: `${PERSONAL_DATA.name} | Developer & AI Video Creator`,
  description: "Chọn hồ sơ muốn xem: Lập trình Web hoặc Sáng tạo video AI.",
};

const TRACKS = [
  {
    href: "/dev",
    icon: Code2,
    label: "Developer",
    title: "Lập trình Web Full-Stack",
    text: "Dự án phần mềm, kỹ năng, kinh nghiệm thực tập, chứng chỉ và CV.",
    tags: ["Next.js", "NestJS", "Java Spring Boot"],
    accent: "hover:border-emerald-400 focus-visible:border-emerald-400",
    tone: "text-emerald-400",
  },
  {
    href: "/creator",
    icon: Clapperboard,
    label: "AI Video Creator",
    title: "Video ngắn dạng dọc bằng AI",
    text: "Video dọc, cách viết kịch bản và quy trình dựng với công cụ AI.",
    tags: ["Kịch bản", "Giọng đọc", "Dựng video"],
    accent: "hover:border-amber-400 focus-visible:border-amber-400",
    tone: "text-amber-400",
  },
];

export default function Gateway() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-[#07090b] text-slate-100">
      <p className="text-sm font-medium text-slate-400">Portfolio</p>
      <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-center">{PERSONAL_DATA.name}</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-400 text-center">Anh chị muốn xem kinh nghiệm nào ạ?</p>

      <nav aria-label="Chọn hồ sơ" className="mt-10 grid w-full max-w-4xl gap-5 md:grid-cols-2">
        {TRACKS.map(({ href, icon: Icon, label, title, text, tags, accent, tone }) => (
          <Link
            key={href}
            href={href}
            className={`group flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9 outline-none transition-all hover:-translate-y-1 hover:bg-white/[0.06] ${accent}`}
          >
            <Icon className={`w-9 h-9 ${tone}`} />
            <span className={`mt-6 text-xs font-bold uppercase tracking-widest ${tone}`}>{label}</span>
            <span className="mt-2 text-xl sm:text-2xl font-bold">{title}</span>
            <span className="mt-3 text-sm leading-relaxed text-slate-400">{text}</span>
            <span className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                  {tag}
                </span>
              ))}
            </span>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              Xem hồ sơ
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
