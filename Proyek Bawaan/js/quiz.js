/* ==========================================================================
   DESACODE — quiz.js
   Tiga set kuis interaktif dengan umpan balik instan, pembahasan, dan
   penyimpanan skor terbaik melalui DesaProgress.
   ========================================================================== */
(function () {
  "use strict";

  var SETS = [
    {
      id: "dasar-web",
      title: "Dasar Pemrograman & Web",
      icon: "code",
      accent: "#60A5FA",
      level: "Pemula",
      minutes: 5,
      description: "Uji pemahamanmu tentang HTML, CSS, JavaScript, dan logika dasar yang dipakai setiap hari.",
      questions: [
        {
          text: "Tag HTML manakah yang digunakan untuk membungkus sebuah paragraf?",
          options: ["<div>", "<p>", "<span>", "<article>"],
          answer: 1,
          explanation: "Tag <p> berarti paragraph. <div> dan <article> membungkus blok yang lebih besar, sedangkan <span> untuk teks inline."
        },
        {
          text: "Properti CSS apa yang mengatur warna teks?",
          options: ["background-color", "font-style", "color", "text-fill"],
          answer: 2,
          explanation: "Properti color mengatur warna teks. Untuk warna latar, gunakan background-color."
        },
        {
          text: "Apa perbedaan utama const dan let saat mendeklarasikan variabel JavaScript?",
          options: [
            "const hanya untuk angka, let untuk teks",
            "const tidak bisa di-assign ulang, let bisa",
            "let tidak bisa diubah setelah dibuat",
            "Keduanya sama saja"
          ],
          answer: 1,
          explanation: "Variabel const tidak dapat diberi nilai baru setelah deklarasi, sedangkan let dapat diubah. Keduanya memiliki cakupan blok."
        },
        {
          text: "Apa arti operator === dalam JavaScript?",
          options: [
            "Membandingkan nilai tanpa memeriksa tipe data",
            "Menggabungkan dua string",
            "Membandingkan nilai sekaligus tipe datanya",
            "Menetapkan nilai ke variabel"
          ],
          answer: 2,
          explanation: "=== disebut strict equality: nilainya harus sama dan tipe datanya juga harus sama, misalnya 5 === \"5\" bernilai false."
        },
        {
          text: "Method array mana yang menambahkan satu elemen di akhir array?",
          options: ["shift()", "push()", "unshift()", "slice()"],
          answer: 1,
          explanation: "push() menambahkan elemen ke akhir array. unshift() menambahkan di awal, shift() menghapus dari awal, dan slice() menyalin sebagian array."
        },
        {
          text: "Apa output dari console.log(2 + \"2\") di JavaScript?",
          options: ["4", "\"22\"", "22", "NaN"],
          answer: 2,
          explanation: "Angka 2 diubah menjadi string saat dijumlahkan dengan string \"2\", sehingga hasilnya penggabungan teks \"22\" (ditampilkan tanpa tanda kutip)."
        }
      ]
    },
    {
      id: "jaringan-linux",
      title: "Jaringan & Linux",
      icon: "network",
      accent: "#34D399",
      level: "Pemula",
      minutes: 6,
      description: "Periksa pengetahuan dasarmu seputar perintah Linux, alamat IP, DNS, dan cara perangkat saling terhubung.",
      questions: [
        {
          text: "Perintah Linux apa yang menampilkan isi direktori termasuk berkas tersembunyi?",
          options: ["ls -la", "cd -la", "cat -a", "pwd -l"],
          answer: 0,
          explanation: "ls -la menampilkan daftar berkas lengkap (-l) beserta berkas tersembunyi yang diawali titik (-a)."
        },
        {
          text: "Port default untuk layanan SSH adalah…",
          options: ["21", "22", "25", "443"],
          answer: 1,
          explanation: "SSH secara default mendengarkan pada port TCP 22. Port 21 untuk FTP, 25 untuk SMTP, dan 443 untuk HTTPS."
        },
        {
          text: "Berapa jumlah alamat host yang dapat dipakai pada jaringan IPv4 dengan prefix /24?",
          options: ["256", "255", "254", "252"],
          answer: 2,
          explanation: "Blok /24 memiliki 256 alamat. Dua alamat dipakai untuk network dan broadcast, sehingga tersisa 254 alamat host."
        },
        {
          text: "Apa fungsi utama DNS?",
          options: [
            "Mengenkripsi lalu lintas web",
            "Menerjemahkan nama domain menjadi alamat IP",
            "Membagi alamat IP ke beberapa subnet",
            "Menyimpan halaman web di cache browser"
          ],
          answer: 1,
          explanation: "DNS (Domain Name System) memetakan nama yang mudah diingat seperti desacode.id ke alamat IP server yang dapat dijangkau jaringan."
        },
        {
          text: "Perintah chmod 755 pada sebuah berkas memberikan izin…",
          options: [
            "rwx untuk pemilik, r-x untuk grup dan lainnya",
            "rw- untuk semua pengguna",
            "r-- untuk pemilik, rwx untuk lainnya",
            "rwx untuk semua pengguna"
          ],
          answer: 0,
          explanation: "Angka 7 = rwx, 5 = r-x. Jadi pemilik mendapat baca-tulis-eksekusi, sementara grup dan pengguna lain hanya baca dan eksekusi."
        },
        {
          text: "Sistem init yang banyak digunakan distribusi Linux modern untuk mengelola layanan adalah…",
          options: ["systemd", "cron", "GRUB", "iptables"],
          answer: 0,
          explanation: "systemd mengelola layanan (service), target boot, dan log melalui journald. cron untuk jadwal, GRUB untuk bootloader, iptables untuk firewall."
        }
      ]
    },
    {
      id: "keamanan-database",
      title: "Keamanan, Database & Backend",
      icon: "shield",
      accent: "#FB7185",
      level: "Menengah",
      minutes: 7,
      description: "Tantang dirimu dengan pertanyaan tentang SQL, API, praktik keamanan, dan etika di dunia digital.",
      questions: [
        {
          text: "Perintah SQL mana yang digunakan untuk mengambil data dari tabel?",
          options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
          answer: 2,
          explanation: "SELECT mengambil data. INSERT menambah baris baru, UPDATE mengubah data, dan DELETE menghapus baris."
        },
        {
          text: "Prinsip least privilege dalam keamanan berarti…",
          options: [
            "Semua pengguna mendapat akses admin agar cepat",
            "Setiap pengguna hanya mendapat hak minimum yang diperlukan",
            "Kata sandi harus diganti setiap hari",
            "Hanya administrator yang boleh memakai enkripsi"
          ],
          answer: 1,
          explanation: "Least privilege membatasi hak akses seperlunya sehingga dampak kesalahan atau penyalahgunaan akun dapat ditekan seminimal mungkin."
        },
        {
          text: "Cara paling tepat mencegah SQL injection pada aplikasi backend adalah…",
          options: [
            "Menyembunyikan pesan error saja",
            "Menggabungkan input pengguna langsung ke query",
            "Memakai prepared statement dengan parameter terikat",
            "Mengganti nama tabel secara berkala"
          ],
          answer: 2,
          explanation: "Prepared statement memisahkan struktur query dari data masukan, sehingga input pengguna tidak dieksekusi sebagai perintah SQL."
        },
        {
          text: "Kode status HTTP yang tepat setelah resource baru berhasil dibuat adalah…",
          options: ["200", "201", "301", "404"],
          answer: 1,
          explanation: "201 Created menandakan permintaan berhasil dan resource baru telah dibuat. 200 untuk sukses umum, 301 redirect permanen, 404 tidak ditemukan."
        },
        {
          text: "HTTPS melindungi data antara browser dan server dengan bantuan…",
          options: ["FTP", "TLS", "DNS", "SMTP"],
          answer: 1,
          explanation: "HTTPS adalah HTTP di atas TLS. TLS mengenkripsi koneksi dan memverifikasi identitas server melalui sertifikat digital."
        },
        {
          text: "Tujuan utama normalisasi database adalah…",
          options: [
            "Memperbanyak duplikasi data agar cepat dibaca",
            "Mengurangi redundansi dan menjaga konsistensi data",
            "Menghapus semua relasi antartabel",
            "Menyimpan semua data dalam satu tabel besar"
          ],
          answer: 1,
          explanation: "Normalisasi memecah data ke tabel yang sesuai agar duplikasi berkurang, pembaruan konsisten, dan anomali data dapat dihindari."
        }
      ]
    }
  ];

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var startView = document.getElementById("quizStart");
    var playView = document.getElementById("quizPlay");
    var resultView = document.getElementById("quizResult");
    var setsBox = document.getElementById("quizSets");
    if (!startView || !playView || !resultView || !setsBox) return;

    var activeSet = null;
    var qIndex = 0;
    var score = 0;
    var answers = [];
    var locked = false;

    var LETTERS = ["A", "B", "C", "D"];

    function findSet(id) {
      for (var i = 0; i < SETS.length; i++) if (SETS[i].id === id) return SETS[i];
      return null;
    }

    function bestOf(id) {
      return window.DesaProgress ? window.DesaProgress.getQuiz(id) : null;
    }

    function updateUrl(setId) {
      try {
        history.replaceState(null, "", window.location.pathname + (setId ? "?set=" + encodeURIComponent(setId) : ""));
      } catch (err) { /* abaikan */ }
    }

    function showView(view) {
      startView.hidden = view !== "start";
      playView.hidden = view !== "play";
      resultView.hidden = view !== "result";
    }

    function renderSets() {
      setsBox.innerHTML = SETS.map(function (set, i) {
        var best = bestOf(set.id);
        var bestHtml = best
          ? '<div class="quiz-set-card__best is-done">' + window.Desa.icon("trophy") + "<span>Skor terbaik: <strong>" + best.score + "/" + best.total + " (" + best.percent + "%)</strong></span></div>"
          : '<div class="quiz-set-card__best">' + window.Desa.icon("trophy") + "<span>Belum dikerjakan — jadilah yang pertama mencoba!</span></div>";
        return (
          '<article class="quiz-set-card card card--hover reveal is-visible" style="--accent:' + window.Desa.esc(set.accent) + ';--delay:' + (i * 60) + 'ms">' +
            '<div class="quiz-set-card__top">' +
              '<span class="icon-tile" style="--accent:' + window.Desa.esc(set.accent) + '">' + window.Desa.icon(set.icon) + "</span>" +
              '<span class="level level--' + set.level.toLowerCase() + '">' + set.level + "</span>" +
            "</div>" +
            "<h3>" + window.Desa.esc(set.title) + "</h3>" +
            "<p>" + window.Desa.esc(set.description) + "</p>" +
            '<div class="quiz-set-card__meta">' +
              "<span>" + window.Desa.icon("circle-help") + set.questions.length + " soal</span>" +
              "<span>" + window.Desa.icon("clock") + "± " + set.minutes + " menit</span>" +
            "</div>" +
            bestHtml +
            '<button class="btn btn-primary btn-block" type="button" data-quiz-start="' + window.Desa.attr(set.id) + '">' + (best ? "Coba lagi" : "Mulai kuis") + " " + window.Desa.icon("arrow-right") + "</button>" +
          "</article>"
        );
      }).join("");
    }

    function backToList() {
      activeSet = null;
      showView("start");
      updateUrl(null);
      renderSets();
    }

    function startQuiz(id) {
      var set = findSet(id);
      if (!set) return;
      activeSet = set;
      qIndex = 0;
      score = 0;
      answers = [];
      locked = false;
      showView("play");
      updateUrl(set.id);
      renderQuestion();
      try { playView.scrollIntoView({ behavior: window.Desa.reduceMotion ? "auto" : "smooth", block: "start" }); } catch (err) { /* abaikan */ }
    }

    function renderQuestion() {
      var set = activeSet;
      var q = set.questions[qIndex];
      var last = qIndex === set.questions.length - 1;
      var optionHtml = q.options.map(function (opt, i) {
        return '<button class="quiz-option" type="button" data-quiz-option="' + i + '" role="radio" aria-checked="false">' +
          '<span class="quiz-option__key">' + LETTERS[i] + "</span><span>" + window.Desa.esc(opt) + "</span></button>";
      }).join("");

      playView.innerHTML =
        '<div class="quiz-top">' +
          '<div class="quiz-top__info">' +
            '<button class="link-arrow" type="button" data-quiz-exit>' + window.Desa.icon("arrow-left") + "Keluar</button>" +
            "<span>Soal <strong>" + (qIndex + 1) + "</strong> dari " + set.questions.length + "</span>" +
          "</div>" +
          '<span class="quiz-score-live">' + window.Desa.icon("star") + "Skor <strong>" + score + "</strong></span>" +
        "</div>" +
        '<div class="quiz-card card">' +
          '<div class="quiz-question">' + window.Desa.esc(q.text) + "</div>" +
          '<div class="quiz-options" role="radiogroup" aria-label="Pilih satu jawaban">' + optionHtml + "</div>" +
          '<div class="quiz-feedback" id="quizFeedback" hidden></div>' +
          '<div class="quiz-actions">' +
            '<span class="fine-print">Pilih satu jawaban yang paling tepat.</span>' +
            '<button class="btn btn-primary" type="button" id="quizNext" disabled>' + (last ? "Lihat hasil" : "Soal berikutnya") + " " + window.Desa.icon("arrow-right") + "</button>" +
          "</div>" +
        "</div>";
    }

    function selectOption(index) {
      if (locked || !activeSet) return;
      var q = activeSet.questions[qIndex];
      var correct = index === q.answer;
      locked = true;
      answers[qIndex] = index;
      if (correct) score += 1;

      window.Desa.qsa("[data-quiz-option]", playView).forEach(function (btn) {
        var i = Number(btn.getAttribute("data-quiz-option"));
        btn.disabled = true;
        btn.setAttribute("aria-checked", String(i === index));
        if (i === q.answer) btn.classList.add("is-correct");
        else if (i === index) btn.classList.add("is-wrong");
        else btn.classList.add("is-dim");
      });

      var feedback = document.getElementById("quizFeedback");
      if (feedback) {
        feedback.hidden = false;
        feedback.className = "quiz-feedback " + (correct ? "is-correct" : "is-wrong");
        feedback.innerHTML =
          '<span class="quiz-feedback__icon">' + window.Desa.icon(correct ? "check-circle" : "x") + "</span>" +
          "<div><strong>" + (correct ? "Tepat sekali!" : "Belum tepat.") + "</strong>" +
          (correct ? "" : "<p><strong>Jawaban benar: " + LETTERS[q.answer] + ".</strong> " + window.Desa.esc(q.options[q.answer]) + "</p>") +
          "<p>" + window.Desa.esc(q.explanation) + "</p></div>";
      }

      var live = window.Desa.qs(".quiz-score-live strong", playView);
      if (live) live.textContent = String(score);

      var nextBtn = document.getElementById("quizNext");
      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.innerHTML = (qIndex === activeSet.questions.length - 1 ? "Lihat hasil" : "Soal berikutnya") + " " + window.Desa.icon("arrow-right");
        nextBtn.focus({ preventScroll: true });
      }
    }

    function nextQuestion() {
      if (!locked || !activeSet) return;
      if (qIndex === activeSet.questions.length - 1) {
        showResult();
        return;
      }
      qIndex += 1;
      locked = false;
      renderQuestion();
      var card = window.Desa.qs(".quiz-card", playView);
      if (card) {
        var top = card.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: Math.max(0, top), behavior: window.Desa.reduceMotion ? "auto" : "smooth" });
      }
    }

    function resultMessage(percent) {
      if (percent >= 90) return "Luar biasa! Kamu sudah sangat menguasai materi ini.";
      if (percent >= 70) return "Kerja bagus! Sedikit lagi menuju penguasaan penuh.";
      if (percent >= 50) return "Sudah di jalur yang tepat. Pelajari kembali pembahasan yang belum tepat, lalu coba lagi.";
      return "Tidak masalah — kesalahan adalah bagian dari belajar. Baca ulang materi terkait, lalu ulangi kuis ini.";
    }

    function showResult() {
      var set = activeSet;
      var total = set.questions.length;
      var percent = Math.round((score / total) * 100);
      var saved = window.DesaProgress ? window.DesaProgress.recordQuiz(set.id, { score: score, total: total, title: set.title }) : null;
      var ringColor = percent >= 70 ? "#34d399" : percent >= 50 ? "#fbbf24" : "#fb7185";

      var review = set.questions.map(function (q, i) {
        var picked = answers[i];
        var right = picked === q.answer;
        return (
          '<details class="quiz-review__item ' + (right ? "is-right" : "is-wrong") + '">' +
            "<summary>" + window.Desa.icon(right ? "check-circle" : "x") + "<span>" + (i + 1) + ". " + window.Desa.esc(q.text) + "</span></summary>" +
            '<div class="quiz-review__body">' +
              "<p><strong>Jawabanmu:</strong> " + (picked == null ? "Tidak dijawab" : LETTERS[picked] + ". " + window.Desa.esc(q.options[picked])) + "</p>" +
              "<p><strong>Jawaban benar:</strong> " + LETTERS[q.answer] + ". " + window.Desa.esc(q.options[q.answer]) + "</p>" +
              "<p>" + window.Desa.esc(q.explanation) + "</p>" +
            "</div>" +
          "</details>"
        );
      }).join("");

      resultView.innerHTML =
        '<div class="quiz-result__card card">' +
          '<span class="icon-tile icon-tile--lg" style="--accent:' + window.Desa.esc(set.accent) + ';margin-inline:auto">' + window.Desa.icon(set.icon) + "</span>" +
          '<div class="score-ring" style="--score:' + percent + ";--ring-color:" + ringColor + '" role="img" aria-label="Skor ' + percent + ' persen">' +
            '<div class="score-ring__inner"><strong>' + percent + '%</strong><span>' + score + " dari " + total + " benar</span></div>" +
          "</div>" +
          "<h2>" + (percent >= 70 ? "Keren, hasilmu bagus!" : "Terus semangat belajar!") + "</h2>" +
          "<p>" + window.Desa.esc(resultMessage(percent)) + (saved && saved.isBest ? " Skor terbaikmu baru saja diperbarui." : "") + "</p>" +
          '<div class="quiz-result__actions">' +
            '<button class="btn btn-outline" type="button" data-quiz-retry>' + window.Desa.icon("rotate-ccw") + "Ulangi kuis</button>" +
            '<button class="btn btn-primary" type="button" data-quiz-list>' + window.Desa.icon("layers") + "Kembali ke daftar kuis</button>" +
          "</div>" +
        "</div>" +
        '<div class="quiz-review-head"><h3>Pembahasan jawaban</h3><p class="fine-print">Buka tiap nomor untuk melihat alasan jawaban yang benar.</p></div>' +
        '<div class="quiz-review">' + review + "</div>";

      showView("result");
      try { resultView.scrollIntoView({ behavior: window.Desa.reduceMotion ? "auto" : "smooth", block: "start" }); } catch (err) { /* abaikan */ }
    }

    setsBox.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-quiz-start]");
      if (btn) startQuiz(btn.getAttribute("data-quiz-start"));
    });

    playView.addEventListener("click", function (event) {
      var opt = event.target.closest("[data-quiz-option]");
      if (opt) { selectOption(Number(opt.getAttribute("data-quiz-option"))); return; }
      if (event.target.closest("#quizNext")) { nextQuestion(); return; }
      if (event.target.closest("[data-quiz-exit]")) {
        if (qIndex === 0 && answers.length === 0) { backToList(); return; }
        window.Desa.confirm({
          eyebrow: "Kuis " + activeSet.title,
          title: "Keluar dari kuis?",
          message: "Jawaban pada percobaan ini belum disimpan sebagai skor. Kamu bisa memulainya lagi kapan saja.",
          confirmLabel: "Keluar",
          cancelLabel: "Lanjut mengerjakan",
          danger: true,
          onConfirm: backToList
        });
      }
    });

    resultView.addEventListener("click", function (event) {
      if (event.target.closest("[data-quiz-retry]") && activeSet) startQuiz(activeSet.id);
      else if (event.target.closest("[data-quiz-list]")) backToList();
    });

    renderSets();
    showView("start");
    var initial = window.Desa.getQuery("set");
    if (initial && findSet(initial)) startQuiz(initial);
  });
})();
