"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface DefaultAvatarProps {
  className?: string;
  name?: string;
}

/** Avatar default (siluet elang + monogram) saat foto belum diunggah. */
export function DefaultAvatar({ className, name }: DefaultAvatarProps) {
  const uid = useId().replace(/[:]/g, "");
  const g = `av-${uid}`;
  const initial = (name ?? "R").trim().charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-ink-800",
        className
      )}
    >
      <svg width="100%" height="100%" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="200" y2="200">
            <stop offset="0%" stopColor="#0e2a4a" />
            <stop offset="55%" stopColor="#101a33" />
            <stop offset="100%" stopColor="#241a0d" />
          </linearGradient>
          <radialGradient id={`${g}-glow`} cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="rgba(0,200,255,0.35)" />
            <stop offset="100%" stopColor="rgba(0,200,255,0)" />
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill={`url(#${g})`} />
        <rect width="200" height="200" fill={`url(#${g}-glow)`} />
        <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(0,200,255,0.35)" strokeWidth="1" strokeDasharray="4 6" />
        {/* Siluet elang */}
        <path
          d="M100 62 C112 76 122 82 134 84 C130 92 124 98 114 100 L100 132 L86 100 C76 98 70 92 66 84 C78 82 88 76 100 62 Z"
          fill="rgba(0,200,255,0.28)"
        />
        <path
          d="M100 68 C109 79 118 83 128 85 C124 91 118 96 110 98 Z"
          fill="rgba(245,197,66,0.35)"
        />
        <text
          x="100"
          y="152"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="34"
          fontWeight="700"
          fill="rgba(255,255,255,0.5)"
        >
          {initial}
        </text>
      </svg>
    </div>
  );
}
