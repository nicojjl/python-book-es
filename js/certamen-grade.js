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
    container.replaceChildren(heading, make("p", `${attempt.total >= 60 ? "Aprobado" : "Por debajo de la nota de aprobación"} · ${format(attempt.total)}/100`));
    for (const [i, problem] of exam.problemas.entries()) {
      const solution = make("details", "");
      solution.append(make("summary", "Solución de referencia"), make("pre", problem.solucionReferencia));
      container.append(make("h2", problem.titulo), make("p", `${format(attempt.puntajes[i])}/50`), solution);
    }
    heading.focus();
  }
  return { execution, gradeProblem, submitAttempt, renderResult };
});
