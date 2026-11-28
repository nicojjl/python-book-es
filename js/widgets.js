(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  let flowSimTimers = [];
  let activeIntervals = [];

  function registerTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    flowSimTimers.push(id);
    return id;
  }

  function registerInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.push(id);
    return id;
  }

  function clearWidgetTimers() {
    flowSimTimers.forEach((t) => clearTimeout(t));
    flowSimTimers = [];
    activeIntervals.forEach((i) => clearInterval(i));
    activeIntervals = [];
  }

  function initMod1FlowWidget() {
    const diagram = document.getElementById("m1-flow-diagram");
    const simBtn = document.getElementById("m1-flow-sim-btn");
    const statusEl = document.getElementById("m1-flow-status");
    if (!diagram || !simBtn || !statusEl) return;

    const nodes = diagram.querySelectorAll(".flow-node");
    const arrows = diagram.querySelectorAll(".flow-arrow");
    const msgs = [
      "Paso 1: El intérprete abre y lee el código fuente de hello_world.py.",
      "Paso 2: Traduce las instrucciones a bytecode y las ejecuta línea por línea.",
      "Paso 3: La PVM envía la salida 'Hello Python world!' a la pantalla."
    ];

    const clearHighlights = () => {
      nodes.forEach((n) => n.classList.remove("is-active"));
      arrows.forEach((a) => a.classList.remove("is-active"));
    };

    simBtn.addEventListener("click", () => {
      clearWidgetTimers();
      clearHighlights();

      [0, 1, 2].forEach((step) => {
        registerTimeout(() => {
          clearHighlights();
          nodes[step]?.classList.add("is-active");
          if (step > 0) arrows[step - 1]?.classList.add("is-active");
          statusEl.textContent = msgs[step];
        }, step * 600);
      });
    });
  }

  function initMod1VarsWidget() {
    const box = document.getElementById("m1-vars-memory");
    if (!box) return;
    const { escapeHtml, highlightPython } = PyBook;
    const gridEl = document.getElementById("m1-vars-grid");
    const codeEl = document.getElementById("m1-vars-code");
    const explainEl = document.getElementById("m1-vars-explain");

    const renderState = (rows, code, explain) => {
      gridEl.innerHTML =
        `<div class="mem-col-title">Etiquetas (variables)</div><div></div><div class="mem-col-title">Objetos en memoria</div>` +
        rows
          .map(
            (r) => `
          <div class="mem-var-pill ${r.varCls || ""}">${escapeHtml(r.label || "")}</div>
          <div class="mem-arrow">${r.label ? "→" : ""}</div>
          <div class="mem-obj-pill ${r.objCls || ""}">${escapeHtml(r.obj)}</div>`
          )
          .join("");
      codeEl.innerHTML = highlightPython(code);
      explainEl.textContent = explain;
    };

    const setInitial = () => {
      renderState(
        [{ label: "(sin etiquetas)", obj: "(memoria libre)", objCls: "is-unreferenced" }],
        "# Pulsa un paso arriba para ver cómo Python crea y reasigna etiquetas",
        "En Python, las variables son etiquetas que apuntan a objetos en memoria."
      );
    };

    box.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-var-step]");
      if (!btn) return;
      const step = btn.dataset.varStep;

      if (step === "1") {
        renderState(
          [{ label: "message", obj: '"Hola"', varCls: "is-add", objCls: "is-add" }],
          'message = "Hola"',
          'Se crea el objeto "Hola" en memoria y la etiqueta message apunta hacia él.'
        );
      } else if (step === "2") {
        renderState(
          [
            { label: "", obj: '"Hola" (sin referencia)', objCls: "is-unreferenced" },
            { label: "message", obj: '"Adiós"', varCls: "is-mod", objCls: "is-mod" }
          ],
          'message = "Adiós"',
          'message deja de apuntar a "Hola" y se conecta a un nuevo objeto "Adiós".'
        );
      } else if (step === "3") {
        renderState(
          [
            { label: "a", obj: "10", varCls: "is-add", objCls: "is-add" },
            { label: "b", obj: "10 (mismo objeto)", varCls: "is-add", objCls: "is-add" }
          ],
          "a = 10\nb = a",
          "Primero a y b apuntan exactamente al mismo objeto 10 en memoria..."
        );
        registerTimeout(() => {
          renderState(
            [
              { label: "b", obj: "10", varCls: "is-add", objCls: "is-add" },
              { label: "a", obj: "20 (nuevo objeto)", varCls: "is-mod", objCls: "is-mod" }
            ],
            "a = 10\nb = a\na = 20",
            "...luego a salta al nuevo objeto 20, mientras b sigue apuntando a 10."
          );
        }, 850);
      } else {
        setInitial();
      }
    });

    setInitial();
  }

  function initMod1StringLab() {
    const box = document.getElementById("m1-string-lab");
    if (!box) return;
    const { escapeHtml, highlightPython } = PyBook;
    const inputEl = document.getElementById("m1-str-input");
    const startRange = document.getElementById("m1-slice-start");
    const endRange = document.getElementById("m1-slice-end");
    const startVal = document.getElementById("m1-slice-start-val");
    const endVal = document.getElementById("m1-slice-end-val");
    const charsEl = document.getElementById("m1-str-chars");
    const codeEl = document.getElementById("m1-str-code");

    const render = () => {
      const txt = inputEl.value;
      const len = txt.length;
      startRange.max = String(len);
      endRange.max = String(len);
      let s = Math.min(Number(startRange.value), len);
      let e = Math.min(Number(endRange.value), len);
      startRange.value = String(s);
      endRange.value = String(e);
      startVal.textContent = String(s);
      endVal.textContent = String(e);

      charsEl.innerHTML = len
        ? [...txt]
            .map((ch, i) => {
              const sliced = i >= s && i < e;
              const glyph = ch === " " ? "␣" : escapeHtml(ch);
              return `
              <div class="char-cell ${sliced ? "is-sliced" : ""}">
                <div class="list-cell-idx">[${i}]</div>
                <div class="char-cell-glyph">${glyph}</div>
                <div class="list-cell-neg">[${i - len}]</div>
              </div>`;
            })
            .join("")
        : `<div class="demo-code-line">"" (cadena vacía)</div>`;

      const slicedText = txt.slice(s, e);
      codeEl.innerHTML = highlightPython(
        `texto = ${JSON.stringify(txt)}\nresultado = texto[${s}:${e}]  # -> ${JSON.stringify(slicedText)}`
      );
    };

    box.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-str-op]");
      if (!btn) return;
      const op = btn.dataset.strOp;
      if (op === "strip") inputEl.value = inputEl.value.trim();
      else if (op === "title") {
        inputEl.value = inputEl.value.replace(/\b\w+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
      } else if (op === "upper") inputEl.value = inputEl.value.toUpperCase();
      else if (op === "lower") inputEl.value = inputEl.value.toLowerCase();
      else if (op === "reset") {
        inputEl.value = "  ada lovelace  ";
        startRange.value = "2";
        endRange.value = "5";
      }
      render();
    });

    inputEl.addEventListener("input", render);
    startRange.addEventListener("input", render);
    endRange.addEventListener("input", render);
    render();
  }

  function initMod1DivLab() {
    const box = document.getElementById("m1-div-lab");
    if (!box) return;
    const aRange = document.getElementById("m1-div-a");
    const bRange = document.getElementById("m1-div-b");
    const aVal = document.getElementById("m1-div-a-val");
    const bVal = document.getElementById("m1-div-b-val");
    const groupsEl = document.getElementById("m1-div-groups");
    const cardsEl = document.getElementById("m1-div-cards");

    const render = () => {
      const a = Number(aRange.value);
      const b = Number(bRange.value);
      aVal.textContent = String(a);
      bVal.textContent = String(b);

      const q = Math.floor(a / b);
      const r = a % b;
      const exact = Number((a / b).toFixed(4));

      let html = "";
      for (let g = 0; g < q; g++) {
        html += `<div class="div-group-box" title="Grupo completo de ${b}">${'<span class="div-unit"></span>'.repeat(b)}</div>`;
      }
      if (r > 0) {
        html += `<div class="div-rem-box" title="Resto sobrante: ${r}">${'<span class="div-unit"></span>'.repeat(r)}</div>`;
      }
      groupsEl.innerHTML = html;

      cardsEl.innerHTML = `
        <div class="div-card">División normal (<code>/</code>)<strong>${a} / ${b} = ${exact}</strong></div>
        <div class="div-card">División entera (<code>//</code>)<strong>${a} // ${b} = ${q} grupos completos</strong></div>
        <div class="div-card">Módulo / resto (<code>%</code>)<strong>${a} % ${b} = ${r} sobrante</strong></div>
      `;
    };

    aRange.addEventListener("input", render);
    bRange.addEventListener("input", render);
    render();
  }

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
          <button type="button" class="list-cell ${i === selected ? "is-selected" : ""}" data-idx="${i}">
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

  function initQuiz() {
    document.querySelectorAll(".quiz-container").forEach((quizEl) => {
      const submitBtn = quizEl.querySelector(".quiz-submit-btn");
      const resultEl = quizEl.querySelector(".quiz-result");
      if (!submitBtn || !resultEl) return;

      submitBtn.addEventListener("click", () => {
        const questions = quizEl.querySelectorAll(".quiz-question");
        let score = 0;

        questions.forEach((qEl) => {
          const expected = qEl.dataset.answer;
          const selected = qEl.querySelector("input[type='radio']:checked");
          qEl.classList.remove("is-correct", "is-wrong");
          qEl.querySelectorAll(".quiz-option").forEach((opt) => {
            opt.classList.remove("is-correct-answer");
          });

          if (selected && selected.value === expected) {
            score += 1;
            qEl.classList.add("is-correct");
          } else {
            qEl.classList.add("is-wrong");
            const correctInput = qEl.querySelector(`input[type='radio'][value='${expected}']`);
            const correctLabel = correctInput?.closest(".quiz-option");
            if (correctLabel) {
              correctLabel.classList.add("is-correct-answer");
            }
          }
        });

        resultEl.textContent = `Puntuación: ${score} / ${questions.length}`;
      });
    });
  }

  PyBook.clearWidgetTimers = clearWidgetTimers;
  PyBook.initMod1FlowWidget = initMod1FlowWidget;
  PyBook.initMod1VarsWidget = initMod1VarsWidget;
  PyBook.initMod1StringLab = initMod1StringLab;
  PyBook.initMod1DivLab = initMod1DivLab;
  PyBook.initMod2Widgets = initMod2Widgets;
  PyBook.initMod2SortStepper = initMod2SortStepper;
  PyBook.initQuiz = initQuiz;
})();
