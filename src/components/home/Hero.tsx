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
import { ArrowRight, CalendarDays, Sparkles, Users } from "lucide-react";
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

  // Parallax kursor halus via spring physics
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 90, damping: 20, mass: 0.5 });
  const titleX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const titleY = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const sceneX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const sceneY = useTransform(sy, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  // Intro choreography
  useEffect(() => {
    if (reduce || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".hero-line",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
          "+=0.1"
        )
        .fromTo(
          ".hero-fade",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
          "-=0.45"
        );
    }, rootRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-16 md:pt-24 md:pb-20"
    >
      {/* Background 3D scene */}
      <motion.div style={{ x: sceneX, y: sceneY }} className="absolute inset-0 mask-fade-y pointer-events-none">
        <HeroScene />
      </motion.div>

      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-indigo/10 blur-[150px]"
      />

      {/* Background typography watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-12 select-none text-center font-display text-[16vw] font-bold leading-none tracking-tight text-white/[0.02] md:text-[12vw]"
      >
        RAJAWALI
      </div>

      <div className="container-x relative z-10">
        <motion.div style={{ x: titleX, y: titleY }} className="max-w-3xl">
          {/* Badge */}
          <div className="hero-fade mb-6 inline-flex">
            <span className="chip liquid-glass-pill text-neon-blue !py-1.5 pl-2.5 pr-4">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-blue opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-blue" />
              </span>
              Regu Kelas {SITE.kelas} • {SITE.tahun}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold leading-[0.98] tracking-tight text-white">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block text-5xl sm:text-7xl md:text-8xl">
                REGU <span className="text-gradient">RAJAWALI</span>{" "}
                <span className="text-gradient-gold drop-shadow-[0_0_24px_rgba(245,197,66,0.4)]">1</span>
              </span>
            </span>
          </h1>

          {/* Subtitle / Value Prop */}
          <p className="hero-fade mt-5 min-h-[2rem] text-base font-medium text-mist sm:text-lg">
            <TypingText phrases={TYPING_PHRASES} />
          </p>

          {/* CTAs */}
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3.5">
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

          {/* Metrics summary */}
          <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { v: "8", l: "Anggota" },
              { v: "6", l: "Hari Aktif" },
              { v: "45", l: "Jam Pelajaran" },
            ].map((s) => (
              <div key={s.l} className="flex items-center gap-2.5">
                <span className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">{s.v}</span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">{s.l}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
