/* ==========================================================================
   DESACODE — playground.js
   Editor HTML/CSS/JS tiga tab, pratinjau iframe sandbox, konsol tertangkap,
   template siap pakai, draf otomatis, dan unduh hasil.
   ========================================================================== */
(function () {
  "use strict";

  var DRAFT_KEY = "desacode-playground-draft-v1";

  var TEMPLATES = {
    "sambutan": {
      label: "Halaman Sambutan",
      html: [
        '<main class="kartu">',
        '  <span class="label">DESACODE Playground</span>',
        '  <h1>Halo, <span id="nama">Koder</span>!</h1>',
        '  <p>Ubah HTML, CSS, dan JavaScript di sebelah kiri, lalu lihat hasilnya langsung di sini.</p>',
        '  <button id="tombol">Klik aku</button>',
        '  <p class="output" id="output">Tombol belum diklik.</p>',
        '</main>'
      ].join("\n"),
      css: [
        '* { box-sizing: border-box; }',
        'body {',
        '  margin: 0; min-height: 100vh; display: grid; place-items: center;',
        '  padding: 24px; font-family: system-ui, sans-serif;',
        '  background: radial-gradient(circle at top, #1e3a8a, #070d19 68%);',
        '  color: #f8fafc;',
        '}',
        '.kartu {',
        '  width: min(100%, 420px); padding: 32px; border-radius: 24px;',
        '  background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(96, 165, 250, 0.3);',
        '  box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.8);',
        '}',
        '.label { color: #60a5fa; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }',
        'h1 { margin: 12px 0 8px; font-size: 30px; letter-spacing: -0.03em; }',
        'h1 span { color: #60a5fa; }',
        'p { color: #94a3b8; line-height: 1.65; }',
        'button {',
        '  margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px;',
        '  background: #2563eb; color: #fff; font-weight: 700; cursor: pointer;',
        '}',
        'button:hover { background: #3b82f6; }',
        '.output { margin-top: 16px; padding-top: 14px; border-top: 1px dashed #334155; color: #86efac; }'
      ].join("\n"),
      js: [
        'const tombol = document.getElementById("tombol");',
        'const output = document.getElementById("output");',
        'let jumlah = 0;',
        '',
        'tombol.addEventListener("click", () => {',
        '  jumlah += 1;',
        '  output.textContent = `Tombol diklik ${jumlah} kali.`;',
        '  console.log("Klik ke-" + jumlah);',
        '});'
      ].join("\n")
    },
    "kartu-profil": {
      label: "Kartu Profil",
      html: [
        '<article class="profil">',
        '  <div class="avatar">DK</div>',
        '  <h2>Dewi Koder</h2>',
        '  <p class="peran">Frontend Learner · Bandung</p>',
        '  <p>Sedang belajar HTML, CSS, dan JavaScript lewat proyek kecil setiap hari.</p>',
        '  <div class="skill"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>',
        '  <button id="ikuti">Ikuti</button>',
        '</article>'
      ].join("\n"),
      css: [
        '* { box-sizing: border-box; }',
        'body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }',
        '.profil { width: min(100%, 360px); padding: 28px; text-align: center; background: #fff; border-radius: 24px; box-shadow: 0 24px 60px -28px rgba(15, 23, 42, .45); }',
        '.avatar { width: 76px; height: 76px; margin: 0 auto 14px; display: grid; place-items: center; border-radius: 50%; background: linear-gradient(135deg, #60a5fa, #1d4ed8); color: #fff; font-size: 26px; font-weight: 800; }',
        'h2 { margin: 0; font-size: 22px; }',
        '.peran { margin: 4px 0 12px; color: #64748b; font-size: 13px; font-weight: 600; }',
        '.profil p { color: #475569; font-size: 14px; line-height: 1.65; }',
        '.skill { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 16px 0 20px; }',
        '.skill span { padding: 4px 10px; border-radius: 99px; background: #dbeafe; color: #1d4ed8; font-size: 12px; font-weight: 700; }',
        'button { width: 100%; padding: 12px; border: 0; border-radius: 12px; background: #0f172a; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }',
        'button.sudah { background: #059669; }'
      ].join("\n"),
      js: [
        'const btn = document.getElementById("ikuti");',
        'btn.addEventListener("click", () => {',
        '  const sudah = btn.classList.toggle("sudah");',
        '  btn.textContent = sudah ? "Sudah diikuti ✓" : "Ikuti";',
        '  console.log(sudah ? "Kamu mengikuti Dewi" : "Berhenti mengikuti");',
        '});'
      ].join("\n")
    },
    "tombol": {
      label: "Tombol Interaktif",
      html: [
        '<main class="panggung">',
        '  <h1>Pilih warna suasanamu</h1>',
        '  <p>Setiap klik mengganti warna tombol dan mencatatnya di konsol.</p>',
        '  <button id="warna">Klik untuk ganti warna</button>',
        '</main>'
      ].join("\n"),
      css: [
        '* { box-sizing: border-box; }',
        'body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: system-ui, sans-serif; background: #0b1424; color: #e2e8f0; text-align: center; }',
        'h1 { margin: 0 0 8px; font-size: 26px; }',
        'p { color: #94a3b8; margin: 0 0 22px; }',
        'button { padding: 16px 28px; border: 0; border-radius: 99px; background: #2563eb; color: #fff; font: inherit; font-weight: 700; cursor: pointer; transition: transform .2s, background .3s; }',
        'button:hover { transform: translateY(-2px) scale(1.03); }'
      ].join("\n"),
      js: [
        'const warna = ["#2563eb", "#7c3aed", "#db2777", "#ea580c", "#059669"];',
        'let posisi = 0;',
        'const tombol = document.getElementById("warna");',
        '',
        'tombol.addEventListener("click", () => {',
        '  posisi = (posisi + 1) % warna.length;',
        '  tombol.style.background = warna[posisi];',
        '  console.info("Warna aktif:", warna[posisi]);',
        '});'
      ].join("\n")
    },
    "todo": {
      label: "Aplikasi To-do",
      html: [
        '<main class="app">',
        '  <h1>Target Belajar Hari Ini</h1>',
        '  <form id="form">',
        '    <input id="input" placeholder="Tulis target baru..." autocomplete="off">',
        '    <button type="submit">Tambah</button>',
        '  </form>',
        '  <ul id="daftar"></ul>',
        '  <p class="kosong" id="kosong">Belum ada target. Mulai dari satu hal kecil!</p>',
        '</main>'
      ].join("\n"),
      css: [
        '* { box-sizing: border-box; }',
        'body { margin: 0; min-height: 100vh; padding: 32px 20px; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }',
        '.app { width: min(100%, 440px); margin: auto; padding: 26px; background: #fff; border: 1px solid #e2e8f0; border-radius: 22px; box-shadow: 0 24px 50px -30px rgba(15, 23, 42, .35); }',
        'h1 { margin: 0 0 16px; font-size: 22px; }',
        'form { display: flex; gap: 8px; }',
        'input { flex: 1; min-width: 0; padding: 11px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; }',
        'form button { padding: 11px 16px; border: 0; border-radius: 10px; background: #1d4ed8; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }',
        'ul { list-style: none; padding: 0; margin: 18px 0 0; display: grid; gap: 8px; }',
        'li { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: #f1f5f9; font-size: 14px; }',
        'li button { border: 0; background: transparent; color: #e11d48; cursor: pointer; font-weight: 700; }',
        '.kosong { color: #64748b; font-size: 13px; margin: 16px 0 0; }'
      ].join("\n"),
      js: [
        'const form = document.getElementById("form");',
        'const input = document.getElementById("input");',
        'const daftar = document.getElementById("daftar");',
        'const kosong = document.getElementById("kosong");',
        '',
        'form.addEventListener("submit", (event) => {',
        '  event.preventDefault();',
        '  const teks = input.value.trim();',
        '  if (!teks) return console.warn("Target tidak boleh kosong.");',
        '  const item = document.createElement("li");',
        '  const span = document.createElement("span");',
        '  span.textContent = teks;',
        '  const hapus = document.createElement("button");',
        '  hapus.type = "button";',
        '  hapus.textContent = "Hapus";',
        '  hapus.addEventListener("click", () => { item.remove(); perbarui(); });',
        '  item.append(span, hapus);',
        '  daftar.appendChild(item);',
        '  input.value = "";',
        '  perbarui();',
        '  console.log("Target ditambahkan:", teks);',
        '});',
        '',
        'function perbarui() {',
        '  kosong.style.display = daftar.children.length ? "none" : "block";',
        '}'
      ].join("\n")
    }
  };

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var root = document.getElementById("pgShell");
    if (!root) return;

    var textareas = {
      html: document.getElementById("pgEditorHtml"),
      css: document.getElementById("pgEditorCss"),
      js: document.getElementById("pgEditorJs")
    };
    var gutters = {
      html: document.querySelector('[data-gutter="html"]'),
      css: document.querySelector('[data-gutter="css"]'),
      js: document.querySelector('[data-gutter="js"]')
    };
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".pg-tab"));
    var templateSelect = document.getElementById("pgTemplate");
    var runBtn = document.getElementById("pgRun");
    var resetBtn = document.getElementById("pgReset");
    var downloadBtn = document.getElementById("pgDownload");
    var preview = document.getElementById("pgPreview");
    var consoleBox = document.getElementById("pgConsole");
    var consoleHead = document.getElementById("pgConsoleHead");
    var consoleBody = document.getElementById("pgConsoleBody");
    var statusEl = document.getElementById("pgStatus");
    var saveHint = document.getElementById("pgSaveHint");
    var activeTemplate = "sambutan";
    var saveTimer = null;
    var autoTimer = null;

    var bootstrap = [
      "(function () {",
      "  function fmt(value) {",
      "    if (typeof value === 'string') return value;",
      "    try { return JSON.stringify(value); } catch (err) { return String(value); }",
      "  }",
      "  function send(type, args) {",
      "    try { parent.postMessage({ source: 'desacode-playground', type: type, text: Array.prototype.map.call(args, fmt).join(' ') || '' }, '*'); } catch (err) {}",
      "  }",
      "  ['log', 'info', 'warn', 'error'].forEach(function (name) {",
      "    var original = console[name] ? console[name].bind(console) : function () {};",
      "    console[name] = function () { send(name === 'log' ? 'log' : name, arguments); original.apply(console, arguments); };",
      "  });",
      "  window.addEventListener('error', function (event) { send('error', [event.message + (event.lineno ? ' (baris ' + event.lineno + ')' : '')]); });",
      "  window.addEventListener('unhandledrejection', function (event) { var r = event.reason; send('error', ['Promise ditolak: ' + (r && r.message ? r.message : fmt(r))]); });",
      "})();"
    ].join("\n");

    function escCloseScript(source) {
      return String(source || "").replace(/<\/script/gi, "<\\/script");
    }

    function buildDocument() {
      var css = textareas.css.value;
      var js = escCloseScript(textareas.js.value);
      var bootstrapSafe = escCloseScript(bootstrap);
      return (
        "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n" +
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
        "<style>\n" + css + "\n</style>\n</head>\n<body>\n" +
        textareas.html.value + "\n" +
        "<script>\n" + bootstrapSafe + "\n<" + "/script>\n" +
        "<script>\n" + js + "\n<" + "/script>\n" +
        "</body>\n</html>"
      );
    }

    function updateGutter(key) {
      var ta = textareas[key], g = gutters[key];
      if (!ta || !g) return;
      var lines = ta.value.split("\n").length;
      var nums = [];
      for (var i = 1; i <= lines; i++) nums.push(i);
      g.textContent = nums.join("\n");
      g.scrollTop = ta.scrollTop;
    }

    function saveDraft() {
      var draft = {
        template: activeTemplate,
        html: textareas.html.value,
        css: textareas.css.value,
        js: textareas.js.value,
        savedAt: Date.now()
      };
      if (window.Desa.writeStore(DRAFT_KEY, draft) && saveHint) {
        saveHint.textContent = "Draf tersimpan";
      }
    }

    function queueSave() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveDraft, 350);
    }

    function setStatus(text, isError) {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.classList.toggle("is-error", Boolean(isError));
    }

    function appendConsole(type, text) {
      if (!consoleBody) return;
      var empty = consoleBody.querySelector(".pg-console__empty");
      if (empty) empty.remove();
      var row = document.createElement("div");
      row.className = "pg-console__line" + (type === "warn" ? " pg-console__line--warn" : type === "error" ? " pg-console__line--error" : type === "info" ? " pg-console__line--info" : "");
      row.textContent = text || "(kosong)";
      consoleBody.appendChild(row);
      while (consoleBody.children.length > 80) consoleBody.removeChild(consoleBody.firstChild);
      consoleBody.scrollTop = consoleBody.scrollHeight;
    }

    function clearConsole() {
      if (!consoleBody) return;
      consoleBody.innerHTML = '<div class="pg-console__empty">Belum ada output konsol. Gunakan console.log() di tab JS.</div>';
    }

    function runCode() {
      clearConsole();
      setStatus("Menjalankan…", false);
      preview.srcdoc = buildDocument();
      setTimeout(function () { setStatus("Pratinjau diperbarui", false); }, 120);
    }

    function loadTemplate(key, save) {
      var tpl = TEMPLATES[key] || TEMPLATES.sambutan;
      activeTemplate = TEMPLATES[key] ? key : "sambutan";
      textareas.html.value = tpl.html;
      textareas.css.value = tpl.css;
      textareas.js.value = tpl.js;
      if (templateSelect) templateSelect.value = activeTemplate;
      ["html", "css", "js"].forEach(updateGutter);
      if (save) saveDraft();
    }

    function selectTab(name) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-tab") === name;
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });
      ["html", "css", "js"].forEach(function (key) {
        var editor = root.querySelector('.pg-editor[data-editor="' + key + '"]');
        if (editor) editor.hidden = key !== name;
      });
      if (textareas[name]) textareas[name].focus();
    }

    // Event tab
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () { selectTab(tab.getAttribute("data-tab")); });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        var index = tabs.indexOf(tab);
        var next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        selectTab(next.getAttribute("data-tab"));
        next.focus();
      });
    });

    // Editor: gutter, simpan draf, jalankan otomatis (debounce)
    ["html", "css", "js"].forEach(function (key) {
      var ta = textareas[key];
      if (!ta) return;
      ta.addEventListener("input", function () {
        updateGutter(key);
        queueSave();
        clearTimeout(autoTimer);
        autoTimer = setTimeout(runCode, 1100);
      });
      ta.addEventListener("scroll", function () {
        if (gutters[key]) gutters[key].scrollTop = ta.scrollTop;
      });
      ta.addEventListener("keydown", function (event) {
        if (event.key === "Tab") {
          event.preventDefault();
          var start = ta.selectionStart, end = ta.selectionEnd;
          ta.value = ta.value.slice(0, start) + "  " + ta.value.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 2;
          updateGutter(key);
          queueSave();
        }
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
          event.preventDefault();
          runCode();
        }
      });
    });

    if (templateSelect) {
      templateSelect.addEventListener("change", function () {
        var key = templateSelect.value;
        loadTemplate(key, true);
        runCode();
        window.Desa.toast("Template “" + TEMPLATES[activeTemplate].label + "” dimuat.", "info");
      });
    }

    if (runBtn) runBtn.addEventListener("click", runCode);

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        window.Desa.confirm({
          eyebrow: "Code Playground",
          title: "Atur ulang ke template awal?",
          message: "Perubahan pada HTML, CSS, dan JS akan diganti dengan template <strong>" + window.Desa.esc(TEMPLATES[activeTemplate].label) + "</strong>.",
          confirmLabel: "Atur ulang",
          danger: true,
          onConfirm: function () {
            loadTemplate(activeTemplate, true);
            runCode();
            window.Desa.toast("Playground diatur ulang ke template awal.");
          }
        });
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        var blob = new Blob([buildDocument()], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "desacode-playground.html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        window.Desa.toast("Halaman playground diunduh sebagai desacode-playground.html");
      });
    }

    if (consoleHead && consoleBox) {
      consoleHead.addEventListener("click", function () {
        var collapsed = consoleBox.classList.toggle("is-collapsed");
        consoleHead.setAttribute("aria-expanded", String(!collapsed));
      });
    }

    window.addEventListener("message", function (event) {
      if (!preview || event.source !== preview.contentWindow) return;
      var msg = event.data;
      if (!msg || msg.source !== "desacode-playground") return;
      var type = msg.type || "log";
      appendConsole(type, msg.text);
      if (type === "error") setStatus("Ada error di konsol", true);
    });

    // Muat draf atau template awal.
    var draft = window.Desa.readStore(DRAFT_KEY, null);
    if (draft && typeof draft.html === "string" && typeof draft.css === "string" && typeof draft.js === "string" && TEMPLATES[draft.template]) {
      activeTemplate = draft.template;
      textareas.html.value = draft.html;
      textareas.css.value = draft.css;
      textareas.js.value = draft.js;
      if (templateSelect) templateSelect.value = activeTemplate;
      if (saveHint) saveHint.textContent = "Draf tersimpan dipulihkan";
    } else {
      loadTemplate("sambutan", false);
      if (saveHint) saveHint.textContent = "Draf tersimpan otomatis";
    }
    ["html", "css", "js"].forEach(updateGutter);
    clearConsole();
    runCode();
  });
})();
