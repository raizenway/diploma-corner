# Spesifikasi Revisi UI/UX

**Versi dokumen** v0.7 · **Status** Draf · **Diperbarui** 18 Desember 2026

**Acuan** [SRS v0.10](<../Requirement/Software Requirement Specifications.md>) (disetujui, FR-001 s.d. FR-038), [ERD v0.5](../Requirement/ERD.md) (draf), dan [Design System](DESIGN.md).

## Riwayat Dokumen

| Versi UI | Tanggal dokumen | Acuan SRS | Perubahan | Sumber |
| --- | --- | --- | --- | --- |
| v0.1 | 13 Des 2026 | v0.5 | Menetapkan penamaan frame, memetakan layar lama dan baru, serta merinci revisi layar publik, Member, Management, LMS, CV, dan keadaan UI. | Commit `0a80bf9` pada 15 Des 2026 |
| v0.2 | 17 Des 2026 | v0.6 | Menambahkan menu avatar per peran, halaman Profil, batasan kolom yang dapat diubah, Logout, dan Ubah Kata Sandi (§2.8, FR-036–038). | Commit `8652ac0` |
| v0.3 | 18 Des 2026 | v0.7 (draf) | Menambahkan akses Management ke delapan Master dan Log Audit dari avatar serta halaman fitur (§2.8–2.9, FR-035). Memulai pencatatan versi dokumen. | Arahan 18 Des 2026 |
| v0.4 | 18 Des 2026 | v0.9 | Registrasi, kuota, pembatalan, kunci sesudah tes, Administrasi dan kolom Master (FR-003/008/009/014/034/035). | CR-08/09 dan [Pemetaan UI](<UI Data Mapping.md>) |
| v0.5 | 18 Des 2026 | v0.9 | §2.11: halaman CRUD penuh mengikuti `V2LXh` (FR-035 dan FR tiap modul). | Arahan langsung pengguna |
| v0.6 | 18 Des 2026 | v0.9 | §2.9: tampilkan pintasan pada layar asal tanpa duplikasi daftar. | Arahan pengguna |
| v0.7 | 18 Des 2026 | v0.10 | §1: ID stabil untuk 55 layar dan state dalam 15 fitur. | CR-10 |

Nomor v0.1 dan v0.2 ditetapkan secara retrospektif berdasarkan tanggal pada dokumen di Git. Versi UI berjalan terpisah dari SRS. Untuk setiap revisi isi, naikkan versi UI, perbarui tanggal dan status di atas, lalu tambahkan baris yang menyebut bagian dan FR terdampak.

**Cakupan penerapan** — Inventaris awal menggunakan frame Beranda, ekspor `UIUX/beranda.html`, dan `prototype.html`. Target desain mencakup `draft_v1.pen` (Beranda dan System Design), `draft_v1_lms.pen` (LMS), dan `master-data.pen` (Management). Gunakan `draft_v1.pen` sebagai acuan revisi lintas peran dan [UI Data Mapping](<UI Data Mapping.md>) untuk sumber data. Ekspor dan berkas terpisah adalah pembanding historis, bukan kontrak data.

## 1. Konvensi Penamaan Frame

Gunakan **`[KOD-XXX] [ID requirement] Nama Layar`**, misalnya `[UM-001] [FR-034, FR-005] Manajemen Pengguna`. Register lengkap terdapat di SRS §6.7. Nomor berurutan per fitur lintas halaman, termasuk state. ID melekat pada layar, bukan posisi di kanvas. Frame sistem, wadah, komponen, dan layer internal tidak dikodifikasi.

### 1.1 Pemetaan layar publik dan Management

| Nama lama (teramati) | Nama baru |
| --- | --- |
| Page `Member or Guest` | Page `Publik & Member` |
| Frame `Beranda` | `[DSH-001] [FR-024] Beranda Publik` |
| (seksi Weekly Routine pada prototype/frontend lama) | — dihapus dari Beranda, kegiatan rutin dimodelkan sebagai Event biasa |
| Halaman `Beranda Tamu` (prototype) | — dihapus; satu Beranda publik FR-024 |
| `Buat Acara Baru` | `[EVT-006] [FR-006, FR-030, FR-035] Membuat Event` |
| Detail event Guest / Member | `[EVT-002] [FR-007, FR-008] Detail Event` / `[EVT-003] [FR-007, FR-008] Pendaftaran Guest` |
| `Manajemen Anggota` | `[UM-001] [FR-034, FR-005] Manajemen Pengguna` |
| `Katalog LMS` | `[LMS-001] [FR-011, FR-012] Katalog Modul` |
| Detail kursus / Ruang Belajar | `[LMS-002] [FR-012] Detail Modul` / `[LMS-003] [FR-012] Belajar Modul` |
| `LMS Test Persiapan Kerja` | `[TES-001] [FR-013, FR-014] Paket Tes` |
| `CV Builder` / Pratinjau / Unduh | `[CV-001] [FR-017] Editor Profil CV`, `[CV-003] [FR-018] Pratinjau CV`, `[CV-004] [FR-018] Unduh CV` |
| Daftar/lowongan publik | `[LKR-001] [FR-020, FR-021] Daftar Lowongan` |
| `Buat Lowongan Kerja` | `[LKR-004] [FR-019] Membuat Lowongan` |
| Daftar/detail artikel | `[ART-001] [FR-023] Daftar Artikel` / `[ART-002] [FR-023] Detail Artikel` |
| `Dashboard Member` | `[DSH-002] [FR-015, FR-025] Dashboard Member` |
| Halaman FAQ publik | `[FAQ-001] [FR-028] FAQ Publik` |
| `Audit Log` (prototype) | `[AUD-001] [FR-029, FR-035] Log Audit (Master)` |

### 1.2 Acuan master dan state

| Frame baru | FR | Kebutuhan isi |
| --- | --- | --- |
| `[EVT-005] [FR-006, FR-035] Master Event` | FR-035 | Daftar event (status draft/terbit/selesai), cari/filter, aksi peserta/presensi/dokumentasi |
| `[LKR-003] [FR-019, FR-035] Master Lowongan` | FR-035 | Daftar lowongan draft/terbit/kedaluwarsa, aksi ubah, tanpa status tutup manual |
| `[ART-003] [FR-022, FR-035] Master Artikel` | FR-035 | Daftar artikel draft/terbit |
| `[LMS-004] [FR-011, FR-035] Master Modul` | FR-035 | Daftar modul PDF + tier + urutan tampil |
| `[BS-001] [FR-013, FR-035] Master Bank Soal` | FR-035 | Daftar paket soal (banyak paket) → kelola soal per paket |
| `[CV-005] [FR-016, FR-035] Master Template CV` | FR-035 | Daftar layout tetap developer, aktif/nonaktif |
| `[KAT-001] [FR-030, FR-035] Master Kategori Event` | FR-035 | CRUD kategori dinamis |
| `[FAQ-002] [FR-028, FR-035] Master FAQ` | FR-035 | CRUD FAQ (laman CRUD FAQ yang selama ini tidak ada di UI) |
| `[CV-002] [FR-018] Pilih Template CV` | FR-018 | Galeri/pratinjau template aktif lalu generate PDF — frame ini belum ada pada desain lama |
| `[AUT-003] [FR-033] Lupa Kata Sandi` + `[AUT-004] [FR-033] Atur Ulang Kata Sandi` | FR-033 | Form email → tautan/kode sekali pakai → kata sandi baru |
| `[EVT-004] [FR-007, FR-008, FR-009] Keadaan Kuota Penuh` (state) | FR-008/FR-009 | Tombol "Daftar Tunggu", jumlah antrean, keterangan naik kursi bila ada pembatalan |
| `[PRF-001] [FR-036, FR-038] Edit Profil Member` / `[PRF-002] [FR-036, FR-038] Edit Profil Management` | FR-036, FR-038 | Varian Member dan Management, mode lihat dan edit, formulir ubah kata sandi |

## 2. Perubahan per Layar

### 2.1 Beranda Publik (FR-024)
- Urutan seksi mengikuti pen terkini: Hero/Introduction → Statistik → Acara Mendatang → Dokumentasi → Testimoni → Peluang Karier Terbaru (preview loker) → Artikel Terbaru → CTA. Seksi Weekly Routine **dihapus**.
- Kartu event: mode hanya `Online`/`Offline`/`Hybrid` (kartu "Outdoor" menjadi Offline), label episode (`Eps. 2`, `Pekan ke-3`) **dihapus**, gambar utama adalah poster event, waktu tampil adalah jam nyata mulai–selesai (teks "Ba'da Maghrib" diganti jam konkret), sisa kursi = kuota dikurangi jumlah peserta terdaftar dan hadir; bila kuota 0 tampil "Penuh — daftar tunggu tersedia".
- Statistik dan testimoni tetap statis developer (tidak ada label edit oleh Management).
- Kartu lowongan: wajib menampilkan perusahaan, lokasi, tipe kontrak, sistem kerja, tenggat; gaji/durasi opsional. Tanggal contoh kedaluwarsa (Juni 2026) diperbarui ke tanggal dummy masa depan.
- CTA utama: "Daftar Sekarang" menuju registrasi (bukan WhatsApp).

### 2.2 Autentikasi & Registrasi (FR-001 s.d. FR-005, FR-033, FR-034)
- Login: **hapus pemilih role** "Masuk sebagai Management/Member"; **hapus** "Masuk via WhatsApp"; tambahkan tautan "Lupa kata sandi?" ke frame FR-033.
- Registrasi: buat dan konfirmasikan kata sandi. Jika berbeda, tampilkan kesalahan tanpa membuat akun. Konfirmasi tidak disimpan. Seluruh field diberi tanda wajib (*) sesuai Q6 (semua wajib), foto profil opsional dengan catatan "dapat menyusul". Placeholder email tidak lagi `@polban.ac.id` (pendaftaran terbuka semua kampus/jurusan).
- Frame **Verifikasi Nomor/OTP dihapus** dari desain (BR-03: langsung aktif); diganti state sukses "Akun aktif — silakan masuk".
- Manajemen Pengguna (FR-034): tabel akun Management **dan** Member dengan filter role/tier/status + pencarian nama/email; aksi buat akun Management, ubah tier, nonaktifkan/aktifkan, hapus akun pending. Badge "Mahasiswa/Alumni" dihapus (tidak ada pembedaan role tersebut).

### 2.3 Event (FR-006 s.d. FR-010, FR-030 s.d. FR-032)
- Form Buat Event: radio mode **Online/Offline/Hybrid** dengan kolom lokasi/tautan yang aktif sesuai mode (hybrid: keduanya wajib); kategori berupa **dropdown dari Master Kategori** (bukan teks tag bebas); unggah **poster wajib** + foto pembicara opsional; jadwal = tanggal & jam mulai **dan selesai**; hashtag opsional.
- Detail event: tampilkan poster, mode, rentang waktu, lokasi/tautan sesuai mode, narasumber (+foto bila ada), sisa kursi, dan jumlah daftar tunggu bila ada. Form Guest: seluruh field bertanda wajib. Keadaan kuota penuh: tombol menjadi "Daftar Tunggu" dengan penjelasan promosi FIFO bila ada pembatalan (FR-009).
- Pembatalan (FR-009): Guest membuka tautan aman khusus pendaftaran dan mengonfirmasi. Tolak token tidak valid atau tidak sesuai; membuka tautan saja tidak membatalkan. Saluran distribusi belum ditentukan.
- Presensi (FR-031): pada daftar peserta Management, aksi catat hadir aktif selama acara s/d +15 menit setelah selesai; status peserta menampilkan terdaftar/daftar tunggu/hadir/batal.

### 2.4 LMS & Tes (FR-011 s.d. FR-015)
- Katalog: kartu modul hanya **judul, deskripsi singkat, penanda Free/Premium**, terurut nomor urut tampil. Hapus kategori kursus, durasi minggu/jam, level, harga, jumlah peserta, dan label sertifikat.
- Detail modul: **satu PDF** — tampilkan pratinjau/unduh PDF, tombol tandai selesai/progres. Hapus seksi video/baca, form nama/email/S&K, durasi materi, dan "Ikuti Kursus Ini" (tidak ada enrollment).
- Tes: daftar **beberapa paket**, tiap paket menampilkan durasi dan nilai kelulusan; halaman pengerjaan dengan timer sesuai durasi paket; penjelasan **boleh mengerjakan ulang**; hapus seluruh elemen sertifikat dan penanda "ragu-ragu".
- Hasil tes (FR-014): sesudah pengumpulan tampilkan skor dan jawaban benar tiap soal dari opsi sesuai kunci, tanpa uraian. Jangan tampilkan kunci selama tes.
- Guest membuka menu Class diarahkan ke login (FR-002/BR-05) — siapkan state pengalihan tersebut.

### 2.5 Template CV (FR-016 s.d. FR-018)
- Tambahkan frame **Pilih Template** (galeri pratinjau layout aktif). Editor memuat: data kontak profil, ringkasan, pendidikan, pengalaman, keahlian, dan **unggah foto profil**; field "Judul Pekerjaan" dihapus.
- Pratinjau A4 tetap; unduhan **PDF saja** — hapus pilihan DOCX dan tombol "Bagikan CV".

### 2.6 Info Loker/Magang (FR-019 s.d. FR-021)
- Daftar publik: pencarian posisi/perusahaan + filter **jenis (loker/magang)** saja (hapus filter jurusan). Tiap kartu: perusahaan, posisi, lokasi, tipe kontrak, sistem kerja, gaji/durasi bila terisi, tenggat.
- Detail lowongan: **hapus form lamaran internal + unggah CV**; ganti dengan tombol "Lamar di Situs Perusahaan" (tautan eksternal) dan kontak perusahaan bila terisi. Hapus tombol simpan/bookmark.
- Form Buat Lowongan: field wajib perusahaan, posisi, jenis (Loker/Magang), lokasi, tipe kontrak, sistem kerja, deskripsi, kualifikasi, tenggat, tautan eksternal; gaji, durasi, logo, kontak opsional; pilihan simpan **draft**/terbitkan.

### 2.7 Artikel, FAQ, Dashboard Member, Audit (FR-022 s.d. FR-029)
- Artikel: hapus filter kategori; kartu = sampul, judul, kutipan awal isi, tanggal; detail memiliki tombol **Bagikan** saja (hapus tersimpan/bookmark dan label author tim).
- FAQ: pencarian pertanyaan dipertahankan; kontak bantuan statis. CRUD FAQ hanya di Master FAQ (FR-035).
- Dashboard Member: hapus kartu Sertifikat dan Lowongan Tersimpan; tambahkan status pendaftaran event (terdaftar/daftar tunggu/hadir) dan progres modul PDF.
- Testimoni: frame kirim-testiomoni dan moderasi **dihapus** (FR-026/FR-027 Won't). Log Audit: **hapus tombol Ekspor Log**, tampilkan pelaku sistem untuk aksi non-pengguna.

### 2.8 Menu profil dan halaman Profil (FR-017, FR-018, FR-035–038)

Tambahkan komponen **Profile Dropdown** ke System Design → Components untuk digunakan pada header setelah login. Klik ikon profil untuk membuka atau menutup menu. Klik di luar atau tekan Escape untuk menutupnya. Escape mengembalikan fokus ke ikon profil.

| Peran | Urutan menu |
| --- | --- |
| Member | Profil → CV → Logout |
| Management | Profil → Master Data (delapan Master) → Administrasi (Manajemen Pengguna, Log Audit) → Logout |
| Guest | Menu profil tidak ditampilkan |

- **Profil** membuka data akun sendiri. Tampilkan email sebagai teks hanya baca. Tombol **Edit Profil** membuka kolom yang diizinkan sesuai FR-036. Gunakan **Simpan** untuk menerapkan perubahan atau **Batal** untuk membuang suntingan.
  - **Member** hanya dapat mengubah foto profil, nama lengkap, WhatsApp, Instagram, dan domisili. Email, tempat dan tanggal lahir, kampus, jurusan, angkatan, jenis kelamin, alamat asal, dan alasan mendaftar hanya dapat dibaca.
  - **Management** hanya dapat mengubah nama tampilan. Email hanya dapat dibaca.
- **CV** membuka Editor Profil CV (FR-017) dengan akses ke pemilihan template, pratinjau, dan unduhan PDF (FR-018). Sembunyikan item ini untuk Management.
- **Logout** mengakhiri sesi dan mengarahkan pengguna ke Beranda Publik.
- **Ubah Kata Sandi** tersedia di halaman Profil kedua peran sebagai formulir terpisah dengan kolom kata sandi saat ini, kata sandi baru, dan konfirmasi kata sandi baru. Samarkan isian dan sediakan tautan **Lupa Kata Sandi** (FR-033).
- Pada kedua formulir, tampilkan kesalahan di dekat kolom terkait dan pesan berhasil setelah penyimpanan. Kosongkan kolom kata sandi setelah berhasil.

### 2.9 Akses Master dari avatar dan halaman fitur (FR-035)

- **Profile Dropdown · Management** — Setelah Profil, tampilkan label **Master Data** dan delapan tautan Master, lalu label **Administrasi** dengan Manajemen Pengguna dan Log Audit sesuai FR-034 dan FR-035 di [SRS](<../Requirement/Software Requirement Specifications.md>). Pisahkan Logout secara visual di akhir menu. Master Data adalah label kelompok. Pengguna dapat langsung memilih Master Event, Master Artikel, Master Lowongan, atau tujuan lainnya tanpa membuka submenu.
- **Satu daftar per fitur** — gunakan `Ozksh` (Event), `screen_2nlqfozk` (Artikel), `screen_bcjosze0` (Lowongan), `screen_lq53mxlh` (Modul), `screen_ffxij4ym` (Paket Tes) dan `screen_sf4s5a1c` (FAQ). Untuk template, acu state `yU91m`. Jangan duplikasi daftar di Management. Tampilkan kontrol sesuai peran; konteks Management tidak memberi akses belajar, mengerjakan tes atau membuat CV pribadi.
- **Pintasan halaman** — Tempatkan tombol outline berlabel sama dengan tujuan di samping judul daftar atau halaman utama fitur. Pada Daftar Event tampilkan dua tombol, **Master Event** dan **Master Kategori Event**. Pada Manajemen Pengguna tampilkan **Log Audit**. Ikuti pemetaan FR-035 untuk seluruh fitur lainnya.
- **Keadaan layar** — Pertahankan pintasan di luar daftar hasil agar tetap terlihat saat data kosong atau pencarian tidak menghasilkan data. Pada layar sempit, pindahkan tombol ke bawah judul dan izinkan daftar menu avatar bergulir vertikal.
- **Akses** — Tampilkan kedua jalur hanya untuk Management. Pemilihan item menutup dropdown dan membuka laman yang sama dengan pintasan fitur. Pertahankan menu Member dan Guest sesuai §2.8.

### 2.10 Kolom Master

Ikuti pemetaan field per modul. Modul, FAQ dan Bank Soal tanpa status aktif atau filter status. Kategori tanpa slug. Template CV menyediakan pratinjau dan aktivasi. Audit tanpa ekspor dan tanpa kolom sukses buatan. Tier tidak sama dengan status.

### 2.11 Halaman detail Master (FR-035)

- Tambah, lihat detail, dan ubah memakai **halaman penuh** mengikuti `V2LXh`, bukan dialog. Pertahankan header Management, judul/deskripsi, panel form, baris aksi, dan footer. Gunakan draf/terbit hanya bila didukung FR. Konfirmasi singkat boleh memakai pop-up.
- Berlaku untuk Event, Lowongan, Artikel, Modul, Paket Tes dan Soal, FAQ, Kategori Event. Pratinjau template juga satu halaman, tanpa membuat layout. Audit hanya baca. Tidak ada aksi hapus generik pada semua modul.
- Di `draft_v1.pen`, form Master berada pada halaman Management. `master-data.pen` hanya referensi lama. Sumber kolom dan hak akses mengikuti [UI Data Mapping](<UI Data Mapping.md>).

## 3. Keadaan UI (UI States)

Setiap frame form/daftar wajib memiliki keadaan: loading, sukses, kosong (empty state — sudah ada contoh baik di prototype untuk daftar kosong), galat validasi per field, tombol nonaktif (kuota penuh→daftar tunggu; acara sudah dimulai→pendaftaran ditutup), dan terlarang (laman master/manajemen pengguna dibuka Member/Guest). Frame responsif mobile untuk Beranda, detail event, dan form registrasi ditambahkan pada iterasi pen berikutnya (SRS §3.1 responsif HP/laptop; pen saat ini baru lebar desktop 1440).
