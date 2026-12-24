/* ==========================================================================
   DESACODE — projects.js
   Project Lab: daftar proyek, filter kategori, modal detail, dan checklist
   langkah pengerjaan yang tersimpan di progres lokal.
   ========================================================================== */
(function () {
  "use strict";

  var PROJECTS = [
    {
      id: "portofolio-web",
      title: "Website Portofolio Pribadi",
      category: "web",
      level: "Pemula",
      duration: 180,
      icon: "code",
      accent: "#60A5FA",
      description: "Bangun portofolio responsif berisi profil, karya, dan formulir kontak yang bisa kamu bagikan ke siapa saja.",
      stack: ["HTML Semantik", "CSS Modern", "JavaScript", "Responsif"],
      outcomes: [
        "Menyusun struktur HTML semantik yang mudah diakses",
        "Membuat tata letak responsif dengan Flexbox dan Grid",
        "Menambahkan interaksi kecil seperti menu seluler dan validasi formulir",
        "Menerbitkan situs statis ke hosting gratis"
      ],
      steps: [
        { title: "Siapkan aset dan kerangka halaman", desc: "Kumpulkan foto profil, deskripsi singkat, dan daftar 3 karya. Buat kerangka HTML dengan bagian header, tentang, karya, dan kontak." },
        { title: "Bangun tata letak responsif", desc: "Gunakan CSS Grid untuk galeri karya dan Flexbox untuk navigasi. Uji tampilan pada lebar 360px, 768px, dan 1280px." },
        { title: "Tambahkan interaksi JavaScript", desc: "Buat menu seluler yang bisa dibuka-tutup dan tombol kembali ke atas. Pastikan semua elemen bisa diakses lewat keyboard." },
        { title: "Validasi formulir kontak", desc: "Tambahkan pemeriksaan nama, email, dan pesan sebelum formulir dikirim. Tampilkan pesan kesalahan yang jelas di dekat kolom." },
        { title: "Publikasikan dan minta masukan", desc: "Unggah ke GitHub Pages atau Netlify, lalu minta satu teman mencoba membuka tautannya dan memberi masukan tampilan." }
      ],
      tip: "Mulailah dari versi paling sederhana yang bisa dibuka di browser. Perbaiki bertahap, jangan menunggu sempurna."
    },
    {
      id: "kalkulator-python",
      title: "Kalkulator & Konversi Interaktif",
      category: "programming",
      level: "Pemula",
      duration: 90,
      icon: "terminal",
      accent: "#A78BFA",
      description: "Buat program Python yang mengolah input pengguna, melakukan validasi, dan menampilkan hasil secara interaktif di terminal.",
      stack: ["Python", "Fungsi", "Validasi Input", "CLI"],
      outcomes: [
        "Membaca input pengguna dan mengubahnya ke tipe data yang tepat",
        "Memecah logika ke dalam fungsi yang mudah diuji",
        "Menangani kesalahan input tanpa membuat program berhenti mendadak",
        "Menyusun menu program yang jelas dan ramah pengguna"
      ],
      steps: [
        { title: "Rancang menu dan operasi", desc: "Tentukan operasi yang didukung: tambah, kurang, kali, bagi, serta konversi suhu. Tulis daftar menu di kertas atau komentar kode." },
        { title: "Tulis fungsi inti", desc: "Buat fungsi hitung(a, b, operator) dan konversi_suhu(nilai, arah). Uji tiap fungsi secara terpisah sebelum digabungkan." },
        { title: "Tangani input tidak valid", desc: "Gunakan try/except untuk angka dan cek pembagian nol. Tampilkan pesan yang menjelaskan cara memperbaiki input." },
        { title: "Rapikan alur program", desc: "Bungkus alur utama dalam fungsi main(), tampilkan menu berulang, dan sediakan pilihan keluar yang jelas." },
        { title: "Uji skenario nyata", desc: "Coba minimal 8 skenario: angka negatif, nol, huruf, desimal, dan operator salah. Catat hasil yang diharapkan vs aktual." }
      ],
      tip: "Jika program terasa rumit, pecah satu fungsi menjadi dua fungsi kecil yang masing-masing punya satu tanggung jawab."
    },
    {
      id: "server-lab-linux",
      title: "Server Lab Pribadi",
      category: "linux",
      level: "Menengah",
      duration: 150,
      icon: "server",
      accent: "#FBBF24",
      description: "Siapkan mesin Linux virtual, kelola pengguna dan layanan, lalu dokumentasikan konfigurasinya seperti admin sungguhan.",
      stack: ["Linux VM", "SSH", "Systemd", "Nginx"],
      outcomes: [
        "Menginstal dan mengonfigurasi mesin virtual Linux dengan aman",
        "Mengelola pengguna, grup, izin berkas, dan autentikasi SSH",
        "Menjalankan layanan web Nginx dan memeriksa lognya",
        "Menulis dokumentasi konfigurasi yang bisa diulang orang lain"
      ],
      steps: [
        { title: "Siapkan mesin virtual", desc: "Buat VM Linux (misalnya Ubuntu Server) dengan VirtualBox. Catat alokasi RAM, disk, dan alamat IP lokalnya." },
        { title: "Amankan akses SSH", desc: "Buat pengguna non-root dengan sudo, pasang kunci SSH, nonaktifkan login root dan password, lalu uji koneksi baru." },
        { title: "Konfigurasi firewall dasar", desc: "Izinkan hanya port SSH dan HTTP. Periksa aturan dengan perintah status firewall dan pastikan kebijakan default menolak koneksi lain." },
        { title: "Pasang dan jalankan Nginx", desc: "Instal Nginx, ganti halaman bawaan dengan halaman HTML buatanmu, lalu kelola layanan dengan systemctl." },
        { title: "Dokumentasikan langkah", desc: "Tulis README berisi spesifikasi VM, daftar perintah penting, lokasi konfigurasi, dan cara memeriksa log layanan." }
      ],
      tip: "Ambil snapshot VM sebelum mengubah konfigurasi penting. Jika ada kesalahan, kamu bisa kembali ke kondisi baik tanpa mengulang semuanya."
    },
    {
      id: "jaringan-kantor",
      title: "Rancangan Jaringan Kantor Kecil",
      category: "networking",
      level: "Menengah",
      duration: 120,
      icon: "network",
      accent: "#34D399",
      description: "Buat skema jaringan untuk 20 perangkat lengkap dengan pembagian subnet, DNS, dan alokasi IP yang terdokumentasi.",
      stack: ["Subnetting", "Topologi", "DNS", "Dokumentasi"],
      outcomes: [
        "Menghitung pembagian subnet untuk kebutuhan kantor kecil",
        "Menggambar topologi fisik dan logis yang mudah dipahami",
        "Menentukan alamat IP, gateway, dan server DNS untuk tiap perangkat",
        "Menjelaskan alur paket saat pengguna membuka situs internal"
      ],
      steps: [
        { title: "Kumpulkan kebutuhan", desc: "Daftar 20 perangkat: komputer staf, printer, server berkas, access point, dan router. Tandai mana yang butuh IP statis." },
        { title: "Hitung subnet dan alokasi IP", desc: "Gunakan blok 192.168.10.0/24 atau blok lain yang sesuai. Bagi menjadi subnet staf, tamu, dan server, lalu catat rentang yang dapat dipakai." },
        { title: "Gambar topologi", desc: "Buat diagram topologi di kertas atau aplikasi diagram. Beri label router, switch, access point, dan segmen jaringan." },
        { title: "Definisikan layanan inti", desc: "Tentukan gateway, DNS internal, dan aturan dasar Wi-Fi tamu yang terpisah dari jaringan staf." },
        { title: "Tulis dokumen rancangan", desc: "Susun dokumen 2–3 halaman berisi tabel alokasi IP, diagram, asumsi, dan rekomendasi pengembangan." }
      ],
      tip: "Selalu sisakan alamat IP cadangan di setiap subnet. Kebutuhan kantor biasanya bertambah lebih cepat dari perkiraan awal."
    },
    {
      id: "audit-keamanan",
      title: "Audit Keamanan Aplikasi Web",
      category: "cybersecurity",
      level: "Lanjutan",
      duration: 140,
      icon: "shield",
      accent: "#FB7185",
      description: "Periksa aplikasi latihan di lab legal, catat temuan berdasarkan OWASP Top 10, dan tulis rekomendasi perbaikan yang bisa ditindaklanjuti.",
      stack: ["OWASP Top 10", "Lab Legal", "Laporan", "Prioritas Risiko"],
      outcomes: [
        "Membedakan pengujian pada lab legal dan pengujian tanpa izin",
        "Memeriksa kerentanan umum seperti injeksi, akses tak sah, dan XSS",
        "Menilai dampak dan kemungkinan setiap temuan",
        "Menulis laporan audit yang jelas beserta langkah perbaikan"
      ],
      steps: [
        { title: "Siapkan lab dan izin", desc: "Gunakan aplikasi latihan yang memang dibuat rentan, seperti proyek lokal atau platform latihan resmi. Catat ruang lingkup dan batasannya." },
        { title: "Petakan permukaan aplikasi", desc: "Catat halaman, formulir, endpoint, serta mekanisme autentikasi. Buat daftar hal yang perlu diperiksa tanpa menyerang layanan pihak lain." },
        { title: "Uji kerentanan terpandu", desc: "Periksa input formulir, kontrol akses, konfigurasi sesi, dan header keamanan. Simpan bukti berupa tangkapan layar dan langkah reproduksi." },
        { title: "Nilai dan kelompokkan temuan", desc: "Beri label risiko tinggi, sedang, atau rendah. Jelaskan dampak nyata bagi pengguna dan pemilik aplikasi." },
        { title: "Tulis laporan dan rekomendasi", desc: "Susun ringkasan eksekutif, daftar temuan, bukti, rekomendasi perbaikan, dan prioritas tindak lanjut." }
      ],
      tip: "Etika adalah bagian dari keahlian. Jangan pernah menguji sistem yang bukan milikmu atau tanpa izin tertulis."
    },
    {
      id: "rest-api-flask",
      title: "REST API Catatan Sederhana",
      category: "database",
      level: "Menengah",
      duration: 160,
      icon: "database",
      accent: "#38BDF8",
      description: "Bangun API untuk membuat, membaca, mengubah, dan menghapus catatan, lengkap dengan validasi dan database SQLite.",
      stack: ["Python", "Flask", "SQLite", "REST", "Validasi"],
      outcomes: [
        "Merancang endpoint REST dan format respons JSON yang konsisten",
        "Membuat skema tabel serta query CRUD ke SQLite",
        "Memvalidasi input dan mengembalikan kode status HTTP yang tepat",
        "Menguji API secara sistematis dan mendokumentasikan cara pakainya"
      ],
      steps: [
        { title: "Rancang sumber daya catatan", desc: "Tentukan field catatan (id, judul, isi, dibuat_pada) dan endpoint /api/notes untuk GET, POST, PUT, DELETE." },
        { title: "Siapkan database SQLite", desc: "Buat skema tabel dan fungsi koneksi. Pisahkan query ke modul kecil agar rute tetap mudah dibaca." },
        { title: "Bangun endpoint CRUD", desc: "Implementasikan rute Flask: daftar catatan, detail, tambah, ubah, dan hapus. Kembalikan 404 bila id tidak ditemukan." },
        { title: "Tambahkan validasi dan status", desc: "Tolak judul kosong atau terlalu panjang dengan 400, kembalikan 201 saat membuat data baru, dan 204 saat menghapus." },
        { title: "Uji dan dokumentasikan", desc: "Uji semua endpoint dengan curl atau REST Client. Tulis README berisi contoh request, respons, dan cara menjalankan server." }
      ],
      tip: "Konsistenlah pada format respons. Semua sukses memakai kunci data yang sama, semua error memakai kunci error yang sama."
    },
    {
      id: "asisten-otomasi-file",
      title: "Asisten Otomasi File",
      category: "ai",
      level: "Pemula",
      duration: 100,
      icon: "sparkles",
      accent: "#F472B6",
      description: "Buat skrip Python yang merapikan folder unduhan berdasarkan jenis file, mencetak laporan, dan bisa dijalankan berulang dengan aman.",
      stack: ["Python", "pathlib", "shutil", "Otomasi"],
      outcomes: [
        "Mengelompokkan file berdasarkan ekstensi menggunakan pustaka standar",
        "Membuat mode simulasi sebelum memindahkan berkas sungguhan",
        "Mencatat hasil pemindahan dan menangani nama file yang bentrok",
        "Menjelaskan prinsip otomasi yang aman dan bisa diperiksa"
      ],
      steps: [
        { title: "Tentukan aturan pengelompokan", desc: "Petakan ekstensi ke folder: Gambar, Dokumen, Audio, Video, Arsip, dan Lainnya. Tulis aturannya di kamus Python." },
        { title: "Baca isi folder dengan aman", desc: "Gunakan pathlib untuk mendaftar file di folder latihan. Buat folder tujuan hanya saat diperlukan." },
        { title: "Tambahkan mode simulasi", desc: "Buat opsi dry_run yang hanya mencetak rencana pemindahan. Periksa keluarannya sebelum menjalankan mode nyata." },
        { title: "Pindahkan dan tangani bentrok", desc: "Gunakan shutil.move. Jika nama file sudah ada di tujuan, tambahkan akhiran angka alih-alih menimpa file lama." },
        { title: "Buat laporan ringkas", desc: "Catat jumlah file yang dipindahkan per kategori dan tampilkan ringkasan di akhir program." }
      ],
      tip: "Uji otomasi pada salinan folder terlebih dahulu. Mode simulasi adalah kebiasaan yang menyelamatkan banyak berkas penting."
    }
  ];

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var grid = document.getElementById("projectsGrid");
    if (!grid) return;

    var filtersBox = document.getElementById("projectFilters");
    var countEl = document.getElementById("projectsCount");
    var categories = {};
    var activeCategory = "all";
    var currentModal = null;
    var activeProject = null;

    if (window.DESACODE_DATA && Array.isArray(window.DESACODE_DATA.categories)) {
      window.DESACODE_DATA.categories.forEach(function (cat) { categories[cat.id] = cat; });
    }

    function projectById(id) {
      for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i];
      return null;
    }

    function catOf(p) {
      return categories[p.category] || { id: p.category, name: p.category, accent: p.accent, shortName: p.category };
    }

    function progressOf(p) {
      var steps = window.DesaProgress ? window.DesaProgress.getProjectSteps(p.id) : [];
      var done = steps.filter(function (n) { return n >= 0 && n < p.steps.length; }).length;
      var total = p.steps.length;
      return { done: done, total: total, percent: total ? Math.round((done / total) * 100) : 0, complete: total > 0 && done >= total, steps: steps };
    }

    function buildFilters() {
      if (!filtersBox) return;
      var used = {};
      PROJECTS.forEach(function (p) { used[p.category] = (used[p.category] || 0) + 1; });
      var html = '<button class="chip is-active" type="button" data-project-filter="all" aria-pressed="true">Semua proyek <span class="chip__count">' + PROJECTS.length + "</span></button>";
      Object.keys(used).forEach(function (id) {
        var cat = categories[id] || { name: id };
        html += '<button class="chip" type="button" data-project-filter="' + window.Desa.attr(id) + '" aria-pressed="false">' + window.Desa.esc(cat.shortName || cat.name) + ' <span class="chip__count">' + used[id] + "</span></button>";
      });
      filtersBox.innerHTML = html;
      filtersBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-project-filter]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-project-filter");
        window.Desa.qsa("[data-project-filter]", filtersBox).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderGrid();
      });
    }

    function cardHtml(p, i) {
      var cat = catOf(p);
      var prog = progressOf(p);
      var state = prog.complete ? " is-complete" : prog.done > 0 ? " is-started" : "";
      return (
        '<article class="project-card card card--hover reveal is-visible' + state + '" style="--accent:' + window.Desa.esc(p.accent) + ';--delay:' + (i * 45) + 'ms">' +
          '<div class="project-card__top">' +
            '<span class="icon-tile" style="--accent:' + window.Desa.esc(p.accent) + '">' + window.Desa.icon(p.icon) + "</span>" +
            '<div class="project-card__badges">' +
              '<span class="badge badge--cat">' + window.Desa.esc(cat.name) + "</span>" +
              '<span class="level level--' + p.level.toLowerCase() + '">' + p.level + "</span>" +
            "</div>" +
          "</div>" +
          "<h3>" + window.Desa.esc(p.title) + "</h3>" +
          '<p class="project-card__desc">' + window.Desa.esc(p.description) + "</p>" +
          '<div class="project-card__outcomes">' + p.stack.slice(0, 3).map(function (s) { return "<span>" + window.Desa.esc(s) + "</span>"; }).join("") + "</div>" +
          '<div class="project-card__progress">' +
            '<div class="project-card__progress-head"><span>Progres langkah</span><strong>' + prog.done + "/" + prog.total + (prog.complete ? " · Selesai" : "") + "</strong></div>" +
            '<div class="progress-track" role="progressbar" aria-label="Progres proyek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + prog.percent + '"><span style="width:' + prog.percent + '%"></span></div>' +
          "</div>" +
          '<div class="project-card__foot">' +
            "<span>" + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(p.duration)) + "</span>" +
            '<button class="btn btn-sm ' + (prog.complete ? "btn-outline" : "btn-primary") + '" type="button" data-project-open="' + window.Desa.attr(p.id) + '">' +
              (prog.complete ? "Lihat proyek" : prog.done > 0 ? "Lanjutkan" : "Mulai proyek") + " " + window.Desa.icon("arrow-right") +
            "</button>" +
          "</div>" +
        "</article>"
      );
    }

    function visibleProjects() {
      return PROJECTS.filter(function (p) { return activeCategory === "all" || p.category === activeCategory; });
    }

    function renderGrid() {
      var list = visibleProjects();
      if (countEl) countEl.textContent = list.length + " dari " + PROJECTS.length + " proyek";
      if (!list.length) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="empty-state__icon">' + window.Desa.icon("folder") + "</span><h3>Belum ada proyek di kategori ini</h3><p>Coba pilih kategori lain untuk melihat proyek praktik yang tersedia.</p></div>";
        return;
      }
      grid.innerHTML = list.map(cardHtml).join("");
    }

    function projectModalBody(p) {
      var cat = catOf(p);
      var outcomesA = [], outcomesB = [];
      p.outcomes.forEach(function (o, i) { (i % 2 === 0 ? outcomesA : outcomesB).push(o); });
      function checkList(items) {
        return '<ul class="check-list check-list--brand">' + items.map(function (o) { return "<li>" + window.Desa.icon("check") + "<span>" + window.Desa.esc(o) + "</span></li>"; }).join("") + "</ul>";
      }
      var steps = p.steps.map(function (s, i) {
        return (
          '<label class="project-step">' +
            '<input type="checkbox" data-project-step="' + i + '">' +
            "<span><span class=\"project-step__title\">Langkah " + (i + 1) + " — " + window.Desa.esc(s.title) + "</span>" +
            '<span class="project-step__desc">' + window.Desa.esc(s.desc) + "</span></span>" +
          "</label>"
        );
      }).join("");

      return (
        '<div class="project-detail__banner" style="--accent:' + window.Desa.esc(p.accent) + '">' +
          '<span class="icon-tile icon-tile--lg">' + window.Desa.icon(p.icon) + "</span>" +
          "<div><h3>" + window.Desa.esc(p.title) + "</h3><p>" + window.Desa.esc(p.description) + "</p></div>" +
        "</div>" +
        '<div class="project-detail__meta">' +
          '<span class="badge badge--cat" style="--accent:' + window.Desa.esc(p.accent) + '">' + window.Desa.esc(cat.name) + "</span>" +
          '<span class="level level--' + p.level.toLowerCase() + '">' + p.level + "</span>" +
          '<span class="badge">' + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(p.duration)) + "</span>" +
          p.stack.map(function (s) { return '<span class="badge">' + window.Desa.icon("code-2") + window.Desa.esc(s) + "</span>"; }).join("") +
        "</div>" +
        '<h4 class="project-detail__section-title">' + window.Desa.icon("target") + "Yang akan kamu praktikkan</h4>" +
        '<div class="path-outcomes-grid">' + checkList(outcomesA) + (outcomesB.length ? checkList(outcomesB) : "") + "</div>" +
        '<h4 class="project-detail__section-title">' + window.Desa.icon("layers") + "Langkah pengerjaan</h4>" +
        '<div class="project-steps" id="projectSteps">' + steps + "</div>" +
        '<div class="callout callout--tip" style="margin-top:18px"><span class="callout__icon">' + window.Desa.icon("lightbulb") + '</span><div><strong class="callout__title">Tips proyek</strong><p>' + window.Desa.esc(p.tip) + "</p></div></div>" +
        '<div class="project-detail__foot">' +
          '<div class="project-detail__progress">' +
            '<div class="project-card__progress-head"><span id="projectModalLabel">Progres langkah</span><strong id="projectModalCount"></strong></div>' +
            '<div class="progress-track"><span id="projectModalBar" style="width:0%"></span></div>' +
          "</div>" +
          '<button class="btn btn-primary btn-sm" type="button" data-project-all id="projectMarkAll"></button>' +
        "</div>"
      );
    }

    function syncModal() {
      if (!currentModal || !activeProject) return;
      var p = activeProject;
      var prog = progressOf(p);
      var body = currentModal.body;
      window.Desa.qsa("[data-project-step]", body).forEach(function (input) {
        var idx = Number(input.getAttribute("data-project-step"));
        input.checked = prog.steps.indexOf(idx) !== -1;
      });
      var label = window.Desa.qs("#projectModalLabel", body);
      var count = window.Desa.qs("#projectModalCount", body);
      var bar = window.Desa.qs("#projectModalBar", body);
      var allBtn = window.Desa.qs("#projectMarkAll", body);
      if (label) label.textContent = prog.complete ? "Proyek selesai!" : "Progres langkah";
      if (count) count.textContent = prog.done + "/" + prog.total + (prog.complete ? " · 100%" : "");
      if (bar) bar.style.width = prog.percent + "%";
      if (allBtn) {
        allBtn.className = "btn btn-sm " + (prog.complete ? "btn-outline" : "btn-primary");
        allBtn.innerHTML = prog.complete
          ? window.Desa.icon("rotate-ccw") + "Atur ulang langkah"
          : window.Desa.icon("check") + "Tandai semua selesai";
      }
    }

    function setProjectQuery(id) {
      try {
        var url = window.location.pathname + (id ? "?project=" + encodeURIComponent(id) : "");
        history.replaceState(null, "", url);
      } catch (err) { /* abaikan */ }
    }

    function openProject(id, updateUrl) {
      var p = projectById(id);
      if (!p) return;
      activeProject = p;
      currentModal = window.Desa.openModal({
        size: "wide",
        eyebrow: "Project Lab · " + catOf(p).name,
        title: window.Desa.esc(p.title),
        body: projectModalBody(p),
        onClose: function () {
          currentModal = null;
          activeProject = null;
          if (updateUrl !== false) setProjectQuery(null);
          renderGrid();
        }
      });
      if (updateUrl !== false) setProjectQuery(p.id);
      syncModal();
    }

    function handleStepChange(input) {
      if (!activeProject) return;
      var p = activeProject;
      var progBefore = progressOf(p);
      var idx = Number(input.getAttribute("data-project-step"));
      var res = window.DesaProgress.toggleProjectStep(p.id, idx, p.steps.length, p.title);
      syncModal();
      renderGrid();
      if (res.complete && !progBefore.complete) {
        window.Desa.toast("Selamat! Proyek “" + p.title + "” selesai.");
      }
    }

    function toggleAllSteps() {
      if (!activeProject) return;
      var p = activeProject;
      var prog = progressOf(p);
      var wasComplete = prog.complete;
      if (!wasComplete) {
        for (var i = 0; i < p.steps.length; i++) {
          if (prog.steps.indexOf(i) === -1) window.DesaProgress.toggleProjectStep(p.id, i, p.steps.length, p.title);
        }
        window.Desa.toast("Semua langkah ditandai selesai. Proyek tersimpan!");
      } else {
        prog.steps.slice().forEach(function (idx) {
          window.DesaProgress.toggleProjectStep(p.id, idx, p.steps.length, p.title);
        });
        window.Desa.toast("Tanda selesai proyek dihapus.", "info");
      }
      syncModal();
      renderGrid();
    }

    grid.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-project-open]");
      if (btn) openProject(btn.getAttribute("data-project-open"));
    });

    // Event delegation untuk isi modal yang dibuat ulang.
    document.addEventListener("change", function (event) {
      if (event.target.matches && event.target.matches("[data-project-step]")) handleStepChange(event.target);
    });
    document.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest("#projectMarkAll")) toggleAllSteps();
    });

    buildFilters();
    renderGrid();

    var initial = window.Desa.getQuery("project");
    if (initial && projectById(initial)) openProject(initial, false);
  });
})();
