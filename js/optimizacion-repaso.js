(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const DAY = 86_400_000;
  const INTERVALS = [1, 7, 14];
  const skillCards = {
    O0: ["Evaluar una desigualdad", (n) => [`Evalúa 2x_1+x_2 en (${n}, 3).`, 2 * n + 3]],
    O1: ["Calcular el inventario final", (n) => [`El inventario inicial es ${n}, produces 18 y entregas 12. ¿Cuál es el saldo final?`, n + 6]],
    O2: ["Evaluar el óptimo sobre una arista", (n) => [`Maximiza 3x_1+3x_2 con x_1+x_2<=${n} y x>=0. Ingresa el valor óptimo.`, 3 * n]],
    O3: ["Aplicar la razón mínima", (n) => [`Una columna entrante tiene coeficientes 2 y 1. Las holguras iniciales son ${2 * n} y ${n + 3}. ¿Hasta cuánto puede aumentar la entrante?`, n]],
    O4: ["Vincular capacidad y activación", (n) => [`El flujo satisface x<=${n}y, con y binaria. Si la sede está ${n % 2 ? "abierta" : "cerrada"}, ¿cuál es el flujo máximo?`, n % 2 ? n : 0]],
    O5: ["Verificar una cota de poda", (n) => [`Minimizas con incumbente ${n}. La única rama tiene cota inferior 8. ¿Cuántas unidades puede mejorar como máximo la incumbente?`, Math.max(0, n - 8)]],
    O6: ["Propagar un inicio mínimo", (n) => [`A comienza en el bloque ${n} y dura 2. B debe esperar a que termine. ¿Cuál es el primer inicio permitido para B?`, n + 2]],
    O7: ["Calcular capacidad de despacho ociosa", (n) => [`Una bodega ofrece ${n + 5} unidades y envía 3 a un destino y 2 a otro. ¿Cuánta oferta queda?`, n]],
    O8: ["Conservar flujo en un nodo", (n) => [`Un router recibe ${n + 6} unidades, consume 2 y envía 4 por el primer arco. ¿Cuántas envía por el segundo?`, n]],
    O9: ["Comparar dos asignaciones", (n) => [`Los costos por técnico son (${n}, ${n + 1}) y (${n + 2}, ${n + 5}). Cada tarea se cubre una vez. ¿Cuál es el mínimo costo?`, 2 * n + 3]],
    O10: ["Calcular el límite de un corte DFJ", (n) => [`En una red de ${n + 3} ciudades detectas un subciclo de ${n} ciudades. ¿Cuántos arcos internos permite como máximo el corte DFJ?`, n - 1]],
    O11: ["Auditar una holgura", (n) => [`Un plan usa ${n + 1} unidades de un recurso y dispone de 20. ¿Cuál es su holgura?`, 19 - n]],
    O12: ["Calcular el incremento de costo", (n) => [`Satisfecho el tope del generador barato, la demanda aumenta en ${n} kW. El otro cobra $7/kW y dispone de capacidad suficiente. ¿Cuánto sube el costo?`, 7 * n]],
  };

  function variant(unit, seed) {
    const n = 3 + seed % 15;
    const [name, generate] = skillCards[unit];
    const [prompt, answer] = generate(n);
    return { unit, name, prompt, answer };
  }

  function chooseUnits(catalog, control, state, now, limit = 6) {
    const eligible = catalog.modules.filter((module) => skillCards[module.code] &&
      (Math.max(...module.weeks) < control.week || control.units.includes(module.code)));
    const due = eligible.filter(({ code }) => (state.due[code] || 0) <= now).map(({ code }) => code);
    const leitner = globalThis.PyBookEval;
    const scheduled = [];
    for (const group of [due.filter((code) => control.units.includes(code)), due.filter((code) => !control.units.includes(code))]) {
      const boxes = Object.fromEntries(group.map((code) => [code, state.leitner.boxes[code] || { box: 1 }]));
      scheduled.push(leitner.pickNextLeitnerBatch({ boxes }, limit));
    }
    const [current, prior] = scheduled;
    const session = [];
    for (let i = 0; session.length < limit && (i < current.length || i < prior.length); i++) {
      if (current[i]) session.push(current[i]);
      if (prior[i] && session.length < limit) session.push(prior[i]);
    }
    return session;
  }

  function record(state, unit, correct, now) {
    const leitner = globalThis.PyBookEval.recordLeitnerAnswer(state.leitner, unit, correct);
    const age = (now - (state.last[unit] ?? now)) / DAY;
    const cohort = age >= 14 ? "d14" : age >= 7 ? "d7" : null;
    const metrics = { ...state.metrics };
    if (cohort) {
      const prev = metrics[cohort] || { correct: 0, total: 0 };
      metrics[cohort] = { correct: prev.correct + Number(correct), total: prev.total + 1 };
    }
    return {
      ...state,
      leitner,
      due: { ...state.due, [unit]: now + INTERVALS[leitner.boxes[unit].box - 1] * DAY },
      last: { ...state.last, [unit]: now },
      metrics,
    };
  }

  function emptyState() {
    return { leitner: globalThis.PyBookEval.createLeitnerState([]), due: {}, last: {}, metrics: {} };
  }

  function addCalibration(calibration, unit, confidence, correct) {
    const raw = String(confidence ?? "").trim();
    const value = Number(raw);
    if (!raw || !Number.isInteger(value) || value < 0 || value > 100) return calibration;
    const previous = calibration[unit] || { count: 0, errorSum: 0, high: 0, highWrong: 0 };
    const high = value >= 80;
    return { ...calibration, [unit]: {
      count: previous.count + 1,
      errorSum: previous.errorSum + (value / 100 - Number(correct)) ** 2,
      high: previous.high + Number(high),
      highWrong: previous.highWrong + Number(high && !correct),
    } };
  }

  function mountLessonCalibration(article, lesson) {
    const storage = PyBook.storage;
    const key = storage.KEYS.OPT_REVIEW.key;
    for (const [index, card] of [...article.querySelectorAll("[data-opt-activity] .opt-ex-card")].entries()) {
      const feedback = card.querySelector(".opt-feedback");
      if (!feedback) continue;
      const id = `${lesson.code}:${index}`;
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.max = "100";
      input.step = "1";
      label.append("Confianza antes de responder (0–100) ", input);
      card.querySelector("h3")?.after(label);
      card.addEventListener("click", (event) => {
        if (input.disabled || !event.target.closest("button")) return;
        const before = feedback.dataset.state;
        queueMicrotask(() => {
          const outcome = feedback.dataset.state;
          if (before || !["ok", "err"].includes(outcome)) return;
          input.disabled = true;
          const saved = storage.get(key) || emptyState();
          if (saved.lessonCalibration?.[id]) return;
          storage.set(key, { ...saved, lessonCalibration: { ...saved.lessonCalibration, [id]: true },
            calibration: addCalibration(saved.calibration || {}, lesson.moduleCode, input.value, outcome === "ok") });
        });
      }, true);
    }
  }

  function bankAttempt(id, seed, update = {}) {
    const storage = PyBook.storage;
    const key = storage.KEYS.OPT_REVIEW.key;
    const state = storage.get(key) || emptyState();
    const saved = state.bank?.[id];
    const previous = saved?.seed === seed ? saved : { seed, level: 0 };
    if (update.level === undefined && update.correct === undefined) return previous;
    const next = { ...previous };
    if (update.level !== undefined) next.level = Math.max(previous.level, update.level);
    let result = state;
    if (update.correct !== undefined && !previous.graded) {
      next.graded = true;
      const unit = id.split("-")[0];
      const mastery = update.correct && next.level < 3;
      const leitner = globalThis.PyBookEval.recordLeitnerAnswer(state.leitner, unit, mastery);
      result = { ...state, leitner,
        calibration: addCalibration(state.calibration || {}, unit, next.level === 0 ? update.confidence : null, update.correct),
        due: { ...state.due, [unit]: Date.now() + INTERVALS[leitner.boxes[unit].box - 1] * DAY } };
    }
    storage.set(key, { ...result, bank: { ...state.bank, [id]: next } });
    return next;
  }

  function mount(catalog, control, root) {
    if (!root || !globalThis.PyBookEval) return;
    const { html } = PyBook._ctx;
    const storage = PyBook.storage;
    const key = storage.KEYS.OPT_REVIEW.key;
    let state = storage.get(key) || emptyState();
    const session = chooseUnits(catalog, control, state, Date.now());
    let index = 0;

    function draw() {
      const unit = session[index];
      const progress = ["d7", "d14"].map((cohort, i) => {
        const sample = state.metrics[cohort];
        return `${i === 0 ? "7–13" : "14+"} días · ${sample ? `${sample.correct}/${sample.total}` : "sin mediciones"}`;
      });
      const card = unit && variant(unit, window.crypto.getRandomValues(new Uint32Array(1))[0]);
      PyBook.setSafeHtml(root, html`
        <h2>Repaso espaciado por habilidad</h2>
        <p>Retención local · ${progress.join(" · ")}</p>
        <details>
          <summary>Calibración de confianza por módulo</summary>
          <p>El puntaje Brier es el promedio del error cuadrático entre tu confianza y el resultado. Cero indica coincidencia perfecta en la muestra.</p>
          <ul>${control.units.map((code) => {
            const metric = state.calibration?.[code];
            return html`<li><strong>${code}</strong> · ${metric?.count
              ? html`Brier ${(metric.errorSum / metric.count).toFixed(2)} · ${metric.count} respuestas sin pistas
                ${metric.high >= 2 && metric.highWrong * 2 >= metric.high ? html`<p>
                  Repasa dos errores que respondiste con confianza alta. Escribe el criterio que usarás antes de resolver otros dos
                  <a href="#opt-${code.toLowerCase()}-prep">problemas del módulo</a>.</p>` : ""}`
              : "Sin estimaciones registradas"}</li>`;
          })}</ul>
        </details>
        ${card ? html`
          <p>${index + 1}/${session.length} · ${card.name}</p>
          <form>
            <label>${card.prompt}
              <input name="answer" inputmode="decimal" required aria-label="Respuesta numérica">
            </label>
            <button class="code-btn opt-primary-btn">Comprobar</button>
          </form>
          <p data-opt-review-feedback aria-live="polite"></p>
          <button type="button" class="code-btn" data-opt-review-next hidden>Continuar el repaso</button>
        ` : html`<p>${session.length ? "Sesión terminada." : "No hay habilidades programadas para repasar hoy."}</p>`}
      `);
      if (!card) return;
      const form = root.querySelector("form");
      const next = root.querySelector("[data-opt-review-next]");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const input = form.elements.namedItem("answer");
        if (input.disabled) return;
        const raw = input.value.trim().replace(",", ".");
        if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)) {
          root.querySelector("[data-opt-review-feedback]").textContent = "Ingresa un número.";
          return;
        }
        const correct = Math.abs(Number(raw) - card.answer) < 1e-8;
        state = record(storage.get(key) || state, unit, correct, Date.now());
        storage.set(key, state);
        root.querySelector("[data-opt-review-feedback]").textContent = correct
          ? "Respuesta correcta." : `Resultado para revisar · ${card.answer}.`;
        input.disabled = true;
        form.querySelector("button").disabled = true;
        next.hidden = false;
        next.focus();
      });
      next.addEventListener("click", () => {
        index += 1;
        draw();
        root.querySelector("input")?.focus();
      });
    }
    draw();
  }

  PyBook.optReview = { mount, chooseUnits, record, variant, bankAttempt, addCalibration, mountLessonCalibration };
})();
