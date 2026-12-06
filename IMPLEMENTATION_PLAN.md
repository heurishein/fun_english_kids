# 🗓️ Implementation Plan — Fun English Kids

> **Proyek:** Fun English Kids | **Mata Kuliah:** Desain Web Semester 1
> **Total Durasi:** 4 Sprint × ~2 hari kerja = **±8 hari pengerjaan**
> **Stack:** HTML5 · CSS3 · Bootstrap 5 (CDN) · Vanilla JS (ES6) · Web Speech API

---

## Peta Sprint

```
Sprint 1          Sprint 2          Sprint 3          Sprint 4
(Fondasi)         (Dashboard Anak)  (Belajar & Kuis)  (Admin & Polish)
──────────────────────────────────────────────────────────────────────
Day 1–2           Day 3–4           Day 5–6           Day 7–8
login.html        index.html        belajar.html      admin.html
style.css (base)  style.css (cards) style.css (game)  Bug fix & final
script.js (auth)  script.js (skor)  script.js (audio) Presentasi
```

---

## Sprint 1 — Fondasi & Autentikasi
> **Durasi:** Hari 1–2 | **Goal:** Proyek bisa dibuka di browser, login berfungsi penuh

### Deliverables

| # | Task | File | Prioritas |
|---|---|---|---|
| 1.1 | Buat struktur folder proyek & 6 file kosong | Semua file | 🔴 Wajib |
| 1.2 | Setup CDN Bootstrap 5 & Bootstrap Icons di semua HTML | Semua `.html` | 🔴 Wajib |
| 1.3 | Buat `login.html` — kerangka 2 tab (Anak & Guru) | `login.html` | 🔴 Wajib |
| 1.4 | Buat form Tab Anak: input nama + grid pilih emoji avatar (min. 6) | `login.html` | 🔴 Wajib |
| 1.5 | Buat form Tab Guru: input PIN tersembunyi + tombol Masuk Admin | `login.html` | 🔴 Wajib |
| 1.6 | Tulis CSS base di `style.css`: warna latar `#eef8ff`, font global, reset | `style.css` | 🔴 Wajib |
| 1.7 | Tulis JS login Anak: validasi → simpan `sessionStorage` → redirect `index.html` | `script.js` | 🔴 Wajib |
| 1.8 | Tulis JS login Admin: validasi PIN `1234` → simpan `sessionStorage` → redirect `admin.html` | `script.js` | 🔴 Wajib |
| 1.9 | Implementasi highlight avatar terpilih (border kuning emas) | `script.js` + `style.css` | 🟡 Penting |
| 1.10 | Tampilkan pesan error jika validasi gagal (nama kosong / PIN salah) | `login.html` + `script.js` | 🟡 Penting |
| 1.11 | Implementasi Route Guard (`cekSesi()`) — pasang di semua halaman kecuali login | `script.js` | 🔴 Wajib |

### Kriteria Selesai Sprint 1 ✅
- [ ] File dapat dibuka via `file:///` tanpa error di console
- [ ] Tab Anak & tab Guru berfungsi dan bisa berpindah
- [ ] Login anak berhasil menyimpan `namaAnak` dan `avatarAnak` ke `sessionStorage`
- [ ] Login admin berhasil menyimpan `roleAdmin` ke `sessionStorage`
- [ ] PIN salah menampilkan pesan error
- [ ] Redirect ke halaman yang benar setelah login berhasil
- [ ] Membuka `index.html` langsung (tanpa login) di-redirect ke `login.html`

---

## Sprint 2 — Dashboard Anak & Navigasi
> **Durasi:** Hari 3–4 | **Goal:** Dashboard anak tampil lengkap dengan data dinamis dari sesi

### Deliverables

| # | Task | File | Prioritas |
|---|---|---|---|
| 2.1 | Buat `index.html` — Navbar dengan logo + nama app + tombol Logout | `index.html` | 🔴 Wajib |
| 2.2 | Buat Kartu Profil: slot emoji avatar + slot nama anak (diisi JS) | `index.html` | 🔴 Wajib |
| 2.3 | Tambahkan badge "⭐ Star Explorer" ke kartu profil | `index.html` | 🟡 Penting |
| 2.4 | Buat Kartu Skor Bintang dengan angka skor dinamis | `index.html` | 🔴 Wajib |
| 2.5 | Buat Bootstrap Progress Bar skor menuju target 25 ⭐ | `index.html` | 🔴 Wajib |
| 2.6 | Buat 4 Kartu Materi (Spelling, Word, Color, Count) dalam grid 2 kolom | `index.html` | 🔴 Wajib |
| 2.7 | Tambahkan tombol "▶ Play!" di tiap kartu → link ke `belajar.html` | `index.html` | 🔴 Wajib |
| 2.8 | CSS kartu materi: warna pastel berbeda tiap kartu + `border-radius: 20px` | `style.css` | 🔴 Wajib |
| 2.9 | CSS hover kartu: efek naik + shadow lebih dalam | `style.css` | 🟢 Bonus |
| 2.10 | JS render dinamis: tampilkan nama & avatar dari `sessionStorage` ke DOM | `script.js` | 🔴 Wajib |
| 2.11 | JS render skor: ambil `skorBintang` dari `sessionStorage` → update angka & progress bar | `script.js` | 🔴 Wajib |
| 2.12 | JS fungsi Logout: `sessionStorage.clear()` + redirect `login.html` | `script.js` | 🔴 Wajib |

### Kriteria Selesai Sprint 2 ✅
- [ ] Nama anak dan emoji tampil dinamis sesuai data login
- [ ] Skor bintang tampil (awalnya 0) dan progress bar bergerak sesuai skor
- [ ] 4 kartu materi tampil dengan warna pastel masing-masing
- [ ] Tombol Play berhasil mengarahkan ke `belajar.html`
- [ ] Tombol Logout membersihkan sesi dan kembali ke `login.html`
- [ ] Halaman terlihat rapi di lebar layar 1366px ke atas

---

## Sprint 3 — Ruang Belajar, Suara & Mini-Kuis
> **Durasi:** Hari 5–6 | **Goal:** Semua modul belajar berjalan lengkap dengan suara dan kuis berhadiah

### Deliverables

| # | Task | File | Prioritas |
|---|---|---|---|
| 3.1 | Buat `belajar.html` — kerangka tab navigasi 4 modul (Pills style) | `belajar.html` | 🔴 Wajib |
| 3.2 | **Modul Spelling:** Baris abjad A–Z (font besar, warna-warni) | `belajar.html` | 🔴 Wajib |
| 3.3 | **Modul Spelling:** 2 kata latihan `HI` dan `CAT` dengan huruf besar + tombol 🔊 | `belajar.html` | 🔴 Wajib |
| 3.4 | **Modul Word:** 2 kartu emoji bergambar `Eat 🍎` dan `Run 🏃` + teks + tombol 🔊 | `belajar.html` | 🔴 Wajib |
| 3.5 | **Modul Color:** 3 lingkaran warna primer (Red, Blue, Yellow) + tombol 🔊 | `belajar.html` | 🔴 Wajib |
| 3.6 | **Modul Color:** 3 lingkaran warna sekunder (Green, Orange, Purple) tanpa tombol suara | `belajar.html` | 🔴 Wajib |
| 3.7 | **Modul Count:** Grid angka 1–10 dengan nama Inggrisnya + tombol 🔊 tiap angka | `belajar.html` | 🔴 Wajib |
| 3.8 | **Mini-Kuis:** Minimal 1 soal pilihan ganda dengan 3–4 opsi jawaban | `belajar.html` | 🔴 Wajib |
| 3.9 | **Modal Selamat:** Bootstrap Modal muncul saat jawaban benar, tampilkan bintang ⭐ | `belajar.html` | 🔴 Wajib |
| 3.10 | **Pesan Salah:** Alert merah muncul jika jawaban salah, boleh coba lagi | `belajar.html` | 🟡 Penting |
| 3.11 | CSS `.bulir-warna`: lingkaran 70×70px, `border-radius: 50%`, shadow lembut | `style.css` | 🔴 Wajib |
| 3.12 | CSS `.btn-suara`: tombol bulat biru, shadow game-style, efek klik | `style.css` | 🔴 Wajib |
| 3.13 | JS `ucapkanKata(kata)`: Web Speech API, `lang='en-US'`, `rate=0.9` | `script.js` | 🔴 Wajib |
| 3.14 | JS `cekJawaban(pilihan)`: validasi jawaban, tampilkan modal/alert | `script.js` | 🔴 Wajib |
| 3.15 | JS `tambahSkor(poin)`: update `sessionStorage` + render ulang skor di halaman | `script.js` | 🔴 Wajib |
| 3.16 | Tombol Kembali ke Dashboard di navbar/header | `belajar.html` | 🟡 Penting |

### Kriteria Selesai Sprint 3 ✅
- [ ] 4 tab modul dapat berpindah dengan klik
- [ ] Tombol 🔊 membunyikan kata bahasa Inggris dengan aksen en-US
- [ ] 6 lingkaran warna tampil dengan warna yang tepat sesuai nama
- [ ] Angka 1–10 tampil lengkap dengan nama Inggrisnya
- [ ] Kuis: jawaban benar → Modal muncul + skor bertambah +5 di `sessionStorage`
- [ ] Kuis: jawaban salah → Alert merah muncul
- [ ] Skor di `index.html` berubah setelah kembali dari `belajar.html`

---

## Sprint 4 — Dashboard Admin, Polesan & Finalisasi
> **Durasi:** Hari 7–8 | **Goal:** Halaman admin selesai, semua halaman dipoles, siap presentasi

### Deliverables

| # | Task | File | Prioritas |
|---|---|---|---|
| 4.1 | Buat `admin.html` — Navbar "Pojok Guru 👩‍🏫" + tombol Keluar | `admin.html` | 🔴 Wajib |
| 4.2 | 3 Kartu Statistik statis: Total Modul (4), Total Kosakata (12+), Siswa Aktif (1) | `admin.html` | 🔴 Wajib |
| 4.3 | Form tambah kosakata: input "Kata Inggris" + input "Arti Indonesia" + tombol Tambah | `admin.html` | 🔴 Wajib |
| 4.4 | Tabel kosakata: kolom No, Kata Inggris, Arti, Aksi (Tes Suara + Hapus) | `admin.html` | 🔴 Wajib |
| 4.5 | JS tambah baris tabel dari form input (manipulasi DOM) | `script.js` | 🔴 Wajib |
| 4.6 | JS tombol Tes Suara di tabel: panggil `ucapkanKata()` untuk kata di baris itu | `script.js` | 🔴 Wajib |
| 4.7 | JS tombol Hapus di tabel: hapus baris dari DOM | `script.js` | 🔴 Wajib |
| 4.8 | Tabel Rekap Bintang Siswa (statis): nama siswa + badge warna perolehan bintang | `admin.html` | 🟡 Penting |
| 4.9 | **Polish:** Pastikan `border-radius: 20px` konsisten di semua kartu | `style.css` | 🔴 Wajib |
| 4.10 | **Polish:** Pastikan warna pastel konsisten antar halaman | `style.css` | 🔴 Wajib |
| 4.11 | **Polish:** Tambahkan komentar bahasa Indonesia di semua blok HTML & JS | Semua file | 🔴 Wajib |
| 4.12 | **Testing:** Uji alur lengkap login → belajar → kuis → skor bertambah → logout | Semua file | 🔴 Wajib |
| 4.13 | **Testing:** Buka tiap halaman langsung (tanpa login) → pastikan redirect jalan | Semua file | 🔴 Wajib |
| 4.14 | **Testing:** Uji fitur suara di Chrome & Edge | Semua file | 🔴 Wajib |
| 4.15 | **Docs:** Pastikan semua 5 file `.md` sudah lengkap dan terkini | `*.md` | 🟡 Penting |

### Kriteria Selesai Sprint 4 ✅
- [ ] Halaman admin tampil lengkap dan bisa diakses via PIN
- [ ] Form tambah kosakata berfungsi (baris muncul di tabel)
- [ ] Tombol Tes Suara berbunyi; tombol Hapus menghapus baris
- [ ] Semua komentar kode sudah dalam bahasa Indonesia
- [ ] Tidak ada error merah di console saat halaman dimuat
- [ ] Alur demo presentasi berjalan mulus dari awal ke akhir

---

## Ringkasan Beban Kerja

| Sprint | File Utama | Jumlah Task | Est. Waktu |
|---|---|---|---|
| Sprint 1 | `login.html`, `style.css` (base), `script.js` (auth) | 11 task | ±4–5 jam |
| Sprint 2 | `index.html`, `style.css` (cards), `script.js` (skor) | 12 task | ±4–5 jam |
| Sprint 3 | `belajar.html`, `style.css` (game), `script.js` (audio) | 16 task | ±6–7 jam |
| Sprint 4 | `admin.html`, polish semua file, testing | 15 task | ±5–6 jam |
| **Total** | **6 file utama** | **54 task** | **±19–23 jam** |

---

## Prioritas Task

| Label | Arti |
|---|---|
| 🔴 **Wajib** | Harus selesai — ini adalah fitur inti yang dinilai |
| 🟡 **Penting** | Sangat disarankan — meningkatkan nilai presentasi |
| 🟢 **Bonus** | Dikerjakan jika waktu masih ada — efek visual tambahan |

---

> 💡 **Saran:** Kerjakan satu sprint hingga semua kriteria selesai sebelum lanjut ke sprint
> berikutnya. Jangan loncat ke Sprint 3 sebelum login di Sprint 1 berfungsi — karena
> `sessionStorage` yang dibuat di Sprint 1 digunakan oleh semua sprint selanjutnya.
