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


  const mountAll = () => {
    initMod7Widgets();
  };
  PyBook.initMod7Widgets = initMod7Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod7", mountAll);
  }
})();
