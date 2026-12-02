import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { getPythonBin } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pyodideSrc = fs.readFileSync(path.join(ROOT, "js/pyodide.js"), "utf8");

function createHarness() {
  let now = 0;
  let nextTimerId = 1;
  const timers = new Map();
  const statusEl = { textContent: "" };
  const createdWorkers = [];

  class FakeWorker {
    constructor(url) {
      this.url = url;
      this.terminated = false;
      this.messages = [];
      this.onmessage = null;
      this.onerror = null;
      createdWorkers.push(this);
    }
    postMessage(msg) {
      this.messages.push(msg);
    }
    terminate() {
      this.terminated = true;
    }
    emitMessage(data) {
      if (!this.terminated && typeof this.onmessage === "function") {
        this.onmessage({ data });
      }
    }
    emitError(err) {
      if (!this.terminated && typeof this.onerror === "function") {
        this.onerror(err);
      }
    }
  }

  function fakeSetTimeout(fn, ms) {
    const id = nextTimerId++;
    timers.set(id, { id, at: now + (Number(ms) || 0), fn });
    return id;
  }

  function fakeClearTimeout(id) {
    timers.delete(id);
  }

  async function advanceBy(ms) {
    const target = now + ms;
    while (true) {
      let earliest = null;
      for (const t of timers.values()) {
        if (t.at <= target && (!earliest || t.at < earliest.at)) {
          earliest = t;
        }
      }
      if (!earliest) break;
      timers.delete(earliest.id);
      now = earliest.at;
      earliest.fn();
      await Promise.resolve();
    }
    now = target;
  }

  const sandbox = {
    window: null,
    document: {
      getElementById(id) {
        return id === "runtime-status" ? statusEl : null;
      },
    },
    localStorage: {
      getItem() { return null; },
      setItem() {},
      removeItem() {},
    },
    CustomEvent: function CustomEvent(name) { this.type = name; },
    Worker: FakeWorker,
    setTimeout: fakeSetTimeout,
    clearTimeout: fakeClearTimeout,
    Map,
    Set,
    Promise,
    Array,
    Object,
    JSON,
    Number,
    String,
    Boolean,
    console,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.dispatchEvent = () => {};
  vm.createContext(sandbox);
  vm.runInContext(pyodideSrc, sandbox);

  return {
    PyBook: sandbox.PyBook,
    statusEl,
    createdWorkers,
    advanceBy,
  };
}

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: WORKER TIMEOUTS Y CARGA PYODIDE ===");

await test("(a) Carga lenta de 10 s NO dispara falso mensaje de bucle infinito", async () => {
  const h = createHarness();
  let result = null;
  const p = h.PyBook.runPythonCode("print('hola')").then((r) => { result = r; });

  assert.equal(h.statusEl.textContent, "Cargando Python...");
  const w = h.createdWorkers[0];
  const req = w.messages[0];

  // Avanzar 10 s antes de que llegue { type: "ready" }
  await h.advanceBy(10000);
  assert.equal(result, null, "No debe cancelar por bucle infinito durante carga de 10 s");
  assert.equal(w.terminated, false);

  // Worker termina de cargar Pyodide y ejecuta el código en 50 ms
  w.emitMessage({ id: req.id, type: "ready" });
  assert.equal(h.statusEl.textContent, "Python 3 listo");

  await h.advanceBy(50);
  w.emitMessage({ id: req.id, ok: true, rawOutput: "hola", output: "hola" });
  await p;
  assert.equal(result.ok, true);
  assert.equal(result.output, "hola");
});

await test("(b) Bucle infinito real (while True) tras ready SÍ cancela a los 6 s y reinicia worker", async () => {
  const h = createHarness();
  let result = null;
  const p = h.PyBook.runPythonCode("while True:\n    pass").then((r) => { result = r; });
  const w = h.createdWorkers[0];
  const req = w.messages[0];

  await h.advanceBy(1000);
  w.emitMessage({ id: req.id, type: "ready" });

  // A los 5.9 s aún no expira
  await h.advanceBy(5900);
  assert.equal(result, null);
  assert.equal(w.terminated, false);

  // Al cumplir 6.0 s desde ready, cancela con mensaje de bucle infinito y termina el worker
  await h.advanceBy(100);
  await p;
  assert.equal(w.terminated, true);
  assert.equal(result.ok, false);
  assert.match(result.output, /bucle infinito/i);
  assert.equal(h.statusEl.textContent, "Python 3 listo");
});

await test("(c) Fallo o timeout de carga (30 s) muestra mensaje de conexión y actualiza #runtime-status", async () => {
  const h = createHarness();
  let result = null;
  const p = h.PyBook.ensurePyodide().then((r) => { result = r; });
  const w = h.createdWorkers[0];

  await h.advanceBy(30000);
  await p;
  assert.equal(w.terminated, true);
  assert.equal(result.ok, false);
  assert.match(result.output, /No se pudo cargar Python/i);
  assert.doesNotMatch(result.output, /bucle infinito/i);
  assert.equal(h.statusEl.textContent, "Error al cargar Python");
});

await test("(d) Cada ejecución corre en TemporaryDirectory aislado (sin archivos residuales) y detecta sqlite3 en files", async () => {
  const workerSrc = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
  assert.match(workerSrc, /TemporaryDirectory/, "js/pyodide.worker.js debe aislar cada ejecución con TemporaryDirectory");
  assert.match(workerSrc, /Object\.values\(files/, "js/pyodide.worker.js debe detectar sqlite3 también en files");

  // Extraer el wrapper Python literal del worker y ejecutar 2 corridas seguidas en el mismo proceso Python
  const m = workerSrc.match(/const wrapper = `([\s\S]*?)`;/);
  assert.ok(m, "No se pudo extraer el bloque wrapper de js/pyodide.worker.js");
  const wrapperPy = m[1].replace(/\\\\/g, "\\");

  const pyRunner = `
import json, os

WRAPPER = ${JSON.stringify(wrapperPy)}

def run_once(code, vfiles):
    g = {
        "__name__": "__main__",
        "__judge_code__": code,
        "__judge_inputs__": [],
        "__interactive_mode__": False,
        "__judge_args__": [],
        "__virtual_files__": vfiles,
    }
    exec(WRAPPER, g)
    return g["__vfs_snapshot__"]

cwd_before = os.getcwd()
snap1 = run_once('with open("residuo.txt", "w", encoding="utf-8") as f: f.write("temporal")', {})
snap2 = run_once('import os; open("check.txt", "w", encoding="utf-8").write("SI" if os.path.exists("residuo.txt") else "NO")', {})
cwd_after = os.getcwd()
print(json.dumps({"snap1": snap1, "snap2": snap2, "cwd_same": cwd_before == cwd_after}))
`;
  const res = spawnSync(getPythonBin(), ["-c", pyRunner], { encoding: "utf8" });
  assert.equal(res.status, 0, `Error ejecutando wrapper en Python: ${res.stderr}`);
  const out = JSON.parse(res.stdout.trim());
  assert.equal(out.snap1["residuo.txt"], "temporal");
  assert.equal(out.snap2["check.txt"], "NO", "La segunda corrida no debe ver archivos residuales de la primera");
  assert.equal("residuo.txt" in out.snap2, false);
  assert.equal(out.cwd_same, true, "El CWD original debe restaurarse en finally");
});

console.log(`\n✅ ${passed}/${passed} pruebas de timeouts del worker pasaron.`);
