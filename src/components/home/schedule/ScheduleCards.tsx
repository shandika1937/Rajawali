"use client";

import { motion } from "framer-motion";
import { DAYS, DAY_LABELS, SCHEDULE, emojiFor } from "@/data/schedule";
import { cn } from "@/lib/utils";

interface ScheduleCardsProps {
  todayIndex: number | null;
}

/** View 3 — Kartu per hari. */
export function ScheduleCards({ todayIndex }: ScheduleCardsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {DAYS.map((day, di) => {
        const isToday = todayIndex === di;
        return (
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: di * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border p-5 transition-all duration-500",
              isToday
                ? "border-neon-blue/50 bg-neon-blue/[0.06] shadow-glow"
                : "border-white/8 bg-white/[0.03] hover:-translate-y-1 hover:border-white/20 hover:shadow-card"
            )}
          >
            <div
              className={cn(
                "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-opacity duration-500",
                isToday ? "bg-neon-blue/25 opacity-100" : "bg-neon-indigo/15 opacity-0 group-hover:opacity-100"
              )}
            />
            <div className="relative">
              <div className="flex items-center justify-between">
                <h4
                  className={cn(
                    "font-display text-lg font-bold tracking-[0.14em]",
                    isToday ? "text-neon-blue" : "text-white"
                  )}
                >
                  {DAY_LABELS[day]}
                </h4>
                {isToday && (
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-gold">
                    Hari ini
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-1.5">
                {SCHEDULE[day].map((p, pi) =>
                  p.type === "break" ? (
                    <div
                      key={`${day}-b${pi}`}
                      className="rounded-lg border border-dashed border-gold/25 bg-gold/[0.04] px-3 py-1.5 text-center font-mono text-[9px] uppercase tracking-wide text-gold/90"
                    >
                      ☕ {p.label}
                    </div>
                  ) : (
                    <div
                      key={`${day}-${p.no}`}
                      className="flex items-center gap-2.5 rounded-lg border border-white/6 bg-white/[0.02] px-3 py-1.5 transition-colors duration-300 hover:border-neon-blue/30"
                    >
                      <span className="font-mono text-[9px] text-mist/70">{p.no}</span>
                      <span className="flex-1 text-[12px] font-medium text-white/90">{p.label}</span>
                      <span>{emojiFor(p.label)}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
