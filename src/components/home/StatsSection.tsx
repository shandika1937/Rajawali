"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Users } from "lucide-react";
import { MEMBERS } from "@/data/members";
import { TOTAL_LESSONS } from "@/data/schedule";
import { Section } from "@/components/ui/Section";
import { Counter } from "@/components/ui/Counter";
import { cn, formatDateLong, formatDayName } from "@/lib/utils";

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

function Clock() {
  const now = useNow();
  if (!now) {
    return (
      <div className="font-mono text-[12vw] font-bold leading-none tracking-tight text-white/15 sm:text-6xl lg:text-7xl">
        --:--:--
      </div>
    );
  }
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return (
    <div className="font-mono text-[12vw] font-bold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl tabular-nums">
      <span className="text-gradient">{hh}</span>
      <span className="animate-blink text-neon-blue/70">:</span>
      <span className="text-gradient">{mm}</span>
      <span className="animate-blink text-neon-blue/70">:</span>
      <span className="text-gradient">{ss}</span>
    </div>
  );
}

const STATS = [
  { to: MEMBERS.length, suffix: "", label: "Anggota Regu", icon: Users },
  { to: 6, suffix: "", label: "Hari Belajar / Minggu", icon: CalendarDays },
  { to: TOTAL_LESSONS, suffix: "", label: "Jam Pelajaran / Minggu", icon: Clock3 },
  { to: 100, suffix: "%", label: "Semangat Rajawali", icon: null },
];

export function StatsSection() {
  const now = useNow();

  return (
    <Section id="statistik">
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-7 shadow-card sm:p-10">
        {/* Ambient background glows */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-neon-blue/12 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-35" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-2">
          {/* Real-time Clock */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.25em] text-neon-blue">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-neon-blue shadow-[0_0_10px_2px_rgba(0,200,255,0.6)]" />
              Waktu Nyata • Perangkatmu
            </p>
            <Clock />
            <p className="mt-5 text-base font-semibold capitalize text-white">
              {now ? formatDayName(now) : "-"}
            </p>
            <p className="mt-0.5 text-xs text-mist">{now ? formatDateLong(now) : "Sinkronisasi waktu..."}</p>
            <p className="mt-5 max-w-md text-xs sm:text-sm leading-relaxed text-mist">
              Rajawali selalu tepat waktu dan berdisiplin tinggi dalam setiap amanah.
            </p>
          </div>

          {/* Metric Counter Cards */}
          <div className="grid grid-cols-2 gap-3.5">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow",
                    i === 3 && "col-span-2 border-gold/25 bg-gold/[0.04] hover:border-gold/50 hover:shadow-glow-gold"
                  )}
                >
                  {Icon && (
                    <Icon
                      size={17}
                      className={cn(
                        "mb-3 transition-transform duration-300 group-hover:scale-110",
                        i === 3 ? "text-gold" : "text-neon-blue"
                      )}
                    />
                  )}
                  <p
                    className={cn(
                      "font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums",
                      i === 3 ? "text-gradient-gold" : "text-gradient"
                    )}
                  >
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
                    {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
