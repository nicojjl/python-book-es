(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.PyBook ||= {}).certamenGrade = api;
})(globalThis, function (root) {
  "use strict";
  const pending = new Map();
  const normalize = text => String(text ?? "").replace(/\r\n/g, "\n").trim();
  function execution(problem, code, inputs) {
    if (problem.verificador) code += "\n\n" + problem.verificador;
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
      const correct = result.ok && normalize(result.rawOutput ?? result.output) === normalize(test.expectedOutput);
      if (correct) passed[test.tipo]++;
      else if (test.obligatorio) return 0;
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
  function renderResult(container, attempt, exam, lessonHref) {
    const doc = container.ownerDocument;
    const make = (tag, text) => {
      const element = doc.createElement(tag);
      element.textContent = text;
      return element;
    };
    const format = value => value.toLocaleString("es-CL", { maximumFractionDigits: 2 });
    const heading = make("h1", "Resultado del certamen");
    heading.tabIndex = -1;
    const result = make("section");
    result.className = "certamen-results";
    const breadcrumb = make("nav");
    breadcrumb.setAttribute("aria-label", "Ruta del resultado");
    breadcrumb.className = "certamen-result-breadcrumb";
    const back = make("a", `← ${/^m\d+$/.test(exam.moduleId) ? "Módulo " + exam.moduleId.slice(1) : exam.titulo.split(" · ").at(-1)}`);
    back.href = lessonHref;
    breadcrumb.append(back, make("span", "/"), make("span", "Resultados"));
    const titleRow = make("header");
    titleRow.className = "certamen-result-heading";
    const badge = make("span", "Completado");
    badge.className = "certamen-result-badge";
    titleRow.append(heading, badge);
    const { isPassing, scoreLabel, PASS_BOUNDARY } = root.PyBook.certamenAccess;
    const passed = isPassing(attempt.total);
    const summaryBox = make("section");
    summaryBox.className = "prep-card certamen-score";
    const points = make("strong", `${format(attempt.total)} / 100`);
    const progress = make("progress");
    progress.max = 100;
    progress.value = attempt.total;
    progress.setAttribute("aria-label", "Puntos obtenidos");
    const summaryText = make("strong", `${scoreLabel(attempt.total)} · ${format(attempt.total)}/100`);
    const feedback = passed ? "Cumpliste el criterio de aprobación del módulo."
      : attempt.total >= 50 ? "Estuviste cerca. Revisa tus soluciones y vuelve a rendir si te quedan intentos."
        : "Revisa las soluciones de referencia y practica antes de tu próximo intento.";
    const scoreRow = make("div");
    scoreRow.className = "certamen-score-row";
    const tally = make("div");
    tally.className = "certamen-score-tally";
    tally.append(points, make("span", "Puntos obtenidos"));
    const meter = make("div");
    meter.className = "certamen-score-meter";
    meter.append(make("strong", `${format(attempt.total)}/100`), progress,
      make("small", `Nota de aprobación: más de ${PASS_BOUNDARY}/100`));
    scoreRow.append(tally, meter);
    const outcome = make("div");
    outcome.className = "certamen-result-notice";
    outcome.dataset.outcome = passed ? "passed" : "review";
    const mark = make("span", passed ? "✓" : "△");
    mark.setAttribute("aria-hidden", "true");
    const description = make("div");
    description.append(summaryText, make("p", feedback));
    outcome.append(mark, description);
    summaryBox.append(scoreRow, outcome);
    result.append(breadcrumb, titleRow, summaryBox);
    container.replaceChildren(result);
    for (const [i, problem] of exam.problemas.entries()) {
      const card = doc.createElement("section");
      card.className = "prep-card certamen-result-card";
      const solution = make("details", "");
      solution.className = "predict-box";
      const body = doc.createElement("div");
      body.className = "predict-body";
      body.append(make("pre", problem.solucionReferencia));
      const solutionLabel = make("summary");
      const codeIcon = make("span", "‹/›");
      codeIcon.setAttribute("aria-hidden", "true");
      solutionLabel.append(codeIcon, make("span", "Ver solución de referencia"));
      solution.append(solutionLabel, body);
      const problemHeader = make("header");
      problemHeader.className = "certamen-result-problem";
      problemHeader.append(make("h2", problem.titulo), make("strong", `${format(attempt.puntajes[i])} / 50 pts`));
      card.append(problemHeader, make("p", `Problema ${i + 1} · 50 puntos máx.`), solution);
      result.append(card);
    }
    heading.focus();
    return result;
  }
  return { execution, gradeProblem, submitAttempt, renderResult };
});
