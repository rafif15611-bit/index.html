/* ==========================================================================
   DESACODE — docs.js
   Dokumentasi: daftar isi yang menyorot bagian aktif (scrollspy), tautan
   gulir halus, dan FAQ akordeon berbasis <details>.
   ========================================================================== */
(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var toc = document.getElementById("docsToc");
    var links = toc ? Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]')) : [];
    var sections = links.map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return { link: link, id: id, el: document.getElementById(id) };
    }).filter(function (item) { return item.el; });

    if (sections.length) {
      var currentId = sections[0].id;
      var ticking = false;

      function setActive(id) {
        if (!id || id === currentId) return;
        currentId = id;
        sections.forEach(function (item) {
          var active = item.id === id;
          item.link.classList.toggle("is-active", active);
          if (active) item.link.setAttribute("aria-current", "location");
          else item.link.removeAttribute("aria-current");
        });
      }

      function update() {
        ticking = false;
        var headerOffset = 140;
        var active = sections[0].id;
        for (var i = 0; i < sections.length; i++) {
          var rect = sections[i].el.getBoundingClientRect();
          if (rect.top - headerOffset <= 0) active = sections[i].id;
          else break;
        }
        // Di dasar halaman, aktifkan bagian terakhir.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          active = sections[sections.length - 1].id;
        }
        setActive(active);
      }

      function request() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      }

      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);

      links.forEach(function (link) {
        link.addEventListener("click", function () {
          var id = link.getAttribute("href").slice(1);
          setActive(id);
        });
      });

      // Bila halaman dibuka dengan #bagian, gulir setelah render.
      if (window.location.hash) {
        var target = document.getElementById(window.location.hash.slice(1));
        if (target) {
          setTimeout(function () {
            try { target.scrollIntoView({ behavior: window.Desa && window.Desa.reduceMotion ? "auto" : "smooth", block: "start" }); } catch (err) { /* abaikan */ }
          }, 60);
        }
      }

      update();
    }

    // FAQ: hanya satu item terbuka pada satu waktu di setiap grup.
    window.Desa.qsa("[data-faq]").forEach(function (group) {
      var items = Array.prototype.slice.call(group.querySelectorAll("details.faq-item"));
      items.forEach(function (item) {
        item.addEventListener("toggle", function () {
          if (!item.open) return;
          items.forEach(function (other) {
            if (other !== item && other.open) other.open = false;
          });
        });
      });
    });
  });
})();
