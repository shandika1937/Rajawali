"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DAYS, DAY_LABELS, SCHEDULE, emojiFor } from "@/data/schedule";
import type { DayKey } from "@/types";
import { cn } from "@/lib/utils";

interface ScheduleTimelineProps {
  todayIndex: number | null;
}

/** View 2 — Timeline per hari dengan pemilih hari. */
export function ScheduleTimeline({ todayIndex }: ScheduleTimelineProps) {
  const [selected, setSelected] = useState<DayKey>("senin");
  const periods = SCHEDULE[selected];

  // saat data "hari ini" termuat, langsung pilih hari tersebut
  useEffect(() => {
    if (todayIndex !== null) setSelected(DAYS[todayIndex]);
  }, [todayIndex]);

  return (
    <div>
      {/* Pilih hari */}
      <div className="mb-8 flex flex-wrap gap-2.5">
        {DAYS.map((day, di) => {
          const isSelected = day === selected;
          const isToday = todayIndex === di;
          return (
            <button
              key={day}
              onClick={() => setSelected(day)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300",
                isSelected
                  ? "text-ink-950 shadow-glow"
                  : "glass text-mist hover:text-white"
              )}
              style={
                isSelected
                  ? { background: "linear-gradient(135deg,#00c8ff,#5b6cff)" }
                  : undefined
              }
            >
              {DAY_LABELS[day]}
              {isToday && !isSelected && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_8px_2px_rgba(245,197,66,0.6)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Timeline */}
      <div className="relative mx-auto max-w-2xl">
        <div className="absolute bottom-4 left-[22px] top-4 w-px bg-gradient-to-b from-neon-blue/60 via-neon-indigo/40 to-transparent" />
        <AnimatePresence mode="wait">
          <motion.ol
            key={selected}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            {periods.map((p, i) => (
              <motion.li
                key={`${selected}-${i}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                className="relative flex items-start gap-5 pl-0"
              >
                <span
                  className={cn(
                    "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold",
                    p.type === "break"
                      ? "border-gold/40 bg-gold/10 text-gold"
                      : p.type === "ceremony"
                        ? "border-neon-violet/40 bg-neon-violet/10 text-neon-violet"
                        : "border-neon-blue/40 bg-ink-900 text-neon-blue shadow-[0_0_16px_-4px_rgba(0,200,255,0.5)]"
                  )}
                >
                  {p.type === "break" ? "☕" : p.no}
                </span>
                <div
                  className={cn(
                    "flex-1 rounded-xl border px-4 py-3",
                    p.type === "break"
                      ? "border-dashed border-gold/25 bg-gold/[0.04]"
                      : "border-white/8 bg-white/[0.03]"
                  )}
                >
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      p.type === "break" ? "text-gold" : "text-white"
                    )}
                  >
                    {emojiFor(p.label)} {p.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-mist/70">
                    {p.type === "break"
                      ? "Istirahat"
                      : p.type === "ceremony"
                        ? "Kegiatan khusus"
                        : `Jam pelajaran ke-${p.no}`}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </div>
  );
}
