# Dokumentasi Teknis Fun English Kids

Panduan belajar dan bahan presentasi untuk Tugas Akhir Desain Web Semester 1.
Bacalah berurutan dari atas. Setiap bagian menjawab satu pertanyaan yang biasanya ditanyakan dosen.

---

## 1. Aplikasi ini apa?

Fun English Kids adalah website belajar bahasa Inggris untuk anak-anak.
Aplikasi dibuat dengan HTML, CSS, dan JavaScript murni, **tanpa server**.
Cukup klik dua kali file `login.html`, aplikasi langsung jalan di browser.

Yang bisa dilakukan:

- **Anak** masuk dengan nama panggilan dan memilih avatar hewan.
- Anak belajar di 4 modul: **Spelling** (abjad), **Word** (kata kerja), **Color** (warna), **Count** (angka 1–10).
- Setiap kata bisa **didengarkan** pengucapannya dengan menekan tombol speaker.
- Anak mengerjakan **mini-kuis**. Setiap jawaban benar memberi **+5 bintang**.
- **Guru** masuk dengan PIN untuk melihat statistik, menambah atau menghapus kosakata, dan melihat skor siswa.

### Teknologi yang dipakai

| Teknologi | Dipakai untuk | Kenapa dipilih |
| --- | --- | --- |
| HTML5 | Kerangka dan isi tiap halaman | Bahasa dasar semua halaman web |
| CSS3 (`style.css`) | Warna pastel, sudut tumpul, animasi | Mengatur tampilan terpisah dari isi |
| Bootstrap 5 (CDN) | Grid responsif, kartu, tab, modal | Tampilan rapi di HP dan laptop tanpa menulis CSS dari nol |
| Bootstrap Icons (CDN) | Semua ikon | Ikon siap pakai, cukup satu tag `<i>` |
| JavaScript ES6 (`script.js`) | Login, skor, kuis, tabel admin | Membuat halaman bisa merespons klik |
| Web Speech API | Membacakan kata bahasa Inggris | Sudah ada di browser, gratis, tanpa install |
| sessionStorage | Menyimpan nama, avatar, skor | Jalan lewat `file:///`, terhapus otomatis saat tab ditutup |

> **CDN** artinya file Bootstrap diambil dari internet lewat tag `<link>` dan `<script>`,
> jadi kita tidak perlu mengunduh atau menginstal apa pun. Konsekuensinya: **laptop harus terhubung internet**
> agar tampilan Bootstrap muncul.

---

## 2. Struktur file

```
fun-english-kids/
├── login.html      → Halaman masuk (Anak atau Guru)         — titik awal aplikasi
├── index.html      → Dashboard anak (profil, skor, 4 modul)
├── belajar.html    → Ruang belajar (4 modul + mini-kuis)
├── admin.html      → Pojok Guru (statistik, kosakata, rekap)
├── style.css       → Semua gaya tampilan kustom
├── script.js       → Semua logika JavaScript
└── *.md            → Dokumen pendukung (README, AGENTS, dll.)
```

Keempat halaman HTML memakai **satu file CSS** dan **satu file JS yang sama**.
Kelebihannya: warna dan fungsi cukup ditulis sekali, lalu dipakai di semua halaman.

### Alur perpindahan halaman

```
                    ┌──────────────┐
                    │  login.html  │
                    └──────┬───────┘
           Tab Anak        │        Tab Guru
     (nama + avatar)       │        (PIN 1234)
          ┌────────────────┴────────────────┐
          ▼                                 ▼
   ┌──────────────┐                  ┌──────────────┐
   │  index.html  │                  │  admin.html  │
   │  Dashboard   │                  │  Pojok Guru  │
   └──────┬───────┘                  └──────┬───────┘
          │ tombol "Play!"                  │
          ▼                                 │
   ┌──────────────┐                         │
   │ belajar.html │                         │
   │ ?modul=...   │                         │
   └──────┬───────┘                         │
          │ tombol "Dashboard"              │
          └──► kembali ke index.html        │
                                            │
   Tombol "Keluar" di index & admin ────────┴──► sessionStorage dihapus → login.html
```

Kalau seseorang membuka `index.html`, `belajar.html`, atau `admin.html` **tanpa login**,
JavaScript langsung mengembalikannya ke `login.html`. Mekanisme ini disebut **Route Guard** (lihat bagian 5.1).

---

## 3. Penjelasan tiap halaman (HTML)

Semua halaman punya pola yang sama:

```html
<head>
  <!-- 1. Bootstrap CSS  2. Bootstrap Icons  3. style.css milik kita -->
</head>
<body>
  <!-- Isi halaman -->

  <!-- Di paling bawah: 1. Bootstrap JS  2. script.js milik kita -->
</body>
```

> **Kenapa `<script>` ditaruh di bawah?** Supaya semua elemen HTML sudah dibuat dulu
> sebelum JavaScript mencoba mengaksesnya dengan `document.getElementById`.

### 3.1 `login.html`, halaman masuk

| Bagian | Komponen Bootstrap | Catatan |
| --- | --- | --- |
| Judul aplikasi | Teks biasa | Ikon bintang + nama aplikasi |
| Tab "Anak" dan "Guru" | `nav-tabs` | Pindah tab tanpa pindah halaman |
| Input nama | `form-control` | `maxlength="20"` membatasi panjang nama |
| Pilihan avatar | `span.pilihan-avatar` (class kustom) | 8 emoji hewan, diklik memanggil `pilihAvatar(this)` |
| Pesan error | `alert alert-danger d-none` | `d-none` = tersembunyi, dimunculkan JS saat ada kesalahan |
| Input PIN | `input type="password"` | Isinya tampil sebagai titik-titik |

### 3.2 `index.html`, dashboard anak

- **Navbar ungu** berisi nama aplikasi dan tombol Keluar.
- **Kartu profil** menampilkan avatar dan nama. Isinya kosong di HTML, lalu diisi JavaScript dari sessionStorage.
- **Kartu skor** berisi angka bintang dan *progress bar* menuju target 25 bintang.
- **4 kartu materi** memakai grid `row-cols-2 row-cols-md-4`:
  2 kolom di HP, 4 kolom di laptop.

Tombol "Play!" adalah link dengan **parameter URL**, contohnya:

```html
<a href="belajar.html?modul=color">Play!</a>
```

Bagian `?modul=color` dibaca oleh JavaScript di halaman belajar supaya tab Color langsung terbuka.

### 3.3 `belajar.html`, ruang belajar

Halaman ini memakai **tab pill Bootstrap** (`nav-pills`). Lima tab ada di satu halaman,
dan hanya satu yang terlihat dalam satu waktu.

| Tab | Isi | Dibuat oleh |
| --- | --- | --- |
| Spelling | Abjad A–Z berwarna + latihan kata HI dan CAT | Abjad dibuat **JS** (perulangan 26 huruf), kata ditulis di HTML |
| Word | Kartu kata kerja Eat dan Run dengan emoji | HTML |
| Color | 3 warna utama (bisa didengar) + 3 warna campuran | HTML |
| Count | Kartu angka 1–10 dengan tombol suara | **JS** (perulangan 10 angka) |
| Mini-Kuis | 4 soal pilihan ganda | **JS** dari array `daftarKuis` |

Di bagian bawah ada **Modal** Bootstrap, yaitu jendela pop-up "Jawaban Benar!" yang muncul saat anak menjawab benar.

### 3.4 `admin.html`, Pojok Guru

- **3 kartu statistik**: Total Modul, Total Kosakata, dan Siswa Aktif. Dua yang terakhir dihitung otomatis oleh JS.
- **Form tambah kosakata**: input kata Inggris, input arti Indonesia, dan tombol Tambahkan.
- **Tabel daftar kosakata**: setiap baris punya tombol Suara dan tombol hapus.
- **Tabel rekap bintang**: nama, avatar, skor, dan level siswa yang sedang login.

---

## 4. Penjelasan CSS (`style.css`)

### 4.1 Konsep desain

| Ciri | Nilai | Alasan |
| --- | --- | --- |
| Sudut kartu | `border-radius: 20px` | Terlihat lembut dan ramah anak |
| Latar halaman | `#eef8ff` (biru langit muda) | Nyaman di mata |
| Warna utama | `#9b59b6` (ungu) | Warna identitas aplikasi: navbar, judul, tab |
| Warna bintang | `#f39c12` (emas) | Skor dan hadiah |
| Warna kartu | Pastel: kuning, mint, pink, lavender | Setiap modul punya warnanya sendiri |
| Tombol | Bentuk pil + bayangan tebal di bawah | Terasa seperti tombol game |

### 4.2 Class penting yang perlu dihafal

| Class | Fungsi |
| --- | --- |
| `.card` | Semua kartu dibuat bersudut 20px |
| `.kartu-materi` | Kartu modul yang naik sedikit saat disorot mouse (`transform: translateY(-6px)`) |
| `.kartu-spelling`, `.kartu-word`, ... | Warna latar pastel tiap modul |
| `.btn-play`, `.btn-main-anak` | Tombol hijau bergaya game |
| `.btn-suara` | Tombol speaker biru berbentuk lingkaran |
| `.pilihan-avatar` / `.terpilih` | Avatar di login; `.terpilih` ditambahkan JS saat avatar diklik |
| `.btn-jawaban` / `.benar` / `.salah` | Tombol kuis; berubah hijau atau merah lewat JS |
| `.teks-ungu`, `.teks-emas`, ... | Pewarna teks yang dipakai berulang |
| `.fade-in-up` | Animasi muncul dari bawah saat halaman dibuka |

### 4.3 Efek tombol "game"

```css
.btn-play {
  box-shadow: 0 4px 0 #1a8a47;   /* bayangan hijau tua 4px di bawah tombol */
}
.btn-play:hover {
  transform: translateY(-2px);   /* tombol naik saat disorot */
  box-shadow: 0 6px 0 #1a8a47;   /* bayangan memanjang */
}
.btn-play:active {
  transform: translateY(2px);    /* tombol turun saat ditekan */
  box-shadow: 0 2px 0 #1a8a47;   /* bayangan memendek */
}
```

Tiga keadaan ini (`normal`, `:hover`, `:active`) membuat tombol terasa seperti benar-benar ditekan.

### 4.4 Animasi muncul

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }  /* awal: transparan, 20px lebih rendah */
  to   { opacity: 1; transform: translateY(0); }     /* akhir: terlihat, posisi normal */
}
.fade-in-up { animation: fadeInUp 0.4s ease-out; }
```

### 4.5 Responsif (tampil bagus di HP)

Responsif dikerjakan oleh **grid Bootstrap**, bukan oleh CSS kita sendiri:

| Class Bootstrap | Artinya |
| --- | --- |
| `col-md-6` | Di layar ≥ 768px, kolom memakai setengah lebar; di HP memakai lebar penuh |
| `row-cols-2 row-cols-md-4` | 2 kartu per baris di HP, 4 kartu per baris di laptop |
| `d-none d-sm-inline` | Disembunyikan di HP, ditampilkan di layar ≥ 576px (dipakai untuk memendekkan teks tab dan navbar) |

---

## 5. Penjelasan JavaScript (`script.js`)

Semua kode JavaScript ada di **satu file** yang dipakai keempat halaman.
JS tahu sedang berada di halaman mana dengan membaca alamat halaman (`window.location.pathname`).

### 5.1 Route Guard dan inisialisasi halaman

```javascript
window.addEventListener('DOMContentLoaded', function () {
  cekSesi();                                   // 1. Pastikan sudah login
  var halaman = window.location.pathname;      // 2. Cek nama halaman
  if (halaman.indexOf('index') !== -1)   inisialisasiDashboard();
  if (halaman.indexOf('belajar') !== -1) inisialisasiBelajar();
  if (halaman.indexOf('admin') !== -1)   inisialisasiAdmin();
});
```

- `DOMContentLoaded` = "jalankan setelah semua HTML selesai dibaca browser".
- `indexOf('index') !== -1` = "apakah alamat halaman mengandung kata *index*?"

```javascript
function cekSesi() {
  // Halaman anak butuh 'namaAnak', halaman admin butuh 'roleAdmin'
  if (!sessionStorage.getItem('namaAnak')) {
    window.location.href = 'login.html';      // Lempar kembali ke login
  }
}
```

### 5.2 sessionStorage, "ingatan" aplikasi

sessionStorage adalah tempat menyimpan data kecil di browser. Isinya **hilang otomatis saat tab ditutup**.

| Kunci | Contoh isi | Disimpan saat | Dibaca oleh |
| --- | --- | --- | --- |
| `namaAnak` | `"Budi"` | Login anak | Dashboard, Route Guard, rekap admin |
| `avatarAnak` | `"🦊"` | Login anak | Dashboard, rekap admin |
| `skorBintang` | `"10"` | Login (diisi `"0"`), lalu setiap jawaban benar | Dashboard, navbar belajar, modal, rekap admin |
| `roleAdmin` | `"true"` | Login guru | Route Guard halaman admin |

```javascript
sessionStorage.setItem('namaAnak', 'Budi');      // Menyimpan
var nama = sessionStorage.getItem('namaAnak');   // Membaca → "Budi"
sessionStorage.clear();                          // Menghapus semua (dipakai saat logout)
```

> **Penting:** sessionStorage selalu menyimpan **teks** (string). Karena itu skor harus diubah
> menjadi angka dengan `parseInt()` sebelum dijumlahkan. Proses ini dibungkus dalam fungsi `ambilSkor()`.

### 5.3 Daftar semua fungsi

**Login dan sesi**

| Fungsi | Dipanggil dari | Yang dilakukan |
| --- | --- | --- |
| `pilihAvatar(elemen)` | Klik emoji di login | Menghapus tanda `.terpilih` dari semua avatar, lalu menandai avatar yang diklik |
| `loginAnak()` | Tombol "Ayo Mulai Belajar!" | Memeriksa nama dan avatar, menyimpan ke sessionStorage, lalu pindah ke `index.html` |
| `loginAdmin()` | Tombol "Masuk sebagai Guru" | Mencocokkan PIN dengan `'1234'`, menyimpan `roleAdmin`, lalu pindah ke `admin.html` |
| `logout()` | Tombol "Keluar" | `sessionStorage.clear()`, lalu kembali ke login |
| `cekSesi()` | Setiap halaman dibuka | Route Guard (lihat 5.1) |

**Dashboard**

| Fungsi | Yang dilakukan |
| --- | --- |
| `ambilSkor()` | Membaca skor dari sessionStorage sebagai angka (default 0) |
| `inisialisasiDashboard()` | Mengisi nama, avatar, dan skor ke kartu profil |
| `updateTampilanSkor(skor)` | Menghitung persen `skor / 25 × 100` (maksimal 100%) dan mengatur lebar progress bar |

**Ruang belajar**

| Fungsi | Yang dilakukan |
| --- | --- |
| `inisialisasiBelajar()` | Memanggil 4 fungsi di bawah ini secara berurutan |
| `buatBarisAbjad()` | Perulangan 26 kali; `String.fromCharCode(65 + i)` menghasilkan huruf A, B, C, ... |
| `buatGridAngka()` | Perulangan 10 kali untuk membuat kartu angka beserta tombol suaranya |
| `aktivasiTabDariURL()` | Membaca `?modul=...` dari URL, lalu membuka tab yang sesuai |
| `tampilkanSoal()` | Menampilkan soal ke-`indeksSoal` dari array `daftarKuis` |
| `cekJawaban(tombol, pilihan)` | Membandingkan pilihan dengan `jawabanBenar` (lihat 5.5) |
| `tambahSkor(poin)` | Skor lama + poin, lalu disimpan lagi ke sessionStorage |
| `tampilkanModalSelamat()` | Membuka pop-up "Jawaban Benar!" |

**Suara**

| Fungsi | Yang dilakukan |
| --- | --- |
| `ucapkanKata(kata)` | Browser membacakan kata dalam bahasa Inggris (lihat 5.4) |

**Pojok Guru**

| Fungsi | Yang dilakukan |
| --- | --- |
| `inisialisasiAdmin()` | Mengisi rekap siswa, total kosakata, dan jumlah siswa aktif |
| `perbaruiTabelKosakata()` | Mengurutkan ulang nomor 1, 2, 3, ... dan memperbarui kartu Total Kosakata |
| `tambahKosakata()` | Memeriksa input, membuat baris `<tr>` baru, lalu menambahkannya ke tabel |
| `hapusBaris(tombol)` | `tombol.closest('tr').remove()`, yaitu menghapus baris tempat tombol berada |
| `tampilkanRekapSiswa()` | Menampilkan nama, avatar, skor, dan level (Pemula < 10, Bintang ≥ 10, Juara ≥ 20) |

### 5.4 Text to Speech (Web Speech API)

```javascript
function ucapkanKata(kata) {
  window.speechSynthesis.cancel();                   // Hentikan suara sebelumnya
  var ucapan = new SpeechSynthesisUtterance(kata);   // Siapkan kalimat yang akan dibaca
  ucapan.lang = 'en-US';                             // Aksen bahasa Inggris Amerika
  ucapan.rate = 0.9;                                 // 90% kecepatan normal, agar jelas untuk anak
  window.speechSynthesis.speak(ucapan);              // Bacakan!
}
```

Fitur ini **sudah ada di dalam browser**, jadi tidak perlu internet, API key, atau library.
Contoh pemakaian di HTML: `<button onclick="ucapkanKata('cat')">`.

### 5.5 Alur mini-kuis

```
tampilkanSoal()  →  anak klik salah satu jawaban  →  cekJawaban()
                                                        │
                    ┌───────────────────────────────────┴───────────────┐
                 BENAR                                                SALAH
                    │                                                   │
   tombol jadi hijau (.benar)                         tombol jadi merah (.salah)
   tambahSkor(5)                                      pesan "Oops! Coba lagi"
   ucapkanKata('Great job!')                          setelah 1,5 detik tombol aktif lagi
   tampilkanModalSelamat()                            → anak mencoba lagi soal yang sama
   modal ditutup → indeksSoal++ → tampilkanSoal()
                    │
   soal habis → pesan "Semua soal sudah dijawab!"
```

Data soal disimpan dalam **array berisi objek**:

```javascript
var daftarKuis = [
  {
    pertanyaan: 'What color is the sky?',
    pilihan: ['Red', 'Blue', 'Yellow', 'Green'],
    jawabanBenar: 'Blue'
  },
  // ... soal lainnya
];
```

Untuk **menambah soal**, cukup tambahkan satu objek baru ke array ini. Fungsi lain tidak perlu diubah.

### 5.6 Konsep JavaScript yang muncul di proyek ini

| Konsep | Contoh di kode |
| --- | --- |
| Variabel | `var indeksSoal = 0;` |
| Fungsi | `function tambahSkor(poin) { ... }` |
| Percabangan | `if (pin !== PIN_BENAR) { ... }` |
| Perulangan | `for (var i = 0; i < 26; i++)` |
| Array | `var namaAngka = ['One', 'Two', ...]` |
| Objek | `{ pertanyaan: ..., pilihan: ..., jawabanBenar: ... }` |
| Mengambil elemen | `document.getElementById('namaTampil')` |
| Mengubah isi elemen | `elNama.textContent = nama;` |
| Mengubah class | `elemen.classList.add('terpilih')` / `.remove(...)` |
| Event | `onclick="loginAnak()"`, `addEventListener('DOMContentLoaded', ...)` |
| Timer | `setTimeout(function () { ... }, 1500)` = jalankan setelah 1,5 detik |

---

## 6. Cara menjalankan dan menguji

### Menjalankan

1. Pastikan laptop **terhubung internet** (untuk Bootstrap CDN).
2. Buka folder proyek, lalu klik dua kali `login.html`. Browser yang disarankan: Chrome atau Edge.
3. Tidak perlu server, XAMPP, atau `npm install`.

### Daftar uji sebelum presentasi

- [ ] Login anak tanpa nama → muncul pesan "Nama panggilan belum diisi!"
- [ ] Login anak tanpa memilih avatar → muncul pesan "Pilih dulu avatar kesukaanmu!"
- [ ] Login anak berhasil → dashboard menampilkan nama dan avatar yang benar
- [ ] Klik "Play!" di kartu Color → tab Color langsung terbuka
- [ ] Klik tombol speaker → terdengar suara bahasa Inggris
- [ ] Jawab kuis salah → tombol merah, lalu bisa mencoba lagi
- [ ] Jawab kuis benar → modal muncul, skor bertambah 5
- [ ] Kembali ke dashboard → progress bar ikut bertambah
- [ ] Login guru dengan PIN salah → muncul pesan "PIN salah!"
- [ ] Login guru dengan PIN `1234` → halaman admin terbuka
- [ ] Tambah kosakata → baris baru muncul, Total Kosakata bertambah
- [ ] Hapus kosakata → nomor baris tetap urut, Total Kosakata berkurang
- [ ] Buka `index.html` langsung tanpa login → dikembalikan ke login
- [ ] Coba tampilan di HP (tekan F12, lalu ikon HP / *Toggle device toolbar*)

> Jika tombol speaker tidak bersuara, periksa volume laptop. Di Linux, suara bawaan terdengar
> seperti robot; di Windows atau Mac, suaranya lebih natural.

---

## 7. Panduan presentasi

### 7.1 Urutan demo (sekitar 10 menit)

| Menit | Yang ditunjukkan | Yang diucapkan |
| --- | --- | --- |
| 0–1 | Slide judul dan tujuan | "Aplikasi belajar bahasa Inggris untuk anak, tanpa server" |
| 1–2 | Struktur file di folder | "4 halaman HTML, 1 CSS, 1 JS. Semua halaman berbagi file yang sama" |
| 2–4 | Login anak: coba kosongkan nama dulu, lalu isi | Validasi form dan sessionStorage |
| 4–6 | Dashboard → Play → klik speaker | Grid responsif, parameter URL, Web Speech API |
| 6–7 | Mini-kuis: jawab salah dulu, lalu benar | Percabangan if/else, modal, skor bertambah |
| 7–8 | Kembali ke dashboard | Progress bar naik, data tersimpan di sessionStorage |
| 8–9 | Logout → login guru → tambah dan hapus kosakata | Manipulasi DOM, tabel dinamis |
| 9–10 | Buka `index.html` langsung tanpa login | Route Guard bekerja |

**Tips:** buka juga `script.js` di VS Code dan tunjukkan fungsi yang sedang didemokan.
Dosen lebih yakin kalau kamu bisa menunjuk baris kodenya.

### 7.2 Pertanyaan yang mungkin muncul

**"Kenapa pakai sessionStorage, bukan database?"**
Proyek ini front-end murni dan dibuka lewat `file:///` tanpa server. sessionStorage sudah ada di browser,
cukup untuk menyimpan data satu sesi, dan terhapus otomatis saat tab ditutup.

**"Apa bedanya sessionStorage dengan localStorage?"**
localStorage menyimpan data terus walaupun browser ditutup. sessionStorage terhapus saat tab ditutup.
Untuk aplikasi anak yang dipakai bergantian, sessionStorage lebih cocok karena data anak sebelumnya tidak tertinggal.

**"Kalau tab ditutup, skornya hilang?"**
Ya, memang begitu rancangannya. Untuk menyimpan permanen dibutuhkan database dan server,
dan itu di luar lingkup mata kuliah Desain Web.

**"Apakah login ini aman?"**
Tidak, dan memang tidak dimaksudkan aman. PIN ditulis langsung di JavaScript, sehingga siapa pun bisa melihatnya.
Login di sini hanya simulasi alur aplikasi. Login yang aman harus diperiksa di server.

**"Suaranya dari mana? Pakai API berbayar?"**
Tidak. Suaranya memakai Web Speech API (`speechSynthesis`) yang sudah ada di browser. Gratis dan bisa jalan tanpa internet.

**"Kenapa pakai Bootstrap?"**
Supaya tampilan langsung responsif di HP dan laptop lewat sistem grid, dan komponen seperti tab dan modal
tidak perlu dibuat dari nol. CSS kustom dipakai untuk memberi ciri khas: warna pastel, sudut tumpul, dan tombol game.

**"Bagaimana tab bisa langsung terbuka dari dashboard?"**
Link tombol Play membawa parameter `?modul=color`. Fungsi `aktivasiTabDariURL()` membacanya dengan
`URLSearchParams`, lalu membuka tab tersebut lewat `bootstrap.Tab`.

**"Bagaimana kalau mau menambah soal kuis?"**
Tambahkan satu objek ke array `daftarKuis` di `script.js`. Nomor soal dan tampilannya menyesuaikan otomatis.

**"Kosakata yang ditambah guru tersimpan?"**
Belum. Kosakata hanya ditambahkan ke tabel di halaman, jadi akan hilang kalau halaman di-*refresh*.
Ini salah satu bahan pengembangan berikutnya.

### 7.3 Keterbatasan dan rencana pengembangan

Menyebutkan keterbatasan sendiri justru menunjukkan bahwa kamu memahami aplikasinya.

| Keterbatasan sekarang | Pengembangan berikutnya |
| --- | --- |
| Data hilang saat tab ditutup | Database + server (mata kuliah lanjutan) |
| Hanya 1 siswa per sesi | Sistem akun untuk banyak siswa |
| PIN guru terlihat di kode | Login di sisi server |
| Kosakata baru tidak masuk ke modul belajar | Modul membaca data dari daftar kosakata |
| Hanya 4 soal kuis | Bank soal yang lebih banyak dan diacak |

---

## 8. Bedah kode bagian demi bagian

Bagian ini membahas potongan kode asli dari proyek, satu per satu.
Nomor baris (misalnya `script.js:82`) bisa langsung dicari di VS Code dengan **Ctrl+G**.
Cara belajar yang disarankan: buka file aslinya di sebelah dokumen ini, lalu cocokkan baris demi baris.

### 8.1 Kepala halaman HTML (sama di keempat halaman)

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Fun English Kids — Dashboard</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css" />
  <link rel="stylesheet" href="style.css" />
</head>
```

| Baris | Penjelasan |
| --- | --- |
| `<!DOCTYPE html>` | Memberi tahu browser bahwa ini dokumen HTML5 |
| `lang="id"` | Bahasa halaman adalah Indonesia (membantu pembaca layar dan mesin pencari) |
| `charset="UTF-8"` | Supaya emoji 🐶 dan huruf khusus tampil dengan benar |
| `name="viewport"` | **Wajib untuk responsif.** Tanpa baris ini, tampilan di HP akan mengecil seperti versi laptop |
| `<link ...bootstrap.min.css>` | Memuat CSS Bootstrap dari CDN |
| `<link ...bootstrap-icons.css>` | Memuat ikon Bootstrap |
| `<link ...style.css>` | Memuat CSS milik kita. **Ditaruh paling akhir** supaya bisa menimpa gaya Bootstrap |

Dan di akhir `<body>`:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script src="script.js"></script>
```

Bootstrap JS dimuat lebih dulu karena `script.js` memakai fitur Bootstrap seperti `bootstrap.Modal` dan `bootstrap.Tab`.

---

### 8.2 Navbar (`index.html`)

```html
<nav class="navbar navbar-expand-lg navbar-dark navbar-brand-custom shadow-sm">
  <div class="container">
    <a class="navbar-brand fw-bold fs-5" href="index.html">
      <i class="bi bi-stars me-2 text-warning"></i> Fun English Kids
    </a>
    <button class="btn btn-outline-light btn-sm rounded-pill px-3" onclick="logout()">
      <i class="bi bi-box-arrow-right me-1"></i> Keluar
    </button>
  </div>
</nav>
```

| Class / atribut | Arti |
| --- | --- |
| `navbar` | Komponen navbar Bootstrap |
| `navbar-dark` | Teks navbar berwarna terang (karena latarnya gelap) |
| `navbar-brand-custom` | **Class buatan kita** di `style.css`: latar ungu `#9b59b6` |
| `shadow-sm` | Bayangan tipis di bawah navbar |
| `container` | Membatasi lebar isi agar tidak menempel ke tepi layar |
| `fw-bold fs-5` | *font-weight* tebal, ukuran huruf level 5 |
| `<i class="bi bi-stars">` | Ikon bintang dari Bootstrap Icons |
| `me-2` | *margin-end* 2, yaitu jarak di kanan ikon |
| `btn-outline-light` | Tombol transparan dengan garis putih |
| `rounded-pill` | Sudut membulat penuh seperti pil |
| `onclick="logout()"` | Saat diklik, jalankan fungsi `logout()` di `script.js` |

> **Cara membaca singkatan spacing Bootstrap:** `m` = margin, `p` = padding;
> `t` atas, `b` bawah, `s` kiri (*start*), `e` kanan (*end*), `x` kiri-kanan, `y` atas-bawah;
> angkanya 0–5 (makin besar makin lebar). Contoh: `mb-3` = margin bawah 3, `px-4` = padding kiri-kanan 4.

---

### 8.3 Grid kartu materi (`index.html`)

```html
<div class="row row-cols-2 row-cols-md-4 g-3">
  <div class="col">
    <div class="card border-0 shadow-sm h-100 kartu-materi kartu-spelling fade-in-up">
      <div class="card-body text-center p-3 d-flex flex-column">
        <div class="fs-1 mb-2 teks-oranye"><i class="bi bi-fonts"></i></div>
        <h5 class="fw-bold mb-1">Spelling</h5>
        <p class="text-muted small mb-3">Belajar abjad & mengeja kata!</p>
        <a href="belajar.html?modul=spelling" class="btn btn-play mt-auto">
          <i class="bi bi-play-fill me-1"></i> Play!
        </a>
      </div>
    </div>
  </div>
  <!-- ... 3 kartu lain dengan pola yang sama -->
</div>
```

| Bagian | Penjelasan |
| --- | --- |
| `row` + `col` | Sistem grid Bootstrap: `row` adalah baris, `col` adalah kolom di dalamnya |
| `row-cols-2` | Di HP: 2 kartu per baris |
| `row-cols-md-4` | Di layar ≥ 768px: 4 kartu per baris |
| `g-3` | *gap* (jarak antarkartu) ukuran 3 |
| `h-100` | Tinggi 100%, jadi semua kartu dalam satu baris sama tinggi |
| `kartu-materi` | Class kita: efek naik saat disorot |
| `kartu-spelling` | Class kita: latar kuning pastel |
| `fade-in-up` | Class kita: animasi muncul dari bawah |
| `d-flex flex-column` | Isi kartu disusun vertikal dengan flexbox |
| `mt-auto` | *margin-top: auto*, mendorong tombol ke **dasar kartu** agar semua tombol sejajar |
| `?modul=spelling` | Parameter URL yang nanti dibaca JS di halaman belajar |

---

### 8.4 Progress bar skor (`index.html:74`)

```html
<div class="progress progress-bintang">
  <div class="progress-bar progress-bar-bintang progress-bar-striped progress-bar-animated"
    role="progressbar" id="progressSkor"
    style="width: 0%;"
    aria-valuenow="0" aria-valuemin="0" aria-valuemax="25">
    0%
  </div>
</div>
```

- `progress` adalah "rel" abu-abu, `progress-bar` adalah isian berwarnanya.
- `progress-bar-striped progress-bar-animated` membuat isian bergaris dan bergerak.
- `style="width: 0%"` adalah **satu-satunya inline style** di proyek, karena lebarnya diubah JS sesuai skor.
- `id="progressSkor"` dipakai JS untuk menemukan elemen ini.
- `aria-...` membantu pembaca layar untuk tunanetra mengetahui nilai progress.

---

### 8.5 Tab dan panel (`belajar.html`)

```html
<!-- Tombol tab -->
<button class="nav-link active pill-modul" id="pill-spelling"
  data-bs-toggle="pill" data-bs-target="#modul-spelling"
  type="button" role="tab">Spelling</button>

<!-- Panel isi tab -->
<div class="tab-pane fade show active" id="modul-spelling" role="tabpanel">
  ...
</div>
```

Cara kerjanya **tanpa satu baris JS pun dari kita**:

1. `data-bs-toggle="pill"` memberi tahu Bootstrap bahwa tombol ini adalah tab.
2. `data-bs-target="#modul-spelling"` menunjuk panel yang harus dibuka (`#` berarti mencari berdasarkan `id`).
3. Saat diklik, Bootstrap menambahkan class `active show` ke panel tujuan dan menghapusnya dari panel lain.
4. `fade` memberi efek transisi memudar.

Pola `id` tombolnya **sengaja dibuat seragam**: `pill-spelling`, `pill-word`, `pill-color`, `pill-count`, `pill-kuis`.
Keseragaman ini dipakai oleh fungsi `aktivasiTabDariURL()` (lihat 8.13).

---

### 8.6 Modal "Jawaban Benar!" (`belajar.html:301`)

```html
<div class="modal fade" id="modalSelamat" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content border-0 shadow-lg modal-selamat">
      <div class="modal-body text-center p-5">
        ...
        <strong id="skorDiModal" class="fs-5 teks-emas">0</strong>
        <button type="button" class="btn btn-main-anak px-4" data-bs-dismiss="modal">
          Lanjut Belajar!
        </button>
      </div>
    </div>
  </div>
</div>
```

| Bagian | Penjelasan |
| --- | --- |
| `modal fade` | Jendela pop-up yang awalnya tersembunyi |
| `modal-dialog-centered` | Pop-up muncul di tengah layar secara vertikal |
| `id="modalSelamat"` | Dipakai JS untuk membuka modal |
| `id="skorDiModal"` | Tempat JS menulis skor terbaru |
| `data-bs-dismiss="modal"` | Tombol ini menutup modal **tanpa JS dari kita** |

---

### 8.7 Pemilih avatar (`login.html:74`)

```html
<div class="grid-avatar" id="gridAvatar">
  <span class="pilihan-avatar" data-emoji="🐶" onclick="pilihAvatar(this)">🐶</span>
  <span class="pilihan-avatar" data-emoji="🐱" onclick="pilihAvatar(this)">🐱</span>
  ...
</div>
```

- `data-emoji="🐶"` adalah **atribut data buatan sendiri**. Awalan `data-` boleh diberi nama apa saja untuk menyimpan informasi tambahan.
- `onclick="pilihAvatar(this)"` → `this` berarti **elemen yang sedang diklik itu sendiri**, lalu dikirim ke fungsi.

---

### 8.8 CSS, cara membaca satu aturan

```css
/* === AVATAR BULAT === */
.avatar-bulat {
  width: 72px;
  height: 72px;
  min-width: 72px;           /* Agar tidak menyusut saat flex */
  border-radius: 50%;        /* Lingkaran sempurna */
  background-color: #fff8e7;
  border: 3px solid #f39c12;
  font-size: 2.2rem;
  display: flex;
  align-items: center;       /* Emoji di tengah secara vertikal */
  justify-content: center;   /* Emoji di tengah secara horizontal */
}
```

| Bagian | Nama | Contoh |
| --- | --- | --- |
| `.avatar-bulat` | **Selector**, yaitu elemen mana yang diberi gaya (titik = class) | `.avatar-bulat` |
| `width` | **Properti**, yaitu apa yang diatur | lebar |
| `72px` | **Nilai** | 72 piksel |
| `border-radius: 50%` | Trik membuat kotak menjadi lingkaran | lebar = tinggi + radius 50% |
| `display: flex` + `align-items` + `justify-content` | Trik paling umum untuk menaruh isi tepat di tengah | |

### 8.9 CSS, keadaan (*state*) dan class yang ditambah JS

```css
.pilihan-avatar:hover { transform: scale(1.1); }      /* Saat disorot mouse: membesar 10% */

.pilihan-avatar.terpilih {                              /* Saat punya class "terpilih" */
  border-color: #f39c12;
  transform: scale(1.15);
}
```

- `:hover` adalah **pseudo-class** yang otomatis aktif saat mouse berada di atas elemen.
- `.pilihan-avatar.terpilih` (tanpa spasi) berarti "elemen yang memiliki **kedua** class itu sekaligus".
  Class `terpilih` tidak ditulis di HTML; class ini **ditambahkan oleh JavaScript** saat avatar diklik.
  Inilah cara JS dan CSS bekerja sama: **JS mengganti class, CSS menentukan tampilannya.**

Pola yang sama dipakai tombol kuis: `.btn-jawaban.benar` (hijau) dan `.btn-jawaban.salah` (merah).

### 8.10 CSS, kenapa ada `!important`?

```css
.card { border-radius: 20px !important; }
```

Bootstrap sudah memberi `.card` sudut 6px. `!important` memaksa aturan kita menang.
Gunakan seperlunya saja. Di proyek ini `!important` hanya dipakai untuk menimpa gaya bawaan Bootstrap.

---

### 8.11 JS, memilih avatar (`script.js:66`)

```javascript
var avatarDipilih = '';                                    // Awalnya belum ada avatar dipilih

function pilihAvatar(elemenYangDiklik) {
  var semuaAvatar = document.querySelectorAll('.pilihan-avatar');   // ① Ambil SEMUA avatar
  semuaAvatar.forEach(function (av) {
    av.classList.remove('terpilih');                                // ② Hapus tanda dari semuanya
  });
  elemenYangDiklik.classList.add('terpilih');                       // ③ Tandai yang diklik saja
  avatarDipilih = elemenYangDiklik.getAttribute('data-emoji');      // ④ Simpan emojinya
}
```

- `var avatarDipilih` ditulis **di luar fungsi**, jadi menjadi variabel **global** yang bisa dibaca fungsi `loginAnak()`.
- `querySelectorAll` mengembalikan *daftar* elemen; `forEach` menjalankan fungsi untuk setiap elemen.
- Pola "hapus dari semua, lalu tambah ke satu" adalah cara standar membuat pilihan tunggal (mirip *radio button*).

### 8.12 JS, login anak dengan validasi (`script.js:82`)

```javascript
function loginAnak() {
  var nama = document.getElementById('inputNama').value.trim();
  var errorEl = document.getElementById('errorAnak');
  var pesanEl = document.getElementById('pesanErrorAnak');

  if (!nama) {                                           // Nama kosong?
    pesanEl.textContent = 'Nama panggilan belum diisi!';
    errorEl.classList.remove('d-none');                 // Munculkan kotak error
    return;                                              // BERHENTI di sini
  }

  if (!avatarDipilih) {                                  // Avatar belum dipilih?
    pesanEl.textContent = 'Pilih dulu avatar kesukaanmu!';
    errorEl.classList.remove('d-none');
    return;
  }

  errorEl.classList.add('d-none');                       // Semua valid → sembunyikan error
  sessionStorage.setItem('namaAnak', nama);
  sessionStorage.setItem('avatarAnak', avatarDipilih);
  sessionStorage.setItem('skorBintang', '0');
  window.location.href = 'index.html';                   // Pindah halaman
}
```

| Kode | Arti |
| --- | --- |
| `.value` | Isi yang diketik di input |
| `.trim()` | Membuang spasi di awal dan akhir, jadi input berisi spasi saja dianggap kosong |
| `!nama` | "nama kosong?" String kosong `''` dianggap *false* |
| `return;` | Keluar dari fungsi lebih awal; kode di bawahnya tidak dijalankan |
| `classList.remove('d-none')` | Menghapus class penyembunyi, sehingga elemen terlihat |
| `window.location.href = '...'` | Cara JavaScript berpindah ke halaman lain |

Pola ini disebut **guard clause**: periksa semua kemungkinan salah di awal, lalu keluar lebih cepat.
Hasilnya, kode utama di bagian bawah tidak perlu dibungkus banyak `if`.

### 8.13 JS, membuka tab dari URL (`script.js:303`)

```javascript
function aktivasiTabDariURL() {
  var params = new URLSearchParams(window.location.search);  // window.location.search = "?modul=color"
  var modul  = params.get('modul');                          // → "color"

  if (modul) {
    var tombolTab = document.getElementById('pill-' + modul); // → elemen id="pill-color"
    if (tombolTab) {
      var tab = new bootstrap.Tab(tombolTab);                 // Bungkus dengan fitur Tab Bootstrap
      tab.show();                                             // Buka tab tersebut
    }
  }
}
```

Kunci triknya ada di `'pill-' + modul`: karena `id` tombol tab dibuat seragam (lihat 8.5),
nama modul dari URL cukup disambung dengan kata `pill-` untuk menemukan tombolnya.

### 8.14 JS, membuat abjad A–Z otomatis (`script.js:260`)

```javascript
function buatBarisAbjad() {
  var kontainer = document.getElementById('barisAbjad');
  if (!kontainer) return;                                   // Bukan di halaman belajar? Berhenti.

  var HTML = '';
  for (var i = 0; i < 26; i++) {
    var huruf = String.fromCharCode(65 + i);                // 65 = A, 66 = B, ... 90 = Z
    var warna = warnaAbjad[i % warnaAbjad.length];          // Warna berputar
    HTML += '<span class="kotak-abjad" style="background-color:' + warna + ';">'
          + huruf + '</span>';
  }
  kontainer.innerHTML = HTML;                                // Tulis semuanya sekaligus
}
```

| Kode | Arti |
| --- | --- |
| `String.fromCharCode(65)` | Mengubah kode angka menjadi huruf. Setiap huruf punya nomor (kode ASCII); A = 65 |
| `i % warnaAbjad.length` | `%` adalah sisa bagi. Ada 8 warna, jadi `i % 8` menghasilkan 0,1,…,7,0,1,… dan warnanya berputar |
| `HTML += ...` | Menyambung teks HTML sedikit demi sedikit di dalam perulangan |
| `innerHTML = HTML` | Menaruh teks HTML ke dalam elemen; browser mengubahnya menjadi elemen sungguhan |

> **Kenapa tidak ditulis manual di HTML?** Menulis 26 `<span>` itu panjang dan rawan salah ketik.
> Dengan perulangan cukup ditulis 5 baris. `buatGridAngka()` memakai cara yang sama untuk angka 1–10.

### 8.15 JS, menampilkan soal kuis (`script.js:319`)

```javascript
var soal = daftarKuis[indeksSoal];                          // Ambil soal ke-n dari array

var HTML = '<div class="mb-3">'
         +   '<p class="text-muted small mb-1">Soal ' + (indeksSoal + 1)
         +     ' dari ' + daftarKuis.length + '</p>'
         +   '<h5 class="fw-bold mb-4">' + soal.pertanyaan + '</h5>';

for (var i = 0; i < soal.pilihan.length; i++) {
  var pilihan = soal.pilihan[i];
  HTML += '<button class="btn-jawaban" onclick="cekJawaban(this, \'' + pilihan + '\')">'
        +   pilihan
        + '</button>';
}
```

- `daftarKuis[indeksSoal]` mengambil soal berdasarkan nomor urut. Array dimulai dari **0**.
- `(indeksSoal + 1)` dipakai karena manusia menghitung mulai dari 1, sedangkan array mulai dari 0.
- `soal.pertanyaan` membaca properti dari objek soal.
- `\'` adalah tanda kutip yang di-*escape*, supaya tanda kutip di dalam teks tidak dianggap sebagai akhir teks.
  Hasil akhirnya: `onclick="cekJawaban(this, 'Blue')"`.

### 8.16 JS, memeriksa jawaban (`script.js:358`)

```javascript
var semuaTombol = document.querySelectorAll('.btn-jawaban');
semuaTombol.forEach(function (btn) {
  btn.disabled = true;                          // ① Kunci semua tombol, cegah klik dobel
});

if (pilihanUser === jawabanBenar) {
  tombolDiklik.classList.add('benar');          // ② Hijau
  tambahSkor(5);                                // ③ +5 bintang
  ucapkanKata('Great job! Correct answer!');    // ④ Suara pujian
  setTimeout(function () {
    tampilkanModalSelamat();                    // ⑤ Pop-up muncul setelah 0,4 detik
  }, 400);

  document.getElementById('modalSelamat').addEventListener('hidden.bs.modal', function () {
    indeksSoal++;                               // ⑥ Saat modal DITUTUP → lanjut soal berikutnya
    tampilkanSoal();
  }, { once: true });

} else {
  tombolDiklik.classList.add('salah');          // Merah
  setTimeout(function () {                      // Setelah 1,5 detik: buka kunci, hapus merah
    semuaTombol.forEach(function (btn) {
      btn.disabled = false;
      btn.classList.remove('salah');
    });
  }, 1500);
}
```

| Konsep | Penjelasan |
| --- | --- |
| `===` | Perbandingan **ketat**: nilai dan tipenya harus sama persis |
| `setTimeout(fungsi, 400)` | Jalankan fungsi setelah 400 milidetik, supaya anak sempat melihat warna hijau dulu |
| `'hidden.bs.modal'` | Event dari Bootstrap yang terjadi **setelah modal selesai ditutup** |
| `{ once: true }` | Pendengar event otomatis dilepas setelah dipakai sekali. Tanpa ini, soal bisa terlewat dua sekaligus |
| `indeksSoal++` | Sama dengan `indeksSoal = indeksSoal + 1` |

### 8.17 JS, menambah skor (`script.js:408` dan `:145`)

```javascript
function ambilSkor() {
  return parseInt(sessionStorage.getItem('skorBintang')) || 0;
}

function tambahSkor(poin) {
  var skorBaru = ambilSkor() + poin;
  sessionStorage.setItem('skorBintang', skorBaru.toString());
  document.getElementById('skorNavbar').textContent = skorBaru;   // (disederhanakan)
}
```

- `sessionStorage.getItem` selalu mengembalikan **teks**. Jika langsung dijumlah, `'10' + 5` menjadi `'105'`, bukan `15`.
- `parseInt('10')` mengubah teks menjadi angka `10`, sehingga `10 + 5 = 15`.
- `|| 0` artinya "kalau hasilnya kosong atau bukan angka, pakai 0".
- `.toString()` mengubah angka kembali menjadi teks sebelum disimpan.

### 8.18 JS, menghitung progress bar (`script.js:175`)

```javascript
var TARGET_SKOR = 25;
var persen = Math.min(Math.round((skor / TARGET_SKOR) * 100), 100);
elProgress.style.width = persen + '%';
```

Contoh skor 10: `10 / 25 = 0,4` → `× 100 = 40` → `Math.round(40) = 40` → `Math.min(40, 100) = 40`.
Lebar bar menjadi `40%`.
`Math.min(..., 100)` menjaga agar skor 30 (= 120%) tidak membuat bar melebihi wadahnya.

### 8.19 JS, menambah kosakata di tabel admin (`script.js:489`)

```javascript
var kataRapi = kata.charAt(0).toUpperCase() + kata.slice(1).toLowerCase();
// "aPPLE" → "A" + "pple" → "Apple"

var baruTR = document.createElement('tr');            // ① Buat elemen <tr> baru (belum tampil)
baruTR.innerHTML = '<td></td><td><strong></strong></td><td></td><td>...tombol...</td>';

baruTR.querySelector('strong').textContent = kataRapi; // ② Isi kata
baruTR.cells[2].textContent = arti;                    // ③ Isi arti (kolom ke-3)

baruTR.querySelector('.btn-info').addEventListener('click', function () {
  ucapkanKata(kataRapi);                               // ④ Pasang aksi tombol suara
});

tabelBody.appendChild(baruTR);                         // ⑤ Masukkan ke tabel → baru tampil
perbaruiTabelKosakata();                               // ⑥ Nomor & total diperbarui
```

| Kode | Arti |
| --- | --- |
| `charAt(0)` | Mengambil huruf pertama |
| `slice(1)` | Mengambil teks mulai huruf kedua sampai akhir |
| `createElement('tr')` | Membuat elemen baru di memori; belum terlihat di halaman |
| `cells[2]` | Kolom ke-3 dari baris (mulai dari 0) |
| `appendChild` | Menempelkan elemen ke dalam elemen lain sebagai anak terakhir, lalu elemen itu muncul |

> **`textContent` vs `innerHTML`**: `textContent` menampilkan teks **apa adanya**.
> `innerHTML` membaca teks sebagai **kode HTML**. Untuk teks ketikan pengguna, selalu pakai `textContent`.
> Kalau guru mengetik `<b>x</b>` dan kita memakai `innerHTML`, tulisan itu akan berubah jadi tebal, bukan tampil sebagai teks.

### 8.20 JS, menghapus baris dan merapikan nomor (`script.js:545` dan `:475`)

```javascript
function hapusBaris(tombolHapus) {
  var baris = tombolHapus.closest('tr');   // Cari <tr> terdekat di atas tombol ini
  if (baris) {
    baris.remove();                        // Hapus baris dari halaman
    perbaruiTabelKosakata();
  }
}

function perbaruiTabelKosakata() {
  var semuaBaris = document.querySelectorAll('#isiTabelKosakata tr');
  semuaBaris.forEach(function (baris, i) {
    baris.cells[0].textContent = i + 1;    // Tulis ulang nomor: 1, 2, 3, ...
  });
  document.getElementById('jumlahKosakata').textContent = semuaBaris.length;
}
```

- `closest('tr')` naik ke atas dari tombol → `<td>` → `<tr>`, lalu berhenti di `<tr>` pertama yang ditemukan.
  Dengan begitu satu fungsi bisa dipakai oleh **semua** tombol hapus.
- `forEach(function (baris, i)` → parameter kedua `i` adalah nomor urut (0, 1, 2, ...).
- `#isiTabelKosakata tr` adalah selector CSS yang berarti "semua `<tr>` di dalam elemen ber-id `isiTabelKosakata`".

### 8.21 JS, level siswa (`script.js:556`)

```javascript
if (skor >= 20) {
  labelLevel = '...Juara...';
} else if (skor >= 10) {
  labelLevel = '...Bintang...';
} else {
  labelLevel = '...Pemula...';
}
```

Urutan pengecekannya penting: **dari nilai terbesar ke terkecil**.
Kalau `skor >= 10` diperiksa lebih dulu, skor 25 akan berhenti di "Bintang" dan tidak pernah sampai ke "Juara".

---

### 8.22 Ringkasan, bagaimana HTML, CSS, dan JS saling terhubung

```
     HTML                         CSS                          JavaScript
 ┌─────────────────┐       ┌──────────────────┐        ┌──────────────────────────┐
 │ id="namaTampil" │◄──────┼──────────────────┼────────│ getElementById(...)      │
 │                 │       │                  │        │   .textContent = nama    │
 │ class="btn-     │──────►│ .btn-jawaban {}  │        │                          │
 │   jawaban"      │       │ .btn-jawaban     │◄───────│ classList.add('benar')   │
 │                 │       │   .benar {hijau} │        │                          │
 │ onclick="..."   │───────┼──────────────────┼───────►│ function cekJawaban()    │
 └─────────────────┘       └──────────────────┘        └──────────────────────────┘
```

- **`id`** → jembatan HTML ke JS (JS mencari elemen).
- **`class`** → jembatan HTML ke CSS (CSS memberi tampilan), dan JS bisa menambah atau menghapus class untuk mengubah tampilan.
- **`onclick`** → jembatan HTML ke JS (klik menjalankan fungsi).

Kalau tiga jembatan ini sudah dipahami, kamu sudah memahami cara kerja seluruh aplikasi ini.

---

## 9. Glosarium

| Istilah | Arti singkat |
| --- | --- |
| **Front-End** | Bagian aplikasi yang dilihat dan diklik pengguna (HTML, CSS, JS) |
| **Back-End** | Bagian di server yang menyimpan dan mengolah data. Proyek ini tidak memakainya |
| **CDN** | Server di internet tempat file Bootstrap diambil |
| **Responsif** | Tampilan menyesuaikan ukuran layar, dari HP sampai laptop |
| **DOM** | Struktur halaman HTML yang bisa dibaca dan diubah JavaScript |
| **Event** | Kejadian seperti klik, tekan tombol keyboard, atau halaman selesai dimuat |
| **sessionStorage** | Penyimpanan data di browser yang hilang saat tab ditutup |
| **Route Guard** | Pengecekan login yang mengembalikan pengguna ke halaman login jika belum masuk |
| **Web Speech API** | Fitur bawaan browser untuk mengubah teks menjadi suara |
| **Modal** | Jendela pop-up di atas halaman |
| **Parameter URL** | Informasi tambahan di alamat setelah tanda `?`, contoh `?modul=color` |
| **Array** | Daftar berisi banyak nilai, contoh `['One', 'Two', 'Three']` |
| **Objek** | Kumpulan data berlabel, contoh `{ pertanyaan: '...', jawabanBenar: '...' }` |
| **`d-none`** | Class Bootstrap untuk menyembunyikan elemen |
