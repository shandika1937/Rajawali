"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "glass" | "gold";
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Tombol "magnetic" — melayang mendekati kursor saat hover,
 * lalu kembali elastis ke posisi semula.
 */
export function MagneticButton({
  children,
  className,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.32);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.32);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "btn-base group",
        variant === "primary" &&
          "bg-aurora-blue text-white shadow-glow hover:shadow-glow-lg bg-[length:200%_auto] hover:bg-[position:100%_0] px-7 py-3.5",
        variant === "gold" &&
          "bg-aurora-gold text-ink-950 shadow-glow-gold hover:shadow-glow px-7 py-3.5",
        variant === "glass" &&
          "glass px-7 py-3.5 text-white hover:border-neon-blue/50 hover:shadow-glow",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
