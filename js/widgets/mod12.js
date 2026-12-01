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

  function initMod12Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Visualizador LEGB (Lección 2)
    const legbBox = document.getElementById("m12-legb-viz");
    if (legbBox) {
      const scopes = [
        { k: "L", name: "Local (dentro de la función actual)", ex: "x = 'local'" },
        { k: "E", name: "Enclosing (función externa que envuelve)", ex: "y = 'enclosing'" },
        { k: "G", name: "Global (nivel del módulo)", ex: "z = 'global'" },
        { k: "B", name: "Built-in (len, print, int...)", ex: "len([1, 2])" }
      ];
      let sel = 0;
      const draw = () => {
        legbBox.innerHTML = `
          <div style="display:grid;gap:6px;">
            ${scopes
              .map(
                (sc, i) =>
                  `<button type="button" class="code-btn ${i === sel ? "is-active" : ""}" data-legb="${i}" style="text-align:left;"><strong>${sc.k}</strong> — ${escapeHtml(sc.name)}: <code>${escapeHtml(sc.ex)}</code></button>`
              )
              .join("")}
          </div>
        `;
        legbBox.querySelectorAll("button[data-legb]").forEach((b) => {
          b.addEventListener("click", () => {
            sel = Number(b.dataset.legb);
            draw();
          });
        });
      };
      draw();
    }

    // 2. Juego "¿Qué valor tiene x?" (Lección 2)
    const sgBox = document.getElementById("m12-scope-game");
    if (sgBox) {
      sgBox.innerHTML = `
        <pre style="margin:0 0 8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"><code>${highlightPython('x = 10\ndef f():\n    x = 5\nf()\nprint(x)')}</code></pre>
        <div class="demo-controls" style="gap:6px;">
          <button type="button" class="code-btn" data-sg="10">10</button>
          <button type="button" class="code-btn" data-sg="5">5</button>
        </div>
        <div id="m12-sg-fb" style="margin-top:8px;font-size:0.9em;"></div>
      `;
      sgBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-sg]");
        if (!b) return;
        sgBox.querySelector("#m12-sg-fb").textContent =
          b.dataset.sg === "10" ? "✅ ¡Correcto! x = 5 es local dentro de f(), la global sigue siendo 10." : "❌ x = 5 solo vive dentro de f().";
      });
    }

    // 3. Visualizador decorador (Lección 3)
    const decoBox = document.getElementById("m12-deco-viz");
    if (decoBox) {
      const steps = [
        "1. Llamada entra a wrapper(*args, **kwargs)",
        "2. wrapper ejecuta código ANTES (ej. medir tiempo / log)",
        "3. wrapper llama a la función original fn(*args, **kwargs)",
        "4. wrapper ejecuta código DESPUÉS y devuelve el resultado"
      ];
      let s = 0;
      const draw = () => {
        decoBox.innerHTML = `
          <div style="display:grid;gap:6px;">${steps.map((t, i) => `<div style="padding:6px 10px;border-radius:6px;border:1px solid ${i === s ? "var(--viz-pos)" : "var(--border)"};background:var(--code-card-bg);">${escapeHtml(t)}</div>`).join("")}</div>
          <div class="demo-controls" style="margin-top:8px;"><button type="button" class="code-btn" id="m12-deco-next">Siguiente paso →</button></div>
        `;
        decoBox.querySelector("#m12-deco-next")?.addEventListener("click", () => {
          s = (s + 1) % steps.length;
          draw();
        });
      };
      draw();
    }

    // 4. Demo generador pausa y reanuda (Lección 4)
    const genBox = document.getElementById("m12-gen-viz");
    if (genBox) {
      let n = 0;
      const draw = () => {
        genBox.innerHTML = `
          <div>Generador <code>pares()</code> pausado en <code>yield ${n * 2}</code></div>
          <div class="demo-controls" style="margin-top:8px;"><button type="button" class="code-btn" id="m12-gen-next">next(g)</button></div>
        `;
        genBox.querySelector("#m12-gen-next")?.addEventListener("click", () => {
          n += 1;
          draw();
        });
      };
      draw();
    }

    // 5. Visualizador pila factorial(5) (Lección 5)
    // 4b. Comparador visual Lista vs Generador en RAM (Lección 4)
    const gvlBox = document.getElementById("m12-gen-vs-list");
    if (gvlBox) {
      const sizes = [
        { n: 10, label: "10", listBytes: 184, genBytes: 208 },
        { n: 1000, label: "1,000", listBytes: 8856, genBytes: 208 },
        { n: 1000000, label: "1,000,000", listBytes: 8448728, genBytes: 208 }
      ];
      let selIdx = 1;
      const drawGvl = () => {
        const cur = sizes[selIdx];
        const listPct = selIdx === 0 ? 18 : (selIdx === 1 ? 52 : 100);
        const genPct = 6;
        gvlBox.innerHTML = `
          <div class="widget-title">Comparador en RAM: Lista vs. Generador</div>
          <div class="demo-controls">
            ${sizes.map((s, i) => `<button type="button" class="code-btn ${i === selIdx ? "btn-viz-copy" : ""}" data-gvl="${i}">N = ${s.label}</button>`).join("")}
          </div>
          <div style="display:grid;gap:10px;margin-top:8px;">
            <div>
              <div style="font-size:0.84rem;margin-bottom:4px;"><code>[x for x in range(${cur.label})]</code> → <strong>${cur.listBytes.toLocaleString("es-ES")} bytes</strong></div>
              <div style="height:12px;border-radius:6px;background:var(--border);overflow:hidden;">
                <div style="height:100%;width:${listPct}%;background:var(--viz-del);transition:width 0.3s ease;"></div>
              </div>
            </div>
            <div>
              <div style="font-size:0.84rem;margin-bottom:4px;"><code>(x for x in range(${cur.label}))</code> → <strong>${cur.genBytes} bytes (constante O(1))</strong></div>
              <div style="height:12px;border-radius:6px;background:var(--border);overflow:hidden;">
                <div style="height:100%;width:${genPct}%;background:var(--viz-add);transition:width 0.3s ease;"></div>
              </div>
            </div>
          </div>
        `;
        gvlBox.querySelectorAll("button[data-gvl]").forEach((b) => {
          b.addEventListener("click", () => {
            selIdx = Number(b.dataset.gvl);
            drawGvl();
          });
        });
      };
      drawGvl();
    }

    const recBox = document.getElementById("m12-rec-viz");
    if (recBox) {
      const frames = [
        "factorial(5) -> espera 5 * factorial(4)",
        "factorial(4) -> espera 4 * factorial(3)",
        "factorial(3) -> espera 3 * factorial(2)",
        "factorial(2) -> espera 2 * factorial(1)",
        "factorial(1) -> caso base devuelve 1 -> resultado final: 120"
      ];
      let d = 1;
      const draw = () => {
        recBox.innerHTML = `
          <div style="display:grid;gap:4px;">${frames.slice(0, d).map((f) => `<div style="padding:5px 8px;border:1px solid var(--viz-add);border-radius:4px;background:var(--code-card-bg);font-family:monospace;">${escapeHtml(f)}</div>`).join("")}</div>
          <div class="demo-controls" style="margin-top:8px;"><button type="button" class="code-btn" id="m12-rec-next">Avanzar pila →</button></div>
        `;
        recBox.querySelector("#m12-rec-next")?.addEventListener("click", () => {
          d = d >= frames.length ? 1 : d + 1;
          draw();
        });
      };
      draw();
    }

    const badgesEl = document.getElementById("m12-badges-grid");
    if (badgesEl) {
      const c = getCompletedSet(), s = getSolvedSet();
      const un = {
        "m12-b1": c.has("m12-leccion-1") || (s.has("ej-e12-1") && s.has("ej-e12-2")),
        "m12-b2": c.has("m12-leccion-2") || (s.has("ej-e12-3") && s.has("ej-e12-4")),
        "m12-b3": c.has("m12-leccion-3") || (s.has("ej-e12-5") && s.has("ej-e12-6") && s.has("ej-e12-7")),
        "m12-b4": c.has("m12-leccion-4") || (s.has("ej-e12-8") && s.has("ej-e12-9")),
        "m12-b5": c.has("m12-leccion-5") || (s.has("ej-e12-10") && s.has("ej-e12-11"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheatAndPrint("m12-cheatsheet-download", "m12-cheatsheet-print", "python_funciones_avanzadas_cheat_sheet.txt", [
      "HOJA DE TRUCOS - FUNCIONES AVANZADAS (MODULO 12)",
      "lambda x: x * 2 | Regla LEGB | nonlocal / closures",
      "@functools.wraps(fn) | @lru_cache",
      "yield (generadores perezosos) | itertools.islice",
      "Recursividad: caso base + caso recursivo"
    ]);
  }


  const mountAll = () => {
    initMod12Widgets();
  };
  PyBook.initMod12Widgets = initMod12Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod12", mountAll);
  }
})();
