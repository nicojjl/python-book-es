(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const {
    registerTimeout,
    registerInterval,
    setupCheatAndPrint,
    esc,
    hl,
    createSimTerminal,
    createAlgoAnimator,
    createRegexTester
  } = PyBook.widgets || {};
  const setupCheat = setupCheatAndPrint;

  function initMod14Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Flujo try / except / else / finally (Lección 1)
    const finBox = document.getElementById("m14-finally-flow");
    if (finBox) {
      let err = false;
      const draw = () => {
        finBox.innerHTML = `
          <div class="demo-controls" style="gap:6px;">
            <button type="button" class="code-btn ${!err ? "is-active" : ""}" data-ff="ok">Sin error</button>
            <button type="button" class="code-btn ${err ? "is-active" : ""}" data-ff="err">Con excepción</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            <span style="padding:6px 8px;border:1px solid var(--viz-pos);border-radius:4px;">try</span>
            <span style="padding:6px 8px;border:1px solid ${err ? "var(--viz-neg)" : "var(--border)"};opacity:${err ? 1 : 0.45};border-radius:4px;">except</span>
            <span style="padding:6px 8px;border:1px solid ${!err ? "var(--viz-pos)" : "var(--border)"};opacity:${!err ? 1 : 0.45};border-radius:4px;">else</span>
            <span style="padding:6px 8px;border:1px solid var(--viz-pos);border-radius:4px;font-weight:700;">finally (SIEMPRE)</span>
          </div>
        `;
        finBox.querySelectorAll("button[data-ff]").forEach((b) => {
          b.addEventListener("click", () => {
            err = b.dataset.ff === "err";
            draw();
          });
        });
      };
      draw();
    }

    const badgesEl = document.getElementById("m14-badges-grid");
    if (badgesEl) {
      const c = getCompletedSet(), s = getSolvedSet();
      const un = {
        "m14-b1": c.has("m14-leccion-1") || (s.has("ej-e14-1") && s.has("ej-e14-2")),
        "m14-b2": c.has("m14-leccion-2") || (s.has("ej-e14-3") && s.has("ej-e14-4")),
        "m14-b3": c.has("m14-leccion-3") || s.has("ej-e14-5"),
        "m14-b4": c.has("m14-leccion-4") || (s.has("ej-e14-6") && s.has("ej-e14-7"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheatAndPrint("m14-cheatsheet-download", "m14-cheatsheet-print", "python_errores_datos_cheat_sheet.txt", [
      "HOJA DE TRUCOS - ERRORES, RECURSOS Y DATOS (MODULO 14)",
      "raise MiError('msg') | try / except / else / finally",
      "__enter__/__exit__ | @contextmanager | contextlib.suppress",
      "logging.basicConfig(level=logging.INFO) | logger.exception()",
      "pathlib.Path | csv.DictReader | json.dumps(..., indent=2) | datetime"
    ]);
  }


  const mountAll = () => {
    initMod14Widgets();
  };
  PyBook.initMod14Widgets = initMod14Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod14", mountAll);
  }
})();
