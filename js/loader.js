(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const scriptPromises = new Map();
  const modulePromises = new Map();
  const loadedModules = new Set();
  const chapterDataMap = new Map();

  function getManifest() {
    return window.BOOK_MANIFEST || { modules: [], chapters: [], assetHashes: {} };
  }

  function resolveAssetUrl(relPath) {
    const hashes = getManifest().assetHashes || {};
    const hash = hashes[relPath];
    return hash ? `${relPath}?v=${encodeURIComponent(hash)}` : relPath;
  }

  function loadScript(relPath) {
    if (!relPath) return Promise.resolve();
    if (scriptPromises.has(relPath)) return scriptPromises.get(relPath);

    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = resolveAssetUrl(relPath);
      script.async = false;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromises.delete(relPath);
        reject(new Error(`No se pudo cargar ${relPath}`));
      };
      document.head.appendChild(script);
    });

    scriptPromises.set(relPath, promise);
    return promise;
  }

  function indexModuleChapters(mod) {
    const vars = Array.isArray(mod.globalVars) ? mod.globalVars : [];
    for (const gv of vars) {
      const arr = window[gv];
      if (!Array.isArray(arr)) continue;
      for (const ch of arr) {
        if (!ch || !ch.id) continue;
        chapterDataMap.set(ch.id, {
          ...ch,
          moduleId: ch.moduleId || mod.id,
          moduleTitle: ch.moduleTitle || mod.title
        });
      }
    }
  }

  function ensureModule(moduleId) {
    if (!moduleId) return Promise.resolve();
    if (loadedModules.has(moduleId)) return Promise.resolve();
    if (modulePromises.has(moduleId)) return modulePromises.get(moduleId);

    const manifest = getManifest();
    const mod = (manifest.modules || []).find((m) => m.id === moduleId);
    if (!mod) return Promise.resolve();

    const filesToLoad = [...(mod.files || [])];
    if (mod.exerciseFile) filesToLoad.push(mod.exerciseFile);

    const promise = Promise.all(filesToLoad.map((f) => loadScript(f)))
      .then(() => {
        indexModuleChapters(mod);
        loadedModules.add(moduleId);
      })
      .catch((err) => {
        modulePromises.delete(moduleId);
        throw err;
      });

    modulePromises.set(moduleId, promise);
    return promise;
  }


  function ensureWidgets(widgetKeys) {
    const keys = Array.isArray(widgetKeys) ? widgetKeys : [];
    if (!keys.length) return Promise.resolve();
    const manifest = getManifest();
    const widgetFiles = manifest.widgetFiles || {};
    const files = keys
      .map((k) => widgetFiles[k])
      .filter((f) => Boolean(f));
    return Promise.all(files.map((f) => loadScript(f)));
  }


  const cssPromises = new Map();
  function loadCss(relPath) {
    if (!relPath) return Promise.resolve();
    if (cssPromises.has(relPath)) return cssPromises.get(relPath);
    const p = new Promise((resolve) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = resolveAssetUrl(relPath);
      link.onload = () => resolve();
      link.onerror = () => resolve();
      document.head.appendChild(link);
    });
    cssPromises.set(relPath, p);
    return p;
  }

  let pomodoroPromise = null;
  function ensurePomodoro() {
    if (typeof PyBook.initPomodoro === "function") return Promise.resolve();
    if (pomodoroPromise) return pomodoroPromise;
    pomodoroPromise = Promise.all([
      loadCss("css/pomodoro.css"),
      loadScript("js/pomodoro/logic.js"),
      loadScript("js/pomodoro/ui.js"),
    ]).then(() => {
      if (typeof PyBook.initPomodoro === "function") PyBook.initPomodoro();
    }).catch((err) => {
      pomodoroPromise = null;
      throw err;
    });
    return pomodoroPromise;
  }

  function ensureAllModules() {
    const manifest = getManifest();
    const tasks = (manifest.modules || []).map((m) => ensureModule(m.id));
    if (manifest.extraExerciseFile) {
      tasks.push(loadScript(manifest.extraExerciseFile));
    }
    return Promise.all(tasks);
  }

  function getChapterData(chapterId) {
    if (chapterDataMap.has(chapterId)) {
      return chapterDataMap.get(chapterId);
    }
    if (Array.isArray(window.BOOK_CHAPTERS)) {
      return window.BOOK_CHAPTERS.find((c) => c.id === chapterId) || null;
    }
    return null;
  }

  function prefetchModule(moduleId) {
    if (!moduleId || loadedModules.has(moduleId) || modulePromises.has(moduleId)) return;
    const run = () => {
      ensureModule(moduleId).catch(() => {});
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 250);
    }
  }

  function prefetchNext(currentChapterId) {
    const chapters = getManifest().chapters || [];
    const idx = chapters.findIndex((c) => c.id === currentChapterId);
    if (idx < 0 || idx + 1 >= chapters.length) return;
    const nextCh = chapters[idx + 1];
    if (nextCh?.moduleId) {
      prefetchModule(nextCh.moduleId);
    }
  }

  PyBook.ensureModule = ensureModule;
  PyBook.ensureWidgets = ensureWidgets;
  PyBook.ensurePomodoro = ensurePomodoro;
  PyBook.ensureAllModules = ensureAllModules;
  PyBook.getChapterData = getChapterData;
  PyBook.prefetchNext = prefetchNext;
})();
