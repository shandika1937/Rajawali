"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface EagleMarkProps {
  className?: string;
  size?: number;
}

/**
 * Logo khas Regu Rajawali 1 — sayap elang geometris dengan
 * gradient biru neon & emas.
 */
export function EagleMark({ className, size = 44 }: EagleMarkProps) {
  const uid = useId().replace(/[:]/g, "");
  const blue = `blue-${uid}`;
  const gold = `gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={blue} x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#00c8ff" />
          <stop offset="100%" stopColor="#5b6cff" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="24" x2="48" y2="24">
          <stop offset="0%" stopColor="#ffe9a8" />
          <stop offset="100%" stopColor="#f5c542" />
        </linearGradient>
      </defs>

      {/* Sayap kiri */}
      <path
        d="M22.5 24.5 C14 20.5 7.5 15.5 4.5 7 C11.5 8.5 19.5 14 25 22.5 Z"
        fill={`url(#${blue})`}
        opacity="0.95"
      />
      <path
        d="M22 24.5 C13.5 21.5 7.5 18.5 4 12.5 C10 12 17 15.5 22.5 20.5 Z"
        fill={`url(#${gold})`}
        opacity="0.85"
      />
      {/* Sayap kanan */}
      <path
        d="M25.5 24.5 C34 20.5 40.5 15.5 43.5 7 C36.5 8.5 28.5 14 23 22.5 Z"
        fill={`url(#${gold})`}
        opacity="0.95"
      />
      <path
        d="M26 24.5 C34.5 21.5 40.5 18.5 44 12.5 C38 12 31 15.5 25.5 20.5 Z"
        fill={`url(#${blue})`}
        opacity="0.85"
      />
      {/* Badan */}
      <path d="M24 20 V38" stroke={`url(#${blue})`} strokeWidth="3.4" strokeLinecap="round" />
      {/* Kepala / bintang di puncak */}
      <path
        d="M24 14.5 L25.6 18 L29.5 17.8 L26.9 20.4 L27.8 24 L24 21.8 L20.2 24 L21.1 20.4 L18.5 17.8 L22.4 18 Z"
        fill={`url(#${gold})`}
      />
    </svg>
  );
}
