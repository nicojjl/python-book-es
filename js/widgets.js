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
      "Paso 1: El intérprete abre y lee el código fuente de saludo.py.",
      "Paso 2: Traduce las instrucciones a bytecode y las ejecuta línea por línea.",
      "Paso 3: La PVM envía la salida '¡Hola, mundo desde Python!' a la pantalla."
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
    const stepSelect = document.getElementById("m1-slice-step");
    const startVal = document.getElementById("m1-slice-start-val");
    const endVal = document.getElementById("m1-slice-end-val");
    const stepVal = document.getElementById("m1-slice-step-val");
    const charsEl = document.getElementById("m1-str-chars");
    const codeEl = document.getElementById("m1-str-code");

    const render = () => {
      const txt = inputEl.value;
      const len = txt.length;
      startRange.max = String(len);
      endRange.max = String(len);
      let s = Math.min(Number(startRange.value), len);
      let e = Math.min(Number(endRange.value), len);
      const step = stepSelect ? Number(stepSelect.value) : 1;
      startRange.value = String(s);
      endRange.value = String(e);
      startVal.textContent = String(s);
      endVal.textContent = String(e);
      if (stepVal) stepVal.textContent = String(step);

      const pickedIndices = new Set();
      let slicedText = "";
      if (step === -1) {
        for (let i = len - 1; i >= 0; i--) {
          pickedIndices.add(i);
          slicedText += txt[i];
        }
      } else {
        for (let i = s; i < e; i += step) {
          pickedIndices.add(i);
          slicedText += txt[i];
        }
      }

      charsEl.innerHTML = len
        ? [...txt]
            .map((ch, i) => {
              const sliced = pickedIndices.has(i);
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

      const sliceExpr = step === 1 ? `[${s}:${e}]` : step === -1 ? `[::-1]` : `[${s}:${e}:${step}]`;
      codeEl.innerHTML = highlightPython(
        `texto = ${JSON.stringify(txt)}\nresultado = texto${sliceExpr}  # -> ${JSON.stringify(slicedText)}`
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
        if (stepSelect) stepSelect.value = "1";
      }
      render();
    });

    inputEl.addEventListener("input", render);
    startRange.addEventListener("input", render);
    endRange.addEventListener("input", render);
    if (stepSelect) stepSelect.addEventListener("change", render);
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

  function initMod1IeeeLab() {
    const box = document.getElementById("m1-ieee-lab");
    if (!box) return;
    const { escapeHtml } = PyBook;
    box.innerHTML = `
      <div class="widget-title">Comparador IEEE 754: <code>0.1 + 0.2</code> vs. <code>math.isclose()</code></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:8px;">
        <div style="padding:10px;border:1px solid var(--viz-del);border-radius:6px;background:var(--code-card-bg);">
          <div style="font-weight:700;color:var(--viz-del);"><code>0.1 + 0.2 == 0.3</code> → <code>False</code></div>
          <div style="font-size:0.86em;margin-top:4px;">Valor binario real: <code>0.30000000000000004</code></div>
        </div>
        <div style="padding:10px;border:1px solid var(--viz-add);border-radius:6px;background:var(--code-card-bg);">
          <div style="font-weight:700;color:var(--viz-add);"><code>math.isclose(0.1 + 0.2, 0.3)</code> → <code>True</code></div>
          <div style="font-size:0.86em;margin-top:4px;">Tolera la mínima imprecisión binaria (${escapeHtml("1e-9")}).</div>
        </div>
      </div>
    `;
  }

  function initMod1CommentsToggle() {
    const box = document.getElementById("m1-comments-toggle");
    if (!box) return;
    const { highlightPython } = PyBook;
    let mode = "bad";
    const draw = () => {
      const isBad = mode === "bad";
      const code = isBad
        ? "x = 100  # Asigna 100 a x\ny = x * 1.19  # Multiplica x por 1.19"
        : "# Tarifa base sin IVA ni recargos (tabla 2026)\nprecio_base = 100\ntotal_con_iva = precio_base * 1.19";
      box.innerHTML = `
        <div class="widget-title">Comparador: Comentarios redundantes vs. código autoexplicativo</div>
        <div class="demo-controls" style="gap:8px;margin-bottom:8px;">
          <button type="button" class="code-btn ${isBad ? "is-active" : ""}" data-cm="bad" aria-pressed="${isBad ? "true" : "false"}">Mal comentado <span aria-hidden="true">❌</span></button>
          <button type="button" class="code-btn ${!isBad ? "is-active" : ""}" data-cm="good" aria-pressed="${!isBad ? "true" : "false"}">Autoexplicativo <span aria-hidden="true">✅</span></button>
        </div>
        <pre style="margin:0;padding:10px;border:2px solid ${isBad ? "var(--viz-del)" : "var(--viz-add)"};border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(code)}</code></pre>
      `;
      box.querySelectorAll("button[data-cm]").forEach((b) => {
        b.addEventListener("click", () => {
          const cm = b.dataset.cm;
          mode = cm;
          draw();
          box.querySelector(`button[data-cm="${cm}"]`)?.focus();
        });
      });
    };
    draw();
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

  function initMod5Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;

    // 1. Visualizador tarjeta diccionario (Lección 1)
    const cardBox = document.getElementById("m5-dict-card");
    if (cardBox) {
      const gridEl = document.getElementById("m5-card-grid");
      const btn = document.getElementById("m5-card-anim");
      const statusEl = document.getElementById("m5-card-status");
      const entries = [
        { k: '"color"', v: '"verde"' },
        { k: '"puntos"', v: "5" }
      ];
      let active = -1;

      const render = () => {
        gridEl.innerHTML =
          `<div class="mem-col-title">Clave</div><div></div><div class="mem-col-title">Valor</div>` +
          entries
            .map(
              (e, i) => `
            <div class="mem-var-pill ${i === active ? "is-add" : ""}">${escapeHtml(e.k)}</div>
            <div class="mem-arrow">→</div>
            <div class="mem-obj-pill ${i === active ? "is-add" : ""}">${escapeHtml(e.v)}</div>`
            )
            .join("");
      };

      btn.addEventListener("click", () => {
        clearWidgetTimers();
        active = 0;
        render();
        statusEl.innerHTML = highlightPython(`alien[${entries[0].k}]  # -> ${entries[0].v}`);
        registerTimeout(() => {
          active = 1;
          render();
          statusEl.innerHTML = highlightPython(`alien[${entries[1].k}]  # -> ${entries[1].v}`);
        }, 700);
      });

      render();
    }

    // 2. Demo "Mi diccionario" (Lección 2)
    const dictBox = document.getElementById("m5-dict-demo");
    if (dictBox) {
      const kIn = document.getElementById("m5-d-key");
      const vIn = document.getElementById("m5-d-val");
      const setBtn = document.getElementById("m5-d-set");
      const getBtn = document.getElementById("m5-d-get");
      const delBtn = document.getElementById("m5-d-del");
      const resetBtn = document.getElementById("m5-d-reset");
      const gridEl = document.getElementById("m5-d-grid");
      const codeEl = document.getElementById("m5-d-code");

      let dict = { color: "verde", velocidad: "lenta" };

      const render = (line, hlKey = null, hlCls = "is-add") => {
        const keys = Object.keys(dict);
        gridEl.innerHTML = keys.length
          ? `<div class="mem-col-title">Clave</div><div></div><div class="mem-col-title">Valor</div>` +
            keys
              .map(
                (k) => `
              <div class="mem-var-pill ${k === hlKey ? hlCls : ""}">"${escapeHtml(k)}"</div>
              <div class="mem-arrow">→</div>
              <div class="mem-obj-pill ${k === hlKey ? hlCls : ""}">${escapeHtml(JSON.stringify(dict[k]))}</div>`
              )
              .join("")
          : `<div class="demo-code-line">{} (diccionario vacío)</div>`;
        codeEl.innerHTML = highlightPython(line);
      };

      setBtn.addEventListener("click", () => {
        const k = kIn.value.trim();
        const vRaw = vIn.value.trim();
        if (!k) return;
        const v = vRaw !== "" && !Number.isNaN(Number(vRaw)) ? Number(vRaw) : vRaw;
        const existed = Object.prototype.hasOwnProperty.call(dict, k);
        dict[k] = v;
        render(`alien[${JSON.stringify(k)}] = ${JSON.stringify(v)}`, k, existed ? "is-mod" : "is-add");
      });

      getBtn.addEventListener("click", () => {
        const k = kIn.value.trim();
        if (!k) return;
        const has = Object.prototype.hasOwnProperty.call(dict, k);
        const val = has ? dict[k] : "No existe";
        render(`alien.get(${JSON.stringify(k)}, "No existe")  # -> ${JSON.stringify(val)}`, has ? k : null, "is-add");
      });

      delBtn.addEventListener("click", () => {
        const k = kIn.value.trim();
        if (!k) return;
        if (Object.prototype.hasOwnProperty.call(dict, k)) {
          delete dict[k];
          render(`del alien[${JSON.stringify(k)}]`);
        } else {
          render(`# KeyError: ${JSON.stringify(k)} no está en el diccionario`);
        }
      });

      resetBtn.addEventListener("click", () => {
        dict = { color: "verde", velocidad: "lenta" };
        render('alien = {"color": "verde", "velocidad": "lenta"}');
      });

      render('alien = {"color": "verde", "velocidad": "lenta"}');
    }

    // 3. Demo recorridos de diccionario (Lección 3)
    const iterBox = document.getElementById("m5-iter-demo");
    if (iterBox) {
      const codeEl = document.getElementById("m5-iter-code");
      const cellsEl = document.getElementById("m5-iter-cells");
      const sample = { jen: "python", sarah: "c", edward: "rust" };

      const show = (mode) => {
        if (mode === "items") {
          codeEl.innerHTML = highlightPython("for k, v in lenguajes.items():");
          cellsEl.innerHTML = Object.entries(sample)
            .map(([k, v]) => `<div class="list-cell is-copy"><div class="list-cell-val">("${k}", "${v}")</div></div>`)
            .join("");
        } else if (mode === "keys") {
          codeEl.innerHTML = highlightPython("for k in lenguajes.keys():");
          cellsEl.innerHTML = Object.keys(sample)
            .map((k) => `<div class="list-cell is-added"><div class="list-cell-val">"${k}"</div></div>`)
            .join("");
        } else if (mode === "sorted") {
          codeEl.innerHTML = highlightPython("for k in sorted(lenguajes.keys()):");
          cellsEl.innerHTML = Object.keys(sample)
            .sort()
            .map((k) => `<div class="list-cell is-updated"><div class="list-cell-val">"${k}"</div></div>`)
            .join("");
        } else {
          codeEl.innerHTML = highlightPython("for v in lenguajes.values():");
          cellsEl.innerHTML = Object.values(sample)
            .map((v) => `<div class="list-cell is-copy"><div class="list-cell-val">"${v}"</div></div>`)
            .join("");
        }
      };

      iterBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-iter]");
        if (b) show(b.dataset.iter);
      });
      show("items");
    }

    // 4. Juego "Navega la estructura" (Lección 4)
    const navBox = document.getElementById("m5-nav-game");
    if (navBox) {
      const countEl = document.getElementById("m5-nav-count");
      const promptEl = document.getElementById("m5-nav-prompt");
      const inEl = document.getElementById("m5-nav-input");
      const chkBtn = document.getElementById("m5-nav-check");
      const nextBtn = document.getElementById("m5-nav-next");
      const fbEl = document.getElementById("m5-nav-fb");

      const challenges = [
        {
          prompt: 'usuarios = {"aeinstein": {"ubicacion": "princeton"}}\n¿Cómo obtienes "princeton"?',
          expected: 'usuarios["aeinstein"]["ubicacion"]'
        },
        {
          prompt: 'pizza = {"ingredientes": ["champiñones", "queso"]}\n¿Cómo obtienes "queso"?',
          expected: 'pizza["ingredientes"][1]'
        },
        {
          prompt: 'aliens = [{"color": "verde"}, {"color": "amarillo"}]\n¿Cómo obtienes "amarillo"?',
          expected: 'aliens[1]["color"]'
        }
      ];
      let cur = 0;
      const norm = (s) => s.replace(/\s+/g, "").replace(/'/g, '"');

      const show = () => {
        countEl.textContent = `${cur + 1}/${challenges.length}`;
        promptEl.innerHTML = highlightPython(challenges[cur].prompt);
        inEl.value = "";
        fbEl.textContent = "";
      };

      chkBtn.addEventListener("click", () => {
        const ok = norm(inEl.value) === norm(challenges[cur].expected);
        fbEl.textContent = ok
          ? `✅ ¡Correcto! ${challenges[cur].expected}`
          : `❌ Casi. Una respuesta válida es: ${challenges[cur].expected}`;
      });

      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % challenges.length;
        show();
      });

      show();
    }

    // 5. Insignias y Cheat Sheet (Resumen del Módulo 5)
    const badgesEl = document.getElementById("m5-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const munecasOk = ["ej-6-7", "ej-6-8", "ej-6-9", "ej-6-10", "ej-6-11"].every((id) =>
        solved.has(id)
      );
      const unlocked = {
        bibliotecario: completed.has("m5-leccion-1") && completed.has("m5-leccion-2"),
        explorador: completed.has("m5-leccion-3"),
        arquitecto: completed.has("m5-leccion-4"),
        munecas: munecasOk
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m5-print-cheat");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m5-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - DICCIONARIOS Y ANIDAMIENTO (MODULO 5)",
          "======================================================",
          'd = {"a": 1} / d = {}       -> Crear diccionario',
          'd.get("x", 0)               -> Acceso seguro sin KeyError',
          'd["nueva"] = valor          -> Agregar o modificar par',
          'del d["clave"]              -> Eliminar par permanentemente',
          "d.items() / d.keys()        -> Recorrer pares o claves",
          "sorted(d.keys())            -> Claves en orden alfabetico",
          "set(d.values())             -> Valores unicos sin repetir",
          'lista[0]["k"], d["u"]["c"]  -> Estructuras anidadas'
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_diccionarios_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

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
        cardsEl.innerHTML = `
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
        codeEl.innerHTML = highlightPython(items[cur].code);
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
        codeEl.innerHTML = highlightPython(`for n in range(1, 7):\n    if n == 3:\n        ${kw}\n    print(n)`);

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

  function initMod7Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;

    // 1. Flujo definir vs llamar (Lección 1)
    const flowFn = document.getElementById("m7-flow-fn");
    if (flowFn) {
      const nodes = flowFn.querySelectorAll(".flow-node");
      const arrows = flowFn.querySelectorAll(".flow-arrow");
      const statusEl = document.getElementById("m7-fn-status");
      const btn = document.getElementById("m7-fn-sim-btn");

      btn.addEventListener("click", () => {
        clearWidgetTimers();
        nodes.forEach((n) => n.classList.remove("is-active"));
        arrows.forEach((a) => a.classList.remove("is-active"));
        nodes[0]?.classList.add("is-active");
        statusEl.textContent = "Paso 1: def saludar_usuario() guarda la receta en memoria.";

        registerTimeout(() => {
          nodes[0]?.classList.remove("is-active");
          arrows[0]?.classList.add("is-active");
          nodes[1]?.classList.add("is-active");
          statusEl.textContent = "Paso 2: saludar_usuario() ejecuta la receta e imprime '¡Hola!'.";
        }, 700);
      });
    }

    // 2. Visualizador argumento -> parámetro (Lección 1)
    const pvBox = document.getElementById("m7-param-viz");
    if (pvBox) {
      const inEl = document.getElementById("m7-pv-arg");
      const btn = document.getElementById("m7-pv-run");
      const gridEl = document.getElementById("m7-pv-grid");

      const render = () => {
        const arg = inEl.value.trim() || "ana";
        gridEl.innerHTML = `
          <div class="mem-col-title">Argumento (en llamada)</div><div></div><div class="mem-col-title">Parámetro (en def)</div>
          <div class="mem-var-pill is-add">${escapeHtml(JSON.stringify(arg))}</div>
          <div class="mem-arrow">→</div>
          <div class="mem-obj-pill is-add">nombre = ${escapeHtml(JSON.stringify(arg))}</div>
        `;
      };

      btn.addEventListener("click", render);
      inEl.addEventListener("input", render);
      render();
    }

    // 3. Laboratorio de llamadas (Lección 2)
    const clBox = document.getElementById("m7-call-lab");
    if (clBox) {
      const codeEl = document.getElementById("m7-cl-code");
      const outEl = document.getElementById("m7-cl-out");
      const cases = {
        pos: {
          code: 'describir_mascota("harry", "hámster")',
          out: 'nombre = "harry", tipo = "hámster" -> Tengo un hámster llamado Harry.'
        },
        kw: {
          code: 'describir_mascota(tipo="hámster", nombre="harry")',
          out: 'nombre = "harry", tipo = "hámster" -> Tengo un hámster llamado Harry.'
        },
        def: {
          code: 'describir_mascota("willie")',
          out: 'nombre = "willie", tipo = "perro" (por defecto) -> Tengo un perro llamado Willie.'
        },
        err: {
          code: "describir_mascota()",
          out: "❌ TypeError: missing 1 required positional argument: 'nombre'"
        }
      };

      const show = (k) => {
        codeEl.innerHTML = highlightPython(cases[k].code);
        outEl.textContent = cases[k].out;
      };

      clBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-call]");
        if (b) show(b.dataset.call);
      });
      show("pos");
    }

    // 4. Juego "¿Funciona o falla?" (Lección 2)
    const cgBox = document.getElementById("m7-call-game");
    if (cgBox) {
      const countEl = document.getElementById("m7-cg-count");
      const codeEl = document.getElementById("m7-cg-code");
      const fbEl = document.getElementById("m7-cg-fb");
      const nextBtn = document.getElementById("m7-cg-next");
      const items = [
        { code: 'def saludar(nombre, saludo="Hola"):\n    ...\nsaludar("Ana")', ans: "ok", why: "Funciona: saludo usa su valor por defecto 'Hola'." },
        { code: 'def saludar(nombre):\n    ...\nsaludar()', ans: "err", why: "TypeError: falta el argumento obligatorio 'nombre'." },
        { code: 'def suma(a, b):\n    ...\nsuma(b=3, a=2)', ans: "ok", why: "Funciona: con argumentos keyword el orden no importa." }
      ];
      let cur = 0;

      const show = () => {
        countEl.textContent = `${cur + 1}/${items.length}`;
        codeEl.innerHTML = highlightPython(items[cur].code);
        fbEl.textContent = "";
      };

      cgBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-cg]");
        if (!b) return;
        const ok = b.dataset.cg === items[cur].ans;
        fbEl.textContent = `${ok ? "✅ ¡Correcto!" : "❌ Casi."} ${items[cur].why}`;
      });
      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % items.length;
        show();
      });
      show();
    }

    // 5. Demo "Caja negra": print() vs return (Lección 3)
    const bbBox = document.getElementById("m7-blackbox");
    if (bbBox) {
      const inEl = document.getElementById("m7-bb-in");
      const pBtn = document.getElementById("m7-bb-print");
      const rBtn = document.getElementById("m7-bb-ret");
      const outEl = document.getElementById("m7-bb-out");

      pBtn.addEventListener("click", () => {
        const v = inEl.value.trim() || "ada";
        outEl.innerHTML = highlightPython(`res = mostrar("${v}")  # imprime "${v.toUpperCase()}", pero res == None`);
      });
      rBtn.addEventListener("click", () => {
        const v = inEl.value.trim() || "ada";
        outEl.innerHTML = highlightPython(`res = formatear("${v}")  # res == "${v.toUpperCase()}" (reutilizable)`);
      });
      rBtn.click();
    }

    // 6. Visualizador lista original vs copia en función (Lección 4)
    const fncBox = document.getElementById("m7-fn-copy-viz");
    if (fncBox) {
      const codeEl = document.getElementById("m7-fnc-code");
      const origEl = document.getElementById("m7-fnc-orig");
      const innerEl = document.getElementById("m7-fnc-inner");

      const renderArr = (el, arr, cls = "") => {
        el.innerHTML = arr.length
          ? arr.map((x, i) => `<div class="list-cell ${cls}"><div class="list-cell-idx">[${i}]</div><div class="list-cell-val">"${escapeHtml(x)}"</div></div>`).join("")
          : `<div class="demo-code-line">[] (vaciada por la función)</div>`;
      };

      const show = (mode) => {
        if (mode === "orig") {
          codeEl.innerHTML = highlightPython("imprimir_modelos(original)  # Misma caja: vacía original");
          renderArr(origEl, []);
          renderArr(innerEl, ["robot", "funda"], "is-updated");
        } else {
          codeEl.innerHTML = highlightPython("imprimir_modelos(original[:])  # Copia: original intacta");
          renderArr(origEl, ["funda", "robot"], "is-copy");
          renderArr(innerEl, ["robot", "funda"], "is-added");
        }
      };

      fncBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-fncopy]");
        if (b) show(b.dataset.fncopy);
      });
      show("copy");
    }

    // 7. Demo *args y **kwargs (Lección 5)
    const vaBox = document.getElementById("m7-varargs-demo");
    if (vaBox) {
      const callEl = document.getElementById("m7-va-call");
      const resEl = document.getElementById("m7-va-res");
      const modes = {
        "1": {
          call: 'hacer_pizza("pepperoni")',
          res: "ingredientes (tuple) = ('pepperoni',)"
        },
        "3": {
          call: 'hacer_pizza("pepperoni", "champiñones", "queso")',
          res: "ingredientes (tuple) = ('pepperoni', 'champiñones', 'queso')"
        },
        kw: {
          call: 'perfil("Ada", "Lovelace", ciudad="Londres", campo="CS")',
          res: "info_usuario (dict) = {'ciudad': 'Londres', 'campo': 'CS'}"
        }
      };

      const show = (k) => {
        callEl.innerHTML = highlightPython(modes[k].call);
        resEl.innerHTML = highlightPython(modes[k].res);
      };

      vaBox.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-va]");
        if (b) show(b.dataset.va);
      });
      show("3");
    }

    // 8. Juego "¿Cómo se llama?" (Lección 6)
    const igBox = document.getElementById("m7-import-game");
    if (igBox) {
      const countEl = document.getElementById("m7-ig-count");
      const codeEl = document.getElementById("m7-ig-code");
      const inEl = document.getElementById("m7-ig-in");
      const chkBtn = document.getElementById("m7-ig-chk");
      const nextBtn = document.getElementById("m7-ig-next");
      const fbEl = document.getElementById("m7-ig-fb");
      const items = [
        { code: "import pizza as p", expected: "p.hacer_pizza()" },
        { code: "from pizza import hacer_pizza as hp", expected: "hp()" },
        { code: "import pizza", expected: "pizza.hacer_pizza()" }
      ];
      let cur = 0;

      const show = () => {
        countEl.textContent = `${cur + 1}/${items.length}`;
        codeEl.innerHTML = highlightPython(items[cur].code);
        inEl.value = "";
        fbEl.textContent = "";
      };

      chkBtn.addEventListener("click", () => {
        const ok = inEl.value.replace(/\s+/g, "") === items[cur].expected;
        fbEl.textContent = ok
          ? `✅ ¡Exacto! Se llama con ${items[cur].expected}`
          : `❌ Respuesta esperada: ${items[cur].expected}`;
      });
      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % items.length;
        show();
      });
      show();
    }

    // 9. Mini juego PEP 8 funciones (Lección 7)
    const pep7Box = document.getElementById("m7-pep8-fn-game");
    if (pep7Box) {
      const fbEl = document.getElementById("m7-pep8-fn-fb");
      pep7Box.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-pep7]");
        if (!b) return;
        fbEl.textContent =
          b.dataset.pep7 === "b"
            ? "✅ ¡Correcto! Versión B usa snake_case, docstring, 4 espacios y sin espacios en rol=\"invitado\"."
            : "❌ Versión A usa PascalCase, 2 espacios, falta docstring y pone espacios en rol = \"invitado\".";
      });
    }

    // 10. Insignias y Cheat Sheet (Resumen del Módulo 7)
    const badgesEl = document.getElementById("m7-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        creador: completed.has("m7-leccion-1") && completed.has("m7-leccion-2"),
        devolvedor: completed.has("m7-leccion-3"),
        guardian2: solved.has("ej-8-11"),
        infinitos: completed.has("m7-leccion-5"),
        modularizador: completed.has("m7-leccion-6")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m7-print-cheat");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m7-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - FUNCIONES (MODULO 7)",
          "=====================================",
          'def fn(p="def"):                -> Definir con docstring y default',
          "return valor                    -> Devolver valor (sin return -> None)",
          "fn(lista[:])                    -> Pasar copia para proteger la original",
          "def fn(*args, **kwargs):        -> Tupla () y Diccionario {}",
          "import m as x / from m import f -> Formas limpias de importar",
          'PEP 8: def f(a="x"):            -> Sin espacios alrededor de ='
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_funciones_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 9. Trampa del default mutable (Lección 2)
    const mdlBox = document.getElementById("m7-mutable-default-lab");
    if (mdlBox) {
      const btnBad = document.getElementById("m7-mdl-bad");
      const btnGood = document.getElementById("m7-mdl-good");
      const btnCallA = document.getElementById("m7-mdl-call-a");
      const btnCallB = document.getElementById("m7-mdl-call-b");
      const btnReset = document.getElementById("m7-mdl-reset");
      const codeEl = document.getElementById("m7-mdl-code");
      const outEl = document.getElementById("m7-mdl-out");

      let mode = "bad";
      let sharedList = [];
      let history = [];

      const renderMDL = () => {
        const snippet =
          mode === "bad"
            ? `def agregar(x, lista=[]):\n    lista.append(x)\n    return lista`
            : `def agregar(x, lista=None):\n    if lista is None:\n        lista = []\n    lista.append(x)\n    return lista`;
        codeEl.innerHTML = highlightPython(snippet);

        if (history.length === 0) {
          outEl.textContent = "Pulsa 'Llamar agregar(\"a\")' o 'Llamar agregar(\"b\")' para comparar ambos modos.";
        } else {
          const color = mode === "bad" ? "var(--viz-del)" : "var(--viz-add)";
          const note =
            mode === "bad"
              ? "⚠️ La misma lista en memoria sigue acumulando elementos entre llamadas."
              : "✅ Cada llamada con lista=None crea una lista nueva e independiente.";
          outEl.innerHTML =
            history
              .map(
                (h) =>
                  `<div><code>agregar('${escapeHtml(h.arg)}')</code> → <strong style="color:${color};">[${h.res.map((v) => `'${escapeHtml(v)}'`).join(", ")}]</strong></div>`
              )
              .join("") + `<div style="margin-top:4px;font-size:0.84rem;color:${color};">${note}</div>`;
        }
      };

      const callFn = (arg) => {
        if (mode === "bad") {
          sharedList.push(arg);
          history.push({ arg, res: [...sharedList] });
        } else {
          history.push({ arg, res: [arg] });
        }
        renderMDL();
      };

      btnBad.addEventListener("click", () => {
        mode = "bad";
        sharedList = [];
        history = [];
        renderMDL();
      });
      btnGood.addEventListener("click", () => {
        mode = "good";
        sharedList = [];
        history = [];
        renderMDL();
      });
      btnCallA.addEventListener("click", () => callFn("a"));
      btnCallB.addEventListener("click", () => callFn("b"));
      btnReset.addEventListener("click", () => {
        sharedList = [];
        history = [];
        renderMDL();
      });

      renderMDL();
    }
  }

  function initMod8Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Diagrama animado: Molde Perro -> Objetos distintos (Lección 1)
    const moldBox = document.getElementById("m8-mold-diagram");
    if (moldBox) {
      const dogs = [
        { varName: "mi_perro", nombre: "Willie", edad: 6 },
        { varName: "tu_perro", nombre: "Lucy", edad: 3 },
        { varName: "otro_perro", nombre: "Rex", edad: 4 }
      ];
      let shown = 1;

      const renderMold = () => {
        moldBox.innerHTML = `
          <div class="demo-controls" style="justify-content:space-between;align-items:center;">
            <strong>Molde: <code>class Perro</code></strong>
            <button type="button" class="code-btn" id="m8-mold-step">Instanciar siguiente</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:10px;">
            ${dogs
              .slice(0, shown)
              .map(
                (d) => `
              <div style="border:1px solid var(--viz-pos);background:var(--code-card-bg);padding:10px;border-radius:6px;">
                <div style="font-weight:700;color:var(--viz-pos);">${escapeHtml(d.varName)} = Perro(...)</div>
                <div style="font-size:0.9em;margin-top:4px;"><code>.nombre</code> = "${escapeHtml(d.nombre)}"</div>
                <div style="font-size:0.9em;"><code>.edad</code> = ${d.edad}</div>
              </div>`
              )
              .join("")}
          </div>
        `;
        moldBox.querySelector("#m8-mold-step")?.addEventListener("click", () => {
          shown = shown >= dogs.length ? 1 : shown + 1;
          renderMold();
        });
      };
      renderMold();
    }

    // 2. Fábrica de objetos (Lección 1)
    const factoryBox = document.getElementById("m8-factory-viz");
    if (factoryBox) {
      const instances = [{ id: 1, nombre: "Willie", edad: 6, log: "Listo para recibir órdenes." }];
      let nextId = 2;

      const renderFactory = () => {
        factoryBox.innerHTML = `
          <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
            <input type="text" id="m8-fac-name" aria-label="Nombre de la mascota" placeholder="Nombre (ej. Toby)" value="Toby" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;max-width:150px;" />
            <input type="number" id="m8-fac-age" aria-label="Edad de la mascota" placeholder="Edad" value="4" min="0" max="30" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:80px;" />
            <button type="button" class="code-btn" id="m8-fac-create">+ Crear instancia</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:10px;">
            ${instances
              .map(
                (inst) => `
              <div style="border:1px solid var(--border);background:var(--code-card-bg);padding:10px;border-radius:6px;">
                <div style="font-weight:700;">Perro #${inst.id}</div>
                <div style="font-size:0.9em;">nombre: <code>"${escapeHtml(inst.nombre)}"</code> · edad: <code>${inst.edad}</code></div>
                <div class="demo-controls" style="margin-top:8px;gap:6px;">
                  <button type="button" class="code-btn" data-act="sit" data-id="${inst.id}">.sentarse()</button>
                  <button type="button" class="code-btn" data-act="roll" data-id="${inst.id}">.rodar()</button>
                </div>
                <div style="font-size:0.85em;margin-top:6px;color:var(--viz-pos);">${escapeHtml(inst.log)}</div>
              </div>`
              )
              .join("")}
          </div>
        `;
        factoryBox.querySelector("#m8-fac-create")?.addEventListener("click", () => {
          const nameVal = (factoryBox.querySelector("#m8-fac-name")?.value || "").trim() || "Firulais";
          const ageVal = parseInt(factoryBox.querySelector("#m8-fac-age")?.value || "2", 10);
          instances.push({
            id: nextId++,
            nombre: nameVal,
            edad: Number.isNaN(ageVal) ? 2 : ageVal,
            log: "Instancia creada con __init__."
          });
          renderFactory();
        });
        factoryBox.querySelectorAll("button[data-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = Number(btn.dataset.id);
            const target = instances.find((x) => x.id === id);
            if (!target) return;
            target.log =
              btn.dataset.act === "sit"
                ? `${target.nombre} ahora está sentado.`
                : `${target.nombre} ¡dio una vuelta!`;
            renderFactory();
          });
        });
      };
      renderFactory();
    }

    // 3. Coche en vivo (Lección 2)
    const carBox = document.getElementById("m8-car-live");
    if (carBox) {
      let kms = 0;
      let status = "Coche creado con cuentakilometros = 0.";
      let isErr = false;

      const renderCar = () => {
        carBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div><strong>2024 Subaru Outback</strong> · <code>cuentakilometros</code> = <strong style="color:var(--viz-pos);">${kms} km</strong></div>
          </div>
          <div class="demo-controls" style="margin-top:10px;flex-wrap:wrap;gap:8px;align-items:center;">
            <input type="number" id="m8-car-val" aria-label="Valor numérico para el coche" value="250" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:95px;" />
            <button type="button" class="code-btn" id="m8-car-direct">1. Asignación directa (=)</button>
            <button type="button" class="code-btn" id="m8-car-update">2. actualizar_cuentakilometros()</button>
            <button type="button" class="code-btn" id="m8-car-inc">3. incrementar_cuentakilometros()</button>
          </div>
          <div style="margin-top:8px;font-size:0.9em;color:${isErr ? "var(--viz-neg)" : "var(--viz-pos)"};">${escapeHtml(status)}</div>
        `;
        const getVal = () => {
          const n = parseInt(carBox.querySelector("#m8-car-val")?.value || "0", 10);
          return Number.isNaN(n) ? 0 : n;
        };
        carBox.querySelector("#m8-car-direct")?.addEventListener("click", () => {
          kms = getVal();
          isErr = false;
          status = `mi_coche.cuentakilometros = ${kms} (sin validación).`;
          renderCar();
        });
        carBox.querySelector("#m8-car-update")?.addEventListener("click", () => {
          const v = getVal();
          if (v >= kms) {
            kms = v;
            isErr = false;
            status = `Actualizado correctamente a ${kms} km.`;
          } else {
            isErr = true;
            status = `Error de validación: ¡No puedes hacer retroceder el cuentakilómetros (${v} < ${kms})!`;
          }
          renderCar();
        });
        carBox.querySelector("#m8-car-inc")?.addEventListener("click", () => {
          const v = getVal();
          if (v >= 0) {
            kms += v;
            isErr = false;
            status = `Incrementado en +${v} km -> Total: ${kms} km.`;
          } else {
            isErr = true;
            status = "Error: el incremento debe ser positivo.";
          }
          renderCar();
        });
      };
      renderCar();
    }

    // 4. Visualizador interactivo de herencia (Lección 3)
    const inhBox = document.getElementById("m8-inherit-tree");
    if (inhBox) {
      const infoMap = {
        obtener_nombre: "Heredado de Coche: CocheElectrico no lo redefinió, así que Python sube al padre.",
        llenar_tanque: "Sobrescrito en CocheElectrico: reemplaza el método del padre solo para los coches eléctricos.",
        describir_bateria: "Composición (Bateria): vive en otra clase y se accede mediante self.bateria.describir_bateria()."
      };
      let selected = "obtener_nombre";
      const renderInh = () => {
        inhBox.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;">
            <div style="border:1px solid var(--border);padding:10px;border-radius:6px;background:var(--code-card-bg);min-width:180px;">
              <strong>Padre: Coche</strong>
              <div style="margin-top:6px;"><button type="button" class="code-btn" data-m="obtener_nombre">obtener_nombre_descriptivo()</button></div>
              <div style="margin-top:6px;"><button type="button" class="code-btn" data-m="llenar_tanque">llenar_tanque() [original]</button></div>
            </div>
            <div style="align-self:center;font-weight:700;">← hereda —</div>
            <div style="border:1px solid var(--viz-add);padding:10px;border-radius:6px;background:var(--code-card-bg);min-width:210px;">
              <strong>Hija: CocheElectrico(Coche)</strong>
              <div style="margin-top:6px;"><button type="button" class="code-btn" data-m="llenar_tanque">llenar_tanque() [sobrescrito]</button></div>
              <div style="margin-top:6px;"><button type="button" class="code-btn" data-m="describir_bateria">self.bateria.describir_bateria()</button></div>
            </div>
          </div>
          <div style="margin-top:10px;padding:8px 10px;border-left:3px solid var(--viz-pos);background:var(--code-card-bg);font-size:0.92em;">
            ${escapeHtml(infoMap[selected])}
          </div>
        `;
        inhBox.querySelectorAll("button[data-m]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selected = btn.dataset.m;
            renderInh();
          });
        });
      };
      renderInh();
    }

    // 5. Juego "¿Quién responde?" (Lección 3)
    const whoBox = document.getElementById("m8-who-responds");
    if (whoBox) {
      const rounds = [
        {
          call: "mi_tesla.obtener_nombre_descriptivo()",
          ans: "padre",
          explain: "CocheElectrico no define ese método, así que responde Coche (padre)."
        },
        {
          call: "mi_tesla.llenar_tanque()",
          ans: "hija",
          explain: "CocheElectrico sobrescribió llenar_tanque(), así que responde la clase hija."
        },
        {
          call: "mi_coche_gasolina.llenar_tanque()",
          ans: "padre",
          explain: "Una instancia de Coche usa su propia versión (padre), sin verse afectada por la hija."
        }
      ];
      let idx = 0;
      let feedback = "";
      const renderWho = () => {
        const r = rounds[idx];
        whoBox.innerHTML = `
          <div><strong>Ronda ${idx + 1}/${rounds.length}:</strong> Si ejecutas <code>${escapeHtml(r.call)}</code>, ¿qué clase responde?</div>
          <div class="demo-controls" style="margin-top:8px;gap:8px;flex-wrap:wrap;">
            <button type="button" class="code-btn" data-pick="padre">Clase padre (Coche)</button>
            <button type="button" class="code-btn" data-pick="hija">Clase hija (CocheElectrico)</button>
            <button type="button" class="code-btn" id="m8-who-next">Siguiente →</button>
          </div>
          <div style="margin-top:8px;font-size:0.9em;">${escapeHtml(feedback)}</div>
        `;
        whoBox.querySelectorAll("button[data-pick]").forEach((btn) => {
          btn.addEventListener("click", () => {
            feedback = btn.dataset.pick === r.ans ? `✅ ¡Correcto! ${r.explain}` : `❌ No exactamente. ${r.explain}`;
            renderWho();
          });
        });
        whoBox.querySelector("#m8-who-next")?.addEventListener("click", () => {
          idx = (idx + 1) % rounds.length;
          feedback = "";
          renderWho();
        });
      };
      renderWho();
    }

    // 6. Mini explorador de módulos estándar (Lección 5)
    const stdBox = document.getElementById("m8-stdlib-explorer");
    if (stdBox) {
      const mods = [
        {
          name: "random",
          desc: "Números y elecciones aleatorias.",
          code: 'import random\nprint("Dado:", random.randint(1, 6))\nprint("Elegido:", random.choice(["rojo", "azul", "verde"]))'
        },
        {
          name: "math",
          desc: "Funciones matemáticas y constantes.",
          code: 'import math\nprint("Raíz de 81:", math.sqrt(81))\nprint("Pi redondeado:", round(math.pi, 4))'
        },
        {
          name: "datetime",
          desc: "Fechas y horas del calendario.",
          code: 'from datetime import date\nhoy = date.today()\nprint("Fecha de hoy:", hoy.isoformat())'
        },
        {
          name: "collections",
          desc: "Estructuras extra como OrderedDict y Counter.",
          code: 'from collections import Counter\nconteo = Counter(["python", "java", "python"])\nprint(dict(conteo))'
        },
        {
          name: "os",
          desc: "Rutas y entorno (en el navegador opera sobre un sistema virtual aislado).",
          code: 'import os\nprint("Directorio virtual:", os.getcwd())'
        },
        {
          name: "json",
          desc: "Convertir diccionarios/listas a texto JSON y viceversa.",
          code: 'import json\ndatos = {"curso": "Python", "modulo": 8}\nprint(json.dumps(datos, ensure_ascii=False))'
        }
      ];
      let active = 0;
      let output = "Pulsa '▶ Probar en Python' para ejecutar este módulo.";

      const renderStd = () => {
        const m = mods[active];
        stdBox.innerHTML = `
          <div class="demo-controls" style="flex-wrap:wrap;gap:6px;">
            ${mods
              .map(
                (mod, i) =>
                  `<button type="button" class="code-btn ${i === active ? "is-active" : ""}" data-mod-idx="${i}">${escapeHtml(mod.name)}</button>`
              )
              .join("")}
          </div>
          <p style="margin:8px 0 4px;"><strong>${escapeHtml(m.name)}:</strong> ${escapeHtml(m.desc)}</p>
          <pre style="margin:6px 0;padding:8px;background:var(--code-card-bg);border:1px solid var(--border);border-radius:6px;overflow-x:auto;"><code>${highlightPython(m.code)}</code></pre>
          <div class="demo-controls"><button type="button" class="code-btn" id="m8-std-run">▶ Probar en Python</button></div>
          <pre style="margin-top:8px;padding:8px;background:var(--code-card-bg);border:1px solid var(--border);border-radius:6px;white-space:pre-wrap;">${escapeHtml(output)}</pre>
        `;
        stdBox.querySelectorAll("button[data-mod-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            active = Number(btn.dataset.modIdx);
            output = "Pulsa '▶ Probar en Python' para ejecutar este módulo.";
            renderStd();
          });
        });
        stdBox.querySelector("#m8-std-run")?.addEventListener("click", async () => {
          output = "Ejecutando en Pyodide...";
          renderStd();
          try {
            const res = await PyBook.runPythonCode(m.code, []);
            output = res.ok ? res.stdout || "(Sin salida)" : res.error || "Error";
          } catch (err) {
            output = String(err);
          }
          renderStd();
        });
      };
      renderStd();
    }

    // 7. Mini juego PEP 8 clases (Lección 6)
    const pep8Box = document.getElementById("m8-pep8-game");
    if (pep8Box) {
      const items = [
        {
          code: 'class mi_coche:\n    def __init__(self, marca):\n        self.marca = marca',
          clean: false,
          reason: "Sucio: las clases deben usar CamelCase (MiCoche) y tener docstring."
        },
        {
          code: 'class MiCoche:\n    """Modela un coche."""\n\n    def __init__(self, marca):\n        self.marca = marca',
          clean: true,
          reason: "Limpio: CamelCase, docstring y 4 espacios de indentación."
        },
        {
          code: 'from coche import Coche\nimport random',
          clean: false,
          reason: "Sucio: los módulos de la biblioteca estándar (random) van primero, separados por una línea en blanco."
        }
      ];
      let idx = 0;
      let fb = "";
      const renderPep = () => {
        const it = items[idx];
        pep8Box.innerHTML = `
          <div><strong>Caso ${idx + 1}/${items.length}</strong></div>
          <pre style="margin:8px 0;padding:8px;background:var(--code-card-bg);border:1px solid var(--border);border-radius:6px;overflow-x:auto;"><code>${highlightPython(it.code)}</code></pre>
          <div class="demo-controls" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="code-btn" data-clean="true">✅ Código limpio</button>
            <button type="button" class="code-btn" data-clean="false">⚠️ Código sucio</button>
            <button type="button" class="code-btn" id="m8-pep-next">Siguiente →</button>
          </div>
          <div style="margin-top:8px;font-size:0.9em;">${escapeHtml(fb)}</div>
        `;
        pep8Box.querySelectorAll("button[data-clean]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const pick = btn.dataset.clean === "true";
            fb = pick === it.clean ? `✅ ¡Exacto! ${it.reason}` : `❌ ${it.reason}`;
            renderPep();
          });
        });
        pep8Box.querySelector("#m8-pep-next")?.addEventListener("click", () => {
          idx = (idx + 1) % items.length;
          fb = "";
          renderPep();
        });
      };
      renderPep();
    }

    // 8. Insignias y Cheat Sheet (Resumen del Módulo 8)
    const badgesEl = document.getElementById("m8-badges-grid");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        "m8-b1": completed.has("m8-leccion-1") || (solved.has("ej-9-1") && solved.has("ej-9-2") && solved.has("ej-9-3")),
        "m8-b2": completed.has("m8-leccion-2") || (solved.has("ej-9-4") && solved.has("ej-9-5")),
        "m8-b3": completed.has("m8-leccion-3") || (solved.has("ej-9-6") && solved.has("ej-9-7") && solved.has("ej-9-8") && solved.has("ej-9-9")),
        "m8-b4": completed.has("m8-leccion-4") || (solved.has("ej-9-10") && solved.has("ej-9-11") && solved.has("ej-9-12")),
        "m8-b5": completed.has("m8-leccion-5") || (solved.has("ej-9-13") && solved.has("ej-9-14") && solved.has("ej-9-15"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badgeId]));
      });
    }

    const printBtn = document.getElementById("m8-cheatsheet-print");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m8-cheatsheet-download");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - CLASES (MODULO 8)",
          "==================================",
          "class Perro:                       -> Nombre en CamelCase + docstring",
          "def __init__(self, nombre):        -> Constructor automatico; self primero",
          "self.kms = 0                       -> Atributo con valor por defecto",
          "obj.attr / obj.metodo()            -> Notacion de punto",
          "class Hija(Padre): super().__init__(...) -> Herencia en Python 3",
          "self.bateria = Bateria()           -> Composicion (instancia como atributo)",
          "from coche import Coche            -> Importar clases desde modulos",
          "from random import randint         -> Biblioteca estandar incluida",
          "PEP 8: 2 lineas entre clases, 1 entre metodos; imports stdlib arriba"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_clases_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 8. Atributo de clase mutable vs atributo de instancia (Lección 2)
    const cviBox = document.getElementById("m8-class-vs-inst-lab");
    if (cviBox) {
      const btnBad = document.getElementById("m8-cvi-bad");
      const btnGood = document.getElementById("m8-cvi-good");
      const btnAdd = document.getElementById("m8-cvi-add");
      const btnReset = document.getElementById("m8-cvi-reset");
      const codeEl = document.getElementById("m8-cvi-code");
      const cardsEl = document.getElementById("m8-cvi-cards");

      const trucosPool = ["sentarse", "rodar", "dar la pata", "saltar"];
      let mode = "bad";
      let t1 = [];
      let t2 = [];
      let step = 0;

      const renderCVI = () => {
        const snippet =
          mode === "bad"
            ? `class Perro:\n    trucos = []  # Compartido por todas las instancias\n\nperro1 = Perro()\nperro2 = Perro()`
            : `class Perro:\n    def __init__(self):\n        self.trucos = []  # Lista propia por instancia\n\nperro1 = Perro()\nperro2 = Perro()`;
        codeEl.innerHTML = highlightPython(snippet);

        const c1 = mode === "bad" && t1.length ? "var(--viz-del)" : "var(--viz-add)";
        const c2 = mode === "bad" && t2.length ? "var(--viz-del)" : "var(--viz-add)";
        const status2 =
          mode === "bad" && t2.length
            ? `<div style="font-size:0.8rem;color:var(--viz-del);margin-top:4px;">⚠️ Contaminado por compartir la lista de clase</div>`
            : `<div style="font-size:0.8rem;color:var(--viz-add);margin-top:4px;">✅ Aislado con su propia lista</div>`;

        cardsEl.innerHTML = `
          <div class="div-card" style="border-color:${c1};">
            <strong>perro1.trucos</strong>
            <div style="margin-top:6px;"><code>[${t1.map((x) => `'${escapeHtml(x)}'`).join(", ")}]</code></div>
          </div>
          <div class="div-card" style="border-color:${c2};">
            <strong>perro2.trucos</strong>
            <div style="margin-top:6px;"><code>[${t2.map((x) => `'${escapeHtml(x)}'`).join(", ")}]</code></div>
            ${status2}
          </div>`;
      };

      btnBad.addEventListener("click", () => {
        mode = "bad";
        t1 = [];
        t2 = [];
        step = 0;
        renderCVI();
      });
      btnGood.addEventListener("click", () => {
        mode = "good";
        t1 = [];
        t2 = [];
        step = 0;
        renderCVI();
      });
      btnAdd.addEventListener("click", () => {
        const truco = trucosPool[step % trucosPool.length];
        step += 1;
        t1.push(truco);
        if (mode === "bad") t2.push(truco);
        renderCVI();
      });
      btnReset.addEventListener("click", () => {
        t1 = [];
        t2 = [];
        step = 0;
        renderCVI();
      });

      renderCVI();
    }
  }

  function initMod9Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Diagrama interactivo de rutas (Lección 1)
    const treeBox = document.getElementById("m9-path-tree");
    if (treeBox) {
      const files = [
        { label: "constantes_pi.txt", rel: "constantes_pi.txt", abs: "/home/pyodide/constantes_pi.txt" },
        { label: "text_files/saludo.txt", rel: "text_files/saludo.txt", abs: "/home/pyodide/text_files/saludo.txt" },
        { label: "datos/numeros.json", rel: "datos/numeros.json", abs: "/home/pyodide/datos/numeros.json" }
      ];
      let sel = 0;
      const drawTree = () => {
        const f = files[sel];
        treeBox.innerHTML = `
          <div><strong>Carpeta actual:</strong> <code>/home/pyodide/</code> (donde corre <code>main.py</code>)</div>
          <div class="demo-controls" style="margin-top:8px;flex-wrap:wrap;gap:6px;">
            ${files
              .map(
                (item, i) =>
                  `<button type="button" class="code-btn ${i === sel ? "is-active" : ""}" data-path-idx="${i}">📄 ${escapeHtml(item.label)}</button>`
              )
              .join("")}
          </div>
          <div style="margin-top:10px;padding:8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-size:0.9em;">
            <div><strong>Ruta relativa:</strong> <code>"${escapeHtml(f.rel)}"</code></div>
            <div style="margin-top:4px;"><strong>Ruta absoluta:</strong> <code>"${escapeHtml(f.abs)}"</code></div>
          </div>
        `;
        treeBox.querySelectorAll("button[data-path-idx]").forEach((b) => {
          b.addEventListener("click", () => {
            sel = Number(b.dataset.pathIdx);
            drawTree();
          });
        });
      };
      drawTree();
    }

    // 2. Demo interactiva "Lector de archivos" (Lección 1)
    const readerBox = document.getElementById("m9-file-reader-viz");
    if (readerBox) {
      const lines = ["3.1415926535", "  8979323846", "  2643383279"];
      let mode = "read";
      let hl = 0;
      const drawReader = () => {
        const out =
          mode === "read"
            ? lines.join("\n")
            : mode === "for"
              ? lines[hl]
              : JSON.stringify(lines.map((l) => l + "\\n"));
        readerBox.innerHTML = `
          <div class="demo-controls" style="flex-wrap:wrap;gap:6px;">
            <button type="button" class="code-btn ${mode === "read" ? "is-active" : ""}" data-rm="read">f.read()</button>
            <button type="button" class="code-btn ${mode === "for" ? "is-active" : ""}" data-rm="for">for linea in f</button>
            <button type="button" class="code-btn ${mode === "readlines" ? "is-active" : ""}" data-rm="readlines">f.readlines()</button>
            ${mode === "for" ? `<button type="button" class="code-btn" id="m9-reader-next">Siguiente línea →</button>` : ""}
          </div>
          <div style="margin-top:8px;display:grid;gap:4px;">
            ${lines
              .map(
                (ln, i) =>
                  `<div style="padding:4px 8px;border-radius:4px;border:1px solid ${mode === "for" && i === hl ? "var(--viz-pos)" : "var(--border)"};background:var(--code-card-bg);font-family:monospace;">Línea ${i + 1}: "${escapeHtml(ln)}"</div>`
              )
              .join("")}
          </div>
          <pre style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.88em;">Salida: ${escapeHtml(out)}</pre>
        `;
        readerBox.querySelectorAll("button[data-rm]").forEach((b) => {
          b.addEventListener("click", () => {
            mode = b.dataset.rm;
            drawReader();
          });
        });
        readerBox.querySelector("#m9-reader-next")?.addEventListener("click", () => {
          hl = (hl + 1) % lines.length;
          drawReader();
        });
      };
      drawReader();
    }

    // 3. Demo interactiva "Modos de apertura" ('w' vs 'a') (Lección 2)
    const modesBox = document.getElementById("m9-modes-demo");
    if (modesBox) {
      let mode = "w";
      let status = "Elige 'w' o 'a' y pulsa Ejecutar.";
      modesBox.innerHTML = `
        <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
          <input type="text" id="m9-mode-line" aria-label="Línea de texto a escribir en el archivo" value="Nueva nota de prueba" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;min-width:190px;" />
          <button type="button" class="code-btn is-active" data-open-mode="w">Modo 'w' (sobrescribe)</button>
          <button type="button" class="code-btn" data-open-mode="a">Modo 'a' (añade)</button>
          <button type="button" class="code-btn" id="m9-mode-run">▶ Escribir en diario.txt</button>
        </div>
        <div id="m9-mode-status" style="margin-top:8px;font-size:0.9em;color:var(--viz-pos);"></div>
        <div id="m9-mode-vfs" class="vfs-panel"></div>
      `;
      const statusEl = modesBox.querySelector("#m9-mode-status");
      statusEl.textContent = status;
      if (typeof PyBook.renderVfsPanel === "function") {
        PyBook.renderVfsPanel(modesBox.querySelector("#m9-mode-vfs"));
      }
      modesBox.querySelectorAll("button[data-open-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mode = btn.dataset.openMode;
          modesBox.querySelectorAll("button[data-open-mode]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.openMode === mode);
          });
        });
      });
      modesBox.querySelector("#m9-mode-run")?.addEventListener("click", async () => {
        const txt = modesBox.querySelector("#m9-mode-line")?.value || "Línea";
        const pyCode = `with open("diario.txt", ${JSON.stringify(mode)}) as f:\n    f.write(${JSON.stringify(txt + "\n")})\nwith open("diario.txt") as f:\n    print(f.read().rstrip())`;
        statusEl.textContent = "Ejecutando...";
        const files = typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : {};
        const res = await PyBook.runPythonCode(pyCode, [], { files, syncVfs: true });
        statusEl.textContent = res.ok ? `Modo '${mode}' aplicado a diario.txt.` : res.output;
      });
    }

    // 4. Diagrama animado de flujo try / except / else (Lección 3)
    const tryBox = document.getElementById("m9-try-flow");
    if (tryBox) {
      let path = "ok";
      const drawTry = () => {
        tryBox.innerHTML = `
          <div class="demo-controls" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="code-btn ${path === "ok" ? "is-active" : ""}" data-tp="ok">Camino feliz (5 / 2)</button>
            <button type="button" class="code-btn ${path === "err" ? "is-active" : ""}" data-tp="err">Camino de error (5 / 0)</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;">
            <div style="padding:8px 10px;border:1px solid var(--viz-pos);border-radius:6px;background:var(--code-card-bg);">1. <code>try:</code> intenta dividir</div>
            <span>→</span>
            <div style="padding:8px 10px;border:1px solid ${path === "err" ? "var(--viz-neg)" : "var(--border)"};opacity:${path === "err" ? 1 : 0.45};border-radius:6px;background:var(--code-card-bg);">2. <code>except ZeroDivisionError:</code> atrapa el fallo</div>
            <div style="padding:8px 10px;border:1px solid ${path === "ok" ? "var(--viz-pos)" : "var(--border)"};opacity:${path === "ok" ? 1 : 0.45};border-radius:6px;background:var(--code-card-bg);">2. <code>else:</code> imprime el resultado</div>
          </div>
        `;
        tryBox.querySelectorAll("button[data-tp]").forEach((b) => {
          b.addEventListener("click", () => {
            path = b.dataset.tp;
            drawTry();
          });
        });
      };
      drawTry();
    }

    // 5. Juego "Atrapa la excepción" (Lección 3)
    const catchBox = document.getElementById("m9-catch-game");
    if (catchBox) {
      const rounds = [
        {
          code: 'edad = int(input("Edad: "))  # Usuario escribe "veinte"',
          ans: "ValueError",
          explain: "int() falla con ValueError cuando el texto no representa un entero."
        },
        {
          code: 'with open("fantasma.txt") as f:\n    print(f.read())',
          ans: "FileNotFoundError",
          explain: "Abrir un archivo inexistente en lectura lanza FileNotFoundError."
        },
        {
          code: 'print(10 / 0)',
          ans: "ZeroDivisionError",
          explain: "Dividir entre cero siempre lanza ZeroDivisionError."
        }
      ];
      let idx = 0;
      let fb = "";
      const drawCatch = () => {
        const r = rounds[idx];
        catchBox.innerHTML = `
          <div><strong>Caso ${idx + 1}/${rounds.length}:</strong> ¿Qué excepción ocurrirá si envuelves esto en un <code>try</code>?</div>
          <pre style="margin:8px 0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(r.code)}</code></pre>
          <div class="demo-controls" style="gap:6px;flex-wrap:wrap;">
            ${["ValueError", "FileNotFoundError", "ZeroDivisionError"]
              .map((ex) => `<button type="button" class="code-btn" data-ex="${ex}">${ex}</button>`)
              .join("")}
            <button type="button" class="code-btn" id="m9-catch-next">Siguiente →</button>
          </div>
          <div style="margin-top:8px;font-size:0.9em;">${escapeHtml(fb)}</div>
        `;
        catchBox.querySelectorAll("button[data-ex]").forEach((b) => {
          b.addEventListener("click", () => {
            fb = b.dataset.ex === r.ans ? `✅ ¡Exacto! ${r.explain}` : `❌ No: ${r.explain}`;
            drawCatch();
          });
        });
        catchBox.querySelector("#m9-catch-next")?.addEventListener("click", () => {
          idx = (idx + 1) % rounds.length;
          fb = "";
          drawCatch();
        });
      };
      drawCatch();
    }

    // 6. Demo interactiva "Mini base de datos JSON" (Lección 4)
    const jsonBox = document.getElementById("m9-json-db");
    if (jsonBox) {
      jsonBox.innerHTML = `
        <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
          <input type="text" id="m9-j-name" aria-label="Nombre para serializar en JSON" value="Ada" placeholder="Nombre" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:120px;" />
          <input type="text" id="m9-j-lang" aria-label="Lenguaje para serializar en JSON" value="Python" placeholder="Lenguaje" style="padding:5px 8px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;width:120px;" />
          <button type="button" class="code-btn" id="m9-j-dump">💾 Guardar con json.dump()</button>
          <button type="button" class="code-btn" id="m9-j-load">📂 Cargar con json.load()</button>
        </div>
        <div id="m9-j-out" style="margin-top:8px;font-size:0.9em;color:var(--viz-pos);"></div>
        <div id="m9-j-vfs" class="vfs-panel"></div>
      `;
      const outEl = jsonBox.querySelector("#m9-j-out");
      if (typeof PyBook.renderVfsPanel === "function") {
        PyBook.renderVfsPanel(jsonBox.querySelector("#m9-j-vfs"));
      }
      jsonBox.querySelector("#m9-j-dump")?.addEventListener("click", async () => {
        const nombre = jsonBox.querySelector("#m9-j-name")?.value || "Ada";
        const lenguaje = jsonBox.querySelector("#m9-j-lang")?.value || "Python";
        const code = `import json\ndatos = {"nombre": ${JSON.stringify(nombre)}, "lenguaje": ${JSON.stringify(lenguaje)}}\nwith open("perfil.json", "w") as f:\n    json.dump(datos, f)\nprint("Guardado:", datos)`;
        const files = typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : {};
        const res = await PyBook.runPythonCode(code, [], { files, syncVfs: true });
        outEl.textContent = res.ok ? res.output : res.output;
      });
      jsonBox.querySelector("#m9-j-load")?.addEventListener("click", async () => {
        const code = `import json\ntry:\n    with open("perfil.json") as f:\n        print("Cargado desde JSON:", json.load(f))\nexcept FileNotFoundError:\n    print("Aún no existe perfil.json. Pulsa Guardar primero.")`;
        const files = typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : {};
        const res = await PyBook.runPythonCode(code, [], { files, syncVfs: true });
        outEl.textContent = res.ok ? res.output : res.output;
      });
    }

    // 7. Insignias y Cheat Sheet (Resumen del Módulo 9)
    const badgesEl = document.getElementById("m9-badges-grid");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const usedSol = typeof PyBook.getUsedSolutionSet === "function" ? PyBook.getUsedSolutionSet() : new Set();
      const noSolBlock = ["ej-10-6", "ej-10-7", "ej-10-8", "ej-10-9", "ej-10-10"].every(
        (id) => solved.has(id) && !usedSol.has(id)
      );
      const unlocked = {
        "m9-b1": completed.has("m9-leccion-1") || (solved.has("ej-10-1") && solved.has("ej-10-2")),
        "m9-b2": completed.has("m9-leccion-2") || (solved.has("ej-10-3") && solved.has("ej-10-4") && solved.has("ej-10-5")),
        "m9-b3": completed.has("m9-leccion-3") || (solved.has("ej-10-6") && solved.has("ej-10-7") && solved.has("ej-10-8") && solved.has("ej-10-9") && solved.has("ej-10-10")),
        "m9-b4": completed.has("m9-leccion-4") || (solved.has("ej-10-11") && solved.has("ej-10-12") && solved.has("ej-10-13")),
        "m9-b5": noSolBlock
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badgeId]));
      });
    }

    const printBtn = document.getElementById("m9-cheatsheet-print");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m9-cheatsheet-download");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - ARCHIVOS Y EXCEPCIONES (MODULO 9)",
          "==================================================",
          'with open("a.txt") as f: txt = f.read().rstrip()',
          "for linea in f: print(linea.rstrip())",
          "lineas = f.readlines()",
          "Modos: 'r' lectura, 'w' sobrescribe, 'a' anade, 'r+' lectura/escritura",
          "try: ... except FileNotFoundError: ... else: ...",
          "except Error: pass   -> Fallar en silencio",
          "len(texto.split())   -> Contar palabras aproximadas",
          "json.dump(datos, f) / json.load(f)"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_archivos_excepciones_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 7. Simulador de modos "r", "w", "a", "x" sobre notas.txt (Lección 2)
    const fmlBox = document.getElementById("m9-file-modes-lab");
    if (fmlBox) {
      const codeEl = document.getElementById("m9-fml-code");
      const contentEl = document.getElementById("m9-fml-content");
      const msgEl = document.getElementById("m9-fml-msg");
      const resetBtn = document.getElementById("m9-fml-reset");

      let lines = ["Línea 1"];
      let count = 1;

      const renderFML = (mode, statusHtml, borderCol) => {
        if (mode) {
          const expr =
            mode === "r"
              ? `with open("notas.txt", "r") as f:\n    print(f.read())`
              : `with open("notas.txt", "${mode}") as f:\n    f.write("Línea ${count}\\n")`;
          codeEl.innerHTML = highlightPython(expr);
        } else {
          codeEl.innerHTML = highlightPython(`# Estado inicial de notas.txt`);
        }
        contentEl.style.borderLeft = borderCol ? `3px solid ${borderCol}` : "";
        contentEl.textContent = `notas.txt:\n${lines.join("\n")}`;
        msgEl.innerHTML = statusHtml;
      };

      fmlBox.querySelectorAll("[data-fmode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.fmode;
          if (m === "r") {
            renderFML("r", `<span style="color:var(--viz-copy);font-weight:600;">📖 Lectura ("r"): leyó ${lines.length} línea(s) sin alterar el archivo.</span>`, "var(--viz-copy)");
          } else if (m === "w") {
            count += 1;
            lines = [`Línea ${count} (sobrescrita)`];
            renderFML("w", `<span style="color:var(--viz-del);font-weight:600;">🔥 Escritura ("w"): borró todo el contenido previo y escribió desde cero.</span>`, "var(--viz-del)");
          } else if (m === "a") {
            count += 1;
            lines.push(`Línea ${count}`);
            renderFML("a", `<span style="color:var(--viz-add);font-weight:600;">➕ Añadir ("a"): agregó la nueva línea al final conservando las anteriores.</span>`, "var(--viz-add)");
          } else if (m === "x") {
            renderFML("x", `<span style="color:var(--viz-mod);font-weight:600;">🛡️ Exclusivo ("x"): FileExistsError: [Errno 17] File exists: 'notas.txt'</span>`, "var(--viz-mod)");
          }
        });
      });

      resetBtn.addEventListener("click", () => {
        lines = ["Línea 1"];
        count = 1;
        renderFML(null, "Elige un modo para simular su efecto sobre notas.txt.", "");
      });

      renderFML(null, "Elige un modo para simular su efecto sobre notas.txt.", "");
    }
  }

  function initMod10Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Semáforo de pruebas (Lección 1)
    const tlBox = document.getElementById("m10-traffic-light");
    if (tlBox) {
      tlBox.innerHTML = `
        <div style="margin-bottom:6px;"><strong>Edita la función y ejecuta las 2 pruebas:</strong></div>
        <textarea id="m10-tl-code" aria-label="Editor de código de prueba unitaria" spellcheck="false" style="width:100%;min-height:92px;padding:8px;font-family:monospace;border:1px solid var(--border);border-radius:6px;background:var(--bg);color:var(--fg);">def obtener_nombre_formateado(nombre, apellido, segundo_nombre=""):
    if segundo_nombre:
        return f"{nombre} {segundo_nombre} {apellido}".title()
    return f"{nombre} {apellido}".title()</textarea>
        <div class="demo-controls" style="margin-top:8px;gap:8px;flex-wrap:wrap;">
          <button type="button" class="code-btn" id="m10-tl-run">▶ Ejecutar pruebas</button>
          <button type="button" class="code-btn" id="m10-tl-break">Simular fallo (quitar default)</button>
        </div>
        <div id="m10-tl-panel" class="unittest-panel hidden"></div>
        <pre id="m10-tl-raw" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.84em;white-space:pre-wrap;"></pre>
      `;
      const codeEl = tlBox.querySelector("#m10-tl-code");
      const panelEl = tlBox.querySelector("#m10-tl-panel");
      const rawEl = tlBox.querySelector("#m10-tl-raw");
      const runTraffic = async () => {
        rawEl.textContent = "Ejecutando unittest...";
        const testSuite = `${codeEl.value}\n\nimport unittest\nclass T(unittest.TestCase):\n    def test_dos_nombres(self):\n        self.assertEqual(obtener_nombre_formateado("janis", "joplin"), "Janis Joplin")\n    def test_tres_nombres(self):\n        self.assertEqual(obtener_nombre_formateado("wolfgang", "mozart", "amadeus"), "Wolfgang Amadeus Mozart")\nunittest.main(argv=[""], exit=False)\n`;
        const res = await PyBook.runPythonCode(testSuite, []);
        const out = res.rawOutput || res.output || "";
        rawEl.textContent = out;
        if (typeof PyBook.renderUnittestPanel === "function") {
          PyBook.renderUnittestPanel(panelEl, out);
        }
      };
      tlBox.querySelector("#m10-tl-run")?.addEventListener("click", runTraffic);
      tlBox.querySelector("#m10-tl-break")?.addEventListener("click", () => {
        codeEl.value = `def obtener_nombre_formateado(nombre, apellido, segundo_nombre):\n    return f"{nombre} {segundo_nombre} {apellido}".title()`;
        runTraffic();
      });
    }

    // 2. Juego "¿Pasa, falla (F) o da error (E)?" (Lección 1)
    const pfBox = document.getElementById("m10-pass-fail-game");
    if (pfBox) {
      const rounds = [
        {
          code: 'def doble(x):\n    return x * 2\n\n# Test:\nself.assertEqual(doble(4), 8)',
          ans: "PASA",
          explain: "doble(4) devuelve 8, igual al esperado."
        },
        {
          code: 'def doble(x):\n    return x + 2\n\n# Test:\nself.assertEqual(doble(4), 8)',
          ans: "F",
          explain: "doble(4) devuelve 6 != 8: la aserción falla con F."
        },
        {
          code: 'def doble(x, y):\n    return x * 2\n\n# Test:\nself.assertEqual(doble(4), 8)',
          ans: "E",
          explain: "Falta el argumento y -> TypeError antes de evaluar assertEqual -> E."
        }
      ];
      let idx = 0;
      let fb = "";
      const drawPf = () => {
        const r = rounds[idx];
        pfBox.innerHTML = `
          <div><strong>Caso ${idx + 1}/${rounds.length}:</strong></div>
          <pre style="margin:8px 0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(r.code)}</code></pre>
          <div class="demo-controls" style="gap:6px;flex-wrap:wrap;">
            <button type="button" class="code-btn" data-pf="PASA">✅ Pasa (.)</button>
            <button type="button" class="code-btn" data-pf="F">❌ Falla (F)</button>
            <button type="button" class="code-btn" data-pf="E">💥 Error (E)</button>
            <button type="button" class="code-btn" id="m10-pf-next">Siguiente →</button>
          </div>
          <div style="margin-top:8px;font-size:0.9em;">${escapeHtml(fb)}</div>
        `;
        pfBox.querySelectorAll("button[data-pf]").forEach((b) => {
          b.addEventListener("click", () => {
            fb = b.dataset.pf === r.ans ? `✅ ¡Correcto! ${r.explain}` : `❌ No exactamente. ${r.explain}`;
            drawPf();
          });
        });
        pfBox.querySelector("#m10-pf-next")?.addEventListener("click", () => {
          idx = (idx + 1) % rounds.length;
          fb = "";
          drawPf();
        });
      };
      drawPf();
    }

    // 3. Diagrama interactivo ciclo de vida setUp() (Lección 2)
    const lcBox = document.getElementById("m10-setup-lifecycle");
    if (lcBox) {
      const steps = [
        "1. setUp() crea self.mi_encuesta (lista vacía) para el primer test.",
        "2. Se ejecuta test_almacenar_una_respuesta() -> agrega 'Inglés' -> OK (.)",
        "3. Limpieza: Python descarta la instancia anterior (los tests son independientes).",
        "4. setUp() vuelve a ejecutarse y crea una NUEVA self.mi_encuesta vacía.",
        "5. Se ejecuta test_almacenar_tres_respuestas() -> prueba los 3 idiomas -> OK (.)"
      ];
      let cur = 0;
      const drawLc = () => {
        lcBox.innerHTML = `
          <div style="display:grid;gap:6px;">
            ${steps
              .map(
                (s, i) =>
                  `<div style="padding:7px 10px;border-radius:6px;border:1px solid ${i === cur ? "var(--viz-pos)" : "var(--border)"};background:var(--code-card-bg);opacity:${i <= cur ? 1 : 0.5};">${escapeHtml(s)}</div>`
              )
              .join("")}
          </div>
          <div class="demo-controls" style="margin-top:8px;">
            <button type="button" class="code-btn" id="m10-lc-next">Siguiente paso →</button>
          </div>
        `;
        lcBox.querySelector("#m10-lc-next")?.addEventListener("click", () => {
          cur = (cur + 1) % steps.length;
          drawLc();
        });
      };
      drawLc();
    }

    // 4. Mini ejemplo interactivo de TDD (Lección 3)
    const tddBox = document.getElementById("m10-tdd-demo");
    if (tddBox) {
      const phases = [
        {
          title: "Paso 1 (Rojo): Escribimos primero la prueba antes de implementar la función.",
          code: 'def es_par(n):\n    pass\n\nimport unittest\nclass TestPar(unittest.TestCase):\n    def test_cuatro_es_par(self):\n        self.assertTrue(es_par(4))\nunittest.main(argv=[""], exit=False)'
        },
        {
          title: "Paso 2 (Verde): Escribimos el código mínimo para que la prueba pase.",
          code: 'def es_par(n):\n    return n % 2 == 0\n\nimport unittest\nclass TestPar(unittest.TestCase):\n    def test_cuatro_es_par(self):\n        self.assertTrue(es_par(4))\nunittest.main(argv=[""], exit=False)'
        },
        {
          title: "Paso 3 (Refactorizar / Ampliar): Añadimos un caso límite (0 y negativos) y verificamos verde.",
          code: 'def es_par(n):\n    """Devuelve True si n es divisible entre 2."""\n    return n % 2 == 0\n\nimport unittest\nclass TestPar(unittest.TestCase):\n    def test_cuatro_es_par(self):\n        self.assertTrue(es_par(4))\n    def test_cero_y_negativo(self):\n        self.assertTrue(es_par(0))\n        self.assertFalse(es_par(-3))\nunittest.main(argv=[""], exit=False)'
        }
      ];
      let step = 0;
      const drawTdd = () => {
        const ph = phases[step];
        tddBox.innerHTML = `
          <div><strong>${escapeHtml(ph.title)}</strong></div>
          <div class="demo-controls" style="margin-top:8px;gap:6px;flex-wrap:wrap;">
            ${phases
              .map(
                (_, i) =>
                  `<button type="button" class="code-btn ${i === step ? "is-active" : ""}" data-tdd-step="${i}">Paso ${i + 1}</button>`
              )
              .join("")}
            <button type="button" class="code-btn" id="m10-tdd-run">▶ Ejecutar paso</button>
          </div>
          <pre style="margin:8px 0;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);overflow-x:auto;"><code>${highlightPython(ph.code)}</code></pre>
          <div id="m10-tdd-panel" class="unittest-panel hidden"></div>
          <pre id="m10-tdd-out" style="margin-top:6px;font-size:0.84em;white-space:pre-wrap;"></pre>
        `;
        tddBox.querySelectorAll("button[data-tdd-step]").forEach((b) => {
          b.addEventListener("click", () => {
            step = Number(b.dataset.tddStep);
            drawTdd();
          });
        });
        tddBox.querySelector("#m10-tdd-run")?.addEventListener("click", async () => {
          const outEl = tddBox.querySelector("#m10-tdd-out");
          const panelEl = tddBox.querySelector("#m10-tdd-panel");
          outEl.textContent = "Ejecutando...";
          const res = await PyBook.runPythonCode(ph.code, []);
          const txt = res.rawOutput || res.output || "";
          outEl.textContent = txt;
          if (typeof PyBook.renderUnittestPanel === "function") {
            PyBook.renderUnittestPanel(panelEl, txt);
          }
          if (step === 2 && /\bOK\b/.test(txt) && !/\bFAILED\b/.test(txt)) {
            PyBook.storage.set("pybook_m10_tdd_v1", "1");
          }
        });
      };
      drawTdd();
    }

    // 5. Insignias y Cheat Sheet (Resumen del Módulo 10)
    const badgesEl = document.getElementById("m10-badges-grid");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const tddRaw = PyBook.storage.get("pybook_m10_tdd_v1", "");
      const tddDone = tddRaw === "1" || tddRaw === 1 || tddRaw === true;
      const allExDone = solved.has("ej-11-1") && solved.has("ej-11-2") && solved.has("ej-11-3");
      const unlocked = {
        "m10-b1": completed.has("m10-leccion-1") || (solved.has("ej-11-1") && solved.has("ej-11-2")),
        "m10-b2": completed.has("m10-leccion-2") || solved.has("ej-11-3"),
        "m10-b3": allExDone,
        "m10-b4": tddDone || completed.has("m10-leccion-3")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badgeId]));
      });
    }

    const printBtn = document.getElementById("m10-cheatsheet-print");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const dlBtn = document.getElementById("m10-cheatsheet-download");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - PROBAR TU CODIGO (MODULO 10)",
          "=============================================",
          "import unittest",
          "class MiTest(unittest.TestCase):",
          "    def setUp(self): ...           # Corre antes de cada test_*",
          "    def test_caso(self):",
          "        self.assertEqual(a, b)",
          "        self.assertIn(item, lista)",
          'unittest.main(argv=[""], exit=False)',
          "F = fallo de asercion | E = excepcion | . = prueba pasada",
          "Regla: arregla el codigo, no la prueba."
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_unittest_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    // 7. Simulador del ciclo TDD: Rojo -> Verde -> Refactor (Lección 3)
    const tddCycle = document.getElementById("m10-tdd-cycle");
    if (tddCycle) {
      const btnRed = document.getElementById("m10-tdd-red");
      const btnGreen = document.getElementById("m10-tdd-green");
      const btnRef = document.getElementById("m10-tdd-ref");
      const codeEl = document.getElementById("m10-tdd-code");
      const statusEl = document.getElementById("m10-tdd-status");

      const phases = {
        red: {
          color: "var(--viz-del)",
          code: `# 1. ROJO: el test ya existe pero falta validar negativos\ndef descuento(p, pct):\n    return p * (1 - pct / 100)\n\n# assert descuento(-50, 10) == 0  --> FAIL (-45.0 != 0)`,
          msg: "🔴 Fase Roja: el test falla como esperábamos antes de escribir la validación."
        },
        green: {
          color: "var(--viz-add)",
          code: `# 2. VERDE: implementación mínima para pasar el test\ndef descuento(p, pct):\n    if p < 0:\n        return 0\n    return p * (1 - pct / 100)\n\n# Ran 2 tests -> OK`,
          msg: "🟢 Fase Verde: el test pasa con el código mínimo necesario."
        },
        refactor: {
          color: "var(--viz-copy)",
          code: `# 3. REFACTOR: limpiamos nombres, bordes y redondeo\ndef descuento(precio, porcentaje):\n    if precio < 0 or not (0 <= porcentaje <= 100):\n        return 0.0\n    return round(precio * (1 - porcentaje / 100), 2)\n\n# Ran 2 tests -> OK (todo sigue en verde)`,
          msg: "🔵 Fase Refactor: mejoramos el diseño interno manteniendo las pruebas en verde."
        }
      };

      const setPhase = (key) => {
        const p = phases[key];
        codeEl.style.borderLeft = `3px solid ${p.color}`;
        codeEl.innerHTML = highlightPython(p.code);
        statusEl.innerHTML = `<span style="color:${p.color};font-weight:600;">${escapeHtml(p.msg)}</span>`;
      };

      btnRed.addEventListener("click", () => setPhase("red"));
      btnGreen.addEventListener("click", () => setPhase("green"));
      btnRef.addEventListener("click", () => setPhase("refactor"));
      setPhase("red");
    }
  }

  function setupCheatAndPrint(dlId, printId, filename, lines) {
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
        codeEl.innerHTML = highlightPython(p.expr);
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

  function initMod14Widgets() {
    const { escapeHtml, highlightPython, getCompletedSet, getSolvedSet } = PyBook;
    // 1. Flujo try / except / else / finally (Lección 1)
    const finBox = document.getElementById("m14-finally-flow");
    if (finBox) {
      let err = false;
      const draw = () => {
        finBox.innerHTML = `
          <div class="demo-controls" style="gap:6px;">
            <button type="button" class="code-btn ${!err ? "is-active" : ""}" data-ff="ok">Sin error</button>
            <button type="button" class="code-btn ${err ? "is-active" : ""}" data-ff="err">Con excepción</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            <span style="padding:6px 8px;border:1px solid var(--viz-pos);border-radius:4px;">try</span>
            <span style="padding:6px 8px;border:1px solid ${err ? "var(--viz-neg)" : "var(--border)"};opacity:${err ? 1 : 0.45};border-radius:4px;">except</span>
            <span style="padding:6px 8px;border:1px solid ${!err ? "var(--viz-pos)" : "var(--border)"};opacity:${!err ? 1 : 0.45};border-radius:4px;">else</span>
            <span style="padding:6px 8px;border:1px solid var(--viz-pos);border-radius:4px;font-weight:700;">finally (SIEMPRE)</span>
          </div>
        `;
        finBox.querySelectorAll("button[data-ff]").forEach((b) => {
          b.addEventListener("click", () => {
            err = b.dataset.ff === "err";
            draw();
          });
        });
      };
      draw();
    }

    const badgesEl = document.getElementById("m14-badges-grid");
    if (badgesEl) {
      const c = getCompletedSet(), s = getSolvedSet();
      const un = {
        "m14-b1": c.has("m14-leccion-1") || (s.has("ej-e14-1") && s.has("ej-e14-2")),
        "m14-b2": c.has("m14-leccion-2") || (s.has("ej-e14-3") && s.has("ej-e14-4")),
        "m14-b3": c.has("m14-leccion-3") || s.has("ej-e14-5"),
        "m14-b4": c.has("m14-leccion-4") || (s.has("ej-e14-6") && s.has("ej-e14-7"))
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheatAndPrint("m14-cheatsheet-download", "m14-cheatsheet-print", "python_errores_datos_cheat_sheet.txt", [
      "HOJA DE TRUCOS - ERRORES, RECURSOS Y DATOS (MODULO 14)",
      "raise MiError('msg') | try / except / else / finally",
      "__enter__/__exit__ | @contextmanager | contextlib.suppress",
      "logging.basicConfig(level=logging.INFO) | logger.exception()",
      "pathlib.Path | csv.DictReader | json.dumps(..., indent=2) | datetime"
    ]);
  }

  function initQuiz() {
    document.querySelectorAll(".quiz-container").forEach((quizEl) => {
      const submitBtn = quizEl.querySelector(".quiz-submit-btn");
      const resultEl = quizEl.querySelector(".quiz-result");
      if (!submitBtn || !resultEl) return;

      if (!resultEl.hasAttribute("role")) resultEl.setAttribute("role", "status");
      if (!resultEl.hasAttribute("aria-live")) resultEl.setAttribute("aria-live", "polite");

      quizEl.querySelectorAll(".quiz-question").forEach((qEl) => {
        const fb = qEl.querySelector(".quiz-feedback");
        if (fb) {
          if (!fb.hasAttribute("role")) fb.setAttribute("role", "status");
          if (!fb.hasAttribute("aria-live")) fb.setAttribute("aria-live", "polite");
        }
        if (qEl.tagName !== "FIELDSET") {
          const fs = document.createElement("fieldset");
          for (const attr of Array.from(qEl.attributes)) {
            fs.setAttribute(attr.name, attr.value);
          }
          const promptEl = qEl.querySelector(".quiz-prompt, .quiz-question-title, p");
          if (promptEl && promptEl.tagName !== "LEGEND") {
            const legend = document.createElement("legend");
            for (const attr of Array.from(promptEl.attributes)) {
              legend.setAttribute(attr.name, attr.value);
            }
            while (promptEl.firstChild) legend.appendChild(promptEl.firstChild);
            promptEl.replaceWith(legend);
          }
          while (qEl.firstChild) fs.appendChild(qEl.firstChild);
          qEl.replaceWith(fs);
        }
      });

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

          const feedbackEl = qEl.querySelector(".quiz-feedback");
          const selectedOpt = selected?.closest(".quiz-option");
          const optFeedback = selectedOpt?.dataset.feedback || selected?.dataset.feedback || "";

          if (selected && selected.value === expected) {
            score += 1;
            qEl.classList.add("is-correct");
            if (feedbackEl) {
              feedbackEl.textContent = optFeedback || "¡Correcto!";
              feedbackEl.className = "quiz-feedback is-correct";
            }
          } else {
            qEl.classList.add("is-wrong");
            const correctInput = qEl.querySelector(`input[type='radio'][value='${expected}']`);
            const correctLabel = correctInput?.closest(".quiz-option");
            if (correctLabel) {
              correctLabel.classList.add("is-correct-answer");
            }
            if (feedbackEl) {
              feedbackEl.textContent = selected
                ? (optFeedback || "Respuesta incorrecta. Revisa la opción resaltada.")
                : "Selecciona una opción antes de comprobar.";
              feedbackEl.className = "quiz-feedback is-wrong";
            }
          }
        });

        if (quizEl.dataset.diagnostic === "true") {
          resultEl.textContent = `Respuestas acertadas: ${score} de ${questions.length} (sin nota)`;
          const recEl = quizEl.querySelector(".quiz-diagnostic-rec");
          if (recEl) {
            const missedMap = new Map();
            questions.forEach((qEl) => {
              const exp = qEl.dataset.answer;
              const sel = qEl.querySelector("input[type='radio']:checked");
              if (!sel || sel.value !== exp) {
                const lid = qEl.dataset.lesson;
                if (lid && !missedMap.has(lid)) {
                  missedMap.set(lid, qEl.dataset.lessonTitle || lid);
                }
              }
            });
            let rangeMsg = "";
            if (score <= 3) {
              rangeMsg = 'Te conviene recorrer con calma el <a href="#m0-leccion-1">Módulo 0 desde el inicio</a> antes de pasar al Módulo 1.';
            } else if (score <= 6) {
              rangeMsg = 'Vas por buen camino; repasa los temas marcados y luego continúa con el <a href="#m1-leccion-1">Módulo 1</a>.';
            } else {
              rangeMsg = '¡Tienes las bases listas! Puedes avanzar directamente a <a href="#m1-leccion-1">Módulo 1 · Lección 1</a>.';
            }
            if (missedMap.size > 0) {
              const links = [...missedMap.entries()]
                .map(([lid, title]) => `<li><a href="#${lid}">${title}</a></li>`)
                .join("");
              recEl.innerHTML = `<strong>Lecciones recomendadas para repasar según tus respuestas:</strong><ul>${links}</ul><p>${rangeMsg}</p>`;
            } else {
              recEl.innerHTML = `<strong>Recomendación:</strong> ${rangeMsg}`;
            }
            recEl.classList.remove("hidden");
          }
        } else {
          resultEl.textContent = `Puntuación: ${score} / ${questions.length}`;
        }

        const firstWrong = quizEl.querySelector(".quiz-question.is-wrong");
        if (firstWrong) {
          const targetRadio =
            firstWrong.querySelector("input[type='radio']:checked") ||
            firstWrong.querySelector("input[type='radio']");
          if (targetRadio) targetRadio.focus({ preventScroll: false });
        }
      });
    });
  }

  PyBook.clearWidgetTimers = clearWidgetTimers;

  function initMod0Widgets() {
    const root = document.getElementById("m0-algo-sorter");
    if (!root) return;
    const listEl = document.getElementById("m0-algo-list");
    const statusEl = document.getElementById("m0-algo-status");
    const checkBtn = document.getElementById("m0-algo-check");
    const resetBtn = document.getElementById("m0-algo-reset");
    if (!listEl || !statusEl || !checkBtn || !resetBtn) return;

    const CORRECT_ORDER = [
      { id: 1, text: "Llenar el hervidor con agua potable y encenderlo." },
      { id: 2, text: "Colocar una bolsita de té dentro de la taza." },
      { id: 3, text: "Esperar a que el agua hierva antes de verterla." },
      { id: 4, text: "Verter el agua caliente en la taza y reposar 3 minutos." },
      { id: 5, text: "Retirar la bolsita y servir la taza en la mesa." }
    ];
    let current = [
      CORRECT_ORDER[3],
      CORRECT_ORDER[0],
      CORRECT_ORDER[4],
      CORRECT_ORDER[1],
      CORRECT_ORDER[2]
    ];

    function render(focusIdx = null) {
      listEl.innerHTML = current
        .map(
          (step, idx) => `
        <li class="algo-step-row" data-step-id="${step.id}">
          <span class="algo-step-num">${idx + 1}.</span>
          <span class="algo-step-text">${step.text}</span>
          <span class="algo-step-controls">
            <button type="button" class="code-btn algo-move-btn" data-dir="-1" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="Subir paso ${idx + 1}">↑</button>
            <button type="button" class="code-btn algo-move-btn" data-dir="1" data-idx="${idx}" ${idx === current.length - 1 ? "disabled" : ""} aria-label="Bajar paso ${idx + 1}">↓</button>
          </span>
        </li>`
        )
        .join("");

      listEl.querySelectorAll(".algo-move-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          const dir = Number(btn.dataset.dir);
          const j = i + dir;
          if (j < 0 || j >= current.length) return;
          const tmp = current[i];
          current[i] = current[j];
          current[j] = tmp;
          statusEl.textContent = `Moviste el paso a la posición ${j + 1}.`;
          render(j);
        });
      });

      if (focusIdx !== null) {
        const targetBtn = listEl.querySelector(`.algo-move-btn[data-idx="${focusIdx}"]:not([disabled])`);
        if (targetBtn) targetBtn.focus();
      }
    }

    checkBtn.addEventListener("click", () => {
      const logic = PyBook.AlgoSorterLogic;
      const res = logic
        ? logic.validateOrder(current.map((s) => s.id))
        : { ok: current.every((s, idx) => s.id === idx + 1), message: "Orden comprobado." };
      statusEl.textContent = res.message;
      statusEl.className = res.ok ? "flow-status is-ok" : "flow-status is-bad";
    });

    resetBtn.addEventListener("click", () => {
      current = [
        CORRECT_ORDER[3],
        CORRECT_ORDER[0],
        CORRECT_ORDER[4],
        CORRECT_ORDER[1],
        CORRECT_ORDER[2]
      ];
      statusEl.textContent = "Pasos desordenados de nuevo. Ordénalos con los botones ↑ y ↓.";
      statusEl.className = "flow-status";
      render();
    });

    render();
  }

  PyBook.initMod0Widgets = initMod0Widgets;
  PyBook.initMod1FlowWidget = initMod1FlowWidget;
  PyBook.initMod1VarsWidget = initMod1VarsWidget;
  PyBook.initMod1StringLab = initMod1StringLab;
  PyBook.initMod1DivLab = initMod1DivLab;
  PyBook.initMod1IeeeLab = initMod1IeeeLab;
  PyBook.initMod1CommentsToggle = initMod1CommentsToggle;
  PyBook.initMod2Widgets = initMod2Widgets;
  PyBook.initMod2SortStepper = initMod2SortStepper;
  PyBook.initMod3Widgets = initMod3Widgets;
  PyBook.initMod4Widgets = initMod4Widgets;
  PyBook.initMod5Widgets = initMod5Widgets;
  PyBook.initMod6Widgets = initMod6Widgets;
  PyBook.initMod7Widgets = initMod7Widgets;
  PyBook.initMod8Widgets = initMod8Widgets;
  PyBook.initMod9Widgets = initMod9Widgets;
  PyBook.initMod10Widgets = initMod10Widgets;
  PyBook.initMod11Widgets = initMod11Widgets;
  PyBook.initMod12Widgets = initMod12Widgets;
  PyBook.initMod13Widgets = initMod13Widgets;
  PyBook.initMod14Widgets = initMod14Widgets;
  PyBook.initQuiz = initQuiz;

  function enhanceWidgetAccessibility(root) {
    const scope = root || document;
    scope.querySelectorAll(
      ".flow-status, .demo-status, .demo-readout, .quiz-result, .quiz-feedback, [id$='-status'], [id$='-fb'], [id$='-out'], [id$='-readout'], [id$='-feedback']"
    ).forEach((el) => {
      if (!el.hasAttribute("aria-live")) {
        el.setAttribute("aria-live", "polite");
      }
      if (!el.hasAttribute("role") && el.tagName !== "OUTPUT" && el.tagName !== "PRE") {
        el.setAttribute("role", "status");
      }
    });
    scope.querySelectorAll("pre.demo-code, .code-block pre").forEach((pre) => {
      if (!pre.hasAttribute("tabindex")) pre.setAttribute("tabindex", "0");
      if (!pre.hasAttribute("aria-label")) pre.setAttribute("aria-label", "Bloque de código desplazable");
    });
  }
  PyBook.enhanceWidgetAccessibility = enhanceWidgetAccessibility;
})();
