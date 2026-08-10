"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { MEMBER_ACCENTS } from "@/data/members";
import type { Member } from "@/types";
import { TiltCard } from "@/components/ui/TiltCard";
import { MemberPhoto } from "@/components/ui/MemberPhoto";
import { cn } from "@/lib/utils";

interface MemberCardProps {
  member: Member;
  index: number;
}

export function MemberCard({ member, index }: MemberCardProps) {
  const accent = MEMBER_ACCENTS[index % MEMBER_ACCENTS.length];
  const cardRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const reduce = useReducedMotion();

  const addRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = Date.now();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    window.setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200"
    >
      <TiltCard className="relative h-full rounded-3xl" intensity={7}>
        <div
          ref={cardRef}
          onClick={addRipple}
          data-cursor="view"
          className="gradient-border group relative h-full overflow-hidden rounded-3xl p-[1px] transition-shadow duration-500 hover:shadow-glow"
        >
          {/* Inner content */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-ink-900/95">
            {/* Foto area */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <MemberPhoto
                name={member.name}
                slug={member.slug}
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
              <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-0 transition-opacity duration-500 group-hover:opacity-100", accent)} />

              {/* ID Badge */}
              <span className="absolute right-3.5 top-3.5 font-mono text-xs font-bold tracking-[0.2em] text-white/85">
                <span className="rounded-full border border-white/20 bg-ink-950/60 px-2.5 py-1 backdrop-blur-md shadow-sm">
                  #{String(member.id).padStart(2, "0")}
                </span>
              </span>

              {/* Quote tooltip overlay */}
              <div className="absolute inset-x-3.5 bottom-14 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                <div className="rounded-xl border border-white/15 bg-ink-950/80 p-2.5 backdrop-blur-md">
                  <p className="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-white/90">
                    <Quote size={11} className="mt-0.5 shrink-0 text-gold" />
                    {member.quote}
                  </p>
                </div>
              </div>

              {/* Nama & Role */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-base sm:text-lg font-bold leading-tight text-white transition-colors duration-200 group-hover:text-neon-blue">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-gold/90">
                  {member.role}
                </p>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="flex items-center justify-between border-t border-white/5 px-4 py-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
                Kelas VIII • 2026/2027
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-transform duration-300 group-hover:rotate-45 group-hover:bg-neon-blue group-hover:text-ink-950">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </span>
            </div>
          </div>

          {/* Dynamic ripple */}
          {ripples.map((r) => (
            <span
              key={r.id}
              className="ripple-rr1 absolute z-30 h-3 w-3"
              style={{ left: r.x, top: r.y }}
              aria-hidden
            />
          ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}
