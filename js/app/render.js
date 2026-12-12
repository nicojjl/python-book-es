(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  let inglesAssetsPromise = null;
  let renderAbortController = null;
  let delegationInitialized = false;

  let scrollProgressBound = false;

  function updateLessonScrollProgress() {
    let bar = document.getElementById("lesson-scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "lesson-scroll-progress";
      bar.className = "lesson-scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      const topbar = document.querySelector(".topbar");
      if (topbar) topbar.appendChild(bar);
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
    bar.style.width = `${pct}%`;
  }

  function ensureLessonScrollProgress() {
    if (!scrollProgressBound) {
      scrollProgressBound = true;
      window.addEventListener("scroll", updateLessonScrollProgress, { passive: true });
      window.addEventListener("resize", updateLessonScrollProgress, { passive: true });
    }
    updateLessonScrollProgress();
  }

  function clearWidgetTimers() {
    if (typeof PyBook.clearWidgetTimers === "function") {
      PyBook.clearWidgetTimers();
    }
    window.ReadBook?.stopExamTimer?.();
    window.ReadBookListening?.stop?.();
    window.ReadBookSpeaking?.stop?.();
    window.ReadBookSpeechRec?.stopAll?.();
  }

  const inglesScripts = new Map();

  async function loadInglesScript(src) {
    if (src === "ingles/js/listening-player.js") await Promise.all([loadInglesScript("ingles/js/tts-voices.js"), loadInglesScript("ingles/js/speaking-score.js")]);
    if (inglesScripts.has(src)) return inglesScripts.get(src);
    const promise = new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const sc = document.createElement("script");
      sc.src = src;
      sc.onload = () => resolve();
      sc.onerror = () => {
        sc.remove();
        inglesScripts.delete(src);
        reject(new Error(`No se pudo cargar ${src}`));
      };
      document.body.appendChild(sc);
    });
    inglesScripts.set(src, promise);
    return promise;
  }

  function initArticleDelegation(article) {
    if (delegationInitialized || !article) return;
    delegationInitialized = true;

    article.addEventListener("input", (e) => {
      const input = e.target.closest(".predict-input");
      if (!input) return;
      const box = input.closest(".predict-box");
      if (!box) return;
      const reveal = box.querySelector(".predict-reveal");
      const btn = box.querySelector(".predict-reveal-btn");
      if (reveal && btn && reveal.classList.contains("is-concealed")) {
        btn.classList.toggle("is-ready", input.value.trim().length > 0);
      }
    });

    article.addEventListener("click", (e) => {

      const quizSubmit = e.target.closest(".quiz-submit-btn");
      if (quizSubmit) {
        const quizEl = quizSubmit.closest(".quiz-container");
        if (quizEl) {
          const activeChapter =
            (typeof window !== "undefined" && window.location && window.location.hash
              ? window.location.hash.replace(/^#/, "")
              : "") || PyBook._ctx?.currentChapterId || "portada";
          quizEl.querySelectorAll(".quiz-question").forEach((qEl) => {
            const expected = qEl.dataset.answer;
            const selected = qEl.querySelector("input[type='radio']:checked");
            if (!selected || selected.value === expected) return;
            const opt = selected.closest(".quiz-option");
            const misc = opt?.dataset.misconception || selected.dataset.misconception || "";
            if (!misc) return;
            if (PyBook.backup && typeof PyBook.backup.recordMisconception === "function") {
              PyBook.backup.recordMisconception(misc, opt?.dataset.feedback || "", activeChapter);
            }
            const fbEl = qEl.querySelector(".quiz-feedback");
            if (fbEl && !fbEl.querySelector(".quiz-misconception-badge")) {
              const badge = document.createElement("span");
              badge.className = "quiz-misconception-badge";
              badge.textContent = ` · Patrón: ${misc.replace(/[-_]+/g, " ")}`;
              fbEl.appendChild(badge);
            }
          });
        }
        return;
      }

      const revealBtn = e.target.closest(".predict-reveal-btn");
      if (revealBtn) {
        const box = revealBtn.closest(".predict-box");
        const reveal = box?.querySelector(".predict-reveal");
        if (!reveal) return;
        const concealed = reveal.classList.toggle("is-concealed");
        revealBtn.setAttribute("aria-expanded", concealed ? "false" : "true");
        revealBtn.textContent = concealed ? "👁 Revelar respuesta" : "🙈 Ocultar respuesta";
        if (!concealed) revealBtn.classList.remove("is-ready");
        return;
      }

      const retryBtn = e.target.closest(".module-retry-btn");
      if (retryBtn) {
        const retryId = retryBtn.dataset.retryChapter || PyBook._ctx?.currentChapterId;
        if (retryId) renderChapter(retryId);
      }
    });
  }

  function enhancePredictBoxes() {
    const els = PyBook._ctx?.els;
    if (!els?.article) return;
    initArticleDelegation(els.article);
    const boxes = els.article.querySelectorAll(".predict-box");
    boxes.forEach((box) => {
      const reveal = box.querySelector(".predict-reveal");
      if (!reveal || box.querySelector(".predict-reveal-btn")) return;

      reveal.classList.add("is-concealed");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-btn predict-reveal-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "👁 Revelar respuesta";

      reveal.parentNode.insertBefore(btn, reveal);
    });
  }

  function enhanceCodeBlocks() {
    const highlightPython = PyBook.highlightPython;
    document.querySelectorAll(".code-block").forEach((block) => {
      const header = block.querySelector(".code-block-header");
      const codeEl = block.querySelector("pre code");
      if (!codeEl) return;
      const firstLabel = header?.querySelector("span")?.textContent.trim() || "";
      if (firstLabel.endsWith(".py") && typeof highlightPython === "function") {
        codeEl.innerHTML = highlightPython(codeEl.textContent);
      }
    });
  }

  function enhanceCodePlaygrounds(signal) {
    const ctx = PyBook._ctx;
    const { html, raw, setSafeHtml } = ctx;
    const setupHighlightedEditor = PyBook.setupHighlightedEditor;
    const runWithInlineInput = PyBook.runWithInlineInput;
    const listenerOpts = signal ? { signal } : undefined;

    document.querySelectorAll(".code-playground").forEach((box) => {
      if (box.closest(".exercise-judge, .exercise-mount")) return;
      const textareas = Array.from(box.querySelectorAll(".code-editor"));
      if (!textareas.length) return;

      const isMulti = textareas.length > 1;
      const editors = textareas.map((ta, i) => ({
        ta,
        file: ta.dataset.file || box.dataset.filename || `archivo_${i + 1}.py`,
        initial: ta.value,
        isMain:
          ta.dataset.main === "true" ||
          (!isMulti && i === 0) ||
          (isMulti && (ta.dataset.file === "main.py" || i === textareas.length - 1)),
        api: null
      }));
      let activeIdx = editors.findIndex((e) => e.isMain);
      if (activeIdx < 0) activeIdx = 0;

      const header = document.createElement("div");
      header.className = "code-header";
      setSafeHtml(
        header,
        html`
          ${isMulti
            ? html`<div class="code-tabs">
                ${editors.map(
                  (ed, i) =>
                    html`<button
                      type="button"
                      class="code-tab-btn ${i === activeIdx ? "is-active" : ""}"
                      data-tab-idx="${i}"
                    >
                      ${ed.file}
                    </button>`
                )}
              </div>`
            : html`<span class="code-filename">${editors[0].file}</span>`}
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn debug-btn" title="Ver ejecución línea por línea">🔍 Paso a paso</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        `
      );

      const outputEl = document.createElement("pre");
      outputEl.className = "code-output hidden";
      outputEl.setAttribute("role", "log");
      outputEl.setAttribute("aria-live", "polite");
      outputEl.setAttribute("aria-atomic", "false");

      const errorAlertEl = document.createElement("div");
      errorAlertEl.className = "sr-only";
      errorAlertEl.setAttribute("role", "alert");

      const debugPanel = document.createElement("div");
      debugPanel.className = "debug-panel hidden";
      debugPanel.setAttribute("role", "region");
      debugPanel.setAttribute("aria-label", "Depurador paso a paso");

      box.insertBefore(header, textareas[0]);
      box.appendChild(outputEl);
      box.appendChild(debugPanel);
      box.appendChild(errorAlertEl);

      const useVfs = box.dataset.vfs === "true";
      const getExecutionFiles = (entry) => {
        const base = useVfs && typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : null;
        if (!isMulti) return base;
        const files = { ...base };
        for (const editor of editors) {
          if (editor !== entry) files[editor.file] = editor.ta.value;
        }
        return files;
      };
      if (useVfs && typeof PyBook.renderVfsPanel === "function") {
        const vfsPanel = document.createElement("div");
        vfsPanel.className = "vfs-panel";
        box.appendChild(vfsPanel);
        PyBook.renderVfsPanel(vfsPanel);
      }

      const useUnittest = box.dataset.unittest === "true";
      const utPanel = useUnittest ? document.createElement("div") : null;
      if (utPanel) {
        utPanel.className = "unittest-panel hidden";
        box.appendChild(utPanel);
      }

      editors.forEach((ed, i) => {
        if (!ed.ta.getAttribute("aria-label") && !ed.ta.getAttribute("aria-labelledby")) {
          ed.ta.setAttribute("aria-label", `Editor de código del archivo ${ed.file}`);
        }
        ed.api = typeof setupHighlightedEditor === "function" ? setupHighlightedEditor(ed.ta) : { sync() {} };
        const wrap = ed.ta.closest(".code-editor-wrap");
        if (wrap && i !== activeIdx) wrap.classList.add("hidden");
      });

      if (isMulti) {
        header.querySelectorAll(".code-tab-btn").forEach((tabBtn) => {
          tabBtn.addEventListener(
            "click",
            () => {
              activeIdx = Number(tabBtn.dataset.tabIdx);
              header.querySelectorAll(".code-tab-btn").forEach((b, i) => {
                b.classList.toggle("is-active", i === activeIdx);
              });
              editors.forEach((ed, i) => {
                const wrap = ed.ta.closest(".code-editor-wrap");
                if (wrap) wrap.classList.toggle("hidden", i !== activeIdx);
                if (i === activeIdx) ed.api.sync();
              });
            },
            listenerOpts
          );
        });
      }

      const copyBtn = header.querySelector(".copy-btn");
      const resetBtn = header.querySelector(".reset-btn");
      const debugBtn = header.querySelector(".debug-btn");
      const runBtn = header.querySelector(".run-btn");

      if (debugBtn) {
        debugBtn.addEventListener(
          "click",
          async () => {
            if (typeof PyBook.runDebugTrace !== "function" || typeof PyBook.renderDebugPanel !== "function") return;
            debugBtn.disabled = true;
            debugBtn.textContent = "Trazando...";
            try {
              const editor = editors[activeIdx];
              const curCode = editor.ta.value;
              const res = await PyBook.runDebugTrace(curCode, { files: getExecutionFiles(editor) });
              PyBook.renderDebugPanel(debugPanel, curCode, res);
            } catch (err) {
              debugPanel.classList.remove("hidden");
              setSafeHtml(
                debugPanel,
                html`<div class="debug-empty" role="alert">Error al trazar: ${err?.message || String(err)}</div>`
              );
            } finally {
              debugBtn.disabled = false;
              debugBtn.textContent = "🔍 Paso a paso";
            }
          },
          listenerOpts
        );
      }

      copyBtn.addEventListener(
        "click",
        async () => {
          try {
            await navigator.clipboard.writeText(editors[activeIdx].ta.value);
            copyBtn.textContent = "Copiado";
            setTimeout(() => (copyBtn.textContent = "Copiar"), 1400);
          } catch {
            copyBtn.textContent = "Error";
          }
        },
        listenerOpts
      );

      resetBtn.addEventListener(
        "click",
        () => {
          editors.forEach((ed) => {
            ed.ta.value = ed.initial;
            ed.api.sync();
          });
          outputEl.classList.add("hidden");
          outputEl.textContent = "";
        },
        listenerOpts
      );

      runBtn.addEventListener(
        "click",
        async () => {
          runBtn.disabled = true;
          runBtn.setAttribute("aria-busy", "true");
          runBtn.textContent = "Ejecutando...";
          errorAlertEl.textContent = "";
          outputEl.classList.remove("hidden", "has-error");
          outputEl.textContent = "Preparando entorno Python...";

          try {
            const mainEd = editors.find((e) => e.isMain) || editors[0];
            const files = getExecutionFiles(mainEd);
            const res = await runWithInlineInput(mainEd.ta.value, outputEl, [], files, useVfs);
            if (res && !res.ok && res.output) {
              errorAlertEl.textContent = res.output;
            }
            if (utPanel && typeof PyBook.renderUnittestPanel === "function") {
              PyBook.renderUnittestPanel(utPanel, res?.rawOutput || res?.output || "");
            }
          } catch (err) {
            outputEl.classList.add("has-error");
            const msg = err.message || String(err);
            outputEl.textContent = msg;
            errorAlertEl.textContent = msg;
          } finally {
            runBtn.disabled = false;
            runBtn.removeAttribute("aria-busy");
            runBtn.textContent = "▶ Ejecutar";
          }
        },
        listenerOpts
      );
    });
  }

  PyBook.ensureInglesProgressAssets = () => Promise.all([
    loadInglesScript("ingles/js/storage.js"),
    loadInglesScript("ingles/js/eval.js"),
  ]);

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
      await loadInglesScript("ingles/js/lectura-glosas.js");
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

    clearWidgetTimers();
    initArticleDelegation(els.article);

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
        await loadInglesScript("ingles/js/listening-player.js");
      } else if (track === "speaking") {
        if (!document.getElementById("ingles-speaking-css")) {
          const link = document.createElement("link");
          link.id = "ingles-speaking-css";
          link.rel = "stylesheet";
          link.href = "ingles/css/speaking.css";
          document.head.appendChild(link);
        }
        await loadInglesScript("ingles/js/tts-voices.js");
        await loadInglesScript("ingles/js/speech-recognition.js");
        await loadInglesScript("ingles/js/speaking-score.js");
        await loadInglesScript("ingles/js/speaking-engine.js");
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


  function wireProjectReviewKit(article) {
    if (!article) return;
    const kit = article.querySelector(".project-review-kit");
    if (!kit) return;
    const pid = kit.dataset.projectId || "default";
    const st = PyBook.storage;
    const key = st?.KEYS?.PROJECT_CHECKS?.key || "pybook_project_checks_v1";
    const saved = st ? st.get(key, {}) : {};
    const projState = (saved && typeof saved === "object" && saved[pid]) ? saved[pid] : { checks: {}, tests: "" };

    const persist = () => {
      if (!st) return;
      const all = st.get(key, {}) || {};
      all[pid] = projState;
      st.set(key, all);
    };

    kit.querySelectorAll(".project-rubric-check").forEach((cb) => {
      const rKey = cb.dataset.rubric || "";
      cb.checked = Boolean(projState.checks && projState.checks[rKey]);
      cb.addEventListener("change", () => {
        projState.checks = projState.checks || {};
        projState.checks[rKey] = cb.checked;
        persist();
      });
    });

    const ta = kit.querySelector(".project-own-tests-input");
    const btn = kit.querySelector(".project-own-tests-btn");
    const status = kit.querySelector(".project-own-tests-status");
    if (ta && projState.tests) {
      ta.value = projState.tests;
    }
    if (btn && ta) {
      btn.addEventListener("click", () => {
        projState.tests = ta.value;
        persist();
        if (status) {
          const lines = ta.value.split(/\n/).filter((l) => l.trim().length > 0).length;
          status.textContent = lines >= 2
            ? `Guardado (${lines} líneas de pruebas propias). Ya puedes evaluar con el juez.`
            : "Guardado. Procura escribir al menos 2 aserciones.";
        }
      });
    }
  }

  async function renderChapter(chapterId) {
    const ctx = PyBook._ctx;
    if (!ctx) return;
    const { els, chapters, expandedNodes, html, setSafeHtml } = ctx;

    if (renderAbortController) {
      renderAbortController.abort();
    }
    renderAbortController = new AbortController();
    const signal = renderAbortController.signal;

    const myToken = ++ctx.activeRenderToken;
    clearWidgetTimers();
    delete document.body.dataset.level;
    if (document.body.dataset.lessonId === "ingles-certamenes") delete document.body.dataset.lessonId;
    const pop = document.getElementById("gloss-popover");
    if (pop) pop.classList.add("hidden");


    if (PyBook.certamen?.isRoute?.(chapterId)) {
      const isPrep = chapterId.startsWith("preparacion-certamen-");
      ctx.currentChapterId = chapterId;
      document.body.dataset.course = "python";
      delete document.body.dataset.lessonId;
      const routeTitle = isPrep ? "Preparación del certamen" : "Certamen del módulo";
      els.topbarTitle.textContent = routeTitle;
      document.title = `${routeTitle} — LibroInteractivo`;
      els.prevLink.classList.add("hidden");
      els.nextLink.classList.add("hidden");
      els.markCompleteBtn.hidden = true;
      els.article.textContent = isPrep ? "Cargando preparación…" : "Cargando certamen…";
      PyBook.nav.closeMobileSidebar();
      PyBook.nav.renderSidebar();
      PyBook.progress.updateProgressUI();
      try {
        await PyBook.certamen.renderRoute(chapterId, els.article, signal);
      } catch {
        if (!signal.aborted) els.article.textContent = "No se pudo abrir el certamen. Intenta recargar la página.";
      }
      if (!signal.aborted) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (chapterId === "glosario" || chapterId === "mi-progreso") {
      ctx.currentChapterId = chapterId;
      document.body.dataset.course = "python";
      const isGloss = chapterId === "glosario";
      if (els.headerBreadcrumb) {
        els.headerBreadcrumb.textContent = isGloss ? "Glosario contextual" : "Mi progreso";
      }
      document.title = (isGloss ? "Glosario contextual" : "Mi progreso") + " — LibroInteractivo";
      if (els.completeBtn) els.completeBtn.classList.add("hidden");
      if (els.prevBtn) els.prevBtn.disabled = true;
      if (els.nextBtn) els.nextBtn.disabled = true;
      if (isGloss && PyBook.glossary?.renderPage) {
        PyBook.glossary.renderPage(els.article);
      } else if (!isGloss && PyBook.competencies?.renderPage) {
        PyBook.competencies.renderPage(els.article);
      }
      PyBook.nav.closeMobileSidebar();
      PyBook.nav.renderSidebar();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (chapterId === "ingles-certamenes") {
      ctx.currentChapterId = chapterId;
      document.body.dataset.course = "ingles";
      document.body.dataset.lessonId = chapterId;
      expandedNodes.add("course-ingles");
      expandedNodes.add("ingles-track-examenes");
      els.topbarTitle.textContent = "Certámenes Cambridge";
      document.title = "Certámenes Cambridge — LibroInteractivo";
      els.prevLink.classList.add("hidden");
      els.nextLink.classList.add("hidden");
      els.markCompleteBtn.hidden = true;
      const frame = document.createElement("iframe");
      frame.className = "english-exam-frame";
      frame.title = "Práctica y simulacros de Inglés";
      frame.src = "ingles/examenes/index.html?embedded=1";
      els.article.replaceChildren(frame);
      PyBook.nav.closeMobileSidebar();
      PyBook.nav.renderSidebar();
      PyBook.progress.updateProgressUI();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (typeof chapterId === "string" && chapterId.startsWith("ingles-")) {
      await Promise.allSettled([
        PyBook.nav.ensureInglesManifest(),
        PyBook.nav.ensureListeningManifest(),
        PyBook.nav.ensureSpeakingManifest()
      ]);
      if (myToken !== ctx.activeRenderToken) return;
      const inglesLessons = ctx.inglesLessons || [];
      const inglesIdx = inglesLessons.findIndex((l) => l.id === chapterId);
      if (inglesIdx >= 0) {
        await renderInglesChapter(inglesLessons[inglesIdx], inglesLessons, inglesIdx, myToken);
        return;
      }
      const listeningLessons = ctx.listeningLessons || [];
      const listeningIdx = listeningLessons.findIndex((l) => l.id === chapterId);
      if (listeningIdx >= 0) {
        await renderInglesChapter(listeningLessons[listeningIdx], listeningLessons, listeningIdx, myToken);
        return;
      }
      const speakingLessons = ctx.speakingLessons || [];
      const speakingIdx = speakingLessons.findIndex((l) => l.id === chapterId);
      if (speakingIdx >= 0) {
        await renderInglesChapter(speakingLessons[speakingIdx], speakingLessons, speakingIdx, myToken);
        return;
      }
      ctx.currentChapterId = chapterId;
      els.topbarTitle.textContent = "Lección no encontrada";
      document.title = "Lección no encontrada — LibroInteractivo";
      els.prevLink.classList.add("hidden");
      els.nextLink.classList.add("hidden");
      els.markCompleteBtn.hidden = true;
      setSafeHtml(
        els.article,
        html`<section class="callout" role="alert">
          <div class="callout-title">Lección no encontrada</div>
          <p>No existe una lección de inglés para la ruta solicitada.</p>
          <p><a href="#portada">Volver al índice principal</a> · <a href="#ingles-diagnostico">Ir al diagnóstico de inglés</a></p>
        </section>`
      );
      PyBook.nav.closeMobileSidebar();
      PyBook.announce("Lección no encontrada");
      return;
    }
    delete document.body.dataset.lessonId;
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapterMeta = chapters[safeIdx];
    if (!chapterMeta) return;

    ctx.currentChapterId = chapterMeta.id;
    if (chapterMeta.id !== "portada") PyBook.storage.set("pybook_last_chapter_v1", chapterMeta.id);
    els.topbarTitle.textContent = chapterMeta.title;
    document.title = `${chapterMeta.title} — LibroInteractivo`;

    if (chapterMeta.moduleId && !expandedNodes.has(chapterMeta.moduleId)) {
      expandedNodes.add(chapterMeta.moduleId);
      const modGroup = els.nav.querySelector(`.nav-group[data-node-id="${chapterMeta.moduleId}"]`);
      if (modGroup) modGroup.classList.add("is-expanded");
    }

    els.nav.querySelectorAll(".nav-row[data-chapter-row]").forEach((row) => {
      const active = row.dataset.chapterRow === chapterMeta.id;
      row.classList.toggle("active", active);
      const link = row.querySelector("a.nav-label");
      if (link) {
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    });

    const prev = chapters[safeIdx - 1];
    const next = chapters[safeIdx + 1];

    if (prev) {
      els.prevLink.href = `#${prev.id}`;
      els.prevTitle.textContent = prev.title;
      els.prevLink.classList.remove("hidden");
    } else {
      els.prevLink.classList.add("hidden");
    }

    if (next) {
      els.nextLink.href = `#${next.id}`;
      els.nextTitle.textContent = next.title;
      els.nextLink.classList.remove("hidden");
    } else {
      els.nextLink.classList.add("hidden");
    }

    let chapter = chapterMeta.html
      ? chapterMeta
      : typeof PyBook.getChapterData === "function"
        ? PyBook.getChapterData(chapterMeta.id)
        : null;

    if (!chapter && typeof PyBook.ensureModule === "function") {
      clearWidgetTimers();
      PyBook.announce("Cargando módulo...");
      els.article.innerHTML =
        '<div class="module-loading" role="status" aria-live="polite"><span class="module-loading-spinner" aria-hidden="true"></span><span>Cargando módulo...</span></div>';
      try {
        await PyBook.ensureModule(chapterMeta.moduleId);
      } catch (err) {
        if (myToken !== ctx.activeRenderToken) return;
        initArticleDelegation(els.article);
        setSafeHtml(
          els.article,
          html`<div class="module-load-error" role="alert">
            <p>No se pudo cargar este módulo. Revisa tu conexión e inténtalo de nuevo.</p>
            <button type="button" class="module-retry-btn" data-retry-chapter="${chapterMeta.id}">Reintentar</button>
          </div>`
        );
        return;
      }
      if (myToken !== ctx.activeRenderToken) return;
      chapter = PyBook.getChapterData(chapterMeta.id);
    }

    if (!chapter) return;

    els.article.innerHTML = chapter.html;
    PyBook.certamen?.appendModuleLink(els.article, chapterMeta);
    els.article.querySelectorAll("h2").forEach((h2, i) => {
      if (!h2.id) h2.id = `sec-${chapter.id}-${i + 1}`;
    });

    clearWidgetTimers();
    enhanceCodeBlocks();
    enhancePredictBoxes();
    enhanceCodePlaygrounds(signal);
    if (typeof PyBook.enhanceExerciseJudges === "function") {
      PyBook.enhanceExerciseJudges();
    }
    if (
      chapter.id !== "portada" &&
      els.article.querySelector(".code-playground, .exercise-mount") &&
      typeof PyBook.ensurePyodide === "function"
    ) {
      PyBook.ensurePyodide().catch(() => {});
    }
    const widgetKeys = Array.isArray(chapterMeta.widgets) ? chapterMeta.widgets : [];
    if (widgetKeys.length && typeof PyBook.ensureWidgets === "function") {
      try {
        await PyBook.ensureWidgets(widgetKeys);
      } catch (err) {
        if (myToken !== ctx.activeRenderToken) return;
        initArticleDelegation(els.article);
        const warn = document.createElement("div");
        warn.className = "module-load-error";
        warn.setAttribute("role", "alert");
        setSafeHtml(
          warn,
          html`<p>No se pudieron cargar los widgets interactivos de esta lección.</p>
            <button type="button" class="module-retry-btn" data-retry-chapter="${chapterMeta.id}">Reintentar</button>`
        );
        els.article.prepend(warn);
      }
    }
    if (myToken !== ctx.activeRenderToken) return;
    if (PyBook.widgets && typeof PyBook.widgets.mount === "function") {
      PyBook.widgets.mount(widgetKeys);
    }
    if (typeof window.initEvalLeitnerWidget === "function") window.initEvalLeitnerWidget();
    if (typeof PyBook.initQuiz === "function") PyBook.initQuiz();
    PyBook.theme?.applyAdvancedCollapse?.(els.article);
    PyBook.glossary?.enhanceArticle?.(els.article);
    wireProjectReviewKit(els.article);
    PyBook.mexam?.enhanceExam?.(els.article, chapter.id);
    PyBook.progress.updateProgressUI();
    ensureLessonScrollProgress();
    PyBook.nav.closeMobileSidebar();
    const wasInitial = ctx.isInitialPageLoad;
    ctx.isInitialPageLoad = false;

    if (ctx.pendingSectionId) {
      const targetSec = ctx.pendingSectionId;
      ctx.pendingSectionId = null;
      PyBook.nav.scrollToSection(targetSec, { focusTarget: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!wasInitial) {
        const h1 = els.article.querySelector("h1");
        if (h1) {
          h1.setAttribute("tabindex", "-1");
          h1.focus({ preventScroll: true });
        }
        PyBook.announce(`Lección cargada: ${chapter.title}`);
      }
    }
    if (typeof PyBook.prefetchNext === "function") {
      PyBook.prefetchNext(chapter.id);
    }
  }

  PyBook.render = {
    enhancePredictBoxes,
    enhanceCodeBlocks,
    enhanceCodePlaygrounds,
    ensureInglesAssets,
    renderInglesChapter,
    renderChapter,
    initArticleDelegation
  };
})();
