(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const num = (seed, offset, span) => offset + (seed >>> 0) % span;

  function formulation(seed) {
    const u = num(seed, 4, 97);
    const v = num(Math.floor(seed / 97), 3, 29);
    const c = [5, 4], A = [[2, 1], [1, 2]], b = [2 * u + v, u + 2 * v];
    const answer = 5 * u + 4 * v;
    return { prompt: `Modela una mezcla de productos con aportes 5 y 4, consumos (2,1) y (1,2), y capacidades ${b[0]} y ${b[1]}. ¿Cuál es su utilidad máxima?`,
      answer, solution: `El modelo es max Z=5x_1+4x_2 con 2x_1+x_2<=${b[0]}, x_1+2x_2<=${b[1]} y x>=0. El cruce (${u}, ${v}) alcanza ${answer}.`,
      check: { c, a: A, b, sense: "max" }, method: "pl" };
  }

  function slack(seed) {
    const x = [num(seed, 2, 97), num(seed >> 7, 2, 29)];
    const A = [[2, 3], [1, 2]];
    const b = [2 * x[0] + 3 * x[1] + 1, x[0] + 2 * x[1] + 2];
    const c = [15, 22];
    const answer = 15 * x[0] + 22 * x[1];
    return { prompt: `Para un plan independiente (${x.join(", ")}), el montaje consume 2x_1+3x_2 con tope ${b[0]} y la prueba x_1+2x_2 con tope ${b[1]}. Aportes 15 y 22. Verifica las holguras e ingresa la utilidad total.`,
      answer, solution: `Sobran 1 unidad de montaje y 2 de prueba. La utilidad es ${answer}.`,
      check: { c, a: A, b, x }, method: "comprobar_plan" };
  }

  function pivot(seed) {
    const answer = num(seed, 2, 97), a = [[2, 1], [1, 1]], b = [2 * answer, answer + 3];
    return { prompt: `En la tabla inicial de max Z=4x_1+3x_2 con 2x_1+x_2<=${b[0]} y x_1+x_2<=${b[1]}, entra x_1. Calcula la razón mínima e ingresa el nuevo valor de x_1.`,
      answer, solution: `Las razones son ${b[0]}/2=${answer} y ${b[1]}. Sale la primera holgura. El nuevo valor de x_1 es ${answer} y Z=${4 * answer}.`,
      check: { a, b, c: [4, 3] }, method: "pivote", resultPath: ["x", 0] };
  }

  function integer(seed) {
    const base = num(seed, 4, 19), b = [2 * base + 1, 3 * base + 1];
    const c = [19, 5], a = [[2, 3], [3, 1]];
    let answer = -Infinity;
    for (let x1 = 0; x1 <= base; x1++) {
      const x2 = Math.floor(Math.min((b[0] - 2 * x1) / 3, b[1] - 3 * x1));
      answer = Math.max(answer, 19 * x1 + 5 * x2);
    }
    return { prompt: `Maximiza 19x_1+5x_2 con 2x_1+3x_2<=${b[0]}, 3x_1+x_2<=${b[1]} y variables enteras no negativas. Compara el plan redondeado con los vecinos factibles e ingresa el máximo entero.`,
      answer, solution: `Para cada x_1 entero desde 0 hasta ${base}, usa el mayor x_2 que cumplen ambas cotas. Evaluar la lista da el máximo ${answer}.`,
      check: { c, a, b, sense: "max", integer: [1, 1] }, method: "pl" };
  }

  function branch(seed) {
    const incumbent = num(seed, 12, 97);
    const bounds = [incumbent - 2, incumbent + 3, incumbent + 8];
    const prune = seed % 2;
    if (prune) bounds[0] = incumbent + 1;
    const answer = prune ? 3 : 2;
    return { prompt: `Se maximiza con incumbente ${incumbent}. Las cotas superiores de tres ramas abiertas son ${bounds.join(", ")}. ¿Cuántas ramas pueden aún mejorar la incumbente?`,
      answer, solution: `${answer} ramas tienen cota superior estrictamente mayor que ${incumbent}.`,
      check: { sense: "max", incumbent, bounds }, method: "poda", resultPath: ["podados"], remaining: bounds.length };
  }

  function transport(seed) {
    const first = num(seed, 3, 97), second = num(seed >> 7, 5, 29), last = second - 2;
    const p = seed % 2 ? first + 5 : first + 2;
    const costs = [[2, 5], [4, 1]], supply = [p, last], demand = [first, second];
    const answer = 2 * first + 5 * 2 + last;
    return { prompt: `Ofertas ${supply.join(" y ")}, demandas ${demand.join(" y ")}, tarifas ((2,5),(4,1)). La oferta es una cota máxima y la demanda es exacta. Ingresa el costo mínimo.`,
      answer, solution: `Envía (${first}, 2, 0, ${last}). Satisface ambos pedidos y usa primero los arcos de menor tarifa. El costo es ${answer}.`,
      check: { supply, demand, costs, caps: [[null, null], [null, null]] }, method: "transporte" };
  }

  function assignment(seed) {
    const base = num(seed, 2, 97), column = (seed >>> 0) % 3;
    const costs = [0, 1, 2].map((i) => [0, 1, 2].map((j) =>
      j === (i + column) % 3 ? base + i : base + 5 + i + j));
    const answer = 3 * base + 3;
    return { prompt: `Tres técnicos cubren tres tareas. Sus costos son ${JSON.stringify(costs)}. Cada tarea se asigna una vez. Ingresa el costo mínimo global.`,
      answer, solution: `Las tareas de los técnicos en orden son ${[0, 1, 2].map((i) => 1 + (i + column) % 3).join(", ")}. Cada mínimo por fila cae en una columna distinta y la suma es ${answer}.`,
      check: { costs }, method: "asignacion" };
  }

  function subtour(seed) {
    const count = num(seed, 2, 6), start = num(seed >> 4, 1, 8);
    const nodes = Array.from({ length: count }, (_, i) => start + i).join(", ");
    const answer = count - 1;
    return { prompt: `La solución relajada de un TSP de 20 nodos contiene un subciclo en S={${nodes}}. Define variables binarias y formula el corte DFJ que elimina ese subconjunto sin prohibir arcos internos individuales.`,
      answer, solution: `Para S={${nodes}}, la suma de arcos x_{ij} con i y j en S e i distinto de j debe ser <=${answer}. El subciclo usa ${count} arcos internos y viola esa cota.`,
      check: { size: count }, method: "dfj", resultPath: ["limite"] };
  }

  function sensitivity(seed) {
    const cap = num(seed, 12, 37), demand = cap + num(seed >>> 6, 2, 13);
    const low = num(seed >>> 12, 3, 11), high = low + num(seed >>> 17, 2, 9);
    const answer = low * cap + high * (demand - cap);
    return {
      prompt: `Un enlace admite ${cap} unidades a tarifa ${low} y otro puede cubrir el resto a tarifa ${high}. La demanda sube a ${demand}. Ingresa el costo total mínimo.`,
      answer,
      solution: `El primer enlace queda saturado en ${cap}. El segundo cubre ${demand - cap}. El costo total es ${answer}.`,
      method: "pl",
      check: { c: [low, high], eq: [[1, 1]], rhs: [demand], bounds: [[0, cap], [0, null]] },
    };
  }

  const generators = { formulation, slack, pivot, integer, branch, transport, assignment, subtour, sensitivity };
  const numeric = { C1: "slack", C2: "formulation", C3: "pivot", C4: "integer", C5: "transport", C6: "assignment", C7: "sensitivity" };

  function apply(control, question, seed) {
    const key = question.desarrollo?.tipo === "numerica" ? numeric[control]
      : question.desarrollo?.tipo === "formulacion" && control === "C7" ? "subtour" : null;
    if (!key) return question;
    const variant = generators[key](seed);
    return {
      ...question, enunciado: variant.prompt, solucion: variant.solution,
      desarrollo: { ...question.desarrollo, ...(key !== "subtour" ?
        { consigna: "Ingresa el valor solicitado.", respuesta: variant.answer } : {}) },
    };
  }

  PyBook.optVariants = { generators, apply, numeric };
})();
