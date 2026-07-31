"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Users } from "lucide-react";
import { MEMBERS } from "@/data/members";
import { TOTAL_LESSONS } from "@/data/schedule";
import { Section } from "@/components/ui/Section";
import { Counter } from "@/components/ui/Counter";
import { cn, formatDateLong, formatDayName } from "@/lib/utils";

function useNow() {
  // null saat SSR/hidrasi pertama untuk menghindari mismatch waktu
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
      <div className="font-mono text-[13vw] font-bold leading-none tracking-tight text-white/15 sm:text-7xl lg:text-8xl">
        --:--:--
      </div>
    );
  }
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return (
    <div className="font-mono text-[13vw] font-bold leading-none tracking-tight text-white sm:text-7xl lg:text-8xl tabular-nums">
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
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 shadow-card sm:p-12">
        {/* dekorasi */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-neon-blue/12 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative z-10 grid gap-12 lg:grid-cols-2">
          {/* Jam realtime */}
          <div className="flex flex-col justify-center">
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-neon-blue">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-neon-blue shadow-[0_0_10px_2px_rgba(0,200,255,0.6)]" />
              Real-time • Perangkatmu
            </p>
            <Clock />
            <p className="mt-6 text-lg font-medium capitalize text-white">
              {now ? formatDayName(now) : "—"}
            </p>
            <p className="mt-1 text-sm text-mist">{now ? formatDateLong(now) : "Menunggu waktu perangkat..."}</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-mist">
              Setiap detik berharga — seperti Rajawali yang selalu tepat waktu
              dan disiplin. {now ? formatDayName(now) : "Hari ini"} adalah hari untuk terbang lebih tinggi. 🦅
            </p>
          </div>

          {/* Counter */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-neon-blue/40 hover:shadow-glow",
                    i === 3 && "col-span-2 border-gold/20 bg-gold/[0.04] hover:border-gold/50 hover:shadow-glow-gold"
                  )}
                >
                  {Icon && (
                    <Icon
                      size={18}
                      className={cn(
                        "mb-4 transition-transform duration-500 group-hover:scale-110",
                        i === 3 ? "text-gold" : "text-neon-blue"
                      )}
                    />
                  )}
                  <p
                    className={cn(
                      "font-display text-5xl font-bold tracking-tight tabular-nums",
                      i === 3 ? "text-gradient-gold" : "text-gradient"
                    )}
                  >
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                    {s.label}
                  </p>
                  <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/[0.04] blur-2xl transition-opacity duration-500 group-hover:opacity-0" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
