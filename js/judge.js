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
    const py = await PyBook.ensurePyodide();
    const globals = py.toPy({
      __user_code__: code,
      __checks_json__: JSON.stringify(astChecks || [])
    });

    const analyzer = `
import ast, io, json, tokenize

def _analyze(source, checks_json):
    checks = json.loads(checks_json)
    try:
        tree = ast.parse(source)
    except SyntaxError as e:
        return json.dumps([{"ok": False, "message": f"Error de sintaxis en línea {e.lineno}: {e.msg}"}])

    has_comment = False
    try:
        for tok in tokenize.generate_tokens(io.StringIO(source).readline):
            if tok.type == tokenize.COMMENT:
                has_comment = True
                break
    except tokenize.TokenError:
        pass

    ops = set()
    calls = set()
    imports = set()
    statements = set()
    loops = set()
    var_counts = {}
    bool_ops = set()
    cmp_ops = set()
    has_fstring = False
    has_list = False
    has_dict = False
    has_tuple = False
    has_listcomp = False
    has_slice = False
    has_if = False
    has_elif = False
    has_subscript_assign = False
    hardcoded_prints = set()

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                imports.add(alias.name.split(".")[0])
        elif isinstance(node, ast.ImportFrom) and node.module:
            imports.add(node.module.split(".")[0])
        elif isinstance(node, ast.Delete):
            statements.add("del")
        elif isinstance(node, ast.For):
            loops.add("for")
        elif isinstance(node, ast.While):
            loops.add("while")
        elif isinstance(node, ast.If):
            has_if = True
            if node.orelse and len(node.orelse) == 1 and isinstance(node.orelse[0], ast.If):
                has_elif = True
        elif isinstance(node, ast.BoolOp):
            bool_ops.add(type(node.op).__name__)
        elif isinstance(node, ast.Compare):
            for op in node.ops:
                cmp_ops.add(type(op).__name__)
        elif isinstance(node, ast.List):
            has_list = True
        elif isinstance(node, ast.Dict):
            has_dict = True
        elif isinstance(node, ast.Tuple):
            has_tuple = True
        elif isinstance(node, ast.ListComp):
            has_listcomp = True
        elif isinstance(node, ast.Slice):
            has_slice = True
        elif isinstance(node, ast.BinOp):
            ops.add(type(node.op).__name__)
        elif isinstance(node, ast.AugAssign):
            ops.add(type(node.op).__name__)
            if isinstance(node.target, ast.Name):
                var_counts[node.target.id] = var_counts.get(node.target.id, 0) + 1
        elif isinstance(node, ast.Assign):
            for t in node.targets:
                if isinstance(t, ast.Name):
                    var_counts[t.id] = var_counts.get(t.id, 0) + 1
                elif isinstance(t, ast.Subscript):
                    has_subscript_assign = True
        elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name):
            var_counts[node.target.id] = var_counts.get(node.target.id, 0) + 1
        elif isinstance(node, ast.JoinedStr):
            has_fstring = True
        elif isinstance(node, ast.Call):
            if isinstance(node.func, ast.Name):
                calls.add(node.func.id)
                if node.func.id == "print":
                    for arg in node.args:
                        if isinstance(arg, ast.Constant):
                            hardcoded_prints.add(arg.value)
            elif isinstance(node.func, ast.Attribute):
                calls.add(node.func.attr)

    results = []
    for chk in checks:
        ok = True
        if "requireOps" in chk:
            ok = any(op in ops for op in chk["requireOps"])
        elif "requireCalls" in chk:
            ok = all(c in calls for c in chk["requireCalls"])
        elif "requireVars" in chk:
            ok = all(var_counts.get(v, 0) >= 1 for v in chk["requireVars"])
        elif "requireReassignVars" in chk:
            ok = all(var_counts.get(v, 0) >= 2 for v in chk["requireReassignVars"])
        elif "requireMinVars" in chk:
            ok = len(var_counts) >= chk["requireMinVars"]
        elif "requireFString" in chk:
            ok = (not chk["requireFString"]) or has_fstring
        elif "requireComment" in chk:
            ok = (not chk["requireComment"]) or has_comment
        elif "requireImports" in chk:
            ok = all(m in imports for m in chk["requireImports"])
        elif "requireLists" in chk:
            ok = (not chk["requireLists"]) or has_list
        elif "requireDicts" in chk:
            ok = (not chk["requireDicts"]) or has_dict
        elif "requireSubscriptAssign" in chk:
            ok = (not chk["requireSubscriptAssign"]) or has_subscript_assign
        elif "requireStatements" in chk:
            ok = all(s in statements for s in chk["requireStatements"])
        elif "requireLoops" in chk:
            ok = all(lp in loops for lp in chk["requireLoops"])
        elif "requireTuples" in chk:
            ok = (not chk["requireTuples"]) or has_tuple
        elif "requireListComp" in chk:
            ok = (not chk["requireListComp"]) or has_listcomp
        elif "requireSlices" in chk:
            ok = (not chk["requireSlices"]) or has_slice
        elif "requireIf" in chk:
            ok = (not chk["requireIf"]) or has_if
        elif "requireElif" in chk:
            ok = (not chk["requireElif"]) or has_elif
        elif "requireBoolOps" in chk:
            ok = all(b in bool_ops for b in chk["requireBoolOps"])
        elif "requireCmpOps" in chk:
            ok = all(c in cmp_ops for c in chk["requireCmpOps"])
        elif "forbidHardcoded" in chk:
            forbidden = set(chk["forbidHardcoded"])
            ok = len(hardcoded_prints.intersection(forbidden)) == 0
        results.append({"ok": ok, "message": chk.get("message", "Regla AST")})

    return json.dumps(results)

__ast_report__ = _analyze(__user_code__, __checks_json__)
`;

    try {
      await py.runPythonAsync(analyzer, { globals });
      return JSON.parse(globals.get("__ast_report__"));
    } finally {
      globals.destroy();
    }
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
          const inputs = usesInput ? parseUserInputs(inputsField.value) : null;
          const res = await runPythonCode(textarea.value, inputs);
          outputEl.textContent = res.output;
          if (!res.ok) outputEl.classList.add("has-error");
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
