import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EagleMark } from "@/components/ui/EagleMark";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/10 blur-[120px]" />
      <EagleMark size={72} className="animate-float drop-shadow-[0_0_24px_rgba(0,200,255,0.6)]" />
      <h1 className="mt-8 font-display text-8xl font-bold tracking-tight text-white sm:text-9xl">
        4<span className="text-gradient">0</span>
        <span className="text-gradient-gold">4</span>
      </h1>
      <p className="mt-4 max-w-md text-lg text-mist">
        Sepertinya Rajawali kehilangan arah — halaman yang kamu cari tidak ditemukan.
      </p>
      <Link
        href="/"
        className="btn-base mt-8 bg-aurora-blue px-7 py-3.5 text-white shadow-glow transition-all hover:shadow-glow-lg"
      >
        <ArrowLeft size={16} />
        Kembali ke Sarang
      </Link>
    </main>
  );
}
