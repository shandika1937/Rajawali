"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EagleMark } from "@/components/ui/EagleMark";

const STORAGE_KEY = "rr1-loaded";

/**
 * Loading screen premium — muncul sekali per sesi tab.
 * Logo animasi + progress bar + persentase, lalu reveal.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const already = sessionStorage.getItem(STORAGE_KEY);
    if (already) {
      setSkipped(true);
      setVisible(false);
      return;
    }

    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 14 + 4);
      setProgress(Math.floor(value));
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setDone(true);
          sessionStorage.setItem(STORAGE_KEY, "1");
        }, 350);
      }
    }, 110);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (done) {
      const t = window.setTimeout(() => setVisible(false), 900);
      return () => window.clearTimeout(t);
    }
  }, [done]);

  if (skipped) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink-950"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden
        >
          {/* glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-indigo/15 blur-[130px]" />
            <div className="absolute left-1/3 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/20 blur-[100px] animate-aurora-a" />
            <div className="absolute left-2/3 top-2/3 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[90px] animate-aurora-b" />
          </div>

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.span
                className="absolute inset-0 rounded-full border border-neon-blue/40"
                animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.span
                className="absolute -inset-4 rounded-full border border-dashed border-gold/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              />
              <EagleMark size={92} className="drop-shadow-[0_0_28px_rgba(0,200,255,0.7)]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-8 font-display text-2xl font-bold tracking-[0.28em] text-white sm:text-3xl"
            >
              REGU <span className="text-gradient">RAJAWALI</span>{" "}
              <span className="text-gradient-gold">1</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-2 font-mono text-[10px] uppercase tracking-[0.42em] text-mist"
            >
              Kelas VIII • 2026/2027
            </motion.p>

            {/* Progress */}
            <div className="mt-10 w-64 sm:w-80">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                <span>Menyiapkan sayap</span>
                <span className="text-neon-blue tabular-nums">{progress}%</span>
              </div>
              <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-indigo to-gold shadow-[0_0_12px_rgba(0,200,255,0.8)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
