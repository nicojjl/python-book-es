(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const { html } = PyBook;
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
        codeEl.innerHTML = html.python(p.code);
        statusEl.innerHTML = `<span style="color:${p.color};font-weight:600;">${escapeHtml(p.msg)}</span>`;
      };

      btnRed.addEventListener("click", () => setPhase("red"));
      btnGreen.addEventListener("click", () => setPhase("green"));
      btnRef.addEventListener("click", () => setPhase("refactor"));
      setPhase("red");
    }
  }


  const mountAll = () => {
    initMod10Widgets();
  };
  PyBook.initMod10Widgets = initMod10Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod10", mountAll);
  }
})();
