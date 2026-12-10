# Entity Relationship Diagram (ERD)

**Diploma Corner Community Platform** · Versi 0.1 (DRAF) · 10 Desember 2026 · Disusun oleh: Hari

> **Status:** Ini adalah **ajuan/usulan ERD (Fase 2 Design)**, disusun berdasarkan `Software Requirement Specifications - Draf.md` versi terkini. Seluruh FR yang jadi rujukan masih berstatus **"asumsi developer — menunggu konfirmasi user"**, sehingga ERD ini juga belum final. Bagian yang masih terbuka untuk didiskusikan ditandai **\[ASUMSI\]**. Dokumen ini perlu ditinjau bersama Farhan Yuscatama sebelum diimplementasikan sebagai migrasi final.

## Riwayat Dokumen

| Versi | Tanggal     | Penulis | Perubahan                                            | Status  |
| ----- | ----------- | ------- | ----------------------------------------------------- | ------- |
| 1     | 10 Des 2026 | Hari    | Draf awal berdasarkan SRS versi 2 (Bab 6 lengkap)     | Draf    |
| 2     | 10 Des 2026 | Hari    | Data CV (`cv_education_entries`, `cv_experience_entries`, `cv_skills`, `cv_summary`) dipindah ke level identitas Member (`member_profiles`), bukan per dokumen CV (AD-05 diperbarui); tambah field identitas opsional pada `event_registrations` untuk pendaftar Guest (AD-01 diperbarui) | Draf |

## 1. Ruang Lingkup

ERD ini mencakup seluruh modul yang sudah masuk Bab 6 SRS: Autentikasi, Keanggotaan, Event, LMS (Modul Pembelajaran + Tes Persiapan Kerja), Template CV, Info Loker/Magang, Artikel, Dashboard, Testimoni, FAQ, dan Audit. DBMS sasaran: **PostgreSQL** (sesuai `Application Architecture Specification - Draf.md` §5 dan §8), primary key berupa **UUID** (`gen_random_uuid()`, ekstensi `pgcrypto` — lihat `backend/migrations/0001_init.up.sql`).

## 2. Diagram ERD

```mermaid
erDiagram
    USERS ||--o| MEMBER_PROFILES : "akun Member"
    MEMBER_PROFILES ||--o{ MEMBERSHIP_TIER_HISTORY : "riwayat tingkat"
    USERS ||--o{ EVENTS : "membuat (Management)"
    EVENTS ||--o{ EVENT_REGISTRATIONS : "memiliki"
    MEMBER_PROFILES ||--o{ EVENT_REGISTRATIONS : "mendaftar"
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
    USERS ||--o{ CV_TEMPLATES : "mengelola"
    CV_TEMPLATES ||--o{ MEMBER_CVS : "dipakai"
    MEMBER_PROFILES ||--o{ MEMBER_CVS : "generate dokumen"
    MEMBER_PROFILES ||--o{ CV_EDUCATION_ENTRIES : "riwayat pendidikan"
    MEMBER_PROFILES ||--o{ CV_EXPERIENCE_ENTRIES : "pengalaman"
    MEMBER_PROFILES ||--o{ CV_SKILLS : "keahlian"
    USERS ||--o{ JOB_POSTINGS : "mempublikasikan"
    USERS ||--o{ ARTICLES : "menulis"
    MEMBER_PROFILES ||--o{ TESTIMONIALS : "mengirim"
    USERS ||--o{ TESTIMONIALS : "memoderasi"
    USERS ||--o{ FAQS : "mengelola"
    USERS ||--o{ DASHBOARD_STATS : "mengelola"
    USERS ||--o{ AUDIT_LOGS : "melakukan aksi"
```

> Diagram di atas menampilkan entitas dan kardinalitas utama saja (bukan seluruh kolom). Detail atribut tiap entitas ada di Bagian 3.

## 3. Detail Entitas

Konvensi: `PK` = primary key, `FK` = foreign key, `UK` = unique key. Semua tabel punya `id UUID PK DEFAULT gen_random_uuid()`, `created_at TIMESTAMPTZ DEFAULT now()`, dan `updated_at TIMESTAMPTZ` kecuali disebutkan lain (dihilangkan dari tabel di bawah agar ringkas).

### 3.1 Autentikasi & Keanggotaan (FR-001 s.d. FR-005)

**`users`** — akun login untuk role Management dan Member (Guest tidak punya akun, FR-002).

| Kolom           | Tipe                                    | Keterangan                                        |
| --------------- | ---------------------------------------- | --------------------------------------------------- |
| id              | uuid, PK                                 |                                                      |
| email           | text, UK, not null                       | Dipakai login (FR-001)                              |
| password_hash   | text, not null                            | argon2id/bcrypt (NFR-05)                            |
| role            | enum('management','member'), not null    | Menentukan RBAC (FR-002)                            |
| status          | enum('pending_verification','active','suspended'), not null, default 'pending_verification' | Status akun (FR-004) |
| failed_login_count | int, default 0                        | Penguncian setelah 5x gagal (FR-001)                |
| locked_until    | timestamptz, null                         | Dikunci sementara                                   |

**`member_profiles`** — 1:1 dengan `users` ketika `role = 'member'`; menyimpan field Membership (6.6).

| Kolom               | Tipe                                           | Keterangan                                   |
| -------------------- | ----------------------------------------------- | ----------------------------------------------- |
| id                   | uuid, PK                                        |                                                  |
| user_id              | uuid, FK → users.id, UK, not null                | Relasi 1:1 ke akun                             |
| full_name            | text, not null                                   | Nama lengkap                                    |
| whatsapp_number      | text, UK, not null                               | Nomor WA (dipakai OTP, FR-003/FR-004)           |
| whatsapp_verified_at | timestamptz, null                                | Diisi otomatis saat OTP valid (FR-004)          |
| wa_otp_code          | text, null                                       | **\[ASUMSI\]** kode OTP aktif (sebaiknya hashed), dihapus setelah terverifikasi |
| wa_otp_expires_at    | timestamptz, null                                |                                                  |
| instagram_handle     | text, null                                       |                                                  |
| birth_place          | text, null                                       | Bagian dari "TTL"                               |
| birth_date           | date, null                                       | Bagian dari "TTL"                               |
| domicile_city        | text, null                                       | Domisili                                        |
| origin_address       | text, null                                       | Alamat asal                                     |
| campus               | text, null                                       | Kampus                                          |
| major                | text, null                                       | Jurusan                                         |
| batch_year           | int, null                                        | Angkatan                                        |
| registration_reason  | text, null                                       | Alasan mendaftar                                |
| gender               | enum('male','female'), null                      | Jenis kelamin — **\[ASUMSI\]** nilai pasti dikonfirmasi |
| membership_tier      | enum('free','premium'), not null, default 'free' | Tier aktif saat ini (FR-005/FR-012)             |
| cv_summary           | text, null                                       | Ringkasan profil untuk CV (lihat 3.4) — satu sumber dipakai ulang di semua CV yang digenerate |

**`membership_tier_history`** — riwayat perubahan tier, disiapkan agar kompatibel dengan payment gateway di masa depan (lihat SRS §10, jawaban pertanyaan #2: *"Nantinya menggunakan payment gateway"*).

| Kolom              | Tipe                                            | Keterangan                                  |
| -------------------- | ------------------------------------------------ | ---------------------------------------------- |
| id                   | uuid, PK                                          |                                                  |
| member_id            | uuid, FK → member_profiles.id, not null            |                                                  |
| tier                 | enum('free','premium'), not null                   |                                                  |
| source               | enum('manual_admin','payment_gateway'), not null, default 'manual_admin' | Di versi ini selalu `manual_admin` (BR-02 lama / Out of Scope 3.2); kolom `payment_gateway` disiapkan untuk iterasi berikutnya |
| payment_reference    | text, null                                         | **\[ASUMSI\]** ID transaksi gateway, kosong untuk versi ini |
| changed_by           | uuid, FK → users.id, null                          | Management yang mengubah (null jika via payment gateway otomatis) |
| starts_at            | timestamptz, not null, default now()               |                                                  |
| ends_at              | timestamptz, null                                  | Null = tanpa batas waktu                        |

### 3.2 Event (FR-006 s.d. FR-010, dokumentasi event)

**`events`**

| Kolom           | Tipe                                                          | Keterangan                                             |
| ---------------- | ---------------------------------------------------------------| --------------------------------------------------------- |
| id               | uuid, PK                                                       |                                                           |
| title            | text, not null                                                 |                                                           |
| hashtag_prefix   | text, null                                                     | mis. "#Pojok" (konsisten dgn draft_v1.pen)               |
| hashtag_suffix   | text, null                                                     | mis. "Ngopi"                                             |
| description      | text, null                                                     |                                                           |
| category         | enum('seminar','workshop','olahraga'), not null                | FR-006 ("kategori")                                      |
| mode             | enum('online','offline'), not null                              | FR-006 ("mode")                                          |
| location_text    | text, null                                                     | Diisi jika `mode = 'offline'`                            |
| online_link      | text, null                                                     | Tautan Zoom/Meet jika `mode = 'online'` (EI-01)           |
| speaker_name     | text, null                                                     |                                                           |
| speaker_role     | text, null                                                     |                                                           |
| scheduled_at     | timestamptz, not null                                           |                                                           |
| quota_total      | int, not null                                                   | Harus > 0 (FR-006)                                       |
| status           | enum('draft','published','completed','cancelled'), not null, default 'draft' | `completed` dipakai saat Management menandai selesai + unggah dokumentasi |
| completed_at     | timestamptz, null                                               |                                                           |
| created_by       | uuid, FK → users.id, not null                                    | Management pembuat (FR-006)                              |

**`event_registrations`** — mendukung pendaftar Member maupun Guest (FR-007 diperbarui: *"Member atau Guest"*).

| Kolom           | Tipe                                           | Keterangan                                                   |
| ---------------- | ------------------------------------------------- | ---------------------------------------------------------------- |
| id               | uuid, PK                                          |                                                                    |
| event_id         | uuid, FK → events.id, not null                     |                                                                    |
| registrant_type  | enum('member','guest'), not null                   |                                                                    |
| member_id        | uuid, FK → member_profiles.id, null                | Diisi jika `registrant_type = 'member'`                           |
| guest_full_name  | text, null                                         | Diisi jika `registrant_type = 'guest'`                            |
| guest_whatsapp   | text, null                                         | Diisi jika `registrant_type = 'guest'`                            |
| guest_email      | text, null                                         | Diisi jika `registrant_type = 'guest'`                            |
| guest_campus     | text, null                                         | Opsional, data tambahan pendaftar Guest                           |
| guest_major      | text, null                                         | Opsional                                                          |
| guest_instagram  | text, null                                         | Opsional                                                          |
| guest_batch_year | int, null                                          | Opsional (angkatan)                                               |
| guest_gender     | enum('male','female'), null                        | Opsional                                                          |
| guest_domicile   | text, null                                         | Opsional                                                          |
| status           | enum('registered','cancelled'), not null, default 'registered' | FR-009 pembatalan                             |
| cancelled_at     | timestamptz, null                                  |                                                                    |

Constraint **\[ASUMSI\]**: `CHECK ((registrant_type='member' AND member_id IS NOT NULL) OR (registrant_type='guest' AND guest_full_name IS NOT NULL AND guest_whatsapp IS NOT NULL))`. Sisa kuota (FR-008) dihitung sebagai `quota_total - COUNT(status='registered')`, bukan kolom tersimpan, agar selalu konsisten (dihindari *race condition* lewat transaksi/`SELECT ... FOR UPDATE` saat insert).

**`event_photos`** — dokumentasi otomatis saat event ditandai selesai (FR baru tanpa ID, Dashboard Guest §FR-024 bagian "Dokumentasi").

| Kolom      | Tipe                          | Keterangan                 |
| ----------- | ------------------------------- | ----------------------------- |
| id          | uuid, PK                        |                                |
| event_id    | uuid, FK → events.id, not null   |                                |
| photo_url   | text, not null                  |                                |
| caption     | text, null                      | mis. nama event untuk galeri  |
| uploaded_by | uuid, FK → users.id, not null    |                                |

### 3.3 LMS — Modul Pembelajaran & Tes Persiapan Kerja (FR-011 s.d. FR-015)

**`lms_modules`**

| Kolom        | Tipe                                             | Keterangan              |
| ------------- | --------------------------------------------------| -------------------------- |
| id            | uuid, PK                                           |                             |
| title         | text, not null                                     |                             |
| content       | text, null                                         | Materi (markdown/HTML)     |
| access_tier   | enum('free','premium'), not null, default 'free'   | FR-012                     |
| order_index   | int, not null, default 0                           | Urutan tampil              |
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

**`lms_tests`** — "Tes Persiapan Kerja" (FR-013/014), terpisah dari modul pembelajaran.

| Kolom        | Tipe                                             | Keterangan |
| ------------- | ---------------------------------------------------| ------------ |
| id            | uuid, PK                                            |              |
| title         | text, not null                                      |              |
| description   | text, null                                          |              |
| access_tier   | enum('free','premium'), not null, default 'free'    |              |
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

**`lms_test_attempts`**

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

**`cv_templates`**

| Kolom          | Tipe                           | Keterangan                                   |
| --------------- | ---------------------------------| ----------------------------------------------- |
| id              | uuid, PK                         |                                                 |
| name            | text, not null                   |                                                 |
| preview_image_url | text, null                     |                                                 |
| is_active       | boolean, not null, default true  | Nonaktifkan tanpa hapus data lama (FR-016)      |
| created_by      | uuid, FK → users.id, not null     |                                                 |

**`member_cvs`** — catatan dokumen CV yang pernah digenerate Member (bukan penyimpan data, hanya menautkan template + berkas hasil; isi datanya diambil langsung dari `member_profiles` dan tabel riwayat di bawah, FR-017/FR-018).

| Kolom              | Tipe                                   | Keterangan                       |
| -------------------- | -------------------------------------- | ----------------------------------- |
| id                   | uuid, PK                               |                                     |
| member_id            | uuid, FK → member_profiles.id, not null | Identitas Member — sumber data CV   |
| template_id          | uuid, FK → cv_templates.id, not null    |                                     |
| generated_file_url   | text, null                             | Diisi setelah FR-018 (unduh)       |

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

**`job_postings`**

| Kolom                      | Tipe                                   | Keterangan                     |
| ---------------------------- | ---------------------------------------- | --------------------------------- |
| id                           | uuid, PK                                |                                   |
| title                        | text, not null                          |                                   |
| description                  | text, null                              |                                   |
| qualification                | text, null                              |                                   |
| posting_type                 | enum('loker','magang'), not null         | Jenis lowongan                   |
| target_major                 | text, null                              | Untuk filter FR-020              |
| external_registration_url    | text, not null                          |                                   |
| application_deadline         | timestamptz, not null                    | Validasi tidak boleh masa lalu (FR-019) |
| created_by                   | uuid, FK → users.id, not null            |                                   |

Penyembunyian otomatis (FR-021) adalah **kondisi tampilan** (`WHERE application_deadline >= now()`), bukan kolom tersimpan.

### 3.6 Artikel, Testimoni, FAQ, Dashboard (FR-022 s.d. FR-029)

**`articles`**

| Kolom          | Tipe                                       | Keterangan |
| --------------- | ---------------------------------------------| ------------ |
| id              | uuid, PK                                     |              |
| title           | text, not null                               |              |
| slug            | text, UK, not null                           |              |
| content         | text, not null                               |              |
| cover_image_url | text, null                                   |              |
| status          | enum('draft','published'), not null, default 'draft' | FR-022 |
| published_at    | timestamptz, null                            |              |
| author_id       | uuid, FK → users.id, not null                 |              |

**`testimonials`**

| Kolom        | Tipe                                             | Keterangan |
| ------------- | --------------------------------------------------- | ------------ |
| id            | uuid, PK                                           |              |
| member_id     | uuid, FK → member_profiles.id, not null             |              |
| content       | text, not null                                     |              |
| status        | enum('pending','approved','rejected'), not null, default 'pending' | FR-026/027 |
| reviewed_by   | uuid, FK → users.id, null                           |              |
| reviewed_at   | timestamptz, null                                  |              |

**`faqs`**

| Kolom       | Tipe                           | Keterangan |
| ------------ | ---------------------------------| ------------ |
| id           | uuid, PK                        |              |
| question     | text, not null                  |              |
| answer       | text, not null                  |              |
| order_index  | int, not null, default 0        |              |
| created_by   | uuid, FK → users.id, not null    |              |

**`dashboard_stats`** — **\[ASUMSI\]** angka statistik di Dashboard Guest (mis. "1.200+ Mahasiswa & alumni tergabung") dikurasi manual oleh Management, bukan selalu dihitung otomatis dari tabel lain (konsisten dengan komponen `Stat Item` di `draft_v1.pen`).

| Kolom       | Tipe                           | Keterangan                     |
| ------------ | ---------------------------------| ---------------------------------- |
| id           | uuid, PK                        |                                   |
| label        | text, not null                  | mis. "Mahasiswa & alumni tergabung" |
| value        | text, not null                  | mis. "1.200"                      |
| suffix       | text, null                      | mis. "+"                          |
| order_index  | int, not null, default 0        |                                   |
| updated_by   | uuid, FK → users.id, not null    |                                   |

**`audit_logs`** (FR-029)

| Kolom        | Tipe                            | Keterangan                        |
| ------------- | -----------------------------------| ------------------------------------- |
| id            | uuid, PK                          |                                      |
| actor_id      | uuid, FK → users.id, not null       |                                      |
| action        | text, not null                    | mis. "update", "deactivate"          |
| entity_type   | text, not null                    | mis. "member_profiles", "events"     |
| entity_id     | uuid, not null                    |                                      |
| changes       | jsonb, null                       | Snapshot before/after (ringkas)      |

## 4. Keputusan Desain & Asumsi

| ID     | Keputusan / Asumsi                                                                                                   | Alasan                                                                 |
| ------ | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| AD-01  | Guest tidak punya baris di `users`; pendaftaran event Guest disimpan sebagai data kontak lepas di `event_registrations`, dilengkapi field identitas opsional (`guest_campus`, `guest_major`, `guest_instagram`, `guest_batch_year`, `guest_gender`, `guest_domicile`) agar data demografi peserta non-Member tetap bisa direkap | FR-007 kini mengizinkan Guest mendaftar event tanpa akun                |
| AD-02  | **\[ASUMSI\]** Tidak ada entitas "approval" terpisah untuk Membership — verifikasi sepenuhnya via kolom OTP WhatsApp di `member_profiles`, sesuai jawaban SRS §10 #3 ("Otomatis Melalui WhatsApp") | FR-003/FR-004 sudah diubah dari alur persetujuan manual Management ke OTP otomatis |
| AD-03  | Tingkat keanggotaan (`membership_tier`) disimpan sebagai kolom aktif **dan** riwayat (`membership_tier_history`) dengan kolom `payment_reference` yang disiapkan kosong | SRS §10 #2 menyatakan versi berikutnya akan pakai payment gateway, walau versi ini manual (3.2 Out of Scope: Transaksi Digital) |
| AD-04  | "Tes Persiapan Kerja" dimodelkan sebagai entitas terpisah dari `lms_modules` (bukan sub-bagian modul)                 | Hasil wawancara menyebut keduanya sebagai dua sub-fitur LMS yang berbeda (2.1 dan 2.2) |
| AD-05  | Data CV (`cv_education_entries`, `cv_experience_entries`, `cv_skills`, serta `cv_summary`) disimpan di level identitas (`member_profiles`), bukan per dokumen CV. `member_cvs` hanya mencatat template yang dipakai + berkas hasil generate | Permintaan user: satu data identitas dipakai ulang setiap kali Member generate CV dengan template manapun, tanpa duplikasi input |
| AD-06  | Sisa kuota event dan status "lowongan kedaluwarsa" dihitung saat kueri (tidak disimpan sebagai kolom)                | Menghindari data tidak sinkron (FR-008, FR-021)                        |
| AD-07  | **\[ASUMSI\]** `dashboard_stats` berisi angka yang dikurasi manual, bukan dihitung otomatis dari tabel lain           | Mengikuti pola desain `Stat Item` pada `draft_v1.pen`; perlu dikonfirmasi apakah Management mau angka live atau kurasi manual |
| AD-08  | **\[ASUMSI\]** `gender` dibatasi ke `male`/`female`; `category` event dibatasi ke `seminar`/`workshop`/`olahraga`      | Mengikuti nilai yang tersurat di FR-006 dan data Membership; perlu dikonfirmasi apakah ada nilai lain |

## 5. Pertanyaan Terbuka untuk Fase Desain

| No | Pertanyaan                                                                                                 | Dampak jika berubah |
| -- | ------------------------------------------------------------------------------------------------------------ | --------------------- |
| 1  | Payment gateway "nantinya" (SRS §10 #2) — gateway apa, dan apakah perlu tabel transaksi pembayaran khusus sebelum rilis pertama? | Menentukan apakah `membership_tier_history.payment_reference` cukup atau perlu tabel `payments` penuh |
| 2  | Apakah event bisa berbayar di masa depan (ikut tren LMS premium), atau selamanya gratis sesuai BR-01?        | Menentukan apakah `event_registrations` perlu kolom status pembayaran |
| 3  | Apakah satu Member boleh mengerjakan satu `lms_test` lebih dari sekali (retake)?                              | Menentukan constraint unik pada `lms_test_attempts` |
| 4  | Apakah `dashboard_stats` perlu dihitung otomatis (live count) untuk sebagian metrik, mis. jumlah Member aktif? | Menentukan apakah entitas ini tetap manual atau sebagian digabung dengan view agregat |
| 5  | Dengan data CV di level identitas (AD-05), Member tidak bisa menyembunyikan sebagian riwayat pendidikan/pengalaman untuk template tertentu (mis. CV akademik vs CV kerja beda penekanan) — apakah ini dapat diterima untuk versi pertama? | Jika tidak, perlu kolom penanda per entri (mis. tag/kategori) atau tabel pivot `member_cv_items` yang memilih entri mana saja yang tampil di tiap `member_cvs` |

## 6. Traceability ke SRS

| Entitas                                                      | FR terkait                          |
| ------------------------------------------------------------ | -------------------------------------- |
| users, member_profiles, membership_tier_history               | FR-001 s.d. FR-005, BR-01 (lama)       |
| events, event_registrations, event_photos                     | FR-006 s.d. FR-010                     |
| lms_modules, lms_module_progress                               | FR-011, FR-012, FR-015                 |
| lms_tests, lms_test_questions, lms_test_attempts, lms_test_answers | FR-013, FR-014                     |
| cv_templates, member_cvs, cv_education_entries, cv_experience_entries, cv_skills | FR-016 s.d. FR-018      |
| job_postings                                                   | FR-019 s.d. FR-021                     |
| articles                                                       | FR-022, FR-023                         |
| testimonials                                                   | FR-026, FR-027                         |
| faqs                                                           | FR-028                                 |
| dashboard_stats                                                | FR-024, FR-025                         |
| audit_logs                                                     | FR-029                                 |

Implementasi awal (draf, belum final) tersedia di `backend/migrations/0002_schema.up.sql` / `0002_schema.down.sql` untuk divalidasi secara teknis.
