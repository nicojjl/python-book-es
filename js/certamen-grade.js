(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.PyBook ||= {}).certamenGrade = api;
})(globalThis, function (root) {
  "use strict";
  const pending = new Map();
  const normalize = text => String(text ?? "").replace(/\r\n/g, "\n").trim();
  function execution(problem, code, inputs) {
    if (!problem.variables?.length) return { code, inputs };
    const setup = problem.variables.map((name, i) => `${name} = ${JSON.stringify(inputs[i] ?? "")}`);
    return { code: [...setup, code].join("\n"), inputs: [] };
  }
  async function gradeProblem(problem, code, run) {
    const counts = { normal: 0, borde: 0 };
    const passed = { normal: 0, borde: 0 };
    for (const test of problem.testsOcultos) {
      counts[test.tipo]++;
      const sample = execution(problem, code, test.inputs);
      const result = await run(sample.code, sample.inputs);
      if (result.infraError) throw new Error("No pudimos calificar el intento. Puedes reintentar la entrega.");
      if (result.ok && normalize(result.rawOutput ?? result.output) === normalize(test.expectedOutput)) passed[test.tipo]++;
    }
    return 35 * passed.normal / counts.normal + 15 * passed.borde / counts.borde;
  }
  function submitAttempt({ attempt, exam, session, run }) {
    const key = `certamen:${exam.moduleId}:${attempt.id}`;
    if (pending.has(key)) return pending.get(key);
    async function submit() {
      const current = session.attempts().find(item => item.id === attempt.id);
      if (!current) throw new Error("El intento ya no está disponible.");
      if (current.estado === "entregado") return current;
      if (!current.entrega_iniciada) throw new Error("Falta guardar el código para la entrega.");
      const scores = [];
      for (const [i, problem] of exam.problemas.entries()) {
        scores.push(await gradeProblem(problem, current.codigos[i], run));
      }
      return session.recordGrade(current.id, scores);
    }
    const task = Promise.resolve().then(() => root.navigator?.locks?.request
      ? root.navigator.locks.request(key, submit) : submit()).finally(() => pending.delete(key));
    pending.set(key, task);
    return task;
  }
  function renderResult(container, attempt, exam) {
    const doc = container.ownerDocument;
    const make = (tag, text) => {
      const element = doc.createElement(tag);
      element.textContent = text;
      return element;
    };
    const format = value => value.toLocaleString("es-CL", { maximumFractionDigits: 2 });
    const heading = make("h1", "Resultado del certamen");
    heading.tabIndex = -1;
    const { isPassing, scoreLabel, PASS_BOUNDARY } = root.PyBook.certamenAccess;
    const passed = isPassing(attempt.total);
    const summaryBox = make("section");
    summaryBox.className = "prep-card certamen-score";
    const points = make("strong", `${format(attempt.total)} / 100`);
    const progress = make("progress");
    progress.max = 100;
    progress.value = attempt.total;
    progress.setAttribute("aria-label", "Puntos obtenidos");
    const summaryText = make("p", `${scoreLabel(attempt.total)} · ${format(attempt.total)}/100`);
    summaryText.className = "certamen-outcome";
    summaryText.dataset.outcome = passed ? "passed" : "review";
    const feedback = passed ? "Cumpliste el criterio de aprobación del módulo."
      : attempt.total >= 50 ? "Estuviste cerca. Revisa tus soluciones y vuelve a rendir si te quedan intentos."
        : "Revisa las soluciones de referencia y practica antes de tu próximo intento.";
    summaryBox.append(points, make("span", "Puntos obtenidos"), progress,
      make("small", `Aprobación: más de ${PASS_BOUNDARY}/100`), summaryText, make("p", feedback));
    container.replaceChildren(heading, summaryBox);
    for (const [i, problem] of exam.problemas.entries()) {
      const card = doc.createElement("section");
      card.className = "prep-card";
      const solution = make("details", "");
      solution.className = "predict-box";
      const body = doc.createElement("div");
      body.className = "predict-body";
      body.append(make("pre", problem.solucionReferencia));
      solution.append(make("summary", "Ver solución de referencia"), body);
      const problemHeader = make("header");
      problemHeader.className = "certamen-result-problem";
      problemHeader.append(make("h2", problem.titulo), make("strong", `${format(attempt.puntajes[i])} / 50 pts`));
      card.append(problemHeader, make("p", `Problema ${i + 1} · 50 puntos máx.`), solution);
      container.append(card);
    }
    heading.focus();
  }
  return { execution, gradeProblem, submitAttempt, renderResult };
});
