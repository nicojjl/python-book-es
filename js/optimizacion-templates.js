(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const DEFAULT_SECTION_ORDER = [
    "preguntaInicial",
    "intuicion",
    "notacion",
    "ejemploResuelto",
    "visualizacion",
    "practicaGuiada",
    "ejerciciosAutonomos",
    "resumen",
  ];

  const LAYOUT_PRESETS = {
    estandar: DEFAULT_SECTION_ORDER,
    grafico: [
      "preguntaInicial",
      "visualizacion",
      "intuicion",
      "notacion",
      "ejemploResuelto",
      "practicaGuiada",
      "ejerciciosAutonomos",
      "resumen",
    ],
    simplex: [
      "preguntaInicial",
      "ejemploResuelto",
      "visualizacion",
      "intuicion",
      "notacion",
      "practicaGuiada",
      "ejerciciosAutonomos",
      "resumen",
    ],
    modelamiento: [
      "preguntaInicial",
      "intuicion",
      "notacion",
      "ejemploResuelto",
      "visualizacion",
      "practicaGuiada",
      "ejerciciosAutonomos",
      "resumen",
    ],
  };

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

  function resolveSectionOrder(spec = {}) {
    if (Array.isArray(spec.sectionOrder) && spec.sectionOrder.length) {
      const seen = new Set();
      const custom = [];
      for (const key of spec.sectionOrder) {
        if (DEFAULT_SECTION_ORDER.includes(key) && !seen.has(key)) {
          seen.add(key);
          custom.push(key);
        }
      }
      for (const key of DEFAULT_SECTION_ORDER) {
        if (!seen.has(key)) custom.push(key);
      }
      return custom;
    }
    const mode = spec.layoutMode && LAYOUT_PRESETS[spec.layoutMode] ? spec.layoutMode : "estandar";
    return LAYOUT_PRESETS[mode];
  }

  function renderFormulaBlock(html, formula, caption = "") {
    if (!formula) return "";
    return html`
      <div class="opt-formula-wrap" role="region" aria-label="${caption || "Expresión matemática"}">
        ${caption ? html`<div class="opt-formula-caption">${caption}</div>` : ""}
        <div class="opt-formula-block" data-opt-math="block">${formula}</div>
      </div>
    `;
  }

  function renderMatrixReview(html, { caption, matrices, compact }) {
    return html`
      <div class="opt-formula-wrap opt-matrix-review">
        <h3>${caption}</h3>
        <div class="opt-matrix-parts">
          ${matrices.map(({ expression, label }) => html`
            <figure>
              <div class="opt-formula-block" data-opt-math="block">${expression}</div>
              <figcaption>${label}</figcaption>
            </figure>
          `)}
        </div>
        <p>Sistema compacto <span data-opt-math>${compact}</span></p>
      </div>
    `;
  }

  function renderModelReview(html, { caption, definitions, objective, constraints }) {
    return html`
      <div class="opt-model-review">
        <h3>${caption}</h3>
        <ul>${definitions.map(([label, equation]) => html`<li>${label} <span data-opt-math>${equation}</span></li>`)}</ul>
        <dl class="opt-model-equations">
          <div><dt>Minimizar</dt><dd><span data-opt-math>${objective}</span></dd></div>
          ${constraints.map(([formula, domain, meaning], index) => html`
            <div>
              <dt>${index === 0 ? "Sujeto a" : ""}</dt>
              <dd><span data-opt-math>${formula}</span> <span data-opt-math>${domain}</span><small>${meaning}</small></dd>
            </div>
          `)}
        </dl>
      </div>
    `;
  }

  function renderNotationRows(html, notation) {
    return html`
      <div class="opt-notation-sheet" role="group" aria-label="${notation.caption}">
        <p class="opt-notation-caption">${notation.caption}</p>
        <dl class="opt-notation-list">
          ${notation.rows.map(({ label, expression, code, description }) => html`
            <div class="opt-notation-row">
              <dt><span>${label}</span></dt>
              <dd>${code ? html`<code>${code}</code>` : html`<span data-opt-math>${expression}</span>`}</dd>
              <dd>${description}</dd>
            </div>
          `)}
        </dl>
      </div>
    `;
  }

  function renderTranslationTable(html, rows) {
    if (!Array.isArray(rows) || !rows.length) return "";
    return html`
      <div class="opt-table-wrap">
        <table class="opt-table opt-translation-table">
          <thead>
            <tr>
              <th scope="col">Enunciado</th>
              <th scope="col">Expresión matemática</th>
              <th scope="col">Rol en el modelo</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(
              (r) => html`
                <tr>
                  <td>${r.enunciado}</td>
                  <td><span class="opt-formula-inline" data-opt-math>${r.ecuacion}</span></td>
                  <td>${r.rol || "Restricción"}</td>
                </tr>
              `
            )}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSimplexTableau(html, tableau) {
    if (!tableau || !Array.isArray(tableau.columns) || !Array.isArray(tableau.rows)) return "";
    const pRow = Number.isInteger(tableau.pivotRow) ? tableau.pivotRow : -1;
    const pCol = Number.isInteger(tableau.pivotCol) ? tableau.pivotCol : -1;
    return html`
      <div class="opt-simplex-panel">
        ${tableau.title ? html`<div class="opt-panel-title">${tableau.title}</div>` : ""}
        <div class="opt-table-wrap">
          <table class="opt-table opt-simplex-table">
            <thead>
              <tr>
                ${tableau.columns.map((col, cIdx) => {
                  const isPCol = cIdx === pCol;
                  return html`<th scope="col" class="${isPCol ? "is-pivot-col" : ""}">${col}${isPCol ? html` <span class="opt-pivot-tag">Entra</span>` : ""}</th>`;
                })}
              </tr>
            </thead>
            <tbody>
              ${tableau.rows.map((row, rIdx) => {
                const isPRow = rIdx === pRow;
                return html`
                  <tr class="${isPRow ? "is-pivot-row" : ""}">
                    ${row.map((cell, cIdx) => {
                      const isPCol = cIdx === pCol;
                      const isPCell = isPRow && isPCol;
                      const cls = [isPRow ? "is-pivot-row" : "", isPCol ? "is-pivot-col" : "", isPCell ? "is-pivot-cell" : ""]
                        .filter(Boolean)
                        .join(" ");
                      if (cIdx === 0) {
                        return html`<th scope="row" class="${cls}">${cell}${isPRow ? html` <span class="opt-pivot-tag">Sale</span>` : ""}</th>`;
                      }
                      return html`<td class="${cls}"><code>${cell}</code>${isPCell ? html` <span class="opt-pivot-tag">Pivote</span>` : ""}</td>`;
                    })}
                  </tr>
                `;
              })}
            </tbody>
          </table>
        </div>
        ${tableau.note ? html`<p class="opt-panel-note">${tableau.note}</p>` : ""}
      </div>
    `;
  }

  function renderGraphStage(html, raw, graph) {
    if (!graph) return "";
    const vertices = Array.isArray(graph.vertices) ? graph.vertices : [];
    return html`
      <div class="opt-graph-stage">
        <div class="opt-panel-title">${graph.title || "Región factible y recta de nivel"}</div>
        <div class="opt-graph-canvas" id="${graph.mountId || "opt-graph-mount"}" role="region" aria-label="${graph.title || "Región factible"}">
          ${graph.svg ? raw(graph.svg) : html`<p class="opt-graph-placeholder">${graph.summary || "Espacio principal reservado para la región factible interactiva."}</p>`}
        </div>
        ${vertices.length
          ? html`
              <div class="opt-table-wrap">
                <table class="opt-table">
                  <thead>
                    <tr>
                      <th scope="col">Vértice</th>
                      <th scope="col">Coordenadas</th>
                      <th scope="col">Valor objetivo Z</th>
                      <th scope="col">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${vertices.map(
                      (v) => html`
                        <tr class="${v.optimal ? "is-optimal-row" : ""}">
                          <th scope="row">${v.label}</th>
                          <td><code>${v.coords}</code></td>
                          <td><code>${v.z}</code></td>
                          <td>${v.optimal ? "Óptimo" : v.status || "Factible"}</td>
                        </tr>
                      `
                    )}
                  </tbody>
                </table>
              </div>
            `
          : ""}
      </div>
    `;
  }

  function renderBreadcrumb(html, catalog, sectionLabel) {
    return html`
      <nav class="opt-breadcrumb" aria-label="Ruta del curso">
        <a href="#${catalog.welcomeId || "optimizacion-bienvenida"}">Optimización (INF30625)</a>
        <span aria-hidden="true"> / </span>
        <span>${sectionLabel}</span>
      </nav>
    `;
  }

  function renderLesson(catalog, lesson, spec = {}) {
    const { html, raw } = PyBook._ctx;
    const layoutMode = spec.layoutMode || "estandar";
    const pilot = lesson.lessonPilot || spec.lessonPilot;
    const sequence = lesson.sequence;
    const order = spec.lessonPilot ? DEFAULT_SECTION_ORDER : resolveSectionOrder(spec);
    const officialTags = (lesson.officialIds || []).length
      ? lesson.officialIds.map((id) => html`<span class="opt-tag">${id}</span>`)
      : [html`<span class="opt-tag">${categoryLabel(lesson.category)}</span>`];

    const blocks = {
      preguntaInicial: () => {
        const q = spec.preguntaInicial || {
          prompt: lesson.objetivoVerificable,
          context: `En esta clase abordarás ${lesson.rawTitle.toLowerCase()} desde un problema concreto de ingeniería.`,
        };
        return html`
          <section class="callout opt-block opt-block-pregunta" data-opt-section="preguntaInicial">
            <header class="opt-question-heading">
              <span class="opt-question-icon" aria-hidden="true">?</span>
              <h2>Pregunta inicial</h2>
              <span>Introducción · Motivación</span>
            </header>
            <p class="opt-question-prompt">${pilot?.motivation || q.prompt}</p>
            ${q.context ? html`<p class="opt-question-context">${q.context}</p>` : ""}
            ${q.translationRows ? renderTranslationTable(html, q.translationRows) : ""}
          </section>
        `;
      },
      intuicion: () => {
        const text = spec.intuicion || `La idea central de ${lesson.rawTitle} es traducir restricciones operativas y una meta cuantificable en una estructura matemática verificable.`;
        return html`
          <section class="opt-meta-card opt-block opt-block-intuicion" data-opt-section="intuicion">
            <h2>Intuición</h2>
            <p>${text}</p>
          </section>
        `;
      },
      notacion: () => {
        const n = spec.notacion || {};
        return html`
          <section class="opt-meta-card opt-block opt-block-notacion ${layoutMode === "modelamiento" ? "opt-focus-primary" : ""}" data-opt-section="notacion">
            <p class="opt-review-kicker">Repaso rápido</p>
            <h2>Notación y formulación</h2>
            ${n.summary ? html`<p>${n.summary}</p>` : ""}
            ${n.model ? renderModelReview(html, { ...n.model, caption: n.caption }) : n.matrices ? renderMatrixReview(html, n) : n.rows?.length
              ? renderNotationRows(html, n) : renderFormulaBlock(html, n.formula, n.caption || "Modelo matemático")}
            ${renderTranslationTable(html, n.translationRows)}
          </section>
        `;
      },
      ejemploResuelto: () => {
        const ex = spec.ejemploResuelto || {};
        const steps = Array.isArray(ex.steps) ? ex.steps : [];
        return html`
          <section class="opt-meta-card opt-block opt-block-ejemplo ${layoutMode === "simplex" ? "opt-focus-primary" : ""}" data-opt-section="ejemploResuelto">
            <h2>Ejemplo resuelto</h2>
            ${ex.statement ? html`<p>${ex.statement}</p>` : ""}
            ${renderSimplexTableau(html, ex.tableau)}
            ${steps.length ? html`<ol class="opt-step-list">${steps.map((s) => html`<li>${s}</li>`)}</ol>` : ""}
            ${ex.conclusion ? html`<p class="opt-conclusion"><strong>Conclusión:</strong> ${ex.conclusion}</p>` : ""}
            ${sequence ? html`
              <h3>Caso resuelto paso a paso</h3>
              <p>${sequence.full.statement}</p>
              <p>${sequence.full.prompt}</p>
              <p><strong>Resultado</strong> ${sequence.full.answer}</p>
              ${sequence.contrast ? html`
                <div class="opt-ex-card" data-opt-self-explain>
                  <p class="opt-review-kicker">Explica y compara</p>
                  <p>${sequence.explanation.prompt}</p>
                  <details><summary>Ver justificación</summary><p>${sequence.explanation.answer}</p></details>
                  <p><strong>Caso de contraste</strong> ${sequence[sequence.contrast.stage].statement}</p>
                  <p>${sequence.contrast.question}</p>
                  <details><summary>Ver comparación</summary>
                    <p>${sequence[sequence.contrast.stage].answer}</p>
                    <p>${sequence.contrast.answer}</p>
                  </details>
                </div>` : ""}` : ""}
          </section>
        `;
      },
      visualizacion: () => {
        const viz = spec.visualizacion || {
          title: `Visualización · ${lesson.code}`,
          summary: `Espacio visual para explorar ${lesson.rawTitle}.`,
        };
        if (viz.interactiveMountId) {
          return html`
            <section class="opt-meta-card opt-block opt-block-visualizacion" data-opt-section="visualizacion">
              <h2>${viz.title || "Visualización interactiva"}</h2>
              ${viz.summary ? html`<p>${viz.summary}</p>` : ""}
              ${PyBook.optVisualizations?.render(html, viz.interactiveMountId) ?? html`<div id="${viz.interactiveMountId}" class="opt-interactive-mount"></div>`}
            </section>
          `;
        }
        return html`
          <section class="opt-block opt-block-visualizacion ${layoutMode === "grafico" ? "opt-focus-primary" : ""}" data-opt-section="visualizacion">
            ${viz.tableau ? renderSimplexTableau(html, viz.tableau) : renderGraphStage(html, raw, viz)}
          </section>
        `;
      },
      practicaGuiada: () => {
        const g = spec.practicaGuiada || {
          prompt: lesson.practica,
          hint: "Verifica unidades, sentido de desigualdades y variables básicas antes de iterar.",
        };
        return html`
          <section class="opt-meta-card opt-block opt-block-practica" data-opt-section="practicaGuiada">
            <p class="opt-review-kicker">Práctica guiada</p>
            <p>${g.prompt}</p>
            ${g.interactiveMountId ? (PyBook.optVisualizations?.render(html, g.interactiveMountId) ?? html`<div id="${g.interactiveMountId}" class="opt-interactive-mount"></div>`) : ""}
            ${g.hint ? html`<details class="opt-hint-details"><summary>Ver pista</summary><p>${g.hint}</p></details>` : ""}
          </section>
        `;
      },
      ejerciciosAutonomos: () => {
        if (spec.ejerciciosMountId) {
          return html`
            <section class="opt-meta-card opt-block opt-block-autonomos" data-opt-section="ejerciciosAutonomos" data-opt-activity="${lesson.ejercicioComprobacion}">
              <h2>Ejercicios autónomos</h2>
              <div id="${spec.ejerciciosMountId}" class="opt-interactive-mount"></div>
            </section>
          `;
        }
        const items = Array.isArray(spec.ejerciciosAutonomos) && spec.ejerciciosAutonomos.length
          ? spec.ejerciciosAutonomos
          : [{ id: lesson.ejercicioComprobacion, prompt: lesson.objetivoVerificable }];
        return html`
          <section class="opt-meta-card opt-block opt-block-autonomos" data-opt-section="ejerciciosAutonomos" data-opt-activity="${lesson.ejercicioComprobacion}">
            <h2>Ejercicios autónomos</h2>
            <ul class="opt-exercise-list">
              ${items.map(
                (item) => html`<li><code>${item.id}</code> — ${item.prompt}</li>`
              )}
            </ul>
          </section>
        `;
      },
      resumen: () => {
        const points = pilot?.recap || (Array.isArray(spec.resumen) && spec.resumen.length
          ? spec.resumen
          : [
              `Objetivo: ${lesson.objetivoVerificable}`,
              `Práctica asociada: ${lesson.practica}`,
              `Evaluación: ${lesson.evaluacion}`,
            ]);
        return html`
          <section class="callout opt-block opt-block-resumen" data-opt-section="resumen">
            <p class="opt-summary-kicker">Conclusión · ${lesson.code}</p>
            <h2>Resumen y cierre</h2>
            <ul class="opt-summary-list">
              ${points.map((point) => html`
                <li>
                  <span class="opt-summary-check" aria-hidden="true">✓</span>
                  <div>${point.title ? html`<strong>${point.title}</strong>` : ""}<p>${point.text ?? point}</p></div>
                </li>
              `)}
            </ul>
            ${lesson.practiceRoute ? html`<p><a href="#${lesson.practiceRoute}">Practicar · ${lesson.practica}</a></p>` : ""}
            ${spec.cierre ? html`<p class="opt-cierre-note"><strong>Cierre</strong> ${spec.cierre.replace(/^Cierre:\s*/i, "")}</p>` : ""}
            ${spec.nextLesson && !pilot ? html`<p><a href="#${spec.nextLesson.id}" class="code-btn opt-primary-btn opt-continue">✓ Marcar completada y continuar <span aria-hidden="true">→</span></a></p>` : ""}
          </section>
        `;
      },
    };

    const renderedSections = order
      .filter((key) => {
        if (spec.hiddenSections && spec.hiddenSections.includes(key)) return false;
        return typeof blocks[key] === "function";
      })
      .map((key) => html`${blocks[key]()}
        ${key === "ejemploResuelto" && sequence ? html`
          <section class="opt-meta-card opt-block" data-opt-section="ejemploIncompleto">
            <h2>Completa el paso</h2>
            <p>${sequence.guided.statement}</p>
            <p>${sequence.guided.prompt}</p>
            <details><summary>Comparar con el paso resuelto</summary><p>${sequence.guided.answer}</p></details>
            ${sequence.contrast ? "" : html`<p>${sequence.explanation.prompt}</p>
            <details><summary>Comparar con la explicación experta</summary><p>${sequence.explanation.answer}</p></details>`}
          </section>` : ""}
        ${key === "ejerciciosAutonomos" && lesson.miniLab ? html`
          <section class="opt-meta-card opt-block" data-opt-mini-lab>
            <h2>Mini-lab de Python</h2>
            <button type="button" class="code-btn" data-opt-mini-lab-open>Empezar práctica</button>
            <p role="status" aria-live="polite"></p>
          </section>` : ""}
        ${key === "ejerciciosAutonomos" && lesson.extension ? html`
          <section class="opt-meta-card opt-block" data-opt-section="extension">
            <h2>${lesson.extension.title}</h2>
            <p>${lesson.extension.example}</p>
            <p>${lesson.extension.rule}</p>
            <p class="opt-review-kicker">Práctica de aplicación</p><p>${lesson.extension.practice}</p>
            <details><summary>Ver solución</summary><p>${lesson.extension.answer}</p></details>
          </section>` : ""}
        ${key === "ejerciciosAutonomos" && sequence ? html`
          <section class="opt-meta-card opt-block" data-opt-section="problemaTransferencia">
            <h2>Problema nuevo sin pistas</h2>
            ${sequence.new.level ? html`<p class="opt-review-kicker">Transferencia ${sequence.new.level}</p>` : ""}
            <p>${sequence.new.statement}</p>
            <p>${sequence.new.prompt}</p>
            <details><summary>Verificar después de resolver</summary><p>${sequence.new.answer}</p></details>
          </section>` : ""}
        ${key === "ejerciciosAutonomos" && pilot ? html`
          <section class="opt-meta-card opt-block" data-opt-section="errorComun" aria-label="Error común">
            ${spec.lessonPilot ? html`<h2>Error común</h2>` : html`<p class="opt-review-kicker">Error común</p>`}
            ${pilot.errorId ? renderRemediation(catalog, pilot) : html`<p>${pilot.error}</p>`}
          </section>` : ""}
        ${key === "resumen" && pilot ? html`
          <section class="opt-meta-card opt-block" data-opt-section="ticketSalida">
            <h2>Ticket de salida</h2>
            <ol>${pilot.ticket.map(([prompt, answer]) => html`<li>
              <p>${prompt}</p><details><summary>Ver respuesta</summary><p>${answer}</p></details>
            </li>`)}</ol>
            ${spec.nextLesson ? html`<a href="#${spec.nextLesson.id}" class="code-btn opt-primary-btn opt-continue">✓ Marcar completada y continuar →</a>` : ""}
          </section>` : ""}
        ${key === "ejemploResuelto" && spec.guidedProof ? html`
          <details class="opt-meta-card opt-block" data-opt-proof>
            <summary>Demostración guiada · ${spec.guidedProof.title}</summary>
            <p>${spec.guidedProof.claim}</p>
            <ol>${spec.guidedProof.gaps.map((gap, i) => html`<li>
              <label>${gap}<textarea class="opt-solver-textarea" rows="2"></textarea></label>
              <details><summary>Ver este paso</summary><p>${spec.guidedProof.solution[i]}</p></details>
            </li>`)}</ol>
            <p><strong>Demuestra o refuta</strong> ${spec.guidedProof.challenge}</p>
            <details><summary>Ver pauta</summary><p>${spec.guidedProof.answer}</p></details>
          </details>` : ""}
        ${key === "ejemploResuelto" && spec.advancedNote ? html`
          <details class="opt-meta-card opt-block" id="${spec.advancedNote.id || "extension-avanzada"}">
            <summary>Extensión avanzada · ${spec.advancedNote.title}</summary>
            ${spec.advancedNote.paragraphs.map((paragraph) => html`<p>${paragraph}</p>`)}
            ${spec.advancedNote.code ? html`<pre><code class="language-python">${spec.advancedNote.code}</code></pre>` : ""}
            ${spec.advancedNote.prompt ? html`<p>${spec.advancedNote.prompt}</p>
              <details><summary>Ver respuesta</summary><p>${spec.advancedNote.answer}</p></details>` : ""}
            ${spec.advancedNote.link ? html`<a href="#${spec.advancedNote.link.id}">${spec.advancedNote.link.label}</a>` : ""}
          </details>` : ""}
        ${key === "ejemploResuelto" && spec.computationalPrimer ? html`
          <section class="opt-meta-card opt-block" aria-label="${spec.computationalPrimer.title}">
            <h2>${spec.computationalPrimer.title}</h2>
            <ol>${spec.computationalPrimer.steps.map((step) => html`<li>${step}</li>`)}</ol>
            <pre><code class="language-python">${spec.computationalPrimer.code}</code></pre>
          </section>` : ""}`);

    return html`
      <article class="opt-lesson-shell opt-layout-${layoutMode}">
        ${renderBreadcrumb(html, catalog, lesson.moduleTitle)}
        <header class="opt-lesson-header">
          <div class="opt-lesson-badges">
            <span class="${categoryBadgeClass(lesson.category)}">${categoryLabel(lesson.category)}</span>
            <span class="opt-tag">${formatWeeks(lesson.weeks)}</span>
            ${officialTags}
          </div>
          <h1>${lesson.title}</h1>
          <p><a href="#opt-glosario">Glosario de Optimización</a></p>
          ${lesson.alignment ? html`<p class="opt-lead"><strong>Objetivo</strong> ${lesson.objetivoVerificable}</p>` : ""}
          ${pilot ? "" : html`<p class="opt-prereq-inline">
            <strong>Prerrequisitos:</strong> ${(lesson.prerrequisitos || []).join(" · ") || "Ninguno"}
          </p>`}
        </header>
        <div class="opt-sections-flow" ${pilot ? html`data-opt-pilot="v2"` : ""}>
          ${pilot ? html`<section class="opt-meta-card opt-block" data-opt-section="mapaPrerrequisitos">
            <h2>Mapa de prerrequisitos</h2>
            <ul>${lesson.prerequisiteMap.map(({ source, skill }) => html`<li>
              ${source.startsWith("O") ? html`<a href="#opt-${source.toLowerCase()}">${source}</a>` : html`<strong>${source}</strong>`}
              <span> · ${skill}</span>
            </li>`)}</ul>
          </section>` : ""}
          ${spec.introduccion ? html`
            <section class="opt-introduction" aria-label="Introducción">
              <p class="opt-review-kicker">Clase ${lesson.code} · Introducción</p>
              <h2>Introducción</h2>
              <p class="opt-intro-lead">${spec.introduccion.lead}</p>
              <div class="opt-intro-layout">
                <div class="opt-intro-reading">
                  ${spec.introduccion.sections.map(({ title, paragraphs }) => html`
                    <section>
                      <h3>${title}</h3>
                      ${paragraphs.map((paragraph) => html`<p>${paragraph}</p>`)}
                    </section>
                  `)}
                </div>
                <aside class="opt-intro-aside" aria-label="Apoyo visual">
                  ${lesson.id === "opt-o0-2" ? html`
                    <figure class="opt-intro-figure">
                      <img src="optimizacion/semiplano.svg" width="270" height="290"
                        alt="Región factible triangular con vértices (0,0), (5,0) y (0,10). El punto (3,4) está en la frontera y (4,4) queda fuera.">
                      <figcaption>El límite de capacidad en el primer cuadrante.</figcaption>
                    </figure>` : ""}
                  <div class="opt-intro-map">
                    <p class="opt-review-kicker">Claves del ejemplo</p>
                    <dl>${spec.introduccion.summary.map((item) => {
                      const colon = item.indexOf(": ");
                      return html`<div><dt>${item.slice(0, colon)}</dt><dd>${item.slice(colon + 2)}</dd></div>`;
                    })}</dl>
                  </div>
                </aside>
              </div>
            </section>
          ` : ""}
          ${renderedSections}
        </div>
      </article>
    `;
  }

  function renderRemediation(catalog, option) {
    const mistake = catalog.misconceptions?.[option?.errorId];
    if (!mistake) return "";
    const { html } = PyBook._ctx;
    const unit = mistake.lesson.split("-")[0].toLowerCase();
    return html`
      <p><strong>Qué revisar</strong> ${mistake.title}.</p>
      <p><a href="#opt-${mistake.lesson.toLowerCase()}">Repasar <code>${mistake.lesson}</code></a> ·
        <a href="#opt-${unit}-prep">Practicar <code>${mistake.practice}</code></a></p>`;
  }

  function renderPrep(catalog, prepSpec) {
    const { html } = PyBook._ctx;
    const targetHref = prepSpec.targetId ? `#${prepSpec.targetId}` : `#${catalog.welcomeId || "optimizacion-bienvenida"}`;
    return html`
      <article class="opt-lesson-shell opt-template-prep">
        ${renderBreadcrumb(html, catalog, "Preparación evaluativa")}
        <header class="opt-lesson-header">
          <div class="opt-lesson-badges">
            <span class="opt-badge opt-badge-prep">Preparación</span>
            ${prepSpec.week ? html`<span class="opt-tag">Semana ${prepSpec.week}</span>` : ""}
          </div>
          <h1>${prepSpec.title}</h1>
          <p class="opt-lead">${prepSpec.summary || "Guía de repaso y verificación previa a la evaluación."}</p>
        </header>
        <section class="opt-meta-grid">
          <div class="opt-meta-card">
            <h2>Lista de verificación</h2>
            <ul>${(prepSpec.checklist || []).map((item) => html`<li>${item}</li>`)}</ul>
          </div>
          <div class="opt-meta-card">
            <h2>Errores frecuentes a evitar</h2>
            <ul>${(prepSpec.pitfalls || []).map((item) => html`<li>${item}</li>`)}</ul>
          </div>
        </section>
        ${prepSpec.warmupFormula ? renderFormulaBlock(html, prepSpec.warmupFormula, "Ejercicio de calentamiento") : ""}
        <p><a href="${targetHref}" class="code-btn opt-primary-btn">Ir a la evaluación →</a></p>
      </article>
    `;
  }

  function renderControl(catalog, ctrl, spec = {}) {
    const { html } = PyBook._ctx;
    const unitLinks = (ctrl.units || []).map((unitCode) => {
      const mod = (catalog.modules || []).find((m) => m.code === unitCode);
      const targetId = mod?.lessons?.[0]?.id || catalog.welcomeId || "optimizacion-bienvenida";
      return html`<li><a href="#${targetId}">${mod ? mod.title : unitCode}</a></li>`;
    });
    const questions = Array.isArray(spec.items) ? spec.items : [
      { label: "Ítem 1 · Modelamiento y formulación", points: 50, prompt: ctrl.focus },
      { label: "Ítem 2 · Resolución y verificación", points: 50, prompt: "Justifica cada paso y verifica factibilidad e interpretación." },
    ];
    return html`
      <article class="opt-lesson-shell opt-template-control">
        ${renderBreadcrumb(html, catalog, "Controles (Con · 50%)")}
        <header class="opt-lesson-header">
          <div class="opt-lesson-badges">
            <span class="opt-badge opt-badge-official">Control ${ctrl.code}</span>
            <span class="opt-tag">Semana ${ctrl.week}</span>
            ${(ctrl.officialIds || []).map((id) => html`<span class="opt-tag">${id}</span>`)}
          </div>
          <h1>${ctrl.title}</h1>
          <p class="opt-lead">Regla INF30625: promedio de controles Con ≥ 50 para aprobar el componente teórico.</p>
        </header>
        <section class="opt-meta-grid">
          <div class="opt-meta-card">
            <h2>Unidades evaluadas</h2>
            <ul>${unitLinks}</ul>
          </div>
          <div class="opt-meta-card">
            <h2>Estructura del control</h2>
            <ul>
              ${questions.map((q) => html`<li><strong>${q.label}</strong> (${q.points} pts): ${q.prompt}</li>`)}
            </ul>
          </div>
        </section>
        ${spec.prepId ? html`<p><a href="#${spec.prepId}" class="code-btn">Abrir guía de preparación</a></p>` : ""}
      </article>
    `;
  }

  function renderResult(catalog, resultSpec) {
    const { html } = PyBook._ctx;
    const score = Number(resultSpec.score ?? 0);
    const minPass = Number(resultSpec.minPass ?? 50);
    const passed = score >= minPass;
    const criteria = Array.isArray(resultSpec.criteria) ? resultSpec.criteria : [];
    return html`
      <article class="opt-lesson-shell opt-template-result">
        ${renderBreadcrumb(html, catalog, "Resultado e informe")}
        <header class="opt-lesson-header">
          <div class="opt-lesson-badges">
            <span class="${passed ? "opt-badge opt-badge-official" : "opt-badge opt-badge-ext"}">${passed ? "Aprobado" : "Requiere refuerzo"}</span>
            <span class="opt-tag">Puntaje: ${score}/100 (mínimo ${minPass})</span>
          </div>
          <h1>${resultSpec.title}</h1>
        </header>
        ${criteria.length
          ? html`
              <div class="opt-table-wrap">
                <table class="opt-table">
                  <thead>
                    <tr>
                      <th scope="col">Criterio</th>
                      <th scope="col">Puntaje</th>
                      <th scope="col">Retroalimentación</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${criteria.map(
                      (c) => html`
                        <tr>
                          <th scope="row">${c.name}</th>
                          <td><code>${c.earned}/${c.max}</code></td>
                          <td>${c.feedback}</td>
                        </tr>
                      `
                    )}
                  </tbody>
                </table>
              </div>
            `
          : ""}
        ${Array.isArray(resultSpec.nextSteps) && resultSpec.nextSteps.length
          ? html`
              <section class="callout">
                <div class="callout-title">Siguientes pasos recomendados</div>
                <ul>${resultSpec.nextSteps.map((s) => html`<li>${s}</li>`)}</ul>
              </section>
            `
          : ""}
      </article>
    `;
  }

  function renderProject(catalog, proj, spec = {}) {
    const { html } = PyBook._ctx;
    const unitLinks = (proj.units || []).map((unitCode) => {
      const mod = (catalog.modules || []).find((m) => m.code === unitCode);
      const targetId = mod?.lessons?.[0]?.id || catalog.welcomeId || "optimizacion-bienvenida";
      return html`<li><a href="#${targetId}">${mod ? mod.title : unitCode}</a></li>`;
    });
    const rubric = Array.isArray(spec.rubric) && spec.rubric.length
      ? spec.rubric
      : [
          { criterion: "Formulación matemática exacta", weight: "35%" },
          { criterion: "Implementación reproducible en Python", weight: "35%" },
          { criterion: "Análisis de resultados e interpretación", weight: "30%" },
        ];
    return html`
      <article class="opt-lesson-shell opt-template-project">
        ${renderBreadcrumb(html, catalog, "Proyectos aplicados (Pro · 50%)")}
        <header class="opt-lesson-header">
          <div class="opt-lesson-badges">
            <span class="opt-badge opt-badge-official">Proyecto ${proj.code}</span>
            <span class="opt-tag">Semana ${proj.week}</span>
            ${(proj.officialIds || []).map((id) => html`<span class="opt-tag">${id}</span>`)}
          </div>
          <h1>${proj.title}</h1>
          <p class="opt-lead">Regla INF30625: promedio de proyectos Pro ≥ 50 y reproducibilidad computacional completa.</p>
        </header>
        <section class="opt-meta-grid">
          <div class="opt-meta-card">
            <h2>Unidades integradas</h2>
            <ul>${unitLinks}</ul>
          </div>
          <div class="opt-meta-card">
            <h2>Entregables esperados</h2>
            <ul>${(proj.deliverables || []).map((d) => html`<li>${d}</li>`)}</ul>
          </div>
        </section>
        <div class="opt-table-wrap">
          <table class="opt-table">
            <thead>
              <tr>
                <th scope="col">Criterio de rúbrica</th>
                <th scope="col">Ponderación</th>
              </tr>
            </thead>
            <tbody>
              ${rubric.map(
                (r) => html`
                  <tr>
                    <th scope="row">${r.criterion}</th>
                    <td><code>${r.weight}</code></td>
                  </tr>
                `
              )}
            </tbody>
          </table>
        </div>
      </article>
    `;
  }

  async function mountOptStepper(root, animation) {
    if (!root || !animation) return;
    root.classList.add("pb-stepper", "opt-stepper");
    if (typeof PyBook.mountStepper !== "function" && typeof PyBook.ensureWidgets === "function") {
      await PyBook.ensureWidgets(["stepper"]);
    }
    if (typeof PyBook.mountStepper === "function" && root.isConnected !== false) {
      PyBook.mountStepper(root, {
        eyebrow: "Optimización · Animación didáctica",
        allowStepPlayback: true,
        ...animation,
      });
    }
  }

  PyBook.optTemplates = {
    DEFAULT_SECTION_ORDER,
    LAYOUT_PRESETS,
    resolveSectionOrder,
    renderLesson,
    renderPrep,
    renderRemediation,
    renderControl,
    renderResult,
    renderProject,
    renderFormulaBlock,
    renderTranslationTable,
    renderSimplexTableau,
    renderGraphStage,
    mountOptStepper,
  };
})();
