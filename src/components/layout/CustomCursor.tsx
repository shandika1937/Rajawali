"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Kursor interaktif (desktop saja): titik + cincin yang mengikuti
 * pointer dengan pegas, membesar di atas elemen interaktif.
 * Kursor asli disembunyikan lewat kelas `custom-cursor-active`.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setViewing(!!target?.closest("[data-cursor='view']"));
      setHovering(
        !!target?.closest("a, button, [role='button'], input, textarea, select, [data-cursor]")
      );
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Titik */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[400] h-2 w-2 rounded-full bg-neon-blue shadow-[0_0_12px_3px_rgba(0,200,255,0.65)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      {/* Cincin */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[399] flex items-center justify-center rounded-full border border-neon-blue/60"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: viewing ? 72 : hovering ? 52 : 34,
          height: viewing ? 72 : hovering ? 52 : 34,
          opacity: pressed ? 0.6 : 1,
          backgroundColor: hovering ? "rgba(0,200,255,0.08)" : "rgba(0,200,255,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {viewing && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[9px] font-bold uppercase tracking-widest text-white"
          >
            Lihat
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
