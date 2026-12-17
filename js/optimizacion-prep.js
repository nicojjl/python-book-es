(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function ensureBank() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.optBank) return Promise.resolve(ctx.optBank);
    if (ctx.optBankPromise) return ctx.optBankPromise;
    ctx.optBankPromise = fetch("optimizacion/data/ejercicios-bank.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.optBank = data || {
          schemaVersion: "1.0.0",
          bankVersion: "2026.12.1",
          modulesPrep: {},
          exercises: [],
        };
        return ctx.optBank;
      });
    return ctx.optBankPromise;
  }

  function tipoLabel(tipo) {
    if (tipo === "conceptual") return "Conceptual";
    if (tipo === "calculo") return "Cálculo";
    if (tipo === "formulacion") return "Formulación";
    return tipo || "Ejercicio";
  }

  function rolLabel(rol) {
    if (rol === "deteccion_errores") return "Detección de errores";
    if (rol === "practica_guiada") return "Práctica guiada";
    if (rol === "problema_autonomo") return "Problema autónomo";
    return "Banco del módulo";
  }

  function mountPrepInteractions(root, modExercises, catalog, seed) {
    if (!root) return;
    const byId = new Map(modExercises.map((ex) => [ex.id, ex]));

    root.querySelectorAll("[data-opt-ex-card]").forEach((card) => {
      const exId = card.getAttribute("data-opt-ex-card");
      const ex = byId.get(exId);
      if (!ex) return;

      let hintsShown = PyBook.optReview?.bankAttempt(ex.id, seed).level || 0;
      const hintBtn = card.querySelector("[data-hint-btn]");
      const hintsBox = card.querySelector("[data-hints-box]");
      const confidence = card.querySelector("[data-opt-confidence]");
      const submitBtn = card.querySelector("[data-submit-btn]");
      const revealBtn = card.querySelector("[data-reveal-sol-btn]");
      const feedbackBox = card.querySelector("[data-feedback-box]");
      const solBox = card.querySelector("[data-solution-box]");

      function revealSolution() {
        if (!solBox) return;
        solBox.hidden = false;
        solBox.removeAttribute("hidden");
        if (revealBtn) {
          revealBtn.disabled = true;
          revealBtn.textContent = "Solución mostrada";
        }
      }

      if (hintBtn && hintsBox) {
        const stages = ["Reencuadre", "Siguiente paso", "Paso casi completo"];
        const hints = ex.pistas || [];
        const renderHints = () => {
          const visible = hints.slice(0, hintsShown);
          const { html } = PyBook._ctx;
          PyBook.setSafeHtml(
            hintsBox,
            html`<ol class="opt-prep-hints-list">${visible.map((h, i) => html`<li><strong>${stages[i]}</strong> · ${h}</li>`)}</ol>`
          );
          hintsBox.hidden = false;
          if (hintsShown >= hints.length) {
            hintBtn.disabled = true;
            hintBtn.textContent = "Todas las pistas mostradas";
          } else {
            hintBtn.textContent = `Mostrar pista (${hintsShown}/${hints.length})`;
          }
        };
        hintBtn.addEventListener("click", () => {
          hintsShown = Math.min(hints.length, hintsShown + 1);
          PyBook.optReview?.bankAttempt(ex.id, seed, { level: hintsShown });
          renderHints();
        });
        if (hintsShown) renderHints();
      }

      if (revealBtn) {
        revealBtn.addEventListener("click", () => {
          PyBook.optReview?.bankAttempt(ex.id, seed, { level: 3 });
          revealSolution();
          PyBook.announce(`Solución desarrollada mostrada para ${ex.id}`);
        });
      }

      if (submitBtn && feedbackBox) {
        submitBtn.addEventListener("click", () => {
          const selected = card.querySelector(`input[name="opt-ex-${ex.id}"]:checked`);
          const { html } = PyBook._ctx;
          if (!selected) {
            feedbackBox.className = "opt-prep-feedback is-warn";
            PyBook.setSafeHtml(
              feedbackBox,
              html`<p>Selecciona una alternativa antes de entregar tu respuesta.</p>`
            );
            feedbackBox.hidden = false;
            return;
          }
          const choice = (ex.opciones || []).find((o) => o.id === selected.value);
          if (!choice) return;

          const revLabel =
            choice.revisarTipo === "supuesto"
              ? "Supuesto a revisar"
              : choice.revisarTipo === "ecuación"
                ? "Ecuación a revisar"
                : "Paso a revisar";

          const lessons = catalog.modules.find(({ code }) => code === ex.moduleCode)?.lessons || [];
          const skill = lessons.find(({ practiceId }) => practiceId === ex.id)?.code || lessons[0]?.code;
          const attempt = PyBook.optReview?.bankAttempt(ex.id, seed,
            { correct: choice.esCorrecta, confidence: confidence?.value, skill });
          if (confidence) confidence.disabled = true;
          feedbackBox.className = `opt-prep-feedback ${choice.esCorrecta ? "is-ok" : "is-error"}`;
          PyBook.setSafeHtml(
            feedbackBox,
            html`
              <p><strong>${choice.esCorrecta ? "Respuesta correcta" : "Respuesta incorrecta"}</strong> · <span class="opt-tag">${choice.esCorrecta ? "Verificación" : revLabel}</span></p>
              <p>${choice.diagnostico}</p>
              ${choice.esCorrecta && attempt?.level >= 3 ? html`<p>Respuesta asistida. La habilidad vuelve al repaso inicial.</p>` : ""}
              ${PyBook.optTemplates.renderRemediation(catalog, choice)}
            `
          );
          feedbackBox.hidden = false;
          revealSolution();
          PyBook.announce(choice.esCorrecta ? `Correcto en ${ex.id}` : `Revisa ${choice.revisarTipo} en ${ex.id}`);
        });
      }
    });

    const filterBtns = root.querySelectorAll("[data-bank-filter-tipo]");
    const bankItems = root.querySelectorAll("[data-bank-item-tipo]");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tipo = btn.getAttribute("data-bank-filter-tipo");
        filterBtns.forEach((b) => b.classList.toggle("opt-primary-btn", b === btn));
        bankItems.forEach((item) => {
          const itemTipo = item.getAttribute("data-bank-item-tipo");
          item.hidden = tipo !== "todos" && itemTipo !== tipo;
        });
      });
    });
  }

  function renderExerciseBlock(html, ex, contextTag, options) {
    const correctPosition = options.findIndex((op) => op.id === ex.respuesta);
    const hintsCount = (ex.pistas || []).length;
    return html`
      <article class="opt-prep-ex-card" data-opt-ex-card="${ex.id}" data-bank-item-tipo="${ex.tipo}">
        <header class="opt-prep-ex-header">
          <div class="opt-lesson-badges">
            <span class="opt-badge opt-badge-prep">${tipoLabel(ex.tipo)}</span>
            <span class="opt-tag">${ex.dificultad}</span>
            <span class="opt-tag">~${ex.tiempoEstimadoMin} min</span>
            ${ex.intercalados?.length ? html`<span class="opt-tag">Intercalado · ${ex.intercalados.join(" · ")}</span>` : ""}
            ${contextTag ? html`<span class="opt-tag">${contextTag}</span>` : ""}
          </div>
          <h3>${ex.id} · ${ex.objetivo}</h3>
        </header>
        <p class="opt-prep-statement">${ex.enunciado}</p>
        <label class="opt-solver-editor-label">Confianza antes de responder (0–100)
          <input type="number" min="0" max="100" step="1" data-opt-confidence>
        </label>
        <fieldset class="opt-prep-fieldset">
          <legend class="sr-only">Alternativas para ${ex.id}</legend>
          ${options.map(
            (op, position) => html`
              <label class="opt-prep-option">
                <input type="radio" name="opt-ex-${ex.id}" value="${op.id}" />
                <span><strong>${String.fromCharCode(65 + position)})</strong> ${op.texto}</span>
              </label>
            `
          )}
        </fieldset>
        <div class="opt-guided-actions">
          <button type="button" class="code-btn opt-primary-btn" data-submit-btn>Entregar respuesta</button>
          ${hintsCount > 0
            ? html`<button type="button" class="code-btn" data-hint-btn>Mostrar pista (0/${hintsCount})</button>`
            : ""}
          <button type="button" class="code-btn" data-reveal-sol-btn>Mostrar solución desarrollada</button>
        </div>
        <div class="opt-prep-hints" data-hints-box hidden></div>
        <div class="opt-prep-feedback" data-feedback-box hidden aria-live="polite"></div>
        <div class="opt-prep-solution" data-solution-box hidden>
          <p><strong>Solución desarrollada (respuesta: ${String.fromCharCode(65 + correctPosition)}):</strong></p>
          <p>${ex.solucionDesarrollada}</p>
        </div>
      </article>
    `;
  }

  async function renderModulePrep(catalog, mod) {
    const ctx = PyBook._ctx;
    const { els, html, activeRenderToken } = ctx;
    const bank = await ensureBank();
    if (activeRenderToken !== ctx.activeRenderToken) return;
    const prepInfo = (bank?.modulesPrep || {})[mod.code] || {};
    const modExercises = (bank?.exercises || []).filter((e) => e.moduleCode === mod.code);

    const errEx = modExercises.find((e) => e.rolPrep === "deteccion_errores") || modExercises[0];
    const guidedEx = modExercises.find((e) => e.rolPrep === "practica_guiada") || modExercises[1];
    const autoEx = modExercises.find((e) => e.rolPrep === "problema_autonomo") || modExercises[2];

    const lessons = mod.lessons || [];
    const lastLesson = lessons[lessons.length - 1];

    function draw(restart = false) {
      const seed = PyBook.optOptions.attemptSeed(`banco:${mod.code}`, restart);
      const options = PyBook.optOptions.ordered(modExercises, seed, (op) => op.esCorrecta);
      PyBook.setSafeHtml(
        els.article,
        html`
          <article class="opt-lesson-shell opt-template-prep" data-opt-module-prep="${mod.code}">
            <nav class="opt-breadcrumb" aria-label="Ruta del módulo">
              <a href="#${catalog.welcomeId || "optimizacion-bienvenida"}">Optimización</a>
              <span aria-hidden="true">/</span>
              ${lastLesson ? html`<a href="#${lastLesson.id}">${mod.code}</a>` : html`<span>${mod.code}</span>`}
              <span aria-hidden="true">/</span>
              <span>Preparación y banco</span>
            </nav>

            <header class="opt-lesson-header">
              <div class="opt-lesson-badges">
                <span class="opt-badge opt-badge-prep">Preparación ${mod.code}</span>
                <span class="opt-tag">Banco v${bank?.bankVersion || "2026.12.1"} · esquema ${bank?.schemaVersion || "1.0.0"}</span>
                <span class="opt-tag">${modExercises.length} ejercicios</span>
              </div>
              <h1>${mod.code} · Preparación y banco de ejercicios</h1>
              <p class="opt-lead">
                ${prepInfo.title || mod.title}: repaso breve, detección de errores, práctica guiada, problema autónomo y banco versionado con soluciones ocultas hasta que entregues o las solicites.
              </p>
              <button type="button" class="code-btn" data-opt-prep-restart>Nuevo intento</button>
            </header>

            <section class="opt-lesson-section" aria-labelledby="prep-repaso-${mod.code}">
              <h2 id="prep-repaso-${mod.code}">1. Repaso breve del módulo</h2>
              <div class="opt-meta-card">
                <ul>
                  ${(prepInfo.repasoBreve || ["Revisa los apuntes y ejemplos resueltos del módulo."]).map(
                    (bullet) => html`<li>${bullet}</li>`
                  )}
                </ul>
              </div>
            </section>

            ${errEx
              ? html`
                  <section class="opt-lesson-section" aria-labelledby="prep-err-${mod.code}">
                    <h2 id="prep-err-${mod.code}">2. Detección de errores</h2>
                    ${renderExerciseBlock(html, errEx, rolLabel(errEx.rolPrep), options.get(errEx.id))}
                  </section>
                `
              : ""}

            ${guidedEx
              ? html`
                  <section class="opt-lesson-section" aria-labelledby="prep-gui-${mod.code}">
                    <h2 id="prep-gui-${mod.code}">3. Práctica guiada</h2>
                    ${renderExerciseBlock(html, guidedEx, rolLabel(guidedEx.rolPrep), options.get(guidedEx.id))}
                  </section>
                `
              : ""}

            ${autoEx
              ? html`
                  <section class="opt-lesson-section" aria-labelledby="prep-aut-${mod.code}">
                    <h2 id="prep-aut-${mod.code}">4. Problema autónomo</h2>
                    ${renderExerciseBlock(html, autoEx, rolLabel(autoEx.rolPrep), options.get(autoEx.id))}
                  </section>
                `
              : ""}

            <section class="opt-lesson-section" aria-labelledby="prep-banco-${mod.code}">
              <h2 id="prep-banco-${mod.code}">5. Banco versionado de ejercicios (${mod.code})</h2>
              <p>Filtra por tipo para practicar ítems conceptuales, de cálculo o de formulación:</p>
              <div class="opt-guided-actions" role="group" aria-label="Filtrar banco por tipo">
                <button type="button" class="code-btn opt-primary-btn" data-bank-filter-tipo="todos">Todos (${modExercises.length})</button>
                <button type="button" class="code-btn" data-bank-filter-tipo="conceptual">Conceptual</button>
                <button type="button" class="code-btn" data-bank-filter-tipo="calculo">Cálculo</button>
                <button type="button" class="code-btn" data-bank-filter-tipo="formulacion">Formulación</button>
              </div>
              <div class="opt-prep-bank-summary">
                ${modExercises.map(
                  (ex) => html`
                    <details class="opt-meta-card" data-bank-item-tipo="${ex.tipo}">
                      <summary>${ex.id} · ${ex.dificultad} · ${ex.tiempoEstimadoMin} min</summary>
                      ${[errEx, guidedEx, autoEx].includes(ex) ? html`<p>Este ejercicio aparece en la preparación de arriba.</p>` :
                        renderExerciseBlock(html, ex, rolLabel(ex.rolPrep), options.get(ex.id))}                    </details>
                  `
                )}
              </div>
            </section>
          </article>
        `
      );

      mountPrepInteractions(els.article, modExercises, catalog, seed);
      els.article.querySelector("[data-opt-prep-restart]")?.addEventListener("click", () => draw(true));
    }
    draw();
  }

  PyBook.optPrepModule = {
    ensureBank,
    render: renderModulePrep,
  };
})();
