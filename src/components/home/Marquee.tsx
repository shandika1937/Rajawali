"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { MARQUEE_ITEMS } from "@/data/site";

/** Strip marquee berjalan — GSAP infinite loop. */
export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !trackRef.current) return;
    const track = trackRef.current;
    const tween = gsap.to(track, {
      xPercent: -50,
      repeat: -1,
      duration: 26,
      ease: "none",
    });

    const onEnter = () => tween.pause();
    const onLeave = () => tween.play();
    const parent = track.parentElement;
    parent?.addEventListener("mouseenter", onEnter);
    parent?.addEventListener("mouseleave", onLeave);
    return () => {
      parent?.removeEventListener("mouseenter", onEnter);
      parent?.removeEventListener("mouseleave", onLeave);
      tween.kill();
    };
  }, [reduce]);

  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="no-print relative overflow-hidden border-y border-white/5 bg-ink-900/40 py-4 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={
                i % 2 === 0
                  ? "font-display text-sm font-bold tracking-[0.35em] text-white/80"
                  : "font-display text-sm font-bold tracking-[0.35em] text-gradient"
              }
            >
              {item}
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" className="text-gold/70" aria-hidden>
              <path
                d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
                fill="currentColor"
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
