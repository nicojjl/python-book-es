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
      codeEl.innerHTML = html.python(code);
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

      charsEl.innerHTML = len ? html`${[...txt]
            .map((ch, i) => {
              const sliced = pickedIndices.has(i);
              const glyph = ch === " " ? "␣" : ch;
              return html`
              <div class="char-cell ${sliced ? "is-sliced" : ""}">
                <div class="list-cell-idx">[${i}]</div>
                <div class="char-cell-glyph">${glyph}</div>
                <div class="list-cell-neg">[${i - len}]</div>
              </div>`;
            })}` : html`<div class="demo-code-line">"" (cadena vacía)</div>`;

      const sliceExpr = step === 1 ? `[${s}:${e}]` : step === -1 ? `[::-1]` : `[${s}:${e}:${step}]`;
      codeEl.innerHTML = html.python(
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

      const unit = html`<span class="div-unit"></span>`;
      const groups = Array.from({ length: q }, () =>
        html`<div class="div-group-box" title="Grupo completo de ${b}">${Array(b).fill(unit)}</div>`);
      if (r > 0) {
        groups.push(html`<div class="div-rem-box" title="Resto sobrante: ${r}">${Array(r).fill(unit)}</div>`);
      }
      groupsEl.innerHTML = html`${groups}`;

      cardsEl.innerHTML = html`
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


  const mountAll = () => {
    initMod1FlowWidget();
    initMod1VarsWidget();
    initMod1StringLab();
    initMod1DivLab();
    initMod1IeeeLab();
    initMod1CommentsToggle();
  };
  PyBook.initMod1FlowWidget = initMod1FlowWidget;
  PyBook.initMod1VarsWidget = initMod1VarsWidget;
  PyBook.initMod1StringLab = initMod1StringLab;
  PyBook.initMod1DivLab = initMod1DivLab;
  PyBook.initMod1IeeeLab = initMod1IeeeLab;
  PyBook.initMod1CommentsToggle = initMod1CommentsToggle;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod1", mountAll);
  }
})();
