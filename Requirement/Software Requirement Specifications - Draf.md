# Software Requirements Specification (SRS)

**\[Nama Aplikasi\]** · Versi 0.1 (DRAF) · \[Tanggal\] · Disusun oleh: \[Nama Kamu\]

> **Cara pakai draf ini:** teks dalam \[kurung siku\] harus diganti dengan hasil wawancara. Baris bertanda *(contoh)* hanyalah ilustrasi format dan harus dihapus atau diganti. Kutipan seperti ini (blockquote) adalah panduan untukmu; hapus sebelum dokumen dikirim ke user. Tandai apa pun yang belum dikonfirmasi user dengan **\[ASUMSI\]** agar tidak dianggap sudah disepakati.

## Riwayat Dokumen

| Versi | Tanggal | Penulis | Perubahan | Status |
| --- | --- | --- | --- | --- |
| 0.1 | \[tanggal\] | \[nama\] | Draf awal berdasarkan wawancara 1 | Draf |

## Daftar Istilah

| Istilah | Definisi |
| --- | --- |
| \[Istilah bisnis\] | \[Definisi menurut bahasa user\] |
| SRS | Software Requirements Specification |
| FR / NFR | Functional / Non-Functional Requirement |

> Istilah yang dipakai user sering berbeda antar orang ("pesanan", "order", "transaksi"). Sepakati satu istilah dan pakai konsisten di seluruh dokumen.

## 1. Tujuan Aplikasi

### 1.1 Latar Belakang

&#91;2 sampai 3 kalimat: siapa \[organisasi/user\], apa kegiatan utamanya, dan mengapa aplikasi ini diusulkan.\]

### 1.2 Tujuan

&#91;Satu kalimat tujuan utama. Contoh: "Aplikasi ini bertujuan memudahkan \[siapa\] untuk \[melakukan apa\] sehingga \[manfaat yang diukur\]."\]

### 1.3 Indikator Keberhasilan

| No | Indikator | Kondisi sekarang | Target |
| --- | --- | --- | --- |
| 1 | *(contoh)* Waktu pembuatan laporan | 2 hari | 15 menit |
| 2 | \[indikator\] | \[nilai\] | \[nilai\] |

> Tujuan yang tidak bisa diukur akan sulit dinyatakan "selesai". Usahakan setiap tujuan punya angka.

## 2. Permasalahan yang Akan Diselesaikan

### 2.1 Kondisi Saat Ini (As-Is)

&#91;Gambarkan proses yang berjalan sekarang, dari awal sampai akhir. Tambahkan diagram alur sederhana jika membantu.\]

### 2.2 Daftar Masalah

| ID | Masalah | Dampak | Frekuensi | Sumber |
| --- | --- | --- | --- | --- |
| P-01 | *(contoh)* Data stok dicatat manual di Excel sehingga sering tidak sinkron | Stok salah, penjualan tertunda | Mingguan | Wawancara 1 |
| P-02 | \[masalah\] | \[dampak\] | \[frekuensi\] | \[sumber\] |

### 2.3 Kondisi yang Diharapkan (To-Be)

&#91;Gambaran singkat bagaimana proses berjalan setelah aplikasi ada.\]

## 3. Scope Proyek

### 3.1 In Scope (Dikerjakan)

- &#91;Modul/kemampuan 1\]
- &#91;Modul/kemampuan 2\]
- &#91;Modul/kemampuan 3\]

### 3.2 Out of Scope (Tidak Dikerjakan)

- &#91;Hal yang sengaja tidak dikerjakan pada versi ini\]
- &#91;Contoh: aplikasi mobile native, integrasi dengan sistem X, migrasi data lebih dari tahun 20XX\]

> Bagian Out of Scope sama pentingnya dengan In Scope. Ini yang melindungimu ketika ada permintaan tambahan di tengah jalan.

### 3.3 Asumsi

| ID | Asumsi | Dikonfirmasi oleh user? |
| --- | --- | --- |
| A-01 | \[Contoh: user menyediakan data awal dalam format Excel\] | Belum |

### 3.4 Batasan (Constraints)

| ID | Batasan | Jenis |
| --- | --- | --- |
| C-01 | *(contoh)* Biaya infrastruktur harus gratis atau mendekati nol | Anggaran |
| C-02 | \[Tenggat/regulasi/perangkat\] | \[Waktu/Regulasi/Teknis\] |

### 3.5 Ketergantungan (Dependencies)

- &#91;Pihak/sistem/data yang harus tersedia agar proyek berjalan, misalnya data dari divisi X, akses API pihak ketiga\]

## 4. Analisis Stakeholder

### 4.1 Daftar Stakeholder

| Stakeholder | Peran | Kepentingan / Harapan | Pengaruh | Tingkat keterlibatan |
| --- | --- | --- | --- | --- |
| \[Sponsor/Pemilik\] | Pengambil keputusan, penyetuju SRS | \[harapan\] | Tinggi | Tinggi |
| \[Pengguna utama\] | Memakai aplikasi sehari-hari | \[harapan\] | Sedang | Tinggi |
| \[Admin\] | Mengelola data dan pengguna | \[harapan\] | Sedang | Sedang |
| \[Pihak terdampak\] | Terdampak, tidak memakai langsung | \[harapan\] | Rendah | Rendah |
| Developer (kamu) | Merancang dan membangun | Aplikasi sesuai kebutuhan dan jadwal | Tinggi | Tinggi |

### 4.2 Profil Pengguna (User Roles)

| Role | Deskripsi | Perkiraan jumlah | Kemampuan teknologi | Perangkat |
| --- | --- | --- | --- | --- |
| \[Role 1\] | \[deskripsi\] | \[jumlah\] | \[rendah/sedang/tinggi\] | \[HP/laptop\] |
| \[Role 2\] | \[deskripsi\] | \[jumlah\] | \[..\] | \[..\] |

### 4.3 Matriks Pengaruh dan Kepentingan

|  | Kepentingan rendah | Kepentingan tinggi |
| --- | --- | --- |
| **Pengaruh tinggi** | Jaga tetap terinformasi: \[nama\] | Kelola erat: \[nama\] |
| **Pengaruh rendah** | Pantau saja: \[nama\] | Libatkan dan beri informasi: \[nama\] |

## 5. Aturan Bisnis (Business Rules)

> Aturan bisnis adalah aturan organisasi yang berlaku **terlepas dari ada atau tidaknya aplikasi**. Aplikasi hanya menegakkannya. Itu yang membedakannya dari Functional Requirement.

| ID | Aturan | Sumber / Pemilik aturan | Dampak pada aplikasi |
| --- | --- | --- | --- |
| BR-01 | *(contoh)* Pengajuan di atas Rp5.000.000 wajib disetujui manajer | Kebijakan keuangan | Alur persetujuan bertingkat |
| BR-02 | *(contoh)* Data transaksi disimpan minimal 5 tahun | Regulasi/kebijakan | Data tidak boleh dihapus permanen |
| BR-03 | \[aturan\] | \[sumber\] | \[dampak\] |

### Matriks Hak Akses (Kasar)

| Fitur / Data | \[Role 1\] | \[Role 2\] | \[Admin\] |
| --- | --- | --- | --- |
| Melihat data \[X\] | Ya | Ya | Ya |
| Membuat data \[X\] | Ya | Tidak | Ya |
| Mengubah data \[X\] | Milik sendiri | Tidak | Semua |
| Menghapus data \[X\] | Tidak | Tidak | Ya |

## 6. Kebutuhan Fungsional (Functional Requirements)

### 6.1 Pedoman Penulisan

- Satu requirement, satu kalimat, satu hal yang bisa diuji.
- Format: **"Sistem harus \[kemampuan\] ketika \[kondisi\]."**
- Hindari kata samar: cepat, mudah, fleksibel, user-friendly, dan sebagainya.
- **Prioritas** memakai MoSCoW: **M**ust (wajib), **S**hould (sebaiknya), **C**ould (bisa), **W**on't (tidak sekarang).
- Setiap FR punya **ID unik** dan **kriteria penerimaan** agar bisa dipetakan ke test case.

### 6.2 Ringkasan Daftar Kebutuhan Fungsional

| ID | Modul | Kebutuhan | Role | Prioritas | Terkait (BR/P) |
| --- | --- | --- | --- | --- | --- |
| FR-001 | Autentikasi | Sistem harus memungkinkan pengguna login dengan email dan password | Semua | Must | BR-xx |
| FR-002 | Autentikasi | Sistem harus membatasi fitur sesuai role pengguna | Semua | Must | BR-xx |
| FR-003 | Manajemen Pengguna | Admin harus dapat menambah, mengubah, dan menonaktifkan akun | Admin | Must |  |
| FR-004 | \[Modul inti\] | Sistem harus memungkinkan \[role\] untuk \[membuat/mengisi\] \[data utama\] | \[role\] | Must | P-01 |
| FR-005 | \[Modul inti\] | Sistem harus memvalidasi \[aturan\] sebelum \[aksi\] disimpan | \[role\] | Must | BR-01 |
| FR-006 | \[Modul inti\] | Sistem harus memungkinkan \[role\] mencari dan memfilter \[data\] berdasarkan \[kriteria\] | \[role\] | Should |  |
| FR-007 | Laporan | Sistem harus menghasilkan laporan \[nama\] per \[periode\] dan dapat diekspor ke PDF/Excel | \[role\] | Should |  |
| FR-008 | Notifikasi | Sistem harus mengirim notifikasi ke \[role\] ketika \[kejadian\] | \[role\] | Could |  |
| FR-009 | Audit | Sistem harus mencatat siapa mengubah apa dan kapan pada \[data\] | Admin | Should | BR-02 |
| FR-0xx | \[Modul\] | \[Kebutuhan\] | \[role\] | \[M/S/C/W\] |  |

> Baris di atas adalah **kerangka umum** yang hampir selalu ada (autentikasi, role, data inti, laporan, audit). Sesuaikan dengan hasil wawancara dan tambahkan modul spesifik domain user.

### 6.3 Detail Kebutuhan

Ulangi blok di bawah untuk setiap FR yang prioritasnya Must, dan juga untuk FR lain jika perlu.

**FR-001: Login pengguna**

| Atribut | Isi |
| --- | --- |
| Deskripsi | Sistem harus memungkinkan pengguna terdaftar masuk menggunakan email dan password |
| Aktor | Semua role |
| Prakondisi | Akun sudah dibuat dan aktif |
| Alur utama | 1) Pengguna membuka halaman login. 2) Mengisi email dan password. 3) Sistem memvalidasi. 4) Sistem mengarahkan ke dashboard sesuai role |
| Alur alternatif / kesalahan | Kredensial salah: tampilkan pesan generik. 5 kali gagal beruntun: kunci akun sementara. Akun nonaktif: tampilkan pesan dan tolak masuk |
| Pascakondisi | Sesi login aktif |
| Kriteria penerimaan | Login berhasil dengan kredensial valid; ditolak dengan kredensial salah; akun terkunci setelah 5 kali gagal; password tidak pernah ditampilkan atau disimpan sebagai teks biasa |
| Prioritas | Must |
| Status konfirmasi | \[Belum dikonfirmasi\] |

**FR-004: \[Judul kebutuhan inti\]**

| Atribut | Isi |
| --- | --- |
| Deskripsi | \[Sistem harus ...\] |
| Aktor | \[role\] |
| Prakondisi | \[..\] |
| Alur utama | \[langkah 1..n\] |
| Alur alternatif / kesalahan | \[..\] |
| Pascakondisi | \[..\] |
| Kriteria penerimaan | \[Dapat diuji: "Diberikan ..., ketika ..., maka ..."\] |
| Prioritas | \[M/S/C/W\] |
| Status konfirmasi | \[..\] |

### 6.4 User Story (Opsional, Membantu Validasi dengan User Awam)

| ID | Sebagai... | Saya ingin... | Agar... | FR terkait |
| --- | --- | --- | --- | --- |
| US-01 | *(contoh)* kasir | mencatat penjualan dalam kurang dari 3 langkah | antrean tidak panjang | FR-004 |
| US-02 | \[role\] | \[aksi\] | \[manfaat\] | \[FR\] |

### 6.5 Kebutuhan Antarmuka Eksternal

| ID | Sistem luar | Tujuan integrasi | Arah data | Catatan |
| --- | --- | --- | --- | --- |
| EI-01 | \[Payment gateway / email / WhatsApp API / dll.\] | \[tujuan\] | \[masuk/keluar/dua arah\] | \[..\] |

*Jika belum ada integrasi, tulis: "Tidak ada pada versi ini" dan catat di Out of Scope.*

### 6.6 Kebutuhan Data

| Data / Entitas | Deskripsi | Sumber | Retensi | Sensitif? |
| --- | --- | --- | --- | --- |
| \[Pengguna\] | Akun dan role | Input admin | Selama aktif + \[x\] tahun | Ya (password, kontak) |
| \[Entitas utama\] | \[..\] | \[..\] | \[..\] | \[..\] |

*Migrasi data lama:* \[Ada/tidak. Jika ada: format, volume, siapa yang menyediakan.\]

## 7. Kebutuhan Non-Fungsional (Non-Functional Requirements)

> Tiap NFR harus **terukur dan dapat diuji**. Nilai pada kolom Target di bawah hanyalah **usulan awal** untuk didiskusikan dengan user; sesuaikan dengan konteks dan tanyakan apa yang masuk akal bagi mereka.

| ID | Kategori | Kebutuhan | Target (usulan) | Cara verifikasi | Prioritas |
| --- | --- | --- | --- | --- | --- |
| NFR-01 | Performa | Waktu muat halaman utama | < 2 detik pada koneksi 4G | Lighthouse / uji manual | Should |
| NFR-02 | Performa | Waktu respons API untuk operasi umum | < 500 ms pada 95% permintaan, beban \[N\] pengguna bersamaan | Uji beban (k6 / hey) | Should |
| NFR-03 | Kapasitas | Jumlah pengguna | \[N\] terdaftar, \[M\] aktif bersamaan | Uji beban | Must |
| NFR-04 | Ketersediaan | Waktu aplikasi dapat diakses | \[99% per bulan, di luar jendela perawatan\] | Uptime monitor | Should |
| NFR-05 | Keamanan | Autentikasi dan penyimpanan password | Password di-hash (bcrypt/argon2); sesi dengan token berkedaluwarsa | Code review / uji keamanan | Must |
| NFR-06 | Keamanan | Transmisi data | Semua trafik lewat HTTPS | Pemeriksaan SSL | Must |
| NFR-07 | Keamanan | Perlindungan terhadap kerentanan umum | Mengacu pada OWASP Top 10 (SQL injection, XSS, CSRF, dll.) | Checklist OWASP | Must |
| NFR-08 | Privasi | Perlindungan data pribadi | Sesuai UU PDP; hanya data yang diperlukan yang dikumpulkan | Review data | Must |
| NFR-09 | Usability | Kemudahan penggunaan | Pengguna baru dapat menyelesaikan \[tugas utama\] tanpa bantuan dalam \[x\] menit | Uji usability saat UAT | Should |
| NFR-10 | Kompatibilitas | Perangkat dan peramban | Browser modern (Chrome, Firefox, Edge, Safari 2 versi terakhir); responsif di layar HP | Uji manual lintas perangkat | Must |
| NFR-11 | Aksesibilitas | Keterbacaan | Kontras dan ukuran teks sesuai WCAG 2.1 AA (sejauh memungkinkan) | Audit dengan tool | Could |
| NFR-12 | Keandalan | Backup data | Backup otomatis harian; uji pemulihan setiap \[bulan\] | Uji restore | Must |
| NFR-13 | Keandalan | Penanganan kegagalan | Pesan galat yang jelas; tidak ada kehilangan data saat gagal simpan | Uji skenario gagal | Should |
| NFR-14 | Maintainability | Kemudahan perawatan | Kode di repository dengan CI, dokumentasi API, dan README yang bisa diikuti orang lain | Review | Should |
| NFR-15 | Observability | Pencatatan dan pemantauan | Log kesalahan terpusat dan notifikasi saat aplikasi mati | Pemeriksaan konfigurasi | Should |
| NFR-16 | Portabilitas | Lingkungan jalan | Aplikasi dapat dijalankan dengan Docker | Menjalankan dari nol | Must |
| NFR-17 | Lokalisasi | Bahasa dan format | Bahasa Indonesia; zona waktu WIB; mata uang Rupiah | Review | Must |
| NFR-18 | Biaya | Biaya operasional | \[Gratis / maks. Rp... per bulan\] | Tagihan layanan | Must |

## 8. Persyaratan Penerimaan dan Pengujian

- Setiap FR dan NFR berprioritas *Must* harus memiliki minimal satu test case di dokumen UAT.
- Aplikasi dinyatakan diterima ketika: \[semua FR Must lulus UAT; tidak ada bug kritis/mayor terbuka; NFR Must terpenuhi\].
- Kategori bug: Kritis (aplikasi tidak bisa dipakai), Mayor (fitur utama rusak), Minor (kosmetik/alternatif tersedia).

### Matriks Keterlacakan (Requirement Traceability Matrix)

| Masalah | Tujuan | Business Rule | FR / NFR | Desain (diisi Fase 2) | Test case (diisi Fase 4) |
| --- | --- | --- | --- | --- | --- |
| P-01 | Indikator 1 | BR-01 | FR-004, FR-005 |  |  |
| P-02 |  |  |  |  |  |

## 9. Risiko Proyek (Awal)

| ID | Risiko | Kemungkinan | Dampak | Mitigasi |
| --- | --- | --- | --- | --- |
| R-01 | User baru menyadari kebutuhan setelah melihat prototype sehingga scope berubah | Tinggi | Sedang | Review berkala; proses change request tertulis |
| R-02 | Narasumber tidak tersedia / data contoh terlambat | Sedang | Sedang | Jadwalkan wawancara dan review sejak awal |
| R-03 | Batasan biaya gratis membatasi kapasitas layanan | Sedang | Sedang | Pantau kuota; rancang agar mudah dipindah layanan |
| R-04 | \[risiko lain\] |  |  |  |

## 10. Daftar Pertanyaan Terbuka

| No | Pertanyaan | Ditujukan ke | Batas waktu | Status |
| --- | --- | --- | --- | --- |
| 1 | \[hal yang belum jelas dari wawancara\] | \[nama\] | \[tanggal\] | Terbuka |

## 11. Proses Perubahan Requirement

Perubahan setelah SRS disetujui hanya diterima melalui **permintaan perubahan tertulis** yang memuat: deskripsi perubahan, alasan, dampak pada jadwal dan biaya, serta persetujuan dari pemilik proyek. Setiap perubahan yang disetujui menghasilkan versi SRS baru dan tercatat di Riwayat Dokumen.

## 12. Persetujuan (Sign-off)

Dengan menandatangani dokumen ini, pihak-pihak berikut menyatakan bahwa requirement di atas telah dibaca, dipahami, dan disetujui sebagai dasar pengembangan.

| Nama | Peran | Tanda tangan | Tanggal |
| --- | --- | --- | --- |
| \[Nama user / pemilik\] | Pemilik proyek |  |  |
| \[Nama perwakilan pengguna\] | Perwakilan pengguna |  |  |
| \[Nama kamu\] | Developer / Analis |  |  |
