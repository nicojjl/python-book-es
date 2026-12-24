(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const cases = {
    "PL con óptimo finito": { c: [-60, -50], A: [[2, 1], [1, 2]], b: [16, 14], integralidad: [0, 0] },
    "MILP con óptimo entero": { c: [-4, -3], A: [[2, 3], [3, 1]], b: [9, 8], integralidad: [1, 1] },
    "PL infactible": { c: [1], A: [[1], [-1]], b: [3, -5], integralidad: [0] },
    "PL no acotado": { c: [-1, -1], A: [[1, -1]], b: [4], integralidad: [0, 0] },
  };

  function parseModel(form) {
    const read = (name) => JSON.parse(form.elements.namedItem(name).value);
    const model = { c: read("c"), A: read("A"), b: read("b"), integralidad: read("integralidad") };
    const vector = (value, length) => Array.isArray(value) && value.length === length && value.every(Number.isFinite);
    const n = model.c?.length;
    if (!Number.isInteger(n) || n < 1 || n > 20 || !vector(model.c, n)) {
      throw new Error("c debe tener de 1 a 20 coeficientes numéricos finitos.");
    }
    if (!Array.isArray(model.A) || model.A.length > 100 || !model.A.every((row) => vector(row, n)) ||
        !vector(model.b, model.A.length)) {
      throw new Error("A debe tener hasta 100 filas de ancho igual a c y b, un límite por fila.");
    }
    if (!vector(model.integralidad, n) || !model.integralidad.every((value) => value === 0 || value === 1)) {
      throw new Error("Integralidad debe indicar 0 o 1 para cada variable.");
    }
    const manual = form.elements.namedItem("manual").value.trim();
    if (manual && !vector(read("manual"), n)) throw new Error("El plan manual debe tener la misma longitud que c.");
    return { model, manual: manual ? read("manual") : null };
  }

  function pythonSource(model) {
    const payload = JSON.stringify(JSON.stringify(model));
    return `import json
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp

model = json.loads(${payload})
c, A, b = model["c"], model["A"], model["b"]
if any(model["integralidad"]):
    constraints = LinearConstraint(A, -np.inf, b) if A else None
    result = milp(c, integrality=model["integralidad"], bounds=Bounds(0, np.inf),
                  constraints=constraints, options={"time_limit": 15})
else:
    result = linprog(c, A_ub=A or None, b_ub=b or None, bounds=(0, None),
                     method="highs", options={"time_limit": 15})
print(json.dumps({
    "status": int(result.status),
    "x": result.x.tolist() if result.x is not None else None,
    "value": float(result.fun) if result.fun is not None else None,
    "gap": result.get("mip_gap"),
    "message": result.message,
}, allow_nan=False))`;
  }

  function checkPlan(model, point) {
    const dot = (row) => row.reduce((total, coefficient, i) => total + coefficient * point[i], 0);
    const slack = model.A.map((row, i) => model.b[i] - dot(row));
    const valid = slack.every((value) => value >= -1e-7)
      && point.every((x, i) => x >= -1e-7 && (!model.integralidad[i] || Math.abs(x - Math.round(x)) < 1e-7));
    return { slack, valid, value: dot(model.c) };
  }

  let bloodSolverPromise;
  const source = document.currentScript?.src;

  async function tryBloodSolver(model) {
    if (!source || model.c.length !== 2 || model.integralidad[0] !== model.integralidad[1]) return null;
    bloodSolverPromise ||= (async () => {
      const { createOptimizationKernels } = await import(new URL("../blood/optimizacion/kernels.mjs", source));
      const response = await fetch(new URL("../assets/optimizacion-blood.wasm", source));
      if (!response.ok) throw new Error("No se pudo cargar Blood");
      const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
      return createOptimizationKernels(instance);
    })().catch(() => null);
    try {
      const kernels = await bloodSolverPromise;
      return (model.integralidad[0] ? kernels?.solveInteger2(model) : kernels?.solveLinear2(model)) ?? null;
    } catch {
      return null;
    }
  }

  function mount(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    const fields = [
      ["c", "Coeficientes de minimización c"],
      ["A", "Matriz de restricciones A"],
      ["b", "Límites b"],
      ["integralidad", "Integralidad de cada variable"],
    ];
    PyBook.setSafeHtml(root, html`
      <section class="opt-meta-card opt-block">
        <h3>Resolver un modelo de optimización</h3>
        <p>Minimiza c·x con Ax &lt;= b y x &gt;= 0. Edita los vectores en formato JSON. Usa 1 para variables enteras y 0 para continuas.</p>
        <p>Los modelos lineales o enteros acotados de dos variables y coeficientes compatibles pueden resolverse con Blood. Los demás usan HiGHS; la primera ejecución carga SciPy y sus dependencias.</p>
        <label>Modelo de ejemplo
          <select data-solver-preset>${Object.keys(cases).map((name) => html`<option>${name}</option>`)}</select>
        </label>
        <form>
          <div class="opt-ex2-grid">
            ${fields.map(([name, label]) => html`<label>${label}
              <textarea name="${name}" class="opt-solver-textarea" rows="${name === "A" ? 3 : 1}" required></textarea>
            </label>`)}
          </div>
          <label>Tu solución manual, opcional
            <input name="manual" placeholder="[6, 4]">
          </label>
          <p><button class="code-btn opt-primary-btn">Resolver</button></p>
        </form>
        <div class="opt-solver-result" role="status" aria-live="polite"></div>
      </section>
    `);
    const selector = root.querySelector("[data-solver-preset]");
    const form = root.querySelector("form");
    const result = root.querySelector('[role="status"]');
    const button = form.querySelector("button");
    const number = (x) => Number(x.toFixed(7));
    const format = (xs) => `[${xs.map(number).join(", ")}]`;

    function preset() {
      const model = cases[selector.value];
      for (const [name] of fields) form.elements.namedItem(name).value = JSON.stringify(model[name]);
      form.elements.namedItem("manual").value = "";
      result.textContent = "";
    }

    selector.addEventListener("change", preset);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      try {
        const { model, manual } = parseModel(form);
        button.disabled = true;
        selector.disabled = true;
        result.textContent = "Resolviendo el modelo…";
        let solved = await tryBloodSolver(model);
        if (!solved) {
          result.textContent = "Cargando SciPy y resolviendo el modelo…";
          await PyBook.ensurePyodideRuntime();
          const reply = await PyBook.runPythonCode(pythonSource(model), [], { packages: ["scipy"], timeoutMs: 120000 });
          if (!reply.ok) throw new Error(reply.rawOutput || reply.output || "SciPy no se pudo ejecutar.");
          solved = JSON.parse((reply.rawOutput || reply.output).trim());
        }
        const status = ["Óptimo certificado", "Límite alcanzado", "Infactible", "No acotado", "Sin certificado"];
        const actual = solved.x && checkPlan(model, solved.x);
        const comparison = manual && checkPlan(model, manual);
        PyBook.setSafeHtml(result, html`
          <p><strong>${status[solved.status] || "Estado desconocido"}</strong></p>
          <p>Motor: ${solved.engine || "HiGHS"}${solved.engine === "Blood" ? " · " + solved.message : ""}</p>
          ${solved.x ? html`<p>Solución ${format(solved.x)} · Valor ${number(solved.value ?? actual.value)} · Holguras ${format(actual.slack)}.</p>
             <p>Comprobación independiente ${actual.valid ? "factible" : "fuera de tolerancia"}.</p>`
            : html`<p>${solved.message}</p>`}
          ${comparison ? html`
            <p>Tu plan ${comparison.valid ? "es factible" : "viola cotas o integralidad"} · Valor ${number(comparison.value)} · Holguras ${format(comparison.slack)}.</p>
            ${comparison.valid && solved.status === 0 ? html`<p>Diferencia con el óptimo ${number(comparison.value - solved.value)}.</p>` : ""}
          ` : ""}
        `);
      } catch (error) {
        result.textContent = error.message;
      } finally {
        button.disabled = false;
        selector.disabled = false;
      }
    });
    preset();
  }

  PyBook.optHighs = { mount };
})();
