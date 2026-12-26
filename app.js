(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const manifest = window.BOOK_MANIFEST || null;
  const chapters = window.BOOK_CHAPTERS || (manifest ? manifest.chapters : []);
  const modules =
    window.BOOK_MODULES ||
    (manifest
      ? manifest.modules.map((m) => ({
          id: m.id,
          title: m.title,
          chapters: chapters.filter((c) => c.moduleId === m.id)
        }))
      : []);

  const $ = (id) => document.getElementById(id);
  const els = {
    sidebar: $("sidebar"),
    main: $("contenido") || $("main-content"),
    announcer: $("a11y-announcer"),
    nav: $("chapter-nav"),
    article: $("chapter-article"),
    topbarTitle: $("topbar-title"),
    prevLink: $("prev-chapter"),
    prevTitle: $("prev-title"),
    nextLink: $("next-chapter"),
    nextTitle: $("next-title"),
    sidebarToggle: $("sidebar-toggle"),
    sidebarClose: $("sidebar-close"),
    sidebarOverlay: $("sidebar-overlay"),
    themeToggle: $("theme-toggle"),
    themeMenu: $("theme-menu"),
    fovToggle: $("fov-toggle"),
    fovMenu: $("fov-menu"),
    fovSlider: $("fov-slider"),
    fovValue: $("fov-value"),
    fovPill: $("fov-pill"),
    searchToggle: $("search-toggle"),
    searchBar: $("search-bar"),
    searchInput: $("search-input"),
    searchStatus: $("search-status"),
    searchResults: $("search-results"),
    markCompleteBtn: $("mark-complete-btn"),
    progressSummary: $("progress-summary"),
    inglesProgressSummary: $("ingles-progress-summary"),
    progressBar: $("progress-bar"),
    resetProgressBtn: $("reset-progress-btn"),
    inglesProgressBar: $("ingles-progress-bar"),
    optProgressSummary: $("opt-progress-summary"),
    optProgressBar: $("opt-progress-bar")
  };

  const ctx = (PyBook._ctx = {
    manifest,
    chapters,
    modules,
    expandedNodes: new Set(),
    pendingSectionId: null,
    activeRenderToken: 0,
    backupCtrl: null,
    isInitialPageLoad: true,
    inglesManifest: null,
    inglesManifestPromise: null,
    inglesLessons: [],
    listeningManifest: null,
    listeningManifestPromise: null,
    listeningLessons: [],
    speakingManifest: null,
    speakingManifestPromise: null,
    speakingLessons: [],
    currentChapterId: chapters[0]?.id || "portada",
    els,
    html: PyBook.html,
    raw: PyBook.raw,
    setSafeHtml: PyBook.setSafeHtml,
    escapeHtml: PyBook.escapeHtml
  });

  function initServiceWorker() {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator) || !navigator.serviceWorker) return;

    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker
      .register("sw.js")
      .then((reg) => {
        if (reg.waiting) {
          PyBook.showSwUpdateBanner(reg);
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              PyBook.showSwUpdateBanner(reg);
            }
          });
        });
      })
      .catch(() => {
        // Ignorar si el navegador bloquea Service Workers
      });
  }

  function initPomodoroLazy() {
    const pomoToggle = document.getElementById("pomodoro-toggle");
    const hasSavedPomo = Boolean(
      PyBook.storage &&
        (PyBook.storage.get("pybook_pomodoro_cfg", null) ||
          PyBook.storage.get("pybook_study_calendar", null) ||
          PyBook.storage.get("pybook_pomodoro_history", null))
    );
    if (hasSavedPomo && typeof PyBook.ensurePomodoro === "function") {
      PyBook.ensurePomodoro().catch(() => {});
    } else if (pomoToggle && typeof PyBook.ensurePomodoro === "function") {
      const loadPomo = (openAfter) => {
        PyBook.ensurePomodoro()
          .then(() => {
            if (openAfter && !pomoToggle.dataset.pomoOpenedOnce) {
              pomoToggle.dataset.pomoOpenedOnce = "1";
              const m = document.getElementById("pomodoro-menu");
              if (m && m.classList.contains("hidden")) pomoToggle.click();
            }
          })
          .catch(() => {});
      };
      pomoToggle.addEventListener("focus", () => loadPomo(false), { once: true });
      pomoToggle.addEventListener("click", (e) => {
        if (typeof PyBook.initPomodoro !== "function") {
          e.preventDefault();
          loadPomo(true);
        }
      });
    }
  }

  function init() {
    PyBook.theme.initMotion();
    PyBook.theme.initTheme();
    PyBook.theme.initReadingFov();
    const toolsBox = document.querySelector(".sidebar-tools");
    if (toolsBox && typeof PyBook.ensureBackup === "function") {
      const warmBackup = () => PyBook.ensureBackup().catch(() => {});
      toolsBox.addEventListener("pointerenter", warmBackup, { once: true });
      toolsBox.addEventListener("focusin", warmBackup, { once: true });
      for (const id of ["export-progress-btn", "import-progress-btn", "leitner-review-btn", "certificate-btn"]) {
        const btn = document.getElementById(id);
        if (btn) {
          btn.addEventListener("click", (e) => {
            if (!ctx.backupCtrl) {
              e.preventDefault();
              PyBook.ensureBackup().then(() => btn.click()).catch(() => {});
            }
          });
        }
      }
      const importInput = document.getElementById("import-progress-file");
      if (importInput) {
        importInput.addEventListener("change", () => {
          if (!ctx.backupCtrl && importInput.files && importInput.files.length) {
            PyBook.ensureBackup().then(() => importInput.dispatchEvent(new Event("change"))).catch(() => {});
          }
        });
      }
      const needsIdleBackup =
        !PyBook.storage?.isAvailable?.() ||
        PyBook.storage.get(PyBook.storage.KEYS.SOLVED_EXERCISES.key, []).length >= 5 ||
        Boolean(PyBook.storage.get(PyBook.storage.KEYS.BACKUP_META.key, null));
      if (needsIdleBackup) {
        const run = () => PyBook.ensureBackup().catch(() => {});
        if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2500 });
        else setTimeout(run, 1200);
      }
    }
    initPomodoroLazy();
    const baseRenderChapter = PyBook.render.renderChapter;
    PyBook.render.renderChapter = async function (id, ...rest) {
      const k = typeof id === "string" && (/^(optimizacion-bienvenida|opt-)/.test(id) ? "Optimizacion" : /^tel335-/.test(id) ? "Tel335" : "");
      if (k) {
        const t = ++ctx.activeRenderToken;
        ctx.activeRenderController?.abort();
        ctx.activeRenderController = new AbortController();
        await PyBook[`ensure${k}Route`]();
        if (t === ctx.activeRenderToken) await PyBook[`_render${k}Route`](id, t);
        return;
      }
      return baseRenderChapter(id, ...rest);
    };
    PyBook.nav.renderSidebar();
    PyBook.progress.updateProgressUI();
    PyBook.nav.initSidebarControls();
    PyBook.search.initSearch();
    initServiceWorker();

    if (els.markCompleteBtn) {
      els.markCompleteBtn.addEventListener("click", () => {
        const englishLessons = [...(ctx.inglesLessons || []), ...(ctx.listeningLessons || []), ...(ctx.speakingLessons || [])];
        const inglesMeta = englishLessons.find((l) => l.id === ctx.currentChapterId);
        if (inglesMeta) {
          const done = PyBook.progress.getInglesCompletedSet(inglesMeta.track);
          const willBeDone = !done.has(inglesMeta.lessonId);
          if (willBeDone) done.add(inglesMeta.lessonId);
          else done.delete(inglesMeta.lessonId);
          PyBook.progress.saveInglesCompletedSet(done, inglesMeta.track);
          PyBook.nav.renderSidebar();
          PyBook.progress.updateProgressUI();
          PyBook.announce(willBeDone ? "Lección de inglés marcada como completada" : "Lección de inglés desmarcada");
          return;
        }
        if (PyBook._toggleOptComplete?.() || PyBook._toggleTel335Complete?.()) return;
        const completed = PyBook.progress.getCompletedSet();
        const willBeDone = !completed.has(ctx.currentChapterId);
        if (willBeDone) completed.add(ctx.currentChapterId);
        else completed.delete(ctx.currentChapterId);
        PyBook.progress.saveCompletedSet(completed);
        PyBook.progress.updateProgressUI();
        PyBook.announce(willBeDone ? "Lección marcada como completada" : "Lección desmarcada");
      });
    }

    const handleHash = () => {
      const [hashId, exerciseId] = window.location.hash.replace(/^#/, "").split("~");
      let targetId = hashId;
      if (!targetId && new URLSearchParams(window.location.search).get("continue") === "1") {
        const last = PyBook.storage.get("pybook_last_chapter_v1", "");
        const completed = PyBook.storage.get("pybook_progress", []);
        targetId = last || (Array.isArray(completed) && completed[completed.length - 1]) || "";
      }
      PyBook.render.renderChapter(targetId || chapters[0]?.id).then(() => {
        if (!exerciseId || window.location.hash !== `#${hashId}~${exerciseId}`) return;
        const exercise = Array.from(els.article.querySelectorAll("[data-exercise-id]"))
          .find(node => node.dataset.exerciseId === exerciseId);
        if (!exercise) return;
        exercise.tabIndex = -1;
        exercise.focus();
        exercise.scrollIntoView({ block: "start" });
      });
    };

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
