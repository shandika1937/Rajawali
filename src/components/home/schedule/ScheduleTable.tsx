"use client";

import { DAYS, DAY_LABELS, SCHEDULE, emojiFor } from "@/data/schedule";
import { cn } from "@/lib/utils";

interface ScheduleTableProps {
  todayIndex: number | null;
}

/** View 1 — Tabel jadwal lengkap (per hari, per kolom). */
export function ScheduleTable({ todayIndex }: ScheduleTableProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid min-w-[820px] grid-cols-6 gap-3">
        {DAYS.map((day, di) => {
          const isToday = todayIndex === di;
          return (
            <div
              key={day}
              className={cn(
                "rounded-2xl border transition-all duration-500",
                isToday
                  ? "border-neon-blue/50 bg-neon-blue/[0.06] shadow-glow"
                  : "border-white/8 bg-white/[0.03] hover:border-white/15"
              )}
            >
              <div
                className={cn(
                  "relative rounded-t-2xl px-3 py-3 text-center",
                  isToday ? "bg-gradient-to-b from-neon-blue/20 to-transparent" : ""
                )}
              >
                <p
                  className={cn(
                    "font-display text-sm font-bold tracking-[0.2em]",
                    isToday ? "text-neon-blue" : "text-white/85"
                  )}
                >
                  {DAY_LABELS[day]}
                </p>
                {isToday && (
                  <span className="mt-1 inline-block rounded-full border border-neon-blue/40 bg-neon-blue/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-neon-blue">
                    Hari ini
                  </span>
                )}
              </div>

              <div className="space-y-1.5 px-2 pb-3">
                {SCHEDULE[day].map((p, pi) =>
                  p.type === "break" ? (
                    <div
                      key={`${day}-b${pi}`}
                      className={cn(
                        "rounded-lg border border-dashed px-2 py-1.5 text-center font-mono text-[9px] uppercase tracking-wide",
                        isToday
                          ? "border-gold/40 bg-gold/10 text-gold"
                          : "border-white/10 bg-white/[0.02] text-mist/80"
                      )}
                    >
                      ☕ {p.label}
                    </div>
                  ) : (
                    <div
                      key={`${day}-${p.no}`}
                      className={cn(
                        "flex items-center justify-between rounded-lg border px-2 py-1.5 transition-colors duration-300",
                        isToday
                          ? "border-white/15 bg-white/[0.05] hover:border-neon-blue/50"
                          : "border-white/8 bg-white/[0.02] hover:border-white/20"
                      )}
                    >
                      <span className="font-mono text-[9px] text-mist/70">{p.no}</span>
                      <span className="flex-1 px-1.5 text-left text-[11px] font-medium text-white/90">
                        {p.label}
                      </span>
                      <span className="text-[11px]">{emojiFor(p.label)}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
