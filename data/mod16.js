/**
 * Módulo 16 (Extra / Profesional): Algoritmos y Estructuras de Datos.
 */
window.MOD16_DATA = [
  {
    id: "m16-leccion-1",
    title: "Lección 1. Complejidad (Big-O)",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 1: Complejidad (Big-O)</h1>
      <p>
        Medir un algoritmo en segundos exactos depende de tu CPU o navegador. La notación <strong>Big-O</strong> mide cómo <strong>crece</strong> el número de operaciones (tiempo o memoria) cuando crece el tamaño de los datos <code>n</code>: <code>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)</code>.
      </p>

      <h2>1.1 Por qué importa $O(n^2)$ vs. $O(n \log n)$ vs. $O(1)$</h2>
      <p>
        Con 10 elementos casi cualquier algoritmo parece instantáneo. Pero si <code>n = 100.000</code>: un algoritmo $O(1)$ hace ~1 operación, $O(n \log n)$ hace ~1.7 millones, y $O(n^2)$ hace <strong>10.000 millones</strong> de operaciones (colapsando el programa).
      </p>

      <h2>1.2 Complejidad de las estructuras que ya conoces</h2>
      <p>
        Un acceso por índice (<code>lista[i]</code>) o buscar en un <code>set</code>/<code>dict</code> es <code>O(1)</code>. Un bucle simple sobre <code>n</code> elementos es <code>O(n)</code>. Dos bucles anidados son <code>O(n²)</code>. Dividir el problema a la mitad en cada paso (búsqueda binaria) es <code>O(log n)</code>.
      </p>
      <div class="callout">
        <div class="callout-title">Trampa común: <code>x in lista</code> vs. <code>x in conjunto</code></div>
        <p>Buscar con <code>in</code> en una lista recorre elemento a elemento (<code>O(n)</code>). Hacer <code>pop(0)</code> o <code>insert(0, x)</code> en una lista también cuesta <code>O(n)</code> porque desplaza todos los elementos.</p>
      </div>

      <div id="m16-bigo-chart" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="timeit_comparacion.py" spellcheck="false">import timeit

lista = list(range(10_000))
conjunto = set(lista)

t_lista = timeit.timeit("9999 in lista", globals=globals(), number=1000)
t_set = timeit.timeit("9999 in conjunto", globals=globals(), number=1000)
print(f"Lista: {t_lista:.5f}s | Set: {t_set:.5f}s")</textarea>
      </div>

      <div id="m16-bigo-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e16-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-2"></div>
    `
  },
  {
    id: "m16-leccion-2",
    title: "Lección 2. Estructuras de datos lineales",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 2: Estructuras lineales</h1>
      <p>
        Elegir la estructura correcta determina la velocidad de tu programa:
      </p>

      <h2>2.1 Pilas (LIFO) vs. Colas (FIFO) con <code>collections.deque</code></h2>
      <p>
        Una <strong>pila (LIFO)</strong> saca siempre el último elemento en entrar usando <code>list.append()</code> y <code>list.pop()</code> en <code>O(1)</code>.
        Para una <strong>cola (FIFO)</strong>, <code>list.pop(0)</code> es <code>O(n)</code> porque obliga a mover toda la lista en memoria; en cambio, <code>collections.deque</code> está implementado como bloques doblemente enlazados, logrando <code>append()</code> y <code>popleft()</code> en <strong><code>O(1)</code></strong> real.
      </p>

      <h2>2.2 Listas enlazadas, tablas hash y heaps</h2>
      <p>
        Las <strong>listas enlazadas</strong> conectan nodos mediante referencias (<code>self.sig</code>); los <strong>diccionarios</strong> usan tablas hash (<code>hash(clave)</code> → cubeta); y <code>heapq</code> mantiene siempre el elemento mínimo en el índice <code>0</code> para colas de prioridad.
      </p>
      <div class="callout">
        <div class="callout-title">Error típico: usar <code>list.pop(0)</code> en colas o BFS</div>
        <p>Si tu cola tiene 50.000 elementos y usas <code>list.pop(0)</code> dentro de un bucle, tu algoritmo se vuelve $O(n^2)$ sin que te des cuenta. Usa siempre <code>collections.deque</code>.</p>
      </div>

      <div id="m16-linear-viz" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="deque_heapq.py" spellcheck="false">from collections import deque
import heapq

cola = deque(["cliente1", "cliente2"])
cola.append("cliente3")
print("Atendido:", cola.popleft(), "| Quedan:", list(cola))

prioridades = [5, 1, 8, 3]
heapq.heapify(prioridades)
print("Menor prioridad:", heapq.heappop(prioridades))</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e16-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-6"></div>
    `
  },
  {
    id: "m16-leccion-3",
    title: "Lección 3. Búsqueda y ordenamiento",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 3: Búsqueda y ordenamiento</h1>
      <p>
        La <strong>búsqueda binaria</strong> (<code>O(log n)</code>) descarta la mitad del arreglo en cada paso (en Python existe el módulo estándar <code>bisect</code>), pero exige que la lista esté previamente ordenada.
      </p>

      <h2>3.1 Algoritmos $O(n^2)$ vs. $O(n \log n)$ y Timsort</h2>
      <p>
        Algoritmos simples como Burbuja, Selección e Inserción tardan <code>O(n²)</code>, mientras que <strong>Merge Sort</strong> y <strong>Quicksort</strong> logran <code>O(n log n)</code> mediante divide y vencerás.
        En producción usa siempre <code>sorted()</code> / <code>.sort()</code>, que implementan <strong>Timsort</strong> (estable y altamente optimizado en C).
      </p>
      <div class="callout">
        <div class="callout-title">Trampa en entrevistas: búsqueda binaria con rango infinito</div>
        <p>Si olvidas actualizar <code>izq = medio + 1</code> o <code>der = medio - 1</code>, tu <code>while izq &lt;= der:</code> caerá en un bucle infinito cuando el elemento no exista.</p>
      </div>

      <h2>3.2 Animador paso a paso de ordenamiento</h2>
      <div id="m16-sort-anim" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="bisect_demo.py" spellcheck="false">import bisect

ordenados = [10, 20, 30, 40, 50]
pos = bisect.bisect_left(ordenados, 35)
print("Posición para insertar 35:", pos)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e16-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-9"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-10"></div>
    `
  },
  {
    id: "m16-leccion-4",
    title: "Lección 4. Árboles",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 4: Árboles y BST</h1>
      <p>
        Un árbol representa jerarquías (raíz, hijos, hojas, altura). En un <strong>Árbol Binario de Búsqueda (BST)</strong>, todo hijo izquierdo es menor que su nodo padre y todo hijo derecho es mayor.
      </p>

      <h2>4.1 Recorridos recursivos y por niveles</h2>
      <p>
        Sus recorridos clásicos son: <strong>inorden</strong> (izq → raíz → der, devuelve valores ordenados), <strong>preorden</strong>, <strong>postorden</strong> y <strong>por niveles</strong> (usando una cola <code>deque</code>).
        Si insertas datos ya ordenados en un BST simple, se degenera en una lista de altura <code>n</code>; por eso existen árboles autobalanceados como AVL o Rojo-Negro.
      </p>
      <div class="callout">
        <div class="callout-title">Error típico en árboles: olvidar el caso base <code>if nodo is None:</code></div>
        <p>Toda función recursiva sobre un árbol debe comprobar primero si <code>nodo is None</code> antes de leer <code>nodo.izq</code> o <code>nodo.der</code>, o lanzará <code>AttributeError</code>.</p>
      </div>

      <h2>4.2 Explorador interactivo de BST</h2>
      <div id="m16-bst-viz" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="bst_ejemplo.py" spellcheck="false">class Nodo:
    def __init__(self, val):
        self.val = val
        self.izq = None
        self.der = None

def inorden(nodo):
    if nodo:
        inorden(nodo.izq)
        print(nodo.val, end=" ")
        inorden(nodo.der)

raiz = Nodo(10)
raiz.izq, raiz.der = Nodo(5), Nodo(15)
inorden(raiz)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e16-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-12"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-13"></div>
    `
  },
  {
    id: "m16-leccion-5",
    title: "Lección 5. Grafos (BFS y DFS)",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 5: Grafos</h1>
      <p>
        Un grafo modela relaciones arbitrarias mediante <strong>nodos</strong> y <strong>aristas</strong> (dirigidas o no, con o sin pesos), representándose normalmente como un diccionario de <strong>listas de adyacencia</strong>.
      </p>

      <h2>5.1 BFS (cola FIFO) vs. DFS (pila / recursión)</h2>
      <table>
        <thead><tr><th>Algoritmo</th><th>Estructura</th><th>Uso principal</th></tr></thead>
        <tbody>
          <tr><td><strong>BFS</strong> (Anchura)</td><td>Cola FIFO (<code>deque</code>)</td><td>Camino más corto en grafos sin pesos; exploración capa por capa.</td></tr>
          <tr><td><strong>DFS</strong> (Profundidad)</td><td>Pila o recursividad</td><td>Detectar ciclos, recorrer componentes conexos (islas) y backtracking.</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-title">Error crítico en grafos: olvidar el conjunto <code>visitados</code></div>
        <p>Si un grafo tiene ciclos (ej. A ↔ B) y no marcas cada nodo en un <code>set</code> <strong>al encolarlo</strong>, entrarás en un bucle infinito.</p>
      </div>

      <h2>5.2 Visualizador BFS vs. DFS</h2>
      <div id="m16-graph-viz" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="bfs_grafo.py" spellcheck="false">from collections import deque

grafo = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
visitados = {"A"}
cola = deque(["A"])
orden = []
while cola:
    actual = cola.popleft()
    orden.append(actual)
    for vecino in grafo[actual]:
        if vecino not in visitados:
            visitados.add(vecino)
            cola.append(vecino)
print("BFS:", orden)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e16-14"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-15"></div>
      <div class="exercise-mount" data-exercise-id="ej-e16-16"></div>
    `
  },
  {
    id: "m16-leccion-6",
    title: "Lección 6. Técnicas de resolución y entrevistas",
    isSub: true,
    html: `
      <h1>Módulo 16 (Extra / Profesional) · Lección 6: Técnicas y problemas de entrevista</h1>
      <p>
        Para resolver problemas algorítmicos bajo presión sigue siempre estos 5 pasos: (1) entender restricciones, (2) probar ejemplos pequeños, (3) plantear fuerza bruta, (4) optimizar usando patrones (<strong>dos punteros</strong>, <strong>ventana deslizante</strong>, <strong>divide y vencerás</strong>, <strong>programación dinámica</strong> o <strong>backtracking</strong>), y (5) probar casos límite (lista vacía, 1 elemento, negativos).
      </p>

      <h2>6.1 Dos punteros y programación dinámica</h2>
      <div class="code-playground">
        <textarea class="code-editor" data-file="dos_punteros_dp.py" spellcheck="false">def es_palindromo(s):
    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return False
        i += 1
        j -= 1
    return True

print("reconocer:", es_palindromo("reconocer"))</textarea>
      </div>

      <h2>6.2 Banco de problemas tipo entrevista (E16.17 – E16.20)</h2>
      <div class="callout">
        <div class="callout-title">Tests ocultos con límite de tiempo</div>
        <p>Los ejercicios E16.17 a E16.20 incluyen casos ocultos de gran tamaño: una solución cuadrática <code>O(n²)</code> agotará el tiempo límite.</p>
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
