"use client";

import { RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-neon-blue">
        Error {error.digest ? `• ${error.digest}` : ""}
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
        Badai menerpa sayap kita
      </h1>
      <p className="mt-3 max-w-md text-mist">
        Terjadi kendala tak terduga. Tenang — Rajawali selalu bisa terbang kembali.
      </p>
      <button
        onClick={reset}
        className="btn-base mt-8 bg-aurora-blue px-7 py-3.5 text-white shadow-glow transition-all hover:shadow-glow-lg"
      >
        <RotateCcw size={15} />
        Coba Lagi
      </button>
    </main>
  );
}
