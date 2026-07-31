/**
 * generate-media-manifest.mjs
 * ------------------------------------------------------------
 * Memindai `public/photos` dan `public/gallery` lalu membuat
 * `src/data/media-manifest.ts` secara otomatis.
 *
 * Cara pakai:
 *   - Letakkan foto anggota di `public/photos/` (PNG/JPG/WebP),
 *     nama file bebas, sistem akan mencocokkan dengan nama anggota
 *     secara otomatis (contoh: `bisma-anugerah-mulia.jpg`,
 *     `bismaanugerahmulia.png`, `bisma.jpg`).
 *   - Letakkan foto galeri di `public/gallery/` (mendukung subfolder).
 *
 * Script dijalankan otomatis oleh `predev`, `prebuild`, dan
 * `postinstall` (lihat package.json).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const photoDir = path.join(root, "public", "photos");
const galleryDir = path.join(root, "public", "gallery");
const outFile = path.join(root, "src", "data", "media-manifest.ts");

const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif)$/i;

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, ".gitkeep"), "");
  }
}

function walk(dir, base = "") {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, rel));
    } else if (IMAGE_RE.test(entry.name)) {
      results.push("/" + rel.split(path.sep).join("/"));
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

// Nama anggota yang dikenal — dipakai untuk mencocokkan foto.
const MEMBER_NAMES = [
  "Bisma Anugerah Mulia",
  "Ahmad Aufar Alfarizi",
  "Ahmad Mufri Hakiki",
  "Lucky Riyansah Yuandino",
  "Muhammad Facriza",
  "M. Yusuf Ariyanto",
  "Arya Nufail Rafa Fernando",
  "Shandika Ghani Maulana",
];

function buildAliases(name) {
  const parts = norm(name).split(/\s+/);
  const set = new Set([norm(name)]);
  if (parts.length > 1) {
    set.add(parts[0]);
    set.add(parts[parts.length - 1]);
    set.add(parts[0] + parts[parts.length - 1]);
    set.add(parts.join(""));
  }
  return [...set];
}

function buildPhotoMap(photos) {
  // petakan nama file (tanpa ekstensi, tanpa tanda baca) -> url
  const fileKeys = new Map();
  for (const url of photos) {
    const base = path.basename(url).replace(IMAGE_RE, "");
    fileKeys.set(norm(base), url);
    fileKeys.set(norm(base.replace(/-/g, "")), url);
  }

  const map = {};
  for (const name of MEMBER_NAMES) {
    const aliases = buildAliases(name);
    const found = aliases.map((a) => fileKeys.get(a)).find(Boolean);
    map[norm(name)] = found ?? null;
  }
  return map;
}

function main() {
  ensureDir(photoDir);
  ensureDir(galleryDir);

  const photos = walk(photoDir);
  const gallery = walk(galleryDir);
  const photoMap = buildPhotoMap(photos);

  const lines = [
    "// ============================================================================",
    "// FILE INI DIGENERATE OTOMATIS oleh scripts/generate-media-manifest.mjs",
    "// JANGAN edit manual — perubahan akan tertimpa saat predev/prebuild/postinstall.",
    "//",
    `// Dipindai pada: ${new Date().toISOString()}`,
    "// ============================================================================",
    "",
    "export const PHOTOS: string[] = " + JSON.stringify(photos, null, 2) + ";",
    "",
    "export const GALLERY_IMAGES: string[] = " + JSON.stringify(gallery, null, 2) + ";",
    "",
    "// Peta slug anggota -> foto (null = belum ada foto, pakai avatar default)",
    "export const MEMBER_PHOTO_MAP: Record<string, string | null> = " +
      JSON.stringify(photoMap, null, 2) +
      ";",
    "",
  ];

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, lines.join("\n"));

  const log = (label, arr) =>
    console.log(`  ${label}: ${arr.length} file${arr.length ? " (" + arr.slice(0, 4).join(", ") + (arr.length > 4 ? ", ..." : "") + ")" : ""}`);

  console.log("✔ Media manifest berhasil dibuat → src/data/media-manifest.ts");
  log("Foto anggota", photos);
  log("Galeri", gallery);
}

main();
