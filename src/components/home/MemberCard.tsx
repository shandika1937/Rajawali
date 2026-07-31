"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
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

  const addRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = Date.now();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    window.setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200"
    >
      <TiltCard className="relative h-full rounded-3xl" intensity={8}>
        <div
          ref={cardRef}
          onClick={addRipple}
          data-cursor="view"
          className="gradient-border group relative h-full overflow-hidden rounded-3xl p-[1px]"
        >
          {/* inner */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-ink-900/90">
            {/* foto */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <MemberPhoto
                name={member.name}
                slug={member.slug}
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
              <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-0 transition-opacity duration-500 group-hover:opacity-100", accent)} />

              {/* nomor anggota */}
              <span className="absolute right-4 top-4 font-mono text-xs font-bold tracking-[0.2em] text-white/80">
                <span className="rounded-full border border-white/15 bg-ink-950/55 px-2.5 py-1 backdrop-blur-md">
                  #{String(member.id).padStart(2, "0")}
                </span>
              </span>

              {/* quote */}
              <div className="absolute inset-x-4 bottom-14 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="flex items-start gap-2 text-[12px] leading-relaxed text-white/85">
                  <Quote size={12} className="mt-0.5 shrink-0 text-gold" />
                  {member.quote}
                </p>
              </div>

              {/* nama */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-lg font-bold leading-tight text-white transition-colors duration-300 group-hover:text-neon-blue">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-gold/90">
                  {member.role}
                </p>
              </div>
            </div>

            {/* footer bar */}
            <div className="flex items-center justify-between px-4 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
                Kelas VIII • 2026/2027
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-all duration-500 group-hover:rotate-45 group-hover:bg-neon-blue group-hover:text-ink-950 group-hover:shadow-glow">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </span>
            </div>
          </div>

          {/* ripple */}
          {ripples.map((r) => (
            <span
              key={r.id}
              className="ripple-rr1 absolute z-30 h-3 w-3"
              style={{ left: r.x, top: r.y }}
              aria-hidden
            />
          ))}

          {/* glow bawah saat hover */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 shadow-glow-lg transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      </TiltCard>
    </motion.div>
  );
}
