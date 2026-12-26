(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const PROGRESS_KEY = "pybook_tel335_progress_v1";
  const ATTEMPTS_KEY = "pybook_tel335_attempts_v1";
  const WELCOME_ID = "tel335-bienvenida";

  const moduleCache = new Map();
  let evalsCache = null;
  let activeExamTimerId = null;

  const EXAM_ATTEMPTS_KEY = "pybook_tel335_certamen_v1";
  const EXAM_REVIEW_KEY = "pybook_tel335_self_review_v1";

  function clearExamTimer() {
    if (activeExamTimerId) {
      clearInterval(activeExamTimerId);
      activeExamTimerId = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function parseExamDraft(raw) {
    try {
      const obj = JSON.parse(raw || "{}");
      return obj && typeof obj === "object" ? obj : {};
    } catch {
      return {};
    }
  }

  function examStorageAdapter() {
    return {
      KEYS: { CERTAMEN_ATTEMPTS: { key: EXAM_ATTEMPTS_KEY } },
      get(key, fallback) {
        return PyBook.storage?.get(key, fallback) ?? fallback;
      },
      set(key, val) {
        PyBook.storage?.set(key, val);
        return true;
      },
    };
  }

  function countKeywordHits(text, keywords) {
    const norm = String(text || "").toLowerCase();
    return (keywords || []).filter((kw) => norm.includes(String(kw).toLowerCase()));
  }

  function getCompletedSet() {
    const raw = PyBook.storage?.get(PROGRESS_KEY, []);
    return new Set(Array.isArray(raw) ? raw : []);
  }

  function saveCompletedSet(set) {
    PyBook.storage?.set(PROGRESS_KEY, [...set]);
  }

  function getAllAttempts() {
    const raw = PyBook.storage?.get(ATTEMPTS_KEY, {});
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  }

  function getLessonAttempt(lessonId, defaultOrder) {
    const all = getAllAttempts();
    const cur = all[lessonId];
    if (cur && Array.isArray(cur.order) && cur.order.length === defaultOrder.length) {
      return {
        order: cur.order,
        orderChecked: Boolean(cur.orderChecked),
        answers: cur.answers && typeof cur.answers === "object" ? cur.answers : {},
      };
    }
    return { order: [...defaultOrder], orderChecked: false, answers: {} };
  }

  function saveLessonAttempt(lessonId, state) {
    const all = getAllAttempts();
    all[lessonId] = {
      order: state.order,
      orderChecked: Boolean(state.orderChecked),
      answers: state.answers,
    };
    PyBook.storage?.set(ATTEMPTS_KEY, all);
  }

  function shuffledIndices(n) {
    if (n <= 1) return [0];
    const order = [];
    for (let i = 1; i < n; i += 2) order.push(i);
    for (let i = 0; i < n; i += 2) order.push(i);
    return order;
  }

  async function ensureTel335Catalog() {
    const ctx = PyBook._ctx;
    if (ctx?.tel335Catalog) return ctx.tel335Catalog;
    const res = await fetch("tel335/data/catalog.json");
    if (!res.ok) throw new Error(`HTTP ${res.status} al cargar tel335/data/catalog.json`);
    const catalog = await res.json();
    if (ctx) {
      ctx.tel335Catalog = catalog;
      ctx.tel335Lessons = (catalog.modules || []).flatMap((m) => m.lessons || []);
    }
    return catalog;
  }

  async function ensureModuleData(mod) {
    if (moduleCache.has(mod.id)) return moduleCache.get(mod.id);
    const res = await fetch(mod.dataFile);
    if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${mod.dataFile}`);
    const data = await res.json();
    moduleCache.set(mod.id, data);
    return data;
  }

  async function ensureEvaluations(catalog) {
    if (evalsCache) return evalsCache;
    const res = await fetch(catalog.evaluationsFile || "tel335/data/evaluaciones.json");
    if (!res.ok) throw new Error(`HTTP ${res.status} al cargar evaluaciones TEL-335`);
    const data = await res.json();
    evalsCache = Array.isArray(data.evaluations) ? data.evaluations : [];
    return evalsCache;
  }

  function flatRoutes(catalog) {
    const items = [];
    for (const mod of catalog?.modules || []) {
      for (const l of mod.lessons || []) {
        items.push({ kind: "lesson", id: l.id, title: `${l.code} · ${l.rawTitle}`, shortTitle: l.shortTitle, mod });
      }
    }
    for (const ev of catalog?.evaluations || []) {
      items.push({ kind: "eval", id: ev.id, title: `${ev.code} · ${ev.rawTitle}`, shortTitle: ev.shortTitle, ev });
    }
    return items;
  }

  function updateSidebarStats(catalog) {
    const lessons = (catalog?.modules || []).flatMap((m) => m.lessons || []);
    const total = lessons.length || 56;
    const doneSet = getCompletedSet();
    const done = lessons.filter((l) => doneSet.has(l.id)).length;
    const summaryEl = document.getElementById("tel335-progress-summary");
    const barEl = document.getElementById("tel335-progress-bar");
    if (summaryEl) summaryEl.textContent = `TEL-335: ${done}/${total}`;
    if (barEl) barEl.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
  }

  function setPrevNext(prev, next) {
    const els = PyBook._ctx?.els;
    if (!els) return;
    if (els.prevLink) {
      els.prevLink.href = prev ? `#${prev.id}` : "#";
      els.prevLink.classList.toggle("disabled", !prev);
      els.prevLink.setAttribute("aria-disabled", String(!prev));
    }
    if (els.prevTitle) els.prevTitle.textContent = prev ? prev.title : "—";
    if (els.nextLink) {
      els.nextLink.href = next ? `#${next.id}` : "#";
      els.nextLink.classList.toggle("disabled", !next);
      els.nextLink.setAttribute("aria-disabled", String(!next));
    }
    if (els.nextTitle) els.nextTitle.textContent = next ? next.title : "—";
  }

  function renderTel335Outline(catalog) {
    const ctx = PyBook._ctx;
    if (!ctx || !catalog) return "";
    const { expandedNodes, html, raw } = ctx;
    const doneSet = getCompletedSet();
    const isWelcome = ctx.currentChapterId === WELCOME_ID;

    const parts = [
      html`
        <li>
          <div class="nav-row ${isWelcome ? "active" : ""}" data-chapter-row="${WELCOME_ID}">
            <span class="nav-caret-spacer" aria-hidden="true"></span>
            <a href="#${WELCOME_ID}" class="nav-label" data-id="${WELCOME_ID}"${raw(isWelcome ? ' aria-current="page"' : "")}>Programa y calculadora</a>
            <span class="nav-status-icon" aria-hidden="true"></span>
          </div>
        </li>
      `,
    ];

    for (const mod of catalog.modules || []) {
      const lessons = mod.lessons || [];
      const modExpanded = expandedNodes.has(mod.id) || lessons.some((l) => l.id === ctx.currentChapterId);
      const modDone = lessons.length > 0 && lessons.every((l) => doneSet.has(l.id));
      const rows = lessons.map((lesson) => {
        const isCurrent = lesson.id === ctx.currentChapterId;
        const mark = doneSet.has(lesson.id) ? "✓" : "";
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
            <span class="nav-status-icon" aria-hidden="true">${modDone ? "✓" : ""}</span>
          </div>
          <ul id="nav-children-${mod.id}" class="nav-list nav-children">${rows}</ul>
        </li>
      `);
    }

    const evals = catalog.evaluations || [];
    if (evals.length) {
      const evalsExpanded = expandedNodes.has("tel335-evals") || evals.some((e) => e.id === ctx.currentChapterId);
      const evalsDone = evals.every((e) => doneSet.has(e.id));
      const evalRows = evals.map((ev) => {
        const isCurrent = ev.id === ctx.currentChapterId;
        const mark = doneSet.has(ev.id) ? "✓" : "";
        return html`
          <li>
            <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${ev.id}">
              <span class="nav-caret-spacer" aria-hidden="true"></span>
              <a href="#${ev.id}" class="nav-label" data-id="${ev.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${ev.shortTitle}</a>
              <span class="nav-status-icon" aria-hidden="true">${mark}</span>
            </div>
          </li>
        `;
      });
      parts.push(html`
        <li class="nav-group ${evalsExpanded ? "is-expanded" : ""}" data-node-id="tel335-evals">
          <div class="nav-row is-module">
            <button type="button" class="nav-toggle-caret" aria-expanded="${evalsExpanded ? "true" : "false"}" aria-controls="nav-children-tel335-evals" aria-label="Expandir o colapsar Certámenes y Proyecto">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${evalsExpanded ? "true" : "false"}" aria-controls="nav-children-tel335-evals">Certámenes y Proyecto</button>
            <span class="nav-status-icon" aria-hidden="true">${evalsDone ? "✓" : ""}</span>
          </div>
          <ul id="nav-children-tel335-evals" class="nav-list nav-children">${evalRows}</ul>
        </li>
      `);
    }

    return html`${parts}`;
  }

  function renderWelcome(catalog) {
    const els = PyBook._ctx?.els;
    if (!els?.article) return "TEL-335";
    const { html } = PyBook;
    const doneSet = getCompletedSet();
    const totalLessons = (catalog.modules || []).reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
    const doneLessons = (catalog.modules || []).flatMap((m) => m.lessons || []).filter((l) => doneSet.has(l.id)).length;

    const moduleCards = (catalog.modules || []).map((mod, idx) => {
      const done = (mod.lessons || []).filter((l) => doneSet.has(l.id)).length;
      const items = (mod.lessons || []).map((lesson) => {
        const isDone = doneSet.has(lesson.id);
        return html`
          <li class="opt-syllabus-item ${isDone ? "is-done" : ""}">
            <a href="#${lesson.id}" class="opt-syllabus-link">
              <span class="opt-syllabus-code">${lesson.code}</span>
              <span class="opt-syllabus-title">${lesson.rawTitle} (${lesson.durationMinutes} min)</span>
              <span class="opt-syllabus-status" aria-label="${isDone ? "Completada" : "Pendiente"}">${isDone ? "✓" : "→"}</span>
            </a>
          </li>
        `;
      });
      return html`
        <details class="opt-module-card"${PyBook.raw(idx < 2 ? " open" : "")}>
          <summary class="opt-module-summary">
            <span class="opt-module-summary-main">
              <span class="opt-module-title">${mod.title}</span>
              <span class="opt-module-meta">${mod.description}</span>
            </span>
            <span class="opt-badge opt-badge-official">${done}/${mod.lessons.length}</span>
          </summary>
          <ul class="opt-syllabus-list">${items}</ul>
        </details>
      `;
    });

    const evalRows = (catalog.evaluations || []).map((e) => html`
      <tr>
        <td><a href="#${e.id}">${e.shortTitle}</a></td>
        <td>${e.weightPercent}%</td>
        <td>${e.scope}</td>
      </tr>
    `);

    PyBook.setSafeHtml(
      els.article,
      html`
        <section class="opt-welcome tel335-welcome">
          <header class="opt-hero">
            <p class="opt-eyebrow">${catalog.course.code} · Curso completo</p>
            <h1>${catalog.course.title}</h1>
            <p class="opt-lead">${catalog.course.subtitle}</p>
            <div class="opt-stats-row">
              <span class="opt-stat-chip"><strong>Módulos:</strong> ${catalog.modules.length}</span>
              <span class="opt-stat-chip"><strong>Clases:</strong> ${totalLessons} (${catalog.course.totalMinutes} min)</span>
              <span class="opt-stat-chip"><strong>Progreso:</strong> ${doneLessons}/${totalLessons}</span>
            </div>
            <p class="tel335-data-note">${catalog.course.syllabusRef}</p>
            <div class="opt-hero-actions">
              <a href="#tel335-m01-l1" class="code-btn opt-primary-btn">Comenzar M01 · C1</a>
              <a href="#tel335-m02-l4" class="code-btn">Petición web (7 pasos)</a>
              <a href="#tel335-m08-l4" class="code-btn">Reintentos e idempotencia</a>
              <a href="#tel335-proyecto" class="code-btn">Proyecto (40%)</a>
            </div>
          </header>

          <section class="callout" aria-labelledby="tel335-eval-heading">
            <h2 id="tel335-eval-heading">Evaluación y calculadora de Promedio Semestral (UTFSM)</h2>
            <p>Fórmula oficial: <code>PS = C1×0,10 + C2×0,15 + C3×0,20 + T×0,15 + P×0,40</code>. Requisito adicional: promedio de certámenes &gt; 55 y PS ≥ 55.</p>
            <div class="tel335-table-wrap">
              <table class="tel335-table">
                <thead><tr><th scope="col">Instrumento</th><th scope="col">Peso</th><th scope="col">Alcance</th></tr></thead>
                <tbody>${evalRows}</tbody>
              </table>
            </div>
            <div class="tel335-action-row">
              <label>C1 <input id="tel335-g-c1" type="number" min="0" max="100" value="65" class="tel335-grade-input" /></label>
              <label>C2 <input id="tel335-g-c2" type="number" min="0" max="100" value="65" class="tel335-grade-input" /></label>
              <label>C3 <input id="tel335-g-c3" type="number" min="0" max="100" value="65" class="tel335-grade-input" /></label>
              <label>Talleres <input id="tel335-g-t" type="number" min="0" max="100" value="75" class="tel335-grade-input" /></label>
              <label>Proyecto <input id="tel335-g-p" type="number" min="0" max="100" value="75" class="tel335-grade-input" /></label>
              <button type="button" id="tel335-g-calc" class="code-btn opt-primary-btn">Calcular PS</button>
            </div>
            <p id="tel335-g-out" class="tel335-quiz-feedback" role="status" aria-live="polite"></p>
          </section>

          <section aria-labelledby="tel335-mapa-heading">
            <h2 id="tel335-mapa-heading">Mapa de los 14 módulos (56 clases)</h2>
            <div class="opt-syllabus-grid">${moduleCards}</div>
          </section>
        </section>
      `
    );

    const calc = () => {
      const val = (id) => Math.max(0, Math.min(100, Number(els.article.querySelector(`#${id}`)?.value || 0)));
      const c1 = val("tel335-g-c1"), c2 = val("tel335-g-c2"), c3 = val("tel335-g-c3"), t = val("tel335-g-t"), p = val("tel335-g-p");
      const ps = c1 * 0.1 + c2 * 0.15 + c3 * 0.2 + t * 0.15 + p * 0.4;
      const exAvg = (c1 + c2 + c3) / 3;
      const out = els.article.querySelector("#tel335-g-out");
      if (!out) return;
      const ok = ps >= 55 && exAvg > 55;
      out.textContent = `PS = ${ps.toFixed(1)} · Promedio certámenes = ${exAvg.toFixed(1)} → ${ok ? "Cumple requisitos académicos (recordar asistencia > 80%)." : "No cumple requisito (PS >= 55 y promedio certámenes > 55)."}`;
      out.className = `tel335-quiz-feedback ${ok ? "is-ok" : "is-err"}`;
    };
    els.article.querySelector("#tel335-g-calc")?.addEventListener("click", calc);
    calc();

    setPrevNext(null, { id: "tel335-m01-l1", title: "M01 · C1 · Problema, usuarios y necesidades" });
    return "TEL-335 · Diseño de Aplicaciones Web y Móviles";
  }

  function buildDiagramSvg(diagram) {
    const { html, raw } = PyBook;
    const steps = diagram.steps || [];
    const n = Math.max(1, steps.length);
    const boxW = n <= 5 ? 132 : 106;
    const gap = n <= 5 ? 24 : 18;
    const totalW = n * boxW + (n - 1) * gap + 40;
    const nodes = steps.map((s, idx) => {
      const x = 20 + idx * (boxW + gap);
      const ax1 = x + boxW + 2;
      const ax2 = x + boxW + gap - 4;
      const arrow = idx < n - 1
        ? html`
            <line x1="${ax1}" y1="68" x2="${ax2}" y2="68" class="tel335-svg-arrow" />
            <polygon points="${ax2 - 4},63 ${ax2 + 2},68 ${ax2 - 4},73" class="tel335-svg-arrowhead" />
          `
        : "";
      return html`
        <g class="tel335-svg-node${raw(idx === 0 ? " is-active" : "")}" data-step="${s.num}" role="button" tabindex="0" aria-label="Paso ${s.num}: ${s.title}">
          <rect x="${x}" y="28" width="${boxW}" height="80" rx="10" />
          <text x="${x + boxW / 2}" y="54" text-anchor="middle" class="tel335-svg-num">PASO ${s.num}</text>
          <text x="${x + boxW / 2}" y="76" text-anchor="middle" class="tel335-svg-title">${s.short}</text>
          <text x="${x + boxW / 2}" y="95" text-anchor="middle" class="tel335-svg-sub">${s.layer.length > 16 ? s.layer.slice(0, 15) + "…" : s.layer}</text>
        </g>
        ${arrow}
      `;
    });

    return html`
      <figure class="tel335-diagram-figure">
        <div class="tel335-diagram-scroll">
          <svg class="tel335-diagram-svg" viewBox="0 0 ${totalW} 136" role="img" aria-labelledby="tel335-svg-title tel335-svg-desc">
            <title id="tel335-svg-title">${diagram.title}</title>
            <desc id="tel335-svg-desc">${diagram.desc}</desc>
            ${nodes}
          </svg>
        </div>
        <figcaption>${diagram.title} — ${diagram.desc} Selecciona un nodo o botón para inspeccionar cada paso.</figcaption>
      </figure>
    `;
  }

  function renderLessonView(catalog, mod, lesson, prevRoute, nextRoute) {
    const els = PyBook._ctx?.els;
    if (!els?.article) return lesson.rawTitle;
    const { html, raw } = PyBook;
    const steps = lesson.diagram?.steps || [];
    const defaultOrder = shuffledIndices(lesson.practice.orderItems.length);
    const state = getLessonAttempt(lesson.id, defaultOrder);
    const done = getCompletedSet().has(lesson.id);

    const stepBtns = steps.map((s) => html`
      <button type="button" class="tel335-step-btn" data-step-select="${s.num}" aria-pressed="${String(s.num === 1)}">${s.num}. ${s.short}</button>
    `);

    const altList = steps.map((s) => html`
      <li><strong>Paso ${s.num} · ${s.title} (${s.layer}):</strong> ${s.detail} <em>Si falla:</em> ${s.failure}</li>
    `);

    const ths = (lesson.analysis.headers || []).map((h) => html`<th scope="col">${h}</th>`);
    const trs = (lesson.analysis.rows || []).map((r) => html`<tr>${r.map((c) => html`<td>${c}</td>`)}</tr>`);

    const snippetBlock = lesson.analysis.snippet
      ? html`
          <h3>${lesson.analysis.snippetLabel || "Ejemplo concreto"}</h3>
          <pre class="code-block"><code>${lesson.analysis.snippet}</code></pre>
        `
      : "";

    const quizBlocks = (lesson.practice.quiz || []).map((q) => {
      const opts = q.options.map((o) => html`
        <label class="tel335-quiz-option">
          <input type="radio" name="tel335-${lesson.id}-${q.id}" value="${o.id}" data-quiz-id="${q.id}"${raw(state.answers[q.id] === o.id ? " checked" : "")} />
          <span>${o.text}</span>
        </label>
      `);
      return html`
        <fieldset class="tel335-quiz-card">
          <legend>${q.prompt}</legend>
          <div class="tel335-quiz-options">${opts}</div>
          <p id="tel335-fb-${q.id}" class="tel335-quiz-feedback" role="status" aria-live="polite"></p>
        </fieldset>
      `;
    });

    const ts = lesson.timeSplit || { planteamiento: 5, explicacionVisual: 8, analisisCaso: 7, practica: 5 };

    PyBook.setSafeHtml(
      els.article,
      html`
        <div class="tel335-lesson">
          <header class="opt-hero">
            <p class="opt-eyebrow">${mod.title} · ${lesson.code}</p>
            <h1>${lesson.rawTitle}</h1>
            <p class="opt-lead">${lesson.summary}</p>
            <div class="opt-stats-row">
              <span class="opt-stat-chip"><strong>Total:</strong> ${lesson.durationMinutes} min</span>
              <span class="opt-stat-chip">Planteamiento ${ts.planteamiento} min</span>
              <span class="opt-stat-chip">Diagrama ${ts.explicacionVisual} min</span>
              <span class="opt-stat-chip">Análisis ${ts.analisisCaso} min</span>
              <span class="opt-stat-chip">Práctica ${ts.practica} min</span>
              <span class="opt-stat-chip">Ticket: <code>${lesson.problem.ticket}</code></span>
            </div>
          </header>

          <section class="callout">
            <h2>1 · Planteamiento del problema (${ts.planteamiento} min)</h2>
            <p><strong>${lesson.problem.title}.</strong> ${lesson.problem.body}</p>
          </section>

          <section>
            <h2>2 · Explicación visual interactiva (${ts.explicacionVisual} min)</h2>
            ${buildDiagramSvg(lesson.diagram)}
            <div class="tel335-stepper-controls">${stepBtns}</div>
            <div id="tel335-step-panel" class="callout tel335-step-panel" role="status" aria-live="polite"></div>
            <details class="tel335-details">
              <summary>Alternativa textual equivalente al diagrama (${steps.length} pasos)</summary>
              <ol class="tel335-alt-list">${altList}</ol>
            </details>
          </section>

          <section>
            <h2>3 · Comparativa y ejemplo (${ts.analisisCaso} min)</h2>
            <h3>${lesson.analysis.title}</h3>
            <div class="tel335-table-wrap">
              <table class="tel335-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>
            ${snippetBlock}
          </section>

          <section>
            <h2>4 · Práctica verificable (${ts.practica} min)</h2>
            <h3>Actividad A · ${lesson.practice.orderTitle}</h3>
            <p>Usa <strong>Subir</strong> y <strong>Bajar</strong> (compatible con teclado) para ordenar los pasos.</p>
            <ol id="tel335-order-list" class="tel335-order-list"></ol>
            <div class="tel335-action-row">
              <button type="button" id="tel335-check-order" class="code-btn opt-primary-btn">Comprobar orden</button>
              <button type="button" id="tel335-reset-order" class="code-btn">Mezclar de nuevo</button>
            </div>
            <p id="tel335-order-feedback" class="tel335-quiz-feedback" role="status" aria-live="polite"></p>

            <h3>Actividad B · Diagnóstico rápido (${lesson.practice.quiz.length} preguntas)</h3>
            <div class="tel335-quiz-list">${quizBlocks}</div>

            <div id="tel335-practice-summary" class="callout tel335-summary" role="status" aria-live="polite"></div>
            <div class="tel335-action-row">
              <button type="button" id="tel335-finish-lesson" class="code-btn opt-primary-btn">${done ? "Clase completada ✓ (desmarcar)" : "Marcar clase como completada"}</button>
              <a href="#${WELCOME_ID}" class="code-btn">Programa TEL-335</a>
            </div>
          </section>
        </div>
      `
    );

    wireLesson(lesson, state, catalog);
    setPrevNext(prevRoute, nextRoute);
    return `TEL-335 · ${lesson.code} · ${lesson.rawTitle}`;
  }

  function wireLesson(lesson, initialState, catalog) {
    const article = PyBook._ctx?.els?.article;
    if (!article) return;
    const steps = lesson.diagram.steps || [];
    const orderItems = lesson.practice.orderItems || [];
    const quiz = lesson.practice.quiz || [];
    const state = {
      order: [...initialState.order],
      orderChecked: Boolean(initialState.orderChecked),
      answers: { ...initialState.answers },
    };

    const stepPanel = article.querySelector("#tel335-step-panel");
    const selectStep = (num) => {
      const step = steps.find((s) => s.num === Number(num)) || steps[0];
      if (!step) return;
      article.querySelectorAll(".tel335-step-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(Number(b.dataset.stepSelect) === step.num));
      });
      article.querySelectorAll(".tel335-svg-node").forEach((g) => {
        g.classList.toggle("is-active", Number(g.dataset.step) === step.num);
      });
      if (stepPanel) {
        PyBook.setSafeHtml(
          stepPanel,
          PyBook.html`
            <div class="callout-title">Paso ${step.num} de ${steps.length} · ${step.title} (${step.layer})</div>
            <p>${step.detail}</p>
            <p><strong>Si falla aquí:</strong> ${step.failure}</p>
          `
        );
      }
    };
    article.querySelectorAll(".tel335-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectStep(btn.dataset.stepSelect));
    });
    article.querySelectorAll(".tel335-svg-node").forEach((node) => {
      node.addEventListener("click", () => selectStep(node.dataset.step));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectStep(node.dataset.step);
        }
      });
    });
    selectStep(1);

    const orderListEl = article.querySelector("#tel335-order-list");
    const orderFeedbackEl = article.querySelector("#tel335-order-feedback");
    const summaryEl = article.querySelector("#tel335-practice-summary");

    const isOrderExact = () => state.order.every((origIdx, pos) => origIdx === pos);

    const updateSummary = () => {
      if (!summaryEl) return;
      const orderOk = state.orderChecked && isOrderExact();
      const quizCorrect = quiz.filter((q) => Boolean(q.options.find((o) => o.id === state.answers[q.id])?.ok)).length;
      const quizAnswered = quiz.filter((q) => Boolean(state.answers[q.id])).length;
      const score = (orderOk ? 1 : 0) + quizCorrect;
      const maxScore = 1 + quiz.length;
      PyBook.setSafeHtml(
        summaryEl,
        PyBook.html`
          <div class="callout-title">Resumen de la práctica</div>
          <p><strong>Ordenamiento:</strong> ${state.orderChecked ? (orderOk ? "correcto (1/1)" : "por ajustar (0/1)") : "sin comprobar"} · <strong>Preguntas:</strong> ${quizCorrect}/${quiz.length} correctas (${quizAnswered}/${quiz.length} respondidas) · <strong>Total:</strong> ${score}/${maxScore}.</p>
        `
      );
    };

    const renderOrderFeedback = () => {
      if (!orderFeedbackEl) return;
      if (!state.orderChecked) {
        orderFeedbackEl.textContent = "";
        orderFeedbackEl.className = "tel335-quiz-feedback";
        return;
      }
      const wrongPos = state.order.findIndex((origIdx, pos) => origIdx !== pos);
      if (wrongPos === -1) {
        orderFeedbackEl.textContent = "Orden correcto. Todos los pasos están en secuencia.";
        orderFeedbackEl.className = "tel335-quiz-feedback is-ok";
      } else {
        orderFeedbackEl.textContent = `Revisa la posición ${wrongPos + 1}: debería ir «${orderItems[wrongPos]}».`;
        orderFeedbackEl.className = "tel335-quiz-feedback is-err";
      }
    };

    const renderOrderList = () => {
      if (!orderListEl) return;
      const itemsHtml = state.order.map((origIdx, pos) => {
        const label = orderItems[origIdx] || String(origIdx);
        const mark = state.orderChecked ? (origIdx === pos ? "✓" : "↺") : "";
        return PyBook.html`
          <li class="tel335-order-item">
            <span class="tel335-order-label"><strong>${pos + 1}.</strong> ${label}</span>
            <span class="tel335-order-actions">
              <span class="tel335-order-mark" aria-hidden="true">${mark}</span>
              <button type="button" class="code-btn" data-move-dir="-1" data-move-idx="${pos}" aria-label="Subir paso ${pos + 1}: ${label}"${PyBook.raw(pos === 0 ? " disabled" : "")}>Subir</button>
              <button type="button" class="code-btn" data-move-dir="1" data-move-idx="${pos}" aria-label="Bajar paso ${pos + 1}: ${label}"${PyBook.raw(pos === state.order.length - 1 ? " disabled" : "")}>Bajar</button>
            </span>
          </li>
        `;
      });
      PyBook.setSafeHtml(orderListEl, PyBook.html`${itemsHtml}`);
      orderListEl.querySelectorAll("button[data-move-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.moveIdx);
          const dir = Number(btn.dataset.moveDir);
          const target = idx + dir;
          if (target < 0 || target >= state.order.length) return;
          const next = [...state.order];
          [next[idx], next[target]] = [next[target], next[idx]];
          state.order = next;
          state.orderChecked = false;
          saveLessonAttempt(lesson.id, state);
          renderOrderList();
          renderOrderFeedback();
          updateSummary();
          const refocused = orderListEl.querySelector(`button[data-move-dir="${dir}"][data-move-idx="${target}"]`);
          refocused?.focus();
        });
      });
    };

    renderOrderList();
    renderOrderFeedback();

    article.querySelector("#tel335-check-order")?.addEventListener("click", () => {
      state.orderChecked = true;
      saveLessonAttempt(lesson.id, state);
      renderOrderList();
      renderOrderFeedback();
      updateSummary();
    });

    article.querySelector("#tel335-reset-order")?.addEventListener("click", () => {
      state.order = shuffledIndices(orderItems.length);
      state.orderChecked = false;
      saveLessonAttempt(lesson.id, state);
      renderOrderList();
      renderOrderFeedback();
      updateSummary();
    });

    const paintFb = (qid) => {
      const q = quiz.find((item) => item.id === qid);
      const fbEl = article.querySelector(`#tel335-fb-${qid}`);
      if (!q || !fbEl) return;
      const opt = q.options.find((o) => o.id === state.answers[qid]);
      if (!opt) { fbEl.textContent = ""; fbEl.className = "tel335-quiz-feedback"; return; }
      fbEl.textContent = opt.fb;
      fbEl.className = `tel335-quiz-feedback ${opt.ok ? "is-ok" : "is-err"}`;
    };
    quiz.forEach((q) => paintFb(q.id));
    article.querySelectorAll("input[data-quiz-id]").forEach((input) => {
      input.addEventListener("change", () => {
        state.answers[input.dataset.quizId] = input.value;
        saveLessonAttempt(lesson.id, state);
        paintFb(input.dataset.quizId);
        updateSummary();
      });
    });

    article.querySelector("#tel335-finish-lesson")?.addEventListener("click", () => {
      toggleTel335Complete();
      const btn = article.querySelector("#tel335-finish-lesson");
      if (btn) btn.textContent = getCompletedSet().has(lesson.id) ? "Clase completada ✓ (desmarcar)" : "Marcar clase como completada";
      updateSidebarStats(catalog);
    });

    updateSummary();
  }

  function renderExamView(catalog, ev, prevRoute, nextRoute) {
    const els = PyBook._ctx?.els;
    if (!els?.article) return ev.rawTitle;
    const { html, raw } = PyBook;
    const storage = examStorageAdapter();
    let activeVersion = "A";
    let reviewAttemptId = null;

    function buildExamObj(ver) {
      const vData = ev.versions?.[ver] || ev.versions?.A || { mcQuestions: [], devTasks: [] };
      const problemCount = (vData.mcQuestions?.length || 0) + (vData.devTasks?.length || 0);
      return {
        duracion: ev.duracionMin || 90,
        revision: ver === "B" ? 2 : 1,
        problemas: Array.from({ length: Math.max(1, problemCount) }, () => ({
          codigoInicial: JSON.stringify({ v: ver, choice: "", text: "" }),
        })),
      };
    }

    function getSession(ver) {
      const exam = buildExamObj(ver);
      return {
        exam,
        session: PyBook.certamenSession.createSession({
          storage,
          moduleId: ev.id,
          exam,
        }),
      };
    }

    function draw() {
      clearExamTimer();
      const { session } = getSession(activeVersion);
      const attempts = session.attempts();
      const activeAttempt = attempts.find((a) => a.estado === "en_curso") || null;
      const shownAttempt = reviewAttemptId
        ? attempts.find((a) => a.id === reviewAttemptId) || activeAttempt
        : activeAttempt || attempts[attempts.length - 1] || null;

      const effectiveVer = shownAttempt?.revision === 2 ? "B" : shownAttempt?.revision === 1 ? "A" : activeVersion;
      const verData = ev.versions?.[effectiveVer] || ev.versions?.A || { mcQuestions: [], devTasks: [] };
      const mcQs = verData.mcQuestions || [];
      const devTs = verData.devTasks || [];
      const isRunning = Boolean(shownAttempt && shownAttempt.estado === "en_curso");
      const isReviewed = Boolean(shownAttempt && shownAttempt.estado === "entregado");
      const remainingSec = isRunning ? PyBook.certamenSession.remaining(shownAttempt, Date.now()) : 0;

      const allReviews = storage.get(EXAM_REVIEW_KEY, {}) || {};
      const selfScores = (shownAttempt && allReviews[shownAttempt.id]) || {};

      const readDraft = (idx) => parseExamDraft(shownAttempt?.codigos?.[idx]);

      const breakdownHtml = (ev.timeBreakdown || []).map(
        (t) => html`<li><strong>${t.apartado}</strong>: ${t.minutos} min · ${t.puntaje} pts</li>`
      );

      const attemptBtns = attempts.map((a, i) => {
        const verLabel = a.revision === 2 ? "B" : "A";
        const statusLabel = a.estado === "en_curso" ? "en curso" : `entregado · ${a.total ?? 0}/40 auto`;
        return html`
          <button type="button" class="code-btn" data-t35-attempt="${a.id}" aria-pressed="${String(shownAttempt?.id === a.id)}">
            Intento ${i + 1} (Forma ${verLabel} · ${statusLabel})
          </button>
        `;
      });

      const mcBlocks = mcQs.map((q, qIdx) => {
        const draft = readDraft(qIdx);
        const picked = q.options.find((o) => o.id === draft.choice);
        const opts = q.options.map((o) => html`
          <label class="tel335-quiz-option">
            <input type="radio" name="t35-${ev.id}-${q.id}" value="${o.id}" data-t35-mc="${qIdx}"${raw(draft.choice === o.id ? " checked" : "")}${raw(!isRunning ? " disabled" : "")} />
            <span>${o.text}</span>
          </label>
        `);
        const fbHtml = isReviewed
          ? html`<p class="tel335-quiz-feedback ${picked?.ok ? "is-ok" : "is-err"}">${picked ? `${picked.ok ? "+10 pts" : "0 pts"} · ${picked.fb}` : "0 pts · Sin respuesta seleccionada."}</p>`
          : "";
        return html`
          <fieldset class="tel335-quiz-card">
            <legend>${q.prompt} (${q.points || 10} pts)</legend>
            <div class="tel335-quiz-options">${opts}</div>
            ${fbHtml}
          </fieldset>
        `;
      });

      const devBlocks = devTs.map((t, dIdx) => {
        const slotIdx = mcQs.length + dIdx;
        const draft = readDraft(slotIdx);
        const kwHits = countKeywordHits(draft.text, t.minKeywords);
        const selectedPts = Number(selfScores[t.id] ?? 0);
        const rubricHtml = isReviewed
          ? html`
              <details class="tel335-details" open>
                <summary>Pauta de corrección y autoevaluación (${t.points} pts)</summary>
                <p><strong>Criterio completo:</strong> ${t.rubric}</p>
                <p><em>${t.partialExample}</em></p>
                <p><strong>Pista léxica automática (solo referencia):</strong> ${kwHits.length}/${(t.minKeywords || []).length} conceptos clave mencionados.</p>
                <label>Puntaje autoevaluado:
                  <select class="tel335-rubric-select" data-t35-self="${t.id}">
                    <option value="0"${raw(selectedPts === 0 ? " selected" : "")}>0 pts · No logrado</option>
                    <option value="${Math.round(t.points / 2)}"${raw(selectedPts === Math.round(t.points / 2) ? " selected" : "")}>${Math.round(t.points / 2)} pts · Parcial</option>
                    <option value="${t.points}"${raw(selectedPts === t.points ? " selected" : "")}>${t.points} pts · Completo</option>
                  </select>
                </label>
              </details>
            `
          : "";
        return html`
          <article class="callout">
            <div class="callout-title">${t.title}</div>
            <p>${t.prompt}</p>
            <label for="t35-dev-${t.id}"><strong>Tu respuesta de desarrollo:</strong></label>
            <textarea id="t35-dev-${t.id}" class="tel335-textarea" data-t35-dev="${slotIdx}" placeholder="Escribe tu diagnóstico, diseño, criterios o prueba verificable..."${raw(!isRunning ? " disabled" : "")}>${draft.text || ""}</textarea>
            ${rubricHtml}
          </article>
        `;
      });

      const autoPts = isReviewed ? Number(shownAttempt.total || 0) : 0;
      const devPts = isReviewed ? devTs.reduce((sum, t) => sum + Number(selfScores[t.id] ?? 0), 0) : 0;
      const totalPts = autoPts + devPts;
      const passed = totalPts >= 55;

      const summaryHtml = isReviewed
        ? html`
            <section class="callout" role="status" aria-live="polite">
              <div class="callout-title">Resultado del intento · Forma ${effectiveVer}</div>
              <p>
                <strong>Parte I (auto-corregida):</strong> ${autoPts}/40 pts ·
                <strong>Parte II (rúbrica autoevaluada):</strong> ${devPts}/60 pts ·
                <strong>Total:</strong> ${totalPts}/100 pts →
                <strong class="${passed ? "tel335-quiz-feedback is-ok" : "tel335-quiz-feedback is-err"}">${passed ? "Sobre exigencia UTFSM (≥ 55)" : "Bajo exigencia UTFSM (< 55)"}</strong>
              </p>
            </section>
          `
        : "";

      const timerBar = isRunning
        ? html`
            <div class="tel335-exam-bar">
              <div class="certamen-clock">
                <span>Tiempo restante: </span>
                <time id="t35-exam-timer" role="timer" aria-label="Tiempo restante">${formatMMSS(remainingSec)}</time>
              </div>
              <span id="t35-save-status" role="status" aria-live="polite">Guardado automáticamente</span>
              <button type="button" id="t35-submit-exam" class="code-btn opt-primary-btn">Entregar y corregir</button>
            </div>
          `
        : "";

      PyBook.setSafeHtml(
        els.article,
        html`
          <article class="opt-lesson-shell tel335-lesson" data-tel335-certamen="${ev.id}">
            <header class="opt-hero">
              <p class="opt-eyebrow">TEL-335 · ${ev.code} (${ev.weightPercent}% del curso)</p>
              <h1>${ev.rawTitle}</h1>
              <p class="opt-lead">${ev.scope}</p>
            </header>

            <section class="opt-meta-grid">
              <div class="opt-meta-card">
                <h2>Desglose de tiempo (${ev.duracionMin} min · 100 pts)</h2>
                <ul>${breakdownHtml}</ul>
              </div>
              <div class="opt-meta-card">
                <h2>Control del certamen (${attempts.length}/3 intentos)</h2>
                <div class="tel335-action-row">
                  ${!activeAttempt
                    ? html`
                        <button type="button" class="code-btn ${activeVersion === "A" ? "opt-primary-btn" : ""}" data-t35-ver="A" aria-pressed="${String(activeVersion === "A")}">Forma A</button>
                        <button type="button" class="code-btn ${activeVersion === "B" ? "opt-primary-btn" : ""}" data-t35-ver="B" aria-pressed="${String(activeVersion === "B")}">Forma B</button>
                      `
                    : ""}
                  <button type="button" id="t35-start-exam" class="code-btn opt-primary-btn"${raw(attempts.length >= 3 && !activeAttempt ? " disabled" : "")}>
                    ${activeAttempt ? "Reanudar certamen en curso" : `Iniciar certamen (${ev.duracionMin} min)`}
                  </button>
                </div>
                ${attempts.length ? html`<div class="tel335-action-row">${attemptBtns}</div>` : ""}
              </div>
            </section>

            ${timerBar}
            ${summaryHtml}

            <section class="callout">
              <div class="callout-title">${verData.caseTitle}</div>
              <p>${verData.caseBrief}</p>
            </section>

            <section>
              <h2>Parte I · Selección múltiple con evidencia (40 pts · 25 min)</h2>
              <div class="tel335-quiz-list">${mcBlocks}</div>
            </section>

            <section>
              <h2>Parte II · Desarrollo estructurado con rúbrica (60 pts · 65 min)</h2>
              ${devBlocks}
            </section>

            <div class="tel335-action-row">
              <a href="#${WELCOME_ID}" class="code-btn">Volver al programa TEL-335</a>
            </div>
          </article>
        `
      );

      // Enlazar selectores de forma / intento
      els.article.querySelectorAll("button[data-t35-ver]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeVersion = btn.dataset.t35Ver;
          reviewAttemptId = null;
          draw();
        });
      });

      els.article.querySelectorAll("button[data-t35-attempt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          reviewAttemptId = btn.dataset.t35Attempt;
          draw();
        });
      });

      els.article.querySelector("#t35-start-exam")?.addEventListener("click", () => {
        const s = getSession(activeVersion).session;
        const started = s.start();
        reviewAttemptId = started.id;
        PyBook.announce?.(`Certamen ${ev.code} iniciado (${ev.duracionMin} minutos).`);
        draw();
      });

      if (isRunning && shownAttempt) {
        const currentCodes = shownAttempt.codigos.slice();
        const statusEl = els.article.querySelector("#t35-save-status");
        const persistCode = (slotIdx, patch) => {
          const prev = parseExamDraft(currentCodes[slotIdx]);
          currentCodes[slotIdx] = JSON.stringify({ ...prev, ...patch });
          session.save(shownAttempt.id, currentCodes);
          if (statusEl) statusEl.textContent = "Guardado ✓";
        };

        els.article.querySelectorAll("input[data-t35-mc]").forEach((inp) => {
          inp.addEventListener("change", () => persistCode(Number(inp.dataset.t35Mc), { choice: inp.value }));
        });
        els.article.querySelectorAll("textarea[data-t35-dev]").forEach((ta) => {
          ta.addEventListener("input", () => persistCode(Number(ta.dataset.t35Dev), { text: ta.value }));
        });

        const submitExam = () => {
          clearExamTimer();
          const frozen = session.freeze(shownAttempt.id, currentCodes);
          const scores = mcQs.map((q, qIdx) => {
            const d = parseExamDraft(frozen.codigos[qIdx]);
            const ok = Boolean(q.options.find((o) => o.id === d.choice)?.ok);
            return ok ? (q.points || 10) : 0;
          });
          session.recordGrade(shownAttempt.id, scores);
          const doneSet = getCompletedSet();
          doneSet.add(ev.id);
          saveCompletedSet(doneSet);
          updateSidebarStats(catalog);
          reviewAttemptId = shownAttempt.id;
          PyBook.announce?.("Certamen entregado y corregido.");
          draw();
        };

        els.article.querySelector("#t35-submit-exam")?.addEventListener("click", submitExam);

        const timerEl = els.article.querySelector("#t35-exam-timer");
        const warned = new Set();
        activeExamTimerId = setInterval(() => {
          const rem = PyBook.certamenSession.remaining(shownAttempt, Date.now());
          if (timerEl) timerEl.textContent = formatMMSS(rem);
          for (const mark of [1800, 600, 300, 60]) {
            if (rem <= mark && rem > mark - 2 && !warned.has(mark)) {
              warned.add(mark);
              PyBook.announce?.(`Quedan ${Math.round(mark / 60)} minutos en el certamen.`);
            }
          }
          if (rem <= 0) submitExam();
        }, 1000);
      }

      if (isReviewed && shownAttempt) {
        els.article.querySelectorAll("select[data-t35-self]").forEach((sel) => {
          sel.addEventListener("change", () => {
            const all = storage.get(EXAM_REVIEW_KEY, {}) || {};
            const cur = { ...(all[shownAttempt.id] || {}), [sel.dataset.t35Self]: Number(sel.value) };
            storage.set(EXAM_REVIEW_KEY, { ...all, [shownAttempt.id]: cur });
            draw();
          });
        });
      }
    }

    draw();
    setPrevNext(prevRoute, nextRoute);
    return `TEL-335 · ${ev.code} · ${ev.rawTitle}`;
  }

  function renderEvaluationView(catalog, ev, prevRoute, nextRoute) {
    if (ev.kind === "exam" && ev.versions) {
      return renderExamView(catalog, ev, prevRoute, nextRoute);
    }
    const els = PyBook._ctx?.els;
    if (!els?.article) return ev.rawTitle;
    const { html } = PyBook;
    const done = getCompletedSet().has(ev.id);

    const blocks = (ev.tasks || []).map((t) => html`
      <article class="callout">
        <div class="callout-title">${t.title}</div>
        <p>${t.prompt}</p>
        <details class="tel335-details">
          <summary>Pauta de corrección y ejemplo de respuesta parcial</summary>
          <p><strong>Criterio completo:</strong> ${t.rubric}</p>
          <p><em>${t.partialExample}</em></p>
        </details>
      </article>
    `);

    PyBook.setSafeHtml(
      els.article,
      html`
        <div class="tel335-lesson">
          <header class="opt-hero">
            <p class="opt-eyebrow">TEL-335 · ${ev.code} (${ev.weightPercent}%)</p>
            <h1>${ev.rawTitle}</h1>
            <p class="opt-lead">${ev.scope}</p>
          </header>
          <section class="callout">
            <div class="callout-title">${ev.caseTitle}</div>
            <p>${ev.caseBrief}</p>
          </section>
          <section>
            <h2>Consignas y rúbrica</h2>
            ${blocks}
          </section>
          <div class="tel335-action-row">
            <button type="button" id="tel335-finish-eval" class="code-btn opt-primary-btn">${done ? "Evaluación revisada ✓ (desmarcar)" : "Marcar como revisada"}</button>
            <a href="#${WELCOME_ID}" class="code-btn">Volver al programa TEL-335</a>
          </div>
        </div>
      `
    );

    els.article.querySelector("#tel335-finish-eval")?.addEventListener("click", () => {
      toggleTel335Complete();
      const btn = els.article.querySelector("#tel335-finish-eval");
      if (btn) btn.textContent = getCompletedSet().has(ev.id) ? "Evaluación revisada ✓ (desmarcar)" : "Marcar como revisada";
    });

    setPrevNext(prevRoute, nextRoute);
    return `TEL-335 · ${ev.code} · ${ev.rawTitle}`;
  }

  async function renderTel335Route(chapterId, myToken) {
    const ctx = PyBook._ctx;
    if (!ctx) return false;
    clearExamTimer();
    const { els, expandedNodes } = ctx;
    const catalog = await ensureTel335Catalog();
    if (myToken !== undefined && myToken !== ctx.activeRenderToken) return false;

    const routes = flatRoutes(catalog);
    const idx = routes.findIndex((r) => r.id === chapterId);
    const targetId = idx >= 0 ? chapterId : WELCOME_ID;
    ctx.currentChapterId = targetId;
    document.body.dataset.course = "tel335";
    expandedNodes.add("course-tel335");

    let pageTitle = "TEL-335";
    if (targetId === WELCOME_ID) {
      pageTitle = renderWelcome(catalog);
    } else {
      const entry = routes[idx];
      const prev = idx > 0 ? { id: routes[idx - 1].id, title: routes[idx - 1].title } : { id: WELCOME_ID, title: "TEL-335 · Programa" };
      const next = idx < routes.length - 1 ? { id: routes[idx + 1].id, title: routes[idx + 1].title } : null;
      if (entry.kind === "lesson") {
        expandedNodes.add(entry.mod.id);
        const modData = await ensureModuleData(entry.mod);
        if (myToken !== undefined && myToken !== ctx.activeRenderToken) return false;
        const lessonData = (modData.lessons || []).find((l) => l.id === entry.id);
        if (lessonData) pageTitle = renderLessonView(catalog, modData, lessonData, prev, next);
      } else {
        expandedNodes.add("tel335-evals");
        if (typeof PyBook.ensureCertamen === "function" && !PyBook.certamenSession) {
          await PyBook.ensureCertamen();
        }
        const evals = await ensureEvaluations(catalog);
        if (myToken !== undefined && myToken !== ctx.activeRenderToken) return false;
        const evData = evals.find((e) => e.id === entry.id);
        if (evData) pageTitle = renderEvaluationView(catalog, evData, prev, next);
      }
    }

    if (els.topbarTitle) els.topbarTitle.textContent = pageTitle;
    document.title = `${pageTitle} — LibroInteractivo`;
    updateSidebarStats(catalog);
    PyBook.nav?.renderSidebar?.();
    PyBook.progress?.updateProgressUI?.();

    const wasInitial = ctx.isInitialPageLoad;
    ctx.isInitialPageLoad = false;
    if (!wasInitial) {
      const h1 = els.article?.querySelector("h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
      PyBook.announce?.(`Vista cargada: ${pageTitle}`);
    }
    return true;
  }

  function toggleTel335Complete() {
    const ctx = PyBook._ctx;
    if (!ctx || typeof ctx.currentChapterId !== "string" || !ctx.currentChapterId.startsWith("tel335-")) return false;
    if (ctx.currentChapterId === WELCOME_ID) return false;
    const done = getCompletedSet();
    const willBeDone = !done.has(ctx.currentChapterId);
    if (willBeDone) done.add(ctx.currentChapterId);
    else done.delete(ctx.currentChapterId);
    saveCompletedSet(done);
    updateSidebarStats(ctx.tel335Catalog);
    PyBook.nav?.renderSidebar?.();
    PyBook.progress?.updateProgressUI?.();
    PyBook.announce?.(willBeDone ? "Elemento de TEL-335 marcado como completado" : "Elemento de TEL-335 desmarcado");
    return true;
  }

  PyBook._ensureTel335Catalog = ensureTel335Catalog;
  PyBook._renderTel335Outline = renderTel335Outline;
  PyBook._renderTel335Route = renderTel335Route;
  PyBook._toggleTel335Complete = toggleTel335Complete;
  PyBook._tel335Data = { PROGRESS_KEY, ATTEMPTS_KEY, WELCOME_ID, flatRoutes };
})();
