# Diploma Corner Design System

**Versi dokumen** v0.7 · **Status** Draf · **Diperbarui** 18 Desember 2026

**Acuan** [Spesifikasi Revisi UI/UX v0.7](<UI Revision Specification.md>), [SRS v0.10](<../Requirement/Software Requirement Specifications.md>) dan [Pemetaan data UI](<UI Data Mapping.md>).

## Riwayat Dokumen

| Versi desain | Tanggal | Cakupan | Perubahan |
| --- | --- | --- | --- |
| v0.1 | 17 Des 2026 | Panduan UI Management | Merangkum ketiga ekspor HTML menjadi panduan header, judul, toolbar, baris tabel, tombol, input, badge, pagination, dan dialog untuk prototipe Master Data. |
| v0.2 | 17 Des 2026 | Design system seluruh platform | Memperluas panduan menjadi sembilan bagian dari Overview hingga Do’s and Don’ts. Membedakan tipografi Foundations dan Management, mendokumentasikan aset serta komponen lintas peran, dan mengusulkan animasi. |
| v0.3 | 18 Des 2026 | Navigasi Management | Memperbarui Header & Profile Dropdown dengan delapan Master, Log Audit, dan pola tombol pintasan pada halaman fitur sesuai FR-035. Memulai pencatatan versi dokumen.
| v0.4 | 18 Des 2026 | Akun, Master dan tes | Dropdown Management/Member, kelompok Administrasi, tabel sesuai ERD, hasil FR-014 tanpa uraian. |
| v0.5 | 18 Des 2026 | Halaman CRUD | Ganti dialog form dengan halaman penuh mengikuti Membuat Lowongan (`V2LXh`); pop-up hanya untuk konfirmasi singkat. |
| v0.6 | 18 Des 2026 | Daftar bersama | Gunakan layar asal untuk pintasan Management tanpa salinan daftar. |
| v0.7 | 18 Des 2026 | Penamaan | ID layar dan state mengikuti register SRS §6.7, misalnya `[UM-001] [FR-034, FR-005] Manajemen Pengguna`. |

Riwayat v0.1 dan v0.2 direkonstruksi dari percakapan proyek dan tanggal pembuatan berkas. Kedua revisi dicatat pada hari yang sama dan belum memiliki snapshot Git terpisah. Nomor versi ditetapkan secara retrospektif.

Versi panduan ini berjalan terpisah dari SRS dan spesifikasi UI. Untuk setiap revisi isi, naikkan versi desain, perbarui tanggal dan status di atas, lalu tambahkan baris yang menyebut komponen atau aturan visual yang berubah.

## Overview

Diploma Corner adalah platform komunitas mahasiswa dan alumni dengan semangat *One Purpose, Zero Fear*. Judul tebal miring, aksen kuning, dan dekorasi geometris memberi karakter pada halaman publik. Di layar Management, karakter yang sama muncul lewat judul dan tombol utama. Ruang putih dan garis tipis menjaga tabel tetap mudah dipindai.

Gunakan [System Design](<System Design.html>) untuk fondasi dan komponen, [Public and Member](<Public and Member.html>) untuk komposisi halaman komunitas, serta [Management](Management.html) untuk layar pengelolaan. Nama komponen di bawah dapat dicari melalui atribut `data-pencil-name`. Bila sebuah layar memakai varian khusus, pertahankan varian itu di layar sejenis.

---

## Colors

### Brand

- **Primary** `#FFC045` — tombol utama, nomor halaman aktif, dan badge Premium.
- **Primary Strong** `#F0A81E` — eyebrow halaman Management, tombol Tambah, dan indikator pilihan aktif.
- **Primary Soft** `#FFF3D6` — latar input yang sedang fokus dan aksen lembut.

### Text & Surfaces

- **Ink** `#1A1A1A` — judul, isi utama, tombol gelap, dan outline kontrol.
- **Ink Muted** `#5C5A55` — deskripsi dan informasi pendukung.
- **Ink Subtle** `#8E8B84` — label sekunder dan kepala tabel pada ekspor Management.
- **Canvas / Surface** `#FFFFFF` — halaman, kartu, baris tabel, dan dialog.
- **Border** `#E4E2DD` — batas baris, kartu, dan kontrol yang belum dipilih.

### Feedback

| Token | Warna utama | Latar lembut | Contoh |
| --- | --- | --- | --- |
| Success | `#2E8B57` | `#E3F3EA` | Aktif, Terbit |
| Danger | `#D64532` | `#FBE6E2` | Gagal, kesalahan input, konfirmasi hapus |
| Info | `#2F6FD6` | `#E4EDFB` | Informasi dan status proses |

Sertakan teks pada setiap status. Gunakan warna untuk membantu pembaca membedakan status yang berdekatan.

---

## Typography

### Foundations

| Gaya | Font | Ukuran | Contoh |
| --- | --- | --- | --- |
| Display | DM Sans 800 Italic | 72 px | #PojokNgopi |
| H1 | DM Sans 700 Italic | 36 px | Judul event |
| H2 | DM Sans 700 Italic | 28 px | Nama narasumber |
| Info | Gabarito | 20 px | Jadwal dan lokasi |
| Body | DM Sans Italic | 16 px | Pengantar event |
| Caption | DM Sans | 13 px | Akun media sosial |

### Management · Page Title Wrap

Susun tiga layer secara vertikal dengan jarak 8 px. Contoh untuk halaman Event:

- **Page Eyebrow** — MANAGEMENT, DM Sans 700, 13 px, kapital, jarak huruf 2 px, Primary Strong.
- **Page Title** — *Master Event*, Gabarito 800 Italic, 40 px, Ink.
- **Page Desc** — “Atur jadwal, kuota peserta, dan publikasi event komunitas.” DM Sans 400, 17 px, Ink Muted.

Gunakan varian ini untuk seluruh halaman Master. Teks tabel tetap tegak agar nama, tanggal, dan angka mudah dibandingkan. Periksa font yang benar-benar dirender saat menerjemahkan token frontend ke desain.

---

## Spacing

- **8 px** — ikon dan teks tombol, label dan input, serta elemen judul halaman.
- **12 px** — jarak antarbaris tabel, antarkontrol toolbar, dan antarbagian dialog konfirmasi.
- **16 px** — jarak antarkolom tabel dan padding vertikal baris.
- **20 px** — padding horizontal baris dan input formulir.
- **24 px** — padding dialog konfirmasi dan jarak antarkelompok konten.
- **32 px** — jarak deskripsi halaman ke toolbar.
- **48 px** — jarak header ke awal judul Management.
- **64 px** — margin kiri dan kanan kanvas desktop 1440 px. Lebar konten efektif 1312 px.

Pada layar kecil, pertahankan urutan kolom, beri area gulir horizontal pada tabel, dan susun formulir menjadi satu kolom. Uji pada lebar 390 px agar halaman tidak ikut bergulir ke samping.

---

## Border Radius

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `radius-s` | 6 px | Checkbox, thumbnail kecil |
| `radius-m` | 12 px | Baris tabel, toast |
| `radius-l` | 20 px | Kartu besar, panel formulir |
| `radius-pill` | 999 px | Tombol, input satu baris, badge |

Pagination memakai radius khusus 8 px. Pertahankan satu sudut tajam pada Role Tag agar bentuknya berbeda dari badge status.

---

## Elevation

Di atas kanvas putih, pisahkan baris dengan outline Border 1 px dan ruang antarbaris. Gunakan outline Ink 1,5 px untuk kontrol interaktif. Simpan bayangan untuk permukaan yang muncul di atas konten.

- **Pop Up Component** — `box-shadow: 0 12px 30px #00000018`.
- **Panel form Master** — permukaan putih, garis Border 1 px, radius 20 px dan bayangan lembut `0 0 24px #0000000D`. Jangan gunakan overlay untuk halaman detail, tambah atau ubah.
- **Toast Notification** — latar Ink dan teks putih memberi kontras langsung.

---

## Components

### Logo & Brand Assets

Gunakan Logo Landscape pada permukaan putih, Logo Landscape Light pada latar gelap, dan Logo Mark untuk ruang terbatas. Jaga rasio asli. Gunakan aset Circles, Rectangles, Highlight, Line, Wave, Wave Yellow, dan Garis sesuai warna sumbernya. Letakkan dekorasi di tepi agar tidak menutupi logo atau teks.

### Header & Profile Dropdown

Header desktop setinggi 112 px. Letakkan logo 184 × 60 px di kiri, navigasi horizontal di tengah dengan jarak 36 px, serta tagline dan aksi akun di kanan. Pertahankan Corner Blob dan dua Corner Line pada sudut kiri atas.

- **Guest** — tampilkan Masuk.
- **Member** — avatar membuka Profil, CV, Logout secara berurutan.
- **Management** — tampilkan Profil, lalu kelompok **Master Data** berisi Master Event, Master Artikel, Master Lowongan, Master Modul, Master Bank Soal, Master Template CV, Master Kategori Event dan Master FAQ. Setelah itu tampilkan **Administrasi** berisi Manajemen Pengguna dan Log Audit. Letakkan Logout setelah pemisah. Item langsung membuka tujuan tanpa submenu. Menu CV pribadi hanya tersedia untuk Member.
- **Pintasan Management** — gunakan Button Outline di dekat judul daftar atau halaman utama fitur. Pakai label dan tujuan yang sama dengan item avatar sesuai [spesifikasi UI §2.9](<UI Revision Specification.md>). Pertahankan pintasan saat daftar kosong. Gunakan frame daftar yang sama di Publik & Member, tanpa membuat salinan di Management. Layer `Pintasan khusus Management · FR-035` tersembunyi pada tampilan Guest/Member. Laman Master dan CRUD tetap terpisah.
- Klik di luar atau tekan Escape untuk menutup menu. Setelah Escape, kembalikan fokus ke avatar. Ubah Kata Sandi tersedia di halaman Profil sesuai [spesifikasi UI §2.8](<UI Revision Specification.md>).

### Buttons

Semua varian standar memakai padding 12 × 24 px, radius pil, dan jarak ikon 8 px. Gunakan varian Icon Left bila ikon mendahului teks.

| Varian | Tampilan | Penggunaan |
| --- | --- | --- |
| Primary | Primary, teks Ink | Aksi utama halaman publik |
| Dark | Ink, teks putih | Masuk |
| Outline | Putih, outline Ink 1,5 px | Ubah, Batal |
| Link | Biru `#2D8CFF` pada ekspor | Tautan eksternal |
| Button Tambah | Primary Strong, teks Ink | Tambah Event, Tambah Artikel |
| Danger | Danger, teks putih | Konfirmasi tindakan destruktif |

### Event Card, Speaker & Info Row

Gunakan poster sebagai fokus kartu. Susun judul, jadwal, lokasi atau mode, dan ketersediaan kursi dalam urutan baca yang jelas. Pasangkan ikon dan teks pada Info Row. Saat kuota penuh, tampilkan **Penuh — daftar tunggu tersedia**. Pada detail event, gunakan Speaker dengan foto bundar dan Role Tag. Hashtag Title memisahkan awalan dan nama program lewat warna.

### Badge

Gunakan padding 6 × 16 px dan radius pil. Varian Premium memakai Primary, Member memakai Ink. Gunakan varian Success, Info, Draft, atau Danger sesuai makna status. Pertahankan perbedaan antara tier akses dan status publikasi.

### Input Field & Search Box

Label berada 8 px di atas kontrol. Input standar memakai padding 14 × 20 px, Search Box 12 × 16 px. Gunakan label yang tetap terlihat saat kolom terisi.

- **Default** — putih, outline Ink 1,5 px.
- **Focus** — Primary Soft, outline Primary 2,5 px.
- **Error** — outline Danger 1,5 px dengan pesan spesifik di bawah kolom.
- **Read-only** — tampilkan nilai yang tidak dapat diubah, misalnya email di Profil.

Checkbox berukuran 24 × 24 px dengan radius 6 px. Radio memakai lingkaran 24 px dan titik aktif 14 px. Gunakan radio untuk satu pilihan, checkbox untuk pilihan independen, dan toggle untuk keadaan aktif atau nonaktif.

### Action Bar & Master Table

Gunakan Toolbar dari Manajemen Pengguna dan pola Audit Header serta Audit Row dari Log Audit. Ratakan kontrol ke bawah. Letakkan pencarian selebar 320 px di kiri, filter setelahnya, dan aksi utama di kanan.

- **Event Action Bar** — Cari data, Status, Kategori, Tambah Event.
- **Table Header** — DM Sans 700, 13 px, Ink Subtle. Sejajarkan setiap label dengan sel di bawahnya.
- **Table Row** — permukaan putih, padding 16 × 20 px, radius 12 px, outline Border 1 px. Pisahkan setiap baris dengan jarak 12 px.
- **Aksi** — tempatkan di kolom terakhir. Template CV menyediakan pratinjau dan aktivasi/nonaktivasi layout bawaan. Log Audit hanya baca tanpa ekspor.
- **Empty state** — bedakan daftar yang belum memiliki data dan pencarian tanpa hasil. Berikan tindakan yang relevan, misalnya menghapus filter.
- **Pagination** — tombol 38 × 38 px, radius 8 px. Halaman aktif memakai Primary dengan outline Primary Strong 1 px.

### Dialog & Toast

**Pop Up Component** untuk konfirmasi singkat memiliki lebar 420 px, padding 24 px, judul DM Sans 700 ukuran 18 px, dan deskripsi 13 px. Ratakan tombol ke kanan dengan jarak 10 px. Gunakan kata kerja spesifik seperti Hapus atau Simpan.

**Detail CRUD Master** mengikuti `[LKR-004] [FR-019] Membuat Lowongan` (`V2LXh`) di `draft_v1.pen`: halaman mandiri 1440 px, header Management, Page Title Wrap, panel lebar 1312 px, baris aksi di kanan bawah panel, lalu Site Footer. Panel memakai padding 32/32/40/32 px, jarak antarkolom 50 px dan antarkontrol 20 px. Susun satu kolom di layar sempit. Gunakan form bersama untuk Tambah dan Ubah dengan nilai awal berbeda. Pop-up hanya untuk konfirmasi singkat. Contoh dialog di `master-data.pen` bukan acuan interaksi.

Pada `Form Event · FR-006, FR-030`, Offline membutuhkan lokasi, Online membutuhkan tautan, dan Hybrid membutuhkan keduanya. Waktu selesai harus setelah waktu mulai. Form Artikel, Modul, Paket Tes, Soal, Kategori Event dan FAQ mengikuti pola halaman yang sama. Template CV hanya pratinjau dan aktivasi. Log Audit hanya baca.

**Toast Notification** berukuran 420 × 64 px pada desktop, padding horizontal 18 px, jarak ikon 12 px, radius 12 px. Gunakan DM Sans 700 ukuran 14 px berwarna putih. Contoh pesan yang cukup singkat adalah “Perubahan berhasil disimpan.”

---

## Animations

Ekspor HTML bersifat statis. Durasi berikut merupakan rekomendasi implementasi awal.

- **Button & input** — transisi warna dan outline 120 ms tanpa menggeser posisi elemen.
- **Profile Dropdown** — tampilkan dengan perubahan opacity dan pergeseran vertikal 4 px selama 150 ms.
- **Konfirmasi singkat** — munculkan overlay dan dialog selama 180 ms. Pindahkan fokus ke dalam dialog, lalu kembalikan ke pemicu saat ditutup.
- **Toast** — tampilkan selama transisi masuk 150 ms tanpa mendorong konten halaman.
- **Reduced motion** — hilangkan perpindahan dan animasi dekoratif ketika pengguna memilih pengurangan gerak.

---

## Do's and Don'ts

### Do

- Cari komponen berdasarkan nama layer sebelum membuat varian baru. Di Pencil, gunakan instance untuk elemen yang sama pada beberapa layar.
- Cocokkan lebar kolom, titik awal judul, dan posisi toolbar saat berpindah halaman Master.
- Uji kondisi kosong, teks panjang, fokus keyboard, validasi gagal, simpan, dan batal pada lebar 1440 dan 390 px.
- Jangan mengadakan atau menambahkan suatu field data yang itu tidak ada akomodasi pada kolom database atau derived data manapun (baik itu gambar, teks. file, dll)
- Check Page System Design pada file [Draft V1](draft_v1.pen) untuk daftar System DEsign

### Don't
- Jangan menganggap data contoh sebagai kontrak backend. Jangan tampilkan slug kategori atau status aktif Modul, Bank Soal dan FAQ. Jumlah soal dihitung per paket. Gunakan `Profile Dropdown · Management` dan `Profile Dropdown · Member` di Components.
- Jangan tampilkan kunci saat pengerjaan. Pada hasil tes, tampilkan skor dan jawaban benar untuk soal terpilih tanpa uraian (FR-014).
