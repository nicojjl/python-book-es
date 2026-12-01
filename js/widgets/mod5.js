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


  const mountAll = () => {
    initMod5Widgets();
  };
  PyBook.initMod5Widgets = initMod5Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod5", mountAll);
  }
})();
