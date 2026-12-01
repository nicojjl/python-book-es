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

  function initMod17Widgets() {
    const fmtEl = document.getElementById("m17-format-lab");
    if (fmtEl) {
      fmtEl.innerHTML = `
        <div class="demo-controls" style="gap:8px;flex-wrap:wrap;align-items:center;">
          <input id="m17-num" aria-label="Número de entrada para formatear" type="number" step="any" value="12345.678" style="width:120px;padding:4px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;" />
          <select id="m17-spec" aria-label="Especificador de formato Python" style="padding:4px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;">
            <option value=",.2f">Miles y 2 decimales (,.2f)</option>
            <option value=">12.2f">Alineado derecha (>12.2f)</option>
            <option value=".1%">Porcentaje (.1%)</option>
          </select>
          <button type="button" class="code-btn" id="m17-fmt-run">Formatear</button>
        </div>
        <pre id="m17-fmt-out" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"></pre>
      `;
      fmtEl.querySelector("#m17-fmt-run")?.addEventListener("click", async () => {
        const n = Number(fmtEl.querySelector("#m17-num").value || 0);
        const spec = fmtEl.querySelector("#m17-spec").value;
        const r = await PyBook.runPythonCode(`x = ${n}\nprint(f"{x:${spec}}")`, []);
        fmtEl.querySelector("#m17-fmt-out").textContent = `f"{x:${spec}}" -> "${r.rawOutput.trim()}"`;
      });
    }

    const rxBox = document.getElementById("m17-regex-tester");
    let testerApi = null;
    if (rxBox) {
      testerApi = createRegexTester(rxBox);
    }
    document.querySelectorAll("button[data-rx-preset]").forEach((b) => {
      b.addEventListener("click", () => { if (testerApi) testerApi.setPattern(b.dataset.rxPreset); });
    });

    const phEl = document.getElementById("m17-pattern-hunter");
    if (phEl) {
      phEl.innerHTML = `
        <div>Texto: <code>"ID: 404, Código: 200"</code> — escribe una regex para capturar solo los números:</div>
        <div class="demo-controls" style="margin-top:6px;gap:6px;"><input id="m17-ph-in" aria-label="Expresión regular para buscar coincidencias" value="\\d+" style="padding:4px 8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;" /><button type="button" class="code-btn" id="m17-ph-chk">Probar</button></div>
        <div id="m17-ph-fb" style="margin-top:6px;font-size:0.9em;"></div>
      `;
      phEl.querySelector("#m17-ph-chk")?.addEventListener("click", async () => {
        const pat = phEl.querySelector("#m17-ph-in").value;
        const r = await PyBook.runPythonCode(`import re\nprint(re.findall(${JSON.stringify(pat)}, "ID: 404, Código: 200"))`, []);
        phEl.querySelector("#m17-ph-fb").textContent = r.rawOutput.includes("404") && r.rawOutput.includes("200") ? `✅ ¡Capturados!: ${r.rawOutput}` : `Resultado: ${r.output}`;
      });
    }

    const badgesEl = document.getElementById("m17-badges-grid");
    if (badgesEl) {
      const c = typeof PyBook.getCompletedSet === "function" ? PyBook.getCompletedSet() : new Set();
      const s = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
      const un = {
        "m17-b1": c.has("m17-leccion-1") || (s.has("ej-e17-1") && s.has("ej-e17-2")),
        "m17-b2": c.has("m17-leccion-2") || (s.has("ej-e17-3") && s.has("ej-e17-4") && s.has("ej-e17-5")),
        "m17-b3": c.has("m17-leccion-3") || s.has("ej-e17-8")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheat("m17-cheatsheet-download", "m17-cheatsheet-print", "python_regex_texto_cheat_sheet.txt", [
      "HOJA DE TRUCOS - REGEX Y TEXTO (MODULO 17)",
      'f"{x:>10.2f}" | f"{n:,}" | unicodedata.normalize("NFD", s)',
      "re.search / fullmatch / findall / finditer / sub",
      "\\d \\w \\s \\b ^ $ * + ? *? (?P<nombre>...) (?=...)"
    ]);
  }

  /* ========================================================================
     MÓDULO 18 WIDGETS
     ======================================================================== */

  const mountAll = () => {
    initMod17Widgets();
  };
  PyBook.initMod17Widgets = initMod17Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod17", mountAll);
  }
})();
