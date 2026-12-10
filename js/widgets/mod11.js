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

  function initMod11Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Antes y después (Lección 1)
    const baBox = document.getElementById("m11-before-after");
    if (baBox) {
      const pairs = [
        {
          title: "enumerate()",
          bad: 'frutas = ["uva", "pera"]\nfor i in range(len(frutas)):\n    print(i + 1, frutas[i])',
          good: 'frutas = ["uva", "pera"]\nfor i, f in enumerate(frutas, start=1):\n    print(i, f)',
          out: "1 uva\n2 pera"
        },
        {
          title: "zip()",
          bad: 'a = ["x", "y"]\nb = [1, 2]\nfor i in range(len(a)):\n    print(a[i], b[i])',
          good: 'a = ["x", "y"]\nb = [1, 2]\nfor k, v in zip(a, b):\n    print(k, v)',
          out: "x 1\ny 2"
        }
      ];
      let idx = 0;
      const draw = () => {
        const p = pairs[idx];
        baBox.innerHTML = `
          <div class="demo-controls" style="justify-content:space-between;">
            <strong>${escapeHtml(p.title)}</strong>
            <button type="button" class="code-btn" id="m11-ba-next">Siguiente ejemplo →</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:8px;">
            <pre style="margin:0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(p.bad)}</code></pre>
            <pre style="margin:0;padding:8px;border:1px solid var(--viz-pos);border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(p.good)}</code></pre>
          </div>
          <pre style="margin-top:8px;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--bg);font-size:0.85em;">Salida idéntica:\n${escapeHtml(p.out)}</pre>
        `;
        baBox.querySelector("#m11-ba-next")?.addEventListener("click", () => {
          idx = (idx + 1) % pairs.length;
          draw();
        });
      };
      draw();
    }

    // 2. Diagrama de Venn interactivo (Lección 2)
    const vennBox = document.getElementById("m11-venn-viz");
    if (vennBox) {
      let op = "|";
      const drawVenn = () => {
        const rawA = (vennBox.querySelector("#m11-set-a")?.value || "1, 2, 3, 4").split(",").map((s) => s.trim()).filter(Boolean);
        const rawB = (vennBox.querySelector("#m11-set-b")?.value || "3, 4, 5, 6").split(",").map((s) => s.trim()).filter(Boolean);
        const A = new Set(rawA);
        const B = new Set(rawB);
        let res = [];
        if (op === "|") res = [...new Set([...A, ...B])];
        else if (op === "&") res = [...A].filter((x) => B.has(x));
        else if (op === "-") res = [...A].filter((x) => !B.has(x));
        else res = [...[...A].filter((x) => !B.has(x)), ...[...B].filter((x) => !A.has(x))];

        if (!vennBox.querySelector("#m11-set-a")) {
          vennBox.innerHTML = `
            <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
              A: <input id="m11-set-a" aria-label="Elementos del conjunto A separados por coma" value="1, 2, 3, 4" style="padding:4px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:130px;" />
              B: <input id="m11-set-b" aria-label="Elementos del conjunto B separados por coma" value="3, 4, 5, 6" style="padding:4px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:130px;" />
              <button type="button" class="code-btn is-active" data-vop="|">Unión (A | B)</button>
              <button type="button" class="code-btn" data-vop="&">Intersección (A &amp; B)</button>
              <button type="button" class="code-btn" data-vop="-">Diferencia (A - B)</button>
              <button type="button" class="code-btn" data-vop="^">Simétrica (A ^ B)</button>
            </div>
            <div id="m11-venn-out" style="margin-top:8px;padding:8px;border:1px solid var(--viz-pos);border-radius:6px;background:var(--code-card-bg);font-family:monospace;"></div>
          `;
          vennBox.querySelectorAll("button[data-vop]").forEach((b) => {
            b.addEventListener("click", () => {
              op = b.dataset.vop;
              vennBox.querySelectorAll("button[data-vop]").forEach((x) => x.classList.toggle("is-active", x.dataset.vop === op));
              drawVenn();
            });
          });
          vennBox.querySelector("#m11-set-a").addEventListener("input", drawVenn);
          vennBox.querySelector("#m11-set-b").addEventListener("input", drawVenn);
        }
        const out = vennBox.querySelector("#m11-venn-out");
        if (out) out.textContent = `Resultado (A ${op} B): {${res.join(", ")}}`;
      };
      drawVenn();
    }

    // 3. Juego "Convierte el bucle" (Lección 2)
    const lgBox = document.getElementById("m11-loop-game");
    if (lgBox) {
      const code = 'res = []\nfor x in nums:\n    if x > 0:\n        res.append(x * 2)';
      lgBox.innerHTML = `
        <pre style="margin:0 0 8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"><code>${highlightPython(code)}</code></pre>
        <div class="demo-controls" style="gap:6px;flex-wrap:wrap;">
          <button type="button" class="code-btn" data-lg="a">[x * 2 for x in nums if x &gt; 0]</button>
          <button type="button" class="code-btn" data-lg="b">[x for x in nums if x * 2 &gt; 0]</button>
        </div>
        <div id="m11-lg-fb" style="margin-top:8px;font-size:0.9em;"></div>
      `;
      lgBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-lg]");
        if (!b) return;
        lgBox.querySelector("#m11-lg-fb").textContent =
          b.dataset.lg === "a" ? "✅ ¡Exacto! Primero filtra x > 0 y luego multiplica por 2." : "❌ Eso cambiaría la condición del filtro.";
      });
    }

    // 4. Clasificador de comandos match/case (Lección 4)
    const matchBox = document.getElementById("m11-match-demo");
    if (matchBox) {
      matchBox.innerHTML = `
        <div class="demo-controls" style="gap:8px;flex-wrap:wrap;align-items:center;">
          <input id="m11-cmd-in" aria-label="Comando de prueba para match/case" value="ir norte" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:180px;" />
          <button type="button" class="code-btn" id="m11-cmd-run">▶ Evaluar con match</button>
        </div>
        <pre id="m11-cmd-out" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"></pre>
      `;
      matchBox.querySelector("#m11-cmd-run")?.addEventListener("click", async () => {
        const cmd = matchBox.querySelector("#m11-cmd-in")?.value || "";
        const py = `comando = ${JSON.stringify(cmd)}.split()\nmatch comando:\n    case ["ir", dir]:\n        print(f"Caminando hacia: {dir}")\n    case ["tomar", obj]:\n        print(f"Recogiste: {obj}")\n    case _:\n        print("Comando desconocido")`;
        const res = await PyBook.runPythonCode(py, []);
        matchBox.querySelector("#m11-cmd-out").textContent = res.output;
      });
    }

    const badgesEl = document.getElementById("m11-badges-grid");
    if (badgesEl) {
      const c = getCompletedSet(), s = getSolvedSet();
      const un = {
        "m11-b1": (c.has("m11-leccion-1") && c.has("m11-leccion-2")) || (s.has("ej-e11-1") && s.has("ej-e11-3")),
        "m11-b2": s.has("ej-e11-5"),
        "m11-b3": c.has("m11-leccion-4") || s.has("ej-e11-8")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheatAndPrint("m11-cheatsheet-download", "m11-cheatsheet-print", "python_pythonico_cheat_sheet.txt", [
      "HOJA DE TRUCOS - PYTHON PYTHONICO (MODULO 11)",
      "enumerate(lista, start=1) | zip(a, b) | sorted(x, key=...)",
      "[x for x in datos if x > 0] | {k: v for ...} | set: | & - ^",
      "any() / all() | a, *resto = lista | d1 | d2 | :=",
      "match cmd: case ('sumar', a, b): ..."
    ]);

    // 5. Desempaquetador visual con * (Lección 3)
    const upkBox = document.getElementById("m11-unpack-lab");
    if (upkBox) {
      const codeEl = document.getElementById("m11-upk-code");
      const cellsEl = document.getElementById("m11-upk-cells");
      const legendEl = document.getElementById("m11-upk-legend");
      const vals = [10, 20, 30, 40, 50];

      const patterns = {
        mid: {
          expr: "a, *b, c = [10, 20, 30, 40, 50]",
          assign: ["a", "*b", "*b", "*b", "c"],
          cols: { a: "var(--viz-pos)", "*b": "var(--viz-copy)", c: "var(--viz-add)" },
          legend: "a = 10 | b = [20, 30, 40] | c = 50"
        },
        head: {
          expr: "*inicio, ultimo = [10, 20, 30, 40, 50]",
          assign: ["*inicio", "*inicio", "*inicio", "*inicio", "ultimo"],
          cols: { "*inicio": "var(--viz-copy)", ultimo: "var(--viz-add)" },
          legend: "inicio = [10, 20, 30, 40] | ultimo = 50"
        },
        tail: {
          expr: "primero, *resto = [10, 20, 30, 40, 50]",
          assign: ["primero", "*resto", "*resto", "*resto", "*resto"],
          cols: { primero: "var(--viz-pos)", "*resto": "var(--viz-copy)" },
          legend: "primero = 10 | resto = [20, 30, 40, 50]"
        }
      };

      const renderUnpack = (key) => {
        const p = patterns[key];
        codeEl.innerHTML = html.python(p.expr);
        cellsEl.innerHTML = vals
          .map((v, i) => {
            const varName = p.assign[i];
            const col = p.cols[varName];
            return `
              <div class="list-cell" style="border-color:${col};background:color-mix(in srgb, ${col} 14%, transparent);">
                <div class="list-cell-idx">${escapeHtml(varName)}</div>
                <div class="list-cell-val">${v}</div>
              </div>`;
          })
          .join("");
        legendEl.innerHTML = `<strong>Resultado:</strong> <code>${escapeHtml(p.legend)}</code>`;
      };

      upkBox.querySelectorAll("[data-upk]").forEach((btn) => {
        btn.addEventListener("click", () => renderUnpack(btn.dataset.upk));
      });
      renderUnpack("mid");
    }
  }


  const mountAll = () => {
    initMod11Widgets();
  };
  PyBook.initMod11Widgets = initMod11Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod11", mountAll);
  }
})();
