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

  return {
    THRESHOLDS,
    THIRTY_DAYS_MS,
    evaluateBackupPrompt,
    createUiController,
  };
});
