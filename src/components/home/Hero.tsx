"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, CalendarDays, ChevronDown, Sparkles, Users } from "lucide-react";
import { SITE, TYPING_PHRASES } from "@/data/site";
import { scrollToId } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TypingText } from "@/components/home/TypingText";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/home/HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // parallax kursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const titleX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const titleY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const sceneX = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const sceneY = useTransform(sy, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  // intro timeline GSAP
  useEffect(() => {
    if (reduce || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".hero-line", { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.09 }, "+=0.1")
        .fromTo(".hero-fade", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, "-=0.55");
    }, rootRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={rootRef} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32">
      {/* Background 3D */}
      <motion.div style={{ x: sceneX, y: sceneY }} className="absolute inset-0 mask-fade-y">
        <HeroScene />
      </motion.div>

      {/* glow dekoratif */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-indigo/10 blur-[160px]" />

      {/* Watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 select-none text-center font-display text-[18vw] font-bold leading-none tracking-tight text-white/[0.025] md:text-[13vw]"
      >
        RAJAWALI
      </div>

      <div className="container-x relative z-10">
        <motion.div style={{ x: titleX, y: titleY }} className="max-w-4xl">
          {/* Badge */}
          <div className="hero-fade mb-7 inline-flex">
            <span className="chip glass !py-2 pl-2 pr-4 text-neon-blue">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-blue opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-blue" />
              </span>
              Regu Terbaik • Kelas {SITE.kelas} • {SITE.tahun}
            </span>
          </div>

          {/* Judul */}
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-white">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
                REGU
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line text-gradient block text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
                RAJAWALI
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
                <span className="text-gradient-gold drop-shadow-[0_0_24px_rgba(245,197,66,0.4)]">1</span>
              </span>
            </span>
          </h1>

          {/* Subtitle mengetik */}
          <p className="hero-fade mt-6 min-h-[2.2rem] text-lg font-medium text-mist sm:text-xl">
            <TypingText phrases={TYPING_PHRASES} />
          </p>

          {/* CTA */}
          <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => scrollToId("anggota")} ariaLabel="Lihat anggota">
              <Users size={16} />
              Lihat Anggota
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton variant="glass" onClick={() => scrollToId("jadwal")} ariaLabel="Jelajahi jadwal">
              <CalendarDays size={16} className="text-neon-blue" />
              Jadwal Pelajaran
              <Sparkles size={14} className="text-gold" />
            </MagneticButton>
          </div>

          {/* Mini stats */}
          <div className="hero-fade mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { v: "8", l: "Anggota" },
              { v: "6", l: "Hari Aktif" },
              { v: "45", l: "Jam Pelajaran" },
            ].map((s) => (
              <div key={s.l} className="flex items-center gap-3">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">{s.v}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">{s.l}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToId("anggota")}
        aria-label="Gulir ke bagian Anggota"
        className="hero-fade group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-mist transition-colors hover:text-neon-blue"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-current p-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-current"
            animate={reduce ? {} : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <ChevronDown size={14} className="transition-transform duration-300 group-hover:translate-y-1" />
      </button>
    </section>
  );
}
