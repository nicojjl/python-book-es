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

    // Buscar el umbral más alto alcanzado que aún no haya sido descartado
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

    // Recordatorio si pasaron > 30 días desde el último respaldo y hay progreso nuevo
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
      return {
        getItem(k) {
          if (k === "pybook_completed_v1") {
            return JSON.stringify(storage.get(storage.KEYS.PROGRESS.key, []));
          }
          if (k === "pybook_solved_v1") {
            return JSON.stringify(storage.get(storage.KEYS.SOLVED_EXERCISES.key, []));
          }
          if (k === "pybook_hints_v1") {
            return JSON.stringify(storage.get(storage.KEYS.HINTS_USED.key, {}));
          }
          const v = storage.get(k, null);
          return v === null ? null : JSON.stringify(v);
        },
        setItem(k, v) {
          try {
            storage.set(k, JSON.parse(v));
          } catch {
            storage.set(k, v);
          }
        },
      };
    }

    function triggerProgressExport() {
      const evalMod = typeof PyBookEval !== "undefined" ? PyBookEval : window.PyBookEval;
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

      const dateTag = new Date().toISOString().slice(0, 10);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `python-book-respaldo-${dateTag}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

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
      renderUnavailableBanner,
      checkAndShowPrompt,
      triggerProgressExport,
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
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "certificado-python-book-es.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", wireCertificateButton);
    } else {
      wireCertificateButton();
    }
  }

  return {
    THRESHOLDS,
    THIRTY_DAYS_MS,
    evaluateBackupPrompt,
    buildCertificateSvg,
    computeCertCode,
    PSET_IDS_ALL,
    wireCertificateButton,
    createUiController,
  };
});
