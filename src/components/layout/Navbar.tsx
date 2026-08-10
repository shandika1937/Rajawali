"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { cn, scrollToId } from "@/lib/utils";
import { EagleMark } from "@/components/ui/EagleMark";

const NAV_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const { direction, scrolled } = useScrollDirection();
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    if (lenis) {
      if (open) lenis.stop?.();
      else lenis.start?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 80 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "no-print fixed inset-x-0 top-0 z-[90] transition-all duration-300",
          scrolled ? "py-2" : "py-4 md:py-5",
          direction === "down" && scrolled && !open ? "-translate-y-[110%]" : "translate-y-0"
        )}
      >
        <div className="container-x">
          <nav
            aria-label="Navigasi utama"
            className={cn(
              "flex items-center justify-between rounded-2xl px-4 py-2 transition-all duration-300 sm:px-5",
              scrolled ? "glass-strong shadow-card" : "liquid-glass-pill"
            )}
          >
            {/* Logo */}
            <button
              onClick={() => go("home")}
              className="group flex items-center gap-3 transition-transform duration-200 active:scale-[0.97]"
              aria-label={`${SITE.name} - kembali ke atas`}
            >
              <span className="relative">
                <EagleMark
                  size={36}
                  className="drop-shadow-[0_0_14px_rgba(0,200,255,0.6)] transition-transform duration-500 group-hover:scale-110"
                />
              </span>
              <span className="hidden flex-col items-start leading-none sm:flex">
                <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
                  REGU <span className="text-gradient">RAJAWALI</span>
                </span>
                <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.28em] text-gold">
                  {SITE.kelas} • {SITE.tahun}
                </span>
              </span>
            </button>

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      className={cn(
                        "relative rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200",
                        isActive ? "text-white" : "text-mist hover:text-white"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full border border-neon-blue/35 bg-neon-blue/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                onClick={() => go("bisma")}
                className="btn-base hidden bg-gradient-to-r from-neon-blue to-neon-indigo px-5 py-2.5 text-white shadow-glow hover:shadow-glow-lg border border-white/20 md:inline-flex"
              >
                <Sparkles size={14} className="text-gold" />
                AI Bisma
              </button>

              {/* Mobile Burger Toggle */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Tutup menu" : "Buka menu"}
                aria-expanded={open}
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-white transition-transform duration-150 active:scale-95 lg:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="no-print fixed inset-0 z-[85] flex flex-col bg-ink-950/92 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-neon-blue/15 blur-[110px]" />
            <div className="container-x mt-24 flex flex-1 flex-col gap-1 overflow-y-auto pb-10">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(link.id)}
                  className={cn(
                    "group flex items-center justify-between border-b border-white/8 py-4 text-left transition-colors",
                    active === link.id ? "text-white" : "text-mist hover:text-white"
                  )}
                >
                  <span className="font-display text-2xl font-bold tracking-tight transition-transform group-hover:translate-x-1 sm:text-3xl">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-neon-blue/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-8 pt-4"
              >
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
                  {SITE.motto}
                </p>
                <p className="mt-2 text-xs text-mist/70">
                  Kelas {SITE.kelas} • {SITE.tahun}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
