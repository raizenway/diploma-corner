# Application Architecture Specification

**\[Nama Aplikasi\]** · Versi 0.1 (DRAF) · \[Tanggal\] · Disusun oleh: \[Nama Kamu\]

> **Cara pakai:** dokumen ini diisi pada **Fase 2 (Design)**, setelah SRS disetujui. Setiap keputusan teknis harus bisa ditelusuri ke requirement di SRS (FR, NFR, atau Constraint). Teks dalam \[kurung siku\] diganti sesuai proyek. Usulan stack di bawah berasal dari rencana awalmu (Next.js, Go, AWS, Docker) dan **masih berupa usulan** sampai kamu memvalidasinya terhadap SRS.

## Riwayat Dokumen

| Versi | Tanggal | Penulis | Perubahan | Status |
| --- | --- | --- | --- | --- |
| 0.1 | \[tanggal\] | \[nama\] | Draf awal | Draf |

## 1. Tujuan dan Ruang Lingkup Dokumen

Dokumen ini menjelaskan **bagaimana** sistem \[Nama Aplikasi\] dibangun: komponen apa saja, teknologi yang dipilih beserta alasannya, bagaimana komponen saling berkomunikasi, dan bagaimana sistem dijalankan. Dokumen ini menjawab *"bagaimana"*, sedangkan SRS menjawab *"apa"*.

**Dokumen terkait:** SRS v\[x\] · ERD v\[x\] · Spesifikasi API (OpenAPI) v\[x\] · Prototype UI (Figma) \[link\]

## 2. Pendorong Arsitektur (Architectural Drivers)

Hal-hal dari SRS yang paling memengaruhi pilihan teknologi dan struktur sistem.

| Sumber | Requirement | Dampak pada arsitektur |
| --- | --- | --- |
| Constraint C-01 | Biaya infrastruktur gratis | Pilih layanan free tier; hindari komponen berbayar (load balancer, managed DB berbayar) |
| NFR-03 | Kapasitas \[N\] pengguna | Satu instance backend cukup; belum perlu scaling horizontal |
| NFR-05, 06, 07 | Keamanan, HTTPS, OWASP | Autentikasi berbasis token, TLS di semua trafik, validasi input di backend |
| NFR-10 | Responsif lintas perangkat | Frontend web responsif (bukan aplikasi native) |
| NFR-12 | Backup harian | Mekanisme backup DB otomatis dan terjadwal |
| NFR-16 | Dapat dijalankan dengan Docker | Semua layanan dikemas dalam container |
| \[FR/NFR lain\] | \[..\] | \[..\] |

## 3. Gaya Arsitektur

**Usulan: Modular Monolith dengan Frontend terpisah (client-server).**

| Opsi | Kelebihan | Kekurangan | Keputusan |
| --- | --- | --- | --- |
| Monolith modular (satu backend Go, modul terpisah per domain) | Sederhana, mudah di-deploy, biaya rendah, cocok untuk skala kecil sampai menengah | Perlu disiplin batas modul | **Dipilih** |
| Microservices | Skala dan deploy independen | Kompleks, biaya operasional tinggi, tidak sepadan untuk tim satu orang | Ditolak (lihat ADR-003) |
| Full-stack Next.js saja (tanpa backend Go) | Paling sedikit komponen | Tidak sesuai tujuan belajarmu mendalami Go; logika bisnis bercampur dengan UI | Ditolak |

## 4. Gambaran Arsitektur

### 4.1 Komponen Utama

| Komponen | Tanggung jawab | Teknologi | Dijalankan di |
| --- | --- | --- | --- |
| Browser pengguna | Menampilkan UI, menjalankan kode klien | Chrome/Firefox/Safari/Edge | Perangkat pengguna |
| Frontend (web app) | Render halaman, validasi sisi klien, memanggil API | Next.js (React, TypeScript) | Container / Vercel |
| Reverse proxy | Terminasi HTTPS, routing ke FE dan BE, kompresi | Caddy atau Nginx | Container di server |
| Backend API | Logika bisnis, autentikasi, otorisasi, validasi, akses data | Go | Container di server |
| Database | Penyimpanan data utama | PostgreSQL | Container / layanan managed |
| Object storage (jika perlu) | File unggahan (dokumen, gambar) | S3-compatible (AWS S3 / Cloudflare R2) | Cloud |
| DNS, CDN, proteksi dasar | Resolusi domain, cache aset statis, mitigasi serangan dasar | Cloudflare (free) | Edge Cloudflare |
| CI/CD | Lint, test, build image, deploy | GitHub Actions | GitHub |
| Monitoring | Uptime, log, error tracking | UptimeRobot, Sentry (free tier) | SaaS |

### 4.2 Alur Komunikasi

| No | Dari | Ke | Protokol | Isi |
| --- | --- | --- | --- | --- |
| 1 | Browser | Cloudflare | HTTPS | Permintaan halaman atau API |
| 2 | Cloudflare | Reverse proxy | HTTPS | Trafik yang sudah difilter |
| 3 | Reverse proxy | Frontend (Next.js) | HTTP internal | Permintaan halaman |
| 4 | Browser / Frontend | Backend API (via reverse proxy, path `/api`) | HTTPS, REST + JSON | Data aplikasi dan token autentikasi |
| 5 | Backend API | PostgreSQL | TCP (pgx) | Query SQL |
| 6 | Backend API | Object storage | HTTPS (S3 API) | Unggah/unduh file |
| 7 | Backend API | Layanan eksternal (email, dll.) | HTTPS | \[Sesuai EI-xx di SRS\] |

> *Diagram arsitektur (kotak dan panah) menyusul di bagian ini. Sementara, tabel di atas adalah sumber kebenarannya.*

## 5. Daftar Teknologi (Tech Stack)

| Lapisan | Pilihan | Alasan utama | Alternatif yang dipertimbangkan | Biaya |
| --- | --- | --- | --- | --- |
| Bahasa FE | TypeScript | Keamanan tipe, standar industri | JavaScript | Gratis |
| Framework FE | **Next.js** (App Router) | SSR/SSG, routing bawaan, ekosistem besar, relevan di pasar kerja | Vite + React, Nuxt | Gratis |
| Styling & UI | Tailwind CSS + komponen (shadcn/ui) | Cepat, konsisten, responsif | Material UI, Chakra | Gratis |
| Data fetching FE | TanStack Query atau fetch bawaan | Cache, retry, state server | SWR | Gratis |
| Bahasa BE | **Go** (versi stabil terbaru) | Performa baik, binary tunggal, mudah di-container, konkurensi bawaan | Node.js, Java Spring | Gratis |
| Router HTTP | `net/http` (Go 1.22+) atau Chi | Ringan, idiomatik | Gin, Echo, Fiber | Gratis |
| Akses data | sqlc + pgx | Query SQL aman tipe, tanpa ORM berat | GORM, sqlx | Gratis |
| Migrasi DB | golang-migrate | Versi skema terkelola, bisa di CI | goose, atlas | Gratis |
| Validasi | go-playground/validator | Validasi struct deklaratif | Validasi manual | Gratis |
| Database | **PostgreSQL** | Relasional, transaksi ACID, matang | MySQL, SQLite | Gratis (self-host / free tier) |
| Autentikasi | JWT (access token pendek) + refresh token; password di-hash dengan argon2id atau bcrypt | Stateless, umum dipakai | Session cookie server-side, OAuth/OIDC | Gratis |
| Dokumentasi API | OpenAPI 3 (Swagger UI) | Kontrak FE–BE | Postman collection | Gratis |
| Container | **Docker** + Docker Compose | Lingkungan identik dari dev ke prod | Podman | Gratis |
| Reverse proxy | Caddy | HTTPS otomatis (Let's Encrypt), konfigurasi singkat | Nginx, Traefik | Gratis |
| Hosting | **AWS** (EC2, opsional S3) atau alternatif free tier | Sesuai rencana awal; lihat bagian 10 | Oracle Cloud Always Free, Fly.io, Render | Verifikasi (lihat 10) |
| DNS, CDN | Cloudflare | DNS, SSL, cache, proteksi dasar | Route 53 + CloudFront | Gratis |
| CI/CD | GitHub Actions + GitHub Container Registry | Terintegrasi dengan repo | GitLab CI | Gratis (dalam kuota) |
| Testing BE | Paket `testing` + testify; httptest; testcontainers (opsional) | Standar Go |  | Gratis |
| Testing FE | Vitest/Jest + React Testing Library; Playwright (E2E) | Standar ekosistem | Cypress | Gratis |
| Pengujian API | Bruno atau Postman | Verifikasi kontrak |  | Gratis |
| Monitoring | UptimeRobot, Sentry, log container | Deteksi gangguan | Grafana Cloud free | Gratis (free tier) |
| Kontrol versi | Git + GitHub | Standar industri | GitLab | Gratis |

## 6. Struktur Proyek

### 6.1 Repositori

**Usulan:** satu monorepo agar sederhana untuk proyek satu orang.

| Folder | Isi |
| --- | --- |
| `/frontend` | Aplikasi Next.js |
| `/backend` | Aplikasi Go |
| `/docs` | SRS, arsitektur, ERD, ADR, OpenAPI |
| `/deploy` | Docker Compose, konfigurasi Caddy, skrip |
| `/.github/workflows` | Pipeline CI/CD |

### 6.2 Struktur Backend (Go)

| Folder | Tanggung jawab |
| --- | --- |
| `cmd/api` | Titik masuk aplikasi (`main.go`) |
| `internal/config` | Pembacaan konfigurasi dan environment variable |
| `internal/http` | Handler, middleware (auth, logging, CORS, rate limit) |
| `internal/[modul]` | Satu folder per domain bisnis (service, repository, model) |
| `internal/platform` | Koneksi database, logger, klien layanan eksternal |
| `migrations` | File migrasi SQL |
| `db/queries` | Query SQL untuk sqlc |

> Prinsip: handler tipis, logika bisnis di *service*, akses data di *repository*. Jangan berlebihan menerapkan clean architecture; cukup batas yang jelas agar mudah diuji.

## 7. Desain API

| Aspek | Keputusan |
| --- | --- |
| Gaya | REST, JSON |
| Kontrak | OpenAPI 3, ditulis **sebelum** implementasi |
| Versioning | Prefix path `/api/v1` |
| Autentikasi | Header `Authorization: Bearer <token>` |
| Format error | JSON seragam: kode error, pesan, detail validasi per field |
| Pagination | `page` dan `limit`, atau cursor untuk data besar |
| Penamaan | Kata benda jamak (`/api/v1/[resources]`), huruf kecil |
| Kode status | Sesuai standar HTTP (200, 201, 400, 401, 403, 404, 409, 422, 500) |
| Rate limiting | Dibatasi per IP/per pengguna pada endpoint sensitif (login) |

## 8. Desain Data

| Aspek | Keputusan |
| --- | --- |
| DBMS | PostgreSQL \[versi\] |
| Model data | Lihat ERD v\[x\] di `/docs` |
| Primary key | \[UUID / bigserial\] |
| Migrasi | golang-migrate, dijalankan otomatis pada deploy |
| Soft delete | \[Ya/tidak, sesuai BR retensi data\] |
| Audit | Tabel/kolom audit untuk perubahan data penting (sesuai FR-009) |
| Backup | `pg_dump` terjadwal harian, disimpan di lokasi terpisah dari server; uji restore tiap \[bulan\] |
| Data sensitif | \[Daftar kolom\], dienkripsi atau dibatasi aksesnya |

## 9. Keamanan

| Area | Kontrol |
| --- | --- |
| Autentikasi | Password di-hash (argon2id/bcrypt), token berumur pendek, penguncian setelah gagal login berulang |
| Otorisasi | Role-based access control (RBAC) dicek **di backend** pada setiap endpoint, bukan hanya disembunyikan di UI |
| Transport | HTTPS wajib, HSTS aktif |
| Input | Validasi di backend; query terparameter (sqlc) untuk mencegah SQL injection; output di-escape untuk mencegah XSS |
| CSRF / CORS | CORS dibatasi ke domain frontend; proteksi CSRF jika memakai cookie |
| Rahasia | Environment variable / secret manager; **tidak pernah** di-commit ke Git |
| Dependensi | Dependabot dan `govulncheck`/`npm audit` di CI |
| Container | Image minimal (distroless/alpine), berjalan sebagai non-root |
| Jaringan | Hanya port 80/443 terbuka ke publik; database tidak diekspos ke internet |
| Privasi | Pengumpulan data seminimal mungkin sesuai UU PDP |

## 10. Lingkungan dan Deployment

### 10.1 Lingkungan

| Lingkungan | Tujuan | Infrastruktur | Data |
| --- | --- | --- | --- |
| Local | Pengembangan harian | Docker Compose di laptop | Seed/dummy |
| Staging | Verifikasi dan UAT | \[Server/layanan free tier\] | Dummy realistis |
| Production | Pengguna nyata | \[Server/layanan\] | Data asli |

### 10.2 Pilihan Hosting (Constraint: Gratis)

| Opsi | Cocok untuk | Catatan yang harus diverifikasi |
| --- | --- | --- |
| **AWS (EC2 + kredit/free tier)** | Belajar cloud dan infrastruktur; bernilai di CV | Skema free tier AWS untuk akun baru berubah dan bersifat terbatas waktu; butuh kartu; **pasang AWS Budgets alert sejak hari pertama**; cek halaman resmi sebelum memutuskan |
| Oracle Cloud Always Free | VPS gratis jangka panjang | Kapasitas sering penuh; butuh kartu |
| Vercel (FE) + Fly.io/Render (BE) + Neon (DB) | Fokus pada produk, minim operasi | Batasan kuota, *cold start*, ketentuan penggunaan komersial |

**Keputusan sementara:** \[Isi setelah verifikasi, dan catat dalam ADR-004.\]

### 10.3 Pipeline CI/CD

| Tahap | Pemicu | Langkah |
| --- | --- | --- |
| CI | Pull request ke `main` | Lint, unit test BE dan FE, build, pemindaian dependensi |
| Build | Merge ke `main` | Build image Docker, push ke ghcr.io dengan tag versi |
| Deploy staging | Otomatis setelah build | Tarik image, jalankan migrasi, restart layanan |
| Deploy production | Manual (persetujuan) | Sama seperti staging, dengan backup dan rencana rollback |

### 10.4 Rencana Rollback

Simpan minimal dua versi image terakhir. Jika rilis gagal: kembali ke tag sebelumnya dan, bila perlu, pulihkan dari backup. Migrasi DB harus dirancang agar kompatibel mundur (additive) bila memungkinkan.

## 11. Observability

| Aspek | Pendekatan |
| --- | --- |
| Log | Terstruktur (JSON) dengan `log/slog`, disertai request ID |
| Health check | Endpoint `/healthz` (liveness) dan `/readyz` (readiness, cek DB) |
| Uptime | UptimeRobot memantau halaman dan `/healthz` |
| Error tracking | Sentry di FE dan BE |
| Alert | Notifikasi ke email/Telegram saat layanan mati |

## 12. Strategi Pengujian

| Level | Cakupan | Alat | Dijalankan di |
| --- | --- | --- | --- |
| Unit | Fungsi, service, komponen | Go `testing`, Vitest | CI |
| Integrasi | Handler + DB nyata | httptest, testcontainers | CI |
| API / kontrak | Kesesuaian dengan OpenAPI | Bruno/Postman | CI / manual |
| End-to-end | Alur utama dari UI | Playwright | Staging |
| Non-fungsional | Performa, keamanan | k6, Lighthouse, checklist OWASP | Staging |
| UAT | Skenario oleh user | Dokumen UAT | Staging |

## 13. Estimasi Biaya Infrastruktur

| Komponen | Layanan | Biaya/bulan | Batas free tier | Risiko |
| --- | --- | --- | --- | --- |
| Server | \[..\] | \[..\] | \[..\] | \[..\] |
| Database | \[..\] | \[..\] | \[..\] | \[..\] |
| Domain | \[Registrar\] | \[..\] | Tidak gratis | Biaya tahunan |
| DNS/CDN | Cloudflare | Rp0 | Free plan | Rendah |
| Monitoring | UptimeRobot, Sentry | Rp0 | Free plan | Batas kuota |
| **Total** |  | **\[..\]** |  |  |

## 14. Risiko Teknis

| ID | Risiko | Dampak | Mitigasi |
| --- | --- | --- | --- |
| TR-01 | Kuota/kredit free tier habis atau kebijakan berubah | Layanan terhenti atau muncul tagihan | Budget alert; arsitektur portabel (Docker); rencana pindah layanan |
| TR-02 | Server tunggal (single point of failure) | Downtime | Backup rutin, runbook pemulihan, monitoring |
| TR-03 | Kurva belajar Go dan Next.js bersamaan | Jadwal mundur | Mulai dari fitur inti sederhana; hindari kompleksitas awal |
| TR-04 | Kebocoran rahasia/konfigurasi | Pelanggaran keamanan | Secret scanning di GitHub; `.env` di `.gitignore` |
| TR-05 | \[risiko lain\] |  |  |

## 15. Architecture Decision Records (ADR)

Setiap keputusan penting dicatat singkat. Simpan sebagai file terpisah di `/docs/adr` dan rangkum di sini.

| ID | Keputusan | Status |
| --- | --- | --- |
| ADR-001 | Memakai Go untuk backend | Diusulkan |
| ADR-002 | Memakai Next.js untuk frontend | Diusulkan |
| ADR-003 | Modular monolith, bukan microservices | Diusulkan |
| ADR-004 | Pilihan hosting | Menunggu verifikasi |
| ADR-005 | PostgreSQL sebagai database | Diusulkan |

### Template ADR

| Bagian | Isi |
| --- | --- |
| Judul | ADR-\[nomor\]: \[keputusan\] |
| Status | Diusulkan / Diterima / Ditolak / Digantikan oleh ADR-\[x\] |
| Konteks | Masalah dan kebutuhan yang mendorong keputusan (rujuk ID requirement) |
| Opsi | Alternatif yang dipertimbangkan |
| Keputusan | Pilihan akhir dan alasannya |
| Konsekuensi | Dampak positif, negatif, dan risiko yang diterima |

### Contoh Terisi: ADR-001

| Bagian | Isi |
| --- | --- |
| Judul | ADR-001: Memakai Go untuk backend |
| Status | Diusulkan |
| Konteks | Aplikasi butuh API yang efisien, mudah di-deploy dengan Docker, dan berjalan di server berspesifikasi kecil (NFR-02, NFR-16, C-01). Pengembang juga ingin mendalami Go |
| Opsi | Go, Node.js (Express/NestJS), Java Spring Boot |
| Keputusan | Go, karena menghasilkan binary tunggal dengan penggunaan memori rendah, standar library kuat, dan mudah di-container |
| Konsekuensi | (+) Footprint kecil, performa baik. (−) Ekosistem library lebih kecil dibanding Node; kurva belajar bagi pengembang; boilerplate lebih banyak |

## 16. Pertanyaan Terbuka

| No | Pertanyaan | Terkait | Status |
| --- | --- | --- | --- |
| 1 | Apakah ada kebutuhan unggah file? Jika ya, ukuran dan jenisnya? | Object storage | Terbuka |
| 2 | Apakah ada integrasi eksternal (email, WhatsApp, pembayaran)? | EI-xx | Terbuka |
| 3 | Pilihan hosting final setelah verifikasi free tier | ADR-004 | Terbuka |
| 4 | Apakah perlu SEO/halaman publik (menentukan SSR vs SPA)? | Next.js | Terbuka |

## 17. Persetujuan

| Nama | Peran | Tanda tangan | Tanggal |
| --- | --- | --- | --- |
| \[Nama\] | Developer / Arsitek |  |  |
| \[Nama\] | Reviewer teknis (dosen/mentor) |  |  |
