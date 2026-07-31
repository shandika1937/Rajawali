import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { MembersSection } from "@/components/home/MembersSection";
import { ScheduleSection } from "@/components/home/ScheduleSection";
import { AISection } from "@/components/home/AISection";
import { GallerySection } from "@/components/home/GallerySection";
import { StatsSection } from "@/components/home/StatsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <MembersSection />
      <ScheduleSection />
      <AISection />
      <GallerySection />
      <StatsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
