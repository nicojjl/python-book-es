(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const EXEC_TIMEOUT_MS = 6000;
  let worker = null;
  let reqSeq = 0;
  const pending = new Map();

  function setStatus(text) {
    const statusEl = document.getElementById("runtime-status");
    if (statusEl) statusEl.textContent = text;
  }

  function resetWorker(reasonMsg) {
    if (worker) {
      worker.terminate();
      worker = null;
    }
    for (const [, p] of pending) {
      clearTimeout(p.timer);
      p.resolve({
        ok: false,
        rawOutput: "",
        output: reasonMsg || "Ejecución cancelada."
      });
    }
    pending.clear();
  }

  function getWorker() {
    if (worker) return worker;
    setStatus("Cargando Python...");
    worker = new Worker("js/pyodide.worker.js");
    worker.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === "ready") {
        setStatus("Python 3 listo");
        return;
      }
      const p = pending.get(msg.id);
      if (!p) return;
      clearTimeout(p.timer);
      pending.delete(msg.id);
      p.resolve(msg);
    };
    worker.onerror = (err) => {
      setStatus("Error en Python");
      resetWorker(err.message || "Error inesperado en el Web Worker.");
    };
    return worker;
  }

  function callWorker(payload, timeoutMs = EXEC_TIMEOUT_MS) {
    const w = getWorker();
    const id = ++reqSeq;
    return new Promise((resolve) => {
      const timer = timeoutMs
        ? setTimeout(() => {
            pending.delete(id);
            resetWorker(
              "Tu programa parece estar en un bucle infinito. ¿Olvidaste actualizar la variable de la condición?"
            );
            setStatus("Python 3 listo");
          }, timeoutMs)
        : null;

      pending.set(id, { resolve, timer });
      w.postMessage({ id, ...payload });
    });
  }

  async function ensurePyodide() {
    return callWorker({ action: "init" }, 30000);
  }

  async function runPythonCode(code, inputs = null, options = {}) {
    const interactive = Boolean(options.interactive);
    return callWorker(
      {
        action: "run",
        code,
        inputs: Array.isArray(inputs) ? inputs : [],
        interactive,
        files: options.files || null
      },
      EXEC_TIMEOUT_MS
    );
  }

  async function runAstCheck(code, astChecks) {
    const res = await callWorker(
      {
        action: "ast",
        code,
        checksJson: JSON.stringify(astChecks || [])
      },
      15000
    );
    if (!res.ok) {
      return [{ ok: false, message: res.output || "Error al analizar AST." }];
    }
    return res.report || [];
  }

  async function runWithInlineInput(code, outputEl, initialInputs = [], files = null) {
    const { escapeHtml } = PyBook;
    const collected = Array.isArray(initialInputs) ? [...initialInputs] : [];

    const existingPrompt = outputEl.parentNode?.querySelector(".inline-input-prompt");
    if (existingPrompt) existingPrompt.remove();

    while (true) {
      const res = await runPythonCode(code, collected, { interactive: true, files });
      if (!res.needInput) {
        outputEl.textContent = res.output;
        if (!res.ok) outputEl.classList.add("has-error");
        return res;
      }

      outputEl.textContent = res.rawOutput
        ? `${res.rawOutput}\nEsperando entrada...`
        : "Esperando entrada del usuario...";

      const val = await new Promise((resolve) => {
        const bar = document.createElement("div");
        bar.className = "judge-inputs-bar inline-input-prompt";
        bar.innerHTML = `
          <label>${escapeHtml(res.prompt || "Ingresa un valor:")}</label>
          <input type="text" class="judge-inputs-field" placeholder="Escribe aquí y pulsa Enter..." />
          <button type="button" class="code-btn btn-viz-add">Enviar</button>
        `;
        outputEl.parentNode.insertBefore(bar, outputEl.nextSibling);
        const inp = bar.querySelector("input");
        const sendBtn = bar.querySelector("button");
        inp.focus();

        const submit = () => {
          const v = inp.value;
          bar.remove();
          resolve(v);
        };
        sendBtn.addEventListener("click", submit);
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        });
      });

      collected.push(val);
    }
  }

  PyBook.ensurePyodide = ensurePyodide;
  PyBook.runPythonCode = runPythonCode;
  PyBook.runAstCheck = runAstCheck;
  PyBook.runWithInlineInput = runWithInlineInput;
})();
