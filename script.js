/* ============================================================
   script.js — Logika JavaScript Fun English Kids
   Berisi: Autentikasi, Route Guard, Suara, Skor, Kuis, Admin
   ============================================================ */


/* ===========================
   ROUTE GUARD
   Cek apakah pengguna sudah login.
   Dipanggil di awal setiap halaman (kecuali login.html).
=========================== */
function cekSesi() {
  var halaman = window.location.pathname;

  // Cek halaman anak (index & belajar)
  if (halaman.indexOf('index') !== -1 || halaman.indexOf('belajar') !== -1) {
    if (!sessionStorage.getItem('namaAnak')) {
      // Belum login → paksa kembali ke login
      window.location.href = 'login.html';
    }
  }

  // Cek halaman admin
  if (halaman.indexOf('admin') !== -1) {
    if (sessionStorage.getItem('roleAdmin') !== 'true') {
      // Bukan admin → paksa kembali ke login
      window.location.href = 'login.html';
    }
  }
}


/* ===========================
   JALANKAN ROUTE GUARD & INISIALISASI
   Dipanggil segera setelah halaman dimuat.
=========================== */
window.addEventListener('DOMContentLoaded', function () {
  // Periksa sesi pengguna
  cekSesi();

  var halaman = window.location.pathname;

  // Inisialisasi halaman yang sesuai
  if (halaman.indexOf('index') !== -1) {
    inisialisasiDashboard();
  }

  if (halaman.indexOf('belajar') !== -1) {
    inisialisasiBelajar();
  }

  if (halaman.indexOf('admin') !== -1) {
    inisialisasiAdmin();
  }
});


/* ============================================================
   SPRINT 1 — AUTENTIKASI & SESI
============================================================ */

// Variabel untuk menyimpan avatar yang dipilih sementara
var avatarDipilih = '';

/* Fungsi: Pilih emoji avatar di halaman login */
function pilihAvatar(elemenYangDiklik) {
  // Hapus class 'terpilih' dari semua avatar dulu
  var semuaAvatar = document.querySelectorAll('.pilihan-avatar');
  semuaAvatar.forEach(function (av) {
    av.classList.remove('terpilih');
  });

  // Tandai avatar yang baru diklik
  elemenYangDiklik.classList.add('terpilih');

  // Simpan nilai emoji ke variabel
  avatarDipilih = elemenYangDiklik.getAttribute('data-emoji');
}


/* Fungsi: Login sebagai Anak */
function loginAnak() {
  var nama = document.getElementById('inputNama').value.trim();
  var errorEl = document.getElementById('errorAnak');
  var pesanEl = document.getElementById('pesanErrorAnak');

  // Validasi: nama harus diisi
  if (!nama) {
    pesanEl.textContent = 'Nama panggilan belum diisi!';
    errorEl.classList.remove('d-none');
    return;
  }

  // Validasi: avatar harus dipilih
  if (!avatarDipilih) {
    pesanEl.textContent = 'Pilih dulu avatar kesukaanmu!';
    errorEl.classList.remove('d-none');
    return;
  }

  // Sembunyikan pesan error jika ada
  errorEl.classList.add('d-none');

  // Simpan data ke sessionStorage
  sessionStorage.setItem('namaAnak', nama);
  sessionStorage.setItem('avatarAnak', avatarDipilih);
  sessionStorage.setItem('skorBintang', '0');

  // Pindah ke dashboard anak
  window.location.href = 'index.html';
}


/* Fungsi: Login sebagai Guru/Admin */
function loginAdmin() {
  var pin = document.getElementById('inputPin').value.trim();
  var errorEl = document.getElementById('errorAdmin');
  var PIN_BENAR = '1234'; // PIN statis — cukup untuk tugas semester 1

  // Validasi PIN
  if (pin !== PIN_BENAR) {
    errorEl.classList.remove('d-none');
    return;
  }

  // Sembunyikan error
  errorEl.classList.add('d-none');

  // Tandai sesi sebagai admin
  sessionStorage.setItem('roleAdmin', 'true');

  // Pindah ke halaman admin
  window.location.href = 'admin.html';
}


/* Fungsi: Logout — hapus semua sesi, kembali ke login */
function logout() {
  sessionStorage.clear();
  window.location.href = 'login.html';
}


/* Fungsi: Ambil skor bintang dari sessionStorage (angka, default 0) */
function ambilSkor() {
  return parseInt(sessionStorage.getItem('skorBintang')) || 0;
}


/* ============================================================
   SPRINT 2 — DASHBOARD ANAK (index.html)
============================================================ */

/* Fungsi: Inisialisasi semua komponen di halaman index.html */
function inisialisasiDashboard() {
  // Ambil data dari sessionStorage
  var nama   = sessionStorage.getItem('namaAnak')   || 'Teman';
  var avatar = sessionStorage.getItem('avatarAnak') || '🐶';
  var skor   = ambilSkor();

  // Tampilkan nama anak
  var elNama = document.getElementById('namaTampil');
  if (elNama) elNama.textContent = nama;

  // Tampilkan avatar
  var elAvatar = document.getElementById('avatarTampil');
  if (elAvatar) elAvatar.textContent = avatar;

  // Update tampilan skor
  updateTampilanSkor(skor);
}


/* Fungsi: Update angka skor dan progress bar */
function updateTampilanSkor(skor) {
  var TARGET_SKOR = 25; // Target bintang untuk mendapat stiker

  // Update angka skor
  var elSkor = document.getElementById('skorTampil');
  if (elSkor) elSkor.innerHTML = skor + ' <i class="bi bi-star-fill"></i>';

  // Hitung persentase progress (maksimal 100%)
  var persen = Math.min(Math.round((skor / TARGET_SKOR) * 100), 100);

  // Update progress bar
  var elProgress = document.getElementById('progressSkor');
  if (elProgress) {
    elProgress.style.width = persen + '%';
    elProgress.textContent = persen + '%';
    elProgress.setAttribute('aria-valuenow', skor);
  }
}


/* ============================================================
   SPRINT 3 — RUANG BELAJAR (belajar.html)
============================================================ */

/* Daftar soal kuis */
var daftarKuis = [
  {
    pertanyaan: 'What color is the sky? 🌤️',
    pilihan: ['Red', 'Blue', 'Yellow', 'Green'],
    jawabanBenar: 'Blue'
  },
  {
    pertanyaan: 'What is "Kucing" in English? 🐱',
    pilihan: ['Dog', 'Bird', 'Cat', 'Fish'],
    jawabanBenar: 'Cat'
  },
  {
    pertanyaan: 'How many fingers do you have on ONE hand? ✋',
    pilihan: ['Three', 'Four', 'Six', 'Five'],
    jawabanBenar: 'Five'
  },
  {
    pertanyaan: 'What do you do when you are hungry? 😋',
    pilihan: ['Run', 'Sleep', 'Eat', 'Jump'],
    jawabanBenar: 'Eat'
  }
];

// Indeks soal yang sedang ditampilkan
var indeksSoal = 0;

// Daftar nama angka 1–10 dalam bahasa Inggris
var namaAngka = ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];

// Warna latar bergantian untuk kotak angka
var warnaAngka = ['#fceef5','#e8f8f5','#fff8e7','#f0eeff','#eef8ff',
                  '#fceef5','#e8f8f5','#fff8e7','#f0eeff','#eef8ff'];

// Warna untuk tiap huruf abjad (berulang)
var warnaAbjad = ['#e74c3c','#e67e22','#f1c40f','#27ae60',
                  '#3498db','#9b59b6','#e74c3c','#e67e22'];


/* Fungsi: Inisialisasi semua konten di halaman belajar.html */
function inisialisasiBelajar() {
  // Update skor di navbar
  var skor = ambilSkor();
  var elNavSkor = document.getElementById('skorNavbar');
  if (elNavSkor) elNavSkor.textContent = skor;

  // Buat baris abjad A–Z
  buatBarisAbjad();

  // Buat grid angka 1–10
  buatGridAngka();

  // Tampilkan soal kuis pertama
  tampilkanSoal();

  // Aktifkan tab modul jika ada parameter URL
  aktivasiTabDariURL();
}


/* Fungsi: Buat kotak-kotak huruf A–Z secara dinamis */
function buatBarisAbjad() {
  var kontainer = document.getElementById('barisAbjad');
  if (!kontainer) return;

  var HTML = '';
  for (var i = 0; i < 26; i++) {
    var huruf   = String.fromCharCode(65 + i); // A=65, B=66, dst.
    var warna   = warnaAbjad[i % warnaAbjad.length];
    HTML += '<span class="kotak-abjad" style="background-color:' + warna + ';">'
          + huruf + '</span>';
  }
  kontainer.innerHTML = HTML;
}


/* Fungsi: Buat grid angka 1–10 dengan tombol suara */
function buatGridAngka() {
  var kontainer = document.getElementById('gridAngka');
  if (!kontainer) return;

  var HTML = '';
  for (var i = 0; i < 10; i++) {
    var angka = i + 1;
    var nama  = namaAngka[i];
    var warna = warnaAngka[i];
    HTML += '<div class="col">'
          +   '<div class="card border-0 shadow-sm text-center p-3 kartu-angka" '
          +        'style="background-color:' + warna + ';">'
          +     '<div class="angka-besar mb-1">' + angka + '</div>'
          +     '<div class="nama-angka mb-2">' + nama + '</div>'
          +     '<button class="btn btn-suara btn-suara-sm mx-auto" '
          +       'onclick="ucapkanKata(\'' + nama + '\')" title="Dengarkan">'
          +       '<i class="bi bi-volume-up-fill"></i>'
          +     '</button>'
          +   '</div>'
          + '</div>';
  }
  kontainer.innerHTML = HTML;
}


/* Fungsi: Aktifkan tab modul tertentu berdasarkan parameter URL
   Contoh: belajar.html?modul=color → langsung buka tab Color */
function aktivasiTabDariURL() {
  var params = new URLSearchParams(window.location.search);
  var modul  = params.get('modul');

  if (modul) {
    var tombolTab = document.getElementById('pill-' + modul);
    if (tombolTab) {
      // Gunakan Bootstrap tab API untuk pindah tab
      var tab = new bootstrap.Tab(tombolTab);
      tab.show();
    }
  }
}


/* Fungsi: Tampilkan soal kuis sesuai indeks saat ini */
function tampilkanSoal() {
  var kontainer = document.getElementById('kontainerKuis');
  if (!kontainer) return;

  // Sembunyikan pesan salah saat ganti soal
  var pesanSalah = document.getElementById('pesanSalah');
  if (pesanSalah) pesanSalah.classList.add('d-none');

  // Cek apakah masih ada soal
  if (indeksSoal >= daftarKuis.length) {
    // Semua soal sudah dijawab
    kontainer.innerHTML = '';
    var pesanSelesai = document.getElementById('pesanSelesai');
    if (pesanSelesai) pesanSelesai.classList.remove('d-none');
    return;
  }

  var soal = daftarKuis[indeksSoal];

  // Buat HTML untuk satu soal
  var HTML = '<div class="mb-3">'
           +   '<p class="text-muted small mb-1">Soal ' + (indeksSoal + 1)
           +     ' dari ' + daftarKuis.length + '</p>'
           +   '<h5 class="fw-bold mb-4">' + soal.pertanyaan + '</h5>';

  // Buat tombol untuk setiap pilihan jawaban
  for (var i = 0; i < soal.pilihan.length; i++) {
    var pilihan = soal.pilihan[i];
    HTML += '<button class="btn-jawaban" onclick="cekJawaban(this, \'' + pilihan + '\')">'
          +   pilihan
          + '</button>';
  }

  HTML += '</div>';
  kontainer.innerHTML = HTML;
}


/* Fungsi: Cek apakah jawaban yang dipilih benar atau salah */
function cekJawaban(tombolDiklik, pilihanUser) {
  var soal          = daftarKuis[indeksSoal];
  var jawabanBenar  = soal.jawabanBenar;
  var pesanSalah    = document.getElementById('pesanSalah');

  // Nonaktifkan semua tombol agar tidak bisa diklik ulang
  var semuaTombol = document.querySelectorAll('.btn-jawaban');
  semuaTombol.forEach(function (btn) {
    btn.disabled = true;
  });

  if (pilihanUser === jawabanBenar) {
    // ✅ JAWABAN BENAR
    tombolDiklik.classList.add('benar');

    // Tambah skor +5 bintang
    tambahSkor(5);

    // Ucapkan selamat dengan suara browser
    ucapkanKata('Great job! Correct answer!');

    // Tampilkan modal selamat
    setTimeout(function () {
      tampilkanModalSelamat();
    }, 400);

    // Pindah ke soal berikutnya setelah modal ditutup
    document.getElementById('modalSelamat').addEventListener('hidden.bs.modal', function () {
      indeksSoal++;
      tampilkanSoal();
    }, { once: true }); // { once: true } agar event hanya terpicu sekali

  } else {
    // ❌ JAWABAN SALAH
    tombolDiklik.classList.add('salah');
    if (pesanSalah) pesanSalah.classList.remove('d-none');

    // Aktifkan kembali tombol setelah 1.5 detik agar bisa mencoba lagi
    setTimeout(function () {
      semuaTombol.forEach(function (btn) {
        btn.disabled = false;
        btn.classList.remove('salah');
      });
      if (pesanSalah) pesanSalah.classList.add('d-none');
    }, 1500);
  }
}


/* Fungsi: Tambah poin ke skor bintang dan perbarui tampilan */
function tambahSkor(poin) {
  // Ambil skor lama
  var skorLama = ambilSkor();
  var skorBaru = skorLama + poin;

  // Simpan skor baru ke sessionStorage
  sessionStorage.setItem('skorBintang', skorBaru.toString());

  // Update tampilan skor di navbar belajar
  var elNavSkor = document.getElementById('skorNavbar');
  if (elNavSkor) elNavSkor.textContent = skorBaru;
}


/* Fungsi: Tampilkan Bootstrap Modal ucapan selamat */
function tampilkanModalSelamat() {
  var skor = ambilSkor();

  // Tampilkan skor terbaru di dalam modal
  var elSkorModal = document.getElementById('skorDiModal');
  if (elSkorModal) elSkorModal.innerHTML = skor + ' <i class="bi bi-star-fill"></i>';

  // Buka modal menggunakan Bootstrap JS API
  var elModal    = document.getElementById('modalSelamat');
  var objekModal = bootstrap.Modal.getOrCreateInstance(elModal); // Pakai ulang modal yang sama
  objekModal.show();
}


/* ============================================================
   FITUR SUARA — WEB SPEECH API
============================================================ */

/* Fungsi: Ucapkan kata dalam bahasa Inggris menggunakan TTS browser */
function ucapkanKata(kata) {
  // Hentikan suara sebelumnya jika masih berjalan
  window.speechSynthesis.cancel();

  // Buat objek ucapan baru
  var ucapan = new SpeechSynthesisUtterance(kata);
  ucapan.lang = 'en-US'; // Aksen bahasa Inggris Amerika
  ucapan.rate = 0.9;      // Kecepatan 90% — lebih lambat agar jelas untuk anak

  // Mainkan suara
  window.speechSynthesis.speak(ucapan);
}


/* ============================================================
   SPRINT 4 — DASHBOARD ADMIN (admin.html)
============================================================ */

/* Fungsi: Inisialisasi halaman admin */
function inisialisasiAdmin() {
  // Tampilkan rekap bintang siswa dari sesi aktif
  tampilkanRekapSiswa();

  // Hitung jumlah kosakata dari isi tabel
  perbaruiTabelKosakata();

  // Siswa aktif: 1 jika ada anak yang login di sesi ini, selain itu 0
  var elSiswa = document.getElementById('jumlahSiswa');
  if (elSiswa) elSiswa.textContent = sessionStorage.getItem('namaAnak') ? 1 : 0;
}


/* Fungsi: Urutkan ulang nomor tabel kosakata & perbarui kartu Total Kosakata */
function perbaruiTabelKosakata() {
  var semuaBaris = document.querySelectorAll('#isiTabelKosakata tr');

  // Tulis ulang nomor 1, 2, 3, ... agar tetap urut setelah ada yang dihapus
  semuaBaris.forEach(function (baris, i) {
    baris.cells[0].textContent = i + 1;
  });

  var elJumlah = document.getElementById('jumlahKosakata');
  if (elJumlah) elJumlah.textContent = semuaBaris.length;
}


/* Fungsi: Tambah kosakata baru ke tabel */
function tambahKosakata() {
  var inputKata  = document.getElementById('inputKataInggris');
  var inputArti  = document.getElementById('inputArtiIndonesia');
  var errorEl    = document.getElementById('errorKosakata');
  var tabelBody  = document.getElementById('isiTabelKosakata');

  var kata = inputKata.value.trim();
  var arti = inputArti.value.trim();

  // Validasi: kedua kolom harus diisi
  if (!kata || !arti) {
    errorEl.classList.remove('d-none');
    return;
  }

  // Sembunyikan error jika ada
  errorEl.classList.add('d-none');

  // Kapitalkan huruf pertama kata
  var kataRapi = kata.charAt(0).toUpperCase() + kata.slice(1).toLowerCase();

  // Buat baris baru di tabel (nomor diisi oleh perbaruiTabelKosakata)
  var baruTR = document.createElement('tr');
  baruTR.innerHTML = '<td></td>'
    + '<td><strong></strong></td>'
    + '<td></td>'
    + '<td class="text-nowrap">'
    +   '<button class="btn btn-sm btn-info text-white me-1">'
    +     '<i class="bi bi-volume-up-fill"></i> Suara'
    +   '</button>'
    +   '<button class="btn btn-sm btn-danger" onclick="hapusBaris(this)">'
    +     '<i class="bi bi-trash-fill"></i>'
    +   '</button>'
    + '</td>';

  // Isi teks pakai textContent agar kata seperti "don't" tidak merusak HTML
  baruTR.querySelector('strong').textContent = kataRapi;
  baruTR.cells[2].textContent = arti;

  // Tombol suara mengucapkan kata baru ini
  baruTR.querySelector('.btn-info').addEventListener('click', function () {
    ucapkanKata(kataRapi);
  });

  // Tambahkan baris ke tabel, lalu perbarui nomor & total
  tabelBody.appendChild(baruTR);
  perbaruiTabelKosakata();

  // Kosongkan form setelah berhasil menambahkan
  inputKata.value = '';
  inputArti.value = '';
  inputKata.focus();
}


/* Fungsi: Hapus baris dari tabel kosakata */
function hapusBaris(tombolHapus) {
  // Dapatkan elemen <tr> yang berisi tombol hapus ini
  var baris = tombolHapus.closest('tr');
  if (baris) {
    baris.remove();
    perbaruiTabelKosakata(); // Nomor & total ikut diperbarui
  }
}


/* Fungsi: Tampilkan rekap bintang siswa aktif di tabel admin */
function tampilkanRekapSiswa() {
  var tabelBody = document.getElementById('tabelRekap');
  if (!tabelBody) return;

  // Ambil data siswa aktif dari sessionStorage
  var nama   = sessionStorage.getItem('namaAnak');
  var avatar = sessionStorage.getItem('avatarAnak') || '🐶';
  var skor   = ambilSkor();

  if (!nama) {
    // Jika tidak ada siswa aktif, tampilkan pesan kosong
    tabelBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">'
                        + 'Belum ada siswa yang login sesi ini.'
                        + '</td></tr>';
    return;
  }

  // Tentukan label level berdasarkan skor
  var labelLevel = '';
  if (skor >= 20) {
    labelLevel = '<span class="badge bg-success"><i class="bi bi-trophy-fill me-1"></i>Juara</span>';
  } else if (skor >= 10) {
    labelLevel = '<span class="badge bg-warning text-dark"><i class="bi bi-star-fill me-1"></i>Bintang</span>';
  } else {
    labelLevel = '<span class="badge bg-info text-white"><i class="bi bi-award-fill me-1"></i>Pemula</span>';
  }

  // Buat baris rekap
  tabelBody.innerHTML = '<tr>'
    + '<td>1</td>'
    + '<td><strong></strong></td>'
    + '<td style="font-size:1.3rem;">' + avatar + '</td>'
    + '<td><span class="fw-bold" style="color:#f39c12;">' + skor + ' <i class="bi bi-star-fill"></i></span></td>'
    + '<td>' + labelLevel + '</td>'
    + '</tr>';

  // Nama diisi pakai textContent agar aman dari karakter khusus
  tabelBody.querySelector('strong').textContent = nama;
}
