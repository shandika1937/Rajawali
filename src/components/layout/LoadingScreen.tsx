"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EagleMark } from "@/components/ui/EagleMark";

const STORAGE_KEY = "rr1-loaded";

/**
 * Loading screen premium dengan spring physics & smooth clip-path wipe.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);
  const [skipped, setSkipped] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const already = sessionStorage.getItem(STORAGE_KEY);
    if (already || reduce) {
      setSkipped(true);
      setVisible(false);
      return;
    }

    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 16 + 5);
      setProgress(Math.floor(value));
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setDone(true);
          sessionStorage.setItem(STORAGE_KEY, "1");
        }, 280);
      }
    }, 90);

    return () => window.clearInterval(timer);
  }, [reduce]);

  useEffect(() => {
    if (done) {
      const t = window.setTimeout(() => setVisible(false), 750);
      return () => window.clearTimeout(t);
    }
  }, [done]);

  if (skipped || reduce) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink-950"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden
        >
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-indigo/15 blur-[120px]" />
            <div className="absolute left-1/3 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/20 blur-[90px]" />
            <div className="absolute left-2/3 top-2/3 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[80px]" />
          </div>

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="relative"
            >
              <motion.span
                className="absolute inset-0 rounded-full border border-neon-blue/40"
                animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
              <EagleMark size={88} className="drop-shadow-[0_0_24px_rgba(0,200,255,0.65)]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-2xl font-bold tracking-[0.24em] text-white sm:text-3xl"
            >
              REGU <span className="text-gradient">RAJAWALI</span>{" "}
              <span className="text-gradient-gold">1</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.35em] text-mist"
            >
              Kelas VIII • 2026/2027
            </motion.p>

            {/* Progress Bar */}
            <div className="mt-8 w-60 sm:w-72">
              <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.22em] text-mist">
                <span>Mempersiapkan sayap</span>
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
