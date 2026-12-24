/* ==========================================================================
   DESACODE — community.js
   Forum komunitas: daftar diskusi, filter channel, pencarian, suka, buat
   thread, dan balasan. Tersimpan lokal (localStorage) dan otomatis memakai
   backend Flask bila /api/health tersedia.
   ========================================================================== */
(function () {
  "use strict";

  var LOCAL_KEY = "desacode-community-v1";
  var API_BASE = String(window.DESACODE_API_BASE || "/api").replace(/\/+$/, "");

  var CHANNELS = [
    { id: "tanya", name: "Tanya Jawab", icon: "circle-help", accent: "#60A5FA" },
    { id: "proyek", name: "Proyek & Portofolio", icon: "folder", accent: "#A78BFA" },
    { id: "diskusi", name: "Diskusi Teknologi", icon: "message-circle", accent: "#34D399" },
    { id: "karier", name: "Karier & Belajar", icon: "rocket", accent: "#FBBF24" },
    { id: "info", name: "Info Komunitas", icon: "newspaper", accent: "#38BDF8" }
  ];

  function channelOf(id) {
    for (var i = 0; i < CHANNELS.length; i++) if (CHANNELS[i].id === id) return CHANNELS[i];
    return { id: id, name: id, icon: "message-square", accent: "#60A5FA" };
  }

  function hoursAgo(h) { return new Date(Date.now() - h * 3600000).toISOString(); }

  function makeSeeds() {
    return [
      {
        id: "seed-1",
        title: "Dari mana sebaiknya mulai belajar web sebagai pemula total?",
        body: "Aku belum pernah menulis kode sama sekali dan ingin belajar web. Apakah harus menguasai HTML sampai mendalam dulu, atau langsung belajar HTML, CSS, dan JavaScript bersamaan? Mohon saran urutan yang realistis untuk belajar 1 jam per hari.",
        channel: "tanya",
        tags: ["pemula", "web", "html"],
        author: "Rani Puspita",
        role: "Pembelajar",
        created_at: hoursAgo(5),
        likes: 18,
        liked: false,
        solved: false,
        replies: [
          { id: "seed-r1", author: "Dimas Ardi", body: "Mulai dari HTML dasar 1–2 pekan sampai nyaman membuat struktur halaman. Setelah itu CSS dasar untuk layout, baru JavaScript. Yang penting setiap konsep langsung dipraktikkan ke halaman kecil.", created_at: hoursAgo(4.2) },
          { id: "seed-r2", author: "Sinta Maharani", body: "Aku setuju. Jangan menunggu sempurna sebelum pindah materi. Buat target kecil: minggu ini satu halaman profil sederhana, minggu depan tambahkan gaya dan tombol interaktif.", created_at: hoursAgo(3.6) },
          { id: "seed-r3", author: "Rani Puspita", body: "Terima kasih! Jadi rencanaku mulai dari HTML sambil sedikit demi sedikit mengenal CSS. Setelah itu baru masuk JavaScript.", created_at: hoursAgo(1.1) }
        ]
      },
      {
        id: "seed-2",
        title: "Kode JavaScript jalan di console tapi tidak muncul di halaman",
        body: "Aku menulis document.getElementById('hasil') lalu mengubah textContent-nya. Di console tidak ada error, tapi teks di halaman tetap kosong. Elemen dengan id hasil ada di HTML. Kira-kira apa yang sering terlewat?",
        channel: "tanya",
        tags: ["javascript", "dom", "debugging"],
        author: "Bagas Pratama",
        role: "Pembelajar",
        created_at: hoursAgo(25),
        likes: 9,
        liked: false,
        solved: true,
        replies: [
          { id: "seed-r4", author: "Nadia Putri", body: "Cek posisi tag script. Kalau script ada di head tanpa defer, DOM belum siap saat kode dijalankan sehingga hasilnya null. Pindahkan ke akhir body atau bungkus dengan DOMContentLoaded.", created_at: hoursAgo(24) },
          { id: "seed-r5", author: "Bagas Pratama", body: "Benar saja, script-ku di head dan belum pakai defer. Setelah dipindah ke bawah body langsung muncul. Terima kasih!", created_at: hoursAgo(23.4) }
        ]
      },
      {
        id: "seed-3",
        title: "Proyek pertama untuk portofolio: apa yang paling berdampak?",
        body: "Aku sudah selesai belajar HTML, CSS, dan JavaScript dasar. Sekarang bingung mau membuat proyek apa untuk portofolio pertama. Lebih baik membuat banyak proyek kecil atau satu proyek yang benar-benar rapi?",
        channel: "proyek",
        tags: ["proyek", "portofolio", "web"],
        author: "Sinta Maharani",
        role: "Anggota Komunitas",
        created_at: hoursAgo(50),
        likes: 24,
        liked: false,
        solved: false,
        replies: [
          { id: "seed-r6", author: "Fajar Nugroho", body: "Untuk portofolio pertama, satu proyek kecil yang selesai dan bisa dipakai lebih baik daripada lima proyek setengah jadi. Coba website portofolio pribadi atau aplikasi catatan sederhana.", created_at: hoursAgo(48) },
          { id: "seed-r7", author: "Dewi Kartika", body: "Tambahkan README yang menjelaskan masalah, solusi, dan apa yang kamu pelajari. Perekrut atau mentor sering menilai cara kamu berpikir, bukan hanya tampilan.", created_at: hoursAgo(45) },
          { id: "seed-r8", author: "Sinta Maharani", body: "Ide website portofolio pribadi sepertinya cocok. Aku akan mulai dari situ dan menulis catatan prosesnya di README.", created_at: hoursAgo(41) }
        ]
      },
      {
        id: "seed-4",
        title: "Pengalaman menyelesaikan jalur Linux di sela-sela pekerjaan",
        body: "Aku baru menyelesaikan jalur Linux & Sistem Operasi dengan belajar 45 menit setiap pagi sebelum kerja. Bagian tersulit bagiku adalah administrasi layanan dan membaca log. Tapi setelah membiasakan diri melihat systemctl status dan journalctl, rasanya jauh lebih percaya diri.",
        channel: "karier",
        tags: ["linux", "pengalaman", "belajar"],
        author: "Dimas Ardi",
        role: "Anggota Komunitas",
        created_at: hoursAgo(74),
        likes: 31,
        liked: false,
        solved: false,
        replies: [
          { id: "seed-r9", author: "Rani Puspita", body: "Terima kasih sudah berbagi. Aku juga sering stuck saat membaca log. Ada tips supaya tidak cepat menyerah?", created_at: hoursAgo(70) },
          { id: "seed-r10", author: "Dimas Ardi", body: "Mulai dari pesan error paling atas, catat waktu kejadiannya, lalu cari pesan yang sama di dokumentasi atau forum. Biasanya pola errornya berulang, lama-lama jadi familier.", created_at: hoursAgo(68) }
        ]
      },
      {
        id: "seed-5",
        title: "Etika pakai AI saat mengerjakan tugas — boleh sampai mana?",
        body: "Aku memakai AI untuk membantu memahami pesan error dan menjelaskan konsep. Kadang aku juga minta contoh kode. Menurut teman-teman, batas wajar memakai AI saat belajar itu di mana? Apakah meminta contoh kode masih dianggap belajar?",
        channel: "diskusi",
        tags: ["ai", "etika", "belajar"],
        author: "Nadia Putri",
        role: "Pembelajar",
        created_at: hoursAgo(98),
        likes: 15,
        liked: false,
        solved: false,
        replies: [
          { id: "seed-r11", author: "Bagas Pratama", body: "Menurutku aman selama kamu bisa menjelaskan setiap baris kode yang kamu pakai. Kalau belum paham, minta AI menjelaskan, lalu tutup jawabannya dan coba tulis ulang sendiri.", created_at: hoursAgo(96) },
          { id: "seed-r12", author: "Fajar Nugroho", body: "Dan jangan tempel data pribadi atau kode rahasia dari tempat kerja. Selain itu, tetap cek lisensi dan kebenaran kodenya sebelum dipakai.", created_at: hoursAgo(93) }
        ]
      }
    ];
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  ready(function () {
    var listBox = document.getElementById("threadList");
    if (!listBox) return;

    var channelsBox = document.getElementById("communityChannels");
    var tagsBox = document.getElementById("communityTags");
    var searchInput = document.getElementById("communitySearch");
    var countEl = document.getElementById("communityCount");
    var newBtn = document.getElementById("newThreadBtn");
    var sideAskBtn = document.getElementById("sideAskBtn");
    var storageNote = document.getElementById("communityStorageNote");

    var state = { channel: "all", search: "" };
    var localThreads = loadLocal();
    var remoteThreads = [];
    var usingRemote = false;
    var detailModal = null;
    var activeDetailId = null;

    function esc(v) { return window.Desa.esc(v); }
    function icon(n, cls) { return window.Desa.icon(n, cls); }

    /* ---------- Adapter lokal ---------- */
    function loadLocal() {
      var saved = window.Desa.readStore(LOCAL_KEY, null);
      if (Array.isArray(saved) && saved.length) return saved.map(normalizeThread);
      var seeds = makeSeeds();
      window.Desa.writeStore(LOCAL_KEY, seeds);
      return seeds;
    }

    function saveLocal() {
      window.Desa.writeStore(LOCAL_KEY, localThreads);
    }

    function localId(prefix) {
      return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    }

    function normalizeThread(raw) {
      return {
        id: raw.id,
        title: raw.title || "",
        body: raw.body || "",
        channel: raw.channel || "diskusi",
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        author: raw.author || "Anonim",
        role: raw.role || "Anggota Komunitas",
        created_at: raw.created_at || new Date().toISOString(),
        likes: Number(raw.likes) || 0,
        liked: Boolean(raw.liked),
        solved: Boolean(raw.solved),
        replies: Array.isArray(raw.replies) ? raw.replies.map(function (r) {
          return { id: r.id, author: r.author || "Anonim", body: r.body || "", created_at: r.created_at || new Date().toISOString() };
        }) : []
      };
    }

    function localCreate(payload) {
      var thread = normalizeThread({
        id: localId("local"),
        title: payload.title,
        body: payload.body,
        channel: payload.channel,
        tags: payload.tags,
        author: payload.author || "Pembelajar",
        role: "Anggota Komunitas",
        created_at: new Date().toISOString(),
        likes: 0,
        liked: false,
        solved: false,
        replies: []
      });
      localThreads.unshift(thread);
      saveLocal();
      return Promise.resolve(thread);
    }

    function localLike(id) {
      var thread = findLocal(id);
      if (!thread) return Promise.reject(new Error("Thread tidak ditemukan."));
      thread.liked = !thread.liked;
      thread.likes = Math.max(0, thread.likes + (thread.liked ? 1 : -1));
      saveLocal();
      return Promise.resolve(thread);
    }

    function localReply(id, payload) {
      var thread = findLocal(id);
      if (!thread) return Promise.reject(new Error("Thread tidak ditemukan."));
      thread.replies.push({ id: localId("reply"), author: payload.author || "Pembelajar", body: payload.body, created_at: new Date().toISOString() });
      saveLocal();
      return Promise.resolve(thread);
    }

    function findLocal(id) {
      for (var i = 0; i < localThreads.length; i++) if (String(localThreads[i].id) === String(id)) return localThreads[i];
      return null;
    }

    /* ---------- Adapter backend ---------- */
    function fetchJson(path, options) {
      var opts = options || {};
      var headers = { "Accept": "application/json" };
      if (opts.body) headers["Content-Type"] = "application/json";
      var request = Object.assign({}, opts, { headers: Object.assign(headers, opts.headers || {}) });
      return fetch(API_BASE + path, request).then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (data) {
          if (!response.ok) throw new Error(data.error || data.message || ("HTTP " + response.status));
          return data;
        });
      });
    }

    function loadRemote() {
      return fetchJson("/community/threads").then(function (data) {
        remoteThreads = (data.threads || []).map(normalizeThread);
      });
    }

    function remoteCreate(payload) {
      return fetchJson("/community/threads", { method: "POST", body: JSON.stringify(payload) }).then(function (data) {
        var newId = data.thread ? data.thread.id : null;
        return loadRemote().then(function () {
          var found = findThread(newId);
          return found || (data.thread ? normalizeThread(data.thread) : null);
        });
      });
    }

    function remoteLike(id) {
      return fetchJson("/community/threads/" + encodeURIComponent(id) + "/like", { method: "POST" }).then(function () {
        return loadRemote().then(function () { return findThread(id); });
      });
    }

    function remoteReply(id, payload) {
      return fetchJson("/community/threads/" + encodeURIComponent(id) + "/replies", { method: "POST", body: JSON.stringify(payload) }).then(function () {
        return loadRemote().then(function () { return findThread(id); });
      });
    }

    function allThreads() { return usingRemote ? remoteThreads : localThreads; }

    function findThread(id) {
      var list = allThreads();
      for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i];
      return null;
    }

    function probeBackend() {
      if (window.location.protocol === "file:" || typeof fetch !== "function") return;
      var opts = {};
      var controller = null;
      if (window.AbortController) {
        controller = new AbortController();
        opts.signal = controller.signal;
      }
      fetchJson("/health", opts).then(function (data) {
        if (!data || data.status !== "ok") return;
        usingRemote = true;
        if (storageNote) storageNote.textContent = "Terhubung ke server komunitas. Diskusi tersimpan di database.";
        return loadRemote().then(function () {
          renderChannels();
          renderTags();
          renderList();
        });
      }).catch(function () { /* tetap mode lokal */ }).then(function () {
        if (controller) clearTimeout(timer);
      });
      var timer = setTimeout(function () { if (controller) controller.abort(); }, 3500);
    }

    /* ---------- Utilitas tampilan ---------- */
    function initials(name) {
      var parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return "?";
      var out = parts[0].charAt(0);
      if (parts.length > 1) out += parts[parts.length - 1].charAt(0);
      return out.toUpperCase();
    }

    function avatarClass(name) {
      var variants = ["", "avatar--green", "avatar--amber", "avatar--rose", "avatar--violet"];
      var sum = 0;
      String(name || "").split("").forEach(function (ch) { sum += ch.charCodeAt(0); });
      return variants[sum % variants.length];
    }

    function filtered() {
      var q = state.search.trim().toLowerCase();
      return allThreads().filter(function (t) {
        if (state.channel !== "all" && t.channel !== state.channel) return false;
        if (!q) return true;
        var hay = [t.title, t.body, t.author, channelOf(t.channel).name, (t.tags || []).join(" ")].join(" ").toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }

    /* ---------- Render channel & tag ---------- */
    function renderChannels() {
      if (!channelsBox) return;
      var all = allThreads();
      var html = '<button class="chip" type="button" data-channel="all">' + icon("message-square") + 'Semua diskusi <span class="chip__count">' + all.length + "</span></button>";
      html += CHANNELS.map(function (ch) {
        var count = all.filter(function (t) { return t.channel === ch.id; }).length;
        return '<button class="chip" type="button" data-channel="' + esc(ch.id) + '">' + icon(ch.icon) + esc(ch.name) + ' <span class="chip__count">' + count + "</span></button>";
      }).join("");
      channelsBox.innerHTML = html;
      syncChannelButtons();
    }

    function syncChannelButtons() {
      if (!channelsBox) return;
      window.Desa.qsa("[data-channel]", channelsBox).forEach(function (btn) {
        var active = btn.getAttribute("data-channel") === state.channel;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function renderTags() {
      if (!tagsBox) return;
      var counts = {};
      allThreads().forEach(function (t) {
        (t.tags || []).forEach(function (tag) {
          var key = String(tag).toLowerCase();
          counts[key] = (counts[key] || 0) + 1;
        });
      });
      var tags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); }).slice(0, 9);
      if (!tags.length) {
        tagsBox.innerHTML = '<span class="fine-print">Belum ada tag.</span>';
        return;
      }
      tagsBox.innerHTML = tags.map(function (tag) {
        return '<button type="button" data-tag="' + esc(tag) + '">#' + esc(tag) + "</button>";
      }).join("");
    }

    /* ---------- Render daftar thread ---------- */
    function threadCard(t) {
      var ch = channelOf(t.channel);
      var replies = t.replies.length;
      return (
        '<article class="thread-card reveal is-visible" style="--accent:' + esc(ch.accent) + '">' +
          '<div class="thread-vote">' +
            '<button type="button" class="' + (t.liked ? "is-liked" : "") + '" data-thread-like="' + esc(t.id) + '" aria-label="' + (t.liked ? "Batalkan suka" : "Sukai diskusi ini") + '" aria-pressed="' + t.liked + '">' + icon("heart") + "</button>" +
            "<span>" + t.likes + "</span>" +
          "</div>" +
          '<div class="thread-body">' +
            '<div class="thread-badges">' +
              '<span class="badge badge--cat" style="--accent:' + esc(ch.accent) + '">' + esc(ch.name) + "</span>" +
              (t.solved ? '<span class="badge badge--success">' + icon("check-circle") + "Terjawab</span>" : "") +
            "</div>" +
            '<h3><button type="button" data-thread-open="' + esc(t.id) + '">' + esc(t.title) + "</button></h3>" +
            '<p class="thread-excerpt">' + esc(t.body) + "</p>" +
            '<div class="thread-foot">' +
              '<span class="thread-author"><span class="avatar ' + avatarClass(t.author) + '">' + esc(initials(t.author)) + "</span>" + esc(t.author) + "</span>" +
              "<span>" + icon("clock") + window.Desa.timeAgo(t.created_at) + "</span>" +
              "<span>" + icon("message-circle") + replies + " balasan</span>" +
              (t.tags || []).slice(0, 3).map(function (tag) { return "<span>#" + esc(tag) + "</span>"; }).join("") +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }

    function renderList() {
      var list = filtered();
      var total = allThreads().length;
      if (countEl) countEl.textContent = (list.length === total ? total : list.length + " dari " + total) + " diskusi";
      if (!list.length) {
        listBox.innerHTML =
          '<div class="empty-state">' +
            '<span class="empty-state__icon">' + icon("message-circle") + "</span>" +
            "<h3>Belum ada diskusi yang cocok</h3>" +
            "<p>Coba kata kunci lain atau pilih channel berbeda. Kamu juga bisa memulai diskusi baru.</p>" +
            '<button class="btn btn-secondary" type="button" data-community-reset>' + icon("rotate-ccw") + "Reset pencarian</button>" +
          "</div>";
        return;
      }
      listBox.innerHTML = list.map(threadCard).join("");
    }

    /* ---------- Modal detail thread ---------- */
    function repliesHtml(thread) {
      if (!thread.replies.length) {
        return '<div class="empty-state" style="padding:26px 18px"><span class="empty-state__icon" style="width:48px;height:48px;border-radius:14px">' + icon("message-circle") + '</span><h3 style="font-size:1rem">Belum ada balasan</h3><p style="font-size:0.84rem">Jadilah yang pertama memberi tanggapan yang membantu.</p></div>';
      }
      return thread.replies.map(function (r) {
        return (
          '<article class="reply-item">' +
            '<span class="avatar ' + avatarClass(r.author) + '">' + esc(initials(r.author)) + "</span>" +
            '<div class="reply-item__body">' +
              '<div class="reply-item__head"><strong>' + esc(r.author) + "</strong><span>" + window.Desa.timeAgo(r.created_at) + "</span></div>" +
              "<p>" + esc(r.body) + "</p>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    function detailLikeHtml(t) {
      return '<button class="btn btn-sm ' + (t.liked ? "btn-primary" : "btn-outline") + '" type="button" data-detail-like aria-pressed="' + t.liked + '">' +
        icon("heart") + (t.liked ? "Disukai" : "Suka") + " · " + t.likes + "</button>";
    }

    function detailBody(t) {
      var ch = channelOf(t.channel);
      return (
        '<div class="thread-detail" data-detail-id="' + esc(t.id) + '">' +
          '<div class="thread-detail__top">' +
            '<span class="badge badge--cat" style="--accent:' + esc(ch.accent) + '">' + icon(ch.icon) + esc(ch.name) + "</span>" +
            (t.solved ? '<span class="badge badge--success">' + icon("check-circle") + "Terjawab</span>" : "") +
            (t.tags || []).map(function (tag) { return '<span class="badge">#' + esc(tag) + "</span>"; }).join("") +
          "</div>" +
          '<div class="thread-detail__author">' +
            '<span class="avatar avatar--lg ' + avatarClass(t.author) + '">' + esc(initials(t.author)) + "</span>" +
            "<div><strong>" + esc(t.author) + "</strong> · " + esc(t.role) + "<br><span class=\"fine-print\">" + window.Desa.timeAgo(t.created_at) + "</span></div>" +
          "</div>" +
          '<p class="thread-detail__content">' + esc(t.body) + "</p>" +
          '<div class="thread-detail__bar">' +
            detailLikeHtml(t) +
            '<span class="fine-print">' + t.replies.length + " balasan · " + t.likes + " suka</span>" +
          "</div>" +
          '<div class="replies-head">' + icon("message-circle") + '<strong id="detailReplyCount">Balasan (' + t.replies.length + ")</strong></div>" +
          '<div class="reply-list" id="detailReplies">' + repliesHtml(t) + "</div>" +
          '<form class="reply-form" id="replyForm" novalidate>' +
            "<h4>Tulis balasan</h4>" +
            '<div class="form-group">' +
              '<label class="form-label" for="replyAuthor">Nama <span class="form-optional">(opsional)</span></label>' +
              '<input class="form-control" id="replyAuthor" type="text" maxlength="40" placeholder="Pembelajar DESACODE" autocomplete="name">' +
            "</div>" +
            '<div class="form-group">' +
              '<label class="form-label" for="replyBody">Balasan</label>' +
              '<textarea class="form-control" id="replyBody" maxlength="1200" placeholder="Tulis tanggapan yang jelas dan saling menghargai..." required></textarea>' +
            "</div>" +
            '<div class="form-error" id="replyError" hidden></div>' +
            '<div><button class="btn btn-primary btn-sm" type="submit" id="replySubmit">' + icon("send") + "Kirim balasan</button></div>" +
          "</form>" +
        "</div>"
      );
    }

    function syncDetail(thread) {
      if (!detailModal || !activeDetailId || !thread) return;
      if (String(thread.id) !== String(activeDetailId)) return;
      var dialog = detailModal.dialog;
      var likeBtn = dialog.querySelector("[data-detail-like]");
      if (likeBtn) likeBtn.outerHTML = detailLikeHtml(thread);
      var count = dialog.querySelector("#detailReplyCount");
      if (count) count.textContent = "Balasan (" + thread.replies.length + ")";
      var box = dialog.querySelector("#detailReplies");
      if (box) box.innerHTML = repliesHtml(thread);
      var summary = dialog.querySelector(".thread-detail__bar .fine-print");
      if (summary) summary.textContent = thread.replies.length + " balasan · " + thread.likes + " suka";
    }

    function openThread(id) {
      var t = findThread(id);
      if (!t) return;
      activeDetailId = t.id;
      var ch = channelOf(t.channel);
      detailModal = window.Desa.openModal({
        size: "wide",
        eyebrow: ch.name,
        title: esc(t.title),
        body: detailBody(t),
        onMount: function (modal) {
          modal.dialog.addEventListener("click", function (event) {
            if (event.target.closest("[data-detail-like]")) {
              toggleLike(activeDetailId);
            }
          });
          modal.dialog.addEventListener("submit", function (event) {
            if (!event.target.closest("#replyForm")) return;
            event.preventDefault();
            var bodyInput = modal.dialog.querySelector("#replyBody");
            var authorInput = modal.dialog.querySelector("#replyAuthor");
            var errorEl = modal.dialog.querySelector("#replyError");
            var submitBtn = modal.dialog.querySelector("#replySubmit");
            var text = bodyInput.value.trim();
            if (text.length < 2) {
              errorEl.hidden = false;
              errorEl.innerHTML = icon("alert-triangle") + "<span>Balasan terlalu pendek. Tulis minimal 2 karakter.</span>";
              bodyInput.setAttribute("aria-invalid", "true");
              bodyInput.focus();
              return;
            }
            errorEl.hidden = true;
            bodyInput.removeAttribute("aria-invalid");
            submitBtn.disabled = true;
            var author = authorInput.value.trim() || "Pembelajar DESACODE";
            var op = usingRemote ? remoteReply(activeDetailId, { author: author, body: text }) : localReply(activeDetailId, { author: author, body: text });
            op.then(function (updated) {
              submitBtn.disabled = false;
              bodyInput.value = "";
              renderList();
              renderTags();
              syncDetail(updated);
              window.Desa.toast("Balasan berhasil dikirim. Terima kasih sudah berbagi!");
            }).catch(function (err) {
              submitBtn.disabled = false;
              errorEl.hidden = false;
              errorEl.innerHTML = icon("alert-triangle") + "<span>Gagal mengirim balasan: " + esc(err.message || "coba lagi.") + "</span>";
            });
          });
        },
        onClose: function () {
          detailModal = null;
          activeDetailId = null;
        }
      });
    }

    function toggleLike(id) {
      var op = usingRemote ? remoteLike(id) : localLike(id);
      return op.then(function (updated) {
        if (!updated) return null;
        renderList();
        syncDetail(updated);
        return updated;
      }).catch(function (err) {
        window.Desa.toast("Gagal menyukai diskusi: " + (err.message || "coba lagi."), "error");
        return null;
      });
    }

    /* ---------- Modal buat thread ---------- */
    function openNewThread() {
      var channelOptions = CHANNELS.map(function (ch) { return '<option value="' + esc(ch.id) + '">' + esc(ch.name) + "</option>"; }).join("");
      var body =
        '<form id="newThreadForm" class="form-stack" novalidate>' +
          '<div class="form-row">' +
            '<div class="form-group">' +
              '<label class="form-label" for="newThreadAuthor">Nama <span class="form-optional">(opsional)</span></label>' +
              '<input class="form-control" id="newThreadAuthor" type="text" maxlength="40" placeholder="Pembelajar DESACODE" autocomplete="name">' +
            "</div>" +
            '<div class="form-group">' +
              '<label class="form-label" for="newThreadChannel">Channel</label>' +
              '<select class="form-control" id="newThreadChannel">' + channelOptions + "</select>" +
            "</div>" +
          "</div>" +
          '<div class="form-group">' +
            '<label class="form-label" for="newThreadTitle">Judul diskusi</label>' +
            '<input class="form-control" id="newThreadTitle" type="text" maxlength="120" placeholder="Contoh: Bagaimana cara mulai belajar jaringan?" required data-autofocus>' +
          "</div>" +
          '<div class="form-group">' +
            '<label class="form-label" for="newThreadTags">Tag <span class="form-optional">(pisahkan dengan koma, opsional)</span></label>' +
            '<input class="form-control" id="newThreadTags" type="text" maxlength="80" placeholder="pemula, jaringan, linux">' +
            '<span class="form-hint">Maksimal 4 tag singkat agar mudah ditemukan anggota lain.</span>' +
          "</div>" +
          '<div class="form-group">' +
            '<label class="form-label" for="newThreadBody">Isi diskusi</label>' +
            '<textarea class="form-control" id="newThreadBody" maxlength="2000" placeholder="Ceritakan situasimu, apa yang sudah dicoba, dan pertanyaan yang ingin kamu ajukan..." required></textarea>' +
          "</div>" +
          '<div class="form-error" id="newThreadError" hidden></div>' +
        "</form>";

      window.Desa.openModal({
        eyebrow: "Komunitas DESACODE",
        title: "Mulai diskusi baru",
        body: body,
        foot: '<button class="btn btn-secondary" type="button" data-new-cancel>Tutup</button>' +
              '<button class="btn btn-primary" type="button" id="newThreadSubmit">' + icon("send") + "Terbitkan diskusi</button>",
        onMount: function (modal) {
          modal.dialog.addEventListener("click", function (event) {
            if (event.target.closest("[data-new-cancel]")) { modal.close(); return; }
            if (!event.target.closest("#newThreadSubmit")) return;

            var form = modal.dialog.querySelector("#newThreadForm");
            var authorEl = modal.dialog.querySelector("#newThreadAuthor");
            var channelEl = modal.dialog.querySelector("#newThreadChannel");
            var titleEl = modal.dialog.querySelector("#newThreadTitle");
            var tagsEl = modal.dialog.querySelector("#newThreadTags");
            var bodyEl = modal.dialog.querySelector("#newThreadBody");
            var errorEl = modal.dialog.querySelector("#newThreadError");
            var submitBtn = modal.dialog.querySelector("#newThreadSubmit");
            var title = titleEl.value.trim();
            var text = bodyEl.value.trim();

            form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
            function fail(message, field) {
              errorEl.hidden = false;
              errorEl.innerHTML = icon("alert-triangle") + "<span>" + esc(message) + "</span>";
              if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
            }

            if (title.length < 8) return fail("Judul terlalu pendek. Gunakan minimal 8 karakter.", titleEl);
            if (text.length < 20) return fail("Isi diskusi terlalu pendek. Jelaskan minimal 20 karakter agar mudah dipahami.", bodyEl);
            errorEl.hidden = true;

            var tags = tagsEl.value.split(",").map(function (t) { return t.trim().replace(/^#/, "").toLowerCase(); }).filter(Boolean);
            tags = tags.filter(function (t, i) { return tags.indexOf(t) === i; }).slice(0, 4);
            var payload = { title: title, body: text, channel: channelEl.value, tags: tags, author: authorEl.value.trim() || "Pembelajar DESACODE" };
            submitBtn.disabled = true;
            submitBtn.textContent = "Menerbitkan…";
            var op = usingRemote ? remoteCreate(payload) : localCreate(payload);
            op.then(function (created) {
              modal.close();
              state.channel = "all";
              state.search = "";
              if (searchInput) searchInput.value = "";
              renderChannels();
              renderTags();
              renderList();
              window.Desa.toast("Diskusi baru berhasil diterbitkan.");
              if (created) openThread(created.id);
            }).catch(function (err) {
              fail("Gagal menerbitkan diskusi: " + (err.message || "coba lagi."), null);
              submitBtn.disabled = false;
              submitBtn.innerHTML = icon("send") + "Terbitkan diskusi";
            });
          });
          modal.dialog.addEventListener("keydown", function (event) {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              var btn = modal.dialog.querySelector("#newThreadSubmit");
              if (btn) btn.click();
            }
          });
        }
      });
    }

    /* ---------- Event ---------- */
    if (channelsBox) {
      channelsBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-channel]");
        if (!btn) return;
        state.channel = btn.getAttribute("data-channel");
        syncChannelButtons();
        renderList();
      });
    }

    if (tagsBox) {
      tagsBox.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-tag]");
        if (!btn) return;
        state.search = btn.getAttribute("data-tag");
        state.channel = "all";
        if (searchInput) searchInput.value = state.search;
        syncChannelButtons();
        renderList();
        if (searchInput) searchInput.focus();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", window.Desa.debounce(function () {
        state.search = searchInput.value;
        renderList();
      }, 120));
    }

    listBox.addEventListener("click", function (event) {
      var likeBtn = event.target.closest("[data-thread-like]");
      if (likeBtn) { toggleLike(likeBtn.getAttribute("data-thread-like")); return; }
      var openBtn = event.target.closest("[data-thread-open]");
      if (openBtn) { openThread(openBtn.getAttribute("data-thread-open")); return; }
      if (event.target.closest("[data-community-reset]")) {
        state.channel = "all"; state.search = "";
        if (searchInput) searchInput.value = "";
        syncChannelButtons(); renderList();
      }
    });

    if (newBtn) newBtn.addEventListener("click", openNewThread);
    if (sideAskBtn) sideAskBtn.addEventListener("click", openNewThread);

    renderChannels();
    renderTags();
    renderList();
    probeBackend();
  });
})();
