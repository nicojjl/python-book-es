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


  const groupPromises = new Map();
  function ensureGroup(key, files, after) {
    if (groupPromises.has(key)) return groupPromises.get(key);
    const p = Promise.all(files.map((f) => loadScript(f)))
      .then(() => (after ? after() : undefined))
      .catch((err) => {
        groupPromises.delete(key);
        throw err;
      });
    groupPromises.set(key, p);
    return p;
  }

  function ensureWidgets(widgetKeys) {
    const keys = Array.isArray(widgetKeys) ? widgetKeys : [];
    const manifest = getManifest();
    const widgetFiles = manifest.widgetFiles || {};
    const files = [];
    if (!PyBook.widgets) files.push("js/widgets/core.js");
    if (keys.includes("mod0") && !PyBook.AlgoSorterLogic) files.push("js/algo-sorter-logic.js");
    for (const k of keys) {
      if (widgetFiles[k]) files.push(widgetFiles[k]);
    }
    if (!files.length) return Promise.resolve();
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
  PyBook.ensureHighlighter = () => (PyBook.highlightPython ? Promise.resolve() : ensureGroup("hl", ["js/highlighter.js"]));
  PyBook.ensurePyodideRuntime = () => (PyBook.ensurePyodide ? Promise.resolve() : ensureGroup("py", ["js/pyodide.js"]));
  PyBook.ensureJudge = () => (PyBook.enhanceExerciseJudges ? Promise.resolve() : ensureGroup("jd", ["js/hints-logic.js", "js/judge.js", "js/eval.js"]));
  PyBook.ensureGlossary = () => (PyBook.glossary ? Promise.resolve() : ensureGroup("gl", ["js/glossary.js"]));
  PyBook.ensureCompetencies = () => (PyBook.competencies ? Promise.resolve() : ensureGroup("co", ["js/competencies.js"]));
  PyBook.ensureCertamen = () => (PyBook._renderCertamenRoute && PyBook.certamenAccess && PyBook.certamenSession && PyBook.certamenGrade ? Promise.resolve() : ensureGroup("ce", ["js/certamen-access.js", "js/certamen-session.js", "js/certamen-grade.js", "js/certamen-route.js"]));
  PyBook.ensureInglesRoute = () => (PyBook._renderInglesChapter ? Promise.resolve() : ensureGroup("ir", ["js/ingles-route.js"]));
  PyBook.ensureOptimizacionRoute = () => (PyBook._renderOptimizacionRoute ? Promise.resolve() : ensureGroup("opt", ["js/eval.js", ...["math","templates","o0","o1-1","o1-2-3","o2","o3","o4","o5","o6","o7","o8","o9","o10","o11","o12","options","prep","controles","proyectos","validator","certamen","repaso","solver","minilab","variantes","metricas","visualizaciones","route"].map((s)=>`js/optimizacion-${s}.js`)]));
  PyBook.ensureTel335Route=()=>PyBook._renderTel335Route?Promise.resolve():ensureGroup("t3",["js/tel335-route.js"]);
  PyBook.ensureBackup = () => {
    const ctrl = PyBook._ctx?.backupCtrl;
    if (ctrl) return Promise.resolve(ctrl);
    return ensureGroup("bk", ["js/eval.js", "js/backup.js"], () => {
      if (PyBook._ctx && !PyBook._ctx.backupCtrl && PyBook.backup?.createUiController) {
        PyBook._ctx.backupCtrl = PyBook.backup.createUiController();
        PyBook._ctx.backupCtrl?.renderUnavailableBanner();
      }
      return PyBook._ctx?.backupCtrl;
    });
  };
  PyBook.ensurePomodoro = ensurePomodoro;
  PyBook.ensureAllModules = ensureAllModules;
  PyBook.getChapterData = getChapterData;
  PyBook.prefetchNext = prefetchNext;
})();
