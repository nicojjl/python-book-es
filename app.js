(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const {
    escapeHtml,
    highlightPython,
    setupHighlightedEditor,
    runPythonCode,
    runWithInlineInput,
    enhanceExerciseJudges,
    clearAllJudgeStorage,
    getSolvedSet,
    clearWidgetTimers,
    initMod0Widgets,
    initMod1FlowWidget,
    initMod1VarsWidget,
    initMod1StringLab,
    initMod1DivLab,
    initMod1IeeeLab,
    initMod1CommentsToggle,
    initMod2Widgets,
    initMod2SortStepper,
    initMod3Widgets,
    initMod4Widgets,
    initMod5Widgets,
    initMod6Widgets,
    initMod7Widgets,
    initMod8Widgets,
    initMod9Widgets,
    initMod10Widgets,
    initMod11Widgets,
    initMod12Widgets,
    initMod13Widgets,
    initMod14Widgets,
    initMod15Widgets,
    initMod16Widgets,
    initMod17Widgets,
    initMod18Widgets,
    initQuiz,
    initPomodoro
  } = PyBook;

  const manifest = window.BOOK_MANIFEST || null;
  const chapters = window.BOOK_CHAPTERS || (manifest ? manifest.chapters : []);
  const modules = window.BOOK_MODULES || (manifest
    ? manifest.modules.map((m) => ({
        id: m.id,
        title: m.title,
        chapters: chapters.filter((c) => c.moduleId === m.id)
      }))
    : []);
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_PROGRESS = "pybook_progress";
  const expandedNodes = new Set();
  let pendingSectionId = null;
  let activeRenderToken = 0;
  let backupCtrl = null;

  const els = {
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
    searchToggle: document.getElementById("search-toggle"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    progressBar: document.getElementById("progress-bar"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    exercisesCounter: document.getElementById("exercises-counter"),
    offlineStatus: document.getElementById("offline-status"),
    offlineDownloadBtn: document.getElementById("offline-download-btn")
  };

  let currentChapterId = chapters[0]?.id || "portada";

  /* ========================================================================
     Temas
     ======================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    PyBook.storage.set(STORAGE_THEME, theme);
  }

  function initTheme() {
    const saved = PyBook.storage.get(STORAGE_THEME, "paper") || "paper";
    applyTheme(saved);

    els.themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      els.themeMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeValue);
        els.themeMenu.classList.add("hidden");
      });
    });

    document.addEventListener("click", () => {
      els.themeMenu.classList.add("hidden");
    });
  }

  /* ========================================================================
     Progreso Global y Sidebar SVG
     ======================================================================== */
  function getCompletedSet() {
    const arr = PyBook.storage.get(STORAGE_PROGRESS, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function saveCompletedSet(set) {
    PyBook.storage.set(STORAGE_PROGRESS, [...set]);
  }

  function buildStatusIcon(ratio) {
    if (ratio >= 1) {
      return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    if (ratio > 0) {
      const c = 37.7;
      const offset = (c * (1 - ratio)).toFixed(2);
      return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="var(--sidebar-muted)" stroke-width="1.5" opacity="0.28"/><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90 8 8)"/></svg>`;
    }
    return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.32"/></svg>`;
  }

  function updateProgressUI() {
    const completed = getCompletedSet();
    const total = chapters.length || 1;
    const count = chapters.filter((c) => completed.has(c.id)).length;
    const pct = Math.round((count / total) * 100);

    els.progressSummary.textContent = `${pct}% (${count}/${total})`;
    els.progressBar.style.width = `${pct}%`;

    const isDone = completed.has(currentChapterId);
    els.markCompleteBtn.classList.toggle("completed", isDone);
    els.markCompleteBtn.textContent = isDone
      ? "✓ Completado"
      : "✓ Marcar como completado";

    modules.forEach((mod) => {
      const modCount = mod.chapters.filter((c) => completed.has(c.id)).length;
      const modRatio = mod.chapters.length ? modCount / mod.chapters.length : 0;
      const modIcon = els.nav.querySelector(`.nav-status-icon[data-module-status="${mod.id}"]`);
      if (modIcon) {
        modIcon.classList.toggle("is-done", modRatio >= 1);
        modIcon.classList.toggle("is-partial", modRatio > 0 && modRatio < 1);
        modIcon.innerHTML = buildStatusIcon(modRatio);
      }
    });

    chapters.forEach((ch) => {
      const ratio = completed.has(ch.id) ? 1 : 0;
      const chIcon = els.nav.querySelector(`.nav-status-icon[data-chapter-status="${ch.id}"]`);
      if (chIcon) {
        chIcon.classList.toggle("is-done", ratio >= 1);
        chIcon.innerHTML = buildStatusIcon(ratio);
      }
    });

    if (els.exercisesCounter) {
      const allExIds = manifest?.exerciseIds || Object.keys(window.BOOK_EXERCISES || {});
      const totalEx = allExIds.length;
      const solvedSet = getSolvedSet();
      const solvedCount = allExIds.filter((id) => solvedSet.has(id)).length;
      els.exercisesCounter.textContent = `Ejercicios: ${solvedCount}/${totalEx}`;
      if (backupCtrl) {
        backupCtrl.checkAndShowPrompt(solvedCount, count);
      }
    }
  }

  PyBook.getCompletedSet = getCompletedSet;
  PyBook.updateProgressUI = updateProgressUI;

  /* ========================================================================
     Sidebar Colapsable Multinivel
     ======================================================================== */
  function extractHeadings(html, chapterId) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return Array.from(tmp.querySelectorAll("h2")).map((h2, idx) => ({
      id: h2.id || `sec-${chapterId}-${idx + 1}`,
      text: (h2.textContent || "").trim()
    }));
  }

  function renderSidebar() {
    const activeChapter = chapters.find((c) => c.id === currentChapterId) || chapters[0];
    if (activeChapter?.moduleId) {
      expandedNodes.add(activeChapter.moduleId);
    }

    const isIntermediateMod = (modId) => ["mod-11", "mod-12", "mod-13", "mod-14"].includes(modId);
    const isProMod = (modId) => ["mod-15", "mod-16", "mod-17", "mod-18"].includes(modId);
    const isSpecialtyRoute = (modId) => ["mdb", "mauto", "mweb", "mdatos"].includes(modId);
    const isPortafolioMod = (modId) => modId === "mportafolio";
    const isEvalMod = (modId) => ["mdiag", "mexam"].includes(modId);
    const activeTrack = isEvalMod(activeChapter?.moduleId)
      ? "track-evaluacion"
      : isPortafolioMod(activeChapter?.moduleId)
        ? "track-portafolio"
        : isSpecialtyRoute(activeChapter?.moduleId)
          ? "track-rutas"
          : isProMod(activeChapter?.moduleId)
            ? "track-profesional"
            : isIntermediateMod(activeChapter?.moduleId)
              ? "track-intermedio"
              : "track-basico";
    expandedNodes.add(activeTrack);

    const tracks = [
      {
        id: "track-basico",
        title: "📁 Python - Básico",
        mods: modules.filter((m) => !isIntermediateMod(m.id) && !isProMod(m.id) && !isSpecialtyRoute(m.id) && !isPortafolioMod(m.id) && !isEvalMod(m.id))
      },
      {
        id: "track-intermedio",
        title: "📁 Python - Intermedio",
        mods: modules.filter((m) => isIntermediateMod(m.id))
      },
      {
        id: "track-profesional",
        title: "📁 Python - Profesional y Experto",
        mods: modules.filter((m) => isProMod(m.id))
      },
      {
        id: "track-rutas",
        title: "📁 Rutas de Especialización",
        mods: modules.filter((m) => isSpecialtyRoute(m.id))
      },
      {
        id: "track-portafolio",
        title: "📁 Proyecto Final de Portafolio",
        mods: modules.filter((m) => isPortafolioMod(m.id))
      },
      {
        id: "track-evaluacion",
        title: "📁 Evaluación, Diagnóstico y Repaso",
        mods: modules.filter((m) => isEvalMod(m.id))
      }
    ].filter((t) => t.mods.length > 0);

    const pythonLogoSvg = `<img src="assets/python-logo.png?v=5e2" class="nav-course-logo" alt="" />`;

    const tracksHtml = tracks
      .map((track) => {
        const trackExpanded = expandedNodes.has(track.id);
        const modsHtml = track.mods
          .map((mod) => {
            const modExpanded = expandedNodes.has(mod.id);
            const chaptersHtml = mod.chapters
              .map((ch) => {
                const headings = Array.isArray(ch.headings) ? ch.headings : extractHeadings(ch.html || "", ch.id);
                const hasChildren = headings.length > 0;
                const chExpanded = expandedNodes.has(ch.id);
                const subHtml = hasChildren
                  ? `<div class="nav-children">${headings
                      .map(
                        (h) =>
                          `<a href="#${escapeHtml(ch.id)}" class="nav-sub-link" data-chapter-id="${escapeHtml(ch.id)}" data-section-id="${escapeHtml(h.id)}">${escapeHtml(h.text)}</a>`
                      )
                      .join("")}</div>`
                  : "";

                return `
                  <div class="nav-group ${chExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(ch.id)}">
                    <div class="nav-row ${ch.id === currentChapterId ? "active" : ""}" data-chapter-row="${escapeHtml(ch.id)}">
                      ${
                        hasChildren
                          ? `<button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar lección">▸</button>`
                          : `<span class="nav-caret-spacer" aria-hidden="true"></span>`
                      }
                      <a href="#${escapeHtml(ch.id)}" class="nav-label" data-id="${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a>
                      <span class="nav-status-icon" data-chapter-status="${escapeHtml(ch.id)}" aria-hidden="true"></span>
                    </div>
                    ${subHtml}
                  </div>
                `;
              })
              .join("");

            const extraTag = isSpecialtyRoute(mod.id)
              ? `<span class="nav-extra-badge">Ruta opcional</span>`
              : mod.id === "mod-18"
                ? `<span class="nav-extra-badge">Extra / Experto</span>`
              : isProMod(mod.id)
                ? `<span class="nav-extra-badge">Extra / Profesional</span>`
                : isIntermediateMod(mod.id)
                  ? `<span class="nav-extra-badge">Extra / Intermedio</span>`
                  : "";

            return `
              <div class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(mod.id)}">
                <div class="nav-row is-module">
                  <button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar módulo">▸</button>
                  <button type="button" class="nav-module-btn">${escapeHtml(mod.title)} ${extraTag}</button>
                  <span class="nav-status-icon" data-module-status="${escapeHtml(mod.id)}" aria-hidden="true"></span>
                </div>
                <div class="nav-children">
                  ${chaptersHtml}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="nav-group ${trackExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(track.id)}">
            <div class="nav-row is-module nav-track-row">
              <button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar bloque">▸</button>
              <button type="button" class="nav-module-btn">${escapeHtml(track.title)}</button>
            </div>
            <div class="nav-children">
              ${modsHtml}
            </div>
          </div>
        `;
      })
      .join("");

    const courseExpanded = expandedNodes.has("course-python");
    els.nav.innerHTML = `
      <div class="nav-group ${courseExpanded ? "is-expanded" : ""}" data-node-id="course-python">
        <div class="nav-row is-module nav-track-row nav-course-root">
          <button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar curso Python">▸</button>
          <button type="button" class="nav-module-btn nav-course-btn">${pythonLogoSvg}<span>Python</span></button>
        </div>
        <div class="nav-children">
          ${tracksHtml}
        </div>
      </div>
    `;
  }

  function closeMobileSidebar() {
    document.body.classList.remove("sidebar-open-mobile");
    els.sidebarOverlay.classList.add("hidden");
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function initSidebarControls() {
    els.nav.addEventListener("click", (e) => {
      const caret = e.target.closest(".nav-toggle-caret");
      const modBtn = e.target.closest(".nav-module-btn");
      if (caret || modBtn) {
        e.preventDefault();
        const group = (caret || modBtn).closest(".nav-group");
        const nodeId = group?.dataset.nodeId;
        if (nodeId) {
          if (expandedNodes.has(nodeId)) {
            expandedNodes.delete(nodeId);
            group.classList.remove("is-expanded");
          } else {
            expandedNodes.add(nodeId);
            group.classList.add("is-expanded");
          }
        }
        return;
      }

      const subLink = e.target.closest(".nav-sub-link");
      if (subLink) {
        e.preventDefault();
        const chId = subLink.dataset.chapterId;
        const secId = subLink.dataset.sectionId;
        if (chId === currentChapterId) {
          scrollToSection(secId);
          closeMobileSidebar();
        } else {
          pendingSectionId = secId;
          window.location.hash = `#${chId}`;
        }
      }
    });

    els.sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        const opening = !document.body.classList.contains("sidebar-open-mobile");
        document.body.classList.toggle("sidebar-open-mobile", opening);
        els.sidebarOverlay.classList.toggle("hidden", !opening);
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });

    els.sidebarClose.addEventListener("click", closeMobileSidebar);
    els.sidebarOverlay.addEventListener("click", closeMobileSidebar);

    els.resetProgressBtn.addEventListener("click", () => {
      PyBook.storage.clearGroups(["progress", "drafts", "hints", "vfs"]);
      clearAllJudgeStorage();
      renderChapter(currentChapterId);
    });
  }

  /* ========================================================================
     Bloques de Código y Playgrounds de Teoría
     ======================================================================== */
  function enhanceCodeBlocks() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const header = block.querySelector(".code-block-header");
      const codeEl = block.querySelector("pre code");
      if (!codeEl) return;
      const firstLabel = header?.querySelector("span")?.textContent.trim() || "";
      if (firstLabel.endsWith(".py")) {
        codeEl.innerHTML = highlightPython(codeEl.textContent);
      }
    });
  }

  function enhanceCodePlaygrounds() {
    document.querySelectorAll(".code-playground").forEach((box) => {
      if (box.closest(".exercise-judge, .exercise-mount")) return;
      const textareas = Array.from(box.querySelectorAll(".code-editor"));
      if (!textareas.length) return;

      const isMulti = textareas.length > 1;
      const editors = textareas.map((ta, i) => ({
        ta,
        file: ta.dataset.file || box.dataset.filename || `archivo_${i + 1}.py`,
        initial: ta.value,
        isMain: ta.dataset.main === "true" || (!isMulti && i === 0) || (isMulti && (ta.dataset.file === "main.py" || i === textareas.length - 1)),
        api: null
      }));
      let activeIdx = editors.findIndex((e) => e.isMain);
      if (activeIdx < 0) activeIdx = 0;

      const header = document.createElement("div");
      header.className = "code-header";
      header.innerHTML = `
        ${
          isMulti
            ? `<div class="code-tabs">${editors
                .map(
                  (ed, i) =>
                    `<button type="button" class="code-tab-btn ${i === activeIdx ? "is-active" : ""}" data-tab-idx="${i}">${escapeHtml(ed.file)}</button>`
                )
                .join("")}</div>`
            : `<span class="code-filename">${escapeHtml(editors[0].file)}</span>`
        }
        <div class="code-actions">
          <button type="button" class="code-btn copy-btn">Copiar</button>
          <button type="button" class="code-btn reset-btn">Restablecer</button>
          <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
        </div>
      `;

      const outputEl = document.createElement("pre");
      outputEl.className = "code-output hidden";

      box.insertBefore(header, textareas[0]);
      box.appendChild(outputEl);

      const useVfs = box.dataset.vfs === "true";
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
        ed.api = setupHighlightedEditor(ed.ta);
        const wrap = ed.ta.closest(".code-editor-wrap");
        if (wrap && i !== activeIdx) wrap.classList.add("hidden");
      });

      if (isMulti) {
        header.querySelectorAll(".code-tab-btn").forEach((tabBtn) => {
          tabBtn.addEventListener("click", () => {
            activeIdx = Number(tabBtn.dataset.tabIdx);
            header.querySelectorAll(".code-tab-btn").forEach((b, i) => {
              b.classList.toggle("is-active", i === activeIdx);
            });
            editors.forEach((ed, i) => {
              const wrap = ed.ta.closest(".code-editor-wrap");
              if (wrap) wrap.classList.toggle("hidden", i !== activeIdx);
              if (i === activeIdx) ed.api.sync();
            });
          });
        });
      }

      const copyBtn = header.querySelector(".copy-btn");
      const resetBtn = header.querySelector(".reset-btn");
      const runBtn = header.querySelector(".run-btn");

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(editors[activeIdx].ta.value);
          copyBtn.textContent = "Copiado";
          setTimeout(() => (copyBtn.textContent = "Copiar"), 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });

      resetBtn.addEventListener("click", () => {
        editors.forEach((ed) => {
          ed.ta.value = ed.initial;
          ed.api.sync();
        });
        outputEl.classList.add("hidden");
        outputEl.textContent = "";
      });

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Ejecutando...";
        outputEl.classList.remove("hidden", "has-error");
        outputEl.textContent = "Preparando entorno Python...";

        try {
          const mainEd = editors.find((e) => e.isMain) || editors[0];
          const baseVfs = useVfs && typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : null;
          const files = isMulti
            ? editors.reduce(
                (acc, ed) => {
                  if (ed !== mainEd) acc[ed.file] = ed.ta.value;
                  return acc;
                },
                baseVfs ? { ...baseVfs } : {}
              )
            : baseVfs;
          const res = await runWithInlineInput(mainEd.ta.value, outputEl, [], files, useVfs);
          if (utPanel && typeof PyBook.renderUnittestPanel === "function") {
            PyBook.renderUnittestPanel(utPanel, res?.rawOutput || res?.output || "");
          }
        } catch (err) {
          outputEl.classList.add("has-error");
          outputEl.textContent = err.message || String(err);
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = "▶ Ejecutar";
        }
      });
    });
  }

  /* ========================================================================
     Renderizado de Capítulo
     ======================================================================== */
  async function renderChapter(chapterId) {
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapterMeta = chapters[safeIdx];
    if (!chapterMeta) return;

    const myToken = ++activeRenderToken;
    currentChapterId = chapterMeta.id;
    els.topbarTitle.textContent = chapterMeta.title;
    document.title = `${chapterMeta.title} — Libro de Python`;

    if (chapterMeta.moduleId && !expandedNodes.has(chapterMeta.moduleId)) {
      expandedNodes.add(chapterMeta.moduleId);
      const modGroup = els.nav.querySelector(`.nav-group[data-node-id="${chapterMeta.moduleId}"]`);
      if (modGroup) modGroup.classList.add("is-expanded");
    }

    els.nav.querySelectorAll(".nav-row[data-chapter-row]").forEach((row) => {
      row.classList.toggle("active", row.dataset.chapterRow === chapterMeta.id);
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
      : (typeof PyBook.getChapterData === "function" ? PyBook.getChapterData(chapterMeta.id) : null);

    if (!chapter && typeof PyBook.ensureModule === "function") {
      clearWidgetTimers();
      els.article.innerHTML = '<div class="module-loading" role="status" aria-live="polite"><span class="module-loading-spinner" aria-hidden="true"></span><span>Cargando módulo...</span></div>';
      try {
        await PyBook.ensureModule(chapterMeta.moduleId);
      } catch (err) {
        if (myToken !== activeRenderToken) return;
        els.article.innerHTML = `<div class="module-load-error" role="alert"><p>No se pudo cargar este módulo. Revisa tu conexión e inténtalo de nuevo.</p><button type="button" class="module-retry-btn">Reintentar</button></div>`;
        const retryBtn = els.article.querySelector(".module-retry-btn");
        if (retryBtn) retryBtn.addEventListener("click", () => renderChapter(chapterMeta.id));
        return;
      }
      if (myToken !== activeRenderToken) return;
      chapter = PyBook.getChapterData(chapterMeta.id);
    }

    if (!chapter) return;

    els.article.innerHTML = chapter.html;
    els.article.querySelectorAll("h2").forEach((h2, i) => {
      if (!h2.id) h2.id = `sec-${chapter.id}-${i + 1}`;
    });

    clearWidgetTimers();
    enhanceCodeBlocks();
    enhanceCodePlaygrounds();
    enhanceExerciseJudges();
    if (
      chapter.id !== "portada" &&
      els.article.querySelector(".code-playground, .exercise-mount") &&
      typeof PyBook.ensurePyodide === "function"
    ) {
      PyBook.ensurePyodide().catch(() => {});
    }
    if (typeof initMod0Widgets === "function") initMod0Widgets();
    initMod1FlowWidget();
    initMod1VarsWidget();
    initMod1StringLab();
    initMod1DivLab();
    if (typeof initMod1IeeeLab === "function") initMod1IeeeLab();
    if (typeof initMod1CommentsToggle === "function") initMod1CommentsToggle();
    initMod2Widgets();
    initMod2SortStepper();
    initMod3Widgets();
    initMod4Widgets();
    initMod5Widgets();
    initMod6Widgets();
    initMod7Widgets();
    initMod8Widgets();
    initMod9Widgets();
    initMod10Widgets();
    if (typeof initMod11Widgets === "function") initMod11Widgets();
    if (typeof initMod12Widgets === "function") initMod12Widgets();
    if (typeof initEvalLeitnerWidget === "function") initEvalLeitnerWidget();
    if (typeof initMod13Widgets === "function") initMod13Widgets();
    if (typeof initMod14Widgets === "function") initMod14Widgets();
    if (typeof initMod15Widgets === "function") initMod15Widgets();
    if (typeof initMod16Widgets === "function") initMod16Widgets();
    if (typeof initMod17Widgets === "function") initMod17Widgets();
    if (typeof initMod18Widgets === "function") initMod18Widgets();
    initQuiz();
    updateProgressUI();
    closeMobileSidebar();
    if (pendingSectionId) {
      const targetSec = pendingSectionId;
      pendingSectionId = null;
      scrollToSection(targetSec);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (typeof PyBook.prefetchNext === "function") {
      PyBook.prefetchNext(chapter.id);
    }
  }

  /* ========================================================================
     Búsqueda y Atajos de Teclado
     ======================================================================== */
  function normalizeSearchText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function findNormalizedRange(text, normQuery) {
    if (!normQuery) return null;
    const chars = Array.from(String(text || ""));
    let norm = "";
    const origStarts = [];
    const origEnds = [];
    let offset = 0;
    for (const ch of chars) {
      const nextOffset = offset + ch.length;
      const n = ch
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
      for (let k = 0; k < n.length; k++) {
        norm += n[k];
        origStarts.push(offset);
        origEnds.push(nextOffset);
      }
      offset = nextOffset;
    }
    const idx = norm.indexOf(normQuery);
    if (idx < 0) return null;
    return {
      start: origStarts[idx],
      end: origEnds[idx + normQuery.length - 1]
    };
  }

  function highlightMatch(text, normQuery) {
    const raw = String(text || "");
    const range = findNormalizedRange(raw, normQuery);
    if (!range) return escapeHtml(raw);
    const before = raw.slice(0, range.start);
    const hit = raw.slice(range.start, range.end);
    const after = raw.slice(range.end);
    return `${escapeHtml(before)}<mark>${escapeHtml(hit)}</mark>${escapeHtml(after)}`;
  }

  function initSearch() {
    let searchIndex = null;
    let searchIndexPromise = null;
    let debounceTimer = null;
    let activeResultIdx = -1;

    function ensureSearchIndex() {
      if (searchIndex) return Promise.resolve(searchIndex);
      if (searchIndexPromise) return searchIndexPromise;
      const hash = manifest?.assetHashes?.["data/search-index.json"];
      const url = hash ? `data/search-index.json?v=${encodeURIComponent(hash)}` : "data/search-index.json";
      searchIndexPromise = fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((items) => {
          searchIndex = (Array.isArray(items) ? items : []).map((item) => ({
            ...item,
            normTitle: normalizeSearchText(item.title),
            normText: normalizeSearchText(item.text)
          }));
          return searchIndex;
        })
        .catch((err) => {
          searchIndexPromise = null;
          throw err;
        });
      return searchIndexPromise;
    }

    function setActiveResult(nextIdx) {
      const items = Array.from(els.searchResults.querySelectorAll(".search-result-item"));
      if (!items.length) {
        activeResultIdx = -1;
        return;
      }
      const clamped = ((nextIdx % items.length) + items.length) % items.length;
      activeResultIdx = clamped;
      items.forEach((el, i) => {
        const isSel = i === clamped;
        el.classList.toggle("is-active", isSel);
        el.setAttribute("aria-selected", isSel ? "true" : "false");
        if (isSel) el.scrollIntoView({ block: "nearest" });
      });
    }

    function runSearchQuery() {
      const rawQuery = els.searchInput.value.trim();
      const q = normalizeSearchText(rawQuery);
      activeResultIdx = -1;

      if (!q) {
        if (els.searchStatus) els.searchStatus.textContent = "";
        els.searchResults.innerHTML = "";
        return;
      }

      if (!searchIndex) {
        if (els.searchStatus) els.searchStatus.textContent = "Preparando búsqueda...";
        els.searchResults.innerHTML = "";
        ensureSearchIndex()
          .then(() => runSearchQuery())
          .catch(() => {
            if (els.searchStatus) {
              els.searchStatus.textContent = "No se pudo cargar el índice de búsqueda.";
            }
          });
        return;
      }

      const titleMatches = [];
      const bodyMatches = [];

      for (const item of searchIndex) {
        const titleHit = item.normTitle.includes(q);
        const bodyRange = findNormalizedRange(item.text, q);
        if (!titleHit && !bodyRange) continue;

        let snippet = "";
        if (bodyRange) {
          const start = Math.max(0, bodyRange.start - 45);
          const end = Math.min(item.text.length, bodyRange.end + 85);
          snippet =
            (start > 0 ? "..." : "") +
            item.text.slice(start, end) +
            (end < item.text.length ? "..." : "");
        } else {
          snippet = item.text.slice(0, 115) + (item.text.length > 115 ? "..." : "");
        }

        const entry = { item, snippet };
        if (titleHit) titleMatches.push(entry);
        else bodyMatches.push(entry);
      }

      const matches = [...titleMatches, ...bodyMatches].slice(0, 20);
      const totalFound = titleMatches.length + bodyMatches.length;

      if (els.searchStatus) {
        if (totalFound === 0) {
          els.searchStatus.textContent = `Sin resultados para "${rawQuery}".`;
        } else if (totalFound > matches.length) {
          els.searchStatus.textContent = `${totalFound} resultados (mostrando los primeros ${matches.length})`;
        } else {
          els.searchStatus.textContent = `${totalFound} ${totalFound === 1 ? "resultado" : "resultados"}`;
        }
      }

      els.searchResults.innerHTML = matches.length
        ? matches
            .map(
              ({ item, snippet }) => `
            <a class="search-result-item" role="option" aria-selected="false" href="#${escapeHtml(item.id)}">
              <div class="search-result-title">${highlightMatch(item.title, q)}</div>
              <div class="search-result-snippet">${highlightMatch(snippet, q)}</div>
            </a>
          `
            )
            .join("")
        : `<div class="search-result-snippet">Sin resultados para "${escapeHtml(rawQuery)}".</div>`;
    }

    function openSearchBar() {
      els.searchBar.classList.remove("hidden");
      els.searchInput.focus();
      if (!searchIndex) {
        if (els.searchStatus && !els.searchInput.value.trim()) {
          els.searchStatus.textContent = "Preparando búsqueda...";
        }
        ensureSearchIndex()
          .then(() => {
            if (els.searchInput.value.trim()) {
              runSearchQuery();
            } else if (els.searchStatus) {
              els.searchStatus.textContent = "";
            }
          })
          .catch(() => {
            if (els.searchStatus) {
              els.searchStatus.textContent = "No se pudo cargar el índice de búsqueda.";
            }
          });
      }
    }

    function closeSearchBar({ returnFocus = false } = {}) {
      els.searchBar.classList.add("hidden");
      activeResultIdx = -1;
      if (returnFocus) {
        els.searchToggle.focus();
      } else if (document.activeElement === els.searchInput) {
        els.searchInput.blur();
      }
    }

    els.searchToggle.addEventListener("click", () => {
      if (els.searchBar.classList.contains("hidden")) {
        openSearchBar();
      } else {
        closeSearchBar({ returnFocus: true });
      }
    });

    els.searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(runSearchQuery, 150);
    });

    els.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveResult(activeResultIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveResult(activeResultIdx < 0 ? -1 : activeResultIdx - 1);
      } else if (e.key === "Enter" && activeResultIdx >= 0) {
        const items = els.searchResults.querySelectorAll(".search-result-item");
        const target = items[activeResultIdx];
        if (target) {
          e.preventDefault();
          const href = target.getAttribute("href");
          closeSearchBar({ returnFocus: false });
          if (href) window.location.hash = href;
        }
      }
    });

    els.searchResults.addEventListener("click", (e) => {
      if (e.target.closest(".search-result-item")) {
        closeSearchBar({ returnFocus: false });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const wasSearchOpen = !els.searchBar.classList.contains("hidden");
        if (wasSearchOpen) {
          closeSearchBar({ returnFocus: true });
        }
        els.themeMenu.classList.add("hidden");
        const pomoMenu = document.getElementById("pomodoro-menu");
        if (pomoMenu) pomoMenu.classList.add("hidden");
        return;
      }

      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "/" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        openSearchBar();
      } else if (e.key === "ArrowLeft" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx > 0) {
          window.location.hash = `#${chapters[idx - 1].id}`;
        }
      } else if (e.key === "ArrowRight" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx >= 0 && idx < chapters.length - 1) {
          window.location.hash = `#${chapters[idx + 1].id}`;
        }
      }
    });
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */

  function showSwUpdateBanner(reg) {
    if (document.getElementById("sw-update-toast")) return;
    const toast = document.createElement("div");
    toast.id = "sw-update-toast";
    toast.className = "backup-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `
      <span class="backup-toast-msg">Hay una versión nueva del libro</span>
      <div class="backup-toast-actions">
        <button type="button" class="backup-export-btn">Actualizar</button>
      </div>
    `;
    toast.querySelector(".backup-export-btn").addEventListener("click", () => {
      if (reg.waiting) {
        reg.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      toast.remove();
    });
    document.body.appendChild(toast);
  }

  function initServiceWorker() {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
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
          showSwUpdateBanner(reg);
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              showSwUpdateBanner(reg);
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

  function init() {
    initTheme();
    if (PyBook.backup && typeof PyBook.backup.createUiController === "function") {
      backupCtrl = PyBook.backup.createUiController();
      if (backupCtrl) backupCtrl.renderUnavailableBanner();
    }
    if (typeof PyBook.initPomodoro === "function") PyBook.initPomodoro();
    renderSidebar();
    initSidebarControls();
    initSearch();
    initServiceWorker();

    els.markCompleteBtn.addEventListener("click", () => {
      const completed = getCompletedSet();
      if (completed.has(currentChapterId)) {
        completed.delete(currentChapterId);
      } else {
        completed.add(currentChapterId);
      }
      saveCompletedSet(completed);
      updateProgressUI();
    });

    const handleHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      renderChapter(hashId || chapters[0]?.id);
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
