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

  const els = {
    sidebar: document.getElementById("sidebar"),
    main: document.getElementById("contenido") || document.getElementById("main-content"),
    announcer: document.getElementById("a11y-announcer"),
    nav: document.getElementById("chapter-nav"),
    article: document.getElementById("chapter-article"),
    topbarTitle: document.getElementById("topbar-title"),
    prevLink: document.getElementById("prev-chapter"),
    prevTitle: document.getElementById("prev-title"),
    nextLink: document.getElementById("next-chapter"),
    nextTitle: document.getElementById("next-title"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    sidebarClose: document.getElementById("sidebar-close"),
    sidebarOverlay: document.getElementById("sidebar-overlay"),
    themeToggle: document.getElementById("theme-toggle"),
    themeMenu: document.getElementById("theme-menu"),
    fovToggle: document.getElementById("fov-toggle"),
    fovMenu: document.getElementById("fov-menu"),
    fovSlider: document.getElementById("fov-slider"),
    fovValue: document.getElementById("fov-value"),
    fovPill: document.getElementById("fov-pill"),
    searchToggle: document.getElementById("search-toggle"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    inglesProgressSummary: document.getElementById("ingles-progress-summary"),
    progressBar: document.getElementById("progress-bar"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    exercisesCounter: document.getElementById("exercises-counter"),
    offlineStatus: document.getElementById("offline-status"),
    offlineDownloadBtn: document.getElementById("offline-download-btn")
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
    speakingInfo: {
      id: "ingles-speaking-proximamente",
      title: "Inglés · Speaking",
      shortTitle: "Sobre el curso de Speaking",
      track: "speaking"
    },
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

    navigator.serviceWorker.addEventListener("message", (event) => {
      const msg = event.data || {};
      if (msg.type === "OFFLINE_PROGRESS" && els.offlineStatus) {
        els.offlineStatus.classList.remove("hidden");
        if (msg.finished) {
          els.offlineStatus.textContent = "Disponible sin conexión";
          if (els.offlineDownloadBtn) els.offlineDownloadBtn.classList.add("hidden");
        } else {
          els.offlineStatus.textContent = `Descargando para uso sin conexión... (${msg.done}/${msg.total})`;
        }
      }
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

        if (els.offlineStatus && reg.active) {
          els.offlineStatus.textContent = "Disponible sin conexión";
          els.offlineStatus.classList.remove("hidden");
        }
        if (els.offlineDownloadBtn) {
          els.offlineDownloadBtn.classList.remove("hidden");
          els.offlineDownloadBtn.addEventListener("click", () => {
            const saveData = Boolean(navigator.connection && navigator.connection.saveData);
            if (
              saveData &&
              !window.confirm(
                "Tienes activo el ahorro de datos. ¿Descargar igual las lecciones (~5.5 MB) para uso sin conexión?"
              )
            ) {
              return;
            }
            const target = reg.active || navigator.serviceWorker.controller;
            if (target) {
              if (els.offlineStatus) {
                els.offlineStatus.textContent = "Descargando para uso sin conexión...";
                els.offlineStatus.classList.remove("hidden");
              }
              target.postMessage({ type: "CACHE_OFFLINE_BUNDLE" });
            }
          });
        }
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
    if (PyBook.backup && typeof PyBook.backup.createUiController === "function") {
      ctx.backupCtrl = PyBook.backup.createUiController();
      if (ctx.backupCtrl) ctx.backupCtrl.renderUnavailableBanner();
    }
    initPomodoroLazy();
    PyBook.nav.renderSidebar();
    PyBook.nav
      .ensureInglesManifest()
      .then(() => {
        PyBook.nav.renderSidebar();
        PyBook.progress.updateProgressUI();
      })
      .catch(() => {});
    PyBook.nav
      .ensureListeningManifest()
      .then(() => {
        PyBook.nav.renderSidebar();
        PyBook.progress.updateProgressUI();
      })
      .catch(() => {});
    PyBook.progress.updateProgressUI();
    PyBook.nav.initSidebarControls();
    PyBook.search.initSearch();
    initServiceWorker();

    if (els.markCompleteBtn) {
      els.markCompleteBtn.addEventListener("click", () => {
        if (ctx.currentChapterId === ctx.speakingInfo.id) return;
        const englishLessons = [...(ctx.inglesLessons || []), ...(ctx.listeningLessons || [])];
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
      const hashId = window.location.hash.replace(/^#/, "");
      let targetId = hashId;
      if (!targetId && new URLSearchParams(window.location.search).get("continue") === "1") {
        const last = PyBook.storage.get("pybook_last_chapter_v1", "");
        const completed = PyBook.storage.get("pybook_progress", []);
        targetId = last || (Array.isArray(completed) && completed[completed.length - 1]) || "";
      }
      PyBook.render.renderChapter(targetId || chapters[0]?.id);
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
