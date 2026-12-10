(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const STORAGE_PROGRESS = "pybook_progress";

  function getCompletedSet() {
    const arr = PyBook.storage.get(STORAGE_PROGRESS, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function saveCompletedSet(set) {
    PyBook.storage.set(STORAGE_PROGRESS, [...set]);
  }

  function buildStatusIcon(ratio) {
    if (ratio >= 1) {
      return PyBook.raw(
        `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      );
    }
    if (ratio > 0) {
      const c = 37.7;
      const offset = (c * (1 - ratio)).toFixed(2);
      return PyBook.raw(
        `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="2"/><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="${c}" stroke-dashoffset="${offset}" transform="rotate(-90 8 8)"/></svg>`
      );
    }
    return PyBook.raw("");
  }

  function inglesCompletionKey(track) {
    const keys = window.ReadBook?.storage?.KEYS;
    if (track === "listening") return keys?.LISTENING_COMPLETED?.key || "readbook_listening_completed_v1";
    return keys?.COMPLETED?.key || window.ReadBookEval?.PROGRESS_KEYS?.completed || "readbook_completed_v1";
  }

  function getInglesCompletedSet(track) {
    const storage = window.ReadBook?.storage;
    if (track === "listening" && typeof storage?.getListeningCompleted === "function") {
      const arr = storage.getListeningCompleted();
      return new Set(Array.isArray(arr) ? arr : []);
    }
    const arr = storage?.get ? storage.get(inglesCompletionKey(track), []) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function saveInglesCompletedSet(set, track) {
    window.ReadBook?.storage?.set?.(inglesCompletionKey(track), [...set]);
  }

  function updateProgressUI() {
    const ctx = PyBook._ctx;
    if (!ctx) return;
    const { els, chapters, modules, manifest } = ctx;
    const completed = getCompletedSet();
    const solved = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
    const total = chapters.length;
    const count = chapters.filter((c) => completed.has(c.id)).length;
    const pct = total ? Math.round((count / total) * 100) : 0;

    els.progressSummary.textContent = `Python: ${count} / ${total} (${pct}%)`;
    const englishLessons = [...(ctx.inglesLessons || []), ...(ctx.listeningLessons || [])];
    window.ReadBookListening?.refreshProgress?.();
    if (els.inglesProgressSummary) {
      const textoDone = getInglesCompletedSet("texto");
      const listeningDone = getInglesCompletedSet("listening");
      const ingTotal = englishLessons.length;
      const ingCount = englishLessons.filter((l) =>
        (l.track === "listening" ? listeningDone : textoDone).has(l.lessonId)
      ).length;
      els.inglesProgressSummary.hidden = !ctx.currentChapterId?.startsWith("ingles-");
      els.inglesProgressSummary.textContent = ingTotal
        ? `Inglés: ${ingCount}/${ingTotal}`
        : "Inglés: —";
    }
    els.progressBar.style.width = `${pct}%`;

    const allExercisesCount = manifest?.stats?.exercisesCount || Object.keys(window.BOOK_EXERCISES || {}).length;
    if (els.exercisesCounter) {
      els.exercisesCounter.textContent = `Ejercicios: ${solved.size} / ${allExercisesCount}`;
    }

    const inglesMeta = englishLessons.find((l) => l.id === ctx.currentChapterId);
    els.markCompleteBtn.hidden = ctx.currentChapterId === ctx.speakingInfo?.id;
    if (inglesMeta) {
      const isDone = getInglesCompletedSet(inglesMeta.track).has(inglesMeta.lessonId);
      els.markCompleteBtn.classList.toggle("completed", isDone);
      els.markCompleteBtn.setAttribute("aria-pressed", isDone ? "true" : "false");
      els.markCompleteBtn.textContent = isDone ? "✓ Lección completada" : "✓ Marcar completada";
    } else {
      const isDone = completed.has(ctx.currentChapterId);
      els.markCompleteBtn.classList.toggle("completed", isDone);
      els.markCompleteBtn.setAttribute("aria-pressed", isDone ? "true" : "false");
      els.markCompleteBtn.textContent = isDone ? "✓ Lección completada" : "✓ Marcar completada";
    }

    for (const mod of modules) {
      const modDone = mod.chapters.filter((c) => completed.has(c.id)).length;
      const modRatio = mod.chapters.length ? modDone / mod.chapters.length : 0;
      const modIcon = document.querySelector(`[data-module-status="${CSS.escape(mod.id)}"]`);
      if (modIcon) {
        PyBook.setSafeHtml(modIcon, buildStatusIcon(modRatio));
      }

      for (const ch of mod.chapters) {
        const chRow = document.querySelector(`[data-chapter-row="${CSS.escape(ch.id)}"]`);
        const chIcon = document.querySelector(`[data-chapter-status="${CSS.escape(ch.id)}"]`);
        const exIds = ch.exercises || [];
        const ratio = completed.has(ch.id)
          ? 1
          : exIds.length
            ? exIds.filter((id) => solved.has(id)).length / exIds.length
            : 0;
        if (chIcon) {
          PyBook.setSafeHtml(chIcon, buildStatusIcon(ratio));
        }
        if (chRow) {
          chRow.classList.toggle("done", ratio >= 1);
        }
      }
    }
  }

  PyBook.getCompletedSet = getCompletedSet;
  PyBook.updateProgressUI = updateProgressUI;

  PyBook.progress = {
    getCompletedSet,
    saveCompletedSet,
    buildStatusIcon,
    getInglesCompletedSet,
    saveInglesCompletedSet,
    updateProgressUI
  };
})();
