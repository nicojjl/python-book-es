#!/usr/bin/env node
/**
 * Validador automático e informe de métricas para python-book-es.
 * Sin dependencias externas (solo módulos estándar de Node >= 18/20 + python3).
 *
 * Uso:
 *   node tools/validate.mjs           -> ejecuta todas las validaciones (sale != 0 si hay errores)
 *   node tools/validate.mjs --report  -> imprime el informe por lección y resumen por módulo
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";
import { PYTHON_BIN } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPORT_ONLY = process.argv.includes("--report");

const errors = [];
const warnings = [];
const skips = [];

function addError(category, detail) {
  errors.push({ category, detail });
}
function addWarning(category, detail) {
  warnings.push({ category, detail });
}
function addSkip(category, id, reason) {
  skips.push({ category, id, reason });
}

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");
}

// mantener sincronizado con js/judge.js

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
  return actual === String(test.expectedOutput ?? "").trim();
}

// ---------------------------------------------------------------------------
// 1. CARGA DE DATOS EN SANDBOX VM
// ---------------------------------------------------------------------------
function loadBookData() {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  let loaded;
  try {
    loaded = loadAllBookData(ROOT);
  } catch (err) {
    addError("carga", `Error al cargar datos del libro: ${err.message}`);
    loaded = { chapters: [], modules: [], exercises: {} };
  }
  const chapters = loaded.chapters || [];
  const modules = loaded.modules || [];
  const exercises = loaded.exercises || {};

  if (!Array.isArray(chapters) || chapters.length === 0) {
    addError("carga", "window.BOOK_CHAPTERS está vacío o no es un arreglo.");
  }
  const modIds = new Set(modules.map((m) => m.id));
  const expectedMods = ["intro", "mod-0", ...Array.from({ length: 18 }, (_, i) => `mod-${i + 1}`)];
  for (const mid of expectedMods) {
    if (!modIds.has(mid)) {
      addError("carga", `Falta el módulo '${mid}' en window.BOOK_CHAPTERS / BOOK_MODULES.`);
    }
  }
  if (!exercises || typeof exercises !== "object" || Object.keys(exercises).length === 0) {
    addError("carga", "window.BOOK_EXERCISES está vacío o no fue definido.");
  }

  return { chapters, modules, exercises, indexHtml };
}

// Extraer DEFAULT_VFS_FILES desde js/pyodide.js
function extractDefaultVfs() {
  const pyodideJs = fs.readFileSync(path.join(ROOT, "js/pyodide.js"), "utf8");
  const m = pyodideJs.match(/const\s+DEFAULT_VFS_FILES\s*=\s*(\{[\s\S]*?\n\s*\});/);
  if (!m) return {};
  try {
    return vm.runInNewContext(`(${m[1]})`);
  } catch {
    return {};
  }
}

// Extraer AST_ANALYZER_PY desde js/pyodide.worker.js
function extractAstAnalyzerPy() {
  const workerJs = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
  const m = workerJs.match(/const\s+AST_ANALYZER_PY\s*=\s*`([\s\S]*?)`;/);
  if (!m) {
    addError("ast", "No se pudo extraer AST_ANALYZER_PY desde js/pyodide.worker.js.");
    return null;
  }
  return m[1];
}

// ---------------------------------------------------------------------------
// INFORME INFORMATIVO (--report)
// ---------------------------------------------------------------------------
function countPureProseWords(html) {
  let clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<textarea[\s\S]*?<\/textarea>/gi, " ")
    .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
    .replace(/<code[\s\S]*?<\/code>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  clean = decodeHtmlEntities(clean);
  const words = clean.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g);
  return words ? words.length : 0;
}

function runReport(chapters, modules) {
  console.log("=== INFORME POR LECCIÓN ===\n");
  console.log(
    "| ID | Módulo | v2 | Palabras | h2 | Callouts | Playgrounds | Widgets | Ejercicios |"
  );
  console.log(
    "| :--- | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: |"
  );

  const modStats = new Map();

  for (const ch of chapters) {
    const words = countPureProseWords(ch.html);
    const h2 = (ch.html.match(/<h2\b/gi) || []).length;
    const callouts = (ch.html.match(/class="[^"]*\bcallout\b/gi) || []).length;
    const playgrounds = (ch.html.match(/class="[^"]*\bcode-playground\b/gi) || []).length;
    const widgets = (ch.html.match(/class="[^"]*\bviz-card\b/gi) || []).length;
    const exs = (ch.html.match(/data-exercise-id="[^"]+"/gi) || []).length;

    const isV2 = ch.v === 2;
    console.log(
      `| ${ch.id} | ${ch.moduleId} | ${isV2 ? "Sí" : "—"} | ${words} | ${h2} | ${callouts} | ${playgrounds} | ${widgets} | ${exs} |`
    );

    const st = modStats.get(ch.moduleId) || {
      title: ch.moduleTitle,
      lessons: 0,
      v2Count: 0,
      words: 0,
      h2: 0,
      callouts: 0,
      playgrounds: 0,
      widgets: 0,
      exs: 0
    };
    st.lessons += 1;
    if (isV2) st.v2Count += 1;
    st.words += words;
    st.h2 += h2;
    st.callouts += callouts;
    st.playgrounds += playgrounds;
    st.widgets += widgets;
    st.exs += exs;
    modStats.set(ch.moduleId, st);
  }

  console.log("\n=== RESUMEN POR MÓDULO ===\n");
  console.log(
    "| Módulo | Secciones | Cobertura v2 | Palabras totales | Prom./sección | h2 | Callouts | Playgrounds | Widgets | Ejercicios |"
  );
  console.log(
    "| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
  );
  let totL = 0, totV2 = 0, totW = 0, totH2 = 0, totC = 0, totP = 0, totVg = 0, totE = 0;
  for (const [mid, st] of modStats.entries()) {
    const avg = Math.round(st.words / Math.max(1, st.lessons));
    const covPct = Math.round((st.v2Count / Math.max(1, st.lessons)) * 100);
    console.log(
      `| ${mid} (${st.title}) | ${st.lessons} | ${st.v2Count}/${st.lessons} (${covPct}%) | ${st.words} | ${avg} | ${st.h2} | ${st.callouts} | ${st.playgrounds} | ${st.widgets} | ${st.exs} |`
    );
    totL += st.lessons; totV2 += st.v2Count; totW += st.words; totH2 += st.h2;
    totC += st.callouts; totP += st.playgrounds; totVg += st.widgets; totE += st.exs;
  }
  const totCovPct = ((totV2 / Math.max(1, totL)) * 100).toFixed(1);
  console.log(
    `| **TOTAL** | **${totL}** | **${totV2}/${totL} (${totCovPct}%)** | **${totW}** | **${Math.round(totW / Math.max(1, totL))}** | **${totH2}** | **${totC}** | **${totP}** | **${totVg}** | **${totE}** |`
  );
}

// ---------------------------------------------------------------------------
// 2. INTEGRIDAD DE EJERCICIOS
// ---------------------------------------------------------------------------
function validateExercisesIntegrity(chapters, exercises) {
  const seenChapterIds = new Set();
  const mountedCounts = new Map();

  for (const ch of chapters) {
    if (seenChapterIds.has(ch.id)) {
      addError("ejercicios", `ID de capítulo duplicado: '${ch.id}'.`);
    }
    seenChapterIds.add(ch.id);

    const mounts = [...ch.html.matchAll(/data-exercise-id="([^"]+)"/g)].map((m) => m[1]);
    for (const exId of mounts) {
      mountedCounts.set(exId, (mountedCounts.get(exId) || 0) + 1);
      if (!Object.prototype.hasOwnProperty.call(exercises, exId)) {
        addError("ejercicios", `Capítulo '${ch.id}' monta ejercicio inexistente '${exId}'.`);
      }
    }
  }

  for (const [key, ex] of Object.entries(exercises)) {
    if (ex.id !== key) {
      addError("ejercicios", `Clave '${key}' no coincide con ex.id '${ex.id}'.`);
    }
    const count = mountedCounts.get(key) || 0;
    if (count === 0) {
      addError("ejercicios", `Ejercicio '${key}' no está montado en ninguna lección.`);
    } else if (count > 1) {
      addError("ejercicios", `Ejercicio '${key}' está montado ${count} veces (debe ser exactamente 1).`);
    }
    if (!Array.isArray(ex.tests) || ex.tests.length === 0) {
      addError("ejercicios", `Ejercicio '${key}' no tiene arreglo 'tests' válido.`);
    }
    if (!Array.isArray(ex.astChecks)) {
      addError("ejercicios", `Ejercicio '${key}' no tiene arreglo 'astChecks'.`);
    }
  }
}

// ---------------------------------------------------------------------------
// 3, 4, 5, 6. EJECUCIÓN EN PYTHON (BATCH PARA VELOCIDAD Y AISLAMIENTO)
// ---------------------------------------------------------------------------
function runPythonBatch(tasks, vfsFiles, astAnalyzerPy, mutationSource = "") {
  const runnerCode = `
import ast, asyncio, builtins, importlib, io, json, os, shutil, sys, tempfile, traceback, types

${astAnalyzerPy || ""}
${mutationSource}

payload = json.load(sys.stdin)
vfs_default = payload["vfs"]
out_results = []

def run_code_isolated(code, inputs, extra_files, allow_top_level_await=False, cli_args=None, line_budget=None):
    tmp = tempfile.mkdtemp(prefix="pybook_val_")
    orig_cwd = os.getcwd()
    orig_path = list(sys.path)
    orig_argv = list(sys.argv)
    orig_stdout, orig_stderr = sys.stdout, sys.stderr
    orig_input = builtins.input
    orig_trace = sys.gettrace()
    buf = io.StringIO()

    def limit_lines(frame, event, arg):
        nonlocal line_budget
        if event == "line" and (frame.f_code.co_filename == "<script>" or frame.f_code.co_filename.startswith(tmp)):
            line_budget -= 1
            if line_budget <= 0:
                raise TimeoutError("Límite de pasos del análisis de mutación")
        return limit_lines
    try:
        os.chdir(tmp)
        sys.path.insert(0, tmp)
        sys.argv = ["script.py"] + [str(a) for a in (cli_args or [])]
        for fname, content in (extra_files or {}).items():
            parent = os.path.dirname(fname)
            if parent:
                os.makedirs(parent, exist_ok=True)
            with open(fname, "w", encoding="utf-8") as f:
                f.write(content)
            if fname.endswith(".py"):
                mod_name = fname[:-3].replace("/", ".")
                sys.modules.pop(mod_name, None)
        importlib.invalidate_caches()

        # Reset root logging handlers between runs
        import logging
        for h in list(logging.root.handlers):
            logging.root.removeHandler(h)
        logging.root.setLevel(logging.WARNING)

        inp_iter = iter(inputs or [])
        def fake_input(prompt=""):
            try:
                val = next(inp_iter)
                if prompt:
                    print(f"{prompt}{val}")
                return val
            except StopIteration:
                raise EOFError("EOF_NEEDS_INPUT")

        builtins.input = fake_input
        sys.stdout = buf
        sys.stderr = buf

        flags = ast.PyCF_ALLOW_TOP_LEVEL_AWAIT if allow_top_level_await else 0
        compiled = compile(code, "<script>", "exec", flags=flags)
        orig_main = sys.modules.get("__main__")
        tmp_main = types.ModuleType("__main__")
        tmp_main.__file__ = "<script>"
        sys.modules["__main__"] = tmp_main
        try:
            if line_budget is not None:
                sys.settrace(limit_lines)
            res = eval(compiled, tmp_main.__dict__)
            if asyncio.iscoroutine(res):
                asyncio.run(res)
        finally:
            if line_budget is not None:
                sys.settrace(orig_trace)
            if orig_main is not None:
                sys.modules["__main__"] = orig_main
        return {"ok": True, "output": buf.getvalue()}
    except SystemExit as e:
        return {"ok": (e.code in (0, None)), "output": buf.getvalue(), "error": f"SystemExit({e.code})"}
    except EOFError as e:
        return {"ok": False, "eof": True, "output": buf.getvalue(), "error": str(e)}
    except Exception as e:
        return {"ok": False, "output": buf.getvalue(), "error": f"{type(e).__name__}: {e}"}
    finally:
        builtins.input = orig_input
        sys.stdout, sys.stderr = orig_stdout, orig_stderr
        os.chdir(orig_cwd)
        sys.path[:] = orig_path
        sys.argv = orig_argv
        # Cleanup modules imported from tmp
        for mname, mod in list(sys.modules.items()):
            mfile = getattr(mod, "__file__", None)
            if mfile and mfile.startswith(tmp):
                sys.modules.pop(mname, None)
        shutil.rmtree(tmp, ignore_errors=True)

for task in payload["tasks"]:
    kind = task["kind"]
    if kind == "ast":
        rep = json.loads(_analyze(task["code"], json.dumps(task["checks"])))
        out_results.append({"id": task["id"], "kind": "ast", "report": rep})
    elif kind == "mutation-source":
        out_results.append({"id": task["id"], "candidates": mutation_candidates(task["code"])})
    elif kind == "exec":
        files = {}
        if task.get("useVfs"):
            files.update(vfs_default)
        if task.get("files"):
            files.update(task["files"])
        r = run_code_isolated(
            task["code"],
            task.get("inputs", []),
            files,
            allow_top_level_await=task.get("allowTopLevelAwait", False),
            cli_args=task.get("args"),
            line_budget=task.get("lineBudget")
        )
        r["id"] = task["id"]
        r["kind"] = "exec"
        out_results.append(r)

sys.stdout.write(json.dumps(out_results))
`;

  // Execute in small chunks or per-task with timeout protection
  const results = [];
  const BATCH_SIZE = 25;
  for (let i = 0; i < tasks.length; i += BATCH_SIZE) {
    const chunk = tasks.slice(i, i + BATCH_SIZE);
    const proc = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", runnerCode], {
      env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
      input: JSON.stringify({ vfs: vfsFiles, tasks: chunk }),
      encoding: "utf8",
      timeout: 30000,
      maxBuffer: 20 * 1024 * 1024
    });
    if (proc.error || proc.status !== 0) {
      // Fallback: run individually with 10s timeout so a single hanging script is isolated
      for (const t of chunk) {
        const p1 = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", runnerCode], {
      env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
          input: JSON.stringify({ vfs: vfsFiles, tasks: [t] }),
          encoding: "utf8",
          timeout: 10000,
          maxBuffer: 5 * 1024 * 1024
        });
        if (p1.error || p1.status !== 0) {
          results.push({
            id: t.id,
            kind: t.kind,
            ok: false,
            runnerFailed: true,
            error: p1.error ? p1.error.message : (p1.stderr || "Error desconocido en python3")
          });
        } else {
          results.push(...JSON.parse(p1.stdout));
        }
      }
    } else {
      results.push(...JSON.parse(proc.stdout));
    }
  }
  return results;
}

// ---------------------------------------------------------------------------
// 3. PLAYGROUNDS
// ---------------------------------------------------------------------------
function extractPlaygrounds(chapters) {
  const playgrounds = [];
  for (const ch of chapters) {
    // Match each <div class="code-playground"...> up to the next sibling/end
    const pgRegex = /<div\s+class="code-playground"([^>]*)>([\s\S]*?)<\/div>\s*(?=\n|<|$)/g;
    // More reliable: find start indices of <div class="code-playground"
    const starts = [...ch.html.matchAll(/<div\s+class="code-playground"([^>]*)>/g)];
    for (let i = 0; i < starts.length; i++) {
      const attrs = starts[i][1];
      const startIdx = starts[i].index;
      // Walk div depth to find matching closing </div>
      let depth = 0;
      let pos = startIdx;
      const tagRe = /<\/?div\b[^>]*>/gi;
      tagRe.lastIndex = startIdx;
      let endIdx = ch.html.length;
      let m;
      while ((m = tagRe.exec(ch.html)) !== null) {
        if (m[0].startsWith("</")) depth -= 1;
        else depth += 1;
        if (depth === 0) {
          endIdx = m.index + m[0].length;
          break;
        }
      }
      const block = ch.html.slice(startIdx, endIdx);
      const useVfs = /data-vfs="true"/i.test(attrs);
      const expErrMatch = attrs.match(/data-expected-error="([^"]+)"/i);
      const expectedError = expErrMatch ? expErrMatch[1].trim() : null;
      const argsMatch = attrs.match(/data-args=(?:"([^"]*)"|'([^']*)')/i);
      let args = null;
      if (argsMatch) {
        const rawArgs = decodeHtmlEntities(argsMatch[1] ?? argsMatch[2] ?? "").trim();
        if (rawArgs.startsWith("[")) {
          try {
            const parsed = JSON.parse(rawArgs);
            if (Array.isArray(parsed)) args = parsed.map((x) => String(x));
          } catch {}
        }
      }
      const inputsMatch = attrs.match(/data-inputs="([^"]*)"/i);
      let inputs = [];
      if (inputsMatch) {
        const rawInp = decodeHtmlEntities(inputsMatch[1]).trim();
        if (rawInp.startsWith("[")) {
          try {
            const parsed = JSON.parse(rawInp);
            if (Array.isArray(parsed)) inputs = parsed.map((x) => String(x));
          } catch {
            inputs = rawInp.split("|");
          }
        } else if (rawInp.length > 0) {
          inputs = rawInp.split("|");
        }
      }
      const defaultFileMatch = attrs.match(/data-filename="([^"]+)"/);
      const defaultFile = defaultFileMatch ? defaultFileMatch[1] : `playground_${i + 1}.py`;

      const tas = [...block.matchAll(/<textarea\b([^>]*)>([\s\S]*?)<\/textarea>/gi)];
      if (tas.length === 0) continue;

      const files = {};
      let mainFile = null;
      let mainCode = "";
      tas.forEach((ta, idx) => {
        const taAttrs = ta[1];
        const fnMatch = taAttrs.match(/data-file="([^"]+)"/);
        const fn = fnMatch ? fnMatch[1] : (idx === 0 ? defaultFile : `file_${idx + 1}.py`);
        const code = decodeHtmlEntities(ta[2]);
        const isMain = /data-main="true"/i.test(taAttrs);
        if (isMain || (mainFile === null && idx === 0)) {
          mainFile = fn;
          mainCode = code;
        }
        files[fn] = code;
      });
      // For multi-file playgrounds without explicit data-main, app.js uses editors[0]
      const extraFiles = {};
      for (const [fn, c] of Object.entries(files)) {
        if (fn !== mainFile) extraFiles[fn] = c;
      }

      playgrounds.push({
        id: `${ch.id}::${mainFile}`,
        chapterId: ch.id,
        file: mainFile,
        code: mainCode,
        extraFiles,
        useVfs,
        expectedError,
        inputs,
        args
      });
    }
  }
  return playgrounds;
}

// ---------------------------------------------------------------------------
// 7. ESTRUCTURA HTML
// ---------------------------------------------------------------------------
function validateHtmlStructure(chapters) {
  const validChapterIds = new Set(chapters.map((c) => c.id));
  const widgetsDir = path.join(ROOT, "js/widgets");
  const widgetsJs = fs
    .readdirSync(widgetsDir)
    .filter((f) => f.endsWith(".js"))
    .sort()
    .map((f) => fs.readFileSync(path.join(widgetsDir, f), "utf8"))
    .join("\n");

  for (const ch of chapters) {
    const html = ch.html;

    // 7a. Título del índice vs <h1>
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (!h1Match) {
      addError("html-h1", `Capítulo '${ch.id}' no tiene etiqueta <h1>.`);
    } else {
      const h1Text = decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
      if (/\(Extra/i.test(h1Text) || /\(Extra/i.test(ch.title)) {
        addError("html-h1", `Capítulo '${ch.id}' conserva rótulo "(Extra...)" en title/h1: "${h1Text}".`);
      }
      if (ch.id !== "portada" && !ch.id.endsWith("-resumen")) {
        // Normalizar prefijos "Módulo N · Lección K: " / "Lección K — " / "Lección K. "
        const normTitle = ch.title.replace(/^Lección\s+\d+[.:—–-]\s*/i, "").trim();
        const normH1 = h1Text
          .replace(/^Módulo\s+\d+\s*[·.:-]\s*/i, "")
          .replace(/^Lección\s+\d+\s*[.:—–-]\s*/i, "")
          .trim();
        if (normTitle !== normH1) {
          addError(
            "html-h1",
            `Capítulo '${ch.id}': desalineación title vs h1 -> title="${normTitle}" vs h1="${normH1}".`
          );
        }
      }
    }

    // 7b. Resúmenes deben usar <h2>
    if (ch.id.endsWith("-resumen")) {
      const h2Count = (html.match(/<h2\b/gi) || []).length;
      const h3Count = (html.match(/<h3\b/gi) || []).length;
      if (h2Count === 0 && h3Count > 0) {
        addError("html-resumen", `Resumen '${ch.id}' usa <h3> (${h3Count}) en lugar de <h2>.`);
      }
    }

    // 7c. Sin $...$ LaTeX residual (fuera de <textarea>)
    const htmlNoTa = html.replace(/<textarea[\s\S]*?<\/textarea>/gi, "");
    const latexMatches = [...htmlNoTa.matchAll(/\$([^$\n]{1,60})\$/g)];
    for (const lm of latexMatches) {
      const inner = lm[1];
      // Ignorar dinero real tipo "$10 ... $20" o f-strings con ${...}
      if (/^\{/.test(inner) || /^\d/.test(inner) || /\s->\s/.test(inner)) continue;
      if (/[O(n)VElg^_\\]|^pi$|^n$|^k$/.test(inner)) {
        addError("html-latex", `Capítulo '${ch.id}' contiene LaTeX literal: ${lm[0]}`);
      }
    }

    // 7d. IDs duplicados dentro de la misma lección
    const idCounts = new Map();
    for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
      const idVal = m[1];
      idCounts.set(idVal, (idCounts.get(idVal) || 0) + 1);
    }
    for (const [idVal, cnt] of idCounts.entries()) {
      if (cnt > 1) {
        addError("html-id-dup", `Capítulo '${ch.id}' tiene id HTML duplicado '${idVal}' (${cnt} veces).`);
      }
    }

    // 7e. Widget IDs id="mNN-..." sin handler en js/widgets*.js
    for (const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="(m\d+-[^"]+)"[^>]*>/gi)) {
      const tag = m[1].toLowerCase();
      const wid = m[2];
      if (tag === "table") continue;
      if (widgetsJs.includes(wid)) continue;
      // Permitir contenedor wrapper si usa <details> nativo o si contiene IDs hijos manejados por widgets*.js
      const snippet = html.slice(m.index, m.index + 1200);
      const childIds = [...snippet.matchAll(/\bid="(m\d+-[^"]+)"/g)].map((x) => x[1]).filter((x) => x !== wid);
      if (childIds.some((cid) => widgetsJs.includes(cid)) || /<details\b/i.test(snippet.slice(0, 400))) {
        continue;
      }
      addError("html-widget", `Capítulo '${ch.id}' referencia id='${wid}' sin handler en js/widgets*.js.`);
    }

    // 7f. Quiz: data-answer válido y name de radios único (con balanceo real de <div>)
    const quizNames = new Set();
    const qStarts = [...html.matchAll(/<div\s+class="quiz-(?:question|q)"([^>]*)>/gi)];
    for (let qi = 0; qi < qStarts.length; qi++) {
      const attrs = qStarts[qi][1];
      let depth = 0;
      const tagRe = /<\/?div\b[^>]*>/gi;
      tagRe.lastIndex = qStarts[qi].index;
      let endIdx = html.length;
      let tm;
      while ((tm = tagRe.exec(html)) !== null) {
        if (tm[0].startsWith("</")) depth -= 1;
        else depth += 1;
        if (depth === 0) {
          endIdx = tm.index + tm[0].length;
          break;
        }
      }
      const body = html.slice(qStarts[qi].index, endIdx);
      const ansMatch = attrs.match(/data-answer="([^"]+)"/);
      const radios = [...body.matchAll(/<input\b[^>]*type="radio"[^>]*>/gi)];
      const values = radios.map((r) => (r[0].match(/value="([^"]+)"/) || [])[1]).filter(Boolean);
      const names = new Set(radios.map((r) => (r[0].match(/name="([^"]+)"/) || [])[1]).filter(Boolean));
      if (!ansMatch || !values.includes(ansMatch[1])) {
        addError(
          "html-quiz",
          `Capítulo '${ch.id}' pregunta #${qi + 1}: data-answer="${ansMatch ? ansMatch[1] : ""}" no coincide con opciones [${values.join(", ")}].`
        );
      }
      if (names.size !== 1) {
        addError("html-quiz", `Capítulo '${ch.id}' pregunta #${qi + 1}: los radios deben compartir exactamente 1 atributo name.`);
      } else {
        const rname = [...names][0];
        if (quizNames.has(rname)) {
          addError("html-quiz", `Capítulo '${ch.id}' pregunta #${qi + 1}: atributo name="${rname}" repetido en el mismo capítulo.`);
        }
        quizNames.add(rname);
      }
    }

    // 7g. Quizzes diagnósticos (data-diagnostic="true"): toda pregunta debe tener data-lesson válido
    if (/data-diagnostic="true"/i.test(html)) {
      const diagStarts = [...html.matchAll(/<div\s+class="quiz-question"([^>]*)>/gi)];
      diagStarts.forEach((ds, idx) => {
        const lm = ds[1].match(/data-lesson="([^"]+)"/i);
        if (!lm) {
          addError("html-diagnostic", `Diagnóstico '${ch.id}' pregunta #${idx + 1}: falta atributo data-lesson.`);
        } else if (!validChapterIds.has(lm[1])) {
          addError("html-diagnostic", `Diagnóstico '${ch.id}' pregunta #${idx + 1}: data-lesson="${lm[1]}" no existe en BOOK_CHAPTERS.`);
        }
      });
    }
  }
}


// ---------------------------------------------------------------------------
// 7b. VALIDACIÓN ESTRICTA DE PLANTILLA v2 (solo capítulos con v: 2)
// ---------------------------------------------------------------------------
function validateV2Lessons(chapters, exercises) {
  for (const ch of chapters) {
    if (ch.v !== 2) continue;
    const html = ch.html;

    // .lesson-meta completo (objetivos, prerrequisitos con enlace, tiempo estimado)
    const metaMatch = html.match(/<section[^>]*class="[^"]*\blesson-meta\b[^"]*"[^>]*>([\s\S]*?)<\/section>/i);
    if (!metaMatch) {
      addError("v2-meta", `Lección v2 '${ch.id}' no tiene bloque .lesson-meta.`);
    } else {
      const metaBody = metaMatch[1];
      const objCount = (metaBody.match(/<li\b/gi) || []).length;
      if (objCount < 3 || objCount > 5) {
        addError("v2-meta", `Lección v2 '${ch.id}': .lesson-meta debe tener 3–5 objetivos (tiene ${objCount}).`);
      }
      if (!/Tiempo estimado/i.test(metaBody)) {
        addError("v2-meta", `Lección v2 '${ch.id}': .lesson-meta debe indicar el tiempo estimado.`);
      }
      if (!/<a\s+href="#[^"]+"/i.test(metaBody)) {
        addError("v2-meta", `Lección v2 '${ch.id}': .lesson-meta debe enlazar al menos un prerrequisito.`);
      }
    }

    // >= 2 h2
    const h2Count = (html.match(/<h2\b/gi) || []).length;
    if (h2Count < 2) {
      addError("v2-estructura", `Lección v2 '${ch.id}' debe tener >= 2 encabezados <h2> (tiene ${h2Count}).`);
    }

    // >= 1 bloque Predice
    const predictCount = (html.match(/class="[^"]*\bpredict-box\b/gi) || []).length;
    if (predictCount < 1) {
      addError("v2-predice", `Lección v2 '${ch.id}' debe incluir al menos 1 bloque .predict-box.`);
    }

    // >= 2 trampas comunes
    const trapCount = (html.match(/class="[^"]*\bcallout-trap\b/gi) || []).length;
    if (trapCount < 2) {
      addError("v2-trampas", `Lección v2 '${ch.id}' debe incluir >= 2 trampas comunes (.callout-trap); tiene ${trapCount}.`);
    }

    // Mini-quiz de 3 preguntas (o 16 en diagnóstico / 10 en exámenes) con feedback por opción
    const qMatches = [...html.matchAll(/<div\s+class="quiz-question"[^>]*>([\s\S]*?)<div\s+class="quiz-feedback"/gi)];
    const expectedQ = ch.id === "mdiag-inicial" ? 16 : /^mexam-(?!competencias)/.test(ch.id) ? 10 : 3;
    if (qMatches.length !== expectedQ) {
      addError("v2-quiz", `Lección v2 '${ch.id}' debe tener un mini-quiz de exactamente ${expectedQ} preguntas (tiene ${qMatches.length}).`);
    } else {
      qMatches.forEach((qm, idx) => {
        const opts = [...qm[1].matchAll(/<label\s+class="quiz-option"([^>]*)>/gi)];
        const withFb = opts.filter((o) => /data-feedback="[^"]+"/i.test(o[1]));
        if (opts.length === 0 || withFb.length !== opts.length) {
          addError("v2-quiz", `Lección v2 '${ch.id}' pregunta #${idx + 1}: todas las opciones deben tener data-feedback.`);
        }
      });
    }

    // Playgrounds: 3-4 por lección v2 salvo noCodeExercises: true o playgroundCountExemption con motivo
    const pgCount = (html.match(/class="[^"]*\bcode-playground\b/gi) || []).length;
    const hasPgExemption =
      ch.noCodeExercises === true ||
      (typeof ch.playgroundCountExemption === "string" && ch.playgroundCountExemption.trim().length > 0);
    if (!hasPgExemption && (pgCount < 3 || pgCount > 4)) {
      addError(
        "v2-playgrounds",
        `Lección v2 '${ch.id}' tiene ${pgCount} playgrounds (rango requerido: 3–4, o exención explícita playgroundCountExemption).`
      );
    }

    // Palabras de prosa pura en 900-1300
    const words = countPureProseWords(html);
    if (words < 900 || words > 1300) {
      addError("v2-palabras", `Lección v2 '${ch.id}' tiene ${words} palabras de prosa (rango requerido: 900–1300).`);
    }

    // Ejercicios montados: >= 2 ejercicios (salvo lecciones conceptuales con noCodeExercises: true)
    const mountedIds = [...html.matchAll(/data-exercise-id="([^"]+)"/g)].map((m) => m[1]);
    if (ch.noCodeExercises !== true && mountedIds.length < 2) {
      addError("v2-ejercicios", `Lección v2 '${ch.id}' debe montar al menos 2 ejercicios (tiene ${mountedIds.length}).`);
    }
    for (const exId of mountedIds) {
      const ex = exercises[exId];
      if (!ex) continue;
      if (!Array.isArray(ex.hints) || ex.hints.length < 3) {
        addError("v2-ejercicios", `Ejercicio '${exId}' (en v2 '${ch.id}') debe tener >= 3 pistas en 'hints'.`);
      }
      const hasNoInputExemption =
        ex.noVariableInput === true &&
        typeof ex.noVariableInputReason === "string" &&
        ex.noVariableInputReason.trim().length > 0;
      if (hasNoInputExemption) {
        if (!Array.isArray(ex.tests) || ex.tests.length < 1) {
          addError("v2-ejercicios", `Ejercicio '${exId}' (noVariableInput) debe tener al menos 1 test de salida exacta.`);
        }
        if (!Array.isArray(ex.astChecks) || ex.astChecks.length < 1) {
          addError("v2-ejercicios", `Ejercicio '${exId}' (noVariableInput) debe incluir astChecks para impedir hardcoding.`);
        }
      } else {
        if (!Array.isArray(ex.tests) || ex.tests.length < 3) {
          addError("v2-ejercicios", `Ejercicio '${exId}' (en v2 '${ch.id}') debe tener >= 3 tests distintos o exención noVariableInput: true con justificación.`);
        } else if (!ex.tests.some((t) => Boolean(t.hidden))) {
          addError("v2-ejercicios", `Ejercicio '${exId}' (en v2 '${ch.id}') debe tener al menos 1 test oculto (hidden: true).`);
        }
      }
      if (![1, 2, 3].includes(Number(ex.level))) {
        addError("v2-ejercicios", `Ejercicio '${exId}' (en v2 '${ch.id}') debe definir 'level' (1, 2 o 3).`);
      }
    }
  }
}


// ---------------------------------------------------------------------------
// 7c. CONSISTENCIA DE CIFRAS EN index.html Y README.md
// ---------------------------------------------------------------------------
function validateDocCounts(modules, exercises) {
  const realExercises = Object.keys(exercises).length;
  const realModules = modules.filter((m) => m.id !== "intro").length;

  for (const rel of ["index.html", "README.md"]) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) continue;
    const content = fs.readFileSync(full, "utf8");
    for (const m of content.matchAll(/(\d+)\s+ejercicios\b/gi)) {
      const num = Number(m[1]);
      if (num !== realExercises) {
        addError(
          "doc-cifras",
          `${rel} menciona '${m[0]}', pero el total real en BOOK_EXERCISES es ${realExercises}.`
        );
      }
    }
    for (const m of content.matchAll(/(\d+)\s+módulos\b/gi)) {
      const num = Number(m[1]);
      if (num !== realModules) {
        addError(
          "doc-cifras",
          `${rel} menciona '${m[0]}', pero el total real de módulos (excluyendo intro) es ${realModules}.`
        );
      }
    }
  }
}

// ---------------------------------------------------------------------------
// MAIN
// ---------------------------------------------------------------------------
const { chapters, modules, exercises } = loadBookData();

if (REPORT_ONLY) {
  runReport(chapters, modules);
  process.exit(0);
}

const vfsFiles = extractDefaultVfs();
const astAnalyzerPy = extractAstAnalyzerPy();

validateExercisesIntegrity(chapters, exercises);
validateHtmlStructure(chapters);
validateV2Lessons(chapters, exercises);
validateDocCounts(modules, exercises);

// Prepare Python tasks: Playgrounds, Solutions vs Tests, Solutions vs AST, Starter vs Tests
const playgrounds = extractPlaygrounds(chapters);
const pgTasks = [];
for (const pg of playgrounds) {
  pgTasks.push({
    id: `pg::${pg.id}`,
    kind: "exec",
    code: pg.code,
    files: pg.extraFiles,
    useVfs: pg.useVfs,
    inputs: pg.inputs || [],
    args: pg.args || null,
    allowTopLevelAwait: true,
    meta: pg
  });
}

const solTestTasks = [];
const astTasks = [];
const starterTasks = [];

for (const [exId, ex] of Object.entries(exercises)) {
  if (typeof ex.description !== "string" || !ex.description.trim()) {
    errors.push(`Ejercicio ${ex.id || exId}: falta el campo 'description' no vacío (no usar solo 'prompt').`);
  } else if (ex.description.includes("`")) {
    errors.push(`Ejercicio ${ex.id || exId}: 'description' contiene backticks Markdown crudos; usa <code>...</code>.`);
  }
  const isMulti = Boolean(ex.solutionFiles && typeof ex.solutionFiles === "object");
  const fileNames = isMulti ? Object.keys(ex.solutionFiles) : [ex.filename || "ejercicio.py"];
  const mainFile = ex.mainFile || (isMulti ? fileNames[fileNames.length - 1] : fileNames[0]);
  const mainSol = isMulti ? ex.solutionFiles[mainFile] : ex.solution || "";
  const extraSolFiles = {};
  if (isMulti) {
    for (const [fn, c] of Object.entries(ex.solutionFiles)) {
      if (fn !== mainFile) extraSolFiles[fn] = c;
    }
  }

  // AST checks
  if (Array.isArray(ex.astChecks) && ex.astChecks.length > 0) {
    astTasks.push({
      id: `ast::${exId}`,
      kind: "ast",
      code: mainSol,
      checks: ex.astChecks,
      exId
    });
  }

  // Solution vs Tests
  (ex.tests || []).forEach((t, ti) => {
    solTestTasks.push({
      id: `sol::${exId}::${ti}`,
      kind: "exec",
      code: applyTestVars(mainSol, t.vars) + (t.appendCode ? "\n\n" + String(t.appendCode).trim() + "\n" : ""),
      files: t.filesOverride ? { ...extraSolFiles, ...t.filesOverride } : extraSolFiles,
      useVfs: Boolean(ex.useVfs),
      inputs: t.inputs || [],
      args: t.args || null,
      allowTopLevelAwait: true,
      exId,
      testIdx: ti,
      test: t
    });
  });

  // Starter vs Tests
  const isMultiStarter = Boolean(ex.starterFiles && typeof ex.starterFiles === "object");
  const mainStarter = isMultiStarter ? ex.starterFiles[mainFile] || "" : ex.starterCode || "";
  const extraStarterFiles = {};
  if (isMultiStarter) {
    for (const [fn, c] of Object.entries(ex.starterFiles)) {
      if (fn !== mainFile) extraStarterFiles[fn] = c;
    }
  }
  (ex.tests || []).forEach((t, ti) => {
    starterTasks.push({
      id: `starter::${exId}::${ti}`,
      kind: "exec",
      code: applyTestVars(mainStarter, t.vars) + (t.appendCode ? "\n\n" + String(t.appendCode).trim() + "\n" : ""),
      files: t.filesOverride ? { ...extraStarterFiles, ...t.filesOverride } : extraStarterFiles,
      useVfs: Boolean(ex.useVfs),
      inputs: t.inputs || [],
      args: t.args || null,
      allowTopLevelAwait: true,
      exId,
      testIdx: ti,
      test: t
    });
  });
}

if (process.argv.includes("--mutation")) {
  const { auditMutations } = await import("./test-mutation.mjs");
  const sources = new URL("./mutation-candidates.py", import.meta.url);
  const engine = (tasks, mutationSource) => runPythonBatch(tasks, vfsFiles, astAnalyzerPy, mutationSource);
  const good = await auditMutations({
    exercises, chapters, solTestTasks, astTasks, engine, matchTestOutput, applyTestVars,
    mutationSource: fs.readFileSync(sources, "utf8")
  });
  process.exit(good ? 0 : 1);
}

// Run playgrounds
const INTENTIONAL_ERROR_PLAYGROUNDS = new Map();

const pgResults = runPythonBatch(pgTasks, vfsFiles, astAnalyzerPy);
let pgPass = 0;
let pgSkip = 0;
let pgFail = 0;
pgResults.forEach((r, idx) => {
  const pg = pgTasks[idx].meta;
  if (pg.expectedError) {
    if (!r.ok && String(r.error || "").startsWith(`${pg.expectedError}:`)) {
      pgPass += 1;
    } else {
      pgFail += 1;
      addError(
        "playground",
        `${pg.id} esperaba error '${pg.expectedError}', pero obtuvo: ${r.ok ? "(ejecución sin error)" : r.error}`
      );
    }
  } else if (r.ok) {
    pgPass += 1;
  } else if (r.eof) {
    pgSkip += 1;
    addSkip("playground", pg.id, "Requiere entrada interactiva con input().");
  } else if (INTENTIONAL_ERROR_PLAYGROUNDS.has(pg.id) && !String(r.error || "").startsWith("SyntaxError")) {
    pgSkip += 1;
    addSkip("playground", pg.id, INTENTIONAL_ERROR_PLAYGROUNDS.get(pg.id));
  } else {
    pgFail += 1;
    addError("playground", `${pg.id} falló: ${r.error}`);
  }
});

// Run AST checks
const astResults = runPythonBatch(astTasks, vfsFiles, astAnalyzerPy);
let astPass = 0;
let astFail = 0;
astResults.forEach((r, idx) => {
  const exId = astTasks[idx].exId;
  if (!r.report || !Array.isArray(r.report)) {
    astFail += 1;
    addError("ast", `${exId}: fallo ejecutando analizador AST (${r.error || "sin reporte"}).`);
    return;
  }
  const failed = r.report.filter((c) => !c.ok);
  if (failed.length > 0) {
    astFail += 1;
    for (const f of failed) {
      addError("ast", `${exId}: solución no cumple astCheck -> ${f.message}`);
    }
  } else {
    astPass += 1;
  }
});

// Run Solution vs Tests
const solResults = runPythonBatch(solTestTasks, vfsFiles, astAnalyzerPy);
let solTestPass = 0;
let solTestFail = 0;
solResults.forEach((r, idx) => {
  const meta = solTestTasks[idx];
  const matched = r.ok && matchTestOutput(r.output || "", meta.test);
  if (matched) {
    solTestPass += 1;
  } else {
    solTestFail += 1;
    const reason = r.ok
      ? `salida no coincide (obtenido: ${JSON.stringify((r.output || "").trim().slice(0, 120))})`
      : `error de ejecución: ${r.error}`;
    addError("solucion", `${meta.exId} [test ${meta.testIdx + 1}: "${meta.test.label}"]: ${reason}`);
  }
});

// Run Starter vs Tests (WARNING only if ALL tests pass)
const starterResults = runPythonBatch(starterTasks, vfsFiles, astAnalyzerPy);
const starterByEx = new Map();
starterResults.forEach((r, idx) => {
  const meta = starterTasks[idx];
  const passed = r.ok && matchTestOutput(r.output || "", meta.test);
  if (!starterByEx.has(meta.exId)) starterByEx.set(meta.exId, []);
  starterByEx.get(meta.exId).push(passed);
});
for (const [exId, arr] of starterByEx.entries()) {
  if (arr.length > 0 && arr.every(Boolean)) {
    addWarning("starter", `${exId}: el starterCode ya pasa todos los tests sin modificarlo.`);
  }
}

// Summary Output
console.log("=== RESULTADO DE VALIDACIÓN (python-book-es) ===");
console.log(`Capítulos cargados: ${chapters.length} | Ejercicios: ${Object.keys(exercises).length}`);
console.log(`Playgrounds: ${pgPass} pasaron, ${pgFail} fallaron, ${pgSkip} SKIP (total ${playgrounds.length})`);
console.log(`Soluciones vs Tests: ${solTestPass} pasaron, ${solTestFail} fallaron (total ${solTestTasks.length})`);
console.log(`Soluciones vs AST: ${astPass} pasaron, ${astFail} fallaron (total ${astTasks.length})`);
console.log(`Advertencias (WARNINGS): ${warnings.length}`);
console.log(`Omitidos (SKIP): ${skips.length}`);
console.log(`Errores totales: ${errors.length}\n`);

if (skips.length > 0) {
  console.log("--- SKIP ---");
  for (const s of skips) {
    console.log(`  [SKIP:${s.category}] ${s.id}: ${s.reason}`);
  }
  console.log("");
}

if (warnings.length > 0) {
  console.log("--- WARNINGS ---");
  for (const w of warnings) {
    console.log(`  [WARN:${w.category}] ${w.detail}`);
  }
  console.log("");
}

if (errors.length > 0) {
  console.log("--- ERRORES ---");
  for (const e of errors) {
    console.log(`  [ERR:${e.category}] ${e.detail}`);
  }
  process.exit(1);
}

console.log("✅ Validación completada sin errores.");
process.exit(0);
