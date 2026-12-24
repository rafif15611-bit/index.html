# -*- coding: utf-8 -*-
"""Data awal (seed) diskusi komunitas DESACODE.

Isi diskusi sengaja sama dengan seed di js/community.js agar pengalaman mode
lokal dan mode backend terasa konsisten. Waktu dibuat dihitung mundur dari
saat seeding menggunakan ``hours_ago``.
"""

SEED_THREADS = [
    {
        "id": "seed-1",
        "title": "Dari mana sebaiknya mulai belajar web sebagai pemula total?",
        "body": "Aku belum pernah menulis kode sama sekali dan ingin belajar web. Apakah harus menguasai HTML sampai mendalam dulu, atau langsung belajar HTML, CSS, dan JavaScript bersamaan? Mohon saran urutan yang realistis untuk belajar 1 jam per hari.",
        "channel": "tanya",
        "tags": ["pemula", "web", "html"],
        "author": "Rani Puspita",
        "role": "Pembelajar",
        "hours_ago": 5,
        "likes": 18,
        "solved": False,
        "replies": [
            {
                "id": "seed-r1",
                "author": "Dimas Ardi",
                "body": "Mulai dari HTML dasar 1–2 pekan sampai nyaman membuat struktur halaman. Setelah itu CSS dasar untuk layout, baru JavaScript. Yang penting setiap konsep langsung dipraktikkan ke halaman kecil.",
                "hours_ago": 4.2,
            },
            {
                "id": "seed-r2",
                "author": "Sinta Maharani",
                "body": "Aku setuju. Jangan menunggu sempurna sebelum pindah materi. Buat target kecil: minggu ini satu halaman profil sederhana, minggu depan tambahkan gaya dan tombol interaktif.",
                "hours_ago": 3.6,
            },
            {
                "id": "seed-r3",
                "author": "Rani Puspita",
                "body": "Terima kasih! Jadi rencanaku mulai dari HTML sambil sedikit demi sedikit mengenal CSS. Setelah itu baru masuk JavaScript.",
                "hours_ago": 1.1,
            },
        ],
    },
    {
        "id": "seed-2",
        "title": "Kode JavaScript jalan di console tapi tidak muncul di halaman",
        "body": "Aku menulis document.getElementById('hasil') lalu mengubah textContent-nya. Di console tidak ada error, tapi teks di halaman tetap kosong. Elemen dengan id hasil ada di HTML. Kira-kira apa yang sering terlewat?",
        "channel": "tanya",
        "tags": ["javascript", "dom", "debugging"],
        "author": "Bagas Pratama",
        "role": "Pembelajar",
        "hours_ago": 25,
        "likes": 9,
        "solved": True,
        "replies": [
            {
                "id": "seed-r4",
                "author": "Nadia Putri",
                "body": "Cek posisi tag script. Kalau script ada di head tanpa defer, DOM belum siap saat kode dijalankan sehingga hasilnya null. Pindahkan ke akhir body atau bungkus dengan DOMContentLoaded.",
                "hours_ago": 24,
            },
            {
                "id": "seed-r5",
                "author": "Bagas Pratama",
                "body": "Benar saja, script-ku di head dan belum pakai defer. Setelah dipindah ke bawah body langsung muncul. Terima kasih!",
                "hours_ago": 23.4,
            },
        ],
    },
    {
        "id": "seed-3",
        "title": "Proyek pertama untuk portofolio: apa yang paling berdampak?",
        "body": "Aku sudah selesai belajar HTML, CSS, dan JavaScript dasar. Sekarang bingung mau membuat proyek apa untuk portofolio pertama. Lebih baik membuat banyak proyek kecil atau satu proyek yang benar-benar rapi?",
        "channel": "proyek",
        "tags": ["proyek", "portofolio", "web"],
        "author": "Sinta Maharani",
        "role": "Anggota Komunitas",
        "hours_ago": 50,
        "likes": 24,
        "solved": False,
        "replies": [
            {
                "id": "seed-r6",
                "author": "Fajar Nugroho",
                "body": "Untuk portofolio pertama, satu proyek kecil yang selesai dan bisa dipakai lebih baik daripada lima proyek setengah jadi. Coba website portofolio pribadi atau aplikasi catatan sederhana.",
                "hours_ago": 48,
            },
            {
                "id": "seed-r7",
                "author": "Dewi Kartika",
                "body": "Tambahkan README yang menjelaskan masalah, solusi, dan apa yang kamu pelajari. Perekrut atau mentor sering menilai cara kamu berpikir, bukan hanya tampilan.",
                "hours_ago": 45,
            },
            {
                "id": "seed-r8",
                "author": "Sinta Maharani",
                "body": "Ide website portofolio pribadi sepertinya cocok. Aku akan mulai dari situ dan menulis catatan prosesnya di README.",
                "hours_ago": 41,
            },
        ],
    },
    {
        "id": "seed-4",
        "title": "Pengalaman menyelesaikan jalur Linux di sela-sela pekerjaan",
        "body": "Aku baru menyelesaikan jalur Linux & Sistem Operasi dengan belajar 45 menit setiap pagi sebelum kerja. Bagian tersulit bagiku adalah administrasi layanan dan membaca log. Tapi setelah membiasakan diri melihat systemctl status dan journalctl, rasanya jauh lebih percaya diri.",
        "channel": "karier",
        "tags": ["linux", "pengalaman", "belajar"],
        "author": "Dimas Ardi",
        "role": "Anggota Komunitas",
        "hours_ago": 74,
        "likes": 31,
        "solved": False,
        "replies": [
            {
                "id": "seed-r9",
                "author": "Rani Puspita",
                "body": "Terima kasih sudah berbagi. Aku juga sering stuck saat membaca log. Ada tips supaya tidak cepat menyerah?",
                "hours_ago": 70,
            },
            {
                "id": "seed-r10",
                "author": "Dimas Ardi",
                "body": "Mulai dari pesan error paling atas, catat waktu kejadiannya, lalu cari pesan yang sama di dokumentasi atau forum. Biasanya pola errornya berulang, lama-lama jadi familier.",
                "hours_ago": 68,
            },
        ],
    },
    {
        "id": "seed-5",
        "title": "Etika pakai AI saat mengerjakan tugas — boleh sampai mana?",
        "body": "Aku memakai AI untuk membantu memahami pesan error dan menjelaskan konsep. Kadang aku juga minta contoh kode. Menurut teman-teman, batas wajar memakai AI saat belajar itu di mana? Apakah meminta contoh kode masih dianggap belajar?",
        "channel": "diskusi",
        "tags": ["ai", "etika", "belajar"],
        "author": "Nadia Putri",
        "role": "Pembelajar",
        "hours_ago": 98,
        "likes": 15,
        "solved": False,
        "replies": [
            {
                "id": "seed-r11",
                "author": "Bagas Pratama",
                "body": "Menurutku aman selama kamu bisa menjelaskan setiap baris kode yang kamu pakai. Kalau belum paham, minta AI menjelaskan, lalu tutup jawabannya dan coba tulis ulang sendiri.",
                "hours_ago": 96,
            },
            {
                "id": "seed-r12",
                "author": "Fajar Nugroho",
                "body": "Dan jangan tempel data pribadi atau kode rahasia dari tempat kerja. Selain itu, tetap cek lisensi dan kebenaran kodenya sebelum dipakai.",
                "hours_ago": 93,
            },
        ],
    },
]
