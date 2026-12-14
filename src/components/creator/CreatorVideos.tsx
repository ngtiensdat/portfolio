"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { CREATOR_VIDEOS, type CreatorVideo } from "@/constants/creator-videos";
import { SectionHeading } from "../base/SectionHeading";

/** Đổi link chia sẻ thành link nhúng; trả về null nếu là file video phát trực tiếp. */
function embedUrl(url: string): string | null {
  const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const tiktok = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (tiktok) return `https://www.tiktok.com/player/v1/${tiktok[1]}?autoplay=1`;
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return null;
}

function Player({ video }: { video: CreatorVideo }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    const embed = embedUrl(video.url);
    return embed ? (
      <iframe
        src={embed}
        title={video.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    ) : (
      <video src={video.url} poster={video.image} controls autoPlay playsInline className="absolute inset-0 h-full w-full" />
    );
  }

  const poster = (
    <Image src={video.image} alt={`Khung hình từ video: ${video.title}`} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
  );
  if (!video.url) return poster;
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Xem video: ${video.title}`} className="group absolute inset-0 cursor-pointer">
      {poster}
      <span className="absolute inset-0 flex items-center justify-center bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl group-hover:scale-110 transition-transform">
          <Play className="h-6 w-6 fill-current" />
        </span>
      </span>
    </button>
  );
}

export default function CreatorVideos() {
  return (
    <section id="videos" className="py-16 sm:py-20 scroll-mt-4 sm:scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
          <SectionHeading index="01" eyebrow="Sản phẩm" title="Video em đã làm" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {CREATOR_VIDEOS.map((video) => (
            <article key={video.title} className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="relative aspect-[9/16] bg-slate-950">
                <Player video={video} />
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {video.format}
                </p>
                <h3 className="mt-2 text-sm sm:text-base font-bold text-slate-900 dark:text-white">{video.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
