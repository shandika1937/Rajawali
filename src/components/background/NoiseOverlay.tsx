"use client";

/** Lapisan noise filmik di atas seluruh konten. */
export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="noise-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.05] mix-blend-overlay"
    />
  );
}
