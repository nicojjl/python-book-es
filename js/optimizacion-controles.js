(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const CONTROLS_KEY = "pybook_opt_controls_v1";

  function ensureControls() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.optControlsData) return Promise.resolve(ctx.optControlsData);
    if (ctx.optControlsPromise) return ctx.optControlsPromise;
    ctx.optControlsPromise = fetch("optimizacion/data/controles.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.optControlsData = data || { schemaVersion: "1.0.0", controls: [] };
        return ctx.optControlsData;
      });
    return ctx.optControlsPromise;
  }

  function loadSavedResults() {
    try {
      const raw = localStorage.getItem(CONTROLS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveControlResult(code, resultObj) {
    try {
      const all = loadSavedResults();
      all[code] = resultObj;
      localStorage.setItem(CONTROLS_KEY, JSON.stringify(all));
    } catch {
      // ignore storage quota errors
    }
  }

  function checkVersionEquivalence(ctrlSpec) {
    const a = ctrlSpec?.versions?.A || [];
    const b = ctrlSpec?.versions?.B || [];
    const sameCount = a.length > 0 && a.length === b.length;
    const ptsA = a.reduce((s, q) => s + Number(q.puntaje || 0), 0);
    const ptsB = b.reduce((s, q) => s + Number(q.puntaje || 0), 0);
    const sameTotalPoints = ptsA === 100 && ptsA === ptsB;
    const sameSkills =
      sameCount &&
      a.every((q, i) => q.habilidad === b[i]?.habilidad && q.tipoPregunta === b[i]?.tipoPregunta);
    const sameDifficulty =
      sameCount &&
      a.every((q, i) => q.dificultad === b[i]?.dificultad && q.puntaje === b[i]?.puntaje);
    const num = Number(String(ctrlSpec?.code || "").replace(/\D/g, ""));
    const hasPrevA = num <= 1 || a.some((q) => q.habilidadPrevia === true);
    const hasPrevB = num <= 1 || b.some((q) => q.habilidadPrevia === true);
    const sameCumulative = hasPrevA && hasPrevB;
    return {
      ok: sameCount && sameTotalPoints && sameSkills && sameDifficulty && sameCumulative,
      sameCount,
      sameTotalPoints,
      sameSkills,
      sameDifficulty,
      sameCumulative,
      count: a.length,
    };
  }

  function tipoBadge(tipo) {
    const map = {
      formular: "Formular",
      calcular: "Calcular",
      interpretar: "Interpretar",
      justificar: "Justificar",
    };
    return map[tipo] || tipo;
  }

  function gradeDevelopment(card, question) {
    const spec = question.desarrollo;
    const raw = card.querySelector("[data-ctrl-open]")?.value.trim() || "";
    if (spec.tipo === "numerica") {
      const text = raw.replace(",", ".");
      const valid = /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text);
      const correct = valid && Math.abs(Number(text) - spec.respuesta) <= spec.tolerancia;
      return { raw, analysis: card.querySelector("[data-ctrl-analysis]")?.value.trim() || "", earned: correct ? question.puntaje : 0, feedback: correct
        ? "Resultado dentro de la tolerancia."
        : `Resultado esperado ${spec.respuesta} · tolerancia ${spec.tolerancia}.` };
    }
    const applied = raw ? [...card.querySelectorAll("[data-ctrl-self]:checked")].map((criterion) => criterion.value) : [];
    return {
      raw, applied, earned: Math.round(question.puntaje * applied.length / spec.criterios.length),
      feedback: raw ? `Autoevaluación · ${applied.length}/${spec.criterios.length} criterios marcados.` : "Sin formulación escrita.",
    };
  }

  async function renderControlPage(catalog, ctrl) {
    const ctx = PyBook._ctx;
    const { els, html, activeRenderToken } = ctx;
    const data = await ensureControls();
    if (activeRenderToken !== ctx.activeRenderToken) return;
    const ctrlSpec = (data?.controls || []).find((c) => c.code === ctrl.code);

    if (!ctrlSpec) {
      PyBook.setSafeHtml(
        els.article,
        PyBook.optTemplates.renderControl(catalog, ctrl, { prepId: `opt-prep-${ctrl.code.toLowerCase()}` })
      );
      return;
    }

    let activeVersion = "A";
    let mode = "desarrollo";
    const eq = checkVersionEquivalence(ctrlSpec);
    function draw(restart = false) {
      const saved = loadSavedResults()[ctrl.code];
      const seed = PyBook.optOptions.attemptSeed(`control:${ctrl.code}:${activeVersion}:${mode}`, restart);
      const developmentType = (q) => mode === "desarrollo" ? q.desarrollo?.tipo || "seleccion" : "seleccion";
      const questions = (ctrlSpec.versions[activeVersion] || []).map((question) =>
        mode === "desarrollo" && PyBook.optVariants ? PyBook.optVariants.apply(ctrl.code, question, seed) : question);
      const branchVariant = mode === "desarrollo" && ctrl.code === "C4" && PyBook.optVariants?.generators.branch(seed);
      const optionsByQuestion = PyBook.optOptions.ordered(questions, seed, (op) => op.credito === 1);
      const unitLinks = (ctrl.units || []).map((unitCode) => {
        const mod = (catalog.modules || []).find((m) => m.code === unitCode);
        const targetId = mod?.lessons?.[0]?.id || catalog.welcomeId || "optimizacion-bienvenida";
        return html`<li><a href="#${targetId}">${mod ? mod.title : unitCode}</a></li>`;
      });

      PyBook.setSafeHtml(
        els.article,
        html`
          <article class="opt-lesson-shell opt-template-control" data-opt-control="${ctrl.code}">
            <nav class="opt-breadcrumb" aria-label="Ruta del control">
              <a href="#${catalog.welcomeId || "optimizacion-bienvenida"}">Optimización</a>
              <span aria-hidden="true">/</span>
              <span>Controles (Con · 50%)</span>
              <span aria-hidden="true">/</span>
              <span>${ctrl.code}</span>
            </nav>

            <header class="opt-lesson-header">
              <div class="opt-lesson-badges">
                <span class="opt-badge opt-badge-official">Control ${ctrl.code}</span>
                <span class="opt-tag">Semana ${ctrl.week}</span>
                <span class="opt-tag">Forma ${activeVersion}</span>
                ${ctrlSpec.cumulativeFrom?.length
                  ? html`<span class="opt-badge opt-badge-prep">Acumulativo (+${ctrlSpec.cumulativeFrom.join(", ")})</span>`
                  : html`<span class="opt-tag">Base inicial</span>`}
              </div>
              <h1>${ctrlSpec.title}</h1>
              <p class="opt-lead">
                Regla INF30625: promedio de controles Con ≥ 50. Incluye rúbrica con crédito parcial y versiones equivalentes (Forma A y Forma B) verificadas por cantidad, habilidad y dificultad.
              </p>
              ${ctrl.afterLessons?.length ? html`<p class="opt-prep-meta-note">
                Rinde este control después de ${ctrl.afterLessons.map((code) =>
                  html`<a href="#opt-${code.toLowerCase()}">${code}</a>`)}.
              </p>` : ""}
            </header>

            <section class="opt-meta-grid">
              <div class="opt-meta-card">
                <h2>Unidades y acumulación</h2>
                <ul>${unitLinks}</ul>
              </div>
              <div class="opt-meta-card">
                <h2>Versiones equivalentes y estado</h2>
                <div class="opt-guided-actions" role="group" aria-label="Seleccionar versión del control">
                  <button type="button" class="code-btn ${activeVersion === "A" ? "opt-primary-btn" : ""}" data-ctrl-ver="A">Forma A</button>
                  <button type="button" class="code-btn ${activeVersion === "B" ? "opt-primary-btn" : ""}" data-ctrl-ver="B">Forma B</button>
                </div>
                <div class="opt-guided-actions" role="group" aria-label="Modalidad del control">
                  <button type="button" class="code-btn" data-ctrl-mode="desarrollo" aria-pressed="${String(mode === "desarrollo")}">Control de desarrollo</button>
                  <button type="button" class="code-btn" data-ctrl-mode="alternativas" aria-pressed="${String(mode === "alternativas")}">Práctica de alternativas</button>
                </div>
                <p class="opt-prep-meta-note">
                  Equivalencia A/B: <strong>${eq.ok ? "Verificada" : "Revisar"}</strong> (${eq.count} preguntas · 100 pts · mismas habilidades y dificultad).
                </p>
                ${saved
                  ? html`<p class="opt-prep-meta-note">Último intento guardado (Forma ${saved.version}): <strong>${saved.score}/100</strong>. <a href="#opt-resultado-${ctrl.code.toLowerCase()}">Ver informe →</a></p>`
                  : ""}
              </div>
            </section>

            <details class="opt-module-card" data-ctrl-eq-matrix>
              <summary class="opt-module-summary">
                <span class="opt-module-title">Matriz de equivalencia (Forma A vs. Forma B)</span>
                <span class="opt-module-meta">Cantidad · Habilidad · Dificultad · Puntaje</span>
              </summary>
              <div class="opt-table-wrap">
                <table class="opt-table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Tipo y habilidad</th>
                      <th scope="col">Dificultad</th>
                      <th scope="col">Puntaje</th>
                      <th scope="col">Acumulada</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(ctrlSpec.versions.A || []).map(
                      (q, idx) => html`
                        <tr>
                          <th scope="row">P${idx + 1} (A/B)</th>
                          <td>${tipoBadge(q.tipoPregunta)} · ${q.habilidad}</td>
                          <td>${q.dificultad}</td>
                          <td>${q.puntaje} pts</td>
                          <td>${q.habilidadPrevia ? `Sí (${q.moduloOrigen})` : "No"}</td>
                        </tr>
                      `
                    )}
                  </tbody>
                </table>
              </div>
            </details>

            ${ctrlSpec.tablaEspecificaciones?.length ? html`
              <details class="opt-module-card">
                <summary>Tabla de especificaciones</summary>
                <div class="opt-table-wrap"><table class="opt-table">
                  <thead><tr><th>Objetivo</th><th>Nivel</th><th>Tipo</th><th>Puntos</th></tr></thead>
                  <tbody>${ctrlSpec.tablaEspecificaciones.filter((entry) => entry.forma === activeVersion).map((entry) => html`
                    <tr><td>${entry.objetivo}</td><td>${entry.nivelCognitivo} · ${entry.dificultad}</td><td>${entry.tipo}</td><td>${entry.puntaje}</td></tr>
                  `)}</tbody>
                </table></div>
              </details>` : ""}

            <section class="opt-lesson-section" aria-label="Preguntas del control">
              ${questions.map(
                (q, idx) => html`
                  <article class="opt-prep-ex-card" data-ctrl-q="${q.id}">
                    <header class="opt-prep-ex-header">
                      <div class="opt-lesson-badges">
                        <span class="opt-badge opt-badge-official">P${idx + 1} · ${tipoBadge(q.tipoPregunta)}</span>
                        <span class="opt-tag">${q.habilidad}</span>
                        <span class="opt-tag">${q.dificultad}</span>
                        <span class="opt-tag">${q.puntaje} pts</span>
                        ${q.habilidadPrevia ? html`<span class="opt-badge opt-badge-prep">Habilidad previa ${q.moduloOrigen}</span>` : ""}
                      </div>
                      <h3>${q.id}</h3>
                    </header>
                    <p class="opt-prep-statement">${q.enunciado}</p>
                    ${developmentType(q) === "numerica" ? html`
                      <label>${q.desarrollo.consigna}<input data-ctrl-open inputmode="decimal" aria-label="Respuesta numérica"></label>
                      ${q.desarrollo.analisisComplementario ? html`<label>${q.desarrollo.analisisComplementario}
                        <textarea class="opt-solver-textarea" data-ctrl-analysis rows="2"></textarea>
                      </label>` : ""}
                    ` : developmentType(q) === "formulacion" ? html`
                      ${q.desarrollo.extension ? html`<p>${q.desarrollo.extension}</p>` : ""}
                      <label>Escribe el modelo y justifica las condiciones pedidas.
                        <textarea class="opt-solver-textarea" data-ctrl-open rows="6" aria-label="Formulación escrita"></textarea>
                      </label>
                      <details>
                        <summary>Comparar mi formulación con la pauta</summary>
                        <p>${q.solucion}</p>
                        ${q.desarrollo.referenciaExtension ? html`<p>${q.desarrollo.referenciaExtension}</p>` : ""}
                        <fieldset>
                          <legend>Marca los criterios que cumple tu propia respuesta</legend>
                          ${q.desarrollo.criterios.map((criterion, index) => html`
                            <label class="opt-prep-option"><input type="checkbox" data-ctrl-self value="${index}"> ${criterion}</label>
                          `)}
                        </fieldset>
                      </details>
                    ` : html`<fieldset class="opt-prep-fieldset">
                      <legend class="sr-only">Alternativas para ${q.id}</legend>
                      ${optionsByQuestion.get(q.id).map(
                        (op, position) => html`
                          <label class="opt-prep-option">
                            <input type="radio" name="ctrl-q-${q.id}" value="${op.id}" />
                            <span><strong>${String.fromCharCode(65 + position)})</strong> ${op.texto}</span>
                          </label>
                        `
                      )}
                    </fieldset>`}
                    <details class="opt-ctrl-rubric">
                      <summary>Rúbrica con crédito parcial (${q.puntaje} pts)</summary>
                      <ul>
                        ${(q.rubrica || []).map(
                          (r) => html`<li><strong>${r.nivel} (${r.porcentaje}% · ${r.puntos} pts):</strong> ${r.criterio}</li>`
                        )}
                      </ul>
                    </details>
                    <div class="opt-prep-feedback" data-ctrl-q-fb hidden></div>
                    <div class="opt-prep-solution" data-ctrl-q-sol hidden>
                      <p><strong>Solución esperada:</strong> ${q.solucion}</p>
                    </div>
                  </article>
                `
              )}
            </section>

            ${branchVariant ? html`
              <section class="opt-lesson-section" aria-label="Variante de poda por cota">
                <h2>Práctica de poda por cota</h2>
                <p>${branchVariant.prompt}</p>
                <details><summary>Ver solución de la variante</summary><p>${branchVariant.solution}</p></details>
              </section>` : ""}
            ${ctrl.extensionChecks?.length ? html`
              <section class="opt-lesson-section" aria-label="Pregunta de ampliación">
                <h2>Pregunta de ampliación</h2>
                ${ctrl.extensionChecks.map((check) => html`
                  <p>${check.prompt}</p>
                  <details><summary>Ver pauta de la pregunta sin puntaje</summary><p>${check.answer}</p></details>
                `)}
              </section>
            ` : ""}
            <div class="opt-guided-actions">
              <button type="button" class="code-btn opt-primary-btn" id="opt-ctrl-grade-btn">Calificar control (crédito parcial)</button>
              <button type="button" class="code-btn" id="opt-ctrl-restart-btn">Nuevo intento</button>
              <a href="#opt-resultado-${ctrl.code.toLowerCase()}" class="code-btn">Ver informe de desempeño</a>
              <a href="#opt-prep-${ctrl.code.toLowerCase()}" class="code-btn">Guía de preparación</a>
            </div>
            <div class="opt-prep-feedback" id="opt-ctrl-summary" hidden aria-live="polite"></div>
            ${mode === "alternativas" && PyBook.optMetrics ? html`<details class="opt-module-card" data-opt-metrics></details>` : ""}
          </article>
        `
      );

      const metricsPanel = els.article.querySelector("[data-opt-metrics]");
      PyBook.optMetrics?.render(metricsPanel, ctrl.code, activeVersion, questions);
      els.article.querySelectorAll("[data-ctrl-ver]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeVersion = btn.getAttribute("data-ctrl-ver") || "A";
          draw();
        });
      });

      els.article.querySelectorAll("[data-ctrl-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mode = btn.dataset.ctrlMode;
          draw();
        });
      });

      els.article.querySelector("#opt-ctrl-restart-btn")?.addEventListener("click", () => draw(true));

      const gradeBtn = els.article.querySelector("#opt-ctrl-grade-btn");
      gradeBtn?.addEventListener("click", () => {
        let total = 0;
        const criteria = [];
        const answers = [];
        for (const q of questions) {
          const card = els.article.querySelector(`[data-ctrl-q="${q.id}"]`);
          const selected = card?.querySelector(`input[name="ctrl-q-${q.id}"]:checked`);
          const fb = card?.querySelector("[data-ctrl-q-fb]");
          const sol = card?.querySelector("[data-ctrl-q-sol]");
          const options = optionsByQuestion.get(q.id);
          const position = options.findIndex((o) => o.id === selected?.value);
          const op = options[position];
          const type = developmentType(q);
          const development = type === "seleccion" ? null : gradeDevelopment(card, q);
          answers.push(development
            ? { questionId: q.id, type, response: development.raw, analysis: development.analysis, criteria: development.applied,
                statement: q.enunciado, solution: q.solucion }
            : { questionId: q.id, selectedId: op?.id ?? null, optionOrder: options.map((o) => o.id) });
          const earned = development?.earned ?? (op ? Math.round(q.puntaje * Number(op.credito || 0)) : 0);
          const feedback = development?.feedback ?? (op ? op.feedback : "Sin respuesta seleccionada (0 pts).");
          total += earned;
          criteria.push({
            name: `${q.id} (${tipoBadge(q.tipoPregunta)} · ${q.habilidad})`,
            earned,
            max: q.puntaje,
            feedback: op ? `Alternativa ${String.fromCharCode(65 + position)}. ${feedback}` : feedback,
          });
          if (fb) {
            fb.className = `opt-prep-feedback ${earned === q.puntaje ? "is-ok" : earned > 0 ? "is-warn" : "is-error"}`;
            PyBook.setSafeHtml(
              fb,
              html`<p><strong>${earned}/${q.puntaje} pts</strong> — ${feedback}</p>
                ${PyBook.optTemplates.renderRemediation(catalog, op)}`
            );
            fb.hidden = false;
          }
          if (sol) {
            sol.hidden = false;
            sol.removeAttribute("hidden");
          }
        }

        const resultObj = {
          code: ctrl.code,
          version: activeVersion,
          mode,
          seed,
          answers,
          score: total,
          minPass: 50,
          criteria,
          nextSteps:
            total >= 50
              ? [`Control ${ctrl.code} aprobado con ${total}/100. Continúa al siguiente módulo.`]
              : [`Obtuviste ${total}/100 (mínimo 50). Revisa las preguntas con crédito parcial o 0 pts en la Forma ${activeVersion === "A" ? "B" : "A"}.`],
        };
        saveControlResult(ctrl.code, resultObj);
        if (mode === "alternativas" && PyBook.optMetrics && answers.every((answer) => answer.selectedId)) {
          PyBook.optMetrics.record(ctrl.code, activeVersion, seed, criteria.map((criterion) => criterion.earned));
          PyBook.optMetrics.render(metricsPanel, ctrl.code, activeVersion, questions);
        }

        const summary = els.article.querySelector("#opt-ctrl-summary");
        if (summary) {
          summary.className = `opt-prep-feedback ${total >= 50 ? "is-ok" : "is-warn"}`;
          PyBook.setSafeHtml(
            summary,
            html`<p><strong>Puntaje total (${ctrl.code} · Forma ${activeVersion}${mode === "desarrollo" ? " · incluye autoevaluación" : ""}): ${total}/100</strong> (${total >= 50 ? "Aprobado ≥ 50" : "Bajo el mínimo de 50"}). Puedes revisar el <a href="#opt-resultado-${ctrl.code.toLowerCase()}">informe detallado</a> o practicar la versión equivalente.</p>`
          );
          summary.hidden = false;
        }
        PyBook.announce(`Control ${ctrl.code} calificado: ${total} de 100 puntos`);
      });
    }

    draw();
  }

  function renderControlResult(catalog, ctrl) {
    const { els } = PyBook._ctx;
    const saved = loadSavedResults()[ctrl.code];
    const spec = saved
      ? {
          title: `Informe de desempeño · ${ctrl.code} (Forma ${saved.version}${saved.mode === "desarrollo" ? " · incluye autoevaluación" : ""})`,
          score: saved.score,
          minPass: saved.minPass || 50,
          criteria: saved.criteria || [],
          nextSteps: saved.nextSteps || [],
        }
      : {
          title: `Informe de desempeño · ${ctrl.code}`,
          score: 0,
          minPass: 50,
          criteria: [
            { name: "Formular / Calcular / Interpretar / Justificar", earned: 0, max: 100, feedback: "Aún no has rendido este control." },
          ],
          nextSteps: [`Abre ${ctrl.code} y califica la Forma A o Forma B para registrar tu desempeño.`],
        };
    PyBook.setSafeHtml(els.article, PyBook.optTemplates.renderResult(catalog, spec));
  }

  PyBook.optControles = {
    ensureControls,
    checkVersionEquivalence,
    render: renderControlPage,
    renderResult: renderControlResult,
  };
})();
