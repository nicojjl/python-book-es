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


  const mountAll = () => {
    initMod8Widgets();
  };
  PyBook.initMod8Widgets = initMod8Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod8", mountAll);
  }
})();
