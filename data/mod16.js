/**
 * Módulo 16: Algoritmos y Estructuras de Datos + Mini Banco v4 (Plantilla v2 — 8 lecciones, resumen y proyecto).
 */
window.MOD16_DATA = [
  {
    id: "m16-leccion-1",
    title: "Lección 1. Complejidad (Big-O)",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m6-leccion-1">Bucles (M6-L1)</a> y <a href="#m15-proyecto-minibanco-v3">Mini Banco v3 (M15)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Calcular la complejidad temporal Big-O contando operaciones elementales en función del tamaño <code>n</code>.</li>
            <li>Distinguir con evidencia determinista el crecimiento de <code>O(1)</code>, <code>O(log n)</code>, <code>O(n)</code>, <code>O(n log n)</code> y <code>O(n²)</code>.</li>
            <li>Identificar costos ocultos en operaciones cotidianas de Python como <code>x in lista</code> frente a <code>x in set</code> o <code>lista.pop(0)</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 1: Complejidad (Big-O)</h1>

      <p>Tu cooperativa bancaria en Valparaíso probó su buscador de transacciones con 50 registros y respondió al instante. Meses después, el historial llega a 100 000 movimientos y la pantalla se congela durante varios segundos. ¿Por qué un código que parecía veloz colapsa al crecer los datos? Medir segundos con un reloj depende del computador, de la carga del navegador y del sistema operativo. La notación <strong>Big-O</strong> resuelve ese problema: mide <strong>cómo crece la cantidad de operaciones</strong> cuando el tamaño de entrada <code>n</code> se multiplica por 10 o por 1000, independientemente del hardware.</p>

      <h2>1. Método para calcular Big-O contando operaciones</h2>
      <p><strong>Problema:</strong> predecir si una función aguantará un millón de datos sin esperar a que falle en producción. <strong>Idea:</strong> en vez de medir milisegundos, cuenta cuántas veces se ejecuta la línea dominante (la comparación o suma más repetida) en función de <code>n</code>, luego aplica dos reglas de simplificación: (1) conserva solo el término que crece más rápido (<code>n² + 5n + 10</code> se simplifica a <code>O(n²)</code>); (2) descarta constantes multiplicativas (<code>3n</code> sigue siendo <code>O(n)</code>).</p>
      <table>
        <thead>
          <tr><th scope="col">Tamaño <code>n</code></th><th scope="col"><code>O(log n)</code> (dividir a la mitad)</th><th scope="col"><code>O(n)</code> (un bucle)</th><th scope="col"><code>O(n²)</code> (bucle anidado)</th></tr>
        </thead>
        <tbody>
          <tr><td>10</td><td>4 pasos</td><td>10 pasos</td><td>100 pasos</td></tr>
          <tr><td>100</td><td>7 pasos</td><td>100 pasos</td><td>10 000 pasos</td></tr>
          <tr><td>1 000</td><td>10 pasos</td><td>1 000 pasos</td><td>1 000 000 pasos</td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente contamos operaciones reales (sin reloj) para <code>n = 10, 100, 1000</code> en tres funciones: <code>pasos_log</code>, <code>pasos_lineal</code> y <code>pasos_cuadratico</code>. Cuando <code>n</code> pasa de 100 a 1000 (x10), ¿por cuánto se multiplican los pasos de la función cuadrática?</p>
      </details>

      <div class="code-playground" data-filename="bigo_conteo_operaciones.py">
        <textarea class="code-editor" spellcheck="false">def pasos_log(n):
    # Invariante: en cada iteración reducimos el espacio a la mitad
    pasos = 0
    k = n
    while k > 0:
        pasos += 1
        k //= 2
    return pasos

def pasos_lineal(n):
    pasos = 0
    for _ in range(n):
        pasos += 1
    return pasos

def pasos_cuadratico(n):
    pasos = 0
    for _ in range(n):
        for _ in range(n):
            pasos += 1
    return pasos

for n in (10, 100, 1000):
    print(f"n={n:4d} | O(log n)={pasos_log(n):2d} | O(n)={pasos_lineal(n):4d} | O(n^2)={pasos_cuadratico(n):7d}")</textarea>
      </div>

      <h3>Gráfico y juego interactivo de crecimiento Big-O</h3>
      <div id="m16-bigo-chart" class="viz-card"></div>
      <div id="m16-bigo-game" class="viz-card"></div>

      <p>Cuando evalúes dos implementaciones en una revisión de código, evita la tentación de medir solo el tiempo de reloj con <code>time.perf_counter()</code> sobre una lista de cien elementos. En muestras diminutas, las constantes ocultas del intérprete de Python, la caché del procesador y la carga del navegador dominan la medición y hacen que un algoritmo cuadrático parezca tan rápido como uno logarítmico. El análisis asintótico responde una pregunta mucho más valiosa para producción: si el volumen de datos crece diez veces durante un CyberDay en Santiago o un Buen Fin en Ciudad de México, ¿tus operaciones se multiplican por diez, por treinta o por cien? Esa razón de crecimiento es lo que realmente separa un servicio estable de un cuello de botella crítico.</p>
<p>Además del tiempo de ejecución, conviene observar siempre la <strong>complejidad espacial</strong>, es decir, cuánta memoria auxiliar reserva tu algoritmo aparte de la entrada original. Un algoritmo que crea copias completas de una lista en cada iteración mediante rebanado (<code>lista[1:]</code>) no solo dispara las operaciones a O(n²), sino que también multiplica la presión sobre el recolector de basura. Acostumbrarte a declarar tanto el costo temporal como el espacial en los comentarios de diseño te permitirá justificar decisiones técnicas con claridad ante cualquier equipo.</p>
<h2>2. Costos ocultos en estructuras cotidianas de Python</h2>
      <p>Una línea corta en Python no siempre cuesta <code>O(1)</code>. Detrás de operaciones tan inocentes como <code>x in lista</code>, <code>lista.insert(0, x)</code> o <code>lista.pop(0)</code> hay bucles internos en C que recorren o desplazan todos los elementos en <code>O(n)</code>. Si metes cualquiera de esas operaciones dentro de un <code>for</code> de tamaño <code>n</code>, acabas construyendo un algoritmo <code>O(n²)</code> sin escribir un segundo <code>for</code> visible. En cambio, <code>x in conjunto</code> y <code>clave in diccionario</code> usan tablas hash con costo promedio <code>O(1)</code>, y <code>lista.append(x)</code> / <code>lista.pop()</code> al final cuestan <code>O(1)</code> amortizado.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Buscamos un elemento que NO existe en una lista de 500 elementos (escaneo lineal) frente a un diccionario (1 búsqueda directa). ¿Cuántas comparaciones hace cada enfoque?</p>
      </details>

      <div class="code-playground" data-filename="costos_ocultos_python.py">
        <textarea class="code-editor" spellcheck="false">def buscar_lineal_contando(lista, objetivo):
    comparaciones = 0
    for elem in lista:
        comparaciones += 1
        if elem == objetivo:
            return True, comparaciones
    return False, comparaciones

datos = list(range(500))
conjunto = set(datos)
encontrado, comps = buscar_lineal_contando(datos, -1)
print(f"Lista O(n): encontrado={encontrado}, comparaciones={comps}")
print(f"Set O(1) promedio: encontrado={-1 in conjunto}, acceso directo por hash")</textarea>
      </div>

      <h2>3. Complejidad espacial y trampa de mutar mientras iteras</h2>
      <p>Además del tiempo, todo algoritmo tiene una <strong>complejidad espacial</strong>: cuánta memoria adicional reserva. Recorrer una lista acumulando una suma usa espacio <code>O(1)</code>; crear una copia filtrada con una comprensión usa espacio <code>O(n)</code>. También conviene vigilar errores de frontera en listas como <code>IndexError</code> y la trampa clásica de eliminar elementos de una lista mientras la recorres con <code>for</code>, lo que desplaza los índices y salta elementos silenciosamente.</p>

      <div class="code-playground" data-filename="error_index_borde.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">datos = [10, 20, 30]
# Error off-by-one: el último índice válido es len(datos) - 1 (2), no 3
print(datos[len(datos)])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: error de uno en los límites (<em>off-by-one</em>)</div>
        <p>En Python las secuencias de tamaño <code>n</code> se indexan de <code>0</code> a <code>n - 1</code>. Acceder a <code>datos[len(datos)]</code> detiene el programa con <code>IndexError: list index out of range</code>. Comprueba siempre los extremos <code>0</code> y <code>n - 1</code> y el caso de lista vacía.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: medir rendimiento en pruebas con segundos exactos</div>
        <p>Comparar <code>t2 - t1 &lt; 0.002</code> en pruebas automatizadas provoca fallos aleatorios según la carga de la máquina o el navegador. Para evaluar algoritmos de forma determinista y estable, cuenta operaciones elementales (comparaciones, pasos o llamadas).</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 1</div>
        <p>Analizamos los cuellos de botella de Mini Banco v3: buscar cuentas en un <code>dict</code> ya es <code>O(1)</code> promedio, pero buscar un monto concreto recorriendo el historial completo de <code>movimientos</code> cuesta <code>O(n)</code>. A lo largo de M16 bajaremos esas consultas a <code>O(log n)</code> y <code>O(1)</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. Un algoritmo ejecuta exactamente <code>4n² + 20n + 15</code> operaciones elementales. ¿Cuál es su complejidad Big-O?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el término cuadrático n² domina por completo sobre 20n cuando n crece."><input type="radio" name="m16l1q1" value="a" /> <code>O(n)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: en Big-O siempre se descartan las constantes multiplicativas como el 4."><input type="radio" name="m16l1q1" value="b" /> <code>O(4n²)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Se conserva el término dominante n² y se omiten constantes y términos menores."><input type="radio" name="m16l1q1" value="c" /> <code>O(n²)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M15) Si quieres verificar en una prueba estilo <code>pytest</code> que tu búsqueda realiza como máximo 12 comparaciones, ¿qué ventaja tiene contar operaciones frente a medir segundos?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: contar operaciones produce pruebas 100 % deterministas y reproducibles en cualquier computador o CI."><input type="radio" name="m16l1q2" value="a" /> Es 100 % determinista y no falla por variaciones de velocidad de la CPU o del navegador.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los contadores no aceleran el algoritmo, solo hacen determinista la verificación."><input type="radio" name="m16l1q2" value="b" /> Hace que el código sea diez veces más rápido.</label>
          <label class="quiz-option" data-feedback="Incorrecto: las aserciones siguen siendo necesarias para comprobar el límite."><input type="radio" name="m16l1q2" value="c" /> Elimina la necesidad de escribir <code>assert</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. Dentro de un bucle de <code>n</code> vueltas llamas a <code>lista.pop(0)</code> en cada iteración. ¿Cuál es el costo total del bucle?</p>
          <label class="quiz-option" data-feedback="Incorrecto: pop(0) desplaza todos los elementos restantes en O(n), no en O(1)."><input type="radio" name="m16l1q3" value="a" /> <code>O(n)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! n iteraciones multiplicadas por un desplazamiento O(n) dan O(n²) en total."><input type="radio" name="m16l1q3" value="b" /> <code>O(n²)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: O(log n) corresponde a dividir el problema a la mitad en cada paso."><input type="radio" name="m16l1q3" value="c" /> <code>O(log n)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Big-O describe cómo crece el número de operaciones con <code>n</code>, descartando constantes y términos menores.</li>
          <li>Orden de crecimiento: <code>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²)</code>.</li>
          <li>Contar operaciones es determinista y superior a medir segundos en pruebas automatizadas.</li>
          <li><code>x in lista</code> y <code>lista.pop(0)</code> son <code>O(n)</code>; <code>x in set</code> y <code>lista.append()</code> son <code>O(1)</code> promedio.</li>
          <li>Vigila siempre la complejidad espacial y los límites <code>0 .. n - 1</code> para evitar <code>IndexError</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-leccion-2">Lección 2</a> implementarás desde cero pilas, colas y listas enlazadas con nodos.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-2"></div>
`
  },
  {
    id: "m16-leccion-2",
    title: "Lección 2. Estructuras de datos lineales",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-1">Big-O (M16-L1)</a> y <a href="#m13-l2">Protocolo contenedor (M13-L2)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Implementar desde cero una pila (LIFO) y una cola (FIFO) con operaciones <code>O(1)</code> reales sin usar <code>pop(0)</code>.</li>
            <li>Construir una lista enlazada simple completa (<code>Nodo</code>, insertar, buscar, borrar y recorrer).</li>
            <li>Elegir entre arreglo dinámico (<code>list</code>), pila, cola y lista enlazada según el patrón de acceso.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 2: Estructuras de datos lineales</h1>

      <p>Piensa en dos escenas cotidianas en un consultorio de salud en Concepción: por un lado, los pacientes esperan su turno en una fila ordenada donde el primero en llegar es el primero en pasar (<strong>cola FIFO</strong>); por otro, el botón «Deshacer» del sistema de fichas médicas revierte siempre la última acción registrada (<strong>pila LIFO</strong>). Las listas de Python son arreglos dinámicos excelentes para indexar en <code>O(1)</code>, pero lentos al insertar o borrar al principio (<code>O(n)</code>). Construir pilas, colas y <strong>listas enlazadas</strong> desde cero te enseña exactamente cómo funcionan estas piezas por dentro.</p>

      <h2>1. Pilas (LIFO) y Colas (FIFO) implementadas desde cero</h2>
      <p><strong>Problema:</strong> atender turnos en orden de llegada sin pagar <code>O(n)</code> en cada extracción del frente. <strong>Idea:</strong> una pila apila y extrae por el extremo superior con <code>append</code> y <code>pop</code> (<code>O(1)</code>). Para una cola propia en <code>O(1)</code> sin usar <code>collections.deque</code>, mantenemos nodos enlazados con dos punteros —<code>frente</code> y <code>final</code>—: encolar añade al <code>final</code> y desencolar avanza <code>frente = frente.siguiente</code> en tiempo constante exacto.</p>
      <table>
        <thead>
          <tr><th scope="col">Operación en Cola</th><th scope="col"><code>frente</code></th><th scope="col"><code>final</code></th><th scope="col">Contenido</th></tr>
        </thead>
        <tbody>
          <tr><td><code>encolar("Ana")</code></td><td>Ana</td><td>Ana</td><td>Ana</td></tr>
          <tr><td><code>encolar("Luis")</code></td><td>Ana</td><td>Luis</td><td>Ana → Luis</td></tr>
          <tr><td><code>desencolar()</code> → <code>"Ana"</code></td><td>Luis</td><td>Luis</td><td>Luis</td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Insertamos <code>"Ana"</code>, <code>"Luis"</code> y <code>"Sofía"</code> en nuestra <code>ColaEnlazada</code> y llamamos dos veces a <code>desencolar()</code>. ¿Quién queda esperando al frente?</p>
      </details>

      <div class="code-playground" data-filename="pila_y_cola_propias.py">
        <textarea class="code-editor" spellcheck="false">class NodoCola:
    def __init__(self, valor):
        self.valor = valor
        self.siguiente = None

class ColaEnlazada:
    # Invariante: frente apunta al primer elemento y final al último (ambos None si vacía)
    def __init__(self):
        self._frente = None
        self._final = None
        self._tam = 0

    def encolar(self, valor):
        nuevo = NodoCola(valor)
        if self._final is None:
            self._frente = self._final = nuevo
        else:
            self._final.siguiente = nuevo
            self._final = nuevo
        self._tam += 1

    def desencolar(self):
        if self._frente is None:
            raise IndexError("Cola vacía")
        valor = self._frente.valor
        self._frente = self._frente.siguiente
        if self._frente is None:
            self._final = None
        self._tam -= 1
        return valor

    def __len__(self):
        return self._tam

cola = ColaEnlazada()
for p in ("Ana", "Luis", "Sofía"):
    cola.encolar(p)
print("Atendidos:", cola.desencolar(), cola.desencolar())
print("Quedan en espera:", len(cola))</textarea>
      </div>

      <h3>Visualizador interactivo de pila, cola y lista enlazada</h3>
      <div id="m16-linear-viz" class="viz-card"></div>

      <p>Elegir entre una lista contigua (<code>list</code> de Python) y una estructura enlazada depende del patrón dominante de acceso. Las listas de Python almacenan punteros contiguos en memoria: leer <code>datos[i]</code> toma tiempo constante O(1) porque la dirección se calcula con una sola suma, y <code>append()</code> al final es O(1) amortizado gracias al sobredimensionamiento geométrico interno. En cambio, insertar o borrar en la posición cero (<code>pop(0)</code>) obliga a desplazar todos los elementos restantes una casilla hacia la izquierda, lo que cuesta O(n) por operación y convierte un ciclo de <em>n</em> retiros en O(n²).</p>
<p>Una lista enlazada invierte exactamente esos compromisos: mantener una referencia directa a la cabeza y a la cola permite encolar y desencolar en O(1) real sin mover un solo elemento en memoria, a cambio de perder el acceso directo por índice y consumir un poco más de RAM por cada nodo. Por su parte, las pilas (LIFO) resuelven de forma natural el historial de acciones reversibles, el recorrido de paréntesis anidados y la simulación explícita de recursión cuando quieres evitar desbordar la pila de llamadas del intérprete.</p>
<p>Antes de escribir el código de una estructura lineal, dibuja siempre qué ocurre en tres estados límite: estructura vacía (<code>cabeza is None</code>), estructura con un único nodo (donde cabeza y cola apuntan al mismo objeto) y vaciado del último elemento (donde debes limpiar ambas referencias para no dejar un puntero colgante). La inmensa mayoría de los errores en entrevistas y en producción aparecen justo en esas transiciones.</p>
<h2>2. Lista enlazada simple completa (insertar, buscar, borrar y recorrer)</h2>
      <p><strong>Problema:</strong> insertar y eliminar elementos en los extremos o en medio sin mover bloques contiguos de memoria. <strong>Idea:</strong> cada <code>Nodo</code> guarda su <code>valor</code> y una referencia <code>siguiente</code> al próximo nodo. Insertar al inicio cuesta <code>O(1)</code> (solo apuntas <code>nuevo.siguiente = self.cabeza</code>), mientras que buscar o borrar por valor recorre la cadena en <code>O(n)</code>. Al borrar un nodo intermedio, reconectas <code>anterior.siguiente = actual.siguiente</code> para no perder el resto de la lista.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Construimos una <code>ListaEnlazada</code> con <code>10 → 20 → 30</code>, borramos <code>20</code> e insertamos <code>5</code> al inicio. ¿Qué lista devolverá <code>a_lista()</code>?</p>
      </details>

      <div class="code-playground" data-filename="lista_enlazada_completa.py">
        <textarea class="code-editor" spellcheck="false">class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente

class ListaEnlazada:
    # Invariante: cabeza es None si está vacía o apunta al primer Nodo de una cadena acíclica
    def __init__(self):
        self.cabeza = None

    def insertar_inicio(self, valor):
        self.cabeza = Nodo(valor, self.cabeza)

    def insertar_final(self, valor):
        if self.cabeza is None:
            self.cabeza = Nodo(valor)
            return
        actual = self.cabeza
        while actual.siguiente is not None:
            actual = actual.siguiente
        actual.siguiente = Nodo(valor)

    def buscar(self, objetivo):
        actual = self.cabeza
        while actual is not None:
            if actual.valor == objetivo:
                return True
            actual = actual.siguiente
        return False

    def borrar(self, objetivo):
        anterior, actual = None, self.cabeza
        while actual is not None:
            if actual.valor == objetivo:
                if anterior is None:
                    self.cabeza = actual.siguiente
                else:
                    anterior.siguiente = actual.siguiente
                return True
            anterior, actual = actual, actual.siguiente
        return False

    def a_lista(self):
        out, actual = [], self.cabeza
        while actual is not None:
            out.append(actual.valor)
            actual = actual.siguiente
        return out

le = ListaEnlazada()
for v in (10, 20, 30):
    le.insertar_final(v)
le.borrar(20)
le.insertar_inicio(5)
print("Contenido:", le.a_lista(), "| ¿Está 30?:", le.buscar(30), "| ¿Está 20?:", le.buscar(20))</textarea>
      </div>

      <h2>3. Cuándo usar cada estructura lineal y trampas clásicas</h2>
      <p>En Python real, <code>list</code> es la opción por defecto cuando necesitas acceso por índice <code>O(1)</code> o pilas rápidas; <code>collections.deque</code> implementa una cola doblemente enlazada en C optimizada para <code>O(1)</code> en ambos extremos; y una lista enlazada propia es fundamental para entender referencias, cachés LRU y el encadenamiento de tablas hash que verás en la Lección 3.</p>

      <div class="code-playground" data-filename="error_pila_vacia.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">pila = []
pila.pop()</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: hacer <code>pop()</code> en una pila o cola vacía</div>
        <p>Intentar extraer un elemento de una estructura vacía lanza <code>IndexError: pop from empty list</code>. Comprueba siempre <code>if not pila:</code> antes de extraer (por ejemplo, al validar un paréntesis de cierre <code>")"</code> que aparece sin haber abierto ninguno).</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: perder la referencia de <code>cabeza</code> al borrar el primer nodo</div>
        <p>Al eliminar el primer elemento de una lista enlazada, <code>anterior</code> es <code>None</code>; si intentas <code>anterior.siguiente = ...</code> lanzará <code>AttributeError: 'NoneType' object has no attribute 'siguiente'</code>. Trata siempre el caso <code>anterior is None</code> actualizando <code>self.cabeza</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 2</div>
        <p>En Mini Banco, una cola FIFO procesa solicitudes de transferencia en estricto orden de llegada (<code>O(1)</code> por operación) y una pila LIFO permite modelar un historial de deshacer operaciones administrativas.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Cuál es el costo temporal de insertar un elemento al inicio de una <code>ListaEnlazada</code> comparado con <code>list.insert(0, x)</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! En la lista enlazada solo actualizas cabeza en O(1), mientras que list.insert(0, x) desplaza n elementos en O(n)."><input type="radio" name="m16l2q1" value="a" /> <code>O(1)</code> en lista enlazada frente a <code>O(n)</code> en <code>list</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: en list.insert(0, x) se deben mover todos los elementos a la derecha."><input type="radio" name="m16l2q1" value="b" /> Ambos son <code>O(1)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: insertar al inicio de una lista enlazada no recorre ningún nodo."><input type="radio" name="m16l2q1" value="c" /> <code>O(n)</code> en lista enlazada frente a <code>O(1)</code> en <code>list</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M15) Al anotar el atributo <code>siguiente</code> de <code>Nodo</code> que apunta a otro <code>Nodo</code> o a <code>None</code>, ¿cómo lo escribes con sintaxis moderna?</p>
          <label class="quiz-option" data-feedback="Incorrecto: int | None indica un entero, no una referencia a otro Nodo."><input type="radio" name="m16l2q2" value="a" /> <code>siguiente: int | None</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: se usa referencia adelantada entre comillas ('Nodo' | None) o from __future__ import annotations."><input type="radio" name="m16l2q2" value="b" /> <code>siguiente: "Nodo | None"</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: Any desactiva la verificación de tipos."><input type="radio" name="m16l2q2" value="c" /> <code>siguiente: Any</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué estructura elegirías para comprobar si los paréntesis <code>([{}])</code> de una expresión están balanceados?</p>
          <label class="quiz-option" data-feedback="Incorrecto: una cola FIFO sacaría primero el paréntesis más antiguo, no el último abierto."><input type="radio" name="m16l2q3" value="a" /> Una cola FIFO.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un conjunto no conserva el orden de anidamiento."><input type="radio" name="m16l2q3" value="b" /> Un conjunto <code>set</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Una pila LIFO cierra siempre primero el último paréntesis que se abrió."><input type="radio" name="m16l2q3" value="c" /> Una pila LIFO.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Las pilas siguen el orden LIFO (último en entrar, primero en salir) con <code>append</code>/<code>pop</code> en <code>O(1)</code>.</li>
          <li>Las colas siguen el orden FIFO; usa nodos con <code>frente</code>/<code>final</code> o <code>deque</code> para lograr <code>O(1)</code> real.</li>
          <li>Una lista enlazada inserta al inicio en <code>O(1)</code> y busca o borra por valor en <code>O(n)</code>.</li>
          <li>Verifica siempre el caso de estructura vacía (<code>IndexError</code>) y el caso de borrar la <code>cabeza</code>.</li>
          <li>Prefiere <code>list</code> para acceso por índice y <code>deque</code> para colas productivas en Python.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-l3">Lección 3</a> implementarás tu propia tabla hash con encadenamiento y usarás <code>heapq</code> para colas de prioridad.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-5"></div>
`
  },
  {
    id: "m16-l3",
    title: "Lección 3. Tablas hash, conjuntos y heaps",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-2">Estructuras lineales (M16-L2)</a> y <a href="#m13-leccion-1">__eq__ y __hash__ (M13-L1)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Construir una tabla hash desde cero con manejo de colisiones por encadenamiento y explicar por qué <code>dict</code> es <code>O(1)</code> promedio.</li>
            <li>Contar frecuencias eficientemente con <code>collections.Counter</code> en tiempo <code>O(n)</code>.</li>
            <li>Gestionar tareas priorizadas en <code>O(log n)</code> mediante un montículo binario (<code>heapq</code>).</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 3: Tablas hash, conjuntos y heaps</h1>

      <p>¿Cómo logra un diccionario de Python encontrar la cuenta de «Camila» entre un millón de clientes en prácticamente el mismo tiempo que entre diez? El secreto no es la magia, sino una estructura llamada <strong>tabla hash</strong>: transforma la clave en un número entero mediante una función hash y usa el resto de la división (<code>indice = hash_clave % capacidad</code>) para saltar directamente a una cubeta (<em>bucket</em>) de un arreglo interno. En esta lección construirás una tabla hash real con manejo de colisiones y aprenderás además a usar <strong>heaps</strong> (colas de prioridad) con <code>heapq</code>.</p>

      <h2>1. Tabla hash desde cero con encadenamiento (colisiones)</h2>
      <p><strong>Problema:</strong> almacenar pares clave-valor con búsqueda promedio <code>O(1)</code> aunque dos claves distintas caigan en la misma cubeta (una <strong>colisión</strong>). <strong>Idea:</strong> cada posición del arreglo interno guarda una pequeña lista de pares <code>[clave, valor]</code> (<em>encadenamiento</em>). Para calcular la cubeta de forma determinista usamos una función hash sencilla basada en la suma de códigos de caracteres módulo la capacidad. Mientras el <strong>factor de carga</strong> (<code>n / capacidad</code>) se mantenga bajo (idealmente menor a <code>0.75</code>), cada cubeta tiene en promedio menos de un elemento y la búsqueda cuesta <code>O(1)</code>; si todas las claves colisionaran en una sola cubeta, el peor caso se degradaría a <code>O(n)</code>.</p>
      <table>
        <thead>
          <tr><th scope="col">Clave</th><th scope="col">Suma ASCII mod 5</th><th scope="col">Cubeta</th><th scope="col">Estado de la cubeta</th></tr>
        </thead>
        <tbody>
          <tr><td><code>"Ana"</code></td><td>2</td><td>2</td><td><code>[["Ana", 10000]]</code></td></tr>
          <tr><td><code>"Sol"</code></td><td>2 (colisión)</td><td>2</td><td><code>[["Ana", 10000], ["Sol", 5000]]</code></td></tr>
          <tr><td><code>"Eva"</code></td><td>0</td><td>0</td><td><code>[["Eva", 8000]]</code></td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Insertamos cuatro cuentas en una <code>TablaHash(capacidad=4)</code> y actualizamos el saldo de <code>"Ana"</code>. ¿Qué valor devolverá <code>obtener("Ana")</code> y cuántas colisiones ocurrirán al insertar?</p>
      </details>

      <div class="code-playground" data-filename="tabla_hash_encadenamiento.py">
        <textarea class="code-editor" spellcheck="false">class TablaHash:
    # Invariante: cada clave aparece como máximo una vez dentro de su cubeta correspondiente
    def __init__(self, capacidad=8):
        self._capacidad = capacidad
        self._cubetas = [[] for _ in range(capacidad)]
        self._tam = 0

    def _indice(self, clave):
        return sum(ord(c) for c in str(clave)) % self._capacidad

    def guardar(self, clave, valor):
        cubeta = self._cubetas[self._indice(clave)]
        for par in cubeta:
            if par[0] == clave:
                par[1] = valor
                return
        cubeta.append([clave, valor])
        self._tam += 1

    def obtener(self, clave):
        for k, v in self._cubetas[self._indice(clave)]:
            if k == clave:
                return v
        raise KeyError(clave)

    def __len__(self):
        return self._tam

tabla = TablaHash(capacidad=4)
for nombre, saldo in [("Ana", 10000), ("Luis", 5000), ("Eva", 8000), ("Sol", 3000)]:
    tabla.guardar(nombre, saldo)
tabla.guardar("Ana", 12500)
print("Saldo Ana:", tabla.obtener("Ana"), "| Total claves:", len(tabla))</textarea>
      </div>

      <h2>2. Frecuencias en <code>O(n)</code> con <code>Counter</code> y colas de prioridad con <code>heapq</code></h2>
      <p>Contar cuántas veces aparece cada palabra usando <code>lista.count(p)</code> dentro de un bucle cuesta <code>O(n²)</code>; con una tabla hash —o directamente con <code>collections.Counter</code>— recorres los datos una sola vez en <code>O(n)</code>. Por otro lado, cuando necesitas extraer siempre el elemento de <strong>menor prioridad</strong> (por ejemplo, la urgencia médica más grave o la transferencia de mayor prioridad) sin reordenar toda la lista cada vez (<code>O(n log n)</code>), usas un <strong>montículo binario (<em>min-heap</em>)</strong> mediante el módulo estándar <code>heapq</code>: <code>heappush</code> y <code>heappop</code> cuestan solo <code>O(log n)</code> y consultar el mínimo <code>heap[0]</code> cuesta <code>O(1)</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Encolamos tres urgencias con prioridades <code>(3, "Consulta")</code>, <code>(1, "Emergencia")</code> y <code>(2, "Control")</code> en un <code>heapq</code>. ¿En qué orden exacto saldrán al hacer <code>heappop</code>?</p>
      </details>

      <div class="code-playground" data-filename="counter_y_heapq.py">
        <textarea class="code-editor" spellcheck="false">from collections import Counter
import heapq

palabras = ["mate", "cafe", "mate", "te", "cafe", "mate"]
conteo = Counter(palabras)
print("Top 2:", conteo.most_common(2))

urgencias = []
for item in [(3, "Consulta"), (1, "Emergencia"), (2, "Control")]:
    heapq.heappush(urgencias, item)

orden = [heapq.heappop(urgencias)[1] for _ in range(len(urgencias))]
print("Orden de atención (min-heap):", orden)</textarea>
      </div>

      <p>El secreto del rendimiento casi instantáneo de una tabla hash reside en la interacción entre dos decisiones de diseño: una función hash que distribuya las claves de forma uniforme entre las cubetas y un <strong>factor de carga</strong> acotado (cantidad de claves dividida por el número de cubetas). Cuando el factor de carga supera un umbral razonable —habitualmente alrededor de 0,7—, las cadenas de colisiones empiezan a crecer y el acceso se degrada desde O(1) promedio hacia O(n). La solución estándar consiste en <em>redimensionar y rehashear</em>: crear un arreglo del doble de capacidad y reubicar cada par clave-valor. Aunque esa operación puntual cuesta O(n), ocurre con tanta poca frecuencia que el costo promedio por inserción sigue siendo O(1) amortizado.</p>
<p>Los montículos binarios (<em>heaps</em>) cubren el otro gran problema diario de ingeniería: extraer repetidamente el elemento más urgente sin reordenar toda la colección cada vez. A diferencia de un arreglo ordenado —donde insertar cuesta O(n)— o de una lista sin orden —donde buscar el mínimo cuesta O(n)—, un min-heap mantiene solo la invariante local de que cada padre es menor o igual que sus hijos. Esa relajación basta para garantizar que el mínimo siempre esté en el índice cero en O(1), mientras que insertar o extraer el mínimo cuesta apenas O(log n) comparaciones subiendo o bajando por la altura del árbol implícito.</p>
<p>En Python, el módulo estándar <code>heapq</code> implementa un min-heap sobre listas normales; si necesitas priorizar valores máximos (como el monto más alto en una alerta antifraude), el patrón idiomático consiste en insertar tuplas con la prioridad negada, cuidando siempre de incluir un desempate determinista para evitar comparar diccionarios u objetos no ordenables.</p>
<h2>3. Trampas comunes con tablas hash y heaps</h2>
      <p>Recuerda dos errores clásicos: intentar usar una lista mutable como clave de diccionario lanza <code>TypeError: unhashable type: 'list'</code>, y acceder a una clave inexistente con corchetes lanza <code>KeyError</code>. En <code>heapq</code>, si quieres un <em>max-heap</em> (sacar el mayor primero), la convención idiomática de Python consiste en insertar el valor numérico con signo negativo (<code>-prioridad</code>) y negar al extraer.</p>

      <div class="code-playground" data-filename="error_key_hash.py" data-expected-error="KeyError">
        <textarea class="code-editor" spellcheck="false">cuentas = {"Ana": 10000}
print(cuentas["Fantasma"])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>lista.count(x)</code> dentro de un bucle <code>for</code></div>
        <p>Escribir <code>{x: lista.count(x) for x in lista}</code> recorre toda la lista en cada iteración (<code>O(n²)</code>). Usa <code>collections.Counter(lista)</code> o un diccionario acumulador para resolverlo en un solo recorrido <code>O(n)</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: creer que un <code>heapq</code> está totalmente ordenado</div>
        <p>Un min-heap solo garantiza que el elemento más pequeño está en la posición <code>0</code> (<code>heap[0]</code>), <strong>no</strong> que toda la lista esté ordenada de principio a fin. Para obtener los elementos ordenados debes extraerlos sucesivamente con <code>heapq.heappop()</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 3</div>
        <p>Construimos <code>IndiceHashCuentas</code> (tabla hash con encadenamiento) para localizar cuentas por titular en <code>O(1)</code> promedio y usamos un heap para priorizar transferencias urgentes por monto o vencimiento.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En una tabla hash con encadenamiento, ¿qué ocurre en el peor caso si todas las claves producen el mismo índice de cubeta?</p>
          <label class="quiz-option" data-feedback="Incorrecto: si todas colisionan en una sola cubeta, hay que recorrer la lista de esa cubeta."><input type="radio" name="m16l3q1" value="a" /> Sigue siendo <code>O(1)</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Todas las claves quedan en una misma cubeta y la búsqueda se degrada a un recorrido lineal O(n)."><input type="radio" name="m16l3q1" value="b" /> La búsqueda se degrada a <code>O(n)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el encadenamiento maneja colisiones sin lanzar MemoryError."><input type="radio" name="m16l3q1" value="c" /> Lanza <code>MemoryError</code> inmediatamente.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M15) Si anotas un método que recibe una tabla de frecuencias <code>Counter[str]</code> y devuelve los <code>k</code> términos más comunes, ¿qué tipo de retorno usas?</p>
          <label class="quiz-option" data-feedback="Incorrecto: most_common(k) devuelve una lista de tuplas (elemento, frecuencia), no un único str."><input type="radio" name="m16l3q2" value="a" /> <code>-&gt; str</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: devuelve tuplas (str, int), no solo enteros."><input type="radio" name="m16l3q2" value="b" /> <code>-&gt; list[int]</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: list[tuple[str, int]] describe con exactitud el retorno de most_common()."><input type="radio" name="m16l3q2" value="c" /> <code>-&gt; list[tuple[str, int]]</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Cuál es el costo de insertar y extraer el mínimo en un montículo binario con <code>heapq.heappush</code> y <code>heapq.heappop</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Ambas operaciones reequilibran la altura del árbol binario completo en O(log n)."><input type="radio" name="m16l3q3" value="a" /> <code>O(log n)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: no recorre todos los elementos al insertar ni extraer."><input type="radio" name="m16l3q3" value="b" /> <code>O(n)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: O(1) solo aplica a consultar el mínimo heap[0] sin extraerlo."><input type="radio" name="m16l3q3" value="c" /> <code>O(1)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Una tabla hash mapea claves a cubetas mediante una función hash y ofrece búsqueda <code>O(1)</code> promedio.</li>
          <li>Las colisiones se resuelven por encadenamiento (lista en cada cubeta) o direccionamiento abierto.</li>
          <li><code>collections.Counter</code> cuenta frecuencias en <code>O(n)</code> evitando los bucles ocultos de <code>.count()</code>.</li>
          <li><code>heapq</code> implementa un min-heap con <code>heappush</code>/<code>heappop</code> en <code>O(log n)</code> y mínimo en <code>O(1)</code>.</li>
          <li>Para un max-heap en <code>heapq</code>, almacena prioridades negativas y niega el signo al extraer.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-leccion-3">Lección 4</a> escribirás desde cero búsqueda binaria <code>O(log n)</code>, ordenamiento por inserción y Merge Sort <code>O(n log n)</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-m16-3-2"></div>
`
  },
  {
    id: "m16-leccion-3",
    title: "Lección 4. Búsqueda y ordenamiento",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-1">Big-O (M16-L1)</a> y <a href="#m12-leccion-5">Recursión (M12-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Implementar búsqueda binaria iterativa <code>O(log n)</code> sin caer en bucles infinitos ni errores <em>off-by-one</em>.</li>
            <li>Escribir desde cero ordenamiento por inserción (<code>O(n²)</code>) y Merge Sort (<code>O(n log n)</code>).</li>
            <li>Explicar la estabilidad de Timsort y usar <code>sorted(..., key=...)</code> con múltiples criterios.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 4: Búsqueda y ordenamiento</h1>

      <p>Piensa en buscar el apellido «Morales» en una guía ordenada de 100 000 clientes de una cooperativa: nunca empiezas en la página 1 leyendo uno por uno (<code>O(n)</code>); abres por la mitad, descartas toda una mitad de golpe y repites hasta llegar en menos de 17 pasos (<code>O(log n)</code>). Ese salto solo es posible si los datos están <strong>ordenados</strong>. En esta lección implementarás a mano la búsqueda binaria, el ordenamiento por inserción y Merge Sort, entendiendo sus trazas paso a paso y su costo real.</p>

      <h2>1. Búsqueda binaria a mano: <code>O(log n)</code> e invariante de límites</h2>
      <p><strong>Problema:</strong> encontrar la posición de <code>objetivo</code> en una lista ordenada ascendentemente. <strong>Idea:</strong> mantén el intervalo cerrado <code>[izq, der]</code> donde todavía puede vivir el objetivo. Calcula <code>medio = (izq + der) // 2</code>: si <code>lista[medio] == objetivo</code> terminas; si es menor, descartas toda la mitad izquierda haciendo <code>izq = medio + 1</code>; si es mayor, haces <code>der = medio - 1</code>. Si el bucle termina (<code>izq &gt; der</code>), el elemento no existe y devuelves <code>-1</code>.</p>
      <table>
        <thead>
          <tr><th scope="col">Paso</th><th scope="col"><code>izq</code></th><th scope="col"><code>der</code></th><th scope="col"><code>medio</code></th><th scope="col"><code>lista[medio]</code> vs <code>23</code></th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>0</td><td>6</td><td>3</td><td><code>16 &lt; 23</code> → <code>izq = 4</code></td></tr>
          <tr><td>2</td><td>4</td><td>6</td><td>5</td><td><code>30 &gt; 23</code> → <code>der = 4</code></td></tr>
          <tr><td>3</td><td>4</td><td>4</td><td>4</td><td><code>23 == 23</code> → encontrado en índice 4</td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Buscamos el número <code>777</code> dentro de una lista ordenada de <code>1024</code> enteros contando las comparaciones. ¿Será menor o igual a <code>11</code> pasos?</p>
      </details>

      <div class="code-playground" data-filename="busqueda_binaria_mano.py">
        <textarea class="code-editor" spellcheck="false">def busqueda_binaria(lista, objetivo):
    # Invariante: si objetivo está en lista, su índice pertenece a [izq, der]
    izq, der = 0, len(lista) - 1
    comparaciones = 0
    while izq <= der:
        medio = (izq + der) // 2
        comparaciones += 1
        if lista[medio] == objetivo:
            return medio, comparaciones
        elif lista[medio] < objetivo:
            izq = medio + 1
        else:
            der = medio - 1
    return -1, comparaciones

datos = list(range(1024))
print("Buscar 777:", busqueda_binaria(datos, 777))
print("Buscar 2000 (ausente):", busqueda_binaria(datos, 2000))</textarea>
      </div>

      <h2>2. Ordenamiento por inserción (<code>O(n²)</code>) frente a Merge Sort (<code>O(n log n)</code>)</h2>
      <p><strong>Ordenamiento por inserción:</strong> igual que al ordenar cartas en tu mano, mantiene un prefijo ordenado a la izquierda y desliza cada elemento nuevo hacia atrás hasta su hueco exacto. Es simple, <strong>estable</strong> y rápido (<code>O(n)</code>) si la lista ya está casi ordenada, pero <code>O(n²)</code> en el peor caso.</p>
      <p><strong>Merge Sort (divide y vencerás):</strong> divide la lista por la mitad recursivamente hasta listas de tamaño 1 (ya ordenadas por definición) y luego <strong>mezcla</strong> dos mitades ordenadas en tiempo lineal <code>O(n)</code>. Como hay <code>log₂(n)</code> niveles de división y cada nivel hace <code>O(n)</code> trabajo al mezclar, garantiza siempre <code>O(n log n)</code> en mejor, promedio y peor caso, usando <code>O(n)</code> espacio extra.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ejecutamos tanto <code>ordenar_insercion</code> como <code>merge_sort</code> sobre <code>[38, 27, 43, 3, 9, 82, 10]</code>. ¿Producen exactamente el mismo resultado sin mutar la lista original?</p>
      </details>

      <div class="code-playground" data-filename="insercion_y_mergesort.py">
        <textarea class="code-editor" spellcheck="false">def ordenar_insercion(lista):
    # Invariante: res[:i] siempre está ordenado ascendentemente
    res = list(lista)
    for i in range(1, len(res)):
        clave = res[i]
        j = i - 1
        while j >= 0 and res[j] > clave:
            res[j + 1] = res[j]
            j -= 1
        res[j + 1] = clave
    return res

def mezclar(izq, der):
    salida, i, j = [], 0, 0
    while i < len(izq) and j < len(der):
        if izq[i] <= der[j]:  # <= garantiza estabilidad
            salida.append(izq[i])
            i += 1
        else:
            salida.append(der[j])
            j += 1
    salida.extend(izq[i:])
    salida.extend(der[j:])
    return salida

def merge_sort(lista):
    if len(lista) <= 1:
        return list(lista)
    mitad = len(lista) // 2
    return mezclar(merge_sort(lista[:mitad]), merge_sort(lista[mitad:]))

orig = [38, 27, 43, 3, 9, 82, 10]
print("Inserción:", ordenar_insercion(orig))
print("MergeSort:", merge_sort(orig))
print("Original intacto:", orig)</textarea>
      </div>

      <h3>Animador interactivo de algoritmos de ordenamiento</h3>
      <div id="m16-sort-anim" class="viz-card"></div>

      <p>La búsqueda binaria parece engañosamente simple en papel, pero concentra dos trampas clásicas que aparecen una y otra vez en código real: olvidar actualizar los extremos con <code>medio + 1</code> y <code>medio - 1</code> (lo que provoca bucles infinitos cuando quedan dos elementos) y confundir la condición de parada <code>izq &lt;= der</code> con <code>izq &lt; der</code>. Para verificar mentalmente cualquier variante de búsqueda binaria, define primero el <strong>invariante del intervalo</strong>: si el valor buscado existe en la lista ordenada, siempre está dentro de <code>[izq, der]</code>. Cada iteración debe descartar estrictamente al menos una posición, garantizando la terminación en a lo sumo ⌊log₂(n)⌋ + 1 pasos.</p>
<p>En ordenamiento, conocer la diferencia entre algoritmos cuadráticos y algoritmos O(n log n) es solo la primera mitad del criterio técnico. <strong>Insertion Sort</strong> brilla cuando los datos ya están casi ordenados (por ejemplo, al insertar un nuevo movimiento bancario en una cartola histórica), alcanzando O(n) en el mejor caso con memoria auxiliar O(1) y preservando el orden relativo de elementos iguales (estabilidad). <strong>Merge Sort</strong>, en cambio, garantiza O(n log n) incluso en el peor caso —listas invertidas o con miles de duplicados— a cambio de reservar O(n) de memoria adicional durante la mezcla. Por esa combinación de fortalezas, el algoritmo interno de Python (Timsort) usa inserción directa para bloques pequeños y mezcla estable para combinarlos.</p>
<p>Al implementar ordenamientos propios en esta lección, evita apoyarte en <code>sorted()</code> o <code>.sort()</code>: el objetivo es dominar las comparaciones, los desplazamientos y el costo de fusión que hay debajo de esas funciones.</p>
<h2>3. Estabilidad, Timsort y trampas de límites</h2>
      <p>Un algoritmo de ordenamiento es <strong>estable</strong> cuando dos elementos con la misma clave conservan su orden relativo original (clave en reportes financieros por fecha y luego por monto). El algoritmo nativo de Python, <strong>Timsort</strong>, combina Merge Sort con Inserción sobre bloques ya ordenados, siendo estable y <code>O(n log n)</code>. En los ejercicios de esta lección implementarás los algoritmos a mano; en proyectos reales usarás <code>sorted()</code> y el módulo estándar <code>bisect</code>.</p>

      <div class="code-playground" data-filename="estabilidad_timsort.py">
        <textarea class="code-editor" spellcheck="false">pagos = [
    {"cliente": "Ana", "monto": 5000},
    {"cliente": "Luis", "monto": 3000},
    {"cliente": "Sofía", "monto": 5000},
]
ordenados = sorted(pagos, key=lambda p: p["monto"])
print("Ana sigue antes que Sofía (estable):", [p["cliente"] for p in ordenados])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: bucle infinito en búsqueda binaria</div>
        <p>Si en un intervalo cerrado <code>while izq &lt;= der:</code> escribes <code>izq = medio</code> en lugar de <code>izq = medio + 1</code>, cuando <code>izq == der</code> y el elemento no coincide, <code>medio</code> vuelve a ser <code>izq</code> y el bucle gira para siempre. Avanza siempre <code>medio + 1</code> y retrocede <code>medio - 1</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>&lt;</code> en vez de <code>&lt;=</code> al mezclar en Merge Sort</div>
        <p>En <code>mezclar(izq, der)</code>, si escribes <code>if izq[i] &lt; der[j]:</code> en lugar de <code>&lt;=</code>, cuando hay empate se toma primero el elemento de la derecha, destruyendo la estabilidad del algoritmo.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 4</div>
        <p>Implementamos <code>merge_sort_transacciones</code> para ordenar historiales bancarios por monto o fecha en <code>O(n log n)</code> garantizado, habilitando <code>buscar_monto_binaria</code> en <code>O(log n)</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué condición previa indispensable exige la búsqueda binaria para devolver resultados correctos?</p>
          <label class="quiz-option" data-feedback="Incorrecto: funciona con cualquier longitud, par o impar."><input type="radio" name="m16l4q1" value="a" /> Que la lista tenga longitud par.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Si la lista no está ordenada, descartar una mitad puede eliminar el elemento buscado."><input type="radio" name="m16l4q1" value="b" /> Que la lista esté ordenada previamente según el mismo criterio.</label>
          <label class="quiz-option" data-feedback="Incorrecto: funciona con enteros, flotantes, cadenas o cualquier tipo comparable."><input type="radio" name="m16l4q1" value="c" /> Que todos los elementos sean enteros positivos.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M15) Al depurar un bucle infinito en búsqueda binaria, ¿qué técnica del Módulo 15 te muestra al instante cómo cambian <code>izq</code>, <code>der</code> y <code>medio</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: imprimir f'{izq=}, {der=}, {medio=}' o inspeccionar en pdb revela de inmediato si los límites dejaron de estrecharse."><input type="radio" name="m16l4q2" value="a" /> Inspeccionar <code>f"{izq=}, {der=}, {medio=}"</code> o avanzar paso a paso con <code>pdb</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: tomllib solo lee archivos TOML."><input type="radio" name="m16l4q2" value="b" /> Parsear el código con <code>tomllib</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: .gitignore no inspecciona bucles."><input type="radio" name="m16l4q2" value="c" /> Añadir el archivo a <code>.gitignore</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Cuál es la complejidad temporal en el peor caso de Merge Sort y por qué?</p>
          <label class="quiz-option" data-feedback="Incorrecto: O(n²) es el peor caso de inserción o burbuja, no de Merge Sort."><input type="radio" name="m16l4q3" value="a" /> <code>O(n²)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: hace falta mezclar O(n) elementos en cada nivel."><input type="radio" name="m16l4q3" value="b" /> <code>O(log n)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Divide en log₂(n) niveles y mezcla O(n) elementos por nivel: O(n log n) siempre."><input type="radio" name="m16l4q3" value="c" /> <code>O(n log n)</code>, con <code>O(n)</code> de memoria adicional.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>La búsqueda binaria divide el rango por la mitad en <code>O(log n)</code> sobre listas ordenadas.</li>
          <li>Usa siempre <code>izq = medio + 1</code> y <code>der = medio - 1</code> para evitar bucles infinitos.</li>
          <li>Inserción es <code>O(n²)</code> en el peor caso pero rápido en listas pequeñas o casi ordenadas.</li>
          <li>Merge Sort garantiza <code>O(n log n)</code> en todos los casos y es estable usando <code>&lt;=</code> al mezclar.</li>
          <li>Python usa Timsort (estable, <code>O(n log n)</code>) en <code>sorted()</code> y <code>.sort()</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-leccion-4">Lección 5</a> construirás árboles binarios de búsqueda (BST) con inserción, búsqueda y recorridos completos.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-9"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-10"></div>
`
  },
  {
    id: "m16-leccion-4",
    title: "Lección 5. Árboles y BST completo",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-3">Búsqueda y ordenamiento (M16-L4)</a> y <a href="#m12-leccion-5">Recursión (M12-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Implementar un árbol binario de búsqueda (BST) completo desde cero: inserción, búsqueda y cálculo de altura.</li>
            <li>Recorrer un árbol en profundidad (In-Order, Pre-Order, Post-Order) y por niveles (BFS con cola).</li>
            <li>Analizar cuándo un BST mantiene operaciones en <code>O(log n)</code> y cuándo se degenera a <code>O(n)</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 5: Árboles y BST completo</h1>

      <p>Una lista ordenada permite búsqueda binaria en <code>O(log n)</code>, pero insertar un elemento nuevo en el medio cuesta <code>O(n)</code> porque hay que desplazar el resto. Un <strong>Árbol Binario de Búsqueda (BST)</strong> combina lo mejor de ambos mundos: organiza los datos en una jerarquía de nodos donde todo valor en el subárbol izquierdo es estrictamente menor que el nodo actual y todo valor en el subárbol derecho es mayor. Si el árbol se mantiene equilibrado, tanto buscar como insertar cuestan <code>O(log n)</code>.</p>

      <h2>1. Inserción y búsqueda en un BST desde cero</h2>
      <p><strong>Problema:</strong> mantener una colección ordenada dinámica con inserción y búsqueda rápidas. <strong>Idea:</strong> cada <code>NodoBST</code> guarda <code>valor</code>, <code>izq</code> y <code>der</code>. Para insertar un valor nuevo partiendo desde <code>raiz</code>, bajas a la izquierda si es menor o a la derecha si es mayor hasta encontrar un hueco <code>None</code>. Para buscar haces el mismo descenso descartando la mitad del árbol en cada nivel.</p>
      <table>
        <thead>
          <tr><th scope="col">Inserción</th><th scope="col">Camino recorrido</th><th scope="col">Posición final</th></tr>
        </thead>
        <tbody>
          <tr><td><code>50</code></td><td>Árbol vacío</td><td>Raíz = <code>50</code></td></tr>
          <tr><td><code>30</code></td><td><code>30 &lt; 50</code> → izq</td><td>Hijo izquierdo de <code>50</code></td></tr>
          <tr><td><code>70</code></td><td><code>70 &gt; 50</code> → der</td><td>Hijo derecho de <code>50</code></td></tr>
          <tr><td><code>40</code></td><td><code>40 &lt; 50</code> → izq, <code>40 &gt; 30</code> → der</td><td>Hijo derecho de <code>30</code></td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Insertamos <code>[50, 30, 70, 20, 40, 60, 80]</code> en nuestro <code>BST</code>. ¿Qué secuencia devuelve el recorrido <code>in_order()</code> y cuál es la altura del árbol?</p>
      </details>

      <div class="code-playground" data-filename="bst_completo.py">
        <textarea class="code-editor" spellcheck="false">class NodoBST:
    def __init__(self, valor):
        self.valor = valor
        self.izq = None
        self.der = None

class BST:
    # Invariante BST: todo valor en nodo.izq < nodo.valor < todo valor en nodo.der
    def __init__(self):
        self.raiz = None

    def insertar(self, valor):
        if self.raiz is None:
            self.raiz = NodoBST(valor)
            return
        actual = self.raiz
        while True:
            if valor < actual.valor:
                if actual.izq is None:
                    actual.izq = NodoBST(valor)
                    return
                actual = actual.izq
            elif valor > actual.valor:
                if actual.der is None:
                    actual.der = NodoBST(valor)
                    return
                actual = actual.der
            else:
                return  # duplicado ignorado

    def buscar(self, objetivo):
        actual = self.raiz
        while actual is not None:
            if objetivo == actual.valor:
                return True
            actual = actual.izq if objetivo < actual.valor else actual.der
        return False

    def in_order(self, nodo=None, inicio=True):
        if inicio:
            nodo = self.raiz
        if nodo is None:
            return []
        return self.in_order(nodo.izq, False) + [nodo.valor] + self.in_order(nodo.der, False)

arbol = BST()
for v in [50, 30, 70, 20, 40, 60, 80]:
    arbol.insertar(v)
print("In-Order (ordenado):", arbol.in_order())
print("¿Está 40?:", arbol.buscar(40), "| ¿Está 99?:", arbol.buscar(99))</textarea>
      </div>

      <h3>Visualizador interactivo de BST</h3>
      <div id="m16-bst-viz" class="viz-card"></div>

      <p>Un árbol binario de búsqueda (BST) mantiene una invariante elegante en cada nodo: todas las claves del subárbol izquierdo son estrictamente menores que la clave del nodo actual, y todas las del subárbol derecho son mayores. Gracias a esa regla, el recorrido <strong>in-order</strong> (izquierda, raíz, derecha) visita las claves exactamente en orden ascendente, mientras que <strong>pre-order</strong> resulta ideal para serializar la estructura y <strong>post-order</strong> permite calcular métricas agregadas desde las hojas hacia arriba, como la altura del árbol o el peso total de una jerarquía.</p>
<p>Sin embargo, el rendimiento de un BST depende por completo de su altura <em>h</em>. Si los datos llegan bien distribuidos, el árbol permanece aproximadamente balanceado con altura cercana a log₂(n) y las búsquedas e inserciones toman O(log n). Pero si insertas claves ya ordenadas —por ejemplo, números de boleta correlativos o marcas de tiempo crecientes—, cada nodo nuevo cae siempre a la derecha y el árbol degenera en una lista enlazada de altura <em>n</em>, degradando todas las operaciones a O(n). Por eso las bases de datos y sistemas de índices en producción emplean variantes autobalanceadas (como árboles AVL, Rojo-Negro o B-Trees) que rotan nodos para mantener la altura logarítmica.</p>
<p>Otro error frecuente al validar un BST consiste en comprobar únicamente que cada hijo izquierdo sea menor que su padre directo y cada hijo derecho sea mayor. Esa verificación local falla cuando un nieto viola el límite de un ancestro superior; la validación correcta propaga siempre un rango permitido <code>(minimo, maximo)</code> al descender recursivamente por cada rama.</p>
<h2>2. Los tres recorridos en profundidad y recorrido por niveles</h2>
      <p>Existen cuatro formas clásicas de visitar todos los nodos en tiempo <code>O(n)</code>:</p>
      <ul>
        <li><strong>In-Order (Izq → Raíz → Der):</strong> en un BST devuelve los elementos en estricto <strong>orden ascendente</strong>.</li>
        <li><strong>Pre-Order (Raíz → Izq → Der):</strong> útil para copiar o serializar la estructura exacta del árbol.</li>
        <li><strong>Post-Order (Izq → Der → Raíz):</strong> procesa hijos antes que padres (ideal para calcular tamaños de carpetas o evaluar expresiones).</li>
        <li><strong>Por niveles (BFS):</strong> usa una cola FIFO para visitar nivel por nivel desde la raíz hacia las hojas.</li>
      </ul>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Sobre un árbol con raíz <code>50</code> e hijos <code>30</code> y <code>70</code>, ¿qué elemento sale primero en Pre-Order y cuál sale último en Post-Order?</p>
      </details>

      <div class="code-playground" data-filename="recorridos_bst.py">
        <textarea class="code-editor" spellcheck="false">from collections import deque

class Nodo:
    def __init__(self, v, izq=None, der=None):
        self.v, self.izq, self.der = v, izq, der

def pre_order(n):
    return [] if n is None else [n.v] + pre_order(n.izq) + pre_order(n.der)

def post_order(n):
    return [] if n is None else post_order(n.izq) + post_order(n.der) + [n.v]

def por_niveles(raiz):
    if raiz is None:
        return []
    res, cola = [], deque([raiz])
    while cola:
        actual = cola.popleft()
        res.append(actual.v)
        if actual.izq:
            cola.append(actual.izq)
        if actual.der:
            cola.append(actual.der)
    return res

raiz = Nodo(50, Nodo(30, Nodo(20), Nodo(40)), Nodo(70, Nodo(60), Nodo(80)))
print("Pre-Order :", pre_order(raiz))
print("Post-Order:", post_order(raiz))
print("Niveles   :", por_niveles(raiz))</textarea>
      </div>

      <h2>3. Árbol degenerado y la trampa de la recursión sin caso base</h2>
      <p>Si insertas claves ya ordenadas (<code>1, 2, 3, 4, 5...</code>) en un BST simple sin autobalanceo, cada nodo nuevo cae siempre a la derecha y el árbol degenera en una lista enlazada de altura <code>n</code>, haciendo que la búsqueda baje a <code>O(n)</code>. En bases de datos reales se usan árboles autobalanceados (AVL, Rojo-Negro o B-Trees) que mantienen altura <code>O(log n)</code>. Y al escribir recorridos recursivos, olvidar el caso base <code>if nodo is None: return ...</code> provoca un <code>RecursionError</code> inmediato.</p>

      <div class="code-playground" data-filename="error_recursion_sin_base.py" data-expected-error="RecursionError">
        <textarea class="code-editor" spellcheck="false">def contar_sin_base(n):
    return 1 + contar_sin_base(n - 1)

contar_sin_base(5)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: recursión sin caso base (<code>RecursionError</code>)</div>
        <p>Olvidar detener la recursión cuando <code>nodo is None</code> agota la pila de llamadas (~1000 marcos en Python 3.12) y lanza <code>RecursionError: maximum recursion depth exceeded</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: confundir altura de árbol vacío (0) con árbol de un nodo (1)</div>
        <p>Define siempre la convención de altura antes de programar: si un árbol vacío tiene altura <code>0</code> y una hoja tiene altura <code>1</code>, la fórmula es <code>1 + max(altura(n.izq), altura(n.der))</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 5</div>
        <p>Un BST indexado por monto de transacción permite consultar rangos (por ejemplo, todos los movimientos entre 5 000 y 20 000 CLP en orden ascendente) recorriendo únicamente la rama relevante con In-Order.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué recorrido sobre un BST devuelve siempre todos sus valores en orden ascendente?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Pre-Order visita primero la raíz antes que los valores menores de la izquierda."><input type="radio" name="m16l5q1" value="a" /> Pre-Order</label>
          <label class="quiz-option" data-feedback="¡Correcto! In-Order visita izquierda (menores), luego raíz y luego derecha (mayores)."><input type="radio" name="m16l5q1" value="b" /> In-Order</label>
          <label class="quiz-option" data-feedback="Incorrecto: Post-Order deja la raíz al final."><input type="radio" name="m16l5q1" value="c" /> Post-Order</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M15) Si un recorrido recursivo de árbol falla con <code>RecursionError</code>, ¿qué deberías comprobar primero al depurarlo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: pyproject.toml no controla casos base de funciones."><input type="radio" name="m16l5q2" value="a" /> El archivo <code>pyproject.toml</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: .gitignore no afecta la ejecución de Python."><input type="radio" name="m16l5q2" value="b" /> El archivo <code>.gitignore</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: verifica el caso base (nodo is None) y que cada llamada recursiva avance hacia un subárbol más pequeño."><input type="radio" name="m16l5q2" value="c" /> Que exista el caso base <code>if nodo is None:</code> y que la recursión descienda a los hijos.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Qué estructura auxiliar utiliza el recorrido por niveles (BFS) de un árbol?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Una cola FIFO garantiza visitar todos los nodos de un nivel antes de bajar al siguiente."><input type="radio" name="m16l5q3" value="a" /> Una cola FIFO.</label>
          <label class="quiz-option" data-feedback="Incorrecto: una pila LIFO realiza recorrido en profundidad (DFS), no por niveles."><input type="radio" name="m16l5q3" value="b" /> Una pila LIFO.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un conjunto no conserva el orden de niveles."><input type="radio" name="m16l5q3" value="c" /> Un conjunto desordenado.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Un BST mantiene la invariante <code>izq &lt; nodo &lt; der</code> para buscar e insertar en <code>O(log n)</code> promedio.</li>
          <li>In-Order devuelve un BST ordenado; Pre-Order y Post-Order sirven para clonar y evaluar subárboles.</li>
          <li>El recorrido por niveles usa una cola FIFO en tiempo <code>O(n)</code>.</li>
          <li>Insertar datos ya ordenados degenera un BST simple a altura <code>O(n)</code>.</li>
          <li>Toda función recursiva sobre árboles exige caso base <code>if nodo is None:</code> para evitar <code>RecursionError</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-leccion-5">Lección 6</a> generalizarás los árboles a grafos con ciclos usando BFS y DFS.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-12"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-13"></div>
`
  },
  {
    id: "m16-leccion-5",
    title: "Lección 6. Grafos (BFS y DFS)",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-4">Árboles (M16-L5)</a> y <a href="#m16-leccion-2">Pilas y colas (M16-L2)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Representar redes reales (rutas de buses, transferencias entre cuentas) con listas de adyacencia en diccionarios.</li>
            <li>Implementar BFS (búsqueda en anchura) para hallar el camino más corto en grafos no ponderados en <code>O(V + E)</code>.</li>
            <li>Implementar DFS (búsqueda en profundidad) para explorar componentes conexas e islas en cuadrículas sin ciclos infinitos.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 6: Grafos (BFS y DFS)</h1>

      <p>Piensa en la red de buses interurbanos del sur de Chile conectando Valdivia, Osorno, Puerto Montt, Temuco y Concepción, o en la red de transferencias entre clientes de una cooperativa bancaria. A diferencia de un árbol, aquí existen <strong>ciclos</strong> y múltiples caminos entre dos nodos. Esa estructura general es un <strong>grafo</strong> compuesto por vértices (<code>V</code>) y aristas (<code>E</code>). En esta lección implementarás los dos recorridos fundamentales: <strong>BFS</strong> y <strong>DFS</strong>.</p>

      <h2>1. Lista de adyacencia y BFS (camino más corto)</h2>
      <p><strong>Problema:</strong> encontrar la ruta con menor cantidad de transbordos entre dos ciudades. <strong>Idea:</strong> representamos el grafo como un diccionario <code>{nodo: [vecinos]}</code> (lista de adyacencia, espacio <code>O(V + E)</code>). <strong>BFS (Breadth-First Search)</strong> explora el grafo en ondas concéntricas usando una <strong>cola FIFO</strong> y un conjunto <code>visitados</code> (<code>O(1)</code>). Como visita primero todos los nodos a distancia 1, luego a distancia 2, etc., la primera vez que alcanza el destino garantiza el <strong>camino más corto en número de aristas</strong> en tiempo <code>O(V + E)</code>.</p>
      <table>
        <thead>
          <tr><th scope="col">Paso BFS</th><th scope="col">Cola <code>(nodo, dist)</code></th><th scope="col"><code>visitados</code></th></tr>
        </thead>
        <tbody>
          <tr><td>Inicio</td><td><code>[("Temuco", 0)]</code></td><td><code>{"Temuco"}</code></td></tr>
          <tr><td>Extrae Temuco</td><td><code>[("Valdivia", 1), ("Concepción", 1)]</code></td><td><code>{"Temuco", "Valdivia", "Concepción"}</code></td></tr>
          <tr><td>Extrae Valdivia</td><td><code>[("Concepción", 1), ("Osorno", 2)]</code></td><td><code>+ "Osorno"</code></td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En la red de buses de abajo, ¿cuántos saltos mínimos encuentra BFS desde <code>"Temuco"</code> hasta <code>"Puerto Montt"</code>?</p>
      </details>

      <div class="code-playground" data-filename="grafo_bfs_camino.py">
        <textarea class="code-editor" spellcheck="false">from collections import deque

rutas = {
    "Temuco": ["Valdivia", "Concepción"],
    "Valdivia": ["Temuco", "Osorno"],
    "Concepción": ["Temuco"],
    "Osorno": ["Valdivia", "Puerto Montt"],
    "Puerto Montt": ["Osorno"],
}

def distancia_minima_bfs(grafo, inicio, destino):
    # Invariante: cada nodo entra a la cola como máximo una vez, en su distancia mínima
    visitados = {inicio}
    cola = deque([(inicio, 0)])
    while cola:
        actual, dist = cola.popleft()
        if actual == destino:
            return dist
        for vecino in grafo.get(actual, []):
            if vecino not in visitados:
                visitados.add(vecino)
                cola.append((vecino, dist + 1))
    return -1

print("Temuco -> Puerto Montt:", distancia_minima_bfs(rutas, "Temuco", "Puerto Montt"))
print("Temuco -> Arica (sin ruta):", distancia_minima_bfs(rutas, "Temuco", "Arica"))</textarea>
      </div>

      <h3>Visualizador interactivo de grafos (BFS y DFS)</h3>
      <div id="m16-graph-viz" class="viz-card"></div>

      <h2>2. DFS (Búsqueda en Profundidad) y exploración de cuadrículas</h2>
      <p><strong>Problema:</strong> detectar ciclos, verificar si dos cuentas pertenecen a la misma red de transferencias o contar regiones conectadas (islas) en un mapa de cuadrícula. <strong>Idea:</strong> <strong>DFS (Depth-First Search)</strong> avanza tan profundo como puede por una rama antes de retroceder, usando recursión o una <strong>pila LIFO explícita</strong>. Su costo también es <code>O(V + E)</code>, y marcar cada nodo en <code>visitados</code> al descubrirlo evita quedar atrapado en ciclos.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Recorremos el grafo <code>rutas</code> con DFS iterativo usando una pila desde <code>"Temuco"</code>. ¿Cuántas ciudades alcanzables devuelve?</p>
      </details>

      <div class="code-playground" data-filename="grafo_dfs_iterativo.py">
        <textarea class="code-editor" spellcheck="false">rutas = {
    "Temuco": ["Valdivia", "Concepción"],
    "Valdivia": ["Temuco", "Osorno"],
    "Concepción": ["Temuco"],
    "Osorno": ["Valdivia"],
    "Chiloé": [],
}

def dfs_alcanzables(grafo, inicio):
    visitados = set()
    orden = []
    pila = [inicio]
    while pila:
        actual = pila.pop()
        if actual in visitados:
            continue
        visitados.add(actual)
        orden.append(actual)
        for vecino in reversed(grafo.get(actual, [])):
            if vecino not in visitados:
                pila.append(vecino)
    return orden

print("Orden DFS desde Temuco:", dfs_alcanzables(rutas, "Temuco"))</textarea>
      </div>

      <p>Modelar un problema como grafo empieza siempre eligiendo la representación adecuada. Una <strong>lista de adyacencia</strong> (por ejemplo, un diccionario que mapea cada nodo a la lista de sus vecinos) ocupa memoria proporcional a O(V + E), lo que resulta óptimo para grafos dispersos como redes de metro, rutas aéreas latinoamericanas o grafos de transferencias bancarias donde cada cuenta interactúa con una pequeña fracción del total. Una <strong>matriz de adyacencia</strong>, en cambio, ocupa O(V²) y permite consultar si existe una arista entre dos vértices en O(1), pero se vuelve inviable cuando el número de nodos crece a decenas de miles.</p>
<p>Una vez representado el grafo, la elección entre <strong>BFS</strong> (búsqueda en anchura) y <strong>DFS</strong> (búsqueda en profundidad) responde a preguntas distintas. BFS explora por capas concéntricas usando una cola FIFO, por lo que garantiza encontrar el camino con menor cantidad de saltos en grafos no ponderados. DFS explora cada rama hasta el fondo usando una pila o recursión, y sobresale al detectar ciclos, explorar componentes conexas y construir ordenamientos topológicos.</p>
<p>En ambos recorridos existe una regla innegociable: registrar los nodos en un conjunto <code>visitados</code> en el momento exacto en que se encolan o se visitan. Omitir esa marca convierte cualquier ciclo benigno (como dos cuentas que se transfieren mutuamente) en un bucle infinito o en una explosión exponencial de trabajo repetido.</p>
<h2>3. Trampas clásicas en grafos: ciclos y marcado tardío</h2>
      <p>En grafos no dirigidos o con ciclos, olvidar el conjunto <code>visitados</code> provoca un bucle infinito (o <code>RecursionError</code> en DFS recursivo). Además, en BFS debes marcar <code>visitados.add(vecino)</code> <strong>en el momento en que lo encolas</strong>, no cuando lo sacas de la cola: marcarlo tarde permite que el mismo nodo entre muchas veces a la cola degradando el rendimiento.</p>

      <div class="code-playground" data-filename="dfs_cuadricula_demo.py">
        <textarea class="code-editor" spellcheck="false">mapa = [
    [1, 1, 0, 0],
    [1, 0, 0, 1],
    [0, 0, 1, 1],
]

def contar_islas(grid):
    filas, cols = len(grid), len(grid[0]) if grid else 0
    vistos = set()
    islas = 0
    for f in range(filas):
        for c in range(cols):
            if grid[f][c] == 1 and (f, c) not in vistos:
                islas += 1
                pila = [(f, c)]
                vistos.add((f, c))
                while pila:
                    r, k = pila.pop()
                    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                        nr, nc = r + dr, k + dc
                        if 0 <= nr < filas and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in vistos:
                            vistos.add((nr, nc))
                            pila.append((nr, nc))
    return islas

print("Islas detectadas:", contar_islas(mapa))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar una lista <code>visitados = []</code> en vez de un <code>set</code></div>
        <p>Comprobar <code>vecino not in visitados</code> sobre una lista cuesta <code>O(V)</code> en cada arista, elevando BFS/DFS de <code>O(V + E)</code> a <code>O(V * E)</code>. Usa siempre un <code>set</code> para <code>visitados</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: esperar que BFS halle el camino más barato con pesos distintos</div>
        <p>BFS solo garantiza el camino mínimo cuando todas las aristas tienen el mismo peso (1 salto). Si las rutas tienen costos distintos en pesos o kilómetros, se necesita el algoritmo de Dijkstra con <code>heapq</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 6</div>
        <p>Modelar las transferencias entre clientes como un grafo dirigido permite usar BFS para detectar en cuántos saltos se conectan dos cuentas o hallar redes aisladas de movimientos con DFS.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Qué algoritmo garantiza encontrar el camino con menor número de saltos en un grafo no ponderado?</p>
          <label class="quiz-option" data-feedback="¡Correcto! BFS explora por niveles de distancia creciente usando una cola FIFO."><input type="radio" name="m16l6q1" value="a" /> BFS (Búsqueda en Anchura).</label>
          <label class="quiz-option" data-feedback="Incorrecto: DFS puede encontrar primero un camino largo antes que uno corto."><input type="radio" name="m16l6q1" value="b" /> DFS (Búsqueda en Profundidad).</label>
          <label class="quiz-option" data-feedback="Incorrecto: Insertion Sort ordena listas, no recorre grafos."><input type="radio" name="m16l6q1" value="c" /> Ordenamiento por inserción.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M15) ¿Qué tipo de dato anotado describe una lista de adyacencia de ciudades en Python 3.10+?</p>
          <label class="quiz-option" data-feedback="Incorrecto: list[str] solo guarda nombres sueltos sin vecinos."><input type="radio" name="m16l6q2" value="a" /> <code>list[str]</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: dict[str, list[str]] mapea cada ciudad a su lista de ciudades vecinas."><input type="radio" name="m16l6q2" value="b" /> <code>dict[str, list[str]]</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: un entero no representa una lista de vecinos."><input type="radio" name="m16l6q2" value="c" /> <code>dict[str, int]</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. En BFS, ¿en qué momento exacto debes añadir un vecino al conjunto <code>visitados</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: nunca marcarlo causa un bucle infinito en cualquier grafo con ciclo."><input type="radio" name="m16l6q3" value="a" /> Nunca, no hace falta.</label>
          <label class="quiz-option" data-feedback="Incorrecto: marcarlo al final del programa no impide revisitarlo durante el bucle."><input type="radio" name="m16l6q3" value="b" /> Después de que termine el bucle <code>while</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Marcarlo al encolarlo garantiza que cada vértice entre a la cola una única vez."><input type="radio" name="m16l6q3" value="c" /> Inmediatamente antes de encolarlo en la cola.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Un grafo se representa limpiamente con una lista de adyacencia <code>dict[nodo, list[vecino]]</code> en <code>O(V + E)</code>.</li>
          <li>BFS usa cola FIFO y halla el camino mínimo en grafos no ponderados en <code>O(V + E)</code>.</li>
          <li>DFS usa pila o recursión y es ideal para componentes conexas, detección de ciclos e islas en cuadrículas.</li>
          <li>Usa siempre un <code>set</code> para <code>visitados</code> y marca cada vecino al encolarlo en BFS.</li>
          <li>Si un grafo tiene pesos distintos por arista, BFS ya no garantiza el camino de menor costo.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-l7">Lección 7</a> dominarás programación dinámica (memoización y tabulación), dos punteros y ventana deslizante.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-14"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-15"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-16"></div>
`
  },
  {
    id: "m16-l7",
    title: "Lección 7. Recursión, programación dinámica y patrones",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-leccion-1">Big-O (M16-L1)</a> y <a href="#m12-leccion-5">Recursión (M12-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Reducir algoritmos exponenciales <code>O(2^n)</code> a lineales <code>O(n)</code> mediante memoización manual y tabulación (Programación Dinámica).</li>
            <li>Visualizar y llenar tablas de Programación Dinámica paso a paso (escalones y subarreglo máximo).</li>
            <li>Aplicar los patrones de <strong>Dos Punteros</strong> y <strong>Ventana Deslizante</strong> para eliminar bucles anidados <code>O(n²)</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 7: Recursión, programación dinámica y patrones</h1>

      <p>Muchos problemas que a primera vista parecen exigir fuerza bruta <code>O(2^n)</code> o <code>O(n²)</code> —como calcular formas de subir una escalera, hallar la mejor racha de ventas en una semana o detectar pares que suman un monto exacto— esconden una estructura repetitiva. En esta lección aprenderás las tres herramientas más poderosas para bajar esa complejidad a <code>O(n)</code>: <strong>Programación Dinámica (DP)</strong>, <strong>Dos Punteros</strong> y <strong>Ventana Deslizante</strong>.</p>

      <p>Dominar la transición desde una recurrencia recursiva hacia una solución con memoización o tabulación marca la diferencia entre soluciones que colapsan con treinta elementos y algoritmos capaces de procesar decenas de miles de estados en milisegundos. A lo largo de esta lección compararás siempre el conteo exacto de llamadas antes y después de memorizar.</p>
<h2>1. Programación Dinámica: memoización manual frente a fuerza bruta</h2>
      <p><strong>Problema:</strong> calcular Fibonacci o formas de subir <code>n</code> peldaños dando saltos de 1 o 2. <strong>Idea:</strong> la recursión ingenua recalcula los mismos subproblemas miles de veces en tiempo exponencial <code>O(2^n)</code>. Con <strong>memoización manual</strong> guardas cada resultado en un diccionario <code>memo</code> (<code>O(n)</code> llamadas totales). Con <strong>tabulación</strong> (de abajo hacia arriba) llenas una tabla <code>dp</code> iterativamente sin riesgo de <code>RecursionError</code>.</p>
      <table>
        <thead>
          <tr><th scope="col">Peldaño <code>i</code></th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th></tr>
        </thead>
        <tbody>
          <tr><td><code>dp[i] = dp[i-1] + dp[i-2]</code></td><td>1</td><td>1</td><td>2</td><td>3</td><td>5</td><td>8</td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Comparamos el número exacto de llamadas para <code>n = 20</code> entre Fibonacci ingenuo y Fibonacci con diccionario <code>memo</code>. ¿Cuántas llamadas ahorra la memoización?</p>
      </details>

      <div class="code-playground" data-filename="dp_fib_conteo.py">
        <textarea class="code-editor" spellcheck="false">llamadas_ingenuo = 0
def fib_ingenuo(n):
    global llamadas_ingenuo
    llamadas_ingenuo += 1
    if n <= 1:
        return n
    return fib_ingenuo(n - 1) + fib_ingenuo(n - 2)

llamadas_memo = 0
def fib_memo(n, memo=None):
    global llamadas_memo
    llamadas_memo += 1
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]

r1 = fib_ingenuo(20)
r2 = fib_memo(20)
print(f"Ingenuo(20)={r1} en {llamadas_ingenuo} llamadas")
print(f"Memo(20)   ={r2} en {llamadas_memo} llamadas")</textarea>
      </div>

      <h2>2. Patrón Dos Punteros y Ventana Deslizante (<code>O(n)</code>)</h2>
      <p><strong>Dos Punteros (<em>Two Pointers</em>):</strong> sobre una secuencia ordenada, colocas un puntero al inicio (<code>izq = 0</code>) y otro al final (<code>der = len(xs) - 1</code>). Si la suma actual es menor que el objetivo avanzas <code>izq += 1</code>; si es mayor retrocedes <code>der -= 1</code>. Cada paso descarta toda una fila de combinaciones en <code>O(n)</code> total y espacio <code>O(1)</code>.</p>
      <p><strong>Ventana Deslizante (<em>Sliding Window</em>):</strong> para calcular la suma máxima de <code>k</code> días consecutivos de ventas, en vez de volver a sumar <code>k</code> elementos en cada posición (<code>O(n * k)</code>), mantienes la suma actual de la ventana y en cada paso sumas el elemento que entra y restas el que sale en <code>O(1)</code> por paso (<code>O(n)</code> total).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Con ventas diarias <code>[4, 2, 7, 1, 9, 3]</code> y ventana <code>k = 3</code>, ¿cuál es la suma máxima de 3 días consecutivos?</p>
      </details>

      <div class="code-playground" data-filename="ventana_y_punteros.py">
        <textarea class="code-editor" spellcheck="false">def max_ventana(ventas, k):
    # Invariante: suma_actual siempre equivale a sum(ventas[i - k + 1 : i + 1])
    if k <= 0 or k > len(ventas):
        return 0
    suma_actual = sum(ventas[:k])
    mejor = suma_actual
    for i in range(k, len(ventas)):
        suma_actual += ventas[i] - ventas[i - k]
        if suma_actual > mejor:
            mejor = suma_actual
    return mejor

def par_ordenado(nums, objetivo):
    izq, der = 0, len(nums) - 1
    while izq < der:
        s = nums[izq] + nums[der]
        if s == objetivo:
            return (izq, der)
        elif s < objetivo:
            izq += 1
        else:
            der -= 1
    return None

print("Mejor racha 3 días:", max_ventana([4, 2, 7, 1, 9, 3], 3))
print("Par que suma 14:", par_ordenado([2, 4, 6, 8, 11], 14))</textarea>
      </div>

      <p>Para reconocer cuándo un problema admite <strong>programación dinámica</strong> (DP), busca dos propiedades estructurales: <strong>subestructura óptima</strong> (la solución óptima del problema completo se construye combinando soluciones óptimas de subproblemas más pequeños) y <strong>subproblemas superpuestos</strong> (una recursión ingenua recalcula una y otra vez exactamente los mismos estados). Cuando solo existe la primera propiedad, como en Merge Sort, basta dividir y conquistar; cuando aparecen ambas, guardar resultados intermedios transforma un árbol exponencial O(2ⁿ) en un cálculo polinomial O(n) o O(n·W).</p>
<p>Existen dos caminos equivalentes para implementar DP y conviene dominar ambos. El enfoque <strong>top-down con memoización</strong> conserva la claridad natural de la recurrencia recursiva y almacena cada estado ya resuelto en un diccionario explícito <code>memo</code>, evitando repetir ramas. El enfoque <strong>bottom-up con tabulación</strong> llena una tabla iterativamente desde los casos base hasta el objetivo, elimina por completo el riesgo de <code>RecursionError</code> en entradas grandes y muchas veces permite reducir el consumo de memoria a dos o tres variables locales.</p>
<p>Por último, los patrones de <strong>dos punteros</strong> y <strong>ventana deslizante</strong> atacan un patrón distinto: recorrer secuencias contiguas sin anidar dos bucles sobre los mismos índices. Cada puntero avanza a lo sumo <em>n</em> veces en toda la ejecución, convirtiendo búsquedas cuadráticas de subarreglos o pares en recorridos limpios de tiempo lineal O(n).</p>
<h2>3. Tabulación DP iterativa y algoritmo de Kadane</h2>
      <p>La tabulación iterativa construye la tabla <code>dp</code> desde el caso base hacia arriba con un simple bucle <code>for</code>, evitando la sobrecarga de llamadas recursivas. Un ejemplo famoso es el <strong>algoritmo de Kadane</strong> para la ganancia máxima de un subarreglo contiguo: en cada posición decides en <code>O(1)</code> si te conviene extender la racha anterior (<code>actual + x</code>) o empezar una racha nueva desde <code>x</code>.</p>

      <div class="code-playground" data-filename="dp_tabulacion_kadane.py">
        <textarea class="code-editor" spellcheck="false">def escalones_dp(n):
    if n <= 1:
        return 1
    dp = [0] * (n + 1)
    dp[0], dp[1] = 1, 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print("Escalones n=10:", escalones_dp(10))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar un diccionario mutable <code>memo={}</code> como argumento por defecto</div>
        <p>Como aprendiste en M7, escribir <code>def f(n, memo={}):</code> comparte el mismo diccionario entre llamadas independientes. Usa siempre <code>memo=None</code> e inicializa <code>if memo is None: memo = {}</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar Dos Punteros sobre una lista desordenada</div>
        <p>La lógica de avanzar <code>izq</code> cuando la suma es chica y retroceder <code>der</code> cuando es grande solo es válida si la secuencia está ordenada. Si no está ordenada y necesitas conservar los índices originales, usa el patrón de complemento en tabla hash (<code>dict</code>).</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 7</div>
        <p>Con Ventana Deslizante calculamos en <code>O(n)</code> el periodo de <code>k</code> días con mayor volumen de retiros para alertas de fraude sin recalcular sumas repetidas.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué condición necesita un problema para beneficiarse de Programación Dinámica?</p>
          <label class="quiz-option" data-feedback="Incorrecto: los números pueden ser positivos, negativos o incluso cadenas."><input type="radio" name="m16l7q1" value="a" /> Que todos los datos sean cadenas de texto.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Subproblemas que se repiten (superposición) y solución óptima construible a partir de subproblemas óptimos."><input type="radio" name="m16l7q1" value="b" /> Subproblemas superpuestos y subestructura óptima.</label>
          <label class="quiz-option" data-feedback="Incorrecto: muchos problemas de DP se resuelven sobre secuencias no ordenadas."><input type="radio" name="m16l7q1" value="c" /> Que la entrada sea un árbol binario completo.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M15) Si quieres verificar que tu función memoizada hace menos de 50 llamadas para <code>n = 20</code>, ¿qué herramienta del Módulo 15 puedes usar?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: un contador de llamadas o sys.settrace permite verificar determinísticamente la complejidad sin medir segundos."><input type="radio" name="m16l7q2" value="a" /> Un contador de llamadas o <code>sys.settrace</code> dentro de una prueba con <code>assert</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: git init inicializa repositorios, no cuenta llamadas."><input type="radio" name="m16l7q2" value="b" /> Ejecutar <code>git init</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: tomllib lee archivos de configuración."><input type="radio" name="m16l7q2" value="c" /> Leer <code>pyproject.toml</code> con <code>tomllib</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Cuál es el costo temporal de Ventana Deslizante para hallar la suma máxima de <code>k</code> elementos consecutivos en una lista de tamaño <code>n</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: O(n * k) es el costo de recalcular sum(ventas[i:i+k]) desde cero en cada paso."><input type="radio" name="m16l7q3" value="a" /> <code>O(n * k)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: O(2^n) corresponde a recursión exponencial sin memoización."><input type="radio" name="m16l7q3" value="b" /> <code>O(2^n)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Cada elemento entra y sale de la ventana una sola vez: O(n) total."><input type="radio" name="m16l7q3" value="c" /> <code>O(n)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>La memoización manual con diccionario reduce recursiones <code>O(2^n)</code> a <code>O(n)</code>.</li>
          <li>La tabulación DP iterativa llena una tabla de abajo hacia arriba sin riesgo de <code>RecursionError</code>.</li>
          <li>Dos Punteros resuelve búsquedas de pares en secuencias ordenadas en <code>O(n)</code> y espacio <code>O(1)</code>.</li>
          <li>Ventana Deslizante evita recalcular sumas de subarreglos consecutivos bajando de <code>O(n * k)</code> a <code>O(n)</code>.</li>
          <li>Inicializa siempre <code>memo=None</code> en funciones recursivas para evitar estados compartidos.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m16-leccion-6">Lección 8</a> pondrás a prueba todos estos patrones en el banco de entrevistas graduado.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-20"></div>
      <div class="exercise-mount" data-exercise-id="ej-m16-7-2"></div>
`
  },
  {
    id: "m16-leccion-6",
    title: "Lección 8. Técnicas de resolución y entrevistas",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m16-l3">Tablas hash (M16-L3)</a> y <a href="#m16-l7">DP y patrones (M16-L7)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Reconocer qué patrón estudiado en M16 (tabla hash, dos punteros, ventana deslizante, BFS/DFS o DP) corresponde a cada enunciado.</li>
            <li>Aplicar el protocolo de 4 pasos de entrevista técnica: aclarar bordes, fuerza bruta, optimizar con patrón y trazar a mano.</li>
            <li>Resolver problemas clásicos graduados en complejidad óptima <code>O(n)</code> sin fuerza bruta <code>O(n²)</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Lección 8: Técnicas de resolución y entrevistas</h1>

      <p>En una entrevista técnica real nadie espera que hayas memorizado 500 soluciones de memoria: lo que evalúan es tu capacidad para <strong>reconocer la estructura del problema</strong>, comunicar tus decisiones con claridad y bajar una solución inicial <code>O(n²)</code> a una solución limpia <code>O(n)</code> o <code>O(n log n)</code> usando los patrones que ya construiste en las lecciones 1 a 7. Esta lección reúne el mapa completo de patrones del módulo y un banco graduado de práctica.</p>

      <h2>1. Mapa de reconocimiento: problema → patrón → lección</h2>
      <p>Antes de escribir una sola línea de código, identifica la pista clave del enunciado en esta tabla (todos los patrones fueron enseñados y practicados en las lecciones anteriores):</p>
      <table>
        <thead>
          <tr><th scope="col">Tipo de problema</th><th scope="col">Patrón recomendado</th><th scope="col">Complejidad</th><th scope="col">Lección de origen</th></tr>
        </thead>
        <tbody>
          <tr><td>Buscar par que sume un objetivo (lista sin ordenar)</td><td>Complemento en tabla hash (<code>dict</code>)</td><td><code>O(n)</code></td><td><a href="#m16-l3">Lección 3 (Tablas hash)</a></td></tr>
          <tr><td>Comparar frecuencias / anagramas</td><td>Tabla de frecuencias (<code>Counter</code> / <code>dict</code>)</td><td><code>O(n)</code></td><td><a href="#m16-l3">Lección 3 (Tablas hash)</a></td></tr>
          <tr><td>Paréntesis o etiquetas anidadas</td><td>Pila LIFO</td><td><code>O(n)</code></td><td><a href="#m16-leccion-2">Lección 2 (Lineales)</a></td></tr>
          <tr><td>Buscar en secuencia ordenada</td><td>Búsqueda binaria</td><td><code>O(log n)</code></td><td><a href="#m16-leccion-3">Lección 4 (Búsqueda)</a></td></tr>
          <tr><td>Camino más corto en red o cuadrícula</td><td>BFS con cola FIFO</td><td><code>O(V + E)</code></td><td><a href="#m16-leccion-5">Lección 6 (Grafos)</a></td></tr>
          <tr><td>Subarreglo contiguo máximo (Kadane) / escalones</td><td>Programación Dinámica iterativa</td><td><code>O(n)</code></td><td><a href="#m16-l7">Lección 7 (DP y patrones)</a></td></tr>
        </tbody>
      </table>

      <h2>2. Protocolo de 4 pasos aplicado a «Suma de dos montos»</h2>
      <p><strong>Paso 1 (Aclarar bordes):</strong> ¿puede la lista estar vacía?, ¿hay números negativos?, ¿puede usarse el mismo índice dos veces? <strong>Paso 2 (Fuerza bruta):</strong> dos bucles anidados revisan todos los pares en <code>O(n²)</code>. <strong>Paso 3 (Optimizar con patrón):</strong> mientras recorres la lista, guardas en un diccionario <code>vistos[valor] = indice</code> y preguntas en <code>O(1)</code> si <code>objetivo - valor</code> ya fue visto antes. <strong>Paso 4 (Trazar a mano y validar):</strong> compruebas el caso normal, duplicados (<code>[5, 5]</code> con objetivo <code>10</code>) y ausencia de solución.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Buscamos dos facturas que sumen <code>15000</code> en <code>[4000, 11000, 8000, 7000]</code> usando el diccionario <code>vistos</code>. ¿Qué par de índices devuelve y cuántas iteraciones realiza?</p>
      </details>

      <div class="code-playground" data-filename="patron_two_sum.py">
        <textarea class="code-editor" spellcheck="false">def dos_facturas(montos, objetivo):
    # Invariante: vistos contiene todos los montos anteriores con su índice
    vistos = {}
    pasos = 0
    for i, monto in enumerate(montos):
        pasos += 1
        falta = objetivo - monto
        if falta in vistos:
            return [vistos[falta], i], pasos
        vistos[monto] = i
    return None, pasos

print("Resultado y pasos:", dos_facturas([4000, 11000, 8000, 7000], 15000))
print("Con duplicados [5, 5]:", dos_facturas([5, 5], 10))</textarea>
      </div>

      <p>En una entrevista técnica real —o en una sesión de diseño con tu equipo— casi nunca se premia a quien empieza a escribir código en el primer minuto. El proceso más confiable sigue cinco pasos cortos y visibles: primero, clarifica entradas, tipos, rangos y casos borde (¿la lista puede venir vacía?, ¿hay números negativos o duplicados?); segundo, formula una solución de fuerza bruta y di su complejidad en voz alta para establecer una línea base segura; tercero, identifica el cuello de botella exacto de esa fuerza bruta (por ejemplo, una búsqueda lineal repetida dentro de un bucle); cuarto, elige la estructura o patrón que elimina ese cuello de botella (hash, heap, dos punteros, BFS o DP); y quinto, recorre tu código línea por línea con un caso pequeño y un caso extremo antes de declararlo listo.</p>
<p>Mantener una tabla mental de correspondencia entre pistas del enunciado y patrones algorítmicos reduce enormemente la ansiedad frente a problemas nuevos. Si el enunciado menciona arreglos ordenados o minimizar una respuesta monótona, piensa en búsqueda binaria; si pide los <em>k</em> elementos mayores o menores en un flujo continuo, piensa en un heap; si pregunta por el camino más corto en pasos sobre una grilla o red, piensa en BFS; y si habla de contar formas o maximizar un beneficio con decisiones secuenciales, plantea primero el estado y la transición de programación dinámica.</p>
<h2>3. Comparación práctica: anagramas y racha máxima (Kadane)</h2>
      <p>Otro ejemplo clásico es comprobar si dos palabras son anagramas: ordenar ambas cadenas funciona en <code>O(n log n)</code>, pero contar frecuencias con un diccionario o <code>Counter</code> lo resuelve en <code>O(n)</code>. Y para el subarreglo contiguo de suma máxima (por ejemplo, la mejor racha de balance diario en un negocio con días de ganancia y días de pérdida), Kadane recorre la serie una única vez en <code>O(n)</code> y espacio <code>O(1)</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En <code>balances = [-2, 1, -3, 4, -1, 2, 1, -5, 4]</code>, ¿cuál es la suma del mejor subarreglo contiguo calculada por Kadane?</p>
      </details>

      <div class="code-playground" data-filename="patron_kadane_anagrama.py">
        <textarea class="code-editor" spellcheck="false">from collections import Counter

def son_anagramas(a, b):
    return Counter(a.lower()) == Counter(b.lower())

def mejor_racha_kadane(nums):
    if not nums:
        return 0
    actual = mejor = nums[0]
    for x in nums[1:]:
        actual = max(x, actual + x)
        mejor = max(mejor, actual)
    return mejor

print("¿Roma y Amor?:", son_anagramas("Roma", "Amor"))
print("Mejor racha Kadane:", mejor_racha_kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))</textarea>
      </div>

      <div class="code-playground" data-filename="kadane_todos_negativos.py">
        <textarea class="code-editor" spellcheck="false">def mejor_racha_kadane(nums):
    if not nums:
        return 0
    actual = mejor = nums[0]
    for x in nums[1:]:
        actual = max(x, actual + x)
        mejor = max(mejor, actual)
    return mejor

# Caso borde crítico: todos negativos debe devolver -2, no 0
print("Todos negativos:", mejor_racha_kadane([-8, -2, -5, -3]))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: inicializar <code>mejor = 0</code> en Kadane</div>
        <p>Si todos los números son negativos (<code>[-8, -2, -5]</code>) e inicializas <code>mejor = 0</code>, devolverás <code>0</code> por error en lugar de <code>-2</code>. Inicializa siempre <code>actual = mejor = nums[0]</code> tras comprobar lista vacía.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: saltar directo a programar sin probar bordes a mano</div>
        <p>Lista vacía, un solo elemento, todos negativos, duplicados y objetivo inexistente son los cinco bordes que deciden si una solución de entrevista es sólida. Enúncialos en voz alta antes de escribir código.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 8</div>
        <p>Con todos los patrones integrados —tabla hash, Merge Sort, búsqueda binaria y análisis de rachas—, Mini Banco está listo para cerrar su versión v4 en el proyecto integrador.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. Tienes una lista desordenada de 50 000 precios y debes hallar dos índices cuya suma sea <code>objetivo</code> en <code>O(n)</code>. ¿Qué patrón aplicas?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Guardar cada valor visto en un dict permite buscar el complemento (objetivo - x) en O(1) promedio."><input type="radio" name="m16l8q1" value="a" /> Complemento en tabla hash (<code>dict</code>).</label>
          <label class="quiz-option" data-feedback="Incorrecto: dos bucles anidados cuestan O(n²)."><input type="radio" name="m16l8q1" value="b" /> Dos bucles <code>for</code> anidados.</label>
          <label class="quiz-option" data-feedback="Incorrecto: BFS recorre grafos, no busca complementos en listas."><input type="radio" name="m16l8q1" value="c" /> Recorrido BFS.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M15) Antes de entregar tu solución de entrevista, ¿qué buena práctica de pruebas del Módulo 15 te ayuda a cazar bugs en bordes?</p>
          <label class="quiz-option" data-feedback="Incorrecto: omitir casos vacíos es justo donde fallan muchas soluciones."><input type="radio" name="m16l8q2" value="a" /> Probar únicamente el ejemplo feliz del enunciado.</label>
          <label class="quiz-option" data-feedback="Incorrecto: eliminar las anotaciones no prueba la lógica."><input type="radio" name="m16l8q2" value="b" /> Borrar todos los <em><span lang="en">type hints</span></em>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M15: parametrizar casos típicos y bordes (vacío, un elemento, duplicados, negativos) detecta fallos al instante."><input type="radio" name="m16l8q2" value="c" /> Ejecutar casos parametrizados cubriendo vacío, un elemento, duplicados y negativos.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Por qué <code>mejor_racha_kadane([-5, -1, -3])</code> debe inicializarse con <code>nums[0]</code> en vez de <code>0</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: 0 es un entero perfectamente válido, el problema es de lógica matemática."><input type="radio" name="m16l8q3" value="a" /> Porque Python no permite asignar <code>0</code> a dos variables.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Si todos los elementos son negativos, inicializar en 0 ocultaría la respuesta real (-1)."><input type="radio" name="m16l8q3" value="b" /> Porque cuando todos los valores son negativos, la mejor suma no vacía es negativa (<code>-1</code>), no <code>0</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Kadane siempre corre en O(n) independientemente de la inicialización."><input type="radio" name="m16l8q3" value="c" /> Porque inicializar en <code>0</code> lo vuelve <code>O(n²)</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Identifica primero el patrón del problema usando la tabla de señales antes de programar.</li>
          <li>Sigue el protocolo de 4 pasos: bordes → fuerza bruta → optimización con patrón → traza a mano.</li>
          <li>Tabla hash resuelve Two Sum y anagramas en <code>O(n)</code>.</li>
          <li>Kadane encuentra el subarreglo máximo en <code>O(n)</code> y espacio <code>O(1)</code> inicializando con <code>nums[0]</code>.</li>
          <li>Verifica siempre los 5 bordes clásicos: vacío, 1 elemento, duplicados, negativos y sin solución.</li>
        </ul>
        <p><strong>Qué sigue:</strong> repasa la tabla completa de complejidades en el <a href="#m16-resumen">Resumen del Módulo 16</a> y construye <a href="#m16-proyecto-minibanco-v4">Mini Banco v4</a>.</p>
      </div>

      <h2>Práctica graduada (Banco de entrevistas)</h2>
      <div class="exercise-mount" data-exercise-id="ej-e16-17"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-18"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-19"></div>
`
  },
  {
    id: "m16-resumen",
    title: "Resumen del Módulo 16",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 16: Algoritmos y Estructuras de Datos</h1>

      <h2>Tabla maestra de complejidades Big-O</h2>
      <p>Con este módulo adquiriste el criterio fundamental para elegir estructuras de datos y algoritmos que escalen sin colapsar cuando tus datos crecen de decenas a millones de registros. Conserva esta tabla como referencia rápida:</p>
      <table>
        <thead>
          <tr><th scope="col">Estructura / Algoritmo</th><th scope="col">Búsqueda / Acceso</th><th scope="col">Inserción / Extracción</th><th scope="col">Espacio extra</th></tr>
        </thead>
        <tbody>
          <tr><td>Lista Python (<code>list</code>)</td><td>Índice <code>O(1)</code> / Valor <code>O(n)</code></td><td>Final <code>O(1)</code> / Inicio <code>O(n)</code></td><td><code>O(n)</code></td></tr>
          <tr><td>Pila (LIFO) / Cola enlazada (FIFO)</td><td>Extremo <code>O(1)</code></td><td><code>O(1)</code></td><td><code>O(n)</code></td></tr>
          <tr><td>Lista enlazada simple</td><td><code>O(n)</code></td><td>Inicio <code>O(1)</code> / Medio <code>O(n)</code></td><td><code>O(n)</code></td></tr>
          <tr><td>Tabla hash (<code>dict</code> / <code>set</code>)</td><td><code>O(1)</code> prom. / <code>O(n)</code> peor</td><td><code>O(1)</code> prom.</td><td><code>O(n)</code></td></tr>
          <tr><td>Montículo binario (<code>heapq</code>)</td><td>Mínimo <code>O(1)</code></td><td><code>O(log n)</code></td><td><code>O(n)</code></td></tr>
          <tr><td>Búsqueda binaria</td><td><code>O(log n)</code></td><td>— (requiere ordenada)</td><td><code>O(1)</code></td></tr>
          <tr><td>Inserción / Merge Sort</td><td>—</td><td><code>O(n²)</code> / <code>O(n log n)</code></td><td><code>O(1)</code> / <code>O(n)</code></td></tr>
          <tr><td>BST equilibrado / degenerado</td><td><code>O(log n)</code> / <code>O(n)</code></td><td><code>O(log n)</code> / <code>O(n)</code></td><td><code>O(n)</code></td></tr>
          <tr><td>BFS / DFS en grafos</td><td><code>O(V + E)</code></td><td>—</td><td><code>O(V)</code></td></tr>
          <tr><td>DP (memoización / tabulación)</td><td><code>O(n)</code> típica</td><td>—</td><td><code>O(n)</code> o <code>O(1)</code></td></tr>
        </tbody>
      </table>

      <h2>Criterios rápidos para elegir estructura en producción</h2>
<p>Cuando te enfrentes a un problema nuevo fuera del libro, empieza midiendo qué operación ocurre con mayor frecuencia: si predominan búsquedas exactas por clave o detección de duplicados, una tabla hash (<code>dict</code> o <code>set</code>) ofrece O(1) promedio; si necesitas orden dinámico o consultas por rango, un BST o una lista ordenada con búsqueda binaria mantiene O(log n); si atiendes tareas por orden de llegada o prioridad, una cola enlazada o un heap evita desplazamientos costosos; y si modelas relaciones arbitrarias entre entidades, un grafo con listas de adyacencia abre la puerta a BFS y DFS.</p>
<p>Recuerda también verificar siempre dos aspectos que suelen pasarse por alto: la estabilidad de la memoria auxiliar y el comportamiento en el peor caso. Un algoritmo con buen promedio pero peor caso cuadrático puede ser vulnerable a entradas adversarias o picos de tráfico en horarios punta.</p>
<h2>Siguiente paso</h2>
      <p>Aplica tablas hash, Merge Sort y búsqueda binaria directamente sobre Mini Banco en <a href="#m16-proyecto-minibanco-v4">Mini Banco v4</a> antes de pasar al <a href="#m17-leccion-1">Módulo 17: Expresiones Regulares y Procesamiento de Texto</a>.</p>

      <h2>Insignias del Módulo 16</h2>
      <div id="m16-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m16-b1"><div class="mod-badge-title">📈 Analista de Big-O</div><div class="mod-badge-desc">Lección 1 o E16.1–E16.2.</div></div>
        <div class="mod-badge" data-badge-id="m16-b2"><div class="mod-badge-title">🧱 Estructurado</div><div class="mod-badge-desc">Lección 2 o E16.3.</div></div>
        <div class="mod-badge" data-badge-id="m16-b3"><div class="mod-badge-title">📊 Ordenador</div><div class="mod-badge-desc">Lección 3 o E16.7.</div></div>
        <div class="mod-badge" data-badge-id="m16-b4"><div class="mod-badge-title">🌳 Jardinero</div><div class="mod-badge-desc">Lección 4 o E16.11.</div></div>
        <div class="mod-badge" data-badge-id="m16-b5"><div class="mod-badge-title">🕸️ Navegante de grafos</div><div class="mod-badge-desc">Lección 5 o E16.14.</div></div>
        <div class="mod-badge" data-badge-id="m16-b6"><div class="mod-badge-title">💼 Listo para entrevistas</div><div class="mod-badge-desc">Lección 6 o E16.17.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m16-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m16-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 16 (10 preguntas)</h2>
      <div id="mod16-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">1. ¿Cuál es la complejidad de buscar <code>x in mi_set</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q1" value="a" /> O(n)</label><label class="quiz-option"><input type="radio" name="m16q1" value="b" /> O(n²)</label><label class="quiz-option"><input type="radio" name="m16q1" value="c" /> O(1) promedio</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">2. ¿Qué estructura sigue el orden LIFO?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q2" value="a" /> Cola</label><label class="quiz-option"><input type="radio" name="m16q2" value="b" /> Pila</label><label class="quiz-option"><input type="radio" name="m16q2" value="c" /> Grafo</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">3. ¿Por qué usar <code>deque.popleft()</code> en lugar de <code>list.pop(0)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q3" value="a" /> Porque <code>deque.popleft()</code> es O(1) y <code>list.pop(0)</code> es O(n).</label><label class="quiz-option"><input type="radio" name="m16q3" value="b" /> Porque <code>list</code> no tiene <code>pop</code>.</label><label class="quiz-option"><input type="radio" name="m16q3" value="c" /> Solo por estética.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">4. ¿Qué requisito previo exige la búsqueda binaria?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q4" value="a" /> Que no haya ceros.</label><label class="quiz-option"><input type="radio" name="m16q4" value="b" /> Que sea un conjunto.</label><label class="quiz-option"><input type="radio" name="m16q4" value="c" /> Que la lista esté ordenada.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">5. ¿Qué algoritmo de ordenamiento usa Python internamente en <code>sorted()</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q5" value="a" /> Bubble Sort</label><label class="quiz-option"><input type="radio" name="m16q5" value="b" /> Timsort</label><label class="quiz-option"><input type="radio" name="m16q5" value="c" /> Bogosort</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">6. ¿Qué recorrido de un BST devuelve los elementos en orden ascendente?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q6" value="a" /> Inorden</label><label class="quiz-option"><input type="radio" name="m16q6" value="b" /> Preorden</label><label class="quiz-option"><input type="radio" name="m16q6" value="c" /> Postorden</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">7. ¿Qué estructura auxiliar usa BFS en grafos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q7" value="a" /> Heap máximo</label><label class="quiz-option"><input type="radio" name="m16q7" value="b" /> Árbol</label><label class="quiz-option"><input type="radio" name="m16q7" value="c" /> Cola (FIFO)</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">8. ¿Qué algoritmo encuentra el camino más corto en un grafo con pesos positivos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q8" value="a" /> DFS</label><label class="quiz-option"><input type="radio" name="m16q8" value="b" /> Dijkstra</label><label class="quiz-option"><input type="radio" name="m16q8" value="c" /> Insertion Sort</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">9. ¿Qué técnica evita recalcular subproblemas repetidos en programación dinámica?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q9" value="a" /> Memoización</label><label class="quiz-option"><input type="radio" name="m16q9" value="b" /> Fuerza bruta</label><label class="quiz-option"><input type="radio" name="m16q9" value="c" /> Búsqueda lineal</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">10. ¿Cuál es la complejidad de Merge Sort en el peor caso?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m16q10" value="a" /> O(n²)</label><label class="quiz-option"><input type="radio" name="m16q10" value="b" /> O(n)</label><label class="quiz-option"><input type="radio" name="m16q10" value="c" /> O(n log n)</label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
`
  },
  {
    id: "m16-proyecto-minibanco-v4",
    title: "Proyecto Mini Banco v4",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m15-proyecto-minibanco-v3">Mini Banco v3 (M15)</a> y <a href="#m16-resumen">Módulo 16 completo</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar Mini Banco v4 podrás:</strong>
          <ul>
            <li>Indexar cuentas de <code>MiniBanco</code> con una tabla hash propia con encadenamiento (<code>IndiceHashCuentas</code>) en <code>O(1)</code> promedio.</li>
            <li>Ordenar historiales de transacciones por monto o fecha con Merge Sort estable escrito a mano (<code>O(n log n)</code>).</li>
            <li>Buscar montos exactos en historiales ordenados mediante búsqueda binaria <code>O(log n)</code> verificada por contador de comparaciones.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 16 · Proyecto Mini Banco v4</h1>

      <p>Partiendo de la base tipada y probada de <a href="#m15-proyecto-minibanco-v3">Mini Banco v3 (M15)</a>, en <strong>Mini Banco v4</strong> (<code>docs/MINIBANCO.md</code>) preparamos al banco para atender miles de cuentas y transacciones sin degradar su rendimiento. Conservando intactos todos los nombres públicos anteriores (<code>CuentaBancaria</code>, <code>Transaccion</code>, <code>MiniBanco</code>), construirás un índice hash con encadenamiento, un ordenamiento Merge Sort estable propio y una búsqueda binaria verificada determinísticamente por contador de operaciones.</p>

      <h2>1. Etapa 1 (Guiada): Índice hash con encadenamiento (<code>IndiceHashCuentas</code>)</h2>
      <p>En esta primera etapa implementas <code>IndiceHashCuentas(capacidad=16)</code> con manejo de colisiones por encadenamiento (<code>guardar(titular, cuenta)</code>, <code>obtener(titular)</code> y <code>__len__</code>) para localizar cualquier <code>CuentaBancaria</code> en <code>O(1)</code> promedio sin usar un diccionario global oculto.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground demostrativo guardamos 3 cuentas en 4 cubetas y consultamos una existente y una inexistente. ¿Qué excepción lanza la inexistente?</p>
      </details>

      <div class="code-playground" data-filename="mb4_etapa1_demo.py">
        <textarea class="code-editor" spellcheck="false">cubetas = [[] for _ in range(4)]
def idx(clave):
    return sum(ord(c) for c in clave) % 4

for nombre, saldo in [("Camila", 12000), ("Mateo", 8000), ("Sofía", 15000)]:
    cubetas[idx(nombre)].append((nombre, saldo))
print("Distribución por cubetas:", [len(c) for c in cubetas])</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-m16-mb-1"></div>

      <h2>2. Etapa 2 (Aplicada): Merge Sort estable sobre transacciones (<code>O(n log n)</code>)</h2>
      <p>Cuando un auditor pide el historial completo ordenado por <code>"monto"</code> o por <code>"fecha"</code>, debes ordenar de forma estable y garantizada en <code>O(n log n)</code>. En esta etapa implementas <code>merge_sort_transacciones(transacciones, clave="monto")</code> desde cero —sin llamar a <code>sorted()</code> ni <code>.sort()</code>— preservando el orden relativo de las transacciones con igual monto.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si dos transacciones tienen el mismo monto <code>5000</code> (primero <code>"T1"</code> y luego <code>"T2"</code>), ¿cuál debe quedar primero tras un Merge Sort estable?</p>
      </details>

      <div class="code-playground" data-filename="mb4_etapa2_demo.py">
        <textarea class="code-editor" spellcheck="false">txs = [{"id": "T1", "monto": 5000}, {"id": "T3", "monto": 2000}, {"id": "T2", "monto": 5000}]
# Con mezcla usando <=, T1 permanece siempre antes que T2
print("Entrada:", [t["id"] for t in txs])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: romper la estabilidad o usar <code>sorted()</code> en el ejercicio</div>
        <p>El analizador AST verifica que implementes la recursión y mezcla de Merge Sort sin delegar en <code>sorted()</code> ni <code>.sort()</code>, y las pruebas comprueban que en caso de empate se conserve el orden original.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-m16-mb-2"></div>

      <h2>3. Etapa 3 (Reto): Búsqueda binaria <code>O(log n)</code> sobre historial ordenado</h2>
      <p>En la etapa final combinas <code>merge_sort_transacciones</code> con <code>buscar_monto_binaria(transacciones_ordenadas, monto_objetivo)</code>: devuelves <code>(indice, comparaciones)</code> (o <code>(-1, comparaciones)</code> si no existe) y el juez verifica determinísticamente sobre 2048 transacciones que <code>comparaciones &lt;= 13</code> (imposible para un escaneo lineal <code>O(n)</code>).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Sobre 2048 transacciones ordenadas, ¿cuál es el máximo teórico de pasos de búsqueda binaria (<code>log₂(2048) + 1</code>)?</p>
      </details>

      <div class="code-playground" data-filename="mb4_etapa3_demo.py">
        <textarea class="code-editor" spellcheck="false">import math
for n in (16, 256, 2048):
    print(f"n={n:4d} -> max pasos binaria = {int(math.log2(n)) + 1}")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar búsqueda lineal disfrazada</div>
        <p>El juez prueba <code>buscar_monto_binaria</code> con una lista grande y verifica tanto el índice devuelto como que el contador de comparaciones sea logarítmico (<code>&lt;= 13</code> para <code>n = 2048</code>) y que no se importe <code>bisect</code>.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-m16-mb-3"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Arquitectura de Mini Banco v4: qué hereda de v3 y qué optimiza</h2>
<p>En el Módulo 15 dejaste el Mini Banco v3 con estructura modular limpia, validación de contratos, manejo de errores de negocio y una batería de pruebas deterministas. Sin embargo, al simular miles de clientes y decenas de miles de movimientos diarios, las operaciones lineales sobre listas empiezan a mostrar fatiga: buscar una cuenta recorriendo toda la cartera cuesta O(n), filtrar transferencias por rango de fechas recorriendo toda la cartola cuesta O(n) en cada consulta y detectar redes de transferencias sospechosas con bucles anidados se vuelve impracticable.</p>
<p>Mini Banco v4 conserva intactas todas las invariantes de negocio de v1–v3 (saldos no negativos, montos estrictamente positivos, bitácora inmutable de movimientos y trazabilidad por identificador) y añade una capa algorítmica modular que acelera las cuatro operaciones más sensibles del sistema sin introducir dependencias externas:</p>
<ul>
<li><strong>Índice hash de cuentas y búsqueda binaria de cartola (Etapa 1):</strong> reemplaza el escaneo lineal de cuentas por un índice O(1) y localiza movimientos en cartolas ordenadas por fecha o marca de tiempo mediante búsqueda binaria O(log n) con conteo explícito de comparaciones.</li>
<li><strong>Cola de transferencias y ranking de montos con heap (Etapa 2):</strong> procesa transferencias pendientes en orden FIFO estricto sin desplazamientos O(n) y mantiene el top-k de operaciones de mayor monto en tiempo O(n log k) para el panel de monitoreo.</li>
<li><strong>Grafo de transferencias con BFS y detección de ciclos con DFS (Etapa 3):</strong> construye un grafo dirigido de flujos entre cuentas para calcular el grado mínimo de separación entre dos titulares y alertar sobre posibles triangulaciones o ciclos cerrados de lavado de dinero.</li>
</ul>
<p>Al completar las tres etapas contarás con métricas deterministas de operaciones ejecutadas —independientes de la velocidad del computador— que demuestran con evidencia numérica cómo cada estructura de datos del módulo resuelve un cuello de botella real del negocio bancario. Además, cada etapa incluye pruebas de borde con colecciones vacías, montos repetidos, cuentas inexistentes y grafos desconectados para confirmar que el rediseño algorítmico no rompe ninguna garantía previa del sistema ni depende de librerías externas fuera de la biblioteca estándar de Python 3.12.</p>
<h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Sobre un historial ordenado de 2048 transacciones, ¿cuántas comparaciones hace como máximo la búsqueda binaria?</p>
          <label class="quiz-option" data-feedback="Incorrecto: 2048 es el peor caso de una búsqueda lineal O(n)."><input type="radio" name="m16mbq1" value="a" /> 2048</label>
          <label class="quiz-option" data-feedback="¡Correcto! log₂(2048) = 11, así que como máximo 12 comparaciones."><input type="radio" name="m16mbq1" value="b" /> Alrededor de 12 (<code>O(log n)</code>).</label>
          <label class="quiz-option" data-feedback="Incorrecto: 1024 es la mitad de la lista (todavía O(n))."><input type="radio" name="m16mbq1" value="c" /> 1024</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M15) Al añadir <code>merge_sort_transacciones</code> a Mini Banco v4, ¿qué conservas de Mini Banco v3?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Mismo paquete minibanco, mismos nombres públicos, anotaciones de tipos y suite de pruebas sin reescribir nada."><input type="radio" name="m16mbq2" value="a" /> La API pública, las anotaciones de tipos y las pruebas unitarias existentes.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Mini Banco nunca se reescribe desde cero entre módulos."><input type="radio" name="m16mbq2" value="b" /> Nada, se borran las clases de M13–M15.</label>
          <label class="quiz-option" data-feedback="Incorrecto: las excepciones de M14 siguen vigentes."><input type="radio" name="m16mbq2" value="c" /> Solo los comentarios.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Por qué <code>merge_sort_transacciones</code> debe ser estable?</p>
          <label class="quiz-option" data-feedback="Incorrecto: la estabilidad no reduce el uso de memoria."><input type="radio" name="m16mbq3" value="a" /> Para usar memoria <code>O(1)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Merge Sort siempre es O(n log n)."><input type="radio" name="m16mbq3" value="b" /> Para convertirlo en <code>O(1)</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Así las transacciones con el mismo monto mantienen su orden cronológico original."><input type="radio" name="m16mbq3" value="c" /> Para conservar el orden relativo original entre transacciones con el mismo monto.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Checklist de autoevaluación (5 ítems)</h3>
        <ul>
          <li><code>IndiceHashCuentas</code> resuelve colisiones por encadenamiento y busca en <code>O(1)</code> promedio.</li>
          <li><code>merge_sort_transacciones</code> ordena en <code>O(n log n)</code> estable sin usar <code>sorted()</code> ni <code>.sort()</code>.</li>
          <li><code>buscar_monto_binaria</code> encuentra montos en <code>O(log n)</code> verificando el contador de comparaciones.</li>
          <li>Se probaron todos los bordes: lista vacía, un elemento, duplicados y monto ausente.</li>
          <li>Se conservó compatibilidad completa con la API pública de Mini Banco v3 (M15).</li>
        </ul>
        <p><strong>Qué sigue:</strong> en el <a href="#m17-leccion-1">Módulo 17: Regex y Procesamiento de Texto</a> extraerás y validarás cartolas bancarias y comprobantes usando expresiones regulares.</p>
      </div>
`
  },
];
