(function () {
  "use strict";

  const root = typeof window !== "undefined" ? window : globalThis;
  const PyBook = (root.PyBook = root.PyBook || {});

  const EXEC_TIMEOUT_MS = 6000;
  const LOAD_TIMEOUT_MS = 30000;
  const STORAGE_VFS = "pybook_vfs_v1";
  const DEFAULT_VFS_FILES = {
    "constantes_pi.txt": "3.1415926535\n  8979323846\n  2643383279\n",
    "bitacora_python.txt":
      "En Python puedes guardar datos en listas y diccionarios.\nEn Python puedes automatizar tareas repetitivas con bucles.\nEn Python puedes organizar tu código en funciones y clases.\n",
    "gatos.txt": "Michi\nPelusa\nBigotes\n",
    "perros.txt": "Willie\nLucy\nRex\n",
    "alicia.txt":
      "Alicia empezaba ya a cansarse de estar sentada con su hermana a la orilla del río sin tener nada que hacer.\nDe vez en cuando echaba una ojeada al libro que su hermana estaba leyendo, pero no tenía dibujos ni diálogos.\n",
    "text_files/saludo.txt": "Hola desde una subcarpeta virtual.\n",
    "numeros.json": "[2, 3, 5, 7, 11, 13]"
  };

  function getVfsFiles() {
    if (PyBook.storage) {
      const parsed = PyBook.storage.get(STORAGE_VFS, null);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return { ...DEFAULT_VFS_FILES, ...parsed };
      }
    }
    return { ...DEFAULT_VFS_FILES };
  }

  function saveVfsSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== "object") return;
    if (PyBook.storage) {
      const current = getVfsFiles();
      const merged = { ...current, ...snapshot };
      PyBook.storage.set(STORAGE_VFS, merged);
    }
    window.dispatchEvent(new CustomEvent("pybook:vfs-updated"));
  }

  function resetVfsFiles() {
    if (PyBook.storage) {
      PyBook.storage.remove(STORAGE_VFS);
    }
    window.dispatchEvent(new CustomEvent("pybook:vfs-updated"));
  }

  function renderVfsPanel(panelEl) {
    if (!panelEl) return;
    const { escapeHtml } = PyBook;
    const draw = () => {
      if (!panelEl.isConnected) {
        window.removeEventListener("pybook:vfs-updated", draw);
        return;
      }
      const files = getVfsFiles();
      const names = Object.keys(files).sort();
      const activeName = panelEl.dataset.activeFile && files[panelEl.dataset.activeFile] !== undefined
        ? panelEl.dataset.activeFile
        : names[0] || "";
      panelEl.dataset.activeFile = activeName;
      const preview = activeName ? files[activeName] : "";
      panelEl.innerHTML = `
        <div class="vfs-panel-header">
          <span>📁 Sistema de archivos virtual (Pyodide)</span>
          <button type="button" class="code-btn vfs-reset-btn">Reiniciar archivos</button>
        </div>
        <div class="vfs-file-chips">
          ${names
            .map(
              (n) =>
                `<button type="button" class="code-btn vfs-chip ${n === activeName ? "is-active" : ""}" data-vfs-name="${escapeHtml(n)}">${escapeHtml(n)}</button>`
            )
            .join("")}
        </div>
        <pre class="vfs-preview">${escapeHtml(preview || "(archivo vacío)")}</pre>
      `;
      panelEl.querySelector(".vfs-reset-btn")?.addEventListener("click", () => {
        resetVfsFiles();
      });
      panelEl.querySelectorAll(".vfs-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          panelEl.dataset.activeFile = chip.dataset.vfsName;
          draw();
        });
      });
    };
    draw();
    window.addEventListener("pybook:vfs-updated", draw);
  }
  let worker = null;
  let reqSeq = 0;
  let initPromise = null;
  const pending = new Map();

  const OFFLINE_MSG = "Sin conexión: puedes leer el libro, pero ejecutar código requiere haber cargado Python al menos una vez";
  const CONN_ERR_MSG = "No se pudo cargar Python. Revisa tu conexión e inténtalo de nuevo.";

  function getConnectionErrorMessage() {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return OFFLINE_MSG;
    }
    return CONN_ERR_MSG;
  }

  function setStatus(text, showRetry = false) {
    if (typeof document === "undefined") return;
    const statusEl = document.getElementById("runtime-status");
    if (!statusEl) return;
    statusEl.textContent = text;
    if (showRetry && typeof document.createElement === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "runtime-retry-btn";
      btn.textContent = "Reintentar";
      btn.addEventListener("click", () => {
        resetWorker("Reiniciando entorno Python...");
        ensurePyodide().catch(() => {});
      });
      statusEl.appendChild(document.createTextNode(" "));
      statusEl.appendChild(btn);
    }
  }

  function clearPendingTimers(p) {
    if (p.loadTimer) {
      clearTimeout(p.loadTimer);
      p.loadTimer = null;
    }
    if (p.execTimer) {
      clearTimeout(p.execTimer);
      p.execTimer = null;
    }
  }

  function resetWorker(reasonMsg) {
    initPromise = null;
    if (worker) {
      worker.terminate();
      worker = null;
    }
    for (const [, p] of pending) {
      clearPendingTimers(p);
      p.resolve({
        ok: false,
        rawOutput: "",
        output: reasonMsg || "Ejecución cancelada."
      });
    }
    pending.clear();
  }

  function armExecTimer(id, p) {
    if (!p.timeoutMs || p.action === "init" || p.execTimer) return;
    p.execTimer = setTimeout(() => {
      resetWorker(
        "Tu programa parece estar en un bucle infinito. ¿Olvidaste actualizar la variable de la condición?"
      );
      setStatus("Python 3 listo");
    }, p.timeoutMs);
  }

  function getWorker() {
    if (worker) return worker;
    setStatus("Cargando Python...");
    const WorkerCtor = root.Worker || Worker;
    worker = new WorkerCtor("js/pyodide.worker.js");
    worker.onmessage = (e) => {
      const msg = e.data || {};
      if (msg.type === "ready") {
        setStatus("Python 3 listo");
        const p = pending.get(msg.id);
        if (p) {
          if (p.loadTimer) {
            clearTimeout(p.loadTimer);
            p.loadTimer = null;
          }
          armExecTimer(msg.id, p);
        }
        return;
      }
      const p = pending.get(msg.id);
      if (!p) return;
      clearPendingTimers(p);
      pending.delete(msg.id);
      if (!msg.ok && p.action === "init") {
        setStatus("Error al cargar Python", true);
      }
      p.resolve(msg);
    };
    worker.onerror = (err) => {
      const msg = getConnectionErrorMessage();
      setStatus("Error al cargar Python", true);
      resetWorker(msg);
    };
    return worker;
  }

  function callWorker(payload, timeoutMs = EXEC_TIMEOUT_MS) {
    const w = getWorker();
    const id = ++reqSeq;
    return new Promise((resolve) => {
      const loadTimer = setTimeout(() => {
        resetWorker(getConnectionErrorMessage());
        setStatus("Error al cargar Python", true);
      }, LOAD_TIMEOUT_MS);

      pending.set(id, {
        resolve,
        loadTimer,
        execTimer: null,
        timeoutMs,
        action: payload.action
      });
      w.postMessage({ id, ...payload });
    });
  }

  async function ensurePyodide() {
    if (!initPromise) {
      initPromise = callWorker({ action: "init" }, 0).then((res) => {
        if (!res || !res.ok) {
          initPromise = null;
          setStatus("Error al cargar Python", true);
        }
        return res;
      });
    }
    return initPromise;
  }

  async function runPythonCode(code, inputs = null, options = {}) {
    const interactive = Boolean(options.interactive);
    const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : EXEC_TIMEOUT_MS;
    const res = await callWorker(
      {
        action: "run",
        code,
        inputs: Array.isArray(inputs) ? inputs : [],
        interactive,
        files: options.files || null,
        args: Array.isArray(options.args) ? options.args.map(String) : []
      },
      timeoutMs
    );
    if (options.syncVfs && res && res.vfsSnapshot) {
      saveVfsSnapshot(res.vfsSnapshot);
    }
    return res;
  }

  async function runDebugTrace(code, options = {}) {
    return callWorker({ action: "debug_trace", code, files: options.files || null }, 10000);
  }

  async function runTypeCheck(code) {
    return callWorker({ action: "typecheck", code }, 10000);
  }

  async function runAstCheck(code, astChecks) {
    const res = await callWorker(
      {
        action: "ast",
        code,
        checksJson: JSON.stringify(astChecks || [])
      },
      15000
    );
    if (!res.ok) {
      return [{ ok: false, message: res.output || "Error al analizar AST." }];
    }
    return res.report || [];
  }

  async function runWithInlineInput(code, outputEl, initialInputs = [], files = null, syncVfs = false, args = []) {
    const { escapeHtml } = PyBook;
    const collected = Array.isArray(initialInputs) ? [...initialInputs] : [];

    const existingPrompt = outputEl.parentNode?.querySelector(".inline-input-prompt");
    if (existingPrompt) existingPrompt.remove();

    while (true) {
      const res = await runPythonCode(code, collected, { interactive: true, files, syncVfs, args });
      if (!res.needInput) {
        outputEl.textContent = res.output;
        if (!res.ok) outputEl.classList.add("has-error");
        return res;
      }

      outputEl.textContent = res.rawOutput
        ? `${res.rawOutput}\nEsperando entrada...`
        : "Esperando entrada del usuario...";

      const val = await new Promise((resolve) => {
        const bar = document.createElement("div");
        bar.className = "judge-inputs-bar inline-input-prompt";
        bar.innerHTML = `
          <label>${escapeHtml(res.prompt || "Ingresa un valor:")}</label>
          <input type="text" class="judge-inputs-field" placeholder="Escribe aquí y pulsa Enter..." />
          <button type="button" class="code-btn btn-viz-add">Enviar</button>
        `;
        outputEl.parentNode.insertBefore(bar, outputEl.nextSibling);
        const inp = bar.querySelector("input");
        const sendBtn = bar.querySelector("button");
        inp.focus();

        const submit = () => {
          const v = inp.value;
          bar.remove();
          resolve(v);
        };
        sendBtn.addEventListener("click", submit);
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        });
      });

      collected.push(val);
    }
  }

  function renderUnittestPanel(panelEl, rawOutput) {
    if (!panelEl) return;
    const { escapeHtml } = PyBook;
    const text = String(rawOutput || "");
    const lines = text.split(/\r?\n/);
    const statusLine = lines.find((ln) => /^[.FE]+$/.test(ln.trim())) || "";
    const ranMatch = text.match(/Ran\s+(\d+)\s+test/);
    const ranCount = ranMatch ? Number(ranMatch[1]) : statusLine.length;
    const isOk = /\bOK\b/.test(text) && !/\bFAILED\b/.test(text);

    const pillsHtml = statusLine
      ? statusLine
          .trim()
          .split("")
          .map((ch) => {
            if (ch === ".") return `<span class="ut-dot ut-pass" title="Prueba pasada">.</span>`;
            if (ch === "F") return `<span class="ut-dot ut-fail" title="Fallo de aserción (Failure)">F</span>`;
            return `<span class="ut-dot ut-err" title="Error de ejecución (Error)">E</span>`;
          })
          .join("")
      : "";

    let hintEs = "";
    if (!isOk) {
      if (/AssertionError:/.test(text)) {
        hintEs = "Fallo (F): el valor devuelto por tu función/clase no coincide con el esperado en assert*.";
      } else if (/TypeError:|NameError:|AttributeError:|ImportError:/.test(text)) {
        hintEs = "Error (E): el código lanzó una excepción antes de poder comprobar el resultado.";
      } else {
        hintEs = "Revisa el detalle debajo para corregir el código y volver a ejecutar.";
      }
    }

    panelEl.classList.remove("hidden");
    panelEl.innerHTML = `
      <div class="ut-header">
        <span>🧪 Resultados de <code>unittest</code> (${ranCount} prueba${ranCount === 1 ? "" : "s"})</span>
        <span class="ut-badge ${isOk ? "is-ok" : "is-bad"}">${isOk ? "OK ✓" : "CON FALLOS ✗"}</span>
      </div>
      ${pillsHtml ? `<div class="ut-dots">${pillsHtml}</div>` : ""}
      ${hintEs ? `<div class="ut-hint">${escapeHtml(hintEs)}</div>` : ""}
    `;
  }

  PyBook.ensurePyodide = ensurePyodide;
  PyBook.runPythonCode = runPythonCode;
  PyBook.runAstCheck = runAstCheck;
  PyBook.runWithInlineInput = runWithInlineInput;
  PyBook.getVfsFiles = getVfsFiles;
  PyBook.resetVfsFiles = resetVfsFiles;
  PyBook.renderVfsPanel = renderVfsPanel;
  PyBook.renderUnittestPanel = renderUnittestPanel;
  async function runStyleCheck(code) {
    return callWorker({ action: "style_check", code }, 8000);
  }

  function renderDebugPanel(panelEl, code, traceRes) {
    if (!panelEl) return;
    const { escapeHtml } = PyBook;
    const highlightLine =
      typeof PyBook.highlightPython === "function"
        ? (ln) => PyBook.highlightPython(ln || " ")
        : (ln) => escapeHtml(ln || " ");
    const steps = Array.isArray(traceRes && traceRes.steps) ? traceRes.steps : [];
    const truncated = Boolean(traceRes && traceRes.truncated);
    const codeLines = String(code || "").split("\n");

    if (panelEl._debugTimer) {
      clearInterval(panelEl._debugTimer);
      panelEl._debugTimer = null;
    }

    panelEl.classList.remove("hidden");
    if (!steps.length) {
      panelEl.innerHTML = `
        <div class="debug-header">
          <span>🔍 Visualizador paso a paso</span>
          <button type="button" class="code-btn debug-close-btn" aria-label="Cerrar visualizador">✕</button>
        </div>
        <div class="debug-empty">No se registraron pasos ejecutables en este fragmento.</div>
      `;
      panelEl.querySelector(".debug-close-btn")?.addEventListener("click", () => {
        panelEl.classList.add("hidden");
      });
      return;
    }

    let idx = 0;
    let isPlaying = false;

    const stopPlay = () => {
      isPlaying = false;
      if (panelEl._debugTimer) {
        clearInterval(panelEl._debugTimer);
        panelEl._debugTimer = null;
      }
    };

    const splitStdoutLines = (txt) => {
      if (!txt) return [];
      const arr = String(txt).split("\n");
      if (arr.length && arr[arr.length - 1] === "") arr.pop();
      return arr;
    };

    const buildNarration = (cur, prev, createdVars, updatedVars, newOutLines, isLast) => {
      if (cur.event === "error") {
        return `Se detectó un error en la línea ${cur.line || "-"}. Revisa la traza y los valores en memoria.`;
      }
      if (isLast && cur.event === "return" && cur.func === "<module>") {
        return "¡Programa terminado! Pulsa «Reiniciar» para volver a recorrerlo paso a paso.";
      }
      const notes = [];
      if (createdVars.length) {
        const k = createdVars[0];
        notes.push(`Se creó ${k} = ${cur.locals[k]}`);
      } else if (updatedVars.length) {
        const k = updatedVars[0];
        notes.push(`Se actualizó ${k}: ${prev.locals[k]} → ${cur.locals[k]}`);
      }
      if (newOutLines.length) {
        notes.push(`Salida nueva: «${newOutLines[newOutLines.length - 1]}»`);
      }
      if (notes.length) return notes.join(" · ");
      const scope = cur.func && cur.func !== "<module>" ? ` en ${cur.func}()` : "";
      if (cur.event === "call") return `Entrando a la función ${cur.func}() (línea ${cur.line || "-"}).`;
      if (cur.event === "return") return `Saliendo de ${cur.func || "el bloque"} (línea ${cur.line || "-"}).`;
      return `Ejecutando línea ${cur.line || "-"}${scope}. Pulsa «Siguiente Paso» o «Auto» para avanzar.`;
    };

    const draw = () => {
      const cur = steps[idx];
      const prev = idx > 0 ? steps[idx - 1] : null;
      const prevLocs = (prev && prev.locals) || {};
      const curLocs = (cur && cur.locals) || {};
      const varNames = Object.keys(curLocs);
      const isErr = cur.event === "error";
      const isLast = idx >= steps.length - 1;
      const pct = Math.round(((idx + 1) / steps.length) * 100);

      const createdVars = [];
      const updatedVars = [];
      for (const k of varNames) {
        if (!(k in prevLocs)) createdVars.push(k);
        else if (prevLocs[k] !== curLocs[k]) updatedVars.push(k);
      }

      const prevOutLines = splitStdoutLines(prev ? prev.stdout : "");
      const curOutLines = splitStdoutLines(cur.stdout);
      const newOutLines = curOutLines.slice(prevOutLines.length);
      const narration = buildNarration(cur, prev, createdVars, updatedVars, newOutLines, isLast);

      const codeViewHtml = codeLines
        .map((ln, i) => {
          const lineNo = i + 1;
          const active = lineNo === cur.line;
          return `<div class="debug-code-line ${active ? "is-active" : ""}" data-line="${lineNo}"><span class="debug-arrow" aria-hidden="true">${active ? "▶" : ""}</span><span class="debug-ln">${lineNo}</span><span class="debug-src">${highlightLine(ln)}</span></div>`;
        })
        .join("");

      const varsHtml = varNames.length
        ? `<div class="debug-vars-list">${varNames
            .map((k) => {
              const isNew = !(k in prevLocs);
              const isChanged = !isNew && prevLocs[k] !== curLocs[k];
              const cls = isNew ? "is-new" : isChanged ? "is-changed" : "";
              const tag = isNew
                ? `<span class="debug-var-tag is-new">nueva</span>`
                : isChanged
                ? `<span class="debug-var-tag is-changed">cambió</span>`
                : "";
              return `<div class="debug-var-card ${cls}"><span class="debug-var-name"><code>${escapeHtml(k)}</code> = ${tag}</span><span class="debug-var-val"><code>${escapeHtml(curLocs[k])}</code></span></div>`;
            })
            .join("")}</div>`
        : `<div class="debug-empty">Sin variables en memoria todavía.</div>`;

      const consoleHtml = curOutLines.length
        ? curOutLines
            .map((line, i) => {
              const isFresh = i >= prevOutLines.length;
              return `<div class="debug-console-line ${isFresh ? "is-new" : ""}">${escapeHtml(line || " ")}</div>`;
            })
            .join("")
        : `<div class="debug-console-placeholder">Esperando salida de print()...</div>`;

      panelEl.innerHTML = `
        <div class="debug-header">
          <div class="debug-title-group">
            <span class="debug-badge">🔍 Paso <strong>${idx + 1}/${steps.length}</strong>${truncated ? " (máx. 180)" : ""}</span>
            <span class="debug-meta">Línea <strong>${cur.line || "-"}</strong> · <code>${escapeHtml(cur.func)}</code></span>
          </div>
          <button type="button" class="code-btn debug-close-btn" aria-label="Cerrar visualizador">✕</button>
        </div>
        <div class="debug-progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso de ejecución paso a paso">
          <div class="debug-progress-fill" style="width: ${pct}%"></div>
        </div>
        <div class="debug-grid">
          <div class="debug-card debug-card-left">
            <div class="debug-subhead">Editor de Código</div>
            <div class="debug-code-box" aria-label="Código trazado">${codeViewHtml}</div>
            <div class="debug-subhead debug-subhead-mem">${isErr ? "Estado al detectar error" : "Memoria (Variables)"}</div>
            ${varsHtml}
          </div>
          <div class="debug-card debug-card-right">
            <div class="debug-subhead">Terminal de Salida</div>
            <div class="debug-stdout" role="log" aria-live="polite">${consoleHtml}</div>
            <div class="debug-controls">
              <button type="button" class="code-btn debug-prev" ${idx === 0 ? "disabled" : ""} aria-label="Paso anterior" title="Paso anterior">◀</button>
              <button type="button" class="code-btn debug-btn-primary debug-next" ${isLast ? "disabled" : ""} aria-label="Siguiente paso">▶ Siguiente Paso</button>
              <button type="button" class="code-btn debug-play" ${isLast && !isPlaying ? "disabled" : ""} aria-label="${isPlaying ? "Pausar reproducción automática" : "Reproducir automáticamente"}">${isPlaying ? "⏸ Pausar" : "⏯ Auto"}</button>
              <button type="button" class="code-btn debug-first" ${idx === 0 ? "disabled" : ""} aria-label="Reiniciar visualización">↺ Reiniciar</button>
            </div>
            <p class="debug-narration ${isErr ? "is-err" : isLast ? "is-done" : ""}" role="status" aria-live="polite">${escapeHtml(narration)}</p>
          </div>
        </div>
      `;

      const activeLineEl = panelEl.querySelector(".debug-code-line.is-active");
      if (activeLineEl && typeof activeLineEl.scrollIntoView === "function") {
        activeLineEl.scrollIntoView({ block: "nearest", inline: "nearest" });
      }

      panelEl.querySelector(".debug-first")?.addEventListener("click", () => {
        stopPlay();
        idx = 0;
        draw();
      });
      panelEl.querySelector(".debug-prev")?.addEventListener("click", () => {
        stopPlay();
        if (idx > 0) {
          idx--;
          draw();
        }
      });
      panelEl.querySelector(".debug-next")?.addEventListener("click", () => {
        stopPlay();
        if (idx < steps.length - 1) {
          idx++;
          draw();
        }
      });
      panelEl.querySelector(".debug-play")?.addEventListener("click", () => {
        if (isPlaying) {
          stopPlay();
          draw();
          return;
        }
        if (idx >= steps.length - 1) idx = 0;
        isPlaying = true;
        draw();
        panelEl._debugTimer = setInterval(() => {
          if (idx < steps.length - 1) {
            idx++;
            draw();
          } else {
            stopPlay();
            draw();
          }
        }, 850);
      });
      panelEl.querySelector(".debug-close-btn")?.addEventListener("click", () => {
        stopPlay();
        panelEl.classList.add("hidden");
      });
    };
    draw();
  }

  PyBook.runDebugTrace = runDebugTrace;
  PyBook.runTypeCheck = runTypeCheck;
  PyBook.runStyleCheck = runStyleCheck;
  PyBook.renderDebugPanel = renderDebugPanel;
})();
