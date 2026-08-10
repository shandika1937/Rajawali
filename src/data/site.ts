export const SITE = {
  name: "Regu Rajawali 1",
  shortName: "Rajawali 1",
  kelas: "VIII",
  tahun: "2026/2027",
  motto: "Satu Regu, Satu Hati, Satu Tujuan",
  description:
    "Website resmi Regu Rajawali 1 - regu terbaik kelas VIII tahun ajaran 2026/2027. Kompak, disiplin, berani, dan tangguh seperti Rajawali.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://regu-rajawali-1.vercel.app",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "anggota", label: "Anggota" },
  { id: "jadwal", label: "Jadwal" },
  { id: "bisma", label: "AI Bisma" },
  { id: "galeri", label: "Galeri" },
  { id: "statistik", label: "Statistik" },
  { id: "tentang", label: "Tentang" },
  { id: "kontak", label: "Kontak" },
] as const;

export const CONTACT = {
  email: "regurajawali1@gmail.com",
  instagram: "@regurajawali.1",
  note: "Kelas VIII • Tahun Ajaran 2026/2027",
};

export const TYPING_PHRASES = [
  "Satu Regu, Satu Hati, Satu Tujuan.",
  "Kuat Bersama, Terbang Tinggi Seperti Rajawali.",
  "Kompak. Disiplin. Berani. Tangguh.",
  "Regu Terbaik Kelas VIII • 2026/2027.",
  "Kebersamaan adalah Kekuatan Kami.",
];

export const MARQUEE_ITEMS = [
  "REGU RAJAWALI 1",
  "KELAS VIII",
  "2026/2027",
  "SATU REGU SATU HATI",
  "KOMPAK",
  "DISIPLIN",
  "BERANI",
  "TANGGUH",
  "TERBANG TINGGI",
];
