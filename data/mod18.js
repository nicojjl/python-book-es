window.MOD18_DATA = [
  {
    id: "m18-leccion-1",
    title: "Lección 1. Concurrencia, paralelismo y el GIL",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Concurrencia, paralelismo y el GIL</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-proyecto-minibanco-v5">Mini Banco v5 (M17)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Distinguir con precisión concurrencia, paralelismo, tareas ligadas a CPU y tareas ligadas a E/S.</li>
      <li>Explicar el papel del GIL en CPython y cuándo bloquea o libera la ejecución.</li>
      <li>Elegir entre <code>asyncio</code>, <code>threading</code> y <code>multiprocessing</code> según el cuello de botella.</li>
    </ul>
  </div>
</section>
<p>Imagina un servicio de monitoreo en Santiago que debe consultar el estado de veinte sucursales por red mientras calcula indicadores financieros en lote. Si consulta una sucursal tras otra esperando cada respuesta, el programa pasa el noventa por ciento del tiempo sin hacer nada esperando a la red. Pero si intentas acelerar un cálculo matemático intensivo agregando diez hilos en CPython, descubrirás con sorpresa que no corre más rápido. Entender por qué ocurre eso requiere separar tres conceptos que suelen confundirse: <strong>concurrencia</strong>, <strong>paralelismo</strong> y el <strong>GIL</strong>.</p>
<h2>1. Modelo mental: la cocina, los cocineros y una sola llave</h2>
<p>Piensa en tu programa como una cocina profesional. <strong>Concurrencia</strong> es un solo cocinero atendiendo varias ollas a la vez: mientras el arroz hierve (espera de entrada/salida o <em>I/O-bound</em>), pica las verduras y revisa la salsa; no hace dos acciones en el mismo microsegundo, pero avanza varias tareas sin quedarse inmóvil mirando una olla. <strong>Paralelismo</strong>, en cambio, son varios cocineros trabajando al mismo tiempo en mesones distintos (varios núcleos de CPU), ideal para trabajo pesado de cálculo (<em>CPU-bound</em>) como comprimir imágenes o procesar millones de filas.</p>
<p>¿Qué es entonces el <strong>GIL</strong> (<em>Global Interpreter Lock</em>) de CPython? Imagina que la cocina tiene una sola llave maestra para tocar el inventario de ingredientes (la memoria interna y el conteo de referencias de objetos Python). Aunque contrates cuatro cocineros (hilos de <code>threading</code>), solo uno puede sostener la llave a la vez cuando ejecuta <span lang="en">bytecode</span> Python. En tareas de red o disco, el cocinero suelta la llave mientras espera la respuesta y otro avanza; en cálculo puro de CPU en Python, todos hacen fila por la misma llave y el paralelismo real exige procesos separados (<code>multiprocessing</code>), cada uno con su propia cocina y su propia llave.</p>
<div id="m18-timeline-anim" class="viz-card"></div>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si tienes 4 tareas de espera de red de 100 pasos cada una, ¿cuántos pasos totales toma ejecutarlas en serie frente a ejecutarlas de forma concurrente intercalada?</p>
</details>
<div class="code-playground" data-filename="modelo_concurrencia_pasos.py">
  <textarea class="code-editor" spellcheck="false"># Simulacion determinista en el navegador (sin reloj real):
# compara pasos totales en serie vs concurrencia cooperativa (I/O-bound).
tareas = [("Valparaiso", 3), ("Lima", 2), ("Bogota", 4)]

pasos_serie = sum(espera + 1 for _, espera in tareas)
# En concurrencia, las esperas de red se solapan y domina la espera maxima
pasos_concurrente = max(espera for _, espera in tareas) + len(tareas)

print("Pasos en serie:      ", pasos_serie)
print("Pasos concurrentes:  ", pasos_concurrente)
print("Pasos ahorrados:     ", pasos_serie - pasos_concurrente)</textarea>
</div>
<h2>2. El GIL con evidencia determinista (sin tiempos de reloj)</h2>
<p>Medir el GIL con <code>time.perf_counter()</code> dentro del navegador es engañoso porque Pyodide 0.26.4 corre en un único hilo WebAssembly y las marcas de tiempo fluctúan según el equipo. En su lugar, podemos modelar de forma <strong>100 % determinista</strong> cómo el GIL serializa los pasos de <span lang="en">bytecode</span> entre dos hilos ligados a CPU frente a dos procesos independientes con dos núcleos:</p>
<div class="code-playground" data-filename="gil_modelo_determinista.py">
  <textarea class="code-editor" spellcheck="false"># Simulacion determinista del GIL (reproducible en navegador y Python local):
# cada unidad de trabajo CPU exige 1 turno exclusivo bajo el GIL.
def simular_cpu_con_gil(cargas):
    turnos_gil = 0
    for nombre, unidades in cargas:
        turnos_gil += unidades
    return turnos_gil

def simular_cpu_multiproceso(cargas, nucleos):
    # Reparto por carga: el tiempo logico equivale al nucleo mas cargado
    cubetas = [0] * nucleos
    for _, unidades in sorted(cargas, key=lambda x: -x[1]):
        idx = cubetas.index(min(cubetas))
        cubetas[idx] += unidades
    return max(cubetas), cubetas

lote = [("Calculo-A", 40), ("Calculo-B", 40), ("Calculo-C", 20), ("Calculo-D", 20)]
print("Turnos CPU bajo GIL (1 llave):     ", simular_cpu_con_gil(lote))
print("Turnos CPU en 2 procesos (2 llaves):", simular_cpu_multiproceso(lote, 2))</textarea>
</div>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (CPython 3.12 — salida de referencia):</strong> en un equipo real con CPython 3.12 (Linux x86_64, 4 núcleos), ejecutar <code>sum(i*i for i in range(5_000_000))</code> dos veces en serie toma ~0,62 s; con 2 hilos <code>threading.Thread</code> toma ~0,64 s (el GIL impide acelerar cálculo puro en Python); y con 2 procesos <code>ProcessPoolExecutor(max_workers=2)</code> baja a ~0,33 s. En el navegador (Pyodide 0.26.4) no existen hilos ni procesos paralelos del SO, por lo que aquí estudiamos los modelos deterministas y ejecutamos <code>asyncio</code> real.
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Creer que «más hilos siempre acelera»:</strong> en tareas <em>CPU-bound</em> en Python puro, lanzar 8 hilos no solo no acelera por el GIL, sino que añade costo de cambio de contexto y suele empeorar el rendimiento frente a 1 solo hilo.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Usar <code>multiprocessing</code> para tareas diminutas:</strong> crear procesos del sistema operativo y serializar argumentos con <code>pickle</code> tiene un costo fijo alto. Para listas de pocos cientos de elementos, un proceso único secuencial es más rápido y simple.
</div>
<h2>3. Cómo elegir herramienta: clasificador rápido</h2>
<p>Antes de escribir código concurrente, clasifica tu tarea con dos preguntas: ¿espera red/disco (<em>I/O-bound</em>) o calcula intensamente (<em>CPU-bound</em>)? Si es I/O-bound con cientos de conexiones simultáneas y librerías compatibles, usa <code>asyncio</code>; si es I/O-bound con librerías síncronas bloqueantes, usa <code>threading</code> / <code>ThreadPoolExecutor</code>; si es CPU-bound en Python puro, usa <code>multiprocessing</code> / <code>ProcessPoolExecutor</code> (o delega el cálculo a extensiones en C/Rust que liberan el GIL).</p>
<div class="code-playground" data-filename="clasificador_tareas.py">
  <textarea class="code-editor" spellcheck="false">def recomendar_herramienta(tipo, tareas_simultaneas):
    if tipo == "cpu":
        return "multiprocessing" if tareas_simultaneas >= 2 else "secuencial"
    if tipo == "io":
        return "asyncio" if tareas_simultaneas >= 20 else "threading"
    return "secuencial"

for caso in [("cpu", 4), ("io", 50), ("io", 5), ("cpu", 1)]:
    print(caso, "->", recomendar_herramienta(*caso))</textarea>
</div>
<div id="m18-tool-game" class="viz-card"></div>
<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> Partiendo del importador de extractos del Módulo 17, en Mini Banco v6 recibiremos extractos de múltiples sucursales a la vez: la lectura de sucursales es <em>I/O-bound</em> (ideal para <code>asyncio</code>), mientras que actualizar el saldo compartido en <code>IndiceCuentas</code> exige sincronización explícita para no perder movimientos.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué 4 hilos de <code>threading</code> no aceleran un cálculo matemático puro en Python en CPython?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Para paralelismo CPU real en Python puro se usan procesos separados."><input type="radio" name="m18l1q1" value="a" /> Porque el GIL permite que solo un hilo ejecute <span lang="en">bytecode</span> Python a la vez dentro del mismo proceso.</label>
  <label class="quiz-option" data-feedback="Incorrecto: CPython sí crea múltiples hilos del SO, útiles para tareas ligadas a E/S."><input type="radio" name="m18l1q1" value="b" /> Porque Python prohíbe crear más de un hilo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los hilos comparten el mismo espacio de memoria."><input type="radio" name="m18l1q1" value="c" /> Porque los hilos no pueden leer variables globales.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: si un extracto bancario llega con 10.000 líneas de texto para validar con regex, ¿qué optimización simple de M17 debes aplicar antes de pensar en concurrencia?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evitas recompilar y mejoras la claridad antes de introducir complejidad concurrente."><input type="radio" name="m18l1q2" value="a" /> Compilar el patrón una sola vez fuera del bucle con <code>re.compile()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: .* acepta cualquier cadena y rompe la validación."><input type="radio" name="m18l1q2" value="b" /> Cambiar <code>re.fullmatch</code> por <code>.*</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: omitir la normalización introduce bugs silenciosos con NFC/NFD."><input type="radio" name="m18l1q2" value="c" /> Eliminar <code>unicodedata.normalize</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. Tu servicio debe consultar 80 APIs HTTP de sucursales sin bloquear el hilo principal. ¿Qué herramienta encaja mejor?</p>
  <label class="quiz-option" data-feedback="Incorrecto: 80 procesos consumen mucha RAM para tareas que solo esperan red."><input type="radio" name="m18l1q3" value="a" /> <code>multiprocessing</code> con 80 procesos.</label>
  <label class="quiz-option" data-feedback="¡Exacto! asyncio sobresale en concurrencia masiva ligada a E/S."><input type="radio" name="m18l1q3" value="b" /> <code>asyncio</code>, porque maneja decenas o cientos de esperas de E/S en un solo bucle de eventos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sumaría las 80 latencias una detrás de otra."><input type="radio" name="m18l1q3" value="c" /> Un bucle <code>for</code> secuencial con <code>time.sleep</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Concurrencia es gestionar varias tareas intercaladas; paralelismo es ejecutar varias a la vez en distintos núcleos. (2) Distingue siempre entre cuello de botella CPU-bound e I/O-bound. (3) El GIL serializa <span lang="en">bytecode</span> Python entre hilos del mismo proceso, pero se libera en esperas de E/S. (4) En Pyodide 0.26.4 los modelos de hilos/procesos se simulan de forma determinista y <code>asyncio</code> se ejecuta de verdad. (5) Elige siempre la herramienta más simple que resuelva el cuello de botella.<br>
  <strong>Qué sigue:</strong> en la Lección 2 estudiarás condiciones de carrera y cómo proteger estado compartido con <code>Lock</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-m18-1-1"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-1-2"></div>
`
  },
  {
    id: "m18-leccion-2",
    title: "Lección 2. Hilos, condiciones de carrera y Lock",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. Hilos, condiciones de carrera y Lock</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-leccion-1">Concurrencia y GIL (M18-L1)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Entender el ciclo de vida de un hilo (<code>Thread</code>, <code>start</code>, <code>join</code>) y el estado compartido.</li>
      <li>Reproducir de forma determinista una condición de carrera y corregirla con <code>threading.Lock</code>.</li>
      <li>Reconocer un <em><span lang="en">deadlock</span></em> y usar colas seguras (<code>queue.Queue</code>) para comunicar trabajadores.</li>
    </ul>
  </div>
</section>
<p>Dos cajeros automáticos leen simultáneamente el saldo de una misma cuenta ($10.000), ambos comprueban que alcanza para retirar $6.000 y ambos escriben $4.000: el banco acaba de regalar $6.000 por una <strong>condición de carrera</strong>. Este fallo aparece siempre que dos flujos concurrentes leen, modifican y escriben el mismo dato sin coordinación. En esta lección verás exactamente cómo ocurre y cómo erradicarlo con <code>threading.Lock</code> y <code>queue.Queue</code>.</p>
<h2>1. Condición de carrera determinista vs protección con <code>Lock</code></h2>
<p>En Python, una operación aparentemente simple como <code>saldo += monto</code> se descompone internamente en tres pasos: <strong>leer</strong> el valor actual, <strong>sumar</strong> en una variable temporal y <strong>escribir</strong> el resultado. Si el planificador cambia de hilo entre leer y escribir, el segundo hilo pisa el trabajo del primero. En el navegador (Pyodide 0.26.4), <code>threading.Thread.start()</code> no crea hilos POSIX del sistema operativo; por eso reproducimos el intercalado exacto mediante un <strong>planificador cooperativo determinista con generadores</strong> (rotulado como simulación) y luego protegemos la sección crítica con un <code>threading.Lock</code> real de la biblioteca estándar.</p>
<div id="m18-race-sim" class="viz-card"></div>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si dos tareas depositan +100 cada una sobre saldo 0, pero ambas leen 0 antes de escribir, ¿cuál será el saldo final sin Lock frente al saldo con Lock?</p>
</details>
<div class="code-playground" data-filename="carrera_vs_lock.py">
  <textarea class="code-editor" spellcheck="false">import threading

# Simulacion determinista del intercalado de 2 hilos (Pyodide + Python local)
def ejecutar_sin_lock():
    estado = {"saldo": 0}
    def trabajador(monto):
        leido = estado["saldo"]
        yield "pausa_tras_leer"
        estado["saldo"] = leido + monto

    t1, t2 = trabajador(100), trabajador(100)
    next(t1); next(t2)  # ambos leen 0 antes de que ninguno escriba
    for t in (t1, t2):
        try:
            next(t)
        except StopIteration:
            pass
    return estado["saldo"]

def ejecutar_con_lock():
    estado = {"saldo": 0}
    candado = threading.Lock()
    for monto in (100, 100):
        with candado:
            leido = estado["saldo"]
            estado["saldo"] = leido + monto
    return estado["saldo"]

print("Saldo SIN Lock (condicion de carrera):", ejecutar_sin_lock())
print("Saldo CON Lock (correcto):            ", ejecutar_con_lock())</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Olvidar <code>with lock:</code> o liberar manualmente:</strong> si llamas a <code>lock.acquire()</code> y ocurre una excepción antes de <code>lock.release()</code>, el candado queda bloqueado para siempre. Usa siempre el gestor de contexto <code>with lock:</code> (que garantiza liberar el candado incluso ante errores).
</div>
<p>Observa por qué las condiciones de carrera son tan difíciles de depurar en sistemas reales de producción: cuando ejecutas tu código en pruebas locales con diez operaciones, rara vez ocurre un cambio de hilo justo entre la lectura y la escritura, de modo que el programa parece funcionar sin errores durante semanas. Pero bajo carga real —por ejemplo, en el cierre de mes de una cooperativa con cientos de usuarios simultáneos— el intercalado indeseado ocurre varias veces por minuto y corrompe los saldos sin lanzar ninguna excepción.</p>
<p>Una forma disciplinada de razonar sobre <code>threading.Lock</code> consiste en identificar primero cuál es exactamente el <strong>recurso compartido mutable</strong> y cuál es la <strong>invariante</strong> que nunca puede romperse (por ejemplo, que el saldo nunca sea negativo y que toda escritura refleje el último saldo confirmado). Todo fragmento de código que lee ese recurso para decidir cómo modificarlo forma una <em>sección crítica</em> y debe ejecutarse dentro de <code>with candado:</code>. Mantén la sección crítica lo más corta posible: prepara los datos, valida el formato de entrada y registra trazas fuera del candado, y reserva el bloqueo exclusivamente para la operación atómica sobre el estado compartido.</p>
<h2>2. <em><span lang="en">Deadlock</span></em> (abrazo mortal) y comunicación con <code>queue.Queue</code></h2>
<p>Un <strong><span lang="en">deadlock</span></strong> ocurre cuando el hilo A adquiere <code>lock_1</code> y espera por <code>lock_2</code>, mientras simultáneamente el hilo B adquirió <code>lock_2</code> y espera por <code>lock_1</code>: ninguno puede avanzar jamás (explicado aquí <strong>sin ejecutarlo</strong> para no colgar el proceso). La regla preventiva más simple es establecer un <strong>orden global fijo</strong> para adquirir candados (por ejemplo, ordenar siempre las cuentas por su identificador antes de bloquear ambas) o evitar compartir memoria mutable usando una cola segura <code>queue.Queue</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Lanzar un hilo sin <code>.join()</code>:</strong> en CPython local, si el programa principal imprime el resultado antes de llamar a <code>hilo.join()</code>, leerá datos incompletos porque los hilos secundarios aún no han terminado su trabajo.
</div>
<div class="code-playground" data-filename="cola_caja_queue.py">
  <textarea class="code-editor" spellcheck="false">import queue
import threading

# queue.Queue y threading.Lock funcionan de verdad en Pyodide y CPython 3.12
cola = queue.Queue()
candado = threading.Lock()
procesados = []

for pedido in ["BOLETA-01", "BOLETA-02", "BOLETA-03"]:
    cola.put(pedido)

while not cola.empty():
    item = cola.get()
    with candado:
        procesados.append(item)
    cola.task_done()

print("Atendidos en orden FIFO:", procesados)</textarea>
</div>
<p>Al probar código con candados en tu equipo, recuerda también que <code>threading.RLock</code> permite reentrada desde el mismo hilo cuando una función protegida llama a otra función que adquiere el mismo candado, evitando bloqueos accidentales.</p>
<h2>3. Referencia real en CPython 3.12 (hilos del sistema operativo)</h2>
<p>En tu computador con CPython 3.12 puedes ejecutar <code>threading.Thread</code> directamente. El bloque siguiente verifica de forma determinista el contrato de <code>Lock</code> y documenta la salida real en CPython 3.12:</p>
<div class="code-playground" data-filename="contrato_lock_reentrancia.py">
  <textarea class="code-editor" spellcheck="false">import threading

candado = threading.Lock()
print("Adquirir 1ra vez (no bloqueante):", candado.acquire(blocking=False))
print("Adquirir 2da vez ya ocupado:     ", candado.acquire(blocking=False))
candado.release()
print("Adquirir tras liberar:           ", candado.acquire(blocking=False))
candado.release()</textarea>
</div>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (CPython 3.12):</strong> al crear 2 <code>threading.Thread</code> que incrementan un contador 100.000 veces cada uno con <code>with lock:</code> y esperar ambos con <code>t.join()</code>, la salida real en CPython 3.12 es siempre <code>Total protegido: 200000</code>. Sin <code>Lock</code>, el resultado varía entre ejecuciones y pierde miles de incrementos.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> En Mini Banco v6 envolveremos las actualizaciones de saldo de <code>IndiceCuentas</code> con un <code>Lock</code> explícito para que dos cargos simultáneos sobre la misma cuenta jamás produzcan un saldo negativo ni pierdan un abono.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué garantiza el uso de <code>with lock:</code> frente a llamar a <code>lock.acquire()</code> y <code>lock.release()</code> por separado?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Evita candados huérfanos que bloquean el resto del programa."><input type="radio" name="m18l2q1" value="a" /> Que el candado siempre se libera al salir del bloque, incluso si ocurre una excepción.</label>
  <label class="quiz-option" data-feedback="Incorrecto: Lock sincroniza memoria compartida, no elimina el GIL."><input type="radio" name="m18l2q1" value="b" /> Que el código corre en varios núcleos saltándose el GIL.</label>
  <label class="quiz-option" data-feedback="Incorrecto: join() sigue siendo necesario para esperar la finalización."><input type="radio" name="m18l2q1" value="c" /> Que los hilos no necesitan <code>.join()</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: si dos hilos escriben logs concurrentes con formato <code>YYYY-MM-DD [NIVEL] msg</code>, ¿qué herramienta de M17 permite extraer esos campos por nombre al auditarlos?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Mantienen el parser legible y resistente a cambios."><input type="radio" name="m18l2q2" value="a" /> Grupos con nombre <code>(?P&lt;campo&gt;...)</code> y <code>m.groupdict()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: dedent solo quita sangría común."><input type="radio" name="m18l2q2" value="b" /> <code>textwrap.dedent()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso solo codifica caracteres ASCII a bytes."><input type="radio" name="m18l2q2" value="c" /> <code>.encode('ascii')</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Cómo se previene un <span lang="en">deadlock</span> cuando una transferencia necesita bloquear tanto la cuenta origen como la cuenta destino?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Rompe la espera circular que origina el deadlock."><input type="radio" name="m18l2q3" value="a" /> Adquiriendo siempre ambos candados en un orden global determinista (por ejemplo, ordenando los IDs de cuenta).</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso reintroduce condiciones de carrera."><input type="radio" name="m18l2q3" value="b" /> Eliminando los candados por completo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: dormir no garantiza exclusión mutua ni elimina deadlocks."><input type="radio" name="m18l2q3" value="c" /> Usando <code>time.sleep(1)</code> antes de cada transferencia.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Una condición de carrera ocurre cuando dos flujos leen y escriben estado compartido sin sincronización. (2) Protege toda sección crítica con <code>with lock:</code>. (3) Espera siempre a tus hilos con <code>.join()</code> en CPython local. (4) Previene deadlocks adquiriendo candados en orden determinista o usando <code>queue.Queue</code>. (5) En el navegador, los modelos deterministas muestran exactamente el intercalado sin depender de hilos POSIX.<br>
  <strong>Qué sigue:</strong> en la Lección 3 verás cómo repartir trabajo pesado en lotes con <code>concurrent.futures</code> y <code>multiprocessing</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e18-1"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-2-2"></div>
`
  },
  {
    id: "m18-leccion-3",
    title: "Lección 3. Pools de trabajadores y multiprocessing",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. Pools de trabajadores y multiprocessing</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-leccion-2">Hilos y Lock (M18-L2)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Comprender la interfaz unificada de <code>concurrent.futures</code> (<code>Executor</code>, <code>submit</code> y <code>map</code>).</li>
      <li>Particionar cargas <em>CPU-bound</em> en lotes para procesos independientes sin estado compartido mutable.</li>
      <li>Reconocer las restricciones de serialización (<code>pickle</code>) y el guarda <code>if __name__ == '__main__':</code>.</li>
    </ul>
  </div>
</section>
<p>Cuando una empresa de telemetría en Antofagasta debe validar firmas hash o calcular promedios sobre millones de lecturas de sensores, usar hilos en Python choca contra el GIL. La solución estándar de Python es <code>multiprocessing</code> y la interfaz de alto nivel <code>concurrent.futures.ProcessPoolExecutor</code>: lanzar varios procesos independientes del sistema operativo, cada uno con su propio intérprete y su propia memoria, repartirles trozos de datos y recoger los resultados.</p>
<h2>1. Modelo <em>map-reduce</em> por lotes y <code>concurrent.futures</code></h2>
<p>Crear un proceso nuevo para cada elemento de una lista desperdicia más tiempo en iniciar el proceso que en calcular. El patrón correcto es <strong>particionar en lotes (<em>chunks</em>)</strong> según el número de trabajadores (<code>workers</code>), procesar cada lote de forma pura (sin depender de variables globales mutables) y combinar los resultados parciales en orden determinista. Como Pyodide 0.26.4 en el navegador no puede hacer <code>fork</code> ni lanzar procesos del SO, ejecutamos aquí el <strong>modelo determinista de pool por lotes</strong> usando la biblioteca estándar (rotulado como simulación cooperativa) y mostramos la sintaxis real de <code>ProcessPoolExecutor</code> para tu computador.</p>
<div id="m18-mp-sim" class="viz-card"></div>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repartes 10 elementos en 3 lotes contiguos equilibrados, ¿de qué tamaño queda cada lote y el resultado combinado cambia respecto a procesarlos en serie?</p>
</details>
<div class="code-playground" data-filename="pool_lotes_determinista.py">
  <textarea class="code-editor" spellcheck="false"># Simulacion determinista de un ProcessPoolExecutor por lotes (Pyodide + CPython)
def dividir_en_lotes(datos, trabajadores):
    if trabajadores < 1:
        raise ValueError("trabajadores debe ser >= 1")
    tam = max(1, (len(datos) + trabajadores - 1) // trabajadores)
    return [datos[i:i + tam] for i in range(0, len(datos), tam)]

def procesar_lote(lote):
    return sum(x * x for x in lote)

datos = list(range(1, 11))
lotes = dividir_en_lotes(datos, 3)
parciales = [procesar_lote(l) for l in lotes]
print("Lotes repartidos:", lotes)
print("Sumas parciales: ", parciales)
print("Total combinado: ", sum(parciales))</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Olvidar <code>if __name__ == "__main__":</code> en Windows o macOS:</strong> en CPython local, al usar el método de inicio <code>spawn</code>, cada proceso hijo vuelve a importar el módulo principal. Si lanzas <code>ProcessPoolExecutor</code> fuera de <code>if __name__ == "__main__":</code>, Python lanza <code>RuntimeError: An attempt has been made to start a new process before the current process has finished its bootstrapping phase</code>.
</div>
<p>Comprender el costo real de comunicación entre procesos es esencial para no empeorar el rendimiento al paralelizar. Cada vez que envías una lista de cien mil números a un proceso hijo mediante <code>ProcessPoolExecutor</code>, Python debe serializar esa estructura a bytes con <code>pickle</code>, copiarla a través de un canal del sistema operativo (tubería o memoria compartida) y reconstruirla en el otro extremo. Si la operación que realiza cada trabajador es trivial (por ejemplo, sumar 1 a cada número), el tiempo gastado en serializar supera con creces el ahorro del cálculo paralelo.</p>
<p>Por eso la regla práctica para usar <code>multiprocessing</code> con éxito es maximizar la proporción entre <strong>cómputo local</strong> y <strong>datos transferidos</strong>: envía lotes suficientemente grandes (chunks) para que cada núcleo trabaje durante decenas o cientos de milisegundos seguidos y devuelve únicamente resúmenes compactos (como totales parciales, conteos o métricas agregadas) en lugar de devolver copias gigantes de la entrada original. Este diseño coincide además con el principio de funciones puras: al no depender de estado global mutable, el mismo código funciona tanto en un solo proceso como repartido en ocho núcleos sin introducir condiciones de carrera.</p>
<h2>2. Memoria aislada y requisito de serialización (<code>pickle</code>)</h2>
<p>A diferencia de los hilos, los procesos <strong>no comparten variables en memoria</strong>: si un proceso hijo modifica una lista global, el proceso padre nunca ve ese cambio. Toda entrada y salida que viaja entre padre e hijo debe ser serializable con <code>pickle</code>: funciones definidas en el nivel superior con <code>def</code>, enteros, cadenas, listas, diccionarios o <code>dataclass</code>. Las funciones <code>lambda</code> o cierres locales fallan al serializarse.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Pasar una <code>lambda</code> a <code>ProcessPoolExecutor.map()</code>:</strong> en Python 3.12, intentar serializar una <code>lambda</code> con <code>pickle.dumps(lambda x: x * 2)</code> lanza el error real: <code>AttributeError: Can't pickle local object ...</code>. Define siempre funciones trabajadoras con <code>def</code> en el nivel superior del módulo.
</div>
<div class="code-playground" data-filename="pickle_verificacion.py">
  <textarea class="code-editor" spellcheck="false">import pickle

def cuadrado(n):
    return n * n

# Verificacion real con pickle de la biblioteca estandar:
crudo = pickle.dumps(cuadrado)
print("Funcion top-level serializable:", pickle.loads(crudo)(7))

try:
    pickle.dumps(lambda x: x * x)
except Exception as err:
    print("Error real con lambda:", type(err).__name__, "->", str(err).splitlines()[0])</textarea>
</div>
<p>Otra ventaja clave del administrador de contexto <code>with ProcessPoolExecutor() as pool:</code> es el cierre ordenado automático: al salir del bloque, Python espera a que concluyan todas las tareas enviadas y libera los procesos hijos del sistema operativo sin dejar procesos huérfanos consumiendo memoria. Cuando el trabajo se divide en lotes homogéneos y las funciones trabajadoras son puras, el código queda limpio, fácil de probar en un solo proceso y listo para escalar a múltiples núcleos en tu computador.</p>
<h2>3. Cuándo usar <code>ThreadPoolExecutor</code> vs <code>ProcessPoolExecutor</code></h2>
<p>Ambos ejecutores comparten exactamente la misma API (<code>with Executor(max_workers=...) as pool: list(pool.map(fn, datos))</code>), lo que te permite cambiar de estrategia en una sola línea una vez medido el perfil real de tu tarea. Usa el siguiente verificador determinista para comprobar que el orden de salida de <code>map()</code> siempre respeta el orden de entrada, independientemente del orden interno de cálculo.</p>
<div class="code-playground" data-filename="orden_map_pool.py">
  <textarea class="code-editor" spellcheck="false"># En concurrent.futures, pool.map() garantiza devolver resultados en el orden de entrada
def clasificar_lote(item):
    codigo, carga = item
    return (codigo, "pesada" if carga >= 50 else "ligera")

entradas = [("SUC-1", 80), ("SUC-2", 15), ("SUC-3", 60)]
resultados = list(map(clasificar_lote, entradas))
print("Orden preservado:", resultados)</textarea>
</div>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (CPython 3.12):</strong> guarda <code>def cuadrado(n): return n * n</code> y dentro de <code>if __name__ == "__main__":</code> ejecuta <code>with ProcessPoolExecutor(max_workers=2) as pool: print(list(pool.map(cuadrado, [2, 3, 4])))</code>; la salida real en CPython 3.12 es <code>[4, 9, 16]</code>.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> En Mini Banco v6, cuando varios extractos se procesan en lotes independientes antes de consolidarse, diseñar funciones puras y serializables (sin estado global oculto) permite escalar el cálculo tanto en un pool de procesos local como en pruebas unitarias deterministas.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué <code>ProcessPoolExecutor</code> logra paralelismo real en tareas <em>CPU-bound</em> de Python?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Al aislar procesos se elimina la contención por un único GIL."><input type="radio" name="m18l3q1" value="a" /> Porque cada proceso tiene su propio intérprete de Python y su propio GIL en núcleos separados.</label>
  <label class="quiz-option" data-feedback="Incorrecto: cada proceso conserva su propia gestión de memoria."><input type="radio" name="m18l3q1" value="b" /> Porque desactiva el recolector de basura.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los procesos tienen memoria aislada y comunican datos serializados."><input type="radio" name="m18l3q1" value="c" /> Porque comparte todas las variables globales automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: si un proceso trabajador devuelve una cadena formateada con <code>f'{monto:&gt;10,d}'</code>, ¿qué ocurre si le pasas una cadena en vez de un entero?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Debes convertir a int antes de aplicar formato entero."><input type="radio" name="m18l3q2" value="a" /> Python 3.12 lanza <code>ValueError: Unknown format code 'd' for object of type 'str'</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los f-strings no hacen conversión implícita de str a int."><input type="radio" name="m18l3q2" value="b" /> Lo convierte automáticamente a entero.</label>
  <label class="quiz-option" data-feedback="Incorrecto: falla con ValueError."><input type="radio" name="m18l3q2" value="c" /> Imprime <code>0</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué ocurre si pasas una función <code>lambda</code> a <code>ProcessPoolExecutor.map()</code> en CPython?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Define siempre la función trabajadora con def en el nivel superior."><input type="radio" name="m18l3q3" value="a" /> Falla porque las <code>lambda</code> no son serializables con <code>pickle</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: falla al intentar serializar la tarea."><input type="radio" name="m18l3q3" value="b" /> Corre el doble de rápido.</label>
  <label class="quiz-option" data-feedback="Incorrecto: lambda no tiene relación con corrutinas."><input type="radio" name="m18l3q3" value="c" /> Se convierte en corrutina automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) <code>multiprocessing</code> y <code>ProcessPoolExecutor</code> logran paralelismo CPU real creando procesos separados. (2) Particiona los datos en lotes para amortizar el costo de creación y serialización. (3) Protege siempre el punto de entrada con <code>if __name__ == "__main__":</code> en CPython local. (4) Pasa únicamente funciones top-level y datos serializables con <code>pickle</code>. (5) <code>pool.map()</code> preserva siempre el orden de entrada en los resultados.<br>
  <strong>Qué sigue:</strong> en la Lección 4 entrarás a <code>asyncio</code> real ejecutándose directamente en el navegador.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e18-2"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-3-2"></div>
`
  },
  {
    id: "m18-leccion-4",
    title: "Lección 4. Programación asíncrona I: corrutinas y bucle de eventos",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Programación asíncrona I: corrutinas y bucle de eventos</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-leccion-3">Pools y multiprocessing (M18-L3)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Escribir corrutinas con <code>async def</code> y ceder el control al bucle de eventos con <code>await</code>.</li>
      <li>Ejecutar programas asíncronos de forma portable con <code>asyncio.run(main())</code> y combinar corrutinas con <code>asyncio.gather</code>.</li>
      <li>Evitar las trampas clásicas: corrutinas sin esperar, <code>time.sleep</code> bloqueante y bucle ya activo.</li>
    </ul>
  </div>
</section>
<p>A diferencia de hilos y procesos —que dependen del sistema operativo—, <strong><code>asyncio</code> corre de verdad tanto en CPython 3.12 como en el navegador con Pyodide 0.26.4</strong>. Volviendo a nuestra analogía de la cocina, <code>asyncio</code> es un cocinero ágil que jamás se queda mirando una olla: en cuanto pone a hervir algo (<code>await</code>), suelta voluntariamente el turno al <strong>bucle de eventos</strong> para atender el siguiente pedido.</p>
<h2>1. Corrutinas, <code>await</code> y <code>asyncio.run(main())</code></h2>
<p>Una función definida con <code>async def</code> no ejecuta su cuerpo al ser llamada: devuelve un <strong>objeto corrutina</strong> que solo avanza cuando alguien la espera con <code>await</code> o la entrega al bucle de eventos mediante <code>asyncio.run(main())</code>. Dentro de una corrutina, <code>await asyncio.sleep(0)</code> cede el turno inmediatamente al bucle de eventos sin bloquear ni introducir retardos reales, lo que nos permite comprobar el intercalado cooperativo de forma 100 % determinista.</p>
<div class="callout callout-info">
  <strong>Nota sobre <code>await</code> de nivel superior vs <code>asyncio.run(main())</code>:</strong> algunos notebooks y consolas web permiten escribir <code>await main()</code> directamente afuera de una función, pero en un script estándar de Python 3.12 (y en el validador del libro) eso produce <code>SyntaxError</code>. En este módulo preferimos siempre la forma portable <strong><code>asyncio.run(main())</code></strong>.
</div>
<div id="m18-async-demo" class="viz-card"></div>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si ejecutas dos corrutinas con <code>asyncio.gather(tarea('A'), tarea('B'))</code> y cada una imprime inicio, hace <code>await asyncio.sleep(0)</code> e imprime fin, ¿en qué orden exacto aparecerán las 4 líneas?</p>
</details>
<div class="code-playground" data-filename="asyncio_intercalado.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def consultar_sucursal(nombre, registro):
    registro.append(f"inicio:{nombre}")
    await asyncio.sleep(0)
    registro.append(f"fin:{nombre}")
    return f"OK-{nombre}"

async def main():
    traza = []
    resultados = await asyncio.gather(
        consultar_sucursal("Valparaiso", traza),
        consultar_sucursal("Lima", traza),
        consultar_sucursal("Bogota", traza),
    )
    print("Traza cooperativa:", traza)
    print("Resultados ordenados:", resultados)

asyncio.run(main())</textarea>
</div>
<p>Entender el papel del <strong>bucle de eventos</strong> (<em><span lang="en">event loop</span></em>) elimina casi toda la confusión inicial con <code>asyncio</code>. A diferencia de los hilos del sistema operativo —donde el kernel interrumpe tu código en cualquier instrucción sin avisar (multitarea expropiativa)—, en <code>asyncio</code> la multitarea es <strong>cooperativa</strong>: una corrutina nunca es interrumpida mientras ejecuta código Python normal; solo cede el control en los puntos explícitos marcados con <code>await</code>. Esa propiedad vuelve mucho más fácil razonar sobre tu programa porque sabes exactamente en qué líneas puede entrar otra tarea.</p>
<p>Sin embargo, esa misma cooperación conlleva una responsabilidad estricta: cualquier operación bloqueante dentro de una corrutina —como <code>time.sleep()</code>, una lectura de archivo enorme sin delegar o un bucle matemático de varios segundos sin pausas— monopoliza el único hilo del bucle de eventos y congela todas las demás tareas pendientes. Cuando necesites combinar una librería bloqueante antigua dentro de un flujo <code>asyncio</code> en CPython local, la biblioteca estándar ofrece <code>await asyncio.to_thread(funcion_bloqueante, *args)</code> para enviarla a un hilo auxiliar sin detener el bucle principal.</p>
<p>En la práctica diaria, organiza siempre tu aplicación asíncrona con una única función raíz <code>async def main():</code> invocada una sola vez con <code>asyncio.run(main())</code>, y coordina las operaciones concurrentes internas con <code>asyncio.gather()</code> o tareas explícitas.</p>
<h2>2. Serie (<code>await</code> uno tras otro) frente a concurrencia (<code>asyncio.gather</code>)</h2>
<p>Un error muy común al empezar con <code>asyncio</code> es escribir <code>r1 = await f(1); r2 = await f(2)</code> dentro de la misma corrutina esperando que corran a la vez. Ese código sigue siendo <strong>completamente secuencial</strong>: la segunda corrutina ni siquiera se inicia hasta que la primera termina. Para lanzarlas concurrentemente debes agruparlas con <code>await asyncio.gather(...)</code>, que además garantiza devolver la lista de resultados en el mismo orden en que pasaste las corrutinas.</p>
<div class="code-playground" data-filename="asyncio_serie_vs_gather.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def paso(nombre, log):
    log.append(f"abre-{nombre}")
    await asyncio.sleep(0)
    log.append(f"cierra-{nombre}")
    return nombre

async def main():
    log_serie = []
    await paso("A", log_serie)
    await paso("B", log_serie)

    log_gather = []
    await asyncio.gather(paso("A", log_gather), paso("B", log_gather))

    print("Serie: ", log_serie)
    print("Gather:", log_gather)

asyncio.run(main())</textarea>
</div>
<p>Observa también la diferencia entre crear una corrutina y programarla como tarea activa: llamar a <code>consultar_sucursal("Lima", traza)</code> solo construye el objeto corrutina en memoria sin ejecutar ni una línea todavía. Recién cuando pasas ese objeto a <code>await</code>, a <code>asyncio.gather(...)</code> o a <code>asyncio.create_task(...)</code> el bucle de eventos comienza a avanzar su ejecución paso a paso. Esta separación explícita te permite componer flujos complejos de manera predecible: puedes construir primero la lista completa de corrutinas que corresponden a tus sucursales, validar que la lista no esté vacía y luego dispararlas todas juntas en un solo punto con <code>await asyncio.gather(*tareas)</code>.</p>
<p>Mantener la disciplina de nunca mezclar llamadas bloqueantes de red o disco dentro de funciones <code>async def</code> garantiza que el bucle de eventos responda siempre en milisegundos y que tus pruebas sigan siendo reproducibles tanto en Pyodide como en CPython 3.12.</p>
<h2>3. Trampas reales de <code>asyncio</code> en Python 3.12</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Llamar una corrutina sin <code>await</code>:</strong> si escribes <code>saludar()</code> olvidando <code>await</code>, el cuerpo nunca corre y Python 3.12 emite el aviso real <code>RuntimeWarning: coroutine 'saludar' was never awaited</code>. Tampoco uses jamás <code>time.sleep()</code> dentro de una corrutina porque congela todo el bucle de eventos.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Llamar a <code>asyncio.run()</code> dentro de un bucle ya activo:</strong> invocar <code>asyncio.run()</code> desde una función <code>async def</code> que ya está corriendo falla en Python 3.12 con el error real: <code>RuntimeError: asyncio.run() cannot be called from a running event loop</code>. Dentro de una corrutina usa siempre <code>await</code>.
</div>
<div class="code-playground" data-filename="asyncio_trampas_reales.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def interna():
    return "listo"

async def main():
    # 1. Error real si intentas llamar asyncio.run() dentro de un bucle activo:
    coro = interna()
    try:
        asyncio.run(coro)
    except RuntimeError as err:
        print("Error real:", type(err).__name__, "->", err)
    finally:
        coro.close()  # cerramos la corrutina no esperada para evitar RuntimeWarning

    # 2. Forma correcta dentro de async def:
    print("Con await:", await interna())

asyncio.run(main())</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> En Mini Banco v6, consultar múltiples sucursales con <code>asyncio.gather</code> nos permitirá recolectar lotes de extractos de forma concurrente y recibir los resultados en el orden determinista de la lista de sucursales.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué ocurre si ejecutas <code>r1 = await f(); r2 = await g()</code> en vez de <code>await asyncio.gather(f(), g())</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Para que avancen concurrentemente debes usar gather o create_task."><input type="radio" name="m18l4q1" value="a" /> <code>g()</code> no empieza hasta que <code>f()</code> termine por completo (ejecución secuencial).</label>
  <label class="quiz-option" data-feedback="Incorrecto: await seguido espera secuencialmente y asyncio usa un solo hilo."><input type="radio" name="m18l4q1" value="b" /> Ambas corren en paralelo en dos núcleos distintos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es sintácticamente válido, solo que pierde la concurrencia."><input type="radio" name="m18l4q1" value="c" /> Lanza <code>RuntimeError</code> automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: ¿por qué los extractos recibidos desde sucursales externas deben normalizarse con <code>unicodedata.normalize('NFC', texto)</code> antes de compararse?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Normalizar en la frontera evita duplicados invisibles."><input type="radio" name="m18l4q2" value="a" /> Porque tildes compuestas y descompuestas (NFD) se ven iguales pero fallan al comparar con <code>==</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: asyncio maneja str Unicode sin problemas."><input type="radio" name="m18l4q2" value="b" /> Porque <code>asyncio</code> no soporta cadenas Unicode.</label>
  <label class="quiz-option" data-feedback="Incorrecto: normalize recibe y devuelve str."><input type="radio" name="m18l4q2" value="c" /> Porque convierte texto a bytes.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Por qué nunca debes usar <code>time.sleep(2)</code> dentro de una corrutina <code>async def</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Usa siempre await asyncio.sleep(...) para ceder el control."><input type="radio" name="m18l4q3" value="a" /> Porque bloquea todo el hilo del bucle de eventos e impide que cualquier otra corrutina avance.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sí existe, pero es bloqueante."><input type="radio" name="m18l4q3" value="b" /> Porque <code>time.sleep</code> no existe en Python 3.12.</label>
  <label class="quiz-option" data-feedback="Incorrecto: funciona en cualquier hilo, pero congela el bucle de eventos."><input type="radio" name="m18l4q3" value="c" /> Porque solo funciona en <code>multiprocessing</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) <code>async def</code> define una corrutina; <code>await</code> cede el turno al bucle de eventos. (2) Usa siempre <code>asyncio.run(main())</code> como punto de entrada portable. (3) <code>asyncio.gather()</code> ejecuta corrutinas concurrentemente y devuelve resultados en el orden original. (4) Evita <code>time.sleep()</code> dentro de corrutinas y nunca llames <code>asyncio.run()</code> dentro de un bucle ya activo. (5) Toda corrutina creada debe esperarse con <code>await</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 5 controlarás límites de concurrencia con <code>Semaphore</code>, colas <code>asyncio.Queue</code> y cancelación con <code>wait_for</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e18-3"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-4-2"></div>
`
  },
  {
    id: "m18-l5",
    title: "Lección 5. Programación asíncrona II: tareas, semáforos, colas y cancelación",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Programación asíncrona II: tareas, semáforos, colas y cancelación</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-leccion-4">Asyncio I (M18-L4)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Limitar cuántas corrutinas acceden a la vez a un recurso externo usando <code>asyncio.Semaphore</code>.</li>
      <li>Construir flujos productor-consumidor desacoplados con <code>asyncio.Queue</code> y señal de término.</li>
      <li>Cortar operaciones lentas con <code>asyncio.wait_for</code> capturando <code>TimeoutError</code> y cancelando tareas limpiamente.</li>
    </ul>
  </div>
</section>
<p>Lanzar mil corrutinas de golpe con <code>asyncio.gather</code> contra la API de un proveedor puede saturar el servidor remoto y provocar bloqueos por límite de tasa (<em>rate limit</em>). Además, si una sola sucursal deja de responder, tu sistema no puede quedarse esperando indefinidamente. En esta lección aprenderás las tres herramientas de control de producción de <code>asyncio</code>: <strong>semáforos</strong>, <strong>colas asíncronas</strong> y <strong>tiempos de espera con cancelación</strong>.</p>
<h2>1. Límite de concurrencia con <code>asyncio.Semaphore</code></h2>
<p>Un <code>asyncio.Semaphore(limite)</code> actúa como un estacionamiento con <code>limite</code> cupos: cada corrutina entra mediante <code>async with sem:</code>; si los cupos están llenos, espera sin bloquear el bucle de eventos hasta que otra corrutina salga. Así puedes encolar cien descargas garantizando que nunca haya más de tres activas al mismo tiempo.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si lanzas 6 corrutinas con <code>asyncio.Semaphore(2)</code>, ¿cuál es el máximo número de corrutinas dentro del bloque <code>async with sem:</code> en cualquier instante?</p>
</details>
<div class="code-playground" data-filename="asyncio_semaforo.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def descargar(item, sem, estado):
    async with sem:
        estado["activas"] += 1
        if estado["activas"] > estado["max_activas"]:
            estado["max_activas"] = estado["activas"]
        await asyncio.sleep(0)
        estado["activas"] -= 1
    return f"ok:{item}"

async def main():
    sem = asyncio.Semaphore(2)
    estado = {"activas": 0, "max_activas": 0}
    res = await asyncio.gather(*(descargar(i, sem, estado) for i in range(6)))
    print("Pico maximo simultaneo:", estado["max_activas"])
    print("Resultados:", res)

asyncio.run(main())</textarea>
</div>
<p>Elegir bien el valor de <code>limite</code> en <code>asyncio.Semaphore(limite)</code> es una decisión de ingeniería de tráfico. Si el límite es 1, el semáforo se comporta exactamente igual que un <code>asyncio.Lock</code> y serializa todas las llamadas; si es demasiado alto (por ejemplo 500), puedes agotar los descriptores de archivos locales o disparar errores HTTP 429 (<em>Too Many Requests</em>) en el servidor remoto. En servicios web reales, valores moderados entre 5 y 20 suelen ofrecer el mejor equilibrio entre velocidad y estabilidad, y conviene exponer ese límite como parámetro configurable para ajustarlo sin tocar la lógica.</p>
<p>Además de controlar la concurrencia con semáforos, las aplicaciones reales necesitan separar la velocidad a la que llegan eventos de la velocidad a la que se procesan. Si un productor genera tareas en ráfagas (por ejemplo, notificaciones de pago durante un evento masivo), pasar un argumento <code>maxsize</code> a <code>asyncio.Queue(maxsize=50)</code> introduce <strong>contrapresión (<em>backpressure</em>)</strong>: cuando la cola se llena, <code>await cola.put(item)</code> pausa automáticamente al productor hasta que los consumidores liberen espacio, evitando que la memoria RAM crezca sin control.</p>
<p>Por último, al diseñar flujos con múltiples consumidores leyendo de una misma <code>asyncio.Queue</code>, recuerda enviar tantos centinelas <code>None</code> como consumidores activos existan, y asegúrate de capturar excepciones dentro del ciclo del consumidor para que un solo registro defectuoso no mate al trabajador y deje elementos huérfanos en la cola.</p>
<h2>2. Productor y consumidor con <code>asyncio.Queue</code></h2>
<p>El patrón productor-consumidor desacopla quién genera trabajo de quién lo procesa mediante <code>asyncio.Queue</code>. El productor inserta elementos con <code>await cola.put(item)</code> y al terminar envía un <strong>valor centinela</strong> (como <code>None</code>) por cada consumidor para que termine limpiamente. Cada consumidor lee con <code>await cola.get()</code> y confirma cada ítem con <code>cola.task_done()</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Olvidar el centinela o <code>cola.task_done()</code>:</strong> si un consumidor hace <code>while True: item = await cola.get()</code> sin señal de salida o sin llamar <code>cola.task_done()</code> cuando el productor espera con <code>await cola.join()</code>, el programa queda colgado hasta que salta el timeout del worker (6 s en el navegador).
</div>
<div class="code-playground" data-filename="asyncio_cola_prod_cons.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def main():
    cola = asyncio.Queue()
    procesados = []

    async def productor():
        for tx in ["TX-1", "TX-2", "TX-3"]:
            await cola.put(tx)
        await cola.put(None)  # centinela de fin

    async def consumidor():
        while True:
            item = await cola.get()
            if item is None:
                cola.task_done()
                break
            await asyncio.sleep(0)
            procesados.append(f"proc:{item}")
            cola.task_done()

    await asyncio.gather(productor(), consumidor())
    print("Procesados:", procesados)

asyncio.run(main())</textarea>
</div>
<p>En sistemas reales de <span lang="en">backend</span> e ingeniería de datos, combinar <code>asyncio.Semaphore</code>, <code>asyncio.Queue</code> y <code>asyncio.wait_for</code> cubre la inmensa mayoría de los patrones de concurrencia asíncrona que verás en producción: el semáforo protege los servicios externos limitando peticiones simultáneas, la cola absorbe ráfagas de eventos con contrapresión controlada y <code>wait_for</code> acota el tiempo máximo que estás dispuesto a esperar por cualquier dependencia lenta o caída.</p>
<p>Una buena práctica al usar <code>asyncio.wait_for</code> dentro de un lote de varias sucursales es envolver cada consulta individual en su propio bloque <code>try ... except TimeoutError:</code> en lugar de envolver el <code>gather</code> completo. Así, si una sola sucursal tarda demasiado, se cancela únicamente esa consulta y se registra un valor de respaldo sin perder las respuestas válidas que ya devolvieron las demás sucursales del lote. Además, durante las pruebas unitarias puedes inyectar corrutinas rápidas con <code>await asyncio.sleep(0)</code> para verificar el flujo normal y una corrutina lenta con un plazo mínimo para probar la ruta de <code>TimeoutError</code> en milisegundos; de esta forma tus pruebas unitarias verifican tanto el camino feliz como los fallos de latencia sin hacer esperar al equipo ni depender de conexiones externas.</p>
<h2>3. Tiempos de espera con <code>asyncio.wait_for</code> y cancelación limpia</h2>
<p>Cuando una corrutina puede demorar demasiado, envuélvela con <code>await asyncio.wait_for(coro, timeout=...)</code>. Si excede el plazo, Python 3.12 cancela automáticamente la tarea interna (inyectando <code>asyncio.CancelledError</code>) y lanza <code>TimeoutError</code> al llamador. También puedes crear tareas explícitas con <code>asyncio.create_task()</code> y cancelarlas con <code>tarea.cancel()</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Tragar <code>asyncio.CancelledError</code> sin relanzarlo:</strong> en Python 3.12, <code>CancelledError</code> hereda de <code>BaseException</code> (no de <code>Exception</code>). Si lo capturas para limpiar un recurso, debes hacer <code>raise</code> al final del bloque <code>except asyncio.CancelledError:</code> para que la cancelación se complete correctamente.
</div>
<div class="code-playground" data-filename="asyncio_wait_for_cancel.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def tarea_muy_lenta():
    await asyncio.sleep(5)
    return "nunca llega"

async def main():
    try:
        await asyncio.wait_for(tarea_muy_lenta(), timeout=0.01)
    except TimeoutError:
        print("TimeoutError capturado limpiamente sin colgar el programa")

asyncio.run(main())</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> En Mini Banco v6 combinaremos <code>asyncio.Semaphore</code> (para no saturar consultas a sucursales) con <code>asyncio.Lock</code> (para proteger la escritura de saldos en <code>IndiceCuentas</code>) y <code>asyncio.wait_for</code> para aislar sucursales lentas.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Para qué sirve <code>asyncio.Semaphore(3)</code> al consultar 50 sucursales con <code>asyncio.gather</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Protege los servicios externos contra saturación."><input type="radio" name="m18l5q1" value="a" /> Para garantizar que a lo sumo 3 corrutinas estén activas simultáneamente dentro de la sección controlada.</label>
  <label class="quiz-option" data-feedback="Incorrecto: todas las 50 se ejecutan, solo que por turnos de a 3."><input type="radio" name="m18l5q1" value="b" /> Para cancelar automáticamente las otras 47 sucursales.</label>
  <label class="quiz-option" data-feedback="Incorrecto: asyncio sigue corriendo en un único bucle de eventos."><input type="radio" name="m18l5q1" value="c" /> Para ejecutar el código en 3 procesos del sistema operativo.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: si un consumidor de <code>asyncio.Queue</code> recibe montos en texto como <code>'$4500'</code>, ¿qué regex de M17 rechaza <code>'$0'</code> directamente?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Exigir primer dígito 1-9 descarta ceros desde la validación."><input type="radio" name="m18l5q2" value="a" /> <code>r'\\$([1-9]\\d*)'</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: \\d* acepta incluso el signo peso sin dígitos y el valor cero."><input type="radio" name="m18l5q2" value="b" /> <code>r'\\$\\d*'</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: .* acepta cualquier cadena."><input type="radio" name="m18l5q2" value="c" /> <code>r'.*'</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué excepción lanza <code>asyncio.wait_for(coro, timeout=0.01)</code> en Python 3.12 cuando la corrutina excede el límite?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Puedes capturar TimeoutError para devolver un valor de respaldo."><input type="radio" name="m18l5q3" value="a" /> <code>TimeoutError</code> (y cancela la corrutina interna).</label>
  <label class="quiz-option" data-feedback="Incorrecto: KeyError corresponde a claves faltantes en diccionarios."><input type="radio" name="m18l5q3" value="b" /> <code>KeyError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: lanza TimeoutError explícitamente."><input type="radio" name="m18l5q3" value="c" /> Ninguna; devuelve <code>None</code> silenciosamente.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) <code>asyncio.Semaphore(k)</code> acota la concurrencia máxima sin perder tareas. (2) <code>asyncio.Queue</code> coordina productores y consumidores mediante <code>put</code>, <code>get</code>, <code>task_done</code> y centinelas. (3) <code>asyncio.wait_for</code> corta corrutinas lentas lanzando <code>TimeoutError</code>. (4) Si capturas <code>CancelledError</code> para limpieza, vuelve a lanzarlo con <code>raise</code>. (5) Usa siempre plazos mínimos o <code>sleep(0)</code> en pruebas para evitar demoras y falsos timeouts.<br>
  <strong>Qué sigue:</strong> en la Lección 6 aprenderás a medir cuellos de botella antes de optimizar y abordarás el <strong>Proyecto Final del Libro</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e18-4"></div>
<div class="exercise-mount" data-exercise-id="ej-e18-5"></div>
<div class="exercise-mount" data-exercise-id="ej-e18-6"></div>
`
  },
  {
    id: "m18-leccion-5",
    title: "Lección 6. Medir rendimiento y Proyecto Final del Libro",
    isSub: false,
    v: 2,
    html: `<h1>Lección 6. Medir rendimiento y Proyecto Final del Libro</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-l5">Asyncio II (M18-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Diagnosticar cuellos de botella reales contando operaciones y entendiendo <code>cProfile</code> antes de optimizar.</li>
      <li>Reemplazar patrones cuadráticos O(n²) por estructuras O(1)/O(n) con evidencia cuantitativa determinista.</li>
      <li>Integrar los aprendizajes de M1–M18 en el Proyecto Final del Libro con criterios de aceptación claros.</li>
    </ul>
  </div>
</section>
<p>Donald Knuth advirtió hace décadas que «la optimización prematura es la raíz de todos los males». Antes de introducir concurrencia o reescribir un módulo entero, todo ingeniero profesional <strong>mide primero</strong> para descubrir dónde se va realmente el trabajo. Muy a menudo, cambiar una búsqueda lineal en lista por un conjunto (<code>set</code>) o evitar concatenar cadenas en un bucle aporta una aceleración de 50× sin añadir ni una sola línea de complejidad concurrente.</p>
<h2>1. Medir antes de optimizar: conteo de operaciones y <code>cProfile</code></h2>
<p>En Python local, el módulo estándar <code>cProfile</code> cuenta cuántas veces se llama cada función y cuánto tiempo acumulado consume; para experimentos deterministas independientes del hardware (como en el navegador y el validador), contar operaciones elementales revela el mismo cuello de botella con precisión exacta. Observa la diferencia al cruzar 400 cuentas contra una lista de bloqueo de 400 elementos:</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Al buscar 400 códigos dentro de una lista de 400 bloqueados sin <code>set</code>, ¿cuántas comparaciones ejecuta el enfoque ingenuo frente al conjunto hash?</p>
</details>
<div class="code-playground" data-filename="perfilado_cuello_botella.py">
  <textarea class="code-editor" spellcheck="false"># Medicion determinista por conteo de comparaciones (sin depender del reloj)
cuentas = [f"CL-{i:04d}" for i in range(400)]
bloqueadas_lista = [f"CL-{i:04d}" for i in range(300, 700)]

ops_lista = 0
halladas_lista = 0
for c in cuentas:
    for b in bloqueadas_lista:
        ops_lista += 1
        if c == b:
            halladas_lista += 1
            break

bloqueadas_set = set(bloqueadas_lista)
ops_set = len(cuentas)  # 1 consulta O(1) por cuenta
halladas_set = sum(1 for c in cuentas if c in bloqueadas_set)

print("Coincidencias iguales:", halladas_lista == halladas_set, f"({halladas_set})")
print("Operaciones con lista O(n*m):", ops_lista)
print("Operaciones con set   O(n):  ", ops_set)
print("Factor de reduccion:         ", round(ops_lista / ops_set, 1), "x")</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Optimizar a ciegas sin medir:</strong> acelerar en un 50 % una función que solo representa el 2 % del trabajo total apenas mejora el sistema en un 1 %. Perfilar primero te indica qué función concentra el 80 % del costo.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Concatenar cadenas con <code>+=</code> en bucles largos:</strong> como <code>str</code> es inmutable, acumular miles de líneas con <code>salida += linea</code> copia la cadena creciente una y otra vez; acumular en una lista y cerrar con <code>"\\n".join(partes)</code> mantiene costo lineal O(n).
</div>
<h2>2. Perfilado real con <code>cProfile</code> de la biblioteca estándar</h2>
<p><code>cProfile</code> viene incluido en Python 3.12 y también funciona en el navegador para inspeccionar el conteo exacto de llamadas (<code>ncalls</code>) de cada función:</p>
<div class="code-playground" data-filename="cprofile_basico.py">
  <textarea class="code-editor" spellcheck="false">import cProfile
import io
import pstats

def suma_cuadrados(n):
    return sum(i * i for i in range(n))

perfil = cProfile.Profile()
perfil.enable()
total = suma_cuadrados(2000)
perfil.disable()

buf = io.StringIO()
stats = pstats.Stats(perfil, stream=buf).sort_stats("calls")
stats.print_stats(3)
print("Total:", total, "| Llamadas registradas:", stats.total_calls)</textarea>
</div>
<p>Cuando interpretes la salida de <code>cProfile</code> en tu computador, fija tu atención en dos columnas clave: <strong><code>tottime</code></strong> (el tiempo propio dentro de esa función excluyendo subllamadas, ideal para detectar bucles internos costosos) y <strong><code>cumtime</code></strong> (el tiempo acumulado incluyendo todo lo que llamó debajo, ideal para descubrir qué ruta de alto nivel dispara el problema). Muchas veces la función más lenta no es un algoritmo complejo, sino una pequeña función auxiliar llamada doscientas mil veces desde un bucle externo que podía evitarse con un diccionario de caché o un conjunto <code>set</code>.</p>
<p>Antes de dar por válida cualquier optimización, aplica siempre una disciplina de tres pasos: primero escribe o ejecuta una prueba de corrección que fije la salida exacta esperada; segundo mide el costo actual (en operaciones o llamadas); y tercero aplica el cambio más simple y vuelve a verificar que los resultados sigan siendo idénticos carácter por carácter. Optimizar rompiendo casos borde nunca es una mejora.</p>
<h2>3. Proyecto Final del Libro: Monitor y Analizador Concurrente de Sucursales</h2>
<p>Este proyecto (especificado en detalle en <code>docs/PROYECTO_FINAL.md</code>) integra todo tu recorrido desde el Módulo 1 hasta el Módulo 18: limpieza Unicode y regex con grupos con nombre (M17), estructuras O(1) y ordenamiento determinista (M16), manejo explícito de errores y contratos (M14–M15), y recolección concurrente con <code>asyncio.gather</code> y <code>Semaphore</code> (M18).</p>
<ul>
  <li><strong>Enunciado:</strong> recibe lotes de texto de múltiples sucursales, normaliza y valida cada línea con regex (descartando líneas corruptas sin abortar), recolecta las sucursales concurrentemente con <code>asyncio.gather</code> + <code>Semaphore</code> y genera un reporte consolidado y determinista.</li>
  <li><strong>Criterios de aceptación:</strong> (1) 100 % portable en Pyodide y Python 3.12 local; (2) resiliente ante líneas corruptas y lotes vacíos; (3) sin condiciones de carrera; (4) salidas idénticas en dos ejecuciones consecutivas.</li>
</ul>
<table class="summary-table">
  <thead><tr><th scope="col">#</th><th scope="col">Rúbrica de autoevaluación (5 ítems)</th><th scope="col">Módulos integrados</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Funciones pequeñas con contratos claros y sin estado global oculto</td><td>M7, M13, M15</td></tr>
    <tr><td>2</td><td>Normalización <code>NFC</code>, regex con grupos con nombre y captura de errores</td><td>M14, M17</td></tr>
    <tr><td>3</td><td>Uso de <code>dict</code>/<code>set</code> en O(1) en vez de búsquedas anidadas O(n²)</td><td>M16, M18</td></tr>
    <tr><td>4</td><td><code>asyncio.gather</code> + <code>Semaphore</code>/<code>Lock</code> + <code>wait_for</code> sin corrutinas sin esperar</td><td>M18</td></tr>
    <tr><td>5</td><td>Pruebas de casos típicos y bordes + reporte alineado con <span lang="en">f-strings</span></td><td>M10, M17</td></tr>
  </tbody>
</table>
<div class="code-playground" data-filename="proyecto_final_mini_demo.py">
  <textarea class="code-editor" spellcheck="false">import asyncio
import re
import unicodedata

PATRON = re.compile(r"^(?P<sucursal>[A-Z]{3})\\|(?P<monto>[1-9]\\d*)$")

async def recolectar_sucursal(lineas, sem):
    async with sem:
        await asyncio.sleep(0)
        totales = {}
        rechazadas = 0
        for ln in lineas:
            limpia = unicodedata.normalize("NFC", ln).strip()
            m = PATRON.fullmatch(limpia)
            if not m:
                rechazadas += 1
                continue
            s = m.group("sucursal")
            totales[s] = totales.get(s, 0) + int(m.group("monto"))
        return totales, rechazadas

async def main():
    sem = asyncio.Semaphore(2)
    lotes = [["VAL|5000", "ROTA", "VAL|3000"], ["LIM|7000", "BOG|4500"]]
    res = await asyncio.gather(*(recolectar_sucursal(l, sem) for l in lotes))
    consolidado = {}
    err_total = 0
    for parc, err in res:
        err_total += err
        for k, v in parc.items():
            consolidado[k] = consolidado.get(k, 0) + v
    print("Consolidado:", sorted(consolidado.items()), "| Rechazadas:", err_total)

asyncio.run(main())</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 6.</strong> Con el perfilado y el patrón de recolección concurrente dominados, estás listo para el gran cierre: <strong>Mini Banco v6</strong>, donde conectarás las versiones de M13 a M18 en una sola tubería verificada.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Cuál debe ser siempre el primer paso antes de reescribir código para hacerlo más rápido?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Optimizar sin medir suele complicar el código sin ganancia real."><input type="radio" name="m18l6q1" value="a" /> Medir con conteo de operaciones o <code>cProfile</code> para identificar el cuello de botella real.</label>
  <label class="quiz-option" data-feedback="Incorrecto: primero verifica si el problema es algorítmico (por ejemplo O(n²) vs O(n))."><input type="radio" name="m18l6q1" value="b" /> Agregar 16 procesos con <code>multiprocessing</code> de inmediato.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los comentarios no afectan el rendimiento en ejecución."><input type="radio" name="m18l6q1" value="c" /> Eliminar los comentarios y nombres descriptivos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: ¿qué herramienta de M17 sirve para acortar glosas largas en el reporte del Proyecto Final sin cortar palabras por la mitad?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Respeta límites de palabra y mantiene alineadas las columnas."><input type="radio" name="m18l6q2" value="a" /> <code>textwrap.shorten(glosa, width=..., placeholder='...')</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: compila una expresión regular, no envuelve texto."><input type="radio" name="m18l6q2" value="b" /> <code>re.compile()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: genera diferencias entre versiones de texto."><input type="radio" name="m18l6q2" value="c" /> <code>difflib.unified_diff()</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si un algoritmo pasa de buscar en una lista (O(n)) dentro de un bucle de n elementos a buscar en un <code>set</code> (O(1)), ¿cómo cambia su complejidad?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Es una de las optimizaciones de mayor impacto y menor complejidad en Python."><input type="radio" name="m18l6q3" value="a" /> Baja de O(n²) a O(n) promedio.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el conjunto reduce drásticamente el número de comparaciones."><input type="radio" name="m18l6q3" value="b" /> Sube a O(2ⁿ).</label>
  <label class="quiz-option" data-feedback="Incorrecto: elimina el bucle interno de búsqueda lineal."><input type="radio" name="m18l6q3" value="c" /> Se mantiene exactamente igual.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Mide siempre antes de optimizar usando <code>cProfile</code> o conteo de operaciones. (2) Las mejoras algorítmicas (<code>set</code>/<code>dict</code>, <code>"".join</code>) suelen superar a la concurrencia sin añadir complejidad. (3) El Proyecto Final integra Unicode, regex, estructuras O(1), pruebas y <code>asyncio</code>. (4) Evalúa tu solución con la rúbrica de 5 ítems. (5) Mantén tus salidas 100 % deterministas.<br>
  <strong>Qué sigue:</strong> repasa la tabla de selección de herramientas en el <strong>Resumen del Módulo 18</strong> y completa el cierre del libro en <strong>Mini Banco v6</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e18-7"></div>
<div class="exercise-mount" data-exercise-id="ej-e18-8"></div>
`
  },
  {
    id: "m18-resumen",
    title: "Resumen del Módulo 18",
    isSub: false,
    html: `<h1>Resumen del Módulo 18</h1>
<p>En este último módulo del libro construiste el criterio profesional para razonar sobre concurrencia, paralelismo y rendimiento en Python 3.12: cuándo el GIL importa y cuándo no, cómo evitar condiciones de carrera y deadlocks con <code>Lock</code> y colas, cómo escalar tareas <em>CPU-bound</em> con procesos y cómo manejar concurrencia masiva de E/S con <code>asyncio</code> de forma segura y determinista.</p>
<h2>Tabla maestra: tipo de tarea → herramienta recomendada</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Tipo de tarea</th><th scope="col">Herramienta recomendada</th><th scope="col">Por qué</th><th scope="col">En Pyodide 0.26.4</th></tr></thead>
  <tbody>
    <tr><td>I/O-bound con muchas esperas (APIs, sockets)</td><td><code>asyncio</code> (<code>gather</code>, <code>Semaphore</code>, <code>Queue</code>)</td><td>Miles de tareas cooperativas en un solo hilo con bajo consumo de RAM</td><td>Ejecutable real</td></tr>
    <tr><td>I/O-bound con librerías síncronas bloqueantes</td><td><code>threading</code> / <code>ThreadPoolExecutor</code></td><td>El GIL se libera en esperas de red/disco</td><td>Simulado (hilos en CPython local)</td></tr>
    <tr><td>CPU-bound en Python puro (cálculo intensivo)</td><td><code>multiprocessing</code> / <code>ProcessPoolExecutor</code></td><td>Un intérprete y un GIL por proceso en núcleos distintos</td><td>Simulado (procesos en CPython local)</td></tr>
    <tr><td>Estado compartido mutable</td><td><code>threading.Lock</code> / <code>asyncio.Lock</code> o <code>Queue</code></td><td>Evita condiciones de carrera y pérdidas de escritura</td><td>Ejecutable real (modelo determinista)</td></tr>
    <tr><td>Operación externa que puede colgarse</td><td><code>asyncio.wait_for(..., timeout=...)</code></td><td>Corta y cancela la tarea lanzando <code>TimeoutError</code></td><td>Ejecutable real</td></tr>
    <tr><td>Código lento por algoritmo O(n²)</td><td><code>set</code>/<code>dict</code>, <code>heapq</code>, <code>cProfile</code></td><td>Reduce operaciones antes de introducir concurrencia</td><td>Ejecutable real</td></tr>
  </tbody>
</table>
<h2>Criterios finales de ingeniería antes de cerrar el libro</h2>
<p>Recuerda siempre las tres reglas de oro de este módulo: primero mide dónde está el cuello de botella real (nunca optimices a ciegas); segundo, elige el modelo de concurrencia más sencillo que encaje con el tipo de carga y protege toda mutación compartida con <code>with lock:</code> o colas explícitas; y tercero, diseña tus pruebas concurrentes para que sean independientes de tiempos de reloj y del orden aleatorio de finalización.</p>
<p>También aprendiste honestidad técnica sobre el entorno de ejecución: distinguir qué capacidades ofrece Python dentro del navegador (WebAssembly) frente a CPython 3.12 nativo en tu computador te permite escribir código portable y probar cada pieza en el entorno adecuado sin falsas expectativas.</p>
<h2>Insignias, hoja de trucos y quiz final</h2>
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
      </div>`
  },
  {
    id: "m18-proyecto-minibanco-v6",
    title: "Proyecto: Mini Banco v6 — Lotes concurrentes y cierre del libro",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v6 — Lotes concurrentes y cierre del libro</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 50 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-proyecto-minibanco-v5">Mini Banco v5 (M17)</a> y <a href="#m18-leccion-5">Proyecto Final (M18-L6)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Demostrar de forma determinista una condición de carrera sobre <code>IndiceCuentas</code> y eliminarla con <code>Lock</code>.</li>
      <li>Procesar múltiples extractos de sucursales concurrentemente con <code>asyncio.gather</code> y <code>asyncio.Semaphore</code>.</li>
      <li>Integrar la cadena completa Mini Banco M13 → M18 preservando todas las invariantes de negocio.</li>
    </ul>
  </div>
</section>
<p>Llegaste al cierre de la serie <strong>Mini Banco</strong> que comenzó en el Módulo 13. En v4 (M16) construiste <code>IndiceCuentas</code> O(1), colas FIFO y grafos antifraude; en v5 (M17) añadiste normalización Unicode, validación regex tolerante a fallos y cartolas formateadas. En esta versión final <strong>v6</strong>, varias sucursales envían extractos concurrentemente hacia el mismo banco: tu misión es procesarlos con <code>asyncio</code> protegiendo el saldo compartido con <code>Lock</code> para que jamás se pierda un abono ni se apruebe un sobregiro.</p>
<h2>1. Continuidad M13 → M18: qué hereda v6 sin reescribir</h2>
<p>Siguiendo estrictamente <code>docs/MINIBANCO.md</code>, Mini Banco v6 conserva intactas las clases, nombres públicos e invariantes de las versiones anteriores: saldos siempre mayores o iguales a cero, montos estrictamente positivos, cuentas únicas en <code>IndiceCuentas</code>, normalización <code>NFC</code> y validación regex con grupos con nombre de v5. Encima de esa base probada añade una capa de coordinación concurrente en tres etapas:</p>
<ul>
  <li><strong>Etapa 1 (Guiada — Carrera vs <code>Lock</code>):</strong> reproduce de forma determinista el intercalado leer-pausar-escribir sin protección y corrígelo con <code>threading.Lock</code>.</li>
  <li><strong>Etapa 2 (Aplicada — Sucursales con <code>asyncio.gather</code> y <code>Semaphore</code>):</strong> procesa extractos de múltiples sucursales respetando un límite máximo de concurrencia y preservando el orden determinista de resultados.</li>
  <li><strong>Etapa 3 (Reto — Pipeline completo M13 → M18):</strong> integra <code>IndiceCuentas</code> (M16), <code>parsear_extracto</code> (M17) y <code>asyncio.Lock</code> (M18) para aplicar lotes concurrentes sin perder ni un peso y generar el resumen final.</li>
</ul>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si dos sucursales intentan cargar $7.000 cada una sobre una cuenta con saldo $10.000 de forma concurrente protegida con <code>asyncio.Lock</code>, ¿cuántos cargos se aprueban y cuál queda como saldo final?</p>
</details>
<p>Detente un momento a observar todo el camino recorrido en la serie <strong>Mini Banco</strong> desde el Módulo 13 hasta aquí: en M13 diseñaste el modelo de dominio orientado a objetos y sus protocolos; en M14 blindaste los errores de negocio, recursos y serialización; en M15 organizaste pruebas automatizadas y estructura profesional; en M16 reemplazaste búsquedas lineales por <code>IndiceCuentas</code> O(1), búsqueda binaria O(log n), colas FIFO, heaps y grafos antifraude; en M17 incorporaste normalización Unicode, expresiones regulares tolerantes a líneas corruptas y cartolas formateadas; y ahora en M18 añades concurrencia segura con <code>asyncio</code>, semáforos y candados.</p>
<p>Esta arquitectura por capas explica por qué los sistemas bien diseñados escalan sin reescribirse desde cero: cada versión añadió una responsabilidad acotada sin romper las garantías anteriores. En las tres etapas evaluadas de cierre comprobarás en la práctica que la cadena completa M13 → M18 funciona de punta a punta de forma determinista y sin condiciones de carrera.</p>
<h2>2. Demostración integrada M16 + M17 + M18</h2>
<div class="code-playground" data-filename="minibanco_v6_integrado.py">
  <textarea class="code-editor" spellcheck="false">import asyncio
import re
import unicodedata

# Heredado de M16 (IndiceCuentas)
class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}
    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0 or cuenta_id in self._cuentas:
            raise ValueError("Cuenta invalida")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}
    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]

# Heredado de M17 (regex con grupos con nombre)
PATRON_V5 = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*(?P<tipo>ABONO|CARGO)\\s*\\|\\s*"
    r"(?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*(?P<monto>[1-9]\\d*)\\s*\\|\\s*(?P<glosa>.+)$"
)

# Capa concurrente M18 (asyncio.Lock + asyncio.Semaphore)
async def procesar_sucursal(banco, lineas, lock, sem):
    aplicados = 0
    rechazados = 0
    async with sem:
        for bruto in lineas:
            m = PATRON_V5.fullmatch(unicodedata.normalize("NFC", bruto).strip())
            if not m:
                rechazados += 1
                continue
            d = m.groupdict()
            monto = int(d["monto"])
            await asyncio.sleep(0)
            async with lock:
                try:
                    cta = banco.obtener(d["cuenta"])
                except KeyError:
                    rechazados += 1
                    continue
                if d["tipo"] == "ABONO":
                    cta["saldo"] += monto
                    aplicados += 1
                elif cta["saldo"] >= monto:
                    cta["saldo"] -= monto
                    aplicados += 1
                else:
                    rechazados += 1
    return aplicados, rechazados

async def main():
    banco = IndiceCuentas()
    banco.registrar("CL-01", "Camila", 10000)
    lock = asyncio.Lock()
    sem = asyncio.Semaphore(2)
    lote_a = ["2026-11-30 | CARGO | CL-01 | 7000 | Sucursal A"]
    lote_b = ["2026-11-30 | CARGO | CL-01 | 7000 | Sucursal B", "LINEA ROTA"]
    res = await asyncio.gather(
        procesar_sucursal(banco, lote_a, lock, sem),
        procesar_sucursal(banco, lote_b, lock, sem),
    )
    print("Por sucursal (ap, rech):", res, "| Saldo final:", banco.obtener("CL-01")["saldo"])

asyncio.run(main())</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Poner <code>await asyncio.sleep(0)</code> entre leer el saldo y descontarlo sin <code>asyncio.Lock</code>:</strong> incluso en un solo hilo de <code>asyncio</code>, cualquier <code>await</code> en medio de una operación leer-validar-escribir permite que otra corrutina entre y apruebe un segundo cargo con el saldo viejo, dejando el banco en saldo negativo.
</div>
<p>Comprobar estas invariantes de forma automática después de cada lote concurrente transforma una intuición frágil en una garantía verificable: cualquier omisión de <code>async with lock:</code> o error en la validación regex queda expuesto de inmediato al fallar la ecuación contable.</p>
<h2>3. Verificación de invariantes tras lotes concurrentes</h2>
<p>Una forma directa de probar tu Mini Banco v6 es comprobar la <strong>ecuación contable</strong>: <code>saldo_final == saldo_inicial + total_abonos_aplicados - total_cargos_aplicados</code> y <code>saldo_final &gt;= 0</code>. Si esa ecuación falla por un solo peso, existe una condición de carrera oculta.</p>
<div class="code-playground" data-filename="minibanco_v6_invariante.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def verificar_ecuacion():
    saldo_inicial = 15000
    saldo = saldo_inicial
    lock = asyncio.Lock()
    abonos = [2000, 3500, 1500]
    cargos = [4000, 5000]

    async def aplicar(delta):
        nonlocal saldo
        async with lock:
            actual = saldo
            await asyncio.sleep(0)
            saldo = actual + delta

    await asyncio.gather(*(aplicar(a) for a in abonos), *(aplicar(-c) for c in cargos))
    esperado = saldo_inicial + sum(abonos) - sum(cargos)
    print("Saldo final:", saldo, "| Invariante cumplida:", saldo == esperado and saldo >= 0)

asyncio.run(verificar_ecuacion())</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Bloquear todo el lote en vez de la sección crítica:</strong> si pones <code>async with lock:</code> envolviendo la descarga o el parseo completo de la sucursal, serializas innecesariamente el trabajo y pierdes la concurrencia de E/S. Mantén el <code>Lock</code> acotado solo a la lectura y actualización del saldo.
</div>
<div class="code-playground" data-filename="minibanco_v6_timeout_sucursal.py">
  <textarea class="code-editor" spellcheck="false">import asyncio

async def sucursal_lenta():
    await asyncio.sleep(5)
    return []

async def consultar_con_respaldo():
    try:
        return await asyncio.wait_for(sucursal_lenta(), timeout=0.01)
    except TimeoutError:
        return ["TIMEOUT_SUCURSAL"]

print("Resultado con respaldo:", asyncio.run(consultar_con_respaldo()))</textarea>
</div>
<h2>Etapas del proyecto Mini Banco v6</h2>
<div class="exercise-mount" data-exercise-id="ej-m18-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-m18-mb-3"></div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué puede existir una condición de carrera incluso dentro de <code>asyncio</code> en un solo hilo?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Protege la secuencia leer-validar-escribir con async with lock:."><input type="radio" name="m18mbq1" value="a" /> Porque un <code>await</code> entre leer un saldo y escribirlo cede el control a otra corrutina que lee el mismo saldo viejo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: asyncio corre en un único hilo y un único bucle de eventos."><input type="radio" name="m18mbq1" value="b" /> Porque <code>asyncio</code> crea procesos en paralelo automáticamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el problema es ceder el control en medio de una operación compuesta."><input type="radio" name="m18mbq1" value="c" /> Porque los diccionarios de Python pierden datos en <code>asyncio</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: ¿qué debe ocurrir en Mini Banco v6 si una sucursal envía una línea corrupta en medio de 10 movimientos válidos?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Se mantiene intacta la resiliencia heredada de Mini Banco v5."><input type="radio" name="m18mbq2" value="a" /> Se contabiliza como rechazada sin interrumpir los 10 movimientos válidos ni alterar los saldos indebidamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: una fila corrupta no debe abortar el lote."><input type="radio" name="m18mbq2" value="b" /> Se detiene todo el servidor con una excepción no capturada.</label>
  <label class="quiz-option" data-feedback="Incorrecto: viola la invariante de montos estrictamente positivos."><input type="radio" name="m18mbq2" value="c" /> Se inserta con monto 0.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Dónde conviene colocar <code>async with lock:</code> al procesar lotes de sucursales?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Así mantienes concurrencia en el parseo/espera y atomicidad en el saldo."><input type="radio" name="m18mbq3" value="a" /> Solo alrededor de la sección crítica que lee, valida y actualiza el saldo en <code>IndiceCuentas</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso anularía toda la concurrencia."><input type="radio" name="m18mbq3" value="b" /> Alrededor de todo <code>main()</code> antes de <code>asyncio.gather</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: con Semaphore(2) entran 2 corrutinas a la vez; solo Lock garantiza exclusión mutua (1 a la vez)."><input type="radio" name="m18mbq3" value="c" /> En ningún lugar, porque <code>Semaphore(2)</code> ya garantiza exclusión mutua.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v6 y cierre del libro):</strong><br>
  ☐ Demostraste de forma determinista la pérdida de actualizaciones sin <code>Lock</code> y la corrección con <code>Lock</code>.<br>
  ☐ Procesaste múltiples sucursales con <code>asyncio.gather</code> y <code>asyncio.Semaphore</code> sin depender de tiempos reales.<br>
  ☐ Integraste <code>IndiceCuentas</code> (M16) + <code>parsear_extracto</code> (M17) + <code>asyncio.Lock</code> (M18) respetando todas las invariantes.<br>
  ☐ Verificaste la ecuación contable y la ausencia de saldos negativos.<br>
  <strong>Qué sigue (cierre del libro):</strong> ¡felicitaciones por completar los 18 módulos de <em>python-book-es</em>! Con una base sólida de Python 3.12, algoritmos, texto, pruebas y concurrencia, puedes continuar hacia rutas de especialización según tus metas: desarrollo <span lang="en">backend</span> y APIs web (FastAPI/Django y bases de datos SQL), ciencia de datos e ingeniería de datos (NumPy, pandas, SQL y visualización), redes y automatización de sistemas (sockets, CLI y DevOps) o aprendizaje automático. El mejor siguiente paso es construir un proyecto real propio aplicando la misma disciplina de pruebas, legibilidad y medición que practicaste aquí.
</div>
`
  },
];
