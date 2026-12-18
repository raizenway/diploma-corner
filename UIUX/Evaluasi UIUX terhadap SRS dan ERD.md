# Evaluasi UI/UX Diploma Corner terhadap SRS dan ERD

## Tindak lanjut · 18 Desember 2026 · SRS v0.9

**Status: revisi desain desktop, belum verifikasi aplikasi.** Bagian 1–5 di bawah merekam evaluasi awal terhadap v0.6, bukan daftar kekurangan terkini. Sumber data sekarang dirangkum di [UI Data Mapping](<UI Data Mapping.md>). Acuan visual: `draft_v1.pen`, `DESIGN.md` v0.5 dan spesifikasi UI v0.5. Salinan HTML dan file `.pen` lain tidak otomatis ikut berubah.

| Keputusan | Hasil revisi / pemeriksaan lanjutan |
|---|---|
| D01, D03 | Registrasi memuat sandi dan konfirmasi. FR-008 dan AD-09 menghitung peserta terdaftar serta hadir. Uji konkurensi dan perubahan presensi di aplikasi. |
| D02 | `display_name` belum terlihat di migrasi 0002. Docker tidak dapat dihubungi; skema aktif belum diverifikasi. Tidak ada migrasi baru. |
| D04 | Selesai di spesifikasi dan desain `reL0O`: skor dan jawaban benar tiap soal setelah submit saja, tanpa uraian. |
| D05 | Tautan aman khusus pendaftaran disetujui; cara distribusi dan validasi teknis belum ditentukan. |
| D06 | Dropdown per role, kelompok Administrasi dan pintasan FR-035 dirancang. Uji akses URL, fokus, logout dan perlindungan role tetap diperlukan. |

**Koreksi utama:** A01/A02 memakai halaman penuh `V2LXh`, `OEjPD`, `A5nzP`, bukan dialog. Form Tambah/Ubah modul lain mengikuti pola ini. A03–A07: koreksi audit, statistik dashboard, FAQ, akses pengguna dan profil. B01–B08: koreksi kolom, filter dan contoh data pada berkas utama. A08 baru sebagian: judul pekerjaan global dihapus dan email ditandai hanya baca. Verifikasi lanjutan mencakup entri riwayat CV, alur peserta/presensi, state formulir, responsivitas, dan otorisasi backend.

## Arsip evaluasi awal — SRS v0.6

## Dasar dan batas pemeriksaan

- Acuan bisnis: `../Requirement/Software Requirement Specifications.md` v0.6 **disetujui**, 17 Desember 2026, terutama §3.2, §5, §6.2–6.6 dan §7. Prioritas di bawah adalah urutan tindak lanjut audit, bukan perubahan MoSCoW.
- Acuan data: `../Requirement/ERD.md` v0.4 **draf** dan `../Requirement/ERD.dbml`. Pembanding teknis: berkas migrasi `../backend/migrations/0002_schema.up.sql`, bukan database berjalan. Kolom yang ada tidak otomatis memberi hak untuk mengeditnya. Kolom nullable tidak membatalkan kewajiban validasi aplikasi.
- Inventaris `draft_v1.pen`: 20 frame Publik & Member, 12 Management, empat catatan di State Frames, serta komponen terkait di System Design. Halaman Master Data tidak memuat frame tingkat atas. Pembanding `master-data.pen`: delapan master dan dua dialog event. ID tanpa nama berkas merujuk ke `draft_v1.pen`. `UI Revision Specification.md` §2–3 dan `DESIGN.md` dipakai sebagai pembanding, bukan pengganti SRS.
- Audit statis atas isi layer, label, kontrol dan contoh data. “Belum terlihat” berarti belum terbukti di desain yang diperiksa, bukan kepastian bahwa backend atau desain lain tidak memilikinya. `draft_v1_lms.pen` terpisah belum diperiksa. Tidak menguji runtime, API, database aktif, otorisasi, aksesibilitas atau performa. Dokumen ini bukan persetujuan perubahan.

## 1. Prioritas pertama — alur wajib dan konflik eksplisit

| ID / lokasi | Bukti dan dampak | Acuan dan tindak lanjut yang diusulkan |
|---|---|---|
| A01 · Buat Lowongan `V2LXh` | Ada kontrak, sistem kerja dan kontak, tetapi tidak ada tautan pendaftaran eksternal maupun jenis Loker/Magang yang terpisah. Hanya ada aksi Publish. Form tidak cukup untuk mengisi `external_registration_url` dan `posting_type` yang keduanya NOT NULL. | FR-019/020, ERD §3.5, DBML 401–428, SQL 329–338. Sediakan URL dan jenis secara eksplisit serta aksi simpan draf/terbitkan. Jangan menyimpulkan jenis dari kontrak atau mengganti URL dengan WA/email. Deskripsi dan kualifikasi tetap wajib di aplikasi. Logo, gaji, durasi, kontak opsional memiliki sumber. |
| A02 · Buat Event `OEjPD` | Satu tanggal/waktu, gabungan “Lokasi / Meeting Link”, tag bercampur kategori, tanpa narasumber dan aksi draf. Hybrid tidak bisa diisi secara jelas. | FR-006/030, SRS 305–308, ERD §3.2. [Digantikan oleh keputusan halaman penuh `V2LXh`] Referensi awal `master-data.pen` → `Ccxpw` dan `tjCLP` dipakai untuk memeriksa kelengkapan field karena sudah memuat mulai/selesai, lokasi dan tautan terpisah, kategori, hashtag, narasumber, poster, foto opsional dan status. Verifikasi kategori aktif, poster wajib, kuota positif, waktu selesai setelah mulai dan validasi sesuai mode. Jangan membangun dua formulir. |
| A03 · Log Audit `nGkks` | Tombol “Ekspor Log” bertentangan langsung dengan scope. Deskripsi hanya menyebut aksi Manajemen; contoh seluruhnya sukses. | FR-029/035, BR-04, ERD §3.6. Hilangkan ekspor dari rancangan implementasi. Tunjukkan juga gagal login dan akses ilegal, termasuk pelaku yang tidak diketahui bila `actor_id` kosong. Status “Sukses” dibahas di B04. |
| A04 · Dashboard `screen_b6wmycen` | Sertifikat, Lowongan Tersimpan dan “Kursus Diikuti” mengesankan enrollment. Modul terbaru bukan progres pribadi. “Belum Hadir” tidak membedakan terdaftar dan menunggu. | SRS §3.2, FR-015/025. Keluarkan sertifikat/bookmark/enrollment. Gunakan `event_registrations.status`, `attended_at`, `lms_module_progress` dan `lms_test_attempts` milik Member. Bedakan status pendaftaran dari presensi. |
| A05 · FAQ `screen_sf4s5a1c` | Jawaban menjanjikan OTP WhatsApp, seluruh LMS gratis, sertifikat dan formulir lamaran internal. Pengguna diarahkan ke proses yang tidak ada. | BR-03/05, FR-004/012/019/028, §3.2. Jawaban harus menjelaskan aktivasi langsung, akses sesuai tier, dan lamaran di situs perusahaan. Pertahankan pencarian. Jangan jadikan contoh jawaban lama sebagai data awal. |
| A06 · Pengguna `A43t55` | Daftar anggota tidak menunjukkan role atau akun Management; pencarian ada, filter role/tier/status tidak tampak. “Tambah Anggota” tidak menjelaskan pembuatan Management. Tidak terlihat hapus pending atau alur ubah tier. | FR-005/034, SRS 561. Tampilkan kedua role dari `users`, tier hanya untuk Member dari `member_profiles`; tunjukkan buat Management, edit, nonaktifkan, ubah tier, hapus khusus pending. Pending bukan hasil normal registrasi mandiri (ERD AD-02). |
| A07 · Profil dan sesi | Layar Member seperti dashboard dan editor CV, serta `A43t55`, `OEjPD`, `nGkks` masih menampilkan “Masuk”. Ada varian header Member/Admin, tetapi belum terlihat alur profil dua role, logout dan ubah sandi. | FR-002/036–038, SRS 579–597. Pakai header sesuai sesi. Member hanya bisa mengubah foto, nama lengkap, WA, Instagram dan domisili; Management hanya nama tampilan. Email hanya baca. Tunjukkan sandi saat ini, baru, konfirmasi, kegagalan dan logout ke Beranda. Lihat D02 untuk kendala migrasi. |
| A08 · CV `screen_d9kodzj2`, `screen_x2y4lxhu`, `screen_hrme9wr1`, `qPrgZ` | “Judul Pekerjaan” global tidak punya sumber. Email tampak seperti input lain. Pendidikan, pengalaman, keahlian terlihat di pratinjau tetapi kontrol tambah/ubah/hapus belum tampak. Pilih template baru catatan yang merujuk `cv_profiles`, tabel yang tidak ada. | FR-017/018/036, ERD §3.4. Jangan samakan judul global dengan `cv_experience_entries.role_title` per pengalaman. Bedakan email hanya baca; petakan ringkasan ke `member_profiles.cv_summary`, foto ke `profile_photo_url`, entri ke `cv_education_entries`, `cv_experience_entries`, `cv_skills`. Pilih dari `cv_templates.is_active`, lalu pratinjau dan unduh PDF. `member_cvs` bukan salinan seluruh profil. |

## 2. Kolom tanpa sumber dan nilai turunan

| ID / frame utama dan pembanding | Evaluasi | Rekomendasi sebelum implementasi |
|---|---|---|
| B01 · Modul `V67kGT` / `MTtVB`, Bank Soal `ztm81` / `czm5r`, FAQ `iPwVm` / `gZIR5` | Kolom dan filter Aktif/Nonaktif tidak memiliki sumber pada `lms_modules`, `lms_tests`, `faqs` (DBML 245, 276, 451). `access_tier` adalah hak akses, bukan status publikasi. | FR-011/013/028/035. Jangan implementasikan status/filter ini tanpa keputusan baru. FR-035 menyebut filter seperlunya, bukan kewajiban setiap tabel memiliki status. Status kategori dan template CV justru sah karena ada `is_active`. |
| B02 · Kategori `snND4` / `rPXSx` | `event_categories` tidak punya `slug`. `articles.slug` tidak berlaku untuk kategori. `created_by` adalah FK, bukan teks nama. | FR-030. Hilangkan slug dari lingkup implementasi kecuali ada aturan turunan yang disepakati. Ganti label teknis menjadi “Dibuat oleh”; ambil identitas dari relasi pengguna. |
| B03 · Template `jCPM3` / `nljEI` | Ada Deskripsi tanpa kolom `cv_templates.description`; tidak terlihat aksi pratinjau. Nama, layout key, aktif memiliki sumber. | FR-016. Prioritaskan pratinjau dari `preview_image_url` dan aktivasi. Jika deskripsi dimaksudkan sebagai teks bawaan developer per layout, dokumentasikan sumbernya dahulu; jangan anggap field editable. |
| B04 · Audit `nGkks` | `audit_logs` punya `action`, `entity_type`, `entity_id`, `changes`, `actor_id`, `created_at`, bukan kolom status. | FR-029. Belum ada aturan yang membuktikan “Sukses” untuk setiap aksi. Hilangkan atau sepakati pemetaan hasil dari data audit yang tersedia. Jangan menganggap seluruh aksi berhasil. |
| B05 · Lowongan `H1SBwB` / `T5JnHw`, `screen_bcjosze0`, `screen_mpga32wr` | Status persisten hanya `draft/published`. “Kedaluwarsa” dapat dihitung; “Ditutup” sebagai status manual tidak didukung. Filter publik mencampur Magang dengan Full-time/Part-time. Contoh kartu Juni 2026 sudah lewat pada tanggal acuan SRS. | FR-019–021, ERD §3.5. Bedakan `posting_type` dari `employment_type` dan `work_system`. Gunakan filter Semua/Loker/Magang. Bila FR-021 diterapkan, daftar publik hanya `status='published' AND application_deadline >= now()`. Pertahankan aksi eksternal di detail. |
| B06 · Artikel `trDm4` / `I3bs5a`, `screen_2nlqfozk`, `screen_z9rg3u30` | Kutipan sah sebagai awal `articles.content` (ERD §3.6). “5 menit baca” belum punya aturan. | FR-022/023. Jangan buat kolom kutipan. Waktu baca perlu rumus terdokumentasi atau dihilangkan. Aksi bagikan sudah terlihat. |
| B07 · LMS `screen_lq53mxlh`, `screen_0c2gt4y3`, `screen_rzyngmdp` | Jumlah halaman tidak ada di `lms_modules`. Tanggal dapat berasal dari `updated_at`. Angka 100% di pembaca bisa berarti zoom, bukan progres. | FR-011/012/015. Jika jumlah halaman dipertahankan, dokumentasikan pembacaan metadata PDF; jangan menganggapnya data input. Progres berasal dari `lms_module_progress.status`, bukan persentase zoom. |
| B08 · Beranda `Zcq6e` | Struktur seksi sesuai FR-024. “Outdoor” bukan mode event; “Ba'da Maghrib” bukan jam mulai–selesai; episode/pekan tidak memiliki field tersendiri. “Gratis untuk mahasiswa diploma” mempersempit kesan akses. | BR-01, FR-006/008/024. Gunakan mode online/offline/hybrid dan jam WIB dari `scheduled_at`/`ends_at`. Jangan jadikan episode field baru. Tegaskan acara gratis dan terbuka untuk umum. Statistik dan testimoni statis sesuai ERD AD-07, tanpa tabel baru. |

## 3. Cakupan interaksi yang perlu dilengkapi

- **Masuk/registrasi** (`screen_f1s1ru99`, `screen_kobu26m5`, `qPrgZ`; FR-001/003/004/033): login email dan sandi tanpa pemilih role sudah sesuai. Identitas wajib registrasi terlihat lengkap, TTL dipisah menjadi dua input. Foto boleh menyusul. Belum terlihat penanda wajib, kesalahan per field, email duplikat, akun langsung aktif, akun terkunci setelah lima kegagalan, dan form reset lengkap beserta tautan kedaluwarsa/dipakai ulang. Catatan “minimal 8 karakter” belum ditemukan sebagai aturan SRS; jangan jadikan ketentuan tanpa dasar. Lihat D01.
- **Event** (`Ozksh`, `screen_y36jatwm`, `wUVDl`, `qPrgZ`, `d7nL9`; FR-007–010/031/032): sembilan identitas Guest sesuai `guest_*`. Dua frame detail bernama identik; bedakan alur Guest dan Member yang memakai profil. Perlihatkan jumlah daftar tunggu, perubahan kuota saat submit, sukses terdaftar/menunggu, penolakan ganda, pendaftaran ditutup saat mulai, pembatalan dan konfirmasi. Catatan kuota penuh belum berupa layar operasional. Pada Management belum terlihat daftar peserta, presensi sampai 15 menit setelah selesai, penandaan selesai dan foto dokumentasi. Aktor presensi masih **[ASUMSI]** di SRS.
- **LMS dan tes** (`screen_ffxij4ym`, `screen_xq7d4d8c`, katalog dan pembaca; FR-002/012–015): paket, timer dan riwayat terlihat. Belum terbukti pengalihan Guest, penolakan akses Premium dengan ajakan upgrade bagi Free, hasil langsung beserta pembahasan, dan progres modul. Contoh skor terbaik 85% lebih rendah dari percobaan 87%. Nilai 82% untuk 20/25 perlu ditinjau bila bobot seragam (80%); jangan menetapkan bobot tanpa keputusan. Pisahkan riwayat dari hasil langsung.
- **Master** (FR-035): sembilan titik masuk tersedia di `draft_v1.pen`, termasuk audit. Daftar bukan bukti alur pengelolaan lengkap. Periksa navigasi khusus Management, akses ditolak bagi Member/Guest, dialog tambah/ubah artikel, modul, paket beserta soal dan kunci, kategori serta CRUD FAQ. Jangan otomatis memberi aksi hapus pada semua master.
- **Lintas layar** (NFR-10/13/17, spesifikasi revisi UI §3): perlu bukti layout HP terutama registrasi, event dan tabel master; keadaan memuat, kosong, gagal, validasi dan sukses sesuai operasi. Samakan istilah seperti “Publish”, “Passing Score”, “Submit Pendaftaran” ke Bahasa Indonesia. Desain statis tidak membuktikan data aman saat gagal simpan.

## 4. Keputusan lintas dokumen yang belum selesai

| ID | Persoalan | Keputusan yang dibutuhkan |
|---|---|---|
| D01 | FR-003 (SRS 260) merinci identitas tetapi tidak menjelaskan pembuatan sandi awal. FR-001/004 mensyaratkan bisa login segera; §6.6 menyebut kredensial dari registrasi; `users.password_hash` wajib. Form hanya memuat identitas. | Bagaimana pengguna menetapkan sandi pertama? Jangan menambah input, OTP, sandi default atau pengiriman kredensial secara sepihak. |
| D02 | FR-036 dan ERD.md 68 serta DBML `users` memuat `display_name` Management, tetapi definisi `users` pada migrasi 0002 baris 32–44 belum memuatnya. | Verifikasi skema aktif dan riwayat migrasi sebelum integrasi profil. Ini ketidaksinkronan artefak, bukan bukti kondisi database produksi. |
| D03 | FR-008 (SRS 335–337), spesifikasi UI §2.1 dan catatan `qPrgZ` menghitung hanya `registered`. ERD AD-09 menghitung `registered + attended`. Setelah presensi, angka bisa berbeda meskipun pendaftaran sudah ditutup. | Sepakati definisi untuk tampilan setelah presensi. Jangan menghitung `waiting` sebagai kursi terpakai. FIFO sudah tercantum dalam FR-009; jangan melabelinya sekadar usulan di UI. |
| D04 | FR-014 (SRS 409) menyebut pembahasan. `lms_test_questions` menyediakan opsi dan kunci, bukan uraian pembahasan. | Apakah membandingkan pilihan dengan kunci cukup, atau dibutuhkan penjelasan tertulis? Jangan membuat field pembahasan sebelum definisinya disepakati. |
| D05 | FR-009 mengizinkan Guest membatalkan pendaftaran; AD-01 menyatakan Guest tanpa akun. Mekanisme pembuktian kepemilikan pendaftaran belum jelas di layar. | Tentukan cara Guest berwenang membuka dan membatalkan pendaftaran sendiri sebelum merancang interaksi. Jangan mengandalkan identitas yang mudah ditebak. |

## 5. Koreksi referensi frame yang diusulkan

| Frame | Rujukan utama yang tepat |
|---|---|
| Daftar/Detail Artikel | FR-023, bukan FR-020 (pencarian lowongan) |
| FAQ Publik | FR-028, bukan FR-029 (audit) |
| Pilih Template, Pratinjau dan Unduh CV | FR-018; FR-017 untuk data profil |
| Daftar Lowongan | FR-020; FR-021 bila penyembunyian otomatis dicakup. FR-019 untuk publikasi dan sumber data |
| Detail Event dan form Guest | Tambahkan FR-007 bersama FR-008; FR-006 sebagai sumber data |
| Progress Tes dan Dashboard Member | Tambahkan FR-015 bersama FR-014 atau FR-025 sesuai layar |
| Keadaan kuota penuh | Tambahkan FR-008 pada nama frame |

**Urutan tindak lanjut:** putuskan D01–D05 dan acuan form event; tinjau koreksi A/B dan cakupan interaksi; setelah persetujuan baru revisi desain beserta dokumentasinya. Jika fitur di luar cakupan ingin dipertahankan, ajukan perubahan SRS terlebih dahulu. Tidak ada perubahan desain, requirement, ERD, migrasi atau implementasi dalam audit ini.
