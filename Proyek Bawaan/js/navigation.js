/* ==========================================================================
   DESACODE — navigation.js
   Drawer navigasi seluler, status tautan aktif, dan tombol ganti tema.
   ========================================================================== */
(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var body = document.body;
    var navToggle = document.querySelector(".nav-toggle");
    var mainNav = document.getElementById("mainNav") || document.querySelector(".main-nav");
    var overlay = document.querySelector(".nav-overlay");
    var isOpen = false;

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "nav-overlay";
      overlay.id = "navOverlay";
      document.body.appendChild(overlay);
    }

    // Tandai tautan navigasi yang sesuai bila belum ditandai dari HTML.
    var page = body.getAttribute("data-page");
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var hasActive = links.some(function (link) { return link.classList.contains("is-active"); });
    if (!hasActive && page) {
      links.forEach(function (link) {
        if (link.getAttribute("data-nav") === page) {
          link.classList.add("is-active");
          link.setAttribute("aria-current", "page");
        }
      });
    }

    function setOpen(next, returnFocus) {
      if (!navToggle || !mainNav) return;
      isOpen = Boolean(next);
      mainNav.classList.toggle("is-open", isOpen);
      overlay.classList.toggle("is-visible", isOpen);
      body.classList.toggle("nav-open", isOpen);
      if (isOpen) body.classList.add("no-scroll");
      else if (!document.querySelector(".modal")) body.classList.remove("no-scroll");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
      overlay.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) {
        var first = mainNav.querySelector(".nav-link");
        if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (err) { first.focus(); } }, 120);
      } else if (returnFocus) {
        try { navToggle.focus({ preventScroll: true }); } catch (err) { navToggle.focus(); }
      }
    }

    if (navToggle && mainNav) {
      navToggle.addEventListener("click", function () { setOpen(!isOpen); });
      overlay.addEventListener("click", function () { setOpen(false); });
      mainNav.addEventListener("click", function (event) {
        if (event.target.closest("a")) setOpen(false);
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setOpen(false, true);
        }
      });
      window.addEventListener("resize", function () {
        if (isOpen && window.innerWidth > 1239) setOpen(false);
      });
    }

    // Tombol ganti tema (tersedia di header semua halaman).
    var themeButtons = Array.prototype.slice.call(document.querySelectorAll(".theme-toggle"));
    function syncThemeButtons() {
      var theme = window.DESATheme ? window.DESATheme.get() : "dark";
      themeButtons.forEach(function (btn) {
        var label = theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap";
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
        btn.setAttribute("aria-pressed", String(theme === "light"));
      });
    }
    themeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.DESATheme) window.DESATheme.toggle();
        syncThemeButtons();
      });
    });
    syncThemeButtons();
    window.addEventListener("desa:themechange", syncThemeButtons);
  });
})();
