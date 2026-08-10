"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "glass" | "gold" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Tombol Magnetic dengan Spring Physics & Tactile Feedback.
 * - Menggunakan spring-interpolated physics untuk pergerakan halus
 * - Active state scale(0.97) untuk physical press feeling
 * - Liquid glass & specular reflection highlight
 * - Fallback aman saat prefers-reduced-motion aktif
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
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.45 });
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.45 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduce) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-neon-blue via-neon-indigo to-neon-blue bg-[length:200%_auto] text-white shadow-glow hover:shadow-glow-lg border border-white/20",
    glass:
      "liquid-glass-pill text-white hover:border-neon-blue/50 hover:shadow-glow",
    gold:
      "bg-gradient-to-r from-amber-300 via-gold to-amber-400 text-ink-950 shadow-glow-gold hover:shadow-[0_0_30px_rgba(245,197,66,0.5)] border border-amber-200/40",
    ghost:
      "border border-white/10 bg-white/[0.03] text-mist hover:text-white hover:border-white/25",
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
      style={reduce ? undefined : { x: sx, y: sy }}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 30 }}
      className={cn(
        "btn-base group px-6 py-3",
        variantStyles[variant],
        disabled && "opacity-40 cursor-not-allowed pointer-events-none",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
