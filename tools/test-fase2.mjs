#!/usr/bin/env node
/**
 * Tests unitarios de Fase 2:
 *  - Auditor PEP 8 / diseño (style_check) ejecutado en Python real
 *  - Depurador paso a paso (debug_trace con stdout acumulado) ejecutado en Python real
 *  - Contratos de editor (.code-gutter, auto-indent, Ctrl+/) e integración en judge.js / app.js
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PYTHON_BIN } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workerSrc = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
const highlighterSrc = fs.readFileSync(path.join(ROOT, "js/highlighter.js"), "utf8");
const judgeSrc = fs.readFileSync(path.join(ROOT, "js/judge.js"), "utf8");
const appSrc = fs.readFileSync(path.join(ROOT, "js/app/render.js"), "utf8");
const pyodideSrc = fs.readFileSync(path.join(ROOT, "js/pyodide.js"), "utf8");

console.log("=== TESTS UNITARIOS FASE 2 (EDITOR, DEPURADOR Y STYLE50) ===");

const styleMatch = workerSrc.match(/if \(action === "style_check"\)[\s\S]*?const stylePy = `([\s\S]*?)`;/);
assert.ok(styleMatch, "style_check debe existir en js/pyodide.worker.js");
const stylePy = styleMatch[1].replace(/\\\\/g, "\\");

const runPy = (script) => execFileSync(PYTHON_BIN, ["-X", "utf8", "-c", script], { encoding: "utf8", env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" } }).trim();

const cleanOut = runPy(`
__style_code__ = """def calcular_iva(monto):
    '''Calcula el IVA de un monto neto.'''
    tasa = 0.19
    total = round(monto * (1 + tasa))
    return total
"""
${stylePy}
print(__style_json__)
`);
const cleanRep = JSON.parse(cleanOut);
assert.equal(cleanRep.score, 100, `Código limpio debe obtener 100/100, obtuvo ${cleanRep.score}: ${JSON.stringify(cleanRep.issues)}`);
assert.equal(cleanRep.issues.length, 0);
console.log("  ✅ style_check otorga 100/100 a código PEP 8 limpio");

const dirtyOut = runPy(`
__style_code__ = """class cuenta_mala:
    pass

def MalNombre(items=[]):
    try:
        if items == None:
            return False
    except:
        return True
"""
${stylePy}
print(__style_json__)
`);
const dirtyRep = JSON.parse(dirtyOut);
const rules = new Set(dirtyRep.issues.map((i) => i.rule));
assert.ok(dirtyRep.score < 70, `Código con 5 fallos debe bajar de 70 (obtuvo ${dirtyRep.score})`);
for (const expected of ["pep8-naming-class", "pep8-naming-func", "design-mutable-default", "pep8-bool-none-cmp", "design-bare-except"]) {
  assert.ok(rules.has(expected), `Faltó detectar regla ${expected}. Detectadas: ${[...rules].join(", ")}`);
}
console.log(`  ✅ style_check detectó 5/5 anti-patrones (score=${dirtyRep.score}/100)`);

const dbgMatch = workerSrc.match(/if \(action === "debug_trace"\)[\s\S]*?const tracePy = `([\s\S]*?)`;/);
assert.ok(dbgMatch, "debug_trace debe existir en js/pyodide.worker.js");
const tracePy = dbgMatch[1];
const traceOut = runPy(`
__virtual_files__ = {}
__dbg_code__ = """x = 2
y = x * 3
print("res:", y)
"""
${tracePy}
print(__trace_json__)
`);
const traceData = JSON.parse(traceOut);
assert.ok(traceData.steps.length >= 3, "debug_trace debe capturar al menos 3 pasos");
const lastStep = traceData.steps[traceData.steps.length - 1];
assert.equal(lastStep.locals.y, "6", "Último paso debe mostrar y == 6");
assert.ok(lastStep.stdout.includes("res: 6"), "Último paso debe incluir stdout acumulado");
console.log(`  ✅ debug_trace capturó ${traceData.steps.length} pasos con locales y stdout acumulado`);

const traceVfs = JSON.parse(runPy(`
import builtins, os, sys
from pathlib import Path
initial_cwd, initial_path = os.getcwd(), sys.path[:]
initial_stdout, initial_input = sys.stdout, builtins.input
__virtual_files__ = {
    "data/value.txt": "42",
    "trace_helper.py": "import sqlite3\\ndef read_value(value):\\n    return sqlite3.connect(':memory:').execute('SELECT ?', (value,)).fetchone()[0]\\n",
}
__dbg_code__ = """
from pathlib import Path
from trace_helper import read_value
value = read_value(Path("data/value.txt").read_text())
Path("residual.txt").write_text(value)
print(value)
raise ValueError("fin de prueba")
"""
${tracePy}
assert not Path(__run_dir__).exists()
assert "trace_helper" not in sys.modules
assert os.getcwd() == initial_cwd and sys.path == initial_path
assert sys.stdout is initial_stdout and builtins.input is initial_input and sys.gettrace() is None
print(__trace_json__)
`));
assert.equal(traceVfs.steps.at(-1).stdout, "42\n");
assert.equal(traceVfs.steps.at(-1).locals.ValueError, "fin de prueba");
console.log("  ✅ debug_trace leyó archivos virtuales y SQLite, y limpió el entorno tras un error");

assert.match(highlighterSrc, /code-gutter/, "highlighter.js debe crear .code-gutter");
assert.match(highlighterSrc, /AUTO_PAIRS/, "highlighter.js debe soportar autocierre de pares");
assert.match(pyodideSrc, /runStyleCheck/, "pyodide.js debe exportar runStyleCheck");
assert.match(pyodideSrc, /renderDebugPanel/, "pyodide.js debe exportar renderDebugPanel");
assert.match(pyodideSrc, /debug-var-card/, "renderDebugPanel debe renderizar tarjetas de memoria (.debug-var-card)");
assert.match(pyodideSrc, /debug-console-line/, "renderDebugPanel debe renderizar consola animada (.debug-console-line)");
assert.match(pyodideSrc, /debug-play/, "renderDebugPanel debe incluir reproducción automática (.debug-play)");
assert.match(appSrc, /debug-btn/, "app.js debe integrar botón Paso a paso en playgrounds");
assert.match(judgeSrc, /debug-btn/, "judge.js debe integrar botón Paso a paso en ejercicios");
assert.match(judgeSrc, /Estilo y diseño \(PEP 8/, "judge.js debe mostrar sección de estilo PEP 8");
assert.ok(!judgeSrc.includes("editorsByFile"), "judge.js no debe referenciar editorsByFile inexistente");
assert.ok(!judgeSrc.includes("test.hidden"), "judge.js debe usar t.hidden en el bucle de tests");
assert.ok(judgeSrc.includes("runStyleCheck(mainCode)"), "judge.js debe pasar mainCode a runStyleCheck");
console.log("  ✅ Contratos de editor, depurador y style50 verificados en todos los módulos");

console.log("\n✅ test:fase2 OK.");
