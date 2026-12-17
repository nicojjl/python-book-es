(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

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
                        <td>${r.niveles.avanzado}</td>
                        <td>${r.niveles.logrado}</td>
                        <td>${r.niveles.enProceso}</td>
                        <td>${r.niveles.sinEvidencia}</td>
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

  PyBook.optProyectos = {
    ensureProjects,
    render: renderProjectPage,
  };
})();
