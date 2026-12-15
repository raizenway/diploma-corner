/**
 * Static homepage copy, aligned with SRS v0.5 (FR-024 Beranda Publik)
 * and the pen.dev design source (UIUX/draft_v1.pen, Beranda frame).
 *
 * This is placeholder content for the Phase 1 prototype scaffold.
 * Once the backend API exists, agenda/stats data should be
 * fetched from `/api/v1/*` instead of hard-coded here. Testimoni dan
 * statistik Beranda tetap statis (hardcoded) sesuai SRS v0.5.
 */

export const nav = [
  { label: "Beranda", href: "/" },
  { label: "Event", href: "/event" },
  { label: "Artikel", href: "/artikel" },
  { label: "Lowongan", href: "/lowongan" },
  { label: "Class", href: "/class" },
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
  { value: "4", suffix: "", label: "Program komunitas aktif" },
  { value: "15", suffix: "+", label: "Mitra & media partner" },
] as const;

export type EventMode = "Online" | "Offline" | "Hybrid";

export interface AgendaEvent {
  hashtagPrefix: string;
  hashtagSuffix: string;
  mode: EventMode;
  placeIcon: "video" | "map-pin";
  title: string;
  date: string;
  time: string;
  place: string;
  seats: string;
  isWaitlist?: boolean;
  posterPhoto: string;
}

export const agendaKicker = {
  prefix: "#Acara",
  suffix: "Mendatang",
  month: "Desember 2026",
  lead: "Daftar sekarang sebelum kursinya habis. Semua acara gratis untuk mahasiswa diploma.",
  cta: "Lihat semua event",
};

export const agenda: AgendaEvent[] = [
  {
    hashtagPrefix: "#Pojok",
    hashtagSuffix: "Ngopi",
    mode: "Online",
    placeIcon: "video",
    title: "Personal Branding di LinkedIn untuk Fresh Graduate",
    date: "Sabtu, 19 Desember 2026",
    time: "15.30 - 17.30 WIB",
    place: "Live melalui Zoom",
    seats: "42 kursi tersisa",
    posterPhoto: "/brand/speaker-b-bw.jpg",
  },
  {
    hashtagPrefix: "#Safari",
    hashtagSuffix: "Kajian",
    mode: "Offline",
    placeIcon: "map-pin",
    title: "Menjaga Niat di Tengah Ambisi Karier",
    date: "Sabtu, 12 Desember 2026",
    time: "19.00 - 20.30 WIB",
    place: "Masjid Al-Assalam",
    seats: "Sisa kursi terbatas",
    posterPhoto: "/brand/photo-6.jpg",
  },
  {
    hashtagPrefix: "#Pojok",
    hashtagSuffix: "Sehat",
    mode: "Offline",
    placeIcon: "map-pin",
    title: "Hiking Santai ke Tebing Keraton",
    date: "Minggu, 20 Desember 2026",
    time: "05.30 - 10.00 WIB",
    place: "Gerbang Depan Polban",
    seats: "Kuota penuh",
    isWaitlist: true,
    posterPhoto: "/brand/photo-1.jpg",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Diskusinya ringan tapi daging. Setelah ikut sesi personal branding, profil LinkedIn saya langsung dibenahi dan mulai berani networking.",
    name: "Alumni Teknik Informatika",
    role: "Fresh graduate, angkatan 2024",
  },
  {
    quote:
      "Tempat paling nyaman buat cerita soal transisi kampus ke kerja. Nggak ada yang sok paling benar, semua saling dorong.",
    name: "Mahasiswa Diploma",
    role: "Tingkat akhir, Polban",
  },
  {
    quote:
      "Info lowongan dan kelasnya kepakai banget buat persiapan magang. Materinya singkat, fokus, dan bisa langsung dipraktikkan.",
    name: "Peserta Class",
    role: "Mahasiswa semester 5",
  },
];

export interface JobPreview {
  company: string;
  position: string;
  location: string;
  contractType: string;
  workSystem: string;
  deadline: string;
}

export const jobPreviews: JobPreview[] = [
  {
    company: "PT Contoh Teknologi",
    position: "Frontend Developer Intern",
    location: "Bandung",
    contractType: "Magang",
    workSystem: "Hybrid",
    deadline: "31 Desember 2026",
  },
  {
    company: "CV Contoh Kreasi",
    position: "UI/UX Designer",
    location: "Jakarta",
    contractType: "Kontrak",
    workSystem: "Remote",
    deadline: "15 Januari 2027",
  },
  {
    company: "PT Contoh Manufaktur",
    position: "Staff Administrasi Produksi",
    location: "Surabaya",
    contractType: "Tetap",
    workSystem: "On-site",
    deadline: "20 Januari 2027",
  },
];

export interface ArticlePreview {
  title: string;
  excerpt: string;
  publishedAt: string;
}

export const articlePreviews: ArticlePreview[] = [
  {
    title: "Dari Tugas Kelompok ke Dunia Kerja: Skill yang Paling Dicari",
    excerpt:
      "Kolaborasi, komunikasi, dan manajemen waktu ternyata lebih menentukan daripada sekadar IPK. Ini bekal yang bisa dilatih sejak sekarang.",
    publishedAt: "10 Desember 2026",
  },
  {
    title: "Panduan Singkat Merapikan CV Fresh Graduate",
    excerpt:
      "Satu halaman, fokus pengalaman relevan, dan kata kerja aktif. Ringkasan praktis sebelum kamu apply ke lowongan pertama.",
    publishedAt: "5 Desember 2026",
  },
  {
    title: "Personal Branding Tanpa Jadi Influencer",
    excerpt:
      "Cukup konsisten membagikan proses belajar. Cara sederhana membangun citra profesional di LinkedIn untuk mahasiswa diploma.",
    publishedAt: "28 November 2026",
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
  title: "Berani mengambil langkah. Yuk jadi bagian dari Dipcor!",
  lead: "Gratis, terbuka untuk semua jurusan diploma. Dapatkan info acara, relasi, dan teman seperjuangan.",
  primaryCta: "Daftar Sekarang",
  instagramCta: "Follow @diplomacorner",
};

export const footer = {
  about: "Komunitas mahasiswa & lulusan diploma Polban.",
  handle: "diplomacorner",
  programHeading: "Program",
  programLinks: [
    { label: "#PojokNgopi", href: "/event" },
    { label: "#PojokNgaji", href: "/event" },
    { label: "#PojokSehat", href: "/event" },
    { label: "#SafariKajian", href: "/event" },
  ],
  komunitasHeading: "Komunitas",
  komunitasLinks: [
    { label: "Tentang", href: "/tentang" },
    { label: "Pengurus", href: "/tentang#pengurus" },
    { label: "Kontak", href: "/tentang#kontak" },
  ],
  tagline: "One Purpose, Zero Fear",
};
