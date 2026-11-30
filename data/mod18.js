window.MOD18_DATA = [
  {
    id: "m18-leccion-1",
    title: "Lección 1. Concurrencia, paralelismo y el GIL",
    isSub: false,
    html: `
      <h1>Módulo 18 · Lección 1: Concurrencia, paralelismo y el GIL</h1>
      <p>
        Un programa secuencial ejecuta una instrucción tras otra: si necesita descargar 50 páginas web y cada una tarda 200 milisegundos en responder, el programa se quedará esperando 10 segundos completos con el procesador prácticamente dormido el 99% del tiempo. En el extremo opuesto, si necesitas procesar 100 millones de píxeles en un computador con 8 núcleos de CPU, un script secuencial solo aprovechará 1 núcleo y dejará los otros 7 sin hacer nada.
      </p>
      <p>
        Para resolver ambos cuellos de botella en Python debes dominar primero tres conceptos que la mayoría confunde: <strong>concurrencia</strong>, <strong>paralelismo</strong> y el famoso <strong>GIL (<em>Global Interpreter Lock</em>)</strong> de CPython.
      </p>

      <h2>1.1 Concurrencia vs. Paralelismo e I/O-bound vs. CPU-bound</h2>
      <ul>
        <li><strong>Concurrencia (estructurar):</strong> gestionar múltiples tareas que avanzan de forma intercalada (como un chef que pone agua a hervir y, mientras espera, corta verduras). Ideal para tareas <strong>I/O-bound</strong> (espera de red, disco, APIs, bases de datos).</li>
        <li><strong>Paralelismo (ejecutar simultáneamente):</strong> ejecutar varias tareas exactamente en el mismo nanosegundo usando múltiples núcleos físicos de CPU (como dos chefs cortando verduras a la vez). Indispensable para tareas <strong>CPU-bound</strong> (cálculo matemático intenso, compresión, renderizado).</li>
      </ul>

      <h2>1.2 Qué es el GIL y cómo decide qué herramienta elegir</h2>
      <p>
        El <strong>GIL</strong> es un candado interno de CPython que garantiza que <strong>solo un hilo ejecute bytecode de Python a la vez</strong> dentro de un mismo proceso, protegiendo el conteo de referencias de memoria. ¿Significa esto que los hilos en Python no sirven? En absoluto: cuando un hilo queda esperando una respuesta de red o disco (I/O), <strong>libera el GIL</strong> para que otros hilos trabajen. Donde el GIL sí impide acelerar es en cálculo puro de CPU con múltiples hilos —y ahí es donde entran <code>multiprocessing</code> o librerías en C/Rust como NumPy.
      </p>

      <table>
        <thead>
          <tr><th>Tipo de tarea</th><th>Cuello de botella</th><th>Herramienta recomendada en Python</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>I/O-bound (pocas o medias)</strong></td><td>Red / disco / APIs</td><td><code>threading</code> o <code>ThreadPoolExecutor</code></td></tr>
          <tr><td><strong>I/O-bound (miles simultáneas)</strong></td><td>Sockets / conexiones</td><td><code>asyncio</code> (concurrencia cooperativa)</td></tr>
          <tr><td><strong>CPU-bound (cálculo puro)</strong></td><td>Núcleos del procesador</td><td><code>multiprocessing</code> / <code>ProcessPoolExecutor</code></td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-filename="clasificar_cuello_botella.py">
        <textarea class="code-editor" spellcheck="false">tareas = [
    ("Descargar 200 URLs", "I/O-bound", "asyncio"),
    ("Leer 15 archivos JSON", "I/O-bound", "threading"),
    ("Factorizar números gigantes", "CPU-bound", "multiprocessing"),
    ("Procesar matrices numéricas", "CPU-bound", "NumPy / multiprocessing"),
]
for desc, tipo, herramienta in tareas:
    print(f"{desc:30s} | {tipo:9s} -> {herramienta}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">El futuro de Python: <em>Free-threaded Python</em> (PEP 703)</div>
        <p>Desde Python 3.13 existe un modo experimental sin GIL (<code>free-threaded</code>) que permite paralelismo real con hilos. Aun así, distinguir entre tareas I/O-bound y CPU-bound seguirá siendo esencial para elegir entre <code>asyncio</code>, hilos y procesos.</p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses concurrencia si tu código ya tarda 50 ms</div>
        <p>La concurrencia añade complejidad real (condiciones de carrera, depuración más difícil, sincronización). Mide primero el tiempo real de tu programa secuencial antes de introducir hilos, procesos o <code>asyncio</code>.</p>
      </div>

      <div id="m18-timeline-anim" class="viz-card"></div>
      <div id="m18-tool-game" class="viz-card"></div>
    `
  },
  {
    id: "m18-leccion-2",
    title: "Lección 2. Hilos con threading (simulado)",
    isSub: false,
    html: `
      <h1>Módulo 18 · Lección 2: Hilos con threading (simulado)</h1>
      <p>
        Cuando tu programa necesita realizar decenas de llamadas a una API o leer archivos simultáneamente usando librerías síncronas tradicionales (como <code>requests</code>), los <strong>hilos (<em>threads</em>)</strong> permiten solapar los tiempos de espera compartiendo el mismo espacio de memoria. Sin embargo, compartir memoria entre múltiples hilos introduce una categoría de bugs notoriamente difíciles de reproducir: las <strong>condiciones de carrera (<em>race conditions</em>)</strong>.
      </p>

      <h2>2.1 Cómo ocurre una condición de carrera en una línea inocente</h2>
      <p>
        Una instrucción tan simple como <code>contador += 1</code> <strong>no es atómica</strong>. Internamente el procesador realiza tres pasos separados: (1) lee el valor actual de <code>contador</code>, (2) le suma 1, y (3) escribe el nuevo valor de vuelta. Si el Hilo A y el Hilo B leen <code>10</code> al mismo tiempo antes de que cualquiera escriba, ambos calculan <code>11</code> y escriben <code>11</code>: se perdió una actualización silenciosamente.
      </p>

      <h2>2.2 Sincronización segura con <code>threading.Lock</code> y <code>ThreadPoolExecutor</code></h2>
      <p>
        Para proteger una <em>sección crítica</em> donde se modifica estado compartido, usamos un candado <strong><code>threading.Lock()</code></strong> siempre como administrador de contexto (<code>with lock:</code>) para garantizar que se libere incluso si ocurre una excepción. Y en lugar de crear y gestionar hilos manualmente con <code>Thread().start()</code> / <code>.join()</code>, en Python moderno preferimos la interfaz de alto nivel <strong><code>concurrent.futures.ThreadPoolExecutor</code></strong>, que administra un grupo reutilizable de trabajadores y recoge los resultados o excepciones limpiamente.
      </p>

      <div class="code-playground" data-filename="patron_lock_executor.py">
        <textarea class="code-editor" spellcheck="false">import threading

# Demostración del patrón seguro con Lock como administrador de contexto
candado = threading.Lock()
saldo = 1000

def retirar_seguro(monto: int) -> bool:
    global saldo
    with candado:
        if saldo >= monto:
            saldo -= monto
            return True
        return False

print("Retiro 400:", retirar_seguro(400), "| Saldo:", saldo)
print("Retiro 700:", retirar_seguro(700), "| Saldo:", saldo)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con los <em>deadlocks</em> (interbloqueos)</div>
        <p>Si el Hilo A adquiere <code>lock_1</code> y espera <code>lock_2</code> mientras el Hilo B adquiere <code>lock_2</code> y espera <code>lock_1</code>, ambos quedan congelados para siempre. Adquiere siempre múltiples locks en el mismo orden estricto o comunícate mediante <code>queue.Queue</code> (que ya es <em>thread-safe</em>).</p>
      </div>

      <div class="callout">
        <div class="callout-title">Nota sobre Pyodide en el navegador</div>
        <p>El entorno WebAssembly del navegador no permite crear hilos del sistema operativo POSIX reales; por eso aquí practicamos la sintaxis y lógica de sincronización junto con el simulador visual interactivo, y en tu computadora local el mismo código correrá con hilos nativos.</p>
      </div>

      <div id="m18-race-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e18-1"></div>
    `
  },
  {
    id: "m18-leccion-3",
    title: "Lección 3. Procesos con multiprocessing (simulado)",
    isSub: false,
    html: `
      <h1>Módulo 18 · Lección 3: Procesos con multiprocessing (simulado)</h1>
      <p>
        Cuando tu cuello de botella es cálculo intensivo de CPU —entrenamiento de modelos, simulaciones físicas, análisis de imágenes o criptografía—, los hilos de Python no aceleran el programa porque todos compiten por el mismo GIL. Para desatar el poder de los 4, 8 o 16 núcleos físicos de tu procesador necesitas <strong>múltiples procesos</strong> mediante <code>multiprocessing</code> o <code>concurrent.futures.ProcessPoolExecutor</code>.
      </p>

      <h2>3.1 Memoria aislada, serialización (<code>pickle</code>) y costo de creación</h2>
      <p>
        Cada proceso hijo ejecuta su <strong>propio intérprete de Python independiente con su propio GIL y su propia memoria privada</strong>. Esto trae una gran ventaja (desaparecen las condiciones de carrera por memoria compartida) y dos costos importantes que debes considerar al diseñar tu arquitectura:
      </p>
      <ul>
        <li><strong>Costo de arranque (<em>overhead</em>):</strong> crear un proceso tarda decenas de milisegundos, mucho más que crear un hilo. Solo compensa dividir trabajo en procesos cuando cada tarea tarda lo suficiente como para amortizar ese arranque.</li>
        <li><strong>Serialización con <code>pickle</code>:</strong> todos los argumentos enviados al proceso hijo y todos los resultados devueltos deben poder serializarse con <code>pickle</code> (funciones top-level, diccionarios, listas, números; las funciones <code>lambda</code> o <em>closures</em> locales normalmente fallan al serializarse).</li>
      </ul>

      <div class="code-playground" data-filename="patron_process_pool.py">
        <textarea class="code-editor" spellcheck="false">import pickle

def es_primo(n: int) -> bool:
    if n < 2:
        return False
    return all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))

# Verificar que nuestra función y datos son serializables para ProcessPoolExecutor
lote = [101, 103, 104, 107, 109]
serializado = pickle.dumps((es_primo, lote))
print("Bytes para IPC (pickle):", len(serializado))
print("Primos encontrados:", [x for x in lote if es_primo(x)])</textarea>
      </div>

      <h2>3.2 La guardia obligatoria <code>if __name__ == "__main__":</code></h2>
      <p>
        En Windows y macOS, <code>multiprocessing</code> crea procesos hijos usando el método <code>spawn</code>: cada proceso hijo <strong>vuelve a importar tu archivo <code>.py</code> desde la línea 1</strong>. Si no proteges la creación del <code>ProcessPoolExecutor</code> dentro de <code>if __name__ == "__main__":</code>, cada proceso hijo intentará crear más procesos hijos indefinidamente (una <em>fork bomb</em>) hasta que Python detiene la ejecución con <code>RuntimeError</code>.
      </p>

      <div class="callout">
        <div class="callout-title">¿Cuántos procesos crear?</div>
        <p>Crear 100 procesos en una CPU de 8 núcleos empeora el rendimiento por cambios de contexto. Usa <code>os.cpu_count()</code> (el valor por defecto de <code>ProcessPoolExecutor()</code>) como límite natural para tareas CPU-bound.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Alternativa aún más rápida para ciencia de datos</div>
        <p>Antes de paralelizar bucles Python con <code>multiprocessing</code>, revisa si puedes vectorizar el cálculo con <strong>NumPy</strong>: una operación vectorizada en C suele ser 50× más rápida en un solo núcleo que un bucle Python repartido en 8 procesos.</p>
      </div>

      <div id="m18-mp-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e18-2"></div>
    `
  },
  {
    id: "m18-leccion-4",
    title: "Lección 4. Programación asíncrona con asyncio",
    isSub: false,
    html: `
      <h1>Módulo 18 · Lección 4: Programación asíncrona con asyncio</h1>
      <p>
        ¿Cómo logra un servidor moderno escrito en Python (como FastAPI o aiohttp) atender a <strong>10,000 conexiones simultáneas</strong> sin crear 10,000 hilos que agotarían la memoria RAM del servidor? La respuesta es la <strong>concurrencia cooperativa de un solo hilo</strong> mediante el módulo estándar <strong><code>asyncio</code></strong> y las palabras clave <code>async</code> / <code>await</code>.
      </p>
      <p>
        A diferencia de los hilos —donde el sistema operativo interrumpe tu código en cualquier instante—, en <code>asyncio</code> existe un único <strong>bucle de eventos (<em>event loop</em>)</strong> y cada corrutina cede el control voluntariamente cada vez que alcanza un <code>await</code> (una espera de red, temporizador o lectura asíncrona). Mientras una corrutina espera, el bucle de eventos avanza otras cientos de corrutinas sin crear ni un hilo extra.
      </p>

      <h2>4.1 Corrutinas (<code>async def</code>), <code>await</code> y concurrencia real con <code>asyncio.gather()</code></h2>
      <p>
        Llamar a una función definida con <code>async def</code> no ejecuta su cuerpo: devuelve un <strong>objeto corrutina</strong> que debe ser esperado con <code>await</code>. Un error muy frecuente al empezar con <code>asyncio</code> es escribir tres <code>await</code> uno debajo del otro: eso sigue siendo <strong>100% secuencial</strong>. Para lanzar tareas de forma verdaderamente concurrente, las agrupamos con <strong><code>asyncio.gather(...)</code></strong> (o <code>asyncio.TaskGroup</code> en Python 3.11+).
      </p>

            <div class="callout">
        <strong>Nota de portabilidad (<code>await</code> de nivel superior):</strong> en este libro (Pyodide) puedes ejecutar <code>await main()</code> directamente en el nivel superior, igual que en un cuaderno Jupyter. En un script local de Python estándar (CPython), <code>await</code> fuera de una función <code>async def</code> produce <code>SyntaxError</code>; allí usa siempre <code>asyncio.run(main())</code>.
      </div>

      <div class="code-playground" data-filename="asyncio_secuencial_vs_gather.py">
        <textarea class="code-editor" spellcheck="false">import asyncio
import time

async def consultar_api(nombre: str, demora: float) -> str:
    await asyncio.sleep(demora)
    return f"{nombre} listo"

async def main():
    # 1. Secuencial (suma las demoras)
    t0 = time.perf_counter()
    await consultar_api("A", 0.10)
    await consultar_api("B", 0.12)
    t_seq = time.perf_counter() - t0

    # 2. Concurrente con gather (tarda solo el máximo)
    t1 = time.perf_counter()
    res = await asyncio.gather(consultar_api("A", 0.10), consultar_api("B", 0.12))
    t_par = time.perf_counter() - t1

    print(f"Secuencial:  {t_seq:.3f} s")
    print(f"Concurrente: {t_par:.3f} s -> {res}")

await main()</textarea>
      </div>

      <h2>4.2 Control de tráfico: <code>Semaphore</code>, <code>Queue</code> y <code>wait_for</code></h2>
      <p>
        Lanzar 5,000 peticiones HTTP a la vez con <code>gather()</code> puede saturar al servidor remoto y hacer que te bloqueen. Para diseñar sistemas asíncronos resilientes, <code>asyncio</code> ofrece tres primitivos esenciales: <strong><code>asyncio.Semaphore(n)</code></strong> limita cuántas corrutinas acceden simultáneamente a un recurso; <strong><code>asyncio.Queue</code></strong> desacopla productores de consumidores; y <strong><code>asyncio.wait_for(coro, timeout=...)</code></strong> garantiza que ninguna tarea lenta cuelgue tu aplicación indefinidamente, lanzando <code>asyncio.TimeoutError</code> si vence el plazo.
      </p>

      <div class="code-playground" data-filename="asyncio_semaforo_timeout.py">
        <textarea class="code-editor" spellcheck="false">import asyncio

async def tarea_limitada(sem: asyncio.Semaphore, idx: int) -> int:
    async with sem:
        await asyncio.sleep(0.03)
        return idx * 10

async def main():
    sem = asyncio.Semaphore(2)  # Máximo 2 tareas simultáneas
    resultados = await asyncio.gather(*(tarea_limitada(sem, i) for i in range(1, 5)))
    print("Resultados controlados:", resultados)

await main()</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">El pecado capital de <code>asyncio</code>: bloquear el event loop</div>
        <p>Nunca llames a <code>time.sleep(5)</code> ni a <code>requests.get()</code> dentro de una función <code>async def</code>: congelarías por completo el bucle de eventos bloqueando a las otras mil corrutinas. Usa siempre equivalentes asíncronos (<code>await asyncio.sleep()</code>, <code>httpx.AsyncClient</code>) o delega código bloqueante con <code>await asyncio.to_thread(fn)</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>asyncio.run(main())</code> en scripts locales</div>
        <p>En entornos interactivos como Pyodide o Jupyter el bucle de eventos ya está corriendo y puedes usar <code>await main()</code> directamente; en un archivo <code>.py</code> local arrancarás el programa con <code>asyncio.run(main())</code>.</p>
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
    isSub: false,
    html: `
      <h1>Módulo 18 · Lección 5: Medir y optimizar + Proyecto Final</h1>
      <p>
        Donald Knuth acuñó una de las frases más sabias de la ingeniería de software: <em>"la optimización prematura es la raíz de todos los males"</em>. Reescribir código claro en trucos crípticos sin haber medido dónde se gasta realmente el tiempo suele empeorar la mantenibilidad y apenas ahorrar un 1%. En Python profesional, optimizar sigue una disciplina estricta: <strong>primero escribe código correcto y legible, luego mide con herramientas reales (<em>profiling</em>), y solo entonces optimiza el 5% de funciones donde ocurre el 90% del tiempo</strong>.
      </p>

      <h2>5.1 Medición precisa: <code>time.perf_counter()</code>, <code>timeit</code> y <code>cProfile</code></h2>
      <p>
        Nunca uses <code>time.time()</code> para benchmarks porque el reloj del sistema puede ajustarse hacia atrás (NTP). Usa <strong><code>time.perf_counter()</code></strong> para medir bloques puntuales con resolución de nanosegundos, <strong><code>timeit</code></strong> para promediar miles de micro-ejecuciones eliminando ruido, y <strong><code>cProfile</code></strong> para obtener un mapa completo de cuántas veces se llamó cada función y cuánto tiempo acumulado consumió.
      </p>

      <div class="code-playground" data-filename="benchmark_timeit.py">
        <textarea class="code-editor" spellcheck="false">import timeit

t_bucle = timeit.timeit(
    "res = []\\nfor i in range(1000): res.append(i * i)",
    number=500,
)
t_comp = timeit.timeit(
    "res = [i * i for i in range(1000)]",
    number=500,
)
print(f"Bucle for + append: {t_bucle*1000:.2f} ms")
print(f"List comprehension: {t_comp*1000:.2f} ms")
print(f"Aceleración:        {t_bucle / t_comp:.2f}x")</textarea>
      </div>

      <h2>5.2 Las 5 optimizaciones de mayor impacto real en Python</h2>
      <ol>
        <li><strong>Mejorar el algoritmo (Big-O):</strong> cambiar una búsqueda O(n²) con lista por un <code>set</code>/<code>dict</code> O(n) suele acelerar 100× a 1,000× —ningún micro-truco supera a elegir el algoritmo correcto.</li>
        <li><strong>Empujar el trabajo al núcleo en C:</strong> usar <code>sum()</code>, <code>any()</code>, <code>"".join()</code>, comprensiones, <code>collections.Counter</code> e <code>itertools</code> en lugar de bucles manuales lentos.</li>
        <li><strong>Memoización con <code>@lru_cache</code>:</strong> evitar recalcular funciones puras repetitivas.</li>
        <li><strong>Generadores y <code>slots=True</code>:</strong> recortar el consumo de RAM para mantener datos en caché de CPU.</li>
        <li><strong>Concurrencia apropiada:</strong> <code>asyncio</code> para I/O masivo y <code>multiprocessing</code> / NumPy para cálculo CPU-bound.</li>
      </ol>

            <div class="callout">
        <strong>Nota de portabilidad (<code>asyncio.run()</code> en local):</strong> al igual que en la lección anterior, el playground de Pyodide permite <code>await</code> de nivel superior, pero al ejecutar el proyecto final en tu máquina con <code>python3 proyecto.py</code> debes invocar la corrutina principal mediante <code>asyncio.run(pipeline_final())</code>.
      </div>

      <div class="code-playground" data-filename="proyecto_final_pipeline.py">
        <textarea class="code-editor" spellcheck="false">import asyncio
import time
from collections import Counter

async def obtener_lote(id_lote: int, textos: list[str]) -> Counter:
    await asyncio.sleep(0.04)  # Simula I/O de red/archivo
    conteo = Counter()
    for linea in textos:
        conteo.update(linea.lower().split())
    return conteo

async def pipeline_final():
    t0 = time.perf_counter()
    lotes = [
        ["python rapido claro", "python asyncio rapido"],
        ["datos estructuras python", "algoritmos claros datos"],
        ["testing pytest python", "codigo limpio python"],
    ]
    parciales = await asyncio.gather(*(obtener_lote(i, l) for i, l in enumerate(lotes)))
    total = sum(parciales, Counter())
    dt = (time.perf_counter() - t0) * 1000
    print(f"Pipeline completado en {dt:.1f} ms")
    print("Top 5 términos:", total.most_common(5))

await pipeline_final()</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">¡Has completado el recorrido de cero a nivel profesional!</div>
        <p>Desde tu primer <code>hello_world.py</code> hasta estructuras de datos, POO avanzada, <code>unittest</code>/<code>pytest</code>, Big-O, regex y <code>asyncio</code>, ya cuentas con el mapa mental completo de Python 3 moderno. El siguiente paso es construir proyectos propios, leer código de librerías reales y mantener el hábito de probar y medir tu código.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Memoria con <code>tracemalloc</code></div>
        <p>Cuando sospeches una fuga de memoria en un servicio de larga duración, activa <code>tracemalloc.start()</code> de la biblioteca estándar para tomar instantáneas y ver exactamente qué archivo y qué línea están reteniendo más megabytes.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e18-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e18-8"></div>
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
