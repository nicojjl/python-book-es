(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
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

  function initMod4Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet } = PyBook;

    // 1. Flujo animado if (Lección 1)
    const flowIf = document.getElementById("m4-flow-if");
    if (flowIf) {
      const nodes = flowIf.querySelectorAll(".flow-node");
      const arrows = flowIf.querySelectorAll(".flow-arrow");
      const statusEl = document.getElementById("m4-if-status");
      const trueBtn = document.getElementById("m4-if-true-btn");
      const falseBtn = document.getElementById("m4-if-false-btn");

      const runSim = (isTrue) => {
        clearWidgetTimers();
        nodes.forEach((n) => n.classList.remove("is-active"));
        arrows.forEach((a) => a.classList.remove("is-active"));
        nodes[0]?.classList.add("is-active");
        statusEl.textContent = isTrue
          ? 'Evaluando "bmw" == "bmw" -> True...'
          : 'Evaluando "audi" == "bmw" -> False...';

        registerTimeout(() => {
          nodes.forEach((n) => n.classList.remove("is-active"));
          if (isTrue) {
            arrows[0]?.classList.add("is-active");
            nodes[1]?.classList.add("is-active");
            statusEl.textContent = 'Resultado True: entra al bloque if e imprime "BMW".';
          } else {
            arrows[1]?.classList.add("is-active");
            nodes[2]?.classList.add("is-active");
            statusEl.textContent = 'Resultado False: salta el if, entra a else e imprime "Audi".';
          }
        }, 550);
      };

      trueBtn.addEventListener("click", () => runSim(true));
      falseBtn.addEventListener("click", () => runSim(false));
    }

    // 2. Tabla de verdad interactiva (Lección 2)
    const ttBox = document.getElementById("m4-truth-table");
    if (ttBox) {
      const btnA = document.getElementById("m4-tt-a");
      const btnB = document.getElementById("m4-tt-b");
      const cardsEl = document.getElementById("m4-tt-cards");
      let a = true;
      let b = true;

      const render = () => {
        btnA.textContent = `Condición A: ${a ? "True" : "False"}`;
        btnB.textContent = `Condición B: ${b ? "True" : "False"}`;
        btnA.className = `code-btn ${a ? "btn-viz-add" : "btn-viz-del"}`;
        btnB.className = `code-btn ${b ? "btn-viz-add" : "btn-viz-del"}`;
        const andRes = a && b;
        const orRes = a || b;
        cardsEl.innerHTML = `
          <div class="div-card"><code>A and B</code><strong>${andRes ? "✅ True" : "❌ False"}</strong></div>
          <div class="div-card"><code>A or B</code><strong>${orRes ? "✅ True" : "❌ False"}</strong></div>
        `;
      };

      btnA.addEventListener("click", () => { a = !a; render(); });
      btnB.addEventListener("click", () => { b = !b; render(); });
      render();
    }

    // 3. Laboratorio de condiciones (Lección 2)
    const condBox = document.getElementById("m4-cond-lab");
    if (condBox) {
      const leftEl = document.getElementById("m4-cond-left");
      const opEl = document.getElementById("m4-cond-op");
      const rightEl = document.getElementById("m4-cond-right");
      const resEl = document.getElementById("m4-cond-result");

      const parseVal = (raw) => {
        const t = raw.trim();
        if (t !== "" && !Number.isNaN(Number(t))) return Number(t);
        return t.replace(/^["']|["']$/g, "");
      };

      const render = () => {
        const lRaw = leftEl.value;
        const rRaw = rightEl.value;
        const op = opEl.value;
        const l = parseVal(lRaw);
        const r = parseVal(rRaw);
        let ok = false;

        if (op === "==") ok = l === r;
        else if (op === "!=") ok = l !== r;
        else if (op === "<") ok = l < r;
        else if (op === ">") ok = l > r;
        else if (op === "<=") ok = l <= r;
        else if (op === ">=") ok = l >= r;
        else if (op === "in") ok = String(r).includes(String(l));
        else if (op === "not in") ok = !String(r).includes(String(l));

        const lDisp = typeof l === "number" ? l : JSON.stringify(String(l));
        const rDisp = typeof r === "number" ? r : JSON.stringify(String(r));
        resEl.innerHTML = highlightPython(`${lDisp} ${op} ${rDisp}  # -> ${ok ? "True" : "False"}`);
      };

      leftEl.addEventListener("input", render);
      rightEl.addEventListener("input", render);
      opEl.addEventListener("change", render);
      render();
    }

    // 4. Diagrama de cadena if-elif-else (Lección 3)
    const branchBox = document.getElementById("m4-branch-demo");
    if (branchBox) {
      const slider = document.getElementById("m4-age-slider");
      const ageVal = document.getElementById("m4-age-val");
      const linesEl = document.getElementById("m4-branch-lines");
      const resEl = document.getElementById("m4-branch-result");

      const render = () => {
        const age = Number(slider.value);
        ageVal.textContent = String(age);
        const active = age < 4 ? 0 : age < 18 ? 1 : age < 65 ? 2 : 3;
        const branches = [
          { code: "if edad < 4:  precio = 0", msg: "Entrada gratuita ($0)" },
          { code: "elif edad < 18:  precio = 25", msg: "Tarifa joven ($25)" },
          { code: "elif edad < 65:  precio = 40", msg: "Tarifa adulto ($40)" },
          { code: "else:  precio = 20", msg: "Tarifa adulto mayor ($20)" }
        ];

        linesEl.innerHTML = branches
          .map(
            (b, i) => `
          <div class="demo-code-line" style="${
            i === active ? "border-color: var(--viz-add); background: var(--viz-add-bg);" : "opacity: 0.6;"
          }">${highlightPython(b.code)}</div>`
          )
          .join("");
        resEl.textContent = `Con edad = ${age}: entra en la rama ${active + 1} → ${branches[active].msg}`;
      };

      slider.addEventListener("input", render);
      render();
    }

    // 5. Juego "¿Qué se imprime?" (Lección 3)
    const predBox = document.getElementById("m4-predict-game");
    if (predBox) {
      const countEl = document.getElementById("m4-pred-count");
      const codeEl = document.getElementById("m4-pred-code");
      const optsEl = document.getElementById("m4-pred-opts");
      const fbEl = document.getElementById("m4-pred-fb");
      const items = [
        {
          code: 'x = 15\nif x < 10:\n    print("Bajo")\nelif x < 20:\n    print("Medio")\nelse:\n    print("Alto")',
          opts: ["Bajo", "Medio", "Alto"],
          ans: "Medio"
        },
        {
          code: 'x = 5\nif x > 0:\n    print("A")\nif x > 3:\n    print("B")',
          opts: ["Solo A", "A y B", "Solo B"],
          ans: "A y B"
        },
        {
          code: 'color = "rojo"\nif color == "verde":\n    print("5 pts")\nelse:\n    print("10 pts")',
          opts: ["5 pts", "10 pts", "Nada"],
          ans: "10 pts"
        }
      ];
      let cur = 0;

      const render = () => {
        const it = items[cur];
        countEl.textContent = `${cur + 1}/${items.length}`;
        codeEl.innerHTML = highlightPython(it.code);
        fbEl.textContent = "";
        optsEl.innerHTML =
          it.opts
            .map((o) => `<button type="button" class="code-btn" data-pred="${escapeHtml(o)}">${escapeHtml(o)}</button>`)
            .join("") + `<button type="button" class="code-btn btn-viz-copy" id="m4-pred-next">Siguiente →</button>`;
      };

      predBox.addEventListener("click", (e) => {
        if (e.target.id === "m4-pred-next") {
          cur = (cur + 1) % items.length;
          render();
          return;
        }
        const b = e.target.closest("button[data-pred]");
        if (!b) return;
        const ok = b.dataset.pred === items[cur].ans;
        fbEl.textContent = ok
          ? `✅ ¡Correcto! Imprime "${items[cur].ans}".`
          : `❌ Incorrecto. La respuesta correcta es "${items[cur].ans}".`;
      });
      render();
    }

    // 6. Demo Pizzería (Lección 4)
    const pizzaBox = document.getElementById("m4-pizza-demo");
    if (pizzaBox) {
      const checksEl = document.getElementById("m4-pizza-checks");
      const outEl = document.getElementById("m4-pizza-out");
      const disponibles = ["champiñones", "aceitunas", "pepperoni", "queso extra"];

      const render = () => {
        const pedidos = Array.from(checksEl.querySelectorAll("input:checked")).map((c) => c.value);
        if (!pedidos.length) {
          outEl.textContent = "¿Seguro que quieres una pizza solo de masa y queso?";
          return;
        }
        outEl.textContent = pedidos
          .map((p) =>
            disponibles.includes(p)
              ? `✅ Añadiendo ${p}.`
              : `❌ Lo siento, no tenemos ${p}.`
          )
          .join("\n");
      };

      checksEl.addEventListener("change", render);
      render();
    }

    // 7. Mini juego PEP 8 para if (Lección 5)
    const pep4Box = document.getElementById("m4-pep8-if-game");
    if (pep4Box) {
      const fbEl = document.getElementById("m4-pep8-if-fb");
      pep4Box.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-pep4]");
        if (!b) return;
        fbEl.textContent =
          b.dataset.pep4 === "b"
            ? "✅ ¡Correcto! Opción B deja espacios alrededor de < y =, e indenta con 4 espacios."
            : "❌ Opción A junta operadores (edad<4, precio=0) y solo usa 2 espacios.";
      });
    }

    // 8. Insignias y Cheat Sheet (Resumen del Módulo 4)
    const badgesEl = document.getElementById("m4-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const unlocked = {
        detective: completed.has("m4-leccion-2"),
        decisiones: completed.has("m4-leccion-3"),
        guardian: completed.has("m4-leccion-4")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m4-print-cheat");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m4-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - SENTENCIAS IF (MODULO 4)",
          "=========================================",
          "==, !=, <, <=, >, >=       -> Operadores de comparacion",
          "cond1 and cond2            -> Ambas verdaderas",
          "cond1 or cond2             -> Al menos una verdadera",
          "x in lista / x not in l    -> Pertenencia",
          "if c1: ... elif c2: ...    -> Solo una rama se ejecuta",
          "if lista: ... else: ...    -> Lista vacia es False",
          "PEP 8: if edad < 4:        -> Espacios alrededor de operadores"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_if_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 7. Evaluador de tablas de verdad + cortocircuito (Lección 2)
    const tlBox = document.getElementById("m4-truth-lab");
    if (tlBox) {
      const btnA = document.getElementById("m4-tl-a");
      const btnB = document.getElementById("m4-tl-b");
      const opSel = document.getElementById("m4-tl-op");
      const outEl = document.getElementById("m4-tl-out");
      let valA = true;
      let valB = true;

      const renderTruthLab = () => {
        const op = opSel.value;
        btnA.textContent = `A: ${valA ? "True" : "False"}`;
        btnA.className = `code-btn ${valA ? "btn-viz-add" : "btn-viz-del"}`;
        btnB.textContent = `B: ${valB ? "True" : "False"}`;
        btnB.className = `code-btn ${valB ? "btn-viz-add" : "btn-viz-del"}`;
        btnB.disabled = op === "not";
        btnB.style.opacity = op === "not" ? "0.45" : "1";

        let res = false;
        let shortCircuit = false;
        let expr = "";
        if (op === "and") {
          res = valA && valB;
          shortCircuit = !valA;
          expr = `${valA ? "True" : "False"} and ${valB ? "True" : "False"}`;
        } else if (op === "or") {
          res = valA || valB;
          shortCircuit = valA;
          expr = `${valA ? "True" : "False"} or ${valB ? "True" : "False"}`;
        } else {
          res = !valA;
          expr = `not ${valA ? "True" : "False"}`;
        }

        const color = res ? "var(--viz-add)" : "var(--viz-del)";
        const scBadge = shortCircuit
          ? ` <span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;font-size:0.78rem;font-weight:600;border:1px solid var(--viz-copy);color:var(--viz-copy);">⚡ Cortocircuito: B no se evaluó</span>`
          : "";
        outEl.innerHTML = `${highlightPython(expr)} → <strong style="color:${color};">${res ? "True" : "False"}</strong>${scBadge}`;
      };

      btnA.addEventListener("click", () => {
        valA = !valA;
        renderTruthLab();
      });
      btnB.addEventListener("click", () => {
        valB = !valB;
        renderTruthLab();
      });
      opSel.addEventListener("change", renderTruthLab);
      renderTruthLab();
    }

    // 8. Ruteador animado if-elif-else vs múltiples if (Lección 3)
    const brBox = document.getElementById("m4-branch-router");
    if (brBox) {
      const ageSlider = document.getElementById("m4-br-age");
      const ageVal = document.getElementById("m4-br-age-val");
      const panelsEl = document.getElementById("m4-br-panels");

      const renderRouter = () => {
        const edad = parseInt(ageSlider.value, 10);
        ageVal.textContent = String(edad);

        const elifBranches = [
          { code: "if edad < 18:", label: "Menor", match: edad < 18 },
          { code: "elif edad < 65:", label: "Adulto", match: edad >= 18 && edad < 65 },
          { code: "else:", label: "Senior", match: edad >= 65 }
        ];
        let hitElif = false;
        const elifHtml = elifBranches
          .map((b) => {
            if (hitElif) {
              return `<div style="padding:4px 8px;opacity:0.45;"><code>${escapeHtml(b.code)}</code> → saltada</div>`;
            }
            if (b.match) {
              hitElif = true;
              return `<div style="padding:4px 8px;border-left:3px solid var(--viz-add);background:color-mix(in srgb, var(--viz-add) 12%, transparent);"><code>${escapeHtml(b.code)}</code> → <strong style="color:var(--viz-add);">✅ Ejecuta (${escapeHtml(b.label)})</strong></div>`;
            }
            return `<div style="padding:4px 8px;border-left:3px solid var(--viz-del);"><code>${escapeHtml(b.code)}</code> → False</div>`;
          })
          .join("");

        const multiIfs = [
          { code: "if edad >= 18:", label: "Puede votar", match: edad >= 18 },
          { code: "if edad >= 21:", label: "Licencia pro", match: edad >= 21 },
          { code: "if edad >= 65:", label: "Descuento senior", match: edad >= 65 }
        ];
        const multiHtml = multiIfs
          .map((b) =>
            b.match
              ? `<div style="padding:4px 8px;border-left:3px solid var(--viz-add);background:color-mix(in srgb, var(--viz-add) 12%, transparent);"><code>${escapeHtml(b.code)}</code> → <strong style="color:var(--viz-add);">✅ Ejecuta (${escapeHtml(b.label)})</strong></div>`
              : `<div style="padding:4px 8px;border-left:3px solid var(--viz-del);"><code>${escapeHtml(b.code)}</code> → False</div>`
          )
          .join("");

        panelsEl.innerHTML = `
          <div class="div-card">
            <strong>Cadena <code>if-elif-else</code> (exclusiva)</strong>
            <div style="margin-top:6px;font-size:0.82rem;">${elifHtml}</div>
          </div>
          <div class="div-card">
            <strong>Múltiples <code>if</code> (acumulativos)</strong>
            <div style="margin-top:6px;font-size:0.82rem;">${multiHtml}</div>
          </div>`;
      };

      ageSlider.addEventListener("input", renderRouter);
      renderRouter();
    }
  }


  const mountAll = () => {
    initMod4Widgets();
  };
  PyBook.initMod4Widgets = initMod4Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod4", mountAll);
  }
})();
