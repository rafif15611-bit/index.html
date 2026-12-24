/* ==========================================================================
   DESACODE — main.js
   Utilitas bersama: modal, toast, salin kode, reveal on scroll, tombol ke atas,
   dan demo editor mini di beranda.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (err) { /* abaikan */ }

  function qs(selector, root) { return (root || document).querySelector(selector); }
  function qsa(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function attr(value) { return esc(value); }

  function icon(name, extra) {
    if (window.DesaIcon) return window.DesaIcon(name, extra);
    return '<svg class="icon' + (extra ? " " + extra : "") + '" aria-hidden="true"><use href="#i-' + esc(name) + '"></use></svg>';
  }

  function getQuery(name) {
    try { return new URLSearchParams(window.location.search).get(name); } catch (err) { return null; }
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, wait || 180);
    };
  }

  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (err) { return false; }
  }

  function formatDuration(minutes) {
    var m = Number(minutes) || 0;
    if (m < 60) return m + " menit";
    var h = Math.floor(m / 60), rest = m % 60;
    return h + " jam" + (rest ? " " + rest + " menit" : "");
  }

  function formatDate(input) {
    var date = input instanceof Date ? input : new Date(input);
    if (isNaN(date.getTime())) return "";
    try {
      return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (err) { return date.toDateString(); }
  }

  function timeAgo(timestamp) {
    var diff = Date.now() - Number(timestamp || 0);
    if (!isFinite(diff) || diff < 0) diff = 0;
    var min = Math.floor(diff / 60000);
    if (min < 1) return "baru saja";
    if (min < 60) return min + " menit lalu";
    var hours = Math.floor(min / 60);
    if (hours < 24) return hours + " jam lalu";
    var days = Math.floor(hours / 24);
    if (days < 30) return days + " hari lalu";
    return formatDate(timestamp);
  }

  /* ---------- Toast ---------- */
  function toast(message, type) {
    type = type || "success";
    var stack = qs(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("role", "status");
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    var name = type === "error" ? "alert-triangle" : type === "info" ? "info" : "check-circle";
    var item = document.createElement("div");
    item.className = "toast" + (type === "success" ? "" : " toast--" + type);
    item.innerHTML = icon(name) + "<span>" + esc(message) + "</span>";
    stack.appendChild(item);
    setTimeout(function () {
      item.classList.add("is-leaving");
      setTimeout(function () { if (item.parentNode) item.parentNode.removeChild(item); }, 260);
    }, 3300);
  }

  /* ---------- Salin teks ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) { reject(err); }
    });
  }

  /* ---------- Modal generik ---------- */
  var activeModal = null;

  function closeModal() {
    if (!activeModal) return;
    var m = activeModal;
    activeModal = null;
    document.removeEventListener("keydown", m.onKey);
    if (m.returnFocus && typeof m.returnFocus.focus === "function") {
      try { m.returnFocus.focus({ preventScroll: true }); } catch (err) { m.returnFocus.focus(); }
    }
    if (m.root.parentNode) m.root.parentNode.removeChild(m.root);
    if (!qs(".modal") && !document.body.classList.contains("nav-open")) {
      document.body.classList.remove("no-scroll");
    }
    if (typeof m.onClose === "function") m.onClose();
  }

  function openModal(opts) {
    opts = opts || {};
    closeModal();

    var returnFocus = document.activeElement;
    var root = document.createElement("div");
    root.className = "modal" + (opts.size === "wide" ? " modal--wide" : opts.size === "sm" ? " modal--sm" : opts.size === "full" ? " modal--full" : "");
    var titleId = "modalTitle-" + Math.random().toString(36).slice(2, 8);
    var footHtml = opts.foot ? '<div class="modal__foot">' + opts.foot + "</div>" : "";
    root.innerHTML =
      '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '">' +
        '<div class="modal__head">' +
          "<div>" + (opts.eyebrow ? '<div class="modal__eyebrow">' + esc(opts.eyebrow) + "</div>" : "") +
          '<h2 id="' + titleId + '">' + (opts.title || "") + "</h2></div>" +
          '<button class="icon-btn modal__close" type="button" data-modal-close aria-label="Tutup dialog">' + icon("x") + "</button>" +
        "</div>" +
        '<div class="modal__body">' + (opts.body || "") + "</div>" +
        footHtml +
      "</div>";

    var api = {
      root: root,
      dialog: root.querySelector(".modal__dialog"),
      body: root.querySelector(".modal__body"),
      close: closeModal,
      returnFocus: returnFocus,
      onClose: opts.onClose
    };
    api.setFoot = function (html) {
      var foot = qs(".modal__foot", root);
      if (!foot) {
        foot = document.createElement("div");
        foot.className = "modal__foot";
        root.querySelector(".modal__dialog").appendChild(foot);
      }
      foot.innerHTML = html || "";
    };

    api.onKey = function (event) {
      if (event.key === "Escape") { event.preventDefault(); closeModal(); return; }
      if (event.key !== "Tab") return;
      var focusables = qsa('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', api.dialog)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    root.addEventListener("click", function (event) {
      if (event.target.closest("[data-modal-close]")) closeModal();
    });

    document.body.appendChild(root);
    document.body.classList.add("no-scroll");
    document.addEventListener("keydown", api.onKey);
    activeModal = api;

    if (typeof opts.onMount === "function") opts.onMount(api);
    setTimeout(function () {
      var target = qs("[data-autofocus]", api.dialog) || qs(".modal__close", api.dialog);
      if (target) target.focus();
    }, 30);
    return api;
  }

  function confirmDialog(opts) {
    var o = opts || {};
    var cancelLabel = o.cancelLabel || "Batal";
    var confirmLabel = o.confirmLabel || "Lanjutkan";
    var api = openModal({
      size: "sm",
      eyebrow: o.eyebrow || "Konfirmasi",
      title: esc(o.title || "Yakin ingin melanjutkan?"),
      body: "<p>" + (o.message || "") + "</p>",
      foot: '<button class="btn btn-secondary" type="button" data-confirm-cancel>' + esc(cancelLabel) + "</button>" +
            '<button class="btn ' + (o.danger ? "btn-danger" : "btn-primary") + '" type="button" data-confirm-ok>' + esc(confirmLabel) + "</button>",
      onMount: function (m) {
        qs("[data-confirm-cancel]", m.dialog).addEventListener("click", m.close);
        qs("[data-confirm-ok]", m.dialog).addEventListener("click", function () {
          m.close();
          if (typeof o.onConfirm === "function") o.onConfirm();
        });
      }
    });
    return api;
  }

  /* ---------- Inisialisasi umum ---------- */
  function initReveal() {
    var items = qsa(".reveal");
    if (!items.length) return;
    items.forEach(function (el) {
      var delay = el.getAttribute("data-delay");
      if (delay) el.style.setProperty("--delay", delay + "ms");
    });
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }

  function initHeaderScroll() {
    var header = qs(".site-header");
    var toTop = qs(".to-top");
    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 560);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  }

  function initCopyButtons() {
    document.addEventListener("click", function (event) {
      var btn = event.target.closest(".copy-btn");
      if (!btn) return;
      var holder = btn.closest(".code-block") || btn.closest("[data-code-holder]") || btn.parentNode;
      var codeEl = btn.getAttribute("data-copy-target") ? qs(btn.getAttribute("data-copy-target")) : qs("pre code", holder);
      var text = btn.getAttribute("data-copy-text") || (codeEl ? codeEl.textContent : "");
      if (!text) return;
      copyText(text).then(function () {
        var original = btn.innerHTML;
        btn.classList.add("is-copied");
        btn.innerHTML = icon("check") + "<span>Tersalin</span>";
        toast("Kode berhasil disalin ke papan klip");
        setTimeout(function () {
          btn.classList.remove("is-copied");
          btn.innerHTML = original;
        }, 1800);
      }).catch(function () { toast("Gagal menyalin. Salin kode secara manual.", "error"); });
    });
  }

  function initYear() {
    qsa("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  function initMiniEditor() {
    var runBtn = qs("[data-mini-run]");
    var output = qs("[data-mini-output]");
    if (!runBtn || !output) return;
    var timer = null;
    function run() {
      if (timer) clearTimeout(timer);
      runBtn.disabled = true;
      output.innerHTML = '<span class="prompt">$ jalankan program</span><span class="result" data-mini-result></span>';
      var line = qs("[data-mini-result]", output);
      var full = "Halo, DESACODE! Belajarmu dimulai di sini. ✦";
      if (reduceMotion) {
        line.textContent = full;
        runBtn.disabled = false;
        return;
      }
      line.classList.add("is-typing");
      var i = 0;
      (function step() {
        line.textContent = full.slice(0, i);
        i += 1;
        if (i <= full.length) timer = setTimeout(step, 26);
        else { line.classList.remove("is-typing"); runBtn.disabled = false; }
      })();
    }
    runBtn.addEventListener("click", run);
  }

  // Ekspos API global lebih awal agar skrip halaman dapat memakainya.
  window.Desa = {
    qs: qs, qsa: qsa, esc: esc, attr: attr, icon: icon, getQuery: getQuery,
    debounce: debounce, readStore: readStore, writeStore: writeStore,
    formatDuration: formatDuration, formatDate: formatDate, timeAgo: timeAgo,
    toast: toast, copyText: copyText, openModal: openModal, closeModal: closeModal,
    confirm: confirmDialog, closeAnyModal: closeModal, reduceMotion: reduceMotion
  };

  function init() {
    initYear();
    initHeaderScroll();
    initReveal();
    initCopyButtons();
    initMiniEditor();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
