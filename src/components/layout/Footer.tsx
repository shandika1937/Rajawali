"use client";

import { ArrowUp, Heart, Mail, Instagram } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { scrollToId } from "@/lib/utils";
import { EagleMark } from "@/components/ui/EagleMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative overflow-hidden border-t border-white/8 bg-ink-900/70">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-blue/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-neon-indigo/10 blur-[120px]" />

      <div className="container-x relative z-10 py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <EagleMark size={38} />
              <div className="leading-none">
                <p className="font-display text-base font-bold tracking-[0.12em] text-white">
                  REGU <span className="text-gradient">RAJAWALI</span> 1
                </p>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.28em] text-gold">
                  {SITE.kelas} • {SITE.tahun}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-mist">
              {SITE.motto}. Website resmi regu kelas {SITE.kelas} - dibangun bersama oleh seluruh anggota Regu Rajawali 1.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="mailto:regurajawali1@gmail.com"
                aria-label="Email Regu Rajawali 1"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-mist transition-all hover:text-neon-blue active:scale-95"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Regu Rajawali 1"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-mist transition-all hover:text-gold active:scale-95"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Tautan navigasi footer">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-mist">Navigasi</p>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-xs sm:text-sm text-mist transition-colors duration-200 hover:text-neon-blue"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Info */}
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-mist">Informasi</p>
            <ul className="mt-3.5 space-y-2 text-xs sm:text-sm text-mist">
              <li>Kelas {SITE.kelas} • Tahun Ajaran {SITE.tahun}</li>
              <li>Jadwal aktif Senin - Sabtu</li>
              <li>8 Anggota • 1 Formasi</li>
            </ul>
            <button
              onClick={() => scrollToId("home")}
              className="btn-base mt-5 liquid-glass-pill px-4.5 py-2 text-xs text-white hover:border-neon-blue/50"
            >
              <ArrowUp size={14} />
              Kembali ke atas
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2.5 border-t border-white/5 pt-5 sm:flex-row">
          <p className="text-[11.5px] text-mist">
            © {year} {SITE.name}. Dibuat oleh anggota regu.
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.25em] text-mist/70">
            Satu Hati • Satu Formasi • Satu Tujuan
          </p>
        </div>
      </div>
    </footer>
  );
}
