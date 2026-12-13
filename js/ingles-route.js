(function () {
  "use strict";
  const PyBook = (window.PyBook = window.PyBook || {});
  let inglesAssetsPromise = null;

  function ensureInglesAssets() {
    if (inglesAssetsPromise) return inglesAssetsPromise;
    inglesAssetsPromise = (async () => {
      if (!document.getElementById("ingles-inline-css")) {
        const link = document.createElement("link");
        link.id = "ingles-inline-css";
        link.rel = "stylesheet";
        link.href = "ingles/css/lectura-inline.css";
        document.head.appendChild(link);
      }
      await PyBook.ensureInglesProgressAssets();
      await PyBook._loadInglesScript("ingles/js/lectura-glosas.js");
    })().catch((err) => {
      inglesAssetsPromise = null;
      throw err;
    });
    return inglesAssetsPromise;
  }

  async function renderInglesChapter(meta, lessonsArg, idxArg, tokenArg) {
    const ctx = PyBook._ctx;
    const { els, expandedNodes, html, setSafeHtml } = ctx;
    const lessons = Array.isArray(lessonsArg) ? lessonsArg : ctx.inglesLessons || [];
    const idx = Array.isArray(lessonsArg) ? idxArg : lessonsArg;
    const myToken = Array.isArray(lessonsArg) ? tokenArg : idxArg;
    const track = meta.track || "texto";

    ctx.currentChapterId = meta.id;
    if (meta.levelCode) document.body.dataset.level = meta.levelCode;
    else delete document.body.dataset.level;
    els.topbarTitle.textContent = meta.title;
    document.title = `${meta.title} — LibroInteractivo`;

    expandedNodes.add("course-ingles");
    const nodePrefix = track === "listening" ? "ingles-listening" : track === "speaking" ? "ingles-speaking" : "ingles";
    expandedNodes.add(`ingles-track-${track}`);
    if (meta.levelId) expandedNodes.add(`${nodePrefix}-level-${meta.levelId}`);
    if (meta.unitId) expandedNodes.add(PyBook.nav.inglesUnitNodeId(nodePrefix, meta.unitId));
    PyBook.nav.renderSidebar();

    const prev = lessons[idx - 1];
    const next = lessons[idx + 1];
    if (prev) {
      els.prevLink.href = `#${prev.id}`;
      els.prevTitle.textContent = prev.shortTitle;
      els.prevLink.classList.remove("hidden");
    } else {
      els.prevLink.classList.add("hidden");
    }
    if (next) {
      els.nextLink.href = `#${next.id}`;
      els.nextTitle.textContent = next.shortTitle;
      els.nextLink.classList.remove("hidden");
    } else {
      els.nextLink.classList.add("hidden");
    }

    PyBook._clearWidgetTimers();
    PyBook._initArticleDelegation(els.article);

    els.article.innerHTML =
      '<div class="module-loading" role="status" aria-live="polite"><span class="module-loading-spinner" aria-hidden="true"></span><span>Cargando lección de inglés...</span></div>';

    try {
      await ensureInglesAssets();
      if (track === "listening") {
        if (!document.getElementById("ingles-listening-css")) {
          const link = document.createElement("link");
          link.id = "ingles-listening-css";
          link.rel = "stylesheet";
          link.href = "ingles/css/listening.css";
          document.head.appendChild(link);
        }
        await PyBook._loadInglesScript("ingles/js/listening-player.js");
      } else if (track === "speaking") {
        if (!document.getElementById("ingles-speaking-css")) {
          const link = document.createElement("link");
          link.id = "ingles-speaking-css";
          link.rel = "stylesheet";
          link.href = "ingles/css/speaking.css";
          document.head.appendChild(link);
        }
        await PyBook._loadInglesScript("ingles/js/tts-voices.js");
        await PyBook._loadInglesScript("ingles/js/speech-recognition.js");
        await PyBook._loadInglesScript("ingles/js/speaking-score.js");
        await PyBook._loadInglesScript("ingles/js/speaking-engine.js");
      }
      const resp = await fetch(meta.file);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const rawHtml = await resp.text();
      if (myToken !== ctx.activeRenderToken) return;
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const art = doc.querySelector("article.lesson-article");
      if (!art) throw new Error("No se encontró el contenido de la lección.");
      art.querySelectorAll('nav[aria-label="Navegación entre lecciones"]').forEach((n) => n.remove());
      els.article.innerHTML = art.innerHTML;
      if (window.ReadBook && typeof window.ReadBook.mountLesson === "function") {
        window.ReadBook.mountLesson(meta.lessonId, () => {
          PyBook.nav.renderSidebar();
          PyBook.progress.updateProgressUI();
        });
      }
      if (track === "listening") {
        window.ReadBookListening?.mount?.(els.article, () => {
          PyBook.nav.renderSidebar();
          PyBook.progress.updateProgressUI();
        });
      } else if (track === "speaking") {
        window.ReadBookSpeaking?.mount?.(els.article, () => {
          PyBook.nav.renderSidebar();
          PyBook.progress.updateProgressUI();
        });
      }
      PyBook.progress.updateProgressUI();
      window.scrollTo({ top: 0, behavior: "auto" });
      PyBook.nav.closeMobileSidebar();
      PyBook.announce(`Lección cargada: ${meta.title}`);
    } catch (err) {
      if (myToken !== ctx.activeRenderToken) return;
      setSafeHtml(
        els.article,
        html`<div class="module-load-error" role="alert">
          <p>No se pudo cargar la lección de inglés (${err?.message || String(err)}).</p>
          <button type="button" class="module-retry-btn" data-retry-chapter="${meta.id}">Reintentar</button>
        </div>`
      );
    }
  }



  PyBook._renderInglesChapter = renderInglesChapter;
})();
