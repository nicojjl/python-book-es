window.MOD2_PART2 = [
  {
    id: "m2-leccion-3",
    title: "Lección 3. Organizar una lista",
    isSub: false,
    html: `
      <h1>Lección 3 — Organizar una lista</h1>
      <p>
        Supón que acabas de descargar una lista de 500 usuarios desde una base de datos y necesitas mostrarla en pantalla ordenada alfabéticamente. ¿Deberías reordenar la lista original destruyendo el orden cronológico en el que llegaron, o generar una vista ordenada temporalmente? ¿Y qué pasa si algunos nombres empiezan con mayúscula (<code>"Ana"</code>) y otros con minúscula (<code>"bernardo"</code>)?
      </p>
      <p>
        En esta lección veremos cómo organiza Python las listas por dentro usando orden lexicográfico Unicode, la diferencia crucial entre mutar con <code>sort()</code> y copiar con <code>sorted()</code>, cómo personalizar el criterio con <code>key=</code> y por qué ordenar tipos mezclados falla.
      </p>

      <h2>3.1 Orden lexicográfico ASCII/Unicode y el parámetro <code>key=</code></h2>
      <p>
        Cuando Python compara dos cadenas de texto para ordenarlas, no aplica las reglas del diccionario español sino sus códigos numéricos <strong>Unicode / ASCII</strong> carácter por carácter. En esa tabla, todas las letras mayúsculas (<code>"A"</code>=65 ... <code>"Z"</code>=90) aparecen <strong>antes</strong> que todas las minúsculas (<code>"a"</code>=97 ... <code>"z"</code>=122), por lo que <code>"Zorro" &lt; "abaco"</code> evalúa a <code>True</code>.
      </p>
      <p>
        Para ordenar ignorando mayúsculas y minúsculas, o para ordenar palabras por su longitud en lugar del orden alfabético, pasamos una función en el parámetro <code>key=</code> (por ejemplo <code>key=str.lower</code> o <code>key=len</code>). Python llama a esa función sobre cada elemento únicamente para decidir su posición, sin modificar los textos originales.
      </p>

      <div class="code-playground" data-filename="orden_unicode_y_key.py">
        <textarea class="code-editor" spellcheck="false">nombres = ["carlos", "Ana", "bernardo", "Zoe"]
print("Orden ASCII estricto:", sorted(nombres))
print("Ignorando mayúsculas:", sorted(nombres, key=str.lower))
print("Por longitud (inverso):", sorted(nombres, key=len, reverse=True))</textarea>
      </div>

      <p>
        En la línea 2, <code>"Ana"</code> y <code>"Zoe"</code> aparecen delante de <code>"bernardo"</code> porque sus códigos ASCII iniciales (65 y 90) son menores que el de <code>"b"</code> (98). En la línea 3, <code>key=str.lower</code> compara internamente <code>"ana"</code>, <code>"bernardo"</code>, <code>"carlos"</code> y <code>"zoe"</code>, devolviendo los valores originales exactamente en orden alfabético humano.
      </p>
      <p>
        De igual modo, en la línea 4 combinamos <code>key=len</code> con <code>reverse=True</code>: Python calcula la longitud de cada nombre (<code>"Zoe"</code>=3, <code>"Ana"</code>=3, <code>"carlos"</code>=6, <code>"bernardo"</code>=8) y coloca primero el más largo. Fíjate en que cuando dos elementos empatan en longitud (como <code>"Ana"</code> y <code>"Zoe"</code>), el algoritmo de Python (<em>Timsort</em>) conserva el orden relativo que tenían originalmente, una propiedad valiosa conocida como <strong>ordenamiento estable</strong>.
      </p>

      <div class="interactive-widget" id="m2-sort-stepper">
        <div class="widget-title">Visualizador animado de ordenamiento paso a paso</div>
        <div class="demo-controls">
          <select id="m2-stepper-dataset" class="code-btn" aria-label="Tipo de datos">
            <option value="text">Texto: ["bmw", "audi", "toyota", "subaru"]</option>
            <option value="nums">Números: [42, 15, 88, 7, 23]</option>
          </select>
          <button type="button" class="code-btn" id="m2-stepper-rev">reverse=False</button>
          <button type="button" class="code-btn btn-viz-add" id="m2-stepper-play">▶ Animar paso a paso</button>
          <button type="button" class="code-btn" id="m2-stepper-pause">⏸ Pausar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m2-stepper-next">⏭ Siguiente paso</button>
          <button type="button" class="code-btn" id="m2-stepper-reset">↺ Reiniciar</button>
        </div>
        <div class="list-visualizer" id="m2-stepper-cells"></div>
        <div class="demo-code-line" id="m2-stepper-explain">Pulsa "▶ Animar paso a paso" o "⏭ Siguiente paso" para comenzar.</div>
      </div>

      <h2>3.2 <code>sort()</code> (permanente, devuelve <code>None</code>) vs. <code>sorted()</code> (copia)</h2>
      <p>
        El método <code>lista.sort()</code> ordena los elementos <strong>en el mismo objeto en memoria</strong> (<em>in-place</em>), destruyendo el orden anterior y devolviendo <code>None</code> como señal explícita de que mutó la lista original.
        Por el contrario, la función integrada <code>sorted(iterable)</code> crea y devuelve una <strong>lista nueva</strong> ordenada, dejando intacta la lista original.
      </p>

      <div class="code-playground" data-filename="sort_vs_sorted.py">
        <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota", "subaru"]
copia = sorted(autos)
print("sorted() devuelve:", copia)
print("Original intacta:", autos)

retorno = autos.sort()
print("sort() devuelve:", retorno, "| Original mutada:", autos)</textarea>
      </div>

      <p>
        Observa la salida de la línea 7: <code>autos.sort()</code> devuelve <code>None</code>. Si cometes el error clásico de escribir <code>autos = autos.sort()</code>, sobrescribes tu etiqueta <code>autos</code> con <code>None</code> y pierdes el acceso a la lista para siempre.
      </p>
      <p>
        ¿Por qué diseñó Guido van Rossum <code>sort()</code> para devolver <code>None</code>? Precisamente para seguir el principio explícito de Python: si un método modifica la estructura en memoria, no devuelve una copia, evitando que confundas una mutación permanente con la creación de una lista nueva. Si necesitas conservar los datos originales sin tocarlos (por ejemplo, para mostrar un ranking temporal en pantalla), usa siempre <code>sorted(autos)</code>.
      </p>

      <div class="interactive-widget" id="m2-sort-demo">
        <div class="widget-title">Demo interactiva: <code>sort()</code> vs. <code>sorted()</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-sort-op="sorted">sorted(autos)</button>
          <button type="button" class="code-btn btn-viz-mod" data-sort-op="sort">autos.sort()</button>
          <button type="button" class="code-btn btn-viz-mod" data-sort-op="sort-rev">autos.sort(reverse=True)</button>
          <button type="button" class="code-btn" data-sort-op="reset">↺ Reiniciar</button>
        </div>
        <div class="sort-row-label">Lista original <code>autos</code>: <span id="m2-sort-orig-badge"></span></div>
        <div class="list-visualizer" id="m2-sort-orig-cells"></div>
        <div class="sort-row-label">Resultado devuelto:</div>
        <div class="list-visualizer" id="m2-sort-res-cells"></div>
        <div class="demo-code-line" id="m2-sort-output">Elige una operación para comparar el efecto.</div>
      </div>

      <h2>3.3 Error deliberado: <code>TypeError</code> en listas mixtas</h2>
      <p>
        ¿Qué sucede si intentas ordenar una lista que mezcla números y texto, como <code>[1, "a"]</code>? Python rechaza comparar peras con manzanas y lanza un <code>TypeError</code>:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>orden_mixto.py (Traceback real)</span><span>TypeError</span></div>
        <pre><code>Traceback (most recent call last):
  File "orden_mixto.py", line 1, in &lt;module&gt;
    sorted([1, "a"])
TypeError: '&lt;' not supported between instances of 'str' and 'int'</code></pre>
      </div>

      <h2>3.4 Invertir con <code>reverse()</code> y medir con <code>len()</code></h2>
      <p>
        El método <code>lista.reverse()</code> da la vuelta a los elementos tal como están en ese instante (sin ordenar alfabéticamente) y también muta la lista devolviendo <code>None</code>. Por su parte, <code>len(lista)</code> consulta el atributo interno de tamaño en tiempo constante <code>O(1)</code>.
      </p>

      <div class="code-playground" data-filename="reverse_y_len.py">
        <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota", "subaru"]
autos.reverse()
print("Invertida (sin ordenar):", autos)
print("Cantidad de elementos:", len(autos))</textarea>
      </div>

      <p>
        Llamar una segunda vez a <code>autos.reverse()</code> restaura exactamente el orden original. Recuerda que <code>len(autos)</code> también funciona con cadenas, diccionarios y conjuntos, devolviendo siempre un entero mayor o igual a cero que refleja el tamaño exacto en ese instante sin recorrer los elementos uno por uno.
      </p>

      <div class="callout">
        <div class="callout-title">Trampa clásica: <code>autos = autos.sort()</code> destruye la lista</div>
        <p>
          Tanto <code>list.sort()</code> como <code>list.reverse()</code> mutan en sitio y devuelven <code>None</code>. Nunca asignes su valor de retorno a la variable original.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>sorted()</code> funciona con cualquier iterable, <code>sort()</code> solo con listas</div>
        <p>
          Puedes pasar una cadena, una tupla o un conjunto a <code>sorted()</code> y siempre obtendrás una nueva <code>list</code> ordenada; en cambio, <code>.sort()</code> solo existe en listas.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Ordenar números guardados como texto (<code>"10" &lt; "2"</code>)</div>
        <p>
          Si tus números están guardados como cadenas (<code>["10", "2", "1"]</code>), ordenarlos alfabéticamente pondrá <code>"10"</code> antes que <code>"2"</code>. Usa <code>key=int</code> o conviértelos a enteros primero.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-10"></div>
    `
  },
  {
    id: "m2-leccion-4",
    title: "Lección 4. Evitar errores de índice (IndexError)",
    isSub: false,
    html: `
      <h1>Lección 4 — Evitar errores de índice (IndexError)</h1>
      <p>
        Imagina que tu programa funciona perfectamente durante semanas mostrando el último pedido del día con <code>pedidos[-1]</code>. Un domingo por la mañana no entra ningún pedido, la lista llega vacía (<code>[]</code>) y toda la aplicación se cae con un error rojo en pantalla.
      </p>
      <p>
        El <code>IndexError: list index out of range</code> es el fallo más habitual al trabajar con listas en producción. Aprender a leer su anatomía, entender los límites positivos y negativos y aplicar patrones defensivos convertirá un fallo frecuente en un problema resuelto para siempre.
      </p>

      <h2>4.1 Anatomía real del <code>IndexError</code> (listas vacías y off-by-one)</h2>
      <p>
        Toda lista de longitud <code>n</code> tiene exactamente <code>n</code> índices positivos válidos (<code>0</code> hasta <code>n - 1</code>) y <code>n</code> índices negativos válidos (<code>-n</code> hasta <code>-1</code>). El error ocurre principalmente por dos motivos:
      </p>
      <ul>
        <li><strong>Desfase por uno (<em>off-by-one</em>):</strong> usar <code>lista[len(lista)]</code> creyendo que el último índice coincide con la longitud. Si <code>len(lista) == 3</code>, el máximo índice válido es <code>2</code>.</li>
        <li><strong>Lista vacía (<code>[]</code>):</strong> cuando <code>len(lista) == 0</code>, no existe ningún índice válido, ni siquiera <code>0</code> ni <code>-1</code>.</li>
      </ul>

      <div class="code-block">
        <div class="code-block-header"><span>error_indice.py (Traceback real)</span><span>IndexError</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_indice.py", line 2, in &lt;module&gt;
    print(motos[3])
          ~~~~~^^^
IndexError: list index out of range</code></pre>
      </div>

      <p>
        Al leer este traceback, localiza primero el tipo de error en la última línea (<code>IndexError</code>), sube a la línea señalada (<code>motos[3]</code>) e inspecciona justo antes cuál era el contenido y longitud reales de la lista mediante <code>print(motos, len(motos))</code>.
      </p>

      <div class="code-playground" data-filename="provocar_index_error.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki"]
print("Longitud:", len(motos), "| Último válido:", len(motos) - 1)
print(motos[3])  # Provoca IndexError deliberadamente</textarea>
      </div>

      <p>
        En la línea 2 vemos que la longitud es <code>3</code>, así que el último índice positivo válido es <code>2</code>. Al intentar evaluar <code>motos[3]</code> en la línea 3, la PVM comprueba que <code>3 &gt;= len(motos)</code> y detiene inmediatamente el script.
      </p>
      <p>
        Observa que el error aparece con mucha frecuencia cuando calculas un índice a partir de otra operación —por ejemplo, <code>ultimo = motos[len(motos)]</code>— o cuando supones que una lista devuelta por una búsqueda siempre traerá al menos un resultado. Acostúmbrate a verificar los extremos (<code>0</code>, <code>len - 1</code> y lista vacía <code>[]</code>) antes de dar por terminado cualquier programa que trabaje con listas.
      </p>

      <div class="interactive-widget" id="m2-bounds-lab"></div>

      <h2>4.2 Patrones defensivos: <em>truthiness</em> (<code>if lista:</code>) y validación de rango</h2>
      <p>
        En Python, una lista vacía <code>[]</code> se evalúa como falsa (<em>falsy</em>) y cualquier lista con al menos un elemento se evalúa como verdadera (<em>truthy</em>). Por eso, la forma idiomática de proteger un acceso al primer o último elemento no es escribir <code>if len(lista) &gt; 0:</code>, sino simplemente <code>if lista:</code>.
      </p>
      <p>
        Cuando recibas un índice variable <code>i</code> (por ejemplo desde la entrada de un usuario) y quieras aceptar tanto positivos como negativos de forma segura, comprueba la condición completa de rango: <code>-len(lista) &lt;= i &lt; len(lista)</code>.
      </p>

      <div class="code-playground" data-filename="patrones_defensivos.py">
        <textarea class="code-editor" spellcheck="false">pedidos = []
if pedidos:
    print("Último pedido:", pedidos[-1])
else:
    print("Sin pedidos hoy (lista vacía protegida).")

lenguajes = ["python", "rust", "go"]
for i in [-4, -1, 2, 3]:
    if -len(lenguajes) <= i < len(lenguajes):
        print(f"Índice {i} válido -> {lenguajes[i]}")
    else:
        print(f"Índice {i} fuera de rango (len={len(lenguajes)})")</textarea>
      </div>

      <p>
        En las líneas 1 a 5, <code>if pedidos:</code> detecta al instante que la lista está vacía y ejecuta la rama segura <code>else</code> sin lanzar <code>IndexError</code>. En las líneas 8 a 12, el bucle prueba cuatro índices extremos: <code>-1</code> y <code>2</code> cumplen <code>-3 &lt;= i &lt; 3</code>, mientras que <code>-4</code> y <code>3</code> son filtrados antes de tocar la lista.
      </p>

      <h2>4.3 Alternativa segura con slicing y <code>try / except</code></h2>
      <p>
        Curiosamente, mientras la indexación directa <code>lista[10]</code> falla con <code>IndexError</code>, el <em>slicing</em> <code>lista[10:11]</code> nunca falla: simplemente devuelve una lista vacía <code>[]</code> si el rango queda fuera. Y cuando la ausencia de un índice sea excepcional, siempre puedes capturar <code>IndexError</code> explícitamente con <code>try / except</code>.
      </p>

      <div class="code-playground" data-filename="slicing_seguro.py">
        <textarea class="code-editor" spellcheck="false">colores = ["rojo", "verde"]
print("Slicing fuera de rango:", colores[10:15])  # Devuelve [] sin error

try:
    print(colores[5])
except IndexError:
    print("Capturado IndexError de forma controlada.")</textarea>
      </div>

      <p>
        En la línea 2, aunque la lista solo tiene dos elementos, el rango de slicing <code>10:15</code> se recorta automáticamente a los límites disponibles y produce <code>[]</code> sin interrumpir el programa. En las líneas 4 a 7, en cambio, la indexación directa <code>colores[5]</code> sí dispara <code>IndexError</code>, pero el bloque <code>except IndexError:</code> atrapa el fallo y permite que el script continúe con un mensaje claro para el usuario.
      </p>
      <p>
        Combinar comprobaciones previas (<code>if lista:</code> y <code>-len &lt;= i &lt; len</code>) con un buen manejo de casos vacíos garantiza que tus programas no colapsen ante datos inesperados. Antes de cerrar cada función o script que procese listas, pregúntate siempre: "¿qué pasará si esta lista llega vacía o con un solo elemento?".
      </p>

      <div class="callout">
        <div class="callout-title">Trampa común: usar <code>lista[-1]</code> sin comprobar si está vacía</div>
        <p>
          Aunque <code>lista[-1]</code> funciona para cualquier lista de tamaño 1 o mayor, sobre <code>[]</code> siempre fallará. Protégelo con <code>if lista:</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al borrar elementos mientras recorres por índice</div>
        <p>
          Si recorres con <code>for i in range(len(lista)):</code> y dentro haces <code>lista.pop()</code> o <code>del lista[i]</code>, la lista se encoge y los últimos valores de <code>i</code> provocarán <code>IndexError</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Prefiere <code>if lista:</code> frente a <code>if len(lista) &gt; 0:</code></div>
        <p>
          Según PEP 8, aprovechar la evaluación booleana directa de secuencias vacías es más limpio, más legible y más pythónico. Además, evita cálculos innecesarios de longitud y deja claro de inmediato que solo te importa saber si existen elementos disponibles para procesar.
        </p>
      </div>

      <div class="interactive-widget" id="m2-index-game">
        <div class="widget-title">Juego: ¿Funciona o da <code>IndexError</code>?</div>
        <div class="demo-code-line" id="m2-game-prompt"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-guess="ok">✅ Funciona</button>
          <button type="button" class="code-btn" data-guess="err">❌ Da IndexError</button>
          <button type="button" class="code-btn" id="m2-game-next">Siguiente reto →</button>
        </div>
        <div id="m2-game-feedback" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-11"></div>
    `
  },
  {
    id: "m2-resumen",
    title: "Resumen del Módulo 2",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 2</h1>
      <p>
        En este módulo aprendiste a almacenar, modificar, ordenar y depurar colecciones de datos mediante
        listas en Python.
      </p>

      <h2>Insignias del Módulo 2</h2>
      <div class="badge-grid" id="m2-badges">
        <div class="mod-badge" data-badge="dueno">
          <div class="mod-badge-title">🏅 Dueño de la lista</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 2.</div>
        </div>
        <div class="mod-badge" data-badge="organizador">
          <div class="mod-badge-title">🧭 Organizador</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 2.</div>
        </div>
        <div class="mod-badge" data-badge="cazador">
          <div class="mod-badge-title">🛡️ Cazador de IndexError</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 3-11 en la Lección 4.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) de Listas</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m2-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m2-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table id="m2-cheat-table">
        <thead>
          <tr>
            <th>Operación</th>
            <th>Sintaxis</th>
            <th>Efecto</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Acceder</td><td><code>lista[0]</code> / <code>lista[-1]</code></td><td>Obtiene el primero / último elemento.</td></tr>
          <tr><td>Modificar</td><td><code>lista[i] = val</code></td><td>Reemplaza el valor en el índice <code>i</code>.</td></tr>
          <tr><td>Agregar al final</td><td><code>lista.append(val)</code></td><td>Añade <code>val</code> al final de la lista.</td></tr>
          <tr><td>Insertar</td><td><code>lista.insert(i, val)</code></td><td>Inserta <code>val</code> en la posición <code>i</code>.</td></tr>
          <tr><td>Borrar por índice</td><td><code>del lista[i]</code></td><td>Elimina el elemento sin devolverlo.</td></tr>
          <tr><td>Extraer</td><td><code>lista.pop([i])</code></td><td>Elimina y devuelve el último (o índice <code>i</code>).</td></tr>
          <tr><td>Borrar por valor</td><td><code>lista.remove(val)</code></td><td>Elimina la primera aparición de <code>val</code>.</td></tr>
          <tr><td>Ordenar permanente</td><td><code>lista.sort([reverse=True])</code></td><td>Ordena la lista original en el sitio.</td></tr>
          <tr><td>Ordenar temporal</td><td><code>sorted(lista)</code></td><td>Devuelve una copia ordenada sin tocar la original.</td></tr>
          <tr><td>Invertir orden</td><td><code>lista.reverse()</code></td><td>Invierte el orden actual permanentemente.</td></tr>
          <tr><td>Longitud</td><td><code>len(lista)</code></td><td>Devuelve el número total de elementos.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod2-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Con qué índice se accede al primer elemento de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q1" value="a" /> <code>1</code></label>
            <label class="quiz-option"><input type="radio" name="m2q1" value="b" /> <code>0</code></label>
            <label class="quiz-option"><input type="radio" name="m2q1" value="c" /> <code>-1</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. ¿Qué devuelve <code>colores[-1]</code> en una lista no vacía?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q2" value="a" /> El primer elemento.</label>
            <label class="quiz-option"><input type="radio" name="m2q2" value="b" /> Un error de sintaxis.</label>
            <label class="quiz-option"><input type="radio" name="m2q2" value="c" /> El último elemento.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. ¿Qué método añade un elemento al final de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q3" value="a" /> <code>append()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q3" value="b" /> <code>add()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q3" value="c" /> <code>push()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué diferencia hay entre <code>del lista[0]</code> y <code>lista.pop(0)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q4" value="a" /> <code>del</code> borra toda la lista y <code>pop</code> no.</label>
            <label class="quiz-option"><input type="radio" name="m2q4" value="b" /> <code>pop(0)</code> devuelve el elemento eliminado para poder usarlo; <code>del</code> no.</label>
            <label class="quiz-option"><input type="radio" name="m2q4" value="c" /> No hay ninguna diferencia.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">5. Si un valor aparece dos veces y llamas a <code>lista.remove(val)</code>, ¿qué ocurre?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q5" value="a" /> Elimina todas las apariciones.</label>
            <label class="quiz-option"><input type="radio" name="m2q5" value="b" /> Elimina la última aparición.</label>
            <label class="quiz-option"><input type="radio" name="m2q5" value="c" /> Elimina únicamente la primera coincidencia.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">6. ¿Qué herramienta ordena una lista de forma temporal sin modificar la original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q6" value="a" /> <code>sorted(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m2q6" value="b" /> <code>lista.sort()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q6" value="c" /> <code>lista.reverse()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Qué hace <code>lista.reverse()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q7" value="a" /> Ordena alfabéticamente de la Z a la A.</label>
            <label class="quiz-option"><input type="radio" name="m2q7" value="b" /> Invierte el orden actual de los elementos de forma permanente.</label>
            <label class="quiz-option"><input type="radio" name="m2q7" value="c" /> Devuelve una copia invertida sin tocar la original.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">8. ¿Cómo obtienes la cantidad de elementos de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q8" value="a" /> <code>lista.size()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q8" value="b" /> <code>count(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m2q8" value="c" /> <code>len(lista)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">9. ¿Cuándo se produce un <code>IndexError: list index out of range</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q9" value="a" /> Al intentar acceder a un índice que no existe (o a <code>[-1]</code> en una lista vacía).</label>
            <label class="quiz-option"><input type="radio" name="m2q9" value="b" /> Al mezclar mayúsculas y minúsculas en un string.</label>
            <label class="quiz-option"><input type="radio" name="m2q9" value="c" /> Al usar <code>append()</code> en una lista vacía.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Si <code>items = ["a", "b", "c"]</code>, ¿qué índice tiene <code>"c"</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q10" value="a" /> <code>3</code></label>
            <label class="quiz-option"><input type="radio" name="m2q10" value="b" /> <code>2</code> (y también <code>-1</code>)</label>
            <label class="quiz-option"><input type="radio" name="m2q10" value="c" /> <code>1</code></label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
