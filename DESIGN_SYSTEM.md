# DESIGN_SYSTEM.md — Panduan Sistem Desain Visual Fun English Kids

> Dokumen ini adalah panduan visual resmi proyek. Semua keputusan desain — warna,
> tipografi, sudut kartu, tombol, dan komponen — harus merujuk ke dokumen ini
> agar tampilan aplikasi tetap konsisten dan ramah anak.

---

## 1. Filosofi Desain

**"Ceria, Jelas, dan Aman untuk Mata Anak"**

| Prinsip | Penerapan |
|---|---|
| **Ceria** | Warna pastel lembut yang tidak terlalu mencolok namun tetap menyenangkan |
| **Jelas** | Tombol besar, teks kontras, ikon yang mudah dikenali |
| **Ramah** | Sudut tumpul di mana-mana, tidak ada elemen tajam atau kaku |
| **Fokus** | Tidak ada dekorasi berlebihan yang mengalihkan perhatian anak |

---

## 2. Palet Warna

### 2.1 Warna Latar & Dasar

| Nama | Hex | Contoh | Digunakan Untuk |
|---|---|---|---|
| Biru Langit Lembut | `#eef8ff` | 🟦 | Latar belakang utama seluruh halaman (`body`) |
| Putih Bersih | `#ffffff` | ⬜ | Latar dalam kartu dan modal |
| Teks Gelap | `#2c3e50` | 🟫 | Semua teks utama (judul, label, paragraf) |
| Teks Abu | `#7f8c8d` | 🩶 | Teks sekunder, placeholder, keterangan kecil |

```css
/* === WARNA DASAR === */
body {
  background-color: #eef8ff; /* Biru langit lembut */
  color: #2c3e50;             /* Teks gelap nyaman dibaca */
}
```

### 2.2 Warna Kartu (Pastel per Modul/Halaman)

| Nama | Hex | Contoh | Digunakan Untuk |
|---|---|---|---|
| Kuning Lembut | `#fff8e7` | 🟡 | Kartu modul **Spelling** / kartu profil |
| Hijau Mint | `#e8f8f5` | 🟢 | Kartu modul **Word** / kartu statistik |
| Merah Muda | `#fceef5` | 🩷 | Kartu modul **Color** |
| Lavender Lembut | `#f0eeff` | 🟣 | Kartu modul **Count** |
| Biru Muda | `#eef8ff` | 🔵 | Kartu alternatif / latar |

```css
/* === WARNA KARTU MATERI === */
.kartu-spelling { background-color: #fff8e7; }
.kartu-word     { background-color: #e8f8f5; }
.kartu-color    { background-color: #fceef5; }
.kartu-count    { background-color: #f0eeff; }
```

### 2.3 Warna Aksen & Interaktif

| Nama | Hex | Contoh | Digunakan Untuk |
|---|---|---|---|
| Kuning Bintang | `#f39c12` | ⭐ | Ikon bintang, badge, progress bar |
| Hijau Sukses | `#27ae60` | ✅ | Tombol Play, konfirmasi benar |
| Merah Peringatan | `#e74c3c` | ❌ | Tombol hapus, pesan salah |
| Biru Informasi | `#3498db` | ℹ️ | Tombol suara, link |
| Ungu Brand | `#9b59b6` | 💜 | Navbar, elemen brand utama |

---

## 3. Tipografi

### 3.1 Font Family

```css
/* Gunakan font system default yang aman dan terbaca */
body {
  font-family: 'Segoe UI', 'Arial Rounded MT Bold', Arial, sans-serif;
}
```

> **Alasan:** Font sistem tidak memerlukan CDN tambahan dan sudah diinstal di Windows.
> Jika ingin font lebih ceria, boleh tambahkan Google Fonts `Nunito` via `<link>` di `<head>`.

```html
<!-- Opsional: Google Fonts Nunito (lebih ramah anak) -->
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
```

```css
/* Jika menggunakan Nunito */
body { font-family: 'Nunito', sans-serif; }
```

### 3.2 Skala Ukuran Teks

| Elemen | Ukuran | Font Weight | Contoh Penggunaan |
|---|---|---|---|
| Judul Halaman (H1) | `2rem` (32px) | `800` | "Fun English Kids" di navbar |
| Judul Kartu (H2/H3) | `1.5rem` (24px) | `700` | Nama modul belajar |
| Sub-judul (H4/H5) | `1.25rem` (20px) | `600` | Judul dalam kartu |
| Teks Normal | `1rem` (16px) | `400` | Konten, deskripsi |
| Teks Kecil / Keterangan | `0.875rem` (14px) | `400` | Label form, keterangan |
| Angka Besar (Modul Count) | `3rem` (48px) | `800` | Angka 1–10 |
| Emoji Avatar | `3rem–4rem` | — | Avatar pilihan anak |

---

## 4. Border Radius — Sudut Tumpul

Seluruh elemen kartu menggunakan sudut tumpul untuk kesan ramah dan aman.

```css
/* === ATURAN SUDUT TUMPUL === */

/* Kartu utama (semua jenis kartu) */
.card {
  border-radius: 20px !important;
}

/* Tombol utama */
.btn-main {
  border-radius: 50px; /* pill shape */
}

/* Input form */
.form-control {
  border-radius: 12px;
}

/* Avatar lingkaran */
.avatar-bulat {
  border-radius: 50%;
  width: 80px;
  height: 80px;
  object-fit: cover;
}

/* Lingkaran warna (modul Color) */
.bulir-warna {
  border-radius: 50%;
  width: 70px;
  height: 70px;
  display: inline-block;
}
```

### Ringkasan Aturan

| Elemen | `border-radius` |
|---|---|
| Semua kartu (`.card`) | `20px` |
| Tombol utama | `50px` (pill) |
| Input form | `12px` |
| Modal | `20px` |
| Avatar | `50%` (lingkaran penuh) |
| Lingkaran warna | `50%` (lingkaran penuh) |
| Badge | `50px` (Bootstrap default) |

---

## 5. Gaya Tombol Bergaya Game

Tombol dalam proyek ini dirancang agar terasa seperti tombol game — besar, berwarna, dan merespons klik.

### 5.1 Tombol Play (Navigasi ke Belajar)

```css
/* === TOMBOL PLAY — Bergaya game === */
.btn-play {
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 50px;       /* Pill shape */
  padding: 10px 24px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 0 #1a8a47; /* Efek tombol tebal ke bawah */
  transition: transform 0.1s, box-shadow 0.1s;
}

.btn-play:hover {
  transform: translateY(-2px);     /* Naik sedikit saat hover */
  box-shadow: 0 6px 0 #1a8a47;    /* Shadow makin dalam */
}

.btn-play:active {
  transform: translateY(2px);      /* Turun saat diklik */
  box-shadow: 0 2px 0 #1a8a47;    /* Shadow mengecil */
}
```

### 5.2 Tombol Suara 🔊

```css
/* === TOMBOL SUARA === */
.btn-suara {
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 50%;       /* Lingkaran penuh */
  width: 42px;
  height: 42px;
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 0 #1f6fa8;
  transition: transform 0.1s, box-shadow 0.1s;
  cursor: pointer;
}

.btn-suara:active {
  transform: scale(0.92);
  box-shadow: 0 1px 0 #1f6fa8;
}
```

### 5.3 Tombol Jawaban Kuis

```css
/* === TOMBOL JAWABAN KUIS === */
.btn-jawaban {
  background-color: white;
  border: 3px solid #3498db;
  color: #2c3e50;
  border-radius: 15px;
  padding: 12px 20px;
  font-size: 1rem;
  font-weight: 600;
  width: 100%;
  margin-bottom: 10px;
  transition: background-color 0.2s, color 0.2s;
}

.btn-jawaban:hover {
  background-color: #3498db;
  color: white;
}

.btn-jawaban.benar {
  background-color: #27ae60;
  border-color: #27ae60;
  color: white;
}

.btn-jawaban.salah {
  background-color: #e74c3c;
  border-color: #e74c3c;
  color: white;
}
```

---

## 6. Lingkaran Warna — Modul Color

Komponen khusus untuk modul Color menggunakan lingkaran warna solid.

### 6.1 Spesifikasi Ukuran

```css
/* === LINGKARAN WARNA MODUL COLOR === */
.bulir-warna {
  display: inline-block;
  border-radius: 50%;       /* Lingkaran sempurna */
  width: 70px;              /* Lebar lingkaran */
  height: 70px;             /* Tinggi lingkaran */
  box-shadow: 0 4px 8px rgba(0,0,0,0.15); /* Bayangan lembut */
  cursor: pointer;
  transition: transform 0.2s ease;
}

.bulir-warna:hover {
  transform: scale(1.1);    /* Membesar sedikit saat hover */
}
```

### 6.2 Daftar Warna & Kode Hex

#### Warna Primer (dengan tombol suara)

| Nama Inggris | Nama Indonesia | Hex | Tampilan |
|---|---|---|---|
| Red | Merah | `#e74c3c` | 🔴 |
| Blue | Biru | `#3498db` | 🔵 |
| Yellow | Kuning | `#f1c40f` | 🟡 |

#### Warna Sekunder (tanpa tombol suara)

| Nama Inggris | Nama Indonesia | Hex | Tampilan |
|---|---|---|---|
| Green | Hijau | `#2ecc71` | 🟢 |
| Orange | Oranye | `#e67e22` | 🟠 |
| Purple | Ungu | `#9b59b6` | 🟣 |

```css
/* === CLASS WARNA SPESIFIK === */
.warna-red    { background-color: #e74c3c; }
.warna-blue   { background-color: #3498db; }
.warna-yellow { background-color: #f1c40f; }
.warna-green  { background-color: #2ecc71; }
.warna-orange { background-color: #e67e22; }
.warna-purple { background-color: #9b59b6; }
```

---

## 7. Kartu Avatar (Pemilih Emoji)

```css
/* === GRID PEMILIH AVATAR === */
.grid-avatar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.pilihan-avatar {
  font-size: 2.5rem;         /* Emoji besar */
  width: 60px;
  height: 60px;
  border-radius: 50%;        /* Lingkaran */
  border: 3px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s, transform 0.2s;
  background-color: white;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

/* Saat avatar dipilih */
.pilihan-avatar.terpilih {
  border-color: #f39c12;     /* Border kuning emas saat dipilih */
  transform: scale(1.15);    /* Sedikit membesar */
  background-color: #fff8e7; /* Latar kuning lembut */
}
```

---

## 8. Animasi & Transisi

Semua animasi dibuat ringan untuk tidak membebani performa.

```css
/* === ANIMASI GLOBAL === */

/* Kartu naik saat hover */
.card:hover {
  transform: translateY(-4px);
  transition: transform 0.25s ease;
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}

/* Progress bar animasi pengisian */
.progress-bar {
  transition: width 0.6s ease-in-out;
}

/* Efek muncul halaman (fade in) */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.4s ease-out;
}
```

---

## 9. Ringkasan Cepat Design Token

```css
:root {
  /* Warna Latar */
  --bg-utama: #eef8ff;
  --bg-kartu-spelling: #fff8e7;
  --bg-kartu-word: #e8f8f5;
  --bg-kartu-color: #fceef5;
  --bg-kartu-count: #f0eeff;

  /* Warna Teks */
  --teks-gelap: #2c3e50;
  --teks-abu: #7f8c8d;

  /* Warna Aksen */
  --aksen-bintang: #f39c12;
  --aksen-sukses: #27ae60;
  --aksen-bahaya: #e74c3c;
  --aksen-info: #3498db;
  --aksen-brand: #9b59b6;

  /* Sudut */
  --radius-kartu: 20px;
  --radius-tombol: 50px;
  --radius-input: 12px;
}
```

> **Catatan:** Jika memilih menggunakan CSS Variables di atas, pastikan semua browser
> target mendukungnya (semua browser modern ✅). Jika tidak yakin, gunakan nilai hex langsung.

---

*Dokumen ini adalah sumber kebenaran tunggal (single source of truth) untuk semua keputusan visual proyek.*
