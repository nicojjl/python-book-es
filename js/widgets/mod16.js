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
        barsEl.innerHTML = html`${rows.map(([lbl, v]) => html`<div>${lbl.padEnd(10)} ${String(v).padStart(5)} <span style="display:inline-block;height:10px;width:${Math.max(4, Math.round((v / max) * 240))}px;background:var(--accent);"></span></div>`)}`;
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

  const mountAll = () => {
    initMod16Widgets();
  };
  PyBook.initMod16Widgets = initMod16Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod16", mountAll);
  }
})();
