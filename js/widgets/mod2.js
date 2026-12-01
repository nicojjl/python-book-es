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

  function initMod2SortStepper() {
    const box = document.getElementById("m2-sort-stepper");
    if (!box) return;
    const { escapeHtml } = PyBook;
    const datasetSel = document.getElementById("m2-stepper-dataset");
    const revBtn = document.getElementById("m2-stepper-rev");
    const playBtn = document.getElementById("m2-stepper-play");
    const pauseBtn = document.getElementById("m2-stepper-pause");
    const nextBtn = document.getElementById("m2-stepper-next");
    const resetBtn = document.getElementById("m2-stepper-reset");
    const cellsEl = document.getElementById("m2-stepper-cells");
    const explainEl = document.getElementById("m2-stepper-explain");

    let reverse = false;
    let steps = [];
    let stepIdx = 0;
    let intervalId = null;

    const buildSteps = () => {
      const base =
        datasetSel.value === "nums"
          ? [42, 15, 88, 7, 23]
          : ["bmw", "audi", "toyota", "subaru"];
      const arr = [...base];
      const n = arr.length;
      const out = [
        {
          arr: [...arr],
          comparing: [],
          swapping: false,
          sortedFrom: n,
          msg: `Lista inicial: ${JSON.stringify(arr)}`
        }
      ];
      let comps = 0;
      let swaps = 0;

      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
          comps++;
          const a = arr[j];
          const b = arr[j + 1];
          const shouldSwap = reverse ? a < b : a > b;

          out.push({
            arr: [...arr],
            comparing: [j, j + 1],
            swapping: false,
            sortedFrom: n - i,
            msg: shouldSwap
              ? `Comparando ${JSON.stringify(a)} con ${JSON.stringify(b)}: ${JSON.stringify(b)} va antes → intercambian lugar.`
              : `Comparando ${JSON.stringify(a)} con ${JSON.stringify(b)}: ya están en orden.`
          });

          if (shouldSwap) {
            swaps++;
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            out.push({
              arr: [...arr],
              comparing: [j, j + 1],
              swapping: true,
              sortedFrom: n - i,
              msg: `Intercambiados → ${JSON.stringify(arr)}`
            });
          }
        }
      }

      out.push({
        arr: [...arr],
        comparing: [],
        swapping: false,
        sortedFrom: 0,
        msg: `¡Ordenamiento completo! Comparaciones: ${comps} | Intercambios: ${swaps}`
      });
      steps = out;
      stepIdx = 0;
    };

    const renderStep = () => {
      const st = steps[stepIdx];
      if (!st) return;
      cellsEl.innerHTML = st.arr
        .map((val, idx) => {
          const isCmp = st.comparing.includes(idx);
          const isDone = idx >= st.sortedFrom;
          const cls = isCmp
            ? st.swapping
              ? "is-swapping"
              : "is-comparing"
            : isDone
              ? "is-sorted"
              : "";
          const shown = typeof val === "string" ? `"${escapeHtml(val)}"` : String(val);
          return `
            <div class="list-cell sort-step-cell ${cls}">
              <div class="list-cell-idx">[${idx}]</div>
              <div class="list-cell-val">${shown}</div>
            </div>`;
        })
        .join("");
      explainEl.textContent = st.msg;
    };

    const stopPlay = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const reset = () => {
      stopPlay();
      buildSteps();
      renderStep();
    };

    playBtn.addEventListener("click", () => {
      stopPlay();
      if (stepIdx >= steps.length - 1) stepIdx = 0;
      intervalId = registerInterval(() => {
        if (stepIdx < steps.length - 1) {
          stepIdx++;
          renderStep();
        } else {
          stopPlay();
        }
      }, 700);
    });

    pauseBtn.addEventListener("click", stopPlay);

    nextBtn.addEventListener("click", () => {
      stopPlay();
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        renderStep();
      }
    });

    resetBtn.addEventListener("click", reset);
    datasetSel.addEventListener("change", reset);
    revBtn.addEventListener("click", () => {
      reverse = !reverse;
      revBtn.textContent = reverse ? "reverse=True" : "reverse=False";
      reset();
    });

    reset();
  }

  function initMod2Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;

    // 1. Visualizador de índices (Lección 1)
    const idxCells = document.getElementById("m2-index-cells");
    const idxReadout = document.getElementById("m2-index-readout");
    if (idxCells && idxReadout) {
      const items = ["trek", "cannondale", "redline", "specialized"];
      let selected = 0;
      const renderIdx = () => {
        idxCells.innerHTML = items
          .map(
            (val, i) => `
          <button type="button" class="list-cell ${i === selected ? "is-selected" : ""}" data-idx="${i}" aria-pressed="${i === selected ? "true" : "false"}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(val)}"</div>
            <div class="list-cell-neg">[${i - items.length}]</div>
            ${i === selected ? `<div class="list-cell-selected-tag">▲ seleccionado</div>` : ""}
          </button>`
          )
          .join("");
        const neg = selected - items.length;
        idxReadout.innerHTML = highlightPython(
          `bicicletas[${selected}] == bicicletas[${neg}] == "${items[selected]}"`
        );
      };
      idxCells.addEventListener("click", (e) => {
        const cell = e.target.closest(".list-cell");
        if (!cell) return;
        selected = Number(cell.dataset.idx);
        renderIdx();
        idxCells.querySelector(`.list-cell[data-idx="${selected}"]`)?.focus();
      });
      renderIdx();
    }

    // 2. Demo de modificación en vivo (Lección 2)
    const mutBox = document.getElementById("m2-mutator-demo");
    if (mutBox) {
      const cellsEl = document.getElementById("m2-mutator-cells");
      const codeEl = document.getElementById("m2-mutator-code");
      const poppedEl = document.getElementById("m2-mutator-popped");
      let frutas = ["manzana", "uva", "mango"];
      let busy = false;

      const renderMut = (line, animIdx = -1, animCls = "", poppedVal = null) => {
        cellsEl.innerHTML = frutas.length
          ? frutas
              .map(
                (f, i) => `
            <div class="list-cell ${i === animIdx ? animCls : ""}" data-mut-idx="${i}">
              <div class="list-cell-idx">[${i}]</div>
              <div class="list-cell-val">"${escapeHtml(f)}"</div>
              <div class="list-cell-neg">[${i - frutas.length}]</div>
            </div>`
              )
              .join("")
          : `<div class="demo-code-line">[] (lista vacía)</div>`;
        codeEl.innerHTML = highlightPython(line);
        if (poppedEl) {
          poppedEl.innerHTML =
            poppedVal !== null
              ? `<span class="viz-badge is-del">Valor extraído: "${escapeHtml(poppedVal)}"</span>`
              : "";
        }
      };

      const animateRemove = (idx, onDone) => {
        const target = cellsEl.querySelector(`.list-cell[data-mut-idx="${idx}"]`);
        if (!target) {
          onDone();
          return;
        }
        busy = true;
        target.classList.add("is-removing");
        setTimeout(() => {
          busy = false;
          onDone();
        }, 240);
      };

      mutBox.addEventListener("click", (e) => {
        if (busy) return;
        const btn = e.target.closest("button[data-op]");
        if (!btn) return;
        const op = btn.dataset.op;

        if (op === "append") {
          frutas.push("kiwi");
          renderMut('frutas.append("kiwi")', frutas.length - 1, "is-added");
        } else if (op === "insert") {
          const pos = Math.min(1, frutas.length);
          frutas.splice(pos, 0, "pera");
          renderMut('frutas.insert(1, "pera")', pos, "is-added");
        } else if (op === "modify") {
          if (frutas.length) {
            frutas[0] = "fresa";
            renderMut('frutas[0] = "fresa"', 0, "is-updated");
          } else {
            renderMut("# La lista está vacía: frutas[0] daría IndexError");
          }
        } else if (op === "pop") {
          if (frutas.length) {
            const idx = frutas.length - 1;
            animateRemove(idx, () => {
              const popped = frutas.pop();
              renderMut(`eliminado = frutas.pop()  # -> "${popped}"`, -1, "", popped);
            });
          } else {
            renderMut("# La lista está vacía: pop() daría IndexError");
          }
        } else if (op === "remove") {
          const i = frutas.indexOf("uva");
          if (i !== -1) {
            animateRemove(i, () => {
              frutas.splice(i, 1);
              renderMut('frutas.remove("uva")');
            });
          } else {
            renderMut('# "uva" no está en la lista: remove("uva") daría ValueError');
          }
        } else if (op === "del") {
          if (frutas.length) {
            animateRemove(0, () => {
              frutas.splice(0, 1);
              renderMut("del frutas[0]");
            });
          } else {
            renderMut("# La lista está vacía: del frutas[0] daría IndexError");
          }
        } else if (op === "reset") {
          frutas = ["manzana", "uva", "mango"];
          renderMut('frutas = ["manzana", "uva", "mango"]');
        }
      });
      renderMut('frutas = ["manzana", "uva", "mango"]');
    }

    // 3. Demo sort() vs sorted() (Lección 3)
    const sortBox = document.getElementById("m2-sort-demo");
    if (sortBox) {
      const origBadgeEl = document.getElementById("m2-sort-orig-badge");
      const origCellsEl = document.getElementById("m2-sort-orig-cells");
      const resCellsEl = document.getElementById("m2-sort-res-cells");
      const outEl = document.getElementById("m2-sort-output");
      let autos = ["bmw", "audi", "toyota", "subaru"];

      const renderRow = (el, arr, cls = "") => {
        if (!el) return;
        el.innerHTML = arr
          .map(
            (val, i) => `
          <div class="list-cell ${cls}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(val)}"</div>
          </div>`
          )
          .join("");
      };

      const renderInitial = () => {
        if (origBadgeEl) origBadgeEl.innerHTML = "";
        renderRow(origCellsEl, autos);
        if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">—</div>`;
      };

      sortBox.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-sort-op]");
        if (!btn) return;
        const op = btn.dataset.sortOp;
        if (op === "sorted") {
          const copy = [...autos].sort();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-copy">Intacta</span>`;
          renderRow(origCellsEl, autos);
          renderRow(resCellsEl, copy, "is-copy");
          outEl.innerHTML = highlightPython("resultado = sorted(autos)  # devuelve copia ordenada");
        } else if (op === "sort") {
          autos.sort();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-mod">Mutada permanentemente</span>`;
          renderRow(origCellsEl, autos, "is-updated");
          if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">None (sort() ordena en sitio y devuelve None)</div>`;
          outEl.innerHTML = highlightPython("resultado = autos.sort()  # resultado es None");
        } else if (op === "sort-rev") {
          autos.sort().reverse();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-mod">Mutada permanentemente</span>`;
          renderRow(origCellsEl, autos, "is-updated");
          if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">None (sort() ordena en sitio y devuelve None)</div>`;
          outEl.innerHTML = highlightPython("resultado = autos.sort(reverse=True)  # resultado es None");
        } else if (op === "reset") {
          autos = ["bmw", "audi", "toyota", "subaru"];
          renderInitial();
          outEl.textContent = "Lista restaurada al orden original.";
        }
      });
      renderInitial();
    }

    // 5. Detector de límite seguro (Lección 4)
    const boundsBox = document.getElementById("m2-bounds-lab");
    if (boundsBox) {
      const items = ["python", "rust", "go"];
      let idx = 0;
      const drawBounds = () => {
        const len = items.length;
        const valid = idx >= -len && idx < len;
        const realIdx = idx < 0 ? len + idx : idx;
        boundsBox.innerHTML = `
          <div class="widget-title">Detector de límite seguro (<code>-len &lt;= i &lt; len</code>)</div>
          <div class="slice-sliders">
            <label>Índice <code>i</code> = <strong>${idx}</strong>
              <input type="range" id="m2-bounds-slider" aria-label="Índice de la lista (de -5 a 5)" min="-5" max="5" value="${idx}" />
            </label>
          </div>
          <div class="list-visualizer">
            ${items
              .map((val, pos) => {
                const hit = valid && pos === realIdx;
                return `
                <div class="list-cell" style="${hit ? "border-color:var(--viz-add);box-shadow:0 0 0 2px var(--viz-add);" : ""}">
                  <div class="list-cell-idx">[${pos}]</div>
                  <div class="list-cell-val">"${escapeHtml(val)}"</div>
                  <div class="list-cell-neg">[${pos - len}]</div>
                </div>`;
              })
              .join("")}
          </div>
          <div class="demo-code-line" style="margin-top:8px;color:${valid ? "var(--viz-add)" : "var(--viz-del)"};font-weight:700;">
            ${
              valid
                ? `✅ lenguajes[${idx}] -> "${escapeHtml(items[realIdx])}" (rango válido: -3 a 2)`
                : `❌ IndexError: list index out of range (i=${idx} fuera de -3..2)`
            }
          </div>
        `;
        boundsBox.querySelector("#m2-bounds-slider")?.addEventListener("input", (e) => {
          idx = Number(e.target.value);
          drawBounds();
        });
      };
      drawBounds();
    }

    // 4. Juego "Encuentra el error de índice" (Lección 4)
    const gameBox = document.getElementById("m2-index-game");
    if (gameBox) {
      const promptEl = document.getElementById("m2-game-prompt");
      const fbEl = document.getElementById("m2-game-feedback");
      const nextBtn = document.getElementById("m2-game-next");
      const cases = [
        { code: 'colores = ["rojo", "verde", "azul"]  ->  colores[3]', ans: "err", why: "IndexError: los índices válidos son 0, 1 y 2." },
        { code: 'colores = ["rojo", "verde", "azul"]  ->  colores[-1]', ans: "ok", why: 'Funciona: devuelve "azul" (el último elemento).' },
        { code: "vacia = []  ->  vacia[-1]", ans: "err", why: "IndexError: una lista vacía no tiene ni siquiera elemento [-1]." },
        { code: 'nums = [10, 20, 30, 40]  ->  nums[-4]', ans: "ok", why: "Funciona: -4 apunta al primer elemento (10)." }
      ];
      let cur = 0;
      const showCase = () => {
        promptEl.textContent = cases[cur].code;
        fbEl.textContent = "";
      };
      gameBox.addEventListener("click", (e) => {
        const gBtn = e.target.closest("button[data-guess]");
        if (!gBtn) return;
        const right = gBtn.dataset.guess === cases[cur].ans;
        fbEl.textContent = `${right ? "✅ ¡Correcto!" : "❌ Casi..."} ${cases[cur].why}`;
      });
      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % cases.length;
        showCase();
      });
      showCase();
    }

    // 5. Insignias y Cheat Sheet (Resumen del Módulo 2)
    const badgesEl = document.getElementById("m2-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        dueno: completed.has("m2-leccion-1") && completed.has("m2-leccion-2"),
        organizador: completed.has("m2-leccion-3"),
        cazador: solved.has("ej-3-11")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m2-print-cheat");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const dlBtn = document.getElementById("m2-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - LISTAS EN PYTHON (MODULO 2)",
          "============================================",
          "lista[0] / lista[-1]         -> Acceder al primero / ultimo",
          "lista[i] = valor             -> Modificar elemento por indice",
          "lista.append(valor)          -> Agregar al final",
          "lista.insert(i, valor)       -> Insertar en posicion i",
          "del lista[i]                 -> Eliminar por indice sin devolver",
          "lista.pop([i])               -> Eliminar y devolver elemento",
          "lista.remove(valor)          -> Eliminar primera coincidencia",
          "lista.sort([reverse=True])   -> Ordenar permanentemente",
          "sorted(lista)                -> Devolver copia ordenada",
          "lista.reverse()              -> Invertir orden permanentemente",
          "len(lista)                   -> Cantidad de elementos"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_listas_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }


  const mountAll = () => {
    initMod2SortStepper();
    initMod2Widgets();
  };
  PyBook.initMod2SortStepper = initMod2SortStepper;
  PyBook.initMod2Widgets = initMod2Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod2", mountAll);
  }
})();
