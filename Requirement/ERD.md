# Entity Relationship Diagram (ERD)

**Diploma Corner Community Platform** · Versi 0.5 (Draf) · 18 Desember 2026 · Disusun oleh: Hari

> **Status:** Draf berdasarkan SRS v0.9 yang disetujui 18 Desember 2026. Penambahan nama tampilan Management belum diterapkan ke migrasi database.

## Riwayat Dokumen

| Versi | Tanggal     | Penulis | Perubahan                                            | Status  |
| ----- | ----------- | ------- | ----------------------------------------------------- | ------- |
| 1     | 10 Des 2026 | Hari    | Draf awal berdasarkan SRS versi 2 (Bab 6 lengkap)     | Draf    |
| 2     | 10 Des 2026 | Hari    | Data CV (`cv_education_entries`, `cv_experience_entries`, `cv_skills`, `cv_summary`) dipindah ke level identitas Member (`member_profiles`), bukan per dokumen CV (AD-05 diperbarui); tambah field identitas opsional pada `event_registrations` untuk pendaftar Guest (AD-01 diperbarui) | Draf |
| 3     | 13 Des 2026 | Hari    | Selaraskan dengan SRS v0.5 approved (proposal P-01 s.d. P-12): token reset password (FR-033); foto profil Member; hapus kolom OTP WhatsApp (BR-03); tabel baru `event_categories` dinamis (FR-030) menggantikan enum kategori; `events` mode hybrid + `ends_at` + poster (FR-006/FR-008); `event_registrations` status waiting/attended, presensi, field Guest wajib, partial unique anti-ganda (FR-007 s.d. FR-009, FR-031); `lms_modules` PDF (FR-011); `lms_tests` durasi & passing score, banyak paket (FR-013); `cv_templates.layout_key` layout tetap developer (FR-016); `job_postings` field perusahaan/lokasi/tipe kontrak/sistem kerja/status (FR-019); hapus tabel `testimonials` & `dashboard_stats` (statis hardcoded, FR-024/FR-026/FR-027); `audit_logs.actor_id` nullable (FR-029) | Approved — dasar amendemen migrasi 0002 |
| 4 | 17 Des 2026 | Hari | Tambah users.display_name untuk Management (FR-036). | Draf |
| 5 | 18 Des 2026 | Hari | Sinkronisasi FR-003/008/009/014/035. Klarifikasi pemetaan tanpa mengubah struktur fisik. | Draf |

## 1. Ruang Lingkup

ERD ini mencakup seluruh modul yang sudah masuk Bab 6 SRS v0.9: Autentikasi (termasuk reset password FR-033, logout FR-037, ubah kata sandi FR-038 dan profil FR-036), Keanggotaan dan Manajemen Pengguna (FR-034), Event (termasuk kategori dinamis FR-030, presensi FR-031, dokumentasi FR-032, dan daftar tunggu FR-007 s.d. FR-009), LMS (Modul Pembelajaran PDF + Tes Persiapan Kerja), Template CV, Info Loker/Magang, Artikel, FAQ, Dashboard, dan Audit. Laman master per modul (FR-035) adalah permukaan pengelolaan di atas tabel-tabel modul yang sama, bukan entitas baru. DBMS sasaran: **PostgreSQL** (sesuai `Application Architecture Specification.md` §5 dan §8), primary key berupa **UUID** (`gen_random_uuid()`, ekstensi `pgcrypto` — lihat `backend/migrations/0001_init.up.sql`).

## 2. Diagram ERD

```mermaid
erDiagram
    USERS ||--o| MEMBER_PROFILES : "akun Member"
    MEMBER_PROFILES ||--o{ MEMBERSHIP_TIER_HISTORY : "riwayat tingkat"
    USERS ||--o{ EVENT_CATEGORIES : "mengelola (Management)"
    EVENT_CATEGORIES ||--o{ EVENTS : "kategori"
    USERS ||--o{ EVENTS : "membuat (Management)"
    EVENTS ||--o{ EVENT_REGISTRATIONS : "memiliki"
    MEMBER_PROFILES ||--o{ EVENT_REGISTRATIONS : "mendaftar"
    USERS ||--o{ EVENT_REGISTRATIONS : "mencatat presensi"
    EVENTS ||--o{ EVENT_PHOTOS : "dokumentasi"
    USERS ||--o{ LMS_MODULES : "mengelola"
    LMS_MODULES ||--o{ LMS_MODULE_PROGRESS : "dipelajari"
    MEMBER_PROFILES ||--o{ LMS_MODULE_PROGRESS : "progres"
    USERS ||--o{ LMS_TESTS : "mengelola"
    LMS_TESTS ||--o{ LMS_TEST_QUESTIONS : "berisi"
    LMS_TESTS ||--o{ LMS_TEST_ATTEMPTS : "dikerjakan"
    MEMBER_PROFILES ||--o{ LMS_TEST_ATTEMPTS : "mengerjakan"
    LMS_TEST_ATTEMPTS ||--o{ LMS_TEST_ANSWERS : "berisi"
    LMS_TEST_QUESTIONS ||--o{ LMS_TEST_ANSWERS : "dijawab"
    USERS ||--o{ CV_TEMPLATES : "mengaktifkan (Management)"
    CV_TEMPLATES ||--o{ MEMBER_CVS : "dipakai"
    MEMBER_PROFILES ||--o{ MEMBER_CVS : "generate dokumen"
    MEMBER_PROFILES ||--o{ CV_EDUCATION_ENTRIES : "riwayat pendidikan"
    MEMBER_PROFILES ||--o{ CV_EXPERIENCE_ENTRIES : "pengalaman"
    MEMBER_PROFILES ||--o{ CV_SKILLS : "keahlian"
    USERS ||--o{ JOB_POSTINGS : "mempublikasikan"
    USERS ||--o{ ARTICLES : "menulis"
    USERS ||--o{ FAQS : "mengelola"
    USERS ||--o{ AUDIT_LOGS : "melakukan aksi"
```

> Diagram di atas menampilkan entitas dan kardinalitas utama saja (bukan seluruh kolom). Detail atribut tiap entitas ada di Bagian 3. Testimoni dan statistik Beranda tidak dimodelkan sebagai tabel karena bersifat statis dan dikelola developer di dalam kode aplikasi (FR-024).

## 3. Detail Entitas

Konvensi: `PK` = primary key, `FK` = foreign key, `UK` = unique key. Semua tabel punya `id UUID PK DEFAULT gen_random_uuid()` dan `created_at TIMESTAMPTZ DEFAULT now()`. Kolom `updated_at TIMESTAMPTZ` ada pada tabel yang dapat diubah (mutable); tiga tabel append-only yang **tidak** punya `updated_at` adalah `membership_tier_history` (catatan historis, tidak diubah), `event_photos` (sekali unggah), dan `audit_logs` (catatan log). Kolom `updated_at` dihilangkan dari tabel di bawah agar ringkas kecuali disebutkan lain.

### 3.1 Autentikasi & Keanggotaan (FR-001 s.d. FR-005, FR-033, FR-034)

**`users`** — akun login untuk role Management dan Member (Guest tidak punya akun, FR-002).

| Kolom           | Tipe                                    | Keterangan                                        |
| --------------- | ---------------------------------------- | --------------------------------------------------- |
| id              | uuid, PK                                 |                                                      |
| email           | text, UK, not null                       | Dipakai login (FR-001)                              |
| display_name | text, null | Nama tampilan Management (FR-036). Member menggunakan member_profiles.full_name. |
| password_hash   | text, not null                            | argon2id/bcrypt (NFR-05)                            |
| role            | enum('management','member'), not null    | Menentukan RBAC (FR-002); ditentukan dari akun, bukan dipilih di form login |
| status          | enum('pending_verification','active','suspended'), not null, default 'active' | Registrasi mandiri dan akun buatan Management langsung `active` (FR-004/FR-005); `pending_verification` dipertahankan untuk verifikasi WhatsApp masa depan dan akun yang dapat dihapus Management (FR-005) |
| failed_login_count | int, default 0                        | Penguncian setelah 5x gagal (FR-001)                |
| locked_until    | timestamptz, null                         | Dikunci sementara                                   |
| password_reset_token_hash | text, null                     | Hash token tautan reset sekali pakai (FR-033); hanya satu token aktif per akun |
| password_reset_expires_at | timestamptz, null              | Kedaluwarsa token reset                             |

**`member_profiles`** — 1:1 dengan `users` ketika `role = 'member'`; menyimpan field Membership (SRS §6.6). Seluruh field pendaftaran wajib diisi pada form registrasi (FR-003) ditegakkan di lapisan aplikasi; kolom di bawah tetap nullable di DB agar akun yang dibuat Management (FR-034) dapat dilengkapi kemudian, kecuali `full_name` dan `whatsapp_number`.

| Kolom               | Tipe                                           | Keterangan                                   |
| -------------------- | ----------------------------------------------- | ----------------------------------------------- |
| id                   | uuid, PK                                        |                                                  |
| user_id              | uuid, FK → users.id, UK, not null                | Relasi 1:1 ke akun                             |
| full_name            | text, not null                                   | Nama lengkap                                    |
| whatsapp_number      | text, UK, not null                               | Nomor WA                                        |
| instagram_handle     | text, null                                       |                                                  |
| birth_place          | text, null                                       | Bagian dari "TTL"                               |
| birth_date           | date, null                                       | Bagian dari "TTL"                               |
| domicile_city        | text, null                                       | Domisili                                        |
| origin_address       | text, null                                       | Alamat asal                                     |
| campus               | text, null                                       | Kampus (bebas, semua kampus/jurusan diterima)   |
| major                | text, null                                       | Jurusan                                         |
| batch_year           | int, null                                        | Angkatan                                        |
| registration_reason  | text, null                                       | Alasan mendaftar                                |
| gender               | enum('male','female'), null                      | Jenis kelamin — **[ASUMSI]** nilai pasti dikonfirmasi |
| profile_photo_url    | text, null                                       | Pas foto profil; ditampilkan pada CV bila terisi (FR-017) |
| membership_tier      | enum('free','premium'), not null, default 'free' | Tier aktif saat ini (FR-005/FR-012)             |
| cv_summary           | text, null                                       | Ringkasan profil untuk CV (lihat 3.4) — satu sumber dipakai ulang di semua CV yang digenerate |

**`membership_tier_history`** — riwayat perubahan tier, disiapkan agar kompatibel dengan payment gateway di masa depan (SRS §10, jawaban pertanyaan #2: *"Nantinya menggunakan payment gateway"*). Pada versi ini premium tidak memiliki kedaluwarsa (FR-005); `ends_at` disiapkan untuk skema berlangganan berikutnya.

| Kolom              | Tipe                                            | Keterangan                                  |
| -------------------- | ------------------------------------------------ | ---------------------------------------------- |
| id                   | uuid, PK                                          |                                                  |
| member_id            | uuid, FK → member_profiles.id, not null            |                                                  |
| tier                 | enum('free','premium'), not null                   |                                                  |
| source               | enum('manual_admin','payment_gateway'), not null, default 'manual_admin' | Di versi ini selalu `manual_admin` (BR-02 / Out of Scope 3.2); kolom `payment_gateway` disiapkan untuk iterasi berikutnya |
| payment_reference    | text, null                                         | **[ASUMSI]** ID transaksi gateway, kosong untuk versi ini |
| changed_by           | uuid, FK → users.id, null                          | Management yang mengubah (null jika via payment gateway otomatis) |
| starts_at            | timestamptz, not null, default now()               |                                                  |
| ends_at              | timestamptz, null                                  | Null = tanpa batas waktu                        |

### 3.2 Event (FR-006 s.d. FR-010, FR-030 s.d. FR-032)

**`event_categories`** — daftar kategori event dinamis yang dapat diubah Management (FR-030); menggantikan enum kategori tertutup pada versi ERD sebelumnya.

| Kolom      | Tipe                              | Keterangan                          |
| ---------- | --------------------------------- | ----------------------------------- |
| id         | uuid, PK                          |                                     |
| name       | text, UK, not null                | Mis. Seminar, Workshop, Olahraga    |
| is_active  | boolean, not null, default true   | Kategori nonaktif tidak dapat dipilih untuk event baru |
| created_by | uuid, FK → users.id, null      | Management pembuat; null = kategori seed sistem (migrasi) |

Seed awal pada migrasi: `Seminar`, `Workshop`, `Olahraga`.

**`events`**

| Kolom           | Tipe                                                          | Keterangan                                             |
| ---------------- | ---------------------------------------------------------------| --------------------------------------------------------- |
| id               | uuid, PK                                                       |                                                           |
| title            | text, not null                                                 |                                                           |
| hashtag_prefix   | text, null                                                     | Hashtag program bersifat opsional (mis. "#Pojok")         |
| hashtag_suffix   | text, null                                                     | Mis. "Ngopi"                                              |
| description      | text, null                                                     |                                                           |
| category_id      | uuid, FK → event_categories.id, not null                       | FR-030                                                    |
| mode             | enum('online','offline','hybrid'), not null                    | FR-006                                                    |
| location_text    | text, null                                                     | Diisi bila mode `offline`/`hybrid`                        |
| online_link      | text, null                                                     | Tautan Zoom/Meet bila mode `online`/`hybrid` (EI-01)      |
| speaker_name     | text, null                                                     |                                                           |
| speaker_role     | text, null                                                     |                                                           |
| speaker_photo_url | text, null                                                    | Foto pembicara opsional                                   |
| poster_url       | text, not null                                                 | Poster event wajib (FR-006)                               |
| scheduled_at     | timestamptz, not null                                           | Waktu mulai (jam nyata)                                   |
| ends_at          | timestamptz, not null                                           | Waktu selesai; CHECK `ends_at > scheduled_at`             |
| quota_total      | int, not null                                                   | Harus > 0 (FR-006)                                       |
| status           | enum('draft','published','completed','cancelled'), not null, default 'draft' | `completed` dipakai saat Management menandai selesai + unggah dokumentasi (FR-032) |
| completed_at     | timestamptz, null                                               |                                                           |
| created_by       | uuid, FK → users.id, not null                                    | Management pembuat (FR-006)                              |

Constraint koherensi mode: `online` ⇒ `online_link` terisi dan `location_text` kosong; `offline` ⇒ sebaliknya; `hybrid` ⇒ keduanya terisi. Sisa kuota tidak disimpan sebagai kolom (AD-06, diperbarui di AD-09).

**`event_registrations`** — mendukung pendaftar Member maupun Guest (FR-007). Pendaftar yang mendaftar saat kuota habis berstatus `waiting` (daftar tunggu, flag khusus FR-007/FR-008).

| Kolom           | Tipe                                           | Keterangan                                                   |
| ---------------- | ------------------------------------------------- | ---------------------------------------------------------------- |
| id               | uuid, PK                                          |                                                                    |
| event_id         | uuid, FK → events.id, not null                     |                                                                    |
| registrant_type  | enum('member','guest'), not null                   |                                                                    |
| member_id        | uuid, FK → member_profiles.id, null                | Diisi jika `registrant_type = 'member'`                           |
| guest_full_name  | text, null                                         | Diisi jika `registrant_type = 'guest'` — seluruh field `guest_*` wajib untuk Guest (FR-007) |
| guest_whatsapp   | text, null                                         | Diisi jika `registrant_type = 'guest'`                            |
| guest_email      | text, null                                         | Diisi jika `registrant_type = 'guest'`                            |
| guest_campus     | text, null                                         | Wajib untuk Guest                                                 |
| guest_major      | text, null                                         | Wajib untuk Guest                                                 |
| guest_instagram  | text, null                                         | Wajib untuk Guest                                                 |
| guest_batch_year | int, null                                          | Wajib untuk Guest (angkatan)                                      |
| guest_gender     | enum('male','female'), null                        | Wajib untuk Guest                                                 |
| guest_domicile   | text, null                                         | Wajib untuk Guest                                                 |
| status           | enum('registered','waiting','cancelled','attended'), not null, default 'registered' | `waiting` = daftar tunggu (FR-007); `cancelled` = dibatalkan peserta (FR-009); `attended` = presensi tercatat (FR-031) |
| attended_at      | timestamptz, null                                  | Waktu presensi dicatat                                            |
| attended_by      | uuid, FK → users.id, null                          | Pencatat presensi — **[ASUMSI A-02]** Management (FR-031)         |
| cancelled_at     | timestamptz, null                                  |                                                                    |

Constraint: `CHECK ((registrant_type='member' AND member_id IS NOT NULL) OR (registrant_type='guest' AND guest_full_name IS NOT NULL AND guest_whatsapp IS NOT NULL AND guest_email IS NOT NULL AND guest_campus IS NOT NULL AND guest_major IS NOT NULL AND guest_instagram IS NOT NULL AND guest_batch_year IS NOT NULL AND guest_gender IS NOT NULL AND guest_domicile IS NOT NULL))`, serta `CHECK (status <> 'attended' OR (attended_at IS NOT NULL AND attended_by IS NOT NULL))`.

Unique parsial (index) anti-pendaftaran-ganda aktif: `(event_id, member_id) WHERE member_id IS NOT NULL AND status IN ('registered','waiting','attended')` dan `(event_id, guest_whatsapp) WHERE registrant_type='guest' AND status IN ('registered','waiting','attended')`. Sisa kuota (FR-008) dihitung sebagai `quota_total − COUNT(status IN ('registered','attended'))`; promosi daftar tunggu (FR-009) mengambil `waiting` dengan `created_at` paling awal dalam transaksi yang sama dengan pembatalan peserta terdaftar (AD-09).

**`event_photos`** — dokumentasi saat event ditandai selesai (FR-032).

| Kolom      | Tipe                          | Keterangan                 |
| ----------- | ------------------------------- | ----------------------------- |
| id          | uuid, PK                        |                                |
| event_id    | uuid, FK → events.id, not null   |                                |
| photo_url   | text, not null                  |                                |
| caption     | text, null                      | Mis. nama event untuk galeri  |
| uploaded_by | uuid, FK → users.id, not null    |                                |

### 3.3 LMS — Modul Pembelajaran & Tes Persiapan Kerja (FR-011 s.d. FR-015)

**`lms_modules`** — satu modul = satu berkas PDF (FR-011); tidak ada enrollment (FR-011/FR-012) sehingga tidak ada tabel pendaftaran kursus.

| Kolom        | Tipe                                             | Keterangan              |
| ------------- | --------------------------------------------------| -------------------------- |
| id            | uuid, PK                                           |                             |
| title         | text, not null                                     |                             |
| description   | text, null                                         | Deskripsi singkat          |
| pdf_url       | text, not null                                     | Berkas PDF materi (satu per modul) |
| access_tier   | enum('free','premium'), not null, default 'free'   | FR-012                     |
| order_index   | int, not null, default 0                           | Urutan tampil pada katalog LMS (nilai terkecil paling atas), bukan urutan belajar wajib |
| created_by    | uuid, FK → users.id, not null                       |                             |

**`lms_module_progress`** (FR-015)

| Kolom         | Tipe                                                       | Keterangan |
| -------------- | -------------------------------------------------------------| ------------ |
| id             | uuid, PK                                                      |              |
| module_id      | uuid, FK → lms_modules.id, not null                            |              |
| member_id      | uuid, FK → member_profiles.id, not null                        |              |
| status         | enum('not_started','in_progress','completed'), not null, default 'not_started' |  |
| last_viewed_at | timestamptz, null                                             |              |

UK gabungan `(module_id, member_id)`.

**`lms_tests`** — paket soal "Tes Persiapan Kerja" (FR-013/014). Sistem dapat memiliki **beberapa paket**, masing-masing berdiri sendiri dengan pengaturan sendiri (FR-013 revisi).

| Kolom        | Tipe                                             | Keterangan |
| ------------- | ---------------------------------------------------| ------------ |
| id            | uuid, PK                                            |              |
| title         | text, not null                                      | Nama paket soal |
| description   | text, null                                          |              |
| access_tier   | enum('free','premium'), not null, default 'free'    |              |
| duration_minutes | int, not null                                 | CHECK `duration_minutes > 0` |
| passing_score | numeric(5,2), not null                              | CHECK 0–100 (nilai kelulusan minimal) |
| created_by    | uuid, FK → users.id, not null                        |              |

**`lms_test_questions`**

| Kolom           | Tipe                                | Keterangan           |
| ---------------- | --------------------------------------| ----------------------- |
| id               | uuid, PK                              |                         |
| test_id          | uuid, FK → lms_tests.id, not null      |                         |
| question_text    | text, not null                        |                         |
| option_a         | text, not null                        |                         |
| option_b         | text, not null                        |                         |
| option_c         | text, null                            |                         |
| option_d         | text, null                            |                         |
| correct_option   | enum('a','b','c','d'), not null       |                         |
| order_index      | int, not null, default 0              |                         |

**`lms_test_attempts`** — retake diizinkan (FR-014), sehingga secara sengaja **tidak ada** unique constraint pada `(test_id, member_id)`; setiap percobaan adalah baris baru.

| Kolom         | Tipe                                   | Keterangan                 |
| -------------- | ------------------------------------------| ----------------------------- |
| id             | uuid, PK                                  |                               |
| test_id        | uuid, FK → lms_tests.id, not null          |                               |
| member_id      | uuid, FK → member_profiles.id, not null    |                               |
| started_at     | timestamptz, not null, default now()      |                               |
| submitted_at   | timestamptz, null                         | Null = masih draf (FR-014)   |
| score           | numeric(5,2), null                        | Dihitung otomatis saat submit |

**`lms_test_answers`**

| Kolom           | Tipe                                                | Keterangan |
| ---------------- | ------------------------------------------------------| ------------ |
| id               | uuid, PK                                              |              |
| attempt_id       | uuid, FK → lms_test_attempts.id, not null              |              |
| question_id      | uuid, FK → lms_test_questions.id, not null              |              |
| selected_option  | enum('a','b','c','d'), null                            |              |

UK gabungan `(attempt_id, question_id)`.

### 3.4 Template CV (FR-016 s.d. FR-018)

Layout template adalah buatan developer (tetap di kode aplikasi); Management hanya mengaktifkan/menonaktifkan dan mengganti pratinjau (FR-016). Karena itu tidak ada kolom struktur/field template di DB — `layout_key` menunjuk layout di kode yang merender berkas PDF.

**`cv_templates`**

| Kolom          | Tipe                           | Keterangan                                   |
| --------------- | ---------------------------------| ----------------------------------------------- |
| id              | uuid, PK                         |                                                 |
| name            | text, not null                   | Nama tampilan template                          |
| layout_key      | text, UK, not null               | Kunci layout tetap di kode aplikasi (render PDF FR-018) |
| preview_image_url | text, null                     |                                                 |
| is_active       | boolean, not null, default true  | Nonaktifkan tanpa hapus data lama (FR-016)      |
| created_by      | uuid, FK → users.id, not null     |                                                 |

**`member_cvs`** — catatan dokumen CV yang pernah digenerate Member (bukan penyimpan data, hanya menautkan template + berkas hasil PDF; isi datanya diambil langsung dari `member_profiles` dan tabel riwayat di bawah, FR-017/FR-018).

| Kolom              | Tipe                                   | Keterangan                       |
| -------------------- | -------------------------------------- | ----------------------------------- |
| id                   | uuid, PK                               |                                     |
| member_id            | uuid, FK → member_profiles.id, not null | Identitas Member — sumber data CV   |
| template_id          | uuid, FK → cv_templates.id, not null    |                                     |
| generated_file_url   | text, null                             | Berkas PDF hasil generate (FR-018)  |

**`cv_education_entries`** — riwayat pendidikan milik identitas Member, dipakai ulang untuk semua CV yang digenerate dari template manapun.

| Kolom        | Tipe                                       | Keterangan |
| ------------- | --------------------------------------------| ------------ |
| id            | uuid, PK                                   |              |
| member_id     | uuid, FK → member_profiles.id, not null     |              |
| institution   | text, not null                             |              |
| degree        | text, null                                 |              |
| major         | text, null                                 |              |
| start_year    | int, null                                  |              |
| end_year      | int, null                                  |              |
| order_index   | int, not null, default 0                   | Urutan tampil di CV                |

**`cv_experience_entries`** — pengalaman milik identitas Member.

| Kolom         | Tipe                                        | Keterangan |
| -------------- | ---------------------------------------------| ------------ |
| id             | uuid, PK                                    |              |
| member_id      | uuid, FK → member_profiles.id, not null      |              |
| organization   | text, not null                              |              |
| role_title     | text, null                                  |              |
| start_date     | date, null                                  |              |
| end_date       | date, null                                  |              |
| description    | text, null                                  |              |
| order_index    | int, not null, default 0                    | Urutan tampil di CV                |

**`cv_skills`** — keahlian milik identitas Member.

| Kolom      | Tipe                                        | Keterangan |
| ----------- | ----------------------------------------------| ------------ |
| id          | uuid, PK                                     |              |
| member_id   | uuid, FK → member_profiles.id, not null       |              |
| skill_name  | text, not null                               |              |

UK gabungan `(member_id, skill_name)` agar tidak ada keahlian duplikat per Member.

### 3.5 Info Loker/Magang (FR-019 s.d. FR-021)

Pendaftaran dilakukan melalui tautan eksternal perusahaan (FR-019); tidak ada tabel lamaran. Field wajib pada form Management: perusahaan, posisi (`title`), lokasi, tipe kontrak, sistem kerja, deskripsi, kualifikasi, tenggat, tautan eksternal — ditegakkan di lapisan aplikasi.

**`job_postings`**

| Kolom                      | Tipe                                   | Keterangan                     |
| ---------------------------- | ---------------------------------------- | --------------------------------- |
| id                           | uuid, PK                                |                                   |
| title                        | text, not null                          | Posisi pekerjaan                  |
| company_name                 | text, not null                          | Nama perusahaan                   |
| company_logo_url             | text, null                              | Logo perusahaan (opsional)        |
| location_text                | text, not null                          | Lokasi (termasuk opsi "Remote")   |
| description                  | text, null                              |                                   |
| qualification                | text, null                              |                                   |
| posting_type                 | enum('loker','magang'), not null         | Jenis lowongan (dimensi filter FR-020) |
| employment_type              | enum('full_time','part_time','contract','magang'), not null | Tipe kontrak (FR-019) |
| work_system                  | enum('on_site','remote','hybrid','flexible'), not null | Sistem kerja (FR-019) |
| salary_text                  | text, null                              | Rentang gaji teks bebas, opsional (mis. "Rp 3.000.000–5.000.000/bln") |
| duration_text                | text, null                              | Durasi kerja teks bebas, opsional |
| contact_email                | text, null                              | Kontak opsional                   |
| contact_whatsapp             | text, null                              | Kontak opsional                   |
| external_registration_url    | text, not null                          | Tautan pendaftaran eksternal (FR-019) |
| application_deadline         | timestamptz, not null                    | Validasi tidak boleh masa lalu di lapisan aplikasi (FR-019) |
| status                       | enum('draft','published'), not null, default 'draft' | FR-019/FR-035 |
| created_by                   | uuid, FK → users.id, not null            |                                   |

Penyembunyian otomatis (FR-021) adalah **kondisi tampilan** (`WHERE status='published' AND application_deadline >= now()`), bukan kolom tersimpan. Tidak ada `target_major` — filter jurusan dihapus dari SRS (FR-020 hanya posisi/perusahaan + jenis).

### 3.6 Artikel, FAQ, Audit (FR-022 s.d. FR-029, FR-035)

**`articles`** — tanpa kategori pada versi ini (FR-022); ringkasan pada kartu artikel diturunkan dari awal isi artikel di lapisan aplikasi, bukan kolom tersimpan.

| Kolom          | Tipe                                       | Keterangan |
| --------------- | ---------------------------------------------| ------------ |
| id              | uuid, PK                                     |              |
| title           | text, not null                               |              |
| slug            | text, UK, not null                           |              |
| content         | text, not null                               |              |
| cover_image_url | text, null                                   |              |
| status          | enum('draft','published'), not null, default 'draft' | FR-022 |
| published_at    | timestamptz, null                            | CHECK: status `published` ⇒ `published_at` terisi |
| author_id       | uuid, FK → users.id, not null                 |              |

**`faqs`** (FR-028)

| Kolom       | Tipe                           | Keterangan |
| ------------ | ---------------------------------| ------------ |
| id           | uuid, PK                        |              |
| question     | text, not null                  |              |
| answer       | text, not null                  |              |
| order_index  | int, not null, default 0        |              |
| created_by   | uuid, FK → users.id, not null    |              |

**`audit_logs`** (FR-029) — mencakup perubahan Management, kegagalan login, dan percobaan akses ilegal; tidak ada fungsi ekspor (SRS §3.2).

| Kolom        | Tipe                            | Keterangan                        |
| ------------- | -----------------------------------| ------------------------------------- |
| id            | uuid, PK                          |                                      |
| actor_id      | uuid, FK → users.id, **null**      | Null = aksi sistem / percobaan oleh Guest tak dikenal (FR-029) |
| action        | text, not null                    | mis. "update", "deactivate", "failed_login" |
| entity_type   | text, not null                    | mis. "member_profiles", "events"     |
| entity_id     | uuid, not null                    |                                      |
| changes       | jsonb, null                       | Snapshot before/after (ringkas)      |

> Entitas yang **dihapus** dari versi ERD sebelumnya: `testimonials` dan `dashboard_stats`. Keduanya merupakan konten statis Beranda yang dikelola developer di dalam kode aplikasi (FR-024; FR-026/FR-027 berstatus Won't), sehingga tidak memerlukan penyimpanan database.

## 4. Keputusan Desain & Asumsi

| ID     | Keputusan / Asumsi                                                                                                   | Alasan                                                                 |
| ------ | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| AD-01  | Guest tidak punya baris di `users`; pendaftaran event Guest disimpan sebagai data kontak di `event_registrations` dengan **seluruh** field identitas wajib terisi (CHECK) | FR-007 revisi: Guest mendaftar event tanpa akun, seluruh field wajib |
| AD-02  | Tidak ada entitas/kolom verifikasi pada versi ini — registrasi mandiri langsung `active` (default status `active`); nilai enum `pending_verification` dipertahankan semata untuk verifikasi WhatsApp masa depan dan hak hapus akun pending Management | BR-03/FR-004: verifikasi WhatsApp ditunda sampai tersedia layanan terjangkau |
| AD-03  | Tingkat keanggotaan (`membership_tier`) disimpan sebagai kolom aktif **dan** riwayat (`membership_tier_history`) dengan kolom `payment_reference` yang disiapkan kosong | SRS §10 #2 menyatakan versi berikutnya akan pakai payment gateway, walau versi ini manual (BR-02) |
| AD-04  | "Tes Persiapan Kerja" adalah paket-paket soal yang berdiri sendiri dan terpisah dari `lms_modules`; sistem mendukung beberapa paket, tiap paket dengan durasi, passing score, dan tingkat akses sendiri; retake diizinkan (tidak ada unique pada attempts) | FR-013/FR-014 revisi |
| AD-05  | Data CV (`cv_education_entries`, `cv_experience_entries`, `cv_skills`, `cv_summary`, `profile_photo_url`) disimpan di level identitas (`member_profiles`), bukan per dokumen CV. Layout template tetap buatan developer dan ditunjuk lewat `cv_templates.layout_key`; Management hanya mengaktifkan/menonaktifkan (FR-016) | Permintaan user: satu data identitas dipakai ulang setiap kali Member generate CV dengan template manapun, tanpa duplikasi input |
| AD-06  | Sisa kuota event dan status "lowongan kedaluwarsa" dihitung saat kueri (tidak disimpan sebagai kolom)                | Menghindari data tidak sinkron (FR-008, FR-021)                        |
| AD-07  | **[Digantikan]** `dashboard_stats` dan `testimonials` tidak lagi dimodelkan — keduanya statis hardcoded developer di aplikasi | FR-024 revisi; FR-026/FR-027 Won't. Menggantikan asumsi kurasi manual Management pada versi ERD 2 |
| AD-08  | **[ASUMSI]** `gender` dibatasi ke `male`/`female`; kategori event kini tabel dinamis `event_categories` (bukan enum) dengan seed awal Seminar/Workshop/Olahraga | Kategori dinamis diputuskan pada FR-030; gender mengikuti nilai form registrasi |
| AD-09  | Kuota penuh tidak menolak pendaftar: pendaftar baru berstatus `waiting`; sisa kuota = quota_total − hitungan (`registered`+`attended`); pembatalan peserta terdaftar mempromosikan `waiting` dengan `created_at` paling awal dalam satu transaksi; pendaftaran ganda aktif dicegah partial unique index | FR-007 s.d. FR-009 arahan 13 Des 2026. FIFO dan rumus kuota sesuai SRS v0.9 |
| AD-10  | Satu modul LMS = satu berkas PDF (`pdf_url`), tanpa enrollment dan tanpa sertifikat; `order_index` adalah urutan tampil katalog, bukan urutan belajar | FR-011/FR-012 revisi |

**Pemetaan CR-08/09:** konfirmasi sandi hanya untuk validasi; simpan hash di `users.password_hash` (FR-003). Setelah pengumpulan, tampilkan jawaban benar dari `lms_test_questions.correct_option` dan opsi terkait tanpa uraian (FR-014). Menu dan pintasan mengikuti role, tanpa tabel baru (FR-034/035). Tautan pembatalan Guest harus terikat ke registrasi (FR-009); cara distribusi dan validasi token belum diputuskan. Tidak ada perubahan skema token pada revisi ini.

## 5. Pertanyaan Terbuka untuk Fase Desain

| No | Pertanyaan                                                                                                 | Dampak jika berubah |
| -- | ------------------------------------------------------------------------------------------------------------ | --------------------- |
| 1  | Payment gateway "nantinya" (SRS §10 #2) — gateway apa, dan apakah perlu tabel transaksi pembayaran khusus sebelum rilis pertama? | Menentukan apakah `membership_tier_history.payment_reference` cukup atau perlu tabel `payments` penuh |
| 2  | Apakah event bisa berbayar di masa depan, atau selamanya gratis sesuai BR-01?                                | Menentukan apakah `event_registrations` perlu kolom status pembayaran |
| 3  | Siapa aktor presensi (FR-031): dicatat Management **[ASUMSI saat ini]** atau peserta mengisi mandiri?         | `attended_by` tetap berfungsi untuk keduanya; yang berubah adalah kewenangan endpoint presensi, bukan skema |
| 4  | Provider email reset password (SRS A-03/EI-05) — layanan apa, dan apakah token disimpan ter-hash sesuai kolom yang disiapkan? | Menentukan implementasi pengiriman; skema token ter-hash sudah disiapkan (FR-033) |
| 5  | Penyimpanan berkas (PDF modul, poster, foto, PDF CV hasil generate) memakai object storage S3-compatible atau volume lokal server? | Menentukan apakah kolom `*_url` menunjuk URL publik atau path internal; tidak mengubah struktur tabel |

## 6. Traceability ke SRS

| Entitas                                                      | FR terkait                          |
| ------------------------------------------------------------ | -------------------------------------- |
| users (termasuk token reset password), member_profiles, membership_tier_history | FR-001 s.d. FR-005, FR-033, FR-034, FR-036–038, BR-02, BR-03 |
| event_categories                                             | FR-030                                  |
| events, event_registrations, event_photos                     | FR-006 s.d. FR-010, FR-031, FR-032      |
| lms_modules, lms_module_progress                               | FR-011, FR-012, FR-015                 |
| lms_tests, lms_test_questions, lms_test_attempts, lms_test_answers | FR-013, FR-014                     |
| cv_templates, member_cvs, cv_education_entries, cv_experience_entries, cv_skills | FR-016 s.d. FR-018      |
| job_postings                                                   | FR-019 s.d. FR-021                     |
| articles                                                       | FR-022, FR-023                         |
| faqs                                                           | FR-028                                 |
| audit_logs                                                     | FR-029                                 |
| Laman master per modul (FR-035) dan Manajemen Pengguna (FR-034) memakai tabel modul di atas; tanpa entitas tambahan | FR-034, FR-035 |

Implementasi skema tersedia di `backend/migrations/0002_schema.up.sql` / `0002_schema.down.sql` (amendemen draf berdasarkan ERD versi 3 ini; migrasi 0002 belum diterapkan ke database persisten mana pun pada saat amendemen dibuat).
