window.MOD16_DATA = [
  {
    id: "m16-leccion-1",
    title: "Lección 1. Complejidad (Big-O)",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 1: Complejidad (Big-O)</h1>
      <p>
        Un programa que funciona perfecto con 50 usuarios en tu computadora puede volverse completamente inutilizable con 500,000 usuarios en producción. Medir el tiempo en segundos con un cronómetro no basta para comparar dos algoritmos, porque el tiempo exacto depende del procesador, la RAM y la carga del sistema operativo. Necesitamos un lenguaje matemático independiente del hardware para responder una pregunta clave: <strong>¿cómo crece el trabajo de mi algoritmo cuando el tamaño de entrada <em>n</em> se multiplica por diez?</strong>
      </p>
      <p>
        Ese lenguaje es la <strong>notación Big-O</strong> (complejidad asintótica en el peor caso). Big-O descarta constantes menores (<code>2n + 5</code> se simplifica a <code>O(n)</code>) y se concentra exclusivamente en el término dominante que gobierna el crecimiento a gran escala, tanto en <strong>tiempo</strong> (operaciones ejecutadas) como en <strong>espacio</strong> (memoria auxiliar consumida).
      </p>

      <h2>1.1 Las clases de complejidad que verás todos los días</h2>
      <ul>
        <li><strong><code>O(1)</code> — Constante:</strong> tarda lo mismo con 10 elementos que con 10 millones (acceder a <code>lista[i]</code>, buscar en <code>dict</code> o <code>set</code>).</li>
        <li><strong><code>O(log n)</code> — Logarítmica:</strong> descarta la mitad del problema en cada paso (búsqueda binaria). Para 1,000,000 de elementos solo necesita ~20 pasos.</li>
        <li><strong><code>O(n)</code> — Lineal:</strong> recorre cada elemento una vez (<code>sum(lista)</code>, <code>x in lista</code>, un bucle <code>for</code> simple).</li>
        <li><strong><code>O(n log n)</code> — Lineal-logarítmica:</strong> el estándar de oro para ordenar datos (<code>sorted()</code> / Timsort, Merge Sort).</li>
        <li><strong><code>O(n²)</code> — Cuadrática:</strong> dos bucles anidados sobre la misma entrada. Aceptable para <code>n = 500</code>, catastrófica para <code>n = 100,000</code> (10 mil millones de pasos).</li>
      </ul>

      <div class="code-playground" data-filename="bigo_comparacion.py">
        <textarea class="code-editor" spellcheck="false">import time

def tiene_duplicados_lento(nums: list[int]) -> bool:
    """O(n^2): compara cada par posible."""
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j]:
                return True
    return False

def tiene_duplicados_rapido(nums: list[int]) -> bool:
    """O(n): usa un set para recordar vistos en O(1)."""
    vistos = set()
    for x in nums:
        if x in vistos:
            return True
        vistos.add(x)
    return False

datos = list(range(3000))  # Peor caso: sin duplicados
t0 = time.perf_counter()
tiene_duplicados_lento(datos)
t1 = time.perf_counter()
tiene_duplicados_rapido(datos)
t2 = time.perf_counter()

print(f"O(n^2): {(t1 - t0)*1000:.2f} ms")
print(f"O(n):   {(t2 - t1)*1000:.2f} ms")</textarea>
      </div>

      <p>
        Ejecuta el experimento anterior y compara ambos tiempos: con apenas 3,000 elementos, la versión cuadrática ejecuta casi 4.5 millones de comparaciones, mientras que la versión con <code>set</code> realiza solo 3,000 consultas en tabla hash. Aquí aparece un principio central de la ingeniería de algoritmos: el <strong>compromiso tiempo-espacio (<em>time-space tradeoff</em>)</strong> —invertimos O(n) de memoria adicional en el conjunto <code>vistos</code> para desplomar el tiempo de O(n²) a O(n).
      </p>

      <h2>1.2 Costos ocultos en operaciones cotidianas de Python</h2>
      <p>
        Muchas veces escribimos código que parece O(n) a simple vista pero en realidad es O(n²) porque esconde una operación lineal dentro de un bucle. Los dos ejemplos más frecuentes en Python son: comprobar <code>if x in lista:</code> dentro de un <code>for</code> (buscar en lista es O(n), así que dentro de un bucle es O(n²)), y concatenar strings con <code>s += pedazo</code> repetidamente dentro de un bucle en lugar de usar <code>"".join(partes)</code>.
      </p>

      <div class="code-playground" data-filename="costos_ocultos_python.py">
        <textarea class="code-editor" spellcheck="false"># Operación O(1) vs O(n) en colecciones de Python
n = 50_000
lista_ids = list(range(n))
set_ids = set(lista_ids)

# Buscar el último elemento (peor caso para la lista)
import time
t0 = time.perf_counter()
_ = (n - 1) in lista_ids
t1 = time.perf_counter()
_ = (n - 1) in set_ids
t2 = time.perf_counter()

print(f"in list O(n): {(t1 - t0)*1000:.4f} ms")
print(f"in set  O(1): {(t2 - t1)*1000:.4f} ms")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con <code>list.pop(0)</code> y <code>list.insert(0, x)</code></div>
        <p>Quitar o insertar al <strong>final</strong> de una lista de Python (<code>append</code> / <code>pop()</code>) es O(1) amortizado, pero hacerlo al <strong>principio</strong> (<code>insert(0, x)</code> / <code>pop(0)</code>) obliga a desplazar todos los demás elementos y cuesta O(n). Si necesitas una cola FIFO, usa siempre <code>collections.deque</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Complejidad espacial: no olvides la memoria</div>
        <p>Crear una copia con <code>lista[:]</code> o una <em>list comprehension</em> consume O(n) de memoria extra. Cuando proceses grandes volúmenes de datos, evalúa si puedes resolver el problema <em>in-place</em> (O(1) espacio) o con un generador perezoso.</p>
      </div>

      <div id="m16-bigo-chart" class="viz-card"></div>
      <div id="m16-bigo-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-2"></div>
    `
  },
  {
    id: "m16-leccion-2",
    title: "Lección 2. Estructuras de datos lineales",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 2: Estructuras de datos lineales</h1>
      <p>
        Elegir la estructura de datos correcta suele ser más importante que optimizar el código del bucle. Cuando implementas el botón "Deshacer" (<code>Ctrl+Z</code>) de un editor, una cola de impresión, un historial de navegación o el recorrido de un grafo, necesitas restringir el orden en que entran y salen los elementos para garantizar velocidad y claridad.
      </p>
      <p>
        En esta lección estudiarás las tres estructuras lineales clásicas de la ciencia de la computación —<strong>pilas (LIFO)</strong>, <strong>colas (FIFO)</strong> y <strong>listas enlazadas</strong>— junto con su implementación idiomática y eficiente en Python usando <code>list</code> y <code>collections.deque</code>.
      </p>

      <h2>2.1 Pilas (<em>Stacks</em> — LIFO: último en entrar, primero en salir)</h2>
      <p>
        Una <strong>pila</strong> funciona como una pila de platos: solo apilas arriba (<em>push</em>) y retiras de arriba (<em>pop</em>). En Python, una lista normal es una pila excelente porque <code>.append(x)</code> y <code>.pop()</code> al final operan en tiempo <strong>O(1) amortizado</strong>. Un caso clásico de entrevistas y compiladores es validar paréntesis balanceados (<code>"({[]})"</code>): cada símbolo de apertura se apila y cada símbolo de cierre debe coincidir exactamente con el tope de la pila.
      </p>

      <div class="code-playground" data-filename="pila_parentesis.py">
        <textarea class="code-editor" spellcheck="false">def esta_balanceado(expr: str) -> bool:
    pares = {")": "(", "]": "[", "}": "{"}
    pila = []
    for ch in expr:
        if ch in "([{":
            pila.append(ch)
        elif ch in pares:
            if not pila or pila.pop() != pares[ch]:
                return False
    return len(pila) == 0

for prueba in ["({[]})", "([)]", "((a + b) * c)", "((("]:
    print(f"{prueba:15s} -> {esta_balanceado(prueba)}")</textarea>
      </div>

      <p>
        Analiza por qué esta solución corre en tiempo O(n) y espacio O(n): cada carácter entra y sale de la pila como máximo una vez. La comprobación final <code>len(pila) == 0</code> es indispensable para atrapar el caso <code>"((("</code> donde se abrieron paréntesis que jamás se cerraron.
      </p>

      <h2>2.2 Colas (<em>Queues</em> — FIFO) con <code>collections.deque</code></h2>
      <p>
        Una <strong>cola</strong> funciona como una fila en un banco: el primero en entrar es el primero en salir (<em>First-In, First-Out</em>). Nunca implementes una cola usando <code>lista.pop(0)</code> porque desplazar el resto de la lista cuesta O(n) por extracción. En su lugar, Python ofrece <strong><code>collections.deque</code></strong> (cola doblemente terminada implementada en C como bloques enlazados), que ofrece <code>append()</code>, <code>appendleft()</code>, <code>pop()</code> y <code>popleft()</code> en tiempo estricto <strong>O(1)</strong>.
      </p>

      <div class="code-playground" data-filename="cola_deque.py">
        <textarea class="code-editor" spellcheck="false">from collections import deque

cola = deque(["Ticket #1", "Ticket #2", "Ticket #3"])
cola.append("Ticket #4")

while cola:
    actual = cola.popleft()  # O(1) real
    print("Atendiendo:", actual, "| Pendientes:", list(cola))</textarea>
      </div>

      <h2>2.3 Listas enlazadas (<em>Linked Lists</em>) y cuándo usarlas</h2>
      <p>
        A diferencia de un arreglo contiguo en memoria, una <strong>lista enlazada</strong> se compone de nodos independientes donde cada nodo guarda un valor y una referencia (<code>siguiente</code>) al próximo nodo. Insertar o borrar un nodo en medio teniendo su referencia cuesta O(1) (solo cambias punteros), pero acceder al elemento <em>k</em>-ésimo cuesta O(n) porque debes caminar desde la cabeza (<code>head</code>). En Python casi siempre usarás <code>list</code> o <code>deque</code> en producción, pero implementar nodos y listas enlazadas es esencial para entender punteros, colas de prioridad y preguntas clásicas de entrevistas técnicas.
      </p>

      <div class="code-playground" data-filename="lista_enlazada.py">
        <textarea class="code-editor" spellcheck="false">class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente

# Construcción manual: 10 -> 20 -> 30 -> None
cabeza = Nodo(10, Nodo(20, Nodo(30)))

actual = cabeza
valores = []
while actual is not None:
    valores.append(str(actual.valor))
    actual = actual.siguiente
print(" -> ".join(valores) + " -> None")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title"><code>deque(maxlen=k)</code>: ventana deslizante automática</div>
        <p>Si pasas <code>maxlen=5</code> al crear un <code>deque</code>, al insertar un sexto elemento el más antiguo se descarta automáticamente en O(1). Es ideal para mantener los últimos <em>k</em> logs o un promedio móvil.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Error frecuente: <code>pop()</code> sobre pila o cola vacía</div>
        <p>Llamar <code>.pop()</code> o <code>.popleft()</code> cuando la colección está vacía lanza <code>IndexError</code>. Comprueba siempre <code>if pila:</code> antes de extraer.</p>
      </div>

      <div id="m16-linear-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-6"></div>
    `
  },
  {
    id: "m16-leccion-3",
    title: "Lección 3. Búsqueda y ordenamiento",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 3: Búsqueda y ordenamiento</h1>
      <p>
        Buscar un dato y ordenar colecciones son dos de las operaciones más ejecutadas en toda la computación. Si buscas una palabra en un diccionario en papel de 50,000 páginas, jamás empiezas por la página 1 pasando hoja por hoja (búsqueda lineal O(n)): abres por la mitad, ves si tu palabra está antes o después y descartas la mitad equivocada de un golpe. Esa intuición es exactamente la <strong>búsqueda binaria</strong>, que reduce millones de pasos a apenas veinte comparaciones.
      </p>
      <p>
        En esta lección dominarás la búsqueda binaria iterativa (y el módulo estándar <code>bisect</code>), compararás algoritmos de ordenamiento cuadráticos O(n²) con <strong>Merge Sort</strong> y <strong>Quick Sort</strong> O(n log n), y entenderás por qué el algoritmo nativo de Python (<strong>Timsort</strong>) es tan veloz en datos reales.
      </p>

      <h2>3.1 Búsqueda binaria: O(log n) y la trampa del bucle infinito</h2>
      <p>
        La búsqueda binaria exige una precondición estricta: <strong>la lista debe estar ordenada</strong>. Mantenemos dos índices, <code>izq = 0</code> y <code>der = len(nums) - 1</code>. En cada iteración calculamos el punto medio <code>mid = (izq + der) // 2</code>. Si <code>nums[mid] == objetivo</code>, lo encontramos; si es menor, descartamos toda la mitad izquierda haciendo <code>izq = mid + 1</code>; si es mayor, descartamos la derecha haciendo <code>der = mid - 1</code>.
      </p>

      <div class="code-playground" data-filename="busqueda_binaria.py">
        <textarea class="code-editor" spellcheck="false">def busqueda_binaria(nums: list[int], objetivo: int) -> int:
    izq, der = 0, len(nums) - 1
    pasos = 0
    while izq <= der:
        pasos += 1
        mid = (izq + der) // 2
        if nums[mid] == objetivo:
            print(f"Encontrado {objetivo} en índice {mid} tras {pasos} pasos")
            return mid
        if nums[mid] < objetivo:
            izq = mid + 1
        else:
            der = mid - 1
    print(f"{objetivo} no existe (verificado en {pasos} pasos)")
    return -1

datos = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
busqueda_binaria(datos, 72)
busqueda_binaria(datos, 50)</textarea>
      </div>

      <p>
        Observa la condición <code>while izq &lt;= der:</code> y las actualizaciones <code>mid + 1</code> y <code>mid - 1</code>. Si escribieras <code>izq = mid</code> en lugar de <code>mid + 1</code>, cuando queden dos elementos <code>mid</code> volvería a ser igual a <code>izq</code> una y otra vez, atrapando tu programa en un <strong>bucle infinito</strong>.
      </p>

      <h2>3.2 Divide y vencerás: Merge Sort O(n log n) frente a algoritmos O(n²)</h2>
      <p>
        Algoritmos simples como <em>Bubble Sort</em> o <em>Insertion Sort</em> son fáciles de visualizar pero escalan en O(n²). Para ordenar millones de elementos necesitamos <strong>divide y vencerás</strong>. <strong>Merge Sort</strong> parte la lista por la mitad recursivamente hasta tener listas de 1 elemento (que ya están ordenadas) y luego las fusiona (<em>merge</em>) en orden lineal O(n). Como hay <code>log₂ n</code> niveles de división y cada nivel fusiona <code>n</code> elementos, su complejidad garantizada —incluso en el peor caso— es siempre <strong><code>O(n log n)</code></strong> y además es <strong>estable</strong> (conserva el orden relativo de elementos con igual clave).
      </p>

      <div class="code-playground" data-filename="merge_sort.py">
        <textarea class="code-editor" spellcheck="false">def merge_sort(nums: list[int]) -> list[int]:
    if len(nums) <= 1:
        return nums
    mitad = len(nums) // 2
    izq = merge_sort(nums[:mitad])
    der = merge_sort(nums[mitad:])
    return fusionar(izq, der)

def fusionar(a: list[int], b: list[int]) -> list[int]:
    res = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:  # <= mantiene estabilidad
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    res.extend(a[i:])
    res.extend(b[j:])
    return res

print("Ordenado:", merge_sort([38, 27, 43, 3, 9, 82, 10]))</textarea>
      </div>

      <h2>3.3 Timsort y el módulo <code>bisect</code> en Python real</h2>
      <p>
        En producción nunca reescribirás Merge Sort a mano porque <code>list.sort()</code> y <code>sorted()</code> usan <strong>Timsort</strong> (un algoritmo híbrido de Merge Sort + Insertion Sort escrito en C, estable, <code>O(n log n)</code> en el peor caso y <code>O(n)</code> en listas casi ordenadas). Y para búsqueda binaria en listas ordenadas, Python incluye el módulo estándar <code>bisect</code> (<code>bisect_left</code>, <code>insort</code>).
      </p>

      <div class="callout">
        <div class="callout-title">¿Por qué importa la estabilidad al ordenar?</div>
        <p>Si ordenas una lista de estudiantes primero por <code>nombre</code> y luego por <code>nota</code> usando un algoritmo <strong>estable</strong> (como Timsort o Merge Sort), los estudiantes que empatan en nota mantienen intacto su orden alfabético previo.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Quick Sort y el peor caso</div>
        <p>Quick Sort promedia <code>O(n log n)</code> con muy poca memoria extra, pero si elige siempre el primer elemento como pivote sobre una lista ya ordenada se degrada a <code>O(n²)</code>. Por eso las implementaciones modernas eligen pivotes aleatorios o mediana de tres.</p>
      </div>

      <div id="m16-sort-anim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-9"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-10"></div>
    `
  },
  {
    id: "m16-leccion-4",
    title: "Lección 4. Árboles",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 4: Árboles</h1>
      <p>
        No todos los datos del mundo son una fila plana: el sistema de archivos de tu computadora, el DOM HTML de esta página web, los organigramas y los índices internos de las bases de datos son estructuras <strong>jerárquicas</strong>. Un <strong>árbol</strong> modela estas relaciones mediante nodos conectados sin ciclos: existe un único nodo raíz (<code>root</code>), cada nodo tiene cero o más hijos, y los nodos sin hijos se llaman hojas (<code>leaves</code>).
      </p>
      <p>
        El caso más estudiado es el <strong>Árbol Binario de Búsqueda (BST)</strong>, donde cada nodo tiene como máximo dos hijos (<code>izq</code> y <code>der</code>) y cumple una regla de oro en todo momento: todos los valores del subárbol izquierdo son <strong>menores</strong> que el nodo actual, y todos los del subárbol derecho son <strong>mayores</strong>.
      </p>

      <h2>4.1 Construcción e inserción en un BST</h2>
      <p>
        Gracias a la propiedad de orden del BST, buscar o insertar un número funciona igual que una búsqueda binaria en 2D: comparas con el nodo actual y bajas a la izquierda si es menor o a la derecha si es mayor. Si el árbol está balanceado, su altura es <code>O(log n)</code>, por lo que buscar, insertar y eliminar cuestan apenas <code>O(log n)</code>.
      </p>

      <div class="code-playground" data-filename="bst_basico.py">
        <textarea class="code-editor" spellcheck="false">class NodoBST:
    def __init__(self, valor: int):
        self.valor = valor
        self.izq = None
        self.der = None

def insertar(raiz, valor: int):
    if raiz is None:
        return NodoBST(valor)
    if valor < raiz.valor:
        raiz.izq = insertar(raiz.izq, valor)
    elif valor > raiz.valor:
        raiz.der = insertar(raiz.der, valor)
    return raiz

def buscar(raiz, objetivo: int) -> bool:
    if raiz is None:
        return False
    if objetivo == raiz.valor:
        return True
    return buscar(raiz.izq, objetivo) if objetivo < raiz.valor else buscar(raiz.der, objetivo)

raiz = None
for n in [50, 30, 70, 20, 40, 60, 80]:
    raiz = insertar(raiz, n)

print("¿Está 40?:", buscar(raiz, 40), "| ¿Está 55?:", buscar(raiz, 55))</textarea>
      </div>

      <h2>4.2 Los tres recorridos clásicos en profundidad (In-Order, Pre-Order, Post-Order)</h2>
      <p>
        Existen tres maneras fundamentales de visitar todos los nodos de un árbol binario usando recursividad, diferenciadas únicamente por el momento en que procesas la raíz:
      </p>
      <ul>
        <li><strong>In-Order (Izquierda → Raíz → Derecha):</strong> en un BST produce los valores <strong>estrictamente ordenados de menor a mayor</strong>.</li>
        <li><strong>Pre-Order (Raíz → Izquierda → Derecha):</strong> útil para clonar o serializar la estructura exacta del árbol.</li>
        <li><strong>Post-Order (Izquierda → Derecha → Raíz):</strong> procesa primero los hijos antes que el padre, ideal para calcular el tamaño total de carpetas o liberar nodos de abajo hacia arriba.</li>
      </ul>

      <div class="code-playground" data-filename="recorridos_arbol.py">
        <textarea class="code-editor" spellcheck="false">class Nodo:
    def __init__(self, v, izq=None, der=None):
        self.v, self.izq, self.der = v, izq, der

def inorden(n, res):
    if not n: return
    inorden(n.izq, res); res.append(n.v); inorden(n.der, res)

def preorden(n, res):
    if not n: return
    res.append(n.v); preorden(n.izq, res); preorden(n.der, res)

def altura(n) -> int:
    if not n: return 0
    return 1 + max(altura(n.izq), altura(n.der))

raiz = Nodo(50, Nodo(30, Nodo(20), Nodo(40)), Nodo(70, Nodo(60), Nodo(80)))
r_in, r_pre = [], []
inorden(raiz, r_in); preorden(raiz, r_pre)
print("In-Order (ordenado):", r_in)
print("Pre-Order:          ", r_pre)
print("Altura del árbol:   ", altura(raiz))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">El peor caso del BST: árboles degenerados</div>
        <p>Si insertas elementos ya ordenados (<code>1, 2, 3, 4, 5</code>) en un BST sin balanceo, todos cuelgan hacia la derecha formando una lista enlazada de altura <code>O(n)</code>, degradando la búsqueda a O(n). Por eso las bases de datos y lenguajes usan árboles autobalanceados (AVL, Rojo-Negro o B-Trees).</p>
      </div>

      <div class="callout">
        <div class="callout-title">Montículos (<em>Heaps</em>) con el módulo <code>heapq</code></div>
        <p>Si necesitas extraer repetidamente el elemento mínimo o máximo (colas de prioridad, algoritmo de Dijkstra), Python incluye <code>heapq</code>, que implementa un árbol binario completo dentro de una lista plana con inserción y extracción en <code>O(log n)</code>.</p>
      </div>

      <div id="m16-bst-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-12"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-13"></div>
    `
  },
  {
    id: "m16-leccion-5",
    title: "Lección 5. Grafos (BFS y DFS)",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 5: Grafos (BFS y DFS)</h1>
      <p>
        Cuando las relaciones entre entidades dejan de ser estrictamente jerárquicas y pueden formar redes con múltiples caminos y ciclos —redes sociales, mapas de carreteras, dependencias entre paquetes de Python, rutas aéreas o la propia Web— entramos al terreno de los <strong>grafos</strong>. Un grafo se compone de un conjunto de <strong>vértices (nodos)</strong> conectados por <strong>aristas</strong>, que pueden ser dirigidas (como "seguir" en una red social) o no dirigidas (como una calle de doble sentido), y opcionalmente ponderadas (con distancia o costo).
      </p>
      <p>
        En Python, la representación más práctica y limpia de un grafo es una <strong>lista de adyacencia</strong> usando un diccionario: cada nodo es una clave y su valor es la lista de vecinos directos, consumiendo espacio <code>O(V + E)</code> (vértices más aristas).
      </p>

      <h2>5.1 BFS (Búsqueda en Anchura): cola FIFO y camino más corto</h2>
      <p>
        <strong>BFS (<em>Breadth-First Search</em>)</strong> explora el grafo por oleadas o capas: primero todos los vecinos a distancia 1, luego los de distancia 2, luego los de distancia 3. Para lograr ese orden estricto utiliza una <strong>cola FIFO (<code>collections.deque</code>)</strong> y un conjunto <strong><code>visitados = set()</code></strong>. Gracias a su exploración por niveles, BFS tiene una propiedad matemática invaluable: en cualquier grafo no ponderado, garantiza encontrar el <strong>camino más corto</strong> (menor número de saltos) entre dos nodos.
      </p>

      <div class="code-playground" data-filename="grafo_bfs.py">
        <textarea class="code-editor" spellcheck="false">from collections import deque

def bfs_camino_corto(grafo: dict[str, list[str]], inicio: str, meta: str):
    cola = deque([(inicio, [inicio])])
    visitados = {inicio}

    while cola:
        nodo, camino = cola.popleft()
        if nodo == meta:
            return camino
        for vecino in grafo.get(nodo, []):
            if vecino not in visitados:
                visitados.add(vecino)
                cola.append((vecino, camino + [vecino]))
    return None

red = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"],
}
print("Camino más corto A -> F:", bfs_camino_corto(red, "A", "F"))</textarea>
      </div>

      <p>
        Fíjate en un detalle crucial que suele causar bugs en entrevistas: marcamos <code>visitados.add(vecino)</code> <strong>en el momento de encolarlo</strong>, no al sacarlo de la cola. Si esperaras a sacarlo, un mismo nodo compartido por varios vecinos se encolaría múltiples veces degradando el rendimiento.
      </p>

      <h2>5.2 DFS (Búsqueda en Profundidad): pila / recursión</h2>
      <p>
        <strong>DFS (<em>Depth-First Search</em>)</strong> avanza por una rama tan lejos como puede hasta topar con un callejón sin salida y luego retrocede (<em>backtracking</em>) para probar el siguiente camino. Se implementa de forma natural con recursividad (usando la pila de llamadas) o con una pila explícita. Aunque no garantiza el camino más corto, DFS es la herramienta ideal para detectar ciclos, hallar componentes conectados, resolver laberintos y calcular ordenamientos topológicos (como el orden de instalación de dependencias).
      </p>

      <div class="code-playground" data-filename="grafo_dfs.py">
        <textarea class="code-editor" spellcheck="false">def dfs(grafo: dict[str, list[str]], nodo: str, visitados=None, orden=None):
    if visitados is None:
        visitados, orden = set(), []
    visitados.add(nodo)
    orden.append(nodo)
    for vecino in grafo.get(nodo, []):
        if vecino not in visitados:
            dfs(grafo, vecino, visitados, orden)
    return orden

red = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"], "D": [], "E": ["F"], "F": []}
print("Recorrido DFS desde A:", dfs(red, "A"))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Olvidar <code>visitados</code> = bucle infinito garantizado</div>
        <p>A diferencia de los árboles, los grafos casi siempre tienen ciclos (<code>A -&gt; B -&gt; A</code>). Sin un <code>set</code> de nodos visitados, tanto BFS como DFS quedan atrapados girando eternamente (o lanzando <code>RecursionError</code>).</p>
      </div>

      <div class="callout">
        <div class="callout-title">Resumen táctico: ¿BFS o DFS?</div>
        <p>Usa <strong>BFS</strong> (<code>deque</code>) cuando busques el camino más corto en saltos o exploración por niveles. Usa <strong>DFS</strong> (recursión o pila) para detectar ciclos, explorar todas las rutas posibles o recorrer dependencias. Ambos tienen complejidad <code>O(V + E)</code>.</p>
      </div>

      <div id="m16-graph-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-14"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-15"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-16"></div>
    `
  },
  {
    id: "m16-leccion-6",
    title: "Lección 6. Técnicas de resolución y entrevistas",
    isSub: false,
    html: `
      <h1>Módulo 16 · Lección 6: Técnicas de resolución y entrevistas</h1>
      <p>
        Cuando te enfrentas a un problema algorítmico nuevo en una entrevista o competencia, la diferencia entre quedarte en blanco y encontrar una solución elegante O(n) no consiste en memorizar quinientos ejercicios, sino en reconocer una decena de <strong>patrones universales</strong> que se repiten bajo distintos disfraces: tablas hash de complemento, dos punteros, ventana deslizante y programación dinámica.
      </p>
      <p>
        En esta lección aprenderás a identificar estos cuatro patrones de alto impacto y a aplicar un protocolo estructurado de resolución que demuestra claridad de ingeniería paso a paso.
      </p>

      <h2>6.1 Patrón 1 y 2: Complemento en tabla hash y Dos Punteros (<em>Two Pointers</em>)</h2>
      <p>
        El clásico <strong>Two Sum</strong> ("encuentra dos números que sumen <code>objetivo</code>") tiene una fuerza bruta O(n²) con dos bucles anidados. Usando un diccionario que guarda <code>{valor: indice}</code> de los números ya vistos, para cada <code>num</code> preguntamos en O(1) si <code>objetivo - num</code> ya fue visto, resolviéndolo en una sola pasada O(n). Cuando la lista ya está ordenada, el patrón de <strong>dos punteros</strong> (uno al inicio <code>izq</code> y otro al final <code>der</code>) logra el mismo tiempo O(n) usando apenas <strong>O(1) de memoria</strong>.
      </p>

      <div class="code-playground" data-filename="patrones_hash_punteros.py">
        <textarea class="code-editor" spellcheck="false">def two_sum(nums: list[int], objetivo: int) -> tuple[int, int] | None:
    vistos: dict[int, int] = {}
    for i, num in enumerate(nums):
        comp = objetivo - num
        if comp in vistos:
            return (vistos[comp], i)
        vistos[num] = i
    return None

def two_sum_ordenado(nums: list[int], objetivo: int) -> tuple[int, int] | None:
    izq, der = 0, len(nums) - 1
    while izq < der:
        suma = nums[izq] + nums[der]
        if suma == objetivo:
            return (izq, der)
        if suma < objetivo:
            izq += 1
        else:
            der -= 1
    return None

print("Hash O(n):", two_sum([2, 11, 7, 15], 9))
print("Dos punteros O(n), espacio O(1):", two_sum_ordenado([2, 7, 11, 15], 9))</textarea>
      </div>

      <h2>6.2 Patrón 3 y 4: Ventana deslizante (<em>Sliding Window</em>) y Programación Dinámica</h2>
      <p>
        La <strong>ventana deslizante</strong> evita recalcular subarreglos contiguos desde cero: mantienes un rango <code>[izq..der]</code> que se expande por la derecha y se contrae por la izquierda en tiempo O(n) total (ideal para "subcadena más larga sin caracteres repetidos" o "suma máxima de <em>k</em> elementos consecutivos"). Por su parte, la <strong>programación dinámica</strong> (ya sea <em>top-down</em> con <code>@lru_cache</code> o <em>bottom-up</em> con una tabla) resuelve problemas de optimización con subproblemas superpuestos, como cambio de monedas o mochila.
      </p>

      <div class="code-playground" data-filename="ventana_deslizante.py">
        <textarea class="code-editor" spellcheck="false">def subcadena_sin_repetidos(s: str) -> int:
    ultima_pos: dict[str, int] = {}
    izq = 0
    mejor = 0
    for der, ch in enumerate(s):
        if ch in ultima_pos and ultima_pos[ch] >= izq:
            izq = ultima_pos[ch] + 1
        ultima_pos[ch] = der
        mejor = max(mejor, der - izq + 1)
    return mejor

for texto in ["abcabcbb", "bbbbb", "pwwkew"]:
    print(f"{texto!r:12s} -> longitud máxima = {subcadena_sin_repetidos(texto)}")</textarea>
      </div>

      <h2>6.3 Protocolo de 4 pasos en una entrevista técnica</h2>
      <ol>
        <li><strong>Aclarar restricciones y casos borde:</strong> ¿puede venir vacía la lista?, ¿hay negativos o duplicados?, ¿qué tamaño máximo tiene <em>n</em>?</li>
        <li><strong>Proponer primero una solución base clara:</strong> explica su Big-O aunque sea O(n²) antes de saltar a optimizar.</li>
        <li><strong>Identificar el cuello de botella y aplicar un patrón:</strong> reemplazar búsquedas O(n) por <code>dict</code>/<code>set</code>, ordenar, usar ventana deslizante o caché.</li>
        <li><strong>Trazar el código a mano con un ejemplo pequeño y un caso borde:</strong> verifica índices, condiciones de parada y complejidad final en tiempo y espacio.</li>
      </ol>

      <div class="callout">
        <div class="callout-title">No optimices a ciegas sin entender los límites de <em>n</em></div>
        <p>En entrevistas, el tamaño máximo de <em>n</em> es una pista directa: si <code>n ≤ 10⁵</code>, necesitas <code>O(n)</code> o <code>O(n log n)</code> (un algoritmo <code>O(n²)</code> excederá el tiempo límite); si <code>n ≤ 20</code>, probablemente se espera recursividad con <em>backtracking</em>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Comunica tu razonamiento en voz alta</div>
        <p>Las entrevistas técnicas evalúan cómo piensas y colaboras ante un problema desconocido, no solo si memorizaste el resultado final. Verbalizar los compromisos tiempo-espacio y probar casos borde suma tanto como el código mismo.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e16-17"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-18"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-19"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-20"></div>
    `
  },
  {
    id: "m16-resumen",
    title: "Resumen del Módulo 16",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 16: Algoritmos y Estructuras de Datos</h1>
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
  }
];
