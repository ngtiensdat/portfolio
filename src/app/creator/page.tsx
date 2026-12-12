import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { PERSONAL_DATA } from "@/constants/portfolio";
import { CREATOR_SHOTS, CREATOR_STEPS, CREATOR_TOOLS, CREATOR_VIDEOS } from "@/constants/creator";

export const metadata: Metadata = {
  title: `${PERSONAL_DATA.name} | AI Video Creator`,
  description: "Video dọc làm với công cụ AI: kịch bản, quy trình dựng.",
};

const HEADING = "text-2xl sm:text-3xl font-bold tracking-tight";

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-[#0b0908] text-stone-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0908]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 hover:text-amber-400">
            <ArrowLeft className="h-4 w-4" />
            Đổi hướng
          </Link>
          <nav aria-label="Mục trang" className="flex gap-4 text-sm text-stone-400">
            <a href="#videos" className="hover:text-amber-400">Video</a>
            {CREATOR_SHOTS.length > 0 && <a href="#storyboard" className="hover:text-amber-400">Storyboard</a>}
            <a href="#quy-trinh" className="hover:text-amber-400">Quy trình</a>
            <a href="#lien-he" className="hover:text-amber-400">Liên hệ</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-16 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">AI Video Creator</p>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl font-extrabold tracking-tight">
            Kể chuyện ngắn, dọc, giữ người xem đến giây cuối
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-stone-400">
            Em là {PERSONAL_DATA.name}. Đây là các dự án thực hành cá nhân về phim drama ngắn và video TikTok: em đặt
            yêu cầu, duyệt từng công đoạn và dùng công cụ AI cùng code để sản xuất.
          </p>
        </section>

        <section id="videos" className="scroll-mt-20 pb-20">
          <h2 className={HEADING}>Video</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {CREATOR_VIDEOS.map((video) => (
              <figure key={video.id} className="mx-auto w-full max-w-sm">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  src={video.src}
                  className="aspect-[9/16] w-full rounded-2xl border border-white/10 bg-black"
                />
                <figcaption className="mt-4">
                  <h3 className="text-lg font-bold">{video.title}</h3>
                  <p className="mt-1 text-sm text-amber-400">{video.genre}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-400">{video.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {CREATOR_SHOTS.length > 0 && (
        <section id="storyboard" className="scroll-mt-20 pb-20">
          <h2 className={HEADING}>Storyboard tập 1</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400">
            Lena, thợ lên dây đàn, tìm thấy trong cây đại dương cầm của một dinh thự tờ giấy mang nét chữ người mẹ đã
            mất. Ảnh do AI tạo, độ nhất quán nhân vật giữa các cảnh vẫn là điểm em đang cải thiện.
          </p>
          <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CREATOR_SHOTS.map((shot, i) => (
              <li key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  width={576}
                  height={1024}
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="w-full rounded-xl border border-white/10"
                />
                <p className="mt-2 text-xs text-stone-400">
                  <span className="font-bold text-amber-400">{String(i + 1).padStart(2, "0")}</span> {shot.caption}
                </p>
              </li>
            ))}
          </ol>
        </section>
        )}

        <section id="quy-trinh" className="scroll-mt-20 pb-20">
          <h2 className={HEADING}>Quy trình sản xuất</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {CREATOR_STEPS.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="text-sm font-bold text-amber-400">Bước {i + 1}</span>
                <h3 className="mt-2 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.text}</p>
              </li>
            ))}
          </ol>
          <ul aria-label="Công cụ đã dùng" className="mt-6 flex flex-wrap gap-2">
            {CREATOR_TOOLS.map((tool) => (
              <li key={tool} className="rounded-full border border-amber-400/30 px-3 py-1 text-xs text-amber-200">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <section id="lien-he" className="scroll-mt-20 border-t border-white/10 py-16">
          <h2 className={HEADING}>Liên hệ</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${PERSONAL_DATA.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              <Mail className="h-4 w-4" />
              {PERSONAL_DATA.email}
            </a>
            <a
              href={`tel:${PERSONAL_DATA.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-amber-400"
            >
              <Phone className="h-4 w-4" />
              {PERSONAL_DATA.phone}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
