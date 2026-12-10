(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const { html } = PyBook;
  const {
    registerTimeout,
    registerInterval,
    setupCheatAndPrint,
    esc,
    hl,
    createSimTerminal,
    createAlgoAnimator,
    createRegexTester
  } = PyBook.widgets || {};
  const setupCheat = setupCheatAndPrint;

  function initMod18Widgets() {
    const tlEl = document.getElementById("m18-timeline-anim");
    if (tlEl) {
      tlEl.innerHTML = `
        <span class="sim-badge">Simulación visual</span>
        <div style="display:grid;gap:6px;margin-top:6px;font-size:0.86em;">
          <div><strong>Secuencial (4s):</strong> [T1 1s][T2 1s][T3 1s][T4 1s]</div>
          <div><strong>Asyncio / Hilos I/O (~1s):</strong> [T1..T4 concurrentes en paralelo]</div>
        </div>
      `;
    }

    const tgEl = document.getElementById("m18-tool-game");
    if (tgEl) {
      tgEl.innerHTML = `
        <div><strong>Escenario:</strong> Descargar 100 páginas web esperando respuesta de red. ¿Qué eliges?</div>
        <div class="demo-controls" style="margin-top:6px;gap:6px;"><button type="button" class="code-btn" data-tg="async">asyncio</button><button type="button" class="code-btn" data-tg="mp">multiprocessing</button></div>
        <div id="m18-tg-fb" role="status" aria-live="polite" style="margin-top:6px;font-size:0.9em;"></div>
      `;
      tgEl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-tg]");
        if (!b) return;
        tgEl.querySelector("#m18-tg-fb").textContent = b.dataset.tg === "async" ? "✅ ¡Correcto! Es tarea limitada por E/S (I/O-bound): asyncio brilla aquí." : "❌ multiprocessing es para CPU-bound; crear procesos para esperar red es innecesario.";
      });
    }

    const raceEl = document.getElementById("m18-race-sim");
    if (raceEl) {
      let useLock = false;
      const drawRace = () => {
        raceEl.innerHTML = `
          <span class="sim-badge">Simulación de condición de carrera</span>
          <div class="demo-controls" style="margin-top:6px;gap:8px;">
            <button type="button" class="code-btn" id="m18-race-toggle" aria-pressed="${useLock ? "true" : "false"}">${useLock ? "🔒 Lock ACTIVADO" : "🔓 Lock DESACTIVADO"}</button>
            <button type="button" class="code-btn" id="m18-race-run">Simular 2 hilos (+1000 c/u)</button>
          </div>
          <div id="m18-race-out" role="status" aria-live="polite" style="margin-top:6px;font-family:monospace;"></div>
        `;
        raceEl.querySelector("#m18-race-toggle")?.addEventListener("click", () => { useLock = !useLock; drawRace(); raceEl.querySelector("#m18-race-toggle")?.focus(); });
        raceEl.querySelector("#m18-race-run")?.addEventListener("click", () => {
          const finalVal = useLock ? 2000 : 1483;
          raceEl.querySelector("#m18-race-out").textContent = useLock
            ? `Resultado final: ${finalVal} (exacto gracias a with lock:)`
            : `Resultado final: ${finalVal} (¡se perdieron 517 incrementos por condición de carrera!)`;
        });
      };
      drawRace();
    }

    const mpEl = document.getElementById("m18-mp-sim");
    if (mpEl) {
      mpEl.innerHTML = html`
        <span class="sim-badge">Simulación multiprocessing (CPU-bound)</span>
        <div class="demo-controls" style="margin-top:6px;"><label>Procesos N = <strong id="m18-mp-n">4</strong></label><input id="m18-mp-rng" aria-label="Número de procesos paralelos" type="range" min="1" max="8" value="4" /></div>
        <div id="m18-mp-out" style="margin-top:6px;font-family:monospace;">Tiempo estimado: 2.5s (10s / 4 procesos)</div>
      `;
      const rng = mpEl.querySelector("#m18-mp-rng");
      rng.addEventListener("input", () => {
        const n = Number(rng.value);
        mpEl.querySelector("#m18-mp-n").textContent = n;
        mpEl.querySelector("#m18-mp-out").textContent = `Tiempo estimado: ${(10 / n).toFixed(2)}s`;
      });
    }

    const asyncEl = document.getElementById("m18-async-demo");
    if (asyncEl) {
      asyncEl.innerHTML = `
        <div class="demo-controls"><button type="button" class="code-btn" id="m18-as-run">▶ Ejecutar 5 descargas con asyncio.gather (Pyodide real)</button></div>
        <pre id="m18-as-out" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);"></pre>
      `;
      asyncEl.querySelector("#m18-as-run")?.addEventListener("click", async () => {
        const out = asyncEl.querySelector("#m18-as-out");
        out.textContent = "Ejecutando corrutinas reales...";
        const py = `import asyncio, time\nasync def dl(i):\n    await asyncio.sleep(0.15)\n    return f"ok-{i}"\nasync def main():\n    t0 = time.perf_counter()\n    res = await asyncio.gather(*(dl(i) for i in range(5)))\n    print(f"Completadas {len(res)} en {time.perf_counter()-t0:.2f}s (gather)")\nawait main()`;
        const r = await PyBook.runPythonCode(py, []);
        out.textContent = r.output;
      });
    }

    const badgesEl = document.getElementById("m18-badges-grid");
    if (badgesEl) {
      const c = typeof PyBook.getCompletedSet === "function" ? PyBook.getCompletedSet() : new Set();
      const s = typeof PyBook.getSolvedSet === "function" ? PyBook.getSolvedSet() : new Set();
      const all = ["ej-e18-3", "ej-e18-4", "ej-e18-5", "ej-e18-6", "ej-e18-7", "ej-e18-8"].every((id) => s.has(id));
      const un = {
        "m18-b1": c.has("m18-leccion-1"),
        "m18-b2": c.has("m18-leccion-4") || s.has("ej-e18-3"),
        "m18-b3": c.has("m18-leccion-5") || s.has("ej-e18-8"),
        "m18-b4": all
      };
      badgesEl.querySelectorAll(".mod-badge").forEach((b) => b.classList.toggle("is-unlocked", Boolean(un[b.dataset.badgeId])));
    }
    setupCheat("m18-cheatsheet-download", "m18-cheatsheet-print", "python_concurrencia_cheat_sheet.txt", [
      "HOJA DE TRUCOS - CONCURRENCIA Y RENDIMIENTO (MODULO 18)",
      "I/O-bound -> asyncio (o threading) | CPU-bound -> multiprocessing",
      "asyncio.gather | asyncio.Semaphore | asyncio.Queue | asyncio.wait_for",
      "Medir: timeit, perf_counter, cProfile, tracemalloc"
    ]);
  }
  const mountAll = () => {
    initMod18Widgets();
  };
  PyBook.initMod18Widgets = initMod18Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod18", mountAll);
  }
})();
