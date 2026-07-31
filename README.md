# 🦅 REGU RAJAWALI 1

> **Satu Regu, Satu Hati, Satu Tujuan.**

Website premium untuk **Regu Rajawali 1 — Kelas VIII, Tahun Ajaran 2026/2027**.
Dibangun dengan standar perusahaan teknologi modern: cepat, futuristik, penuh
animasi, responsif, dan siap production.

---

## ✨ Fitur Utama

| Fitur | Detail |
|---|---|
| **Loading Screen** | Intro premium dengan logo animasi, progress bar & persentase |
| **Background Hidup** | Aurora, particle field interaktif, noise, grid, mouse glow |
| **3D Hero** | Scene Three.js (React Three Fiber) yang dimuat lazy |
| **Navbar Pintar** | Transparan → blur, sembunyi saat scroll bawah, muncul saat scroll atas |
| **Hero** | Judul besar, typing animation, parallax kursor, magnetic buttons |
| **Anggota (8 orang)** | Kartu 3D tilt + glare + ripple + border gradient + **foto otomatis** |
| **Jadwal** | 4 tampilan: **Tabel, Timeline, Kartu, Kalender** — highlight "hari ini" |
| **Bisma AI** | Asisten chat **100% offline** — paham "besok jadwal apa?", voice in/out |
| **Galeri** | Masonry, lightbox + zoom, lazy loading, infinite scroll |
| **Statistik** | Jam realtime, tanggal & hari, counter animasi |
| **Kontak** | Form → tersimpan ke **Supabase** (opsional, fallback mode dev) |
| **PWA** | Manifest, service worker, offline cache, installable |
| **SEO & Aksesibilitas** | Meta lengkap, sitemap, robots, JSON-LD, aria, reduced-motion |

**Stack:** Next.js 15 (App Router) • TypeScript • Tailwind CSS • Framer Motion •
GSAP (ScrollTrigger) • Three.js / React Three Fiber • Lenis Smooth Scroll •
Supabase • Fonts self-hosted (Space Grotesk, Inter, JetBrains Mono).

---

## 🚀 Menjalankan

```bash
npm install        # otomatis menjalankan generator media manifest
npm run dev        # http://localhost:3000
npm run build      # build production
npm start          # jalankan hasil build
```

---

## 🖼️ Foto Anggota (Otomatis!)

Website **otomatis membaca foto** dari folder `public/photos/` berdasarkan
nama file — tidak perlu mengubah kode sama sekali.

1. Letakkan foto ke `public/photos/` (PNG/JPG/WebP).
2. Nama file bebas, contoh yang dikenali:
   - `bisma-anugerah-mulia.jpg` ✅
   - `bismaanugerahmulia.png` ✅
   - `bisma.jpg` (nama depan) ✅
3. Jalankan `npm run dev` — manifest regenerasi otomatis.
4. Belum ada foto? Tampil **avatar elang default**.

> 💡 Generator `scripts/generate-media-manifest.mjs` memindai folder saat
> `predev`, `prebuild`, dan `postinstall`, lalu menulis
> `src/data/media-manifest.ts`.

Galeri sama: masukkan foto ke `public/gallery/` (boleh subfolder).

---

## 🤖 Bisma AI — Offline 100%

Asisten virtual yang **tidak memakai API online**. Mesin bahasa Indonesia
murni TypeScript di `src/lib/bisma-engine.ts`.

Contoh pertanyaan yang dipahami (hari dihitung dari **waktu perangkat**):

- "Besok jadwal apa?" / "Lusa apa?" / "Hari ini belajar apa?"
- "Hari Senin belajar apa?" / "Hari Jumat pelajaran apa?"
- "Hari Kamis ada IPA?" / "Hari Sabtu ada Informatika?"
- "Jam pertama hari Senin apa?" / "Jam terakhir hari Sabtu apa?"
- "Jam ke 5 hari Selasa apa?" / "Jam berapa istirahat hari Kamis?"
- "Siapa anggota Regu Rajawali 1?" / "Ada berapa anggota?"
- "Tanggal berapa sekarang?" / "Kamu siapa?"

Fitur: bubble chat, typing indicator, saran pertanyaan, riwayat chat
(localStorage), **input suara** (Web Speech API `id-ID`), dan **output suara**
(SpeechSynthesis `id-ID`). Tersedia di section **AI Bisma**.

---

## 🗄️ Supabase (Opsional)

Salin `.env.example` → `.env.local`, lalu isi:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Jika diisi:
- Form Kontak menyimpan pesan ke tabel `contacts` (`id`, `nama`, `email`, `pesan`, `created_at`).
- Klien Auth Supabase siap dipakai di `src/lib/supabase.ts`.

Jika **kosong**, website tetap berjalan 100% — form kontak memakai mode dev
dan seluruh data memakai sumber lokal. **Bisma AI selalu offline**, apa pun
konfigurasinya.

---

## 🌐 Deployment (Vercel)

```bash
npx vercel
```

Atau hubungkan repo GitHub ke Vercel. Konfigurasi `next.config.ts` sudah
termasuk security headers; PWA aktif otomatis di production (service worker
`public/sw.js`). Sesuaikan `NEXT_PUBLIC_SITE_URL` agar sitemap/OG benar.

---

## 📁 Struktur Proyek

```
src/
├── app/                  # App Router (layout, page, api/contact, robots, sitemap)
│   ├── api/contact/      # API route → Supabase (fallback dev)
│   └── globals.css       # Design tokens, glassmorphism, gradient border, noise
├── components/
│   ├── background/       # Aurora, particle field, noise overlay
│   ├── home/             # Hero, Anggota, Jadwal, AI Bisma, Galeri, Statistik, Tentang, Kontak
│   │   └── schedule/     # 4 tampilan jadwal
│   ├── layout/           # Navbar, Footer, LoadingScreen, CustomCursor, Lenis...
│   └── ui/               # TiltCard, MagneticButton, MemberPhoto, EagleMark...
├── data/                 # members, schedule (persis aslinya), site, media-manifest (auto)
├── hooks/                # useScrollDirection, useActiveSection, useTodayIndex...
├── lib/                  # utils, supabase, bisma-engine (AI offline)
└── types/
public/
├── photos/               # ← letakkan foto anggota di sini (otomatis terbaca)
├── gallery/              # ← foto galeri di sini
├── icons/                # ikon PWA
├── sw.js                 # service worker (offline cache)
└── manifest.json         # PWA manifest
scripts/
└── generate-media-manifest.mjs   # pemindai foto/galeri → src/data/media-manifest.ts
```

---

## 🎨 Performa & Kualitas

- ⚡ First Load JS **~204 kB** — Three.js & scene 3D dimuat *lazy*.
- 🖼️ Lazy loading gambar, code splitting, font self-hosted (tanpa fetch Google Fonts saat build).
- 📱 Responsif penuh, mulus di Android maupun desktop (Lenis + reduced-motion support).
- ♿ Aksesibilitas: aria labels, focus-visible, semantic HTML, `prefers-reduced-motion`.
- 🔒 Security headers + validasi input di API route.

---

## 📜 Lisensi

Hak cipta © Regu Rajawali 1 — Kelas VIII, Tahun Ajaran 2026/2027.
Dibuat dengan ❤️ oleh seluruh anggota regu.
