(function () {
  "use strict";

  const chapters = window.BOOK_CHAPTERS || [];
  const modules = window.BOOK_MODULES || [];
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_PROGRESS = "pybook_progress";
  const STORAGE_SOLVED = "pybook_solved_exercises";
  const STORAGE_DRAFTS = "pybook_exercise_drafts";
  const expandedNodes = new Set();
  let pendingSectionId = null;

  const els = {
    nav: document.getElementById("chapter-nav"),
    article: document.getElementById("chapter-article"),
    topbarTitle: document.getElementById("topbar-title"),
    prevLink: document.getElementById("prev-chapter"),
    prevTitle: document.getElementById("prev-title"),
    nextLink: document.getElementById("next-chapter"),
    nextTitle: document.getElementById("next-title"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    sidebarClose: document.getElementById("sidebar-close"),
    sidebarOverlay: document.getElementById("sidebar-overlay"),
    themeToggle: document.getElementById("theme-toggle"),
    themeMenu: document.getElementById("theme-menu"),
    searchToggle: document.getElementById("search-toggle"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    progressBar: document.getElementById("progress-bar"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    runtimeStatus: document.getElementById("runtime-status"),
    exercisesCounter: document.getElementById("exercises-counter")
  };

  let currentChapterId = chapters[0]?.id || "portada";
  let pyodideInstance = null;
  let pyodideLoadingPromise = null;

  /* ========================================================================
     Temas
     ======================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function initTheme() {
    let saved = "paper";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "paper";
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
    applyTheme(saved);

    els.themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      els.themeMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeValue);
        els.themeMenu.classList.add("hidden");
      });
    });

    document.addEventListener("click", () => {
      els.themeMenu.classList.add("hidden");
    });
  }

  /* ========================================================================
     Progreso
     ======================================================================== */
  function getCompletedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify([...set]));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function buildStatusIcon(ratio) {
    if (ratio >= 1) {
      return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    if (ratio > 0) {
      const c = 37.7;
      const offset = (c * (1 - ratio)).toFixed(2);
      return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="var(--sidebar-muted)" stroke-width="1.5" opacity="0.28"/><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90 8 8)"/></svg>`;
    }
    return `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.32"/></svg>`;
  }

  function updateProgressUI() {
    const completed = getCompletedSet();
    const total = chapters.length || 1;
    const count = chapters.filter((c) => completed.has(c.id)).length;
    const pct = Math.round((count / total) * 100);

    els.progressSummary.textContent = `${pct}% (${count}/${total})`;
    els.progressBar.style.width = `${pct}%`;

    const isDone = completed.has(currentChapterId);
    els.markCompleteBtn.classList.toggle("completed", isDone);
    els.markCompleteBtn.textContent = isDone
      ? "✓ Completado"
      : "✓ Marcar como completado";

    modules.forEach((mod) => {
      const modCount = mod.chapters.filter((c) => completed.has(c.id)).length;
      const modRatio = mod.chapters.length ? modCount / mod.chapters.length : 0;
      const modIcon = els.nav.querySelector(`.nav-status-icon[data-module-status="${mod.id}"]`);
      if (modIcon) {
        modIcon.classList.toggle("is-done", modRatio >= 1);
        modIcon.classList.toggle("is-partial", modRatio > 0 && modRatio < 1);
        modIcon.innerHTML = buildStatusIcon(modRatio);
      }
    });

    chapters.forEach((ch) => {
      const ratio = completed.has(ch.id) ? 1 : 0;
      const chIcon = els.nav.querySelector(`.nav-status-icon[data-chapter-status="${ch.id}"]`);
      if (chIcon) {
        chIcon.classList.toggle("is-done", ratio >= 1);
        chIcon.innerHTML = buildStatusIcon(ratio);
      }
    });

    if (els.exercisesCounter) {
      const totalEx = Object.keys(window.BOOK_EXERCISES || {}).length;
      const solvedSet = getSolvedSet();
      const solvedCount = Object.keys(window.BOOK_EXERCISES || {}).filter((id) =>
        solvedSet.has(id)
      ).length;
      els.exercisesCounter.textContent = `Ejercicios: ${solvedCount}/${totalEx}`;
    }
  }

  /* ========================================================================
     Sidebar y Navegación
     ======================================================================== */
  function extractHeadings(html, chapterId) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return Array.from(tmp.querySelectorAll("h2")).map((h2, idx) => ({
      id: h2.id || `sec-${chapterId}-${idx + 1}`,
      text: (h2.textContent || "").trim()
    }));
  }

  function renderSidebar() {
    const activeChapter = chapters.find((c) => c.id === currentChapterId) || chapters[0];
    if (activeChapter?.moduleId) {
      expandedNodes.add(activeChapter.moduleId);
    }

    els.nav.innerHTML = modules
      .map((mod) => {
        const modExpanded = expandedNodes.has(mod.id);
        const chaptersHtml = mod.chapters
          .map((ch) => {
            const headings = extractHeadings(ch.html, ch.id);
            const hasChildren = headings.length > 0;
            const chExpanded = expandedNodes.has(ch.id);
            const subHtml = hasChildren
              ? `<div class="nav-children">${headings
                  .map(
                    (h) =>
                      `<a href="#${escapeHtml(ch.id)}" class="nav-sub-link" data-chapter-id="${escapeHtml(ch.id)}" data-section-id="${escapeHtml(h.id)}">${escapeHtml(h.text)}</a>`
                  )
                  .join("")}</div>`
              : "";

            return `
              <div class="nav-group ${chExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(ch.id)}">
                <div class="nav-row ${ch.id === currentChapterId ? "active" : ""}" data-chapter-row="${escapeHtml(ch.id)}">
                  ${
                    hasChildren
                      ? `<button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar lección">▸</button>`
                      : `<span class="nav-caret-spacer" aria-hidden="true"></span>`
                  }
                  <a href="#${escapeHtml(ch.id)}" class="nav-label" data-id="${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a>
                  <span class="nav-status-icon" data-chapter-status="${escapeHtml(ch.id)}" aria-hidden="true"></span>
                </div>
                ${subHtml}
              </div>
            `;
          })
          .join("");

        return `
          <div class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${escapeHtml(mod.id)}">
            <div class="nav-row is-module">
              <button type="button" class="nav-toggle-caret" aria-label="Expandir o colapsar módulo">▸</button>
              <button type="button" class="nav-module-btn">${escapeHtml(mod.title)}</button>
              <span class="nav-status-icon" data-module-status="${escapeHtml(mod.id)}" aria-hidden="true"></span>
            </div>
            <div class="nav-children">
              ${chaptersHtml}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function closeMobileSidebar() {
    document.body.classList.remove("sidebar-open-mobile");
    els.sidebarOverlay.classList.add("hidden");
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function initSidebarControls() {
    els.nav.addEventListener("click", (e) => {
      const caret = e.target.closest(".nav-toggle-caret");
      const modBtn = e.target.closest(".nav-module-btn");
      if (caret || modBtn) {
        e.preventDefault();
        const group = (caret || modBtn).closest(".nav-group");
        const nodeId = group?.dataset.nodeId;
        if (nodeId) {
          if (expandedNodes.has(nodeId)) {
            expandedNodes.delete(nodeId);
            group.classList.remove("is-expanded");
          } else {
            expandedNodes.add(nodeId);
            group.classList.add("is-expanded");
          }
        }
        return;
      }

      const subLink = e.target.closest(".nav-sub-link");
      if (subLink) {
        e.preventDefault();
        const chId = subLink.dataset.chapterId;
        const secId = subLink.dataset.sectionId;
        if (chId === currentChapterId) {
          scrollToSection(secId);
          closeMobileSidebar();
        } else {
          pendingSectionId = secId;
          window.location.hash = `#${chId}`;
        }
      }
    });

    els.sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        const opening = !document.body.classList.contains("sidebar-open-mobile");
        document.body.classList.toggle("sidebar-open-mobile", opening);
        els.sidebarOverlay.classList.toggle("hidden", !opening);
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });

    els.sidebarClose.addEventListener("click", closeMobileSidebar);
    els.sidebarOverlay.addEventListener("click", closeMobileSidebar);

    els.resetProgressBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_PROGRESS);
        localStorage.removeItem(STORAGE_SOLVED);
        localStorage.removeItem(STORAGE_DRAFTS);
      } catch {
        // Ignorar si el almacenamiento está restringido
      }
      renderChapter(currentChapterId);
    });
  }

  /* ========================================================================
     Pyodide (Python en el navegador)
     ======================================================================== */
  async function ensurePyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (pyodideLoadingPromise) return pyodideLoadingPromise;

    els.runtimeStatus.textContent = "Cargando Python...";

    pyodideLoadingPromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          script.onload = resolve;
          script.onerror = () => reject(new Error("No se pudo cargar Pyodide."));
          document.head.appendChild(script);
        });
      }

      const py = await window.loadPyodide();
      pyodideInstance = py;
      els.runtimeStatus.textContent = "Python 3 listo";
      return py;
    })();

    try {
      return await pyodideLoadingPromise;
    } catch (err) {
      pyodideLoadingPromise = null;
      els.runtimeStatus.textContent = "Error al cargar Python";
      throw err;
    }
  }

  async function runPythonCode(code, inputs = null) {
    const py = await ensurePyodide();
    const logs = [];

    py.setStdout({
      batched: (text) => logs.push(text)
    });
    py.setStderr({
      batched: (text) => logs.push(text)
    });

    const globals = py.toPy({ __name__: "__main__" });
    globals.set("__judge_code__", code);
    const hasCustomInputs = Array.isArray(inputs);
    if (hasCustomInputs) {
      const pyInputs = py.toPy(inputs);
      globals.set("__judge_inputs__", pyInputs);
      pyInputs.destroy();
    }

    const wrapper = hasCustomInputs
      ? `import builtins as __builtins_mod__, sys as __sys_mod__\n__sys_mod__.modules.pop("this", None)\n__orig_input__ = __builtins_mod__.input\n__input_iter__ = iter(__judge_inputs__)\ndef __judge_input__(prompt=""):\n    try:\n        return next(__input_iter__)\n    except StopIteration:\n        raise EOFError("El programa pidió más entradas con input() de las esperadas.")\n__builtins_mod__.input = __judge_input__\ntry:\n    _ns = {"__name__": "__main__"}\n    exec(compile(__judge_code__, "<ejercicio>", "exec"), _ns)\nfinally:\n    __builtins_mod__.input = __orig_input__\n`
      : `import sys as __sys_mod__\n__sys_mod__.modules.pop("this", None)\n_ns = {"__name__": "__main__"}\nexec(compile(__judge_code__, "<ejercicio>", "exec"), _ns)\n`;

    try {
      await py.runPythonAsync(wrapper, { globals });
      return {
        ok: true,
        rawOutput: logs.join("\n"),
        output: logs.length ? logs.join("\n") : "(Ejecución completada sin salida)"
      };
    } catch (err) {
      return {
        ok: false,
        rawOutput: logs.join("\n"),
        output: err.message || String(err)
      };
    } finally {
      globals.destroy();
    }
  }

  const PYTHON_TOKEN_RE =
    /(#[^\n]*)|((?:[fFrRbB]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(and|as|assert|break|case|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|match|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b|\b(print|input|int|float|str|bool|len|type|range|round|abs|sum|min|max|list|dict|set|tuple|enumerate|zip|sorted|open)\b|\b(\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|(==|!=|<=|>=|\/\/|\*\*|\+=|-=|\*=|\/=|[+\-*/%=<>])/g;

  function highlightPython(code) {
    const src = String(code || "");
    PYTHON_TOKEN_RE.lastIndex = 0;
    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = PYTHON_TOKEN_RE.exec(src)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(src.slice(lastIndex, match.index));
      }

      let cls = "";
      if (match[1] !== undefined) cls = "tok-comment";
      else if (match[2] !== undefined) cls = "tok-string";
      else if (match[3] !== undefined) cls = "tok-keyword";
      else if (match[4] !== undefined) cls = "tok-builtin";
      else if (match[5] !== undefined) cls = "tok-number";
      else if (match[6] !== undefined) cls = "tok-func";
      else if (match[7] !== undefined) cls = "tok-op";

      out += `<span class="${cls}">${escapeHtml(match[0])}</span>`;
      lastIndex = PYTHON_TOKEN_RE.lastIndex;
    }

    if (lastIndex < src.length) {
      out += escapeHtml(src.slice(lastIndex));
    }
    if (src.endsWith("\n")) {
      out += "\n";
    }
    return out;
  }

  function autoResizeTextarea(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = `${Math.max(textarea.scrollHeight, 72)}px`;
  }

  function setupHighlightedEditor(textarea) {
    const wrap = document.createElement("div");
    wrap.className = "code-editor-wrap";

    const pre = document.createElement("pre");
    pre.className = "code-highlight";
    pre.setAttribute("aria-hidden", "true");

    const codeEl = document.createElement("code");
    pre.appendChild(codeEl);

    textarea.parentNode.insertBefore(wrap, textarea);
    wrap.appendChild(pre);
    wrap.appendChild(textarea);

    const syncScroll = () => {
      pre.scrollTop = textarea.scrollTop;
      pre.scrollLeft = textarea.scrollLeft;
    };

    const sync = () => {
      codeEl.innerHTML = highlightPython(textarea.value);
      autoResizeTextarea(textarea);
      syncScroll();
    };

    textarea.addEventListener("input", sync);
    textarea.addEventListener("scroll", syncScroll);
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value =
          textarea.value.substring(0, start) +
          "    " +
          textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 4;
        sync();
      }
    });

    sync();
    return { sync };
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const header = block.querySelector(".code-block-header");
      const codeEl = block.querySelector("pre code");
      if (!codeEl) return;
      const firstLabel = header?.querySelector("span")?.textContent.trim() || "";
      if (firstLabel.endsWith(".py")) {
        codeEl.innerHTML = highlightPython(codeEl.textContent);
      }
    });
  }

  function enhanceCodePlaygrounds() {
    document.querySelectorAll(".code-playground").forEach((box) => {
      const textarea = box.querySelector(".code-editor");
      if (!textarea) return;

      const initialCode = textarea.value;
      const filename = box.dataset.filename || "codigo.py";

      const header = document.createElement("div");
      header.className = "code-header";
      header.innerHTML = `
        <span class="code-filename">${filename}</span>
        <div class="code-actions">
          <button type="button" class="code-btn copy-btn">Copiar</button>
          <button type="button" class="code-btn reset-btn">Restablecer</button>
          <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
        </div>
      `;

      const outputEl = document.createElement("pre");
      outputEl.className = "code-output hidden";

      box.insertBefore(header, textarea);
      box.appendChild(outputEl);

      const editorApi = setupHighlightedEditor(textarea);

      const copyBtn = header.querySelector(".copy-btn");
      const resetBtn = header.querySelector(".reset-btn");
      const runBtn = header.querySelector(".run-btn");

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
        textarea.value = initialCode;
        editorApi.sync();
        outputEl.classList.add("hidden");
        outputEl.textContent = "";
      });

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Ejecutando...";
        outputEl.classList.remove("hidden", "has-error");
        outputEl.textContent = "Preparando entorno Python...";

        try {
          const result = await runPythonCode(textarea.value);
          outputEl.textContent = result.output;
          if (!result.ok) {
            outputEl.classList.add("has-error");
          }
        } catch (err) {
          outputEl.classList.add("has-error");
          outputEl.textContent = err.message || String(err);
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = "▶ Ejecutar";
        }
      });
    });
  }

  /* ========================================================================
     Juez Local de Ejercicios (Pyodide + AST)
     ======================================================================== */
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
    updateProgressUI();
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

  function parseUserInputs(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.includes("\n")) {
      return trimmed.split(/\r?\n/);
    }
    return trimmed.split(",").map((s) => s.trim());
  }

  async function evaluateAstChecks(code, astChecks) {
    const py = await ensurePyodide();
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
    var_counts = {}
    has_fstring = False
    has_list = False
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
        elif isinstance(node, ast.List):
            has_list = True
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
        elif "requireSubscriptAssign" in chk:
            ok = (not chk["requireSubscriptAssign"]) or has_subscript_assign
        elif "requireStatements" in chk:
            ok = all(s in statements for s in chk["requireStatements"])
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

  /* ========================================================================
     Widgets Interactivos del Módulo 1 y Módulo 2
     ======================================================================== */
  let flowSimTimers = [];

  function initMod1FlowWidget() {
    flowSimTimers.forEach((t) => clearTimeout(t));
    flowSimTimers = [];

    const diagram = document.getElementById("m1-flow-diagram");
    const simBtn = document.getElementById("m1-flow-sim-btn");
    const statusEl = document.getElementById("m1-flow-status");
    if (!diagram || !simBtn || !statusEl) return;

    const nodes = diagram.querySelectorAll(".flow-node");
    const arrows = diagram.querySelectorAll(".flow-arrow");
    const msgs = [
      "Paso 1: El intérprete abre y lee el código fuente de hello_world.py.",
      "Paso 2: Traduce las instrucciones a bytecode y las ejecuta línea por línea.",
      "Paso 3: La PVM envía la salida 'Hello Python world!' a la pantalla."
    ];

    const clearHighlights = () => {
      nodes.forEach((n) => n.classList.remove("is-active"));
      arrows.forEach((a) => a.classList.remove("is-active"));
    };

    simBtn.addEventListener("click", () => {
      flowSimTimers.forEach((t) => clearTimeout(t));
      flowSimTimers = [];
      clearHighlights();

      [0, 1, 2].forEach((step) => {
        const t = setTimeout(() => {
          clearHighlights();
          nodes[step]?.classList.add("is-active");
          if (step > 0) arrows[step - 1]?.classList.add("is-active");
          statusEl.textContent = msgs[step];
        }, step * 600);
        flowSimTimers.push(t);
      });
    });
  }

  function initMod2Widgets() {
    // 1. Visualizador de índices (Lección 1)
    const idxCells = document.getElementById("m2-index-cells");
    const idxReadout = document.getElementById("m2-index-readout");
    if (idxCells && idxReadout) {
      const items = ["trek", "cannondale", "redline", "specialized"];
      let selected = 0;
      const renderIdx = () => {
        idxCells.innerHTML = items
          .map(
            (val, i) => `
          <button type="button" class="list-cell ${i === selected ? "is-selected" : ""}" data-idx="${i}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(val)}"</div>
            <div class="list-cell-neg">[${i - items.length}]</div>
            ${i === selected ? `<div class="list-cell-selected-tag">▲ seleccionado</div>` : ""}
          </button>`
          )
          .join("");
        const neg = selected - items.length;
        idxReadout.innerHTML = highlightPython(
          `bicicletas[${selected}] == bicicletas[${neg}] == "${items[selected]}"`
        );
      };
      idxCells.addEventListener("click", (e) => {
        const cell = e.target.closest(".list-cell");
        if (!cell) return;
        selected = Number(cell.dataset.idx);
        renderIdx();
      });
      renderIdx();
    }

    // 2. Demo de modificación en vivo (Lección 2)
    const mutBox = document.getElementById("m2-mutator-demo");
    if (mutBox) {
      const cellsEl = document.getElementById("m2-mutator-cells");
      const codeEl = document.getElementById("m2-mutator-code");
      const poppedEl = document.getElementById("m2-mutator-popped");
      let frutas = ["manzana", "uva", "mango"];
      let busy = false;

      const renderMut = (line, animIdx = -1, animCls = "", poppedVal = null) => {
        cellsEl.innerHTML = frutas.length
          ? frutas
              .map(
                (f, i) => `
            <div class="list-cell ${i === animIdx ? animCls : ""}" data-mut-idx="${i}">
              <div class="list-cell-idx">[${i}]</div>
              <div class="list-cell-val">"${escapeHtml(f)}"</div>
              <div class="list-cell-neg">[${i - frutas.length}]</div>
            </div>`
              )
              .join("")
          : `<div class="demo-code-line">[] (lista vacía)</div>`;
        codeEl.innerHTML = highlightPython(line);
        if (poppedEl) {
          poppedEl.innerHTML =
            poppedVal !== null
              ? `<span class="viz-badge is-del">Valor extraído: "${escapeHtml(poppedVal)}"</span>`
              : "";
        }
      };

      const animateRemove = (idx, onDone) => {
        const target = cellsEl.querySelector(`.list-cell[data-mut-idx="${idx}"]`);
        if (!target) {
          onDone();
          return;
        }
        busy = true;
        target.classList.add("is-removing");
        setTimeout(() => {
          busy = false;
          onDone();
        }, 240);
      };

      mutBox.addEventListener("click", (e) => {
        if (busy) return;
        const btn = e.target.closest("button[data-op]");
        if (!btn) return;
        const op = btn.dataset.op;

        if (op === "append") {
          frutas.push("kiwi");
          renderMut('frutas.append("kiwi")', frutas.length - 1, "is-added");
        } else if (op === "insert") {
          const pos = Math.min(1, frutas.length);
          frutas.splice(pos, 0, "pera");
          renderMut('frutas.insert(1, "pera")', pos, "is-added");
        } else if (op === "modify") {
          if (frutas.length) {
            frutas[0] = "fresa";
            renderMut('frutas[0] = "fresa"', 0, "is-updated");
          } else {
            renderMut("# La lista está vacía: frutas[0] daría IndexError");
          }
        } else if (op === "pop") {
          if (frutas.length) {
            const idx = frutas.length - 1;
            animateRemove(idx, () => {
              const popped = frutas.pop();
              renderMut(`eliminado = frutas.pop()  # -> "${popped}"`, -1, "", popped);
            });
          } else {
            renderMut("# La lista está vacía: pop() daría IndexError");
          }
        } else if (op === "remove") {
          const i = frutas.indexOf("uva");
          if (i !== -1) {
            animateRemove(i, () => {
              frutas.splice(i, 1);
              renderMut('frutas.remove("uva")');
            });
          } else {
            renderMut('# "uva" no está en la lista: remove("uva") daría ValueError');
          }
        } else if (op === "del") {
          if (frutas.length) {
            animateRemove(0, () => {
              frutas.splice(0, 1);
              renderMut("del frutas[0]");
            });
          } else {
            renderMut("# La lista está vacía: del frutas[0] daría IndexError");
          }
        } else if (op === "reset") {
          frutas = ["manzana", "uva", "mango"];
          renderMut('frutas = ["manzana", "uva", "mango"]');
        }
      });
      renderMut('frutas = ["manzana", "uva", "mango"]');
    }

    // 3. Demo sort() vs sorted() (Lección 3)
    const sortBox = document.getElementById("m2-sort-demo");
    if (sortBox) {
      const origBadgeEl = document.getElementById("m2-sort-orig-badge");
      const origCellsEl = document.getElementById("m2-sort-orig-cells");
      const resCellsEl = document.getElementById("m2-sort-res-cells");
      const outEl = document.getElementById("m2-sort-output");
      let autos = ["bmw", "audi", "toyota", "subaru"];

      const renderRow = (el, arr, cls = "") => {
        if (!el) return;
        el.innerHTML = arr
          .map(
            (val, i) => `
          <div class="list-cell ${cls}">
            <div class="list-cell-idx">[${i}]</div>
            <div class="list-cell-val">"${escapeHtml(val)}"</div>
          </div>`
          )
          .join("");
      };

      const renderInitial = () => {
        if (origBadgeEl) origBadgeEl.innerHTML = "";
        renderRow(origCellsEl, autos);
        if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">—</div>`;
      };

      sortBox.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-sort-op]");
        if (!btn) return;
        const op = btn.dataset.sortOp;
        if (op === "sorted") {
          const copy = [...autos].sort();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-copy">Intacta</span>`;
          renderRow(origCellsEl, autos);
          renderRow(resCellsEl, copy, "is-copy");
          outEl.innerHTML = highlightPython("resultado = sorted(autos)  # devuelve copia ordenada");
        } else if (op === "sort") {
          autos.sort();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-mod">Mutada permanentemente</span>`;
          renderRow(origCellsEl, autos, "is-updated");
          if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">None (sort() ordena en sitio y devuelve None)</div>`;
          outEl.innerHTML = highlightPython("resultado = autos.sort()  # resultado es None");
        } else if (op === "sort-rev") {
          autos.sort().reverse();
          if (origBadgeEl) origBadgeEl.innerHTML = `<span class="viz-badge is-mod">Mutada permanentemente</span>`;
          renderRow(origCellsEl, autos, "is-updated");
          if (resCellsEl) resCellsEl.innerHTML = `<div class="demo-code-line">None (sort() ordena en sitio y devuelve None)</div>`;
          outEl.innerHTML = highlightPython("resultado = autos.sort(reverse=True)  # resultado es None");
        } else if (op === "reset") {
          autos = ["bmw", "audi", "toyota", "subaru"];
          renderInitial();
          outEl.textContent = "Lista restaurada al orden original.";
        }
      });
      renderInitial();
    }

    // 4. Juego "Encuentra el error de índice" (Lección 4)
    const gameBox = document.getElementById("m2-index-game");
    if (gameBox) {
      const promptEl = document.getElementById("m2-game-prompt");
      const fbEl = document.getElementById("m2-game-feedback");
      const nextBtn = document.getElementById("m2-game-next");
      const cases = [
        { code: 'colores = ["rojo", "verde", "azul"]  ->  colores[3]', ans: "err", why: "IndexError: los índices válidos son 0, 1 y 2." },
        { code: 'colores = ["rojo", "verde", "azul"]  ->  colores[-1]', ans: "ok", why: 'Funciona: devuelve "azul" (el último elemento).' },
        { code: "vacia = []  ->  vacia[-1]", ans: "err", why: "IndexError: una lista vacía no tiene ni siquiera elemento [-1]." },
        { code: 'nums = [10, 20, 30, 40]  ->  nums[-4]', ans: "ok", why: "Funciona: -4 apunta al primer elemento (10)." }
      ];
      let cur = 0;
      const showCase = () => {
        promptEl.textContent = cases[cur].code;
        fbEl.textContent = "";
      };
      gameBox.addEventListener("click", (e) => {
        const gBtn = e.target.closest("button[data-guess]");
        if (!gBtn) return;
        const right = gBtn.dataset.guess === cases[cur].ans;
        fbEl.textContent = `${right ? "✅ ¡Correcto!" : "❌ Casi..."} ${cases[cur].why}`;
      });
      nextBtn.addEventListener("click", () => {
        cur = (cur + 1) % cases.length;
        showCase();
      });
      showCase();
    }

    // 5. Insignias y Cheat Sheet (Resumen del Módulo 2)
    const badgesEl = document.getElementById("m2-badges");
    if (badgesEl) {
      const completed = getCompletedSet();
      const solved = getSolvedSet();
      const unlocked = {
        dueno: completed.has("m2-leccion-1") && completed.has("m2-leccion-2"),
        organizador: completed.has("m2-leccion-3"),
        cazador: solved.has("ej-3-11")
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => {
        b.classList.toggle("is-unlocked", Boolean(unlocked[b.dataset.badge]));
      });
    }

    const printBtn = document.getElementById("m2-print-cheat");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const dlBtn = document.getElementById("m2-download-cheat");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const txt = [
          "HOJA DE TRUCOS - LISTAS EN PYTHON (MODULO 2)",
          "============================================",
          "lista[0] / lista[-1]         -> Acceder al primero / ultimo",
          "lista[i] = valor             -> Modificar elemento por indice",
          "lista.append(valor)          -> Agregar al final",
          "lista.insert(i, valor)       -> Insertar en posicion i",
          "del lista[i]                 -> Eliminar por indice sin devolver",
          "lista.pop([i])               -> Eliminar y devolver elemento",
          "lista.remove(valor)          -> Eliminar primera coincidencia",
          "lista.sort([reverse=True])   -> Ordenar permanentemente",
          "sorted(lista)                -> Devolver copia ordenada",
          "lista.reverse()              -> Invertir orden permanentemente",
          "len(lista)                   -> Cantidad de elementos"
        ].join("\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "python_listas_cheat_sheet.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  /* ========================================================================
     Mini Quiz del Módulo
     ======================================================================== */
  function initQuiz() {
    document.querySelectorAll(".quiz-container").forEach((quizEl) => {
      const submitBtn = quizEl.querySelector(".quiz-submit-btn");
      const resultEl = quizEl.querySelector(".quiz-result");
      if (!submitBtn || !resultEl) return;

      submitBtn.addEventListener("click", () => {
        const questions = quizEl.querySelectorAll(".quiz-question");
        let score = 0;

        questions.forEach((qEl) => {
          const expected = qEl.dataset.answer;
          const selected = qEl.querySelector("input[type='radio']:checked");
          qEl.classList.remove("is-correct", "is-wrong");
          qEl.querySelectorAll(".quiz-option").forEach((opt) => {
            opt.classList.remove("is-correct-answer");
          });

          if (selected && selected.value === expected) {
            score += 1;
            qEl.classList.add("is-correct");
          } else {
            qEl.classList.add("is-wrong");
            const correctInput = qEl.querySelector(`input[type='radio'][value='${expected}']`);
            const correctLabel = correctInput?.closest(".quiz-option");
            if (correctLabel) {
              correctLabel.classList.add("is-correct-answer");
            }
          }
        });

        resultEl.textContent = `Puntuación: ${score} / ${questions.length}`;
      });
    });
  }

  /* ========================================================================
     Renderizado de Capítulo
     ======================================================================== */
  function renderChapter(chapterId) {
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapter = chapters[safeIdx];
    if (!chapter) return;

    currentChapterId = chapter.id;
    els.article.innerHTML = chapter.html;
    els.article.querySelectorAll("h2").forEach((h2, idx) => {
      if (!h2.id) h2.id = `sec-${chapter.id}-${idx + 1}`;
    });
    els.topbarTitle.textContent = chapter.title;
    document.title = `${chapter.title} — Libro de Python`;

    if (chapter.moduleId && !expandedNodes.has(chapter.moduleId)) {
      expandedNodes.add(chapter.moduleId);
      const modGroup = els.nav.querySelector(`.nav-group[data-node-id="${chapter.moduleId}"]`);
      if (modGroup) modGroup.classList.add("is-expanded");
    }

    els.nav.querySelectorAll(".nav-row[data-chapter-row]").forEach((row) => {
      row.classList.toggle("active", row.dataset.chapterRow === chapter.id);
    });

    const prev = chapters[safeIdx - 1];
    const next = chapters[safeIdx + 1];

    if (prev) {
      els.prevLink.href = `#${prev.id}`;
      els.prevTitle.textContent = prev.title;
      els.prevLink.classList.remove("hidden");
    } else {
      els.prevLink.classList.add("hidden");
    }

    if (next) {
      els.nextLink.href = `#${next.id}`;
      els.nextTitle.textContent = next.title;
      els.nextLink.classList.remove("hidden");
    } else {
      els.nextLink.classList.add("hidden");
    }

    enhanceCodeBlocks();
    enhanceCodePlaygrounds();
    enhanceExerciseJudges();
    initMod1FlowWidget();
    initMod2Widgets();
    initQuiz();
    updateProgressUI();
    closeMobileSidebar();
    if (pendingSectionId) {
      const targetSec = pendingSectionId;
      pendingSectionId = null;
      scrollToSection(targetSec);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  /* ========================================================================
     Búsqueda
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }

  function initSearch() {
    els.searchToggle.addEventListener("click", () => {
      els.searchBar.classList.toggle("hidden");
      if (!els.searchBar.classList.contains("hidden")) {
        els.searchInput.focus();
      }
    });

    els.searchInput.addEventListener("input", () => {
      const q = els.searchInput.value.trim().toLowerCase();
      if (!q) {
        els.searchResults.innerHTML = "";
        return;
      }

      const matches = chapters
        .map((ch) => {
          const text = stripHtml(ch.html);
          const idx = text.toLowerCase().indexOf(q);
          const titleMatch = ch.title.toLowerCase().includes(q);
          if (!titleMatch && idx === -1) return null;

          const start = Math.max(0, idx - 40);
          const snippet =
            idx >= 0
              ? (start > 0 ? "..." : "") + text.slice(start, start + 120) + "..."
              : text.slice(0, 110) + "...";

          return { ch, snippet };
        })
        .filter(Boolean);

      els.searchResults.innerHTML = matches.length
        ? matches
            .map(
              ({ ch, snippet }) => `
            <a class="search-result-item" href="#${escapeHtml(ch.id)}">
              <div class="search-result-title">${escapeHtml(ch.title)}</div>
              <div class="search-result-snippet">${escapeHtml(snippet)}</div>
            </a>
          `
            )
            .join("")
        : `<div class="search-result-snippet">Sin resultados para "${escapeHtml(q)}".</div>`;
    });

    els.searchResults.addEventListener("click", (e) => {
      if (e.target.closest(".search-result-item")) {
        els.searchBar.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        els.searchBar.classList.add("hidden");
        els.themeMenu.classList.add("hidden");
        const pomoMenu = document.getElementById("pomodoro-menu");
        if (pomoMenu) pomoMenu.classList.add("hidden");
        if (document.activeElement === els.searchInput) {
          els.searchInput.blur();
        }
        return;
      }

      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "/" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        els.searchBar.classList.remove("hidden");
        els.searchInput.focus();
      } else if (e.key === "ArrowLeft" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx > 0) {
          window.location.hash = `#${chapters[idx - 1].id}`;
        }
      } else if (e.key === "ArrowRight" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx >= 0 && idx < chapters.length - 1) {
          window.location.hash = `#${chapters[idx + 1].id}`;
        }
      }
    });
  }

  /* ========================================================================
     Temporizador Pomodoro Compacto
     ======================================================================== */
  function initPomodoro() {
    const STORAGE_POMO = "pybook_pomodoro_cfg";
    const CIRC = 2 * Math.PI * 64;

    const toggleBtn = document.getElementById("pomodoro-toggle");
    const menuEl = document.getElementById("pomodoro-menu");
    const pillEl = document.getElementById("pomodoro-pill");
    const soundBtn = document.getElementById("pomo-sound-btn");
    const resetBtn = document.getElementById("pomo-reset-btn");
    const ringFg = document.getElementById("pomo-ring-progress");
    const phaseEl = document.getElementById("pomo-phase-label");
    const timeEl = document.getElementById("pomo-time-display");
    const dotsEl = document.getElementById("pomo-dots");
    const startBtn = document.getElementById("pomo-start-btn");
    const skipBtn = document.getElementById("pomo-skip-btn");
    const focusInput = document.getElementById("pomo-focus-input");
    const breakInput = document.getElementById("pomo-break-input");
    const toastEl = document.getElementById("pomodoro-toast");
    if (!toggleBtn || !menuEl) return;

    let cfg = { focusMin: 25, breakMin: 5, soundEnabled: true };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_POMO) || "{}");
      if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = saved.focusMin;
      if (saved.breakMin >= 1 && saved.breakMin <= 120) cfg.breakMin = saved.breakMin;
      if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
    } catch {
      // Ignorar si el almacenamiento está restringido
    }

    const saveCfg = () => {
      try {
        localStorage.setItem(STORAGE_POMO, JSON.stringify(cfg));
      } catch {
        // Ignorar si el almacenamiento está restringido
      }
    };

    let phase = "focus"; // "focus" | "break"
    let totalSec = cfg.focusMin * 60;
    let remainingSec = totalSec;
    let running = false;
    let hasStarted = false;
    let cycles = 0;
    let timerId = null;
    let toastTimer = null;
    let audioCtx = null;

    const unlockAudio = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      } catch {
        return null;
      }
    };

    const fmtTime = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    };

    const playChime = async () => {
      if (!cfg.soundEnabled) return;
      try {
        const ctx = unlockAudio();
        if (!ctx) return;
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        const now = ctx.currentTime;
        [523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.18);
          gain.gain.setValueAtTime(0.001, now + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.18 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 0.32);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.18);
          osc.stop(now + i * 0.18 + 0.35);
        });
      } catch {
        // Ignorar si AudioContext no está disponible
      }
    };

    const showToast = (msg) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 5000);
    };

    const renderUI = () => {
      const text = fmtTime(remainingSec);
      timeEl.textContent = text;
      pillEl.textContent = text;
      pillEl.classList.toggle("hidden", !hasStarted);
      phaseEl.textContent = phase === "focus" ? "Enfoque" : "Descanso";
      startBtn.textContent = running ? "Pausar" : "Iniciar";
      soundBtn.textContent = cfg.soundEnabled ? "🔊" : "🔇";
      focusInput.value = String(cfg.focusMin);
      breakInput.value = String(cfg.breakMin);

      const progress = totalSec > 0 ? remainingSec / totalSec : 0;
      ringFg.setAttribute("stroke-dasharray", CIRC.toFixed(2));
      ringFg.setAttribute("stroke-dashoffset", (CIRC * (1 - progress)).toFixed(2));

      dotsEl.querySelectorAll(".pomo-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-filled", idx < cycles);
      });
    };

    const stopInterval = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
    };

    const switchPhase = (notify) => {
      stopInterval();
      if (phase === "focus") {
        cycles = (cycles % 4) + 1;
        phase = "break";
        totalSec = cfg.breakMin * 60;
        if (notify) {
          playChime();
          showToast("¡Tiempo de enfoque terminado! Toma un descanso.");
        }
      } else {
        phase = "focus";
        totalSec = cfg.focusMin * 60;
        if (notify) {
          playChime();
          showToast("¡Descanso terminado! Listo para volver.");
        }
      }
      remainingSec = totalSec;
      hasStarted = false;
      renderUI();
    };

    const startTimer = () => {
      stopInterval();
      running = true;
      hasStarted = true;
      renderUI();
      timerId = setInterval(() => {
        if (remainingSec > 1) {
          remainingSec -= 1;
          renderUI();
        } else {
          remainingSec = 0;
          switchPhase(true);
        }
      }, 1000);
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      menuEl.classList.toggle("hidden");
    });

    menuEl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", () => menuEl.classList.add("hidden"));

    startBtn.addEventListener("click", () => {
      unlockAudio();
      if (running) {
        stopInterval();
        renderUI();
      } else {
        startTimer();
      }
    });

    skipBtn.addEventListener("click", () => switchPhase(false));

    resetBtn.addEventListener("click", () => {
      stopInterval();
      hasStarted = false;
      totalSec = (phase === "focus" ? cfg.focusMin : cfg.breakMin) * 60;
      remainingSec = totalSec;
      renderUI();
    });

    soundBtn.addEventListener("click", () => {
      cfg.soundEnabled = !cfg.soundEnabled;
      saveCfg();
      renderUI();
    });

    menuEl.querySelectorAll(".pomo-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.pomoMin);
        if (!mins) return;
        stopInterval();
        hasStarted = false;
        if (phase === "focus") cfg.focusMin = mins;
        else cfg.breakMin = mins;
        saveCfg();
        totalSec = mins * 60;
        remainingSec = totalSec;
        renderUI();
      });
    });

    const handleInputChange = () => {
      const f = Math.min(120, Math.max(1, Number(focusInput.value) || 25));
      const b = Math.min(120, Math.max(1, Number(breakInput.value) || 5));
      cfg.focusMin = f;
      cfg.breakMin = b;
      saveCfg();
      if (!running) {
        totalSec = (phase === "focus" ? cfg.focusMin : cfg.breakMin) * 60;
        remainingSec = totalSec;
        hasStarted = false;
      }
      renderUI();
    };

    focusInput.addEventListener("change", handleInputChange);
    breakInput.addEventListener("change", handleInputChange);

    renderUI();
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  function init() {
    initTheme();
    initPomodoro();
    renderSidebar();
    initSidebarControls();
    initSearch();

    els.markCompleteBtn.addEventListener("click", () => {
      const completed = getCompletedSet();
      if (completed.has(currentChapterId)) {
        completed.delete(currentChapterId);
      } else {
        completed.add(currentChapterId);
      }
      saveCompletedSet(completed);
      updateProgressUI();
    });

    const handleHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      renderChapter(hashId || chapters[0]?.id);
    };

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  init();
})();
