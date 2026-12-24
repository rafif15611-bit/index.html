/* ==========================================================================
   DESACODE — theme.js
   Dimuat di <head> agar tema diterapkan sebelum halaman dirender (anti-flicker).
   Tema utama: gelap. Pilihan terang disimpan di localStorage.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "desacode-theme";

  // Penanda bahwa JavaScript aktif (dipakai untuk animasi reveal).
  root.classList.add("js");

  function readTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === "light" ? "light" : "dark";
    } catch (err) {
      return "dark";
    }
  }

  function apply(theme, persist) {
    theme = theme === "light" ? "light" : "dark";
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (err) {
        /* localStorage tidak tersedia — tema tetap berlaku untuk sesi ini */
      }
    }
    updateMeta(theme);
    try {
      window.dispatchEvent(new CustomEvent("desa:themechange", { detail: { theme: theme } }));
    } catch (err) {
      /* browser lama tanpa CustomEvent constructor */
    }
    return theme;
  }

  function updateMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f8fd" : "#070d19");
  }

  // Terapkan tema tersimpan sedini mungkin.
  apply(readTheme(), false);

  window.DESATheme = {
    key: STORAGE_KEY,
    get: function () {
      return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    },
    set: function (theme) {
      return apply(theme, true);
    },
    toggle: function () {
      return apply(this.get() === "dark" ? "light" : "dark", true);
    }
  };
})();
