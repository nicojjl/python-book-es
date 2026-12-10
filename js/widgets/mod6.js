(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const { html } = PyBook;
  const {
    registerTimeout,
    registerInterval,
    clearWidgetTimers,
    setupCheatAndPrint,
    esc,
    hl,
    createSimTerminal,
    createAlgoAnimator,
    createRegexTester
  } = PyBook.widgets || {};
  const setupCheat = setupCheatAndPrint;

  function initMod6Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;

    // 1. Calculadora de división larga // y % (Lección 1)
    const modBox = document.getElementById("m6-mod-calc");
    if (modBox) {
      const aIn = document.getElementById("m6-mod-a");
      const bIn = document.getElementById("m6-mod-b");
      const drawEl = document.getElementById("m6-mod-drawing");
      const cardsEl = document.getElementById("m6-mod-cards");

      const render = () => {
        const a = Math.max(0, Number(aIn.value) || 0);
        const b = Math.max(1, Number(bIn.value) || 1);
        const q = Math.floor(a / b);
        const r = a % b;
        drawEl.textContent = `  ${a}  |__${b}__\n -${q * b}    ${q}  (cociente //)\n ----\n   ${r}  (resto %)`;
        cardsEl.innerHTML = html`
          <div class="div-card">Cociente (<code>//</code>)<strong>${a} // ${b} = ${q}</strong></div>
          <div class="div-card">Resto (<code>%</code>)<strong>${a} % ${b} = ${r}</strong></div>
          <div class="div-card">¿Paridad / Múltiplo?<strong>${r === 0 ? `${a} es múltiplo de ${b}` : `Sobra ${r}`}</strong></div>
        `;
      };

      aIn.addEventListener("input", render);
      bIn.addEventListener("input", render);
      render();
    }

    // 2. Diagrama animado while (Lección 2)
    const flowW = document.getElementById("m6-flow-while");
    if (flowW) {
      const nodes = flowW.querySelectorAll(".flow-node");
      const arrows = flowW.querySelectorAll(".flow-arrow");
      const statusEl = document.getElementById("m6-w-status");
      const btn = document.getElementById("m6-w-sim-btn");

      btn.addEventListener("click", () => {
        clearWidgetTimers();
        const clearAll = () => {
          nodes.forEach((n) => n.classList.remove("is-active"));
          arrows.forEach((a) => a.classList.remove("is-active"));
        };
        const steps = [
          { n: 0, a: -1, msg: "Paso 1: Evalúa numero <= 5 (1 <= 5 es True)." },
          { n: 1, a: 0, msg: "Paso 2: Ejecuta print(1) y suma 1 -> vuelve a evaluar." },
          { n: 0, a: -1, msg: "Paso 3: Cuando numero llega a 6, 6 <= 5 es False..." },
          { n: 2, a: 1, msg: "Paso 4: ...sale del bucle while." }
        ];
        steps.forEach((st, i) => {
          registerTimeout(() => {
            clearAll();
            nodes[st.n]?.classList.add("is-active");
            if (st.a >= 0) arrows[st.a]?.classList.add("is-active");
            statusEl.textContent = st.msg;
          }, i * 650);
        });
      });
    }

    // 3. Simulador de while con opción de bucle infinito (Lección 2)
    const simBox = document.getElementById("m6-while-sim");
    if (simBox) {
      const incChk = document.getElementById("m6-sim-inc");
      const stepBtn = document.getElementById("m6-sim-step");
      const allBtn = document.getElementById("m6-sim-all");
      const resetBtn = document.getElementById("m6-sim-reset");
      const outEl = document.getElementById("m6-sim-out");
      let x = 1;
      let iter = 0;

      const reset = () => {
        x = 1;
        iter = 0;
        outEl.textContent = "x = 1 | Listo para iniciar while x <= 5";
      };

      const doStep = () => {
        if (x > 5) {
          outEl.textContent = `x = ${x} (x <= 5 es False) -> Bucle terminado en ${iter} vueltas.`;
          return false;
        }
        iter++;
        if (iter > 12) {
          outEl.textContent = "⚠️ Límite de seguridad alcanzado: x nunca cambió. ¡Bucle infinito detectado!";
          return false;
        }
        const printed = x;
        if (incChk.checked) x += 1;
        outEl.textContent = `Vuelta ${iter}: imprime ${printed} -> ahora x = ${x}`;
        return true;
      };

      stepBtn.addEventListener("click", doStep);
      allBtn.addEventListener("click", () => {
        reset();
        while (doStep()) {}
      });
      resetBtn.addEventListener("click", reset);
      reset();
    }

    // 4. Juego "¿Cuántas vueltas da?" (Lección 2)
    const lgBox = document.getElementById("m6-loops-game");
    if (lgBox) {
      const countEl = document.getElementById("m6-lg-count");
      const codeEl = document.getElementById("m6-lg-code");
      const optsEl = document.getElementById("m6-lg-opts");
      const fbEl = document.getElementById("m6-lg-fb");
      const items = [
        { code: "x = 1\nwhile x <= 4:\n    print(x)\n    x += 1", opts: ["3", "4", "5"], ans: "4" },
        { code: "x = 10\nwhile x < 5:\n    print(x)\n    x += 1", opts: ["0", "1", "5"], ans: "0" },
        { code: "x = 0\nwhile x < 6:\n    x += 2\n    print(x)", opts: ["2", "3", "6"], ans: "3" }
      ];
      let cur = 0;

      const render = () => {
        countEl.textContent = `${cur + 1}/${items.length}`;
        codeEl.innerHTML = html.python(items[cur].code);
        fbEl.textContent = "";
        optsEl.innerHTML =
          items[cur].opts
            .map((o) => `<button type="button" class="code-btn" data-lg="${o}">${o} vueltas</button>`)
            .join("") + `<button type="button" class="code-btn btn-viz-copy" id="m6-lg-next">Siguiente →</button>`;
      };

      lgBox.addEventListener("click", (e) => {
        if (e.target.id === "m6-lg-next") {
          cur = (cur + 1) % items.length;
          render();
          return;
        }
        const b = e.target.closest("button[data-lg]");
        if (!b) return;
        const ok = b.dataset.lg === items[cur].ans;
        fbEl.textContent = ok
          ? `✅ ¡Exacto! Da ${items[cur].ans} vueltas.`
          : `❌ Casi. En realidad da ${items[cur].ans} vueltas.`;
      });
      render();
    }

    // 5. Cinta transportadora (Lección 3)
    const convBox = document.getElementById("m6-conveyor-demo");
    if (convBox) {
      const srcEl = document.getElementById("m6-conv-src");
      const dstEl = document.getElementById("m6-conv-dst");
      const stepBtn = document.getElementById("m6-conv-step");
      const resetBtn = document.getElementById("m6-conv-reset");
      let src = ["alice", "brian", "candace"];
      let dst = [];

      const render = () => {
        srcEl.innerHTML = src.length
          ? src.map((x, i) => `<div class="list-cell"><div class="list-cell-idx">[${i}]</div><div class="list-cell-val">"${escapeHtml(x)}"</div></div>`).join("")
          : `<div class="demo-code-line">[] (vacía)</div>`;
        dstEl.innerHTML = dst.length
          ? dst.map((x, i) => `<div class="list-cell is-added"><div class="list-cell-idx">[${i}]</div><div class="list-cell-val">"${escapeHtml(x)}"</div></div>`).join("")
          : `<div class="demo-code-line">[] (vacía)</div>`;
      };

      stepBtn.addEventListener("click", () => {
        if (!src.length) return;
        dst.push(src.pop());
        render();
      });
      resetBtn.addEventListener("click", () => {
        src = ["alice", "brian", "candace"];
        dst = [];
        render();
      });
      render();
    }

    // 6. Insignias y Cheat Sheet (Resumen del Módulo 6)
    const badgesEl = document.getElementById("m6-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        conversador: completed.has("m6-leccion-1"),
        "dueno-bucle": completed.has("m6-leccion-2"),
        "rompe-bucles": solved.has("ej-7-6"),
        domador: solved.has("ej-7-7"),
        gestor: completed.has("m6-leccion-3")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m6-print-cheat");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m6-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - INPUT() Y BUCLES WHILE (MODULO 6)",
          "==================================================",
          'x = input("Prompt: ")           -> Lee texto (str)',
          'n = int(input("Número: "))      -> Convierte entrada a int',
          "n % 2 == 0                      -> Resto de division",
          "while activo:                   -> Repite mientras True",
          "break / continue                -> Salir / saltar vuelta",
          "while a: b.append(a.pop())      -> Mover entre listas",
          "while x in l: l.remove(x)       -> Borrar repetidos"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_while_input_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 7. Simulador visual break vs continue (Lección 2)
    const bcBox = document.getElementById("m6-break-continue-lab");
    if (bcBox) {
      const btnBreak = document.getElementById("m6-bc-break");
      const btnCont = document.getElementById("m6-bc-cont");
      const codeEl = document.getElementById("m6-bc-code");
      const cellsEl = document.getElementById("m6-bc-cells");
      const msgEl = document.getElementById("m6-bc-msg");

      let mode = "break";

      const renderBC = () => {
        const kw = mode === "break" ? "break" : "continue";
        codeEl.innerHTML = html.python(`for n in range(1, 7):\n    if n == 3:\n        ${kw}\n    print(n)`);

        const nums = [1, 2, 3, 4, 5, 6];
        cellsEl.innerHTML = nums
          .map((n) => {
            let style = "";
            let tag = "impreso";
            if (mode === "break") {
              if (n < 3) {
                style = "border-color:var(--viz-add);background:color-mix(in srgb, var(--viz-add) 14%, transparent);";
              } else if (n === 3) {
                style = "border-color:var(--viz-del);background:color-mix(in srgb, var(--viz-del) 16%, transparent);";
                tag = "break (detiene)";
              } else {
                style = "opacity:0.4;";
                tag = "sin visitar";
              }
            } else {
              if (n === 3) {
                style = "border-color:var(--viz-mod);background:color-mix(in srgb, var(--viz-mod) 16%, transparent);";
                tag = "continue (salta)";
              } else {
                style = "border-color:var(--viz-add);background:color-mix(in srgb, var(--viz-add) 14%, transparent);";
              }
            }
            return `
              <div class="list-cell" style="${style}">
                <div class="list-cell-idx">n=${n}</div>
                <div class="list-cell-val">${escapeHtml(tag)}</div>
              </div>`;
          })
          .join("");

        msgEl.innerHTML =
          mode === "break"
            ? `<span style="color:var(--viz-del);font-weight:600;">Salida: 1, 2 — al llegar a n=3, break corta todo el bucle y 4, 5, 6 nunca se visitan.</span>`
            : `<span style="color:var(--viz-add);font-weight:600;">Salida: 1, 2, 4, 5, 6 — continue omite únicamente el 3 y sigue con el resto.</span>`;
      };

      btnBreak.addEventListener("click", () => {
        mode = "break";
        renderBC();
      });
      btnCont.addEventListener("click", () => {
        mode = "continue";
        renderBC();
      });
      renderBC();
    }
  }


  const mountAll = () => {
    initMod6Widgets();
  };
  PyBook.initMod6Widgets = initMod6Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod6", mountAll);
  }
})();
