(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const STORAGE_SOLVED = "pybook_solved_exercises";
  const STORAGE_DRAFTS = "pybook_exercise_drafts";
  const STORAGE_USED_SOLUTION = "pybook_used_solution_v1";

  function getHintsLogic() {
    return PyBook.HintsLogic || null;
  }

  function getHintsUsedMap() {
    const hl = getHintsLogic();
    if (!hl) return {};
    const val = PyBook.storage.get(hl.STORAGE_HINTS_USED, {});
    return val && typeof val === "object" && !Array.isArray(val) ? val : {};
  }

  function saveHintsUsedMap(map) {
    const hl = getHintsLogic();
    if (!hl) return;
    PyBook.storage.set(hl.STORAGE_HINTS_USED, map);
  }

  function getFailedAttemptsMap() {
    const hl = getHintsLogic();
    if (!hl) return {};
    const val = PyBook.storage.get(hl.STORAGE_FAILED_ATTEMPTS, {});
    return val && typeof val === "object" && !Array.isArray(val) ? val : {};
  }

  function saveFailedAttemptsMap(map) {
    const hl = getHintsLogic();
    if (!hl) return;
    PyBook.storage.set(hl.STORAGE_FAILED_ATTEMPTS, map);
  }

  function getUsedSolutionSet() {
    const arr = PyBook.storage.get(STORAGE_USED_SOLUTION, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function markSolutionUsed(exId) {
    const used = getUsedSolutionSet();
    used.add(exId);
    PyBook.storage.set(STORAGE_USED_SOLUTION, [...used]);
  }

  function getSolvedSet() {
    const arr = PyBook.storage.get(STORAGE_SOLVED, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function markExerciseSolved(exId) {
    const solved = getSolvedSet();
    solved.add(exId);
    PyBook.storage.set(STORAGE_SOLVED, [...solved]);
    if (typeof PyBook.updateProgressUI === "function") {
      PyBook.updateProgressUI();
    }
  }

  function getDraftsMap() {
    const val = PyBook.storage.get(STORAGE_DRAFTS, {});
    return val && typeof val === "object" && !Array.isArray(val) ? val : {};
  }

  function saveExerciseDraft(exId, code) {
    const drafts = getDraftsMap();
    drafts[exId] = code;
    PyBook.storage.set(STORAGE_DRAFTS, drafts);
  }

  function clearExerciseDraft(exId) {
    const drafts = getDraftsMap();
    delete drafts[exId];
    PyBook.storage.set(STORAGE_DRAFTS, drafts);
  }

  function clearAllJudgeStorage() {
    PyBook.storage.remove(STORAGE_SOLVED);
    PyBook.storage.remove(STORAGE_DRAFTS);
    PyBook.storage.remove(STORAGE_USED_SOLUTION);
    const hl = getHintsLogic();
    if (hl) {
      PyBook.storage.remove(hl.STORAGE_HINTS_USED);
      PyBook.storage.remove(hl.STORAGE_FAILED_ATTEMPTS);
    }
  }

  function parseUserInputs(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.includes("\n")) {
      return trimmed.split(/\r?\n/);
    }
    return trimmed.split(",").map((s) => s.trim());
  }

  async function evaluateAstChecks(code, astChecks) {
    return PyBook.runAstCheck(code, astChecks);
  }


  function toPyLiteral(val) {
    if (val === null || val === undefined) return "None";
    if (typeof val === "boolean") return val ? "True" : "False";
    if (typeof val === "number") return String(val);
    if (typeof val === "string") return JSON.stringify(val);
    if (Array.isArray(val)) return "[" + val.map(toPyLiteral).join(", ") + "]";
    if (typeof val === "object") {
      return "{" + Object.entries(val).map(([k, v]) => `${JSON.stringify(k)}: ${toPyLiteral(v)}`).join(", ") + "}";
    }
    return JSON.stringify(val);
  }

  function applyTestVars(code, vars) {
    if (!vars || typeof vars !== "object") return code;
    let lines = String(code || "").split("\n");
    for (const [k, v] of Object.entries(vars)) {
      const lit = toPyLiteral(v);
      const rx = new RegExp(`^(${k}\\s*=\\s*)(.*)$`);
      let replaced = false;
      const next = [];
      let i = 0;
      while (i < lines.length) {
        const m = !replaced && lines[i].match(rx);
        if (m) {
          replaced = true;
          next.push(`${m[1]}${lit}`);
          let depth = 0;
          const countDelta = (s) => {
            let d = 0;
            for (const ch of s) {
              if (ch === "[" || ch === "{" || ch === "(") d++;
              else if (ch === "]" || ch === "}" || ch === ")") d--;
            }
            return d;
          };
          depth += countDelta(m[2]);
          i++;
          while (depth > 0 && i < lines.length) {
            depth += countDelta(lines[i]);
            i++;
          }
        } else {
          next.push(lines[i]);
          i++;
        }
      }
      if (!replaced) next.unshift(`${k} = ${lit}`);
      lines = next;
    }
    return lines.join("\n");
  }


  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(String(str));
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) & ~63);
    const padded = new Uint8Array(padLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padLen - 4, bitLen >>> 0, false);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    const W = new Uint32Array(64);
    const r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = r(W[i - 15], 7) ^ r(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = r(W[i - 2], 17) ^ r(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = r(e, 6) ^ r(e, 11) ^ r(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = r(a, 2) ^ r(a, 13) ^ r(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map((v) => v.toString(16).padStart(8, "0")).join("");
  }

  function formatSolutionEntry(entry) {
    if (!entry) return "";
    if (entry.solutionFiles && typeof entry.solutionFiles === "object") {
      return Object.entries(entry.solutionFiles)
        .map(([fn, code]) => `# === ${fn} ===\n${code}`)
        .join("\n\n");
    }
    return entry.solution || "";
  }

  async function loadExerciseSolution(ex) {
    if (ex.solution !== undefined || ex.solutionFiles) {
      return { solution: ex.solution || "", solutionFiles: ex.solutionFiles || null };
    }
    if (window.BOOK_SOLUTIONS && window.BOOK_SOLUTIONS[ex.id]) {
      return window.BOOK_SOLUTIONS[ex.id];
    }
    const manifest = window.BOOK_MANIFEST;
    if (manifest && typeof PyBook.loadScript === "function") {
      const mod = (manifest.modules || []).find((m) => (m.chapterIds || []).includes(ex.chapterId))
        || (manifest.modules || []).find((m) => m.solutionFile);
      const candidates = [];
      if (mod && mod.solutionFile) candidates.push(mod.solutionFile);
      if (manifest.extraSolutionFile) candidates.push(manifest.extraSolutionFile);
      for (const rel of candidates) {
        const hash = manifest.assetHashes && manifest.assetHashes[rel];
        const url = hash ? `${rel}?v=${hash}` : rel;
        try { await PyBook.loadScript(url); } catch {}
        if (window.BOOK_SOLUTIONS && window.BOOK_SOLUTIONS[ex.id]) {
          return window.BOOK_SOLUTIONS[ex.id];
        }
      }
    }
    return null;
  }

  function matchTestOutput(actualRaw, test) {
    const actual = actualRaw.replace(/\r\n/g, "\n").trim();
    const actualLines = actual ? actual.split("\n").map((l) => l.trim()) : [];

    if (test.requireDistinctLines && new Set(actualLines).size !== actualLines.length) {
      return false;
    }
    if (Array.isArray(test.expectedNumericLines)) {
      return (
        actualLines.length === test.expectedNumericLines.length &&
        test.expectedNumericLines.every(
          (val, i) => actualLines[i] !== "" && Number(actualLines[i]) === Number(val)
        )
      );
    }
    if (Array.isArray(test.expectedLines)) {
      const expected = test.expectedLines.map((l) => String(l).trim());
      return (
        actualLines.length === expected.length &&
        expected.every((val, i) => actualLines[i] === val)
      );
    }
    if (test.regex) {
      let pat = String(test.regex);
      let flags = "";
      if (pat.startsWith("(?i)")) {
        pat = pat.slice(4);
        flags = "i";
      }
      return new RegExp(pat, flags).test(actual);
    }
    if (test.expectedOutputHash) {
      return sha256Hex(actual) === String(test.expectedOutputHash).toLowerCase();
    }
    return actual === String(test.expectedOutput ?? "").trim();
  }

  function inferHiddenCategory(t) {
    if (t && t.category) return String(t.category);
    const hay = [
      t?.label || "",
      JSON.stringify(t?.inputs || []),
      JSON.stringify(t?.vars || {}),
      t?.appendCode || ""
    ].join(" ").toLowerCase();
    if (/\[\s*\]|\{\s*\}|""|''|vac[ií]a|vac[ií]o|sin elementos/.test(hay)) {
      return "falla un caso límite con lista o entrada vacía";
    }
    if (/(?:^|[^a-z])-[0-9]+|\b0\b|negativ|cero|l[ií]mite|borde/.test(hay)) {
      return "falla un caso límite con valores negativos, cero o de borde";
    }
    if (/empate|duplicad|repetid|orden/.test(hay)) {
      return "falla un caso con empates, duplicados o distinto orden";
    }
    if (/tilde|may[uú]scula|min[uú]scula|espacio|largo/.test(hay)) {
      return "falla un caso con texto especial, espacios o mayúsculas";
    }
    return "falla un caso oculto de validación adicional";
  }

  function detectDiffHint(expectedRaw, actualRaw, resOk) {
    if (!resOk) {
      const error = String(actualRaw ?? "");
      if (/\b(?:SyntaxError|IndentationError|TabError)\b/.test(error)) {
        return "Python no pudo leer tu código. Revisa la sintaxis y la sangría en la línea indicada.";
      }
      if (/se agotó el tiempo|TimeoutError/i.test(error)) {
        return "Se agotó el tiempo de ejecución. Revisa la condición de salida y el trabajo que hace tu algoritmo.";
      }
      return "Tu código se detuvo mientras se ejecutaba. Revisa la excepción y la línea indicada.";
    }
    const exp = String(expectedRaw ?? "").replace(/\r\n/g, "\n");
    const act = String(actualRaw ?? "").replace(/\r\n/g, "\n");
    const expTrim = exp.trim();
    const actTrim = act.trim();
    if (!actTrim) {
      return "Tu programa no imprimió nada. Asegúrate de usar print() para mostrar el resultado.";
    }
    const expLines = expTrim.split("\n");
    const actLines = actTrim.split("\n");
    if (expLines.length === actLines.length && expLines.every((l, i) => l.trim() === actLines[i].trim()) && exp !== act) {
      return "El texto coincide, pero hay espacios finales o líneas en blanco de más.";
    }
    if (expTrim.toLowerCase() === actTrim.toLowerCase() && expTrim !== actTrim) {
      return "El texto es correcto, pero cambia alguna mayúscula o minúscula.";
    }
    if (expTrim.replace(/,/g, ".") === actTrim.replace(/,/g, ".") || (/\d+\.\d+/.test(expTrim) && expTrim.replace(/\.0+\b/g, "") === actTrim.replace(/\.0+\b/g, ""))) {
      return "Revisa el formato decimal (punto vs. coma o cantidad de decimales).";
    }
    if (expLines.length > 1 && actLines.length === expLines.length && [...expLines].sort().join("\n") === [...actLines].sort().join("\n")) {
      return "Están todas las líneas esperadas, pero en distinto orden.";
    }
    if (actLines.length > expLines.length) {
      return `Tu programa imprimió ${actLines.length - expLines.length} línea(s) de más.`;
    }
    if (actLines.length < expLines.length) {
      return `Faltan ${expLines.length - actLines.length} línea(s) en la salida.`;
    }
    return "Compara línea por línea la salida esperada con la obtenida.";
  }

  function renderLineDiffHtml(expectedText, actualText, escapeHtml) {
    const expLines = String(expectedText ?? "").split("\n");
    const actLines = String(actualText ?? "").split("\n");
    const maxLen = Math.max(expLines.length, actLines.length);
    const rows = [];
    for (let i = 0; i < maxLen; i++) {
      const eLine = i < expLines.length ? expLines[i] : null;
      const aLine = i < actLines.length ? actLines[i] : null;
      if (eLine !== null && aLine !== null && eLine.trim() === aLine.trim()) {
        rows.push(`<div class="judge-diff-line is-match"><span class="judge-diff-ln">L${i + 1}</span><code>${escapeHtml(aLine || " ")}</code></div>`);
      } else {
        if (eLine !== null) {
          rows.push(`<div class="judge-diff-line is-exp"><span class="judge-diff-ln">- L${i + 1} (esp.)</span><code>${escapeHtml(eLine || " ")}</code></div>`);
        }
        if (aLine !== null) {
          rows.push(`<div class="judge-diff-line is-act"><span class="judge-diff-ln">+ L${i + 1} (obt.)</span><code>${escapeHtml(aLine || " ")}</code></div>`);
        }
      }
    }
    return `<div class="judge-diff" aria-label="Comparación línea por línea">${rows.join("")}</div>`;
  }

  function enhanceExerciseJudges() {
    const { escapeHtml, highlightPython, setupHighlightedEditor, runPythonCode } = PyBook;
    const exercises = window.BOOK_EXERCISES || {};
    const solvedSet = getSolvedSet();

    document.querySelectorAll(".exercise-judge, .exercise-mount").forEach((container) => {
      const exId = container.dataset.exerciseId;
      const ex = exercises[exId];
      if (!ex) return;

      const usesInput = (ex.tests || []).some((t) => (t.inputs || []).length > 0);
      const defaultInputs = usesInput ? (ex.tests[0].inputs || []).join(", ") : "";
      const isSolved = solvedSet.has(ex.id);
      const hl = getHintsLogic();
      const levelBadge = hl && ex.level ? hl.getLevelBadge(ex.level) : null;
      const allTests = Array.isArray(ex.tests) ? ex.tests : [];
      const hiddenCount = allTests.filter((t) => t && t.hidden).length;
      const isPset = Boolean(ex.pset) || allTests.length >= 8;
      const designSteps = Array.isArray(ex.designSteps) ? ex.designSteps : [];
      const hints = hl.normalizeHints(ex.hints);
      const hasHints = hints.length > 0;
      const isMulti = Boolean(ex.starterFiles && typeof ex.starterFiles === "object");
      const fileNames = isMulti ? Object.keys(ex.starterFiles) : [ex.filename || "ejercicio.py"];
      const mainFile = ex.mainFile || (isMulti ? fileNames[fileNames.length - 1] : fileNames[0]);
      const initialSolEntry = (ex.solution !== undefined || ex.solutionFiles)
        ? { solution: ex.solution || "", solutionFiles: ex.solutionFiles || null }
        : (window.BOOK_SOLUTIONS && window.BOOK_SOLUTIONS[ex.id]) || null;
      const hasSolution = Boolean(ex.hasSolution || initialSolEntry);
      let solutionText = formatSolutionEntry(initialSolEntry);

      container.innerHTML = `
        <div class="exercise-box">
          <div class="exercise-header-row">
            <div class="exercise-title">${
              levelBadge
                ? `<span class="exercise-level-badge level-${Number(ex.level)}" title="Nivel ${escapeHtml(levelBadge.label)}" aria-label="Nivel ${escapeHtml(levelBadge.label)}">${levelBadge.stars} ${escapeHtml(levelBadge.label)}</span> `
                : ""
            }${
              isPset
                ? `<span class="pset-badge" title="Desafío integrador estilo Problem Set con batería extendida de casos borde">🎓 Problem Set · ${allTests.length} casos${hiddenCount ? ` (${hiddenCount} ocultos)` : ""}</span> `
                : ""
            }${escapeHtml(ex.title)}</div>
            <span class="exercise-solved-badge ${isSolved ? "" : "hidden"}">Resuelto ✓</span>
          </div>
          <p>${ex.description || ex.prompt || ""}</p>
          ${
            designSteps.length
              ? `<details class="design-guide-box">
                  <summary>🧭 Cómo pensar este problema en ${designSteps.length} pasos (antes de programar)</summary>
                  <ol class="design-guide-list">${designSteps
                    .map((s) => `<li>${escapeHtml(s)}</li>`)
                    .join("")}</ol>
                </details>`
              : ""
          }
          <div class="code-playground">
            <div class="code-header">
              ${
                isMulti
                  ? `<div class="code-tabs" role="tablist" aria-label="Archivos del ejercicio">${fileNames
                      .map(
                        (fn) =>
                          `<button type="button" role="tab" aria-selected="${fn === mainFile ? "true" : "false"}" class="code-tab-btn ${fn === mainFile ? "is-active" : ""}" data-tab-file="${escapeHtml(fn)}">${escapeHtml(fn)}</button>`
                      )
                      .join("")}</div>`
                  : `<span class="code-filename">${escapeHtml(mainFile)}</span>`
              }
              <div class="code-actions">
                <button type="button" class="code-btn copy-btn">Copiar</button>
                <button type="button" class="code-btn reset-btn">Restablecer</button>
                <button type="button" class="code-btn debug-btn" title="Ver ejecución línea por línea">🔍 Paso a paso</button>
                <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
                <button type="button" class="code-btn check-btn">✓ Comprobar</button>
              </div>
            </div>
            ${
              usesInput
                ? `<div class="judge-inputs-bar">
                    <label for="inputs-${escapeHtml(ex.id)}">Entradas de prueba (una por línea o separadas por coma):</label>
                    <input id="inputs-${escapeHtml(ex.id)}" type="text" class="judge-inputs-field" value="${escapeHtml(defaultInputs)}" />
                  </div>`
                : ""
            }
            ${fileNames
              .map(
                (fn) =>
                  `<textarea class="code-editor" data-file="${escapeHtml(fn)}" aria-label="Editor de código del ejercicio ${escapeHtml(ex.title)}, archivo ${escapeHtml(fn)}" spellcheck="false"></textarea>`
              )
              .join("")}
            <pre class="code-output hidden" role="log" aria-live="polite" aria-atomic="false"></pre>
            <div class="debug-panel hidden" role="region" aria-label="Depurador paso a paso"></div>
            <div class="judge-error-alert sr-only" role="alert"></div>
            <div class="judge-report hidden"></div>
          </div>
          ${
            hasHints
              ? `<div class="hints-section" aria-label="Pistas progresivas">
                  <div class="hints-controls">
                    <button type="button" class="code-btn hint-btn">💡 Pedir pista (0/${hints.length})</button>
                    <span class="hints-status" role="status" aria-live="polite"></span>
                  </div>
                  <ol class="hints-list hidden"></ol>
                </div>`
              : ""
          }
          ${
            solutionText
              ? hasHints
                ? `<div class="solution-gate">
                    <p class="solution-gate-msg" role="status" aria-live="polite"></p>
                    <button type="button" class="code-btn unlock-solution-btn hidden">🔓 Confirmar y ver solución oficial</button>
                    <details class="exercise-solution hidden">
                      <summary class="solution-toggle">Ver solución oficial</summary>
                      <div class="solution-body">
                        <div class="solution-header">
                          <span>Solución oficial</span>
                          <button type="button" class="code-btn load-solution-btn">Cargar en el editor</button>
                        </div>
                        <pre class="solution-code"><code>${solutionText ? highlightPython(solutionText) : "Pulsa para cargar la solución oficial..."}</code></pre>
                      </div>
                    </details>
                  </div>`
                : `<details class="exercise-solution">
                    <summary class="solution-toggle">Ver respuesta estándar</summary>
                    <div class="solution-body">
                      <div class="solution-header">
                        <span>Respuesta estándar</span>
                        <button type="button" class="code-btn load-solution-btn">Cargar en el editor</button>
                      </div>
                      <pre class="solution-code"><code>${solutionText ? highlightPython(solutionText) : "Pulsa para cargar la solución oficial..."}</code></pre>
                    </div>
                  </details>`
              : ""
          }
        </div>
      `;

      const textareas = Array.from(container.querySelectorAll(".code-editor"));
      const outputEl = container.querySelector(".code-output");
      const errorAlertEl = container.querySelector(".judge-error-alert");
      const reportEl = container.querySelector(".judge-report");
      const solvedBadge = container.querySelector(".exercise-solved-badge");
      const inputsField = container.querySelector(".judge-inputs-field");
      const copyBtn = container.querySelector(".copy-btn");
      const resetBtn = container.querySelector(".reset-btn");
      const debugBtn = container.querySelector(".debug-btn");
      const debugPanel = container.querySelector(".debug-panel");
      const runBtn = container.querySelector(".run-btn");
      const checkBtn = container.querySelector(".check-btn");

      if (debugBtn && debugPanel) {
        debugBtn.addEventListener("click", async () => {
          if (typeof PyBook.runDebugTrace !== "function" || typeof PyBook.renderDebugPanel !== "function") return;
          debugBtn.disabled = true;
          debugBtn.textContent = "Trazando...";
          try {
            const { mainCode: curCode, files } = getPayloadFiles();
            const res = await PyBook.runDebugTrace(curCode, { files });
            PyBook.renderDebugPanel(debugPanel, curCode, res);
          } catch (err) {
            debugPanel.classList.remove("hidden");
            debugPanel.innerHTML = `<div class="debug-empty" role="alert">Error al trazar: ${escapeHtml(err.message || String(err))}</div>`;
          } finally {
            debugBtn.disabled = false;
            debugBtn.textContent = "🔍 Paso a paso";
          }
        });
      }
      const loadSolutionBtn = container.querySelector(".load-solution-btn");
      const hintBtn = container.querySelector(".hint-btn");
      const hintsListEl = container.querySelector(".hints-list");
      const hintsStatusEl = container.querySelector(".hints-status");
      const solutionGateMsgEl = container.querySelector(".solution-gate-msg");
      const unlockSolutionBtn = container.querySelector(".unlock-solution-btn");
      const solutionDetailsEl = container.querySelector(".exercise-solution");

      const refreshHintsAndGate = () => {
        if (!hasHints || !hl) return;
        const usedMap = getHintsUsedMap();
        const attemptsMap = getFailedAttemptsMap();
        const used = hl.clampHintsCount(usedMap[ex.id] || 0, hints.length);
        const failed = attemptsMap[ex.id] || 0;

        if (hintsListEl) {
          hintsListEl.classList.toggle("hidden", used === 0);
          const { html } = PyBook;
          hintsListEl.innerHTML = html`${hints.slice(0, used).map(text => html`<li>${html.exerciseText(text)}</li>`)}`;
        }
        if (hintBtn) {
          hintBtn.textContent = used < hints.length
            ? `💡 Pedir pista (${used}/${hints.length})`
            : `💡 Todas las pistas mostradas (${hints.length}/${hints.length})`;
          hintBtn.disabled = used >= hints.length;
        }
        if (hintsStatusEl && used > 0) {
          hintsStatusEl.textContent = `Pistas usadas: ${used} de ${hints.length}`;
        }

        const status = hl.canUnlockSolution({
          hintsUsed: used,
          totalHints: hints.length,
          failedAttempts: failed
        });
        if (solutionGateMsgEl) {
          solutionGateMsgEl.textContent = hl.getUnlockMessage(status);
        }
        if (unlockSolutionBtn && solutionDetailsEl) {
          const alreadyConfirmed = solutionDetailsEl.dataset.confirmed === "true";
          unlockSolutionBtn.classList.toggle("hidden", !status.unlocked || alreadyConfirmed);
          solutionDetailsEl.classList.toggle("hidden", !alreadyConfirmed);
        }
      };

      if (hasHints && hl) {
        refreshHintsAndGate();
        if (hintBtn) {
          hintBtn.addEventListener("click", () => {
            const current = getHintsUsedMap();
            const res = hl.revealNextHint(current, ex.id, hints.length);
            saveHintsUsedMap(res.nextState);
            refreshHintsAndGate();
          });
        }
        if (unlockSolutionBtn && solutionDetailsEl) {
          unlockSolutionBtn.addEventListener("click", async () => {
            solutionDetailsEl.dataset.confirmed = "true";
            solutionDetailsEl.classList.remove("hidden");
            solutionDetailsEl.open = true;
            unlockSolutionBtn.classList.add("hidden");
            markSolutionUsed(ex.id);
            const entry = await loadExerciseSolution(ex);
            const codeEl = solutionDetailsEl.querySelector(".solution-code code");
            if (entry && codeEl) {
              solutionText = formatSolutionEntry(entry);
              codeEl.innerHTML = highlightPython(solutionText);
            }
          });
        }
      }

      const drafts = getDraftsMap();
      let activeFile = mainFile;
      const editors = {};

      textareas.forEach((ta) => {
        const fn = ta.dataset.file;
        const draftKey = isMulti ? `${ex.id}:${fn}` : ex.id;
        const starter = isMulti ? ex.starterFiles[fn] : ex.starterCode || "";
        ta.value = Object.prototype.hasOwnProperty.call(drafts, draftKey)
          ? drafts[draftKey]
          : starter;
        const api = setupHighlightedEditor(ta);
        editors[fn] = { ta, api, starter, draftKey };
        const wrap = ta.closest(".code-editor-wrap");
        if (wrap && fn !== activeFile) wrap.classList.add("hidden");

        let draftTimer = null;
        ta.addEventListener("input", () => {
          if (draftTimer) clearTimeout(draftTimer);
          draftTimer = setTimeout(() => saveExerciseDraft(draftKey, ta.value), 300);
        });
      });

      if (isMulti) {
        container.querySelectorAll(".code-tab-btn").forEach((tabBtn) => {
          tabBtn.addEventListener("click", () => {
            activeFile = tabBtn.dataset.tabFile;
            container.querySelectorAll(".code-tab-btn").forEach((b) => {
              const selected = b.dataset.tabFile === activeFile;
              b.classList.toggle("is-active", selected);
              b.setAttribute("aria-selected", selected ? "true" : "false");
            });
            Object.entries(editors).forEach(([fn, ed]) => {
              const wrap = ed.ta.closest(".code-editor-wrap");
              if (wrap) wrap.classList.toggle("hidden", fn !== activeFile);
              if (fn === activeFile) ed.api.sync();
            });
          });
        });
      }

      if (solutionDetailsEl && !hasHints) {
        solutionDetailsEl.addEventListener("toggle", async () => {
          if (!solutionDetailsEl.open || solutionText) return;
          const entry = await loadExerciseSolution(ex);
          const codeEl = solutionDetailsEl.querySelector(".solution-code code");
          if (entry && codeEl) {
            solutionText = formatSolutionEntry(entry);
            codeEl.innerHTML = highlightPython(solutionText);
          }
        });
      }
      if (loadSolutionBtn) {
        loadSolutionBtn.addEventListener("click", async () => {
          markSolutionUsed(ex.id);
          const entry = await loadExerciseSolution(ex);
          if (!entry) return;
          if (isMulti && entry.solutionFiles) {
            Object.entries(entry.solutionFiles).forEach(([fn, code]) => {
              if (editors[fn]) {
                editors[fn].ta.value = code;
                editors[fn].api.sync();
                saveExerciseDraft(editors[fn].draftKey, code);
              }
            });
          } else {
            const solCode = entry.solution || "";
            editors[mainFile].ta.value = solCode;
            editors[mainFile].api.sync();
            saveExerciseDraft(editors[mainFile].draftKey, solCode);
          }
          outputEl.classList.add("hidden");
          reportEl.classList.add("hidden");
        });
      }

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(editors[activeFile].ta.value);
          copyBtn.textContent = "Copiado";
          setTimeout(() => (copyBtn.textContent = "Copiar"), 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });

      resetBtn.addEventListener("click", () => {
        Object.values(editors).forEach((ed) => {
          clearExerciseDraft(ed.draftKey);
          ed.ta.value = ed.starter;
          ed.api.sync();
        });
        outputEl.classList.add("hidden");
        reportEl.classList.add("hidden");
      });

      const vfsPanelEl = ex.useVfs ? document.createElement("div") : null;
      if (vfsPanelEl) {
        vfsPanelEl.className = "vfs-panel";
        reportEl.parentNode.appendChild(vfsPanelEl);
        if (typeof PyBook.renderVfsPanel === "function") {
          PyBook.renderVfsPanel(vfsPanelEl);
        }
      }

      const utPanelEl = ex.useUnittest ? document.createElement("div") : null;
      if (utPanelEl) {
        utPanelEl.className = "unittest-panel hidden";
        reportEl.parentNode.insertBefore(utPanelEl, reportEl);
      }

      const getPayloadFiles = () => {
        const baseVfs = ex.useVfs && typeof PyBook.getVfsFiles === "function" ? PyBook.getVfsFiles() : {};
        if (!isMulti) {
          return {
            mainCode: editors[mainFile].ta.value,
            files: ex.useVfs ? baseVfs : null
          };
        }
        const files = { ...baseVfs };
        Object.entries(editors).forEach(([fn, ed]) => {
          if (fn !== mainFile) files[fn] = ed.ta.value;
        });
        return { mainCode: editors[mainFile].ta.value, files };
      };

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.setAttribute("aria-busy", "true");
        runBtn.textContent = "Ejecutando...";
        try {
          if (errorAlertEl) errorAlertEl.textContent = "";
          outputEl.classList.remove("hidden", "has-error");
          outputEl.textContent = "Preparando entorno Python...";
          const inputs = usesInput ? parseUserInputs(inputsField.value) : [];
          const { mainCode, files } = getPayloadFiles();
          const res = await PyBook.runWithInlineInput(mainCode, outputEl, inputs, files, Boolean(ex.useVfs));
          if (utPanelEl && typeof PyBook.renderUnittestPanel === "function") {
            PyBook.renderUnittestPanel(utPanelEl, res?.rawOutput || res?.output || "");
          }
        } catch (err) {
          outputEl.classList.add("has-error");
          outputEl.textContent = err.message || String(err);
          if (errorAlertEl && outputEl.classList.contains("has-error")) {
            errorAlertEl.textContent = outputEl.textContent || "";
          }
        } finally {
          runBtn.disabled = false;
          runBtn.removeAttribute("aria-busy");
          runBtn.textContent = "▶ Ejecutar";
        }
      });

      checkBtn.addEventListener("click", async () => {
        checkBtn.disabled = true;
        checkBtn.setAttribute("aria-busy", "true");
        checkBtn.textContent = "Comprobando...";
        try {
          if (errorAlertEl) errorAlertEl.textContent = "";
          reportEl.classList.remove("hidden");
          reportEl.innerHTML = `<div class="judge-section-title">Evaluando código y casos de prueba...</div>`;
          const { mainCode, files } = getPayloadFiles();
          const testResults = [];

          for (const t of ex.tests || []) {
            const testCode = applyTestVars(mainCode, t.vars) + (t.appendCode ? "\n\n" + String(t.appendCode).trim() + "\n" : "");
            const testFiles = t.filesOverride ? { ...(files || {}), ...t.filesOverride } : files;
            const res = await runPythonCode(testCode, t.inputs || [], {
              files: testFiles,
              timeoutMs: t.timeoutMs,
              args: Array.isArray(t.args) ? t.args : []
            });
            const passed = res.ok && matchTestOutput(res.rawOutput, t);
            const expectedText = t.hidden
              ? "(Caso oculto)"
              : Array.isArray(t.expectedNumericLines)
                ? t.expectedNumericLines.join("\n")
                : Array.isArray(t.expectedLines)
                  ? t.expectedLines.join("\n")
                  : t.expectedOutput ?? "(Salida esperada)";
            const rawActual = res.ok ? res.rawOutput : res.output;
            testResults.push({
              label: t.label,
              hidden: Boolean(t.hidden),
              hiddenCategory: t.hidden && !passed ? inferHiddenCategory(t) : "",
              passed,
              resOk: Boolean(res.ok),
              inputs: t.hidden ? [] : t.inputs || [],
              vars: t.hidden ? null : t.vars,
              args: t.hidden ? [] : t.args || [],
              appendCode: t.hidden ? "" : t.appendCode || "",
              expected: expectedText,
              actual: t.hidden
                ? passed
                  ? "OK"
                  : res.ok
                    ? "Salida incorrecta en caso oculto"
                    : res.output
                : res.ok
                  ? res.rawOutput.trim() || "(sin salida)"
                  : res.output,
              diffHint: passed || t.hidden ? "" : detectDiffHint(expectedText, rawActual, Boolean(res.ok))
            });
          }

          const astResults = await evaluateAstChecks(mainCode, ex.astChecks || []);
          const allTestsOk = testResults.every((r) => r.passed);
          const allAstOk = astResults.every((r) => r.ok);

          const _ok = Boolean(allTestsOk && allAstOk);
          if (PyBook.backup && typeof PyBook.backup.recordLeitner === "function") {
            PyBook.backup.recordLeitner(`ej:${ex.id}`, _ok);
          } else if (typeof PyBook.ensureBackup === "function") {
            PyBook.ensureBackup().then(() => PyBook.backup?.recordLeitner?.(`ej:${ex.id}`, _ok)).catch(() => {});
          }
          if (allTestsOk && allAstOk) {
            markExerciseSolved(ex.id);
            solvedBadge.classList.remove("hidden");
          } else if (hasHints && hl) {
            const attempts = getFailedAttemptsMap();
            const res = hl.recordFailedAttempt(attempts, ex.id);
            saveFailedAttemptsMap(res.nextState);
            refreshHintsAndGate();
          }

          let styleReport = null;
          if (typeof PyBook.runStyleCheck === "function") {
            try {
              const sRes = await PyBook.runStyleCheck(mainCode);
              if (sRes && sRes.report) styleReport = sRes.report;
            } catch {
              styleReport = null;
            }
          }
          const styleScoreClass = styleReport
            ? styleReport.score >= 90
              ? "is-great"
              : styleReport.score >= 75
                ? "is-good"
                : "is-warn"
            : "";
          const styleSectionHtml = styleReport
            ? `
            <div class="judge-section judge-style-section">
              <div class="judge-section-title">
                3. Estilo y diseño (PEP 8 · tipo style50)
                <span class="style-score-pill ${styleScoreClass}">${styleReport.score}/100</span>
              </div>
              ${
                styleReport.issues.length === 0
                  ? `<div class="judge-item"><span aria-hidden="true">✨</span> Código limpio, legible y alineado con PEP 8.</div>`
                  : `<ul class="judge-list">${styleReport.issues
                      .map(
                        (it) =>
                          `<li class="judge-item"><span aria-hidden="true">${it.severity === "warn" ? "⚠️" : "💡"}</span> ${escapeHtml(it.message)}</li>`
                      )
                      .join("")}</ul>`
              }
            </div>`
            : "";

          const passedCount = testResults.filter((r) => r.passed).length;
          const firstFailIdx = testResults.findIndex((r) => !r.passed);
          const firstFail = firstFailIdx >= 0 ? testResults[firstFailIdx] : null;
          const summaryText =
            allTestsOk && allAstOk
              ? `Aprobado: ${passedCount} de ${testResults.length} pruebas y revisión de código aprobadas.`
              : firstFail
                ? firstFail.hidden
                  ? `Prueba ${firstFailIdx + 1} de ${testResults.length} fallida: ${firstFail.hiddenCategory}.`
                  : `Prueba ${firstFailIdx + 1} de ${testResults.length} fallida (${firstFail.label}).`
                : "Revisión de código no aprobada. Revisa los requisitos.";

          const renderFailDetails = (r) => {
            if (r.hidden) {
              return `<div class="judge-item-details">Categoría: ${escapeHtml(r.hiddenCategory)}</div>`;
            }
            const details = [
              ["Entrada", r.inputs.length ? r.inputs.join(", ") : ""],
              ["Variables", r.vars && Object.keys(r.vars).length ? JSON.stringify(r.vars) : ""],
              ["Argumentos", r.args.length ? JSON.stringify(r.args) : ""],
              ["Código de prueba", r.appendCode]
            ];
            const inputLine = details.filter(([, value]) => value)
              .map(([label, value]) => `<div><strong>${escapeHtml(label)}:</strong> <code>${escapeHtml(value)}</code></div>`)
              .join("");
            const diffHtml = r.resOk ? renderLineDiffHtml(r.expected, r.actual, escapeHtml)
              : `<pre class="judge-item-error">${escapeHtml(r.actual)}</pre>`;
            const hintLine = r.diffHint ? `<div class="judge-diff-hint">💡 <strong>Pista:</strong> ${escapeHtml(r.diffHint)}</div>` : "";
            return `<div class="judge-item-details">${inputLine}${diffHtml}${hintLine}</div>`;
          };

          const primaryItems = [];
          const extraFails = [];
          testResults.forEach((r, idx) => {
            if (r.passed || idx === firstFailIdx) {
              primaryItems.push(`
                  <li class="judge-item">
                    <div><span aria-hidden="true">${r.passed ? "✅" : "❌"}</span> <span class="sr-only">${r.passed ? "Aprobado:" : "Fallido:"}</span> ${escapeHtml(r.label)}${r.hidden ? ' <span class="judge-hidden-tag">Caso oculto</span>' : ""}</div>
                    ${r.passed ? "" : renderFailDetails(r)}
                  </li>`);
            } else {
              extraFails.push(`
                  <li class="judge-item">
                    <div><span aria-hidden="true">❌</span> <span class="sr-only">Fallido:</span> ${escapeHtml(r.label)}${r.hidden ? ' <span class="judge-hidden-tag">Caso oculto</span>' : ""}</div>
                    ${renderFailDetails(r)}
                  </li>`);
            }
          });

          const extraFailsHtml = extraFails.length
            ? `<details class="judge-more-fails"><summary>Ver ${extraFails.length} fallo(s) adicional(es)</summary><ul class="judge-list">${extraFails.join("")}</ul></details>`
            : "";

          reportEl.innerHTML = `
            <div class="judge-summary ${allTestsOk && allAstOk ? "is-ok" : "is-fail"}" role="status" aria-live="polite">${escapeHtml(summaryText)}</div>
            <div class="judge-section">
              <div class="judge-section-title">1. Resultados (Casos de prueba)</div>
              <ul class="judge-list">
                ${primaryItems.join("")}
              </ul>
              ${extraFailsHtml}
            </div>
            <div class="judge-section">
              <div class="judge-section-title">2. Revisión de código (Anti-trampa)</div>
              <ul class="judge-list">
                ${astResults
                  .map(
                    (a) => `
                  <li class="judge-item">
                    <span aria-hidden="true">${a.ok ? "✅" : "❌"}</span> <span class="sr-only">${a.ok ? "Aprobado:" : "Fallido:"}</span> ${escapeHtml(a.message).replace(/`([^`]+)`/g, "<code>$1</code>")}
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
            ${styleSectionHtml}
          `;
        } catch (err) {
          reportEl.innerHTML = `<div class="judge-item" role="alert"><span aria-hidden="true">❌</span> <span class="sr-only">Error:</span> Error al evaluar: ${escapeHtml(
            err.message || String(err)
          )}</div>`;
        } finally {
          checkBtn.disabled = false;
          checkBtn.removeAttribute("aria-busy");
          checkBtn.textContent = "✓ Comprobar";
        }
      });
    });
  }

  PyBook.getSolvedSet = getSolvedSet;
  PyBook.getUsedSolutionSet = getUsedSolutionSet;
  PyBook.markExerciseSolved = markExerciseSolved;
  PyBook.clearAllJudgeStorage = clearAllJudgeStorage;
  PyBook.evaluateAstChecks = evaluateAstChecks;
  PyBook.matchTestOutput = matchTestOutput;
  PyBook.enhanceExerciseJudges = enhanceExerciseJudges;
})();
