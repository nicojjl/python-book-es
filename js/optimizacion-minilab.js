(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  let loading;

  function same(actual, expected) {
    if (typeof expected === "number") {
      return typeof actual === "number" && Math.abs(actual - expected) <= 1e-7;
    }
    if (Array.isArray(expected)) {
      return Array.isArray(actual) && actual.length === expected.length &&
        expected.every((value, i) => same(actual[i], value));
    }
    return actual === expected;
  }

  async function check(code, lab) {
    await PyBook.ensurePyodideRuntime();
    const rules = [
      { forbidImports: ["sys", "js", "pyodide", "inspect"], message: "Resuelve con los argumentos recibidos por resolver." },
      { forbidCalls: ["eval", "exec", "open"], message: "Trabaja con los datos de la función sin leer archivos ni ejecutar texto." },
    ];
    if (lab.packages.includes("scipy")) rules.push({ requireCalls: ["linprog"], message: "Llama a linprog con la matriz de transporte." });
    if (lab.packages.includes("numpy")) rules.push({ requireCalls: ["array"], message: "Construye la tabla como array de NumPy." });
    const diagnostics = await PyBook.runAstCheck(code, rules);
    if (diagnostics.some((result) => !result.ok)) return { diagnostics: diagnostics.filter((result) => !result.ok) };
    const cases = [...lab.visible, ...lab.hidden];
    const args = JSON.stringify(JSON.stringify(cases.map((entry) => entry.args)));
    const response = await PyBook.runPythonCode(`${code}

import json as _lab_json
_lab_inputs = _lab_json.loads(${args})
print(_lab_json.dumps([resolver(*_lab_args) for _lab_args in _lab_inputs], allow_nan=False))
`, [], { packages: lab.packages, timeoutMs: lab.packages.length ? 120000 : 6000 });
    if (!response.ok) {
      return { diagnostics: [{ message: "Python no completó las pruebas. Revisa la firma, los tipos que devuelve resolver y la disponibilidad de los paquetes." }] };
    }
    try {
      const answers = JSON.parse(response.rawOutput.trim().split("\n").at(-1));
      return { results: cases.map((entry, index) => same(answers[index], entry.expected)) };
    } catch {
      return { diagnostics: [{ message: "Devuelve el resultado con return en un formato compatible con JSON." }] };
    }
  }

  async function mount(code, button, root) {
    const { html } = PyBook._ctx;
    try {
      loading ||= fetch("optimizacion/data/mini-labs.json")
        .then((response) => {
          if (!response.ok) throw new Error("El mini-lab no pudo cargarse.");
          return response.json();
        })
        .catch((error) => { loading = null; throw error; });
      const lab = (await loading)[code];
      if (!lab) throw new Error("Este mini-lab no está disponible.");
      if (!root.isConnected) return;
      PyBook.setSafeHtml(root, html`
        <h2>Mini-lab de Python · ${lab.title}</h2>
        <p>${lab.minutes} minutos · ${lab.description}</p>
        <h3>Caso visible</h3>
        <pre><code>${JSON.stringify(lab.visible[0].args)} → ${JSON.stringify(lab.visible[0].expected)}</code></pre>
        <label>Implementa la función
          <textarea class="opt-solver-textarea" aria-label="Código del mini-lab" rows="12" spellcheck="false">def ${lab.signature}:
    pass</textarea>
        </label>
        <p><button class="code-btn opt-primary-btn" type="button" data-opt-lab-check>Comprobar código</button></p>
        <div role="status" aria-live="polite"></div>
        <details><summary>Ver solución comentada</summary><pre><code class="language-python">${lab.solution}</code></pre></details>
      `);
      const editor = root.querySelector("textarea");
      const checkButton = root.querySelector("[data-opt-lab-check]");
      const output = root.querySelector('[role="status"]');
      checkButton.addEventListener("click", async () => {
        checkButton.disabled = true;
        output.textContent = "Comprobando…";
        try {
          const { diagnostics, results } = await check(editor.value, lab);
          if (diagnostics) output.textContent = diagnostics.map((item) => item.message).join(" ");
          else {
            const hidden = results.slice(lab.visible.length);
            output.textContent = `Caso visible: ${results[0] ? "correcto" : "revisar"}. Casos adicionales: ${hidden.filter(Boolean).length}/${hidden.length}.`;
          }
        } catch {
          output.textContent = "No se pudo comprobar el código. Vuelve a intentarlo.";
        } finally {
          checkButton.disabled = false;
        }
      });
      editor.focus();
    } catch (error) {
      button.disabled = false;
      root.querySelector("[role=status]").textContent = error.message;
    }
  }

  PyBook.optMiniLabs = { mount };
})();
