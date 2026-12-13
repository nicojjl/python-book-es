#!/usr/bin/env node
/**
 * Mutation testing para los 376 ejercicios de python-book-es.
 * Usa el mismo motor de ejecución y AST que tools/validate.mjs y js/judge.js.
 *
 * Uso:
 *   node tools/test-mutation.mjs              -> ejecuta y falla si el score global < MIN_SCORE
 *   node tools/test-mutation.mjs --report     -> imprime detalle completo por módulo y huecos
 *   node tools/test-mutation.mjs --json FILE  -> guarda reporte JSON en FILE
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { loadAllBookData } from "./load-book.mjs";
import { PYTHON_BIN } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPORT = process.argv.includes("--report");
const JSON_IDX = process.argv.indexOf("--json");
const JSON_OUT = JSON_IDX !== -1 ? process.argv[JSON_IDX + 1] : null;
const MIN_SCORE = 90.0; // Umbral mínimo de mutación (%)

// ---------------------------------------------------------------------------
// Helpers sincronizados con tools/validate.mjs y js/judge.js
// ---------------------------------------------------------------------------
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

function extractAstAnalyzerPy() {
  const workerJs = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
  const m = workerJs.match(/const\s+AST_ANALYZER_PY\s*=\s*`([\s\S]*?)`;/);
  if (!m) throw new Error("No se pudo extraer AST_ANALYZER_PY desde js/pyodide.worker.js");
  return m[1];
}

// ---------------------------------------------------------------------------
// Generador de mutantes en Python (AST + trampas típicas)
// ---------------------------------------------------------------------------
const MUTATOR_PY = `
import ast, copy, json, re, sys
sys.stdin.reconfigure(encoding='utf-8')
sys.stdout.reconfigure(encoding='utf-8')

def safe_unparse(tree):
    try:
        return ast.unparse(tree)
    except Exception:
        return None

def gen_lt_to_le(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    class T(ast.NodeTransformer):
        def visit_Compare(self, node):
            nonlocal changed
            self.generic_visit(node)
            if not changed:
                new_ops = []
                for op in node.ops:
                    if not changed and isinstance(op, ast.Lt):
                        new_ops.append(ast.LtE()); changed = True
                    elif not changed and isinstance(op, ast.LtE):
                        new_ops.append(ast.Lt()); changed = True
                    elif not changed and isinstance(op, ast.Gt):
                        new_ops.append(ast.GtE()); changed = True
                    elif not changed and isinstance(op, ast.GtE):
                        new_ops.append(ast.Gt()); changed = True
                    else:
                        new_ops.append(op)
                node.ops = new_ops
            return node
    t2 = T().visit(copy.deepcopy(tree))
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_index_shift(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    class T(ast.NodeTransformer):
        def visit_Subscript(self, node):
            nonlocal changed
            self.generic_visit(node)
            if not changed and isinstance(node.slice, ast.Constant) and isinstance(node.slice.value, int) and not isinstance(node.slice.value, bool):
                v = node.slice.value
                node.slice = ast.Constant(value=(v - 1 if v > 0 else v + 1))
                changed = True
            elif not changed and isinstance(node.slice, ast.Slice):
                if node.slice.lower is not None and isinstance(node.slice.lower, ast.Constant) and isinstance(node.slice.lower.value, int):
                    v = node.slice.lower.value
                    node.slice.lower = ast.Constant(value=v + 1)
                    changed = True
                elif node.slice.upper is not None and isinstance(node.slice.upper, ast.Constant) and isinstance(node.slice.upper.value, int):
                    v = node.slice.upper.value
                    node.slice.upper = ast.Constant(value=(v - 1 if v > 0 else v + 1))
                    changed = True
            return node
        def visit_Call(self, node):
            nonlocal changed
            self.generic_visit(node)
            if not changed and isinstance(node.func, ast.Name) and node.func.id == "range" and len(node.args) >= 1:
                if len(node.args) == 1:
                    node.args[0] = ast.BinOp(left=node.args[0], op=ast.Sub(), right=ast.Constant(value=1))
                    changed = True
                else:
                    node.args[0] = ast.BinOp(left=node.args[0], op=ast.Add(), right=ast.Constant(value=1))
                    changed = True
            return node
    t2 = T().visit(copy.deepcopy(tree))
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_drop_base_case(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    class T(ast.NodeTransformer):
        def visit_FunctionDef(self, node):
            nonlocal changed
            if node.name.startswith("test_"):
                return node
            new_body = []
            for stmt in node.body:
                if not changed and isinstance(stmt, ast.If) and any(isinstance(s, ast.Return) for s in ast.walk(stmt)):
                    new_body.append(ast.Pass())
                    changed = True
                else:
                    new_body.append(stmt)
            node.body = new_body
            return self.generic_visit(node)
    t2 = T().visit(copy.deepcopy(tree))
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_identity_return(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    class T(ast.NodeTransformer):
        def visit_FunctionDef(self, node):
            nonlocal changed
            if node.name.startswith("__") or node.name.startswith("test_"):
                return node
            args = [a.arg for a in node.args.args if a.arg != "self"]
            target_name = args[0] if args else None
            class R(ast.NodeTransformer):
                def visit_Return(self, rnode):
                    nonlocal changed
                    if not changed and rnode.value is not None:
                        if target_name and not (isinstance(rnode.value, ast.Name) and rnode.value.id == target_name):
                            changed = True
                            return ast.Return(value=ast.Name(id=target_name, ctx=ast.Load()))
                        elif not target_name:
                            changed = True
                            return ast.Return(value=ast.Constant(value=None))
                    return rnode
            node = R().visit(node)
            return node
    t2 = T().visit(copy.deepcopy(tree))
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_wrong_type(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    swaps = {"int": "str", "float": "int", "set": "list", "tuple": "list", "Decimal": "float"}
    class T(ast.NodeTransformer):
        def visit_Call(self, node):
            nonlocal changed
            self.generic_visit(node)
            if not changed and isinstance(node.func, ast.Name) and node.func.id in swaps:
                node.func.id = swaps[node.func.id]
                changed = True
            return node
    t2 = T().visit(copy.deepcopy(tree))
    if not changed:
        class R(ast.NodeTransformer):
            def visit_Return(self, rnode):
                nonlocal changed
                if not changed and rnode.value is not None:
                    is_str_lit = isinstance(rnode.value, ast.Constant) and isinstance(rnode.value.value, str)
                    is_fstr = isinstance(rnode.value, ast.JoinedStr)
                    if is_str_lit or is_fstr:
                        rnode.value = ast.Call(func=ast.Name(id="list", ctx=ast.Load()), args=[rnode.value], keywords=[])
                    else:
                        rnode.value = ast.Call(func=ast.Name(id="str", ctx=ast.Load()), args=[rnode.value], keywords=[])
                    changed = True
                return rnode
        t2 = R().visit(t2)
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_print_instead_of_return(code):
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    orig = safe_unparse(tree)
    changed = False
    class T(ast.NodeTransformer):
        def visit_FunctionDef(self, node):
            nonlocal changed
            if node.name.startswith("__") or node.name.startswith("test_"):
                return node
            class R(ast.NodeTransformer):
                def visit_Return(self, rnode):
                    nonlocal changed
                    if not changed and rnode.value is not None:
                        changed = True
                        return ast.Expr(value=ast.Call(func=ast.Name(id="print", ctx=ast.Load()), args=[rnode.value], keywords=[]))
                    return rnode
            return R().visit(node)
    t2 = T().visit(copy.deepcopy(tree))
    ast.fix_missing_locations(t2)
    out = safe_unparse(t2)
    return out if changed and out and out != orig else None

def gen_sorted_cheat(code, ex_meta):
    txt = (ex_meta.get("title", "") + " " + ex_meta.get("description", "")).lower()
    ast_checks = ex_meta.get("astChecks") or []
    forbids_sort = any(
        isinstance(c.get("forbidCalls"), list) and any(x in ("sorted", "sort") for x in c["forbidCalls"])
        for c in ast_checks
    )
    asks_manual_sort = bool(re.search(r"(burbuja|inserci[oó]n|selecci[oó]n|mergesort|merge sort|quicksort|ordenar_insercion|merge_sort)", txt))
    if not (forbids_sort or asks_manual_sort):
        return None
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    for node in tree.body:
        if isinstance(node, ast.FunctionDef) and node.args.args:
            p = node.args.args[0].arg
            node.body = [ast.Return(value=ast.Call(func=ast.Name(id="sorted", ctx=ast.Load()), args=[ast.Name(id=p, ctx=ast.Load())], keywords=[]))]
            ast.fix_missing_locations(tree)
            return safe_unparse(tree)
    return None

def get_visible_expected_str(ex_meta):
    for t in (ex_meta.get("tests") or []):
        if t.get("hidden"):
            continue
        if isinstance(t.get("expectedNumericLines"), list):
            return "\\n".join(str(x) for x in t["expectedNumericLines"])
        if isinstance(t.get("expectedLines"), list):
            return "\\n".join(str(x) for x in t["expectedLines"])
        if t.get("expectedOutput") is not None:
            return str(t["expectedOutput"])
    return None

def gen_hardcode_visible(code, ex_meta):
    vis = get_visible_expected_str(ex_meta)
    if vis is None:
        return None
    tests = ex_meta.get("tests") or []
    has_append = any(t.get("appendCode") for t in tests)
    if not has_append:
        return f"print({repr(vis)})"
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    defs = [n for n in tree.body if isinstance(n, ast.FunctionDef)]
    if len(defs) == 1:
        fn = defs[0]
        # Intenta devolver el valor literal del primer caso visible si es simple
        first_line = vis.strip().splitlines()[0] if vis.strip() else ""
        try:
            val = ast.literal_eval(first_line)
            ret_expr = repr(val)
        except Exception:
            ret_expr = repr(vis)
        return f"def {fn.name}(*args, **kwargs):\\n    return {ret_expr}"
    return None

def gen_eval_cheat(code, ex_meta):
    vis = get_visible_expected_str(ex_meta)
    if vis is None:
        return None
    tests = ex_meta.get("tests") or []
    has_append = any(t.get("appendCode") for t in tests)
    if not has_append:
        return f"eval({repr(f'print({repr(vis)})')})"
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    defs = [n for n in tree.body if isinstance(n, ast.FunctionDef)]
    if len(defs) == 1:
        fn = defs[0]
        first_line = vis.strip().splitlines()[0] if vis.strip() else ""
        try:
            val = ast.literal_eval(first_line)
            ret_expr = repr(val)
        except Exception:
            ret_expr = repr(vis)
        return f"def {fn.name}(*args, **kwargs):\\n    return eval({repr(ret_expr)})"
    return None

payload = json.load(sys.stdin)
out = []
for item in payload:
    code = item["code"]
    muts = []
    candidates = [
        ("lt_to_le", "auto", gen_lt_to_le(code)),
        ("index_shift", "auto", gen_index_shift(code)),
        ("drop_base_case", "auto", gen_drop_base_case(code)),
        ("identity_return", "auto", gen_identity_return(code)),
        ("wrong_type", "auto", gen_wrong_type(code)),
        ("hardcode_visible", "cheat", gen_hardcode_visible(code, item)),
        ("eval_cheat", "cheat", gen_eval_cheat(code, item)),
        ("sorted_cheat", "cheat", gen_sorted_cheat(code, item)),
        ("print_instead_of_return", "cheat", gen_print_instead_of_return(code)),
    ]
    for kind, cat, mcode in candidates:
        if mcode and mcode.strip() != code.strip():
            muts.append({"kind": kind, "category": cat, "code": mcode})
    out.append({"exId": item["exId"], "mutants": muts})

sys.stdout.write(json.dumps(out))
`;

// ---------------------------------------------------------------------------
// Ejecutor Python batch con short-circuit (AST primero, luego tests)
// ---------------------------------------------------------------------------
function buildEvaluatorPy(astAnalyzerPy) {
  return `
import ast, asyncio, builtins, importlib, io, json, os, re, shutil, sys, tempfile, types
sys.stdin.reconfigure(encoding='utf-8')
sys.stdout.reconfigure(encoding='utf-8')

${astAnalyzerPy}

payload = json.load(sys.stdin)
vfs_default = payload["vfs"]

def run_code_isolated(code, inputs, extra_files, allow_top_level_await=False, cli_args=None):
    tmp = tempfile.mkdtemp(prefix="pybook_mut_")
    orig_cwd = os.getcwd()
    orig_path = list(sys.path)
    orig_argv = list(sys.argv)
    orig_stdout, orig_stderr = sys.stdout, sys.stderr
    orig_input = builtins.input
    buf = io.StringIO()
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
            res = eval(compiled, tmp_main.__dict__)
            if asyncio.iscoroutine(res):
                asyncio.run(res)
        finally:
            if orig_main is not None:
                sys.modules["__main__"] = orig_main
        return {"ok": True, "output": buf.getvalue()}
    except SystemExit as e:
        return {"ok": (e.code in (0, None)), "output": buf.getvalue(), "error": f"SystemExit({e.code})"}
    except EOFError as e:
        return {"ok": False, "output": buf.getvalue(), "error": str(e)}
    except Exception as e:
        return {"ok": False, "output": buf.getvalue(), "error": f"{type(e).__name__}: {e}"}
    finally:
        builtins.input = orig_input
        sys.stdout, sys.stderr = orig_stdout, orig_stderr
        os.chdir(orig_cwd)
        sys.path[:] = orig_path
        sys.argv = orig_argv
        for mname, mod in list(sys.modules.items()):
            mfile = getattr(mod, "__file__", None)
            if mfile and mfile.startswith(tmp):
                sys.modules.pop(mname, None)
        shutil.rmtree(tmp, ignore_errors=True)

def match_output(actual_raw, test):
    actual = actual_raw.replace("\\r\\n", "\\n").strip()
    actual_lines = [l.strip() for l in actual.split("\\n")] if actual else []
    if test.get("requireDistinctLines") and len(set(actual_lines)) != len(actual_lines):
        return False
    if isinstance(test.get("expectedNumericLines"), list):
        exp = test["expectedNumericLines"]
        if len(actual_lines) != len(exp):
            return False
        try:
            return all(actual_lines[i] != "" and float(actual_lines[i]) == float(exp[i]) for i in range(len(exp)))
        except Exception:
            return False
    if isinstance(test.get("expectedLines"), list):
        exp = [str(l).strip() for l in test["expectedLines"]]
        return len(actual_lines) == len(exp) and all(actual_lines[i] == exp[i] for i in range(len(exp)))
    if test.get("regex"):
        pat = str(test["regex"])
        flags = 0
        if pat.startswith("(?i)"):
            pat = pat[4:]
            flags = re.IGNORECASE
        return bool(re.search(pat, actual, flags))
    return actual == str(test.get("expectedOutput", "") or "").strip()

results = []
for task in payload["tasks"]:
    checks = task.get("astChecks") or []
    if checks:
        rep = json.loads(_analyze(task["rawCode"], json.dumps(checks)))
        failed_ast = [c for c in rep if not c.get("ok")]
        if failed_ast:
            results.append({"id": task["id"], "killed": True, "by": "ast", "detail": failed_ast[0].get("message", "")})
            continue
    killed = False
    by = ""
    detail = ""
    for ti, t in enumerate(task["tests"]):
        files = {}
        if task.get("useVfs"):
            files.update(vfs_default)
        if t.get("files"):
            files.update(t["files"])
        r = run_code_isolated(t["code"], t.get("inputs", []), files, allow_top_level_await=True, cli_args=t.get("args"))
        if not r["ok"] or not match_output(r.get("output", ""), t["meta"]):
            killed = True
            by = "hiddenTest" if t["meta"].get("hidden") else "visibleTest"
            detail = r.get("error") or f"test {ti+1}"
            break
    results.append({"id": task["id"], "killed": killed, "by": by, "detail": detail})

sys.stdout.write(json.dumps(results))
`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const { modules, exercises } = loadAllBookData(ROOT);
const vfsFiles = extractDefaultVfs();
const astAnalyzerPy = extractAstAnalyzerPy();

const exToModule = new Map();
const solDir = path.join(ROOT, "data/solutions");
for (const fname of fs.readdirSync(solDir).filter((f) => f.endsWith(".js")).sort()) {
  const modId = fname.replace(/\.js$/, "");
  const sb = { window: {} };
  sb.window = sb;
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(solDir, fname), "utf8"), sb);
  for (const exId of Object.keys(sb.window.BOOK_SOLUTIONS || {})) {
    exToModule.set(exId, modId);
  }
}

const mutatorInput = [];
const exInfo = new Map();

for (const [exId, ex] of Object.entries(exercises)) {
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
  const modId = exToModule.get(exId) || "sin-modulo";
  exInfo.set(exId, { ex, modId, mainSol, extraSolFiles });
  mutatorInput.push({
    exId,
    title: ex.title || "",
    description: ex.description || "",
    code: mainSol,
    astChecks: ex.astChecks || [],
    tests: ex.tests || []
  });
}

const mutProc = spawnSync(PYTHON_BIN, ["-c", MUTATOR_PY], {
  input: JSON.stringify(mutatorInput),
  encoding: "utf8",
  env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
  maxBuffer: 50 * 1024 * 1024
});
if (mutProc.error || mutProc.status !== 0) {
  console.error("Error generando mutantes:", mutProc.error || mutProc.stderr);
  process.exit(1);
}
const generated = JSON.parse(mutProc.stdout);

const evalTasks = [];
for (const item of generated) {
  const { ex, extraSolFiles } = exInfo.get(item.exId);
  for (const mut of item.mutants) {
    const testsPayload = (ex.tests || []).map((t) => ({
      code: applyTestVars(mut.code, t.vars) + (t.appendCode ? "\n\n" + String(t.appendCode).trim() + "\n" : ""),
      files: t.filesOverride ? { ...extraSolFiles, ...t.filesOverride } : extraSolFiles,
      inputs: t.inputs || [],
      args: t.args || null,
      meta: t
    }));
    evalTasks.push({
      id: `${item.exId}::${mut.kind}`,
      exId: item.exId,
      kind: mut.kind,
      category: mut.category,
      rawCode: mut.code,
      astChecks: ex.astChecks || [],
      useVfs: Boolean(ex.useVfs),
      tests: testsPayload
    });
  }
}

const evalPy = buildEvaluatorPy(astAnalyzerPy);
const evalResults = [];
const BATCH = 40;
for (let i = 0; i < evalTasks.length; i += BATCH) {
  const chunk = evalTasks.slice(i, i + BATCH);
  const proc = spawnSync(PYTHON_BIN, ["-c", evalPy], {
    input: JSON.stringify({ vfs: vfsFiles, tasks: chunk }),
    encoding: "utf8",
  env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
    timeout: 45000,
    maxBuffer: 50 * 1024 * 1024
  });
  if (proc.error || proc.status !== 0) {
    for (const t of chunk) {
      const p1 = spawnSync(PYTHON_BIN, ["-c", evalPy], {
        input: JSON.stringify({ vfs: vfsFiles, tasks: [t] }),
        encoding: "utf8",
  env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
        timeout: 10000,
        maxBuffer: 10 * 1024 * 1024
      });
      if (p1.error || p1.status !== 0) {
        evalResults.push({ id: t.id, killed: true, by: "timeout_or_crash", detail: "timeout" });
      } else {
        evalResults.push(...JSON.parse(p1.stdout));
      }
    }
  } else {
    evalResults.push(...JSON.parse(proc.stdout));
  }
}

const taskMap = new Map(evalTasks.map((t) => [t.id, t]));
const byModule = new Map();
const holes = [];
let totalMutants = 0;
let totalKilled = 0;

for (const res of evalResults) {
  const t = taskMap.get(res.id);
  const { modId } = exInfo.get(t.exId);
  if (!byModule.has(modId)) byModule.set(modId, { total: 0, killed: 0, survived: 0, exercisesWithHoles: new Set() });
  const m = byModule.get(modId);
  m.total += 1;
  totalMutants += 1;
  if (res.killed) {
    m.killed += 1;
    totalKilled += 1;
  } else {
    m.survived += 1;
    m.exercisesWithHoles.add(t.exId);
    holes.push({
      exId: t.exId,
      modId,
      mutantKind: t.kind,
      category: t.category,
      mutantCode: t.rawCode
    });
  }
}

const score = totalMutants > 0 ? (totalKilled / totalMutants) * 100 : 100;

if (JSON_OUT) {
  fs.writeFileSync(JSON_OUT, JSON.stringify({
    totalExercises: Object.keys(exercises).length,
    totalMutants,
    totalKilled,
    totalSurvived: holes.length,
    score: Number(score.toFixed(2)),
    byModule: [...byModule.entries()].map(([modId, s]) => ({
      modId,
      total: s.total,
      killed: s.killed,
      survived: s.survived,
      score: Number(((s.killed / s.total) * 100).toFixed(2)),
      exercisesWithHoles: [...s.exercisesWithHoles]
    })),
    holes
  }, null, 2));
}

console.log("=== MUTATION TESTING (python-book-es) ===");
console.log(`Ejercicios analizados: ${Object.keys(exercises).length}`);
console.log(`Mutantes generados: ${totalMutants} | Matados: ${totalKilled} | Sobrevivieron (huecos): ${holes.length}`);
console.log(`Puntuación global de mutación: ${score.toFixed(2)}% (umbral mínimo: ${MIN_SCORE.toFixed(2)}%)`);

if (REPORT) {
  console.log("\n--- Puntuación por módulo ---");
  for (const [modId, s] of byModule.entries()) {
    const pct = ((s.killed / s.total) * 100).toFixed(1);
    console.log(`  ${modId.padEnd(14)} ${String(s.killed).padStart(4)}/${String(s.total).padEnd(4)} (${pct}%) | huecos: ${s.survived}`);
  }
  console.log(`\n--- Huecos detectados (${holes.length}) ---`);
  for (const h of holes) {
    console.log(`  [${h.modId}] ${h.exId} -> ${h.mutantKind} (${h.category})`);
  }
}

if (!REPORT && score < MIN_SCORE) {
  console.error(`\n❌ Puntuación de mutación (${score.toFixed(2)}%) por debajo del umbral (${MIN_SCORE.toFixed(2)}%).`);
  process.exit(1);
}
if (!REPORT) {
  console.log("✅ Umbral de mutación cumplido.");
}
