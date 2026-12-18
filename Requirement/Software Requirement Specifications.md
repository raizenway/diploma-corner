# Software Requirements Specification (SRS)

**Diploma Corner Platform (DIpcor)** · Versi 0.10 (DISETUJUI) · 18 Desember 2026 · Disusun oleh: Hari

> **Cara pakai draf ini:** teks dalam \[kurung siku\] harus diganti dengan hasil wawancara. Baris bertanda *(contoh)* hanyalah ilustrasi format dan harus dihapus atau diganti. Kutipan seperti ini (blockquote) adalah panduan untukmu; hapus sebelum dokumen dikirim ke user. Tandai apa pun yang belum dikonfirmasi user dengan **\[ASUMSI\]** agar tidak dianggap sudah disepakati.

## Riwayat Dokumen


| Versi | Tanggal     | Penulis | Perubahan                                                                                                                                                                                                                                    | Status               |
| ----- | ----------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| 1     | 10 Des 2026 | Hari    | Draf awal berdasarkan wawancara 1                                                                                                                                                                                                            | Waiting for Approval |
| 2     | 10 Des 2026 | Hari    | Lengkapi Bab 6 (Functional Requirement) secara menyeluruh berdasarkan daftar modul & stakeholder dari Wawancara 1; tambah Business Rule, Daftar Masalah, dan Pertanyaan Terbuka pendukung — seluruhnya usulan developer menunggu konfirmasi | Waiting for Approval |
| 3     | 11 Des 2026 | Hari    | Selaraskan FR-017/FR-018 dan Bab 6.6 dengan keputusan desain ERD: data CV (riwayat pendidikan, pengalaman, keahlian) disimpan di level profil Member dan dipakai ulang lintas template, bukan diisi ulang per dokumen CV                    | Waiting for Approval |
| 4     | 13 Des 2026 | Hari    | Perbaikan besar berdasarkan konfirmasi 38 pertanyaan (13 Des 2026): BR-01..BR-05 didefinisikan ulang; aktivasi akun langsung aktif tanpa verifikasi WhatsApp versi ini (FR-004 ditulis ulang); FR-007 Member/Guest; mode event online/offline/hybrid; presensi (FR-031), kategori event dinamis (FR-030), dokumentasi event (FR-032), reset password via email (FR-033); LMS satu modul satu PDF tanpa enrollment/sertifikat; CV PDF saja dan template layout tetap developer; loker tautan eksternal tanpa filter jurusan; testimoni & statistik Beranda statis oleh developer (FR-026/FR-027 Won't); §10 & NFR-03 diselaraskan | Draf revisi — menunggu tinjauan |
| 5     | 13 Des 2026 | Hari    | Amendemen berdasarkan arahan lanjutan: FR-007/FR-008 peserta tetap dapat mendaftar saat kuota habis dengan flag daftar tunggu; FR-009 ditambah detail pembatalan (jumlah peserta terdaftar berkurang dan promosi daftar tunggu FIFO); FR-011 "urutan" ditegaskan sebagai urutan tampil katalog; FR-013 ditegaskan sistem memiliki beberapa paket soal; tambah FR-034 laman Manajemen Pengguna dan FR-035 laman master untuk setiap modul (Master Event, Master Lowongan, Master Artikel, Master Modul, Master Bank Soal, dll.) | Approved |
| 6 | 17 Des 2026 | Hari | FR-036–038 untuk pengelolaan akun mandiri dari menu profil. Dampak jadwal dan biaya belum dinilai. | Approved |
| 7 | 18 Des 2026 | Hari | Perluasan FR-035 agar Management dapat langsung menuju halaman pengelolaan dari menu avatar atau dari fitur yang sedang dibuka. Dampak jadwal dan biaya belum dinilai. | Disetujui 18 Des 2026 |
| 8 | 18 Des 2026 | Hari | CR-08 (§11): sandi registrasi, hitungan kursi, tautan pembatalan Guest dan akses Manajemen Pengguna. | Disetujui melalui percakapan |
| 9 | 18 Des 2026 | Hari | CR-09 · D04: hasil tes menampilkan jawaban benar tanpa uraian (FR-014). | Disetujui melalui percakapan |
| 10 | 18 Des 2026 | Hari | CR-10 · §6.7: kodifikasi unik frame UI lintas halaman. | Disetujui melalui percakapan |

## Daftar Istilah


| Istilah            | Definisi                                |
| ------------------ | --------------------------------------- |
| Management | Pengurus/pengelola komunitas yang mengelola konten dan akun pada sistem. |
| Member | Mahasiswa/alumni diploma terdaftar yang menggunakan layanan komunitas; pendaftaran terbuka untuk semua kampus dan jurusan. |
| Guest | Pengunjung yang belum memiliki akun. |
| Event (Agenda) | Kegiatan komunitas (seminar, workshop, olahraga, dsb.) yang dipublikasikan Management. |
| LMS (Class) | Learning Management System: modul pembelajaran PDF dan Tes Persiapan Kerja. "Class" adalah nama tampilan menu untuk LMS. |
| Lowongan | Info loker/magang yang dipublikasikan Management dengan pendaftaran melalui tautan eksternal. |
| CV Builder (Template CV) | Fitur pembuatan CV dari data profil Member menggunakan template yang disediakan. |
| Presensi | Pencatatan kehadiran peserta event terdaftar. |
| Poster | Gambar utama event yang wajib diunggah Management saat membuat event. |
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
| 6  | Dashboard | Belum ada | Dashboard (Beranda publik) yang menampilkan: Intro, Statistik (statis), Event mendatang, Dokumentasi, Testimoni (statis), Preview info loker, Artikel terbaru, dan CTA bergabung |

> Tujuan yang tidak bisa diukur akan sulit dinyatakan "selesai". Usahakan setiap tujuan punya angka.

## 2. Permasalahan yang Akan Diselesaikan

### 2.1 Kondisi Saat Ini (As-Is)

Saat ini publikasi event dilakukan lewat postingan Instagram, pendaftaran dan koordinasi peserta lewat grup WhatsApp dan Google Forms, materi pembelajaran belum terkelola dalam satu sistem, belum ada pembuatan CV, info loker/magang belum terkelola, dan artikel hanya berupa postingan Instagram (lihat §1.3). Data pendaftar tersebar antar-platform sehingga sulit dipantau dan direkap.

### 2.2 Daftar Masalah


| ID   | Masalah                                                                                                                                                                                                                                      | Dampak                                                                                    | Frekuensi                          | Sumber                         |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------ |
| P-01 | Belum ada sistem terintegrasi untuk memetakan & mengelola seluruh layanan Dipcor (Event, LMS, Template CV, Info Loker/Magang, Artikel); publikasi & pendaftaran event masih tersebar di postingan Instagram, grup WhatsApp, dan Google Forms | Data pendaftar & dokumentasi tidak terpusat, sulit dipantau, dan berisiko hilang/duplikat | Rutin (tiap ada event/konten baru) | Wawancara 1                    |
| P-02 | **\[ASUMSI — belum digali\]** Detail kendala operasional spesifik (mis. keluhan rekap manual, duplikasi data pendaftar, kesulitan memantau statistik) belum dibahas pada Wawancara 1                                                        | \[belum ada data\]                                                                        | \[belum ada data\]                 | Lihat Bagian 10, pertanyaan #1 |

### 2.3 Kondisi yang Diharapkan (To-Be)

Seluruh layanan komunitas terintegrasi dalam satu website: Management mempublikasikan event, modul PDF, tes, template CV, info loker, dan artikel dari satu tempat; Member dan Guest mendaftar event langsung di website; Member mengakses LMS dan membuat CV dari profilnya; Beranda publik menampilkan konten terbaru dari modul-modul tersebut (FR-024).

## 3. Scope Proyek

### 3.1 In Scope (Dikerjakan)
- Aplikasi website yang dapat diakses melalui internet, responsif di HP dan laptop
- Modul yang sudah disepakati pada indikator keberhasilan: Event (termasuk presensi dan dokumentasi), LMS (modul pembelajaran PDF & tes persiapan kerja), Template CV, Info Loker/Magang, Artikel, dan Dashboard publik (Beranda)
- Manajemen keanggotaan (membership) Member Dipcor beserta data pendaftarannya; pendaftaran mandiri langsung aktif tanpa verifikasi WhatsApp pada versi ini
- Halaman publik lain: FAQ (dapat dicari), Tentang, Pengurus, dan Kontak sebagai halaman statis
- Reset password melalui email (FR-033)

### 3.2 Out of Scope (Tidak Dikerjakan)
- Fungsi ekspor data (termasuk ekspor log audit)
- Pengelolaaan dokumen-dokumen management
- SEO
- Mobile Apps
- Transaksi Digital (payment gateway menyusul setelah versi ini)
- Verifikasi OTP WhatsApp (ditunda sampai tersedia layanan yang terjangkau/gratis)
- Sertifikat LMS, enrollment kursus, materi LMS berbentuk video/gambar, lamaran lowongan internal, menyimpan (bookmark) lowongan/artikel, testimoni yang dikirim Member, dan login via WhatsApp

### 3.3 Asumsi


| ID   | Asumsi        | Dikonfirmasi oleh user? |
| ---- | ------------- | ----------------------- |
| A-01 | Struktur data | Sudah |
| A-02 | **[ASUMSI]** Presensi event dicatat oleh Management selama acara berlangsung sampai 15 menit setelah acara selesai (FR-031) — aktor presensi belum dikonfirmasi | Belum |
| A-03 | **[ASUMSI]** Provider email untuk reset password (FR-033) belum dipilih; harus sesuai constraint biaya C-01 | Belum |
| A-04 | Target kapasitas pengguna dan masa retensi data belum ditetapkan; ditetapkan kembali pada fase verifikasi (lihat NFR-03 dan §6.6) | Ditunda |

### 3.4 Batasan (Constraints)


| ID   | Batasan                                             | Jenis    |
| ---- | ----------- | ------ |
| C-01 | Biaya infrastruktur harus gratis atau mendekati nol — termasuk keputusan menunda verifikasi OTP WhatsApp karena belum ada layanan gratis yang layak (Q4) | Anggaran |
| C-02 | Provider email reset password harus tersedia pada tier gratis/layanan yang terjangkau | Anggaran |

### 3.5 Ketergantungan (Dependencies)
- Tautan Zoom/Google Meet untuk event online/hybrid, disalin manual oleh Management (EI-01)
- Provider email untuk pengiriman tautan reset password (EI-05) — provider belum dipilih (A-03)

## 4. Analisis Stakeholder

### 4.1 Daftar Stakeholder


| Stakeholder       | Peran                              | Kepentingan / Harapan              | Pengaruh | Tingkat keterlibatan |
| :---------------- | ---------------------------------- | ---------------------------------- | -------- | -------------------- |
| Pemilik           | Pengambil keputusan produk | Pemilik produk | Tinggi   | Tinggi               |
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
| BR-01 | Event Dipcor gratis dan terbuka untuk umum — Member maupun Guest — tanpa pembayaran dan tanpa kaitan status mahasiswa/alumni                                             | Keputusan komunitas (konfirmasi 13 Des 2026)                   | Alur pendaftaran event tidak memiliki langkah pembayaran; Guest dapat mendaftar (FR-007) |
| BR-02 | Perubahan tingkat keanggotaan (free/premium) dilakukan manual oleh Management pada versi ini; payment gateway digunakan pada versi berikutnya                          | Keputusan komunitas (konfirmasi 13 Des 2026, §10 #2)           | Tidak ada integrasi pembayaran (EI-03); premium tidak memiliki kedaluwarsa pada versi ini (FR-005) |
| BR-03 | Pendaftaran Member dilakukan mandiri dan akunnya langsung aktif tanpa verifikasi WhatsApp pada versi ini; verifikasi WhatsApp ditunda sampai tersedia layanan yang terjangkau | Keputusan komunitas (konfirmasi 13 Des 2026, Q4)               | Tidak ada alur OTP/approval pada registrasi (FR-003/FR-004); EI-04 tidak aktif versi ini |
| BR-04 | Setiap perubahan data penting oleh Management wajib tercatat untuk akuntabilitas internal, termasuk kegagalan login dan percobaan akses ilegal                          | Keputusan komunitas (konfirmasi 13 Des 2026)                   | Sistem menyimpan log perubahan (FR-029)                  |
| BR-05 | LMS (modul pembelajaran dan Tes Persiapan Kerja) hanya dapat diakses Member yang sudah login; Guest tidak dapat mengaksesnya                                            | Keputusan komunitas (konfirmasi 13 Des 2026)                   | Guest yang membuka LMS diarahkan ke login (FR-002/FR-012) |

## 6. Kebutuhan Fungsional (Functional Requirements)

### 6.1 Pedoman Penulisan

- Satu requirement, satu kalimat, satu hal yang bisa diuji.
- Format: **"Sistem harus \[kemampuan\] ketika \[kondisi\]."**
- Hindari kata samar: cepat, mudah, fleksibel, user-friendly, dan sebagainya.
- **Prioritas** memakai MoSCoW: **M**ust (wajib), **S**hould (sebaiknya), **C**ould (bisa), **W**on't (tidak sekarang).
- Setiap FR punya **ID unik** dan **kriteria penerimaan** agar bisa dipetakan ke test case.

### 6.2 Ringkasan Daftar Kebutuhan Fungsional

> **Catatan penting:** **Pembaruan 13 Desember 2026:** keputusan atas 38 pertanyaan konfirmasi (lihat §10) sudah diterapkan pada revisi ini. FR yang bersumber dari keputusan tersebut berstatus "Diputuskan 13 Des 2026" pada kolom status blok detailnya (§6.3). Hanya item yang ditandai **[ASUMSI]** (FR-031 aktor presensi, EI-05/A-03 provider email) yang masih menunggu konfirmasi. Riwayat perubahan lengkap ada di tabel Riwayat Dokumen versi 4. Status tiap FR tercatat pada kolom "Status konfirmasi" blok detailnya di 6.3.
>
> "Content Management System" dan "User Management" yang disebut pada hasil wawancara tidak dibuat sebagai modul terpisah, melainkan direalisasikan sebagai FR pengelolaan (CRUD) oleh role Management pada setiap modul terkait di bawah (Event, LMS, Template CV, Info Loker/Magang, Artikel, Dashboard, Keanggotaan).


| ID     | Modul             | Kebutuhan                                                                                                                                                                                                             | Role               | Prioritas | Terkait (BR/P)     |
| ------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | --------- | ------------------ |
| FR-001 | Autentikasi       | Sistem harus memungkinkan Management dan Member login dengan email dan password; role ditentukan dari akun terdaftar, bukan dipilih pengguna pada form login | Management, Member | Must      | P-01               |
| FR-002 | Autentikasi       | Sistem harus membatasi akses fitur sesuai role (Management/Member/Guest), termasuk mengarahkan Guest ke halaman login ketika membuka LMS | Semua              | Must      | P-01, BR-05        |
| FR-003 | Keanggotaan       | Sistem harus memungkinkan calon Member mendaftar mandiri dengan menetapkan kata sandi, mengonfirmasinya dan mengisi seluruh data keanggotaan wajib (nama, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin); foto profil bersifat opsional | Guest              | Must      | BR-03              |
| FR-004 | Keanggotaan       | Sistem harus mengaktifkan akun calon Member secara langsung setelah registrasi mandiri berhasil, tanpa verifikasi WhatsApp pada versi ini | Guest              | Must      | BR-03              |
| FR-005 | Keanggotaan       | Sistem harus memungkinkan Management membuat akun (termasuk akun Management lain, bukan lewat registrasi publik), mengubah, menonaktifkan, atau menghapus akun Member berstatus menunggu verifikasi, serta mengubah tingkat keanggotaan (free/premium) | Management         | Must      | BR-02, BR-04       |
| FR-006 | Event             | Sistem harus memungkinkan Management membuat dan mempublikasikan event (judul, deskripsi, jadwal mulai dan selesai, kategori dinamis, mode online/offline/hybrid, lokasi dan/atau tautan sesuai mode, narasumber beserta foto opsional, poster wajib, kuota kursi; hashtag program bersifat opsional) | Management         | Must      | Indikator 1        |
| FR-007 | Event             | Sistem harus memungkinkan Member dan Guest mendaftar ke event yang belum dimulai, langsung sebagai peserta bila kuota tersedia atau sebagai pendaftar daftar tunggu (flag khusus) bila kuota sudah habis; field identitas Guest semuanya wajib diisi | Member, Guest      | Must      | Indikator 1, BR-01 |
| FR-008 | Event             | Sistem harus menampilkan sisa kuota kursi secara real-time, menutup pendaftaran langsung ketika kuota penuh atau acara telah dimulai, tetapi tetap membuka pendaftaran daftar tunggu sampai acara dimulai | Semua              | Must      | Indikator 1        |
| FR-009 | Event             | Sistem harus memungkinkan peserta membatalkan pendaftaran event sebelum acara dimulai; pembatalan oleh peserta berstatus terdaftar mengembalikan kursi (jumlah peserta terdaftar berkurang) dan mempromosikan pendaftar daftar tunggu pertama (FIFO) selama acara belum dimulai                                                                                                                                             | Member, Guest      | Should    |                    |
| FR-010 | Event             | Sistem harus memungkinkan Management melihat daftar peserta per event beserta statusnya (terdaftar/daftar tunggu/hadir/batal)                                                                                                                                                                   | Management         | Should    |                    |
| FR-011 | LMS               | Sistem harus memungkinkan Management mengelola modul pembelajaran (judul, deskripsi singkat, satu berkas PDF per modul, urutan tampil) dan menetapkan tingkat aksesnya (free/premium) | Management         | Must      | Indikator 2, BR-05 |
| FR-012 | LMS               | Sistem harus memungkinkan hanya Member yang sudah login mengakses modul pembelajaran sesuai tingkat keanggotaannya (free/premium); Guest diarahkan ke login | Member             | Must      | Indikator 2, BR-02, BR-05 |
| FR-013 | LMS               | Sistem harus memungkinkan Management mengelola beberapa paket soal Tes Persiapan Kerja yang berdiri sendiri — sistem dapat memiliki lebih dari satu paket soal, bukan satu paket tunggal untuk seluruh sistem (tiap paket: tambah/ubah/hapus soal, kunci jawaban, durasi pengerjaan, nilai kelulusan minimal, dan tingkat akses)     | Management         | Must      | Indikator 2        |
| FR-014 | LMS               | Sistem harus memungkinkan Member mengerjakan Tes Persiapan Kerja yang berdiri sendiri (urutan soal acak, boleh dikerjakan ulang), dan menampilkan skor otomatis serta jawaban benar per soal setelah selesai, tanpa uraian pembahasan | Member             | Must      | Indikator 2        |
| FR-015 | LMS               | Sistem harus menampilkan riwayat progres pembelajaran dan hasil tes Member pada dashboard pribadinya                                                                                                                                  | Member             | Should    |                    |
| FR-016 | Template CV       | Sistem harus memungkinkan Management mengaktifkan/menonaktifkan layout template CV yang dibuat developer dan melihat pratinjaunya | Management         | Must      | Indikator 3        |
| FR-017 | Template CV       | Sistem harus memungkinkan Member melengkapi profil riwayat pendidikan, pengalaman, keahlian, ringkasan, dan foto profil yang dapat dipakai ulang untuk membuat CV dengan template manapun | Member             | Must      | Indikator 3        |
| FR-018 | Template CV       | Sistem harus memungkinkan Member memilih template CV dan menghasilkan berkas CV berformat PDF dari data profilnya (FR-017) untuk diunduh | Member             | Must      | Indikator 3        |
| FR-019 | Info Loker/Magang | Sistem harus memungkinkan Management mempublikasikan info loker/magang dengan status draft/terbit; field wajib meliputi perusahaan, posisi, lokasi, tipe kontrak, sistem kerja, deskripsi, kualifikasi, tenggat, dan tautan pendaftaran eksternal | Management         | Must      | Indikator 4        |
| FR-020 | Info Loker/Magang | Sistem harus memungkinkan Member dan Guest mencari lowongan berdasarkan posisi/perusahaan dan memfilter berdasarkan jenis (loker/magang) | Member, Guest      | Should    |                    |
| FR-021 | Info Loker/Magang | Sistem harus menyembunyikan otomatis lowongan yang telah melewati tenggat pendaftaran                                                                                                                                                 | Semua              | Could     |                    |
| FR-022 | Artikel           | Sistem harus memungkinkan Management menulis, menyunting, dan mengatur status (draf/terbit) artikel                                                                      | Management         | Must      | Indikator 5        |
| FR-023 | Artikel           | Sistem harus menampilkan artikel berstatus "terbit" kepada Member dan Guest, dan menyediakan aksi membagikan tautan artikel | Member, Guest      | Must      | Indikator 5        |
| FR-024 | Dashboard Guest   | Sistem harus menampilkan halaman publik (Beranda) berisi Introduction, Statistik statis, Upcoming Event, Dokumentasi, Testimoni statis, preview info loker terbaru, Artikel terbaru, dan CTA bergabung; seksi event/dokumentasi/artikel/loker diperbarui otomatis dari modul terkait, sedangkan statistik dan testimoni adalah konten statis yang dikelola developer | Guest              | Must      | Indikator 6        |
| FR-025 | Dashboard Member  | Sistem harus menampilkan ringkasan event yang diikuti (termasuk status presensi) dan progres LMS Member pada dashboard setelah login | Member             | Should    | Indikator 6        |
| FR-026 | Testimoni         | Tidak dikerjakan: testimoni yang ditampilkan bersifat statis dan dikelola developer sebagai konten Beranda (lihat FR-024) | —                  | Won't     |                      |
| FR-027 | Testimoni         | Tidak dikerjakan: tidak ada pengiriman dan moderasi testimoni oleh Member pada versi ini (lihat FR-024)                    | —                  | Won't     |                      |
| FR-028 | FAQ               | Sistem harus memungkinkan Management mengelola daftar pertanyaan umum (CRUD) dan menampilkan FAQ yang dapat dicari kepada Guest | Management         | Could     |                    |
| FR-029 | Audit             | Sistem harus mencatat perubahan data oleh Management, kegagalan login, dan percobaan akses ilegal — tanpa fungsi ekspor log | Management         | Should    | BR-04              |
| FR-030 | Event             | Sistem harus memungkinkan Management mengelola daftar kategori event secara dinamis (tambah, ubah, nonaktifkan) yang dipilih saat pembuatan event (FR-006) | Management         | Must      | Indikator 1        |
| FR-031 | Event             | Sistem harus memungkinkan presensi peserta event terdaftar dicatat selama acara berlangsung sampai 15 menit setelah acara selesai **[ASUMSI: dicatat oleh Management]** | Management         | Should    | BR-04              |
| FR-032 | Event             | Sistem harus memungkinkan Management menandai event sebagai selesai dan menambahkan foto dokumentasi | Management         | Should    | Indikator 6        |
| FR-033 | Autentikasi       | Sistem harus memungkinkan pengguna yang lupa kata sandi mengatur ulang kata sandinya melalui tautan/kode sekali pakai yang dikirim ke email terdaftar | Management, Member | Must      | P-01               |

| FR-034 | User Management | Sistem harus menyediakan laman Manajemen Pengguna khusus Management untuk mengelola akun Management dan Member (mencari/memfilter berdasarkan role, tier, dan status; membuat akun Management; mengubah dan menonaktifkan Member; menghapus akun pending; mengubah tier) | Management         | Must      | BR-02, BR-04       |
| FR-035 | Master Modul    | Management harus dapat membuka setiap laman master melalui menu avatar dan melalui halaman daftar atau halaman utama fitur terkait. Tujuan khusus Management meliputi Master Event, Master Lowongan, Master Artikel, Master Modul, Master Bank Soal/Paket Tes, Master Template CV, Master Kategori Event, Master FAQ, dan Log Audit. Setiap laman menampilkan daftar, status, pencarian, dan filter sesuai kebutuhan modul. | Management         | Must      | BR-04              |
| FR-036 | Profil | Pengguna dapat melihat dan mengubah data profil sendiri yang diizinkan. Email hanya dapat dibaca. | Member, Management | Must | Arahan 17 Des 2026 |
| FR-037 | Autentikasi | Pengguna dapat mengakhiri sesi aktif melalui Logout. | Member, Management | Must | Arahan 17 Des 2026 |
| FR-038 | Autentikasi | Pengguna dapat mengubah kata sandi sendiri dari halaman Profil. | Member, Management | Must | Arahan 17 Des 2026 |

### 6.3 Detail Kebutuhan

Blok detail disediakan untuk setiap FR berprioritas **Must**, serta FR-009 (Should) karena aturan kuota dan daftar tunggunya terkait langsung dengan FR-007/FR-008. Kolom "Status konfirmasi" bernilai **"Diputuskan 13 Des 2026"** kecuali dinyatakan lain; item yang masih **[ASUMSI]** ditandai secara eksplisit pada barisnya.

**FR-001: Login pengguna**


| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan pengguna terdaftar (Management/Member) masuk menggunakan email dan password; role pengguna ditentukan dari akun terdaftar dan tidak dipilih pada form login                                                                           |
| Aktor                       | Management, Member                                                                                                                                                              |
| Prakondisi                  | Akun sudah aktif — Member dari registrasi mandiri yang langsung aktif (FR-004), Management dari akun yang dibuat Management lain (FR-005)                                                                                                                            |
| Alur utama                  | 1) Pengguna membuka halaman login. 2) Mengisi email dan password. 3) Sistem memvalidasi. 4) Sistem mengarahkan ke dashboard sesuai role                                         |
| Alur alternatif / kesalahan | Kredensial salah: tampilkan pesan generik. 5 kali gagal beruntun: kunci akun sementara. Akun belum diverifikasi/nonaktif: tampilkan pesan dan tolak masuk                       |
| Pascakondisi                | Sesi login aktif                                                                                                                                                                |
| Kriteria penerimaan         | Login berhasil dengan kredensial valid; ditolak dengan kredensial salah; akun terkunci setelah 5 kali gagal; password tidak pernah ditampilkan atau disimpan sebagai teks biasa; tidak ada pemilih role pada form login; pengelolaan kata sandi yang lupa mengikuti FR-033 |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                    |

**FR-002: Pembatasan akses berbasis role**


| Atribut                     | Isi                                                                                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan menu dan mengizinkan aksi hanya sesuai hak akses role (Management/Member/Guest), termasuk melarang Guest mengakses LMS (BR-05)                                                    |
| Aktor                       | Semua role                                                                                                                                                  |
| Prakondisi                  | Pengguna sudah login (Guest tidak perlu login)                                                                                                              |
| Alur utama                  | 1) Sistem membaca role pengguna saat request. 2) Sistem menampilkan/menyembunyikan menu & endpoint sesuai role                                              |
| Alur alternatif / kesalahan | Pengguna mengakses URL/endpoint di luar haknya: sistem menolak dengan status 403 dan tidak membocorkan data                                                 |
| Pascakondisi                | Pengguna hanya dapat melihat/mengubah data sesuai rolenya                                                                                                   |
| Kriteria penerimaan         | Guest tidak bisa mengakses endpoint Management dan ketika membuka LMS diarahkan ke halaman login; Member tidak bisa mengakses konten LMS premium bila bertier free; Member tidak bisa mengubah data Member lain; percobaan akses ilegal ditolak (403) dan tercatat di audit log |
| Prioritas                   | Must                                                                                                                                                        |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                |

**FR-003: Registrasi mandiri calon Member**


| Atribut                     | Isi                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Guest mendaftar menjadi calon Member dengan mengisi seluruh data keanggotaan wajib yang disepakati (semua field wajib; foto profil opsional)                                                                                                                                                                                                                                              |
| Aktor                       | Guest                                                                                                                                                                                                                                                                                                                                                               |
| Prakondisi                  | Guest mengakses halaman/form pendaftaran keanggotaan                                                                                                                                                                                                                                                                                                                |
| Alur utama                  | 1) Guest membuka form pendaftaran. 2) Mengisi data: nama lengkap, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin — semuanya wajib diisi (foto profil boleh diunggah kemudian, opsional). Guest memasukkan kata sandi dan konfirmasi yang sama. 3) Sistem memvalidasi kelengkapan & format data. 4) Sistem menyimpan data dan mengaktifkan akun (FR-004). 5) Sistem mengaktifkan akun secara langsung (FR-004) — tidak ada verifikasi WhatsApp pada versi ini |
| Alur alternatif / kesalahan | Data wajib tidak lengkap atau format email/WA tidak valid: sistem menolak submit dan menandai field yang salah. Email sudah terdaftar: sistem menolak dan memberi pesan. Sandi kosong atau konfirmasi berbeda: tandai kolom terkait dan jangan buat akun.                                                                                                                                                                                             |
| Pascakondisi                | Akun Member tersimpan berstatus Aktif dan dapat login (FR-004)                                                                                                                                                                                                                                                                                                  |
| Kriteria penerimaan         | Diberikan form terisi lengkap dan valid, ketika Guest submit, maka data tersimpan berstatus "Aktif" dan akun dapat login dengan sandi yang dibuat; konfirmasi berbeda tidak menghasilkan akun; diberikan field wajib kosong, ketika submit, maka sistem menolak dan menampilkan pesan per field                                                                                                                                                 |
| Prioritas                   | Must                                                                                                                                                                                                                                                                                                                                                                |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                                                                                                                                                       |

**FR-004: Aktivasi langsung akun hasil registrasi mandiri**


| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus mengaktifkan akun calon Member secara langsung setelah registrasi mandiri berhasil, tanpa verifikasi WhatsApp pada versi ini (BR-03)                                |
| Aktor                       | Guest (mendaftar), Sistem (mengaktifkan)                                                                                                                                        |
| Prakondisi                  | Registrasi mandiri lolos validasi (FR-003)                                                                                                                                      |
| Alur utama                  | 1) Guest mengirim form pendaftaran lengkap. 2) Sistem menyimpan data. 3) Sistem menetapkan status akun Aktif. 4) Pengguna diarahkan login dengan kredensial barunya            |
| Alur alternatif / kesalahan | Verifikasi OTP WhatsApp tidak tersedia pada versi ini dan bukan langkah yang dapat dilewati pengguna; akun yang tidak kunjung dipakai dapat dihapus Management (FR-005)          |
| Pascakondisi                | Akun Member berstatus Aktif dan dapat login                                                                                                                                     |
| Kriteria penerimaan         | Diberikan registrasi mandiri valid, ketika pendaftaran selesai, maka akun berstatus Aktif dapat login tanpa menunggu persetujuan Management dan tanpa kode OTP WhatsApp           |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                          |

**FR-005: Manajemen akun Member oleh Management**


| Atribut                     | Isi                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management membuat akun Management lain (di luar registrasi publik), menambah, mengubah, menonaktifkan, menghapus akun Member berstatus menunggu verifikasi, dan mengubah tingkat keanggotaan (free/premium) akun Member                                 |
| Aktor                       | Management                                                                                                                                                          |
| Prakondisi                  | Management sudah login                                                                                                                                              |
| Alur utama                  | 1) Management membuka laman Manajemen Pengguna (FR-034). 2) Memilih aksi (buat akun Management/tambah/ubah/nonaktifkan/hapus akun pending/ubah tingkat). 3) Sistem menyimpan perubahan dan mencatatnya di audit log (FR-029)    |
| Alur alternatif / kesalahan | Mencoba menonaktifkan akun yang sudah nonaktif: sistem menampilkan pesan tanpa efek ganda                                                                           |
| Pascakondisi                | Data Member termutakhirkan                                                                                                                                          |
| Kriteria penerimaan         | Diberikan Management mengubah tingkat keanggotaan Member menjadi premium, ketika disimpan, maka Member tersebut langsung dapat mengakses modul LMS premium (FR-012); diberikan akun Management baru dibuat Management lain, maka akun tersebut dapat login dengan role Management; diberikan akun berstatus menunggu verifikasi, maka Management dapat menghapusnya |
| Prioritas                   | Must                                                                                                                                                                |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                        |

**FR-006: Pembuatan & publikasi Event**


| Atribut                     | Isi                                                                                                                                                                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management membuat dan mempublikasikan event lengkap dengan jadwal mulai dan selesai (waktu jam nyata), kategori dinamis, mode online/offline/hybrid, lokasi/tautan sesuai mode, narasumber (foto opsional), poster wajib, dan kuota                                                                                                                       |
| Aktor                       | Management                                                                                                                                                                                                                                                     |
| Prakondisi                  | Management sudah login                                                                                                                                                                                                                                         |
| Alur utama                  | 1) Management membuka form event baru. 2) Mengisi judul, deskripsi, jadwal mulai dan selesai, kategori (dipilih dari daftar kategori dinamis FR-030), mode (online/offline/hybrid), lokasi dan/atau tautan sesuai mode (online: tautan wajib; offline: lokasi wajib; hybrid: keduanya wajib), narasumber beserta foto pembicara opsional, poster wajib, kuota kursi; hashtag program boleh diisi sebagai teks opsional. 3) Menyimpan sebagai draf atau mempublikasikan langsung |
| Alur alternatif / kesalahan | Jadwal selesai tidak setelah jadwal mulai, jadwal di masa lalu, kuota ≤ 0, poster kosong, atau lokasi/tautan tidak sesuai mode: sistem menolak simpan dan menampilkan pesan validasi                                                                                                                                                                      |
| Pascakondisi                | Event tersimpan dan (jika dipublikasikan) tampil di Dashboard Guest (FR-024) serta dapat didaftari Member/Guest (FR-007)                                                                                                                                       |
| Kriteria penerimaan         | Diberikan form event valid, ketika Management mempublikasikan, maka event tampil di Agenda & Dashboard dengan kuota awal yang ditetapkan; bentuk teks waktu non-jam (mis. "Ba'da Maghrib") tidak diterima sebagai jadwal                                                                                                                       |
| Prioritas                   | Must                                                                                                                                                                                                                                                           |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                                                                                   |

**FR-007: Pendaftaran Member/Guest ke Event**


| Atribut                     | Isi                                                                                                                                                                          |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member/Guest mendaftar ke event yang belum dimulai, tanpa proses pembayaran (BR-01); bila kuota tersedia pendaftaran berstatus terdaftar, bila kuota habis pendaftaran berstatus daftar tunggu (flag khusus)                                                      |
| Aktor                       | Member atau Guest                                                                                                                                                           |
| Prakondisi                  | Event berstatus terbit dan belum dimulai (kuota boleh 0 — peserta masuk daftar tunggu)                                                                                                                                         |
| Alur utama                  | 1) Member membuka halaman detail event. 2) Menekan tombol "Daftar". 3) Guest mengisi seluruh field identitas wajib (nama, WA, email, kampus, jurusan, Instagram, angkatan, jenis kelamin, domisili); Member memakai data profilnya. 4) Sistem mencatat pendaftaran dengan flag status — terdaftar bila kuota tersisa ≥ 1 (kuota berkurang satu), daftar tunggu bila kuota habis (kuota tidak berubah) — dan menolak pendaftaran ganda aktif (berstatus terdaftar maupun daftar tunggu) untuk peserta yang sama pada event yang sama.                                                |
| Alur alternatif / kesalahan | Kuota habis saat tombol ditekan: pendaftaran tetap diterima berstatus daftar tunggu (lihat FR-008). Acara sudah dimulai: sistem menolak semua pendaftaran baru.                                                                     |
| Pascakondisi                | Peserta tercatat dengan status terdaftar (sisa kuota berkurang satu) atau daftar tunggu (sisa kuota tetap 0)                                                                                                             |
| Kriteria penerimaan         | Diberikan kuota tersisa ≥ 1, ketika Member mendaftar, maka pendaftaran berhasil dan kuota berkurang 1; diberikan kuota 0, ketika Member/Guest mencoba daftar, maka pendaftaran berhasil berstatus daftar tunggu dan sisa kuota tetap 0; diberikan peserta sudah berstatus terdaftar/daftar tunggu pada event yang sama, ketika mencoba daftar lagi, maka sistem menolak |
| Prioritas                   | Must                                                                                                                                                                         |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                 |

**FR-008: Kuota real-time, daftar tunggu, dan penutupan pendaftaran**


| Atribut                     | Isi                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan sisa kuota kursi secara real-time, mengubah tombol daftar menjadi daftar tunggu saat kuota 0, dan menonaktifkan semua pendaftaran setelah acara dimulai                                                       |
| Aktor                       | Semua role (tampilan), Member/Guest (aksi)                                                                                                                          |
| Prakondisi                  | Event berstatus terbit                                                                                                                                        |
| Alur utama                  | 1) Sistem menghitung sisa kuota = kuota awal − jumlah peserta berstatus terdaftar atau hadir pada event tersebut (daftar tunggu dan batal tidak mengurangi kuota). 2) Menampilkan sisa kuota dan jumlah daftar tunggu di kartu/detail event. 3) Jika sisa = 0, tombol berubah menjadi "Daftar Tunggu"; jika acara telah dimulai, pendaftaran ditutup sepenuhnya. |
| Alur alternatif / kesalahan | Dua Member mendaftar bersamaan pada kuota tersisa 1: sistem harus memastikan hanya satu yang berstatus terdaftar dan yang lain berstatus daftar tunggu (operasi atomik)                                        |
| Pascakondisi                | Tampilan kuota selalu konsisten — perubahan terdaftar menjadi hadir tidak menambah sisa kuota; daftar tunggu tercatat terpisah dan tidak mengurangi kuota                                                                                                |
| Kriteria penerimaan         | Diberikan kuota tersisa 1 dan dua permintaan daftar bersamaan, ketika diproses, maka hanya satu pendaftaran berstatus terdaftar dan sisa kuota menjadi 0 (pendaftaran lain berstatus daftar tunggu); diberikan kuota 0, ketika peserta baru mendaftar, maka ia berstatus daftar tunggu dan dapat naik menjadi terdaftar bila ada kursi yang dibatalkan sebelum acara dimulai (FR-009)            |
| Prioritas                   | Must                                                                                                                                                          |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                  |

**FR-009: Pembatalan pendaftaran dan promosi daftar tunggu**

| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan peserta membatalkan pendaftaran event sebelum acara dimulai; pembatalan oleh peserta berstatus terdaftar mengembalikan kursi (jumlah peserta terdaftar berkurang satu) dan mempromosikan pendaftar daftar tunggu paling awal (FIFO) menjadi terdaftar selama acara belum dimulai |
| Aktor                       | Member, Guest                                                                                                                                                                 |
| Prakondisi                  | Peserta memiliki pendaftaran aktif (berstatus terdaftar atau daftar tunggu) dan acara belum dimulai                                                                           |
| Alur utama                  | 1) Member membuka pendaftaran miliknya melalui sesi login. Guest membuka tautan pembatalan dengan token aman yang terikat pada pendaftarannya. Membuka tautan tidak membatalkan pendaftaran. 2) Menekan tombol "Batalkan" dan mengonfirmasi. 3) Sistem mengubah status pendaftaran menjadi batal. 4) Bila status sebelumnya terdaftar: jumlah peserta terdaftar berkurang satu (sisa kuota bertambah satu); bila ada daftar tunggu, pendaftar paling awal naik menjadi terdaftar sehingga kuota kembali penuh. 5) Bila status sebelumnya daftar tunggu: peserta hanya keluar dari antrean, kuota tidak berubah. |
| Alur alternatif / kesalahan | Acara sudah dimulai atau selesai: sistem menolak pembatalan. Tidak ada daftar tunggu: kursi yang kembali tersedia untuk pendaftar langsung berikutnya (FR-007). |
| Pascakondisi                | Jumlah peserta terdaftar berkurang satu pada saat pembatalan (sebelum promosi); setelah promosi, jumlah kembali penuh bila antrean daftar tunggu ada |
| Kriteria penerimaan         | Token Guest tidak valid atau tidak sesuai pendaftaran: tolak tanpa perubahan. Diberikan kuota penuh dengan satu pendaftar daftar tunggu, ketika peserta terdaftar membatalkan sebelum acara, maka jumlah peserta terdaftar berkurang satu dan pendaftar tunggu pertama berstatus terdaftar; diberikan peserta daftar tunggu membatalkan, ketika diproses, maka statusnya batal dan sisa kuota tidak berubah |
| Prioritas                   | Should                                                                                                                                                                        |
| Status konfirmasi           | Diputuskan 13 Des 2026 — mekanisme promosi urutan FIFO adalah usulan developer yang menyertai keputusan daftar tunggu pada revisi ini |

**FR-011: Pengelolaan modul pembelajaran LMS**


| Atribut                     | Isi                                                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola modul pembelajaran berbentuk satu berkas PDF per modul dan menetapkan tingkat aksesnya (free/premium)                                |
| Aktor                       | Management                                                                                                                                      |
| Prakondisi                  | Management sudah login                                                                                                                          |
| Alur utama                  | 1) Management membuka daftar modul. 2) Menambah/mengubah/menghapus modul (judul, deskripsi singkat, berkas PDF, nomor urut tampil). Materi video/gambar tidak dikerjakan pada versi ini. 3) Menetapkan tingkat akses free atau premium dan nomor urut tampil — urutan tampil adalah posisi modul pada daftar katalog LMS yang dilihat Member (nilai terkecil tampil paling atas) dan bukan prasyarat urutan belajar antar-modul. |
| Alur alternatif / kesalahan | Menghapus modul yang sedang dikerjakan Member: sistem meminta konfirmasi tambahan                                                               |
| Pascakondisi                | Modul tersedia bagi Member sesuai tingkat akses (FR-012)                                                                                        |
| Kriteria penerimaan         | Diberikan modul baru ditandai "premium", ketika disimpan, maka hanya Member premium yang dapat membukanya; diberikan dua modul dengan nomor urut tampil berbeda, ketika katalog dibuka, maka modul tampil mengikuti urutan tersebut                                       |
| Prioritas                   | Must                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                    |

**FR-012: Akses modul LMS sesuai tingkat keanggotaan**


| Atribut                     | Isi                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus mengizinkan hanya Member yang sudah login membuka modul "free" tanpa batasan, dan modul "premium" hanya jika status keanggotaannya premium (BR-02, BR-05)                      |
| Aktor                       | Member                                                                                                                                                        |
| Prakondisi                  | Member sudah login                                                                                                                                            |
| Alur utama                  | 1) Member membuka daftar modul. 2) Memilih modul. 3) Sistem memeriksa tingkat akses modul vs tingkat keanggotaan Member. 4) Menampilkan konten jika diizinkan |
| Alur alternatif / kesalahan | Member free membuka modul premium: sistem menampilkan ajakan upgrade, bukan konten modul. Guest membuka LMS: sistem mengarahkan ke halaman login, bukan menampilkan konten                                                                      |
| Pascakondisi                | Member hanya dapat mengakses konten sesuai haknya                                                                                                             |
| Kriteria penerimaan         | Diberikan Member berstatus free, ketika membuka modul premium, maka sistem menampilkan ajakan upgrade dan tidak menampilkan materi                            |
| Prioritas                   | Must                                                                                                                                                          |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                 |

**FR-013: Pengelolaan bank soal Tes Persiapan Kerja**


| Atribut                     | Isi                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola beberapa paket soal Tes Persiapan Kerja yang berdiri sendiri — sistem dapat memiliki lebih dari satu paket, dan tiap paket memiliki soal, kunci jawaban, durasi pengerjaan, nilai kelulusan minimal, dan tingkat aksesnya sendiri        |
| Aktor                       | Management                                                                                                   |
| Prakondisi                  | Management sudah login                                                                                       |
| Alur utama                  | 1) Management membuka daftar paket soal pada Master Bank Soal (FR-035). 2) Memilih atau membuat paket soal. 3) Menambah/mengubah/menghapus soal pilihan ganda beserta kunci jawaban pada paket terpilih.     |
| Alur alternatif / kesalahan | Soal tanpa kunci jawaban, atau tes tanpa durasi/nilai kelulusan: sistem menolak simpan                                                              |
| Pascakondisi                | Paket soal siap dipakai pada sesi tes Member (FR-014)                                                         |
| Kriteria penerimaan         | Diberikan soal baru dengan kunci jawaban lengkap, ketika disimpan, maka soal muncul pada sesi tes paket tersebut berikutnya tanpa mengubah paket soal lainnya |
| Prioritas                   | Must                                                                                                         |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                 |

**FR-014: Pengerjaan & penilaian Tes Persiapan Kerja**


| Atribut                     | Isi                                                                                                                                    |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member mengerjakan tes dan menampilkan skor otomatis setelah selesai                                         |
| Aktor                       | Member                                                                                                                                 |
| Prakondisi                  | Member sudah login dan berhak atas modul tes terkait (FR-012)                                                                          |
| Alur utama                  | 1) Member memulai tes (urutan soal diacak). 2) Menjawab seluruh soal. 3) Mengirim jawaban. 4) Sistem menilai otomatis dan menampilkan skor serta jawaban benar untuk tiap soal, tanpa uraian pembahasan |
| Alur alternatif / kesalahan | Member keluar sebelum submit: jawaban tersimpan sebagai draf, tes belum dinilai                                                        |
| Pascakondisi                | Skor dan riwayat tes tersimpan pada profil Member (FR-015)                                                                             |
| Kriteria penerimaan         | Diberikan Member menjawab seluruh soal dan submit, ketika diproses, maka skor tampil dalam hitungan detik tanpa penilaian manual dan setiap soal menampilkan jawaban sesuai kunci tanpa uraian; kunci tidak terlihat selama pengerjaan; Member dapat mengerjakan ulang tes dan setiap percobaan tersimpan sebagai riwayat terpisah       |
| Prioritas                   | Must                                                                                                                                   |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                           |

**FR-016: Pengelolaan master Template CV**


| Atribut                     | Isi                                                                                                                                           |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mengaktifkan/menonaktifkan layout template CV yang dibuat developer dan melihat pratinjaunya; Management tidak membuat layout template baru                                                       |
| Aktor                       | Management                                                                                                                                    |
| Prakondisi                  | Management sudah login                                                                                                                        |
| Alur utama                  | 1) Management membuka daftar template yang disediakan developer. 2) Mengaktifkan/menonaktifkan template dan memeriksa pratinjaunya. 3) Menyimpan perubahan status template |
| Alur alternatif / kesalahan | Menonaktifkan template yang sedang dipakai Member: sistem meminta konfirmasi tambahan; CV yang sudah digenerate tidak berubah                                                             |
| Pascakondisi                | Template aktif tersedia untuk dipilih Member (FR-018)                                                                                               |
| Kriteria penerimaan         | Diberikan template baru disimpan, ketika diaktifkan, maka template muncul di daftar pilihan Member                                        |
| Prioritas                   | Must                                                                                                                                          |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                  |

**FR-017: Pelengkapan profil CV (riwayat pendidikan, pengalaman, keahlian)**


| Atribut                     | Isi                                                                                                                                                                 |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member menambah, mengubah, dan menghapus riwayat pendidikan, pengalaman, keahlian, ringkasan, dan foto profil pada profilnya sendiri                           |
| Aktor                       | Member                                                                                                                                                              |
| Prakondisi                  | Member sudah login                                                                                                                                                 |
| Alur utama                  | 1) Member membuka halaman Profil/CV. 2) Menambah/mengubah/menghapus entri riwayat pendidikan, pengalaman kerja, dan keahlian; mengubah ringkasan dan mengunggah/mengganti foto profil (opsional, ditampilkan pada CV bila terisi). 3) Sistem menyimpan sebagai bagian profil Member (bukan tersimpan per dokumen CV) |
| Alur alternatif / kesalahan | Field wajib kosong pada satu entri (mis. nama institusi/organisasi): sistem menolak menyimpan entri tersebut saja, entri lain tidak terpengaruh                    |
| Pascakondisi                | Profil Member berisi riwayat pendidikan/pengalaman/keahlian terbaru, siap dipakai untuk membuat CV dengan template manapun (FR-018) tanpa mengisi ulang             |
| Kriteria penerimaan         | Diberikan Member menambah satu entri pengalaman baru, ketika disimpan, maka entri tersebut langsung tersedia untuk seluruh CV yang digenerate berikutnya           |
| Prioritas                   | Must                                                                                                                                                                |
| Status konfirmasi           | Diputuskan 13 Des 2026 (mengikuti keputusan desain ERD AD-05: data CV disimpan di level profil Member, bukan per dokumen CV)                  |

**FR-018: Pembuatan & pengunduhan berkas CV dari profil Member**


| Atribut                     | Isi                                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Member memilih template CV dan menghasilkan berkas CV dari data profilnya (FR-017) untuk diunduh                       |
| Aktor                       | Member                                                                                                                                            |
| Prakondisi                  | Member sudah login; minimal satu template tersedia                                                                                               |
| Alur utama                  | 1) Member memilih template CV. 2) Sistem merender data profil (nama, ringkasan, riwayat pendidikan, pengalaman, keahlian) ke dalam template terpilih. 3) Member mengunduh berkas berformat PDF (satu-satunya format unduhan) |
| Alur alternatif / kesalahan | Proses rendering gagal: sistem menampilkan pesan galat dan tidak menghasilkan berkas rusak                                                       |
| Pascakondisi                | Berkas CV tersedia untuk diunduh Member; dapat digenerate ulang kapan saja dengan template lain tanpa mengisi ulang data profil                   |
| Kriteria penerimaan         | Diberikan profil Member sudah memiliki minimal satu entri pendidikan, ketika Member memilih template dan menekan unduh, maka berkas CV berisi data terbaru dari profil tersebut |
| Prioritas                   | Must                                                                                                                                              |
| Status konfirmasi           | Diputuskan 13 Des 2026. **Catatan:** unduhan CV adalah fitur inti (bukan "fungsi ekspor data" administratif yang dinyatakan Out of Scope di 3.2); lihat 6.6 untuk batasannya |

**FR-019: Publikasi Info Loker/Magang**


| Atribut                     | Isi                                                                                                                                           |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mempublikasikan info loker/magang (perusahaan, posisi, lokasi, tipe kontrak, sistem kerja, deskripsi, kualifikasi, gaji dan durasi bersifat opsional, tenggat, tautan pendaftaran eksternal, kontak opsional; dapat disimpan sebagai draft sebelum diterbitkan) |
| Aktor                       | Management                                                                                                                                    |
| Prakondisi                  | Management sudah login                                                                                                                        |
| Alur utama                  | 1) Management mengisi form lowongan (perusahaan, posisi, lokasi, tipe kontrak, dan sistem kerja wajib diisi). 2) Menentukan tenggat pendaftaran. 3) Menyimpan sebagai draft atau mempublikasikan.                                                    |
| Alur alternatif / kesalahan | Tenggat di masa lalu atau field wajib (perusahaan, posisi, lokasi, tipe kontrak, sistem kerja) kosong: sistem menolak simpan                                                                                                   |
| Pascakondisi                | Lowongan tampil bagi Member dan Guest (FR-020)                                                                                                |
| Kriteria penerimaan         | Diberikan lowongan valid, ketika dipublikasikan, maka lowongan muncul di halaman Info Loker/Magang                                            |
| Prioritas                   | Must                                                                                                                                          |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                  |

**FR-022: Pengelolaan Artikel**


| Atribut                     | Isi                                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management menulis, menyunting, dan mengatur status (draf/terbit) artikel |
| Aktor                       | Management                                                                                          |
| Prakondisi                  | Management sudah login                                                                              |
| Alur utama                  | 1) Management menulis judul & isi artikel (boleh menyertakan gambar sampul opsional; tidak ada kategori artikel pada versi ini). 2) Menyimpan sebagai draf atau menerbitkan.               |
| Alur alternatif / kesalahan | Judul kosong: sistem menolak simpan                                                                 |
| Pascakondisi                | Artikel berstatus draf (tidak publik) atau terbit (tampil di FR-023/FR-024)                         |
| Kriteria penerimaan         | Diberikan artikel diisi lengkap, ketika diterbitkan, maka artikel tampil pada daftar artikel publik |
| Prioritas                   | Must                                                                                                |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                        |

**FR-023: Pembacaan Artikel oleh Member/Guest**


| Atribut                     | Isi                                                                                                                                          |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan artikel berstatus "terbit" kepada Member dan Guest                                                                  |
| Aktor                       | Member, Guest                                                                                                                                |
| Prakondisi                  | Minimal ada satu artikel berstatus terbit                                                                                                    |
| Alur utama                  | 1) Pengguna membuka halaman Artikel. 2) Sistem menampilkan daftar artikel terbit, terbaru lebih dulu. 3) Pengguna membuka salah satu artikel dan dapat membagikan tautannya (aksi bagikan; artikel tidak disimpan/bookmark oleh pengguna) |
| Alur alternatif / kesalahan | Artikel berstatus draf diakses lewat tautan langsung: sistem menampilkan halaman tidak ditemukan                                             |
| Pascakondisi                | —                                                                                                                                           |
| Kriteria penerimaan         | Diberikan artikel berstatus terbit, ketika Guest membuka halaman Artikel, maka artikel tersebut terlihat tanpa perlu login dan tautannya dapat dibagikan                   |
| Prioritas                   | Must                                                                                                                                         |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                 |

**FR-024: Dashboard Guest (halaman publik)**


| Atribut                     | Isi                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menampilkan halaman publik berisi Introduction, Statistik statis, Upcoming Event, Dokumentasi, Testimoni statis, preview info loker terbaru, Artikel terbaru, dan CTA bergabung; seksi event, dokumentasi, artikel, dan loker diperbarui otomatis dari modul terkait, sedangkan statistik dan testimoni adalah konten statis yang dikelola developer (hardcoded)   |
| Aktor                       | Guest (tampilan), Management (sumber data lewat modul masing-masing)                                                                                                                              |
| Prakondisi                  | Minimal ada data dasar (event, statistik, artikel) untuk ditampilkan                                                                                                                              |
| Alur utama                  | 1) Guest membuka Beranda. 2) Sistem mengambil data terbaru dari modul Event, Dokumentasi, Artikel, dan Info Loker (FR-019/FR-021). 3) Sistem menampilkan statistik dan testimoni statis dari konten yang dikelola developer. 4) Menampilkan seluruhnya dalam satu halaman (Beranda publik — tidak ada halaman "Beranda Tamu" terpisah). |
| Alur alternatif / kesalahan | Belum ada event mendatang: bagian "Upcoming Event" menampilkan status kosong yang informatif, bukan error                                                                                         |
| Pascakondisi                | —                                                                                                                                                                                                |
| Kriteria penerimaan         | Diberikan ada event terbit baru, ketika Guest membuka Beranda, maka event tersebut tampil di "Upcoming Event" tanpa Management mengubah halaman secara manual                                     |
| Prioritas                   | Must                                                                                                                                                                                              |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                      |

**FR-030: Pengelolaan kategori event dinamis**


| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan Management mengelola daftar kategori event secara dinamis (tambah, ubah nama, nonaktifkan) yang dipilih saat pembuatan event (FR-006)                     |
| Aktor                       | Management                                                                                                                                                                      |
| Prakondisi                  | Management sudah login                                                                                                                                                          |
| Alur utama                  | 1) Management membuka daftar kategori. 2) Menambah/mengubah/menonaktifkan kategori. 3) Sistem menyimpan daftar kategori yang dapat dipilih pada form event                        |
| Alur alternatif / kesalahan | Nama kategori kosong atau duplikat nama aktif: sistem menolak simpan. Kategori yang sedang dipakai event tidak dihapus, hanya dapat dinonaktifkan                                |
| Pascakondisi                | Daftar kategori termutakhirkan dan tampil sebagai pilihan pada pembuatan event                                                                                                  |
| Kriteria penerimaan         | Diberikan kategori baru disimpan, ketika Management membuka form event, maka kategori tersebut muncul sebagai pilihan; enum kategori tidak tertutup pada nilai seminar/workshop/olahraga saja |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                          |

**FR-033: Pengaturan ulang kata sandi via email**


| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus memungkinkan pengguna yang lupa kata sandi mengatur ulang kata sandinya melalui tautan/kode sekali pakai yang dikirim ke email terdaftar                            |
| Aktor                       | Management, Member (belum login)                                                                                                                                                |
| Prakondisi                  | Akun berstatus aktif sudah terdaftar (FR-003/FR-004 atau dibuat Management FR-005)                                                                                             |
| Alur utama                  | 1) Pengguna menekan "Lupa kata sandi" pada halaman login. 2) Mengisi email terdaftar. 3) Sistem mengirim tautan/kode sekali pakai yang kedaluwarsa ke email tersebut (EI-05). 4) Pengguna menetapkan kata sandi baru                     |
| Alur alternatif / kesalahan | Email tidak terdaftar: sistem menampilkan pesan generik yang sama. Tautan/kode kedaluwarsa atau sudah dipakai: sistem menolak dan pengguna dapat meminta tautan baru. Login via WhatsApp tidak disediakan (FR-001) |
| Pascakondisi                | Kata sandi pengguna termutakhirkan dan tautan/kode reset tidak berlaku lagi                                                                                                    |
| Kriteria penerimaan         | Diberikan email terdaftar, ketika pengguna meminta reset, maka tautan/kode sekali pakai terkirim ke email tersebut; diberikan tautan kedaluwarsa/dipakai ulang, ketika digunakan, maka sistem menolaknya |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026 (provider email **[ASUMSI]** belum dipilih — A-03)                                                                                                     |

**FR-034: Laman Manajemen Pengguna (User Management)**

| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi                   | Sistem harus menyediakan laman Manajemen Pengguna yang hanya dapat diakses Management untuk mengelola akun Management dan Member dalam satu daftar (FR-005)                        |
| Aktor                       | Management                                                                                                                                                                      |
| Prakondisi                  | Management sudah login                                                                                                                                                          |
| Alur utama                  | 1) Management membuka laman Manajemen Pengguna. 2) Mencari/memfilter akun berdasarkan role (Management/Member), tier (free/premium), atau status. 3) Memilih aksi pada akun: buat akun Management baru, ubah data, ubah tier, nonaktifkan, atau hapus akun berstatus menunggu verifikasi, atau mengaktifkan kembali akun yang dinonaktifkan |
| Alur alternatif / kesalahan | Member atau Guest membuka URL laman ini: sistem menolak dengan status 403 atau mengarahkan ke login (FR-002), dan percobaan dicatat di audit log (FR-029). Mencoba menonaktifkan akun Management sendiri yang sedang dipakai: sistem menolak |
| Pascakondisi                | Akun pengguna termutakhirkan dan perubahan tercatat di audit log                                                                                                               |
| Kriteria penerimaan         | Diberikan Management membuka laman Manajemen Pengguna, ketika daftar tampil, maka akun Management dan Member terdaftar tampil dengan role, tier, dan statusnya; diberikan Management membuat akun Management baru dari laman ini, maka akun tersebut berstatus aktif dan ber-role Management dapat login; diberikan Member membuka laman ini, maka akses ditolak |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi           | Diputuskan 13 Des 2026                                                                                                                                                          |

**FR-035: Laman master untuk setiap modul**

| Atribut                     | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deskripsi | Sistem menyediakan dua jalur menuju setiap laman pengelolaan khusus Management. Menu avatar tersedia di header setelah login. Halaman daftar atau halaman utama tiap fitur juga menyediakan pintasan langsung ke laman master terkait. Kedua jalur membuka daftar dan aksi yang sama sesuai FR modul. |
| Aktor                       | Management                                                                                                                                                                      |
| Prakondisi                  | Management sudah login. Laman master adalah halaman pengelolaan internal dan berbeda dari halaman publik/katalog Member (mis. Master Modul ≠ katalog LMS Member pada FR-012)     |
| Alur utama | 1) Management mengeklik avatar lalu memilih tujuan pada kelompok Master Data atau Administrasi, atau mengeklik pintasan di halaman asal pada tabel di bawah. 2) Sistem membuka laman tujuan dan menampilkan daftar beserta statusnya. 3) Management mencari, memfilter, atau mengelola data sesuai hak akses modul. Log Audit hanya dapat dibaca (FR-029). |
| Alur alternatif / kesalahan | Sembunyikan pilihan pengelolaan dan pintasan dari Member dan Guest. Akses langsung ke URL tetap diperiksa sesuai FR-002. Tolak akses tanpa izin (403) atau arahkan pengguna yang belum login ke halaman login. Jika daftar kosong, tampilkan keadaan kosong dan aksi tambah hanya bila didukung modul. |
| Pascakondisi                | Seluruh data yang dikelola Management dapat ditemukan dan dikelola mulai dari laman master modulnya masing-masing |
| Kriteria penerimaan | Untuk setiap baris pada tabel di bawah, uji kedua jalur dengan akun Management. Keduanya membuka laman master yang sama tanpa perlu melewati menu lain. Event berstatus draf terlihat dan dapat diubah atau diterbitkan dari kedua jalur. Pintasan tetap tersedia saat daftar kosong. Member dan Guest tidak melihat pintasan dan tidak dapat membuka URL master. |
| Prioritas                   | Must                                                                                                                                                                            |
| Status konfirmasi | Cakupan awal disetujui 13 Des 2026. Perluasan navigasi disetujui 18 Des 2026. |

**FR-035 — Pemetaan navigasi Management**

Setiap tujuan di kolom kedua muncul sebagai item tersendiri di menu avatar dan sebagai pintasan di halaman asal pada baris yang sama. Delapan Master berada di kelompok Master Data. Kelompok Administrasi menyediakan **Manajemen Pengguna** (FR-034) dan **Log Audit**. Uji pula akses langsung dari avatar ke Manajemen Pengguna, khusus Management; halaman ini bukan master kesepuluh yang membutuhkan pintasan ke dirinya sendiri.

| Halaman daftar atau utama bagi Management | Item menu avatar dan tujuan pintasan | Acuan |
| --- | --- | --- |
| Daftar Event | Master Event | FR-006 |
| Daftar Artikel | Master Artikel | FR-022 |
| Daftar Lowongan | Master Lowongan | FR-019 |
| Katalog Modul | Master Modul | FR-011 |
| Daftar Paket Tes | Master Bank Soal | FR-013 |
| Daftar Template CV | Master Template CV | FR-016 |
| Daftar Event | Master Kategori Event | FR-030 |
| FAQ | Master FAQ | FR-028 |
| Manajemen Pengguna | Log Audit | FR-029, FR-034 |

Untuk LMS, paket tes, dan template CV, tampilkan daftar dalam konteks pengelolaan. Hak untuk belajar, mengerjakan tes, dan membuat CV pribadi tetap mengikuti BR-05, FR-012, FR-014, dan FR-017–018. Menu CV pribadi tetap khusus Member.

**FR-036 — Lihat dan edit profil sendiri**

Member dan Management yang sudah login membuka Profil, mengubah kolom yang diizinkan, lalu menyimpan perubahan. Email, role, status akun, dan tier tidak dapat diubah melalui fitur ini. Pengelolaan tier tetap mengikuti FR-034. Data khusus CV mengikuti FR-017.

- Kriteria penerimaan — Perubahan valid tetap terlihat saat Profil dibuka kembali. Sistem menolak perubahan email, kolom di luar izin, atau data akun lain, termasuk melalui permintaan langsung. Jika validasi gagal, data lama tetap tersimpan.
- **Member** hanya dapat mengubah foto profil, nama lengkap, WhatsApp, Instagram, dan domisili. Email, tempat dan tanggal lahir, kampus, jurusan, angkatan, jenis kelamin, alamat asal, dan alasan mendaftar hanya dapat dibaca.
- **Management** hanya dapat mengubah nama tampilan. Email hanya dapat dibaca.

**FR-037 — Logout**

Member atau Management memilih Logout dari menu profil. Sistem mengakhiri sesi saat ini dan menampilkan Beranda Publik (FR-024).

- Kriteria penerimaan — Setelah logout, pengguna tidak dapat mengakses halaman atau data yang memerlukan autentikasi dengan sesi lama. Pengguna harus login kembali.

**FR-038 — Ubah kata sandi dari Profil**

Member atau Management yang sudah login memasukkan kata sandi saat ini, kata sandi baru, dan konfirmasinya pada halaman Profil. Sistem memeriksa kata sandi saat ini dan kecocokan konfirmasi sebelum menyimpan perubahan. Jika lupa kata sandi, pengguna dapat menggunakan FR-033.

- Kriteria penerimaan — Setelah berhasil, login dengan kata sandi baru diterima dan kata sandi lama ditolak. Jika kata sandi saat ini salah atau konfirmasi berbeda, sistem menampilkan kesalahan dan mempertahankan kata sandi lama.

### 6.4 User Story (Opsional, Membantu Validasi dengan User Awam)


| ID    | Sebagai...   | Saya ingin...                                                       | Agar...                                                  | FR terkait                                             |
| ----- | ------------ | ------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| US-01 | calon Member | mendaftar keanggotaan Dipcor lewat website                          | tidak perlu mengisi Google Form terpisah                 | FR-003                                                 |
| US-02 | Management   | langsung aktif setelah mendaftar mandiri di website                              | dapat segera login tanpa menunggu persetujuan      | FR-004                                                 |
| US-03 | Member       | mendaftar event #PojokNgopi langsung dari website                   | tidak perlu lewat WhatsApp/Google Form terpisah          | FR-006, FR-007                                         |
| US-04 | Member       | melihat sisa kuota sebelum mendaftar                                | tahu peluang kebagian kursi                              | FR-008                                                 |
| US-05 | Member       | mengakses modul belajar sesuai paket saya                           | tahu modul mana yang bisa saya buka                      | FR-012                                                 |
| US-06 | Member       | mengerjakan tes persiapan kerja dan langsung tahu skornya           | bisa segera mengukur kesiapan kerja saya                 | FR-014                                                 |
| US-07 | Member       | mengisi data sekali dan mengunduh CV jadi                           | tidak perlu desain CV sendiri dari nol                   | FR-017, FR-018                                         |
| US-08 | Member/Guest | mencari info loker berdasarkan posisi atau perusahaan | tidak membuang waktu membaca lowongan yang tidak relevan | FR-020                                                 |
| US-09 | Guest        | melihat kegiatan Dipcor di satu halaman                             | yakin untuk ikut bergabung                               | FR-024                                                 |
| US-10 | Management   | mengelola semua konten (event, LMS, artikel, dsb.) dari satu tempat | tidak perlu berpindah antar-platform                     | FR-005, FR-006, FR-011, FR-013, FR-016, FR-019, FR-022 |
| US-11 | Management   | mencatat presensi peserta selama acara sampai 15 menit setelah selesai | data kehadiran tetap tercatat meski pengisian terlambat | FR-031                                                 |
| US-12 | pengguna terdaftar | mengatur ulang kata sandi yang lupa lewat email | tetap dapat masuk akun tanpa bantuan admin | FR-033                                                 |

| US-13 | Member/Guest | tetap dapat mendaftar saat kuota event penuh dan naik menjadi peserta bila ada kursi yang dibatalkan | tidak kehilangan kesempatan mengikuti event | FR-007, FR-008, FR-009                                    |

### 6.5 Kebutuhan Antarmuka Eksternal


| ID    | Sistem luar          | Tujuan integrasi                                                                                                    | Arah data        | Catatan                                                          |
| ----- | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------------------------------------------------------------- |
| EI-01 | Zoom / Google Meet   | Menyediakan tautan rapat online untuk event (bukan integrasi API, hanya tautan yang disalin manual oleh Management) | Keluar           | Tidak ada panggilan API; cukup field tautan pada FR-006          |
| EI-02 | WhatsApp / Instagram | Tautan ajakan bergabung grup WA dan akun Instagram komunitas.                                                       | Keluar           | Tidak ada integrasi API; tautan statis pada Dashboard/Footer     |
| EI-03 | Payment gateway      | **Tidak ada pada versi ini** — transaksi digital di luar ruang lingkup (lihat 3.2 Out of Scope dan BR-02)          | —               | Status tingkat keanggotaan premium diubah manual oleh Management |
| EI-04 | Verifikator WhatsApp | **Tidak ada pada versi ini** — verifikasi OTP WhatsApp ditunda sampai tersedia layanan yang terjangkau/gratis (BR-03) | — | Registrasi langsung aktif (FR-004) |
| EI-05 | Email (reset password) | Mengirim tautan/kode pengaturan ulang kata sandi (FR-033) | Keluar | Provider **[ASUMSI]** belum dipilih; harus sesuai constraint biaya C-01/C-02 |

*Email hanya dipakai untuk reset password (FR-033). Tidak ada notifikasi email/WhatsApp otomatis lain pada versi ini; notifikasi-pengingat dipertimbangkan sebagai pengembangan lanjutan.*

### 6.6 Kebutuhan Data


| Data / Entitas           | Deskripsi                                                                                                                                                                                               | Sumber                                     | Retensi                                         | Sensitif?                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------- | ------------------------------------- |
| Akun Pengguna            | Kredensial login & role (Management/Member), token reset password sekali pakai | Registrasi mandiri (Member), dibuat Management lain (FR-005), reset (FR-033), ubah kata sandi (FR-038) | Belum ditetapkan (A-04) | Ya (password, kontak, token) |
| Keanggotaan (Membership) | Nama lengkap, WA, email, Instagram, TTL, domisili, alamat asal, kampus, jurusan, angkatan, alasan mendaftar, jenis kelamin (semua wajib), foto profil (opsional), status (Aktif/Menunggu Verifikasi/Nonaktif), tingkat (free/premium); pendaftaran terbuka semua kampus/jurusan | Input calon Member (FR-003)                | Belum ditetapkan (A-04) | Ya (kontak pribadi, TTL, jenis kelamin, foto — data pribadi sesuai UU PDP) |
| Event                    | Judul, deskripsi, jadwal mulai/selesai, mode (online/offline/hybrid), lokasi/tautan sesuai mode, narasumber + foto opsional, poster, kuota, kategori dinamis, hashtag opsional | Input Management (FR-006, FR-030)          | Permanen (arsip dokumentasi)                    | Tidak |
| Pendaftaran Event        | Member atau Guest (seluruh field identitas Guest wajib), event, waktu daftar, status (terdaftar/daftar tunggu/batal/hadir; daftar tunggu adalah flag khusus pendaftar saat kuota habis yang dapat naik menjadi terdaftar melalui promosi FR-009) | Input Member/Guest (FR-007), presensi Management (FR-031) | Sama dengan Event terkait | Ya (terhubung ke data Member/Guest) |
| Modul Pembelajaran       | Judul, deskripsi singkat, satu berkas PDF per modul, urutan tampil, tingkat akses (free/premium) | Input Management (FR-011)                  | Permanen                                        | Tidak |
| Bank Soal & Hasil Tes    | Paket soal (beberapa paket dapat ada bersamaan; tiap paket: soal, kunci jawaban, durasi, nilai kelulusan, tingkat akses), jawaban Member, skor; setiap percobaan (retake) tersimpan sebagai riwayat | Input Management (soal) & Member (jawaban) | Permanen (riwayat progres)                      | Ya (terhubung ke data Member) |
| Template CV              | Layout template tetap yang dibuat developer: nama layout, gambar pratinjau, status aktif/nonaktif | Disediakan developer; diaktifkan Management (FR-016) | Permanen                          | Tidak |
| Profil CV Member         | Riwayat pendidikan, pengalaman, keahlian, ringkasan profil, dan foto profil — disimpan di level profil Member (bukan per dokumen CV), dipakai ulang untuk setiap CV yang digenerate dengan template manapun (lihat ERD §3.4, AD-05) | Input Member (FR-017)                      | Belum ditetapkan (A-04)                | Ya |
| Dokumen CV Tergenerate   | Tautan template yang dipilih dan berkas CV hasil generate berformat PDF (tidak menyimpan ulang isi data, hanya referensi ke Profil CV Member saat digenerate) | Dihasilkan sistem (FR-018)                  | Belum ditetapkan (A-04)                | Ya (berisi identitas Member) |
| Info Loker/Magang        | Perusahaan, posisi, lokasi, tipe kontrak, sistem kerja (wajib), deskripsi, kualifikasi, gaji (opsional), durasi (opsional), tenggat, tautan eksternal, kontak (opsional), status draft/terbit | Input Management (FR-019)                  | Belum ditetapkan (A-04)               | Tidak |
| Artikel                  | Judul, isi, status (draf/terbit), tanggal terbit; gambar sampul opsional; tanpa kategori; ringkasan kartu diturunkan dari awal isi artikel | Input Management (FR-022)                  | Permanen                                        | Tidak |
| Testimoni (Beranda)      | Kutipan testimoni **statis** sebagai konten halaman Beranda, dikelola developer di dalam kode; bukan data yang dikirim Member | Developer (hardcoded) | Mengikuti kode aplikasi | Ya (nama orang yang ditampilkan) |
| Statistik Beranda        | Angka statistik **statis** pada Beranda, dikelola developer di dalam kode; bukan dihitung otomatis dari modul lain | Developer (hardcoded) | Mengikuti kode aplikasi | Tidak |
| FAQ                      | Pertanyaan & jawaban, dapat dicari pengunjung | Input Management (FR-028)                  | Permanen                                        | Tidak |
| Kategori Event           | Daftar kategori dinamis yang dapat diubah Management (nama, status aktif) | Input Management (FR-030)                  | Permanen                                        | Tidak |
| Log Audit                | Pengguna/sistem, aksi, data yang diubah, waktu; termasuk kegagalan login dan percobaan akses ilegal; tidak diekspor | Otomatis sistem (FR-029)                   | Belum ditetapkan (A-04)                                     | Ya (metadata aktivitas pengguna) |

*Migrasi data lama:* Tidak ada data lama yang perlu dipindahkan — publikasi sebelumnya hanya berupa postingan Instagram dan isian Google Forms yang tidak terstruktur untuk dimigrasikan otomatis **\[ASUMSI\]**.

*Catatan Out of Scope (3.2):* "Fungsi ekspor data" yang dinyatakan di luar ruang lingkup merujuk pada ekspor data administratif massal (mis. unduh seluruh data Member/peserta event ke Excel oleh Management), **bukan** unduhan satu berkas CV milik Member sendiri (FR-018) yang merupakan fitur inti produk. Hal yang sama berlaku untuk ekspor log audit: FR-029 tidak menyediakan ekspor log.

### 6.7 Ketertelusuran frame UI

Setiap frame layar dan state bernama di `UIUX/draft_v1.pen` harus mengikuti format **`[KOD-XXX] [ID requirement] Nama Layar`**. Contoh: `[UM-001] [FR-034, FR-005] Manajemen Pengguna`. Ganti hanya awalan modul. Pertahankan referensi requirement, urutannya, judul, dan ID node internal. Kode ini adalah identitas desain, bukan field aplikasi, nomor FR, atau ID database.

- `KOD`: satu sampai tiga huruf kapital dari kamus fitur di bawah. `XXX`: tiga digit mulai `001` per kode fitur, lintas halaman dan peran. Kombinasi harus unik.
- Nomor tetap saat frame dipindah atau judul berubah. Frame baru memakai nomor berikutnya pada fitur yang sama. Jangan gunakan ulang nomor yang sudah dipensiunkan.
- Tidak berlaku untuk halaman kanvas, `Foundations`, `Brand Assets`, `Components`, `State Container`, komponen atau layer penyusun layar.
- Pemeriksaan: setiap layar dan state memiliki satu ID unik, semua referensi FR tetap dapat ditelusuri, dan kode sesuai register berikut. Setiap judul pada baris dibaca berurutan dari `001`.

| Kode | Fitur | Register awal frame, urut nomor |
|---|---|---|
| UM | User Management | Manajemen Pengguna |
| AUT | Autentikasi dan registrasi | Masuk; Daftar Member; Lupa Kata Sandi; Atur Ulang Kata Sandi |
| PRF | Profil | Edit Profil Member; Edit Profil Management |
| NAV | Navigasi akun | Menu akun terbuka |
| DSH | Beranda dan dashboard | Beranda Publik; Dashboard Member |
| EVT | Event | Daftar Event; Detail Event; Pendaftaran Guest; Keadaan Kuota Penuh; Master Event; Membuat Event; Mengubah Event |
| KAT | Kategori event | Master Kategori Event; Membuat Kategori Event; Mengubah Kategori Event |
| LMS | Modul pembelajaran | Katalog Modul; Detail Modul; Belajar Modul; Master Modul; Membuat Modul; Mengubah Modul |
| TES | Tes Member | Paket Tes; Hasil Tes • Jawaban Benar; Riwayat Tes |
| BS | Bank soal | Master Bank Soal; Membuat Paket Tes; Mengubah Paket Tes; Membuat Soal; Mengubah Soal |
| CV | Template dan profil CV | Editor Profil CV; Pilih Template CV; Pratinjau CV; Unduh CV; Master Template CV; Pratinjau Template CV |
| LKR | Lowongan | Daftar Lowongan; Detail Lowongan; Master Lowongan; Membuat Lowongan; Mengubah Lowongan |
| ART | Artikel | Daftar Artikel; Detail Artikel; Master Artikel; Membuat Artikel; Mengubah Artikel |
| FAQ | Pertanyaan umum | FAQ Publik; Master FAQ; Membuat FAQ; Mengubah FAQ |
| AUD | Audit | Log Audit (Master) |

## 7. Kebutuhan Non-Fungsional (Non-Functional Requirements)

> Tiap NFR harus **terukur dan dapat diuji**. Nilai pada kolom Target di bawah hanyalah **usulan awal** untuk didiskusikan dengan user; sesuaikan dengan konteks dan tanyakan apa yang masuk akal bagi mereka.


| ID     | Kategori        | Kebutuhan                             | Target (usulan)                                                                                                                                    | Cara verifikasi             | Prioritas |
| ------ | --------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | --------- |
| NFR-01 | Performa        | Waktu muat halaman utama              | < 2 detik pada koneksi 4G                                                                                                                          | Lighthouse / uji manual     | Should    |
| NFR-02 | Performa        | Waktu respons API untuk operasi umum  | < 500 ms pada 95% permintaan, beban\[N\] pengguna bersamaan                                                                                        | Uji beban (k6 / hey)        | Should    |
| NFR-03 | Kapasitas       | Jumlah pengguna                       | Belum ditetapkan — target pengguna terdaftar dan pengguna aktif bersamaan **bukan concern versi ini**; ditetapkan kembali sebelum pengujian beban pada fase verifikasi (A-04) | Penetapan target, kemudian uji beban | Could     |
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
| P-01    | Indikator 1–6 (lihat 1.3) | BR-01, BR-02, BR-03, BR-04, BR-05 | FR-001 s.d. FR-038 (lihat 6.2) |                       |                          |
| P-02    | —                         | —                         | — (menunggu Wawancara 2)      |                       |                          |

## 9. Risiko Proyek (Awal)


| ID   | Risiko                                                                         | Kemungkinan | Dampak | Mitigasi                                          |
| ---- | ------------------------------------------------------------------------------ | ----------- | ------ | ------------------------------------------------- |
| R-01 | User baru menyadari kebutuhan setelah melihat prototype sehingga scope berubah | Tinggi      | Sedang | Review berkala; proses change request tertulis    |
| R-02 | Narasumber tidak tersedia / data contoh terlambat                              | Sedang      | Sedang | Jadwalkan wawancara dan review sejak awal         |
| R-03 | Batasan biaya gratis membatasi kapasitas layanan                               | Sedang      | Sedang | Pantau kuota; rancang agar mudah dipindah layanan |
| R-04 | Pendaftaran akun palsu/spam karena tidak ada verifikasi WhatsApp pada versi ini | Sedang | Sedang | Management dapat menghapus akun berstatus menunggu verifikasi dan menonaktifkan akun (FR-005); pantau pola pendaftaran menyimpang |

## 10. Daftar Pertanyaan Terbuka


| No | Pertanyaan                                                                                                                                | Ditujukan ke     | Batas waktu | Status                               |
| -- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ----------- | ------------------------------------ |
| 1  | Apa saja kendala/pain point operasional spesifik yang dirasakan saat ini (pencatatan event, member, LMS, dsb.)?                           | Farhan Yuscatama | Wawancara 2 | Tidak Perlu Ditanyakan — Bab 2.1/2.3 kini diringkas dari §1.3 |
| 2  | Apakah LMS tingkat premium memang berbayar? Jika ya, bagaimana mekanisme pembayarannya mengingat transaksi digital di luar scope (BR-02)? | Farhan Yuscatama | Wawancara 2 | Diputuskan: premium manual versi ini (BR-02), payment gateway versi berikutnya |
| 3  | Apakah pendaftaran Member perlu proses verifikasi/approval oleh Management (BR-03), atau otomatis aktif setelah mengisi form?             | Farhan Yuscatama | Wawancara 2 | Diputuskan: langsung aktif tanpa verifikasi WhatsApp versi ini (BR-03, FR-004); verifikasi ditunda sampai ada layanan terjangkau |
| 4  | Apakah ada tingkatan/role lain selain Management, Member, dan Guest (mis. membedakan mahasiswa aktif vs alumni)?                          | Farhan Yuscatama | Wawancara 2 | Diputuskan: tidak ada — pendaftaran terbuka umum semua kampus/jurusan (Q7) |
| 5  | Berapa target jumlah pengguna aktif bersamaan yang realistis untuk NFR-03?                                                                | Farhan Yuscatama | Wawancara 2 | Diputuskan: belum ada — kapasitas bukan concern versi ini, ditetapkan pada fase verifikasi (NFR-03) |
| 6  | Aturan bisnis konkret apa saja yang berlaku di luar yang diasumsikan pada Bab 5 (BR-01 s.d. BR-04)?                                       | Farhan Yuscatama | Wawancara 2 | Diputuskan: BR-01 s.d. BR-05 (Bab 5 revisi) |
| 7  | Apakah FR prioritas Must pada Bab 6 sudah sesuai urutan kepentingan, atau ada modul yang harus didahulukan/ditunda?                       | Farhan Yuscatama | Wawancara 2 | Diputuskan: Ya (MoSCoW revisi 13 Des 2026 berlaku) |
| 8  | Provider email apa yang dipakai untuk reset password (FR-033/EI-05), dan apakah tersedia pada tier gratis?                                | Developer        | Sebelum implementasi FR-033 | Terbuka **[ASUMSI A-03]** |
| 9  | Siapa aktor presensi: Management mencatatkan untuk peserta, atau peserta mengisi mandiri?                                               | Developer        | Sebelum implementasi FR-031 | Terbuka **[ASUMSI A-02: Management]** |
| 10 | Berapa target kapasitas pengguna dan masa retensi data (§6.6)?                                                                          | Developer        | Fase verifikasi | Ditunda (A-04) |

## 11. Proses Perubahan Requirement

Perubahan setelah SRS disetujui hanya diterima melalui **permintaan perubahan tertulis** yang memuat: deskripsi perubahan, alasan, dampak pada jadwal dan biaya, serta persetujuan tertulis developer. Setiap perubahan yang disetujui menghasilkan versi SRS baru dan tercatat di Riwayat Dokumen.

**CR-08 · 18 Desember 2026.** Untuk memungkinkan login setelah registrasi, menjaga konsistensi kuota ketika presensi, melindungi pembatalan tanpa akun, dan menjangkau FR-034, terapkan D01, D03, D05, D06 pada FR-003/008/009/034/035 bersama navigasi v0.7. Dampak: revisi formulir, otorisasi, navigasi dan skenario uji; tambahan waktu dan biaya belum dihitung. Persetujuan tertulis melalui percakapan: “Saya setuju dengan Saran anda, kerjakan, dan terkait persetujuan, saya sudah setuju”. D02 adalah verifikasi teknis. D04 (bentuk pembahasan) dan cara penyampaian token Guest belum ditentukan; tidak ada persetujuan otomatis atas kolom baru atau layanan pengiriman.

**CR-09 · 18 Desember 2026.** Klarifikasi tertulis D04: setelah pengumpulan, tampilkan jawaban benar saja sebagai pembahasan. Gunakan kunci yang sudah ada; tidak perlu input atau kolom uraian. Dampak: penyesuaian tampilan hasil dan pengujian FR-014, tanpa perubahan skema; waktu dan biaya belum dihitung.

**CR-10 · 18 Desember 2026.** Atas permintaan tertulis pengguna, ganti label modul dengan kode fitur dan nomor unik agar layar dapat dirujuk tanpa bergantung pada judul. Dampak hanya pada penamaan desain dan dokumentasi; tidak ada perubahan perilaku, skema, API, atau biaya layanan. Pekerjaan dokumentasi dan penamaan dilakukan pada iterasi ini.

## 12. Persetujuan (Sign-off)

Persetujuan 13 Desember 2026 berlaku untuk v0.5 dan persetujuan 17 Desember 2026 berlaku untuk v0.6. Persetujuan 18 Desember 2026 mencakup navigasi v0.7 dan CR-08 pada v0.8.

Berdasarkan keputusan 13 Desember 2026, persetujuan SRS pada revisi ini dilakukan oleh developer saja. Dengan menandatangani tabel di bawah, developer menyatakan bahwa requirement di atas telah dibaca, dipahami, dan disetujui sebagai dasar pengembangan.


| Nama                         | Peran               | Tanda tangan | Tanggal |
| ---------------------------- | ------------------- | ------------ | ------- |
| Hari                         | Developer           | Disetujui 13 Des 2026 | 13 Desember 2026 |
| Hari | Developer | Disetujui melalui percakapan | 17 Desember 2026 |
| Hari | Developer | v0.7 dan v0.8 — disetujui melalui percakapan | 18 Desember 2026 |
| Hari | Developer | v0.9 — D04 disetujui melalui percakapan | 18 Desember 2026 |
| Hari | Developer | v0.10 — arahan tertulis kodifikasi frame (CR-10) | 18 Desember 2026 |
