"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

  // Infinite scroll observer
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible((v) => Math.min(v + BATCH, GALLERY_IMAGES.length));
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation for lightbox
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

  const nextImage = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % GALLERY_IMAGES.length);
    setZoom(1);
  }, [lightbox]);

  const prevImage = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((lightbox - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    setZoom(1);
  }, [lightbox]);

  const shown = GALLERY_IMAGES.slice(0, visible);
  const hasMore = visible < GALLERY_IMAGES.length;

  return (
    <Section id="galeri">
      <SectionTitle
        eyebrow="Galeri Momen"
        title={
          <>
            Momen Terbaik <span className="text-gradient">Rajawali</span>
          </>
        }
        description="Dokumentasi kebersamaan dan perjuangan Regu Rajawali 1. Klik foto untuk membuka pratinjau resolusi tinggi."
      />

      {GALLERY_IMAGES.length === 0 ? (
        <div className="glass-strong flex flex-col items-center gap-3 rounded-3xl px-6 py-20 text-center">
          <ZoomIn size={28} className="text-neon-blue" />
          <p className="font-display text-lg font-semibold text-white">Galeri siap diisi</p>
          <p className="max-w-md text-sm text-mist">
            Unggah foto ke folder{" "}
            <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-neon-blue">public/gallery/</code>{" "}
            maka galeri akan terisi otomatis.
          </p>
        </div>
      ) : (
        <>
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {shown.map((src, i) => (
              <motion.button
                key={src}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openLightbox(i)}
                data-cursor="view"
                aria-label={`Buka gambar: ${captionOf(src)}`}
                className={cn(
                  "group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-ink-800 transition-all duration-300 active:scale-[0.98]",
                  ASPECTS[i % ASPECTS.length]
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={captionOf(src)}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between p-3.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="truncate pr-2 text-left text-[11.5px] font-medium text-white">
                    {captionOf(src)}
                  </span>
                  <Maximize2 size={13} className="shrink-0 text-neon-blue" />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Sentinel for infinite scroll */}
          <div ref={sentinelRef} className="h-8" aria-hidden />
          {hasMore ? (
            <div className="mt-2 flex items-center justify-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.25em] text-mist">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-neon-blue" />
              Memuat foto lainnya...
            </div>
          ) : (
            <p className="mt-2 text-center font-mono text-[9.5px] uppercase tracking-[0.25em] text-mist/60">
              Semua momen telah ditampilkan
            </p>
          )}
        </>
      )}

      {/* Premium Lightbox Modal with Spring Scale & Gestures */}
      <AnimatePresence>
        {lightbox !== null && GALLERY_IMAGES[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="no-print fixed inset-0 z-[250] flex items-center justify-center bg-ink-950/92 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau galeri"
            onClick={() => setLightbox(null)}
          >
            {/* Top Toolbar */}
            <div className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-2 z-30">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.max(z - 0.25, 1));
                }}
                aria-label="Perkecil"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-white transition-transform duration-150 active:scale-95 hover:border-neon-blue/50"
              >
                <Minus size={16} />
              </button>
              <span className="liquid-glass-pill rounded-xl px-4 py-2 font-mono text-xs text-white tabular-nums">
                {lightbox + 1} / {GALLERY_IMAGES.length} • {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.min(z + 0.25, 3));
                }}
                aria-label="Perbesar"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-white transition-transform duration-150 active:scale-95 hover:border-neon-blue/50"
              >
                <Plus size={16} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(null);
                }}
                aria-label="Tutup"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-white transition-transform duration-150 active:scale-95 hover:border-red-400/50 hover:text-red-400"
              >
                <X size={17} />
              </button>
            </div>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Gambar sebelumnya"
              className="liquid-glass-pill absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all active:scale-95 hover:border-neon-blue/50 sm:left-6"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Gambar berikutnya"
              className="liquid-glass-pill absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all active:scale-95 hover:border-neon-blue/50 sm:right-6"
            >
              <ChevronRight size={20} />
            </button>

            {/* Lightbox Figure with Spring Physics */}
            <motion.figure
              key={GALLERY_IMAGES[lightbox]}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              drag={zoom === 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_e, info) => {
                if (info.offset.x < -60 || info.velocity.x < -250) nextImage();
                else if (info.offset.x > 60 || info.velocity.x > 250) prevImage();
              }}
              className="max-h-[82vh] max-w-[90vw] overflow-hidden rounded-2xl select-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GALLERY_IMAGES[lightbox]}
                alt={captionOf(GALLERY_IMAGES[lightbox])}
                style={{ transform: `scale(${zoom})`, transition: "transform 0.2s ease-out" }}
                className="max-h-[82vh] max-w-[90vw] rounded-2xl border border-white/15 object-contain shadow-glow-lg"
              />
              <figcaption className="mt-3 text-center text-xs text-mist">
                {captionOf(GALLERY_IMAGES[lightbox])}
                <ZoomOut size={11} className="ml-2 inline text-mist/60" />
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
