/**
 * ============================================================
 * BISMA AI — Mesin Penjawab Offline (tanpa API eksternal)
 * ============================================================
 * Engine murni TypeScript yang berjalan 100% di perangkat
 * pengguna. Memahami pertanyaan bahasa Indonesia seputar:
 *   - Jadwal pelajaran (hari ini, besok, lusa, per hari, per jam)
 *   - Keberadaan mata pelajaran pada hari tertentu
 *   - Anggota regu, identitas regu, dan kemampuan Bisma
 *
 * Hari selalu dihitung dari waktu perangkat pengguna (Date.now()),
 * sehingga jawaban selalu benar sesuai hari saat ini.
 */

import { DAYS, DAY_LABELS, SCHEDULE, TOTAL_LESSONS, emojiFor, normLabel } from "@/data/schedule";
import { MEMBERS } from "@/data/members";
import { SITE } from "@/data/site";
import type { AIResponse, DayKey, Period } from "@/types";

type SchoolIndex = 0 | 1 | 2 | 3 | 4 | 5; // 0 = Senin ... 5 = Sabtu

const DAY_NAME_TO_INDEX: Record<string, SchoolIndex> = {
  senin: 0,
  selasa: 1,
  rabu: 2,
  kamis: 3,
  jumat: 4,
  sabtu: 5,
};

const WEEKDAY_INDONESIAN = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const SUBJECT_ALIASES: Record<string, string[]> = {
  upacara: ["upacara"],
  mtk: ["mtk", "matematika", "matematik", "matematikaa"],
  bk: ["bk", "bp", "bk bp", "bimbingan konseling", "bimbingan"],
  "b indonesia": ["b indonesia", "bahasa indonesia", "bindo", "indonesia"],
  ips: ["ips", "ilmu pengetahuan sosial"],
  "b jawa": ["b jawa", "bahasa jawa", "basa jawa"],
  olahraga: ["olahraga", "or", "penjas", "penjaskes", "olah raga"],
  ppkn: ["ppkn", "pkn", "pancasila"],
  ipa: ["ipa", "ilmu pengetahuan alam", "sains"],
  "b inggris": ["b inggris", "bahasa inggris", "bing", "inggris"],
  prakarya: ["prakarya"],
  informatika: ["informatika", "tik", "komputer"],
  "senam/kerling": ["senam", "kerling", "senam kerling"],
};

const SUBJECT_KEYS = Object.keys(SUBJECT_ALIASES);

function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9/]+/g, " ").replace(/\s+/g, " ").trim();
}

function containsAny(text: string, words: string[]): boolean {
  return words.some((w) => text.includes(norm(w)));
}

const SUBJECT_DISPLAY: Record<string, string> = {
  upacara: "Upacara",
  mtk: "MTK",
  bk: "BK/BP",
  "b indonesia": "B. Indonesia",
  ips: "IPS",
  "b jawa": "B. Jawa",
  olahraga: "Olahraga",
  ppkn: "PPKn",
  ipa: "IPA",
  "b inggris": "B. Inggris",
  prakarya: "Prakarya",
  informatika: "Informatika",
  "senam/kerling": "Senam/Kerling",
};

function displaySubject(key: string): string {
  return SUBJECT_DISPLAY[key] ?? key;
}

/**
 * Mencocokkan nama mata pelajaran.
 * Alias pendek (≤3 huruf, mis. "or", "bk", "ipa") harus cocok
 * sebagai KATA UTUH agar tidak nyasar ke dalam kata lain
 * (contoh: "or" di dalam "informatika").
 */
function findSubject(text: string): string | null {
  const tokens = new Set(text.split(/\s+/));
  for (const key of SUBJECT_KEYS) {
    for (const alias of SUBJECT_ALIASES[key]) {
      const a = norm(alias);
      if (!a) continue;
      if (a.includes(" ")) {
        if (text.includes(a)) return key;
      } else if (a.length <= 3) {
        if (tokens.has(a)) return key;
      } else if (text.includes(a)) {
        return key;
      }
    }
  }
  return null;
}

/** Indeks hari sekolah dari Date (0 = Senin ... 5 = Sabtu). */
function schoolIndex(date: Date): SchoolIndex {
  return ((date.getDay() + 6) % 7) as SchoolIndex; // getDay: 0=Minggu
}

function isWeekend(date: Date): boolean {
  return date.getDay() === 0;
}

/** Hari sekolah +offset hari dari hari ini (Minggu dilewati). */
function offsetSchoolIndex(date: Date, offset: number): SchoolIndex {
  let target = date.getDay() + offset;
  while (target % 7 === 0) target += 1; // lewati Minggu
  return ((target + 6) % 7) as SchoolIndex;
}

function dayKeyOf(index: SchoolIndex): DayKey {
  return DAYS[index];
}

function formatDaySchedule(day: DayKey): string {
  const label = DAY_LABELS[day];
  const periods = SCHEDULE[day];
  const lines: string[] = [`📅 **JADWAL ${label}**`];
  for (const p of periods) {
    if (p.type === "break") {
      lines.push(`   ☕ _${p.label}_`);
    } else {
      lines.push(`   ${p.no}. ${emojiFor(p.label)} ${p.label}`);
    }
  }
  return lines.join("\n");
}

function lessonsOnly(periods: Period[]): Period[] {
  return periods.filter((p) => p.type === "lesson" || p.type === "ceremony");
}

function periodsOfSubject(day: DayKey, subjectKey: string): Period[] {
  const aliases = SUBJECT_ALIASES[subjectKey];
  return SCHEDULE[day].filter(
    (p) => p.type !== "break" && containsAny(normLabel(p.label), aliases)
  );
}

function lastLesson(day: DayKey): Period | null {
  const lessons = lessonsOnly(SCHEDULE[day]);
  return lessons.length ? lessons[lessons.length - 1] : null;
}

function dayRefToIndex(text: string, now: Date): SchoolIndex | "minggu" | null {
  const t = norm(text);
  if (containsAny(t, ["lusa"])) return offsetSchoolIndex(now, 2);
  if (containsAny(t, ["besok", "esok"])) return offsetSchoolIndex(now, 1);
  if (containsAny(t, ["kemarin"])) {
    // kemarin = Minggu → libur, bukan dilewati
    const yesterdayJs = (now.getDay() + 6) % 7; // getDay()-1 dengan wrap
    return yesterdayJs === 0 ? "minggu" : (((now.getDay() - 1 + 7) % 7 + 6) % 7) as SchoolIndex;
  }
  if (containsAny(t, ["hari ini", "sekarang", "hari ini jam"])) {
    return isWeekend(now) ? "minggu" : schoolIndex(now);
  }
  // nama hari eksplisit
  for (const [name, idx] of Object.entries(DAY_NAME_TO_INDEX)) {
    if (containsAny(t, [name])) return idx;
  }
  if (containsAny(t, ["minggu", "ahad", "minggu ini libur"])) return "minggu";
  return null;
}

/** Awalan ramah untuk referensi hari relatif (besok/lusa/hari ini). */
function relativePrefix(text: string, day: DayKey): string {
  const t = norm(text);
  if (containsAny(t, ["lusa"])) return `Lusa adalah hari **${DAY_LABELS[day]}**. Jadwalnya:\n\n`;
  if (containsAny(t, ["besok", "esok"])) return `Besok adalah hari **${DAY_LABELS[day]}**. Jadwalnya:\n\n`;
  if (containsAny(t, ["hari ini", "sekarang"])) return `Hari ini **${DAY_LABELS[day]}**. Jadwalnya:\n\n`;
  return "";
}

function greetingFor(now: Date): string {
  const h = now.getHours();
  if (h >= 4 && h < 11) return "Selamat pagi";
  if (h >= 11 && h < 15) return "Selamat siang";
  if (h >= 15 && h < 19) return "Selamat sore";
  return "Selamat malam";
}

function intro(): string {
  const now = new Date();
  const today = WEEKDAY_INDONESIAN[now.getDay()];
  return (
    `${greetingFor(now)}! 🦅 Aku **Bisma AI**, asisten virtual Regu Rajawali 1. ` +
    `Aku bisa kasih tahu jadwal pelajaran — hari ini (${today}), besok, lusa, atau hari lain. ` +
    `Coba tanya: *"Besok jadwal apa?"* atau *"Hari Kamis ada IPA?"*`
  );
}

function helpText(): string {
  return [
    "🦅 **Aku Bisma AI** — asisten Regu Rajawali 1.",
    "",
    "Contoh pertanyaan yang bisa ditanyakan:",
    "• \"Besok jadwal apa?\"",
    "• \"Hari Senin belajar apa?\"",
    "• \"Hari ini pelajaran apa?\"",
    "• \"Hari Jumat ada pelajaran PAI?\"",
    "• \"Jam pertama hari Kamis apa?\"",
    "• \"Jam terakhir hari Sabtu apa?\"",
    "• \"Ada berapa anggota regu?\"",
    "• \"Siapa saja anggota Regu Rajawali 1?\"",
  ].join("\n");
}

function memberListText(): string {
  const list = MEMBERS.map((m, i) => `${i + 1}. ${m.name}`).join("\n");
  return `👥 **Anggota Regu Rajawali 1 (${MEMBERS.length} orang):**\n${list}`;
}

function aboutTeam(): string {
  return (
    `🦅 **${SITE.name}** adalah regu terbaik kelas ${SITE.kelas} tahun ajaran ${SITE.tahun}. ` +
    `Motto kami: *"${SITE.motto}"*. ` +
    `Kami berjumlah **${MEMBERS.length} anggota** yang kompak, disiplin, berani, dan tangguh. ` +
    `Jadwal pelajaran kami aktif Senin–Sabtu, ${TOTAL_LESSONS} jam pelajaran per minggu.`
  );
}

function nowDateTime(): string {
  const now = new Date();
  const date = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  const time = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  return `Sekarang ${date}, pukul **${time}** WIB.`;
}

export function getAIResponse(rawInput: string): AIResponse {
  const text = norm(rawInput);
  const now = new Date();

  if (!text) return { text: helpText(), intent: "help" };

  // --- Sapaan ---
  if (
    containsAny(text, ["halo", "hai", "hey", "hi ", "assalamualaikum", "assalamu alaikum", "pagi", "siang", "sore", "malam"]) &&
    !containsAny(text, ["jadwal", "pelajaran", "jam", "belajar", "apa"])
  ) {
    if (text.startsWith("selamat")) return { text: `${greetingFor(now)} juga! 😄 Ada yang bisa kubantu soal jadwal pelajaran?`, intent: "greeting" };
    return { text: intro(), intent: "greeting" };
  }

  // --- Terima kasih ---
  if (containsAny(text, ["terima kasih", "makasih", "thanks", "thank you", "matur nuwun"])) {
    return {
      text: "Sama-sama! 😊 Semangat terus belajarnya, Rajawali terbang tinggi! 🦅",
      intent: "thanks",
    };
  }

  // --- Siapa kamu ---
  if (containsAny(text, ["kamu siapa", "siapa kamu", "namamu", "nama kamu", "apa itu bisma", "kamu bisma"])) {
    return {
      text: `Aku **Bisma AI** 🦅 — asisten virtual ${SITE.name} yang bekerja **100% offline** di perangkatmu. Aku hafal seluruh jadwal pelajaran kelas ${SITE.kelas} ${SITE.tahun} dan bisa menjawab pertanyaan seputar jadwal serta anggota regu.`,
      intent: "whoami",
    };
  }

  // --- Apa yang bisa kamu lakukan ---
  if (containsAny(text, ["kamu bisa apa", "bisa apa", "bantuan", "help", "fitur", "kemampuan", "cara pakai"])) {
    return { text: helpText(), intent: "help" };
  }

  // --- Waktu / tanggal sekarang ---
  if (containsAny(text, ["tanggal berapa", "hari ini tanggal", "jam berapa sekarang", "sekarang jam"])) {
    return { text: nowDateTime(), intent: "datetime" };
  }

  // --- Anggota regu ---
  if (containsAny(text, ["siapa anggota", "anggota regu", "daftar anggota", "nama anggota", "ada berapa anggota", "berapa anggota", "siapa saja"])) {
    return { text: memberListText(), intent: "members" };
  }

  // --- Tentang regu ---
  if (containsAny(text, ["apa itu regu rajawali", "tentang regu", "tentang rajawali", "regu rajawali", "apa itu rajawali", "profil regu", "ceritakan"])) {
    return { text: aboutTeam(), intent: "about" };
  }

  // --- Pertanyaan seputar jadwal ---
  const subject = findSubject(text);
  const dayRef = dayRefToIndex(text, now);

  // "ada [pelajaran]?" tanpa menyebut hari → cek semua hari
  if (subject && containsAny(text, ["ada", "apakah ada", "kapan", "hari apa"])) {
    if (dayRef === "minggu") {
      return { text: "Hari Minggu libur! Tidak ada pelajaran. 😴", intent: "weekend" };
    }
    if (dayRef !== null) {
      const day = dayKeyOf(dayRef);
      const matches = periodsOfSubject(day, subject);
      if (matches.length === 0) {
        return {
          text: `Tidak ada **${displaySubject(subject)}** pada hari **${DAY_LABELS[day]}**. 🙈`,
          intent: "has-subject",
        };
      }
      const nums = matches.map((p) => p.no).filter(Boolean).join(", ");
      return {
        text: `Ya! ✅ **${displaySubject(subject)}** ada pada hari **${DAY_LABELS[day]}** (jam ke-${nums}).`,
        intent: "has-subject",
      };
    }
    // cari di semua hari
    const found: string[] = [];
    for (const d of DAYS) {
      const m = periodsOfSubject(d, subject);
      if (m.length) found.push(`${DAY_LABELS[d]} (jam ke-${m.map((p) => p.no).filter(Boolean).join(", ")})`);
    }
    if (found.length === 0) {
      return { text: `Hmm, **${displaySubject(subject)}** tidak ada di jadwal mingguan. Mungkin di minggu lain ya! 😄`, intent: "has-subject" };
    }
    return { text: `**${displaySubject(subject)}** ada di:
• ${found.join("\n• ")}`, intent: "has-subject" };
  }

  // "jam berapa istirahat" — harus ditangani sebelum pertanyaan jam
  if (containsAny(text, ["istirahat", "mbg"])) {
    if (dayRef === "minggu") return { text: "Hari Minggu libur. 😴", intent: "weekend" };
    const day = dayKeyOf(dayRef ?? schoolIndex(now));
    const breaks = SCHEDULE[day].filter((p) => p.type === "break");
    if (breaks.length === 0) return { text: `Hari **${DAY_LABELS[day]}** tidak ada jam istirahat tercatat di jadwal.`, intent: "schedule-break" };
    const lines = breaks.map((b) => {
      const after = SCHEDULE[day].findIndex((p) => p === b);
      const beforeNo = SCHEDULE[day].slice(0, Math.max(after, 0)).filter((p) => p.type !== "break").length;
      return `• ${emojiFor(b.label)} ${b.label} — setelah jam ke-${beforeNo}`;
    });
    return {
      text: `Istirahat hari **${DAY_LABELS[day]}**:\n${lines.join("\n")}`,
      intent: "schedule-break",
    };
  }

  // pertanyaan "jam ke-N" / "jam pertama / terakhir"
  const periodMatch = text.match(/jam\s*(ke[- ]?)?(\d+|pertama|terakhir|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh)/);
  const isPeriodQuestion = containsAny(text, ["jam berapa", "jam ke", "jam pertama", "jam terakhir", "pelajaran pertama", "pelajaran terakhir", "jam keberapa"]);

  if (periodMatch || isPeriodQuestion) {
    // tanpa menyebut hari → otomatis hari ini
    const resolved: SchoolIndex | "minggu" =
      dayRef === null ? (isWeekend(now) ? "minggu" : schoolIndex(now)) : dayRef;
    if (resolved === "minggu") {
      return { text: "Hari Minggu libur, tidak ada jam pelajaran. 😴", intent: "weekend" };
    }
    const day = dayKeyOf(resolved);
    const periods = SCHEDULE[day];
    const lessons = lessonsOnly(periods);

    let target: Period | null = null;
    let label = "";
    if (periodMatch) {
      const raw = norm(periodMatch[2] ?? "");
      if (raw === "pertama" || raw === "satu") target = periods[0];
      else if (raw === "terakhir") target = lastLesson(day);
      else {
        const num = parseInt(raw, 10);
        if (!isNaN(num)) {
          target = periods.find((p) => p.no === num) ?? null;
          label = `ke-${num}`;
        }
      }
    } else if (containsAny(text, ["jam pertama", "pelajaran pertama"])) {
      target = periods[0];
    } else if (containsAny(text, ["jam terakhir", "pelajaran terakhir"])) {
      target = lastLesson(day);
    }

    if (!target) {
      return {
        text: `Jam tersebut adalah **istirahat** di hari ${DAY_LABELS[day]} atau tidak ada dalam jadwal. Coba tanya "jam berapa istirahat?" 😉`,
        intent: "schedule-period",
      };
    }
    const where = label ? `Jam ${label} hari **${DAY_LABELS[day]}**` : `Jam **${target.no ?? "-"}** hari **${DAY_LABELS[day]}**`;
    return {
      text: `${where} adalah: **${emojiFor(target.label)} ${target.label}**`,
      intent: "schedule-period",
    };
  }

  // jadwal satu hari penuh
  if (dayRef !== null) {
    if (dayRef === "minggu") {
      return { text: "Hari Minggu **libur**! Tidak ada pelajaran. Manfaatkan untuk istirahat dan bermain. 😴✨", intent: "weekend" };
    }
    const day = dayKeyOf(dayRef);
    return { text: relativePrefix(text, day) + formatDaySchedule(day), intent: "schedule-day" };
  }

  // jadwal tanpa referensi hari yang jelas
  if (containsAny(text, ["jadwal", "pelajaran", "belajar", "mapel", "mata pelajaran", "kelas"])) {
    if (isWeekend(now)) {
      return {
        text: "Hari ini Minggu — libur! 😄\nBesok jadwalnya:\n\n" + formatDaySchedule("senin"),
        intent: "schedule-day",
      };
    }
    const day = dayKeyOf(schoolIndex(now));
    return { text: formatDaySchedule(day), intent: "schedule-day" };
  }

  // --- Fallback ---
  return {
    text: [
      "Hmm, aku belum paham pertanyaannya. 🤔 Coba tanya seputar **jadwal pelajaran**, ya!",
      "",
      "Contoh:",
      "• \"Besok jadwal apa?\"",
      "• \"Hari Jumat pelajaran apa?\"",
      "• \"Hari Kamis ada IPA?\"",
      "• \"Jam terakhir hari Sabtu apa?\"",
    ].join("\n"),
    intent: "fallback",
  };
}

export const SUGGESTED_QUESTIONS = [
  "Besok jadwal apa?",
  "Hari ini belajar apa?",
  "Hari Kamis ada IPA?",
  "Jam pertama hari Senin apa?",
  "Siapa anggota Regu Rajawali 1?",
];
