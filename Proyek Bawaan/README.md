# DESACODE

**Belajar Lokal, Berkembang Global.** — *Learn. Build. Innovate.*

DESACODE adalah platform belajar coding dan teknologi berbahasa Indonesia yang **gratis, open-source, dan berbasis praktik**. Materi disusun dalam 7 jalur belajar dan 28 modul yang runtut—dari HTML, Python, dan Linux sampai jaringan, keamanan siber, database, dan AI—lengkap dengan Code Playground, Project Lab, kuis interaktif, Tech News, forum komunitas, dan dasbor progres belajar.

Antarmuka memakai tema gelap secara bawaan (dengan mode terang), animasi logo saat pertama dibuka, serta font dan ikon yang disajikan secara lokal tanpa dependensi eksternal.

---

## Fitur

| Fitur | Ringkasan |
| --- | --- |
| **Beranda** | Hero dengan jendela kode beranimasi, jalur belajar, langkah belajar, demo editor mini, modul unggulan, dan CTA. |
| **Jelajahi Materi** | Cari, saring per kategori dan level, urutkan, dan lihat 28 modul beserta status selesai. Filter tersimpan di URL. |
| **Learning Path** | Peta 7 jalur belajar dengan capaian pembelajaran, urutan modul, proyek akhir, dan progres tiap jalur. |
| **Halaman Modul** | Materi bertahap, tujuan pembelajaran, contoh kode tersorot, tabel referensi, latihan, ringkasan, dan tanda selesai. |
| **Code Playground** | Editor HTML/CSS/JS dengan pratinjau langsung di iframe sandbox, konsol, 4 template, draf otomatis, dan unduh HTML. |
| **Project Lab** | 7 proyek nyata, 35 langkah dengan checklist yang tersimpan otomatis dan modal detail proyek. |
| **Quiz Interaktif** | 3 set kuis (18 soal) dengan pembahasan tiap jawaban, skor terbaik, dan pengulangan. |
| **Tech News** | 6 artikel teknologi berbahasa Indonesia dengan topik pilihan dan modal baca. |
| **Komunitas** | Forum dengan 5 channel, pencarian, tag, suka, balasan, dan pembuatan diskusi. Mode lokal atau backend Flask. |
| **Progres Belajar** | Ring total, statistik, progres tiap jalur, aktivitas terbaru, rekomendasi langkah berikutnya, skor kuis, dan reset. |
| **Dokumentasi** | Panduan memulai, menjalankan, struktur proyek, format data, referensi API, penyimpanan, kontribusi, dan FAQ. |
| **Tentang** | Cerita, visi & misi, nilai, audiens, dan roadmap pengembangan 2026–2027. |
| **Tema & Responsif** | Mode gelap/terang (tersimpan di peramban), drawer navigasi seluler, dan tata letak responsif hingga layar 360px. |
| **Animasi Logo** | Intro logo DESACODE sekali per sesi, dapat dilewati, dan menghormati `prefers-reduced-motion`. |

Semua fitur belajar dapat digunakan **tanpa akun, tanpa biaya, dan tanpa iklan**. Progres tersimpan di peramban melalui `localStorage`.

---

## Teknologi

- **Frontend:** HTML5, CSS3 (token warna, komponen modular), JavaScript murni tanpa framework/bundler.
- **Backend (opsional):** Python 3 + Flask, SQLite (pustaka standar `sqlite3`).
- **Data:** `data/courses.json` sebagai sumber kurikulum; salinan cadangan `js/courses-data.js` untuk mode `file://`.
- **Hosting:** Situs statis dapat diunggah ke GitHub Pages/Netlify; backend Flask dapat dijalankan di server Python mana pun.

Palet warna: Navy `#101827`, Blue `#1D4ED8`, Light Blue `#60A5FA`, White `#F8FAFC`, Gray `#94A3B8`.
Font lokal: Plus Jakarta Sans dan JetBrains Mono (SIL Open Font License).

---

## Struktur Proyek

```text
.
├── index.html                 # Beranda
├── 404.html                   # Halaman tidak ditemukan
├── pages/
│   ├── courses.html           # Jelajahi materi
│   ├── learning-path.html     # Peta jalur belajar (?path=id)
│   ├── lesson.html            # Baca modul (?slug=slug)
│   ├── playground.html        # Code Playground
│   ├── projects.html          # Project Lab (?project=id)
│   ├── quiz.html              # Kuis (?set=id)
│   ├── news.html              # Tech News
│   ├── community.html         # Forum komunitas
│   ├── progress.html          # Dasbor progres belajar
│   ├── documentation.html     # Dokumentasi
│   └── about.html             # Tentang DESACODE
├── css/
│   ├── style.css              # Token, reset, header, footer, intro, hero halaman
│   ├── components.css         # Komponen tiap halaman & fitur
│   └── responsive.css         # Breakpoint tablet & ponsel
├── js/
│   ├── theme.js               # Tema gelap/terang (dimuat di <head>)
│   ├── intro.js               # Animasi logo pembuka (dimuat di <head>)
│   ├── icons.js               # Sprite ikon SVG
│   ├── main.js                # Utilitas bersama: window.Desa (modal, toast, salin, reveal)
│   ├── navigation.js          # Drawer navigasi & tombol tema
│   ├── progress-store.js      # Penyimpanan progres (window.DesaProgress)
│   ├── courses-data.js        # Salinan data kurikulum (dihasilkan skrip)
│   ├── courses.js             # Beranda, jelajahi, learning path, modul
│   ├── playground.js          # Code Playground
│   ├── projects.js            # Project Lab
│   ├── quiz.js                # Kuis interaktif
│   ├── news.js                # Tech News
│   ├── community.js           # Forum komunitas (lokal + backend)
│   ├── progress.js            # Dasbor progres
│   └── docs.js                # Scrollspy dokumentasi & FAQ
├── data/
│   └── courses.json           # Sumber kebenaran: meta, kategori, jalur, 28 modul
├── assets/
│   ├── fonts/                 # plus-jakarta-sans-latin.woff2, jetbrains-mono-latin.woff2
│   ├── icons/                 # favicon.svg
│   └── images/                # logo-mark.svg, og-cover.svg
├── backend/
│   ├── app.py                 # Aplikasi Flask: API + penyaji berkas statis
│   ├── database.py            # Skema, koneksi, dan operasi SQLite
│   ├── seed_data.py           # 5 diskusi awal komunitas
│   └── routes/
│       ├── __init__.py        # Registrasi blueprint & koneksi per request
│       ├── courses.py         # /api/courses, /api/paths
│       ├── progress.py        # /api/progress/<client_id>
│       └── community.py       # /api/community/threads...
├── scripts/
│   └── sync_data.py           # courses.json → courses-data.js
├── docs/
│   └── CONTRIBUTING.md        # Panduan kontribusi
├── requirements.txt
├── LICENSE                    # MIT
└── README.md
```

---

## Menjalankan Secara Lokal

### 1. Mode statis (tanpa backend)

Cukup jalankan server berkas statis dari akar proyek:

```bash
python3 -m http.server 8000
# Buka http://localhost:8000
```

Mode ini cocok untuk membaca materi, mencoba Playground, mengerjakan proyek dan kuis, serta memakai komunitas dalam **mode lokal** (diskusi disimpan di `localStorage`). Halaman juga dapat dibuka langsung lewat `file://` karena data kurikulum memiliki salinan cadangan di `js/courses-data.js`.

### 2. Mode lengkap (Flask + SQLite)

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python3 backend/app.py
# Buka http://127.0.0.1:5000
```

Server Flask menyajikan seluruh situs sekaligus API di bawah `/api`. Saat pertama dijalankan, `backend/desacode.db` dibuat otomatis dan diisi 5 diskusi awal komunitas. Halaman komunitas mendeteksi backend lewat `GET /api/health`; bila tersedia, diskusi tersimpan ke database dan dapat diakses bersama.

Variabel lingkungan yang didukung:

| Variabel | Bawaan | Keterangan |
| --- | --- | --- |
| `HOST` | `127.0.0.1` | Alamat ikat server Flask. |
| `PORT` | `5000` | Port server Flask. |
| `DESACODE_DB` | `backend/desacode.db` | Lokasi berkas SQLite. |

---

## Data Kurikulum

Seluruh isi kurikulum berasal dari `data/courses.json`: 7 kategori/jalur, 28 modul, dan masing-masing modul berisi `objectives`, `blocks`, `exercise`, serta `summary`. Setelah menyunting berkas tersebut, jalankan:

```bash
python3 scripts/sync_data.py          # tulis ulang js/courses-data.js
python3 scripts/sync_data.py --check  # hanya periksa kesamaan (exit 1 bila berbeda)
```

Salinan `js/courses-data.js` dipakai sebagai cadangan ketika `fetch("data/courses.json")` gagal, misalnya saat berkas HTML dibuka lewat `file://`.

| Jalur | Modul | Fokus |
| --- | --- | --- |
| Web Development | 4 | HTML, CSS, JavaScript, React & Node.js |
| Programming | 4 | Python, algoritma & struktur data, Java, C++ |
| Linux & Sistem Operasi | 4 | Pengenalan Linux, terminal, instalasi, administrasi sistem |
| Networking | 5 | Dasar jaringan, IP & subnetting, DNS, HTTP/HTTPS, perangkat |
| Cybersecurity | 4 | Keamanan digital, keamanan jaringan, OWASP, etika & lab legal |
| Database & Backend | 4 | SQL, desain skema, API Flask, deployment |
| AI & Teknologi Masa Depan | 3 | Machine learning, otomasi Python, tren teknologi 2027 |

---

## Referensi API Backend

Semua endpoint mengembalikan JSON. Kesalahan dikembalikan sebagai `{"error": "pesan"}`.

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/api/health` | Status server, versi, jumlah modul, jalur, dan diskusi. |
| `GET` | `/api/courses` | Daftar modul; mendukung query `category`, `level`, dan `q`. |
| `GET` | `/api/paths` | Daftar jalur belajar beserta urutan modulnya. |
| `GET` | `/api/progress/<client_id>` | Mengambil state progres tersimpan (`404` bila belum ada). |
| `PUT` | `/api/progress/<client_id>` | Menyimpan state progres (objek JSON, maks. 64 KB). |
| `GET` | `/api/community/threads` | Daftar diskusi komunitas beserta balasan. |
| `POST` | `/api/community/threads` | Membuat diskusi baru (`201`). |
| `GET` | `/api/community/threads/<thread_id>` | Detail satu diskusi. |
| `POST` | `/api/community/threads/<thread_id>/replies` | Menambah balasan. |
| `POST` | `/api/community/threads/<thread_id>/like` | Menambah jumlah suka. |

Contoh cepat:

```bash
curl http://127.0.0.1:5000/api/health
curl "http://127.0.0.1:5000/api/courses?category=web&level=Pemula"
curl -X POST http://127.0.0.1:5000/api/community/threads \
  -H "Content-Type: application/json" \
  -d '{"title":"Cara memulai belajar Python?","body":"Aku belum pernah coding, modul mana yang cocok untuk pemula?","channel":"tanya","author":"Nadia","tags":["python","pemula"]}'
```

Catatan penyimpanan di frontend:

| Kunci | Media | Isi |
| --- | --- | --- |
| `desacode-theme` | `localStorage` | `dark` atau `light`. |
| `desacode-intro-seen` | `sessionStorage` | Penanda animasi logo sudah tampil di sesi ini. |
| `desacode-progress-v1` | `localStorage` | Modul selesai, skor kuis, langkah proyek, aktivitas. |
| `desacode-playground-draft-v1` | `localStorage` | Draf kode Playground. |
| `desacode-community-v1` | `localStorage` | Diskusi komunitas mode lokal. |

---

## Deployment

### Situs statis (GitHub Pages, Netlify, Cloudflare Pages, dll.)

Unggah berkas situs: `index.html`, `404.html`, `pages/`, `css/`, `js/`, `data/`, dan `assets/`. Tidak diperlukan langkah build. Semua tautan internal memakai jalur relatif sehingga dapat dilayani dari subfolder (misalnya `https://<pengguna>.github.io/<repo>/`).

### Backend terpisah

Jalankan `backend/app.py` di layanan Python (Railway, Render, Fly.io, VPS) dengan `pip install -r requirements.txt`. Jika frontend statis dan backend berada di origin berbeda, definisikan basis API sebelum `js/community.js` dimuat:

```html
<script>window.DESACODE_API_BASE = "https://api.contoh.id/api";</script>
```

API sudah mengirim header CORS `Access-Control-Allow-Origin: *` untuk rute `/api/*`.

---

## Roadmap 2026–2027

- **Q2 2026 — Fondasi & Peluncuran:** 7 jalur, 28 modul, Playground, Project Lab, kuis, Tech News, komunitas mode lokal, progres, tema, dan desain responsif. *(v1.0 — selesai)*
- **Q3 2026 — Backend & Komunitas Tersinkron:** API Flask, SQLite, seed diskusi, deteksi backend otomatis, dan sinkronisasi data.
- **Q4 2026 — Kedalaman & Kualitas Materi:** modul lanjutan terpilih, lebih banyak proyek dengan rubrik mandiri, penyempurnaan aksesibilitas.
- **Q1 2027 — Pengalaman Belajar Adaptif:** rekomendasi urutan modul, ringkasan kemajuan mingguan, mode belajar untuk koneksi lambat.
- **Q2–Q3 2027 — Ekosistem & Kontribusi:** jalur baru berdasarkan kebutuhan komunitas, sinkronisasi progres opsional lintas perangkat, paket materi untuk guru/fasilitator.

Roadmap bersifat rencana yang dapat berubah berdasarkan masukan komunitas.

---

## Kontribusi & Lisensi

Kontribusi sangat terbuka—baik berupa perbaikan salah ketik, modul baru, perbaikan antarmuka, maupun pengembangan backend. Baca panduan lengkap di [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md).

Proyek ini dirilis di bawah [lisensi MIT](LICENSE) © 2026 DESACODE Contributors.

## Kredit

- **Font:** [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) dan [JetBrains Mono](https://www.jetbrains.com/lp/mono/) — SIL Open Font License 1.1, disajikan lokal di `assets/fonts/`.
- **Ikon & logo:** dibuat khusus untuk DESACODE sebagai SVG di `assets/` dan `js/icons.js`.
