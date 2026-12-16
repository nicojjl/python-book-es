(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const PyBook = (root.PyBook = root.PyBook || {});
    PyBook.backup = factory(PyBook);
  }
})(typeof self !== "undefined" ? self : this, function (PyBook) {
  "use strict";

  const THRESHOLDS = [5, 25, 100];
  const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /**
   * Mapea simétricamente las claves del snapshot de PyBookEval (PROGRESS_KEYS)
   * a las claves reales de PyBook.storage.KEYS tanto al leer como al escribir.
   */
  function createEvalStorageAdapter(storage) {
    if (!storage || !storage.KEYS) {
      throw new Error("Se requiere un módulo PyBook.storage válido.");
    }
    const keyMap = {
      pybook_completed_v1: storage.KEYS.PROGRESS.key,
      pybook_solved_v1: storage.KEYS.SOLVED_EXERCISES.key,
      pybook_hints_v1: storage.KEYS.HINTS_USED.key,
      pybook_leitner_v1: storage.KEYS.EVAL_LEITNER.key,
    };
    const fallbacks = {
      pybook_completed_v1: [],
      pybook_solved_v1: [],
      pybook_hints_v1: {},
      pybook_leitner_v1: { version: 1, boxes: {} },
    };

    return {
      getItem(k) {
        const realKey = keyMap[k] || k;
        const fb = Object.prototype.hasOwnProperty.call(fallbacks, k) ? fallbacks[k] : null;
        const val = storage.get(realKey, fb);
        return val === null ? null : JSON.stringify(val);
      },
      setItem(k, v) {
        const realKey = keyMap[k] || k;
        let parsed = v;
        if (typeof v === "string") {
          try {
            parsed = JSON.parse(v);
          } catch {
            parsed = v;
          }
        }
        storage.set(realKey, parsed);
      },
    };
  }

  /**
   * Lógica pura de umbrales (testeable en Node sin DOM).
   */
  function evaluateBackupPrompt({
    solvedCount = 0,
    completedCount = 0,
    lastBackupAt = null,
    lastSolvedCount = 0,
    lastCompletedCount = 0,
    dismissedThresholds = [],
    dismissedReminderAt = null,
    now = Date.now(),
  }) {
    const dismissed = new Set(Array.isArray(dismissedThresholds) ? dismissedThresholds : []);

    let pendingThreshold = null;
    for (const t of THRESHOLDS) {
      if (solvedCount >= t && !dismissed.has(t)) {
        pendingThreshold = t;
      }
    }
    if (pendingThreshold !== null) {
      return {
        kind: "threshold",
        threshold: pendingThreshold,
        message: "Tu progreso vive solo en este navegador. Exporta un respaldo",
      };
    }

    if (typeof lastBackupAt === "number" && lastBackupAt > 0) {
      const elapsed = now - lastBackupAt;
      const hasNewProgress =
        solvedCount > (lastSolvedCount || 0) || completedCount > (lastCompletedCount || 0);
      const reminderAlreadyDismissed =
        typeof dismissedReminderAt === "number" &&
        dismissedReminderAt >= lastBackupAt &&
        now - dismissedReminderAt < THIRTY_DAYS_MS;

      if (elapsed > THIRTY_DAYS_MS && hasNewProgress && !reminderAlreadyDismissed) {
        return {
          kind: "reminder30d",
          message:
            "Han pasado más de 30 días desde tu último respaldo y tienes progreso nuevo. Exporta una copia",
        };
      }
    }

    return null;
  }

  function getEvalMod() {
    if (typeof PyBookEval !== "undefined") return PyBookEval;
    if (typeof window !== "undefined" && window.PyBookEval) return window.PyBookEval;
    return null;
  }

  function getLeitnerState() {
    if (!PyBook || !PyBook.storage) return { version: 1, boxes: {} };
    const st = PyBook.storage.get(PyBook.storage.KEYS.EVAL_LEITNER.key, { version: 1, boxes: {} });
    if (!st || typeof st !== "object" || !st.boxes || typeof st.boxes !== "object") {
      return { version: 1, boxes: {} };
    }
    return st;
  }

  function recordLeitner(itemId, isCorrect) {
    if (!itemId || !PyBook || !PyBook.storage) return null;
    const evalMod = getEvalMod();
    if (!evalMod || typeof evalMod.recordLeitnerAnswer !== "function") return null;
    const current = getLeitnerState();
    const next = evalMod.recordLeitnerAnswer(current, String(itemId), Boolean(isCorrect));
    PyBook.storage.set(PyBook.storage.KEYS.EVAL_LEITNER.key, next);
    return next;
  }


  function getMisconceptionsState() {
    if (!PyBook || !PyBook.storage || !PyBook.storage.KEYS.MISCONCEPTIONS) {
      return { version: 1, counts: {} };
    }
    const st = PyBook.storage.get(PyBook.storage.KEYS.MISCONCEPTIONS.key, { version: 1, counts: {} });
    if (!st || typeof st !== "object" || !st.counts || typeof st.counts !== "object") {
      return { version: 1, counts: {} };
    }
    return st;
  }

  function recordMisconception(tag, feedback, chapterId) {
    if (!tag || !PyBook || !PyBook.storage || !PyBook.storage.KEYS.MISCONCEPTIONS) return null;
    const key = String(tag).trim();
    if (!key) return null;
    const state = getMisconceptionsState();
    const prev = state.counts[key] || { count: 0, label: "", lastChapter: "", lastSeen: 0 };
    state.counts[key] = {
      count: (Number(prev.count) || 0) + 1,
      label: prev.label || key.replace(/[-_]+/g, " "),
      sampleFeedback: feedback ? String(feedback).slice(0, 180) : (prev.sampleFeedback || ""),
      lastChapter: chapterId ? String(chapterId) : (prev.lastChapter || ""),
      lastSeen: Date.now()
    };
    PyBook.storage.set(PyBook.storage.KEYS.MISCONCEPTIONS.key, state);
    return state;
  }

  function getTopMisconceptions(limit = 5) {
    const state = getMisconceptionsState();
    return Object.entries(state.counts || {})
      .map(([tag, info]) => ({
        tag,
        count: Number(info?.count) || 0,
        label: info?.label || tag.replace(/[-_]+/g, " "),
        sampleFeedback: info?.sampleFeedback || "",
        lastChapter: info?.lastChapter || "",
        lastSeen: Number(info?.lastSeen) || 0
      }))
      .filter((item) => item.count > 0)
      .sort((a, b) => (b.count - a.count) || (b.lastSeen - a.lastSeen))
      .slice(0, limit);
  }

  function getLeitnerBatch(limit = 10) {
    const evalMod = getEvalMod();
    const st = getLeitnerState();
    if (!evalMod || typeof evalMod.pickNextLeitnerBatch !== "function") return [];
    return evalMod.pickNextLeitnerBatch(st, limit);
  }

  function createUiController() {
    if (!PyBook || !PyBook.storage) return null;
    const storage = PyBook.storage;
    const META_KEY = storage.KEYS.BACKUP_META.key;

    function getMeta() {
      const raw = storage.get(META_KEY, {});
      return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    }

    function saveMeta(meta) {
      storage.set(META_KEY, meta);
    }

    function buildStorageAdapterForEval() {
      return createEvalStorageAdapter(storage);
    }

    async function triggerProgressExport() {
      if (!window.ReadBookEval && PyBook.ensureInglesProgressAssets) {
        try {
          const hasEnglishProgress = Object.keys(window.localStorage).some((key) =>
            key.startsWith("readbook_") && !["readbook_theme_v1", "readbook_fov_v1"].includes(key)
          );
          if (hasEnglishProgress) await PyBook.ensureInglesProgressAssets();
        } catch {
          // Conserva la posibilidad de exportar el progreso de Python.
        }
      }
      const evalMod = getEvalMod();
      let jsonStr = "";
      if (evalMod && typeof evalMod.exportProgressSnapshot === "function") {
        jsonStr = evalMod.exportProgressSnapshot(buildStorageAdapterForEval());
      } else {
        jsonStr = JSON.stringify(
          {
            schema: "pybook_progress_export_v1",
            version: 1,
            completed: storage.get(storage.KEYS.PROGRESS.key, []),
            solved: storage.get(storage.KEYS.SOLVED_EXERCISES.key, []),
            hints: storage.get(storage.KEYS.HINTS_USED.key, {}),
            leitner: storage.get(storage.KEYS.EVAL_LEITNER.key, { version: 1, boxes: {} }),
          },
          null,
          2
        );
      }

      const readbook = window.ReadBookEval;
      const englishStorage = window.ReadBook?.storage;
      if (readbook && englishStorage) {
        const adapter = englishStorage.createEvalAdapter();
        if (Object.values(englishStorage.KEYS).some(({ key }) => adapter.getItem(key) !== null)) {
          const payload = JSON.parse(jsonStr);
          payload.readbook = JSON.parse(readbook.exportProgressSnapshot(adapter));
          jsonStr = JSON.stringify(payload, null, 2);
        }
      }

      const certamenKey = storage.KEYS.CERTAMEN_ATTEMPTS?.key;
      const certamenes = certamenKey ? storage.get(certamenKey) : null;
      if (certamenes) {
        const payload = JSON.parse(jsonStr);
        payload.certamenes = certamenes;
        jsonStr = JSON.stringify(payload, null, 2);
      }

      const optKey = storage.KEYS.OPT_PROGRESS?.key;
      const optCompleted = optKey ? storage.get(optKey, null) : null;
      const controls = storage.get(storage.KEYS.OPT_CONTROLS?.key, null);
      const attempts = storage.get(storage.KEYS.OPT_CERTAMEN?.key, null);
      if (optCompleted?.length || controls || attempts) {
        const payload = JSON.parse(jsonStr);
        payload.optimizacion = { completed: optCompleted || [], controls, attempts };
        jsonStr = JSON.stringify(payload, null, 2);
      }
      const dateTag = new Date().toISOString().slice(0, 10);
      downloadBlob(`python-book-respaldo-${dateTag}.json`, jsonStr, "application/json;charset=utf-8");

      const solved = storage.get(storage.KEYS.SOLVED_EXERCISES.key, []);
      const completed = storage.get(storage.KEYS.PROGRESS.key, []);
      const meta = getMeta();
      meta.lastBackupAt = Date.now();
      meta.lastSolvedCount = Array.isArray(solved) ? solved.length : 0;
      meta.lastCompletedCount = Array.isArray(completed) ? completed.length : 0;
      saveMeta(meta);

      const toast = document.getElementById("backup-toast");
      if (toast) toast.classList.add("hidden");
    }

    function importProgressFromJson(rawJson) {
      const evalMod = getEvalMod();
      if (!evalMod || typeof evalMod.importProgressSnapshot !== "function") {
        return { ok: false, error: "Módulo de evaluación no disponible." };
      }
      let data;
      try {
        data = JSON.parse(rawJson);
      } catch {
        return evalMod.importProgressSnapshot(rawJson, buildStorageAdapterForEval());
      }
      const englishWrites = new Map();
      const certamenKey = storage.KEYS.CERTAMEN_ATTEMPTS?.key;
      const hasCertamenes = data?.schema === "pybook_progress_export_v1" &&
        data.version === 1 && Object.hasOwn(data, "certamenes");
      if (hasCertamenes) {
        if (!certamenKey || !storage.isCertamenAttempts(data.certamenes)) {
          return { ok: false, error: "El historial de certámenes del respaldo es inválido." };
        }
        storage.get(certamenKey);
        if (storage.getCorruptedRaw(certamenKey) !== undefined) {
          return { ok: false, error: "El historial local de certámenes está dañado." };
        }
      }
      const englishStorage = window.ReadBook?.storage;
      if (data?.schema === "pybook_progress_export_v1" && data.version === 1 && Object.hasOwn(data, "readbook")) {
        const readbook = window.ReadBookEval;
        if (!readbook || !englishStorage) return { ok: false, error: "Respaldo de inglés no disponible." };
        // Valida ambos bloques antes de aplicar los cambios de inglés.
        const result = readbook.importProgressSnapshot(JSON.stringify(data.readbook), {
          setItem: (key, value) => englishWrites.set(key, value),
        });
        if (!result.ok) return result;
      }
      const optKey = storage.KEYS.OPT_PROGRESS?.key;
      const hasOpt = data?.schema === "pybook_progress_export_v1" &&
        data.version === 1 && Object.hasOwn(data, "optimizacion");
      if (hasOpt) {
        const opt = data.optimizacion;
        const validOpt = opt && typeof opt === "object" && !Array.isArray(opt) &&
          Array.isArray(opt.completed) &&
          opt.completed.every((id) => typeof id === "string" && id.trim().length > 0) &&
          (opt.controls == null || (typeof opt.controls === "object" && !Array.isArray(opt.controls))) &&
          (opt.attempts == null || storage.isCertamenAttempts(opt.attempts));
        if (!optKey || !validOpt) {
          return { ok: false, error: "El progreso de Optimización del respaldo es inválido." };
        }
      }
      const res = evalMod.importProgressSnapshot(rawJson, buildStorageAdapterForEval());
      if (res.ok && hasCertamenes && !storage.set(certamenKey, data.certamenes)) {
        return { ok: false, error: "No se pudo guardar el historial de certámenes." };
      }
      if (res.ok && hasOpt && !storage.set(optKey, [...new Set(data.optimizacion.completed)])) {
        return { ok: false, error: "No se pudo guardar el progreso de Optimización." };
      }
      if (res.ok && hasOpt) {
        const { controls, attempts } = data.optimizacion;
        if ((controls != null && !storage.set(storage.KEYS.OPT_CONTROLS.key, controls)) ||
            (attempts != null && !storage.set(storage.KEYS.OPT_CERTAMEN.key, attempts))) {
          return { ok: false, error: "No se pudo guardar el historial de Optimización." };
        }
      }
      if (res.ok && englishWrites.size) {
        const adapter = englishStorage.createEvalAdapter();
        for (const [key, value] of englishWrites) adapter.setItem(key, value);
      }
      if (res.ok && typeof PyBook.updateProgressUI === "function") {
        PyBook.updateProgressUI();
      }
      return res;
    }

    function renderUnavailableBanner() {
      if (storage.isAvailable()) return;
      const main = document.getElementById("contenido") || document.getElementById("main-content");
      if (!main || document.getElementById("storage-unavailable-banner")) return;

      const banner = document.createElement("div");
      banner.id = "storage-unavailable-banner";
      banner.className = "storage-warning-banner";
      banner.setAttribute("role", "status");
      banner.setAttribute("aria-live", "polite");
      banner.innerHTML = `
        <span>Tu progreso <strong>no</strong> se guardará en este navegador al cerrar la pestaña.</span>
        <button type="button" class="backup-action-link">Exportar respaldo</button>
      `;
      banner.querySelector(".backup-action-link").addEventListener("click", triggerProgressExport);
      main.insertBefore(banner, main.firstChild);
    }

    function ensureToastElement() {
      let toast = document.getElementById("backup-toast");
      if (toast) return toast;
      toast = document.createElement("div");
      toast.id = "backup-toast";
      toast.className = "backup-toast hidden";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.innerHTML = `
        <span class="backup-toast-msg"></span>
        <div class="backup-toast-actions">
          <button type="button" class="backup-export-btn">Exportar ahora</button>
          <button type="button" class="backup-dismiss-btn" aria-label="Cerrar aviso">✕</button>
        </div>
      `;
      document.body.appendChild(toast);
      toast.querySelector(".backup-export-btn").addEventListener("click", triggerProgressExport);
      return toast;
    }

    function checkAndShowPrompt(solvedCount, completedCount) {
      if (!storage.isAvailable()) return;
      const meta = getMeta();
      const decision = evaluateBackupPrompt({
        solvedCount,
        completedCount,
        lastBackupAt: meta.lastBackupAt || null,
        lastSolvedCount: meta.lastSolvedCount || 0,
        lastCompletedCount: meta.lastCompletedCount || 0,
        dismissedThresholds: meta.dismissedThresholds || [],
        dismissedReminderAt: meta.dismissedReminderAt || null,
      });

      if (!decision) return;

      const toast = ensureToastElement();
      toast.querySelector(".backup-toast-msg").textContent = decision.message;
      const dismissBtn = toast.querySelector(".backup-dismiss-btn");
      dismissBtn.onclick = () => {
        const nextMeta = getMeta();
        if (decision.kind === "threshold") {
          const prev = Array.isArray(nextMeta.dismissedThresholds)
            ? nextMeta.dismissedThresholds
            : [];
          const merged = new Set(prev);
          for (const t of THRESHOLDS) {
            if (t <= decision.threshold) merged.add(t);
          }
          nextMeta.dismissedThresholds = [...merged];
        } else if (decision.kind === "reminder30d") {
          nextMeta.dismissedReminderAt = Date.now();
        }
        saveMeta(nextMeta);
        toast.classList.add("hidden");
      };
      toast.classList.remove("hidden");
    }

    return {
      buildStorageAdapterForEval,
      renderUnavailableBanner,
      checkAndShowPrompt,
      triggerProgressExport,
      importProgressFromJson,
    };
  }

  const PSET_IDS_ALL = [
    "ej-pset-m9",
    "ej-pset-m12",
    "ej-pset-m13",
    "ej-pset-m14",
    "ej-pset-m16",
    "ej-pset-portafolio",
    "ej-pset-mdb",
    "ej-pset-mauto",
    "ej-pset-mweb",
    "ej-pset-mdatos",
  ];

  function escSvg(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function computeCertCode(name, solvedCount, psetCount, completedCount) {
    const seed = `${name}|${solvedCount}|${psetCount}|${completedCount}|pybook-es`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    const hex = h.toString(16).toUpperCase().padStart(8, "0");
    return `PYBOOK-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
  }

  function buildCertificateSvg({
    studentName = "Estudiante de Python 3",
    completedCount = 0,
    totalChapters = 165,
    solvedCount = 0,
    totalExercises = 376,
    psetSolvedCount = 0,
    totalPsets = 10,
    dateStr = new Date().toISOString().slice(0, 10),
  }) {
    const safeName = escSvg((studentName || "Estudiante de Python 3").trim().slice(0, 60));
    const code = computeCertCode(safeName, solvedCount, psetSolvedCount, completedCount);
    const pctEx = totalExercises ? Math.round((solvedCount / totalExercises) * 100) : 0;
    const levelLabel =
      psetSolvedCount >= 10 && pctEx >= 80
        ? "Dominio Integral · Nivel Honor (10/10 Problem Sets)"
        : psetSolvedCount >= 6
          ? "Dominio Avanzado en Python 3"
          : "Constancia de Progreso Verificado en Python 3";

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 790" width="1120" height="790">
  <rect width="1120" height="790" fill="#F8FAFC"/>
  <rect x="28" y="28" width="1064" height="734" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
  <rect x="42" y="42" width="1036" height="706" fill="none" stroke="#B8561C" stroke-width="1.5"/>
  <text x="560" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#963F0E" letter-spacing="3">EL LENGUAJE DE PROGRAMACIÓN PYTHON 3 · PYTHON-BOOK-ES</text>
  <text x="560" y="188" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#0F172A">Certificado de Dominio</text>
  <line x1="360" y1="212" x2="760" y2="212" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="560" y="264" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="#475569">Se otorga el presente reconocimiento a</text>
  <text x="560" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-weight="bold" fill="#0F172A">${safeName}</text>
  <text x="560" y="378" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#065F46">${escSvg(levelLabel)}</text>

  <g font-family="system-ui, sans-serif">
    <rect x="120" y="430" width="260" height="120" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="250" y="486" text-anchor="middle" font-size="34" font-weight="bold" fill="#0F172A">${completedCount}/${totalChapters}</text>
    <text x="250" y="520" text-anchor="middle" font-size="15" fill="#475569">Capítulos completados</text>

    <rect x="430" y="430" width="260" height="120" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="560" y="486" text-anchor="middle" font-size="34" font-weight="bold" fill="#0F172A">${solvedCount}/${totalExercises}</text>
    <text x="560" y="520" text-anchor="middle" font-size="15" fill="#475569">Ejercicios autocorregidos (${pctEx}%)</text>

    <rect x="740" y="430" width="260" height="120" rx="8" fill="#F8FAFC" stroke="#B8561C"/>
    <text x="870" y="486" text-anchor="middle" font-size="34" font-weight="bold" fill="#963F0E">${psetSolvedCount}/${totalPsets}</text>
    <text x="870" y="520" text-anchor="middle" font-size="15" fill="#475569">Problem Sets estilo CS50P</text>
  </g>

  <line x1="120" y1="628" x2="1000" y2="628" stroke="#CBD5E1" stroke-width="1"/>
  <text x="120" y="668" font-family="monospace" font-size="14" fill="#475569">Fecha: ${escSvg(dateStr)}</text>
  <text x="560" y="668" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#0F172A">Código verificable: ${code}</text>
  <text x="1000" y="668" text-anchor="end" font-family="monospace" font-size="14" fill="#475569">nicojjl.github.io/python-book-es</text>
</svg>`;
  }

  function resolveChapterHashForItem(itemId, manifestOverride) {
    const manifest =
      manifestOverride ||
      (typeof window !== "undefined" && window.BOOK_MANIFEST) ||
      (typeof globalThis !== "undefined" && globalThis.BOOK_MANIFEST) ||
      {};
    const chapters = Array.isArray(manifest.chapters) ? manifest.chapters : [];
    const findCh = (id) => chapters.find((ch) => ch.id === id) || null;
    const raw = String(itemId || "");

    if (raw.startsWith("ej:")) {
      const exId = raw.slice(3);
      const found = chapters.find((ch) => Array.isArray(ch.exercises) && ch.exercises.includes(exId));
      if (found) return { hash: `#${found.id}`, label: `Ejercicio ${exId} · ${found.title}` };
      return { hash: "#portada", label: `Ejercicio ${exId}` };
    }

    if (raw.startsWith("quiz:")) {
      const rest = raw.slice(5);

      // Formato actual: quiz:<chapterId>:<questionId>
      if (rest.includes(":")) {
        const colonIdx = rest.indexOf(":");
        const chapterId = rest.slice(0, colonIdx);
        const qId = rest.slice(colonIdx + 1) || "pregunta";
        const exactCh = findCh(chapterId);
        if (exactCh) {
          return { hash: `#${exactCh.id}`, label: `Quiz (${qId}) · ${exactCh.title}` };
        }
        if (chapterId && chapterId !== "portada") {
          return { hash: `#${chapterId}`, label: `Quiz (${qId}) · ${chapterId}` };
        }
      }

      // Compatibilidad hacia atrás: quiz:<legacyId>
      const exact = findCh(rest);
      if (exact) return { hash: `#${exact.id}`, label: `Quiz · ${exact.title}` };

      // Rutas con lección numerada: mautol2q1, mdbl1q1, mwebl3q2, mdatosl4q1
      const routeLessonM = rest.match(/^(?:q[-_]?)?(mdb|mauto|mweb|mdatos)[-._]?l(?:eccion)?[-._]?(\d+)/i);
      if (routeLessonM) {
        const targetId = `${routeLessonM[1].toLowerCase()}-leccion-${routeLessonM[2]}`;
        const ch = findCh(targetId);
        if (ch) return { hash: `#${ch.id}`, label: `Quiz (${rest}) · ${ch.title}` };
        return { hash: `#${targetId}`, label: `Quiz (${rest}) · ${targetId}` };
      }

      // Rutas especiales: mportafolio, mdiag, mexam*
      const lower = rest.toLowerCase();
      if (/^(?:q[-_]?)?mportafolio/.test(lower)) {
        const ch = findCh("mportafolio-guia");
        return { hash: "#mportafolio-guia", label: ch ? `Quiz (${rest}) · ${ch.title}` : `Quiz · ${rest}` };
      }
      if (/^(?:q[-_]?)?mdiag/.test(lower)) {
        const ch = findCh("mdiag-inicial");
        return { hash: "#mdiag-inicial", label: ch ? `Quiz (${rest}) · ${ch.title}` : `Quiz · ${rest}` };
      }
      const examM = lower.match(/^(?:q[-_]?)?mexam[-_]?(fundamentos|programador|profesional|algoritmico|experto|competencias)?/);
      if (examM) {
        const targetId = examM[1] ? `mexam-${examM[1]}` : "mexam-fundamentos";
        const ch = findCh(targetId) || chapters.find((c) => c.id.startsWith("mexam-"));
        if (ch) return { hash: `#${ch.id}`, label: `Quiz (${rest}) · ${ch.title}` };
        return { hash: `#${targetId}`, label: `Quiz (${rest}) · ${targetId}` };
      }

      // Módulos numéricos con lección: q-m1-5-1, m13l2q1, qm2l1_1
      const numDashM = rest.match(/^(?:q[-_]?)?m(\d+)[-_](\d+)(?:[-_]|$)/i);
      const numLM = rest.match(/^(?:q[-_]?)?m(\d+)l(\d+)/i);
      const modLecM = numDashM || numLM;
      if (modLecM) {
        const targetId = `m${modLecM[1]}-leccion-${modLecM[2]}`;
        const ch = findCh(targetId);
        if (ch) return { hash: `#${ch.id}`, label: `Quiz (${rest}) · ${ch.title}` };
        if (!chapters.length) return { hash: `#${targetId}`, label: `Quiz (${rest}) · ${targetId}` };
      }

      const modM = rest.match(/m(\d+)/i);
      if (modM) {
        const modCh = chapters.find((ch) => ch.moduleId === `mod-${modM[1]}`);
        if (modCh) return { hash: `#${modCh.id}`, label: `Quiz (${rest}) · ${modCh.title}` };
      }
      return { hash: "#portada", label: `Quiz · ${rest}` };
    }
    return { hash: "#portada", label: raw };
  }

  function openLeitnerModal(triggerBtn) {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("leitner-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "leitner-modal";
      modal.className = "leitner-modal hidden";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "leitner-modal-title");
      document.body.appendChild(modal);
    }

    const closeModal = () => {
      modal.classList.add("hidden");
      if (triggerBtn && typeof triggerBtn.focus === "function") triggerBtn.focus();
    };

    const render = (opts = {}) => {
      const st = getLeitnerState();
      const boxes = st.boxes || {};
      const entries = Object.values(boxes);
      const c1 = entries.filter((e) => (e.box || 1) === 1).length;
      const c2 = entries.filter((e) => e.box === 2).length;
      const c3 = entries.filter((e) => e.box >= 3).length;
      const batch = getLeitnerBatch(10);

      const itemsHtml = batch.length
        ? PyBook.html`<ul class="leitner-list">${batch
            .map((id) => {
              const info = boxes[id] || { box: 1, hits: 0, misses: 0 };
              const target = resolveChapterHashForItem(id);
              return PyBook.html`<li class="leitner-item">
                <div class="leitner-item-info">
                  <a href="${target.hash}" class="leitner-item-link" data-leitner-nav="1">${target.label}</a>
                  <span class="leitner-item-meta">Caja ${info.box || 1} · Aciertos: ${info.hits || 0} · Fallos: ${info.misses || 0}</span>
                </div>
                <div class="leitner-item-actions">
                  <button type="button" class="code-btn" data-leitner-ok="${id}" data-leitner-label="${target.label}" aria-label="Marcar como dominado">✓ Lo dominé</button>
                  <button type="button" class="code-btn" data-leitner-miss="${id}" data-leitner-label="${target.label}" aria-label="Marcar para repasar">↺ Repasar</button>
                </div>
              </li>`;
            })
            }</ul>`
        : PyBook.html`<p class="leitner-empty">Aún no tienes tarjetas registradas. Responde mini-quizzes o resuelve ejercicios para llenar tus cajas de repaso espaciado automáticamente.</p>`;

      const topMisc = getTopMisconceptions(5);
      const miscHtml = topMisc.length
        ? PyBook.html`<section class="leitner-misconceptions" aria-label="Malentendidos más frecuentes">
            <h3 class="leitner-misc-title">🔍 Malentendidos frecuentes detectados</h3>
            <ul class="leitner-misc-list">${topMisc
              .map((m) => {
                const target = m.lastChapter ? resolveChapterHashForItem(m.lastChapter) : null;
                const link = target
                  ? PyBook.html`<a href="${target.hash}" class="leitner-item-link" data-leitner-nav="1">${target.label}</a>`
                  : "";
                return PyBook.html`<li class="leitner-misc-item">
                  <span class="leitner-misc-name">${m.label}</span>
                  <span class="leitner-misc-meta">${m.count} ${m.count === 1 ? "vez" : "veces"}${link ? PyBook.html` · Repasar en ${link}` : ""}</span>
                </li>`;
              })
              }</ul>
          </section>`
        : "";

      PyBook.setSafeHtml(modal, PyBook.html`
        <div class="leitner-dialog">
          <div class="leitner-header">
            <h2 id="leitner-modal-title">🧠 Repaso espaciado (Leitner)</h2>
            <button type="button" class="code-btn leitner-close-btn" aria-label="Cerrar repaso espaciado">✕</button>
          </div>
          <div class="leitner-live-status sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
          <div class="leitner-summary">
            <div class="leitner-box-stat"><strong>${c1}</strong>Caja 1 · Reforzar</div>
            <div class="leitner-box-stat"><strong>${c2}</strong>Caja 2 · En progreso</div>
            <div class="leitner-box-stat"><strong>${c3}</strong>Caja 3 · Dominados</div>
          </div>
          ${itemsHtml}
          ${miscHtml}
        </div>
      `);

      const liveEl = modal.querySelector(".leitner-live-status");
      if (liveEl && opts.statusMsg) {
        liveEl.textContent = opts.statusMsg;
      }

      modal.querySelector(".leitner-close-btn")?.addEventListener("click", closeModal);
      modal.querySelectorAll("[data-leitner-nav]").forEach((a) => {
        a.addEventListener("click", () => { modal.classList.add("hidden"); });
      });
      modal.querySelectorAll("[data-leitner-ok]").forEach((b, idx) => {
        b.addEventListener("click", () => {
          const itemId = b.dataset.leitnerOk;
          const label = b.dataset.leitnerLabel || itemId;
          const updated = recordLeitner(itemId, true);
          const newBox = updated?.boxes?.[itemId]?.box || 1;
          render({
            focusAction: "ok",
            focusIndex: idx,
            statusMsg: `Tarjeta "${label}" actualizada a Caja ${newBox}.`,
          });
        });
      });
      modal.querySelectorAll("[data-leitner-miss]").forEach((b, idx) => {
        b.addEventListener("click", () => {
          const itemId = b.dataset.leitnerMiss;
          const label = b.dataset.leitnerLabel || itemId;
          recordLeitner(itemId, false);
          render({
            focusAction: "miss",
            focusIndex: idx,
            statusMsg: `Tarjeta "${label}" enviada a Caja 1 para repasar.`,
          });
        });
      });

      if (opts.focusAction) {
        const selector = opts.focusAction === "ok" ? "[data-leitner-ok]" : "[data-leitner-miss]";
        const btns = modal.querySelectorAll(selector);
        if (btns.length) {
          const targetIdx = Math.min(Math.max(0, opts.focusIndex || 0), btns.length - 1);
          btns[targetIdx].focus();
        } else {
          modal.querySelector(".leitner-close-btn")?.focus();
        }
      }
    };

    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
    modal.onkeydown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.from(
          modal.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !modal.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    render();
    modal.classList.remove("hidden");
    modal.querySelector(".leitner-close-btn")?.focus();
  }

  function wireSidebarBackupControls() {
    if (typeof document === "undefined" || !PyBook || !PyBook.storage) return;
    const ctrl = createUiController();
    if (!ctrl) return;

    const exportBtn = document.getElementById("export-progress-btn");
    if (exportBtn && !exportBtn.dataset.wired) {
      exportBtn.dataset.wired = "1";
      exportBtn.addEventListener("click", () => ctrl.triggerProgressExport());
    }

    const importBtn = document.getElementById("import-progress-btn");
    const importInput = document.getElementById("import-progress-file");
    if (importBtn && importInput && !importBtn.dataset.wired) {
      importBtn.dataset.wired = "1";
      importBtn.addEventListener("click", () => {
        importInput.value = "";
        importInput.click();
      });
      importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        if (typeof file.size === "number" && file.size > 2 * 1024 * 1024) {
          if (typeof window !== "undefined" && typeof window.alert === "function") {
            window.alert("No se pudo importar el respaldo: el archivo supera el límite máximo permitido (2 MB).");
          }
          return;
        }
        const reader = new FileReader();
        reader.onload = async () => {
          const raw = String(reader.result || "");
          if (
            typeof window !== "undefined" &&
            typeof window.confirm === "function" &&
            !window.confirm("¿Reemplazar tu progreso actual con el respaldo JSON seleccionado?")
          ) {
            return;
          }
          if (!window.ReadBookEval && PyBook.ensureInglesProgressAssets) {
            let containsEnglish = false;
            try {
              const snapshot = JSON.parse(raw);
              containsEnglish = snapshot?.schema === "pybook_progress_export_v1" && Object.hasOwn(snapshot, "readbook");
            } catch {
              // El validador del respaldo informará si el JSON es inválido.
            }
            if (containsEnglish) await PyBook.ensureInglesProgressAssets().catch(() => {});
          }
          const res = ctrl.importProgressFromJson(raw);
          if (res.ok) {
            const hasPersistentStorage =
              PyBook.storage && typeof PyBook.storage.isAvailable === "function" && PyBook.storage.isAvailable();
            if (hasPersistentStorage) {
              if (typeof window !== "undefined" && typeof window.alert === "function") {
                window.alert("Respaldo importado correctamente. Se recargará la vista con tu progreso.");
              }
              if (typeof window !== "undefined" && window.location && typeof window.location.reload === "function") {
                window.location.reload();
              }
            } else {
              if (typeof PyBook.updateProgressUI === "function") {
                PyBook.updateProgressUI();
              }
              if (typeof window !== "undefined" && typeof window.alert === "function") {
                window.alert(
                  "Respaldo importado en memoria correctamente. Tu progreso ya está activo en esta sesión sin recargar."
                );
              }
            }
          } else if (typeof window !== "undefined" && typeof window.alert === "function") {
            window.alert(`No se pudo importar el respaldo: ${res.error || "archivo inválido"}`);
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    const leitnerBtn = document.getElementById("leitner-review-btn");
    if (leitnerBtn && !leitnerBtn.dataset.wired) {
      leitnerBtn.dataset.wired = "1";
      leitnerBtn.addEventListener("click", () => openLeitnerModal(leitnerBtn));
    }
  }

  function wireCertificateButton() {
    if (typeof document === "undefined" || !PyBook || !PyBook.storage) return;
    const btn = document.getElementById("certificate-btn");
    if (!btn || btn.dataset.wired) return;
    btn.dataset.wired = "1";
    btn.addEventListener("click", () => {
      const storage = PyBook.storage;
      const completed = storage.get(storage.KEYS.PROGRESS.key, []);
      const solved = storage.get(storage.KEYS.SOLVED_EXERCISES.key, []);
      const solvedSet = new Set(Array.isArray(solved) ? solved : []);
      const psetSolved = PSET_IDS_ALL.filter((id) => solvedSet.has(id)).length;
      const manifest = (typeof window !== "undefined" && window.BOOK_MANIFEST) || {};
      const totalCh = manifest.totalChapters || 165;
      const totalEx = manifest.totalExercises || 376;
      const studentName = window.prompt(
        `Tu progreso actual: ${solvedSet.size}/${totalEx} ejercicios y ${psetSolved}/${PSET_IDS_ALL.length} Problem Sets.\n\nEscribe tu nombre completo para generar tu certificado SVG descargable:`,
        "Estudiante de Python 3"
      );
      if (studentName === null) return;
      const svg = buildCertificateSvg({
        studentName,
        completedCount: Array.isArray(completed) ? completed.length : 0,
        totalChapters: totalCh,
        solvedCount: solvedSet.size,
        totalExercises: totalEx,
        psetSolvedCount: psetSolved,
        totalPsets: PSET_IDS_ALL.length,
      });
      downloadBlob("certificado-python-book-es.svg", svg, "image/svg+xml;charset=utf-8");
    });
  }

  function wireAllUi() {
    wireCertificateButton();
    wireSidebarBackupControls();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", wireAllUi);
    } else {
      wireAllUi();
    }
  }

  return {
    THRESHOLDS,
    THIRTY_DAYS_MS,
    createEvalStorageAdapter,
    evaluateBackupPrompt,
    getLeitnerState,
    recordLeitner,
    getLeitnerBatch,
    recordMisconception,
    getTopMisconceptions,
    resolveChapterHashForItem,
    openLeitnerModal,
    buildCertificateSvg,
    computeCertCode,
    PSET_IDS_ALL,
    wireCertificateButton,
    wireSidebarBackupControls,
    createUiController,
  };
});
