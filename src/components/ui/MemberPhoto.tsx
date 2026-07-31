"use client";

import { useMemo, useState } from "react";
import { MEMBER_PHOTO_MAP } from "@/data/media-manifest";
import { DefaultAvatar } from "@/components/ui/DefaultAvatar";
import { cn } from "@/lib/utils";

interface MemberPhotoProps {
  name: string;
  slug: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

function buildCandidates(slug: string, name: string): string[] {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const normDash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const parts = slug.split("-").filter(Boolean);
  const names: string[] = [];

  // manifest (build-time scan)
  const manifestHit = MEMBER_PHOTO_MAP[norm(name)];
  if (manifestHit) names.push(manifestHit);

  const variants = [
    normDash(slug),
    norm(slug),
    parts[0] ?? "",
    parts[parts.length - 1] ?? "",
    `${parts[0] ?? ""}-${parts[parts.length - 1] ?? ""}`,
    `${norm(slug)}.png`,
  ];
  const seen = new Set<string>();
  for (const v of variants) {
    if (!v) continue;
    for (const ext of EXTENSIONS) {
      const p = `/photos/${v}${ext}`;
      if (!seen.has(p)) {
        seen.add(p);
        names.push(p);
      }
    }
  }
  return names;
}

/**
 * Membaca foto anggota secara OTOMATIS dari `public/photos/`
 * berdasarkan nama file. Jika tidak ditemukan, menampilkan
 * avatar default. Mencoba banyak varian penulisan nama file.
 */
export function MemberPhoto({ name, slug, className, imgClassName, priority }: MemberPhotoProps) {
  const candidates = useMemo(() => buildCandidates(slug, name), [slug, name]);
  const [idx, setIdx] = useState(0);
  const current = idx < candidates.length ? candidates[idx] : null;

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-800", className)}>
      {current ? (
        <img
          src={current}
          alt={`Foto ${name}`}
          loading={priority ? "eager" : "lazy"}
          onError={() => setIdx((i) => i + 1)}
          className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <DefaultAvatar name={name} />
      )}
    </div>
  );
}
