/* ==========================================================================
   DESACODE — news.js
   Tech News: artikel unggulan, filter topik, kartu berita, dan modal baca.
   ========================================================================== */
(function () {
  "use strict";

  var ARTICLES = [
    {
      id: "ai-di-alat-kerja",
      title: "AI Generatif di Alat Kerja: Peluang atau Distraksi?",
      category: "ai",
      categoryLabel: "AI & Teknologi",
      accent: "#F472B6",
      icon: "sparkles",
      glyph: "AI",
      date: "2026-12-18T12:00:00",
      readTime: 7,
      author: "Tim Editorial DESACODE",
      featured: true,
      excerpt: "Asisten AI bisa mempercepat penulisan dan pemrograman, tetapi tanpa kebiasaan kritis ia mudah menjadi distraksi mahal. Ini cara memakainya dengan sehat.",
      points: [
        "Gunakan AI untuk mempercepat draf dan eksplorasi, bukan menggantikan pemahaman.",
        "Selalu verifikasi fakta, kode, dan lisensi sebelum dipakai di pekerjaan nyata.",
        "Jangan memasukkan data pribadi atau rahasia ke layanan AI publik."
      ],
      body: [
        "Alat berbasis AI generatif kini mudah ditemukan di dalam editor kode, aplikasi catatan, hingga peramban. Bagi pembelajar, godaannya jelas: minta jawaban instan lalu lanjut ke tugas berikutnya. Namun kecepatan tanpa pemahaman bisa membuat fondasi pengetahuan rapuh.",
        "Cara paling sehat adalah memperlakukan AI seperti rekan diskusi yang belum tentu benar. Minta ia menjelaskan konsep dengan analogi, membandingkan dua pendekatan, atau membuat contoh soal. Setelah itu, uji sendiri jawabannya dengan dokumentasi resmi dan eksperimen kecil.",
        "Untuk pekerjaan nyata, kebiasaan memeriksa ulang menjadi wajib. Kode yang dihasilkan AI bisa saja memakai pustaka yang sudah tidak dirawat, menyalin lisensi yang tidak sesuai, atau memiliki celah keamanan. Jadikan tinjauan manusia sebagai langkah terakhir sebelum apa pun dipublikasikan.",
        "Terakhir, tetap jaga batas privasi. Jangan pernah menempelkan kata sandi, data pelanggan, atau dokumen internal ke layanan yang tidak kamu kendalikan. AI yang bermanfaat adalah AI yang dipakai dengan sadar akan risikonya."
      ]
    },
    {
      id: "dasar-jaringan-era-cloud",
      title: "Kenapa Dasar Jaringan Masih Penting di Era Cloud",
      category: "networking",
      categoryLabel: "Networking",
      accent: "#34D399",
      icon: "network",
      glyph: "NET",
      date: "2026-12-10T12:00:00",
      readTime: 6,
      author: "Tim Editorial DESACODE",
      excerpt: "Cloud menyembunyikan banyak kerumitan, tetapi troubleshooting tetap bermuara pada IP, DNS, routing, dan port. Ini alasan fundamental jaringan tak lekang waktu.",
      points: [
        "Masalah cloud sering berakar pada konfigurasi jaringan: subnet, firewall, atau DNS.",
        "Memahami alur paket membuat diagnosis error lebih cepat dan terarah.",
        "Pengetahuan jaringan membantu memilih arsitektur yang aman dan hemat biaya."
      ],
      body: [
        "Layanan cloud membuat pembuatan server terasa seperti menekan satu tombol. Di balik layar, tetap ada alamat IP, subnet, tabel routing, kelompok keamanan, dan catatan DNS yang menentukan apakah aplikasi bisa diakses atau tidak.",
        "Ketika aplikasi tiba-tiba tidak bisa dihubungi, orang yang memahami alur paket akan bertanya secara sistematis: apakah DNS mengarah ke alamat yang benar, apakah port terbuka, apakah firewall mengizinkan sumbernya, dan apakah rute kembali tersedia. Urutan pemeriksaan ini jauh lebih efektif daripada menebak-nebak.",
        "Dasar jaringan juga membantumu mengambil keputusan arsitektur. Memisahkan jaringan publik dan privat, membatasi port yang terbuka, serta memahami cara kerja beban dan cache membuat sistem lebih aman dan mudah dirawat.",
        "Karena itu, jangan lewati subnetting, DNS, dan HTTP saat mengejar sertifikasi cloud. Keduanya saling melengkapi, bukan saling menggantikan."
      ]
    },
    {
      id: "sql-atau-nosql",
      title: "SQL atau NoSQL? Cara Memilih Sesuai Kebutuhan",
      category: "database",
      categoryLabel: "Database",
      accent: "#38BDF8",
      icon: "database",
      glyph: "SQL",
      date: "2026-12-02T12:00:00",
      readTime: 6,
      author: "Tim Editorial DESACODE",
      excerpt: "Tidak ada database yang selalu terbaik. Mulailah dari bentuk data, pola akses, dan kebutuhan konsistensi sebelum memilih SQL atau NoSQL.",
      points: [
        "SQL cocok ketika data terstruktur dan hubungan antarentitas penting.",
        "NoSQL fleksibel untuk data dokumen, kunci-nilai, atau grafik dengan pola akses tertentu.",
        "Pilihan database sebaiknya mengikuti kebutuhan aplikasi, bukan tren semata."
      ],
      body: [
        "Pertanyaan \"SQL atau NoSQL?\" sering muncul terlalu cepat, sebelum kebutuhan aplikasi jelas. Padahal keduanya adalah alat dengan trade-off berbeda. Database relasional (SQL) unggul dalam data terstruktur, transaksi, dan integritas relasi. NoSQL menawarkan fleksibilitas skema serta model khusus untuk dokumen, pasangan kunci-nilai, kolom lebar, atau graf.",
        "Mulailah dengan memetakan data. Apakah entitasmu saling berhubungan erat, seperti pengguna, pesanan, dan pembayaran? Apakah kamu butuh transaksi yang konsisten? Jika ya, database relasional biasanya pilihan paling aman. Sebaliknya, jika data lebih mirip dokumen utuh dengan struktur yang sering berubah, database dokumen bisa lebih nyaman.",
        "Pola akses juga menentukan. Sistem yang harus melayani jutaan pembacaan sederhana dengan latensi sangat rendah mungkin memerlukan penyimpanan kunci-nilai atau cache. Namun jangan lupa, banyak proyek kecil justru lebih mudah dirawat dengan satu database relasional yang dipahami tim.",
        "Untuk pembelajar, menguasai SQL adalah investasi besar karena konsepnya dipakai di hampir semua sistem. Setelah itu, pelajari NoSQL ketika kebutuhan spesifik benar-benar muncul."
      ]
    },
    {
      id: "kebiasaan-kode-aman",
      title: "Kebiasaan Menulis Kode yang Aman Sejak Hari Pertama",
      category: "cybersecurity",
      categoryLabel: "Cybersecurity",
      accent: "#FB7185",
      icon: "shield",
      glyph: "SEC",
      date: "2026-11-24T12:00:00",
      readTime: 7,
      author: "Tim Editorial DESACODE",
      excerpt: "Keamanan bukan tambahan di akhir proyek. Validasi input, kelola rahasia dengan benar, dan terapkan prinsip hak minimum sejak awal.",
      points: [
        "Validasi semua masukan pengguna di sisi server, bukan hanya di browser.",
        "Simpan rahasia dan kredensial di variabel lingkungan, bukan di kode sumber.",
        "Terapkan prinsip hak minimum dan perbarui dependensi secara berkala."
      ],
      body: [
        "Banyak celah keamanan lahir dari kebiasaan sederhana: mempercayai masukan pengguna, menuliskan kata sandi di kode, atau memberi akses berlebihan agar cepat. Kabar baiknya, kebiasaan baik juga bisa dibangun sejak awal dan menjadi refleks.",
        "Mulailah dari validasi. Setiap data yang datang dari luar—formulir, parameter URL, API pihak ketiga—harus dianggap tidak tepercaya. Validasi di browser berguna untuk pengalaman pengguna, tetapi pemeriksaan sebenarnya wajib dilakukan di server. Untuk query database, gunakan parameter terikat agar injeksi sulit terjadi.",
        "Rahasia seperti kunci API dan kata sandi database tidak boleh masuk repositori. Gunakan variabel lingkungan dan berkas contoh tanpa nilai asli. Jika tanpa sengaja rahasia sempat terunggah, segera ganti nilainya, bukan sekadar menghapus commit.",
        "Terapkan juga prinsip hak minimum pada akun layanan dan database. Berikan izin seperlunya, catat aktivitas penting, dan perbarui pustaka secara teratur. Keamanan yang baik adalah hasil dari kebiasaan kecil yang konsisten."
      ]
    },
    {
      id: "belajar-linux-aman",
      title: "Belajar Linux Tanpa Takut Merusak Sistem",
      category: "linux",
      categoryLabel: "Linux",
      accent: "#FBBF24",
      icon: "terminal",
      glyph: "LNX",
      date: "2026-11-15T12:00:00",
      readTime: 5,
      author: "Tim Editorial DESACODE",
      excerpt: "Mesin virtual, snapshot, dan kebiasaan membaca sebelum menekan Enter membuat proses belajar Linux menjadi aman dan menyenangkan.",
      points: [
        "Gunakan mesin virtual atau WSL agar eksperimen tidak merusak sistem utama.",
        "Buat snapshot sebelum mengubah konfigurasi penting.",
        "Biasakan memahami setiap perintah sebelum menjalankannya dengan sudo."
      ],
      body: [
        "Ketakutan merusak komputer sering menjadi penghalang terbesar pemula Linux. Padahal dengan persiapan yang tepat, kesalahan justru menjadi bagian paling berharga dari proses belajar.",
        "Langkah pertama adalah memisahkan ruang eksperimen. Mesin virtual seperti VirtualBox, layanan cloud kecil, atau WSL di Windows memungkinkanmu mencoba perintah dengan bebas. Buat snapshot sebelum mengubah konfigurasi penting agar kamu bisa kembali ke kondisi semula dalam hitungan detik.",
        "Kedua, biasakan membaca sebelum menjalankan. Perintah dengan sudo dapat mengubah berkas sistem secara permanen. Jika menemukan perintah dari internet, pahami dulu setiap argumennya dan pastikan sumbernya tepercaya.",
        "Ketiga, dokumentasikan apa yang kamu lakukan. Catatan singkat tentang perintah, hasil, dan cara memperbaiki masalah akan menjadi referensi berharga saat kamu menghadapi kasus serupa di kemudian hari."
      ]
    },
    {
      id: "belajar-web-2027",
      title: "Panduan Belajar Web 2027: Kembali ke Fundamental",
      category: "web",
      categoryLabel: "Web Development",
      accent: "#60A5FA",
      icon: "code",
      glyph: "WEB",
      date: "2026-11-06T12:00:00",
      readTime: 6,
      author: "Tim Editorial DESACODE",
      excerpt: "Framework datang dan pergi, tetapi HTML semantik, CSS yang rapi, JavaScript dasar, serta aksesibilitas tetap menjadi bekal paling tahan lama.",
      points: [
        "Kuasai HTML semantik, CSS layout, dan JavaScript dasar sebelum mengejar framework.",
        "Bangun proyek kecil secara rutin dan publikasikan untuk mendapatkan umpan balik.",
        "Pelajari aksesibilitas, performa, dan keamanan dasar sebagai bagian dari kebiasaan."
      ],
      body: [
        "Dunia pengembangan web bergerak cepat, tetapi pola yang bertahan justru yang paling mendasar. HTML semantik menentukan struktur dan aksesibilitas, CSS mengatur tata letak dan adaptasi layar, sedangkan JavaScript menghidupkan interaksi. Ketiganya tidak tergantikan oleh framework apa pun.",
        "Untuk tahun 2027, fokuslah pada kualitas dasar: membuat halaman yang cepat dimuat, ramah pengguna keyboard dan pembaca layar, serta mudah dirawat. Pelajari cara membaca dokumentasi resmi dan pesan error di DevTools, karena dua keterampilan ini akan menghemat banyak waktu.",
        "Setelah dasar kuat, barulah pilih satu framework yang relevan dengan tujuanmu. Prinsipnya sama: kerjakan satu proyek nyata dari awal sampai terbit, lalu refleksikan apa yang berhasil dan apa yang membingungkan.",
        "Belajar web bukan soal menghafal semua teknologi, melainkan melatih cara berpikir sistematis dalam membangun pengalaman yang bermanfaat bagi pengguna."
      ]
    }
  ];

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var featuredBox = document.getElementById("newsFeatured");
    var grid = document.getElementById("newsGrid");
    var filtersBox = document.getElementById("newsFilters");
    var countEl = document.getElementById("newsCount");
    if (!grid || !featuredBox) return;

    var activeCategory = "all";
    var dateFmt = window.Desa.formatDate;

    function featuredArticle() {
      for (var i = 0; i < ARTICLES.length; i++) if (ARTICLES[i].featured) return ARTICLES[i];
      return ARTICLES[0];
    }

    function categories() {
      var seen = {}, list = [];
      ARTICLES.forEach(function (a) {
        if (!seen[a.category]) { seen[a.category] = true; list.push({ id: a.category, label: a.categoryLabel, count: 0, accent: a.accent }); }
      });
      list.forEach(function (cat) {
        cat.count = ARTICLES.filter(function (a) { return a.category === cat.id; }).length;
      });
      return list;
    }

    function renderFilters() {
      if (!filtersBox) return;
      var cats = categories();
      var html = '<button class="chip' + (activeCategory === "all" ? " is-active" : "") + '" type="button" data-news-filter="all" aria-pressed="' + (activeCategory === "all") + '">Semua topik <span class="chip__count">' + ARTICLES.length + "</span></button>";
      html += cats.map(function (cat) {
        var active = activeCategory === cat.id;
        return '<button class="chip' + (active ? " is-active" : "") + '" type="button" data-news-filter="' + window.Desa.attr(cat.id) + '" aria-pressed="' + active + '">' + window.Desa.esc(cat.label) + ' <span class="chip__count">' + cat.count + "</span></button>";
      }).join("");
      filtersBox.innerHTML = html;
    }

    function metaHtml(a, withBadge) {
      return (
        (withBadge ? '<span class="badge badge--cat" style="--accent:' + window.Desa.esc(a.accent) + '">' + window.Desa.esc(a.categoryLabel) + "</span>" : "") +
        "<span>" + window.Desa.icon("calendar") + window.Desa.esc(dateFmt(a.date)) + "</span>" +
        "<span>" + window.Desa.icon("clock") + a.readTime + " menit baca</span>"
      );
    }

    function renderFeatured() {
      var show = activeCategory === "all";
      featuredBox.hidden = !show;
      if (!show) return;
      var a = featuredArticle();
      featuredBox.innerHTML =
        '<article class="news-featured card reveal is-visible" style="--accent:' + window.Desa.esc(a.accent) + '">' +
          '<div class="news-cover">' +
            '<span class="news-cover__badge">' + window.Desa.icon("star") + "Artikel unggulan</span>" +
            '<span class="news-cover__icon">' + window.Desa.icon(a.icon) + "</span>" +
            '<span class="news-cover__watermark" aria-hidden="true">' + window.Desa.esc(a.glyph) + "</span>" +
          "</div>" +
          '<div class="news-featured__body">' +
            '<div class="news-meta">' + metaHtml(a, true) + "</div>" +
            "<h2>" + window.Desa.esc(a.title) + "</h2>" +
            "<p>" + window.Desa.esc(a.excerpt) + "</p>" +
            '<div class="news-meta"><span>' + window.Desa.icon("user") + window.Desa.esc(a.author) + "</span></div>" +
            '<div><button class="btn btn-primary" type="button" data-news-open="' + window.Desa.attr(a.id) + '">Baca artikel ' + window.Desa.icon("arrow-right") + "</button></div>" +
          "</div>" +
        "</article>";
    }

    function cardHtml(a, i) {
      return (
        '<article class="news-card card card--hover reveal is-visible" style="--accent:' + window.Desa.esc(a.accent) + ';--delay:' + (i * 50) + 'ms">' +
          '<div class="news-card__cover" data-glyph="' + window.Desa.attr(a.glyph) + '" style="--accent:' + window.Desa.esc(a.accent) + '" aria-hidden="true">' + window.Desa.icon(a.icon) + "</div>" +
          '<div class="news-card__meta">' +
            '<span class="badge badge--cat" style="--accent:' + window.Desa.esc(a.accent) + '">' + window.Desa.esc(a.categoryLabel) + "</span>" +
            '<span class="fine-print">' + window.Desa.icon("calendar") + " " + window.Desa.esc(dateFmt(a.date)) + "</span>" +
          "</div>" +
          '<h3><button type="button" data-news-open="' + window.Desa.attr(a.id) + '">' + window.Desa.esc(a.title) + "</button></h3>" +
          "<p>" + window.Desa.esc(a.excerpt) + "</p>" +
          '<div class="news-card__foot">' +
            "<span>" + window.Desa.icon("clock") + a.readTime + " menit baca</span>" +
            '<button class="news-card__read" type="button" data-news-open="' + window.Desa.attr(a.id) + '">Baca ' + window.Desa.icon("arrow-right") + "</button>" +
          "</div>" +
        "</article>"
      );
    }

    function renderGrid() {
      var feat = featuredArticle();
      var list = activeCategory === "all"
        ? ARTICLES.filter(function (a) { return a.id !== feat.id; })
        : ARTICLES.filter(function (a) { return a.category === activeCategory; });
      if (countEl) countEl.textContent = activeCategory === "all" ? ARTICLES.length + " artikel · 1 unggulan" : list.length + " artikel";
      if (list.length) {
        grid.innerHTML = list.map(cardHtml).join("");
      } else {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="empty-state__icon">' + window.Desa.icon("newspaper") + "</span><h3>Belum ada artikel di topik ini</h3><p>Pilih topik lain atau tampilkan semua artikel.</p></div>";
      }
    }

    function openArticle(id) {
      var a = null;
      for (var i = 0; i < ARTICLES.length; i++) if (ARTICLES[i].id === id) a = ARTICLES[i];
      if (!a) return;
      var body =
        '<div class="news-reader__top" style="--accent:' + window.Desa.esc(a.accent) + '">' +
          '<span class="icon-tile">' + window.Desa.icon(a.icon) + "</span>" +
          "<div><h2>" + window.Desa.esc(a.title) + "</h2>" +
            '<div class="news-meta"><span>' + window.Desa.icon("calendar") + window.Desa.esc(dateFmt(a.date)) + "</span>" +
            "<span>" + window.Desa.icon("clock") + a.readTime + " menit baca</span>" +
            "<span>" + window.Desa.icon("user") + window.Desa.esc(a.author) + "</span></div>" +
          "</div>" +
        "</div>" +
        '<div class="news-reader__points"><h3>Poin penting</h3><ul>' +
          a.points.map(function (p) { return "<li>" + window.Desa.icon("check") + "<span>" + window.Desa.esc(p) + "</span></li>"; }).join("") +
        "</ul></div>" +
        '<div class="prose">' + a.body.map(function (p) { return "<p>" + window.Desa.esc(p) + "</p>"; }).join("") + "</div>" +
        '<p class="news-reader__note">Artikel ini disusun sebagai bahan belajar. Selalu rujuk dokumentasi resmi untuk keputusan teknis yang kritis.</p>';

      window.Desa.openModal({
        size: "wide",
        eyebrow: a.categoryLabel,
        title: "Tech News",
        body: body
      });
    }

    if (filtersBox) {
      filtersBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-news-filter]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-news-filter");
        renderFilters();
        renderFeatured();
        renderGrid();
      });
    }

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-news-open]");
      if (trigger) openArticle(trigger.getAttribute("data-news-open"));
    });

    renderFilters();
    renderFeatured();
    renderGrid();
  });
})();
