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

  function initMod3Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;

    // 1. Puntero animado bucle for (Lección 1)
    const forBox = document.getElementById("m3-for-stepper");
    if (forBox) {
      const cellsEl = document.getElementById("m3-for-cells");
      const statusEl = document.getElementById("m3-for-status");
      const playBtn = document.getElementById("m3-for-play");
      const nextBtn = document.getElementById("m3-for-next");
      const resetBtn = document.getElementById("m3-for-reset");
      const magos = ["alice", "david", "carolina"];
      let idx = -1;
      let timer = null;

      const render = () => {
        cellsEl.innerHTML = magos
          .map(
            (m, i) => `
          <div class="list-cell ${i === idx ? "is-selected" : i < idx ? "is-sorted" : ""}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(m)}"</div>
            ${i === idx ? `<div class="list-cell-selected-tag">▲ mago = "${escapeHtml(m)}"</div>` : ""}
          </div>`
          )
          .join("");
        if (idx === -1) {
          statusEl.textContent = 'Pulsa "▶ Animar bucle" o "⏭ Siguiente vuelta" para ver cada iteración.';
        } else if (idx < magos.length) {
          statusEl.textContent = `Vuelta ${idx + 1}: mago = "${magos[idx]}" -> print(mago) imprime "${magos[idx]}"`;
        } else {
          statusEl.textContent = "¡Bucle terminado! Se atendieron todos los elementos de la lista.";
        }
      };

      const stop = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };

      playBtn.addEventListener("click", () => {
        stop();
        if (idx >= magos.length) idx = -1;
        timer = registerInterval(() => {
          idx++;
          render();
          if (idx >= magos.length) stop();
        }, 750);
      });

      nextBtn.addEventListener("click", () => {
        stop();
        if (idx < magos.length) idx++;
        render();
      });

      resetBtn.addEventListener("click", () => {
        stop();
        idx = -1;
        render();
      });

      render();
    }

    // 2. Demo dentro vs fuera del bucle (Lección 1)
    const indBox = document.getElementById("m3-indent-demo");
    if (indBox) {
      const btn = document.getElementById("m3-indent-toggle");
      const codeEl = document.getElementById("m3-indent-code");
      const outEl = document.getElementById("m3-indent-out");
      let inside = false;

      const render = () => {
        const code = inside
          ? 'for mago in ["alice", "david"]:\n    print(mago)\n    print("¡Gracias a todos!")'
          : 'for mago in ["alice", "david"]:\n    print(mago)\nprint("¡Gracias a todos!")';
        codeEl.innerHTML = highlightPython(code);
        outEl.textContent = inside
          ? "Salida:\nalice\n¡Gracias a todos!\ndavid\n¡Gracias a todos!"
          : "Salida:\nalice\ndavid\n¡Gracias a todos!";
        btn.textContent = inside ? "Sacar línea del bucle" : "Mover línea dentro del bucle";
      };

      btn.addEventListener("click", () => {
        inside = !inside;
        render();
      });
      render();
    }

    // 3. Juego Detective de indentación (Lección 2)
    const detBox = document.getElementById("m3-indent-detective");
    if (detBox) {
      const counterEl = document.getElementById("m3-det-counter");
      const codeEl = document.getElementById("m3-det-code");
      const fbEl = document.getElementById("m3-det-feedback");
      const nextBtn = document.getElementById("m3-det-next");
      const cases = [
        {
          code: 'for gato in ["michi", "luna"]:\nprint(gato)',
          ans: "syntax",
          why: "IndentationError: expected an indented block (faltó indentar después de ':')."
        },
        {
          code: 'for gato in ["michi", "luna"]:\n    print(gato)\nprint("Qué lindo!")',
          ans: "logic",
          why: "Error lógico: la segunda línea quedó fuera del bucle y solo se imprime una vez al final."
        },
        {
          code: 'mensaje = "Hola"\n    print(mensaje)',
          ans: "syntax",
          why: "IndentationError: unexpected indent (indentación innecesaria sin bloque previo)."
        },
        {
          code: 'for n in [1, 2]\n    print(n)',
          ans: "syntax",
          why: "SyntaxError: expected ':' al final de la línea del for."
        },
        {
          code: 'for n in [1, 2]:\n    print(n)\nprint("Fin")',
          ans: "ok",
          why: "¡Correcto! El cuerpo está indentado a 4 espacios y 'Fin' sale una vez al terminar."
        }
      ];
      let cur = 0;

      const show = () => {
        counterEl.textContent = `${cur + 1}/${cases.length}`;
        codeEl.innerHTML = highlightPython(cases[cur].code);
        fbEl.textContent = "";
      };

      detBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-det]");
        if (!b) return;
        const ok = b.dataset.det === cases[cur].ans;
        fbEl.textContent = `${ok ? "✅ ¡Exacto!" : "❌ Revisa bien:"} ${cases[cur].why}`;
      });

      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % cases.length;
        show();
      });
      show();
    }

    // 4. Visualizador range() (Lección 3)
    const rangeBox = document.getElementById("m3-range-lab");
    if (rangeBox) {
      const sRange = document.getElementById("m3-range-s");
      const eRange = document.getElementById("m3-range-e");
      const sVal = document.getElementById("m3-range-s-val");
      const eVal = document.getElementById("m3-range-e-val");
      const cellsEl = document.getElementById("m3-range-cells");
      const codeEl = document.getElementById("m3-range-code");

      const render = () => {
        const s = Number(sRange.value);
        const e = Number(eRange.value);
        sVal.textContent = String(s);
        eVal.textContent = String(e);
        const nums = [];
        for (let i = s; i < e; i++) nums.push(i);
        cellsEl.innerHTML = nums.length
          ? nums.map((n) => `<div class="list-cell is-copy"><div class="list-cell-val">${n}</div></div>`).join("")
          : `<div class="demo-code-line">[] (rango vacío porque inicio >= fin)</div>`;
        codeEl.innerHTML = highlightPython(`list(range(${s}, ${e}))  # -> ${JSON.stringify(nums)}`);
      };

      sRange.addEventListener("input", render);
      eRange.addEventListener("input", render);
      render();
    }

    // 5. Demo list comprehension (Lección 3)
    const compBox = document.getElementById("m3-comp-lab");
    if (compBox) {
      const sel = document.getElementById("m3-comp-expr");
      const codeEl = document.getElementById("m3-comp-code");
      const cellsEl = document.getElementById("m3-comp-cells");
      const render = () => {
        const expr = sel.value;
        const base = [1, 2, 3, 4, 5];
        const res = base.map((v) => {
          if (expr === "v ** 2") return v ** 2;
          if (expr === "v * 2") return v * 2;
          if (expr === "v + 10") return v + 10;
          return v ** 3;
        });
        codeEl.innerHTML = highlightPython(`resultado = [${expr} for v in range(1, 6)]`);
        cellsEl.innerHTML = res
          .map(
            (val, i) => `
          <div class="list-cell is-added">
            <div class="list-cell-idx">v=${base[i]}</div>
            <div class="list-cell-val">${val}</div>
          </div>`
          )
          .join("");
      };
      sel.addEventListener("change", render);
      render();
    }

    // 6. Visualizador slicing listas (Lección 4)
    const sliceBox = document.getElementById("m3-slice-lab");
    if (sliceBox) {
      const sR = document.getElementById("m3-sl-s");
      const eR = document.getElementById("m3-sl-e");
      const sV = document.getElementById("m3-sl-s-val");
      const eV = document.getElementById("m3-sl-e-val");
      const cellsEl = document.getElementById("m3-slice-cells");
      const codeEl = document.getElementById("m3-slice-code");
      const jugadores = ["charles", "martina", "michael", "florence", "eli"];

      const render = () => {
        const s = Number(sR.value);
        const e = Number(eR.value);
        sV.textContent = String(s);
        eV.textContent = String(e);
        cellsEl.innerHTML = jugadores
          .map(
            (j, i) => `
          <div class="list-cell ${i >= s && i < e ? "is-copy" : ""}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(j)}"</div>
            <div class="list-cell-neg">[${i - jugadores.length}]</div>
          </div>`
          )
          .join("");
        codeEl.innerHTML = highlightPython(
          `jugadores[${s}:${e}]  # -> ${JSON.stringify(jugadores.slice(s, e))}`
        );
      };

      sR.addEventListener("input", render);
      eR.addEventListener("input", render);
      render();
    }

    // 7. Demo copia vs alias (Lección 4)
    const copyBox = document.getElementById("m3-copy-demo");
    if (copyBox) {
      const codeEl = document.getElementById("m3-copy-code");
      const origEl = document.getElementById("m3-copy-orig");
      const newEl = document.getElementById("m3-copy-new");
      const appendBtn = document.getElementById("m3-copy-append");
      let mode = "slice";
      let orig = ["pizza", "falafel", "torta"];
      let copy = [...orig];

      const render = () => {
        const assignLine =
          mode === "alias"
            ? 'nueva = original  # Misma caja (alias)'
            : 'nueva = original[:]  # Dos cajas independientes';
        codeEl.innerHTML = highlightPython(assignLine);
        origEl.innerHTML = orig
          .map((x, i) => `<div class="list-cell"><div class="list-cell-idx">[${i}]</div><div class="list-cell-val">"${escapeHtml(x)}"</div></div>`)
          .join("");
        newEl.innerHTML = copy
          .map((x, i) => `<div class="list-cell ${mode === "slice" ? "is-copy" : "is-updated"}"><div class="list-cell-idx">[${i}]</div><div class="list-cell-val">"${escapeHtml(x)}"</div></div>`)
          .join("");
      };

      copyBox.addEventListener("click", (e) => {
        const mBtn = e.target.closest("button[data-copy-mode]");
        if (!mBtn) return;
        mode = mBtn.dataset.copyMode;
        orig = ["pizza", "falafel", "torta"];
        copy = mode === "alias" ? orig : [...orig];
        render();
      });

      appendBtn.addEventListener("click", () => {
        copy.push("helado");
        render();
      });

      render();
    }

    // 8. Mini juego PEP 8 (Lección 6)
    const pepBox = document.getElementById("m3-pep8-game");
    if (pepBox) {
      const fbEl = document.getElementById("m3-pep8-feedback");
      pepBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-pep]");
        if (!b) return;
        fbEl.textContent =
          b.dataset.pep === "b"
            ? "✅ ¡Correcto! La Versión B usa snake_case, espacios alrededor de =, línea en blanco y 4 espacios de indentación."
            : "❌ La Versión A mezcla PascalCase, falta de espacios alrededor de = y solo 2 espacios de indentación.";
      });
    }

    // 9. Insignias y Cheat Sheet (Resumen del Módulo 3)
    const badgesEl = document.getElementById("m3-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        "rey-bucle": completed.has("m3-leccion-1") && completed.has("m3-leccion-2"),
        "maestro-range": completed.has("m3-leccion-3"),
        cortador: completed.has("m3-leccion-4"),
        inmutable: solved.has("ej-4-13"),
        "codigo-limpio": solved.has("ej-4-14") && solved.has("ej-4-15")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m3-print-cheat");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const dlBtn = document.getElementById("m3-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - BUCLES, RANGOS Y TUPLAS (MODULO 3)",
          "====================================================",
          "for x in lista:                 -> Recorrer cada elemento",
          "range(1, 6) / range(2, 11, 2)   -> Secuencias (fin excluido)",
          "min(l), max(l), sum(l)          -> Estadisticas simples",
          "[x ** 2 for x in range(1, 6)]   -> List comprehension",
          "lista[1:4] / lista[:3] / [-3:]  -> Slicing de listas",
          "copia = original[:]             -> Copia real independiente",
          "tupla = (200, 50) / (3,)        -> Coleccion inmutable",
          "PEP 8: 4 espacios, <= 79 chars, snake_case, espacios en operadores"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_bucles_tuplas_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 7. Constructor visual de range(start, stop, step) (Lección 3)
    const rbBox = document.getElementById("m3-range-builder");
    if (rbBox) {
      const startIn = document.getElementById("m3-rb-start");
      const stopIn = document.getElementById("m3-rb-stop");
      const stepIn = document.getElementById("m3-rb-step");
      const codeEl = document.getElementById("m3-rb-code");
      const cellsEl = document.getElementById("m3-rb-cells");
      const msgEl = document.getElementById("m3-rb-msg");

      const renderBuilder = () => {
        const start = parseInt(startIn.value, 10);
        const stop = parseInt(stopIn.value, 10);
        const step = parseInt(stepIn.value, 10);
        const s = Number.isNaN(start) ? 0 : start;
        const e = Number.isNaN(stop) ? 0 : stop;
        const p = Number.isNaN(step) ? 0 : step;

        codeEl.innerHTML = highlightPython(`list(range(${s}, ${e}, ${p}))`);

        if (p === 0) {
          cellsEl.innerHTML = "";
          msgEl.innerHTML = `<span style="color:var(--viz-del);font-weight:600;">❌ ValueError: range() arg 3 must not be zero</span>`;
          return;
        }

        const items = [];
        if (p > 0) {
          for (let v = s; v < e && items.length < 30; v += p) items.push(v);
        } else {
          for (let v = s; v > e && items.length < 30; v += p) items.push(v);
        }

        if (items.length === 0) {
          cellsEl.innerHTML = `<div class="list-cell"><div class="list-cell-val">[] (vacío)</div></div>`;
          msgEl.textContent = "El rango está vacío porque start ya alcanzó o superó a stop en la dirección de step.";
        } else {
          cellsEl.innerHTML = items
            .map(
              (val, idx) => `
            <div class="list-cell" style="border-color:var(--viz-copy);background:color-mix(in srgb, var(--viz-copy) 12%, transparent);">
              <div class="list-cell-idx">[${idx}]</div>
              <div class="list-cell-val">${escapeHtml(String(val))}</div>
            </div>`
            )
            .join("");
          msgEl.textContent =
            items.length === 30
              ? "Mostrando los primeros 30 valores generados."
              : `Total generado: ${items.length} elemento(s).`;
        }
      };

      [startIn, stopIn, stepIn].forEach((inp) => inp.addEventListener("input", renderBuilder));
      renderBuilder();
    }

    // 8. Candado de Tupla vs. Lista (Lección 5)
    const tlBox = document.getElementById("m3-tuple-lock");
    if (tlBox) {
      const btnList = document.getElementById("m3-tl-mode-list");
      const btnTuple = document.getElementById("m3-tl-mode-tuple");
      const btnMut = document.getElementById("m3-tl-mutate");
      const btnReassign = document.getElementById("m3-tl-reassign");
      const codeEl = document.getElementById("m3-tl-code");
      const cellsEl = document.getElementById("m3-tl-cells");
      const msgEl = document.getElementById("m3-tl-msg");

      let mode = "tuple";
      let vals = [200, 50];
      let state = "idle";

      const renderLock = () => {
        const literal = mode === "tuple" ? `(${vals[0]}, ${vals[1]})` : `[${vals[0]}, ${vals[1]}]`;
        codeEl.innerHTML = highlightPython(`dims = ${literal}  # tipo: ${mode}`);

        cellsEl.innerHTML = vals
          .map((v, i) => {
            let border = "";
            if (state === "mutated" && i === 0) border = "border-color:var(--viz-add);background:color-mix(in srgb, var(--viz-add) 14%, transparent);";
            if (state === "blocked" && i === 0) border = "border-color:var(--viz-del);background:color-mix(in srgb, var(--viz-del) 14%, transparent);";
            if (state === "reassigned") border = "border-color:var(--viz-copy);background:color-mix(in srgb, var(--viz-copy) 12%, transparent);";
            return `
              <div class="list-cell" style="${border}">
                <div class="list-cell-idx">[${i}]</div>
                <div class="list-cell-val">${escapeHtml(String(v))}</div>
              </div>`;
          })
          .join("");

        if (state === "mutated") {
          msgEl.innerHTML = `<span style="color:var(--viz-add);font-weight:600;">✅ Lista mutable: dims[0] cambió a 250 en el mismo objeto.</span>`;
        } else if (state === "blocked") {
          msgEl.innerHTML = `<span style="color:var(--viz-del);font-weight:600;">❌ TypeError: 'tuple' object does not support item assignment</span>`;
        } else if (state === "reassigned") {
          msgEl.innerHTML = `<span style="color:var(--viz-add);font-weight:600;">✅ Reasignación permitida: la variable dims ahora apunta a una nueva ${mode === "tuple" ? "tupla" : "lista"} (${vals[0]}, ${vals[1]}).</span>`;
        } else {
          msgEl.textContent = mode === "tuple" ? "Modo Tupla (candado activo): prueba mutar dims[0] o reasignar la variable." : "Modo Lista (mutable): prueba mutar dims[0] = 250.";
        }
      };

      btnList.addEventListener("click", () => {
        mode = "list";
        vals = [200, 50];
        state = "idle";
        renderLock();
      });
      btnTuple.addEventListener("click", () => {
        mode = "tuple";
        vals = [200, 50];
        state = "idle";
        renderLock();
      });
      btnMut.addEventListener("click", () => {
        if (mode === "list") {
          vals[0] = 250;
          state = "mutated";
        } else {
          state = "blocked";
        }
        renderLock();
      });
      btnReassign.addEventListener("click", () => {
        vals = [250, 50];
        state = "reassigned";
        renderLock();
      });

      renderLock();
    }
  }


  const mountAll = () => {
    initMod3Widgets();
  };
  PyBook.initMod3Widgets = initMod3Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod3", mountAll);
  }
})();
