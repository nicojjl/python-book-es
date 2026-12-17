(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const DAY = 86_400_000;
  const INTERVALS = [1, 7, 21];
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

  const objectiveCards = {
    "O0-1": ["Resolver dos balances", (n) => [`Con x₁+x₂=${n + 4} y x₁−x₂=${n - 4}, ¿cuánto vale x₁?`, n]],
    "O0-2": skillCards.O0,
    "O1-1": ["Formular una capacidad restante", (n) => [`El primer lote usa dos horas, el segundo tres. Se fabrican ${n} del primero y dos del segundo. ¿Cuántas horas exige el plan?`, 2 * n + 6]],
    "O1-2": skillCards.O1,
    "O1-3": ["Comprobar factibilidad", (n) => [`Un plan usa ${2 * n} unidades y el máximo es ${n}. Ingresa la holgura con su signo.`, -n]],
    "O2-1": ["Evaluar una intersección", (n) => [`Desde x₁+x₂=${n + 4} y 2x₁+x₂=${2 * n + 4}, calcula Z=4x₁+3x₂ en el cruce.`, 4 * n + 12]],
    "O2-2": skillCards.O2,
    "O2-3": ["Minimizar sobre un borde", (n) => [`Minimiza 2x₁+4x₂ con demanda x₁+x₂≥${n}, x₁≤2 y variables no negativas. Ingresa el costo mínimo.`, 4 * n - 4]],
    "O3-1": skillCards.O3,
    "O3-2": ["Detectar un pivote degenerado", (n) => [`Las dos holguras son 0 y ${n}, con consumos 1 y 2 de la entrante. ¿Cuánto puede aumentar la entrante?`, 0]],
    "O4-1": ["Distinguir integralidad y relajación", (n) => [`Cada equipo consume tres horas y dispones de ${3 * n + 2}. ¿Cuántos equipos completos puedes operar?`, n]],
    "O4-2": skillCards.O4,
    "O4-3": ["Decidir cobertura de turnos", (n) => [`Se necesitan ${n} técnicos en un turno y hay dos habilitados. ¿Cuántos faltan?`, n - 2]],
    "O5-1": ["Ramificar una variable entera", (n) => [`La relajación da x₁=${n},4. ¿Cuál es el límite inferior entero de la rama derecha?`, n + 1]],
    "O5-2": skillCards.O5,
    "O6-1": ["Propagar dominios", (n) => [`El dominio de B es {${n}, ${n + 1}, ${n + 2}}. A ocupa el bloque ${n} y B debe comenzar dos o más bloques después. ¿Qué valor queda?`, n + 2]],
    "O6-2": skillCards.O6,
    "O7-1": ["Evaluar el costo de transporte", (n) => [`Envía ${n} cajas a tarifa dos y cuatro a tarifa cinco. ¿Cuánto cuesta el plan?`, 2 * n + 20]],
    "O7-2": skillCards.O7,
    "O8-1": skillCards.O8,
    "O8-2": ["Certificar un corte", (n) => [`La demanda es ${2 * n} y el único corte a los clientes admite ${n}. ¿Cuántas unidades no pueden llegar?`, n]],
    "O9-1": skillCards.O9,
    "O9-2": ["Asignar sin repetir persona", (n) => [`Hay ${2 * n} tareas obligatorias y ${n} técnicos habilitados para a lo sumo una tarea cada uno. ¿Cuántos encargos debe cubrir otro proveedor?`, n]],
    "O10-1": skillCards.O10,
    "O10-2": ["Comparar un tour y una cota", (n) => [`La mejor vuelta cuesta ${2 * n + 5} y la relajación da ${n + 5}. ¿Qué brecha absoluta queda?`, n]],
    "O11-1": ["Recuperar el signo del objetivo", (n) => [`HiGHS minimizó el negativo de la ganancia y entregó −${n + 10}. Ingresa la ganancia original.`, n + 10]],
    "O11-2": skillCards.O11,
    "O12-1": skillCards.O12,
    "O12-2": ["Cuantificar la contingencia del memo", (n) => [`Tu plan cuesta ${n + 40}. Se deben mover cuatro cajas desde una ruta de tarifa dos a otra de tarifa cinco. ¿Cuál es el nuevo costo?`, n + 52]],
  };

  function scheduledSkills(module) {
    return module.lessons?.map(({ code }) => code).filter((code) => objectiveCards[code]) || [module.code];
  }

  function legacyReview(state, catalog) {
    const next = { ...state, due: { ...state.due }, last: { ...state.last },
      leitner: { ...state.leitner, boxes: { ...state.leitner.boxes } } };
    for (const module of catalog.modules) {
      const first = scheduledSkills(module)[0];
      if (!first || !state.leitner.boxes[module.code] || next.leitner.boxes[first]) continue;
      next.leitner.boxes[first] = state.leitner.boxes[module.code];
      if (state.due[module.code] !== undefined) next.due[first] = state.due[module.code];
      if (state.last[module.code] !== undefined) next.last[first] = state.last[module.code];
    }
    return next;
  }

  function variant(unit, seed) {
    const n = 3 + seed % 15;
    const [name, generate] = objectiveCards[unit] || skillCards[unit];
    const [prompt, answer] = generate(n);
    return { unit, name, prompt, answer };
  }

  function chooseUnits(catalog, control, state, now, limit = 6) {
    const eligible = catalog.modules.filter((module) => skillCards[module.code] &&
      (Math.max(...module.weeks) < control.week || control.units.includes(module.code)));
    const leitner = globalThis.PyBookEval;
    const current = [];
    const prior = [];
    for (const module of eligible) {
      const due = scheduledSkills(module).filter((code) => (state.due[code] || 0) <= now);
      const boxes = Object.fromEntries(due.map((code) => [code, state.leitner.boxes[code] || { box: 1 }]));
      const queue = leitner.pickNextLeitnerBatch({ boxes }, due.length);
      queue.sort((a, b) => Number(state.due[b] !== undefined) - Number(state.due[a] !== undefined));
      if (queue.length) (control.units.includes(module.code) ? current : prior).push(queue);
    }
    const interleave = (queues) => Array.from({ length: limit }, (_, index) =>
      queues.map((queue) => queue[index]).filter(Boolean)).flat();
    const urgent = interleave(current), background = interleave(prior);
    const session = [];
    for (let i = 0; session.length < limit && (i < urgent.length || i < background.length); i++) {
      if (urgent[i]) session.push(urgent[i]);
      if (background[i] && session.length < limit) session.push(background[i]);
    }
    return session;
  }

  function record(state, unit, correct, now, seed) {
    const leitner = globalThis.PyBookEval.recordLeitnerAnswer(state.leitner, unit, correct);
    const age = (now - (state.last[unit] ?? now)) / DAY;
    const cohort = age >= 21 ? "d21" : age >= 7 ? "d7" : null;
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
      lastSeed: seed === undefined ? state.lastSeed : { ...state.lastSeed, [unit]: seed },
      retained: cohort ? { ...state.retained, [unit]: { ...state.retained?.[unit], [cohort]: correct } } : state.retained,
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
      const unit = update.skill || id.split("-")[0];
      const mastery = update.correct && next.level < 3;
      const leitner = globalThis.PyBookEval.recordLeitnerAnswer(state.leitner, unit, mastery);
      result = { ...state, leitner,
        calibration: addCalibration(state.calibration || {}, id.split("-")[0], next.level === 0 ? update.confidence : null, update.correct),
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
    const loadState = () => legacyReview(storage.get(key) || emptyState(), catalog);
    let state = loadState();
    const session = chooseUnits(catalog, control, state, Date.now());
    let index = 0;

    function draw() {
      const unit = session[index];
      const objectives = catalog.modules.flatMap(scheduledSkills);
      const covered = objectives.filter((objective) => state.last[objective] !== undefined).length;
      const seed = unit && (Number.isInteger(state.lastSeed?.[unit])
        ? (state.lastSeed[unit] % 15 + 1) % 15
        : window.crypto.getRandomValues(new Uint32Array(1))[0] % 15);
      const progress = ["d7", "d21"].map((cohort, i) => {
        const sample = state.metrics[cohort];
        const coverage = objectives.filter((objective) => state.retained?.[objective]?.[cohort] !== undefined).length;
        return `${i === 0 ? "7–20" : "21+"} días · ${sample ? `${sample.correct}/${sample.total}` : "sin mediciones"} · ${coverage}/${objectives.length} objetivos comprobados`;
      });
      const card = unit && variant(unit, seed);
      PyBook.setSafeHtml(root, html`
        <h2>Repaso espaciado por habilidad</h2>
        <p>Retención local · ${covered}/${objectives.length} objetivos practicados · ${progress.join(" · ")}</p>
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
        state = record(loadState(), unit, correct, Date.now(), seed);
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

  PyBook.optReview = { mount, chooseUnits, record, variant, bankAttempt, addCalibration, mountLessonCalibration, objectiveCards };
})();
