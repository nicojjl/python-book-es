window.MOD2_PART2 = [
  {
    id: "m2-leccion-3",
    title: "Lección 3. Organizar una lista",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 2 · Lección 3: Organizar una lista</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m2-leccion-2">M2-L2 (Modificar listas)</a> y <a href="#m1-leccion-4">M1-L4 (Números)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Distinguir entre ordenar una lista permanentemente con <code>sort()</code> y crear una vista temporal con <code>sorted()</code>.</li>
            <li>Personalizar el orden con <code>reverse=True</code> y con funciones clave como <code>key=str.lower</code> o <code>key=len</code>.</li>
            <li>Invertir el orden actual de una lista con <code>reverse()</code> y medir su tamaño en tiempo constante con <code>len()</code>.</li>
            <li>Identificar por qué ordenar listas con tipos mezclados dispara un <code>TypeError</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que registras los puntajes de un torneo escolar o los precios de un almacén en el orden exacto en que llegaron. Ahora necesitas mostrar un ranking de mayor a menor en pantalla, pero sin destruir el orden cronológico original. Elegir entre <code>sort()</code> y <code>sorted()</code> evita que pierdas datos por accidente.
      </p>

      <h2>1. Orden Unicode y criterio personalizado con <code>key=</code></h2>
      <p>
        Cuando Python ordena textos, no usa el alfabeto español tradicional sino el código numérico <strong>Unicode / ASCII</strong> de cada carácter. En esa tabla todas las mayúsculas (<code>"A"</code> = 65 hasta <code>"Z"</code> = 90) van <strong>antes</strong> que todas las minúsculas (<code>"a"</code> = 97 hasta <code>"z"</code> = 122), por lo que <code>"Zoe"</code> aparece antes que <code>"ana"</code> si no indicas otro criterio.
      </p>
      <p>
        Para ordenar sin distinguir mayúsculas de minúsculas, o para ordenar palabras por su cantidad de letras, pasas una función en el parámetro <code>key=</code> (por ejemplo <code>key=str.lower</code> o <code>key=len</code>). Python aplica esa función solo para comparar posiciones y conserva los textos originales sin modificarlos. Además, el algoritmo interno de Python (<em>Timsort</em>) es <strong>estable</strong>: si dos elementos empatan en la clave, mantienen el orden relativo que tenían antes.
      </p>

      <div class="code-playground" data-filename="orden_unicode_y_key.py">
        <textarea class="code-editor" spellcheck="false">participantes = ["camilo", "Ana", "beatriz", "Zoe"]
print("Unicode estricto:", sorted(participantes))
print("Sin distinción:", sorted(participantes, key=str.lower))
print("Por largo (desc):", sorted(participantes, key=len, reverse=True))</textarea>
      </div>

      <p>
        En la línea 2, <code>"Ana"</code> y <code>"Zoe"</code> quedan al principio por empezar con mayúscula. En la línea 3, <code>key=str.lower</code> compara en minúsculas y devuelve el orden alfabético esperado. En la línea 4, <code>"Ana"</code> y <code>"Zoe"</code> empatan con 3 letras y conservan su orden original gracias a la estabilidad de Timsort.
      </p>
      <p>
        Fíjate en un detalle importante sobre la sintaxis de <code>key=</code>: pasamos el nombre de la función sin paréntesis (<code>key=str.lower</code> o <code>key=len</code>), nunca <code>key=len()</code>. Cuando omites los paréntesis, le entregas la herramienta a Python para que él la invoque automáticamente sobre cada elemento de la lista durante la comparación.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega tu propio nombre con inicial minúscula a <code>participantes</code> en <code>orden_unicode_y_key.py</code> y ejecuta de nuevo. Compara en qué posición aparece en la línea 2 (orden Unicode) frente a la línea 3 (<code>key=str.lower</code>) y comprueba si empata en largo con otro nombre en la línea 4.
        </p>
      </div>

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

      <h2>2. <code>sort()</code> permanente frente a <code>sorted()</code> temporal</h2>
      <p>
        El método <code>lista.sort()</code> reordena los elementos <strong>dentro del mismo objeto en memoria</strong> (<em>in-place</em>), destruye el orden previo y devuelve <code>None</code> para dejarte en claro que mutó la lista. En cambio, la función integrada <code>sorted(lista)</code> construye y devuelve una <strong>lista nueva</strong> ordenada, dejando intacta la original.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m2-3-a">Mira <code>sort_vs_sorted.py</code>. ¿Qué valor quedará guardado en la variable <code>retorno</code> de la línea 5 y cómo quedará <code>ciudades</code> al final?</label>
          <textarea id="pred-m2-3-a" class="predict-input" rows="2" placeholder="Anota qué devolverá ciudades.sort()..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>retorno</code> recibe <code>None</code> porque <code>.sort()</code> muta la lista directamente sin devolverla, y <code>ciudades</code> queda ordenada alfabéticamente.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="sort_vs_sorted.py">
        <textarea class="code-editor" spellcheck="false">ciudades = ["Valdivia", "Arica", "Temuco", "Iquique"]
vista = sorted(ciudades)
print("Vista sorted():", vista)
print("Original intacta:", ciudades)

retorno = ciudades.sort()
print("Retorno de sort():", retorno, "| Mutada:", ciudades)</textarea>
      </div>

      <p>
        Por ese diseño explícito, si necesitas conservar el orden original de llegada (por ejemplo, para reportes, boletas o auditorías), usa siempre <code>sorted()</code> y guarda su resultado en una variable nueva como <code>vista</code> o <code>ranking</code>. Reserva <code>.sort()</code> para cuando ya no te importa el orden previo y quieres ahorrar memoria ordenando la lista directamente en su lugar. Recuerda además que <code>sorted()</code> acepta cualquier colección iterable, mientras que <code>.sort()</code> es un método exclusivo de las listas.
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

      <h2>3. Invertir con <code>reverse()</code>, medir con <code>len()</code> y listas mixtas</h2>
      <p>
        El método <code>lista.reverse()</code> invierte el orden actual de los elementos tal como están —no los ordena alfabéticamente— y también muta en sitio devolviendo <code>None</code>. Si lo llamas dos veces seguidas, recuperas el orden inicial. Por su parte, <code>len(lista)</code> consulta el tamaño guardado internamente en tiempo constante <code>O(1)</code>.
      </p>

      <div class="code-playground" data-filename="reverse_y_len.py">
        <textarea class="code-editor" spellcheck="false">paradas = ["Valparaíso", "Viña del Mar", "Quilpué", "Limache"]
paradas.reverse()
print("Vuelta (invertida):", paradas)
print("Total de paradas:", len(paradas))</textarea>
      </div>

      <p>
        Finalmente, recuerda que ordenar exige comparar elementos entre sí con el operador <code>&lt;</code>. En una lista homogénea de precios o nombres, Python sabe siempre cuál va primero; pero si mezclas números y textos en la misma lista, no inventa una regla arbitraria y detiene el programa con <code>TypeError: '&lt;' not supported between instances of 'str' and 'int'</code>. Comprobar que todos tus elementos comparten el mismo tipo antes de llamar a <code>sorted()</code> o <code>sort()</code> evita este fallo de raíz:
      </p>

      <div class="code-playground" data-filename="orden_mixto.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">mezcla = [1, "a"]
print(sorted(mezcla))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: escribir <code>puntajes = puntajes.sort()</code></div>
        <p>
          Tanto <code>list.sort()</code> como <code>list.reverse()</code> mutan en sitio y devuelven <code>None</code>. Nunca reasignes su valor de retorno a tu variable o perderás la lista.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: ordenar números guardados como texto</div>
        <p>
          En orden alfabético de strings, <code>"10"</code> va antes que <code>"2"</code> porque compara el carácter <code>"1"</code> con <code>"2"</code>. Si tus precios o puntajes son strings, usa <code>key=int</code> o conviértelos primero a enteros (repaso de M1-L4).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 3: confundir <code>reverse()</code> con <code>sort(reverse=True)</code></div>
        <p>
          <code>reverse()</code> solo da vuelta el orden actual (el último pasa a ser el primero); <code>sort(reverse=True)</code> ordena de mayor a menor o de la Z a la A.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m2-l3">
        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">1. Necesitas mostrar una lista <code>precios</code> de menor a mayor en un resumen, pero conservando el orden original en <code>precios</code>. ¿Qué usas?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! sorted(precios) crea una lista nueva ordenada y deja la lista original sin cambios."><input type="radio" name="qm2l3_1" value="a" /> <code>sorted(precios)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: precios.sort() modifica precios permanentemente y devuelve None."><input type="radio" name="qm2l3_1" value="b" /> <code>precios.sort()</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: reverse() invierte el orden actual, no ordena de menor a mayor, y además muta la lista."><input type="radio" name="qm2l3_1" value="c" /> <code>precios.reverse()</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M1) ¿Qué devuelve <code>sorted(["10", "2", "9"])</code> sin parámetro <code>key=</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: eso ocurriría con enteros [10, 2, 9] o usando key=int, pero aquí son strings."><input type="radio" name="qm2l3_2" value="a" /> <code>["2", "9", "10"]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: todos los elementos son strings, así que Python sí puede compararlos sin TypeError."><input type="radio" name="qm2l3_2" value="b" /> Lanza <code>TypeError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Como son strings, se comparan carácter por carácter y '1' es menor que '2'."><input type="radio" name="qm2l3_2" value="c" /> <code>["10", "2", "9"]</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. Si <code>equipos = ["Ñublense", "Audax", "Cobresal"]</code> y ejecutas <code>equipos.reverse()</code>, ¿cómo queda <code>equipos</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: reverse() no ordena alfabéticamente; solo invierte las posiciones actuales."><input type="radio" name="qm2l3_3" value="a" /> <code>["Ñublense", "Cobresal", "Audax"]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Da vuelta la lista tal cual estaba: Cobresal pasa al inicio y Ñublense al final."><input type="radio" name="qm2l3_3" value="b" /> <code>["Cobresal", "Audax", "Ñublense"]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: reverse() muta la lista original; no la deja intacta."><input type="radio" name="qm2l3_3" value="c" /> Queda igual porque <code>reverse()</code> devuelve una copia.</label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li><code>sorted(lista)</code> devuelve una lista nueva ordenada y mantiene intacta la original.</li>
        <li><code>lista.sort()</code> y <code>lista.reverse()</code> modifican la lista en su sitio y devuelven <code>None</code>.</li>
        <li>Usa <code>reverse=True</code> para orden descendente y <code>key=str.lower</code> o <code>key=len</code> para criterios propios.</li>
        <li><code>len(lista)</code> entrega la cantidad de elementos en tiempo constante <code>O(1)</code>.</li>
        <li>Ordenar tipos incompatibles (como <code>int</code> y <code>str</code>) produce un <code>TypeError</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m2-leccion-4">Lección 4 (Evitar errores de índice)</a> aprenderás a leer el <code>IndexError</code> con calma y a comprobar límites válidos antes de que tu programa falle.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-3-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-10"></div>
    `
  },
  {
    id: "m2-leccion-4",
    title: "Lección 4. Evitar errores de índice (IndexError)",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 2 · Lección 4: Evitar errores de índice (IndexError)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m2-leccion-1">M2-L1 (Índices)</a>, <a href="#m2-leccion-3">M2-L3 (len)</a> y <a href="#m1-leccion-5">M1-L5 (Depuración)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Leer un <span lang="en">traceback</span> de <code>IndexError: list index out of range</code> e identificar la línea y el índice culpable.</li>
            <li>Calcular los límites exactos de índices positivos (<code>0..n-1</code>) y negativos (<code>-n..-1</code>) de cualquier lista.</li>
            <li>Comprobar si un índice cae dentro de rango mediante una expresión booleana con <code>len()</code>.</li>
            <li>Entender por qué un subrango con <em><span lang="en">slicing</span></em> (<code>lista[a:b]</code>) nunca lanza <code>IndexError</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que un tablero de horarios de micro muestra el último recorrido del día con <code>salidas[-1]</code> y funciona sin problemas de lunes a sábado. Un domingo feriado no hay salidas registradas, la lista llega vacía (<code>[]</code>) y toda la pantalla se cae con un <code>IndexError</code>. Entender los bordes de una lista te ahorrará el fallo más común al trabajar con colecciones.
      </p>

      <h2>1. Anatomía del <code>IndexError</code>: desfase por uno y listas vacías</h2>
      <p>
        Una lista de longitud <code>n</code> tiene exactamente <code>n</code> índices positivos válidos (de <code>0</code> a <code>n - 1</code>) y <code>n</code> índices negativos válidos (de <code>-n</code> a <code>-1</code>). El mensaje real de Python 3.12 —<code>IndexError: list index out of range</code>— aparece casi siempre por uno de estos dos descuidos:
      </p>
      <ul>
        <li><strong>Desfase por uno (<em>off-by-one</em>):</strong> pedir <code>lista[len(lista)]</code> pensando que el largo coincide con la última casilla. Si <code>len(recorridos)</code> es <code>3</code>, el último índice positivo es <code>2</code>.</li>
        <li><strong>Lista vacía (<code>[]</code>):</strong> cuando <code>len(lista)</code> es <code>0</code>, no existe ninguna casilla válida, ni siquiera <code>lista[0]</code> ni <code>lista[-1]</code>.</li>
      </ul>
      <p>
        Para depurarlo con el método del Módulo 0 y Módulo 1, mira la última línea del <span lang="en">traceback</span> (<code>IndexError</code>), ubica la expresión señalada con <code>^^^</code> y agrega un <code>print(lista, len(lista))</code> justo encima para ver qué tamaño tenía realmente la lista en ese instante.
      </p>

      <div class="code-playground" data-filename="provocar_index_error.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">recorridos = ["501", "506", "516"]
print("Largo:", len(recorridos), "| Último válido:", len(recorridos) - 1)
print(recorridos[3])</textarea>
      </div>

      <p>
        Al ejecutar <code>provocar_index_error.py</code>, la línea 2 confirma que el largo es <code>3</code> y el último índice positivo es <code>2</code>. Por eso la línea 3 detiene el programa con <code>IndexError: list index out of range</code>. El mismo mensaje aparece si pides un índice negativo demasiado pequeño, como <code>recorridos[-4]</code>, porque con tres elementos los negativos válidos llegan solo hasta <code>-3</code>.
      </p>
      <p>
        Usa el laboratorio deslizable de abajo para mover el índice desde <code>-5</code> hasta <code>5</code> y observar exactamente en qué casillas el acceso es seguro y en cuáles se enciende la alerta de fuera de rango.
      </p>

      <div class="interactive-widget" id="m2-bounds-lab"></div>

      <h2>2. Comprobar límites con <code>len()</code> sin adivinar</h2>
      <p>
        Antes de confiar en un índice calculado, puedes verificar si es válido usando una comparación encadenada con <code>len(lista)</code>. La expresión <code>-len(lista) &lt;= indice &lt; len(lista)</code> devuelve <code>True</code> tanto para índices positivos como negativos que existen, y <code>False</code> para cualquier valor fuera de rango (o para cualquier índice cuando la lista está vacía).
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m2-4-a">En <code>verificar_limites.py</code>, <code>turnos</code> tiene 3 elementos. ¿Qué devolverán las expresiones para los índices <code>-3</code>, <code>3</code> y para <code>vacia</code> con índice <code>-1</code>?</label>
          <textarea id="pred-m2-4-a" class="predict-input" rows="2" placeholder="Anota True o False para cada caso..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>-3</code> es válido (<code>True</code>, apunta al primero), <code>3</code> queda fuera (<code>False</code>, porque el límite superior es estricto <code>&lt; 3</code>) y en la lista vacía <code>-0 &lt;= -1 &lt; 0</code> da <code>False</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="verificar_limites.py">
        <textarea class="code-editor" spellcheck="false">turnos = ["mañana", "tarde", "noche"]
n = len(turnos)
print("Índice -3 válido:", -n <= -3 < n)
print("Índice  3 válido:", -n <= 3 < n)

vacia = []
print("Índice -1 en vacía:", -len(vacia) <= -1 < len(vacia))</textarea>
      </div>

      <p>
        Esta comprobación te da una brújula mental rápida: recuerda que el extremo izquierdo incluye <code>-n</code> (<code>&lt;=</code>) mientras el extremo derecho excluye <code>n</code> (<code>&lt;</code>). En el caso límite de una lista vacía (<code>n = 0</code>), la condición se convierte en <code>0 &lt;= indice &lt; 0</code>, que es imposible para cualquier número entero y devuelve siempre <code>False</code>.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>verificar_limites.py</code>, añade una línea que pruebe los índices <code>0</code>, <code>2</code> y <code>-4</code> sobre <code>turnos</code>. Antes de pulsar <strong>▶ Ejecutar</strong>, predice cuáles darán <code>True</code> y cuáles <code>False</code>; luego agrega un cuarto turno a la lista y observa cómo cambia el resultado para el índice <code>3</code>.
        </p>
      </div>

      <h2>3. Lectura segura con subrangos (<em>slicing</em>) y vista previa de defensa</h2>
      <p>
        Aunque pedir una sola casilla fuera de rango con <code>lista[10]</code> detiene el programa, pedir un subrango con dos puntos (<em>slicing</em>, que explorarás a fondo en el Módulo 3) como <code>lista[10:15]</code> nunca lanza <code>IndexError</code>: Python recorta automáticamente ambos extremos a los elementos disponibles y devuelve una lista vacía <code>[]</code> si no hay ninguno. Esta diferencia es clave cuando diseñas vistas parciales de un listado (por ejemplo, mostrar los primeros cinco resultados de una búsqueda aunque solo hayan llegado dos).
      </p>

      <div class="code-playground" data-filename="slicing_seguro.py">
        <textarea class="code-editor" spellcheck="false">colores = ["rojo", "verde"]
print("Primeros dos [0:2]:", colores[0:2])
print("Subrango fuera [10:15]:", colores[10:15])
print("Subrango en vacía [0:1]:", [][0:1])</textarea>
      </div>

      <details class="under-the-hood">
        <summary>🔎 Adelanto opcional: cómo protegerás accesos en módulos siguientes</summary>
        <p>
          En el <a href="#m4-leccion-1">Módulo 4 · Lección 1 (Sentencias <code>if</code>)</a> aprenderás a tomar decisiones según si una lista tiene elementos (<code>if pedidos:</code>), y en el <a href="#m9-leccion-3">Módulo 9 · Lección 3 (Excepciones)</a> verás cómo capturar un <code>IndexError</code> con <code>try / except</code>. No necesitas memorizar esa sintaxis todavía; aquí la dejamos solo como referencia visual:
        </p>
        <pre><code># Vista previa (Módulo 4): comprobar antes de indexar
if pedidos:
    print(pedidos[-1])

# Vista previa (Módulo 9): capturar un fallo excepcional
try:
    print(colores[5])
except IndexError:
    print("Índice fuera de rango.")</code></pre>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: usar <code>lista[len(lista)]</code> para el último elemento</div>
        <p>
          Si <code>len(lista)</code> es <code>4</code>, los índices llegan solo hasta <code>3</code>. Usa <code>lista[len(lista) - 1]</code> o simplemente <code>lista[-1]</code> cuando sepas que la lista no está vacía.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: olvidar que <code>pop()</code> o <code>del</code> achican la lista</div>
        <p>
          Si una lista tenía 4 elementos y eliminas uno con <code>pop()</code>, el índice <code>3</code> deja de existir de inmediato. Vuelve a pensar en el nuevo tamaño antes de indexar.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 3: asumir que <code>lista[-1]</code> nunca falla</div>
        <p>
          El índice <code>-1</code> evita errores por cambio de tamaño mientras haya al menos un elemento, pero sobre una lista vacía <code>[]</code> también produce <code>IndexError: list index out of range</code>.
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

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m2-l4">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. Tienes <code>dias = ["lunes", "martes", "miércoles", "jueves"]</code>. ¿Cuál es el rango exacto de índices válidos?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: los índices positivos nunca llegan hasta len(dias) (4); terminan en 3."><input type="radio" name="qm2l4_1" value="a" /> De <code>-4</code> a <code>4</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Con 4 elementos, los positivos van de 0 a 3 y los negativos de -4 a -1."><input type="radio" name="qm2l4_1" value="b" /> Positivos <code>0..3</code> y negativos <code>-4..-1</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: el índice 0 existe siempre que la lista tenga al menos un elemento."><input type="radio" name="qm2l4_1" value="c" /> Positivos <code>1..4</code> y negativos <code>-4..-1</code>.</label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M1) Cuando aparece un traceback en rojo con <code>IndexError: list index out of range</code>, ¿qué parte conviene leer primero?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! La última línea indica el tipo y causa del error, y justo arriba aparece el número de línea exacto."><input type="radio" name="qm2l4_2" value="a" /> La última línea (tipo y mensaje) y luego el número de línea señalado arriba.</label>
            <label class="quiz-option" data-feedback="Incorrecto: borrar la lista entera no te ayuda a entender qué índice quedó fuera de rango."><input type="radio" name="qm2l4_2" value="b" /> Reemplazar toda la lista por un string vacío.</label>
            <label class="quiz-option" data-feedback="Incorrecto: la primera línea suele ser solo el encabezado 'Traceback (most recent call last):'."><input type="radio" name="qm2l4_2" value="c" /> Solo la primera línea del mensaje.</label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. Si ejecutas <code>notas = [6.0, 5.5]</code> y luego <code>print(notas[5:8])</code>, ¿qué imprime Python?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: la indexación directa notas[5] lanza IndexError, pero un subrango con slicing no."><input type="radio" name="qm2l4_3" value="a" /> Lanza <code>IndexError</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: el slicing de una lista siempre devuelve otra lista, nunca None."><input type="radio" name="qm2l4_3" value="b" /> <code>None</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! El slicing recorta los extremos a los límites existentes y devuelve una lista vacía []."><input type="radio" name="qm2l4_3" value="c" /> <code>[]</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Una lista de largo <code>n</code> admite índices positivos <code>0..n-1</code> y negativos <code>-n..-1</code>.</li>
        <li>Pedir <code>lista[len(lista)]</code> o indexar <code>[]</code> dispara <code>IndexError: list index out of range</code>.</li>
        <li>Imprimir <code>print(lista, len(lista))</code> antes de la línea que falla expone al instante el tamaño real.</li>
        <li>La expresión <code>-len(lista) &lt;= i &lt; len(lista)</code> comprueba si cualquier índice <code>i</code> es válido.</li>
        <li>A diferencia de <code>lista[i]</code>, un subrango <code>lista[a:b]</code> fuera de límites devuelve <code>[]</code> sin fallar.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> repasa todas las operaciones en el <a href="#m2-resumen">Resumen del Módulo 2</a> y pon a prueba lo aprendido con el mini-quiz de 10 preguntas antes de pasar a bucles en el Módulo 3.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-3-11"></div>
      <div class="exercise-judge" data-exercise-id="ej-m2-4-2"></div>
    `
  },
  {
    id: "m2-resumen",
    title: "Resumen del Módulo 2",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 2 — Listas</h1>
      <p>
        En este módulo pasaste de guardar datos sueltos en variables individuales a trabajar con colecciones ordenadas y mutables mediante <strong>listas</strong> (<code>list</code>). Aprendiste a leer posiciones con índices positivos (desde <code>0</code>) y negativos (desde <code>-1</code>), a modificar elementos en vivo con <code>append()</code>, <code>insert()</code>, <code>del</code>, <code>pop()</code> y <code>remove()</code>, a organizar colecciones con <code>sort()</code>, <code>sorted()</code> y <code>reverse()</code>, y a diagnosticar el <code>IndexError: list index out of range</code> antes de que rompa un programa.
      </p>
      <p>
        Antes de avanzar al siguiente módulo, conviene fijar tres reglas de oro que evitarán la mayoría de los bugs al usar listas en proyectos reales. Primero, recuerda qué operaciones mutan la lista en su sitio y devuelven <code>None</code> (<code>append</code>, <code>insert</code>, <code>remove</code>, <code>sort</code>, <code>reverse</code>) frente a las que devuelven un valor útil (<code>pop</code>, <code>sorted</code>, <code>len</code>). Segundo, prefiere operar al final de la lista con <code>append()</code> y <code>pop()</code> porque cuestan tiempo constante <code>O(1)</code>, y reserva <code>insert(0, x)</code> o <code>pop(0)</code> para listas pequeñas. Tercero, cuando más adelante necesites copiar listas o entender qué pasa al escribir <code>otra = lista</code> (referencias, <code>is</code> frente a <code>==</code>, copia superficial y profunda), lo estudiarás en profundidad en el <a href="#m5-leccion-4">Módulo 5 · Lección 4</a>.
      </p>
      <p>
        Hasta aquí modificaste y leíste elementos uno por uno indicando su índice a mano. En el <a href="#m3-leccion-1">Módulo 3 (Bucles, Rangos y Tuplas)</a> darás el siguiente gran salto: recorrer listas de cualquier tamaño automáticamente con bucles <code>for</code>, generar secuencias con <code>range()</code> y dominar el <em><span lang="en">slicing</span></em>.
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
            <th scope="col">Operación</th>
            <th scope="col">Sintaxis</th>
            <th scope="col">Efecto</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Acceder</td><td><code>lista[0]</code> / <code>lista[-1]</code></td><td>Obtiene el primero / último elemento.</td></tr>
          <tr><td>Modificar</td><td><code>lista[i] = val</code></td><td>Reemplaza el valor en el índice <code>i</code>.</td></tr>
          <tr><td>Agregar al final</td><td><code>lista.append(val)</code></td><td>Añade <code>val</code> al final de la lista (devuelve <code>None</code>).</td></tr>
          <tr><td>Insertar</td><td><code>lista.insert(i, val)</code></td><td>Inserta <code>val</code> en la posición <code>i</code> (devuelve <code>None</code>).</td></tr>
          <tr><td>Borrar por índice</td><td><code>del lista[i]</code></td><td>Elimina el elemento sin devolverlo.</td></tr>
          <tr><td>Extraer</td><td><code>lista.pop([i])</code></td><td>Elimina y devuelve el último (o índice <code>i</code>).</td></tr>
          <tr><td>Borrar por valor</td><td><code>lista.remove(val)</code></td><td>Elimina la primera aparición de <code>val</code> (lanza <code>ValueError</code> si no está).</td></tr>
          <tr><td>Ordenar permanente</td><td><code>lista.sort([reverse=True])</code></td><td>Ordena la lista original en el sitio (devuelve <code>None</code>).</td></tr>
          <tr><td>Ordenar temporal</td><td><code>sorted(lista)</code></td><td>Devuelve una lista nueva ordenada sin tocar la original.</td></tr>
          <tr><td>Invertir orden</td><td><code>lista.reverse()</code></td><td>Invierte el orden actual permanentemente (devuelve <code>None</code>).</td></tr>
          <tr><td>Longitud</td><td><code>len(lista)</code></td><td>Devuelve el número total de elementos en <code>O(1)</code>.</td></tr>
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
