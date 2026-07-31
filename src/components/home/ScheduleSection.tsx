"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, LayoutGrid, Table2, Timer, PenLine } from "lucide-react";
import { DAYS, TTD, TOTAL_LESSONS } from "@/data/schedule";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ScheduleTable } from "@/components/home/schedule/ScheduleTable";
import { ScheduleTimeline } from "@/components/home/schedule/ScheduleTimeline";
import { ScheduleCards } from "@/components/home/schedule/ScheduleCards";
import { ScheduleCalendar } from "@/components/home/schedule/ScheduleCalendar";
import { useTodayIndex } from "@/hooks/useTodayIndex";
import { cn } from "@/lib/utils";

type ViewKey = "table" | "timeline" | "card" | "calendar";

const VIEWS: { key: ViewKey; label: string; icon: typeof Table2 }[] = [
  { key: "table", label: "Tabel", icon: Table2 },
  { key: "timeline", label: "Timeline", icon: Timer },
  { key: "card", label: "Kartu", icon: LayoutGrid },
  { key: "calendar", label: "Kalender", icon: CalendarDays },
];

export function ScheduleSection() {
  const [view, setView] = useState<ViewKey>("table");
  const todayIndex = useTodayIndex();
  const todayLabel = todayIndex !== null ? DAYS[todayIndex].toUpperCase() : "Minggu (libur)";

  return (
    <Section id="jadwal">
      <SectionTitle
        eyebrow="02 — Jadwal"
        title={
          <>
            Jadwal Pelajaran <span className="text-gradient-gold">VIII</span> — {`2026/2027`}
          </>
        }
        description={
          <>
            <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-neon-blue">
              Hari ini: {todayLabel}
            </span>{" "}
            — {TOTAL_LESSONS} jam pelajaran setiap minggu. Pilih tampilan favoritmu:
            tabel, timeline, kartu, atau kalender.
          </>
        }
      />

      {/* Tab switcher */}
      <div className="mb-8 inline-flex flex-wrap gap-1 rounded-2xl border border-white/8 bg-white/[0.03] p-1.5">
        {VIEWS.map((v) => {
          const Icon = v.icon;
          const active = view === v.key;
          return (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              aria-pressed={active}
              className={cn(
                "relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300",
                active ? "text-ink-950" : "text-mist hover:text-white"
              )}
            >
              {active && (
                <motion.span
                  layoutId="view-pill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue to-neon-indigo shadow-glow"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon size={14} className="relative z-10" />
              <span className="relative z-10">{v.label}</span>
            </button>
          );
        })}
      </div>

      {/* View */}
      <motion.div
        key={view}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong rounded-3xl p-4 shadow-card sm:p-6"
      >
        {view === "table" && <ScheduleTable todayIndex={todayIndex} />}
        {view === "timeline" && <ScheduleTimeline todayIndex={todayIndex} />}
        {view === "card" && <ScheduleCards todayIndex={todayIndex} />}
        {view === "calendar" && <ScheduleCalendar todayIndex={todayIndex} />}
      </motion.div>

      {/* TTD */}
      <div className="mt-8 flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist/70">
          Mengetahui / Penanggung Jawab
        </p>
        <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-6 py-3">
          <PenLine size={15} className="text-gold" />
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              {TTD.label}
            </p>
            <p className="font-mono text-[11px] text-gold">{TTD.name}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
