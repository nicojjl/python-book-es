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

  function initMod13Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Demo Vector (Lección 1)
    const vecBox = document.getElementById("m13-vector-demo");
    if (vecBox) {
      let out = "Elige una operación sobre v1=(2, 3) y v2=(4, 1):";
      const draw = () => {
        vecBox.innerHTML = `
          <div class="demo-controls" style="gap:6px;flex-wrap:wrap;">
            <button type="button" class="code-btn" data-vop="add">v1 + v2 → __add__</button>
            <button type="button" class="code-btn" data-vop="mul">v1 * 3 → __mul__</button>
            <button type="button" class="code-btn" data-vop="len">len(v1) → __len__</button>
          </div>
          <div style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-family:monospace;">${escapeHtml(out)}</div>
        `;
        vecBox.querySelectorAll("button[data-vop]").forEach((b) => {
          b.addEventListener("click", () => {
            if (b.dataset.vop === "add") out = "v1 + v2 llama v1.__add__(v2) -> Vector(6, 4)";
            else if (b.dataset.vop === "mul") out = "v1 * 3 llama v1.__mul__(3) -> Vector(6, 9)";
            else out = "len(v1) llama v1.__len__() -> 2";
            draw();
          });
        });
      };
      draw();
    }

    // 2. Visualizador MRO (Lección 3)
    const mroBox = document.getElementById("m13-mro-viz");
    if (mroBox) {
      mroBox.innerHTML = `
        <div><strong>Jerarquía diamante:</strong> <code>class A</code> → <code>B(A)</code>, <code>C(A)</code> → <code>D(B, C)</code></div>
        <div style="margin-top:8px;padding:8px;border:1px solid var(--viz-pos);border-radius:6px;background:var(--code-card-bg);font-family:monospace;">D.__mro__ = (D, B, C, A, object)</div>
      `;
    }

    // 3. Juego MRO (Lección 3)
    const mroGame = document.getElementById("m13-mro-game");
    if (mroGame) {
      mroGame.innerHTML = `
        <div>Si <code>B</code> y <code>C</code> definen <code>saludar()</code> y <code>class D(B, C): pass</code>, ¿qué clase responde a <code>D().saludar()</code>?</div>
        <div class="demo-controls" style="margin-top:8px;gap:6px;">
          <button type="button" class="code-btn" data-mg="B">B</button>
          <button type="button" class="code-btn" data-mg="C">C</button>
        </div>
        <div id="m13-mg-fb" style="margin-top:8px;font-size:0.9em;"></div>
      `;
      mroGame.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-mg]");
        if (!b) return;
        mroGame.querySelector("#m13-mg-fb").textContent =
          b.dataset.mg === "B" ? "✅ ¡Correcto! En D(B, C), el MRO busca en D y luego en B antes que en C." : "❌ B aparece antes que C en el MRO.";
      });
    }

    const badgesEl = document.getElementById("m13-badges-grid");
    if (badgesEl) {
      const c = getCompletedSet(), s = getSolvedSet();
      const un = {
        "m13-b1": c.has("m13-leccion-1") || (s.has("ej-e13-1") && s.has("ej-e13-2")),
        "m13-b2": c.has("m13-leccion-2") || (s.has("ej-e13-3") && s.has("ej-e13-4")),
        "m13-b3": c.has("m13-leccion-3") || s.has("ej-e13-5"),
        "m13-b4": c.has("m13-leccion-4") || (s.has("ej-e13-6") && s.has("ej-e13-7"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheatAndPrint("m13-cheatsheet-download", "m13-cheatsheet-print", "python_poo_avanzada_cheat_sheet.txt", [
      "HOJA DE TRUCOS - POO AVANZADA (MODULO 13)",
      "__str__ / __repr__ / __eq__ / __len__ / __getitem__ / __add__",
      "@property | @classmethod | @staticmethod",
      "MRO: Clase.__mro__ | ABC + @abstractmethod | @dataclass"
    ]);
  }


  const mountAll = () => {
    initMod13Widgets();
  };
  PyBook.initMod13Widgets = initMod13Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod13", mountAll);
  }
})();
