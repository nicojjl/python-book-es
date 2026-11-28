(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const STORAGE_SOLVED = "pybook_solved_exercises";
  const STORAGE_DRAFTS = "pybook_exercise_drafts";

  function getSolvedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_SOLVED);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function markExerciseSolved(exId) {
    const solved = getSolvedSet();
    solved.add(exId);
    try {
      localStorage.setItem(STORAGE_SOLVED, JSON.stringify([...solved]));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
    if (typeof PyBook.updateProgressUI === "function") {
      PyBook.updateProgressUI();
    }
  }

  function getDraftsMap() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFTS);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveExerciseDraft(exId, code) {
    try {
      const drafts = getDraftsMap();
      drafts[exId] = code;
      localStorage.setItem(STORAGE_DRAFTS, JSON.stringify(drafts));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function clearExerciseDraft(exId) {
    try {
      const drafts = getDraftsMap();
      delete drafts[exId];
      localStorage.setItem(STORAGE_DRAFTS, JSON.stringify(drafts));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function clearAllJudgeStorage() {
    try {
      localStorage.removeItem(STORAGE_SOLVED);
      localStorage.removeItem(STORAGE_DRAFTS);
    } catch {
      // Ignorar si el almacenamiento está restringido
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
      return new RegExp(test.regex).test(actual);
    }
    return actual === String(test.expectedOutput ?? "").trim();
  }

  function enhanceExerciseJudges() {
    const { escapeHtml, highlightPython, setupHighlightedEditor, runPythonCode } = PyBook;
    const exercises = window.BOOK_EXERCISES || {};
    const solvedSet = getSolvedSet();

    document.querySelectorAll(".exercise-judge").forEach((container) => {
      const exId = container.dataset.exerciseId;
      const ex = exercises[exId];
      if (!ex) return;

      const usesInput = (ex.tests || []).some((t) => (t.inputs || []).length > 0);
      const defaultInputs = usesInput ? (ex.tests[0].inputs || []).join(", ") : "";
      const isSolved = solvedSet.has(ex.id);

      container.innerHTML = `
        <div class="exercise-box">
          <div class="exercise-header-row">
            <div class="exercise-title">${escapeHtml(ex.title)}</div>
            <span class="exercise-solved-badge ${isSolved ? "" : "hidden"}">Resuelto ✓</span>
          </div>
          <p>${ex.description}</p>
          <div class="code-playground">
            <div class="code-header">
              <span class="code-filename">${escapeHtml(ex.filename || "ejercicio.py")}</span>
              <div class="code-actions">
                <button type="button" class="code-btn copy-btn">Copiar</button>
                <button type="button" class="code-btn reset-btn">Restablecer</button>
                <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
                <button type="button" class="code-btn check-btn">✓ Comprobar</button>
              </div>
            </div>
            ${
              usesInput
                ? `<div class="judge-inputs-bar">
                    <label>Entradas de prueba (una por línea o separadas por coma):</label>
                    <input type="text" class="judge-inputs-field" value="${escapeHtml(defaultInputs)}" />
                  </div>`
                : ""
            }
            <textarea class="code-editor" spellcheck="false"></textarea>
            <pre class="code-output hidden"></pre>
            <div class="judge-report hidden"></div>
          </div>
          ${
            ex.solution
              ? `<details class="exercise-solution">
                  <summary class="solution-toggle">Ver respuesta estándar</summary>
                  <div class="solution-body">
                    <div class="solution-header">
                      <span>Respuesta estándar</span>
                      <button type="button" class="code-btn load-solution-btn">Cargar en el editor</button>
                    </div>
                    <pre class="solution-code"><code>${highlightPython(ex.solution)}</code></pre>
                  </div>
                </details>`
              : ""
          }
        </div>
      `;

      const textarea = container.querySelector(".code-editor");
      const outputEl = container.querySelector(".code-output");
      const reportEl = container.querySelector(".judge-report");
      const solvedBadge = container.querySelector(".exercise-solved-badge");
      const inputsField = container.querySelector(".judge-inputs-field");
      const copyBtn = container.querySelector(".copy-btn");
      const resetBtn = container.querySelector(".reset-btn");
      const runBtn = container.querySelector(".run-btn");
      const checkBtn = container.querySelector(".check-btn");
      const loadSolutionBtn = container.querySelector(".load-solution-btn");

      const drafts = getDraftsMap();
      textarea.value =
        Object.prototype.hasOwnProperty.call(drafts, ex.id)
          ? drafts[ex.id]
          : ex.starterCode || "";
      const editorApi = setupHighlightedEditor(textarea);

      let draftTimer = null;
      textarea.addEventListener("input", () => {
        if (draftTimer) clearTimeout(draftTimer);
        draftTimer = setTimeout(() => saveExerciseDraft(ex.id, textarea.value), 300);
      });

      if (loadSolutionBtn) {
        loadSolutionBtn.addEventListener("click", () => {
          textarea.value = ex.solution;
          editorApi.sync();
          saveExerciseDraft(ex.id, textarea.value);
          outputEl.classList.add("hidden");
          reportEl.classList.add("hidden");
        });
      }

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(textarea.value);
          copyBtn.textContent = "Copiado";
          setTimeout(() => (copyBtn.textContent = "Copiar"), 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });

      resetBtn.addEventListener("click", () => {
        clearExerciseDraft(ex.id);
        textarea.value = ex.starterCode || "";
        editorApi.sync();
        outputEl.classList.add("hidden");
        reportEl.classList.add("hidden");
      });

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Ejecutando...";
        outputEl.classList.remove("hidden", "has-error");
        outputEl.textContent = "Preparando entorno Python...";
        try {
          const inputs = usesInput ? parseUserInputs(inputsField.value) : [];
          await PyBook.runWithInlineInput(textarea.value, outputEl, inputs);
        } catch (err) {
          outputEl.classList.add("has-error");
          outputEl.textContent = err.message || String(err);
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = "▶ Ejecutar";
        }
      });

      checkBtn.addEventListener("click", async () => {
        checkBtn.disabled = true;
        checkBtn.textContent = "Comprobando...";
        reportEl.classList.remove("hidden");
        reportEl.innerHTML = `<div class="judge-section-title">Evaluando código y casos de prueba...</div>`;

        try {
          const code = textarea.value;
          const testResults = [];

          for (const t of ex.tests || []) {
            const res = await runPythonCode(code, t.inputs || []);
            const passed = res.ok && matchTestOutput(res.rawOutput, t);
            const expectedText = Array.isArray(t.expectedNumericLines)
              ? t.expectedNumericLines.join("\n")
              : Array.isArray(t.expectedLines)
                ? t.expectedLines.join("\n")
                : t.expectedOutput ?? "(2 líneas distintas no vacías)";
            testResults.push({
              label: t.label,
              passed,
              inputs: t.inputs || [],
              expected: expectedText,
              actual: res.ok ? res.rawOutput.trim() || "(sin salida)" : res.output
            });
          }

          const astResults = await evaluateAstChecks(code, ex.astChecks || []);
          const allTestsOk = testResults.every((r) => r.passed);
          const allAstOk = astResults.every((r) => r.ok);

          if (allTestsOk && allAstOk) {
            markExerciseSolved(ex.id);
            solvedBadge.classList.remove("hidden");
          }

          reportEl.innerHTML = `
            <div class="judge-section">
              <div class="judge-section-title">1. Resultados (Casos de prueba)</div>
              <ul class="judge-list">
                ${testResults
                  .map(
                    (r) => `
                  <li class="judge-item">
                    <div>${r.passed ? "✅" : "❌"} ${escapeHtml(r.label)}</div>
                    ${
                      r.passed
                        ? ""
                        : `<div class="judge-item-details">${
                            r.inputs.length
                              ? `Entrada: ${escapeHtml(r.inputs.join(", "))}\n`
                              : ""
                          }Esperado: ${escapeHtml(r.expected)}\nObtenido: ${escapeHtml(r.actual)}</div>`
                    }
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
            <div class="judge-section">
              <div class="judge-section-title">2. Revisión de código (Anti-trampa)</div>
              <ul class="judge-list">
                ${astResults
                  .map(
                    (a) => `
                  <li class="judge-item">
                    ${a.ok ? "✅" : "❌"} ${escapeHtml(a.message)}
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
          `;
        } catch (err) {
          reportEl.innerHTML = `<div class="judge-item">❌ Error al evaluar: ${escapeHtml(
            err.message || String(err)
          )}</div>`;
        } finally {
          checkBtn.disabled = false;
          checkBtn.textContent = "✓ Comprobar";
        }
      });
    });
  }

  PyBook.getSolvedSet = getSolvedSet;
  PyBook.markExerciseSolved = markExerciseSolved;
  PyBook.clearAllJudgeStorage = clearAllJudgeStorage;
  PyBook.evaluateAstChecks = evaluateAstChecks;
  PyBook.matchTestOutput = matchTestOutput;
  PyBook.enhanceExerciseJudges = enhanceExerciseJudges;
})();
