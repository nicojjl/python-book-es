/**
 * Módulo 18 (Extra / Experto): Concurrencia y Rendimiento.
 */
window.MOD18_DATA = [
  {
    id: "m18-leccion-1",
    title: "Lección 1. Concurrencia, paralelismo y el GIL",
    isSub: true,
    html: `
      <h1>Módulo 18 (Extra / Experto) · Lección 1: Concurrencia y el GIL</h1>
      <p>
        <strong>Concurrencia</strong> significa gestionar varias tareas alternando entre ellas (como un cocinero que pone agua a hervir y mientras corta verduras). <strong>Paralelismo</strong> es ejecutar tareas literalmente al mismo instante en varios núcleos de CPU (varios cocineros).
      </p>

      <h2>1.1 I/O-bound vs. CPU-bound</h2>
      <p>
        Antes de elegir una herramienta, identifica qué frena a tu programa:
      </p>
      <ul>
        <li><strong>Tareas limitadas por E/S (I/O-bound):</strong> el programa pasa la mayor parte del tiempo esperando red, disco o bases de datos.</li>
        <li><strong>Tareas limitadas por CPU (CPU-bound):</strong> el procesador calcula sin descanso (compresión, cifrado, cálculo numérico).</li>
      </ul>

      <h2>1.2 El GIL y tabla de decisión</h2>
      <p>
        El <strong>GIL (Global Interpreter Lock)</strong> es un cerrojo interno de CPython que permite ejecutar bytecode de Python en un solo hilo a la vez (existen builds experimentales sin GIL en Python 3.13+, pero el estándar clásico sigue usando GIL).
        ¿Por qué importa? Porque el GIL <strong>sí se libera</strong> cuando un hilo espera por red o disco (E/S), pero <strong>no</strong> cuando hace cálculos en CPU. Por eso, para CPU-bound necesitas <strong>procesos</strong> y para I/O-bound te sirven <strong>hilos</strong> o <strong><code>asyncio</code></strong>.
      </p>

      <table>
        <thead><tr><th>Tipo de tarea</th><th>Herramienta recomendada</th><th>¿Esquiva el GIL?</th></tr></thead>
        <tbody>
          <tr><td>I/O-bound (muchas esperas de red)</td><td><code>asyncio</code></td><td>No lo necesita (cede el control en <code>await</code>)</td></tr>
          <tr><td>I/O-bound (librerías síncronas)</td><td><code>threading</code> / <code>ThreadPoolExecutor</code></td><td>Libera el GIL durante la espera E/S</td></tr>
          <tr><td>CPU-bound (cálculos pesados)</td><td><code>multiprocessing</code> / <code>ProcessPoolExecutor</code></td><td>Sí, cada proceso tiene su propio intérprete</td></tr>
        </tbody>
      </table>

      <div id="m18-timeline-anim" class="viz-card"></div>
      <div id="m18-tool-game" class="viz-card"></div>
    `
  },
  {
    id: "m18-leccion-2",
    title: "Lección 2. Hilos con threading (simulado)",
    isSub: true,
    html: `
      <h1>Módulo 18 (Extra / Experto) · Lección 2: Hilos con <code>threading</code></h1>
      <p>
        Un hilo (<code>Thread</code>) comparte la memoria del proceso. Eso facilita compartir datos, pero introduce el peligro de las <strong>condiciones de carrera</strong>: dos hilos leyendo y escribiendo la misma variable a la vez pueden perder actualizaciones.
        La solución es proteger la sección crítica con un candado (<code>with lock:</code>), evitando crear bloqueos mutuos (<em>deadlocks</em>) al adquirir varios candados en distinto orden. Para comunicar hilos de forma segura se usa <code>queue.Queue</code> o <code>ThreadPoolExecutor</code>.
      </p>

      <h2>2.1 Ejemplo de <code>threading</code> (Solo lectura)</h2>
      <span class="readonly-badge">Solo lectura: en tu computador real se ejecutaría así (Pyodide corre en 1 hilo)</span>
      <pre class="solution-code"><code>import threading

lock = threading.Lock()
contador = 0

def incrementar():
    global contador
    for _ in range(1000):
        with lock:
            contador += 1

hilos = [threading.Thread(target=incrementar) for _ in range(2)]
for h in hilos: h.start()
for h in hilos: h.join()
print("Total seguro:", contador)  # Salida típica: 2000</code></pre>

      <div id="m18-race-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e18-1"></div>
    `
  },
  {
    id: "m18-leccion-3",
    title: "Lección 3. Procesos con multiprocessing (simulado)",
    isSub: true,
    html: `
      <h1>Módulo 18 (Extra / Experto) · Lección 3: Procesos con <code>multiprocessing</code></h1>
      <p>
        Cada proceso (<code>Process</code>, <code>Pool</code>, <code>ProcessPoolExecutor</code>) tiene su propio espacio de memoria y su propio GIL, logrando paralelismo real en varios núcleos de CPU.
        Se comunican mediante <code>Queue</code> o <code>Pipe</code> (con coste de serialización) y siempre requieren proteger el punto de entrada con <code>if __name__ == "__main__":</code> para evitar recursión infinita al crear procesos hijos en Windows/macOS.
        Si la tarea es muy pequeña, el coste de arrancar procesos supera la ganancia.
      </p>

      <h2>3.1 Ejemplo de <code>ProcessPoolExecutor</code> (Solo lectura)</h2>
      <span class="readonly-badge">Solo lectura: en tu computador real se ejecutaría así</span>
      <pre class="solution-code"><code>from concurrent.futures import ProcessPoolExecutor

def cuadrado(n):
    return n * n

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(cuadrado, [1, 2, 3, 4])))</code></pre>

      <div id="m18-mp-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e18-2"></div>
    `
  },
  {
    id: "m18-leccion-4",
    title: "Lección 4. Programación asíncrona con asyncio",
    isSub: true,
    html: `
      <h1>Módulo 18 (Extra / Experto) · Lección 4: <code>asyncio</code> (Se ejecuta de verdad)</h1>
      <p>
        <code>asyncio</code> ejecuta múltiples <strong>corrutinas</strong> (<code>async def</code>) en un único hilo mediante un bucle de eventos cooperativo: cada vez que una corrutina encuentra <code>await asyncio.sleep(...)</code>, cede el turno a otra tarea sin bloquear el programa.
      </p>

      <h2>4.1 Corrutinas, <code>gather()</code>, semáforos y <code>wait_for()</code></h2>
      <p>
        Con <code>asyncio.gather()</code>, <code>create_task()</code> y <code>TaskGroup</code> lanzas tareas concurrentes; con <code>asyncio.wait_for()</code> pones límites de tiempo; con <code>asyncio.Semaphore(n)</code> limitas cuántas tareas corren a la vez y con <code>asyncio.Queue</code> implementas productor/consumidor.
      </p>
      <div class="callout">
        <div class="callout-title">Errores típicos en <code>asyncio</code></div>
        <p>1) Olvidar <code>await</code> produce <code>RuntimeWarning: coroutine was never awaited</code>. 2) Usar <code>time.sleep()</code> dentro de una corrutina congela todo el bucle de eventos; usa siempre <code>await asyncio.sleep()</code>.</p>
      </div>

      <h2>4.2 Comparación real: Secuencial vs. <code>asyncio.gather()</code></h2>
      <p>
        Ejecuta este bloque en Pyodide y observa cómo 3 esperas de 0.1s tardan ~0.3s en secuencial, pero apenas ~0.1s con <code>asyncio.gather()</code>:
      </p>
      <div class="code-playground">
        <textarea class="code-editor" data-file="secuencial_vs_gather.py" spellcheck="false">import asyncio, time

async def descarga(nombre, seg):
    await asyncio.sleep(seg)
    return nombre

t0 = time.perf_counter()
await descarga("A", 0.1)
await descarga("B", 0.1)
await descarga("C", 0.1)
print(f"Secuencial: {time.perf_counter() - t0:.2f}s")

t1 = time.perf_counter()
res = await asyncio.gather(descarga("A", 0.1), descarga("B", 0.1), descarga("C", 0.1))
print(f"gather():   {time.perf_counter() - t1:.2f}s -> {res}")</textarea>
      </div>

      <div id="m18-async-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e18-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e18-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e18-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e18-6"></div>
    `
  },
  {
    id: "m18-leccion-5",
    title: "Lección 5. Medir y optimizar + Proyecto Final",
    isSub: true,
    html: `
      <h1>Módulo 18 (Extra / Experto) · Lección 5: Medir y optimizar</h1>
      <p>
        <strong>Regla de oro:</strong> nunca optimices a ciegas sin medir primero.
      </p>

      <h2>5.1 Perfilado con <code>cProfile</code> y memoria con <code>tracemalloc</code></h2>
      <p>
        Para tiempo usa <code>timeit</code> / <code>time.perf_counter()</code>; para encontrar cuellos de botella por función usa <code>cProfile</code> y <code>pstats</code> (<code>ncalls</code>, <code>tottime</code>, <code>cumtime</code>); y para memoria usa <code>tracemalloc</code> y <code>sys.getsizeof()</code>.
        Las mayores ganancias vienen de elegir la estructura correcta (<code>set</code>/<code>dict</code> en vez de listas), usar comprensiones/generadores, <code>"".join(...)</code> en vez de <code>+=</code> en bucles, <code>@lru_cache</code>, <code>__slots__</code> y, para cálculo numérico masivo, salir a NumPy, Cython o Numba.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="cprofile_tracemalloc.py" spellcheck="false">import cProfile, tracemalloc

def trabajo_lento():
    return sum([i * i for i in range(20000)])

tracemalloc.start()
pr = cProfile.Profile()
pr.enable()
trabajo_lento()
pr.disable()
actual, pico = tracemalloc.get_traced_memory()
tracemalloc.stop()
print(f"Memoria pico: {pico / 1024:.1f} KB")
pr.print_stats(sort="tottime")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e18-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e18-8"></div>

      <h2>5.2 Proyecto Final: Descargador concurrente simulado</h2>
      <div class="code-playground">
        <textarea class="code-editor" data-file="descargador_final.py" spellcheck="false">import asyncio, logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)

async def descargar(sem: asyncio.Semaphore, idx: int) -> str:
    async with sem:
        await asyncio.sleep(0.02)
        return f"recurso-{idx}"

async def main() -> None:
    sem = asyncio.Semaphore(5)
    resultados = await asyncio.gather(*(descargar(sem, i) for i in range(20)))
    logging.info(f"Descargados {len(resultados)} recursos con límite de 5.")

await main()</textarea>
      </div>
    `
  },
  {
    id: "m18-resumen",
    title: "Resumen del Módulo 18",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 18: Concurrencia y Rendimiento</h1>
      <h2>Insignias del Módulo 18</h2>
      <div id="m18-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m18-b1"><div class="mod-badge-title">🔐 Entiende el GIL</div><div class="mod-badge-desc">Completa la Lección 1.</div></div>
        <div class="mod-badge" data-badge-id="m18-b2"><div class="mod-badge-title">⚡ Asíncrono</div><div class="mod-badge-desc">Lección 4 o E18.3.</div></div>
        <div class="mod-badge" data-badge-id="m18-b3"><div class="mod-badge-title">🔬 Cazador de cuellos de botella</div><div class="mod-badge-desc">Lección 5 o E18.8.</div></div>
        <div class="mod-badge" data-badge-id="m18-b4"><div class="mod-badge-title">🏆 Experto en concurrencia</div><div class="mod-badge-desc">Completa E18.3 a E18.8.</div></div>
      </div>
      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m18-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m18-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <h2>Quiz final del Módulo 18 (10 preguntas)</h2>
      <div id="mod18-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Qué herramienta esquiva el GIL usando memoria separada por núcleo?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q1" value="a" /> <code>threading</code></label><label class="quiz-option"><input type="radio" name="m18q1" value="b" /> <code>multiprocessing</code></label><label class="quiz-option"><input type="radio" name="m18q1" value="c" /> <code>asyncio</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Qué ocurre si llamas a <code>time.sleep(2)</code> dentro de una corrutina <code>async def</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q2" value="a" /> Bloquea todo el bucle de eventos impidiendo otras corrutinas.</label><label class="quiz-option"><input type="radio" name="m18q2" value="b" /> Cede el control igual que <code>asyncio.sleep</code>.</label><label class="quiz-option"><input type="radio" name="m18q2" value="c" /> Lanza un hilo nuevo.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué primitiva evita condiciones de carrera entre hilos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q3" value="a" /> <code>yield</code></label><label class="quiz-option"><input type="radio" name="m18q3" value="b" /> <code>timeit</code></label><label class="quiz-option"><input type="radio" name="m18q3" value="c" /> <code>threading.Lock()</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Por qué es obligatorio <code>if __name__ == "__main__":</code> con <code>multiprocessing</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q4" value="a" /> Para activar PEP 8.</label><label class="quiz-option"><input type="radio" name="m18q4" value="b" /> Evita que los procesos hijos vuelvan a lanzar más procesos al importar el archivo.</label><label class="quiz-option"><input type="radio" name="m18q4" value="c" /> Para liberar memoria.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Qué función ejecuta varias corrutinas concurrentemente y recoge sus resultados?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q5" value="a" /> <code>asyncio.gather()</code></label><label class="quiz-option"><input type="radio" name="m18q5" value="b" /> <code>asyncio.join()</code></label><label class="quiz-option"><input type="radio" name="m18q5" value="c" /> <code>asyncio.fork()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué limita <code>asyncio.Semaphore(3)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q6" value="a" /> El tiempo máximo a 3 segundos.</label><label class="quiz-option"><input type="radio" name="m18q6" value="b" /> El número de procesos.</label><label class="quiz-option"><input type="radio" name="m18q6" value="c" /> Máximo 3 corrutinas ejecutando esa sección a la vez.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. ¿Qué módulo de Python perfila qué funciones consumen más tiempo?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q7" value="a" /> <code>tracemalloc</code></label><label class="quiz-option"><input type="radio" name="m18q7" value="b" /> <code>cProfile</code></label><label class="quiz-option"><input type="radio" name="m18q7" value="c" /> <code>difflib</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Para qué sirve <code>tracemalloc</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q8" value="a" /> Medir y rastrear asignaciones de memoria.</label><label class="quiz-option"><input type="radio" name="m18q8" value="b" /> Crear candados.</label><label class="quiz-option"><input type="radio" name="m18q8" value="c" /> Medir latencia de red.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué ocurre si olvidas <code>await</code> al llamar una corrutina?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q9" value="a" /> Se ejecuta en segundo plano.</label><label class="quiz-option"><input type="radio" name="m18q9" value="b" /> Lanza <code>TimeoutError</code>.</label><label class="quiz-option"><input type="radio" name="m18q9" value="c" /> No se ejecuta y devuelve un objeto corrutina sin esperar.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué forma de concatenar 10.000 cadenas es más rápida y eficiente en Python?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m18q10" value="a" /> <code>s += x</code> en un bucle.</label><label class="quiz-option"><input type="radio" name="m18q10" value="b" /> <code>"".join(lista)</code></label><label class="quiz-option"><input type="radio" name="m18q10" value="c" /> Recursividad.</label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
    `
  }
];
