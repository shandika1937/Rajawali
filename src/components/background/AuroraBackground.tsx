"use client";

/**
 * Latar aurora — blob gradient kabur yang bergerak pelan
 * dengan warna biru neon, indigo, violet, dan emas.
 */
export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Grid halus */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Aurora blobs */}
      <div className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-neon-blue/14 blur-[130px] animate-aurora-a" />
      <div className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-neon-violet/12 blur-[140px] animate-aurora-b" />
      <div className="absolute bottom-[-12rem] left-1/4 h-[28rem] w-[28rem] rounded-full bg-neon-indigo/12 blur-[140px] animate-aurora-c" />
      <div className="absolute top-[58%] right-1/4 h-72 w-72 rounded-full bg-gold/8 blur-[110px] animate-aurora-a" />

      {/* Vignette agar konten tetap terbaca */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(4,5,10,0.65)_100%)]" />
    </div>
  );
}
