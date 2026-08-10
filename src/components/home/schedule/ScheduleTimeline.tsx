"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DAYS, DAY_LABELS, SCHEDULE, emojiFor } from "@/data/schedule";
import type { DayKey } from "@/types";
import { cn } from "@/lib/utils";

interface ScheduleTimelineProps {
  todayIndex: number | null;
}

/** View 2 - Timeline per hari dengan spring layout day switcher. */
export function ScheduleTimeline({ todayIndex }: ScheduleTimelineProps) {
  const [selected, setSelected] = useState<DayKey>("senin");
  const periods = SCHEDULE[selected];

  useEffect(() => {
    if (todayIndex !== null) setSelected(DAYS[todayIndex]);
  }, [todayIndex]);

  return (
    <div>
      {/* Day Selector with Spring Pill */}
      <div className="mb-8 flex flex-wrap gap-2">
        {DAYS.map((day, di) => {
          const isSelected = day === selected;
          const isToday = todayIndex === di;
          return (
            <button
              key={day}
              onClick={() => setSelected(day)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-200",
                isSelected
                  ? "text-ink-950 font-bold"
                  : "glass text-mist hover:text-white"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="timeline-day-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo shadow-glow"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {DAY_LABELS[day]}
                {isToday && (
                  <span className={cn("h-1.5 w-1.5 rounded-full", isSelected ? "bg-ink-950" : "bg-neon-blue")} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Timeline items list with smooth stagger */}
      <div className="relative pl-6 before:absolute before:bottom-0 before:left-2.5 before:top-2 before:w-[2px] before:bg-gradient-to-b before:from-neon-blue before:via-neon-indigo before:to-transparent">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {periods.map((item, i) => (
              <motion.div
                key={`${selected}-${item.no ?? "b" + i}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300",
                  item.type === "break"
                    ? "border-dashed border-gold/25 bg-gold/[0.04]"
                    : "border-white/8 bg-white/[0.03] hover:border-neon-blue/40 hover:bg-white/[0.06]"
                )}
              >
                {/* Timeline node dot */}
                <div
                  className={cn(
                    "absolute -left-[27px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-ink-950 transition-transform duration-300 group-hover:scale-125",
                    item.type === "break"
                      ? "border-gold shadow-[0_0_8px_rgba(245,197,66,0.7)]"
                      : "border-neon-blue shadow-[0_0_8px_rgba(0,200,255,0.7)]"
                  )}
                />

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg">
                  {emojiFor(item.label)}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={cn(
                        "font-display text-sm font-bold",
                        item.type === "break" ? "text-gold" : "text-white group-hover:text-neon-blue"
                      )}
                    >
                      {item.label}
                    </p>
                    <span className="font-mono text-[10px] text-neon-blue/80 tabular-nums">
                      {item.no !== undefined ? `Jam ke-${item.no}` : "Waktu Istirahat"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-mist">
                    {item.type === "break" ? "Istirahat dan relaksasi" : "Kegiatan Pembelajaran"}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
