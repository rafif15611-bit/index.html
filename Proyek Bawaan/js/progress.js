/* ==========================================================================
   DESACODE — progress.js
   Dasbor "Progres Belajar": ring progres total, statistik, progres tiap jalur,
   aktivitas terbaru, langkah berikutnya, skor kuis, dan reset progres.
   ========================================================================== */
(function () {
  "use strict";

  var PROJECT_TOTALS = {
    "portofolio-web": 5,
    "kalkulator-python": 5,
    "server-lab-linux": 5,
    "jaringan-kantor": 5,
    "audit-keamanan": 5,
    "rest-api-flask": 5,
    "asisten-otomasi-file": 5
  };

  var QUIZ_LABELS = {
    "dasar-web": "Dasar Pemrograman & Web",
    "jaringan-linux": "Jaringan & Linux",
    "keamanan-database": "Keamanan, Database & Backend"
  };

  var ACTIVITY_ICON = {
    lesson: "book-open",
    quiz: "circle-help",
    project: "folder",
    default: "zap"
  };

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var shell = document.getElementById("progressShell");
    if (!shell || !window.DesaProgress || !window.Desa) return;

    var data = window.DESACODE_DATA || { courses: [], paths: [], categories: [] };
    var courseBySlug = {};
    (data.courses || []).forEach(function (c) { courseBySlug[c.slug] = c; });

    var overallRing = document.getElementById("overallRing");
    var overallPercent = document.getElementById("overallPercent");
    var overallLabel = document.getElementById("overallLabel");
    var overallSub = document.getElementById("overallSub");
    var pathList = document.getElementById("pathProgressList");
    var activityList = document.getElementById("activityList");
    var nextCard = document.getElementById("nextLessonCard");
    var quizList = document.getElementById("quizSummaryList");
    var resetBtn = document.getElementById("resetProgressBtn");
    var updatedEl = document.getElementById("progressUpdated");

    function esc(v) { return window.Desa.esc(v); }
    function icon(n, cls) { return window.Desa.icon(n, cls); }

    function stats(state) {
      var totalLessons = (data.courses || []).length || 28;
      var completedLessons = 0;
      Object.keys(state.completed || {}).forEach(function (slug) {
        if (!data.courses || !data.courses.length || courseBySlug[slug]) completedLessons += 1;
      });

      var quizIds = Object.keys(QUIZ_LABELS);
      var quizDone = 0, quizSum = 0, quizBest = 0;
      quizIds.forEach(function (id) {
        var q = state.quiz && state.quiz[id];
        if (q) {
          quizDone += 1;
          quizSum += q.percent;
          if (q.percent > quizBest) quizBest = q.percent;
        }
      });

      var projectDone = 0, projectStepsDone = 0, projectStepsTotal = 0;
      Object.keys(PROJECT_TOTALS).forEach(function (id) {
        var total = PROJECT_TOTALS[id];
        var steps = Math.min(total, Array.isArray(state.projectSteps && state.projectSteps[id]) ? state.projectSteps[id].length : 0);
        projectStepsDone += steps;
        projectStepsTotal += total;
        if (steps >= total) projectDone += 1;
      });

      var overallPercent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

      return {
        totalLessons: totalLessons,
        completedLessons: completedLessons,
        overallPercent: overallPercent,
        quizIds: quizIds,
        quizDone: quizDone,
        quizAvg: quizDone ? Math.round(quizSum / quizDone) : 0,
        quizBest: quizBest,
        projectDone: projectDone,
        projectTotal: Object.keys(PROJECT_TOTALS).length,
        projectStepsDone: projectStepsDone,
        projectStepsTotal: projectStepsTotal,
        activityCount: (state.activity || []).length
      };
    }

    function setText(selector, value) {
      var el = window.Desa.qs(selector, shell);
      if (el) el.textContent = value;
    }

    function renderOverall(state, s) {
      if (overallRing) overallRing.style.setProperty("--value", String(s.overallPercent));
      if (overallRing) overallRing.setAttribute("aria-label", "Progres belajar total " + s.overallPercent + " persen");
      if (overallPercent) overallPercent.textContent = s.overallPercent + "%";
      if (overallLabel) {
        overallLabel.textContent = s.overallPercent === 100 ? "Semua modul selesai!" : s.completedLessons === 0 ? "Mulai perjalananmu" : "Terus bertumbuh";
      }
      if (overallSub) {
        overallSub.textContent = s.completedLessons === 0
          ? "Belum ada modul yang ditandai selesai. Pilih satu modul untuk memulai."
          : s.overallPercent === 100
            ? "Luar biasa! Kamu telah menyelesaikan seluruh modul kurikulum DESACODE."
            : s.completedLessons + " dari " + s.totalLessons + " modul telah kamu selesaikan. Konsistensi kecil setiap hari membawa hasil besar.";
      }

      setText('[data-stat="lessons"]', String(s.completedLessons));
      setText('[data-stat-sub="lessons"]', "dari " + s.totalLessons + " modul · " + (s.totalLessons - s.completedLessons) + " tersisa");

      setText('[data-stat="quiz"]', String(s.quizDone));
      setText('[data-stat-sub="quiz"]', s.quizDone ? "rata-rata skor " + s.quizAvg + "% · terbaik " + s.quizBest + "%" : "dari " + s.quizIds.length + " set kuis tersedia");

      setText('[data-stat="projects"]', String(s.projectDone));
      setText('[data-stat-sub="projects"]', s.projectStepsDone + "/" + s.projectStepsTotal + " langkah · dari " + s.projectTotal + " proyek");

      setText('[data-stat="activity"]', String(s.activityCount));
      setText('[data-stat-sub="activity"]', s.activityCount ? "tercatat · " + window.Desa.timeAgo(state.updatedAt || Date.now()) : "belum ada aktivitas tercatat");
    }

    function renderPaths(state) {
      if (!pathList) return;
      var cats = {};
      (data.categories || []).forEach(function (c) { cats[c.id] = c; });
      var html = (data.paths || []).map(function (path) {
        var cat = cats[path.id] || { accent: path.accent || "#60a5fa", shortName: path.shortName || path.name };
        var prog = window.DesaProgress.getPathProgress(path.id);
        var accent = esc(path.accent || cat.accent || "#60a5fa");
        return (
          '<div class="path-progress-row" style="--accent:' + accent + '">' +
            '<div class="path-progress-row__head">' +
              '<span>' +
                '<span class="icon-tile" style="--accent:' + accent + '">' + icon(path.icon || "layers") + "</span>" +
                '<a href="learning-path.html?path=' + encodeURIComponent(path.id) + '">' + esc(path.shortName || path.name) + "</a>" +
              "</span>" +
              "<strong>" + prog.done + "/" + prog.total + (prog.complete ? " ✓" : "") + "</strong>" +
            "</div>" +
            '<div class="progress-track" role="progressbar" aria-label="Progres jalur ' + esc(path.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + prog.percent + '">' +
              '<span style="width:' + prog.percent + '%"></span>' +
            "</div>" +
          "</div>"
        );
      }).join("");
      pathList.innerHTML = html || '<p class="fine-print">Jalur belajar belum tersedia.</p>';
    }

    function renderActivity(state) {
      if (!activityList) return;
      var items = (state.activity || []).slice(0, 8);
      if (!items.length) {
        activityList.innerHTML =
          '<div class="empty-state" style="padding:30px 18px">' +
            '<span class="empty-state__icon" style="width:48px;height:48px;border-radius:14px">' + icon("zap") + "</span>" +
            '<h3 style="font-size:1rem">Belum ada aktivitas</h3>' +
            "<p>Selesaikan satu modul, kuis, atau langkah proyek untuk melihat riwayat belajarmu di sini.</p>" +
          "</div>";
        return;
      }
      var tone = { quiz: "activity-item__icon--amber", project: "activity-item__icon--success" };
      activityList.innerHTML = items.map(function (a) {
        return (
          '<div class="activity-item">' +
            '<span class="activity-item__icon ' + (tone[a.type] || "") + '">' + icon(ACTIVITY_ICON[a.type] || ACTIVITY_ICON.default) + "</span>" +
            "<div><strong>" + esc(a.title || "Aktivitas") + "</strong><span>" + esc(a.sub || "") + " · " + window.Desa.timeAgo(a.at) + "</span></div>" +
          "</div>"
        );
      }).join("");
    }

    function nextLesson(state) {
      var completed = state.completed || {};
      var paths = data.paths || [];

      // 1) Lanjutkan modul berikutnya di jalur terakhir yang dipelajari.
      if (state.lastPath) {
        var lastPath = paths.filter(function (p) { return p.id === state.lastPath; })[0];
        if (lastPath) {
          var idx = lastPath.modules.indexOf(state.lastLesson);
          var start = idx >= 0 ? idx + 1 : 0;
          for (var i = start; i < lastPath.modules.length; i++) {
            if (!completed[lastPath.modules[i]] && courseBySlug[lastPath.modules[i]]) {
              return { course: courseBySlug[lastPath.modules[i]], path: lastPath };
            }
          }
          // Cari modul belum selesai lain di jalur yang sama.
          for (var j = 0; j < lastPath.modules.length; j++) {
            if (!completed[lastPath.modules[j]] && courseBySlug[lastPath.modules[j]]) {
              return { course: courseBySlug[lastPath.modules[j]], path: lastPath };
            }
          }
        }
      }

      // 2) Modul belum selesai pertama sesuai urutan jalur.
      for (var p = 0; p < paths.length; p++) {
        var path = paths[p];
        for (var m = 0; m < path.modules.length; m++) {
          var slug = path.modules[m];
          if (!completed[slug] && courseBySlug[slug]) return { course: courseBySlug[slug], path: path };
        }
      }
      return null;
    }

    function renderNext(state) {
      if (!nextCard) return;
      var next = nextLesson(state);
      if (!next) {
        nextCard.innerHTML =
          '<span class="icon-tile icon-tile--lg" style="--accent:#34d399">' + icon("trophy") + "</span>" +
          "<h3>Semua modul sudah kamu selesaikan!</h3>" +
          "<p>Kurikulum DESACODE telah kamu tuntaskan. Lanjutkan dengan proyek nyata, bagikan hasilnya di komunitas, atau ulangi kuis untuk mengasah ingatan.</p>" +
          '<div class="flex flex-wrap gap-8">' +
            '<a class="btn btn-primary btn-sm" href="projects.html">' + icon("folder") + "Buka Project Lab</a>" +
            '<a class="btn btn-outline btn-sm" href="community.html">' + icon("users") + "Berbagi di Komunitas</a>" +
          "</div>";
        return;
      }
      var c = next.course;
      var cat = window.DesaCourseIndex ? window.DesaCourseIndex.category[c.category] : null;
      if (!cat) {
        (data.categories || []).forEach(function (k) { if (k.id === c.category) cat = k; });
      }
      cat = cat || { name: c.category, accent: "#60a5fa" };
      var accent = esc(cat.accent || "#60a5fa");
      var samePath = state.lastPath === next.path.id;
      nextCard.innerHTML =
        '<div class="flex items-center justify-between gap-8">' +
          '<span class="badge badge--cat" style="--accent:' + accent + '">' + esc(cat.name) + "</span>" +
          '<span class="badge badge--brand">' + icon("layers") + (samePath ? "Lanjutkan jalur" : "Modul berikutnya") + "</span>" +
        "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        "<p>" + esc(c.description) + "</p>" +
        '<div class="news-meta">' +
          "<span>" + icon("clock") + window.Desa.formatDuration(c.duration) + "</span>" +
          "<span>" + icon("book-open") + esc(c.sessions) + " sesi</span>" +
          "<span>" + icon("bar-chart") + esc(c.level) + "</span>" +
          "<span>" + icon("layers") + esc(next.path.shortName || next.path.name) + "</span>" +
        "</div>" +
        '<a class="btn btn-primary btn-block" href="lesson.html?slug=' + encodeURIComponent(c.slug) + '">' + icon("play") + "Mulai belajar sekarang</a>" +
        '<a class="link-arrow" href="learning-path.html?path=' + encodeURIComponent(next.path.id) + '">Lihat peta jalur ' + icon("arrow-right") + "</a>";
    }

    function renderQuiz(state) {
      if (!quizList) return;
      quizList.innerHTML = Object.keys(QUIZ_LABELS).map(function (id) {
        var q = state.quiz && state.quiz[id];
        return (
          '<a class="quiz-summary-row" href="quiz.html?set=' + encodeURIComponent(id) + '">' +
            "<span>" + esc(QUIZ_LABELS[id]) + "</span>" +
            (q
              ? "<strong>" + q.score + "/" + q.total + " · " + q.percent + "% " + icon("check-circle", "icon--sm") + "</strong>"
              : '<strong style="color:var(--text-muted)">Belum dikerjakan ' + icon("arrow-right", "icon--sm") + "</strong>") +
          "</a>"
        );
      }).join("");
    }

    function render() {
      var state = window.DesaProgress.getState();
      var s = stats(state);
      renderOverall(state, s);
      renderPaths(state);
      renderActivity(state);
      renderNext(state);
      renderQuiz(state);
      if (updatedEl) {
        updatedEl.textContent = state.updatedAt ? "Terakhir diperbarui " + window.Desa.timeAgo(state.updatedAt) : "Belum ada aktivitas tersimpan";
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        window.Desa.confirm({
          eyebrow: "Progres Belajar",
          title: "Reset seluruh progres?",
          message: "Semua modul selesai, skor kuis, langkah proyek, dan riwayat aktivitas di perangkat ini akan dihapus. Tindakan ini tidak dapat dibatalkan.",
          confirmLabel: "Ya, reset progres",
          cancelLabel: "Batal",
          danger: true,
          onConfirm: function () {
            window.DesaProgress.reset();
            render();
            window.Desa.toast("Progres belajar berhasil direset. Mulai petualangan baru!", "info");
          }
        });
      });
    }

    render();
    window.addEventListener("desa:progress", render);
    window.addEventListener("storage", function (event) {
      if (event.key === window.DesaProgress.key) {
        // state di-cache di memori; muat ulang agar perubahan tab lain terbaca
        try { window.location.reload(); } catch (err) { /* abaikan */ }
      }
    });
  });
})();
