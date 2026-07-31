import type { DayKey, Period } from "@/types";

/**
 * JADWAL PELAJARAN KELAS VIII — 2026/2027
 * Data TANPA PERUBAHAN, persis seperti yang diberikan.
 */

export const DAYS: DayKey[] = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu"];

export const DAY_LABELS: Record<DayKey, string> = {
  senin: "SENIN",
  selasa: "SELASA",
  rabu: "RABU",
  kamis: "KAMIS",
  jumat: "JUMAT",
  sabtu: "SABTU",
};

export const SCHEDULE: Record<DayKey, Period[]> = {
  senin: [
    { no: 1, label: "Upacara", type: "ceremony" },
    { no: 2, label: "MTK", type: "lesson" },
    { no: 3, label: "MTK", type: "lesson" },
    { no: 4, label: "MTK", type: "lesson" },
    { label: "Istirahat ke 1", type: "break" },
    { no: 5, label: "BK/BP", type: "lesson" },
    { no: 6, label: "BK/BP", type: "lesson" },
    { label: "Istirahat ke 2 (MBG)", type: "break" },
    { no: 7, label: "B. Indonesia", type: "lesson" },
    { no: 8, label: "B. Indonesia", type: "lesson" },
  ],
  selasa: [
    { no: 1, label: "B. Indonesia", type: "lesson" },
    { no: 2, label: "B. Indonesia", type: "lesson" },
    { no: 3, label: "IPS", type: "lesson" },
    { no: 4, label: "IPS", type: "lesson" },
    { label: "Istirahat ke 1", type: "break" },
    { no: 5, label: "MTK", type: "lesson" },
    { no: 6, label: "MTK", type: "lesson" },
    { label: "Istirahat ke 2 (MBG)", type: "break" },
    { no: 7, label: "B. Jawa", type: "lesson" },
    { no: 8, label: "B. Jawa", type: "lesson" },
  ],
  rabu: [
    { no: 1, label: "Olahraga", type: "lesson" },
    { no: 2, label: "Olahraga", type: "lesson" },
    { no: 3, label: "Olahraga", type: "lesson" },
    { no: 4, label: "PPKn", type: "lesson" },
    { label: "Istirahat ke 1", type: "break" },
    { no: 5, label: "PPKn", type: "lesson" },
    { no: 6, label: "PPKn", type: "lesson" },
    { label: "Istirahat ke 2 (MBG)", type: "break" },
    { no: 7, label: "IPS", type: "lesson" },
    { no: 8, label: "IPS", type: "lesson" },
  ],
  kamis: [
    { no: 1, label: "IPA", type: "lesson" },
    { no: 2, label: "IPA", type: "lesson" },
    { no: 3, label: "IPA", type: "lesson" },
    { no: 4, label: "B. Inggris", type: "lesson" },
    { label: "Istirahat ke 1", type: "break" },
    { no: 5, label: "B. Inggris", type: "lesson" },
    { no: 6, label: "Prakarya", type: "lesson" },
    { label: "Istirahat ke 2 (MBG)", type: "break" },
    { no: 7, label: "Prakarya", type: "lesson" },
    { no: 8, label: "Prakarya", type: "lesson" },
  ],
  jumat: [
    { no: 1, label: "Senam/Kerling", type: "lesson" },
    { no: 2, label: "PAI", type: "lesson" },
    { no: 3, label: "PAI", type: "lesson" },
    { no: 4, label: "PAI", type: "lesson" },
    { label: "Istirahat", type: "break" },
    { no: 5, label: "IPA", type: "lesson" },
    { no: 6, label: "IPA", type: "lesson" },
  ],
  sabtu: [
    { no: 1, label: "B. Inggris", type: "lesson" },
    { no: 2, label: "B. Inggris", type: "lesson" },
    { no: 3, label: "B. Indonesia", type: "lesson" },
    { no: 4, label: "B. Indonesia", type: "lesson" },
    { label: "Istirahat", type: "break" },
    { no: 5, label: "Informatika", type: "lesson" },
    { no: 6, label: "Informatika", type: "lesson" },
    { no: 7, label: "Informatika", type: "lesson" },
  ],
};

/** Penutup jadwal — persis seperti diberikan. */
export const TTD = {
  label: "TDD",
  name: "Sule Anderson M.bg S.mp S.d",
};

export const SUBJECT_EMOJI: Record<string, string> = {
  upacara: "🚩",
  mtk: "🧮",
  bk: "🤝",
  "b indonesia": "📖",
  ips: "🌍",
  "b jawa": "🎭",
  olahraga: "⚽",
  ppkn: "🇮🇩",
  ipa: "🔬",
  "b inggris": "🇬🇧",
  prakarya: "🛠️",
  informatika: "💻",
  "senam/kerling": "🤸",
  istirahat: "☕",
};

/** Total jam pelajaran per minggu. */
export const TOTAL_LESSONS = DAYS.reduce(
  (acc, day) => acc + SCHEDULE[day].filter((p) => p.type === "lesson" || p.type === "ceremony").length,
  0
);

/** Normalisasi label untuk pencocokan. */
export function normLabel(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9/]+/g, " ").trim();
}

export function emojiFor(label: string): string {
  const key = normLabel(label);
  if (key.startsWith("istirahat")) return "☕";
  return SUBJECT_EMOJI[key] ?? "📘";
}
