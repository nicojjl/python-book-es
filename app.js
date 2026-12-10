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
    clearWidgetTimers: clearPythonWidgetTimers,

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
  const STORAGE_FOV = "pybook_reading_fov_v1";
  const STORAGE_PROGRESS = "pybook_progress";
  const expandedNodes = new Set();
  let pendingSectionId = null;
  let activeRenderToken = 0;
  let backupCtrl = null;
  let isInitialPageLoad = true;

  function announce(text) {
    if (!els.announcer || !text) return;
    els.announcer.textContent = "";
    setTimeout(() => {
      if (els.announcer) els.announcer.textContent = text;
    }, 30);
  }

  const els = {
    sidebar: document.getElementById("sidebar"),
    main: document.getElementById("contenido") || document.getElementById("main-content"),
    announcer: document.getElementById("a11y-announcer"),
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
    fovToggle: document.getElementById("fov-toggle"),
    fovMenu: document.getElementById("fov-menu"),
    fovSlider: document.getElementById("fov-slider"),
    fovValue: document.getElementById("fov-value"),
    fovPill: document.getElementById("fov-pill"),
    searchToggle: document.getElementById("search-toggle"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    inglesProgressSummary: document.getElementById("ingles-progress-summary"),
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
    window.ReadBook?.storage?.setTheme?.(theme);
    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.themeValue === theme ? "true" : "false");
    });
  }

  function closeThemeMenu({ returnFocus = false } = {}) {
    els.themeMenu.classList.add("hidden");
    els.themeToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) els.themeToggle.focus();
  }

  function initTheme() {
    const saved = PyBook.storage.get(STORAGE_THEME, null) || window.ReadBook?.storage?.getTheme?.() || "paper";
    applyTheme(saved);

    const options = Array.from(document.querySelectorAll(".theme-option"));

    els.themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = els.themeMenu.classList.contains("hidden");
      els.themeMenu.classList.toggle("hidden", !opening);
      els.themeToggle.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening) {
        const checked = options.find((b) => b.getAttribute("aria-checked") === "true") || options[0];
        if (checked) checked.focus();
      }
    });

    options.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeValue);
        closeThemeMenu({ returnFocus: true });
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          options[(idx + 1) % options.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length].focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          options[0].focus();
        } else if (e.key === "End") {
          e.preventDefault();
          options[options.length - 1].focus();
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          closeThemeMenu({ returnFocus: true });
        }
      });
    });

    document.addEventListener("click", () => {
      closeThemeMenu({ returnFocus: false });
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

  function inglesCompletionKey(track) {
    const keys = window.ReadBook?.storage?.KEYS;
    return (track === "listening" ? keys?.LISTENING_COMPLETED : keys?.COMPLETED)?.key;
  }

  function getInglesCompletedSet(track) {
    const storage = window.ReadBook?.storage;
    const stored = track === "listening" ? storage?.getListeningCompleted() : storage?.get(inglesCompletionKey(track), []);
    return new Set(Array.isArray(stored) ? stored : []);
  }

  function saveInglesCompletedSet(set, track) {
    window.ReadBook?.storage?.set(inglesCompletionKey(track), [...set]);
  }

  function updateProgressUI() {
    const completed = getCompletedSet();
    const total = chapters.length || 1;
    const count = chapters.filter((c) => completed.has(c.id)).length;
    const pct = Math.round((count / total) * 100);

    els.progressSummary.textContent = `${pct}% (${count}/${total})`;
    els.progressBar.style.width = `${pct}%`;

    const isIngles = currentChapterId.startsWith("ingles-");
    const englishLessons = [...INGLES_LESSONS, ...listeningLessons];
    const inglesMeta = isIngles ? englishLessons.find((lesson) => lesson.id === currentChapterId) : null;
    const inglesCompleted = isIngles ? {
      texto: getInglesCompletedSet("texto"),
      listening: getInglesCompletedSet("listening"),
    } : null;
    els.inglesProgressSummary.hidden = !isIngles;
    window.ReadBookListening?.refreshProgress();
    if (inglesCompleted) {
      const inglesCount = englishLessons.filter((lesson) => inglesCompleted[lesson.track].has(lesson.lessonId)).length;
      els.inglesProgressSummary.textContent = "Inglés: " + inglesCount + "/" + englishLessons.length;
    }
    const isDone = inglesMeta ? inglesCompleted[inglesMeta.track].has(inglesMeta.lessonId) : completed.has(currentChapterId);
    els.markCompleteBtn.hidden = currentChapterId === speakingInfo.id;
    els.markCompleteBtn.classList.toggle("completed", isDone);
    els.markCompleteBtn.setAttribute("aria-pressed", isDone ? "true" : "false");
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
  PyBook.updateProgressUI = ({ refreshSidebar = false } = {}) => {
    if (refreshSidebar) renderSidebar();
    updateProgressUI();
  };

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

  function inglesUnitNodeId(nodePrefix, unitId) {
    return nodePrefix === "ingles" ? unitId : `${nodePrefix}-${unitId}`;
  }

  function renderInglesTrack(id, title, children, { icon = "", badge = "" } = {}) {
    const expanded = expandedNodes.has(id);
    return `
      <li class="nav-group ${expanded ? "is-expanded" : ""}" data-node-id="${id}">
        <div class="nav-row is-module nav-track-row">
          <button type="button" class="nav-toggle-caret" aria-expanded="${expanded}" aria-controls="nav-children-${id}" aria-label="Expandir o colapsar ${title}">▸</button>
          <button type="button" class="nav-module-btn" aria-expanded="${expanded}" aria-controls="nav-children-${id}">${icon ? `<span aria-hidden="true">${icon}</span> ` : ""}${title}</button>
          ${badge ? `<span class="nav-extra-badge">${badge}</span>` : ""}
        </div>
        <ul id="nav-children-${id}" class="nav-list nav-children">${children}</ul>
      </li>
    `;
  }

  function renderInglesOutline(manifest, nodePrefix) {
    const inglesDone = getInglesCompletedSet(nodePrefix === "ingles-listening" ? "listening" : "texto");
    let inglesTreeHtml = "";
    if (manifest) {
      const diag = manifest.diagnostic;
      if (diag && diag.id) {
        const isCurrent = diag.id === currentChapterId;
        const mark = inglesDone.has(diag.lessonId) ? "✓" : "";
        inglesTreeHtml += `
          <li>
            <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${escapeHtml(diag.id)}">
              <span class="nav-caret-spacer" aria-hidden="true"></span>
              <a href="#${escapeHtml(diag.id)}" class="nav-label" data-id="${escapeHtml(diag.id)}"${isCurrent ? ' aria-current="page"' : ""}>${escapeHtml(diag.shortTitle)}</a>
              <span class="nav-status-icon" aria-hidden="true">${mark}</span>
            </div>
          </li>
        `;
      }
      const levels = Array.isArray(manifest.levels) ? manifest.levels : [];
      for (const lvl of levels) {
        const levelNodeId = `${nodePrefix}-level-${lvl.id}`;
        const levelExpanded = expandedNodes.has(levelNodeId);
        const levelListId = `nav-children-${levelNodeId}`;
        const units = Array.isArray(lvl.units) ? lvl.units : [];
        let levelTotal = 0;
        let levelCompleted = 0;
        const levelPrefixRe = new RegExp(`^Nivel\\s+${lvl.code}\\s*[·–-]\\s*`, "i");
        const unitsHtml = units
          .map((unit) => {
            const unitNodeId = inglesUnitNodeId(nodePrefix, unit.id);
            const unitExpanded = expandedNodes.has(unitNodeId);
            const unitLessons = Array.isArray(unit.lessons) ? unit.lessons : [];
            const unitDoneCount = unitLessons.filter((l) => inglesDone.has(l.lessonId)).length;
            levelTotal += unitLessons.length;
            levelCompleted += unitDoneCount;
            const unitMark = unitLessons.length > 0 && unitDoneCount === unitLessons.length ? "✓" : "";
            const unitDisplayTitle = (unit.title || "").replace(levelPrefixRe, "").trim() || unit.title;
            const unitLessonsHtml = unitLessons
              .map((l) => {
                const mark = inglesDone.has(l.lessonId) ? "✓" : "";
                const isCurrent = l.id === currentChapterId;
                return `
                  <li>
                    <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${escapeHtml(l.id)}">
                      <span class="nav-caret-spacer" aria-hidden="true"></span>
                      <a href="#${escapeHtml(l.id)}" class="nav-label" data-id="${escapeHtml(l.id)}"${isCurrent ? ' aria-current="page"' : ""}>${escapeHtml(l.shortTitle)}</a>
                      <span class="nav-status-icon" aria-hidden="true">${mark}</span>
                    </div>
                  </li>
                `;
              })
              .join("");
            return `
              <li class="nav-group ${unitExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(unitNodeId)}">
                <div class="nav-row is-module">
                  <button type="button" class="nav-toggle-caret" aria-expanded="${unitExpanded ? "true" : "false"}" aria-controls="nav-children-${escapeHtml(unitNodeId)}" aria-label="Expandir o colapsar ${escapeHtml(unit.title)}">▸</button>
                  <button type="button" class="nav-module-btn" aria-expanded="${unitExpanded ? "true" : "false"}" aria-controls="nav-children-${escapeHtml(unitNodeId)}">${escapeHtml(unitDisplayTitle)}</button>
                  <span class="nav-status-icon" aria-hidden="true">${unitMark}</span>
                </div>
                <ul id="nav-children-${escapeHtml(unitNodeId)}" class="nav-list nav-children">
                  ${unitLessonsHtml}
                </ul>
              </li>
            `;
          })
          .join("");
        const levelMark = levelTotal > 0 && levelCompleted === levelTotal ? "✓" : "";
        inglesTreeHtml += `
          <li class="nav-group ${levelExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(levelNodeId)}">
            <div class="nav-row is-module nav-track-row">
              <button type="button" class="nav-toggle-caret" aria-expanded="${levelExpanded ? "true" : "false"}" aria-controls="${escapeHtml(levelListId)}" aria-label="Expandir o colapsar ${escapeHtml(lvl.title)}">▸</button>
              <button type="button" class="nav-module-btn" aria-expanded="${levelExpanded ? "true" : "false"}" aria-controls="${escapeHtml(levelListId)}">📁 ${escapeHtml(lvl.title)}</button>
              <span class="nav-status-icon" aria-hidden="true">${levelMark}</span>
            </div>
            <ul id="${escapeHtml(levelListId)}" class="nav-list nav-children">
              ${unitsHtml}
            </ul>
          </li>
        `;
      }
    }
    return inglesTreeHtml;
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
        const trackListId = `nav-children-${track.id}`;
        const modsHtml = track.mods
          .map((mod) => {
            const modExpanded = expandedNodes.has(mod.id);
            const modListId = `nav-children-${mod.id}`;
            const chaptersHtml = mod.chapters
              .map((ch) => {
                const headings = Array.isArray(ch.headings) ? ch.headings : extractHeadings(ch.html || "", ch.id);
                const hasChildren = headings.length > 0;
                const chExpanded = expandedNodes.has(ch.id);
                const chListId = `nav-children-${ch.id}`;
                const subHtml = hasChildren
                  ? `<ul id="${escapeHtml(chListId)}" class="nav-list nav-children">${headings
                      .map(
                        (h) =>
                          `<li><a href="#${escapeHtml(ch.id)}" class="nav-sub-link" data-chapter-id="${escapeHtml(ch.id)}" data-section-id="${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>`
                      )
                      .join("")}</ul>`
                  : "";

                const isCurrent = ch.id === currentChapterId;
                return `
                  <li class="nav-group ${chExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(ch.id)}">
                    <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${escapeHtml(ch.id)}">
                      ${
                        hasChildren
                          ? `<button type="button" class="nav-toggle-caret" aria-expanded="${chExpanded ? "true" : "false"}" aria-controls="${escapeHtml(chListId)}" aria-label="Expandir o colapsar lección">▸</button>`
                          : `<span class="nav-caret-spacer" aria-hidden="true"></span>`
                      }
                      <a href="#${escapeHtml(ch.id)}" class="nav-label" data-id="${escapeHtml(ch.id)}"${isCurrent ? ' aria-current="page"' : ""}>${escapeHtml(ch.title)}</a>
                      <span class="nav-status-icon" data-chapter-status="${escapeHtml(ch.id)}" aria-hidden="true"></span>
                    </div>
                    ${subHtml}
                  </li>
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
              <li class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(mod.id)}">
                <div class="nav-row is-module">
                  <button type="button" class="nav-toggle-caret" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="${escapeHtml(modListId)}" aria-label="Expandir o colapsar módulo">▸</button>
                  <button type="button" class="nav-module-btn" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="${escapeHtml(modListId)}">${escapeHtml(mod.title)} ${extraTag}</button>
                  <span class="nav-status-icon" data-module-status="${escapeHtml(mod.id)}" aria-hidden="true"></span>
                </div>
                <ul id="${escapeHtml(modListId)}" class="nav-list nav-children">
                  ${chaptersHtml}
                </ul>
              </li>
            `;
          })
          .join("");

        return `
          <li class="nav-group ${trackExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(track.id)}">
            <div class="nav-row is-module nav-track-row">
              <button type="button" class="nav-toggle-caret" aria-expanded="${trackExpanded ? "true" : "false"}" aria-controls="${escapeHtml(trackListId)}" aria-label="Expandir o colapsar bloque">▸</button>
              <button type="button" class="nav-module-btn" aria-expanded="${trackExpanded ? "true" : "false"}" aria-controls="${escapeHtml(trackListId)}">${escapeHtml(track.title)}</button>
            </div>
            <ul id="${escapeHtml(trackListId)}" class="nav-list nav-children">
              ${modsHtml}
            </ul>
          </li>
        `;
      })
      .join("");

    const courseExpanded = expandedNodes.has("course-python");
    const inglesExpanded = expandedNodes.has("course-ingles");
    const textoHtml = renderInglesOutline(inglesManifest, "ingles");
    const listeningHtml = renderInglesOutline(listeningManifest, "ingles-listening");
    const speakingCurrent = currentChapterId === speakingInfo.id;
    const speakingHtml = `
      <li>
        <div class="nav-row ${speakingCurrent ? "active" : ""}" data-chapter-row="${speakingInfo.id}">
          <span class="nav-caret-spacer" aria-hidden="true"></span>
          <a href="#${speakingInfo.id}" class="nav-label" data-id="${speakingInfo.id}"${speakingCurrent ? ' aria-current="page"' : ""}>${speakingInfo.shortTitle}</a>
        </div>
      </li>
    `;
    const navMessage = (message) => `<li><div class="nav-row"><span class="nav-caret-spacer" aria-hidden="true"></span><span class="nav-label">${message}</span></div></li>`;

    els.nav.innerHTML = `
      <ul class="nav-list">
        <li class="nav-group ${courseExpanded ? "is-expanded" : ""}" data-node-id="course-python">
          <div class="nav-row is-module nav-track-row nav-course-root">
            <button type="button" class="nav-toggle-caret" aria-expanded="${courseExpanded ? "true" : "false"}" aria-controls="nav-children-course-python" aria-label="Expandir o colapsar curso Python">▸</button>
            <button type="button" class="nav-module-btn nav-course-btn" aria-expanded="${courseExpanded ? "true" : "false"}" aria-controls="nav-children-course-python">${pythonLogoSvg}<span>Python</span></button>
          </div>
          <ul id="nav-children-course-python" class="nav-list nav-children">
            ${tracksHtml}
          </ul>
        </li>
        <li class="nav-group ${inglesExpanded ? "is-expanded" : ""}" data-node-id="course-ingles">
          <div class="nav-row is-module nav-track-row nav-course-root">
            <button type="button" class="nav-toggle-caret" aria-expanded="${inglesExpanded ? "true" : "false"}" aria-controls="nav-children-course-ingles" aria-label="Expandir o colapsar curso Inglés">▸</button>
            <button type="button" class="nav-module-btn nav-course-btn" aria-expanded="${inglesExpanded ? "true" : "false"}" aria-controls="nav-children-course-ingles"><span class="nav-course-logo" aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;font-size:1rem;">📖</span><span>Inglés</span></button>
          </div>
          <ul id="nav-children-course-ingles" class="nav-list nav-children">
            ${renderInglesTrack("ingles-track-texto", "Inglés · Texto (A1–C2)", textoHtml || navMessage("Cargando temario..."), { icon: "📖" })}
            ${renderInglesTrack("ingles-track-listening", "Inglés · Listening (A1–C2)", listeningHtml || navMessage(listeningManifest ? "Las lecciones de Listening estarán disponibles próximamente." : "Cargando temario..."), { icon: "🔊" })}
            ${renderInglesTrack("ingles-track-speaking", "Inglés · Speaking", speakingHtml, { badge: "Próximamente" })}
          </ul>
        </li>
      </ul>
    `;
  }

  function setMainInert(state) {
    if (els.main && "inert" in HTMLElement.prototype) {
      els.main.inert = Boolean(state);
    }
  }

  function closeMobileSidebar({ returnFocus = false } = {}) {
    const wasOpen = document.body.classList.contains("sidebar-open-mobile");
    document.body.classList.remove("sidebar-open-mobile");
    els.sidebarOverlay.classList.add("hidden");
    setMainInert(false);
    if (returnFocus && wasOpen && els.sidebarToggle) {
      els.sidebarToggle.focus();
    }
  }

  function scrollToSection(sectionId, { focusTarget = false } = {}) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    if (focusTarget) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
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
          const nextExpanded = !expandedNodes.has(nodeId);
          if (nextExpanded) {
            expandedNodes.add(nodeId);
            group.classList.add("is-expanded");
            if (nodeId === "course-ingles") loadInglesOutline();
          } else {
            expandedNodes.delete(nodeId);
            group.classList.remove("is-expanded");
          }
          group.querySelectorAll(":scope > .nav-row > .nav-toggle-caret, :scope > .nav-row > .nav-module-btn").forEach((b) => {
            b.setAttribute("aria-expanded", nextExpanded ? "true" : "false");
          });
        }
        return;
      }

      const subLink = e.target.closest(".nav-sub-link");
      if (subLink) {
        e.preventDefault();
        const chId = subLink.dataset.chapterId;
        const secId = subLink.dataset.sectionId;
        if (chId === currentChapterId) {
          closeMobileSidebar();
          scrollToSection(secId, { focusTarget: true });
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
        setMainInert(opening);
        if (opening && els.sidebarClose) {
          els.sidebarClose.focus();
        }
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });

    if (els.sidebar) {
      els.sidebar.addEventListener("keydown", (e) => {
        if (!document.body.classList.contains("sidebar-open-mobile")) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeMobileSidebar({ returnFocus: true });
          return;
        }
        if (e.key === "Tab") {
          const focusables = Array.from(
            els.sidebar.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
          ).filter((el) => el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    els.sidebarClose.addEventListener("click", () => closeMobileSidebar({ returnFocus: true }));
    els.sidebarOverlay.addEventListener("click", () => closeMobileSidebar({ returnFocus: true }));

    els.resetProgressBtn.addEventListener("click", () => {
      PyBook.storage.clearGroups(["progress", "drafts", "hints", "vfs"]);
      if (PyBook.storage.KEYS && PyBook.storage.KEYS.BACKUP_META) {
        PyBook.storage.remove(PyBook.storage.KEYS.BACKUP_META.key);
      }
      clearAllJudgeStorage();
      renderChapter(currentChapterId);
    });
  }

  /* ========================================================================
     Bloques de Código y Playgrounds de Teoría
     ======================================================================== */
  function enhancePredictBoxes() {
    if (!els.article) return;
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

      const input = box.querySelector(".predict-input");
      if (input) {
        input.addEventListener("input", () => {
          if (reveal.classList.contains("is-concealed")) {
            btn.classList.toggle("is-ready", input.value.trim().length > 0);
          }
        });
      }

      btn.addEventListener("click", () => {
        const concealed = reveal.classList.toggle("is-concealed");
        btn.setAttribute("aria-expanded", concealed ? "false" : "true");
        btn.textContent = concealed ? "👁 Revelar respuesta" : "🙈 Ocultar respuesta";
        if (!concealed) btn.classList.remove("is-ready");
      });

      reveal.parentNode.insertBefore(btn, reveal);
    });
  }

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
          <button type="button" class="code-btn debug-btn" title="Ver ejecución línea por línea">🔍 Paso a paso</button>
          <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
        </div>
      `;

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
      const debugBtn = header.querySelector(".debug-btn");
      const runBtn = header.querySelector(".run-btn");

      if (debugBtn) {
        debugBtn.addEventListener("click", async () => {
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
            debugPanel.innerHTML = `<div class="debug-empty" role="alert">Error al trazar: ${escapeHtml(err.message || String(err))}</div>`;
          } finally {
            debugBtn.disabled = false;
            debugBtn.textContent = "🔍 Paso a paso";
          }
        });
      }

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
      });
    });
  }

  /* ========================================================================
     Renderizado de Capítulo
     ======================================================================== */
  let inglesManifest = null;
  let inglesManifestPromise = null;
  let INGLES_LESSONS = [];
  let listeningManifest = null;
  let listeningManifestPromise = null;
  let listeningLessons = [];
  const speakingInfo = {
    id: "ingles-speaking-proximamente",
    title: "Inglés · Speaking",
    shortTitle: "Sobre el curso de Speaking",
    track: "speaking",
  };

  function flattenInglesManifest(data, track) {
    const list = [];
    if (data && data.diagnostic && data.diagnostic.id) {
      list.push({ ...data.diagnostic, unitId: null, levelCode: null, kind: "diagnostic", track });
    }
    const levels = Array.isArray(data?.levels) ? data.levels : [];
    for (const lvl of levels) {
      const units = Array.isArray(lvl.units) ? lvl.units : [];
      for (const unit of units) {
        const lessons = Array.isArray(unit.lessons) ? unit.lessons : [];
        for (const l of lessons) {
          list.push({
            ...l,
            track,
            unitId: unit.id,
            unitTitle: unit.title,
            levelId: lvl.id,
            levelCode: lvl.code,
            kind: l.kind || "lesson",
          });
        }
      }
    }
    return list;
  }

  function ensureInglesManifest() {
    if (inglesManifest) return Promise.resolve(inglesManifest);
    if (inglesManifestPromise) return inglesManifestPromise;
    inglesManifestPromise = fetch("ingles/data/lessons.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        inglesManifest = data;
        INGLES_LESSONS = flattenInglesManifest(data, "texto");
        return inglesManifest;
      })
      .catch((err) => {
        inglesManifestPromise = null;
        throw err;
      });
    return inglesManifestPromise;
  }

  function ensureListeningManifest() {
    if (listeningManifestPromise) return listeningManifestPromise;
    listeningManifestPromise = fetch("ingles/data/listening.json")
      .then((res) => res.ok ? res.json() : null)
      .catch(() => null)
      .then((data) => {
        listeningManifest = data || { levels: [] };
        listeningLessons = flattenInglesManifest(listeningManifest, "listening");
      });
    return listeningManifestPromise;
  }

  function loadInglesOutline() {
    if (inglesManifest && listeningManifest) return;
    Promise.allSettled([ensureInglesManifest(), ensureListeningManifest()]).then(() => {
      const focused = document.activeElement;
      const controls = els.nav.contains(focused) && focused.getAttribute("aria-controls");
      const caret = controls && focused.classList.contains("nav-toggle-caret");
      renderSidebar();
      if (controls) {
        const button = caret ? ".nav-toggle-caret" : ".nav-module-btn";
        els.nav.querySelector(`${button}[aria-controls="${CSS.escape(controls)}"]`)?.focus({ preventScroll: true });
      }
      updateProgressUI();
    });
  }

  let englishBundleRequested = false;
  function requestEnglishBundle() {
    if (englishBundleRequested || !navigator.serviceWorker) return;
    englishBundleRequested = true;
    navigator.serviceWorker.ready.then((registration) => {
      registration.active?.postMessage({ type: "CACHE_ENGLISH_BUNDLE" });
    });
  }

  let inglesAssetsPromise = null;

  function clearWidgetTimers() {
    clearPythonWidgetTimers();
    window.ReadBook?.stopExamTimer?.();
    window.ReadBookListening?.stop();
  }

  const inglesScripts = new Map();

  function loadInglesScript(src) {
    if (inglesScripts.has(src)) return inglesScripts.get(src);
    const promise = new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error(`No se pudo cargar ${src}`));
      };
      document.body.appendChild(script);
    }).catch((err) => {
      inglesScripts.delete(src);
      throw err;
    });
    inglesScripts.set(src, promise);
    return promise;
  }

  function ensureInglesProgressAssets() {
    return Promise.all([
      loadInglesScript("ingles/js/storage.js"),
      loadInglesScript("ingles/js/eval.js"),
    ]);
  }

  PyBook.ensureInglesProgressAssets = ensureInglesProgressAssets;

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
      await ensureInglesProgressAssets();
      await loadInglesScript("ingles/js/lectura-glosas.js");
    })().catch((err) => {
      inglesAssetsPromise = null;
      throw err;
    });
    return inglesAssetsPromise;
  }

  async function renderInglesChapter(meta, lessons, idx, myToken) {
    currentChapterId = meta.id;
    if (meta.levelCode) document.body.dataset.level = meta.levelCode;
    else delete document.body.dataset.level;
    els.topbarTitle.textContent = meta.title;
    document.title = `${meta.title} — LibroInteractivo`;

    expandedNodes.add("course-ingles");
    const nodePrefix = meta.track === "listening" ? "ingles-listening" : "ingles";
    expandedNodes.add(`ingles-track-${meta.track}`);
    if (meta.levelId) expandedNodes.add(`${nodePrefix}-level-${meta.levelId}`);
    if (meta.unitId) expandedNodes.add(inglesUnitNodeId(nodePrefix, meta.unitId));
    renderSidebar();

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
    if (meta === speakingInfo) {
      delete document.body.dataset.lessonId;
      els.article.innerHTML = "<h1>Inglés · Speaking</h1><p>Próximamente. El curso de Speaking se construirá en la siguiente etapa.</p>";
      updateProgressUI();
      window.scrollTo({ top: 0, behavior: "auto" });
      closeMobileSidebar();
      announce(meta.title);
      return;
    }
    els.article.innerHTML = '<div class="module-loading" role="status" aria-live="polite"><span class="module-loading-spinner" aria-hidden="true"></span><span>Cargando lección de inglés...</span></div>';

    try {
      await ensureInglesAssets();
      if (meta.track === "listening") {
        if (!document.getElementById("ingles-listening-css")) {
          const link = document.createElement("link");
          link.id = "ingles-listening-css";
          link.rel = "stylesheet";
          link.href = "ingles/css/listening.css";
          document.head.appendChild(link);
        }
        await loadInglesScript("ingles/js/listening-player.js");
      }
      const resp = await fetch(meta.file);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const rawHtml = await resp.text();
      if (myToken !== activeRenderToken) return;
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const art = doc.querySelector("article.lesson-article");
      if (!art) throw new Error("No se encontró el contenido de la lección.");
      // Quitar navegación duplicada interna: usamos el .chapter-pager nativo del libro
      art.querySelectorAll('nav[aria-label="Navegación entre lecciones"]').forEach((n) => n.remove());
      els.article.innerHTML = art.innerHTML;
      if (window.ReadBook && typeof window.ReadBook.mountLesson === "function") {
        window.ReadBook.mountLesson(meta.lessonId, () => {
          renderSidebar();
          updateProgressUI();
        });
      }
      if (meta.track === "listening") {
        window.ReadBookListening?.mount(els.article, () => {
          renderSidebar();
          updateProgressUI();
        });
      }
      updateProgressUI();
      window.scrollTo({ top: 0, behavior: "auto" });
      closeMobileSidebar();
      announce(`Lección cargada: ${meta.title}`);
    } catch (err) {
      if (myToken !== activeRenderToken) return;
      els.article.innerHTML = `<div class="module-load-error" role="alert"><p>No se pudo cargar la lección de inglés (${escapeHtml(err.message || String(err))}).</p><button type="button" class="module-retry-btn">Reintentar</button></div>`;
      els.article.querySelector(".module-retry-btn")?.addEventListener("click", () => renderChapter(meta.id));
    }
  }

  async function renderChapter(chapterId) {
    const myToken = ++activeRenderToken;
    clearWidgetTimers();
    delete document.body.dataset.level;
    const pop = document.getElementById("gloss-popover");
    if (pop) pop.classList.add("hidden");

    if (typeof chapterId === "string" && chapterId.startsWith("ingles-")) {
      requestEnglishBundle();
      loadInglesOutline();
    }
    if (chapterId === speakingInfo.id) {
      await renderInglesChapter(speakingInfo, [], 0, myToken);
      return;
    }
    if (typeof chapterId === "string" && chapterId.startsWith("ingles-")) {
      await ensureInglesManifest().catch(() => {});
      if (myToken !== activeRenderToken) return;
      const textoIdx = INGLES_LESSONS.findIndex((l) => l.id === chapterId);
      if (textoIdx >= 0) {
        await renderInglesChapter(INGLES_LESSONS[textoIdx], INGLES_LESSONS, textoIdx, myToken);
        return;
      }
      await ensureListeningManifest();
      if (myToken !== activeRenderToken) return;
      const listeningIdx = listeningLessons.findIndex((l) => l.id === chapterId);
      if (listeningIdx >= 0) {
        await renderInglesChapter(listeningLessons[listeningIdx], listeningLessons, listeningIdx, myToken);
        return;
      }
    }
    delete document.body.dataset.lessonId;
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapterMeta = chapters[safeIdx];
    if (!chapterMeta) return;

    currentChapterId = chapterMeta.id;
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
      : (typeof PyBook.getChapterData === "function" ? PyBook.getChapterData(chapterMeta.id) : null);

    if (!chapter && typeof PyBook.ensureModule === "function") {
      clearWidgetTimers();
      announce("Cargando módulo...");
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
    enhancePredictBoxes();
    enhanceCodePlaygrounds();
    enhanceExerciseJudges();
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
        if (myToken !== activeRenderToken) return;
        const warn = document.createElement("div");
        warn.className = "module-load-error";
        warn.setAttribute("role", "alert");
        warn.innerHTML = `<p>No se pudieron cargar los widgets interactivos de esta lección.</p><button type="button" class="module-retry-btn">Reintentar</button>`;
        warn.querySelector(".module-retry-btn")?.addEventListener("click", () => renderChapter(chapterMeta.id));
        els.article.prepend(warn);
      }
    }
    if (myToken !== activeRenderToken) return;
    if (PyBook.widgets && typeof PyBook.widgets.mount === "function") {
      PyBook.widgets.mount(widgetKeys);
    }
    if (typeof initEvalLeitnerWidget === "function") initEvalLeitnerWidget();
    if (typeof PyBook.initQuiz === "function") PyBook.initQuiz();
    updateProgressUI();
    closeMobileSidebar();
    const wasInitial = isInitialPageLoad;
    isInitialPageLoad = false;

    if (pendingSectionId) {
      const targetSec = pendingSectionId;
      pendingSectionId = null;
      scrollToSection(targetSec, { focusTarget: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!wasInitial) {
        const h1 = els.article.querySelector("h1");
        if (h1) {
          h1.setAttribute("tabindex", "-1");
          h1.focus({ preventScroll: true });
        }
        announce(`Lección cargada: ${chapter.title}`);
      }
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
      els.searchToggle.setAttribute("aria-expanded", "true");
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
      els.searchToggle.setAttribute("aria-expanded", "false");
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
        if (!els.themeMenu.classList.contains("hidden")) {
          closeThemeMenu({ returnFocus: !wasSearchOpen });
        }
        const pomoMenu = document.getElementById("pomodoro-menu");
        const pomoToggle = document.getElementById("pomodoro-toggle");
        if (pomoMenu && !pomoMenu.classList.contains("hidden")) {
          pomoMenu.classList.add("hidden");
          if (pomoToggle) {
            pomoToggle.setAttribute("aria-expanded", "false");
            if (!wasSearchOpen) pomoToggle.focus();
          }
        }
        if (document.body.classList.contains("sidebar-open-mobile")) {
          closeMobileSidebar({ returnFocus: true });
        }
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
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator) || !navigator.serviceWorker) return;

    const shellStatus = document.createElement("span");
    shellStatus.id = "offline-shell-status";
    shellStatus.className = "runtime-status";
    shellStatus.setAttribute("role", "status");
    els.offlineStatus?.after(shellStatus);

    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.addEventListener("message", (event) => {
      const msg = event.data || {};
      if (msg.type === "SHELL_CACHE_STATUS" && Array.isArray(msg.failed)) {
        shellStatus.textContent = msg.critical
          ? "La nueva versión no se pudo preparar para uso sin conexión."
          : msg.failed.length
            ? `Caché sin conexión incompleta (${msg.failed.length === 1 ? "1 recurso pendiente" : `${msg.failed.length} recursos pendientes`}).`
            : "";
        return;
      }
      if (msg.type === "OFFLINE_PROGRESS" && els.offlineStatus) {
        els.offlineStatus.classList.remove("hidden");
        if (msg.finished) {
          els.offlineStatus.textContent = msg.failed
            ? `Descarga incompleta (${msg.failed} recursos pendientes). Puedes reintentar.`
            : "Disponible sin conexión";
          if (!msg.failed) els.offlineDownloadBtn?.classList.add("hidden");
        } else {
          els.offlineStatus.textContent = `Descargando para uso sin conexión... (${msg.done}/${msg.total})`;
        }
      }
    });

    navigator.serviceWorker
      .register("sw.js")
      .then((reg) => {
        navigator.serviceWorker.ready.then(({ active }) => active?.postMessage({ type: "GET_SHELL_CACHE_STATUS" }));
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
          els.offlineStatus.textContent = "Portada disponible sin conexión";
          els.offlineStatus.classList.remove("hidden");
        }
        if (els.offlineDownloadBtn) {
          els.offlineDownloadBtn.classList.remove("hidden");
          els.offlineDownloadBtn.addEventListener("click", async () => {
            const saveData = Boolean(navigator.connection && navigator.connection.saveData);
            if (
              saveData &&
              !window.confirm(
                "Tienes activo el ahorro de datos. ¿Descargar igual las lecciones de Python e Inglés para uso sin conexión?"
              )
            ) {
              return;
            }
            const target = reg.active || navigator.serviceWorker.controller || (await navigator.serviceWorker.ready).active;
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

  /* ========================================================================
     Ancho de página / FOV de lectura (estilo Word: 0.5x – 1.8x y Max)
     ======================================================================== */
  function applyReadingFov(val) {
    const isFull = val === "full";
    const num = isFull ? 1.8 : Math.min(1.8, Math.max(0.5, Number(val) || 1.0));
    const rounded = Math.round(num * 100) / 100;
    const label = isFull ? "Max" : `${rounded.toFixed(Math.round(rounded * 10) === rounded * 10 ? 1 : 2)}×`;

    if (isFull) {
      document.documentElement.setAttribute("data-fov-mode", "full");
      document.documentElement.style.removeProperty("--reading-fov");
    } else {
      document.documentElement.removeAttribute("data-fov-mode");
      document.documentElement.style.setProperty("--reading-fov", String(rounded));
    }

    if (els.fovSlider) els.fovSlider.value = String(rounded);
    if (els.fovValue) els.fovValue.textContent = label;
    if (els.fovPill) els.fovPill.textContent = label;

    document.querySelectorAll(".fov-preset-btn").forEach((btn) => {
      const target = btn.dataset.fov;
      const active = isFull ? target === "full" : Math.abs(Number(target) - rounded) < 0.01;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    PyBook.storage.set(STORAGE_FOV, isFull ? "full" : rounded);
  }

  function closeFovMenu({ returnFocus = false } = {}) {
    if (!els.fovMenu || !els.fovToggle) return;
    els.fovMenu.classList.add("hidden");
    els.fovToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) els.fovToggle.focus();
  }

  function initReadingFov() {
    if (!els.fovToggle || !els.fovMenu) return;
    const saved = PyBook.storage.get(STORAGE_FOV, 1.0);
    applyReadingFov(saved === null || saved === undefined ? 1.0 : saved);

    els.fovToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = els.fovMenu.classList.contains("hidden");
      if (opening && els.themeMenu && !els.themeMenu.classList.contains("hidden")) {
        closeThemeMenu();
      }
      els.fovMenu.classList.toggle("hidden", !opening);
      els.fovToggle.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening && els.fovSlider) els.fovSlider.focus();
    });

    els.fovMenu.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    els.fovMenu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeFovMenu({ returnFocus: true });
      }
    });

    if (els.fovSlider) {
      els.fovSlider.addEventListener("input", () => {
        applyReadingFov(els.fovSlider.value);
      });
    }

    document.querySelectorAll(".fov-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyReadingFov(btn.dataset.fov);
      });
    });

    document.addEventListener("click", () => {
      if (!els.fovMenu.classList.contains("hidden")) closeFovMenu();
    });
  }

  function init() {
    initTheme();
    initReadingFov();
    if (PyBook.backup && typeof PyBook.backup.createUiController === "function") {
      backupCtrl = PyBook.backup.createUiController();
      if (backupCtrl) backupCtrl.renderUnavailableBanner();
    }
    {
      const pomoToggle = document.getElementById("pomodoro-toggle");
      const hasSavedPomo = Boolean(
        PyBook.storage &&
          (PyBook.storage.get("pybook_pomodoro_cfg", null) ||
            PyBook.storage.get("pybook_study_calendar", null) ||
            PyBook.storage.get("pybook_pomodoro_history", null))
      );
      if (hasSavedPomo && typeof PyBook.ensurePomodoro === "function") {
        PyBook.ensurePomodoro().catch(() => {});
      } else if (pomoToggle && typeof PyBook.ensurePomodoro === "function") {
        const loadPomo = (openAfter) => {
          PyBook.ensurePomodoro()
            .then(() => {
              if (openAfter && !pomoToggle.dataset.pomoOpenedOnce) {
                pomoToggle.dataset.pomoOpenedOnce = "1";
                const m = document.getElementById("pomodoro-menu");
                if (m && m.classList.contains("hidden")) pomoToggle.click();
              }
            })
            .catch(() => {});
        };
        pomoToggle.addEventListener("focus", () => loadPomo(false), { once: true });
        pomoToggle.addEventListener("click", (e) => {
          if (typeof PyBook.initPomodoro !== "function") {
            e.preventDefault();
            loadPomo(true);
          }
        });
      }
    }
    renderSidebar();
    updateProgressUI();
    initSidebarControls();
    initSearch();
    initServiceWorker();

    els.markCompleteBtn.addEventListener("click", () => {
      if (currentChapterId === speakingInfo.id) return;
      const inglesMeta = [...INGLES_LESSONS, ...listeningLessons].find((l) => l.id === currentChapterId);
      if (inglesMeta) {
        const done = getInglesCompletedSet(inglesMeta.track);
        const willBeDone = !done.has(inglesMeta.lessonId);
        if (willBeDone) done.add(inglesMeta.lessonId);
        else done.delete(inglesMeta.lessonId);
        saveInglesCompletedSet(done, inglesMeta.track);
        renderSidebar();
        updateProgressUI();
        announce(willBeDone ? "Lección de inglés marcada como completada" : "Lección de inglés desmarcada");
        return;
      }
      const completed = getCompletedSet();
      const willBeDone = !completed.has(currentChapterId);
      if (willBeDone) {
        completed.add(currentChapterId);
      } else {
        completed.delete(currentChapterId);
      }
      saveCompletedSet(completed);
      updateProgressUI();
      announce(willBeDone ? "Lección marcada como completada" : "Lección desmarcada");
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
