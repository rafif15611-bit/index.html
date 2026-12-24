# Panduan Kontribusi DESACODE

Terima kasih sudah tertarik membantu DESACODE tumbuh! Proyek ini adalah ruang belajar terbuka untuk siapa pun yang ingin belajar teknologi berbahasa Indonesia. Kontribusi tidak harus berupa kode—perbaikan salah ketik, penjelasan yang lebih jernih, ide modul baru, atau laporan bug sama berharganya.

## Kode Etik

- **Ramah pemula.** Hindari merendahkan pertanyaan atau kesalahan. Setiap orang pernah berada di titik nol.
- **Jujur dan spesifik.** Saat melaporkan masalah, sertakan langkah reproduksi, halaman/URL, peramban, dan pesan galat bila ada.
- **Hormati karya orang lain.** Jangan menyalin materi berhak cipta tanpa izin dan cantumkan sumber bila mengutip.
- **Jaga privasi.** Jangan menyertakan data pribadi, token, atau kredensial di issue maupun pull request.

## Jenis Kontribusi

| Jenis | Lokasi utama | Catatan |
| --- | --- | --- |
| Perbaikan materi / modul baru | `data/courses.json` + `js/courses-data.js` | Selalu jalankan `python3 scripts/sync_data.py` setelah menyunting JSON. |
| Perbaikan antarmuka | `css/`, `pages/*.html`, `index.html` | Uji mode gelap & terang serta layar ponsel. |
| Fitur/logika frontend | `js/*.js` | Tanpa dependensi eksternal; ikuti pola IIFE dan utilitas `window.Desa`. |
| Backend & API | `backend/` | Perbarui dokumentasi API di `pages/documentation.html` bila menambah rute. |
| Artikel Tech News | `js/news.js` | Bahasa Indonesia, ringkas, relevan untuk pembelajar. |
| Proyek baru | `js/projects.js` | Lima langkah jelas dengan hasil yang bisa diuji. |
| Diskusi komunitas awal | `backend/seed_data.py`, `js/community.js` | Jaga nada ramah dan bebas spam. |

## Menyiapkan Lingkungan

```bash
# 1) Fork lalu klon repositori, kemudian masuk ke foldernya
# 2) Jalankan mode statis untuk pengembangan antarmuka
python3 -m http.server 8000

# 3) Untuk pekerjaan backend, siapkan lingkungan Python
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python3 backend/app.py             # http://127.0.0.1:5000
```

Tidak ada Node.js, bundler, atau langkah build. Sunting berkas, muat ulang peramban, selesai.

## Menambah atau Mengubah Modul

1. Buka `data/courses.json`. Struktur tingkat atas: `meta`, `categories`, `paths`, `courses`.
2. Setiap modul memiliki kunci: `slug`, `title`, `category`, `path`, `order`, `level`, `duration` (menit), `sessions`, `description`, `tags`, `featured`, `objectives`, `blocks`, `exercise`, `summary`.
3. Blok materi yang didukung: `p` (paragraf), `h` (subjudul), `p` dengan `strong`/`code` inline, `list` (`items`), `table` (`headers`, `rows`), `code` (`language`, `code`), `steps` (`title`, `items`), `tip` dan `warning` (`title`, `text`).
4. Bahasa kode yang didukung penyorotan sintaks: `bash`, `python`, `javascript`, `sql`, `html`, `css`, `text`, `java`, `cpp`, `http`, `jsx`, `nginx`, `ini`.
5. Tambahkan `slug` modul ke `modules` pada jalur yang sesuai di `paths` (urutan array menentukan urutan modul di Learning Path).
6. Jalankan sinkronisasi dan pemeriksaan:

```bash
python3 scripts/sync_data.py
python3 scripts/sync_data.py --check
```

7. Buka halaman Jelajahi, Learning Path, dan `pages/lesson.html?slug=<slug>` untuk memastikan modul tampil benar tanpa galat di konsol peramban.

> Jangan menyunting `js/courses-data.js` secara manual. Berkas itu dihasilkan dari `data/courses.json`.

## Menambah atau Mengubah Halaman

- Semua halaman berbagi header, navigasi, dan footer yang sama. Salin struktur dari halaman lain yang setara dan pertahankan kelas CSS yang sudah ada.
- Atribut pada `<body>`:
  - `data-base=""` untuk halaman di akar (`index.html`, `404.html`).
  - `data-base="../"` untuk halaman di `pages/`.
  - `data-page="<nama>"` sesuai kunci navigasi (`home`, `courses`, `learning-path`, `playground`, `projects`, `quiz`, `news`, `community`, `documentation`, `about`); gunakan nilai lain (mis. `progress`) bila halaman tidak punya item navigasi.
- Urutan skrip di akhir `<body>`: `js/icons.js`, `js/main.js`, `js/navigation.js`, `js/progress-store.js`, lalu skrip khusus halaman (mis. `js/courses-data.js` + `js/courses.js`). `js/theme.js` dan `js/intro.js` dimuat di `<head>`.
- Halaman yang memakai `courses.js` wajib memuat `js/courses-data.js` lebih dulu.
- Tautan antarhalaman dari `pages/` menggunakan jalur relatif tanpa `pages/` (mis. `courses.html`), sedangkan dari akar memakai `pages/courses.html`.
- Jika menambah item navigasi atau footer, ubah semua halaman agar konsisten dan perbarui `NAV` di `js/courses.js` bila perlu.

## Gaya Kode

### HTML
- Bahasa dokumen `lang="id"`, encoding UTF-8, sertakan `meta description` yang unik.
- Gunakan elemen semantik (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- Setiap tombol ikon wajib memiliki `aria-label`; ikon dekoratif memakai `aria-hidden="true"`.
- Gunakan `loading="lazy"` hanya untuk gambar di bawah lipatan; logo dan aset utama dimuat normal.

### CSS
- Gunakan token yang tersedia di `css/style.css` (`--brand`, `--brand-2`, `--surface`, `--border`, `--text`, `--text-muted`, `--radius`, `--shadow-*`, `--accent` untuk warna aksen lokal). Jangan menulis nilai warna baru bila token sudah ada.
- Kelas mengikuti pola BEM ringan: `.blok__elemen--modifier`.
- Pastikan tampilan benar di `[data-theme="light"]` dan pada mode gelap bawaan.
- Media query tambahan diletakkan di `css/responsive.css`, bukan di tengah komponen.
- Hormati `prefers-reduced-motion` untuk animasi baru.

### JavaScript
- Tanpa dependensi eksternal; gunakan JavaScript murni (ES5-compatible untuk skrip inti) di dalam IIFE `(function () { "use strict"; ... })();`.
- Gunakan utilitas `window.Desa` (`qs`, `qsa`, `esc`, `attr`, `icon`, `getQuery`, `debounce`, `readStore`, `writeStore`, `formatDuration`, `formatDate`, `timeAgo`, `toast`, `copyText`, `openModal`, `closeModal`, `confirm`).
- Gunakan `window.DesaProgress` untuk semua operasi progres (jangan menulis langsung ke `localStorage` dengan kunci `desacode-progress-v1`).
- Semua teks dari pengguna wajib melewati `Desa.esc` sebelum disisipkan ke `innerHTML`.
- Ikon harus terdaftar di `js/icons.js`; panggil dengan `Desa.icon("nama-ikon")`.
- Setelah mengubah progres, pancarkan event `desa:progress` (sudah dilakukan oleh `DesaProgress`).

### Python (Backend)
- Ikuti PEP 8; gunakan `database.py` untuk operasi SQL dan blueprint di `backend/routes/` untuk rute.
- Validasi semua input; kembalikan galat dalam format `{"error": "pesan"}` dengan kode status yang tepat.
- Gunakan parameter terikat (`?`) pada query SQLite, jangan menyusun SQL dengan format string.
- Koneksi per request didapat lewat `get_db()` dari `backend/routes/__init__.py`.

## Daftar Periksa Pengujian

Sebelum mengirim pull request, pastikan:

- [ ] Tidak ada galat di konsol peramban pada halaman yang diubah (termasuk setelah memuat ulang dan berpindah halaman).
- [ ] Navigasi, tautan footer, dan tautan internal mengarah ke halaman yang ada.
- [ ] Tampilan baik di mode gelap dan terang, pada lebar desktop (~1440px) dan ponsel (~390px).
- [ ] Navigasi papan ketik berfungsi: tautan lewati, drawer seluler (Escape menutup), modal, dan tombol tema.
- [ ] Progres tersimpan dan terbaca kembali setelah memuat ulang (modul, kuis, langkah proyek, reset).
- [ ] `python3 scripts/sync_data.py --check` lulus bila data kurikulum berubah.
- [ ] Untuk perubahan backend, uji endpoint terkait (200/201, 400, 404) dan pastikan halaman komunitas terhubung ke server.
- [ ] Untuk perubahan skema database, hapus `backend/desacode.db` lalu jalankan ulang server untuk memastikan inisialisasi dan seed berjalan bersih.

Contoh pengujian cepat backend:

```bash
python3 backend/app.py &
curl -s http://127.0.0.1:5000/api/health
curl -s "http://127.0.0.1:5000/api/courses?category=web" | head -c 300
curl -s -X POST http://127.0.0.1:5000/api/community/threads \
  -H "Content-Type: application/json" \
  -d '{"title":"Uji coba diskusi baru","body":"Ini adalah isi diskusi uji coba yang cukup panjang.","channel":"diskusi","author":"Penguji","tags":["uji"]}'
```

## Commit & Pull Request

- Buat branch dari branch utama: `fitur/nama-singkat` atau `perbaikan/nama-singkat`.
- Satu pull request sebaiknya fokus pada satu hal agar mudah ditinjau.
- Tulis pesan commit yang jelas, misalnya:
  - `Tambah modul: Pengenalan Docker untuk Pemula`
  - `Perbaiki: tombol salin tidak berfungsi di Safari`
  - `Backend: validasi panjang balasan komunitas`
- Jelaskan di deskripsi PR: apa yang berubah, mengapa, dan bagaimana cara mengujinya. Sertakan tangkapan layar untuk perubahan tampilan.
- Pembaruan dokumentasi (`README.md`, `pages/documentation.html`, `docs/`) dilakukan dalam pull request yang sama bila perilaku publik ikut berubah.

## Melaporkan Masalah

Saat membuka laporan bug, sertakan:

1. Judul singkat yang deskriptif.
2. Langkah reproduksi (1–5 langkah).
3. Hasil yang diharapkan dan hasil yang terjadi.
4. Peramban + versi, sistem operasi, dan mode (statis, file://, atau Flask).
5. Pesan galat dari konsol peramban atau terminal server bila ada.

Untuk usulan fitur atau modul baru, tuliskan masalah yang ingin diselesaikan dan siapa yang paling terbantu.

## Lisensi Kontribusi

Dengan mengirimkan kontribusi, kamu menyetujui bahwa karyamu dilisensikan di bawah **MIT License** yang sama dengan proyek ini (lihat `LICENSE`). Kamu menjamin bahwa materi yang kamu kirimkan adalah karyamu sendiri atau memiliki lisensi yang kompatibel.

Terima kasih telah membantu DESACODE tetap gratis, terbuka, dan bermanfaat.
