# Software Requirements Specification (SRS)

**\[Nama Aplikasi\]** · Versi 0.1 (DRAF) · \[Tanggal\] · Disusun oleh: \[Nama Kamu\]

> **Cara pakai draf ini:** teks dalam \[kurung siku\] harus diganti dengan hasil wawancara. Baris bertanda *(contoh)* hanyalah ilustrasi format dan harus dihapus atau diganti. Kutipan seperti ini (blockquote) adalah panduan untukmu; hapus sebelum dokumen dikirim ke user. Tandai apa pun yang belum dikonfirmasi user dengan **\[ASUMSI\]** agar tidak dianggap sudah disepakati.

## Riwayat Dokumen


| Versi | Tanggal     | Penulis | Perubahan                                                                                                                                                                                                                                    | Status               |
| ----- | ----------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| 1     | 10 Des 2026 | Hari    | Draf awal berdasarkan wawancara 1                                                                                                                                                                                                            | Waiting for Approval |
| 2     | 10 Des 2026 | Hari    | Lengkapi Bab 6 (Functional Requirement) secara menyeluruh berdasarkan daftar modul & stakeholder dari Wawancara 1; tambah Business Rule, Daftar Masalah, dan Pertanyaan Terbuka pendukung — seluruhnya usulan developer menunggu konfirmasi | Waiting for Approval |
| 3     | 11 Des 2026 | Hari    | Selaraskan FR-017/FR-018 dan Bab 6.6 dengan keputusan desain ERD: data CV (riwayat pendidikan, pengalaman, keahlian) disimpan di level profil Member dan dipakai ulang lintas template, bukan diisi ulang per dokumen CV                    | Waiting for Approval |

## Daftar Istilah


| Istilah            | Definisi                                |
| ------------------ | --------------------------------------- |
| \[Istilah bisnis\] | \[Definisi menurut bahasa user\]        |
| SRS                | Software Requirements Specification     |
| FR / NFR           | Functional / Non-Functional Requirement |

## 1. Tujuan Aplikasi

### 1.1 Latar Belakang

Diploma Corner 1.0 (DIpcor) merupakan komunitas self-development terkhusus mahasiswa diploma. Aplikasi ini hadir untuk membantu meningkatkan community branding serta pengelolaan komunitas.

### 1.2 Tujuan

Aplikasi ini bertujuan untuk memudahkan management Dipcor dalam mengelola layanan komunitas dan pendokumentasian. Selain itu, fasilitas yang diberikan dapat dirasakan oleh member dipcor selaku penerima manfaat dari organisasi.

### 1.3 Indikator Keberhasilan


| No | Indikator                       | Kondisi sekarang                                      | Target                                                                         |
| -- | ------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1  | Publikasi Event dan Pendaftaran | Postingan Instagram +Chat WA Group + Google Forms     | Terintergrasi                                                                  |
| 2  | LMS                             | Belum ada pengelolaan modul ajar beserta sistem ujian | Modul pembelajaran dan tes terintegrasi                                        |
| 3  | Template CV                     | Belum ada                                             | Fitur pembuatan CV                                                             |
| 4  | Info Loker/Intern               | Belum ada pengelolaan info loker/intern               | Fitur Info loker/intern                                                        |
| 5  | Artikel                         | Postingan Instagram                                   | Fitur Artikel                                                                  |
| 6  | Dashboard                       | Belum ada                                             | Dashboard yang menampilkan: Intro, Statistik, Event, Dokumentasi, Artikel, CTA |

> Tujuan yang tidak bisa diukur akan sulit dinyatakan "selesai". Usahakan setiap tujuan punya angka.

## 2. Permasalahan yang Akan Diselesaikan

### 2.1 Kondisi Saat Ini (As-Is)

&#91;Gambarkan proses yang berjalan sekarang, dari awal sampai akhir. Tambahkan diagram alur sederhana jika membantu.\]

### 2.2 Daftar Masalah


| ID   | Masalah                                                                                                                                                                                                                                      | Dampak                                                                                    | Frekuensi                          | Sumber                         |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------ |
| P-01 | Belum ada sistem terintegrasi untuk memetakan & mengelola seluruh layanan Dipcor (Event, LMS, Template CV, Info Loker/Magang, Artikel); publikasi & pendaftaran event masih tersebar di postingan Instagram, grup WhatsApp, dan Google Forms | Data pendaftar & dokumentasi tidak terpusat, sulit dipantau, dan berisiko hilang/duplikat | Rutin (tiap ada event/konten baru) | Wawancara 1                    |
| P-02 | **\[ASUMSI — belum digali\]** Detail kendala operasional spesifik (mis. keluhan rekap manual, duplikasi data pendaftar, kesulitan memantau statistik) belum dibahas pada Wawancara 1                                                        | \[belum ada data\]                                                                        | \[belum ada data\]                 | Lihat Bagian 10, pertanyaan #1 |

### 2.3 Kondisi yang Diharapkan (To-Be)

&#91;Gambaran singkat bagaimana proses berjalan setelah aplikasi ada.\]

## 3. Scope Proyek

### 3.1 In Scope (Dikerjakan)

- Aplikasi website yang dapat diakses melalui internet, responsif di HP dan laptop
- Modul yang sudah disepakati pada indikator keberhasilan: Event, LMS (modul pembelajaran & tes persiapan kerja), Template CV, Info Loker/Magang, Artikel, dan Dashboard publik
- Manajemen keanggotaan (membership) Member Dipcor beserta data pendaftarannya

### 3.2 Out of Scope (Tidak Dikerjakan)

- Fungsi ekspor data
- Pengelolaaan dokumen-dokumen management
- SEO
- Mobile Apps
- Transaksi Digital

### 3.3 Asumsi


| ID   | Asumsi        | Dikonfirmasi oleh user? |
| ---- | ------------- | ----------------------- |
| A-01 | Struktur data | Sudah                   |

### 3.4 Batasan (Constraints)


| ID   | Batasan                                             | Jenis    |
| ---- | --------------------------------------------------- | -------- |
| C-01 | Biaya infrastruktur harus gratis atau mendekati nol | Anggaran |
|      |                                                     |          |

### 3.5 Ketergantungan (Dependencies)

- &#91;Pihak/sistem/data yang harus tersedia agar proyek berjalan, misalnya data dari divisi X, akses API pihak ketiga\]

## 4. Analisis Stakeholder

### 4.1 Daftar Stakeholder


| Stakeholder       | Peran                              | Kepentingan / Harapan              | Pengaruh | Tingkat keterlibatan |
| :---------------- | ---------------------------------- | ---------------------------------- | -------- | -------------------- |
| Pemilik           | Pengambil keputusan, penyetuju SRS | Pemilik produk                     | Tinggi   | Tinggi               |
| Management Dipcor | Memakai aplikasi sehari-hari       | Mengelola content pada system      | Tinggi   | Rendah               |
| Member Dipcor     | Mengelola data dan pengguna        | Menggunakan layanan diploma corner | Tinggi   | Rendah               |
| Guest             | Target pasar organisasi            | Diperkenalkan dengan organisasi    | Rendah   | Rendah               |

### 4.2 Profil Pengguna (User Roles)


| Role       | Deskripsi                   | Perkiraan jumlah | Kemampuan teknologi | Perangkat |
| ---------- | --------------------------- | ---------------- | ------------------- | --------- |
| Management | Pengelola konten sistem     | 5                | Tinggi              | Laptop    |
| Member     | Penerima layanan organisasi | 50               | Sedang              | Laptop/HP |
| Guest      | Target pasar organisasi     | 150              | Sedang              | HP        |

### 4.3 Matriks Pengaruh dan Kepentingan


|                     | Kepentingan rendah               | Kepentingan tinggi                   |
| ------------------- | -------------------------------- | ------------------------------------ |
| **Pengaruh tinggi** | Jaga tetap terinformasi:\[nama\] | Kelola erat:\[nama\]                 |
| **Pengaruh rendah** | Pantau saja:\[nama\]             | Libatkan dan beri informasi:\[nama\] |

## 5. Aturan Bisnis (Business Rules)

> Aturan bisnis adalah aturan organisasi yang berlaku **terlepas dari ada atau tidaknya aplikasi**. Aplikasi hanya menegakkannya. Itu yang membedakannya dari Functional Requirement.


| ID    | Aturan                                                                                                                                                               | Sumber / Pemilik aturan                                      | Dampak pada aplikasi                                     |
| :---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| BR-01 | **\[ASUMSI\]** Event Dipcor terbuka gratis untuk seluruh mahasiswa/alumni diploma yang berstatus Member aktif                                                        | Kebijakan komunitas (diamati dari materi publikasi existing) | Alur pendaftaran event tidak memiliki langkah pembayaran |
|       |                                                                                                                                                                      |                                                              |                                                          |
|       |                                                                                                                                                                      |                                                              |                                                          |
| BR-02 | **\[ASUMSI\]** Setiap perubahan data penting (keanggotaan, event, LMS, template CV, info loker, artikel) oleh Management wajib tercatat untuk akuntabilitas internal | Developer — praktik umum tata kelola data                   | Sistem menyimpan log perubahan (lihat FR-029)            |

## 6. Kebutuhan Fungsional (Functional Requirements)

### 6.1 Pedoman Penulisan

- Satu requirement, satu kalimat, satu hal yang bisa diuji.
- Format: **"Sistem harus \[kemampuan\] ketika \[kondisi\]."**
- Hindari kata samar: cepat, mudah, fleksibel, user-friendly, dan sebagainya.
- **Prioritas** memakai MoSCoW: **M**ust (wajib), **S**hould (sebaiknya), **C**ould (bisa), **W**on't (tidak sekarang).
- Setiap FR punya **ID unik** dan **kriteria penerimaan** agar bisa dipetakan ke test case.

### 6.2 Ringkasan Daftar Kebutuhan Fungsional

> **Catatan penting:** Hasil Wawancara 1 baru menetapkan **stakeholder** dan **daftar modul** (lihat `Wawancara User.md` §3 dan §"Hasil Wawancara"). Rincian cara kerja tiap modul, aturan bisnis, dan *pain point* belum digali bersama narasumber. Karena narasumber masih terbuka menerima usulan dari tim developer, **seluruh FR di bawah ini adalah usulan/asumsi developer (belum dikonfirmasi)**, ditandai pada kolom "Status konfirmasi" di 6.3. FR ini akan direvisi setelah ditinjau bersama Farhan Yuscatama pada Wawancara 2.
>
> "Content Management System" dan "User Management" yang disebut pada hasil wawancara tidak dibuat sebagai modul terpisah, melainkan direalisasikan sebagai FR pengelolaan (CRUD) oleh role Management pada setiap modul terkait di bawah (Event, LMS, Template CV, Info Loker/Magang, Artikel, Dashboard, Keanggotaan).


| ID     | Modul             | Kebutuhan                                                                                                                                                                                                             | Role               | Prioritas | Terkait (BR/P)     |
| ------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | --------- | ------------------ |
| FR-001 | Autentikasi       | Sistem harus memungkinkan Management dan Member login dengan email dan password                                                                                                                                       | Management, Member | Must      | P-01               |
| FR-002 | Autentikasi       | Sistem harus membatasi akses fitur sesuai role (Management/Member/Guest)                                                                                                                                              | Semua              | Must      | P-01               |
| FR-003 | Keanggotaan       | Sistem harus memungkinkan calon Member mendaftar mandiri dengan mengisi data keanggotaan lengkap (nama, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin) | Guest              | Must      | BR-03              |
| FR-004 | Keanggotaan       | Sistem harus berhasil memverifikasi nomor whatsapp terlebih dahulu sebelum pengguna terdaftar                                                                                                                         | Management         | Must      | BR-03              |
| FR-005 | Keanggotaan       | Sistem harus memungkinkan Management menambah, mengubah, menonaktifkan, dan mengubah tingkat keanggotaan (free/premium) akun Member                                                                                   | Management         | Must      | BR-02              |
| FR-006 | Event             | Sistem harus memungkinkan Management membuat dan mempublikasikan event (judul/hashtag program, deskripsi, jadwal, mode Online/Offline/Outdoor, lokasi atau tautan Zoom, narasumber, kuota kursi)                      | Management         | Must      | Indikator 1        |
| FR-007 | Event             | Sistem harus memungkinkan Member mendaftar ke event yang kuotanya masih tersedia                                                                                                                                      | Member             | Must      | Indikator 1, BR-01 |
| FR-008 | Event             | Sistem harus menampilkan sisa kuota kursi secara real-time dan menutup pendaftaran otomatis ketika kuota penuh                                                                                                        | Semua              | Must      | Indikator 1        |
| FR-009 | Event             | Sistem harus memungkinkan Member membatalkan pendaftaran event sebelum acara berlangsung                                                                                                                              | Member             | Should    |                    |
| FR-010 | Event             | Sistem harus memungkinkan Management melihat daftar peserta per event                                                                                                                                                 | Management         | Should    |                    |
|        | Event             | Sistem harus memungkinkan Management untuk menandai Event sebagai selesai dan menambahkan foto dokumentasi                                                                                                            | Management         |           |                    |
| FR-011 | LMS               | Sistem harus memungkinkan Management mengelola modul pembelajaran (tambah, ubah, hapus)                                                                                                                              | Management         | Must      | Indikator 2        |
| FR-012 | LMS               | Sistem harus memungkinkan Member mengakses modul pembelajaran sesuai tingkat keanggotaannya (free/premium)                                                                                                            | Member             | Must      | Indikator 2, BR-02 |
| FR-013 | LMS               | Sistem harus memungkinkan Management mengelola bank soal Tes Persiapan Kerja (tambah, ubah, hapus soal dan kunci jawaban)                                                                                             | Management         | Must      | Indikator 2        |
| FR-014 | LMS               | Sistem harus memungkinkan Member mengerjakan Tes Persiapan Kerja dan menampilkan skor/hasil otomatis setelah selesai                                                                                                  | Member             | Must      | Indikator 2        |
| FR-015 | LMS               | Sistem harus menampilkan riwayat progres pembelajaran dan hasil tes Member pada dashboard pribadinya                                                                                                                  | Member             | Should    |                    |
| FR-016 | Template CV       | Sistem harus memungkinkan Management mengelola master template CV (tambah, ubah, hapus)                                                                                                                               | Management         | Must      | Indikator 3        |
| FR-017 | Template CV       | Sistem harus memungkinkan Member melengkapi profil riwayat pendidikan, pengalaman, dan keahlian yang dapat dipakai ulang untuk membuat CV dengan template manapun                                                     | Member             | Must      | Indikator 3        |
| FR-018 | Template CV       | Sistem harus memungkinkan Member memilih template CV dan menghasilkan berkas CV dari data profilnya (FR-017) untuk diunduh                                                                                            | Member             | Must      | Indikator 3        |
| FR-019 | Info Loker/Magang | Sistem harus memungkinkan Management mempublikasikan info loker/magang (judul, deskripsi, kualifikasi, tenggat, tautan pendaftaran eksternal)                                                                         | Management         | Must      | Indikator 4        |
| FR-020 | Info Loker/Magang | Sistem harus memungkinkan Member dan Guest mencari dan memfilter info loker/magang (mis. berdasarkan jurusan atau jenis)                                                                                              | Member, Guest      | Should    |                    |
| FR-021 | Info Loker/Magang | Sistem harus menyembunyikan otomatis lowongan yang telah melewati tenggat pendaftaran                                                                                                                                 | Semua              | Could     |                    |
| FR-022 | Artikel           | Sistem harus memungkinkan Management menulis, menyunting, dan mengatur status (draf/terbit) artikel                                                                                                                   | Management         | Must      | Indikator 5        |
| FR-023 | Artikel           | Sistem harus menampilkan artikel berstatus "terbit" kepada Member dan Guest                                                                                                                                           | Member, Guest      | Must      | Indikator 5        |
| FR-024 | Dashboard Guest   | Sistem harus menampilkan halaman publik berisi Introduction, Upcoming Event, Statistik, Dokumentasi, Artikel terbaru, Testimoni (Statis), dan CTA bergabung                                                           | Guest              | Must      | Indikator 6        |
| FR-025 | Dashboard Member  | Sistem harus menampilkan ringkasan event yang diikuti dan progres LMS Member pada dashboard setelah login                                                                                                             | Member             | Should    | Indikator 6        |
| FR-026 | Testimoni         | Sistem harus memungkinkan Member mengirimkan testimoni                                                                                                                                                                | Member             | Should    |                    |
| FR-027 | Testimoni         | Sistem harus memungkinkan Management menyetujui atau menolak testimoni sebelum tampil di Dashboard Guest                                                                                                              | Management         | Should    |                    |
| FR-028 | FAQ               | Sistem harus memungkinkan Management mengelola daftar pertanyaan umum (FAQ) yang ditampilkan kepada Guest                                                                                                             | Management         | Could     |                    |
| FR-029 | Audit             | Sistem harus mencatat siapa mengubah data apa dan kapan pada seluruh modul yang dikelola Management                                                                                                                   | Management         | Should    | BR-04              |

### 6.3 Detail Kebutuhan

Blok detail disediakan untuk setiap FR berprioritas **Must**. Seluruh kolom "Status konfirmasi" bernilai **"Asumsi developer — menunggu konfirmasi user"** kecuali dinyatakan lain.

**FR-001: Login pengguna**


| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan pengguna terdaftar (Management/Member) masuk menggunakan email dan password                                                                           |
| Aktor                       | Management, Member                                                                                                                                                              |
| Prakondisi                  | Akun sudah dibuat dan berstatus aktif (lihat FR-004)                                                                                                                            |
| Alur utama                  | 1) Pengguna membuka halaman login. 2) Mengisi email dan password. 3) Sistem memvalidasi. 4) Sistem mengarahkan ke dashboard sesuai role                                         |
| Alur alternatif / kesalahan | Kredensial salah: tampilkan pesan generik. 5 kali gagal beruntun: kunci akun sementara. Akun belum diverifikasi/nonaktif: tampilkan pesan dan tolak masuk                       |
| Pascakondisi                | Sesi login aktif                                                                                                                                                                |
| Kriteria penerimaan         | Login berhasil dengan kredensial valid; ditolak dengan kredensial salah; akun terkunci setelah 5 kali gagal; password tidak pernah ditampilkan atau disimpan sebagai teks biasa |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                                    |

**FR-002: Pembatasan akses berbasis role**


| Atribut                     | Isi                                                                                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan menu dan mengizinkan aksi hanya sesuai hak akses role (Management/Member/Guest)                                                    |
| Aktor                       | Semua role                                                                                                                                                  |
| Prakondisi                  | Pengguna sudah login (Guest tidak perlu login)                                                                                                              |
| Alur utama                  | 1) Sistem membaca role pengguna saat request. 2) Sistem menampilkan/menyembunyikan menu & endpoint sesuai role                                              |
| Alur alternatif / kesalahan | Pengguna mengakses URL/endpoint di luar haknya: sistem menolak dengan status 403 dan tidak membocorkan data                                                 |
| Pascakondisi                | Pengguna hanya dapat melihat/mengubah data sesuai rolenya                                                                                                   |
| Kriteria penerimaan         | Guest tidak bisa mengakses endpoint Management; Member tidak bisa mengubah data Member lain; percobaan akses ilegal ditolak (403) dan tercatat di audit log |
| Prioritas                   | Must                                                                                                                                                        |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                |

**FR-003: Registrasi mandiri calon Member**


| Atribut                     | Isi                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Guest mendaftar menjadi calon Member dengan mengisi seluruh data keanggotaan yang disepakati                                                                                                                                                                                                                                              |
| Aktor                       | Guest                                                                                                                                                                                                                                                                                                                                                               |
| Prakondisi                  | Guest mengakses halaman/form pendaftaran keanggotaan                                                                                                                                                                                                                                                                                                                |
| Alur utama                  | 1) Guest membuka form pendaftaran. 2) Mengisi data: nama lengkap, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin. 3) Sistem memvalidasi kelengkapan & format data. 4) Sistem menyimpan data dengan status "Menunggu Verifikasi." 5) Pengguna menerima kode OTP melalui WhatsApp untuk verifikasi akun |
| Alur alternatif / kesalahan | Data wajib tidak lengkap atau format email/WA tidak valid: sistem menolak submit dan menandai field yang salah. Email sudah terdaftar: sistem menolak dan memberi pesan                                                                                                                                                                                             |
| Pascakondisi                | Data calon Member tersimpan, menunggu nomor WhatsApp terverifikasi                                                                                                                                                                                                                                                                                                  |
| Kriteria penerimaan         | Diberikan form terisi lengkap dan valid, ketika Guest submit, maka data tersimpan berstatus "Menunggu Verifikasi"; diberikan field wajib kosong, ketika submit, maka sistem menolak dan menampilkan pesan per field                                                                                                                                                 |
| Prioritas                   | Must                                                                                                                                                                                                                                                                                                                                                                |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user (lihat Bagian 10, pertanyaan #3)                                                                                                                                                                                                                                                                                       |

**FR-005: Manajemen akun Member oleh Management**


| Atribut                     | Isi                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management menambah, mengubah, menonaktifkan, dan mengubah tingkat keanggotaan (free/premium) akun Member                                 |
| Aktor                       | Management                                                                                                                                                          |
| Prakondisi                  | Management sudah login                                                                                                                                              |
| Alur utama                  | 1) Management membuka daftar Member. 2) Memilih aksi (tambah/ubah/nonaktifkan/ubah tingkat). 3) Sistem menyimpan perubahan dan mencatatnya di audit log (FR-029)    |
| Alur alternatif / kesalahan | Mencoba menonaktifkan akun yang sudah nonaktif: sistem menampilkan pesan tanpa efek ganda                                                                           |
| Pascakondisi                | Data Member termutakhirkan                                                                                                                                          |
| Kriteria penerimaan         | Diberikan Management mengubah tingkat keanggotaan Member menjadi premium, ketika disimpan, maka Member tersebut langsung dapat mengakses modul LMS premium (FR-012) |
| Prioritas                   | Must                                                                                                                                                                |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                        |

**FR-006: Pembuatan & publikasi Event**


| Atribut                     | Isi                                                                                                                                                                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management membuat dan mempublikasikan event lengkap dengan jadwal, mode, lokasi/tautan, narasumber, dan kuota                                                                                                                       |
| Aktor                       | Management                                                                                                                                                                                                                                                     |
| Prakondisi                  | Management sudah login                                                                                                                                                                                                                                         |
| Alur utama                  | 1) Management membuka form event baru. 2) Mengisi judul/hashtag, deskripsi, jadwal, kategori (Seminar, Workshop, Olahraga), mode (online/offline),  lokasi atau tautan Zoom, narasumber, kuota kursi. 3) Menyimpan sebagai draf atau mempublikasikan langsung |
| Alur alternatif / kesalahan | Jadwal di masa lalu atau kuota ≤ 0: sistem menolak simpan dan menampilkan pesan validasi                                                                                                                                                                      |
| Pascakondisi                | Event tersimpan dan (jika dipublikasikan) tampil di Dashboard Guest (FR-024) serta dapat didaftari Member/Guest (FR-007)                                                                                                                                       |
| Kriteria penerimaan         | Diberikan form event valid, ketika Management mempublikasikan, maka event tampil di Agenda & Dashboard dengan kuota awal yang ditetapkan                                                                                                                       |
| Prioritas                   | Must                                                                                                                                                                                                                                                           |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                                                                                                                   |

**FR-007: Pendaftaran Member ke Event**


| Atribut                     | Isi                                                                                                                                                                          |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member/Guest mendaftar ke event yang kuotanya masih tersedia, tanpa proses pembayaran (BR-01)                                                      |
| Aktor                       | Member atau Guest                                                                                                                                                           |
| Prakondisi                  | Event berstatus terbit dan kuota > 0                                                                                                                                         |
| Alur utama                  | 1) Member membuka halaman detail event. 2) Menekan tombol "Daftar". 3) Sistem mengurangi kuota kursi dan mencatat pendaftaran                                                |
| Alur alternatif / kesalahan | Kuota sudah habis saat tombol ditekan: sistem menolak dan menampilkan pesan "kuota penuh" (lihat FR-008)                                                                     |
| Pascakondisi                | Member tercatat sebagai peserta event; sisa kuota berkurang satu                                                                                                             |
| Kriteria penerimaan         | Diberikan kuota tersisa ≥ 1, ketika Member mendaftar, maka pendaftaran berhasil dan kuota berkurang 1; diberikan kuota 0, ketika Member mencoba daftar, maka sistem menolak |
| Prioritas                   | Must                                                                                                                                                                         |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                                 |

**FR-008: Kuota real-time & penutupan otomatis**


| Atribut                     | Isi                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan sisa kuota kursi secara real-time dan menonaktifkan tombol daftar saat kuota 0                                                       |
| Aktor                       | Semua role (tampilan), Member (aksi)                                                                                                                          |
| Prakondisi                  | Event berstatus terbit                                                                                                                                        |
| Alur utama                  | 1) Sistem menghitung kuota = kuota awal − jumlah pendaftar. 2) Menampilkan sisa kuota di kartu/detail event. 3) Jika sisa = 0, tombol "Daftar" dinonaktifkan |
| Alur alternatif / kesalahan | Dua Member mendaftar bersamaan pada kuota tersisa 1: sistem harus memastikan hanya satu yang berhasil (operasi atomik)                                        |
| Pascakondisi                | Tampilan kuota selalu konsisten dengan jumlah pendaftar aktual                                                                                                |
| Kriteria penerimaan         | Diberikan kuota tersisa 1 dan dua permintaan daftar bersamaan, ketika diproses, maka hanya satu pendaftaran yang berhasil dan sisa kuota menjadi 0            |
| Prioritas                   | Must                                                                                                                                                          |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                  |

**FR-011: Pengelolaan modul pembelajaran LMS**


| Atribut                     | Isi                                                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola modul pembelajaran dan menetapkan tingkat aksesnya (free/premium)                                |
| Aktor                       | Management                                                                                                                                      |
| Prakondisi                  | Management sudah login                                                                                                                          |
| Alur utama                  | 1) Management membuka daftar modul. 2) Menambah/mengubah/menghapus modul (judul, materi, urutan). 3) Menetapkan tingkat akses free atau premium |
| Alur alternatif / kesalahan | Menghapus modul yang sedang dikerjakan Member: sistem meminta konfirmasi tambahan                                                               |
| Pascakondisi                | Modul tersedia bagi Member sesuai tingkat akses (FR-012)                                                                                        |
| Kriteria penerimaan         | Diberikan modul baru ditandai "premium", ketika disimpan, maka hanya Member premium yang dapat membukanya                                       |
| Prioritas                   | Must                                                                                                                                            |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                    |

**FR-012: Akses modul LMS sesuai tingkat keanggotaan**


| Atribut                     | Isi                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus mengizinkan Member membuka modul "free" tanpa batasan, dan modul "premium" hanya jika status keanggotaannya premium (BR-02)                      |
| Aktor                       | Member                                                                                                                                                        |
| Prakondisi                  | Member sudah login                                                                                                                                            |
| Alur utama                  | 1) Member membuka daftar modul. 2) Memilih modul. 3) Sistem memeriksa tingkat akses modul vs tingkat keanggotaan Member. 4) Menampilkan konten jika diizinkan |
| Alur alternatif / kesalahan | Member free membuka modul premium: sistem menampilkan ajakan upgrade, bukan konten modul                                                                      |
| Pascakondisi                | Member hanya dapat mengakses konten sesuai haknya                                                                                                             |
| Kriteria penerimaan         | Diberikan Member berstatus free, ketika membuka modul premium, maka sistem menampilkan ajakan upgrade dan tidak menampilkan materi                            |
| Prioritas                   | Must                                                                                                                                                          |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user (lihat Bagian 10, pertanyaan #2)                                                                                 |

**FR-013: Pengelolaan bank soal Tes Persiapan Kerja**


| Atribut                     | Isi                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola bank soal (tambah, ubah, hapus soal dan kunci jawaban)        |
| Aktor                       | Management                                                                                                   |
| Prakondisi                  | Management sudah login                                                                                       |
| Alur utama                  | 1) Management membuka bank soal. 2) Menambah/mengubah/menghapus soal pilihan ganda beserta kunci jawaban     |
| Alur alternatif / kesalahan | Soal tanpa kunci jawaban: sistem menolak simpan                                                              |
| Pascakondisi                | Bank soal siap dipakai pada sesi tes Member (FR-014)                                                         |
| Kriteria penerimaan         | Diberikan soal baru dengan kunci jawaban lengkap, ketika disimpan, maka soal muncul pada sesi tes berikutnya |
| Prioritas                   | Must                                                                                                         |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                 |

**FR-014: Pengerjaan & penilaian Tes Persiapan Kerja**


| Atribut                     | Isi                                                                                                                                    |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member mengerjakan tes dan menampilkan skor otomatis setelah selesai                                         |
| Aktor                       | Member                                                                                                                                 |
| Prakondisi                  | Member sudah login dan berhak atas modul tes terkait (FR-012)                                                                          |
| Alur utama                  | 1) Member memulai tes. 2) Menjawab seluruh soal. 3) Mengirim jawaban. 4) Sistem menilai otomatis dan menampilkan skor serta pembahasan |
| Alur alternatif / kesalahan | Member keluar sebelum submit: jawaban tersimpan sebagai draf, tes belum dinilai                                                        |
| Pascakondisi                | Skor dan riwayat tes tersimpan pada profil Member (FR-015)                                                                             |
| Kriteria penerimaan         | Diberikan Member menjawab seluruh soal dan submit, ketika diproses, maka skor tampil dalam hitungan detik tanpa penilaian manual       |
| Prioritas                   | Must                                                                                                                                   |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                           |

**FR-016: Pengelolaan master Template CV**


| Atribut                     | Isi                                                                                                                                           |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola master template CV (tambah, ubah, hapus)                                                       |
| Aktor                       | Management                                                                                                                                    |
| Prakondisi                  | Management sudah login                                                                                                                        |
| Alur utama                  | 1) Management mengunggah/menyusun template baru. 2) Menentukan field data yang dibutuhkan template. 3) Menyimpan dan mempublikasikan template |
| Alur alternatif / kesalahan | Menghapus template yang sedang dipakai Member: sistem meminta konfirmasi tambahan                                                             |
| Pascakondisi                | Template tersedia untuk dipilih Member (FR-017)                                                                                               |
| Kriteria penerimaan         | Diberikan template baru disimpan, ketika dipublikasikan, maka template muncul di daftar pilihan Member                                        |
| Prioritas                   | Must                                                                                                                                          |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                  |

**FR-017: Pelengkapan profil CV (riwayat pendidikan, pengalaman, keahlian)**


| Atribut                     | Isi                                                                                                                                                                 |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member menambah, mengubah, dan menghapus riwayat pendidikan, pengalaman, serta keahlian pada profilnya sendiri                           |
| Aktor                       | Member                                                                                                                                                              |
| Prakondisi                  | Member sudah login                                                                                                                                                 |
| Alur utama                  | 1) Member membuka halaman Profil/CV. 2) Menambah/mengubah/menghapus entri riwayat pendidikan, pengalaman kerja, dan keahlian. 3) Sistem menyimpan sebagai bagian profil Member (bukan tersimpan per dokumen CV) |
| Alur alternatif / kesalahan | Field wajib kosong pada satu entri (mis. nama institusi/organisasi): sistem menolak menyimpan entri tersebut saja, entri lain tidak terpengaruh                    |
| Pascakondisi                | Profil Member berisi riwayat pendidikan/pengalaman/keahlian terbaru, siap dipakai untuk membuat CV dengan template manapun (FR-018) tanpa mengisi ulang             |
| Kriteria penerimaan         | Diberikan Member menambah satu entri pengalaman baru, ketika disimpan, maka entri tersebut langsung tersedia untuk seluruh CV yang digenerate berikutnya           |
| Prioritas                   | Must                                                                                                                                                                |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user (mengikuti keputusan desain ERD AD-05: data CV disimpan di level profil Member, bukan per dokumen CV)                  |

**FR-018: Pembuatan & pengunduhan berkas CV dari profil Member**


| Atribut                     | Isi                                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member memilih template CV dan menghasilkan berkas CV dari data profilnya (FR-017) untuk diunduh                       |
| Aktor                       | Member                                                                                                                                            |
| Prakondisi                  | Member sudah login; minimal satu template tersedia                                                                                               |
| Alur utama                  | 1) Member memilih template CV. 2) Sistem merender data profil (nama, ringkasan, riwayat pendidikan, pengalaman, keahlian) ke dalam template terpilih. 3) Member mengunduh berkas (mis. PDF) |
| Alur alternatif / kesalahan | Proses rendering gagal: sistem menampilkan pesan galat dan tidak menghasilkan berkas rusak                                                       |
| Pascakondisi                | Berkas CV tersedia untuk diunduh Member; dapat digenerate ulang kapan saja dengan template lain tanpa mengisi ulang data profil                   |
| Kriteria penerimaan         | Diberikan profil Member sudah memiliki minimal satu entri pendidikan, ketika Member memilih template dan menekan unduh, maka berkas CV berisi data terbaru dari profil tersebut |
| Prioritas                   | Must                                                                                                                                              |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user. **Catatan:** unduhan CV adalah fitur inti (bukan "fungsi ekspor data" administratif yang dinyatakan Out of Scope di 3.2); lihat 6.6 untuk batasannya |

**FR-019: Publikasi Info Loker/Magang**


| Atribut                     | Isi                                                                                                                                           |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mempublikasikan info loker/magang (judul, deskripsi, kualifikasi, tenggat, tautan pendaftaran eksternal) |
| Aktor                       | Management                                                                                                                                    |
| Prakondisi                  | Management sudah login                                                                                                                        |
| Alur utama                  | 1) Management mengisi form lowongan. 2) Menentukan tenggat pendaftaran. 3) Mempublikasikan                                                    |
| Alur alternatif / kesalahan | Tenggat di masa lalu: sistem menolak simpan                                                                                                   |
| Pascakondisi                | Lowongan tampil bagi Member dan Guest (FR-020)                                                                                                |
| Kriteria penerimaan         | Diberikan lowongan valid, ketika dipublikasikan, maka lowongan muncul di halaman Info Loker/Magang                                            |
| Prioritas                   | Must                                                                                                                                          |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                  |

**FR-022: Pengelolaan Artikel**


| Atribut                     | Isi                                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management menulis, menyunting, dan mengatur status (draf/terbit) artikel |
| Aktor                       | Management                                                                                          |
| Prakondisi                  | Management sudah login                                                                              |
| Alur utama                  | 1) Management menulis judul & isi artikel. 2) Menyimpan sebagai draf atau menerbitkan               |
| Alur alternatif / kesalahan | Judul kosong: sistem menolak simpan                                                                 |
| Pascakondisi                | Artikel berstatus draf (tidak publik) atau terbit (tampil di FR-023/FR-024)                         |
| Kriteria penerimaan         | Diberikan artikel diisi lengkap, ketika diterbitkan, maka artikel tampil pada daftar artikel publik |
| Prioritas                   | Must                                                                                                |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                        |

**FR-023: Pembacaan Artikel oleh Member/Guest**


| Atribut                     | Isi                                                                                                                                          |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan artikel berstatus "terbit" kepada Member dan Guest                                                                  |
| Aktor                       | Member, Guest                                                                                                                                |
| Prakondisi                  | Minimal ada satu artikel berstatus terbit                                                                                                    |
| Alur utama                  | 1) Pengguna membuka halaman Artikel. 2) Sistem menampilkan daftar artikel terbit, terbaru lebih dulu. 3) Pengguna membuka salah satu artikel |
| Alur alternatif / kesalahan | Artikel berstatus draf diakses lewat tautan langsung: sistem menampilkan halaman tidak ditemukan                                             |
| Pascakondisi                | —                                                                                                                                           |
| Kriteria penerimaan         | Diberikan artikel berstatus terbit, ketika Guest membuka halaman Artikel, maka artikel tersebut terlihat tanpa perlu login                   |
| Prioritas                   | Must                                                                                                                                         |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                 |

**FR-024: Dashboard Guest (halaman publik)**


| Atribut                     | Isi                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan halaman publik berisi Introduction, Upcoming Event, Statistik, Dokumentasi, Artikel terbaru, Testimoni, dan CTA bergabung, diperbarui otomatis dari data modul terkait   |
| Aktor                       | Guest (tampilan), Management (sumber data lewat modul masing-masing)                                                                                                                              |
| Prakondisi                  | Minimal ada data dasar (event, statistik, artikel) untuk ditampilkan                                                                                                                              |
| Alur utama                  | 1) Guest membuka Beranda. 2) Sistem mengambil data terbaru dari modul Event, Statistik, Dokumentasi, Artikel, dan Testimoni yang disetujui (FR-027). 3) Menampilkan seluruhnya dalam satu halaman |
| Alur alternatif / kesalahan | Belum ada event mendatang: bagian "Upcoming Event" menampilkan status kosong yang informatif, bukan error                                                                                         |
| Pascakondisi                | —                                                                                                                                                                                                |
| Kriteria penerimaan         | Diberikan ada event terbit baru, ketika Guest membuka Beranda, maka event tersebut tampil di "Upcoming Event" tanpa Management mengubah halaman secara manual                                     |
| Prioritas                   | Must                                                                                                                                                                                              |
| Status konfirmasi           | Asumsi developer — menunggu konfirmasi user                                                                                                                                                      |

### 6.4 User Story (Opsional, Membantu Validasi dengan User Awam)


| ID    | Sebagai...   | Saya ingin...                                                       | Agar...                                                  | FR terkait                                             |
| ----- | ------------ | ------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| US-01 | calon Member | mendaftar keanggotaan Dipcor lewat website                          | tidak perlu mengisi Google Form terpisah                 | FR-003                                                 |
| US-02 | Management   | meninjau dan menyetujui pendaftar baru                              | hanya mahasiswa/alumni diploma yang sah jadi Member      | FR-004                                                 |
| US-03 | Member       | mendaftar event #PojokNgopi langsung dari website                   | tidak perlu lewat WhatsApp/Google Form terpisah          | FR-006, FR-007                                         |
| US-04 | Member       | melihat sisa kuota sebelum mendaftar                                | tahu peluang kebagian kursi                              | FR-008                                                 |
| US-05 | Member       | mengakses modul belajar sesuai paket saya                           | tahu modul mana yang bisa saya buka                      | FR-012                                                 |
| US-06 | Member       | mengerjakan tes persiapan kerja dan langsung tahu skornya           | bisa segera mengukur kesiapan kerja saya                 | FR-014                                                 |
| US-07 | Member       | mengisi data sekali dan mengunduh CV jadi                           | tidak perlu desain CV sendiri dari nol                   | FR-017, FR-018                                         |
| US-08 | Member/Guest | mencari info loker sesuai jurusan saya                              | tidak membuang waktu membaca lowongan yang tidak relevan | FR-020                                                 |
| US-09 | Guest        | melihat kegiatan Dipcor di satu halaman                             | yakin untuk ikut bergabung                               | FR-024                                                 |
| US-10 | Management   | mengelola semua konten (event, LMS, artikel, dsb.) dari satu tempat | tidak perlu berpindah antar-platform                     | FR-005, FR-006, FR-011, FR-013, FR-016, FR-019, FR-022 |

### 6.5 Kebutuhan Antarmuka Eksternal


| ID    | Sistem luar          | Tujuan integrasi                                                                                                    | Arah data        | Catatan                                                          |
| ----- | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------------------------------------------------------------- |
| EI-01 | Zoom / Google Meet   | Menyediakan tautan rapat online untuk event (bukan integrasi API, hanya tautan yang disalin manual oleh Management) | Keluar           | Tidak ada panggilan API; cukup field tautan pada FR-006          |
| EI-02 | WhatsApp / Instagram | Tautan ajakan bergabung grup WA dan akun Instagram komunitas.                                                       | Keluar           | Tidak ada integrasi API; tautan statis pada Dashboard/Footer     |
| EI-03 | Payment gateway      | **Tidak ada pada versi ini** — transaksi digital di luar ruang lingkup (lihat 3.2 Out of Scope dan BR-02)          | —               | Status tingkat keanggotaan premium diubah manual oleh Management |
| EI-04 | Verifikator WhatsApp | Verifikasi akun pengguna melalui nomor WhatsApp                                                                     | Masuk dan Keluar |                                                                  |

*Tidak ada integrasi email/notifikasi otomatis pada versi ini; lihat FR-008 catatan "Could" di bagian 6.2 untuk kemungkinan pengembangan lanjutan.*

### 6.6 Kebutuhan Data


| Data / Entitas           | Deskripsi                                                                                                                                                                                               | Sumber                                     | Retensi                                         | Sensitif?                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------- | --------------------------------------------------------------------- |
| Akun Pengguna            | Kredensial login & role (Management/Member)                                                                                                                                                             | Input saat registrasi/dibuat Management    | Selama akun aktif +\[x\] tahun setelah nonaktif | Ya (password, kontak)                                                 |
| Keanggotaan (Membership) | Nama lengkap, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin, status (Menunggu Verifikasi/Aktif/Ditolak/Nonaktif), tingkat (free/premium) | Input calon Member (FR-003)                | Selama berstatus Member +\[x\] tahun            | Ya (kontak pribadi, TTL, jenis kelamin — data pribadi sesuai UU PDP) |
| Event                    | Judul, hashtag program, deskripsi, jadwal, mode, lokasi/tautan, narasumber, kuota                                                                                                                       | Input Management (FR-006)                  | Permanen (arsip dokumentasi)                    | Tidak                                                                 |
| Pendaftaran Event        | Member, event, waktu daftar, status (terdaftar/batal)                                                                                                                                                   | Input Member (FR-007)                      | Sama dengan Event terkait                       | Ya (terhubung ke data Member)                                         |
| Modul Pembelajaran       | Judul, materi, urutan, tingkat akses (free/premium)                                                                                                                                                     | Input Management (FR-011)                  | Permanen                                        | Tidak                                                                 |
| Bank Soal & Hasil Tes    | Soal, kunci jawaban, jawaban Member, skor                                                                                                                                                               | Input Management (soal) & Member (jawaban) | Permanen (riwayat progres)                      | Ya (terhubung ke data Member)                                         |
| Template CV              | Struktur/field template CV                                                                                                                                                                              | Input Management (FR-016)                  | Permanen                                        | Tidak                                                                 |
| Profil CV Member         | Riwayat pendidikan, pengalaman, keahlian, dan ringkasan profil — disimpan di level profil Member (bukan per dokumen CV), dipakai ulang untuk setiap CV yang digenerate dengan template manapun (lihat ERD §3.4, AD-05) | Input Member (FR-017)                      | Selama Member aktif +\[x\] tahun                | Ya                                                                    |
| Dokumen CV Tergenerate   | Tautan template yang dipilih dan berkas CV hasil generate (tidak menyimpan ulang isi data, hanya referensi ke Profil CV Member saat digenerate)                                                          | Dihasilkan sistem (FR-018)                  | Selama Member aktif +\[x\] tahun                | Ya (berisi identitas Member)                                          |
| Info Loker/Magang        | Judul, deskripsi, kualifikasi, tenggat, tautan eksternal                                                                                                                                                | Input Management (FR-019)                  | Sampai tenggat +\[x\] bulan arsip               | Tidak                                                                 |
| Artikel                  | Judul, isi, status (draf/terbit), tanggal terbit                                                                                                                                                        | Input Management (FR-022)                  | Permanen                                        | Tidak                                                                 |
| Testimoni                | Isi testimoni, pengirim (Member), status moderasi                                                                                                                                                       | Input Member (FR-026)                      | Permanen (jika disetujui)                       | Ya (terhubung ke data Member jika nama ditampilkan)                   |
| FAQ                      | Pertanyaan & jawaban                                                                                                                                                                                    | Input Management (FR-028)                  | Permanen                                        | Tidak                                                                 |
| Log Audit                | Pengguna, aksi, data yang diubah, waktu                                                                                                                                                                 | Otomatis sistem (FR-029)                   | \[x\] tahun                                     | Ya (metadata aktivitas pengguna)                                      |

*Migrasi data lama:* Tidak ada data lama yang perlu dipindahkan — publikasi sebelumnya hanya berupa postingan Instagram dan isian Google Forms yang tidak terstruktur untuk dimigrasikan otomatis **\[ASUMSI\]**.

*Catatan Out of Scope (3.2):* "Fungsi ekspor data" yang dinyatakan di luar ruang lingkup merujuk pada ekspor data administratif massal (mis. unduh seluruh data Member/peserta event ke Excel oleh Management), **bukan** unduhan satu berkas CV milik Member sendiri (FR-018) yang merupakan fitur inti produk.

## 7. Kebutuhan Non-Fungsional (Non-Functional Requirements)

> Tiap NFR harus **terukur dan dapat diuji**. Nilai pada kolom Target di bawah hanyalah **usulan awal** untuk didiskusikan dengan user; sesuaikan dengan konteks dan tanyakan apa yang masuk akal bagi mereka.


| ID     | Kategori        | Kebutuhan                             | Target (usulan)                                                                                                                                    | Cara verifikasi             | Prioritas |
| ------ | --------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | --------- |
| NFR-01 | Performa        | Waktu muat halaman utama              | < 2 detik pada koneksi 4G                                                                                                                          | Lighthouse / uji manual     | Should    |
| NFR-02 | Performa        | Waktu respons API untuk operasi umum  | < 500 ms pada 95% permintaan, beban\[N\] pengguna bersamaan                                                                                        | Uji beban (k6 / hey)        | Should    |
| NFR-03 | Kapasitas       | Jumlah pengguna                       | ≈205 pengguna terdaftar (5 Management + 50 Member + 150 Guest, estimasi awal Wawancara 1, lihat 4.2);**\[ASUMSI\]** ≤50 pengguna aktif bersamaan | Uji beban                   | Must      |
| NFR-04 | Ketersediaan    | Waktu aplikasi dapat diakses          | \[99% per bulan, di luar jendela perawatan\]                                                                                                       | Uptime monitor              | Should    |
| NFR-05 | Keamanan        | Autentikasi dan penyimpanan password  | Password di-hash (bcrypt/argon2); sesi dengan token berkedaluwarsa                                                                                 | Code review / uji keamanan  | Must      |
| NFR-06 | Keamanan        | Transmisi data                        | Semua trafik lewat HTTPS                                                                                                                           | Pemeriksaan SSL             | Must      |
| NFR-07 | Keamanan        | Perlindungan terhadap kerentanan umum | Mengacu pada OWASP Top 10 (SQL injection, XSS, CSRF, dll.)                                                                                         | Checklist OWASP             | Must      |
| NFR-08 | Privasi         | Perlindungan data pribadi             | Sesuai UU PDP; hanya data yang diperlukan yang dikumpulkan                                                                                         | Review data                 | Must      |
| NFR-09 | Usability       | Kemudahan penggunaan                  | Pengguna baru dapat menyelesaikan\[tugas utama\] tanpa bantuan dalam \[x\] menit                                                                   | Uji usability saat UAT      | Should    |
| NFR-10 | Kompatibilitas  | Perangkat dan peramban                | Browser modern (Chrome, Firefox, Edge, Safari 2 versi terakhir); responsif di layar HP                                                             | Uji manual lintas perangkat | Must      |
| NFR-11 | Aksesibilitas   | Keterbacaan                           | Kontras dan ukuran teks sesuai WCAG 2.1 AA (sejauh memungkinkan)                                                                                   | Audit dengan tool           | Could     |
| NFR-12 | Keandalan       | Backup data                           | Backup otomatis harian; uji pemulihan setiap\[bulan\]                                                                                              | Uji restore                 | Must      |
| NFR-13 | Keandalan       | Penanganan kegagalan                  | Pesan galat yang jelas; tidak ada kehilangan data saat gagal simpan                                                                                | Uji skenario gagal          | Should    |
| NFR-14 | Maintainability | Kemudahan perawatan                   | Kode di repository dengan CI, dokumentasi API, dan README yang bisa diikuti orang lain                                                             | Review                      | Should    |
| NFR-15 | Observability   | Pencatatan dan pemantauan             | Log kesalahan terpusat dan notifikasi saat aplikasi mati                                                                                           | Pemeriksaan konfigurasi     | Should    |
| NFR-16 | Portabilitas    | Lingkungan jalan                      | Aplikasi dapat dijalankan dengan Docker                                                                                                            | Menjalankan dari nol        | Must      |
| NFR-17 | Lokalisasi      | Bahasa dan format                     | Bahasa Indonesia; zona waktu WIB; mata uang Rupiah                                                                                                 | Review                      | Must      |
| NFR-18 | Biaya           | Biaya operasional                     | \[Gratis / maks. Rp... per bulan\]                                                                                                                 | Tagihan layanan             | Must      |

## 8. Persyaratan Penerimaan dan Pengujian

- Setiap FR dan NFR berprioritas *Must* harus memiliki minimal satu test case di dokumen UAT.
- Aplikasi dinyatakan diterima ketika: \[semua FR Must lulus UAT; tidak ada bug kritis/mayor terbuka; NFR Must terpenuhi\].
- Kategori bug: Kritis (aplikasi tidak bisa dipakai), Mayor (fitur utama rusak), Minor (kosmetik/alternatif tersedia).

### Matriks Keterlacakan (Requirement Traceability Matrix)


| Masalah | Tujuan                     | Business Rule              | FR / NFR                       | Desain (diisi Fase 2) | Test case (diisi Fase 4) |
| ------- | -------------------------- | -------------------------- | ------------------------------ | --------------------- | ------------------------ |
| P-01    | Indikator 1–6 (lihat 1.3) | BR-01, BR-02, BR-03, BR-04 | FR-001 s.d. FR-029 (lihat 6.2) |                       |                          |
| P-02    | —                         | —                         | — (menunggu Wawancara 2)      |                       |                          |

## 9. Risiko Proyek (Awal)


| ID   | Risiko                                                                         | Kemungkinan | Dampak | Mitigasi                                          |
| ---- | ------------------------------------------------------------------------------ | ----------- | ------ | ------------------------------------------------- |
| R-01 | User baru menyadari kebutuhan setelah melihat prototype sehingga scope berubah | Tinggi      | Sedang | Review berkala; proses change request tertulis    |
| R-02 | Narasumber tidak tersedia / data contoh terlambat                              | Sedang      | Sedang | Jadwalkan wawancara dan review sejak awal         |
| R-03 | Batasan biaya gratis membatasi kapasitas layanan                               | Sedang      | Sedang | Pantau kuota; rancang agar mudah dipindah layanan |
| R-04 | \[risiko lain\]                                                                |             |        |                                                   |

## 10. Daftar Pertanyaan Terbuka


| No | Pertanyaan                                                                                                                                | Ditujukan ke     | Batas waktu | Status                               |
| -- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ----------- | ------------------------------------ |
| 1  | Apa saja kendala/pain point operasional spesifik yang dirasakan saat ini (pencatatan event, member, LMS, dsb.)?                           | Farhan Yuscatama | Wawancara 2 | Tidak Perlu Ditanyakan               |
| 2  | Apakah LMS tingkat premium memang berbayar? Jika ya, bagaimana mekanisme pembayarannya mengingat transaksi digital di luar scope (BR-02)? | Farhan Yuscatama | Wawancara 2 | Nantinya menggunakan payment gateway |
| 3  | Apakah pendaftaran Member perlu proses verifikasi/approval oleh Management (BR-03), atau otomatis aktif setelah mengisi form?             | Farhan Yuscatama | Wawancara 2 | Otomatis Melalui WhatsApp            |
| 4  | Apakah ada tingkatan/role lain selain Management, Member, dan Guest (mis. membedakan mahasiswa aktif vs alumni)?                          | Farhan Yuscatama | Wawancara 2 | Tidak Ada                            |
| 5  | Berapa target jumlah pengguna aktif bersamaan yang realistis untuk NFR-03?                                                                | Farhan Yuscatama | Wawancara 2 | Sementara 500an dulu                 |
| 6  | Aturan bisnis konkret apa saja yang berlaku di luar yang diasumsikan pada Bab 5 (BR-01 s.d. BR-04)?                                       | Farhan Yuscatama | Wawancara 2 | Tidak Ada                            |
| 7  | Apakah FR prioritas Must pada Bab 6 sudah sesuai urutan kepentingan, atau ada modul yang harus didahulukan/ditunda?                       | Farhan Yuscatama | Wawancara 2 | Ya                                   |

## 11. Proses Perubahan Requirement

Perubahan setelah SRS disetujui hanya diterima melalui **permintaan perubahan tertulis** yang memuat: deskripsi perubahan, alasan, dampak pada jadwal dan biaya, serta persetujuan dari pemilik proyek. Setiap perubahan yang disetujui menghasilkan versi SRS baru dan tercatat di Riwayat Dokumen.

## 12. Persetujuan (Sign-off)

Dengan menandatangani dokumen ini, pihak-pihak berikut menyatakan bahwa requirement di atas telah dibaca, dipahami, dan disetujui sebagai dasar pengembangan.


| Nama                         | Peran               | Tanda tangan | Tanggal |
| ---------------------------- | ------------------- | ------------ | ------- |
| \[Nama user / pemilik\]      | Pemilik proyek      |              |         |
| \[Nama perwakilan pengguna\] | Perwakilan pengguna |              |         |
| \[Nama kamu\]                | Developer / Analis  |              |         |
