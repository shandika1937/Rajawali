import type { Member } from "@/types";

export const MEMBERS: Member[] = [
  {
    id: 1,
    name: "Bisma Anugerah Mulia",
    slug: "bisma-anugerah-mulia",
    role: "Anggota Regu Rajawali 1",
    quote: "Kokoh seperti Rajawali di puncak tertinggi.",
  },
  {
    id: 2,
    name: "Ahmad Aufar Alfarizi",
    slug: "ahmad-aufar-alfarizi",
    role: "Anggota Regu Rajawali 1",
    quote: "Terbang tinggi, berpikir tajam.",
  },
  {
    id: 3,
    name: "Ahmad Mufri Hakiki",
    slug: "ahmad-mufri-hakiki",
    role: "Anggota Regu Rajawali 1",
    quote: "Setia mengawal regu dari ketinggian.",
  },
  {
    id: 4,
    name: "Lucky Riyansah Yuandino",
    slug: "lucky-riyansah-yuandino",
    role: "Anggota Regu Rajawali 1",
    quote: "Keberuntungan milik yang berani mencoba.",
  },
  {
    id: 5,
    name: "Muhammad Facriza",
    slug: "muhammad-facriza",
    role: "Anggota Regu Rajawali 1",
    quote: "Cakar kuat, semangat membara.",
  },
  {
    id: 6,
    name: "M. Yusuf Ariyanto",
    slug: "m-yusuf-ariyanto",
    role: "Anggota Regu Rajawali 1",
    quote: "Tenang di udara, cepat mengambil keputusan.",
  },
  {
    id: 7,
    name: "Arya Nufail Rafa Fernando",
    slug: "arya-nufail-rafa-fernando",
    role: "Anggota Regu Rajawali 1",
    quote: "Sayap tak kenal lelah mengejar mimpi.",
  },
  {
    id: 8,
    name: "Shandika Ghani Maulana",
    slug: "shandika-ghani-maulana",
    role: "Anggota Regu Rajawali 1",
    quote: "Satu regu, satu detak jantung.",
  },
];

export const MEMBER_ACCENTS = [
  "from-neon-blue/30 via-neon-indigo/20 to-transparent",
  "from-gold/25 via-neon-blue/15 to-transparent",
  "from-neon-violet/30 via-neon-blue/15 to-transparent",
  "from-gold/20 via-neon-indigo/20 to-transparent",
  "from-neon-blue/25 via-neon-violet/15 to-transparent",
  "from-neon-indigo/30 via-neon-blue/15 to-transparent",
  "from-gold/30 via-neon-violet/10 to-transparent",
  "from-neon-blue/30 via-gold/15 to-transparent",
];

export const VALUE_CARDS = [
  {
    icon: "shield",
    title: "Disiplin",
    text: "Menepati waktu, aturan, dan tanggung jawab regu tanpa terkecuali.",
  },
  {
    icon: "users",
    title: "Kompak",
    text: "Saling mendukung dan bahu-membahu, tidak ada yang tertinggal.",
  },
  {
    icon: "flame",
    title: "Berani",
    text: "Berani mencoba hal baru dan menghadapi tantangan bersama.",
  },
  {
    icon: "mountain",
    title: "Tangguh",
    text: "Pantang menyerah, bangkit kembali, dan terbang lebih tinggi.",
  },
] as const;
