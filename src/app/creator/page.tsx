import type { Metadata } from "next";
import { PERSONAL_DATA } from "@/constants/portfolio";
import { CREATOR_PROFILE } from "@/constants/creator";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CreatorHero from "@/components/creator/CreatorHero";
import CreatorAbout from "@/components/creator/CreatorAbout";
import CreatorSkills from "@/components/creator/CreatorSkills";
import CreatorCapabilities from "@/components/creator/CreatorCapabilities";
import CreatorWorkflow from "@/components/creator/CreatorWorkflow";
import { InteractiveSpotlight } from "@/components/effects/InteractiveSpotlight";
import { ScrollProgress } from "@/components/effects/ScrollProgress";

export const metadata: Metadata = {
  title: `${PERSONAL_DATA.name} | AI Video Creator`,
  description: CREATOR_PROFILE.subtitle,
};

const LINKS = [
  { name: "Giới thiệu", href: "/creator#about" },
  { name: "Kỹ năng", href: "/creator#skills" },
  { name: "Năng lực", href: "/creator#capabilities" },
  { name: "Quy trình", href: "/creator#workflow" },
  { name: "Liên hệ", href: "/creator#contact" },
];

export default function CreatorPage() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060e0a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-x-hidden">
      <ScrollProgress />
      <InteractiveSpotlight />
      <Navbar links={LINKS} badge="Creator" home="/creator" showCv={false} />
      <CreatorHero />
      <CreatorAbout />
      <CreatorSkills />
      <CreatorCapabilities />
      <CreatorWorkflow />
      <Contact index="05" />
      <Footer title={CREATOR_PROFILE.title} />
    </main>
  );
}
