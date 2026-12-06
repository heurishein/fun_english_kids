# ARCHITECTURE.md — Arsitektur Proyek Fun English Kids

> Dokumen ini menjelaskan struktur folder, pembagian tanggung jawab tiap file,
> diagram alur navigasi, simulasi autentikasi berbasis `sessionStorage`, dan
> alur kerja Web Speech API.

---

## 1. Struktur Folder

```
fun-english-kids/
│
├── login.html          ← Halaman gerbang masuk (tidak perlu sesi)
├── index.html          ← Dashboard utama anak (butuh sesi)
├── belajar.html        ← Ruang belajar & mini-game (butuh sesi)
├── admin.html          ← Dashboard guru/admin (butuh sesi PIN)
│
├── style.css           ← Semua gaya visual / tema pastel
├── script.js           ← Semua logika JavaScript
│
├── README.md           ← Panduan utama repositori
├── AGENTS.md           ← Aturan AI Agent
├── ARCHITECTURE.md     ← Dokumen ini
├── PRODUCTS.md         ← Product Requirements Document
└── DESIGN_SYSTEM.md    ← Panduan sistem desain visual
```

> **Catatan:** Tidak ada subfolder `assets/`, `api/`, `node_modules/`, atau `dist/`.
> Semua resource eksternal (Bootstrap, Bootstrap Icons) dimuat via CDN langsung di `<head>` HTML.

---

## 2. Pembagian Tanggung Jawab File

### 2.1 File HTML — Struktur & Konten

Setiap file HTML bertanggung jawab penuh atas **struktur halaman** masing-masing.
Tidak ada server-side rendering; semua adalah halaman statis murni.

| File | Tanggung Jawab |
|---|---|
| `login.html` | Formulir login dua tab (Anak & Admin), tidak memuat `cekSesi()` |
| `index.html` | Dashboard anak: profil, skor bintang, kartu materi |
| `belajar.html` | 4 modul belajar interaktif + mini-kuis + modal selamat |
| `admin.html` | Statistik statis, form kosakata, tabel rekap bintang siswa |

Setiap file HTML (kecuali `login.html`) menyertakan di bagian `<head>`:
```html
<!-- Bootstrap CSS via CDN -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
<!-- Bootstrap Icons via CDN -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
<!-- Gaya kustom proyek -->
<link rel="stylesheet" href="style.css">
```

Dan sebelum `</body>`:
```html
<!-- Bootstrap JS Bundle via CDN -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<!-- Logika kustom proyek -->
<script src="script.js"></script>
```

---

### 2.2 `style.css` — Visual & Tema

Bertanggung jawab atas **semua keputusan visual** yang tidak tercakup Bootstrap default:

```
style.css
  ├── Reset & Base          → font global, warna latar biru langit lembut (#eef8ff)
  ├── Navbar                → gaya navbar dengan warna brand
  ├── Kartu (Cards)         → border-radius 20px, warna pastel per jenis
  ├── Avatar                → lingkaran presisi (border-radius: 50%)
  ├── Tombol Suara          → .btn-suara dengan gaya game (rounded-pill)
  ├── Lingkaran Warna       → .bulir-warna untuk modul Color
  ├── Progress Bar          → override warna Bootstrap progress
  └── Animasi Ringan        → hover scale, transisi tombol
```

**Prinsip:** Semua override Bootstrap ditulis di `style.css`, bukan di atribut `style=""` HTML.

---

### 2.3 `script.js` — Logika & Interaksi

Bertanggung jawab atas **semua perilaku dinamis** halaman:

```
script.js
  ├── Route Guard           → cekSesi() dipanggil di awal setiap halaman
  ├── Manajemen Sesi        → baca/tulis sessionStorage
  ├── Render Dinamis        → tampilkan nama & avatar dari sesi ke DOM
  ├── Fitur Suara           → ucapkanKata() via Web Speech API
  ├── Skor Bintang          → tambahSkor(), updateProgressBar()
  ├── Mini-Kuis             → cekJawaban(), tampilModal()
  └── Admin DOM             → tambahKosakata(), hapusKosakata()
```

---

## 3. Diagram Alur Navigasi

```
                    ┌─────────────────┐
                    │   login.html    │  ← Titik masuk utama
                    │  (Tanpa sesi)   │
                    └────────┬────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
      [Tab: Anak]                   [Tab: Guru/Admin]
    Input Nama + Emoji             Input PIN = "1234"
              │                             │
              ▼                             ▼
   sessionStorage.setItem()      sessionStorage.setItem()
   namaAnak, avatarAnak          roleAdmin = 'true'
   skorBintang = '0'
              │                             │
              ▼                             ▼
        index.html                    admin.html
     (Dashboard Anak)             (Dashboard Guru)
              │
              ▼
        belajar.html
     (Ruang Belajar)
              │
              └──────────────────────────────► index.html
                        (Tombol Kembali)
```

**Logout:** Tombol logout memanggil `sessionStorage.clear()` lalu `redirect` ke `login.html`.

---

## 4. Simulasi Autentikasi — Route Guard

Karena tidak ada server, autentikasi disimulasikan menggunakan `sessionStorage`.

### 4.1 Alur Login Anak

```
Pengguna mengisi nama + memilih emoji
            │
            ▼
      [Klik Masuk]
            │
            ▼
  sessionStorage.setItem('namaAnak', nama)
  sessionStorage.setItem('avatarAnak', emoji)
  sessionStorage.setItem('skorBintang', '0')
            │
            ▼
  window.location.href = 'index.html'
```

### 4.2 Alur Login Admin

```
Pengguna mengisi PIN
            │
            ▼
      [Klik Masuk Admin]
            │
   if (PIN === '1234')
     ├── YA  → sessionStorage.setItem('roleAdmin', 'true')
     │         window.location.href = 'admin.html'
     └── TIDAK → tampilkan pesan error di halaman
```

### 4.3 Route Guard di Setiap Halaman

```javascript
// Dijalankan di paling atas script.js, setiap halaman terproteksi
function cekSesi() {
  const halaman = window.location.pathname;

  // Cek halaman anak
  if (halaman.includes('index') || halaman.includes('belajar')) {
    if (!sessionStorage.getItem('namaAnak')) {
      window.location.href = 'login.html'; // Usir jika belum login
    }
  }

  // Cek halaman admin
  if (halaman.includes('admin')) {
    if (sessionStorage.getItem('roleAdmin') !== 'true') {
      window.location.href = 'login.html'; // Usir jika bukan admin
    }
  }
}
```

### 4.4 Diagram Alur Route Guard

```
Pengguna membuka index.html / belajar.html / admin.html
                      │
                      ▼
           cekSesi() dipanggil
                      │
         ┌────────────┴────────────┐
         │                         │
   Sesi ADA ✅               Sesi TIDAK ADA ❌
   (namaAnak / roleAdmin)
         │                         │
         ▼                         ▼
   Halaman dimuat normal    Redirect → login.html
```

---

## 5. Alur Kerja Web Speech API

### 5.1 Diagram Alur Suara

```
Pengguna klik tombol 🔊 pada modul
              │
              ▼
   ucapkanKata('cat') dipanggil
              │
              ▼
   new SpeechSynthesisUtterance('cat')
              │
              ▼
   .lang  = 'en-US'   ← Aksen bahasa Inggris Amerika
   .rate  = 0.9        ← Sedikit lambat agar jelas untuk anak
              │
              ▼
   window.speechSynthesis.speak(ucapan)
              │
              ▼
   Browser memproses & memainkan suara 🔊
   (Menggunakan TTS engine bawaan OS/browser)
```

### 5.2 Implementasi Fungsi

```javascript
// Fungsi utama pembaca kata bahasa Inggris
function ucapkanKata(kata) {
  // Hentikan suara sebelumnya jika masih berjalan
  window.speechSynthesis.cancel();

  // Buat objek ucapan baru
  const ucapan = new SpeechSynthesisUtterance(kata);
  ucapan.lang = 'en-US'; // Bahasa Inggris Amerika
  ucapan.rate = 0.9;      // Kecepatan 90% — lebih mudah didengar anak

  // Mainkan suara
  window.speechSynthesis.speak(ucapan);
}
```

### 5.3 Dukungan Browser

| Browser | Dukungan |
|---|---|
| Google Chrome | ✅ Penuh |
| Microsoft Edge | ✅ Penuh |
| Mozilla Firefox | ✅ Sebagian (tergantung OS) |
| Safari | ✅ Penuh |

> **Catatan untuk Presentasi:** Jika suara tidak berbunyi, coba reload halaman dan klik sekali
> di area manapun dulu sebelum menekan tombol suara (kebijakan autoplay browser).

---

## 6. Alur Data sessionStorage

```
┌──────────────┬────────────────────────┬──────────────────────────────┐
│ KEY          │ VALUE (Contoh)         │ Dibuat Di / Dipakai Di       │
├──────────────┼────────────────────────┼──────────────────────────────┤
│ namaAnak     │ "Budi"                 │ login.html → index, belajar  │
│ avatarAnak   │ "🦊"                   │ login.html → index, belajar  │
│ skorBintang  │ "15"                   │ login.html → belajar → index │
│ roleAdmin    │ "true"                 │ login.html → admin.html      │
└──────────────┴────────────────────────┴──────────────────────────────┘
```

Semua data terhapus otomatis saat tab browser ditutup — tidak ada data yang tertinggal.

---

*Arsitektur ini sengaja dibuat sesederhana mungkin untuk konteks tugas semester 1.*
