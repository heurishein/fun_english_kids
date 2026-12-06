# PRODUCTS.md — Product Requirements Document (PRD)

> **Fun English Kids** — Platform E-Learning Bahasa Inggris Berbasis Gamifikasi untuk Anak TK–SD Awal

---

## 1. Ringkasan Produk

| Atribut | Detail |
|---|---|
| **Nama Produk** | Fun English Kids |
| **Versi** | 1.0.0 (Tugas Akhir Semester 1) |
| **Tipe Produk** | Aplikasi Web Statis (berjalan via `file:///`) |
| **Mata Kuliah** | Desain Web — Semester 1 |
| **Kategori** | E-Learning / Edutainment / Gamifikasi |
| **Platform** | Desktop browser (Chrome/Edge diutamakan) |

---

## 2. Profil Pengguna (User Persona)

### 2.1 Pengguna Utama: Anak (Siswa)

| Atribut | Detail |
|---|---|
| **Usia** | 4–8 tahun (TK hingga SD kelas 2) |
| **Kemampuan Teknis** | Minimal — cukup bisa klik tombol |
| **Motivasi** | Belajar sambil bermain, kumpulkan bintang ⭐ |
| **Kebutuhan** | Antarmuka sangat besar dan berwarna, tombol jelas, suara panduan |
| **Tantangan** | Belum bisa baca tulisan kecil, perlu bantuan orang tua/guru |
| **Cara Akses** | Dibukakan oleh orang tua atau guru di komputer/laptop |

### 2.2 Pengguna Sekunder: Guru / Orang Tua (Admin)

| Atribut | Detail |
|---|---|
| **Usia** | 25–50 tahun |
| **Kemampuan Teknis** | Dasar — bisa menggunakan browser dan mengisi form |
| **Motivasi** | Memantau perkembangan anak, menambah konten kosakata |
| **Kebutuhan** | Dashboard informatif, tampilan profesional namun sederhana |
| **Akses** | Melalui tab Admin dengan PIN statis |

---

## 3. Spesifikasi Fitur per Halaman

---

### 3.1 `login.html` — Halaman Gerbang Masuk

**Tujuan:** Menjadi titik masuk tunggal yang mengautentikasi dua jenis pengguna berbeda.

#### Fitur Utama

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| L-01 | Tab Navigasi Login | Dua tab: "Masuk sebagai Anak 🎒" dan "Masuk sebagai Guru 👩‍🏫" |
| L-02 | Input Nama Panggilan | Field teks untuk memasukkan nama panggilan anak |
| L-03 | Pilih Emoji Avatar | Grid pilihan emoji yang dapat diklik (min. 6 pilihan: 🐶 🐱 🦊 🐸 🐧 🦋) |
| L-04 | Highlight Avatar Terpilih | Avatar yang dipilih mendapat border/outline warna cerah sebagai penanda |
| L-05 | Tombol Masuk Anak | Validasi (nama wajib diisi & avatar wajib dipilih), lalu simpan ke `sessionStorage` dan redirect ke `index.html` |
| L-06 | Input PIN Admin | Field password untuk memasukkan PIN (ditampilkan sebagai `****`) |
| L-07 | Tombol Masuk Admin | Validasi PIN `1234`, lalu simpan `roleAdmin` ke `sessionStorage` dan redirect ke `admin.html` |
| L-08 | Pesan Error | Muncul jika validasi gagal (nama kosong, avatar belum dipilih, atau PIN salah) |

#### Komponen Bootstrap 5

| Komponen | Class Bootstrap | Digunakan untuk |
|---|---|---|
| Tab Navigasi | `nav nav-tabs` + `nav-link` + `tab-content` | Menampilkan dua tab login |
| Kartu Utama | `card shadow` | Pembungkus form login |
| Form Input | `form-control` | Field nama dan PIN |
| Tombol | `btn btn-primary` / `btn btn-success` | Tombol masuk |
| Alert Error | `alert alert-danger` | Pesan kesalahan validasi |
| Container Responsif | `container` + `row` + `col` | Memusatkan kartu di layar |

---

### 3.2 `index.html` — Dashboard Utama Anak

**Tujuan:** Menampilkan sambutan personal, progres belajar, dan navigasi ke modul materi.

#### Fitur Utama

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| I-01 | Navbar | Logo + nama aplikasi + tombol Logout di kanan |
| I-02 | Kartu Profil Singkat | Menampilkan emoji avatar, nama dinamis dari `sessionStorage`, dan badge julukan "⭐ Star Explorer" |
| I-03 | Kartu Skor Bintang | Menampilkan total bintang ⭐ saat ini yang diambil dari `sessionStorage` |
| I-04 | Progress Bar Bintang | Bootstrap Progress Bar yang menunjukkan kemajuan menuju target stiker berikutnya (target: 25 ⭐) |
| I-05 | 4 Kartu Materi | Kartu untuk modul Spelling 🔤, Word 📖, Color 🎨, Count 🔢 — masing-masing berwarna pastel berbeda |
| I-06 | Tombol Play | Setiap kartu materi memiliki tombol "▶ Play!" yang mengarah ke `belajar.html` |
| I-07 | Render Dinamis | Nama anak dan skor ditampilkan dinamis dari `sessionStorage` via JavaScript |

#### Komponen Bootstrap 5

| Komponen | Class Bootstrap | Digunakan untuk |
|---|---|---|
| Navbar | `navbar navbar-expand-lg` | Navigasi atas |
| Badge | `badge bg-warning text-dark` | Label "Star Explorer" |
| Progress Bar | `progress` + `progress-bar` | Visualisasi kemajuan skor |
| Kartu Materi | `card h-100 shadow-sm` | 4 kartu modul belajar |
| Grid Kartu | `row row-cols-2 g-3` | Tata letak 2 kolom untuk kartu materi |
| Tombol Play | `btn btn-success rounded-pill` | Navigasi ke belajar.html |

---

### 3.3 `belajar.html` — Ruang Belajar & Mini-Game

**Tujuan:** Menyajikan 4 modul belajar interaktif dengan suara dan kuis berhadiah bintang.

#### Modul 1: Spelling (Mengeja)

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| B-01 | Pengenalan Abjad | Tampilkan barisan huruf A–Z dengan font besar dan berwarna |
| B-02 | Latihan Eja Kata | Dua kata latihan: `HI` dan `CAT` — huruf-hurufnya ditampilkan besar |
| B-03 | Tombol Suara Per Kata | Tombol 🔊 untuk membunyikan kata via Web Speech API |

#### Modul 2: Word — Action Verbs (Kata Kerja)

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| B-04 | Kartu Kata Bergambar | 2 kartu: `Eat 🍎` dan `Run 🏃` — emoji besar sebagai gambar |
| B-05 | Teks Bahasa Inggris | Kata bahasa Inggris ditampilkan di bawah emoji |
| B-06 | Tombol Suara Per Kata | Tombol 🔊 untuk membunyikan kata kerja |

#### Modul 3: Color (Warna)

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| B-07 | Warna Primer + Suara | 3 lingkaran warna: Merah (Red), Biru (Blue), Kuning (Yellow) — dilengkapi tombol 🔊 |
| B-08 | Warna Sekunder | 3 lingkaran warna: Hijau (Green), Oranye (Orange), Ungu (Purple) — tampilan saja tanpa tombol suara |
| B-09 | Label Warna | Nama warna bahasa Inggris di bawah setiap lingkaran |

#### Modul 4: Count (Berhitung)

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| B-10 | Deretan Angka 1–10 | Angka 1 sampai 10 ditampilkan besar dalam kotak berwarna |
| B-11 | Nama Angka Inggris | Di bawah angka: One, Two, Three, ..., Ten |
| B-12 | Tombol Suara Per Angka | Tombol 🔊 untuk membunyikan nama angka bahasa Inggris |

#### Mini-Kuis & Modal Selamat

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| B-13 | Soal Pilihan Ganda | Minimal 1 soal kuis pilihan ganda (contoh: "What color is the sky?") |
| B-14 | Tombol Pilihan Jawaban | 3–4 pilihan jawaban dalam bentuk tombol |
| B-15 | Validasi Jawaban | JavaScript mengecek apakah jawaban benar atau salah |
| B-16 | Modal Selamat | Bootstrap Modal muncul jika jawaban benar, dengan ucapan selamat dan animasi bintang ⭐ |
| B-17 | Tambah Skor +5 ⭐ | `sessionStorage` diperbarui +5 jika jawaban benar |
| B-18 | Pesan Salah | Alert/teks merah jika jawaban salah, boleh coba lagi |

#### Komponen Bootstrap 5

| Komponen | Class Bootstrap | Digunakan untuk |
|---|---|---|
| Tab Modul | `nav nav-pills` + `tab-content` | Navigasi antar 4 modul |
| Kartu Modul | `card shadow-sm` | Pembungkus tiap konten modul |
| Modal | `modal modal-dialog` | Pop-up selamat saat kuis benar |
| Tombol Jawaban | `btn btn-outline-primary` | Pilihan jawaban kuis |
| Alert | `alert alert-danger` | Pesan jawaban salah |

---

### 3.4 `admin.html` — Dashboard Pojok Guru/Admin

**Tujuan:** Memberikan guru/orang tua gambaran statistik dan kemampuan mengelola kosakata.

#### Fitur Utama

| ID Fitur | Nama Fitur | Deskripsi |
|---|---|---|
| A-01 | Navbar Admin | Judul "Pojok Guru 👩‍🏫" + tombol Keluar |
| A-02 | 3 Kartu Statistik Statis | Kartu dengan angka: Total Modul (4), Total Kosakata (12+), Siswa Aktif (1) |
| A-03 | Form Tambah Kosakata | Form dengan 2 input: "Kata Inggris" dan "Arti Indonesia" + tombol Tambah |
| A-04 | Tabel Daftar Kosakata | Tabel yang menampilkan daftar kosakata yang sudah ditambahkan |
| A-05 | Tombol Tes Suara | Di setiap baris tabel — membunyikan kata bahasa Inggris via Speech API |
| A-06 | Tombol Hapus | Di setiap baris tabel — menghapus baris dari tabel (hanya dari tampilan/DOM) |
| A-07 | Tabel Rekap Bintang Siswa | Tabel statis yang menampilkan nama siswa dan perolehan bintang dengan badge warna |

#### Komponen Bootstrap 5

| Komponen | Class Bootstrap | Digunakan untuk |
|---|---|---|
| Kartu Statistik | `card text-center shadow-sm` | 3 kartu angka statistik |
| Form | `form-label` + `form-control` + `input-group` | Form tambah kosakata |
| Tabel Responsif | `table table-striped table-hover` | Tabel kosakata dan rekap bintang |
| Badge | `badge bg-success` / `bg-warning` | Label level bintang siswa |
| Tombol Aksi | `btn btn-sm btn-info` / `btn btn-sm btn-danger` | Tes suara & hapus di tabel |
| Grid | `col-md-4` | Layout 3 kartu statistik sejajar |

---

## 4. Persyaratan Non-Fungsional

| Kategori | Persyaratan |
|---|---|
| **Performa** | Halaman dimuat dalam < 3 detik pada koneksi normal (CDN Bootstrap) |
| **Kompatibilitas** | Berjalan sempurna di Google Chrome dan Microsoft Edge terbaru |
| **Offline** | Semua fitur inti berjalan tanpa koneksi internet (CDN adalah satu-satunya dependensi eksternal) |
| **Aksesibilitas** | Tombol memiliki teks yang jelas; warna memiliki kontras yang cukup untuk anak |
| **Responsivitas** | Layout menyesuaikan di layar laptop standar (1366×768 ke atas) |
| **Keamanan Data** | Tidak ada data pribadi nyata yang disimpan; `sessionStorage` terhapus otomatis |

---

## 5. Batasan Produk (Out of Scope)

Fitur-fitur berikut ini **tidak termasuk** dalam scope proyek ini:

- ❌ Login berbasis database atau API
- ❌ Penyimpanan progress belajar permanen antar sesi
- ❌ Sistem akun multi-pengguna
- ❌ Upload gambar/audio kustom
- ❌ Leaderboard online
- ❌ Notifikasi push
- ❌ Versi mobile native (Android/iOS)

---

*PRD ini berfungsi sebagai panduan pengembangan, bukan kontrak komersial.*
