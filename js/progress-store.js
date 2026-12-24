/* ==========================================================================
   DESACODE — progress-store.js
   Penyimpanan progres belajar di localStorage. Semua halaman memakai kunci
   yang sama sehingga modul selesai, skor kuis, dan langkah proyek tersinkron.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "desacode-progress-v1";
  var MAX_ACTIVITY = 40;
  var memory = null;

  function emptyState() {
    return {
      completed: {},
      quiz: {},
      projectSteps: {},
      activity: [],
      lastLesson: null,
      lastPath: null,
      updatedAt: 0
    };
  }

  function normalize(raw) {
    var base = emptyState();
    if (!raw || typeof raw !== "object") return base;
    if (raw.completed && typeof raw.completed === "object") base.completed = raw.completed;
    if (raw.quiz && typeof raw.quiz === "object") base.quiz = raw.quiz;
    if (raw.projectSteps && typeof raw.projectSteps === "object") base.projectSteps = raw.projectSteps;
    if (Array.isArray(raw.activity)) base.activity = raw.activity.slice(0, MAX_ACTIVITY);
    if (typeof raw.lastLesson === "string") base.lastLesson = raw.lastLesson;
    if (typeof raw.lastPath === "string") base.lastPath = raw.lastPath;
    if (typeof raw.updatedAt === "number") base.updatedAt = raw.updatedAt;
    return base;
  }

  function load() {
    if (memory) return memory;
    var parsed = null;
    try {
      parsed = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (err) {
      parsed = null;
    }
    memory = normalize(parsed);
    return memory;
  }

  function emit() {
    var detail = load();
    try {
      window.dispatchEvent(new CustomEvent("desa:progress", { detail: detail }));
    } catch (err) {
      var evt = document.createEvent("CustomEvent");
      evt.initCustomEvent("desa:progress", false, false, detail);
      window.dispatchEvent(evt);
    }
  }

  function save(state) {
    memory = normalize(state);
    memory.updatedAt = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(memory));
    } catch (err) {
      /* Penyimpanan diblokir: progres tetap hidup selama tab terbuka. */
    }
    emit();
    return memory;
  }

  function now() { return Date.now(); }

  function pushActivity(state, type, title, sub) {
    state.activity.unshift({ type: type, title: title, sub: sub || "", at: now() });
    if (state.activity.length > MAX_ACTIVITY) state.activity.length = MAX_ACTIVITY;
  }

  function allCourses() {
    var data = window.DESACODE_DATA;
    return data && Array.isArray(data.courses) ? data.courses : [];
  }

  function isComplete(slug) {
    return Boolean(load().completed[slug]);
  }

  function completedCount() {
    return Object.keys(load().completed).length;
  }

  function totalLessons() {
    var list = allCourses();
    return list.length || 28;
  }

  function toggleLesson(slug, meta) {
    meta = meta || {};
    var state = load();
    var wasComplete = Boolean(state.completed[slug]);
    if (wasComplete) {
      delete state.completed[slug];
    } else {
      state.completed[slug] = now();
      state.lastLesson = slug;
      if (meta.path) state.lastPath = meta.path;
      pushActivity(state, "lesson", "Menyelesaikan modul", meta.title || slug);
    }
    save(state);
    return !wasComplete;
  }

  function setLesson(slug, done, meta) {
    meta = meta || {};
    var state = load();
    var current = Boolean(state.completed[slug]);
    if (Boolean(done) === current) return current;
    if (done) {
      state.completed[slug] = now();
      state.lastLesson = slug;
      if (meta.path) state.lastPath = meta.path;
      pushActivity(state, "lesson", "Menyelesaikan modul", meta.title || slug);
    } else {
      delete state.completed[slug];
    }
    save(state);
    return Boolean(done);
  }

  function pathList(pathId) {
    return allCourses().filter(function (c) { return c.path === pathId; });
  }

  function getPathProgress(pathId) {
    var list = pathList(pathId);
    var state = load();
    var done = 0;
    list.forEach(function (c) { if (state.completed[c.slug]) done += 1; });
    var total = list.length;
    return {
      done: done,
      total: total,
      percent: total ? Math.round((done / total) * 100) : 0,
      complete: total > 0 && done === total
    };
  }

  function recordQuiz(setId, result) {
    var state = load();
    var total = Math.max(1, Number(result.total) || 1);
    var score = Math.max(0, Math.min(total, Number(result.score) || 0));
    var percent = Math.round((score / total) * 100);
    var previous = state.quiz[setId];
    var title = result.title || setId;
    var isBest = !previous || percent > previous.percent;
    if (isBest) {
      state.quiz[setId] = { score: score, total: total, percent: percent, at: now(), title: title };
    }
    pushActivity(state, "quiz", "Menyelesaikan kuis", title + " — skor " + score + "/" + total + " (" + percent + "%)");
    save(state);
    return { percent: percent, isBest: isBest, best: load().quiz[setId] };
  }

  function getQuiz(setId) {
    return load().quiz[setId] || null;
  }

  function getProjectSteps(projectId) {
    var steps = load().projectSteps[projectId];
    return Array.isArray(steps) ? steps.slice() : [];
  }

  function toggleProjectStep(projectId, index, total, title) {
    var state = load();
    var steps = Array.isArray(state.projectSteps[projectId]) ? state.projectSteps[projectId].slice() : [];
    var pos = steps.indexOf(index);
    var wasComplete = total > 0 && steps.length >= total;
    if (pos === -1) steps.push(index);
    else steps.splice(pos, 1);
    steps.sort(function (a, b) { return a - b; });
    state.projectSteps[projectId] = steps;
    var isComplete = total > 0 && steps.length >= total;
    if (isComplete && !wasComplete) {
      pushActivity(state, "project", "Menyelesaikan proyek", title || projectId);
    }
    save(state);
    return { steps: steps.slice(), complete: isComplete };
  }

  function reset() {
    memory = emptyState();
    try {
      localStorage.removeItem(KEY);
    } catch (err) { /* abaikan */ }
    emit();
    return load();
  }

  function addActivity(type, title, sub) {
    var state = load();
    pushActivity(state, type, title, sub);
    return save(state);
  }

  window.DesaProgress = {
    key: KEY,
    getState: load,
    isComplete: isComplete,
    completedCount: completedCount,
    totalLessons: totalLessons,
    toggleLesson: toggleLesson,
    setLesson: setLesson,
    getPathProgress: getPathProgress,
    recordQuiz: recordQuiz,
    getQuiz: getQuiz,
    getProjectSteps: getProjectSteps,
    toggleProjectStep: toggleProjectStep,
    reset: reset,
    addActivity: addActivity
  };
})();
