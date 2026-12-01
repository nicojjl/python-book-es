import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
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

console.log(`\n✅ ${passed}/${passed} pruebas de timeouts del worker pasaron.`);
