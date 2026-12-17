(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function ensureCertamenData() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.optCertamenData) return Promise.resolve(ctx.optCertamenData);
    if (ctx.optCertamenPromise) return ctx.optCertamenPromise;
    ctx.optCertamenPromise = fetch("optimizacion/data/certamen-final.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.optCertamenData = data || { schemaVersion: "1.0.0", duracionMin: 90, versions: {} };
        return ctx.optCertamenData;
      });
    return ctx.optCertamenPromise;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function parseDraft(str) {
    try {
      const obj = JSON.parse(str || "{}");
      return obj && typeof obj === "object" ? obj : { choice: "", why: "" };
    } catch {
      return { choice: "", why: "" };
    }
  }

  function gradeProblem(prob, draft) {
    const op = (prob.opciones || []).find((o) => o.id === draft.choice);
    const decisionMax = Math.round(prob.puntaje * 0.7);
    const whyMax = prob.puntaje - decisionMax;
    const decisionPts = op ? Math.round(decisionMax * Number(op.credito || 0)) : 0;
    const validation = PyBook.optValidator?.evaluateOpenJustification(prob, draft.why);
    return {
      earned: decisionPts,
      max: decisionMax,
      feedback: op?.feedback || "No seleccionaste una decisión.",
      validation,
    };
  }

  async function renderCertamenFinal(catalog) {
    const ctx = PyBook._ctx;
    const { els, html, activeRenderToken } = ctx;
    if (typeof PyBook.ensureCertamen === "function" && !PyBook.certamenSession) {
      await PyBook.ensureCertamen();
    }
    const data = await ensureCertamenData();
    if (activeRenderToken !== ctx.activeRenderToken) return;
    let activeVersion = "A";
    let selectedMode = "desarrollo";
    let reviewAttemptId = null;
    let timerId = null;
    const reviewKey = PyBook.storage.KEYS.OPT_SELF_REVIEW.key;

    function buildExamObj(ver) {
      const v = data.versions?.[ver] || data.versions?.A || { problemas: [] };
      return {
        duracion: data.duracionMin || 90,
        revision: ver === "B" ? 2 : 1,
        problemas: (v.problemas || []).map((p) => ({
          ...p,
          codigoInicial: JSON.stringify({ version: ver, mode: selectedMode, choice: "", parts: [], why: "" }),
        })),
      };
    }

    const optStorage = {
      KEYS: { CERTAMEN_ATTEMPTS: { key: "pybook_opt_certamen_v1" } },
      get(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch {
          return fallback;
        }
      },
      set(key, val) {
        try {
          localStorage.setItem(key, JSON.stringify(val));
          return true;
        } catch {
          return false;
        }
      },
    };

    function getSession(ver) {
      const exam = buildExamObj(ver);
      return {
        exam,
        session: PyBook.certamenSession.createSession({
          storage: optStorage,
          moduleId: "opt-certamen-final",
          exam,
        }),
      };
    }

    function clearTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function draw(focusTarget) {
      clearTimer();
      const { session } = getSession(activeVersion);
      const attempts = session.attempts();
      const activeAttempt = attempts.find((a) => a.estado === "en_curso") || null;
      const shownAttempt = reviewAttemptId
        ? attempts.find((a) => a.id === reviewAttemptId) || activeAttempt
        : activeAttempt || attempts[attempts.length - 1] || null;

      const effectiveVer = shownAttempt?.revision === 2 ? "B" : shownAttempt?.revision === 1 ? "A" : activeVersion;
      const verData = data.versions?.[effectiveVer] || data.versions?.A || { problemas: [] };
      const problems = verData.problemas || [];
      const mode = shownAttempt ? parseDraft(shownAttempt.codigos?.[0]).mode || "rapida" : selectedMode;
      const isRunning = Boolean(shownAttempt && shownAttempt.estado === "en_curso");
      const isReviewed = Boolean(shownAttempt && shownAttempt.estado === "entregado");
      const review = isReviewed ? (PyBook.storage.get(reviewKey, {})[shownAttempt.id] || {}) : {};

      const remainingSec = isRunning
        ? PyBook.certamenSession.remaining(shownAttempt, Date.now())
        : 0;

      PyBook.setSafeHtml(
        els.article,
        html`
          <article class="opt-lesson-shell opt-template-control" data-opt-certamen-final>
            <nav class="opt-breadcrumb" aria-label="Ruta del simulacro">
              <a href="#${catalog.welcomeId || "optimizacion-bienvenida"}">Optimización</a>
              <span aria-hidden="true">/</span>
              <span>Certamen final integrador</span>
            </nav>

            <header class="opt-lesson-header">
              <div class="opt-lesson-badges">
                <span class="opt-badge opt-badge-prep">Práctica del curso (no calificatoria)</span>
                <span class="opt-tag">Simulacro 90 min</span>
                <span class="opt-tag">Forma ${effectiveVer}</span>
              </div>
              <h1 tabindex="-1">${data.title}</h1>
              <p class="opt-lead">${data.practiceNotice}</p>
              ${shownAttempt ? html`<p>Modalidad del intento · ${mode === "desarrollo" ? "Desarrollo" : "Práctica rápida"}</p>` : ""}
            </header>

            <section class="opt-meta-grid">
              <div class="opt-meta-card">
                <h2>Desglose de tiempo (90 min)</h2>
                <ul>
                  ${(data.timeBreakdown || []).map(
                    (t) => html`<li><strong>${t.apartado}</strong>: ${t.minutos} min · ${t.puntaje} pts</li>`
                  )}
                </ul>
              </div>
              <div class="opt-meta-card">
                <h2>Control del simulacro (${attempts.length}/3 intentos)</h2>
                <div class="opt-guided-actions">
                  ${!activeAttempt
                    ? html`
                        <button type="button" class="code-btn" data-cf-mode="desarrollo" aria-pressed="${String(selectedMode === "desarrollo")}">Desarrollo</button>
                        <button type="button" class="code-btn" data-cf-mode="rapida" aria-pressed="${String(selectedMode === "rapida")}">Práctica rápida</button>
                        <button type="button" class="code-btn ${activeVersion === "A" ? "opt-primary-btn" : ""}" data-cf-ver="A" aria-pressed="${activeVersion === "A"}">Forma A</button>
                        <button type="button" class="code-btn ${activeVersion === "B" ? "opt-primary-btn" : ""}" data-cf-ver="B" aria-pressed="${activeVersion === "B"}">Forma B</button>
                      `
                    : ""}
                  <button type="button" class="code-btn opt-primary-btn" id="opt-cf-start-btn" ${attempts.length >= 3 && !activeAttempt ? "disabled" : ""}>
                    ${activeAttempt ? "Reanudar simulacro en curso" : "Iniciar simulacro (90 min)"}
                  </button>
                </div>
                ${isRunning
                  ? html`<p class="opt-prep-meta-note">Tiempo restante: <strong id="opt-cf-timer" role="timer" aria-label="Tiempo restante" aria-live="off" tabindex="-1">${formatMMSS(remainingSec)}</strong></p>`
                  : ""}
                ${attempts.length
                  ? html`
                      <ul class="opt-eval-list">
                        ${attempts.map(
                          (att, i) => html`
                            <li>
                              <button type="button" class="code-btn" data-cf-open-att="${att.id}">
                                Intento ${i + 1} (Forma ${att.revision === 2 ? "B" : "A"}) · ${att.estado === "entregado" ? "Entregado" : "En curso"}
                              </button>
                            </li>
                          `
                        )}
                      </ul>
                    `
                  : ""}
              </div>
            </section>

            ${shownAttempt
              ? html`
                  <section class="opt-lesson-section" aria-label="Problemas del simulacro">
                    ${problems.map((p, idx) => {
                      const draft = parseDraft(shownAttempt.codigos?.[idx]);
                      const graded = isReviewed ? gradeProblem(p, draft) : null;
                      return html`
                        <article class="opt-prep-ex-card" data-cf-prob="${p.id}">
                          <header class="opt-prep-ex-header">
                            <div class="opt-lesson-badges">
                              <span class="opt-badge opt-badge-official">${p.id}</span>
                              <span class="opt-tag">${p.tiempoMin} min</span>
                              <span class="opt-tag">${p.dificultad}</span>
                              <span class="opt-tag">${p.puntaje} pts</span>
                            </div>
                            <h3>${p.titulo}</h3>
                          </header>
                          <p class="opt-prep-statement">${p.enunciado}</p>

                          ${mode === "desarrollo" ? html`
                            ${(p.rubricaApartados || []).slice(0, -1).map((criterion, part) => html`
                              <label class="opt-solver-editor-label">${criterion.nombre} · ${criterion.puntos} pts
                                <textarea class="opt-solver-textarea" rows="5" data-cf-part="${idx}:${part}"
                                  ${isReviewed ? "readonly" : ""}>${draft.parts?.[part] || ""}</textarea>
                              </label>`)}
                          ` : html`<fieldset class="opt-prep-fieldset" ${isReviewed ? "disabled" : ""}>
                            <legend class="sr-only">Decisión para ${p.id}</legend>
                            ${(p.opciones || []).map(
                              (op) => html`
                                <label class="opt-prep-option">
                                  <input type="radio" name="cf-choice-${idx}" value="${op.id}" ${draft.choice === op.id ? "checked" : ""} />
                                  <span><strong>${op.id.toUpperCase()})</strong> ${op.texto}</span>
                                </label>
                              `
                            )}
                          </fieldset>`}

                          <label class="opt-solver-editor-label">
                            ${mode === "desarrollo" ? (p.rubricaApartados || []).at(-1)?.nombre || "Justificación" : "Explica tu decisión (por qué)"}
                            <textarea class="opt-solver-textarea" rows="3" data-cf-why="${idx}" placeholder="Justifica supuestos, ecuaciones, método o límites..." ${isReviewed ? "readonly" : ""}>${draft.why || ""}</textarea>
                          </label>

                          <details class="opt-ctrl-rubric">
                            <summary>Rúbrica por apartado (${p.puntaje} pts)</summary>
                            <ul>
                              ${(p.rubricaApartados || []).map(
                                (r) => html`<li><strong>${r.nombre} (${r.puntos} pts):</strong> ${r.criterio}</li>`
                              )}
                            </ul>
                          </details>

                          ${isReviewed && graded
                            ? html`
                                ${mode === "rapida" ? html`<div class="opt-prep-feedback ${graded.earned === graded.max ? "is-ok" : "is-warn"}">
                                  <p><strong>Alternativa elegida</strong> ${graded.feedback}</p>
                                </div>` : ""}
                                <div class="opt-prep-solution" data-cf-sol>
                                  <p><strong>Solución desarrollada:</strong> ${p.solucionDesarrollada}</p>
                                  ${mode === "desarrollo" ? html`<fieldset>
                                    <legend>Autoevaluación por apartado</legend>
                                    ${(p.rubricaApartados || []).map((criterion, part) => {
                                      const available = (part === p.rubricaApartados.length - 1 ? draft.why : draft.parts?.[part])?.trim();
                                      const saved = review[`calibracion:${p.id}`]?.[part];
                                      return html`<details data-cf-calibration="${p.id}:${part}">
                                        <summary>${criterion.nombre} · ${criterion.puntos} puntos</summary>
                                        <p>Tu respuesta · ${available || "Sin respuesta"}</p>
                                        <dl>${criterion.anclas.map(({ porcentaje, respuesta }) => html`
                                          <dt>${porcentaje}%</dt><dd>${respuesta}</dd>`)}</dl>
                                        <label class="opt-prep-option">
                                          <input type="checkbox" data-cf-compare ${saved?.compared ? "checked" : ""} ${available ? "" : "disabled"}>
                                          Comparé mi respuesta con las tres anclas.
                                        </label>
                                        <fieldset data-cf-checklist ${saved?.compared && available ? "" : "disabled"}>
                                          <legend>Marca la evidencia que aparece en tu respuesta</legend>
                                          ${criterion.criteriosBinarios.map((criterion, index) => html`<label class="opt-prep-option">
                                            <input type="checkbox" data-cf-criterion value="${index}" ${saved?.criteria?.includes(index) ? "checked" : ""}>
                                            ${criterion}
                                          </label>`)}
                                        </fieldset>
                                      </details>`;
                                    })}
                                  </fieldset>` : ""}
                                  <p>${graded.validation?.reason || "Compara tu justificación con la pauta."}</p>
                                  <fieldset ${graded.validation?.accepted === false ? "disabled" : ""}>
                                    <legend>Afirmaciones presentes en mi justificación</legend>
                                    ${(p.autoevaluacion?.afirmaciones || []).map((statement, i) => html`
                                      <label class="opt-prep-option"><input type="checkbox" data-cf-review="${p.id}" value="${i}"
                                        ${review[p.id]?.includes(i) ? "checked" : ""}> ${statement}</label>
                                    `)}
                                  </fieldset>
                                  <details><summary>Errores que debo evitar</summary>
                                    <ul>${(p.autoevaluacion?.errores || []).map((error) => html`<li>${error}</li>`)}</ul>
                                  </details>
                                </div>
                              `
                            : html`<div class="opt-prep-solution" data-cf-sol hidden></div>`}
                        </article>
                      `;
                    })}
                  </section>

                  ${isRunning
                    ? html`
                        <div class="opt-guided-actions">
                          <button type="button" class="code-btn" id="opt-cf-save-btn">Guardar borrador</button>
                          <button type="button" class="code-btn opt-primary-btn" id="opt-cf-submit-btn">Entregar y revisar simulacro</button>
                        </div>
                      `
                    : html`
                        <div class="opt-prep-feedback is-ok">
                          <p><strong>Resultado de revisión (${verData.label})</strong> · Compara tu justificación con cada pauta.</p>
                          <p><a href="#opt-caso-telematico">Practicar el memo del caso integrador telemático</a></p>
                          ${mode === "desarrollo" ? html`<div data-cf-report aria-live="polite"></div>` : ""}
                        </div>
                      `}
                `
              : ""}
          </article>
        `
      );

      if (focusTarget) els.article.querySelector(focusTarget)?.focus();

      els.article.querySelectorAll("[data-cf-ver]").forEach((b) => {
        b.addEventListener("click", () => {
          activeVersion = b.getAttribute("data-cf-ver") || "A";
          draw(`[data-cf-ver="${activeVersion}"]`);
        });
      });

      els.article.querySelectorAll("[data-cf-mode]").forEach((button) => {
        button.addEventListener("click", () => {
          selectedMode = button.dataset.cfMode;
          draw(`[data-cf-mode="${selectedMode}"]`);
        });
      });

      els.article.querySelector("#opt-cf-start-btn")?.addEventListener("click", () => {
        const att = session.start();
        reviewAttemptId = att.id;
        draw("#opt-cf-timer");
      });

      els.article.querySelectorAll("[data-cf-open-att]").forEach((b) => {
        b.addEventListener("click", () => {
          reviewAttemptId = b.getAttribute("data-cf-open-att");
          draw("h1");
        });
      });

      els.article.querySelectorAll("[data-cf-review]").forEach((input) => {
        input.addEventListener("change", () => {
          const problem = input.dataset.cfReview;
          const selected = [...els.article.querySelectorAll(`[data-cf-review="${problem}"]:checked`)]
            .map((control) => Number(control.value));
          const saved = PyBook.storage.get(reviewKey, {});
          const record = { ...saved[shownAttempt.id], [problem]: selected };
          PyBook.storage.set(reviewKey, { ...saved, [shownAttempt.id]: record });
        });
      });

      function collectCodes() {
        return problems.map((_, idx) => {
          const checked = els.article.querySelector(`input[name="cf-choice-${idx}"]:checked`);
          const whyEl = els.article.querySelector(`[data-cf-why="${idx}"]`);
          return JSON.stringify({
            version: effectiveVer,
            mode,
            parts: [...els.article.querySelectorAll(`[data-cf-part^="${idx}:"]`)].map((part) => part.value),
            choice: checked?.value || "",
            why: whyEl?.value || "",
          });
        });
      }

      els.article.querySelector("#opt-cf-save-btn")?.addEventListener("click", () => {
        if (!shownAttempt) return;
        session.save(shownAttempt.id, collectCodes());
        PyBook.announce("Borrador del simulacro guardado");
      });

      function submit() {
        if (!shownAttempt) return;
        const frozen = session.freeze(shownAttempt.id, collectCodes());
        const scores = problems.map((p, idx) => mode === "rapida" ? gradeProblem(p, parseDraft(frozen.codigos[idx])).earned : 0);
        session.recordGrade(shownAttempt.id, scores);
        reviewAttemptId = shownAttempt.id;
        draw("h1");
        PyBook.announce("Simulacro entregado y listo para revisión");
      }

      els.article.querySelector("#opt-cf-submit-btn")?.addEventListener("click", submit);
      if (isRunning) {
        els.article.querySelectorAll("[data-cf-why], [data-cf-part], input[name^='cf-choice-']").forEach((field) =>
          field.addEventListener("input", () => session.save(shownAttempt.id, collectCodes())));
      }
      if (isReviewed && mode === "desarrollo") {
        const report = els.article.querySelector("[data-cf-report]");
        function showReport(scores) {
          if (!report) return;
          const skills = new Map();
          let total = 0, marked = 0, pending = 0;
          for (const [index, problem] of problems.entries()) {
            const draft = parseDraft(shownAttempt.codigos?.[index]);
            for (const [i, criterion] of (problem.rubricaApartados || []).entries()) {
              const item = skills.get(criterion.habilidad) || { earned: 0, max: 0, target: criterion.repaso };
              const entry = scores[`calibracion:${problem.id}`]?.[i];
              const value = entry?.compared ? Math.floor(criterion.puntos * entry.criteria.length / 2) : undefined;
              const answer = i === problem.rubricaApartados.length - 1 ? draft.why : draft.parts?.[i];
              if (answer?.trim() && value === undefined) pending++;
              if (value !== undefined) marked++;
              item.earned += value || 0;
              item.max += criterion.puntos;
              total += value || 0;
              skills.set(criterion.habilidad, item);
            }
          }
          const needs = [...skills.values()].sort((a, b) => a.earned / a.max - b.earned / b.max)[0];
          PyBook.setSafeHtml(report, html`
            <h2>Puntaje de autoevaluación por habilidad</h2>
            <p>${marked ? `${total}/100 pts autoevaluados` : "Aún no asignaste puntos."}${pending ? ` · ${pending} apartados pendientes.` : ""}</p>
            <ul>${[...skills].map(([skill, points]) => html`<li>${skill} · ${points.earned}/${points.max}</li>`)}</ul>
            ${marked && needs?.earned < needs?.max ? html`<p>Repaso sugerido ·
              <a href="#opt-${needs.target.toLowerCase()}"><code>${needs.target}</code></a>.</p>` : ""}
          `);
        }
        showReport(review);
        els.article.querySelectorAll("[data-cf-calibration]").forEach((unit) => {
          unit.addEventListener("change", () => {
            const [problem, part] = unit.dataset.cfCalibration.split(":");
            const compared = unit.querySelector("[data-cf-compare]").checked;
            const fieldset = unit.querySelector("[data-cf-checklist]");
            fieldset.disabled = !compared;
            const criteria = [];
            for (const item of fieldset.querySelectorAll("[data-cf-criterion]")) {
              if (!compared) item.checked = false;
              if (item.checked) criteria.push(Number(item.value));
            }
            const saved = PyBook.storage.get(reviewKey, {});
            const previous = saved[shownAttempt.id] || {};
            const key = `calibracion:${problem}`;
            const next = { ...previous, [key]: { ...previous[key], [part]: { compared, criteria } } };
            PyBook.storage.set(reviewKey, { ...saved, [shownAttempt.id]: next });
            showReport(next);
          });
        });
      }

      if (isRunning && shownAttempt) {
        const timerEl = els.article.querySelector("#opt-cf-timer");
        let previous = remainingSec;
        timerId = setInterval(() => {
          if (!timerEl || !timerEl.isConnected) {
            clearTimer();
            return;
          }
          const rem = PyBook.certamenSession.remaining(shownAttempt, Date.now());
          timerEl.textContent = formatMMSS(rem);
          if (rem === 0) {
            submit();
            return;
          }
          const milestone = [300, 60].filter((seconds) => previous > seconds && rem <= seconds).at(-1);
          if (milestone) PyBook.announce(milestone === 60 ? "Queda un minuto en el simulacro" : "Quedan cinco minutos en el simulacro");
          previous = rem;
        }, 1000);
      }
    }

    draw();
  }

  PyBook.optCertamenFinal = {
    ensureCertamenData,
    render: renderCertamenFinal,
  };
})();
