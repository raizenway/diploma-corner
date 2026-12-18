# Spesifikasi Revisi UI/UX

**Versi dokumen** v0.3 · **Status** Draf · **Diperbarui** 18 Desember 2026

**Acuan** [SRS v0.7](<../Requirement/Software Requirement Specifications.md>) (draf, FR-001 s.d. FR-038), [ERD v0.4](../Requirement/ERD.md) (draf), dan [Design System](DESIGN.md).

## Riwayat Dokumen

| Versi UI | Tanggal dokumen | Acuan SRS | Perubahan | Sumber |
| --- | --- | --- | --- | --- |
| v0.1 | 13 Des 2026 | v0.5 | Menetapkan penamaan frame, memetakan layar lama dan baru, serta merinci revisi layar publik, Member, Management, LMS, CV, dan keadaan UI. | Commit `0a80bf9` pada 15 Des 2026 |
| v0.2 | 17 Des 2026 | v0.6 | Menambahkan menu avatar per peran, halaman Profil, batasan kolom yang dapat diubah, Logout, dan Ubah Kata Sandi (§2.8, FR-036–038). | Commit `8652ac0` |
| v0.3 | 18 Des 2026 | v0.7 (draf) | Menambahkan akses Management ke delapan Master dan Log Audit dari avatar serta halaman fitur (§2.8–2.9, FR-035). Memulai pencatatan versi dokumen. | Arahan 18 Des 2026 |

Nomor v0.1 dan v0.2 ditetapkan secara retrospektif berdasarkan tanggal pada dokumen di Git. Versi UI berjalan terpisah dari SRS. Untuk setiap revisi isi, naikkan versi UI, perbarui tanggal dan status di atas, lalu tambahkan baris yang menyebut bagian dan FR terdampak.

**Cakupan penerapan** — Inventaris awal menggunakan frame Beranda, ekspor `UIUX/beranda.html`, dan `prototype.html`. Target desain mencakup `draft_v1.pen` (Beranda dan System Design), `draft_v1_lms.pen` (LMS), dan `master-data.pen` (Management). Perubahan navigasi v0.3 masih berupa spesifikasi.

## 1. Konvensi Penamaan Frame

Setiap frame layar mengikuti pola CLAUDE.md: **`[Module] [Requirement IDs] Frame Name`**, mis. `[Event] [FR-006, FR-008] Daftar Event`. Frame sistem tidak berubah nama: `Foundations`, `Brand Assets`, `Components`.

### 1.1 Peta renaming (nama lama → nama baru)

| Nama lama (teramati) | Nama baru |
| --- | --- |
| Page `Member or Guest` | Page `Publik & Member` |
| Frame `Beranda` | `[Dashboard Guest] [FR-024] Beranda Publik` |
| (seksi Weekly Routine pada prototype/frontend lama) | — dihapus dari Beranda, kegiatan rutin dimodelkan sebagai Event biasa |
| Halaman `Beranda Tamu` (prototype) | — dihapus; satu Beranda publik FR-024 |
| `Buat Acara Baru` | `[Event] [FR-006, FR-030] Membuat Event` |
| Detail event Guest / Member | `[Event] [FR-007, FR-008] Detail Event — Guest` / `— Member` |
| `Manajemen Anggota` | `[User Management] [FR-034, FR-005] Manajemen Pengguna` |
| `Katalog LMS` | `[LMS] [FR-011, FR-012] Katalog Modul` |
| Detail kursus / Ruang Belajar | `[LMS] [FR-011, FR-012] Detail Modul PDF` |
| `LMS Test Persiapan Kerja` | `[LMS Test] [FR-013, FR-014] Paket Tes` |
| `CV Builder` / Pratinjau / Unduh | `[Template CV] [FR-017] Editor Profil CV`, `[Template CV] [FR-018] Pratinjau & Unduh PDF` |
| Daftar/lowongan publik | `[Info Loker] [FR-020, FR-021] Daftar Lowongan` |
| `Buat Lowongan Kerja` | `[Info Loker] [FR-019] Membuat Lowongan` |
| Daftar/detail artikel | `[Artikel] [FR-023] Daftar Artikel` / `Detail Artikel` |
| `Dashboard Member` | `[Dashboard Member] [FR-025] Dashboard Member` |
| Halaman FAQ publik | `[FAQ] [FR-028] FAQ Publik` |
| `Audit Log` (prototype) | `[Audit] [FR-029, FR-035] Log Audit (Master)` |

### 1.2 Frame baru yang wajib ditambahkan di `.pen`

| Frame baru | FR | Kebutuhan isi |
| --- | --- | --- |
| `[Event] [FR-006, FR-031, FR-032, FR-035] Master Event` | FR-035 | Daftar event (status draft/terbit/selesai), cari/filter, aksi peserta/presensi/dokumentasi |
| `[Info Loker] [FR-019, FR-035] Master Lowongan` | FR-035 | Daftar lowongan draft/terbit/kedaluwarsa, aksi ubah/tutup |
| `[Artikel] [FR-022, FR-035] Master Artikel` | FR-035 | Daftar artikel draft/terbit |
| `[LMS] [FR-011, FR-035] Master Modul` | FR-035 | Daftar modul PDF + tier + urutan tampil |
| `[LMS Test] [FR-013, FR-035] Master Bank Soal` | FR-035 | Daftar paket soal (banyak paket) → kelola soal per paket |
| `[Template CV] [FR-016, FR-035] Master Template CV` | FR-035 | Daftar layout tetap developer, aktif/nonaktif |
| `[Event] [FR-030, FR-035] Master Kategori Event` | FR-035 | CRUD kategori dinamis |
| `[FAQ] [FR-028, FR-035] Master FAQ` | FR-035 | CRUD FAQ (laman CRUD FAQ yang selama ini tidak ada di UI) |
| `[Template CV] [FR-018] Pilih Template CV` | FR-018 | Galeri/pratinjau template aktif lalu generate PDF — frame ini belum ada pada desain lama |
| `[Autentikasi] [FR-033] Lupa Kata Sandi` + `[Autentikasi] [FR-033] Atur Ulang Kata Sandi` | FR-033 | Form email → tautan/kode sekali pakai → kata sandi baru |
| `[Event] [FR-008] Keadaan Kuota Penuh` (state) | FR-008/FR-009 | Tombol "Daftar Tunggu", jumlah antrean, keterangan naik kursi bila ada pembatalan |
| `[Profil] [FR-036, FR-038] Profil` | FR-036, FR-038 | Varian Member dan Management, mode lihat dan edit, formulir ubah kata sandi |

## 2. Perubahan per Layar

### 2.1 Beranda Publik (FR-024)
- Urutan seksi mengikuti pen terkini: Hero/Introduction → Statistik → Acara Mendatang → Dokumentasi → Testimoni → Peluang Karier Terbaru (preview loker) → Artikel Terbaru → CTA. Seksi Weekly Routine **dihapus**.
- Kartu event: mode hanya `Online`/`Offline`/`Hybrid` (kartu "Outdoor" menjadi Offline), label episode (`Eps. 2`, `Pekan ke-3`) **dihapus**, gambar utama adalah poster event, waktu tampil adalah jam nyata mulai–selesai (teks "Ba'da Maghrib" diganti jam konkret), sisa kursi dari peserta berstatus terdaftar; bila kuota 0 tampil "Penuh — daftar tunggu tersedia".
- Statistik dan testimoni tetap statis developer (tidak ada label edit oleh Management).
- Kartu lowongan: wajib menampilkan perusahaan, lokasi, tipe kontrak, sistem kerja, tenggat; gaji/durasi opsional. Tanggal contoh kedaluwarsa (Juni 2026) diperbarui ke tanggal dummy masa depan.
- CTA utama: "Daftar Sekarang" menuju registrasi (bukan WhatsApp).

### 2.2 Autentikasi & Registrasi (FR-001 s.d. FR-005, FR-033, FR-034)
- Login: **hapus pemilih role** "Masuk sebagai Management/Member"; **hapus** "Masuk via WhatsApp"; tambahkan tautan "Lupa kata sandi?" ke frame FR-033.
- Registrasi: seluruh field diberi tanda wajib (*) sesuai Q6 (semua wajib), foto profil opsional dengan catatan "dapat menyusul". Placeholder email tidak lagi `@polban.ac.id` (pendaftaran terbuka semua kampus/jurusan).
- Frame **Verifikasi Nomor/OTP dihapus** dari desain (BR-03: langsung aktif); diganti state sukses "Akun aktif — silakan masuk".
- Manajemen Pengguna (FR-034): tabel akun Management **dan** Member dengan filter role/tier/status + pencarian nama/email; aksi buat akun Management, ubah tier, nonaktifkan/aktifkan, hapus akun pending. Badge "Mahasiswa/Alumni" dihapus (tidak ada pembedaan role tersebut).

### 2.3 Event (FR-006 s.d. FR-010, FR-030 s.d. FR-032)
- Form Buat Event: radio mode **Online/Offline/Hybrid** dengan kolom lokasi/tautan yang aktif sesuai mode (hybrid: keduanya wajib); kategori berupa **dropdown dari Master Kategori** (bukan teks tag bebas); unggah **poster wajib** + foto pembicara opsional; jadwal = tanggal & jam mulai **dan selesai**; hashtag opsional.
- Detail event: tampilkan poster, mode, rentang waktu, lokasi/tautan sesuai mode, narasumber (+foto bila ada), sisa kursi, dan jumlah daftar tunggu bila ada. Form Guest: seluruh field bertanda wajib. Keadaan kuota penuh: tombol menjadi "Daftar Tunggu" dengan penjelasan promosi FIFO bila ada pembatalan (FR-009).
- Presensi (FR-031): pada daftar peserta Management, aksi catat hadir aktif selama acara s/d +15 menit setelah selesai; status peserta menampilkan terdaftar/daftar tunggu/hadir/batal.

### 2.4 LMS & Tes (FR-011 s.d. FR-015)
- Katalog: kartu modul hanya **judul, deskripsi singkat, penanda Free/Premium**, terurut nomor urut tampil. Hapus kategori kursus, durasi minggu/jam, level, harga, jumlah peserta, dan label sertifikat.
- Detail modul: **satu PDF** — tampilkan pratinjau/unduh PDF, tombol tandai selesai/progres. Hapus seksi video/baca, form nama/email/S&K, durasi materi, dan "Ikuti Kursus Ini" (tidak ada enrollment).
- Tes: daftar **beberapa paket**, tiap paket menampilkan durasi dan nilai kelulusan; halaman pengerjaan dengan timer sesuai durasi paket; penjelasan **boleh mengerjakan ulang**; hapus seluruh elemen sertifikat dan penanda "ragu-ragu".
- Guest membuka menu Class diarahkan ke login (FR-002/BR-05) — siapkan state pengalihan tersebut.

### 2.5 Template CV (FR-016 s.d. FR-018)
- Tambahkan frame **Pilih Template** (galeri pratinjau layout aktif). Editor memuat: data kontak profil, ringkasan, pendidikan, pengalaman, keahlian, dan **unggah foto profil**; field "Judul Pekerjaan" dihapus.
- Pratinjau A4 tetap; unduhan **PDF saja** — hapus pilihan DOCX dan tombol "Bagikan CV".

### 2.6 Info Loker/Magang (FR-019 s.d. FR-021)
- Daftar publik: pencarian posisi/perusahaan + filter **jenis (loker/magang)** saja (hapus filter jurusan). Tiap kartu: perusahaan, posisi, lokasi, tipe kontrak, sistem kerja, gaji/durasi bila terisi, tenggat.
- Detail lowongan: **hapus form lamaran internal + unggah CV**; ganti dengan tombol "Lamar di Situs Perusahaan" (tautan eksternal) dan kontak perusahaan bila terisi. Hapus tombol simpan/bookmark.
- Form Buat Lowongan: field wajib perusahaan, posisi, lokasi, tipe kontrak, sistem kerja, deskripsi, kualifikasi, tenggat, tautan eksternal; gaji, durasi, logo, kontak opsional; pilihan simpan **draft**/terbitkan.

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
| Management | Profil → kelompok Master Data → Logout |
| Guest | Menu profil tidak ditampilkan |

- **Profil** membuka data akun sendiri. Tampilkan email sebagai teks hanya baca. Tombol **Edit Profil** membuka kolom yang diizinkan sesuai FR-036. Gunakan **Simpan** untuk menerapkan perubahan atau **Batal** untuk membuang suntingan.
  - **Member** hanya dapat mengubah foto profil, nama lengkap, WhatsApp, Instagram, dan domisili. Email, tempat dan tanggal lahir, kampus, jurusan, angkatan, jenis kelamin, alamat asal, dan alasan mendaftar hanya dapat dibaca.
  - **Management** hanya dapat mengubah nama tampilan. Email hanya dapat dibaca.
- **CV** membuka Editor Profil CV (FR-017) dengan akses ke pemilihan template, pratinjau, dan unduhan PDF (FR-018). Sembunyikan item ini untuk Management.
- **Logout** mengakhiri sesi dan mengarahkan pengguna ke Beranda Publik.
- **Ubah Kata Sandi** tersedia di halaman Profil kedua peran sebagai formulir terpisah dengan kolom kata sandi saat ini, kata sandi baru, dan konfirmasi kata sandi baru. Samarkan isian dan sediakan tautan **Lupa Kata Sandi** (FR-033).
- Pada kedua formulir, tampilkan kesalahan di dekat kolom terkait dan pesan berhasil setelah penyimpanan. Kosongkan kolom kata sandi setelah berhasil.

### 2.9 Akses Master dari avatar dan halaman fitur (FR-035)

- **Profile Dropdown · Management** — Setelah Profil, tampilkan label **Master Data** dan tautan langsung sesuai urutan tabel FR-035 di [SRS](<../Requirement/Software Requirement Specifications.md>). Pisahkan Logout secara visual di akhir menu. Master Data adalah label kelompok. Pengguna dapat langsung memilih Master Event, Master Artikel, Master Lowongan, atau tujuan lainnya tanpa membuka submenu.
- **Pintasan halaman** — Tempatkan tombol outline berlabel sama dengan tujuan di samping judul daftar atau halaman utama fitur. Pada Daftar Event tampilkan dua tombol, **Master Event** dan **Master Kategori Event**. Pada Manajemen Pengguna tampilkan **Log Audit**. Ikuti pemetaan FR-035 untuk seluruh fitur lainnya.
- **Keadaan layar** — Pertahankan pintasan di luar daftar hasil agar tetap terlihat saat data kosong atau pencarian tidak menghasilkan data. Pada layar sempit, pindahkan tombol ke bawah judul dan izinkan daftar menu avatar bergulir vertikal.
- **Akses** — Tampilkan kedua jalur hanya untuk Management. Pemilihan item menutup dropdown dan membuka laman yang sama dengan pintasan fitur. Pertahankan menu Member dan Guest sesuai §2.8.

## 3. Keadaan UI (UI States)

Setiap frame form/daftar wajib memiliki keadaan: loading, sukses, kosong (empty state — sudah ada contoh baik di prototype untuk daftar kosong), galat validasi per field, tombol nonaktif (kuota penuh→daftar tunggu; acara sudah dimulai→pendaftaran ditutup), dan terlarang (laman master/manajemen pengguna dibuka Member/Guest). Frame responsif mobile untuk Beranda, detail event, dan form registrasi ditambahkan pada iterasi pen berikutnya (SRS §3.1 responsif HP/laptop; pen saat ini baru lebar desktop 1440).
