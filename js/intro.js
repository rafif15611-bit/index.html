/* ==========================================================================
   DESACODE — intro.js
   Animasi logo pembuka. Dimuat di <head> agar tidak ada kilatan konten.
   Hanya tampil sekali per sesi browser dan tidak tampil bila pengguna
   memilih "prefers-reduced-motion".
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "desacode-intro-seen";
  var DURATION = 2700;
  var finished = false;
  var timers = [];

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) {
    reduceMotion = false;
  }

  var alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (err) {
    alreadySeen = false;
  }

  // Jika tidak boleh tampil, pastikan kelas pengunci tidak pernah dipasang.
  if (reduceMotion || alreadySeen) {
    try {
      if (reduceMotion) sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (err) { /* abaikan */ }
    return;
  }

  root.classList.add("intro-pending");

  function markSeen() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (err) { /* abaikan */ }
  }

  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(function (t) { clearTimeout(t); });
    markSeen();

    var overlay = document.getElementById("introOverlay");
    root.classList.remove("intro-pending");
    document.removeEventListener("keydown", onKeydown);

    if (overlay) {
      overlay.classList.add("is-leaving");
      overlay.setAttribute("aria-hidden", "true");
      setTimeout(function () {
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 640);
    }
  }

  function onKeydown(event) {
    if (event.key === "Escape") finish();
  }

  // Jaring pengaman jika DOMContentLoaded tidak pernah terpanggil.
  timers.push(setTimeout(function () {
    if (root.classList.contains("intro-pending") && !document.getElementById("introOverlay")) {
      finish();
    }
  }, 4500));

  function buildOverlay() {
    if (finished) {
      root.classList.remove("intro-pending");
      return;
    }

    var letters = ["D", "E", "S", "A", "C", "O", "D", "E"].map(function (letter, index) {
      return '<span style="--i:' + index + '">' + letter + "</span>";
    }).join("");

    var overlay = document.createElement("div");
    overlay.id = "introOverlay";
    overlay.className = "intro";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Animasi pembuka DESACODE");
    overlay.innerHTML =
      '<button class="intro__skip" type="button">Lewati' +
        '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-chevron-right"></use></svg>' +
      "</button>" +
      '<div class="intro__inner">' +
        '<div class="intro__mark" aria-hidden="true">' +
          '<svg viewBox="0 0 64 64">' +
            "<defs>" +
              '<linearGradient id="introGrad" x1="8" y1="4" x2="56" y2="62" gradientUnits="userSpaceOnUse">' +
                '<stop offset="0" stop-color="#3B82F6"/>' +
                '<stop offset="0.55" stop-color="#1D4ED8"/>' +
                '<stop offset="1" stop-color="#1E3A8A"/>' +
              "</linearGradient>" +
            "</defs>" +
            '<rect class="intro-outline" x="3" y="3" width="58" height="58" rx="17"/>' +
            '<rect class="intro-bg" x="3" y="3" width="58" height="58" rx="17" fill="url(#introGrad)"/>' +
            '<path class="intro-bracket" d="M25 20.5 13.5 32 25 43.5"/>' +
            '<path class="intro-bracket intro-bracket--r" d="M39 20.5 50.5 32 39 43.5"/>' +
            '<path class="intro-slash" d="M36.5 16.5 27.5 47.5"/>' +
          "</svg>" +
        "</div>" +
        '<div class="intro__word" aria-label="DESACODE">' + letters + "</div>" +
        '<p class="intro__tagline">Learn. Build. Innovate.</p>' +
        '<p class="intro__motto">Belajar Lokal, Berkembang Global.</p>' +
        '<div class="intro__bar" aria-hidden="true"><span></span></div>' +
      "</div>";

    document.body.appendChild(overlay);

    var skipButton = overlay.querySelector(".intro__skip");
    skipButton.addEventListener("click", finish);
    document.addEventListener("keydown", onKeydown);

    // Fokuskan tombol lewati agar pengguna keyboard bisa langsung melewati.
    try {
      skipButton.focus({ preventScroll: true });
    } catch (err) {
      skipButton.focus();
    }

    timers.push(setTimeout(finish, DURATION));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildOverlay, { once: true });
  } else {
    buildOverlay();
  }
})();
