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
          codeEl.innerHTML = html.python(expr);
        } else {
          codeEl.innerHTML = html.python(`# Estado inicial de notas.txt`);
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


  const mountAll = () => {
    initMod9Widgets();
  };
  PyBook.initMod9Widgets = initMod9Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod9", mountAll);
  }
})();
