# UI Data Mapping — Diploma Corner

v0.2 · 18 Desember 2026 · ID layar dan state mengikuti register §6.7. Acuan desain: [SRS v0.10](<../Requirement/Software Requirement Specifications.md>), [ERD](../Requirement/ERD.md), [DBML](../Requirement/ERD.dbml), [DESIGN](DESIGN.md). Pemetaan target, bukan bukti implementasi. Berlaku bagi tampilan daftar, detail, form, dialog dan keadaan kosong di `draft_v1.pen`.

**Konvensi:** kolom tanpa awalan mengikuti tabel di kolom sumber; → berarti relasi; Σ berarti hasil kueri, bukan kolom baru. ID, audit waktu dan identitas pelaku diisi sistem, bukan input bebas. Validasi bisnis tetap mengikuti SRS meskipun kolom nullable. Jam ditampilkan WIB. Filter, pencarian, pilihan tab, zoom, pagination, dialog, tombol, konfirmasi, status proses dan pesan validasi adalah keadaan UI, bukan atribut entitas. Jangan tampilkan hash atau token sebagai isi tabel atau log.

## Akun dan akses

| Layar / FR | Elemen | Sumber dan batasan |
|---|---|---|
| Masuk · 001/002 | Email, kata sandi, terkunci | `users.email`, verifikasi terhadap `users.password_hash`; `failed_login_count`, `locked_until`. Role dari `users.role`, bukan pilihan. |
| Registrasi · 003/004 | Email, sandi, konfirmasi, akun aktif | `users.email`, `password_hash`, `status=active`, `role=member`. Wajib sama sebelum simpan. Konfirmasi tidak disimpan. Tanpa OTP. |
| Registrasi, Profil · 003/036 | Nama, WhatsApp, Instagram, tempat dan tanggal lahir, domisili, alamat asal, kampus, jurusan, angkatan, alasan, jenis kelamin | `member_profiles`: `full_name`, `whatsapp_number`, `instagram_handle`, `birth_place`, `birth_date`, `domicile_city`, `origin_address`, `campus`, `major`, `batch_year`, `registration_reason`, `gender`. Seluruhnya wajib saat daftar. Foto opsional `profile_photo_url`. |
| Profil · 036 | Hak edit | `member_profiles.user_id → users.id`. Member hanya foto, nama, WA, Instagram, domisili. Management hanya `users.display_name` (D02). Email, role, tier dan status bukan input profil. |
| Reset, ubah sandi · 033/038 | Email, token, sandi lama/baru, konfirmasi | `users.email`, `password_reset_token_hash`, `password_reset_expires_at`, `password_hash`. Reset satu kali lewat email. Ubah dari profil membutuhkan sandi lama; kosongkan input setelah berhasil. |
| Header · 002/034/035/037 | Avatar, menu, pintasan, keluar | Sesi dan `users.role`. Guest: Masuk. Member: Profil, CV, Logout. Management: Profil, delapan master, Manajemen Pengguna, Log Audit, Logout. Logout mengakhiri sesi, kembali ke Beranda. |
| Manajemen Pengguna · 005/034 | Nama, email, role, tier, status | `users.display_name` untuk Management atau `member_profiles.full_name`; `users.email`, `role`, `status`; `member_profiles.membership_tier` hanya Member. Riwayat `membership_tier_history`. Cari nama/email; filter role, tier, status. Hapus hanya pending, jangan nonaktifkan akun Management sendiri. |

## Event

| Layar / FR | Elemen | Sumber dan batasan |
|---|---|---|
| Master, daftar, beranda, detail · 006/024/035 | Judul, deskripsi, mode, mulai, selesai, kuota, status, poster | `events.title`, `description`, `mode`, `scheduled_at`, `ends_at`, `quota_total`, `status`, `poster_url`. Poster wajib, waktu mulai tidak lampau saat dibuat, selesai setelah mulai, kuota positif. Status draf tidak untuk publik. |
| Form dan detail · 006/030 | Kategori, hashtag, lokasi, tautan, narasumber, peran, foto | `events.category_id → event_categories.name` (pilihan baru hanya aktif), `hashtag_prefix`, `hashtag_suffix` opsional; `location_text` offline, `online_link` online, keduanya hybrid; `speaker_name`, `speaker_role`, `speaker_photo_url` opsional untuk foto. |
| Kategori · 030/035 | Nama, aktif, dibuat oleh | `event_categories.name`, `is_active`, `created_by → users.display_name`. Tidak ada slug kategori. |
| Daftar Guest · 007 | Nama, WA, email, kampus, jurusan, Instagram, angkatan, gender, domisili | `event_registrations`: `guest_full_name`, `guest_whatsapp`, `guest_email`, `guest_campus`, `guest_major`, `guest_instagram`, `guest_batch_year`, `guest_gender`, `guest_domicile`. Semua wajib. Member memakai `member_id → member_profiles.id`, bukan duplikasi data Guest. |
| Kuota · 007–009 | Sisa kursi, antrean, tombol | Σ per `event_id`: `quota_total − COUNT(*) FILTER (WHERE status IN ('registered','attended'))`. Antrean = jumlah `waiting`. Sebelum mulai: nol → Daftar Tunggu; setelah mulai kedua jalur ditutup. Pembatalan peserta terdaftar mempromosikan `waiting` tertua menurut `created_at` sebelum mulai. |
| Peserta · 009/010/031/032 | Pembatalan, kehadiran, dokumentasi | `event_registrations.status`, `cancelled_at`, `attended_at`, `attended_by`. Guest: tautan aman khusus registrasi, konfirmasi sebelum batal (D05). Presensi dari mulai hingga selesai +15 menit, aktor Management **[ASUMSI]**. `events.completed_at`, `event_photos.photo_url`, `caption`. |

## LMS dan CV

| Layar / FR | Elemen | Sumber dan batasan |
|---|---|---|
| Modul · 011/012/035 | Judul, deskripsi, tier, PDF, urutan, pembaruan | `lms_modules.title`, `description`, `access_tier`, `pdf_url`, `order_index`, `updated_at`. Satu PDF; tier bukan status. Guest ke login, Member Free tidak menerima materi Premium. |
| Progres · 015/025 | Status belajar, terakhir dibuka | `lms_module_progress.status`, `last_viewed_at` per `member_id`, `module_id`. Tidak ada enrollment, sertifikat atau persentase progres dari zoom. |
| Paket · 013/014/035 | Nama, deskripsi, tier, durasi, batas lulus, jumlah soal | `lms_tests.title`, `description`, `access_tier`, `duration_minutes`, `passing_score`; Σ jumlah `lms_test_questions` per `test_id`. Tidak ada status aktif. |
| Editor soal dan pengerjaan · 013/014 | Soal, opsi, kunci, urutan | `lms_test_questions.question_text`, `option_a`–`option_d`, `correct_option`, `order_index`. Urutan pengerjaan acak. Jangan kirim kunci saat pengerjaan. Setelah submit, `correct_option` memilih teks `option_a`–`option_d` yang sesuai pada soal tersebut. Tampilkan hanya jawaban benar, tanpa uraian. |
| Hasil · 014/015 | Jawaban, skor, waktu, percobaan | `lms_test_answers.selected_option` per `attempt_id` dan `question_id`; `lms_test_attempts.score`, `started_at`, `submitted_at`. Σ durasi = selisih waktu, jumlah percobaan = jumlah baris per Member/paket, terbaik = MAX skor dinilai, lulus bila skor ≥ batas paket. |
| Template · 016/018/035 | Nama, pratinjau, aktif, layout | `cv_templates.name`, `preview_image_url`, `is_active`, `layout_key`. Layout bawaan developer. Management pratinjau dan ubah aktivasi; Member hanya memilih yang aktif. |
| Editor CV · 017/036 | Kontak, foto, ringkasan | Profil Member di atas dan `member_profiles.cv_summary`. Email hanya baca. Tidak ada `cv_profiles` atau jabatan global. |
| Riwayat CV · 017 | Pendidikan, pengalaman, keahlian | `cv_education_entries`: `institution`, `degree`, `major`, `start_year`, `end_year`, `order_index`; `cv_experience_entries`: `organization`, `role_title`, `start_date`, `end_date`, `description`, `order_index`; `cv_skills.skill_name`. Tambah/ubah/hapus per `member_id`, dipakai lintas layout. |
| Pratinjau dan unduh · 018 | PDF | `member_cvs.member_id`, `template_id`, `generated_file_url`, profil terkini. Jangan jadikan ukuran contoh berkas sebagai atribut bisnis. |

## Konten dan audit

| Layar / FR | Elemen | Sumber dan batasan |
|---|---|---|
| Lowongan · 019–021/035 | Posisi, perusahaan, lokasi, jenis, kontrak, sistem kerja | `job_postings.title`, `company_name`, `location_text`, `posting_type` (loker/magang), `employment_type`, `work_system`. Pencarian posisi/perusahaan dan filter jenis; jangan turunkan jenis dari kontrak. |
| Lowongan · 019–021 | Deskripsi, kualifikasi, tautan, tenggat, status | `description`, `qualification`, `external_registration_url`, `application_deadline`, `status` pada `job_postings`. Wajib di form. Hanya draf/terbit. Σ kedaluwarsa jika `application_deadline < now()`; FR-021 Could. Lamaran eksternal. |
| Lowongan · 019 | Logo, gaji, durasi, email, WA | `job_postings.company_logo_url`, `salary_text`, `duration_text`, `contact_email`, `contact_whatsapp` opsional. |
| Artikel · 022/023/035 | Judul, isi, kutipan, sampul, status, tanggal, tautan | `articles.title`, `content`, awal `content` (Σ), `cover_image_url`, `status`, `published_at`, `slug`. Hanya terbit untuk publik. Bagikan tautan, tanpa bookmark. |
| Beranda · 024/026/027 | Statistik, testimoni, agenda, dokumentasi, lowongan, artikel | Dua pertama statis developer. Lainnya dari event terbit mendatang, `event_photos` event selesai, lowongan dan artikel terbit. Tidak ada moderasi testimoni. |
| FAQ · 028/035 | Pertanyaan, jawaban, urutan | `faqs.question`, `answer`, `order_index`. Cari pertanyaan. Tidak ada status. |
| Audit · 029/035 | Waktu, pelaku, aksi, entitas, detail | `audit_logs.created_at`, `actor_id → users` (bisa kosong), `action`, `entity_type`, `entity_id`, `changes`. Hanya baca; tanpa ekspor, status sukses buatan, atau rahasia. |

## Validasi sebelum integrasi

- D02: `users.display_name` ada di DBML, tidak ada pada migrasi 0002. Verifikasi PostgreSQL aktif sebelum perubahan fisik.
- D04: uji bahwa kunci hanya terlihat pada hasil percobaan yang sudah dikumpulkan, bukan saat pengerjaan. D05: mekanisme distribusi dan validasi token belum ditentukan. Jangan memakai token reset sandi untuk pembatalan.
- FR-035: uji kedua jalur untuk sembilan tujuan sesuai §6.3 SRS, termasuk daftar kosong. Sembunyikan kontrol pengelolaan untuk Guest/Member; otorisasi tetap diperiksa server. Uji 1440 dan 390 px, validasi gagal, sukses, kosong dan akses ditolak.
