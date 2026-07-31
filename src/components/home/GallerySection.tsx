"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X, ZoomIn, ZoomOut } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/media-manifest";
import { Section, SectionTitle } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const BATCH = 6;
const ASPECTS = ["aspect-[3/4]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]"];

function captionOf(url: string): string {
  const base = decodeURIComponent(url.split("/").pop() ?? "galeri");
  return base
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function GallerySection() {
  const [visible, setVisible] = useState(BATCH);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // infinite scroll
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible((v) => Math.min(v + BATCH, GALLERY_IMAGES.length));
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // keyboard lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % GALLERY_IMAGES.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.25, 3));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.25, 1));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const openLightbox = useCallback((i: number) => {
    setLightbox(i);
    setZoom(1);
  }, []);

  const shown = GALLERY_IMAGES.slice(0, visible);
  const hasMore = visible < GALLERY_IMAGES.length;

  return (
    <Section id="galeri">
      <SectionTitle
        eyebrow="04 — Galeri"
        title={
          <>
            Momen <span className="text-gradient">Rajawali</span>
          </>
        }
        description={
          <>
            Kumpulan foto dan momen Regu Rajawali 1. Klik untuk memperbesar,
            gulir untuk memuat lebih banyak. Foto otomatis terbaca dari folder{" "}
            <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-neon-blue">public/gallery/</code>.
          </>
        }
      />

      {GALLERY_IMAGES.length === 0 ? (
        <div className="glass-strong flex flex-col items-center gap-3 rounded-3xl px-6 py-20 text-center">
          <ZoomIn size={28} className="text-neon-blue" />
          <p className="font-display text-lg font-semibold text-white">Galeri masih kosong</p>
          <p className="max-w-md text-sm text-mist">
            Unggah foto ke folder{" "}
            <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-neon-blue">public/gallery/</code>{" "}
            lalu jalankan <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-neon-blue">npm run dev</code> —
            galeri terisi otomatis.
          </p>
        </div>
      ) : (
        <>
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {shown.map((src, i) => (
              <motion.button
                key={src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openLightbox(i)}
                data-cursor="view"
                aria-label={`Buka gambar: ${captionOf(src)}`}
                className={cn(
                  "group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/8 bg-ink-800",
                  ASPECTS[i % ASPECTS.length]
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={captionOf(src)}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-3.5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="truncate pr-2 text-left text-[11px] font-medium text-white">
                    {captionOf(src)}
                  </span>
                  <Maximize2 size={13} className="shrink-0 text-neon-blue" />
                </div>
              </motion.button>
            ))}
          </div>

          {/* sentinel infinite scroll */}
          <div ref={sentinelRef} className="h-10" aria-hidden />
          {hasMore ? (
            <div className="mt-2 flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-neon-blue" />
              Memuat lebih banyak...
            </div>
          ) : (
            <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-mist/60">
              Semua momen sudah tampil ✨
            </p>
          )}
        </>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && GALLERY_IMAGES[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="no-print fixed inset-0 z-[250] flex items-center justify-center bg-ink-950/90 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau galeri"
            onClick={() => setLightbox(null)}
          >
            {/* kontrol atas */}
            <div className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.max(z - 0.25, 1)); }}
                aria-label="Perkecil"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white hover:border-neon-blue/50 hover:shadow-glow"
              >
                <Minus size={17} />
              </button>
              <span className="glass rounded-xl px-4 py-2.5 font-mono text-xs text-white tabular-nums">
                {lightbox + 1} / {GALLERY_IMAGES.length} • {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.min(z + 0.25, 3)); }}
                aria-label="Perbesar"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white hover:border-neon-blue/50 hover:shadow-glow"
              >
                <Plus size={17} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
                aria-label="Tutup"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white hover:border-red-400/50 hover:text-red-400"
              >
                <X size={18} />
              </button>
            </div>

            {/* navigasi */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
                setZoom(1);
              }}
              aria-label="Gambar sebelumnya"
              className="glass absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all hover:border-neon-blue/50 hover:shadow-glow sm:left-6"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % GALLERY_IMAGES.length);
                setZoom(1);
              }}
              aria-label="Gambar berikutnya"
              className="glass absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all hover:border-neon-blue/50 hover:shadow-glow sm:right-6"
            >
              <ChevronRight size={20} />
            </button>

            {/* gambar */}
            <motion.figure
              key={GALLERY_IMAGES[lightbox]}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[80vh] max-w-[88vw] overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GALLERY_IMAGES[lightbox]}
                alt={captionOf(GALLERY_IMAGES[lightbox])}
                style={{ transform: `scale(${zoom})`, transition: "transform 0.25s ease-out" }}
                className="max-h-[80vh] max-w-[88vw] rounded-2xl border border-white/10 object-contain shadow-glow-lg"
              />
              <figcaption className="mt-3 text-center text-sm text-mist">
                {captionOf(GALLERY_IMAGES[lightbox])}
                <ZoomOut size={12} className="ml-2 inline text-mist/60" />
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
