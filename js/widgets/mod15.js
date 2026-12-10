(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const { html } = PyBook;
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

  function initMod15Widgets() {
    const termEl = document.getElementById("m15-venv-term");
    if (termEl) {
      createSimTerminal(termEl, {
        welcome: "Terminal lista. Prueba: python -m venv .venv -> .venv\\Scripts\\activate -> pip install requests -> pip freeze",
        quickBtns: ["python -m venv .venv", ".venv\\Scripts\\activate", "pip install requests", "pip list", "pip freeze"]
      });
    }

    const treeEl = document.getElementById("m15-proj-tree");
    if (treeEl) {
      const items = [
        ["src/", "Código fuente principal del paquete."],
        ["tests/", "Pruebas automatizadas con pytest/unittest."],
        ["pyproject.toml", "Metadatos modernos del proyecto y configuración de herramientas."],
        ["requirements.txt", "Lista reproducible de dependencias externas."],
        [".gitignore", "Archivos ignorados por Git (.venv, __pycache__, .env)."],
        ["README.md", "Documentación inicial del proyecto."]
      ];
      let sel = 0;
      const draw = () => {
        treeEl.innerHTML = `
          <div class="demo-controls" style="gap:6px;flex-wrap:wrap;">${items.map(([k], i) => `<button type="button" class="code-btn ${i === sel ? "is-active" : ""}" data-pt="${i}">${esc(k)}</button>`).join("")}</div>
          <div style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);">${esc(items[sel][1])}</div>
        `;
        treeEl.querySelectorAll("button[data-pt]").forEach((b) => b.addEventListener("click", () => { sel = Number(b.dataset.pt); draw(); }));
      };
      draw();
    }

    // Depurador visual con sys.settrace
    const dbgEl = document.getElementById("m15-visual-debugger");
    if (dbgEl) {
      const defaultCode = `def sumar_hasta(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n\nres = sumar_hasta(3)\nprint(res)`;
      dbgEl.innerHTML = `
        <textarea id="m15-dbg-code" aria-label="Código Python para el depurador visual" rows="7" spellcheck="false" style="width:100%;padding:8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:6px;">${esc(defaultCode)}</textarea>
        <div class="demo-controls" style="margin-top:8px;gap:6px;flex-wrap:wrap;">
          <button type="button" class="code-btn" id="m15-dbg-start">▶ Iniciar traza (sys.settrace)</button>
          <button type="button" class="code-btn" id="m15-dbg-next">Siguiente línea</button>
          <button type="button" class="code-btn" id="m15-dbg-step">Entrar a función</button>
          <button type="button" class="code-btn" id="m15-dbg-cont">Continuar al final</button>
          <button type="button" class="code-btn" id="m15-dbg-reset">Reiniciar</button>
        </div>
        <div id="m15-dbg-view" style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;"></div>
      `;
      let steps = [];
      let cur = 0;
      const renderDbg = () => {
        const view = dbgEl.querySelector("#m15-dbg-view");
        const lines = dbgEl.querySelector("#m15-dbg-code").value.split("\n");
        const st = steps[cur];
        view.innerHTML = html`
          <pre style="margin:0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.82em;overflow-x:auto;">${lines.map((l, i) => html`<div style="${st && st.line === i + 1 ? "background:var(--accent-soft);font-weight:700;" : ""}">${i + 1}: ${l}</div>`)}</pre>
          <div style="padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-size:0.85em;">
            <div><strong>Paso:</strong> ${steps.length ? `${cur + 1}/${steps.length}` : "0/0"} ${st ? `(${esc(st.func)})` : ""}</div>
            <pre style="margin:6px 0 0;white-space:pre-wrap;">${st ? esc(JSON.stringify(st.locals, null, 2)) : "Pulsa 'Iniciar traza'."}</pre>
          </div>
        `;
      };
      dbgEl.querySelector("#m15-dbg-start")?.addEventListener("click", async () => {
        const r = await PyBook.runDebugTrace(dbgEl.querySelector("#m15-dbg-code").value);
        steps = r.steps || [];
        cur = 0;
        renderDbg();
      });
      dbgEl.querySelector("#m15-dbg-next")?.addEventListener("click", () => { if (cur < steps.length - 1) { cur += 1; renderDbg(); } });
      dbgEl.querySelector("#m15-dbg-step")?.addEventListener("click", () => { if (cur < steps.length - 1) { cur += 1; renderDbg(); } });
      dbgEl.querySelector("#m15-dbg-cont")?.addEventListener("click", () => { if (steps.length) { cur = steps.length - 1; renderDbg(); } });
      dbgEl.querySelector("#m15-dbg-reset")?.addEventListener("click", () => { cur = 0; renderDbg(); });
      renderDbg();
    }

    const detEl = document.getElementById("m15-bug-detective");
    if (detEl) {
      detEl.innerHTML = `
        <pre style="margin:0 0 8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"><code>1: def promedio(nums):\n2:     total = 0\n3:     for i in range(1, len(nums)):\n4:         total += nums[i]\n5:     return total / len(nums)</code></pre>
        <div class="demo-controls" style="gap:6px;"><button type="button" class="code-btn" data-bd="3">Línea 3</button><button type="button" class="code-btn" data-bd="5">Línea 5</button></div>
        <div id="m15-bd-fb" style="margin-top:6px;font-size:0.9em;"></div>
      `;
      detEl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-bd]");
        if (!b) return;
        detEl.querySelector("#m15-bd-fb").textContent = b.dataset.bd === "3" ? "✅ ¡Exacto! range(1, ...) se salta el índice 0 (error off-by-one)." : "❌ La división es correcta; el fallo está en el índice inicial del bucle.";
      });
    }

    const tcEl = document.getElementById("m15-type-checker");
    if (tcEl) {
      tcEl.innerHTML = `
        <textarea id="m15-tc-in" aria-label="Código Python para verificar anotaciones de tipo" rows="4" spellcheck="false" style="width:100%;padding:8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:6px;">def doble(x: int) -> int:\n    return x * 2\n\ndoble("hola")</textarea>
        <div class="demo-controls" style="margin-top:8px;"><button type="button" class="code-btn" id="m15-tc-run">▶ Analizar tipos (AST)</button></div>
        <pre id="m15-tc-out" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);white-space:pre-wrap;"></pre>
      `;
      tcEl.querySelector("#m15-tc-run")?.addEventListener("click", async () => {
        const r = await PyBook.runTypeCheck(tcEl.querySelector("#m15-tc-in").value);
        const issues = r.issues || [];
        tcEl.querySelector("#m15-tc-out").textContent = issues.length ? issues.join("\n") : "Success: no issues found (verificación simplificada).";
      });
    }

    const ptEl = document.getElementById("m15-pytest-demo");
    if (ptEl) {
      ptEl.innerHTML = `<span class="sim-badge">Simulación de salida pytest</span><pre style="margin:6px 0 0;padding:8px;border:1px solid var(--border);border-radius:6px;background:#111827;color:#f8fafc;">============================= test session starts ==============================\ncollected 4 items\ntest_calc.py ...F                                                        [100%]\n======================== 1 failed, 3 passed in 0.03s =========================</pre>`;
    }

    const gitEl = document.getElementById("m15-git-sim");
    if (gitEl) {
      gitEl.innerHTML = `<div id="m15-git-term"></div><pre id="m15-git-graph" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-size:0.85em;"></pre>`;
      const graphEl = gitEl.querySelector("#m15-git-graph");
      createSimTerminal(gitEl.querySelector("#m15-git-term"), {
        welcome: "Simulador Git listo. Prueba: git init -> git add app.py -> git commit -m \"Inicio\" -> git switch -c feature",
        quickBtns: ["git init", "git add app.py", 'git commit -m "Inicio"', "git switch -c feature", 'git commit -m "Nueva feature"', "git switch main", "git merge feature"],
        onUpdate: (st) => {
          graphEl.textContent = Object.entries(st.branches)
            .map(([br, commits]) => `${br === st.branch ? "* " : "  "}${br}: ${commits.join(" -> ")}`)
            .join("\n");
        }
      });
    }

    const badgesEl = document.getElementById("m15-badges-grid");
    if (badgesEl) {
      const c = typeof PyBook.getCompletedSet === "function" ? PyBook.getCompletedSet() : new Set();
      const s = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
      const un = {
        "m15-b1": c.has("m15-leccion-1") || (s.has("ej-e15-1") && s.has("ej-e15-2")),
        "m15-b2": c.has("m15-leccion-2") || (s.has("ej-e15-3") && s.has("ej-e15-4")),
        "m15-b3": c.has("m15-leccion-3") || (s.has("ej-e15-5") && s.has("ej-e15-6")),
        "m15-b4": c.has("m15-leccion-4") || (s.has("ej-e15-7") && s.has("ej-e15-8") && s.has("ej-e15-9")),
        "m15-b5": c.has("m15-leccion-5") || (s.has("ej-e15-10") && s.has("ej-e15-11") && s.has("ej-e15-12"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheat("m15-cheatsheet-download", "m15-cheatsheet-print", "python_herramientas_pro_cheat_sheet.txt", [
      "HOJA DE TRUCOS - HERRAMIENTAS DEL DESARROLLADOR (MODULO 15)",
      "python -m venv .venv | pip install / freeze > requirements.txt",
      "pdb: n, s, c, p, l, b, q | breakpoint()",
      "Type hints: def f(x: int) -> str | None:",
      "pytest: assert x == y | @pytest.fixture | @pytest.mark.parametrize",
      "git: init, status, add, commit, branch/switch, merge"
    ]);
  }

  /* ========================================================================
     MÓDULO 16 WIDGETS
     ======================================================================== */

  const mountAll = () => {
    initMod15Widgets();
  };
  PyBook.initMod15Widgets = initMod15Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod15", mountAll);
  }
})();
