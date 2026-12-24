/* ==========================================================================
   DESACODE — courses.js
   Memuat data kurikulum (JSON + fallback lokal) lalu merender:
   beranda, jelajahi materi, learning path, dan halaman materi.
   ========================================================================== */
(function () {
  "use strict";

  var dataPromise = null;

  function loadData() {
    if (dataPromise) return dataPromise;
    var base = document.body.getAttribute("data-base") || "";
    var fallback = window.DESACODE_DATA || null;

    function useFallback() {
      if (fallback) return fallback;
      throw new Error("Data kurikulum tidak tersedia.");
    }

    if (window.location.protocol === "file:") {
      dataPromise = Promise.resolve().then(useFallback);
      return dataPromise;
    }

    dataPromise = fetch(base + "data/courses.json", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .catch(function () { return useFallback(); });

    return dataPromise;
  }

  function pageUrl(file) {
    var base = document.body.getAttribute("data-base") || "";
    return base.indexOf("..") === 0 ? file : "pages/" + file;
  }

  function courseHref(slug) {
    return pageUrl("lesson.html?slug=" + encodeURIComponent(slug));
  }

  function buildIndex(data) {
    var index = { course: {}, category: {}, path: {}, pathOrder: {} };
    (data.courses || []).forEach(function (c) { index.course[c.slug] = c; });
    (data.categories || []).forEach(function (c) { index.category[c.id] = c; });
    (data.paths || []).forEach(function (p, i) { index.path[p.id] = p; index.pathOrder[p.id] = i; });
    return index;
  }

  function levelClass(level) {
    return "level--" + String(level || "Pemula").toLowerCase().replace(/[^a-z]/g, "");
  }

  function courseCard(course, index, extraClass) {
    var cat = index.category[course.category] || { name: course.category, accent: "#60a5fa" };
    var done = window.DesaProgress ? window.DesaProgress.isComplete(course.slug) : false;
    return (
      '<article class="course-card card card--hover reveal is-visible' + (done ? " is-complete" : "") + (extraClass ? " " + extraClass : "") + '" style="--accent:' + window.Desa.esc(cat.accent) + '">' +
        '<div class="course-card__top">' +
          '<span class="badge badge--cat">' + window.Desa.esc(cat.name) + "</span>" +
          (done ? '<span class="course-card__status">' + window.Desa.icon("check-circle") + "Selesai</span>" : "") +
        "</div>" +
        '<h3 class="course-card__title"><a href="' + courseHref(course.slug) + '">' + window.Desa.esc(course.title) + "</a></h3>" +
        '<p class="course-card__desc">' + window.Desa.esc(course.description) + "</p>" +
        '<div class="course-card__meta">' +
          "<span>" + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(course.duration)) + "</span>" +
          "<span>" + window.Desa.icon("book-open") + window.Desa.esc(course.sessions) + " sesi</span>" +
          '<span class="level ' + levelClass(course.level) + '">' + window.Desa.esc(course.level) + "</span>" +
        "</div>" +
      "</article>"
    );
  }

  /* ======================================================================
     BERANDA
     ====================================================================== */
  function initHome(data, index) {
    var pathsBox = document.getElementById("homePaths");
    var featuredBox = document.getElementById("homeFeatured");
    if (!pathsBox && !featuredBox) return;

    function renderPaths() {
      if (!pathsBox) return;
      var categories = index.category;
      var html = (data.paths || []).map(function (path, i) {
        var cat = categories[path.id] || { topics: [] };
        var count = path.modules.length;
        var tags = (cat.topics || []).slice(0, 3).map(function (t) { return "<span>" + window.Desa.esc(t) + "</span>"; }).join("");
        var href = pageUrl("learning-path.html?path=" + encodeURIComponent(path.id));
        return (
          '<article class="path-card card card--hover reveal is-visible" style="--accent:' + window.Desa.esc(path.accent) + ';--delay:' + (i * 55) + 'ms">' +
            '<div class="path-card__top">' +
              '<span class="icon-tile" style="--accent:' + window.Desa.esc(path.accent) + '">' + window.Desa.icon(path.icon) + "</span>" +
              '<span class="path-card__count">' + count + " modul</span>" +
            "</div>" +
            "<h3><a href=\"" + href + "\">" + window.Desa.esc(path.name) + "</a></h3>" +
            "<p>" + window.Desa.esc(path.tagline) + "</p>" +
            '<div class="path-card__tags">' + tags + "</div>" +
            '<div class="path-card__foot">' +
              "<span>" + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(path.duration)) + "</span>" +
              '<a class="path-card__arrow" href="' + href + '" aria-label="Buka jalur ' + window.Desa.attr(path.name) + '">' + window.Desa.icon("arrow-up-right") + "</a>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      html +=
        '<article class="path-card card path-card--cta reveal" style="--delay:' + ((data.paths || []).length * 55) + 'ms">' +
          '<span class="eyebrow">Butuh arahan?</span>' +
          "<h3>Bingung memilih jalur?</h3>" +
          "<p>Buka Learning Path untuk melihat peta modul, estimasi waktu, dan proyek akhir tiap jalur.</p>" +
          '<a class="btn btn-primary btn-sm" href="' + pageUrl("learning-path.html") + '">Buka Learning Path ' + window.Desa.icon("arrow-right") + "</a>" +
        "</article>";
      pathsBox.innerHTML = html;
    }

    function renderFeatured() {
      if (!featuredBox) return;
      var featured = (data.courses || []).filter(function (c) { return c.featured; }).reverse().slice(0, 3);
      if (featured.length < 3) {
        (data.courses || []).forEach(function (c) {
          if (featured.length < 3 && featured.indexOf(c) === -1) featured.push(c);
        });
      }
      featuredBox.innerHTML = featured.map(function (c) { return courseCard(c, index); }).join("");
    }

    renderPaths();
    renderFeatured();
    window.addEventListener("desa:progress", renderFeatured);
  }

  /* ======================================================================
     JELAJAHI MATERI
     ====================================================================== */
  function initExplore(data, index) {
    var grid = document.getElementById("courseGrid");
    if (!grid) return;
    var searchInput = document.getElementById("exploreSearch");
    var clearBtn = document.getElementById("exploreClear");
    var sortSelect = document.getElementById("exploreSort");
    var categoryBox = document.getElementById("categoryFilters");
    var levelBox = document.getElementById("levelFilters");
    var resultsEl = document.getElementById("resultsCount");
    var countBadge = document.getElementById("exploreCountBadge");

    var state = {
      q: window.Desa.getQuery("q") || "",
      category: window.Desa.getQuery("category") || "all",
      level: window.Desa.getQuery("level") || "all",
      sort: window.Desa.getQuery("sort") || "default"
    };
    if (!index.category[state.category]) state.category = "all";
    if (["Pemula", "Menengah", "Lanjutan"].indexOf(state.level) === -1) state.level = "all";
    if (["default", "az", "duration-asc", "duration-desc"].indexOf(state.sort) === -1) state.sort = "default";

    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;

    function countByCategory(id) {
      return (data.courses || []).filter(function (c) { return id === "all" || c.category === id; }).length;
    }

    function renderFilters() {
      if (categoryBox) {
        var html = '<button class="chip" type="button" data-category="all">Semua <span class="chip__count">' + (data.courses || []).length + "</span></button>";
        (data.categories || []).forEach(function (cat) {
          html += '<button class="chip" type="button" data-category="' + window.Desa.attr(cat.id) + '">' + window.Desa.esc(cat.name) + ' <span class="chip__count">' + countByCategory(cat.id) + "</span></button>";
        });
        categoryBox.innerHTML = html;
      }
      if (levelBox) {
        var levels = ["all", "Pemula", "Menengah", "Lanjutan"];
        levelBox.innerHTML = levels.map(function (lv) {
          var count = lv === "all" ? (data.courses || []).length : (data.courses || []).filter(function (c) { return c.level === lv; }).length;
          return '<button class="chip" type="button" data-level="' + lv + '">' + (lv === "all" ? "Semua level" : lv) + ' <span class="chip__count">' + count + "</span></button>";
        }).join("");
      }
      syncFilterButtons();
    }

    function syncFilterButtons() {
      if (categoryBox) {
        window.Desa.qsa("[data-category]", categoryBox).forEach(function (btn) {
          var active = btn.getAttribute("data-category") === state.category;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      }
      if (levelBox) {
        window.Desa.qsa("[data-level]", levelBox).forEach(function (btn) {
          var active = btn.getAttribute("data-level") === state.level;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      }
    }

    function filtered() {
      var q = state.q.trim().toLowerCase();
      var list = (data.courses || []).filter(function (c) {
        if (state.category !== "all" && c.category !== state.category) return false;
        if (state.level !== "all" && c.level !== state.level) return false;
        if (!q) return true;
        var haystack = [c.title, c.description, c.level, (c.tags || []).join(" "), (index.category[c.category] || {}).name || ""].join(" ").toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
      list.sort(function (a, b) {
        if (state.sort === "az") return a.title.localeCompare(b.title, "id");
        if (state.sort === "duration-asc") return a.duration - b.duration;
        if (state.sort === "duration-desc") return b.duration - a.duration;
        var pa = index.pathOrder[a.path], pb = index.pathOrder[b.path];
        if (pa !== pb) return (pa == null ? 99 : pa) - (pb == null ? 99 : pb);
        return a.order - b.order;
      });
      return list;
    }

    function updateUrl() {
      try {
        var params = new URLSearchParams();
        if (state.q.trim()) params.set("q", state.q.trim());
        if (state.category !== "all") params.set("category", state.category);
        if (state.level !== "all") params.set("level", state.level);
        if (state.sort !== "default") params.set("sort", state.sort);
        var qs = params.toString();
        history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
      } catch (err) { /* abaikan */ }
    }

    function render() {
      var list = filtered();
      if (resultsEl) resultsEl.innerHTML = "Menampilkan <strong>" + list.length + "</strong> dari " + (data.courses || []).length + " modul";
      if (countBadge) countBadge.textContent = list.length + " modul";
      if (clearBtn) clearBtn.hidden = !state.q;
      if (list.length) {
        grid.innerHTML = list.map(function (c) { return courseCard(c, index); }).join("");
      } else {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1">' +
            '<span class="empty-state__icon">' + window.Desa.icon("search") + "</span>" +
            "<h3>Belum ada modul yang cocok</h3>" +
            "<p>Coba kata kunci lain atau longgarkan filter kategori dan level. Semua modul tetap bisa kamu jelajahi.</p>" +
            '<button class="btn btn-secondary" type="button" data-reset-filters>' + window.Desa.icon("rotate-ccw") + "Reset filter</button>" +
          "</div>";
      }
      syncFilterButtons();
    }

    function resetFilters() {
      state.q = ""; state.category = "all"; state.level = "all"; state.sort = "default";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "default";
      updateUrl();
      render();
    }

    renderFilters();
    render();

    if (categoryBox) {
      categoryBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category");
        updateUrl(); render();
      });
    }
    if (levelBox) {
      levelBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-level]");
        if (!btn) return;
        state.level = btn.getAttribute("data-level");
        updateUrl(); render();
      });
    }
    if (searchInput) {
      var onSearch = window.Desa.debounce(function () {
        state.q = searchInput.value;
        updateUrl(); render();
      }, 130);
      searchInput.addEventListener("input", onSearch);
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        state.q = ""; searchInput.value = "";
        updateUrl(); render(); searchInput.focus();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        updateUrl(); render();
      });
    }
    grid.addEventListener("click", function (event) {
      if (event.target.closest("[data-reset-filters]")) resetFilters();
    });
    window.addEventListener("desa:progress", render);
  }

  /* ======================================================================
     LEARNING PATH
     ====================================================================== */
  function initLearningPath(data, index) {
    var nav = document.getElementById("pathNavList");
    var detail = document.getElementById("pathDetail");
    if (!nav || !detail) return;

    var activeId = window.Desa.getQuery("path");
    if (!index.path[activeId]) activeId = (data.paths[0] || {}).id || null;
    if (!activeId) {
      detail.innerHTML = '<div class="empty-state"><h3>Belum ada jalur belajar</h3><p>Data jalur belum tersedia.</p></div>';
      return;
    }

    function pathProgress(id) {
      if (window.DesaProgress) return window.DesaProgress.getPathProgress(id);
      return { done: 0, total: (index.path[id] || { modules: [] }).modules.length, percent: 0, complete: false };
    }

    function renderNav() {
      nav.innerHTML = (data.paths || []).map(function (path) {
        var prog = pathProgress(path.id);
        return (
          '<button class="path-nav__item" type="button" role="tab" data-path="' + window.Desa.attr(path.id) + '" aria-selected="false" style="--accent:' + window.Desa.esc(path.accent) + '">' +
            '<span class="icon-tile icon-tile--sm" style="--accent:' + window.Desa.esc(path.accent) + '">' + window.Desa.icon(path.icon) + "</span>" +
            '<span class="path-nav__text"><strong>' + window.Desa.esc(path.name) + "</strong><small>" + path.modules.length + " modul · " + window.Desa.esc(window.Desa.formatDuration(path.duration)) + "</small></span>" +
            '<span class="path-nav__check"' + (prog.complete ? "" : " hidden") + ">" + window.Desa.icon("check-circle") + "</span>" +
          "</button>"
        );
      }).join("");
      syncNav();
    }

    function syncNav() {
      window.Desa.qsa("[data-path]", nav).forEach(function (btn) {
        var id = btn.getAttribute("data-path");
        var selected = id === activeId;
        btn.setAttribute("aria-selected", String(selected));
        btn.setAttribute("tabindex", selected ? "0" : "-1");
        var check = window.Desa.qs(".path-nav__check", btn);
        if (check) check.hidden = !pathProgress(id).complete;
      });
    }

    function checkList(items, className) {
      return '<ul class="check-list' + (className ? " " + className : "") + '">' + items.map(function (item) {
        return "<li>" + window.Desa.icon("check") + "<span>" + window.Desa.esc(item) + "</span></li>";
      }).join("") + "</ul>";
    }

    function metaItem(iconName, label, value) {
      return '<div class="path-meta-item">' + window.Desa.icon(iconName) + "<div><span>" + label + "</span><strong>" + window.Desa.esc(value) + "</strong></div></div>";
    }

    function renderDetail() {
      var path = index.path[activeId];
      var modules = path.modules.map(function (slug) { return index.course[slug]; }).filter(Boolean);
      var prog = pathProgress(path.id);
      var nextIndex = -1;
      for (var i = 0; i < modules.length; i++) {
        if (!(window.DesaProgress && window.DesaProgress.isComplete(modules[i].slug))) { nextIndex = i; break; }
      }
      var outcomesA = [], outcomesB = [];
      (path.outcomes || []).forEach(function (o, i) { (i % 2 === 0 ? outcomesA : outcomesB).push(o); });
      var accent = window.Desa.esc(path.accent);

      var steps = modules.map(function (course, i) {
        var done = window.DesaProgress ? window.DesaProgress.isComplete(course.slug) : false;
        var isNext = i === nextIndex;
        var marker = done ? window.Desa.icon("check") : String(i + 1).padStart(2, "0");
        var btnClass = done ? "btn-outline" : isNext ? "btn-primary" : "btn-secondary";
        var label = done ? "Ulangi materi" : isNext ? "Mulai sekarang" : "Lihat modul";
        var tags = (course.tags || []).slice(0, 3).map(function (t) { return "<span>" + window.Desa.esc(t) + "</span>"; }).join("");
        return (
          '<article class="path-step' + (done ? " is-done" : "") + (isNext ? " is-next" : "") + '" style="--accent:' + accent + '">' +
            '<span class="path-step__marker" aria-hidden="true">' + marker + "</span>" +
            '<div class="path-step__card card' + (done ? " is-done" : "") + '">' +
              '<div class="path-step__meta">' +
                '<span class="level ' + levelClass(course.level) + '">' + window.Desa.esc(course.level) + "</span>" +
                "<span>" + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(course.duration)) + "</span>" +
                "<span>" + window.Desa.icon("book-open") + window.Desa.esc(course.sessions) + " sesi</span>" +
                (done ? '<span class="badge badge--success">' + window.Desa.icon("check") + "Selesai</span>" : "") +
              "</div>" +
              '<h4><a href="' + courseHref(course.slug) + '">' + window.Desa.esc(course.title) + "</a></h4>" +
              "<p>" + window.Desa.esc(course.description) + "</p>" +
              '<div class="path-step__foot">' +
                '<div class="path-step__tags">' + tags + "</div>" +
                '<a class="btn btn-sm ' + btnClass + '" href="' + courseHref(course.slug) + '">' + label + " " + window.Desa.icon("arrow-right") + "</a>" +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      var project = path.project || {};
      var projectStep =
        '<article class="path-step path-step--project" style="--accent:' + accent + '">' +
          '<span class="path-step__marker" aria-hidden="true">' + window.Desa.icon("rocket") + "</span>" +
          '<div class="path-step__card card">' +
            '<div class="path-step__meta"><span class="badge badge--warning">' + window.Desa.icon("trophy") + "Proyek akhir</span></div>" +
            "<h4>" + window.Desa.esc(project.title || "Proyek akhir jalur") + "</h4>" +
            "<p>" + window.Desa.esc(project.description || "Terapkan semua materi dalam satu proyek nyata.") + "</p>" +
            '<div class="path-step__foot">' +
              '<div class="path-step__tags"><span>Praktik langsung</span><span>Portofolio</span></div>' +
              '<a class="btn btn-sm btn-primary" href="' + window.Desa.esc(pageUrl(project.url || "projects.html")) + '">Buka proyek ' + window.Desa.icon("arrow-up-right") + "</a>" +
            "</div>" +
          "</div>" +
        "</article>";

      detail.innerHTML =
        '<section class="path-hero card" style="--accent:' + accent + '" aria-labelledby="pathTitle-' + window.Desa.attr(path.id) + '">' +
          '<div class="path-hero__main">' +
            '<span class="icon-tile icon-tile--lg" style="--accent:' + accent + '">' + window.Desa.icon(path.icon) + "</span>" +
            "<div>" +
              '<p class="eyebrow">Jalur belajar · ' + path.modules.length + " modul</p>" +
              '<h2 id="pathTitle-' + window.Desa.attr(path.id) + '">' + window.Desa.esc(path.name) + "</h2>" +
              "<p>" + window.Desa.esc(path.description) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="path-hero__meta">' +
            metaItem("layers", "Modul", path.modules.length + " modul") +
            metaItem("clock", "Estimasi", window.Desa.formatDuration(path.duration)) +
            metaItem("bar-chart", "Level", path.level) +
            metaItem("folder", "Proyek akhir", "1 proyek") +
          "</div>" +
          '<div class="path-hero__outcomes">' +
            "<h3>Yang akan kamu kuasai</h3>" +
            '<div class="path-outcomes-grid">' + checkList(outcomesA) + (outcomesB.length ? checkList(outcomesB) : "") + "</div>" +
          "</div>" +
          '<div class="path-progress">' +
            '<div class="path-progress__head"><span>Progres jalur ini</span><strong>' + prog.done + " dari " + prog.total + " modul · " + prog.percent + "%</strong></div>" +
            '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + prog.percent + '"><span style="width:' + prog.percent + '%"></span></div>' +
          "</div>" +
        "</section>" +
        '<div class="path-map-head">' +
          '<div><h3>Peta modul</h3><p>Ikuti urutan dari atas ke bawah, lalu selesaikan proyek akhir.</p></div>' +
          '<span class="badge">' + window.Desa.icon("map") + window.Desa.esc(path.tagline) + "</span>" +
        "</div>" +
        '<div class="path-timeline">' + steps + projectStep + "</div>";
    }

    function selectPath(id, focusTab) {
      if (!index.path[id] || id === activeId) return;
      activeId = id;
      try {
        history.replaceState(null, "", window.location.pathname + "?path=" + encodeURIComponent(id));
      } catch (err) { /* abaikan */ }
      syncNav();
      renderDetail();
      if (focusTab) {
        var selected = window.Desa.qs('[data-path="' + id + '"]', nav);
        if (selected) selected.focus();
      }
      if (window.matchMedia("(max-width: 1024px)").matches) {
        var top = detail.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: top, behavior: window.Desa.reduceMotion ? "auto" : "smooth" });
      }
    }

    nav.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-path]");
      if (btn) selectPath(btn.getAttribute("data-path"));
    });
    nav.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      var ids = (data.paths || []).map(function (p) { return p.id; });
      var current = ids.indexOf(activeId);
      var dir = (event.key === "ArrowDown" || event.key === "ArrowRight") ? 1 : -1;
      var next = ids[(current + dir + ids.length) % ids.length];
      if (next) { event.preventDefault(); selectPath(next, true); }
    });

    renderNav();
    renderDetail();
    window.addEventListener("desa:progress", function () { renderNav(); renderDetail(); });
  }

  /* ======================================================================
     MATERI (LESSON)
     ====================================================================== */
  var KEYWORDS = {
    python: "and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None",
    bash: "if then else elif fi for while do done case esac function in select until time echo cd ls mkdir rm cp mv cat grep sed awk curl chmod chown sudo apt pip python python3 git docker nano vim touch source export read test",
    javascript: "async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield true false null undefined",
    jsx: "async await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield true false null undefined",
    sql: "SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY FOREIGN REFERENCES JOIN LEFT RIGHT INNER ON GROUP BY ORDER HAVING LIMIT OFFSET AND OR NOT NULL AS DISTINCT INDEX ALTER DROP DATABASE USE LIKE IN IS BETWEEN COUNT SUM AVG MIN MAX INTEGER TEXT VARCHAR BOOLEAN DATE DEFAULT AUTO_INCREMENT",
    java: "abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null String",
    cpp: "alignas alignof auto bool break case catch char class const constexpr continue decltype default delete do double else enum explicit export extern false float for friend goto if inline int long namespace new noexcept nullptr operator private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while cin cout endl std vector string include define",
    http: "GET POST PUT PATCH DELETE HEAD OPTIONS HTTP HTTPS Host User-Agent Accept Content-Type Authorization Content-Length Cache-Control Connection",
    nginx: "events http server listen location proxy_pass return root index include upstream try_files rewrite server_name add_header ssl_certificate ssl_certificate_key",
    ini: "Unit Service Install Environment ExecStart Restart User Group WorkingDirectory Description"
  };

  function highlightHtml(code) {
    var rx = /(<!--[\s\S]*?-->)|("(?:[^"\\]|\\.)*")|(<\/?[a-zA-Z][\w:-]*)|([a-zA-Z-]+)(?==)|(\/?>|<!DOCTYPE)/g;
    var out = "", last = 0, m;
    while ((m = rx.exec(code))) {
      out += window.Desa.esc(code.slice(last, m.index));
      if (m[1]) out += '<span class="tok-com">' + window.Desa.esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tok-str">' + window.Desa.esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tok-tag">' + window.Desa.esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="tok-attr">' + window.Desa.esc(m[4]) + "</span>";
      else out += '<span class="tok-tag">' + window.Desa.esc(m[5]) + "</span>";
      last = rx.lastIndex;
    }
    return out + window.Desa.esc(code.slice(last));
  }

  function highlightCode(code, lang) {
    code = String(code == null ? "" : code);
    lang = String(lang || "text").toLowerCase();
    if (lang === "html") return highlightHtml(code);
    var keys = KEYWORDS[lang] || "";
    if (!keys) return window.Desa.esc(code);

    var kw = keys.split(/\s+/).join("|");
    var comment = (lang === "python" || lang === "bash" || lang === "nginx" || lang === "ini")
      ? "#[^\\n]*"
      : (lang === "sql" ? "--[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/");
    var rx = new RegExp(
      '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`(?:\\\\.|[^`\\\\])*`)|(' + comment + ')|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b(?:' + kw + ')\\b)',
      "gm" + (lang === "sql" ? "i" : "")
    );
    var out = "", last = 0, m;
    while ((m = rx.exec(code))) {
      out += window.Desa.esc(code.slice(last, m.index));
      if (m[1]) out += '<span class="tok-str">' + window.Desa.esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tok-com">' + window.Desa.esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tok-num">' + window.Desa.esc(m[3]) + "</span>";
      else out += '<span class="tok-kw">' + window.Desa.esc(m[4]) + "</span>";
      last = rx.lastIndex;
    }
    return out + window.Desa.esc(code.slice(last));
  }

  function codeBlock(block) {
    var lang = String(block.language || "text");
    return (
      '<div class="code-block">' +
        '<div class="code-block__head">' +
          '<span class="code-block__lang">' + window.Desa.esc(lang) + "</span>" +
          '<button class="copy-btn" type="button" aria-label="Salin kode">' + window.Desa.icon("copy") + "<span>Salin</span></button>" +
        "</div>" +
        '<div class="code-block__body"><pre><code class="language-' + window.Desa.attr(lang) + '">' + highlightCode(block.code, lang) + "</code></pre></div>" +
      "</div>"
    );
  }

  function tableBlock(block) {
    var headers = Array.isArray(block.headers) ? block.headers : [];
    var rows = Array.isArray(block.rows) ? block.rows : [];
    var head = headers.map(function (h) { return '<th scope="col">' + window.Desa.esc(h) + "</th>"; }).join("");
    var body = rows.map(function (row) {
      return "<tr>" + row.map(function (cell) { return "<td>" + window.Desa.esc(cell) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return '<div class="table-wrap"><table><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  function blockHtml(block) {
    if (!block || typeof block !== "object") return "";
    var esc = window.Desa.esc;
    switch (block.type) {
      case "p": return "<p>" + esc(block.text) + "</p>";
      case "h": return "<h2>" + esc(block.text) + "</h2>";
      case "list":
        return "<ul>" + (block.items || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
      case "steps":
        return '<ol class="steps-list">' + (block.items || []).map(function (item) { return "<li><span>" + esc(item) + "</span></li>"; }).join("") + "</ol>";
      case "code": return codeBlock(block);
      case "table": return tableBlock(block);
      case "tip":
      case "warning":
        var warning = block.type === "warning";
        return (
          '<div class="callout callout--' + (warning ? "warning" : "tip") + '">' +
            '<span class="callout__icon">' + window.Desa.icon(warning ? "alert-triangle" : "lightbulb") + "</span>" +
            "<div><strong class=\"callout__title\">" + esc(block.title || (warning ? "Perhatian" : "Tips")) + "</strong>" +
            "<p>" + esc(block.text || "") + "</p></div>" +
          "</div>"
        );
      default: return "";
    }
  }

  function initReadingProgressMonitor() {
    var bar = document.getElementById("readingBar");
    if (!bar) return;
    var ticking = false;
    function update() {
      var content = window.Desa.qs(".lesson-content");
      if (!content) { bar.style.width = "0%"; return; }
      var rect = content.getBoundingClientRect();
      var top = rect.top + window.scrollY;
      var height = Math.max(rect.height, 1);
      var start = top - window.innerHeight * 0.35;
      var end = top + height - window.innerHeight * 0.65;
      var p = (window.scrollY - start) / Math.max(end - start, 1);
      p = Math.max(0, Math.min(1, p));
      bar.style.width = (p * 100).toFixed(1) + "%";
    }
    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; update(); });
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.DesaReadingUpdate = update;
    update();
  }

  function initLesson(data, index) {
    var app = document.getElementById("lessonApp");
    if (!app) return;

    function lessonNotFound() {
      app.innerHTML =
        '<section class="page-hero page-hero--center"><div class="container">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + pageUrl("courses.html") + '">Jelajahi</a><span class="breadcrumb__sep">/</span><span aria-current="page">Modul</span></nav>' +
          "<h1>Modul tidak ditemukan</h1>" +
          '<p class="lead">Slug modul yang kamu buka tidak tersedia. Pilih modul lain dari katalog kurikulum DESACODE.</p>' +
          '<div class="mt-24"><a class="btn btn-primary" href="' + pageUrl("courses.html") + '">' + window.Desa.icon("compass") + "Jelajahi semua modul</a></div>" +
        "</div></section>";
    }

    function navHtml(current, path) {
      return path.modules.map(function (slug, i) {
        var c = index.course[slug];
        if (!c) return "";
        var active = slug === current.slug;
        var done = window.DesaProgress && window.DesaProgress.isComplete(slug);
        return (
          '<a class="lesson-nav__item' + (active ? " is-active" : "") + (done ? " is-done" : "") + '" href="' + courseHref(slug) + '"' + (active ? ' aria-current="page"' : "") + ">" +
            '<span class="lesson-nav__num" aria-hidden="true">' + (done ? window.Desa.icon("check") : String(i + 1).padStart(2, "0")) + "</span>" +
            '<span class="lesson-nav__text"><strong>' + window.Desa.esc(c.title) + "</strong>" +
            "<small>" + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(c.duration)) + (done ? " · Selesai" : "") + "</small></span>" +
          "</a>"
        );
      }).join("");
    }

    function progressInner(path) {
      var prog = window.DesaProgress ? window.DesaProgress.getPathProgress(path.id) : { done: 0, total: path.modules.length, percent: 0, complete: false };
      return (
        '<div class="lesson-progress-card__top"><span>Progres jalur</span><strong>' + prog.done + "/" + prog.total + " modul</strong></div>" +
        '<div class="progress-track" role="progressbar" aria-label="Progres jalur" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + prog.percent + '"><span style="width:' + prog.percent + '%"></span></div>' +
        '<p class="fine-print" style="margin-top:10px">' + (prog.complete ? "Semua modul di jalur ini sudah selesai. Lanjut ke proyek akhir!" : "Selesaikan modul satu per satu agar progresmu tersimpan.") + "</p>" +
        '<a class="link-arrow" href="' + pageUrl("learning-path.html?path=" + encodeURIComponent(path.id)) + '">Lihat peta jalur ' + window.Desa.icon("arrow-right") + "</a>"
      );
    }

    function completeCard(course, done) {
      return (
        '<section class="lesson-complete card' + (done ? " is-done" : "") + '" id="lessonComplete">' +
          '<div class="lesson-complete__text">' +
            '<span class="lesson-complete__icon">' + window.Desa.icon(done ? "check-circle" : "circle") + "</span>" +
            "<div><strong>" + (done ? "Modul selesai dipelajari!" : "Sudah paham materinya?") + "</strong>" +
            "<span>" + (done ? "Progres tersimpan di perangkat ini. Kamu bisa mengulang kapan saja." : "Tandai modul ini selesai untuk memperbarui progres belajarmu.") + "</span></div>" +
          "</div>" +
          '<button class="btn ' + (done ? "btn-outline" : "btn-primary") + '" type="button" data-lesson-toggle>' +
            window.Desa.icon(done ? "rotate-ccw" : "check") + (done ? "Tandai belum selesai" : "Tandai selesai") +
          "</button>" +
        "</section>"
      );
    }

    function renderView(current) {
      var cat = index.category[current.category] || { name: current.category, accent: "#60a5fa" };
      var path = index.path[current.path] || { id: current.path, name: current.path, modules: [current.slug] };
      var modules = path.modules.map(function (slug) { return index.course[slug]; }).filter(Boolean);
      var idx = path.modules.indexOf(current.slug);
      var prev = idx > 0 ? index.course[path.modules[idx - 1]] : null;
      var next = idx > -1 && idx < path.modules.length - 1 ? index.course[path.modules[idx + 1]] : null;
      var done = window.DesaProgress && window.DesaProgress.isComplete(current.slug);
      var accent = window.Desa.esc(cat.accent);
      var pathName = window.Desa.esc(path.name);

      var objectives = (current.objectives || []).map(function (o) {
        return "<li>" + window.Desa.icon("check") + "<span>" + window.Desa.esc(o) + "</span></li>";
      }).join("");
      var content = (current.blocks || []).map(blockHtml).join("");
      var summary = (current.summary || []).map(function (s) { return "<li>" + window.Desa.esc(s) + "</li>"; }).join("");
      var exercise = current.exercise || {};

      var pager =
        '<nav class="lesson-pager" aria-label="Navigasi modul">' +
          (prev
            ? '<a class="lesson-pager__item" href="' + courseHref(prev.slug) + '"><span>' + window.Desa.icon("arrow-left") + "Sebelumnya</span><strong>" + window.Desa.esc(prev.title) + "</strong></a>"
            : '<span class="lesson-pager__spacer" aria-hidden="true"></span>') +
          (next
            ? '<a class="lesson-pager__item lesson-pager__item--next" href="' + courseHref(next.slug) + '"><span>Berikutnya' + window.Desa.icon("arrow-right") + '</span><strong>' + window.Desa.esc(next.title) + "</strong></a>"
            : '<span class="lesson-pager__spacer" aria-hidden="true"></span>') +
        "</nav>";

      app.innerHTML =
        '<section class="lesson-hero" style="--accent:' + accent + '"><div class="container lesson-hero__inner">' +
          '<div class="lesson-hero__main">' +
            '<div class="lesson-hero__badges">' +
              '<a class="badge badge--cat" style="--accent:' + accent + '" href="' + pageUrl("courses.html?category=" + encodeURIComponent(current.category)) + '">' + window.Desa.esc(cat.name) + "</a>" +
              '<span class="badge badge--brand">' + window.Desa.icon("layers") + "Modul " + (idx + 1) + " dari " + path.modules.length + "</span>" +
              '<span class="badge">' + window.Desa.esc(cat.name) + " · " + pathName + "</span>" +
            "</div>" +
            "<h1>" + window.Desa.esc(current.title) + "</h1>" +
            '<p class="lead">' + window.Desa.esc(current.description) + "</p>" +
            '<div class="page-hero__meta" style="margin-top:18px">' +
              '<span class="hero-chip">' + window.Desa.icon("clock") + window.Desa.esc(window.Desa.formatDuration(current.duration)) + "</span>" +
              '<span class="hero-chip">' + window.Desa.icon("book-open") + window.Desa.esc(current.sessions) + " sesi</span>" +
              '<span class="hero-chip">' + window.Desa.icon("bar-chart") + window.Desa.esc(current.level) + "</span>" +
              '<span class="hero-chip">' + window.Desa.icon(path.icon || "layers") + pathName + "</span>" +
            "</div>" +
          "</div>" +
          '<aside class="lesson-progress-card" id="lessonProgressCard" aria-label="Progres jalur">' + progressInner(path) + "</aside>" +
        "</div></section>" +
        '<section class="section section--tight"><div class="container lesson-layout">' +
          '<aside class="lesson-sidebar">' +
            '<div><p class="eyebrow">Jalur belajar</p><h2><a href="' + pageUrl("learning-path.html?path=" + encodeURIComponent(path.id)) + '">' + pathName + "</a></h2></div>" +
            '<nav class="lesson-nav" id="lessonNav" aria-label="Modul dalam jalur ' + window.Desa.attr(path.name) + '">' + navHtml(current, path) + "</nav>" +
            '<a class="btn btn-outline btn-sm btn-block" href="' + pageUrl("learning-path.html?path=" + encodeURIComponent(path.id)) + '">' + window.Desa.icon("map") + "Lihat Learning Path</a>" +
          "</aside>" +
          '<div class="lesson-article">' +
            '<section class="lesson-objectives card">' +
              "<h2>" + window.Desa.icon("target") + "Tujuan pembelajaran</h2>" +
              '<ul class="check-list">' + objectives + "</ul>" +
            "</section>" +
            '<div class="lesson-content prose" id="lessonContent">' + content + "</div>" +
            '<section class="lesson-exercise card">' +
              '<div class="lesson-exercise__head"><span class="icon-tile icon-tile--sm" style="--accent:' + accent + '">' + window.Desa.icon("flask") + "</span><h2>Latihan: " + window.Desa.esc(exercise.title || "Praktik mandiri") + "</h2></div>" +
              "<p>" + window.Desa.esc(exercise.text || "Terapkan materi yang baru dipelajari dengan membuat contoh kecil sendiri.") + "</p>" +
              '<div class="lesson-exercise__hint">' + window.Desa.icon("lightbulb") + '<span>Coba tulis dan jalankan kodenya di <a class="link-inline" href="' + pageUrl("playground.html") + '">Code Playground</a>, lalu bandingkan hasilnya dengan materi di atas.</span></div>' +
            "</section>" +
            '<section class="lesson-summary card">' +
              "<h2>" + window.Desa.icon("check-circle") + "Ringkasan singkat</h2>" +
              "<ul>" + summary + "</ul>" +
            "</section>" +
            '<div id="lessonCompleteWrap">' + completeCard(current, done) + "</div>" +
            pager +
          "</div>" +
        "</div></section>";

      if (window.DesaReadingUpdate) window.requestAnimationFrame(window.DesaReadingUpdate);
    }

    var courses = data.courses || [];
    var slug = window.Desa.getQuery("slug");
    var fallbackCourse = (data.paths && data.paths[0] && index.course[data.paths[0].modules[0]]) || courses[0];
    if (!slug && fallbackCourse) {
      slug = fallbackCourse.slug;
      try { history.replaceState(null, "", window.location.pathname + "?slug=" + encodeURIComponent(slug)); } catch (err) { /* abaikan */ }
    }
    var current = index.course[slug];
    if (!current) { lessonNotFound(); return; }

    var path = index.path[current.path] || { id: current.path, name: current.path, modules: [current.slug] };

    function refreshCompletion() {
      if (!index.course[current.slug]) return;
      var done = window.DesaProgress && window.DesaProgress.isComplete(current.slug);
      var wrap = document.getElementById("lessonCompleteWrap");
      if (wrap) wrap.innerHTML = completeCard(current, done);
      var nav = document.getElementById("lessonNav");
      if (nav) nav.innerHTML = navHtml(current, path);
      var card = document.getElementById("lessonProgressCard");
      if (card) card.innerHTML = progressInner(path);
    }

    renderView(current);

    app.addEventListener("click", function (event) {
      var toggle = event.target.closest("[data-lesson-toggle]");
      if (!toggle || !window.DesaProgress) return;
      var nowDone = window.DesaProgress.toggleLesson(current.slug, { title: current.title, path: current.path });
      window.Desa.toast(nowDone ? "Modul ditandai selesai. Progresmu tersimpan!" : "Tanda selesai modul dihapus.");
    });

    window.addEventListener("desa:progress", refreshCompletion);
  }

  /* ======================================================================
     INISIALISASI
     ====================================================================== */
  function init() {
    initReadingProgressMonitor();
    var needed = document.getElementById("homePaths") || document.getElementById("homeFeatured") ||
      document.getElementById("courseGrid") || document.getElementById("pathNavList") || document.getElementById("lessonApp");
    if (!needed) return;

    loadData().then(function (data) {
      var index = buildIndex(data);
      window.DesaCourseIndex = index;
      window.DesaData = data;
      try {
        initHome(data, index);
        initExplore(data, index);
        initLearningPath(data, index);
        initLesson(data, index);
      } catch (err) {
        if (window.console) console.error("DESACODE:", err);
        showLoadError(err);
      }
    }).catch(function (err) {
      if (window.console) console.error("DESACODE:", err);
      showLoadError(err);
    });
  }

  function showLoadError(err) {
    var grid = document.getElementById("courseGrid");
    if (grid) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="empty-state__icon">' + window.Desa.icon("alert-triangle") + "</span><h3>Gagal memuat data kurikulum</h3><p>Pastikan berkas data/courses.json tersedia atau muat ulang halaman.</p></div>";
    }
    var lessonApp = document.getElementById("lessonApp");
    if (lessonApp) {
      lessonApp.innerHTML = '<section class="section"><div class="container"><div class="empty-state"><span class="empty-state__icon">' + window.Desa.icon("alert-triangle") + "</span><h3>Materi belum bisa dimuat</h3><p>Periksa koneksi atau berkas data kurikulum, lalu muat ulang halaman ini.</p></div></div></section>";
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
