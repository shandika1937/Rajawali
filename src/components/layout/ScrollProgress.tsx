"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Progress bar scroll di bagian atas halaman. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      className="no-print fixed inset-x-0 top-0 z-[110] h-[3px] origin-left bg-gradient-to-r from-neon-blue via-neon-indigo to-gold shadow-[0_0_14px_rgba(0,200,255,0.8)]"
      style={{ scaleX }}
    />
  );
}
