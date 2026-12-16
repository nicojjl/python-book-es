/* Web Worker para ejecutar Pyodide de forma aislada y cancelable (local-first con respaldo CDN) */
const LOCAL_PYODIDE_BASE = "../vendor/pyodide/";
const CDN_PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
let pyodideIndexURL = CDN_PYODIDE_BASE;
let pyodideImportError = null;

// El sitio publicado no incluye vendor/pyodide/: ahí se va directo al CDN.
const isOfficialPages = self.location.hostname === "nicojjl.github.io"
  && self.location.pathname.startsWith("/python-book-es/");
const sources = isOfficialPages
  ? [CDN_PYODIDE_BASE]
  : [LOCAL_PYODIDE_BASE, CDN_PYODIDE_BASE];

for (const base of sources) {
  try {
    importScripts(`${base}pyodide.js`);
    pyodideIndexURL = base;
    pyodideImportError = null;
    break;
  } catch (err) {
    pyodideImportError = err;
  }
}

let pyodideInstance = null;
let pyodideReadyPromise = null;

async function getPyodide() {
  if (pyodideImportError || typeof self.loadPyodide !== "function") {
    throw new Error("No se pudo cargar Python local ni desde el servidor. Ejecuta 'npm run setup:offline' o revisa tu conexión.");
  }
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideReadyPromise) {
    pyodideReadyPromise = self.loadPyodide({ indexURL: pyodideIndexURL }).then((py) => {
      pyodideInstance = py;
      return py;
    }).catch((err) => {
      pyodideReadyPromise = null;
      throw err;
    });
  }
  return pyodideReadyPromise;
}

const AST_ANALYZER_PY = `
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
    has_set = False
    has_listcomp = False
    has_dictcomp = False
    has_setcomp = False
    has_genexp = False
    has_slice = False
    has_match = False
    has_lambda = False
    has_yield = False
    has_decorator = False
    decorators = set()
    has_nonlocal = False
    has_raise = False
    has_finally = False
    has_starred = False
    has_walrus = False
    has_if = False
    has_elif = False
    has_trivial_if = False
    has_dead_branch = False
    if_test_vars = set()
    has_break = False
    has_continue = False
    has_try = False
    has_try_else = False
    has_with = False
    has_pass = False
    except_types = set()
    has_return = False
    has_star_args = False
    has_kw_args = False
    has_default_args = False
    has_keyword_call = False
    has_docstring = False
    func_defs = set()
    func_param_counts = {}
    has_unused_param = False
    has_non_const_return = False
    has_mutable_default = False
    has_empty_test = False
    has_trivial_assert = False
    distinct_assert_dumps = set()
    class_defs = set()
    has_subclass = False
    has_subscript_assign = False
    hardcoded_prints = set()
    has_numeric_add = False
    has_infinite_while_true = False
    has_used_input = False

    def _contains_input_call(sub_node):
        for n in ast.walk(sub_node):
            if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "input":
                return True
        return False

    loaded_names = {
        n.id for n in ast.walk(tree)
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)
    }

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                imports.add(alias.name.split(".")[0])
        elif isinstance(node, ast.ImportFrom) and node.module:
            imports.add(node.module.split(".")[0])
        elif isinstance(node, ast.ClassDef):
            class_defs.add(node.name)
            if len(node.bases) >= 1:
                has_subclass = True
            if ast.get_docstring(node) is not None:
                has_docstring = True
            for dec in node.decorator_list:
                has_decorator = True
                if isinstance(dec, ast.Name):
                    decorators.add(dec.id)
                elif isinstance(dec, ast.Call) and isinstance(dec.func, ast.Name):
                    decorators.add(dec.func.id)
                elif isinstance(dec, ast.Attribute):
                    decorators.add(dec.attr)
        elif isinstance(node, ast.FunctionDef):
            func_defs.add(node.name)
            func_param_counts[node.name] = len(node.args.args)
            for dflt in list(node.args.defaults) + [d for d in node.args.kw_defaults if d is not None]:
                if isinstance(dflt, (ast.List, ast.Dict, ast.Set)):
                    has_mutable_default = True
            param_names = [a.arg for a in node.args.args + node.args.posonlyargs + node.args.kwonlyargs]
            if node.args.vararg:
                param_names.append(node.args.vararg.arg)
            if node.args.kwarg:
                param_names.append(node.args.kwarg.arg)
            body_loads = {
                sub.id for stmt in node.body for sub in ast.walk(stmt)
                if isinstance(sub, ast.Name) and isinstance(sub.ctx, ast.Load)
            }
            for pname in param_names:
                if pname not in ("self", "cls") and pname not in body_loads:
                    has_unused_param = True
            if node.name.startswith("test_"):
                test_asserts = []
                for sub in ast.walk(node):
                    if isinstance(sub, ast.Assert):
                        test_asserts.append(sub)
                        distinct_assert_dumps.add(ast.dump(sub))
                        if isinstance(sub.test, ast.Constant) and bool(sub.test.value) is True:
                            has_trivial_assert = True
                    elif isinstance(sub, ast.Call) and isinstance(sub.func, ast.Attribute) and sub.func.attr.startswith("assert"):
                        test_asserts.append(sub)
                        distinct_assert_dumps.add(ast.dump(sub))
                        if sub.func.attr == "assertTrue" and len(sub.args) >= 1 and isinstance(sub.args[0], ast.Constant) and bool(sub.args[0].value) is True:
                            has_trivial_assert = True
                        elif sub.func.attr == "assertFalse" and len(sub.args) >= 1 and isinstance(sub.args[0], ast.Constant) and bool(sub.args[0].value) is False:
                            has_trivial_assert = True
                        elif sub.func.attr == "assertEqual" and len(sub.args) >= 2 and isinstance(sub.args[0], ast.Constant) and isinstance(sub.args[1], ast.Constant):
                            has_trivial_assert = True
                if len(test_asserts) == 0:
                    has_empty_test = True
            for dec in node.decorator_list:
                has_decorator = True
                if isinstance(dec, ast.Name):
                    decorators.add(dec.id)
                elif isinstance(dec, ast.Call) and isinstance(dec.func, ast.Name):
                    decorators.add(dec.func.id)
                elif isinstance(dec, ast.Attribute):
                    decorators.add(dec.attr)
            if node.args.vararg is not None:
                has_star_args = True
            if node.args.kwarg is not None:
                has_kw_args = True
            if len(node.args.defaults) >= 1:
                has_default_args = True
            if ast.get_docstring(node) is not None:
                has_docstring = True
        elif isinstance(node, ast.Return) and node.value is not None:
            has_return = True
            if not isinstance(node.value, ast.Constant):
                has_non_const_return = True
        elif isinstance(node, ast.Delete):
            statements.add("del")
        elif isinstance(node, ast.For):
            loops.add("for")
        elif isinstance(node, ast.While):
            loops.add("while")
            if isinstance(node.test, ast.Constant) and bool(node.test.value) is True:
                has_exit = any(
                    isinstance(sub, (ast.Break, ast.Return, ast.Raise))
                    for sub in ast.walk(node)
                )
                if not has_exit:
                    has_infinite_while_true = True
            if _contains_input_call(node.test):
                has_used_input = True
        elif isinstance(node, ast.Break):
            has_break = True
        elif isinstance(node, ast.Continue):
            has_continue = True
        elif isinstance(node, ast.Try):
            has_try = True
            if len(node.orelse) >= 1:
                has_try_else = True
            if len(node.finalbody) >= 1:
                has_finally = True
            for h in node.handlers:
                if isinstance(h.type, ast.Name):
                    except_types.add(h.type.id)
                elif isinstance(h.type, ast.Tuple):
                    for elt in h.type.elts:
                        if isinstance(elt, ast.Name):
                            except_types.add(elt.id)
        elif isinstance(node, ast.With):
            has_with = True
        elif isinstance(node, ast.Pass):
            has_pass = True
        elif isinstance(node, ast.If):
            has_if = True
            if node.orelse and len(node.orelse) == 1 and isinstance(node.orelse[0], ast.If):
                has_elif = True
            test_names = [sub.id for sub in ast.walk(node.test) if isinstance(sub, ast.Name)]
            if not test_names:
                has_trivial_if = True
            else:
                if_test_vars.update(test_names)
            if not node.body or all(isinstance(st, ast.Pass) for st in node.body):
                has_dead_branch = True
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
        elif isinstance(node, ast.DictComp):
            has_dictcomp = True
        elif isinstance(node, ast.SetComp):
            has_setcomp = True
        elif isinstance(node, ast.GeneratorExp):
            has_genexp = True
        elif isinstance(node, ast.Set):
            has_set = True
        elif isinstance(node, ast.Match):
            has_match = True
        elif isinstance(node, ast.Lambda):
            has_lambda = True
        elif isinstance(node, (ast.Yield, ast.YieldFrom)):
            has_yield = True
        elif isinstance(node, ast.Nonlocal):
            has_nonlocal = True
        elif isinstance(node, ast.Raise):
            has_raise = True
        elif isinstance(node, ast.Starred):
            has_starred = True
        elif isinstance(node, ast.NamedExpr):
            has_walrus = True
        elif isinstance(node, ast.Slice):
            has_slice = True
        elif isinstance(node, ast.BinOp):
            ops.add(type(node.op).__name__)
            if (
                isinstance(node.op, ast.Add)
                and isinstance(node.left, ast.Constant)
                and isinstance(node.right, ast.Constant)
                and isinstance(node.left.value, (int, float))
                and not isinstance(node.left.value, bool)
                and isinstance(node.right.value, (int, float))
                and not isinstance(node.right.value, bool)
            ):
                has_numeric_add = True
        elif isinstance(node, ast.AugAssign):
            ops.add(type(node.op).__name__)
            if isinstance(node.target, ast.Name):
                var_counts[node.target.id] = var_counts.get(node.target.id, 0) + 1
        elif isinstance(node, ast.Assign):
            val_has_input = _contains_input_call(node.value)
            for t in node.targets:
                if isinstance(t, ast.Name):
                    var_counts[t.id] = var_counts.get(t.id, 0) + 1
                    if val_has_input and t.id in loaded_names:
                        has_used_input = True
                elif isinstance(t, ast.Subscript):
                    has_subscript_assign = True
                    if val_has_input:
                        has_used_input = True
        elif isinstance(node, ast.Expr):
            if _contains_input_call(node.value):
                is_bare_input = (
                    isinstance(node.value, ast.Call)
                    and isinstance(node.value.func, ast.Name)
                    and node.value.func.id == "input"
                )
                if not is_bare_input:
                    has_used_input = True
        elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name):
            var_counts[node.target.id] = var_counts.get(node.target.id, 0) + 1
        elif isinstance(node, ast.JoinedStr):
            has_fstring = True
        elif isinstance(node, ast.Call):
            if len(node.keywords) >= 1:
                has_keyword_call = True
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
        elif "requireBreak" in chk:
            ok = (not chk["requireBreak"]) or has_break
        elif "requireContinue" in chk:
            ok = (not chk["requireContinue"]) or has_continue
        elif "requireBoolOps" in chk:
            ok = all(b in bool_ops for b in chk["requireBoolOps"])
        elif "requireCmpOps" in chk:
            ok = all(c in cmp_ops for c in chk["requireCmpOps"])
        elif "requireMinDefs" in chk:
            ok = len(func_defs) >= chk["requireMinDefs"]
        elif "requireDefs" in chk:
            ok = all(f in func_defs for f in chk["requireDefs"])
        elif "requireReturn" in chk:
            ok = (not chk["requireReturn"]) or has_return
        elif "requireDefParams" in chk:
            ok = all(func_param_counts.get(fn) == cnt for fn, cnt in chk["requireDefParams"].items())
        elif "requireParamsUsed" in chk:
            ok = (not chk["requireParamsUsed"]) or (len(func_defs) >= 1 and not has_unused_param)
        elif "forbidConstReturn" in chk:
            ok = (not chk["forbidConstReturn"]) or (has_return and has_non_const_return)
        elif "requireDefCalled" in chk:
            ok = all((fn in func_defs and fn in calls) for fn in chk["requireDefCalled"])
        elif "forbidMutableDefaults" in chk:
            ok = (not chk["forbidMutableDefaults"]) or (not has_mutable_default)
        elif "forbidEmptyTests" in chk:
            ok = (not chk["forbidEmptyTests"]) or (not has_empty_test)
        elif "forbidTrivialAsserts" in chk:
            ok = (not chk["forbidTrivialAsserts"]) or (not has_trivial_assert)
        elif "requireDistinctTestCalls" in chk:
            ok = len(distinct_assert_dumps) >= chk["requireDistinctTestCalls"]
        elif "requireStarArgs" in chk:
            ok = (not chk["requireStarArgs"]) or has_star_args
        elif "requireKwArgs" in chk:
            ok = (not chk["requireKwArgs"]) or has_kw_args
        elif "requireDefaultArgs" in chk:
            ok = (not chk["requireDefaultArgs"]) or has_default_args
        elif "requireCallSignatures" in chk:
            ok = all(
                any(
                    isinstance(node, ast.Call)
                    and isinstance(node.func, ast.Name)
                    and node.func.id == signature["name"]
                    and sum(not isinstance(arg, ast.Starred) for arg in node.args) >= signature.get("minArgs", 0)
                    and set(signature.get("keywords", [])).issubset(keyword.arg for keyword in node.keywords)
                    for node in ast.walk(tree)
                )
                for signature in chk["requireCallSignatures"]
            )
        elif "requireKeywordCall" in chk:
            ok = (not chk["requireKeywordCall"]) or has_keyword_call
        elif "requireDocstring" in chk:
            ok = (not chk["requireDocstring"]) or has_docstring
        elif "requireAnyImport" in chk:
            ok = (not chk["requireAnyImport"]) or (len(imports) >= 1)
        elif "requireClasses" in chk:
            ok = all(c in class_defs for c in chk["requireClasses"])
        elif "requireMinClasses" in chk:
            ok = len(class_defs) >= chk["requireMinClasses"]
        elif "requireSubclass" in chk:
            ok = (not chk["requireSubclass"]) or has_subclass
        elif "requireSuper" in chk:
            ok = (not chk["requireSuper"]) or ("super" in calls)
        elif "requireTryExcept" in chk:
            ok = (not chk["requireTryExcept"]) or has_try
        elif "requireTryElse" in chk:
            ok = (not chk["requireTryElse"]) or has_try_else
        elif "requireWith" in chk:
            ok = (not chk["requireWith"]) or has_with
        elif "requirePass" in chk:
            ok = (not chk["requirePass"]) or has_pass
        elif "requireExceptTypes" in chk:
            ok = all(t in except_types for t in chk["requireExceptTypes"])
        elif "requireMinTestMethods" in chk:
            test_methods = [f for f in func_defs if f.startswith("test_")]
            ok = len(test_methods) >= chk["requireMinTestMethods"]
        elif "requireSetup" in chk:
            ok = (not chk["requireSetup"]) or ("setUp" in func_defs)
        elif "requireDictComp" in chk:
            ok = (not chk["requireDictComp"]) or has_dictcomp
        elif "requireSetComp" in chk:
            ok = (not chk["requireSetComp"]) or has_setcomp
        elif "requireSet" in chk:
            ok = (not chk["requireSet"]) or has_set or ("set" in calls)
        elif "requireGenExp" in chk:
            ok = (not chk["requireGenExp"]) or has_genexp
        elif "requireMatch" in chk:
            ok = (not chk["requireMatch"]) or has_match
        elif "requireLambda" in chk:
            ok = (not chk["requireLambda"]) or has_lambda
        elif "requireYield" in chk:
            ok = (not chk["requireYield"]) or has_yield
        elif "requireDecorator" in chk:
            ok = (not chk["requireDecorator"]) or has_decorator
        elif "requireDecorators" in chk:
            ok = all(d in decorators for d in chk["requireDecorators"])
        elif "requireNonlocal" in chk:
            ok = (not chk["requireNonlocal"]) or has_nonlocal
        elif "requireRaise" in chk:
            ok = (not chk["requireRaise"]) or has_raise
        elif "requireFinally" in chk:
            ok = (not chk["requireFinally"]) or has_finally
        elif "requireStarred" in chk:
            ok = (not chk["requireStarred"]) or has_starred
        elif "requireWalrus" in chk:
            ok = (not chk["requireWalrus"]) or has_walrus
        elif "requireNumericAdd" in chk:
            ok = (not chk["requireNumericAdd"]) or has_numeric_add
        elif "forbidTrivialIf" in chk:
            ok = (not chk["forbidTrivialIf"]) or (not has_trivial_if and not has_dead_branch)
        elif "requireIfUsesVars" in chk:
            ok = all(v in if_test_vars for v in chk["requireIfUsesVars"])
        elif "requireInputUsed" in chk:
            ok = (not chk["requireInputUsed"]) or has_used_input
        elif "forbidInfiniteWhileTrue" in chk:
            ok = (not chk["forbidInfiniteWhileTrue"]) or (not has_infinite_while_true)
        elif "forbidHardcoded" in chk:
            forbidden = set(chk["forbidHardcoded"])
            ok = len(hardcoded_prints.intersection(forbidden)) == 0
        elif "forbidCalls" in chk:
            ok = all(c not in calls for c in chk["forbidCalls"])
        elif "forbidImports" in chk:
            ok = all(m not in imports for m in chk["forbidImports"])
        elif "forbidDecorators" in chk:
            ok = all(d not in decorators for d in chk["forbidDecorators"])
        results.append({"ok": ok, "message": chk.get("message", "Regla AST")})

    return json.dumps(results)
`;

async function loadExecutionPackages(py, code, files, packages = []) {
  const sources = [code, ...Object.values(files)].join("\n");
  const required = new Set(Array.isArray(packages) ? packages.filter((pkg) => ["numpy", "scipy"].includes(pkg)) : []);
  if (/\bsqlite3\b/.test(sources)) required.add("sqlite3");
  if (required.size) await py.loadPackage([...required]);
}

self.onmessage = async (e) => {
  const { id, action, code, inputs, interactive, checksJson, files, args, packages } = e.data;
  const virtualFiles = files && typeof files === "object" ? files : {};
  try {
    const py = await getPyodide();
    self.postMessage({ id, type: "ready" });

    if (action === "init") {
      self.postMessage({ id, ok: true });
      return;
    }

    if (action === "ast") {
      const globals = py.toPy({
        __user_code__: code,
        __checks_json__: checksJson || "[]"
      });
      try {
        await py.runPythonAsync(`${AST_ANALYZER_PY}\n__ast_report__ = _analyze(__user_code__, __checks_json__)`, { globals });
        const report = JSON.parse(globals.get("__ast_report__"));
        self.postMessage({ id, ok: true, report });
      } finally {
        globals.destroy();
      }
      return;
    }

    if (action === "debug_trace") {
      await loadExecutionPackages(py, code, virtualFiles, packages);
      const globals = py.toPy({ __dbg_code__: code, __virtual_files__: virtualFiles });
      const tracePy = `
import builtins, importlib, io, json, os, sys, tempfile
from pathlib import Path
__steps__ = []
__buf__ = io.StringIO()
__orig_stdout__ = sys.stdout
__orig_input__ = builtins.input
__orig_path__ = sys.path
__orig_cwd__ = os.getcwd()
__truncated__ = False

def __dbg_input__(prompt=""):
    raise RuntimeError("El depurador paso a paso no admite input() interactivo; asigna un valor de prueba en una variable para trazarlo.")

def __safe_repr__(v):
    try:
        r = repr(v)
        return r if len(r) <= 120 else r[:117] + "..."
    except Exception:
        return f"<{type(v).__name__}>"

def __tracer__(frame, event, arg):
    global __truncated__
    if frame.f_code.co_filename == "<debug>" and event in ("line", "call", "return"):
        if len(__steps__) >= 180:
            __truncated__ = True
            return None
        locs = {
            k: __safe_repr__(v)
            for k, v in frame.f_locals.items()
            if not k.startswith("__") and not callable(v)
        }
        __steps__.append({
            "event": event,
            "line": frame.f_lineno,
            "func": frame.f_code.co_name,
            "locals": locs,
            "stdout": __buf__.getvalue()
        })
    return __tracer__

with tempfile.TemporaryDirectory(prefix="pybook_debug_") as __run_dir__:
    __root__ = Path(__run_dir__).resolve()
    __module_roots__ = set()
    __saved_modules__ = {}
    try:
        os.chdir(__root__)
        sys.path = [str(__root__), *__orig_path__]
        __file_roots__ = set()
        for __name_in_vfs__, __content__ in __virtual_files__.items():
            __target__ = (__root__ / __name_in_vfs__).resolve()
            if not __target__.is_relative_to(__root__):
                raise ValueError(f"Ruta de archivo virtual inválida: {__name_in_vfs__}")
            __target__.parent.mkdir(parents=True, exist_ok=True)
            __target__.write_text(__content__, encoding="utf-8")
            if __target__.suffix == ".py":
                __file_roots__.add(__target__.relative_to(__root__).with_suffix("").parts[0])
        __module_roots__ = __file_roots__
        __saved_modules__ = {
            name: module for name, module in sys.modules.items()
            if name.partition(".")[0] in __module_roots__
        }
        for __module_name__ in __saved_modules__:
            sys.modules.pop(__module_name__, None)
        importlib.invalidate_caches()
        sys.stdout = __buf__
        builtins.input = __dbg_input__
        sys.settrace(__tracer__)
        exec(compile(__dbg_code__, "<debug>", "exec"), {"__name__": "__main__"})
    except (Exception, SystemExit) as e:
        __steps__.append({
            "event": "error",
            "line": getattr(e, "lineno", 0) or 0,
            "func": "<error>",
            "locals": {type(e).__name__: str(e)},
            "stdout": __buf__.getvalue()
        })
    finally:
        sys.settrace(None)
        sys.stdout = __orig_stdout__
        builtins.input = __orig_input__
        sys.path = __orig_path__
        os.chdir(__orig_cwd__)
        for __module_name__ in list(sys.modules):
            if __module_name__.partition(".")[0] in __module_roots__:
                sys.modules.pop(__module_name__, None)
        sys.modules.update(__saved_modules__)
        importlib.invalidate_caches()
__trace_json__ = json.dumps({"steps": __steps__, "truncated": __truncated__})
`;
      try {
        await py.runPythonAsync(tracePy, { globals });
        const parsed = JSON.parse(globals.get("__trace_json__"));
        self.postMessage({ id, ok: true, steps: parsed.steps, truncated: parsed.truncated });
      } finally {
        globals.destroy();
      }
      return;
    }

    if (action === "style_check") {
      const globals = py.toPy({ __style_code__: code });
      const stylePy = `
import ast, json, re

def _style_audit(source):
    issues = []
    penalties = 0
    lines = source.splitlines()

    def add(line, rule, severity, message, penalty):
        nonlocal penalties
        issues.append({"line": line, "rule": rule, "severity": severity, "message": message})
        penalties += penalty

    long_lines = []
    trailing_lines = []
    tab_lines = []
    for idx, ln in enumerate(lines, 1):
        if "\t" in ln:
            tab_lines.append(idx)
        if ln.endswith(" ") and ln.strip():
            trailing_lines.append(idx)
        if len(ln) > 88:
            long_lines.append((idx, len(ln)))

    if tab_lines:
        add(tab_lines[0], "pep8-tabs", "warn", f"Usa 4 espacios en lugar de tabuladores (PEP 8) en línea(s) {', '.join(map(str, tab_lines[:4]))}.", 6)
    if trailing_lines:
        add(trailing_lines[0], "pep8-trailing-ws", "info", f"Hay espacios sobrantes al final de la línea {', '.join(map(str, trailing_lines[:4]))}.", 2)
    for ln_no, ln_len in long_lines[:3]:
        add(ln_no, "pep8-line-length", "info", f"Línea {ln_no} tiene {ln_len} caracteres (PEP 8 sugiere <= 88 para facilitar la lectura).", 4)

    try:
        tree = ast.parse(source)
    except SyntaxError:
        return {"score": 0, "issues": [{"line": 1, "rule": "syntax", "severity": "warn", "message": "Corrige el error de sintaxis antes de evaluar estilo y diseño."}]}

    snake_re = re.compile(r"^_?[a-z][a-z0-9_]*$")
    pascal_re = re.compile(r"^_?[A-Z][A-Za-z0-9]*$")

    def max_nesting(node, depth=0):
        best = depth
        for child in ast.iter_child_nodes(node):
            inc = 1 if isinstance(child, (ast.If, ast.For, ast.AsyncFor, ast.While, ast.With, ast.AsyncWith, ast.Try)) else 0
            best = max(best, max_nesting(child, depth + inc))
        return best

    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            name = node.name
            if not (name.startswith("__") and name.endswith("__")) and not snake_re.match(name):
                add(node.lineno, "pep8-naming-func", "warn", f"Función '{name}' (línea {node.lineno}): en Python usa snake_case (ej. calcular_total).", 8)
            for d in list(node.args.defaults) + [x for x in node.args.kw_defaults if x is not None]:
                if isinstance(d, (ast.List, ast.Dict, ast.Set)):
                    add(node.lineno, "design-mutable-default", "warn", f"Función '{name}' (línea {node.lineno}): evita usar [], {{}} o set() como valor por defecto; usa None.", 12)
            end_ln = getattr(node, "end_lineno", node.lineno)
            fn_len = end_ln - node.lineno + 1
            if fn_len > 30:
                add(node.lineno, "design-long-func", "warn", f"Función '{name}' mide {fn_len} líneas (línea {node.lineno}): considera dividirla en subfunciones más pequeñas.", 8)
            nest = max_nesting(node, 0)
            if nest >= 4:
                add(node.lineno, "design-deep-nesting", "warn", f"Función '{name}' alcanza {nest} niveles de anidamiento (línea {node.lineno}): usa retornos tempranos (guard clauses).", 8)
            if fn_len >= 6 and ast.get_docstring(node) is None and not name.startswith("_"):
                add(node.lineno, "design-docstring", "info", f"Función '{name}' (línea {node.lineno}): agrega un docstring breve explicando qué hace y qué devuelve.", 4)
        elif isinstance(node, ast.ClassDef):
            if not pascal_re.match(node.name):
                add(node.lineno, "pep8-naming-class", "warn", f"Clase '{node.name}' (línea {node.lineno}): en PEP 8 las clases usan PascalCase (ej. CuentaBancaria).", 8)
            end_ln = getattr(node, "end_lineno", node.lineno)
            if (end_ln - node.lineno + 1) >= 6 and ast.get_docstring(node) is None:
                add(node.lineno, "design-docstring", "info", f"Clase '{node.name}' (línea {node.lineno}): añade un docstring describiendo su responsabilidad.", 4)
        elif isinstance(node, ast.ExceptHandler) and node.type is None:
            add(node.lineno, "design-bare-except", "warn", f"Línea {node.lineno}: evita 'except:' sin tipo; especifica la excepción (ej. except ValueError:).", 12)
        elif isinstance(node, ast.Compare) and len(node.ops) == 1 and len(node.comparators) == 1:
            op = node.ops[0]
            comp = node.comparators[0]
            if isinstance(op, (ast.Eq, ast.NotEq)) and isinstance(comp, ast.Constant) and (comp.value is None or isinstance(comp.value, bool)):
                if comp.value is None:
                    add(node.lineno, "pep8-bool-none-cmp", "warn", f"Línea {node.lineno}: usa 'is None' o 'is not None' en vez de '==' / '!='.", 6)
                else:
                    add(node.lineno, "pep8-bool-none-cmp", "info", f"Línea {node.lineno}: evita comparar con '== True' o '== False'; evalúa la condición directamente.", 6)

    score = max(0, min(100, 100 - penalties))
    issues.sort(key=lambda x: (0 if x["severity"] == "warn" else 1, x["line"]))
    return {"score": score, "issues": issues[:8]}

__style_json__ = json.dumps(_style_audit(__style_code__))
`;
      try {
        await py.runPythonAsync(stylePy, { globals });
        const report = JSON.parse(globals.get("__style_json__"));
        self.postMessage({ id, ok: true, report });
      } finally {
        globals.destroy();
      }
      return;
    }

    if (action === "typecheck") {
      const globals = py.toPy({ __tc_code__: code });
      const tcPy = `
import ast, json
__issues__ = []
try:
    tree = ast.parse(__tc_code__)
    fn_sigs = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            ann = {}
            for a in node.args.args:
                if isinstance(a.annotation, ast.Name):
                    ann[a.arg] = a.annotation.id
            ret = node.returns.id if isinstance(node.returns, ast.Name) else None
            fn_sigs[node.name] = (ann, ret, [a.arg for a in node.args.args])
            if ret and ret != "None":
                has_ret = any(isinstance(n, ast.Return) and n.value is not None for n in ast.walk(node))
                if not has_ret:
                    __issues__.append(f"Línea {node.lineno}: '{node.name}' declara -> {ret} pero no tiene return.")
    for node in ast.walk(tree):
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in fn_sigs:
            ann, _, param_names = fn_sigs[node.func.id]
            for idx, arg in enumerate(node.args):
                if idx < len(param_names) and param_names[idx] in ann and isinstance(arg, ast.Constant):
                    exp_t = ann[param_names[idx]]
                    got_t = type(arg.value).__name__
                    if exp_t in ("int", "str", "float", "bool") and exp_t != got_t:
                        __issues__.append(f"Línea {node.lineno}: argumento '{param_names[idx]}' espera {exp_t}, recibió {got_t} ({arg.value!r}).")
except SyntaxError as e:
    __issues__.append(f"SyntaxError línea {e.lineno}: {e.msg}")
__tc_json__ = json.dumps(__issues__)
`;
      try {
        await py.runPythonAsync(tcPy, { globals });
        const issues = JSON.parse(globals.get("__tc_json__"));
        self.postMessage({ id, ok: true, issues });
      } finally {
        globals.destroy();
      }
      return;
    }

    const logs = [];
    py.setStdout({ batched: (t) => logs.push(t) });
    py.setStderr({ batched: (t) => logs.push(t) });

    const globals = py.toPy({ __name__: "__main__" });
    globals.set("__judge_code__", code);
    const inputList = Array.isArray(inputs) ? inputs : [];
    const pyInputs = py.toPy(inputList);
    globals.set("__judge_inputs__", pyInputs);
    pyInputs.destroy();
    globals.set("__interactive_mode__", Boolean(interactive));
    const argList = Array.isArray(args) ? args.map(String) : [];
    const pyArgs = py.toPy(argList);
    globals.set("__judge_args__", pyArgs);
    pyArgs.destroy();

    const pyFiles = py.toPy(virtualFiles);
    globals.set("__virtual_files__", pyFiles);
    pyFiles.destroy();

    const wrapper = `
import builtins as __builtins_mod__, importlib as __importlib__, os as __os_mod__, sys as __sys_mod__, tempfile as __tempfile__
__sys_mod__.modules.pop("this", None)
__orig_argv__ = list(__sys_mod__.argv)
__orig_cwd__ = __os_mod__.getcwd()
__orig_input__ = __builtins_mod__.input
__input_iter__ = iter(__judge_inputs__)

class __NeedInputSignal__(BaseException):
    def __init__(self, prompt):
        self.prompt = prompt

def __judge_input__(prompt=""):
    try:
        val = next(__input_iter__)
        if prompt:
            print(f"{prompt}{val}")
        return val
    except StopIteration:
        if __interactive_mode__:
            raise __NeedInputSignal__(str(prompt))
        raise EOFError("El programa pidió más entradas con input() de las esperadas.")

__need_prompt__ = None
__exit_code__ = 0
__vfs_snapshot__ = {}

with __tempfile__.TemporaryDirectory(prefix="pybook_run_") as __run_dir__:
    __sys_mod__.argv = ["script.py"] + list(__judge_args__)
    __os_mod__.chdir(__run_dir__)
    __added_path__ = False
    if __run_dir__ not in __sys_mod__.path:
        __sys_mod__.path.insert(0, __run_dir__)
        __added_path__ = True
    if "." not in __sys_mod__.path:
        __sys_mod__.path.insert(0, ".")
    try:
        for __fname__, __fcontent__ in __virtual_files__.items():
            __parent__ = __os_mod__.path.dirname(__fname__)
            if __parent__:
                __os_mod__.makedirs(__parent__, exist_ok=True)
            with open(__fname__, "w", encoding="utf-8") as __vf__:
                __vf__.write(__fcontent__)
            if __fname__.endswith(".py"):
                __mod_name__ = __fname__[:-3].replace("/", ".").replace("\\\\", ".")
                __sys_mod__.modules.pop(__mod_name__, None)
                __sys_mod__.modules.pop(__mod_name__.split(".")[0], None)
        __importlib__.invalidate_caches()

        __builtins_mod__.input = __judge_input__
        try:
            _ns = {"__name__": "__main__"}
            exec(compile(__judge_code__, "<ejercicio>", "exec"), _ns)
        except __NeedInputSignal__ as sig:
            __need_prompt__ = sig.prompt
        except SystemExit as __se__:
            __exit_code__ = 0 if __se__.code is None else __se__.code

        for __root__, __dirs__, __fnames__ in __os_mod__.walk("."):
            __dirs__[:] = [d for d in __dirs__ if not d.startswith(".") and d != "__pycache__"]
            for __fn__ in __fnames__:
                if __fn__.endswith((".txt", ".json", ".csv")):
                    __rel__ = __os_mod__.path.relpath(__os_mod__.path.join(__root__, __fn__), ".").replace("\\\\", "/")
                    try:
                        with open(__rel__, "r", encoding="utf-8", errors="replace") as __rf__:
                            __txt__ = __rf__.read(4000)
                        __vfs_snapshot__[__rel__] = __txt__
                    except Exception:
                        pass
    finally:
        __builtins_mod__.input = __orig_input__
        __sys_mod__.argv = __orig_argv__
        if __added_path__ and __run_dir__ in __sys_mod__.path:
            __sys_mod__.path.remove(__run_dir__)
        __os_mod__.chdir(__orig_cwd__)
`;

    try {
      await loadExecutionPackages(py, code, virtualFiles, packages);
      await py.runPythonAsync(wrapper, { globals });
      const needPrompt = globals.get("__need_prompt__");
      const vfsProxy = globals.get("__vfs_snapshot__");
      const vfsSnapshot = vfsProxy ? vfsProxy.toJs({ dict_converter: Object.fromEntries }) : null;
      if (vfsProxy) vfsProxy.destroy();
      if (needPrompt !== null && needPrompt !== undefined) {
        self.postMessage({
          id,
          ok: true,
          needInput: true,
          prompt: String(needPrompt),
          rawOutput: logs.join("\n"),
          vfsSnapshot
        });
      } else {
        const exitCode = globals.get("__exit_code__");
        const exitOk = exitCode === 0 || exitCode === null || exitCode === undefined;
        const rawOutput = logs.join("\n");
        self.postMessage({
          id,
          ok: exitOk,
          exitCode: exitOk ? 0 : exitCode,
          needInput: false,
          rawOutput,
          output: logs.length ? rawOutput : (exitOk ? "(Ejecución completada sin salida)" : `SystemExit(${exitCode})`),
          vfsSnapshot
        });
      }
    } catch (err) {
      self.postMessage({
        id,
        ok: false,
        rawOutput: logs.join("\n"),
        output: err.message || String(err)
      });
    } finally {
      globals.destroy();
    }
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      rawOutput: "",
      output: err.message || String(err)
    });
  }
};
