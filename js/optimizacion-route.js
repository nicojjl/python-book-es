(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function categoryLabel(cat) {
    if (cat === "repaso_previo") return "Repaso previo";
    if (cat === "extension") return "Extensión del curso";
    return "Oficial INF30625";
  }

  function categoryBadgeClass(cat) {
    if (cat === "repaso_previo") return "opt-badge opt-badge-prep";
    if (cat === "extension") return "opt-badge opt-badge-ext";
    return "opt-badge opt-badge-official";
  }

  function formatWeeks(weeks) {
    if (!Array.isArray(weeks) || !weeks.length) return "";
    return weeks.length === 1 ? `Semana ${weeks[0]}` : `Semanas ${weeks[0]}–${weeks[weeks.length - 1]}`;
  }

  function buildOrderedClassChain(catalog) {
    const items = [{ id: catalog.welcomeId || "optimizacion-bienvenida", title: "Bienvenida y temario" }];
    for (const mod of catalog.modules || []) {
      for (const lesson of mod.lessons || []) {
        items.push(lesson);
      }
      items.push({
        id: `${mod.id}-prep`,
        title: `${mod.code} · Preparación y banco`,
        moduleId: mod.id,
        isPrep: true,
      });
    }
    return items;
  }

  function setPrevNext(prevItem, nextItem) {
    const els = PyBook._ctx?.els;
    if (!els) return;
    if (prevItem) {
      els.prevLink.href = `#${prevItem.id}`;
      els.prevTitle.textContent = prevItem.title;
      els.prevLink.classList.remove("hidden");
    } else {
      els.prevLink.classList.add("hidden");
    }
    if (nextItem) {
      els.nextLink.href = `#${nextItem.id}`;
      els.nextTitle.textContent = nextItem.title;
      els.nextLink.classList.remove("hidden");
    } else {
      els.nextLink.classList.add("hidden");
    }
  }

  function renderWelcome(catalog) {
    const ctx = PyBook._ctx;
    const { els, html, raw } = ctx;
    const doneSet = PyBook.progress.getOptCompletedSet();
    const allLessons = (catalog.modules || []).flatMap((m) => m.lessons || []);
    const doneCount = allLessons.filter((l) => doneSet.has(l.id)).length;
    const totalCount = allLessons.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const extra = PyBook.optO0Diagnostic?.weeklyPlan().minutes || 0;
    const formula = catalog.course?.evaluationFormula || {};

    const modulesHtml = (catalog.modules || []).map((mod) => {
      const modLessons = mod.lessons || [];
      const modDone = modLessons.filter((l) => doneSet.has(l.id)).length;
      const isOpen = mod.id === "opt-o0" || mod.id === "opt-o1" || modDone > 0;
      const lessonItems = modLessons.map((lesson) => {
        const isDone = doneSet.has(lesson.id);
        return html`
          <li class="opt-syllabus-item ${isDone ? "is-done" : ""}">
            <a href="#${lesson.id}" class="opt-syllabus-link">
              <span class="opt-syllabus-code">${lesson.code}</span>
              <span class="opt-syllabus-title">${lesson.rawTitle}</span>
              <span class="opt-syllabus-status" aria-label="${isDone ? "Completada" : "Pendiente"}">${isDone ? "✓" : "→"}</span>
            </a>
          </li>
        `;
      });

      return html`
        <details class="opt-module-card" data-opt-module="${mod.id}"${raw(isOpen ? " open" : "")}>
          <summary class="opt-module-summary">
            <span class="opt-module-summary-main">
              <span class="opt-module-title">${mod.title}</span>
              <span class="opt-module-meta">${formatWeeks(mod.weeks)} · ${modDone}/${modLessons.length} clases</span>
            </span>
            <span class="${categoryBadgeClass(mod.category)}">${categoryLabel(mod.category)}</span>
          </summary>
          <ul class="opt-syllabus-list">
            ${lessonItems}
            <li class="opt-syllabus-item opt-syllabus-prep">
              <a href="#${mod.id}-prep" class="opt-syllabus-link">
                <span class="opt-syllabus-code">${mod.code} · Prep</span>
                <span class="opt-syllabus-title">Preparación y banco de ejercicios</span>
                <span class="opt-syllabus-status" aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </details>
      `;
    });

    const controlsHtml = (catalog.controls || []).map((c) => {
      const isDone = doneSet.has(c.id);
      return html`
        <li>
          <a href="#${c.id}" class="opt-eval-link">
            <strong>${c.code}</strong> · Semana ${c.week} — ${c.focus}
            ${isDone ? raw(' <span aria-label="Completado">✓</span>') : raw("")}
          </a>
        </li>
      `;
    });

    const projectsHtml = (catalog.projects || []).map((p) => {
      const isDone = doneSet.has(p.id);
      return html`
        <li>
          <a href="#${p.id}" class="opt-eval-link">
            <strong>${p.code}</strong> · Semana ${p.week} — ${p.title.replace(/^P\d+\s*·\s*/, "")}
            ${isDone ? raw(' <span aria-label="Completado">✓</span>') : raw("")}
          </a>
        </li>
      `;
    });

    PyBook.setSafeHtml(
      els.article,
      html`
        <section class="opt-welcome">
          <header class="opt-hero">
            <p class="opt-eyebrow">${catalog.course?.code || "INF30625"} · ${catalog.course?.institution || "UTFSM"}</p>
            <h1>Optimización: Modelamiento, Algoritmos y Toma de Decisiones</h1>
            <p class="opt-lead">
              Curso universitario en español con rigor matemático y aplicaciones en informática, telemática, electrónica, logística e ingeniería.
              Ruta planificada de ${catalog.course?.weeks || 17} semanas (${catalog.course?.sctCredits || 5} SCT-Chile) alineada al programa oficial.
            </p>
            <div class="opt-stats-row">
              <div class="opt-stat-chip"><strong>${doneCount}/${totalCount}</strong> clases (${pct}%)</div>
              <div class="opt-stat-chip"><strong>${(catalog.controls || []).length}</strong> controles (${Math.round((formula.controlsWeight || 0.5) * 100)}%)</div>
              <div class="opt-stat-chip"><strong>${(catalog.projects || []).length}</strong> proyectos (${Math.round((formula.projectsWeight || 0.5) * 100)}%)</div>
              <div class="opt-stat-chip">Nota mínima: <strong>${formula.minFinalGrade || 55}</strong></div>
            </div>
            <div class="opt-hero-actions">
              <a href="#opt-o0-diagnostico" class="code-btn opt-primary-btn">Diagnóstico de entrada (sin nota)</a>
              <a href="#opt-certamen-final" class="code-btn">Simulacro final 90 min (práctica)</a>
              <a href="#opt-encargos" class="code-btn">Modelado desde cero</a>
              <a href="#${allLessons[0]?.id || "opt-o0-1"}" class="code-btn">Comenzar con ${allLessons[0]?.code || "O0-1"} →</a>
              <button type="button" class="code-btn" id="opt-expand-all-btn">Expandir temario</button>
              <button type="button" class="code-btn" id="opt-collapse-all-btn">Colapsar temario</button>
            </div>
          </header>

          ${extra ? html`<section class="opt-meta-card opt-block">
            <h2>Semana 1 · Plan de nivelación</h2>
            <p>Reserva ${extra} minutos extra según tu diagnóstico de entrada.</p>
            <a href="#opt-o0-diagnostico">Volver al diagnóstico</a>
          </section>` : ""}
          <section class="opt-section" aria-labelledby="opt-temario-heading">
            <h2 id="opt-temario-heading">Temario por módulos (O0–O12)</h2>
            <div class="opt-syllabus-grid">
              ${modulesHtml}
            </div>
          </section>

          <section class="opt-section opt-eval-grid" aria-labelledby="opt-eval-heading">
            <h2 id="opt-eval-heading">Evaluaciones del curso</h2>
            <div class="opt-eval-cards">
              <details class="opt-module-card" open>
                <summary class="opt-module-summary">
                  <span class="opt-module-title">Controles (C1–C7)</span>
                  <span class="opt-module-meta">50% de la nota final · Con ≥ ${formula.minControlsAvg || 50}</span>
                </summary>
                <ul class="opt-eval-list">${controlsHtml}</ul>
              </details>
              <details class="opt-module-card" open>
                <summary class="opt-module-summary">
                  <span class="opt-module-title">Proyectos aplicados (P1–P3)</span>
                  <span class="opt-module-meta">50% de la nota final · Pro ≥ ${formula.minProjectsAvg || 50}</span>
                </summary>
                <ul class="opt-eval-list">${projectsHtml}</ul>
              </details>
            </div>
          </section>
        </section>
      `
    );

    const expandAllBtn = els.article.querySelector("#opt-expand-all-btn");
    const collapseAllBtn = els.article.querySelector("#opt-collapse-all-btn");
    expandAllBtn?.addEventListener("click", () => {
      els.article.querySelectorAll("details[data-opt-module]").forEach((d) => { d.open = true; });
    });
    collapseAllBtn?.addEventListener("click", () => {
      els.article.querySelectorAll("details[data-opt-module]").forEach((d) => { d.open = false; });
    });
  }

  function inferLayoutMode(lesson) {
    const code = lesson.moduleCode || "";
    if (code === "O3" || code === "O6") return "grafico";
    if (code === "O4") return "simplex";
    if (code === "O1" || code === "O2") return "modelamiento";
    return "estandar";
  }

  function defaultSpecForLesson(lesson) {
    const layoutMode = inferLayoutMode(lesson);
    const spec = { layoutMode };
    if (layoutMode === "modelamiento") {
      spec.notacion = {
        summary: "Traducción estructurada desde el enunciado de ingeniería hacia parámetros, variables de decisión, restricciones y función objetivo.",
        formula: "min / max  Z = c^T x   sujeto a   A x <= b,   x >= 0",
        caption: "Esquema general de formulación",
        translationRows: [
          { enunciado: "Recursos disponibles o cotas de capacidad", ecuacion: "a_i^T x <= b_i", rol: "Restricción de capacidad" },
          { enunciado: "Decisión cuantitativa a determinar", ecuacion: "x_j >= 0", rol: "Variable de decisión" },
          { enunciado: "Métrica de costo, latencia o beneficio", ecuacion: "Z = sum_j c_j x_j", rol: "Función objetivo" },
        ],
      };
    } else if (layoutMode === "grafico") {
      spec.visualizacion = {
        title: `Región factible · ${lesson.code}`,
        summary: "Espacio principal para trazar restricciones lineales, identificar vértices y desplazar rectas de nivel.",
        vertices: [
          { label: "A", coords: "(0, 0)", z: "0", status: "Factible" },
          { label: "B", coords: "(x1*, x2*)", z: "Z*", optimal: true },
        ],
      };
    } else if (layoutMode === "simplex") {
      spec.ejemploResuelto = {
        statement: "Tabla Simplex inicial: identifica la columna entrante por costo reducido más favorable y la fila saliente por razón mínima.",
        tableau: {
          title: `Tabla Simplex · ${lesson.code}`,
          columns: ["Base", "x1", "x2", "s1", "s2", "LD"],
          rows: [
            ["s1", "2", "1", "1", "0", "8"],
            ["s2", "1", "2", "0", "1", "8"],
            ["Z", "-3", "-2", "0", "0", "0"],
          ],
          pivotRow: 0,
          pivotCol: 1,
          note: "La columna x1 entra a la base y la fila s1 sale por razón mínima (8/2 = 4 < 8/1 = 8).",
        },
        steps: [
          "Normalizar la fila pivote dividiendo por el elemento pivote.",
          "Anular el resto de la columna pivote mediante operaciones elementales de fila.",
        ],
      };
    }
    return spec;
  }

  function renderLesson(catalog, lesson, next) {
    const { els } = PyBook._ctx;
    const spec = (PyBook.optLessonSpecs && PyBook.optLessonSpecs[lesson.id]) || defaultSpecForLesson(lesson);
    PyBook.setSafeHtml(els.article, PyBook.optTemplates.renderLesson(catalog, lesson, { ...spec, nextLesson: next || spec.nextLesson }));
    els.article.querySelector(".opt-continue")?.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!PyBook.progress.getOptCompletedSet().has(lesson.id)) PyBook._toggleOptComplete();
    });
    if (typeof spec.mount === "function") spec.mount(els.article);
    PyBook.optVisualizations?.mount(els.article);
    PyBook.optReview?.mountLessonCalibration(els.article, lesson);
    const miniLab = els.article.querySelector("[data-opt-mini-lab]");
    const open = miniLab?.querySelector("[data-opt-mini-lab-open]");
    if (open && PyBook.optMiniLabs) open.addEventListener("click", () => {
      open.disabled = true;
      PyBook.optMiniLabs.mount(lesson.code, open, miniLab);
    });
  }

  async function renderAssessment(catalog, item) {
    const { els } = PyBook._ctx;
    if (item.type === "control") {
      if (PyBook.optControles) {
        await PyBook.optControles.render(catalog, item);
        return;
      }
      PyBook.setSafeHtml(
        els.article,
        PyBook.optTemplates.renderControl(catalog, item, {
          prepId: `opt-prep-${item.code.toLowerCase()}`,
        })
      );
      return;
    }
    if (PyBook.optProyectos) {
      await PyBook.optProyectos.render(catalog, item);
      return;
    }
    PyBook.setSafeHtml(els.article, PyBook.optTemplates.renderProject(catalog, item));
  }

  async function renderOptimizacionRoute(routeId, token) {
    const ctx = PyBook._ctx;
    if (!ctx) return false;
    const { els, expandedNodes, html } = ctx;
    const catalog = await ensureOptimizacionCatalog();
    if (token !== ctx.activeRenderToken) return true;

    const welcomeId = catalog?.welcomeId || "optimizacion-bienvenida";
    const classChain = catalog ? buildOrderedClassChain(catalog) : [];
    const controls = catalog?.controls || [];
    const projects = catalog?.projects || [];

    const lessonIdx = classChain.findIndex((item) => item.id === routeId);
    const controlIdx = controls.findIndex((item) => item.id === routeId);
    const projectIdx = projects.findIndex((item) => item.id === routeId);

    ctx.currentChapterId = routeId;
    document.body.dataset.course = "optimizacion";
    document.body.dataset.lessonId = routeId;
    expandedNodes.add("course-optimizacion");

    let pageTitle = "Optimización (INF30625)";
    if (routeId === "opt-certamen-final" && PyBook.optCertamenFinal) {
      pageTitle = "Certamen final integrador (Simulacro 90 min)";
      expandedNodes.add("opt-proyectos");
      setPrevNext(projects[projects.length - 1] || { id: welcomeId, title: "Bienvenida y temario" }, null);
      await PyBook.optCertamenFinal.render(catalog);
      if (token !== ctx.activeRenderToken) return true;
    } else if (routeId === "opt-o0-diagnostico" && PyBook.optO0Diagnostic) {
      pageTitle = "O0 · Diagnóstico de entrada (sin nota)";
      expandedNodes.add("opt-o0");
      setPrevNext({ id: welcomeId, title: "Bienvenida y temario" }, classChain[1] || null);
      PyBook.optO0Diagnostic.render(catalog);
    } else if (routeId === "opt-caso-telematico" && catalog) {
      pageTitle = "Caso integrador telemático";
      setPrevNext({ id: "opt-o12-2", title: "O12-2 · Defensa técnica" }, null);
      await PyBook.optProyectos.renderTelematics(catalog);
      if (token !== ctx.activeRenderToken) return true;
    } else if (routeId === "opt-encargos" && catalog) {
      pageTitle = "Modelado desde cero";
      setPrevNext({ id: welcomeId, title: "Bienvenida y temario" }, null);
      await PyBook.optProyectos.renderCreation(catalog);
      if (token !== ctx.activeRenderToken) return true;
    } else if (routeId === "opt-glosario" && catalog) {
      pageTitle = "Glosario de Optimización";
      setPrevNext(null, null);
      PyBook.setSafeHtml(els.article, html`
        <article class="opt-lesson-shell">
          <header class="opt-lesson-header">
            <h1>${pageTitle}</h1>
            <p><a href="#${welcomeId}">Volver al temario</a></p>
          </header>
          <section class="opt-meta-card opt-block">
            <h2>Notación</h2>
            <p>En las fórmulas, ⟦x_1⟧ identifica una variable por su índice y ⟦x_1 ≤ 10⟧ expresa un límite inclusivo.
            La flecha → indica el sentido de un arco o el orden de un paso.</p>
            <p>En Python se escriben <code data-opt-python>x_1</code> y <code data-opt-python>&lt;=</code>.</p>
            <h2>Términos en español e inglés</h2>
            <dl>${catalog.glossary.map((entry) => html`
              <dt><strong>${entry.term}</strong> · <span lang="en">${entry.english}</span></dt>
              <dd>${entry.definition} <a href="#${entry.lessonId}" aria-label="Ver en ${entry.lessonId.slice(4).toUpperCase()}">Ver clase</a></dd>
            `)}</dl>
          </section>
        </article>
      `);
    } else if (routeId === welcomeId && catalog) {
      pageTitle = "Optimización · Bienvenida y temario";
      setPrevNext(null, classChain[1] || null);
      renderWelcome(catalog);
    } else if (/^opt-(o\d+)-prep$/.test(routeId) && PyBook.optPrepModule) {
      const modId = routeId.replace(/-prep$/, "");
      const mod = (catalog?.modules || []).find((m) => m.id === modId);
      if (mod) {
        pageTitle = `${mod.code} · Preparación y banco`;
        expandedNodes.add(mod.id);
        setPrevNext(classChain[lessonIdx - 1] || null, classChain[lessonIdx + 1] || null);
        await PyBook.optPrepModule.render(catalog, mod);
        if (token !== ctx.activeRenderToken) return true;
      } else {
        pageTitle = "Módulo no encontrado";
      }
    } else if (lessonIdx > 0 && !classChain[lessonIdx].isPrep) {
      const lesson = classChain[lessonIdx];
      pageTitle = lesson.title;
      expandedNodes.add(lesson.moduleId);
      setPrevNext(classChain[lessonIdx - 1] || null, classChain[lessonIdx + 1] || null);
      renderLesson(catalog, lesson, classChain[lessonIdx + 1]);
    } else if (controlIdx >= 0) {
      const ctrl = controls[controlIdx];
      pageTitle = ctrl.title;
      expandedNodes.add("opt-controles");
      setPrevNext(
        controls[controlIdx - 1] || { id: welcomeId, title: "Bienvenida y temario" },
        controls[controlIdx + 1] || projects[0] || null
      );
      await renderAssessment(catalog, ctrl);
      if (token !== ctx.activeRenderToken) return true;
    } else if (projectIdx >= 0) {
      const proj = projects[projectIdx];
      pageTitle = proj.title;
      expandedNodes.add("opt-proyectos");
      setPrevNext(
        projects[projectIdx - 1] || controls[controls.length - 1] || { id: welcomeId, title: "Bienvenida y temario" },
        projects[projectIdx + 1] || null
      );
      await renderAssessment(catalog, proj);
      if (token !== ctx.activeRenderToken) return true;
    } else if (/^opt-prep-(c\d+|p\d+)$/.test(routeId)) {
      const code = routeId.replace("opt-prep-", "").toUpperCase();
      const target = controls.find((c) => c.code === code) || projects.find((p) => p.code === code);
      pageTitle = `Preparación · ${code}`;
      expandedNodes.add(target?.type === "proyecto" ? "opt-proyectos" : "opt-controles");
      setPrevNext(target || { id: welcomeId, title: "Bienvenida y temario" }, null);
      PyBook.setSafeHtml(
        els.article,
        PyBook.optTemplates.renderPrep(catalog, {
          title: `Preparación para ${target ? target.title : code}`,
          week: target?.week,
          targetId: target?.id,
          checklist: (target?.units || []).map((u) => `Repasar unidad ${u} y su ejercicio de comprobación.`),
          pitfalls: [
            "Omitir unidades o signos de no negatividad al formular.",
            "No verificar factibilidad de la solución antes de interpretar el óptimo.",
          ],
        })
      );
      if (target?.retrievalChecks?.length) {
        const section = document.createElement("section");
        section.className = "opt-meta-card opt-block";
        PyBook.setSafeHtml(section, html`
          <h2>Recuperación programada</h2>
          ${target.retrievalChecks.map((check) => html`
            <article>
              <h3>${check.lesson} · Semana ${check.week} · ${check.minutes} min</h3>
              <p>${check.prompt}</p>
              <details><summary>Revisar la pauta</summary><p>${check.answer}</p></details>
              <a href="#opt-${check.lesson.toLowerCase()}">Volver a la clase</a>
            </article>`)}
        `);
        els.article.querySelector(".opt-template-prep")?.append(section);
      }
      if (target?.type === "control" && PyBook.optReview) {
        const review = document.createElement("section");
        review.className = "opt-meta-card opt-block";
        review.dataset.optReview = "";
        els.article.querySelector(".opt-template-prep")?.append(review);
        PyBook.optReview.mount(catalog, target, review);
      }
    } else if (/^opt-resultado-(c\d+|p\d+)$/.test(routeId)) {
      const code = routeId.replace("opt-resultado-", "").toUpperCase();
      const target = controls.find((c) => c.code === code) || projects.find((p) => p.code === code);
      pageTitle = `Resultado · ${code}`;
      expandedNodes.add(target?.type === "proyecto" ? "opt-proyectos" : "opt-controles");
      setPrevNext(target || { id: welcomeId, title: "Bienvenida y temario" }, null);
      if (target?.type === "control" && PyBook.optControles) {
        PyBook.optControles.renderResult(catalog, target);
      } else {
        PyBook.setSafeHtml(
        els.article,
        PyBook.optTemplates.renderResult(catalog, {
          title: `Informe de desempeño · ${code}`,
          score: 0,
          minPass: 50,
          criteria: [
            { name: "Formulación", earned: 0, max: 50, feedback: "Pendiente de intento." },
            { name: "Resolución e interpretación", earned: 0, max: 50, feedback: "Pendiente de intento." },
          ],
          nextSteps: [`Completar las unidades ${(target?.units || []).join(", ")} y rendir ${code}.`],
        })
      );
      }
    } else {
      pageTitle = "Ruta no encontrada";
      setPrevNext({ id: welcomeId, title: "Bienvenida y temario" }, null);
      PyBook.setSafeHtml(
        els.article,
        html`
          <section class="callout" role="alert">
            <div class="callout-title">Ruta de Optimización no encontrada</div>
            <p>No existe una clase o evaluación registrada para <code>${routeId}</code>.</p>
            <p><a href="#${welcomeId}">Ir al temario de Optimización</a> · <a href="#portada">Volver a la portada</a></p>
          </section>
        `
      );
    }

    PyBook.optMath?.mount(els.article);
    els.topbarTitle.textContent = pageTitle;
    document.title = `${pageTitle} — LibroInteractivo`;
    PyBook.nav.closeMobileSidebar();
    PyBook.nav.renderSidebar();
    PyBook.progress.updateProgressUI();
    if (els.markCompleteBtn) {
      els.markCompleteBtn.hidden = routeId === welcomeId || /^opt-o\d+-prep$/.test(routeId) || (lessonIdx <= 0 && controlIdx < 0 && projectIdx < 0);
    }

    const wasInitial = ctx.isInitialPageLoad;
    ctx.isInitialPageLoad = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!wasInitial) {
      const h1 = els.article.querySelector("h1");
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      }
      PyBook.announce(`Vista cargada: ${pageTitle}`);
    }
    return true;
  }

  function ensureOptimizacionCatalog() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.optCatalog) return Promise.resolve(ctx.optCatalog);
    if (ctx.optCatalogPromise) return ctx.optCatalogPromise;
    ctx.optCatalogPromise = fetch("optimizacion/data/catalog.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.optCatalog = data || { welcomeId: "optimizacion-bienvenida", modules: [], controls: [], projects: [] };
        ctx.optLessons = (ctx.optCatalog.modules || []).flatMap((m) => m.lessons || []);
        return ctx.optCatalog;
      });
    return ctx.optCatalogPromise;
  }

  function renderOptimizacionOutline(catalog) {
    const ctx = PyBook._ctx;
    const { expandedNodes, html, raw } = ctx;
    if (!catalog) return raw("");
    const optDone = PyBook.progress.getOptCompletedSet();
    const welcomeId = catalog.welcomeId || "optimizacion-bienvenida";
    const isWelcome = welcomeId === ctx.currentChapterId;
    const parts = [
      html`
        <li>
          <div class="nav-row ${isWelcome ? "active" : ""}" data-chapter-row="${welcomeId}">
            <span class="nav-caret-spacer" aria-hidden="true"></span>
            <a href="#${welcomeId}" class="nav-label" data-id="${welcomeId}"${raw(isWelcome ? ' aria-current="page"' : "")}>Bienvenida y temario</a>
          </div>
        </li>
      `,
    ];

    for (const mod of catalog.modules || []) {
      const modExpanded = expandedNodes.has(mod.id);
      const lessons = mod.lessons || [];
      const modDone = lessons.length > 0 && lessons.every((l) => optDone.has(l.id));
      const modMark = modDone ? "✓" : "";
      const diagRow = mod.id === "opt-o0"
        ? html`
            <li>
              <div class="nav-row ${"opt-o0-diagnostico" === ctx.currentChapterId ? "active" : ""}" data-chapter-row="opt-o0-diagnostico">
                <span class="nav-caret-spacer" aria-hidden="true"></span>
                <a href="#opt-o0-diagnostico" class="nav-label" data-id="opt-o0-diagnostico"${raw("opt-o0-diagnostico" === ctx.currentChapterId ? ' aria-current="page"' : "")}>O0 · Diagnóstico (sin nota)</a>
              </div>
            </li>
          `
        : raw("");
      const lessonsHtml = lessons.map((lesson) => {
        const mark = optDone.has(lesson.id) ? "✓" : "";
        const isCurrent = lesson.id === ctx.currentChapterId;
        return html`
          <li>
            <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${lesson.id}">
              <span class="nav-caret-spacer" aria-hidden="true"></span>
              <a href="#${lesson.id}" class="nav-label" data-id="${lesson.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${lesson.shortTitle}</a>
              <span class="nav-status-icon" aria-hidden="true">${mark}</span>
            </div>
          </li>
        `;
      });
      parts.push(html`
        <li class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${mod.id}">
          <div class="nav-row is-module">
            <button type="button" class="nav-toggle-caret" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="nav-children-${mod.id}" aria-label="Expandir o colapsar ${mod.title}">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="nav-children-${mod.id}">${mod.title}</button>
            <span class="nav-status-icon" aria-hidden="true">${modMark}</span>
          </div>
          <ul id="nav-children-${mod.id}" class="nav-list nav-children">
            ${diagRow}${lessonsHtml}
            <li>
              <div class="nav-row ${`${mod.id}-prep` === ctx.currentChapterId ? "active" : ""}" data-chapter-row="${mod.id}-prep">
                <span class="nav-caret-spacer" aria-hidden="true"></span>
                <a href="#${mod.id}-prep" class="nav-label" data-id="${mod.id}-prep"${raw(`${mod.id}-prep` === ctx.currentChapterId ? ' aria-current="page"' : "")}>${mod.code} · Preparación</a>
              </div>
            </li>
          </ul>
        </li>
      `);
    }

    const renderEvalGroup = (groupId, title, items) => {
      if (!items || !items.length) return raw("");
      const expanded = expandedNodes.has(groupId);
      const groupDone = items.every((item) => optDone.has(item.id));
      const rows = items.map((item) => {
        const mark = optDone.has(item.id) ? "✓" : "";
        const isCurrent = item.id === ctx.currentChapterId;
        return html`
          <li>
            <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${item.id}">
              <span class="nav-caret-spacer" aria-hidden="true"></span>
              <a href="#${item.id}" class="nav-label" data-id="${item.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${item.shortTitle}</a>
              <span class="nav-status-icon" aria-hidden="true">${mark}</span>
            </div>
          </li>
        `;
      });
      return html`
        <li class="nav-group ${expanded ? "is-expanded" : ""}" data-node-id="${groupId}">
          <div class="nav-row is-module">
            <button type="button" class="nav-toggle-caret" aria-expanded="${expanded ? "true" : "false"}" aria-controls="nav-children-${groupId}" aria-label="Expandir o colapsar ${title}">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${expanded ? "true" : "false"}" aria-controls="nav-children-${groupId}">${title}</button>
            <span class="nav-status-icon" aria-hidden="true">${groupDone ? "✓" : ""}</span>
          </div>
          <ul id="nav-children-${groupId}" class="nav-list nav-children">
            ${rows}
          </ul>
        </li>
      `;
    };

    parts.push(renderEvalGroup("opt-controles", "Controles (C1–C7)", catalog.controls));
    parts.push(renderEvalGroup("opt-proyectos", "Proyectos (P1–P3)", catalog.projects));
    const isCf = "opt-certamen-final" === ctx.currentChapterId;
    parts.push(html`
      <li>
        <div class="nav-row ${isCf ? "active" : ""}" data-chapter-row="opt-certamen-final">
          <span class="nav-caret-spacer" aria-hidden="true"></span>
          <a href="#opt-certamen-final" class="nav-label" data-id="opt-certamen-final"${raw(isCf ? ' aria-current="page"' : "")}>Simulacro final 90 min (práctica)</a>
        </div>
      </li>
    `);
    return html`${parts}`;
  }

  PyBook._ensureOptimizacionCatalog = ensureOptimizacionCatalog;
  PyBook._renderOptimizacionOutline = renderOptimizacionOutline;
  PyBook._toggleOptComplete = () => {
    const ctx = PyBook._ctx;
    if (!ctx || typeof ctx.currentChapterId !== "string" || !ctx.currentChapterId.startsWith("opt-")) return false;
    const done = PyBook.progress.getOptCompletedSet();
    const willBeDone = !done.has(ctx.currentChapterId);
    if (willBeDone) done.add(ctx.currentChapterId);
    else done.delete(ctx.currentChapterId);
    PyBook.progress.saveOptCompletedSet(done);
    PyBook.nav.renderSidebar();
    PyBook.progress.updateProgressUI();
    PyBook.announce(willBeDone ? "Unidad de Optimización marcada como completada" : "Unidad de Optimización desmarcada");
    return true;
  };
  PyBook._renderOptimizacionRoute = renderOptimizacionRoute;
})();
