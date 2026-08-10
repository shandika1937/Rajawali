"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Flame, MountainSnow, ShieldCheck, Users, Quote } from "lucide-react";
import { SITE } from "@/data/site";
import { VALUE_CARDS } from "@/data/members";
import { Section, SectionTitle } from "@/components/ui/Section";
import { EagleMark } from "@/components/ui/EagleMark";

const ICONS = {
  shield: ShieldCheck,
  users: Users,
  flame: Flame,
  mountain: MountainSnow,
} as const;

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <Section id="tentang">
      <SectionTitle
        eyebrow="Filosofi Regu"
        title={
          <>
            Tentang <span className="text-gradient">Regu Rajawali 1</span>
          </>
        }
        description="Regu yang terlahir dari kebersamaan, tumbuh dari disiplin, dan terbang tinggi karena keberanian."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Story Card */}
        <div className="relative">
          <div className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-neon-blue/10 blur-[80px]" />

          <div className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <EagleMark size={52} className="drop-shadow-[0_0_18px_rgba(0,200,255,0.55)]" />
              <div>
                <h3 className="font-display text-xl font-bold text-white">{SITE.name}</h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
                  Kelas {SITE.kelas} • {SITE.tahun}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3.5 text-[14.5px] leading-relaxed text-mist">
              <p>
                <span className="text-white font-medium">Regu Rajawali 1</span> terbentuk dari delapan sosok
                yang masing-masing membawa karakter unik, namun bergerak dalam satu formasi yang sama:{" "}
                <strong className="text-neon-blue font-semibold">kompak, disiplin, dan tangguh</strong>.
              </p>
              <p>
                Rajawali terbang tinggi, melihat jauh ke depan, dan tak gentar menghadapi tantangan. Semangat ini kami jaga dalam setiap kegiatan pembelajaran dan kepramukaan.
              </p>
              <p>
                Dengan jadwal belajar Senin hingga Sabtu, kami percaya bahwa{" "}
                <span className="text-gradient-gold font-semibold">kerja sama tim</span> adalah fondasi utama keberhasilan.
              </p>
            </div>

            {/* Motto block */}
            <blockquote className="relative mt-6 rounded-2xl border border-neon-blue/25 bg-neon-blue/[0.06] p-4.5">
              <Quote size={16} className="text-neon-blue" />
              <p className="mt-1.5 font-display text-base font-semibold italic leading-snug text-white">
                "{SITE.motto}."
              </p>
              <footer className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
                Motto Regu Rajawali 1
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Value Cards Grid */}
        <div className="grid content-start gap-3.5 sm:grid-cols-2">
          {VALUE_CARDS.map((v, i) => {
            const Icon = ICONS[v.icon];
            return (
              <motion.div
                key={v.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow"
              >
                <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-neon-indigo/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-transform duration-300 group-hover:rotate-6 group-hover:bg-neon-blue group-hover:text-ink-950">
                    <Icon size={19} />
                  </div>
                  <h4 className="mt-3.5 font-display text-base font-bold text-white">{v.title}</h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-mist">{v.text}</p>
                </div>
              </motion.div>
            );
          })}

          {/* Slogan banner */}
          <div className="gradient-border flex items-center justify-center rounded-2xl p-[1px] sm:col-span-2">
            <div className="flex w-full flex-col items-center justify-center gap-1.5 rounded-[calc(1rem-1px)] bg-ink-900/95 px-5 py-6 text-center">
              <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                TERBANG <span className="text-gradient">TINGGI</span>{" "}
                <span className="text-gradient-gold">BERSAMA</span>
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.3em] text-mist">
                Satu Hati • Satu Formasi • Satu Tujuan
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
