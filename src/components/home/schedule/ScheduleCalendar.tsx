"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DAYS, SCHEDULE } from "@/data/schedule";
import { cn } from "@/lib/utils";

interface ScheduleCalendarProps {
  todayIndex: number | null;
}

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

function weekdayIndexFor(date: Date): number {
  // 0 = Senin ... 6 = Minggu
  return (date.getDay() + 6) % 7;
}

/** View 4 — Kalender bulanan (jadwal mingguan berulang). */
export function ScheduleCalendar({ todayIndex }: ScheduleCalendarProps) {
  const [mounted, setMounted] = useState(false);
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => setMounted(true), []);

  const now = new Date();
  const isCurrentMonth = month === now.getMonth() && year === now.getFullYear();
  const today = mounted ? now.getDate() : -1;

  const firstDay = new Date(year, month, 1);
  const startOffset = weekdayIndexFor(firstDay);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const changeMonth = (delta: number) => {
    let m = month + delta;
    let y = year;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    setMonth(m);
    setYear(y);
  };

  const isSunday = (day: number) => weekdayIndexFor(new Date(year, month, day)) === 6;

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-xl font-bold text-white sm:text-2xl">
          {MONTHS[month]} <span className="text-gradient">{year}</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => changeMonth(-1)}
            aria-label="Bulan sebelumnya"
            className="glass flex h-10 w-10 items-center justify-center rounded-xl text-white transition-all hover:border-neon-blue/50 hover:shadow-glow"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            onClick={() => {
              setMonth(now.getMonth());
              setYear(now.getFullYear());
            }}
            className="glass rounded-xl px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neon-blue transition-all hover:shadow-glow"
          >
            Hari ini
          </button>
          <button
            onClick={() => changeMonth(1)}
            aria-label="Bulan berikutnya"
            className="glass flex h-10 w-10 items-center justify-center rounded-xl text-white transition-all hover:border-neon-blue/50 hover:shadow-glow"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {WEEKDAYS.map((w, i) => (
          <div
            key={w}
            className={cn(
              "pb-1 text-center font-mono text-[9px] uppercase tracking-[0.18em] sm:text-[10px]",
              i === 6 ? "text-gold/70" : "text-mist"
            )}
          >
            {w}
          </div>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <div key={`e-${i}`} className="min-h-[72px] rounded-xl border border-transparent" />;
          const sunday = isSunday(day);
          const isToday = isCurrentMonth && day === today;
          const dayIdx = weekdayIndexFor(new Date(year, month, day)); // 0-5 = sekolah
          const dayKey = DAYS[dayIdx] as keyof typeof SCHEDULE | undefined;
          const periods = dayKey ? SCHEDULE[dayKey] : [];
          const lessons = periods.filter((p) => p.type !== "break").slice(0, 2);
          const extra = periods.filter((p) => p.type !== "break").length - 2;

          return (
            <div
              key={day}
              className={cn(
                "relative min-h-[72px] rounded-xl border p-1.5 transition-all duration-300 sm:min-h-[84px] sm:p-2",
                sunday
                  ? "border-white/4 bg-white/[0.01] opacity-45"
                  : isToday
                    ? "border-neon-blue/60 bg-neon-blue/[0.08] shadow-glow"
                    : "border-white/6 bg-white/[0.02] hover:border-white/20"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[9px] font-bold sm:text-[10px]",
                  isToday ? "text-neon-blue" : sunday ? "text-mist/60" : "text-white/80"
                )}
              >
                {day}
              </span>
              {!sunday && (
                <div className="mt-1 hidden space-y-0.5 sm:block">
                  {lessons.map((p, pi) => (
                    <p
                      key={pi}
                      className={cn(
                        "truncate rounded px-1 py-px text-[8px] font-medium leading-tight",
                        isToday
                          ? "bg-neon-blue/15 text-neon-blue"
                          : "bg-white/4 text-mist"
                      )}
                    >
                      {p.label}
                    </p>
                  ))}
                  {extra > 0 && (
                    <p className="px-1 font-mono text-[8px] text-gold/80">+{extra} lagi</p>
                  )}
                </div>
              )}
              {isToday && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-neon-blue shadow-[0_0_10px_2px_rgba(0,200,255,0.7)]" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-neon-blue" /> Hari ini</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-gold" /> Minggu — libur</span>
      </div>
    </div>
  );
}
