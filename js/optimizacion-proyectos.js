(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const creationRubric = [
    ["Decisiones y dominios", "Omite decisiones", "Nombra cantidades sin dominio", "Declara variables enteras y unidad", "Justifica el dominio y prueba la representación alternativa"],
    ["Balance y capacidades", "Omite restricciones", "Menciona la demanda sin capacidad", "Escribe demanda exacta y ambas capacidades", "Comprueba los límites de ambas opciones con el plan"],
    ["Objetivo y verificación", "Omite el objetivo", "Calcula sin declarar el sentido", "Declara el sentido y reproduce el total", "Certifica el óptimo mediante costo marginal o comparación de extremos"],
    ["Supuestos y datos", "Copia los datos sin distinguirlos", "Menciona un supuesto impreciso", "Declara un supuesto de operación y el dato superfluo", "Explica cómo cambiaría el modelo si falla el supuesto"],
  ];

  function verifyCreation(task, representation, values) {
    if (!["directa", "reducida"].includes(representation) ||
        values.length !== (representation === "directa" ? 2 : 1) ||
        !values.every(Number.isSafeInteger)) return { error: "Ingresa las cantidades enteras de la formulación seleccionada." };
    const x = values[0];
    const y = representation === "directa" ? values[1] : task.total - x;
    if (x + y !== task.total) return { error: "El total no coincide con la demanda." };
    if ([x, y].some((value, i) => value < task.bounds[i][0] || value > task.bounds[i][1])) {
      return { error: "El reparto incumple una capacidad o una cuota mínima." };
    }
    const objective = x * task.costs[0] + y * task.costs[1];
    return { feasible: true, optimal: objective === task.objective, objective, x, y };
  }

  async function renderCreation(catalog) {
    const ctx = PyBook._ctx;
    const { activeRenderToken, els, html } = ctx;
    const response = await fetch("optimizacion/data/encargos.json").catch(() => null);
    const { cases } = response?.ok ? await response.json() : {};
    if (activeRenderToken !== ctx.activeRenderToken) return;
    PyBook.setSafeHtml(els.article, html`
      <article class="opt-lesson-shell">
        <header class="opt-lesson-header">
          <h1>Modelado desde cero</h1>
          <p><a href="#${catalog.welcomeId}">Volver al temario</a></p>
        </header>
        ${cases ? html`<section class="opt-meta-card opt-block">
          <label>Encargo
            <select data-opt-create-case>${cases.map((task) => html`<option value="${task.id}">${task.id} · ${task.title}</option>`)}</select>
          </label>
          <div data-opt-create-task></div>
        </section>` : html`<p role="alert">No se pudieron cargar los encargos. Recarga la página para reintentar.</p>`}
      </article>
    `);
    if (!cases) return;
    const chooser = els.article.querySelector("[data-opt-create-case]");
    const host = els.article.querySelector("[data-opt-create-task]");

    function draw() {
      const task = cases.find(({ id }) => chooser.value === id);
      PyBook.setSafeHtml(host, html`
        <h2>${task.title}</h2>
        <p>${task.statement}</p>
        <form class="opt-ex-stack">
          <label>Tu modelo, supuestos y dato que descartaste<textarea name="model" rows="5" required></textarea></label>
          <label>Formulación para comprobar el reparto<select name="representation">
            <option value="directa">Dos asignaciones</option><option value="reducida">Una asignación y su complemento</option>
          </select></label>
          <label>Cantidad A <input name="a" type="number" step="1" required></label>
          <label data-opt-create-b>Cantidad B <input name="b" type="number" step="1" required></label>
          <button class="code-btn opt-primary-btn">Comprobar reparto</button>
        </form>
        <p role="status"></p>
        <details>
          <summary>Comparar las dos formulaciones y revisar la rúbrica</summary>
          <p><strong>Dos variables.</strong> Usa x e y enteras con ⟦x+y=${task.total}⟧. Sus dominios son
            ⟦${task.bounds[0][0]}≤x≤${task.bounds[0][1]}⟧ y ⟦${task.bounds[1][0]}≤y≤${task.bounds[1][1]}⟧.
            ${task.sense === "min" ? "Minimiza" : "Maximiza"} ⟦${task.costs[0]}x+${task.costs[1]}y⟧.</p>
          <p><strong>Una variable.</strong> Sustituye ⟦y=${task.total}-x⟧ en los límites y en el objetivo. El rango entero de x es
            ⟦${Math.max(task.bounds[0][0], task.total - task.bounds[1][1])}≤x≤${Math.min(task.bounds[0][1], task.total - task.bounds[1][0])}⟧.
            El objetivo reducido es ⟦(${task.costs[0]}-${task.costs[1]})x+${task.costs[1] * task.total}⟧.</p>
          <p>Reparto óptimo ${task.reference.join(" y ")} · Valor ${task.objective}.</p>
          <p><strong>Supuesto</strong> ${task.assumption} <strong>Dato superfluo</strong> ${task.noise}</p>
          <div class="opt-table-wrap"><table class="opt-table">
            <thead><tr><th scope="col">Criterio</th><th scope="col">0 · Ausente</th><th scope="col">1 · Inicial</th><th scope="col">2 · Logrado</th><th scope="col">3 · Sólido</th></tr></thead>
            <tbody>${creationRubric.map(([criterion, ...levels]) => html`<tr><th scope="row">${criterion}</th>${levels.map((level) => html`<td>${level}</td>`)}</tr>`)}</tbody>
          </table></div>
        </details>
      `);
      const form = host.querySelector("form");
      const controls = form.elements;
      const representation = controls.namedItem("representation");
      const second = controls.namedItem("b");
      representation.addEventListener("change", () => {
        const reduced = representation.value === "reducida";
        second.disabled = reduced;
        second.closest("label").hidden = reduced;
      });
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = [controls.namedItem("a").valueAsNumber];
        if (!second.disabled) values.push(second.valueAsNumber);
        const result = verifyCreation(task, representation.value, values);
        host.querySelector('[role="status"]').textContent = result.error ||
          `Reparto ${result.x} y ${result.y} · Valor ${result.objective} · ${result.optimal ? "Óptimo verificado" : "Factible; todavía puede mejorar"}. Revisa la formulación escrita con la rúbrica.`;
      });
    }
    chooser.addEventListener("change", draw);
    draw();
  }

  async function renderTelematics(catalog) {
    const ctx = PyBook._ctx;
    const { activeRenderToken, els, html } = ctx;
    const response = await fetch("optimizacion/data/caso-telematico.json").catch(() => null);
    const data = response?.ok ? await response.json() : null;
    if (activeRenderToken !== ctx.activeRenderToken) return;
    PyBook.setSafeHtml(els.article, html`
      <article class="opt-lesson-shell">
        <header class="opt-lesson-header">
          <h1>${data?.title || "Caso integrador telemático"}</h1>
          <a href="#${catalog.welcomeId}">Volver al temario</a>
        </header>
        ${data ? html`
          <section class="opt-meta-card opt-block">
            <h2>Encargo</h2><p>${data.statement}</p>
            <ul>${data.stakeholders.map(({ name, request }) => html`<li><strong>${name}</strong> · ${request}</li>`)}</ul>
            <h2>Memo operativo</h2><p>${data.memo}</p>
            <ul>${data.rubric.map(({ criterion, evidence }) => html`<li><strong>${criterion}</strong> · ${evidence}</li>`)}</ul>
            <details><summary>Compara con los escenarios verificados</summary>
              <dl>${data.scenarios.map(({ label, answer }) => html`<dt><strong>${label}</strong></dt><dd>${answer}</dd>`)}</dl>
            </details>
          </section>` : html`<p role="alert">No se pudo cargar el caso.</p>`}
      </article>
    `);
  }

  function ensureProjects() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.optProjectsData) return Promise.resolve(ctx.optProjectsData);
    if (ctx.optProjectsPromise) return ctx.optProjectsPromise;
    ctx.optProjectsPromise = fetch("optimizacion/data/proyectos.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.optProjectsData = data || { schemaVersion: "1.0.0", projects: [] };
        return ctx.optProjectsData;
      });
    return ctx.optProjectsPromise;
  }

  async function renderProjectPage(catalog, proj) {
    const ctx = PyBook._ctx;
    const { els, html, activeRenderToken } = ctx;
    const data = await ensureProjects();
    if (activeRenderToken !== ctx.activeRenderToken) return;
    const spec = (data?.projects || []).find((p) => p.code === proj.code);

    if (!spec) {
      PyBook.setSafeHtml(els.article, PyBook.optTemplates.renderProject(catalog, proj));
      return;
    }

    const unitLinks = (proj.units || []).map((unitCode) => {
      const mod = (catalog.modules || []).find((m) => m.code === unitCode);
      const targetId = mod?.lessons?.[0]?.id || catalog.welcomeId || "optimizacion-bienvenida";
      return html`<li><a href="#${targetId}">${mod ? mod.title : unitCode}</a></li>`;
    });

    PyBook.setSafeHtml(
      els.article,
      html`
        <article class="opt-lesson-shell opt-template-project" data-opt-project="${spec.code}">
          <nav class="opt-breadcrumb" aria-label="Ruta del proyecto">
            <a href="#${catalog.welcomeId || "optimizacion-bienvenida"}">Optimización</a>
            <span aria-hidden="true">/</span>
            <span>Proyectos aplicados (Pro · 50%)</span>
            <span aria-hidden="true">/</span>
            <span>${spec.code}</span>
          </nav>

          <header class="opt-lesson-header">
            <div class="opt-lesson-badges">
              <span class="opt-badge opt-badge-official">Proyecto ${spec.code}</span>
              <span class="opt-tag">Semana ${spec.week}</span>
              <span class="opt-tag">${spec.tipoModelo}</span>
            </div>
            <h1>${spec.title}</h1>
            <p class="opt-lead">
              <strong>Empresa:</strong> ${spec.empresa} · <strong>Cargo:</strong> ${spec.cargo}
            </p>
          </header>

          <section class="opt-lesson-section" aria-labelledby="proj-encargo-${spec.code}">
            <h2 id="proj-encargo-${spec.code}">1. Encargo laboral completo</h2>
            <div class="callout">
              <div class="callout-title">Contexto y mandato de ${spec.empresa}</div>
              <p>${spec.encargo}</p>
              ${spec.datoSucio ? html`
                <h3>Antes de optimizar los datos</h3>
                <p>${spec.datoSucio.prompt} Deja la decisión y su justificación en el memo antes de reportar resultados.</p>
                <p><a href="${spec.datoSucio.path}" download>Descargar instancias con el caso de datos sucios</a></p>
              ` : ""}
            </div>
            <div class="opt-meta-grid">
              <div class="opt-meta-card">
                <h3>Datos descargables</h3>
                <ul>
                  ${(spec.datosDescargables || []).map(
                    (d) => html`<li><a href="${d.path}" download>${d.label}</a> (<code>${d.path.split("/").pop()}</code>)</li>`
                  )}
                </ul>
                <h3>Unidades integradas</h3>
                <ul>${unitLinks}</ul>
              </div>
              <div class="opt-meta-card">
                <h3>Entregables exigidos</h3>
                <ul>${(spec.entregables || []).map((e) => html`<li>${e}</li>`)}</ul>
              </div>
            </div>
          </section>

          <section class="opt-lesson-section" aria-labelledby="proj-rubrica-${spec.code}">
            <h2 id="proj-rubrica-${spec.code}">2. Rúbrica de evaluación</h2>
            <div class="opt-table-wrap">
              <table class="opt-table">
                <thead>
                  <tr>
                    <th scope="col">Criterio</th>
                    <th scope="col">Peso</th>
                    <th scope="col">Avanzado</th>
                    <th scope="col">Logrado</th>
                    <th scope="col">En proceso</th>
                    <th scope="col">Sin evidencia</th>
                  </tr>
                </thead>
                <tbody>
                  ${(spec.rubrica || []).map(
                    (r) => html`
                      <tr>
                        <th scope="row">${r.criterio}</th>
                        <td><code>${r.ponderacion}</code></td>
                        <td>${r.niveles.avanzado}
                          ${r.anclas ? html`<details>
                            <summary>Ejemplo de ${r.criterio}</summary>
                            ${r.anclas.avanzado.map((line) => html`<p>${line}.</p>`)}
                          </details>` : ""}
                        </td>
                        <td>${r.niveles.logrado}
                          ${r.anclas ? html`<details>
                            <summary>Ejemplo de ${r.criterio}</summary>
                            ${r.anclas.logrado.map((line) => html`<p>${line}.</p>`)}
                          </details>` : ""}
                        </td>
                        <td>${r.niveles.enProceso}
                          ${r.anclas ? html`<details>
                            <summary>Ejemplo de ${r.criterio}</summary>
                            ${r.anclas.enProceso.map((line) => html`<p>${line}.</p>`)}
                          </details>` : ""}
                        </td>
                        <td>${r.niveles.sinEvidencia}
                          ${r.anclas ? html`<details>
                            <summary>Ejemplo de ${r.criterio}</summary>
                            ${r.anclas.sinEvidencia.map((line) => html`<p>${line}.</p>`)}
                          </details>` : ""}
                        </td>
                      </tr>
                    `
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section class="opt-lesson-section" aria-labelledby="proj-guia-${spec.code}">
            <h2 id="proj-guia-${spec.code}">3. Guía desplegable de apoyo</h2>
            <details class="opt-module-card" data-proj-guide>
              <summary class="opt-module-summary">
                <span class="opt-module-title">Abrir guía de formulación, implementación, validación e interpretación</span>
                <span class="opt-module-meta">4 etapas</span>
              </summary>
              <div class="opt-meta-grid">
                <div class="opt-meta-card">
                  <h3>A. Formulación</h3>
                  <p>${spec.guia?.formulacion}</p>
                </div>
                <div class="opt-meta-card">
                  <h3>B. Implementación</h3>
                  <p>${spec.guia?.implementacion}</p>
                </div>
                <div class="opt-meta-card">
                  <h3>C. Validación</h3>
                  <p>${spec.guia?.validacion}</p>
                </div>
                <div class="opt-meta-card">
                  <h3>D. Interpretación</h3>
                  <p>${spec.guia?.interpretacion}</p>
                </div>
              </div>
            </details>
          </section>

          <section class="opt-lesson-section" aria-labelledby="proj-nuevo-${spec.code}">
            <h2 id="proj-nuevo-${spec.code}">4. Escenario nuevo de adaptación</h2>
            <article class="opt-prep-ex-card" data-proj-scenario>
              <h3>${spec.escenarioNuevo?.titulo}</h3>
              <p class="opt-prep-statement">${spec.escenarioNuevo?.enunciado}</p>
              <fieldset class="opt-prep-fieldset">
                <legend class="sr-only">Alternativas de adaptación para ${spec.code}</legend>
                ${(spec.escenarioNuevo?.opciones || []).map(
                  (op) => html`
                    <label class="opt-prep-option">
                      <input type="radio" name="proj-scen-${spec.code}" value="${op.id}" />
                      <span><strong>${op.id.toUpperCase()})</strong> ${op.texto}</span>
                    </label>
                  `
                )}
              </fieldset>
              <div class="opt-guided-actions">
                <button type="button" class="code-btn opt-primary-btn" id="opt-proj-check-btn">Comprobar adaptación</button>
              </div>
              <div class="opt-prep-feedback" id="opt-proj-scen-fb" hidden aria-live="polite"></div>
            </article>
          </section>
        </article>
      `
    );

    const checkBtn = els.article.querySelector("#opt-proj-check-btn");
    const fb = els.article.querySelector("#opt-proj-scen-fb");
    checkBtn?.addEventListener("click", () => {
      const selected = els.article.querySelector(`input[name="proj-scen-${spec.code}"]:checked`);
      if (!selected || !fb) return;
      const op = (spec.escenarioNuevo?.opciones || []).find((o) => o.id === selected.value);
      if (!op) return;
      fb.className = `opt-prep-feedback ${op.esCorrecta ? "is-ok" : "is-error"}`;
      PyBook.setSafeHtml(fb, html`<p><strong>${op.esCorrecta ? "Adaptación correcta" : "Revisa tu adaptación"}:</strong> ${op.feedback}</p>`);
      fb.hidden = false;
      PyBook.announce(op.esCorrecta ? "Adaptación correcta" : "Adaptación requiere revisión");
    });
  }

  PyBook.optProyectos = { renderCreation, verifyCreation, renderTelematics,
    ensureProjects,
    render: renderProjectPage,
  };
})();
