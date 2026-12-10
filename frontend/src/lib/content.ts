/**
 * Static homepage copy, copied from the pen.dev design source
 * (UIUX/draft_v1.pen, Beranda frame) via the Pencil MCP.
 *
 * This is placeholder content for the Phase 1 prototype scaffold.
 * Once the backend API exists, agenda/stats/routine data should be
 * fetched from `/api/v1/*` instead of hard-coded here.
 */

export const nav = [
  { label: "Beranda", href: "/" },
  { label: "Agenda", href: "/agenda" },
  { label: "Weekly Routine", href: "/weekly-routine" },
  { label: "Dokumentasi", href: "/dokumentasi" },
  { label: "Tentang", href: "/tentang" },
] as const;

export const hero = {
  eyebrow: "Komunitas Mahasiswa Diploma Polban",
  roleTags: ["Softskill", "Hardskill"],
  headlineLine1: "Bertumbuh bareng, melangkah",
  hashtagPrefix: "#Siap",
  hashtagSuffix: "PascaKampus",
  tagline: "One Purpose, Zero Fear",
  vision:
    "Diploma Corner adalah media komunitas pendukung terdepan bagi pengembangan softskill & hardskill mahasiswa diploma, untuk mempersiapkan diri menghadapi dunia kerja dan kehidupan pasca kampus.",
  primaryCta: "Gabung Komunitas",
  secondaryCta: "Kenali Dipcor",
};

export const stats = [
  { value: "1.200", suffix: "+", label: "Mahasiswa & alumni tergabung" },
  { value: "38", suffix: "+", label: "Sesi diskusi & kajian terlaksana" },
  { value: "4", suffix: "", label: "Program rutin setiap pekan" },
  { value: "15", suffix: "+", label: "Mitra & media partner" },
] as const;

export type EventMode = "Online" | "Offline" | "Outdoor";

export interface AgendaEvent {
  hashtagPrefix: string;
  hashtagSuffix: string;
  episode: string;
  mode: EventMode;
  placeIcon: "video" | "map-pin";
  title: string;
  date: string;
  time: string;
  place: string;
  seats: string;
  coverPhoto: string;
}

export const agendaKicker = {
  prefix: "#Acara",
  suffix: "Mendatang",
  month: "Desember 2026",
  lead: "Daftar sekarang sebelum kursinya habis. Semua acara gratis untuk mahasiswa diploma.",
  cta: "Lihat semua agenda",
};

export const agenda: AgendaEvent[] = [
  {
    hashtagPrefix: "#Pojok",
    hashtagSuffix: "Ngopi",
    episode: "Eps. 2",
    mode: "Online",
    placeIcon: "video",
    title: "Personal Branding di LinkedIn untuk Fresh Graduate",
    date: "Sabtu, 19 Desember 2026",
    time: "15.30 - 17.30 WIB",
    place: "Live melalui Zoom",
    seats: "42 kursi tersisa",
    coverPhoto: "/brand/speaker-b-bw.jpg",
  },
  {
    hashtagPrefix: "#Safari",
    hashtagSuffix: "Kajian",
    episode: "Pekan ke-3",
    mode: "Offline",
    placeIcon: "map-pin",
    title: "Menjaga Niat di Tengah Ambisi Karier",
    date: "Sabtu, 12 Desember 2026",
    time: "Ba'da Maghrib",
    place: "Masjid Al-Assalam",
    seats: "Terbuka untuk umum",
    coverPhoto: "/brand/photo-6.jpg",
  },
  {
    hashtagPrefix: "#Pojok",
    hashtagSuffix: "Sehat",
    episode: "Dipcor Muncak #2",
    mode: "Outdoor",
    placeIcon: "map-pin",
    title: "Hiking Santai ke Tebing Keraton",
    date: "Minggu, 20 Desember 2026",
    time: "05.30 WIB · Kumpul",
    place: "Gerbang Depan Polban",
    seats: "18 kursi tersisa",
    coverPhoto: "/brand/photo-1.jpg",
  },
];

export interface RoutineProgram {
  prefix: string;
  suffix: string;
  day: string;
  time: string;
  place: string;
  icon: "coffee" | "book-open" | "mountain" | "moon-star";
}

export const routines: RoutineProgram[] = [
  {
    prefix: "#Pojok",
    suffix: "Ngopi",
    day: "Jumat Sore",
    time: "16.00 WIB",
    place: "Via Zoom",
    icon: "coffee",
  },
  {
    prefix: "#Pojok",
    suffix: "Ngaji",
    day: "Kamis Malam",
    time: "19.15 WIB",
    place: "Via Google Meet",
    icon: "book-open",
  },
  {
    prefix: "#Pojok",
    suffix: "Sehat",
    day: "Minggu Pagi",
    time: "05.30 WIB",
    place: "Titik kumpul Polban",
    icon: "mountain",
  },
  {
    prefix: "#Safari",
    suffix: "Kajian",
    day: "Pekan ke-3",
    time: "Ba'da Maghrib",
    place: "Masjid sekitar Polban",
    icon: "moon-star",
  },
];

export const documentation = {
  lead: "Dari diskusi online sampai puncak gunung. Begini serunya bertumbuh bareng Diploma Corner.",
  cta: "Buka galeri",
  photos: [
    { src: "/brand/photo-1.jpg", caption: "Dipcor Muncak #1" },
    { src: "/brand/photo-9.jpg", caption: "#PojokNgopi Eps. 1" },
    { src: "/brand/photo-4.jpg", caption: "Wisuda Bareng" },
    { src: "/brand/photo-6.jpg", caption: "#SafariKajian" },
    { src: "/brand/photo-8.jpg", caption: "Buka Bersama" },
    { src: "/brand/photo-13.jpg", caption: "#PojokNgaji Offline" },
  ],
  background: "/brand/photo-3.jpg",
};

export const joinSection = {
  kicker: "AJAKAN BERGABUNG",
  title: "Satu tujuan, tanpa takut. Yuk jadi bagian dari Dipcor!",
  lead: "Gratis, terbuka untuk semua jurusan diploma. Dapatkan info acara, relasi, dan teman seperjuangan.",
  whatsappCta: "Gabung via WhatsApp",
  instagramCta: "Follow @diplomacorner",
};

export const footer = {
  about: "Komunitas mahasiswa & lulusan diploma Polban.",
  handle: "diplomacorner",
  programHeading: "Program",
  programLinks: ["#PojokNgopi", "#PojokNgaji", "#PojokSehat", "#SafariKajian"],
  komunitasHeading: "Komunitas",
  komunitasLinks: ["Tentang", "Pengurus", "Kontak"],
  tagline: "One Purpose, Zero Fear",
};
