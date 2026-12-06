# Fun English Kids 🌈✨

> **Platform E-Learning Bahasa Inggris Berbasis Gamifikasi untuk Anak TK–SD Awal**
>
> Tugas Akhir Semester 1 — Mata Kuliah Desain Web

---

## 📖 Deskripsi Aplikasi

**Fun English Kids** adalah aplikasi web edukasi bahasa Inggris yang dirancang khusus untuk anak-anak usia TK hingga SD awal. Aplikasi ini menggunakan pendekatan **gamifikasi** — anak belajar sambil mengumpulkan bintang ⭐, mendengarkan pelafalan kata bahasa Inggris, dan menjawab kuis seru.

Aplikasi ini berjalan **sepenuhnya secara lokal** di browser — cukup buka file HTML-nya, tidak perlu instalasi apapun, tidak perlu koneksi internet (kecuali untuk memuat Bootstrap dari CDN), tidak ada server, tidak ada database.

---

## ✨ Fitur Utama

### 🔐 Login Dua Peran
- **Tab Anak:** Masuk dengan nama panggilan + pilih emoji avatar lucu
- **Tab Guru/Admin:** Masuk dengan PIN statis yang aman

### 🏠 Dashboard Anak (`index.html`)
- Kartu profil personal dengan nama dan avatar dinamis dari sesi
- Badge julukan "⭐ Star Explorer" yang memotivasi
- Progress bar bintang menuju target stiker berikutnya
- 4 kartu materi berwarna pastel dengan tombol **▶ Play!**

### 📚 Ruang Belajar Interaktif (`belajar.html`)
- **Spelling 🔤** — Belajar abjad dan mengeja kata: `HI`, `CAT`
- **Word 📖** — Kata kerja bergambar: `Eat 🍎`, `Run 🏃`
- **Color 🎨** — 6 lingkaran warna: merah, biru, kuning, hijau, oranye, ungu
- **Count 🔢** — Angka 1–10 dengan nama bahasa Inggrisnya
- 🔊 **Tombol Suara** di setiap kata — menggunakan teknologi Web Speech API bawaan browser
- 🎯 **Mini-Kuis** berhadiah **+5 ⭐ bintang** jika jawaban benar!

### 👩‍🏫 Dashboard Guru (`admin.html`)
- Kartu statistik: total modul, kosakata, dan siswa aktif
- Form untuk menambah kosakata baru ke daftar
- Tabel kosakata dengan tombol **Tes Suara** dan **Hapus**
- Tabel rekap perolehan bintang siswa

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi | Keterangan |
|---|---|---|
| **HTML5** | — | Struktur halaman web |
| **CSS3** | — | Gaya visual kustom (`style.css`) |
| **Bootstrap** | 5.3 (CDN) | Framework CSS untuk layout & komponen UI |
| **Bootstrap Icons** | 1.11 (CDN) | Pustaka ikon untuk tombol dan navigasi |
| **Vanilla JavaScript** | ES6 | Logika interaktif (`script.js`) |
| **Web Speech API** | Built-in | Fitur suara pelafalan bahasa Inggris |
| **sessionStorage** | Built-in | Penyimpanan data sesi pengguna di browser |

> Tidak ada npm, Node.js, bundler, framework JS, atau database. Murni teknologi web standar.

---

## 📁 Struktur Folder

```
fun-english-kids/
│
├── 📄 login.html          ← Halaman masuk (Anak & Guru)
├── 📄 index.html          ← Dashboard utama anak
├── 📄 belajar.html        ← Ruang belajar & mini-game
├── 📄 admin.html          ← Dashboard pojok guru
│
├── 🎨 style.css           ← Semua gaya visual / tema pastel
├── ⚙️  script.js           ← Semua logika JavaScript
│
├── 📋 README.md           ← Dokumentasi utama (file ini)
├── 📋 AGENTS.md           ← Panduan & aturan AI Agent
├── 📋 ARCHITECTURE.md     ← Diagram arsitektur & alur sistem
├── 📋 PRODUCTS.md         ← Product Requirements Document
└── 📋 DESIGN_SYSTEM.md    ← Panduan sistem desain visual
```

---

## 🚀 Cara Menjalankan Proyek

Tidak perlu instalasi apapun! Ikuti langkah-langkah sederhana berikut:

### Langkah 1 — Unduh / Siapkan Folder

Pastikan semua file berada dalam satu folder bernama `fun-english-kids/`.

```
fun-english-kids/
├── login.html
├── index.html
├── belajar.html
├── admin.html
├── style.css
└── script.js
```

### Langkah 2 — Buka di Browser

**Cara Tercepat:**
1. Buka folder `fun-english-kids/` di File Explorer (Windows)
2. Klik dua kali pada file **`login.html`**
3. File akan terbuka otomatis di browser default Anda

**Atau via klik kanan:**
1. Klik kanan pada `login.html`
2. Pilih **"Open with"** → pilih **Google Chrome** atau **Microsoft Edge**

### Langkah 3 — Mulai Gunakan Aplikasi

| Tujuan | Cara |
|---|---|
| **Masuk sebagai Anak** | Isi nama panggilan → pilih emoji avatar → klik **Masuk** |
| **Masuk sebagai Guru** | Klik tab "Guru" → masukkan PIN: **`1234`** → klik **Masuk Admin** |
| **Keluar / Logout** | Klik tombol **Keluar** di pojok kanan navbar |

> ⚠️ **Penting tentang Fitur Suara:** Jika tombol 🔊 tidak berbunyi saat pertama dibuka,
> klik sekali di mana saja di halaman terlebih dahulu, lalu coba lagi. Ini adalah perilaku
> normal browser yang memerlukan interaksi pengguna sebelum memainkan suara.

---

## 🌐 Kompatibilitas Browser

| Browser | Status | Catatan |
|---|---|---|
| ✅ Google Chrome | **Direkomendasikan** | Semua fitur berjalan sempurna |
| ✅ Microsoft Edge | Didukung penuh | Semua fitur berjalan sempurna |
| ⚠️ Mozilla Firefox | Didukung sebagian | Suara mungkin berbeda tergantung OS |
| ✅ Safari (Mac) | Didukung penuh | Semua fitur berjalan sempurna |

---

## 📚 Dokumentasi Tambahan

| File | Isi |
|---|---|
| [AGENTS.md](AGENTS.md) | Aturan ketat untuk AI Agent saat menulis kode proyek ini |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Arsitektur sistem, diagram alur navigasi, autentikasi, dan Web Speech API |
| [PRODUCTS.md](PRODUCTS.md) | PRD lengkap: profil pengguna, spesifikasi fitur, dan komponen Bootstrap |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Palet warna, tipografi, aturan sudut, gaya tombol, dan lingkaran warna |

---

## 🎓 Informasi Akademik

| Atribut | Detail |
|---|---|
| **Mata Kuliah** | Desain Web |
| **Semester** | 1 (Satu) |
| **Jenis Tugas** | Tugas Akhir Semester (UAS) |
| **Fokus Penilaian** | Tampilan antarmuka, tata letak responsif, interaksi client-side |

---

## 💡 Tips untuk Presentasi

1. **Buka di Chrome** untuk pengalaman terbaik, terutama fitur suara
2. **Zoom browser 90–100%** agar semua elemen terlihat proporsional
3. **Demonstrasikan alur lengkap:** Login Anak → Dashboard → Belajar → Kuis → Dapat Bintang → Logout
4. **Tunjukkan fitur suara** saat mendemonstrasikan modul belajar
5. **Login sebagai Admin** untuk menunjukkan fitur manajemen guru

---

<div align="center">

Dibuat dengan ❤️ untuk pembelajaran bahasa Inggris yang menyenangkan

**Fun English Kids** — *Learn, Play, and Grow!* 🌟

</div>
