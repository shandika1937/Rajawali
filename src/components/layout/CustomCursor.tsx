"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Kursor interaktif desktop: titik + cincin spring physics
 * yang membesar halus di atas elemen interaktif.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [pressed, setPressed] = useState(false);
  const reduce = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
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
  }, [x, y, reduce]);

  if (!enabled || reduce) return null;

  return (
    <>
      {/* Titik kursor utama */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[400] h-2 w-2 rounded-full bg-neon-blue shadow-[0_0_12px_2px_rgba(0,200,255,0.7)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      {/* Cincin kursor elastis */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[399] flex items-center justify-center rounded-full border border-neon-blue/55 backdrop-blur-[1px]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: viewing ? 68 : hovering ? 48 : 32,
          height: viewing ? 68 : hovering ? 48 : 32,
          opacity: pressed ? 0.5 : 1,
          backgroundColor: hovering ? "rgba(0,200,255,0.07)" : "rgba(0,200,255,0)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        {viewing && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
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
