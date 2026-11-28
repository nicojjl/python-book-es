(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  let pyodideInstance = null;
  let pyodideLoadingPromise = null;

  async function ensurePyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (pyodideLoadingPromise) return pyodideLoadingPromise;

    const statusEl = document.getElementById("runtime-status");
    if (statusEl) statusEl.textContent = "Cargando Python...";

    pyodideLoadingPromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          script.onload = resolve;
          script.onerror = () => reject(new Error("No se pudo cargar Pyodide."));
          document.head.appendChild(script);
        });
      }

      const py = await window.loadPyodide();
      pyodideInstance = py;
      if (statusEl) statusEl.textContent = "Python 3 listo";
      return py;
    })();

    try {
      return await pyodideLoadingPromise;
    } catch (err) {
      pyodideLoadingPromise = null;
      if (statusEl) statusEl.textContent = "Error al cargar Python";
      throw err;
    }
  }

  async function runPythonCode(code, inputs = null) {
    const py = await ensurePyodide();
    const logs = [];

    py.setStdout({
      batched: (text) => logs.push(text)
    });
    py.setStderr({
      batched: (text) => logs.push(text)
    });

    const globals = py.toPy({ __name__: "__main__" });
    globals.set("__judge_code__", code);
    const hasCustomInputs = Array.isArray(inputs);
    if (hasCustomInputs) {
      const pyInputs = py.toPy(inputs);
      globals.set("__judge_inputs__", pyInputs);
      pyInputs.destroy();
    }

    const wrapper = hasCustomInputs
      ? `import builtins as __builtins_mod__, sys as __sys_mod__\n__sys_mod__.modules.pop("this", None)\n__orig_input__ = __builtins_mod__.input\n__input_iter__ = iter(__judge_inputs__)\ndef __judge_input__(prompt=""):\n    try:\n        return next(__input_iter__)\n    except StopIteration:\n        raise EOFError("El programa pidió más entradas con input() de las esperadas.")\n__builtins_mod__.input = __judge_input__\ntry:\n    _ns = {"__name__": "__main__"}\n    exec(compile(__judge_code__, "<ejercicio>", "exec"), _ns)\nfinally:\n    __builtins_mod__.input = __orig_input__\n`
      : `import sys as __sys_mod__\n__sys_mod__.modules.pop("this", None)\n_ns = {"__name__": "__main__"}\nexec(compile(__judge_code__, "<ejercicio>", "exec"), _ns)\n`;

    try {
      await py.runPythonAsync(wrapper, { globals });
      return {
        ok: true,
        rawOutput: logs.join("\n"),
        output: logs.length ? logs.join("\n") : "(Ejecución completada sin salida)"
      };
    } catch (err) {
      return {
        ok: false,
        rawOutput: logs.join("\n"),
        output: err.message || String(err)
      };
    } finally {
      globals.destroy();
    }
  }

  PyBook.ensurePyodide = ensurePyodide;
  PyBook.runPythonCode = runPythonCode;
})();
