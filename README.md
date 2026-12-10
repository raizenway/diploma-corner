# Diploma Corner Community Platform

**One Purpose, Zero Fear.** Platform web untuk komunitas mahasiswa &
alumni diploma Polban (Dipcor).

> ⚠️ **Status proyek:** dokumen requirement (`/Requirement`) masih Fase 1
> dan **belum ditandatangani (sign-off) oleh Farhan Yuscatama**. Kode di
> repo ini adalah **scaffold/prototipe** yang sengaja dimulai lebih awal
> (atas keputusan eksplisit developer) untuk belajar sambil menunggu
> proses requirement selesai. Perubahan struktur besar masih mungkin
> terjadi setelah SRS disetujui dan arsitektur divalidasi ulang.

## Struktur monorepo

```
frontend/        Next.js (App Router, TypeScript, Tailwind v4, shadcn/ui)
backend/          Go modular monolith (net/http, pgx, sqlc, golang-migrate)
deploy/           docker-compose.yml, Caddyfile
.github/workflows CI (lint, build, test untuk FE & BE)
Requirement/      SRS, interview notes, architecture spec (draf)
UIUX/             Desain pen.dev (draft_v1.pen) — sumber kebenaran token & komponen
```

## Prasyarat

- Node.js 24+, npm
- Go 1.25+
- Docker + Docker Compose (opsional untuk dev, wajib untuk full-stack lokal)

## Menjalankan secara lokal (tanpa Docker)

```powershell
# Frontend — http://localhost:3000
cd frontend
npm install
npm run dev

# Backend — http://localhost:8080 (jalan tanpa DB jika DATABASE_URL kosong)
cd backend
go run ./cmd/api
```

Salin `.env.example` ke `.env` di masing-masing folder dan sesuaikan
nilainya bila perlu.

## Menjalankan dengan Docker Compose (frontend + backend + Postgres + Caddy)

```powershell
cd deploy
docker compose up --build
```

Caddy akan melayani di `http://localhost` (`/api/*` → backend, selain
itu → frontend).

## Lint, build, test

```powershell
# Frontend
cd frontend; npm run lint; npm run build

# Backend
cd backend; go vet ./...; go build ./...; go test ./... -race -cover
```

## Sumber desain

Token desain (warna, font, radius) dan konten statis homepage di
`frontend/src/app/globals.css` dan `frontend/src/lib/content.ts`
diambil langsung dari `UIUX/draft_v1.pen` (via Pencil MCP), bukan
dikarang. Nama variabel Tailwind sengaja dibuat sama dengan nama
variabel pen.dev (`primary`, `ink-muted`, `font-display`, `radius-pill`,
dst.) agar mudah ditelusuri.

## Asumsi & keputusan terbuka (perlu konfirmasi Farhan)

- **[ASUMSI]** Ambiguitas font "Display" di Foundations pen.dev
  (label bertuliskan "DM Sans 800 Italic" sementara variabel
  `font-display` bernilai "Gabarito") diselesaikan dengan bukti isi
  desain: heading (Display/H1/H2) memakai **DM Sans** italic-bold,
  sedangkan **Gabarito** dipakai khusus untuk gaya "Info" (baris
  tanggal/waktu/lokasi). Keduanya tetap diekspos sebagai utility
  Tailwind `font-display` dan `font-body`.
- **[ASUMSI]** Ikon dekoratif `Routine Card` untuk #PojokNgopi,
  #PojokSehat, dan #SafariKajian memakai ikon Lucide generik (coffee,
  mountain, moon), karena hanya #PojokNgaji yang punya aset gambar
  khusus (`ic-quran.png`) di `UIUX/draft_v1-assets`.
- Konten agenda/statistik/rutin di `frontend/src/lib/content.ts` masih
  **data statis** salinan dari desain, menunggu backend API
  (`/api/v1/...`) sebelum di-fetch secara dinamis.
- Pilihan hosting final (ADR-004 di spesifikasi arsitektur) masih
  terbuka; `docker-compose.yml` saat ini ditujukan untuk pengembangan
  lokal.
- Skema database belum ada — `backend/migrations` baru berisi migrasi
  bootstrap (ekstensi `pgcrypto`), menunggu ERD Fase 2.

## Langkah selanjutnya

1. Lengkapi hasil wawancara di `Requirement/Wawancara User.md`.
2. Pindahkan temuan ke `Requirement/Software Requirement Specifications - Draf.md`.
3. Minta review & sign-off tertulis dari Farhan.
4. Validasi ulang `Requirement/Application Architecture Specification - Draf.md` terhadap SRS yang disetujui, lalu lanjutkan ke ERD + OpenAPI (Fase 2).
