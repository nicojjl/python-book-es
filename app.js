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

  const chapters = window.BOOK_CHAPTERS || [];
  const modules = window.BOOK_MODULES || [];
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_PROGRESS = "pybook_progress";
  const expandedNodes = new Set();
  let pendingSectionId = null;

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
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    progressBar: document.getElementById("progress-bar"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    exercisesCounter: document.getElementById("exercises-counter")
  };

  let currentChapterId = chapters[0]?.id || "portada";

  /* ========================================================================
     Temas
     ======================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function initTheme() {
    let saved = "paper";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "paper";
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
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
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify([...set]));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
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
      const totalEx = Object.keys(window.BOOK_EXERCISES || {}).length;
      const solvedSet = getSolvedSet();
      const solvedCount = Object.keys(window.BOOK_EXERCISES || {}).filter((id) =>
        solvedSet.has(id)
      ).length;
      els.exercisesCounter.textContent = `Ejercicios: ${solvedCount}/${totalEx}`;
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

    const pythonLogoSvg = `<svg class="nav-course-logo" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="currentColor" />
      <path fill="var(--bg)" d="M49.6 18c-13.5 0-12.7 5.9-12.7 5.9v6.1h12.9v2.1H31.8s-8.8-1-8.8 12.8c0 13.8 7.7 13.3 7.7 13.3h4.6v-6.4s-.2-7.7 7.6-7.7h13c0 0 7.3.1 7.3-7.1V25.2S64.5 18 49.6 18zm-7.2 4.2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z" />
      <path fill="var(--bg)" d="M50.4 82c13.5 0 12.7-5.9 12.7-5.9V70H50.2v-2.1h18s8.8 1 8.8-12.8c0-13.8-7.7-13.3-7.7-13.3h-4.6v6.4s.2 7.7-7.6 7.7h-13s-7.3-.1-7.3 7.1v11.8S35.5 82 50.4 82zm7.2-4.2a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z" />
    </svg>`;

    const tracksHtml = tracks
      .map((track) => {
        const trackExpanded = expandedNodes.has(track.id);
        const modsHtml = track.mods
          .map((mod) => {
            const modExpanded = expandedNodes.has(mod.id);
            const chaptersHtml = mod.chapters
              .map((ch) => {
                const headings = extractHeadings(ch.html, ch.id);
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
      try {
        localStorage.removeItem(STORAGE_PROGRESS);
      } catch {
        // Ignorar si el almacenamiento está restringido
      }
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
  function renderChapter(chapterId) {
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapter = chapters[safeIdx];
    if (!chapter) return;

    currentChapterId = chapter.id;
    els.article.innerHTML = chapter.html;
    els.article.querySelectorAll("h2").forEach((h2, i) => {
      if (!h2.id) h2.id = `sec-${chapter.id}-${i + 1}`;
    });
    els.topbarTitle.textContent = chapter.title;
    document.title = `${chapter.title} — Libro de Python`;

    if (chapter.moduleId && !expandedNodes.has(chapter.moduleId)) {
      expandedNodes.add(chapter.moduleId);
      const modGroup = els.nav.querySelector(`.nav-group[data-node-id="${chapter.moduleId}"]`);
      if (modGroup) modGroup.classList.add("is-expanded");
    }

    els.nav.querySelectorAll(".nav-row[data-chapter-row]").forEach((row) => {
      row.classList.toggle("active", row.dataset.chapterRow === chapter.id);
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

    clearWidgetTimers();
    enhanceCodeBlocks();
    enhanceCodePlaygrounds();
    enhanceExerciseJudges();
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
  }

  /* ========================================================================
     Búsqueda y Atajos de Teclado
     ======================================================================== */
  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }

  function initSearch() {
    els.searchToggle.addEventListener("click", () => {
      els.searchBar.classList.toggle("hidden");
      if (!els.searchBar.classList.contains("hidden")) {
        els.searchInput.focus();
      }
    });

    els.searchInput.addEventListener("input", () => {
      const q = els.searchInput.value.trim().toLowerCase();
      if (!q) {
        els.searchResults.innerHTML = "";
        return;
      }

      const matches = chapters
        .map((ch) => {
          const text = stripHtml(ch.html);
          const idx = text.toLowerCase().indexOf(q);
          const titleMatch = ch.title.toLowerCase().includes(q);
          if (!titleMatch && idx === -1) return null;

          const start = Math.max(0, idx - 40);
          const snippet =
            idx >= 0
              ? (start > 0 ? "..." : "") + text.slice(start, start + 120) + "..."
              : text.slice(0, 110) + "...";

          return { ch, snippet };
        })
        .filter(Boolean);

      els.searchResults.innerHTML = matches.length
        ? matches
            .map(
              ({ ch, snippet }) => `
            <a class="search-result-item" href="#${escapeHtml(ch.id)}">
              <div class="search-result-title">${escapeHtml(ch.title)}</div>
              <div class="search-result-snippet">${escapeHtml(snippet)}</div>
            </a>
          `
            )
            .join("")
        : `<div class="search-result-snippet">Sin resultados para "${escapeHtml(q)}".</div>`;
    });

    els.searchResults.addEventListener("click", (e) => {
      if (e.target.closest(".search-result-item")) {
        els.searchBar.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        els.searchBar.classList.add("hidden");
        els.themeMenu.classList.add("hidden");
        const pomoMenu = document.getElementById("pomodoro-menu");
        if (pomoMenu) pomoMenu.classList.add("hidden");
        if (document.activeElement === els.searchInput) {
          els.searchInput.blur();
        }
        return;
      }

      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "/" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        els.searchBar.classList.remove("hidden");
        els.searchInput.focus();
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
  function init() {
    initTheme();
    if (typeof PyBook.initPomodoro === "function") PyBook.initPomodoro();
    renderSidebar();
    initSidebarControls();
    initSearch();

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

  init();
})();
