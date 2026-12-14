(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function extractHeadings(htmlStr, chapterId) {
    const tmp = document.createElement("div");
    tmp.innerHTML = htmlStr;
    return Array.from(tmp.querySelectorAll("h2")).map((h2, idx) => ({
      id: h2.id || `sec-${chapterId}-${idx + 1}`,
      text: (h2.textContent || "").trim()
    }));
  }

  function flattenInglesManifest(data, track = "texto") {
    const list = [];
    if (data && data.diagnostic && data.diagnostic.id) {
      list.push({ ...data.diagnostic, track });
    }
    const levels = Array.isArray(data?.levels) ? data.levels : [];
    for (const lvl of levels) {
      for (const unit of lvl.units || []) {
        for (const lesson of unit.lessons || []) {
          list.push({
            ...lesson,
            track,
            levelId: lvl.id,
            levelCode: lvl.code,
            unitId: unit.id
          });
        }
      }
    }
    return list;
  }

  function ensureInglesManifest() {
    const ctx = PyBook._ctx;
    if (ctx.inglesManifest) return Promise.resolve(ctx.inglesManifest);
    if (ctx.inglesManifestPromise) return ctx.inglesManifestPromise;
    ctx.inglesManifestPromise = fetch("ingles/data/lessons.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        ctx.inglesManifest = data;
        ctx.inglesLessons = flattenInglesManifest(data, "texto");
        return ctx.inglesManifest;
      })
      .catch((err) => {
        ctx.inglesManifestPromise = null;
        throw err;
      });
    return ctx.inglesManifestPromise;
  }

  function ensureListeningManifest() {
    const ctx = PyBook._ctx;
    if (ctx.listeningManifest) return Promise.resolve(ctx.listeningManifest);
    if (ctx.listeningManifestPromise) return ctx.listeningManifestPromise;
    ctx.listeningManifestPromise = fetch("ingles/data/listening.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.listeningManifest = data || { levels: [] };
        ctx.listeningLessons = flattenInglesManifest(ctx.listeningManifest, "listening");
        return ctx.listeningManifest;
      });
    return ctx.listeningManifestPromise;
  }

  function ensureSpeakingManifest() {
    const ctx = PyBook._ctx;
    if (ctx.speakingManifest) return Promise.resolve(ctx.speakingManifest);
    if (ctx.speakingManifestPromise) return ctx.speakingManifestPromise;
    ctx.speakingManifestPromise = fetch("ingles/data/speaking.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.speakingManifest = data || { levels: [] };
        ctx.speakingLessons = flattenInglesManifest(ctx.speakingManifest, "speaking");
        return ctx.speakingManifest;
      });
    return ctx.speakingManifestPromise;
  }

  function inglesUnitNodeId(nodePrefix, unitId) {
    if (nodePrefix === "ingles-listening") return `ingles-listening-${unitId}`;
    if (nodePrefix === "ingles-speaking") return `ingles-speaking-${unitId}`;
    return unitId;
  }

  function renderInglesOutline(manifest, nodePrefix) {
    const ctx = PyBook._ctx;
    const { expandedNodes, html, raw } = ctx;
    if (!manifest) return raw("");
    const track = nodePrefix === "ingles-listening" ? "listening" : nodePrefix === "ingles-speaking" ? "speaking" : "texto";
    const inglesDone = PyBook.progress.getInglesCompletedSet(track);
    const parts = [];

    const diag = manifest.diagnostic;
    if (diag && diag.id) {
      const isCurrent = diag.id === ctx.currentChapterId;
      const mark = inglesDone.has(diag.lessonId) ? "✓" : "";
      parts.push(html`
        <li>
          <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${diag.id}">
            <span class="nav-caret-spacer" aria-hidden="true"></span>
            <a href="#${diag.id}" class="nav-label" data-id="${diag.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${diag.shortTitle}</a>
            <span class="nav-status-icon" aria-hidden="true">${mark}</span>
          </div>
        </li>
      `);
    }

    const levels = Array.isArray(manifest.levels) ? manifest.levels : [];
    for (const lvl of levels) {
      const levelNodeId = `${nodePrefix}-level-${lvl.id}`;
      const lvlExpanded = expandedNodes.has(levelNodeId);
      const unitsHtml = (lvl.units || []).map((unit) => {
        const unitNodeId = inglesUnitNodeId(nodePrefix, unit.id);
        const unitExpanded = expandedNodes.has(unitNodeId);
        const unitLessons = unit.lessons || [];
        const unitDone = unitLessons.length > 0 && unitLessons.every((l) => inglesDone.has(l.lessonId));
        const unitMark = unitDone ? "✓" : "";
        const unitDisplayTitle = `${lvl.code} · ${unit.title}`;
        const lessonsHtml = unitLessons.map((l) => {
          const mark = inglesDone.has(l.lessonId) ? "✓" : "";
          const isCurrent = l.id === ctx.currentChapterId;
          return html`
            <li>
              <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${l.id}">
                <span class="nav-caret-spacer" aria-hidden="true"></span>
                <a href="#${l.id}" class="nav-label" data-id="${l.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${l.shortTitle}</a>
                <span class="nav-status-icon" aria-hidden="true">${mark}</span>
              </div>
            </li>
          `;
        });
        return html`
          <li class="nav-group ${unitExpanded ? "is-expanded" : ""}" data-node-id="${unitNodeId}">
            <div class="nav-row is-module">
              <button type="button" class="nav-toggle-caret" aria-expanded="${unitExpanded ? "true" : "false"}" aria-controls="nav-children-${unitNodeId}" aria-label="Expandir o colapsar ${unit.title}">▸</button>
              <button type="button" class="nav-module-btn" aria-expanded="${unitExpanded ? "true" : "false"}" aria-controls="nav-children-${unitNodeId}">${unitDisplayTitle}</button>
              <span class="nav-status-icon" aria-hidden="true">${unitMark}</span>
            </div>
            <ul id="nav-children-${unitNodeId}" class="nav-list nav-children">
              ${lessonsHtml}
            </ul>
          </li>
        `;
      });

      const lvlAllLessons = (lvl.units || []).flatMap((u) => u.lessons || []);
      const lvlDoneCount = lvlAllLessons.filter((l) => inglesDone.has(l.lessonId)).length;
      const lvlMark = lvlAllLessons.length > 0 && lvlDoneCount === lvlAllLessons.length ? "✓" : "";
      parts.push(html`
        <li class="nav-group ${lvlExpanded ? "is-expanded" : ""}" data-node-id="${levelNodeId}">
          <div class="nav-row is-module nav-track-row">
            <button type="button" class="nav-toggle-caret" aria-expanded="${lvlExpanded ? "true" : "false"}" aria-controls="nav-children-${levelNodeId}" aria-label="Expandir o colapsar ${lvl.title}">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${lvlExpanded ? "true" : "false"}" aria-controls="nav-children-${levelNodeId}">${lvl.title}</button>
            <span class="nav-status-icon" aria-hidden="true">${lvlMark}</span>
          </div>
          <ul id="nav-children-${levelNodeId}" class="nav-list nav-children">
            ${unitsHtml}
          </ul>
        </li>
      `);
    }

    return raw(parts.map((p) => p.value).join(""));
  }

  function sidebarIcon(name) {
    return PyBook.html`<svg class="sidebar-icon" aria-hidden="true" focusable="false"><use href="assets/sidebar-icons.svg#${name}"></use></svg>`;
  }

  function renderInglesTrack(id, title, children, { icon = "", badge = "" } = {}) {
    const ctx = PyBook._ctx;
    const { expandedNodes, html, raw } = ctx;
    const expanded = expandedNodes.has(id);
    const listId = `nav-children-${id}`;
    return html`
      <li class="nav-group ${expanded ? "is-expanded" : ""}" data-node-id="${id}">
        <div class="nav-row is-module nav-track-row">
          <button type="button" class="nav-toggle-caret" aria-expanded="${expanded ? "true" : "false"}" aria-controls="${listId}" aria-label="Expandir o colapsar ${title}">▸</button>
          <button type="button" class="nav-module-btn" aria-expanded="${expanded ? "true" : "false"}" aria-controls="${listId}" aria-label="${title}"${badge ? html` aria-describedby="${id}-badge"` : ""}>${icon ? sidebarIcon(icon) : ""}<span>${title}</span>${badge ? html` <span id="${id}-badge" class="nav-extra-badge">${badge}</span>` : ""}</button>
        </div>
        <ul id="${listId}" class="nav-list nav-children">
          ${children}
        </ul>
      </li>
    `;
  }

  function renderSidebar() {
    const ctx = PyBook._ctx;
    if (!ctx) return;
    const { els, chapters, modules, expandedNodes, html, raw } = ctx;
    const escapeHtml = PyBook.escapeHtml;

    const activeChapter = chapters.find((c) => c.id === ctx.currentChapterId) || chapters[0];
    const certamenMod = PyBook.certamen?.moduleForRoute?.(ctx.currentChapterId);
    const activeModId = certamenMod?.id || activeChapter?.moduleId;
    if (activeModId) {
      expandedNodes.add(activeModId);
      if (activeModId !== "intro") expandedNodes.add("course-python");
    }

    const isIntermediateMod = (modId) => ["mod-11", "mod-12", "mod-13", "mod-14"].includes(modId);
    const isProMod = (modId) => ["mod-15", "mod-16", "mod-17", "mod-18"].includes(modId);
    const isSpecialtyRoute = (modId) => ["mdb", "mauto", "mweb", "mdatos"].includes(modId);
    const isPortafolioMod = (modId) => modId === "mportafolio";
    const isEvalMod = (modId) => ["mdiag", "mexam"].includes(modId);
    const activeTrack = isEvalMod(activeModId)
      ? "track-evaluacion"
      : isPortafolioMod(activeModId)
        ? "track-portafolio"
        : isSpecialtyRoute(activeModId)
          ? "track-rutas"
          : isProMod(activeModId)
            ? "track-profesional"
            : isIntermediateMod(activeModId)
              ? "track-intermedio"
              : "track-basico";
    expandedNodes.add(activeTrack);

    const tracks = [
      {
        id: "track-basico",
        title: "Python - Básico",
        mods: modules.filter((m) => !isIntermediateMod(m.id) && !isProMod(m.id) && !isSpecialtyRoute(m.id) && !isPortafolioMod(m.id) && !isEvalMod(m.id))
      },
      {
        id: "track-intermedio",
        title: "Python - Intermedio",
        mods: modules.filter((m) => isIntermediateMod(m.id))
      },
      {
        id: "track-profesional",
        title: "Python - Profesional y Experto",
        mods: modules.filter((m) => isProMod(m.id))
      },
      {
        id: "track-rutas",
        title: "Rutas de Especialización",
        mods: modules.filter((m) => isSpecialtyRoute(m.id))
      },
      {
        id: "track-portafolio",
        title: "Proyecto Final de Portafolio",
        mods: modules.filter((m) => isPortafolioMod(m.id))
      }
    ].filter((t) => t.mods.length > 0);

    const pythonIcon = raw('<svg class="sidebar-icon" aria-hidden="true" focusable="false"><use href="assets/sidebar-icons.svg#python"></use></svg>');
    const englishIcon = raw('<svg class="sidebar-icon" aria-hidden="true" focusable="false"><use href="assets/sidebar-icons.svg#english"></use></svg>');
    const prepIcon = raw('<svg class="nav-entry-icon" aria-hidden="true" focusable="false"><use href="assets/sidebar-icons.svg#certamen-prep"></use></svg>');

    const tracksHtml = tracks.map((track) => {
      const trackExpanded = expandedNodes.has(track.id);
      const trackListId = `nav-children-${track.id}`;
      const modsHtml = track.mods.map((mod) => {
        const modExpanded = expandedNodes.has(mod.id);
        const modListId = `nav-children-${mod.id}`;
        const chaptersHtml = mod.chapters.map((ch) => {
          const headings = Array.isArray(ch.headings) ? ch.headings : extractHeadings(ch.html || "", ch.id);
          const hasChildren = headings.length > 0;
          const chExpanded = expandedNodes.has(ch.id);
          const chListId = `nav-children-${ch.id}`;
          const subHtml = hasChildren
            ? html`<ul id="${chListId}" class="nav-list nav-children">${headings.map(
                (h) =>
                  html`<li><a href="#${ch.id}" class="nav-sub-link" data-chapter-id="${ch.id}" data-section-id="${h.id}">${h.text}</a></li>`
              )}</ul>`
            : raw("");

          const isCurrent = ch.id === ctx.currentChapterId;
          return html`
            <li class="nav-group ${chExpanded ? "is-expanded" : ""}" data-node-id="${ch.id}">
              <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${ch.id}">
                ${
                  hasChildren
                    ? html`<button type="button" class="nav-toggle-caret" aria-expanded="${chExpanded ? "true" : "false"}" aria-controls="${chListId}" aria-label="Expandir o colapsar lección">▸</button>`
                    : raw(`<span class="nav-caret-spacer" aria-hidden="true"></span>`)
                }
                <a href="#${ch.id}" class="nav-label" data-id="${ch.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${ch.title}</a>
                <span class="nav-status-icon" data-chapter-status="${ch.id}" aria-hidden="true"></span>
              </div>
              ${subHtml}
            </li>
          `;
        });

        const extraTag = isSpecialtyRoute(mod.id)
          ? raw(`<span class="nav-extra-badge">Ruta opcional</span>`)
          : mod.id === "mod-18"
            ? raw(`<span class="nav-extra-badge">Extra / Experto</span>`)
            : isProMod(mod.id)
              ? raw(`<span class="nav-extra-badge">Extra / Profesional</span>`)
              : isIntermediateMod(mod.id)
                ? raw(`<span class="nav-extra-badge">Extra / Intermedio</span>`)
                : raw("");

        return html`
          <li class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${mod.id}">
            <div class="nav-row is-module">
              <button type="button" class="nav-toggle-caret" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="${modListId}" aria-label="Expandir o colapsar módulo">▸</button>
              <button type="button" class="nav-module-btn" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="${modListId}">${mod.title} ${extraTag}</button>
              <span class="nav-status-icon" data-module-status="${mod.id}" aria-hidden="true"></span>
            </div>
            <ul id="${modListId}" class="nav-list nav-children">
              ${chaptersHtml}
              ${mod.id === "mod-0" ? html`<li><a href="#mdiag-inicial" class="nav-label">Evaluación diagnóstica</a></li>` : raw("")}
              ${(() => {
                const certRoute = PyBook.certamen?.routeFor(mod.id);
                const prepRoute = PyBook.certamen?.prepRouteFor?.(mod.id);
                if (!certRoute || !prepRoute) return raw("");
                const entry = (r, txt, cls, ico, st) => {
                  const cur = r === ctx.currentChapterId;
                  return html`<li class="nav-group" data-node-id="${r}"><div class="nav-row is-certamen-entry ${cls} ${cur ? "active" : ""}" data-chapter-row="${r}"><span class="nav-caret-spacer" aria-hidden="true"></span><a href="#${r}" class="nav-label" data-id="${r}"${raw(cur ? ' aria-current="page"' : "")}>${txt}${ico || ""}</a><span class="nav-status-icon"${raw(st ? ` data-certamen-status="${st}"` : "")} aria-hidden="true"></span></div></li>`;
                };
                return html`${entry(prepRoute, html`<span>Preparación del certamen</span>`, "is-certamen-prep", prepIcon)}${entry(certRoute, PyBook.certamen.navTitleFor(mod), "", sidebarIcon("certamen"), mod.id)}`;
              })()}
            </ul>
          </li>
        `;
      });

      return html`
        <li class="nav-group ${trackExpanded ? "is-expanded" : ""}" data-node-id="${track.id}">
          <div class="nav-row is-module nav-track-row">
            <button type="button" class="nav-toggle-caret" aria-expanded="${trackExpanded ? "true" : "false"}" aria-controls="${trackListId}" aria-label="Expandir o colapsar bloque">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${trackExpanded ? "true" : "false"}" aria-controls="${trackListId}">${sidebarIcon("folder")}<span>${track.title}</span></button>
          </div>
          <ul id="${trackListId}" class="nav-list nav-children">
            ${modsHtml}
          </ul>
        </li>
      `;
    });

    const courseExpanded = expandedNodes.has("course-python");
    const inglesExpanded = expandedNodes.has("course-ingles");
    const navMessage = (msg) =>
      html`<li><div class="nav-row"><span class="nav-caret-spacer" aria-hidden="true"></span><span class="nav-label">${msg}</span></div></li>`;

    const textoHtml = renderInglesOutline(ctx.inglesManifest, "ingles");
    const listeningHtml = renderInglesOutline(ctx.listeningManifest, "ingles-listening");
    const speakingHtml = renderInglesOutline(ctx.speakingManifest, "ingles-speaking");

    PyBook.setSafeHtml(
      els.nav,
      html`
        <ul class="nav-list">
          <li class="nav-group ${courseExpanded ? "is-expanded" : ""}" data-node-id="course-python">
            <div class="nav-row is-module nav-track-row nav-course-root">
              <button type="button" class="nav-toggle-caret" aria-expanded="${courseExpanded ? "true" : "false"}" aria-controls="nav-children-course-python" aria-label="Expandir o colapsar curso Python">▸</button>
              <button type="button" class="nav-module-btn nav-course-btn" aria-expanded="${courseExpanded ? "true" : "false"}" aria-controls="nav-children-course-python">${pythonIcon}<span>Python</span></button>
            </div>
            <ul id="nav-children-course-python" class="nav-list nav-children">
              ${tracksHtml}
            </ul>
          </li>
          <li class="nav-group ${inglesExpanded ? "is-expanded" : ""}" data-node-id="course-ingles">
            <div class="nav-row is-module nav-track-row nav-course-root">
              <button type="button" class="nav-toggle-caret" aria-expanded="${inglesExpanded ? "true" : "false"}" aria-controls="nav-children-course-ingles" aria-label="Expandir o colapsar curso Inglés">▸</button>
              <button type="button" class="nav-module-btn nav-course-btn" aria-expanded="${inglesExpanded ? "true" : "false"}" aria-controls="nav-children-course-ingles">${englishIcon}<span>Inglés</span></button>
            </div>
            <ul id="nav-children-course-ingles" class="nav-list nav-children">
              ${renderInglesTrack("ingles-track-texto", "Inglés · Texto (A1–C2)", textoHtml.value ? textoHtml : navMessage("Cargando temario..."), { icon: "book" })}
              ${renderInglesTrack("ingles-track-listening", "Inglés · Listening (A1–C2)", listeningHtml.value ? listeningHtml : navMessage(ctx.listeningManifest ? "Las lecciones de Listening estarán disponibles próximamente." : "Cargando temario..."), { icon: "speaker" })}
              ${renderInglesTrack("ingles-track-speaking", "Inglés · Speaking (A1–C2)", speakingHtml.value ? speakingHtml : navMessage(ctx.speakingManifest ? "Las lecciones de Speaking estarán disponibles próximamente." : "Cargando temario..."), { icon: "microphone" })}
              ${renderInglesTrack("ingles-track-examenes", "Certámenes por destreza (MCER A1–C2)", html`<li><div class="nav-row"><a href="#ingles-certamenes" class="nav-label" data-id="ingles-certamenes">Elegir destreza o simulacro</a></div></li>`, { icon: "certamen" })}
              ${renderInglesTrack("ingles-track-anki", "Anki · Tarjetas de repaso (A1–C2)", html`<li><div class="nav-row"><a href="#ingles-anki" class="nav-label" data-id="ingles-anki">Abrir mazos y repaso</a></div></li>`, { icon: "review" })}
            </ul>
          </li>
        </ul>
      `
    );
    void escapeHtml;
  }

  function setMainInert(state) {
    const els = PyBook._ctx?.els;
    if (els?.main && "inert" in HTMLElement.prototype) {
      els.main.inert = Boolean(state);
    }
  }

  function closeMobileSidebar({ returnFocus = false } = {}) {
    const els = PyBook._ctx?.els;
    if (!els) return;
    const wasOpen = document.body.classList.contains("sidebar-open-mobile");
    if (wasOpen) els.sidebarToggle?.setAttribute("aria-expanded", "false");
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
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    if (focusTarget) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }

  function initSidebarControls() {
    const ctx = PyBook._ctx;
    if (!ctx) return;
    const { els, expandedNodes } = ctx;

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
            if (nodeId === "course-ingles" && (!PyBook._ctx.inglesManifest || !PyBook._ctx.listeningManifest || !PyBook._ctx.speakingManifest)) {
              Promise.allSettled([ensureInglesManifest(), ensureListeningManifest(), ensureSpeakingManifest()]).then(() => {
                renderSidebar();
                PyBook.progress.updateProgressUI();
              });
            }
            expandedNodes.add(nodeId);
            group.classList.add("is-expanded");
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
        if (chId === ctx.currentChapterId) {
          closeMobileSidebar();
          scrollToSection(secId, { focusTarget: true });
        } else {
          ctx.pendingSectionId = secId;
          window.location.hash = `#${chId}`;
        }
      }
    });

    const mobileSidebar = window.matchMedia("(max-width: 900px)");
    function syncSidebarToggle() {
      const open = mobileSidebar.matches
        ? document.body.classList.contains("sidebar-open-mobile")
        : !document.body.classList.contains("sidebar-collapsed");
      els.sidebarToggle.setAttribute("aria-expanded", String(open));
    }
    mobileSidebar.addEventListener("change", () => {
      closeMobileSidebar();
      syncSidebarToggle();
    });
    syncSidebarToggle();

    els.sidebarToggle.addEventListener("click", () => {
      if (mobileSidebar.matches) {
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
      syncSidebarToggle();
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

    const resetButton = els.resetProgressBtn;
    const resetLabel = document.getElementById("reset-progress-label");
    const resetStatus = document.getElementById("reset-progress-status");
    let resetStep = 0;
    let resetTimeout;

    function cancelReset() {
      clearTimeout(resetTimeout);
      resetStep = 0;
      resetButton.removeAttribute("data-confirming");
      resetButton.setAttribute("aria-label", "Reiniciar progreso");
      resetLabel.textContent = "Reiniciar";
      resetStatus.textContent = "";
    }

    resetButton.addEventListener("blur", cancelReset);
    document.addEventListener("pointerdown", (event) => {
      if (resetStep && !resetButton.contains(event.target)) cancelReset();
    });
    resetButton.addEventListener("keydown", (event) => {
      if (event.repeat && ["Enter", " "].includes(event.key)) event.preventDefault();
      if (resetStep && event.key === "Escape") {
        event.stopPropagation();
        cancelReset();
      }
    });

    resetButton.addEventListener("click", (event) => {
      if (event.detail > 1) return;
      resetStep += 1;
      if (resetStep < 3) {
        resetButton.dataset.confirming = String(resetStep);
        resetLabel.textContent = resetStep === 1 ? "¿Seguro?" : "Sí, reiniciar";
        resetButton.setAttribute("aria-label", resetStep === 1 ? "Confirmar reinicio" : "Sí, borrar progreso");
        resetStatus.textContent = resetStep === 1
          ? "¿Estás seguro? Se borrará el progreso de Python y sus borradores."
          : "¿Seguro de nuevo? Pulsa una vez más para borrar el progreso.";
        clearTimeout(resetTimeout);
        resetTimeout = setTimeout(cancelReset, 15000);
        return;
      }
      cancelReset();
      PyBook.storage.clearGroups(["progress", "drafts", "hints", "vfs"]);
      if (PyBook.storage.KEYS && PyBook.storage.KEYS.BACKUP_META) {
        PyBook.storage.remove(PyBook.storage.KEYS.BACKUP_META.key);
      }
      if (typeof PyBook.clearAllJudgeStorage === "function") {
        PyBook.clearAllJudgeStorage();
      }
      PyBook.render.renderChapter(ctx.currentChapterId);
    });
  }

  PyBook.nav = {
    extractHeadings,
    flattenInglesManifest,
    ensureInglesManifest,
    ensureListeningManifest,
    ensureSpeakingManifest,
    inglesUnitNodeId,
    renderSidebar,
    setMainInert,
    closeMobileSidebar,
    scrollToSection,
    initSidebarControls
  };
})();
