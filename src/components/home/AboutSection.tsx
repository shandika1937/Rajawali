"use client";

import { motion } from "framer-motion";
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
  return (
    <Section id="tentang">
      <SectionTitle
        eyebrow="05 — Tentang"
        title={
          <>
            Tentang <span className="text-gradient">Regu Rajawali 1</span>
          </>
        }
        description="Regu yang terlahir dari kebersamaan, tumbuh dari disiplin, dan terbang tinggi karena keberanian."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Cerita */}
        <div className="relative">
          <div className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-neon-blue/10 blur-[80px]" />

          <div className="glass-strong relative overflow-hidden rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-4">
              <EagleMark size={56} className="drop-shadow-[0_0_18px_rgba(0,200,255,0.55)]" />
              <div>
                <h3 className="font-display text-xl font-bold text-white">{SITE.name}</h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
                  Kelas {SITE.kelas} • {SITE.tahun}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-mist">
              <p>
                <span className="text-white">Regu Rajawali 1</span> adalah regu yang
                terbentuk dari <span className="text-white">{SITE.kelas === "VIII" ? "delapan" : ""}</span>{" "}
                sosok hebat — {SITE.name === "Regu Rajawali 1" ? "delapan anggota" : ""} yang
                masing-masing membawa kekuatan berbeda, tetapi terbang dalam satu formasi
                yang sama: <em className="text-neon-blue">kompak, disiplin, berani, dan tangguh</em>.
              </p>
              <p>
                Nama "Rajawali" kami pilih bukan tanpa alasan. Rajawali terbang paling
                tinggi di antara burung lainnya, melihat jauh ke depan, dan tak pernah
                menyerah pada badai. Itulah semangat yang kami jaga di setiap kegiatan —
                dari pelajaran di kelas hingga momen kebersamaan di luar jam sekolah.
              </p>
              <p>
                Dengan jadwal padat Senin hingga Sabtu, kami percaya bahwa{" "}
                <span className="text-gradient-gold">kerja sama tim</span> adalah kunci:
                saling mengingatkan, saling membantu, dan saling menguatkan.
              </p>
            </div>

            {/* kutipan */}
            <blockquote className="relative mt-7 rounded-2xl border border-neon-blue/20 bg-neon-blue/[0.05] p-5">
              <Quote size={18} className="text-neon-blue" />
              <p className="mt-2 font-display text-lg font-semibold italic leading-snug text-white">
                "{SITE.motto}."
              </p>
              <footer className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                — Motto Regu Rajawali 1
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Nilai-nilai */}
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {VALUE_CARDS.map((v, i) => {
            const Icon = ICONS[v.icon];
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-neon-blue/40 hover:shadow-glow"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-neon-indigo/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-all duration-500 group-hover:rotate-6 group-hover:bg-neon-blue group-hover:text-ink-950 group-hover:shadow-glow">
                    <Icon size={20} />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-white">{v.title}</h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-mist">{v.text}</p>
                </div>
              </motion.div>
            );
          })}

          {/* motto mini */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="gradient-border flex items-center justify-center rounded-3xl p-[1px] sm:col-span-2"
          >
            <div className="flex w-full flex-col items-center justify-center gap-2 rounded-[calc(1.5rem-1px)] bg-ink-900/95 px-6 py-8 text-center">
              <span className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                TERBANG <span className="text-gradient">TINGGI</span>{" "}
                <span className="text-gradient-gold">BERSAMA</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-mist">
                Rajawali tidak pernah berjalan — ia selalu terbang
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
