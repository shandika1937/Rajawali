"use client";

import { ArrowUp, Heart, Mail, Instagram } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { scrollToId } from "@/lib/utils";
import { EagleMark } from "@/components/ui/EagleMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative overflow-hidden border-t border-white/5 bg-ink-900/60">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-blue/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-neon-indigo/10 blur-[120px]" />

      <div className="container-x relative z-10 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <EagleMark size={40} />
              <div className="leading-none">
                <p className="font-display text-base font-bold tracking-[0.12em] text-white">
                  REGU <span className="text-gradient">RAJAWALI</span> 1
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                  {SITE.kelas} • {SITE.tahun}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              {SITE.motto}. Website resmi regu terbaik kelas {SITE.kelas} — dibangun
              dengan penuh semangat oleh seluruh anggota Regu Rajawali 1.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={`mailto:regurajawali1@gmail.com`}
                aria-label="Email Regu Rajawali 1"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-mist transition-all duration-300 hover:-translate-y-1 hover:text-neon-blue hover:shadow-glow"
              >
                <Mail size={17} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Regu Rajawali 1"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-mist transition-all duration-300 hover:-translate-y-1 hover:text-gold hover:shadow-glow-gold"
              >
                <Instagram size={17} />
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <nav aria-label="Tautan footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">Navigasi</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-mist transition-colors duration-300 hover:text-neon-blue"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Info */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">Info</p>
            <ul className="mt-4 space-y-2.5 text-sm text-mist">
              <li>Kelas {SITE.kelas} — Tahun Ajaran {SITE.tahun}</li>
              <li>Jadwal aktif Senin–Sabtu</li>
              <li>8 Anggota • 1 Tujuan</li>
            </ul>
            <button
              onClick={() => scrollToId("home")}
              className="btn-base mt-6 glass px-5 py-2.5 text-white hover:border-neon-blue/50 hover:shadow-glow"
            >
              <ArrowUp size={15} />
              Kembali ke atas
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-mist">
            © {year} {SITE.name}. Dibuat dengan{" "}
            <Heart size={11} className="inline text-neon-blue" aria-label="cinta" /> oleh anggota regu.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist/70">
            Terbang Tinggi • {SITE.tahun}
          </p>
        </div>
      </div>
    </footer>
  );
}
