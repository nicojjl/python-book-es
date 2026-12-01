(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function esc(s) {
    return typeof PyBook.escapeHtml === "function"
      ? PyBook.escapeHtml(s)
      : String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
  }

  function hl(s) {
    return typeof PyBook.highlightPython === "function" ? PyBook.highlightPython(s) : esc(s);
  }

  function setupCheat(dlId, printId, filename, lines) {
    const pBtn = document.getElementById(printId);
    if (pBtn) pBtn.addEventListener("click", () => window.print());
    const dBtn = document.getElementById(dlId);
    if (dBtn) {
      dBtn.addEventListener("click", () => {
        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  /* ========================================================================
     1. COMPONENTE REUTILIZABLE: Terminal Simulada (venv, pip, git)
     ======================================================================== */
  function createSimTerminal(container, opts = {}) {
    if (!container) return null;
    const state = {
      venvActive: false,
      packages: ["pip==24.0"],
      gitInit: false,
      branch: "main",
      branches: { main: ["c0: Inicial"] },
      staged: [],
      history: []
    };

    const promptStr = () =>
      (state.venvActive ? "(.venv) " : "") +
      (state.gitInit ? `~/proyecto (${state.branch})$` : "~/proyecto$");

    container.innerHTML = `
      <span class="sim-badge">Simulación: en tu computador real esto lo ejecutarías en la terminal</span>
      <div class="sim-terminal">
        <div class="sim-term-log"></div>
        <div class="sim-term-row">
          <span class="sim-term-prompt"></span>
          <input type="text" class="sim-term-input" aria-label="${esc(opts.placeholder || "Terminal simulada: escribe un comando y pulsa Enter")}" placeholder="${esc(opts.placeholder || "Escribe un comando y pulsa Enter...")}" />
        </div>
      </div>
      ${opts.quickBtns ? `<div class="demo-controls" style="margin-top:8px;flex-wrap:wrap;gap:6px;">${opts.quickBtns.map((b) => `<button type="button" class="code-btn" data-qcmd="${esc(b)}">${esc(b)}</button>`).join("")}</div>` : ""}
    `;

    const logEl = container.querySelector(".sim-term-log");
    const promptEl = container.querySelector(".sim-term-prompt");
    const inputEl = container.querySelector(".sim-term-input");

    const append = (line) => {
      logEl.textContent += (logEl.textContent ? "\n" : "") + line;
      logEl.scrollTop = logEl.scrollHeight;
    };

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      append(`${promptStr()} ${cmd}`);
      state.history.push(cmd);

      if (cmd === "python -m venv .venv" || cmd === "python3 -m venv .venv") {
        append("Entorno virtual '.venv' creado correctamente.");
      } else if (cmd.includes("activate")) {
        state.venvActive = true;
        append("Entorno (.venv) activado.");
      } else if (cmd.startsWith("pip install ")) {
        const pkg = cmd.replace("pip install ", "").trim();
        state.packages.push(`${pkg}==1.0.0`);
        append(`Successfully installed ${pkg}-1.0.0`);
      } else if (cmd === "pip list") {
        append("Package    Version\n---------- -------\n" + state.packages.map((p) => p.replace("==", "   ")).join("\n"));
      } else if (cmd.startsWith("pip freeze")) {
        append(state.packages.join("\n"));
      } else if (cmd === "git init") {
        state.gitInit = true;
        append("Initialized empty Git repository in ~/proyecto/.git/");
      } else if (cmd === "git status") {
        append(state.gitInit ? `On branch ${state.branch}\nStaged: ${state.staged.length ? state.staged.join(", ") : "(ninguno)"}` : "fatal: not a git repository");
      } else if (cmd.startsWith("git add ")) {
        const f = cmd.replace("git add ", "").trim();
        state.staged.push(f);
        append(`Agregado al área de preparación (staging): ${f}`);
      } else if (cmd.startsWith("git commit -m ")) {
        const msg = cmd.replace("git commit -m ", "").replace(/^["']|["']$/g, "");
        const id = "c" + state.branches[state.branch].length;
        state.branches[state.branch].push(`${id}: ${msg}`);
        state.staged = [];
        append(`[${state.branch} ${id}] ${msg}`);
      } else if (cmd.startsWith("git branch ") || cmd.startsWith("git switch -c ") || cmd.startsWith("git checkout -b ")) {
        const br = cmd.split(/\s+/).pop();
        if (!state.branches[br]) state.branches[br] = [...state.branches[state.branch]];
        state.branch = br;
        append(`Switched to branch '${br}'`);
      } else if (cmd.startsWith("git switch ") || cmd.startsWith("git checkout ")) {
        const br = cmd.split(/\s+/).pop();
        if (state.branches[br]) {
          state.branch = br;
          append(`Switched to branch '${br}'`);
        } else {
          append(`error: pathspec '${br}' did not match any branch`);
        }
      } else if (cmd.startsWith("git merge ")) {
        const src = cmd.replace("git merge ", "").trim();
        if (state.branches[src]) {
          state.branches[state.branch].push(`merge(${src})`);
          append(`Merge made by the 'ort' strategy (${src} -> ${state.branch}).`);
        }
      } else if (cmd === "git log") {
        append([...state.branches[state.branch]].reverse().join("\n"));
      } else {
        append(`Comando simulado reconocido: '${cmd}' (usa comandos de venv, pip o git).`);
      }

      promptEl.textContent = promptStr();
      if (typeof opts.onUpdate === "function") opts.onUpdate(state);
    };

    promptEl.textContent = promptStr();
    if (opts.welcome) append(opts.welcome);

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const v = inputEl.value;
        inputEl.value = "";
        runCmd(v);
      }
    });
    container.querySelectorAll("button[data-qcmd]").forEach((b) => {
      b.addEventListener("click", () => runCmd(b.dataset.qcmd));
    });

    return { runCmd, state };
  }

  /* ========================================================================
     2. COMPONENTE REUTILIZABLE: Animador de Algoritmos
     ======================================================================== */
  function createAlgoAnimator(container, opts) {
    if (!container) return;
    let frames = opts.buildFrames();
    let idx = 0;
    let timer = null;
    let speedMs = 450;

    const draw = () => {
      if (!container.isConnected) {
        if (timer) clearInterval(timer);
        return;
      }
      const f = frames[idx] || frames[0];
      const maxVal = Math.max(...f.arr, 1);
      container.innerHTML = `
        <div class="demo-controls" style="flex-wrap:wrap;gap:6px;margin-bottom:8px;">
          <button type="button" class="code-btn" id="aa-play">▶ Play</button>
          <button type="button" class="code-btn" id="aa-pause">⏸ Pausa</button>
          <button type="button" class="code-btn" id="aa-step">Paso</button>
          <button type="button" class="code-btn" id="aa-reset">↺ Reiniciar</button>
          <select id="aa-speed" aria-label="Velocidad de la animación" style="padding:4px 6px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;">
            <option value="500" ${speedMs === 500 ? "selected" : ""}>1x</option>
            <option value="250" ${speedMs === 250 ? "selected" : ""}>2x</option>
            <option value="120" ${speedMs === 120 ? "selected" : ""}>4x</option>
          </select>
          <span style="font-size:0.85em;">Comparaciones: <strong>${f.cmp}</strong> · Intercambios: <strong>${f.swap}</strong></span>
        </div>
        <div class="algo-bars">
          ${f.arr
            .map((v, i) => {
              const cls = f.done?.includes(i)
                ? "is-done"
                : f.swapIdx?.includes(i)
                  ? "is-swap"
                  : f.cmpIdx?.includes(i)
                    ? "is-cmp"
                    : "";
              return `<div class="algo-bar ${cls}" style="height:${Math.round((v / maxVal) * 100)}%">${v}</div>`;
            })
            .join("")}
        </div>
        <div role="status" aria-live="polite" style="margin-top:6px;font-size:0.88em;color:var(--viz-pos);">${esc(f.note || "")}</div>
        ${
          opts.codeLines
            ? `<pre style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.82em;overflow-x:auto;">${opts.codeLines
                .map(
                  (ln, li) =>
                    `<div style="padding:1px 4px;${f.line === li + 1 ? "background:var(--accent-soft);font-weight:700;" : ""}">${esc(ln)}</div>`
                )
                .join("")}</pre>`
            : ""
        }
      `;
      container.querySelector("#aa-play")?.addEventListener("click", () => {
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          if (idx < frames.length - 1) {
            idx += 1;
            draw();
          } else {
            clearInterval(timer);
            timer = null;
          }
        }, speedMs);
      });
      container.querySelector("#aa-pause")?.addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      });
      container.querySelector("#aa-step")?.addEventListener("click", () => {
        if (idx < frames.length - 1) {
          idx += 1;
          draw();
          container.querySelector("#aa-step")?.focus();
        }
      });
      container.querySelector("#aa-reset")?.addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        frames = opts.buildFrames();
        idx = 0;
        draw();
        container.querySelector("#aa-reset")?.focus();
      });
      container.querySelector("#aa-speed")?.addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
      });
    };
    draw();
  }

  /* ========================================================================
     3. COMPONENTE REUTILIZABLE: Probador de Regex (Pyodide re)
     ======================================================================== */
  function explainRegexTokens(pat) {
    const tokens = [
      ["\\d", "Dígito (0-9)"],
      ["\\w", "Carácter de palabra (letra, dígito o _)"],
      ["\\s", "Espacio en blanco"],
      ["\\b", "Límite de palabra"],
      ["(?P<", "Grupo con nombre"],
      ["(?=", "Lookahead positivo"],
      ["+", "1 o más repeticiones"],
      ["*", "0 o más repeticiones"],
      ["?", "0 o 1 (o cuantificador perezoso)"],
      ["^", "Inicio de cadena/línea"],
      ["$", "Fin de cadena/línea"]
    ];
    const found = tokens.filter(([tok]) => pat.includes(tok)).map(([t, d]) => `${t}: ${d}`);
    return found.length ? found.join(" · ") : "Coincidencia literal de caracteres.";
  }

  function createRegexTester(container, opts = {}) {
    if (!container) return;
    container.innerHTML = `
      <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
        <input id="rx-pat" aria-label="Patrón de expresión regular" value="${esc(opts.pattern || "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b")}" style="flex:1;min-width:220px;padding:6px 8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;" />
        <label style="font-size:0.85em;"><input type="checkbox" id="rx-ign" aria-label="Ignorar mayúsculas y minúsculas (re.IGNORECASE)" /> IGNORECASE</label>
        <button type="button" class="code-btn" id="rx-run">▶ Probar con Python re</button>
      </div>
      <textarea id="rx-text" aria-label="Texto de prueba para la expresión regular" rows="3" style="width:100%;margin-top:8px;padding:8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;">${esc(opts.text || "Contacto: ana@python.org o soporte@empresa.cl para dudas.")}</textarea>
      <div id="rx-explain" style="margin-top:6px;font-size:0.84em;color:var(--fg-muted);"></div>
      <div id="rx-hl" class="rx-highlight" style="margin-top:8px;"></div>
      <pre id="rx-groups" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-size:0.84em;white-space:pre-wrap;"></pre>
    `;

    const patEl = container.querySelector("#rx-pat");
    const textEl = container.querySelector("#rx-text");
    const ignEl = container.querySelector("#rx-ign");
    const expEl = container.querySelector("#rx-explain");
    const hlEl = container.querySelector("#rx-hl");
    const grpEl = container.querySelector("#rx-groups");

    const run = async () => {
      const pat = patEl.value;
      const txt = textEl.value;
      expEl.textContent = "Explicación: " + explainRegexTokens(pat);
      const flags = ignEl.checked ? "re.IGNORECASE" : "0";
      const py = `import json, re\npat = ${JSON.stringify(pat)}\ntxt = ${JSON.stringify(txt)}\nres = []\nfor m in re.finditer(pat, txt, ${flags}):\n    res.append({"start": m.start(), "end": m.end(), "match": m.group(0), "groups": list(m.groups()), "named": m.groupdict()})\nprint(json.dumps(res, ensure_ascii=False))`;
      const r = await PyBook.runPythonCode(py, []);
      if (!r.ok) {
        hlEl.textContent = "Error en patrón: " + r.output;
        grpEl.textContent = "";
        return;
      }
      try {
        const matches = JSON.parse(r.rawOutput.trim() || "[]");
        let html = "";
        let cursor = 0;
        for (const m of matches) {
          html += esc(txt.slice(cursor, m.start));
          html += `<span class="rx-match">${esc(txt.slice(m.start, m.end))}</span>`;
          cursor = m.end;
        }
        html += esc(txt.slice(cursor));
        hlEl.innerHTML = html || "(texto vacío)";
        grpEl.textContent = matches.length
          ? matches.map((m, i) => `#${i + 1}: "${m.match}" | grupos=${JSON.stringify(m.groups)}`).join("\n")
          : "Sin coincidencias.";
      } catch {
        hlEl.textContent = txt;
      }
    };

    container.querySelector("#rx-run")?.addEventListener("click", run);
    return { setPattern: (p) => { patEl.value = p; run(); }, run };
  }

  /* ========================================================================
     MÓDULO 15 WIDGETS
     ======================================================================== */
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
        view.innerHTML = `
          <pre style="margin:0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.82em;overflow-x:auto;">${lines.map((l, i) => `<div style="${st && st.line === i + 1 ? "background:var(--accent-soft);font-weight:700;" : ""}">${i + 1}: ${esc(l)}</div>`).join("")}</pre>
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
  function initMod16Widgets() {
    const bigoEl = document.getElementById("m16-bigo-chart");
    if (bigoEl) {
      bigoEl.innerHTML = `
        <div class="demo-controls"><label>Tamaño n = <strong id="m16-n-val">20</strong></label><input type="range" id="m16-n-range" aria-label="Tamaño de entrada n para comparar complejidad" min="2" max="50" value="20" /></div>
        <div id="m16-bigo-bars" style="margin-top:8px;display:grid;gap:4px;font-family:monospace;font-size:0.84em;"></div>
      `;
      const rng = bigoEl.querySelector("#m16-n-range");
      const valEl = bigoEl.querySelector("#m16-n-val");
      const barsEl = bigoEl.querySelector("#m16-bigo-bars");
      const draw = () => {
        const n = Number(rng.value);
        valEl.textContent = n;
        const rows = [
          ["O(1)", 1],
          ["O(log n)", Math.round(Math.log2(n))],
          ["O(n)", n],
          ["O(n log n)", Math.round(n * Math.log2(n))],
          ["O(n^2)", n * n]
        ];
        const max = n * n;
        barsEl.innerHTML = rows.map(([lbl, v]) => `<div>${lbl.padEnd(10)} ${String(v).padStart(5)} <span style="display:inline-block;height:10px;width:${Math.max(4, Math.round((v / max) * 240))}px;background:var(--accent);"></span></div>`).join("");
      };
      rng.addEventListener("input", draw);
      draw();
    }

    const bgGame = document.getElementById("m16-bigo-game");
    if (bgGame) {
      bgGame.innerHTML = `
        <pre style="margin:0 0 8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"><code>for i in lista:\n    for j in lista:\n        print(i, j)</code></pre>
        <div class="demo-controls" style="gap:6px;"><button type="button" class="code-btn" data-bo="n">O(n)</button><button type="button" class="code-btn" data-bo="n2">O(n²)</button></div>
        <div id="m16-bg-fb" role="status" aria-live="polite" style="margin-top:6px;font-size:0.9em;"></div>
      `;
      bgGame.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-bo]");
        if (!b) return;
        bgGame.querySelector("#m16-bg-fb").textContent = b.dataset.bo === "n2" ? "✅ ¡Correcto! Dos bucles anidados sobre n elementos -> O(n²)." : "❌ Hay un bucle dentro de otro.";
      });
    }

    const linEl = document.getElementById("m16-linear-viz");
    if (linEl) {
      const stack = [10, 20];
      const queue = ["A", "B"];
      const drawLin = () => {
        linEl.innerHTML = `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            <div style="padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);">
              <strong>Pila (LIFO):</strong> [${stack.join(", ")}]
              <div class="demo-controls" style="margin-top:6px;gap:6px;"><button type="button" class="code-btn" id="m16-st-push">push</button><button type="button" class="code-btn" id="m16-st-pop">pop</button></div>
            </div>
            <div style="padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);">
              <strong>Cola (FIFO):</strong> [${queue.join(", ")}]
              <div class="demo-controls" style="margin-top:6px;gap:6px;"><button type="button" class="code-btn" id="m16-q-enq">enqueue</button><button type="button" class="code-btn" id="m16-q-deq">dequeue</button></div>
            </div>
          </div>
        `;
        linEl.querySelector("#m16-st-push")?.addEventListener("click", () => { stack.push((stack.length + 1) * 10); drawLin(); });
        linEl.querySelector("#m16-st-pop")?.addEventListener("click", () => { stack.pop(); drawLin(); });
        linEl.querySelector("#m16-q-enq")?.addEventListener("click", () => { queue.push("P" + (queue.length + 1)); drawLin(); });
        linEl.querySelector("#m16-q-deq")?.addEventListener("click", () => { queue.shift(); drawLin(); });
      };
      drawLin();
    }

    const sortAnimEl = document.getElementById("m16-sort-anim");
    if (sortAnimEl) {
      createAlgoAnimator(sortAnimEl, {
        codeLines: [
          "for i in range(len(arr)):",
          "    for j in range(len(arr) - i - 1):",
          "        if arr[j] > arr[j + 1]:",
          "            arr[j], arr[j + 1] = arr[j + 1], arr[j]"
        ],
        buildFrames: () => {
          const a = [38, 15, 47, 9, 24];
          const frames = [{ arr: [...a], cmp: 0, swap: 0, cmpIdx: [], swapIdx: [], done: [], line: 1, note: "Inicio (Bubble Sort)" }];
          let cmp = 0, swap = 0;
          const done = [];
          for (let i = 0; i < a.length; i++) {
            for (let j = 0; j < a.length - i - 1; j++) {
              cmp++;
              frames.push({ arr: [...a], cmp, swap, cmpIdx: [j, j + 1], swapIdx: [], done: [...done], line: 3, note: `Comparando ${a[j]} y ${a[j + 1]}` });
              if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                swap++;
                frames.push({ arr: [...a], cmp, swap, cmpIdx: [], swapIdx: [j, j + 1], done: [...done], line: 4, note: `Intercambio` });
              }
            }
            done.push(a.length - 1 - i);
          }
          frames.push({ arr: [...a], cmp, swap, cmpIdx: [], swapIdx: [], done: [0, 1, 2, 3, 4], line: 0, note: "¡Lista ordenada!" });
          return frames;
        }
      });
    }

    const bstEl = document.getElementById("m16-bst-viz");
    if (bstEl) {
      const vals = [50, 30, 70, 20, 40];
      const drawBst = () => {
        const sorted = [...new Set(vals)].sort((a, b) => a - b);
        bstEl.innerHTML = `
          <div class="demo-controls" style="gap:6px;"><input id="m16-bst-in" aria-label="Valor numérico para insertar en el árbol BST" type="number" value="60" style="width:80px;padding:4px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;" /><button type="button" class="code-btn" id="m16-bst-add">Insertar en BST</button></div>
          <div style="margin-top:8px;font-family:monospace;">Nodos (inorden): [${sorted.join(", ")}]</div>
        `;
        bstEl.querySelector("#m16-bst-add")?.addEventListener("click", () => {
          const v = parseInt(bstEl.querySelector("#m16-bst-in").value, 10);
          if (!Number.isNaN(v)) { vals.push(v); drawBst(); }
        });
      };
      drawBst();
    }

    const graphEl = document.getElementById("m16-graph-viz");
    if (graphEl) {
      graphEl.innerHTML = `
        <div><strong>Grafo:</strong> A—B, A—C, B—D, C—D</div>
        <div class="demo-controls" style="margin-top:6px;gap:6px;"><button type="button" class="code-btn" data-gv="bfs">Animar BFS desde A</button><button type="button" class="code-btn" data-gv="dfs">Animar DFS desde A</button></div>
        <div id="m16-gv-out" style="margin-top:8px;font-family:monospace;"></div>
      `;
      graphEl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-gv]");
        if (!b) return;
        graphEl.querySelector("#m16-gv-out").textContent = b.dataset.gv === "bfs" ? "Orden BFS (por niveles): A -> B -> C -> D" : "Orden DFS (profundidad): A -> B -> D -> C";
      });
    }

    const badgesEl = document.getElementById("m16-badges-grid");
    if (badgesEl) {
      const c = typeof PyBook.getCompletedSet === "function" ? PyBook.getCompletedSet() : new Set();
      const s = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
      const un = {
        "m16-b1": c.has("m16-leccion-1") || (s.has("ej-e16-1") && s.has("ej-e16-2")),
        "m16-b2": c.has("m16-leccion-2") || s.has("ej-e16-3"),
        "m16-b3": c.has("m16-leccion-3") || s.has("ej-e16-7"),
        "m16-b4": c.has("m16-leccion-4") || s.has("ej-e16-11"),
        "m16-b5": c.has("m16-leccion-5") || s.has("ej-e16-14"),
        "m16-b6": c.has("m16-leccion-6") || s.has("ej-e16-17")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheat("m16-cheatsheet-download", "m16-cheatsheet-print", "python_algoritmos_cheat_sheet.txt", [
      "HOJA DE TRUCOS - ALGORITMOS Y ESTRUCTURAS (MODULO 16)",
      "Big-O: O(1) < O(log n) < O(n) < O(n log n) < O(n^2)",
      "list[i] O(1) | x in list O(n) | x in set/dict O(1) | deque.popleft() O(1)",
      "BFS (cola deque) -> camino mas corto sin pesos | DFS (pila/recursion)"
    ]);
  }

  /* ========================================================================
     MÓDULO 17 WIDGETS
     ======================================================================== */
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
  function initMod18Widgets() {
    const tlEl = document.getElementById("m18-timeline-anim");
    if (tlEl) {
      tlEl.innerHTML = `
        <span class="sim-badge">Simulación visual</span>
        <div style="display:grid;gap:6px;margin-top:6px;font-size:0.86em;">
          <div><strong>Secuencial (4s):</strong> [T1 1s][T2 1s][T3 1s][T4 1s]</div>
          <div><strong>Asyncio / Hilos I/O (~1s):</strong> [T1..T4 concurrentes en paralelo]</div>
        </div>
      `;
    }

    const tgEl = document.getElementById("m18-tool-game");
    if (tgEl) {
      tgEl.innerHTML = `
        <div><strong>Escenario:</strong> Descargar 100 páginas web esperando respuesta de red. ¿Qué eliges?</div>
        <div class="demo-controls" style="margin-top:6px;gap:6px;"><button type="button" class="code-btn" data-tg="async">asyncio</button><button type="button" class="code-btn" data-tg="mp">multiprocessing</button></div>
        <div id="m18-tg-fb" role="status" aria-live="polite" style="margin-top:6px;font-size:0.9em;"></div>
      `;
      tgEl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-tg]");
        if (!b) return;
        tgEl.querySelector("#m18-tg-fb").textContent = b.dataset.tg === "async" ? "✅ ¡Correcto! Es tarea limitada por E/S (I/O-bound): asyncio brilla aquí." : "❌ multiprocessing es para CPU-bound; crear procesos para esperar red es innecesario.";
      });
    }

    const raceEl = document.getElementById("m18-race-sim");
    if (raceEl) {
      let useLock = false;
      const drawRace = () => {
        raceEl.innerHTML = `
          <span class="sim-badge">Simulación de condición de carrera</span>
          <div class="demo-controls" style="margin-top:6px;gap:8px;">
            <button type="button" class="code-btn" id="m18-race-toggle" aria-pressed="${useLock ? "true" : "false"}">${useLock ? "🔒 Lock ACTIVADO" : "🔓 Lock DESACTIVADO"}</button>
            <button type="button" class="code-btn" id="m18-race-run">Simular 2 hilos (+1000 c/u)</button>
          </div>
          <div id="m18-race-out" role="status" aria-live="polite" style="margin-top:6px;font-family:monospace;"></div>
        `;
        raceEl.querySelector("#m18-race-toggle")?.addEventListener("click", () => { useLock = !useLock; drawRace(); raceEl.querySelector("#m18-race-toggle")?.focus(); });
        raceEl.querySelector("#m18-race-run")?.addEventListener("click", () => {
          const finalVal = useLock ? 2000 : 1483;
          raceEl.querySelector("#m18-race-out").textContent = useLock
            ? `Resultado final: ${finalVal} (exacto gracias a with lock:)`
            : `Resultado final: ${finalVal} (¡se perdieron 517 incrementos por condición de carrera!)`;
        });
      };
      drawRace();
    }

    const mpEl = document.getElementById("m18-mp-sim");
    if (mpEl) {
      mpEl.innerHTML = `
        <span class="sim-badge">Simulación multiprocessing (CPU-bound)</span>
        <div class="demo-controls" style="margin-top:6px;"><label>Procesos N = <strong id="m18-mp-n">4</strong></label><input id="m18-mp-rng" aria-label="Número de procesos paralelos" type="range" min="1" max="8" value="4" /></div>
        <div id="m18-mp-out" style="margin-top:6px;font-family:monospace;">Tiempo estimado: 2.5s (10s / 4 procesos)</div>
      `;
      const rng = mpEl.querySelector("#m18-mp-rng");
      rng.addEventListener("input", () => {
        const n = Number(rng.value);
        mpEl.querySelector("#m18-mp-n").textContent = n;
        mpEl.querySelector("#m18-mp-out").textContent = `Tiempo estimado: ${(10 / n).toFixed(2)}s`;
      });
    }

    const asyncEl = document.getElementById("m18-async-demo");
    if (asyncEl) {
      asyncEl.innerHTML = `
        <div class="demo-controls"><button type="button" class="code-btn" id="m18-as-run">▶ Ejecutar 5 descargas con asyncio.gather (Pyodide real)</button></div>
        <pre id="m18-as-out" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"></pre>
      `;
      asyncEl.querySelector("#m18-as-run")?.addEventListener("click", async () => {
        const out = asyncEl.querySelector("#m18-as-out");
        out.textContent = "Ejecutando corrutinas reales...";
        const py = `import asyncio, time\nasync def dl(i):\n    await asyncio.sleep(0.15)\n    return f"ok-{i}"\nasync def main():\n    t0 = time.perf_counter()\n    res = await asyncio.gather(*(dl(i) for i in range(5)))\n    print(f"Completadas {len(res)} en {time.perf_counter()-t0:.2f}s (gather)")\nawait main()`;
        const r = await PyBook.runPythonCode(py, []);
        out.textContent = r.output;
      });
    }

    const badgesEl = document.getElementById("m18-badges-grid");
    if (badgesEl) {
      const c = typeof PyBook.getCompletedSet === "function" ? PyBook.getCompletedSet() : new Set();
      const s = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
      const all = ["ej-e18-3", "ej-e18-4", "ej-e18-5", "ej-e18-6", "ej-e18-7", "ej-e18-8"].every((id) => s.has(id));
      const un = {
        "m18-b1": c.has("m18-leccion-1"),
        "m18-b2": c.has("m18-leccion-4") || s.has("ej-e18-3"),
        "m18-b3": c.has("m18-leccion-5") || s.has("ej-e18-8"),
        "m18-b4": all
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheat("m18-cheatsheet-download", "m18-cheatsheet-print", "python_concurrencia_cheat_sheet.txt", [
      "HOJA DE TRUCOS - CONCURRENCIA Y RENDIMIENTO (MODULO 18)",
      "I/O-bound -> asyncio (o threading) | CPU-bound -> multiprocessing",
      "asyncio.gather | asyncio.Semaphore | asyncio.Queue | asyncio.wait_for",
      "Medir: timeit, perf_counter, cProfile, tracemalloc"
    ]);
  }

  PyBook.createSimTerminal = createSimTerminal;
  PyBook.createAlgoAnimator = createAlgoAnimator;
  PyBook.createRegexTester = createRegexTester;
  PyBook.initMod15Widgets = initMod15Widgets;
  PyBook.initMod16Widgets = initMod16Widgets;
  PyBook.initMod17Widgets = initMod17Widgets;
  PyBook.initMod18Widgets = initMod18Widgets;
})();
