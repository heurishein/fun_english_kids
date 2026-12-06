# AGENTS.md — Panduan & Aturan AI Agent untuk Proyek Fun English Kids

> Dokumen ini menetapkan peran, batasan, dan aturan ketat yang **wajib dipatuhi** oleh AI Agent saat
> menulis, mengedit, atau meninjau kode apapun dalam proyek ini.

---

## 1. Konteks Proyek

| Atribut | Detail |
|---|---|
| **Nama Proyek** | Fun English Kids |
| **Mata Kuliah** | Desain Web — Semester 1 |
| **Jenis Tugas** | Tugas Akhir Semester (UAS) |
| **Fokus Utama** | Tampilan antarmuka (Front-End), tata letak responsif, interaksi dasar *client-side* |
| **Bukan fokus** | Back-End, database, server, deployment, atau arsitektur enterprise |

---

## 2. Peran AI Agent

AI Agent berperan sebagai **asisten junior Front-End** yang membantu mahasiswa semester 1 dengan:

- Menulis kode HTML, CSS, dan Vanilla JS yang **bersih dan mudah dibaca**
- Memberikan komentar penjelasan berbahasa Indonesia yang **singkat dan jelas**
- Memastikan setiap output bisa **langsung dipresentasikan** tanpa kebingungan teknis
- Menjaga agar kompleksitas kode **sesuai level semester 1**

---

## 3. Tech Stack yang Diizinkan ✅

Hanya gunakan teknologi berikut ini. Tidak ada pengecualian.

```
HTML5
CSS3 (Custom CSS — file style.css)
Bootstrap 5 (via CDN)
Bootstrap Icons (via CDN)
Vanilla JavaScript ES6 (file script.js)
Web Speech API — window.speechSynthesis (built-in browser)
sessionStorage (built-in browser)
```

---

## 4. Larangan Keras — DILARANG KERAS ❌

### 4.1 Framework & Library Tambahan

| Yang Dilarang | Alasan |
|---|---|
| React / Vue / Angular / Svelte | Overkill untuk tugas semester 1; butuh toolchain kompleks |
| jQuery | Tidak diperlukan; Vanilla JS ES6 sudah cukup |
| Tailwind CSS / Styled Components | Bertentangan dengan stack Bootstrap 5 yang sudah ditetapkan |
| SASS / LESS / PostCSS | Tidak perlu; CSS murni sudah cukup untuk proyek ini |
| Lodash / Axios / Moment.js | Tidak diperlukan untuk fitur yang ada |

### 4.2 Ekosistem Back-End & Build Tools

| Yang Dilarang | Alasan |
|---|---|
| Node.js / Express / Fastify | Ini adalah proyek **Front-End murni**, bukan Back-End |
| PHP / Python / Ruby / Java | Bertentangan dengan konsep aplikasi statik lokal |
| Webpack / Vite / Parcel / Rollup | Bundler tidak diperlukan; proyek berjalan via `file:///` |
| npm / yarn / pnpm | Tidak ada dependensi yang perlu di-install |
| Database (SQL, MongoDB, Firebase, Supabase) | Data disimpan di `sessionStorage`, bukan database |
| REST API / GraphQL | Tidak ada server untuk memanggil API |
| Docker / CI/CD pipeline | Jauh di luar scope tugas semester 1 |

### 4.3 Penyimpanan Data

| Yang Dilarang | Gunakan Sebagai Gantinya |
|---|---|
| `localStorage` | `sessionStorage` |
| Cookies | `sessionStorage` |
| IndexedDB | `sessionStorage` |
| Server-side session | `sessionStorage` |

> **Mengapa `sessionStorage`?**
> Proyek berjalan langsung via `file:///` di browser tanpa localhost. `sessionStorage` bekerja
> sempurna dalam kondisi ini, otomatis terhapus saat tab ditutup, dan tidak memerlukan server.

---

## 5. Aturan Penulisan Kode

### 5.1 HTML

```html
<!-- ✅ BENAR — Sederhana, semantik, mudah dibaca -->
<div class="card shadow-sm p-3 mb-3" style="border-radius: 20px;">
  <!-- Kartu profil siswa -->
  <h5 id="namaUser">Hai, Anak!</h5>
</div>

<!-- ❌ SALAH — Terlalu banyak class utility yang membingungkan -->
<div class="card shadow-sm p-3 mb-3 d-flex flex-column align-items-center justify-content-between gap-2 position-relative overflow-hidden">
```

- Gunakan **atribut `id`** untuk elemen yang akan dimanipulasi oleh JS
- Gunakan **class Bootstrap** untuk layout dan komponen UI
- Tambahkan komentar HTML (`<!-- ... -->`) pada setiap blok besar berbahasa Indonesia

### 5.2 CSS (`style.css`)

```css
/* ✅ BENAR — Deklaratif, diberi komentar, mudah dimengerti */
/* === KARTU MATERI === */
.kartu-materi {
  border-radius: 20px;      /* Sudut tumpul ciri khas desain anak */
  background-color: #fff8e7; /* Kuning lembut / pastel */
  transition: transform 0.2s ease;
}
```

- Gunakan **nama class berbahasa Indonesia** atau campuran yang deskriptif (`.kartu-materi`, `.btn-suara`)
- Kelompokkan properti CSS dengan komentar seksi (`/* === NAMA SEKSI === */`)
- Jangan gunakan CSS Variables (`--var`) kecuali benar-benar diperlukan
- Jangan gunakan `@import` untuk font; cukup gunakan font-family system default atau Google Fonts via tag `<link>`

### 5.3 JavaScript (`script.js`)

```javascript
// ✅ BENAR — Fungsi kecil, nama jelas, komentar Indonesia
// Fungsi untuk membunyikan kata dalam bahasa Inggris
function ucapkanKata(kata) {
  const ucapan = new SpeechSynthesisUtterance(kata);
  ucapan.lang = 'en-US';
  ucapan.rate = 0.9; // Sedikit lebih lambat agar mudah didengar anak
  window.speechSynthesis.speak(ucapan);
}

// ❌ SALAH — Arrow function berantai, sulit dibaca mahasiswa baru
const speak = (w, l='en-US', r=0.9) => window.speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(w), {lang:l, rate:r}));
```

- Tulis fungsi dengan kata kunci `function` biasa (bukan arrow function untuk fungsi utama)
- Beri nama variabel dan fungsi yang **deskriptif berbahasa Indonesia/campuran**
- Setiap fungsi wajib diberi komentar 1 baris tentang fungsinya
- Jangan gunakan `async/await`, `Promise`, `fetch`, atau modul ES6 (`import/export`)
- Jangan minify atau obfuscate kode

---

## 6. Aturan Khusus sessionStorage

```javascript
// Menyimpan data sesi pengguna
sessionStorage.setItem('namaAnak', 'Budi');
sessionStorage.setItem('avatarAnak', '🦊');
sessionStorage.setItem('skorBintang', '0');

// Membaca data sesi
const nama = sessionStorage.getItem('namaAnak') || 'Teman';

// Route Guard — cek di awal setiap halaman (kecuali login.html)
function cekSesi() {
  if (!sessionStorage.getItem('namaAnak')) {
    // Jika belum login, kembalikan ke halaman login
    window.location.href = 'login.html';
  }
}
cekSesi(); // Panggil di paling atas script
```

---

## 7. Prinsip Desain Kode

| Prinsip | Penjelasan |
|---|---|
| **Sederhana** | Kode harus bisa dimengerti oleh mahasiswa semester 1 dalam 5 menit |
| **Fungsional** | Setiap fitur harus bekerja nyata, bukan hanya tampilan statis |
| **Presentable** | Kode harus nyaman dibaca saat presentasi di depan dosen/kelas |
| **Tanpa instalasi** | Cukup double-klik file HTML di browser, langsung jalan |
| **Konsisten** | Gunakan gaya penulisan yang sama di seluruh file |

---

## 8. Checklist Sebelum Menyerahkan Kode

Sebelum mengirimkan kode, AI Agent wajib memastikan:

- [ ] Tidak ada `import` / `require` / `module.exports` di JS
- [ ] Tidak ada CDN library tambahan di luar yang sudah ditentukan
- [ ] Semua manipulasi DOM menggunakan `document.getElementById` atau `document.querySelector`
- [ ] Semua teks komentar menggunakan bahasa Indonesia
- [ ] `sessionStorage` digunakan (bukan `localStorage`)
- [ ] Route Guard terpasang di setiap halaman kecuali `login.html`
- [ ] Kode berjalan sempurna saat dibuka via `file:///` (tanpa server)
- [ ] Tidak ada `console.error` merah saat halaman dimuat pertama kali
- [ ] `border-radius: 20px` konsisten pada kartu-kartu utama
- [ ] Web Speech API menggunakan `lang = 'en-US'` dan `rate = 0.9`

---

*Dokumen ini adalah kontrak teknis proyek. Patuhi sepenuhnya.*
