window.MOD3_PART1 = [
  {
    id: "m3-leccion-1",
    title: "Lección 1. Recorrer una lista con un bucle for",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 1: Recorrer una lista con un bucle <code>for</code></h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m2-leccion-1">M2-L1 (Listas)</a> y <a href="#m2-leccion-2">M2-L2 (Modificar listas)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Recorrer cualquier lista elemento por elemento usando <code>for elemento in coleccion:</code>.</li>
            <li>Aplicar la convención singular/plural y ejecutar varias instrucciones indentadas dentro del mismo bucle.</li>
            <li>Distinguir qué instrucciones se repiten en cada vuelta y cuáles corren una sola vez al terminar el bucle.</li>
            <li>Reconocer el error <code>TypeError: 'int' object is not iterable</code> al intentar recorrer un dato que no es colección.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que administras el tablero de salidas de un terminal de buses en Valparaíso con ochenta recorridos diarios. Si imprimieras cada línea con índices manuales (<code>buses[0]</code>, <code>buses[1]</code>, ..., <code>buses[79]</code>), bastaría con que se agregara o suspendiera un bus para romper todo el programa. Con un bucle <code>for</code> escribes la lógica una sola vez y Python la repite por cada elemento.
      </p>

      <h2>1. El bucle <code>for</code> y la convención singular/plural</h2>
      <p>
        El bucle <code>for</code> de Python recorre directamente los elementos de una lista sin obligarte a llevar un contador manual de posiciones. Su estructura básica es <code>for elemento in coleccion:</code>. Como buena práctica, nombramos la lista en plural y la variable temporal en singular: <code>for bus in buses:</code>, <code>for fruta in frutas:</code> o <code>for nota in notas:</code>.
      </p>
      <p>
        Por dentro, Python usa el <strong>protocolo iterador</strong>: pide los elementos uno a uno en orden, los asigna a la variable temporal y se detiene automáticamente al llegar al final de la lista. Un detalle importante es que la variable de iteración no desaparece al cerrar el bucle: conserva el último valor procesado.
      </p>

      <div class="code-playground" data-filename="recorrer_buses.py">
        <textarea class="code-editor" spellcheck="false">recorridos = ["Valparaíso - Viña", "Quilpué - Limache", "Concón - Reñaca"]
for recorrido in recorridos:
    print("Servicio activo:", recorrido)

print("Último valor en recorrido:", recorrido)</textarea>
      </div>

      <p>
        En la línea 1 creamos una lista de tres cadenas en memoria. Al llegar al encabezado <code>for recorrido in recorridos:</code> de la línea 2, Python llama internamente a <code>iter(recorridos)</code> para construir un iterador con un puntero interno colocado justo antes de la primera casilla. En cada vuelta solicita el siguiente elemento mediante <code>next()</code>, enlaza la variable <code>recorrido</code> a ese objeto y ejecuta todo el bloque indentado de arriba hacia abajo.</p>
      <p>
        Cuando se agotan los elementos, el iterador emite internamente la señal <code>StopIteration</code>, que el bucle captura en silencio para salir con limpieza. Fíjate en la línea 5, ya fuera del bucle: <code>recorrido</code> no se destruye y todavía guarda <code>"Concón - Reñaca"</code>. Si la lista estuviera vacía (<code>[]</code>), el cuerpo del bucle no se ejecutaría ni una sola vez y Python saltaría directo a las líneas siguientes. Esta mecánica funciona igual sobre una lista de tres recorridos que sobre diez mil, sin que debas ajustar índices a mano ni arriesgarte a un desfase por uno.
      </p>
      <p>
        Además, elegir nombres legibles en singular y plural vuelve el bucle casi una frase en español: leer <code>for recorrido in recorridos:</code> o <code>for producto in productos:</code> te indica de inmediato qué representa cada elemento sin necesidad de comentarios extra.
      </p>

      <div class="interactive-widget" id="m3-for-stepper">
        <div class="widget-title">Animación paso a paso: puntero recorriendo la lista</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m3-for-play">▶ Animar bucle</button>
          <button type="button" class="code-btn btn-viz-copy" id="m3-for-next">⏭ Siguiente vuelta</button>
          <button type="button" class="code-btn" id="m3-for-reset">↺ Reiniciar</button>
        </div>
        <div class="list-visualizer" id="m3-for-cells"></div>
        <div class="demo-code-line" id="m3-for-status">Pulsa "▶ Animar bucle" o "⏭ Siguiente vuelta" para ver cada iteración.</div>
      </div>

      <h2>2. Múltiples instrucciones dentro y fuera del bucle</h2>
      <p>
        Todas las líneas consecutivas que compartan la misma sangría de 4 espacios forman el cuerpo del bucle y se ejecutan completas para un elemento antes de pasar al siguiente. En cuanto una línea vuelve al margen izquierdo, el bucle se cierra y esa instrucción corre una sola vez al final.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-1-a">En <code>boleta_feria.py</code> hay tres productos y un acumulador <code>total = 0</code>. ¿Cuántas veces se imprimirá la línea final <code>Total de productos:</code>?</label>
          <textarea id="pred-m3-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de pulsar Ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> se imprime una sola vez al terminar el bucle porque ese <code>print()</code> está al margen izquierdo, fuera del bloque indentado.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="boleta_feria.py">
        <textarea class="code-editor" spellcheck="false">productos = ["palta", "tomate", "cilantro"]
total = 0

for producto in productos:
    total += 1
    print(f"[{total}] {producto.title()} listo para pesar")

print(f"Total de productos: {total}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega dos productos más a la lista <code>productos</code> en <code>boleta_feria.py</code> y vuelve a ejecutar. Comprueba que no necesitas cambiar ni una sola línea dentro del <code>for</code> para que el contador y los mensajes se actualicen solos.
        </p>
      </div>

      <div class="interactive-widget" id="m3-indent-demo">
        <div class="widget-title">Demo interactiva: mueve la última línea dentro o fuera del bucle</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m3-indent-toggle">Mover línea dentro del bucle</button>
        </div>
        <div class="demo-code-line" id="m3-indent-code"></div>
        <div class="demo-code-line" id="m3-indent-out" style="margin-top: 8px; white-space: pre-wrap;"></div>
      </div>

      <h2>3. Qué ocurre si intentas recorrer algo no iterable</h2>
      <p>
        Un bucle <code>for</code> solo funciona sobre colecciones iterables (listas, tuplas, strings, rangos). Si por descuido intentas iterar sobre un número entero como <code>5</code>, Python detiene el programa con el mensaje exacto <code>TypeError: 'int' object is not iterable</code>:
      </p>

      <div class="code-playground" data-filename="error_no_iterable.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">cantidad = 5
for numero in cantidad:
    print(numero)</textarea>
      </div>

      <p>
        Cuando veas <code>'int' object is not iterable</code>, recuerda que un número suelto no es una lista de pasos; en la Lección 3 usarás <code>range(cantidad)</code> para recorrer secuencias numéricas. Este mismo error aparece también si intentas iterar sobre <code>None</code> —por ejemplo, cuando por descuido reasignaste una lista con <code>lista = lista.sort()</code> o <code>lista = lista.append(x)</code>— porque <code>NoneType</code> tampoco es iterable. Revisar el tipo de tu colección con <code>type()</code> suele aclarar el problema en segundos.
      </p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: modificar el tamaño de la lista mientras la recorres</div>
        <p>
          Llamar a <code>lista.remove(x)</code> o <code>lista.pop()</code> dentro de un <code>for x in lista:</code> corre los índices mientras el iterador avanza, provocando que Python se salte elementos en silencio. Si quieres filtrar, construye una lista nueva.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: iterar por accidente sobre un string</div>
        <p>
          Como un string también es iterable, escribir <code>for ciudad in "Valdivia":</code> no da error: recorre letra por letra (<code>'V'</code>, <code>'a'</code>, <code>'l'</code>...). Asegúrate de encerrar el elemento en corchetes (<code>["Valdivia"]</code>) si querías una lista de un elemento.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l1">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) ¿Qué ocurre con la variable <code>fruta</code> después de terminar <code>for fruta in ["palta", "uva"]:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: en Python el bucle for no borra su variable de iteración al terminar."><input type="radio" name="qm3l1_1" value="a" /> Se elimina de la memoria y usarla lanza <code>NameError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! La variable sigue existiendo con el último valor recorrido ('uva')."><input type="radio" name="qm3l1_1" value="b" /> Conserva el último valor recorrido (<code>"uva"</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: guarda un solo elemento ('uva'), no la lista completa."><input type="radio" name="qm3l1_1" value="c" /> Pasa a guardar la lista completa <code>["palta", "uva"]</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M2) Si dentro de un bucle haces <code>lista.append(valor)</code> sobre otra lista nueva, ¿qué devuelve <code>append()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! append() muta la lista en sitio y siempre devuelve None."><input type="radio" name="qm3l1_2" value="a" /> <code>None</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: append() no devuelve la lista; reasignar su retorno sobrescribiría tu variable con None."><input type="radio" name="qm3l1_2" value="b" /> La lista actualizada.</label>
            <label class="quiz-option" data-feedback="Incorrecto: para obtener el largo de la lista debes llamar a len(lista)."><input type="radio" name="qm3l1_2" value="c" /> El nuevo largo de la lista.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) Un programa ejecuta <code>for x in 10: print(x)</code>. ¿Qué error exacto muestra Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: la sintaxis del for es válida, el fallo ocurre al intentar iterar un entero."><input type="radio" name="qm3l1_3" value="a" /> <code>SyntaxError</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: IndexError solo ocurre al indexar fuera de rango con corchetes."><input type="radio" name="qm3l1_3" value="b" /> <code>IndexError: list index out of range</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Un entero no implementa el protocolo iterador, así que Python lanza TypeError: 'int' object is not iterable."><input type="radio" name="qm3l1_3" value="c" /> <code>TypeError: 'int' object is not iterable</code></label>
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
        <li><code>for elemento in lista:</code> recorre toda la colección en orden sin escribir índices a mano.</li>
        <li>Usa nombres en plural para la lista y en singular para la variable de iteración.</li>
        <li>Todas las líneas indentadas con 4 espacios se repiten por cada elemento; la primera línea sin sangría cierra el bucle.</li>
        <li>La variable del bucle sobrevive al finalizar con el último elemento visitado.</li>
        <li>Intentar iterar sobre un entero produce <code>TypeError: 'int' object is not iterable</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m3-leccion-2">Lección 2 (Evitar errores de indentación)</a> aprenderás a distinguir los errores sintácticos de los errores lógicos silenciosos causados por la sangría.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-m3-1-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-m3-1-2"></div>
    `
  },
  {
    id: "m3-leccion-2",
    title: "Lección 2. Evitar errores de indentación",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 2: Evitar errores de indentación</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-1">M3-L1 (Bucle for)</a> y <a href="#m1-leccion-5">M1-L5 (Depuración)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Reconocer y corregir <code>IndentationError</code> y <code>SyntaxError: expected ':'</code> al escribir bucles.</li>
            <li>Detectar errores lógicos silenciosos por indentar de menos o de más dentro de un <code>for</code>.</li>
            <li>Decidir qué instrucciones van dentro del bloque indentado y cuáles van al margen izquierdo.</li>
            <li>Evitar el <code>TabError</code> manteniendo una sangría uniforme de 4 espacios.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En Python no existen llaves <code>{ ... }</code> para marcar dónde empieza o termina un bucle: la <strong>indentación</strong> (los espacios al inicio de cada línea) es parte oficial de la gramática. Esa decisión hace el código muy limpio, pero mover una sola línea cuatro espacios a la izquierda o a la derecha puede cambiar por completo el monto de una boleta sin lanzar ningún error rojo.
      </p>

      <h2>1. Errores que Python atrapa antes de ejecutar</h2>
      <p>
        Todo encabezado <code>for</code> debe terminar con dos puntos (<code>:</code>) y la línea siguiente debe llevar sangría de 4 espacios. Si olvidas los dos puntos, Python 3.12 detiene el archivo con <code>SyntaxError: expected ':'</code>. Si olvidas indentar la línea del cuerpo, reporta <code>IndentationError: expected an indented block after 'for' statement</code>. Y si agregas espacios donde no hay ningún bloque abierto, lanza <code>IndentationError: unexpected indent</code>.
      </p>

      <div class="code-playground" data-filename="error_indentacion.py" data-expected-error="IndentationError">
        <textarea class="code-editor" spellcheck="false">paraderos = ["Bellavista", "Francia", "Barón"]
for paradero in paraderos:
print(paradero)</textarea>
      </div>

      <p>
        Al pulsar ejecutar verás el mensaje real de Python 3.12: <code>IndentationError: expected an indented block after 'for' statement on line 2</code>, señalando exactamente la línea 3. Basta agregar 4 espacios delante de <code>print(paradero)</code> para que el bloque quede correctamente subordinado al <code>for</code>.</p>
      <p>
        El error hermano ocurre cuando olvidas los dos puntos al final del encabezado (<code>for paradero in paraderos</code>): en ese caso el analizador sintáctico detiene el programa antes siquiera de leer la línea siguiente con <code>SyntaxError: expected ':'</code>. Y el caso inverso —poner 4 espacios en una línea suelta después de una asignación simple como <code>titulo = "Valparaíso"</code>— dispara <code>IndentationError: unexpected indent</code> porque no había ningún encabezado abierto esperando un sub-bloque.
      </p>
      <p>
        Una buena costumbre al depurar estos tres mensajes es leer siempre la línea indicada por el <span lang="en">traceback</span> y la línea inmediatamente anterior: casi siempre el problema está en un carácter <code>:</code> olvidado arriba o en una sangría sobrante o faltante justo debajo. Configurar tu editor para mostrar guías verticales de indentación ayuda a detectar al instante qué instrucciones pertenecen a cada bloque.
      </p>

      <h2>2. El error lógico silencioso: indentar de menos</h2>
      <p>
        Los errores de sintaxis son fáciles de notar porque detienen el programa con un mensaje rojo y señalan el número de línea. Mucho más traicionero es el <strong>error lógico</strong>: el código pasa todas las revisiones sintácticas, corre hasta el final sin quejarse y entrega un resultado equivocado en silencio. Si olvidas indentar la segunda línea que debía ejecutarse por cada elemento, Python cierra el bucle justo después de la línea anterior y ejecuta esa línea suelta una sola vez usando el último valor que quedó guardado en la variable de iteración. Como esa variable sigue viva después del bucle, ni siquiera aparece un <code>NameError</code> que te advierta del olvido.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-2-a">En <code>error_logico_menos.py</code>, la línea 4 no tiene sangría. ¿Cuántas veces aparecerá el aviso <code>Próximo paradero confirmado:</code> y con qué nombre?</label>
          <textarea id="pred-m3-2-a" class="predict-input" rows="2" placeholder="Anota qué salidas esperas ver..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> aparece una sola vez al final con <code>"Barón"</code> (el último elemento que quedó guardado en <code>paradero</code>), mientras Bellavista y Francia quedan sin confirmación.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="error_logico_menos.py">
        <textarea class="code-editor" spellcheck="false">paraderos = ["Bellavista", "Francia", "Barón"]
for paradero in paraderos:
    print(f"Llegando a {paradero}...")
print(f"Próximo paradero confirmado: {paradero}")</textarea>
      </div>

      <h2>3. El error lógico inverso: indentar de más un resumen final</h2>
      <p>
        El fallo opuesto sucede cuando dejas indentada una línea de cierre o total que debía correr una sola vez después de recorrer la lista. En <code>boleta_indent_extra.py</code>, el total final queda atrapado dentro del bucle y se imprime repetido con montos parciales en cada vuelta (<code>1200</code>, <code>2050</code> y <code>4000</code>). En un sistema real de ventas, ese descuido emitiría tres boletas distintas por una sola compra o enviaría correos duplicados a cada cliente. Antes de dar por listo un bucle, revisa visualmente el bloque de cierre y pregúntate qué líneas deben ejecutarse una sola vez al terminar toda la lista:
      </p>

      <div class="code-playground" data-filename="boleta_indent_extra.py">
        <textarea class="code-editor" spellcheck="false">precios = [1200, 850, 1950]
total = 0

for precio in precios:
    total += precio
    print(f"Total a pagar: \${total}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>boleta_indent_extra.py</code>, borra los 4 espacios delante de <code>print(f"Total a pagar: ...")</code> y vuelve a ejecutar. Verifica que ahora el monto <code>4000</code> aparece una única vez al cerrar la cuenta. Luego prueba el juego interactivo de abajo para clasificar cinco fragmentos reales entre error sintáctico, error lógico y código correcto antes de pasar a los ejercicios.
        </p>
      </div>

      <div class="interactive-widget" id="m3-indent-detective">
        <div class="widget-title">Juego: Detective de indentación (<span id="m3-det-counter">1/5</span>)</div>
        <div class="demo-code-line" id="m3-det-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn btn-viz-del" data-det="syntax">Error de sintaxis / IndentationError</button>
          <button type="button" class="code-btn btn-viz-mod" data-det="logic">Error lógico</button>
          <button type="button" class="code-btn btn-viz-add" data-det="ok">Correcto</button>
          <button type="button" class="code-btn" id="m3-det-next">Siguiente →</button>
        </div>
        <div id="m3-det-feedback" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: mezclar tabulaciones y espacios (<code>TabError</code>)</div>
        <p>
          Python 3 prohíbe combinar tabuladores reales (<code>\\t</code>) con espacios en el mismo archivo y lanza <code>TabError: inconsistent use of tabs and spaces in indentation</code>. Usa siempre 4 espacios por nivel.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: confundir error de sintaxis con error lógico</div>
        <p>
          Un <code>IndentationError</code> o <code>SyntaxError: expected ':'</code> frena tu código antes de correr. Un error lógico de indentación corre sin quejarse, pero repite totales o deja elementos sin procesar. Pregúntate en cada línea: "¿esto ocurre por cada elemento o una sola vez al final?".
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l2">
        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">1. (Esta lección) Si sumas una lista de 4 precios con un <code>for</code> y dejas <code>print(total)</code> indentado con 4 espacios, ¿qué ocurre?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Como está dentro del bucle, imprime 4 líneas con los subtotales acumulados (error lógico)."><input type="radio" name="qm3l2_1" value="a" /> No falla, pero imprime 4 totales parciales en vez de uno solo al final.</label>
            <label class="quiz-option" data-feedback="Incorrecto: la sintaxis es válida, así que Python no lanza IndentationError."><input type="radio" name="qm3l2_1" value="b" /> Lanza <code>IndentationError: unexpected indent</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: Python ejecuta el print en cada iteración mientras esté indentado."><input type="radio" name="qm3l2_1" value="c" /> Imprime solo el total final porque <code>print()</code> espera al cierre.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M2) ¿Qué método ordena una lista de precios en su sitio devolviendo <code>None</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: sorted(precios) crea una lista nueva y deja intacta la original."><input type="radio" name="qm3l2_2" value="a" /> <code>sorted(precios)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: reverse() solo invierte el orden actual sin ordenar de menor a mayor."><input type="radio" name="qm3l2_2" value="b" /> <code>precios.reverse()</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! precios.sort() ordena permanentemente en memoria y devuelve None."><input type="radio" name="qm3l2_2" value="c" /> <code>precios.sort()</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) Escribes <code>for nota in notas</code> sin dos puntos al final. ¿Qué mensaje exacto arroja Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: el problema está en el encabezado mismo, antes de revisar la sangría."><input type="radio" name="qm3l2_3" value="a" /> <code>IndentationError: unexpected indent</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Python indica exactamente que esperaba ':' al final del encabezado for."><input type="radio" name="qm3l2_3" value="b" /> <code>SyntaxError: expected ':'</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: NameError ocurre cuando usas una variable no definida."><input type="radio" name="qm3l2_3" value="c" /> <code>NameError</code></label>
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
        <li>Cada encabezado <code>for ... in ...:</code> termina en dos puntos y abre un bloque de 4 espacios.</li>
        <li>Olvidar <code>:</code> lanza <code>SyntaxError: expected ':'</code>; olvidar sangría lanza <code>IndentationError</code>.</li>
        <li>Indentar de menos deja una instrucción fuera del bucle, ejecutándose solo con el último elemento.</li>
        <li>Indentar de más mete un resumen final dentro del bucle y lo repite en cada vuelta.</li>
        <li>Nunca mezcles tabuladores y espacios para evitar <code>TabError</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m3-leccion-3">Lección 3 (Crear listas numéricas)</a> usarás <code>range()</code> junto con <code>min()</code>, <code>max()</code> y <code>sum()</code> para procesar secuencias numéricas sin escribir listas a mano.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-4-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-2"></div>
    `
  },
  {
    id: "m3-leccion-3",
    title: "Lección 3. Crear listas numéricas",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 3: Crear listas numéricas</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-1">M3-L1 (Bucle for)</a> y <a href="#m1-leccion-4">M1-L4 (Números)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Generar secuencias de enteros con <code>range(inicio, fin, paso)</code> respetando el límite superior excluido.</li>
            <li>Convertir un rango en lista con <code>list(range(...))</code> y construir listas derivadas con <code>for</code> y <code>append()</code>.</li>
            <li>Calcular mínimo, máximo, suma y promedio de listas numéricas con <code>min()</code>, <code>max()</code>, <code>sum()</code> y <code>len()</code>.</li>
            <li>Identificar por qué <code>range()</code> rechaza paso cero (<code>ValueError</code>) y decimales (<code>TypeError</code>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que registras las temperaturas de Valparaíso cada hora o necesitas numerar cien boletas seguidas. Escribir <code>[1, 2, 3, ..., 100]</code> a mano es tedioso y propenso a errores. Con <code>range()</code> generas secuencias exactas en una línea sin ocupar memoria innecesaria, y con <code>min()</code>, <code>max()</code> y <code>sum()</code> obtienes estadísticas al instante.
      </p>

      <h2>1. Cómo funciona <code>range()</code> y su semi-intervalo <code>[inicio, fin)</code></h2>
      <p>
        La función <code>range(inicio, fin)</code> sigue la regla del <strong>semi-intervalo</strong>: incluye <code>inicio</code> y se detiene justo antes de <code>fin</code>. Así, <code>range(1, 5)</code> produce <code>1, 2, 3, 4</code>. Si pasas un solo argumento, como <code>range(4)</code>, parte en <code>0</code> y entrega <code>0, 1, 2, 3</code>. Con un tercer argumento defines el <strong>paso</strong> (<code>step</code>), que incluso puede ser negativo para contar hacia atrás.
      </p>
      <p>
        Además, <code>range</code> es un objeto de <strong>evaluación perezosa</strong> (<em>lazy</em>): en memoria solo guarda tres enteros (<code>start</code>, <code>stop</code>, <code>step</code>), sin crear todos los números de golpe. Si realmente necesitas una lista en memoria, lo envuelves con <code>list(range(...))</code>.
      </p>

      <div class="code-playground" data-filename="range_basico.py">
        <textarea class="code-editor" spellcheck="false">rango = range(1, 1_000_001)
print("Objeto range:", rango)
print("Lista de 1 a 5:", list(range(1, 6)))

for n in range(10, 0, -2):
    print("Cuenta regresiva:", n)</textarea>
      </div>

      <p>
        Observa la línea 5: <code>range(10, 0, -2)</code> empieza en <code>10</code>, resta <code>2</code> en cada vuelta y se detiene en <code>2</code> porque el límite <code>0</code> nunca se incluye. Si hubieras querido incluir el cero en la cuenta regresiva, el segundo argumento tendría que ser <code>-1</code> (<code>range(10, -1, -2)</code>). Del mismo modo, cuando avanzas hacia arriba con paso positivo, si el inicio es mayor o igual que el fin —como <code>range(10, 5)</code>—, Python no lanza error: simplemente produce una secuencia vacía.</p>
      <p>
        La ventaja práctica de esta evaluación perezosa se nota en programas grandes: recorrer <code>range(1, 1_000_001)</code> ocupa siempre la misma memoria diminuta que <code>range(1, 10)</code>, porque cada número se calcula justo cuando el bucle lo pide. Solo convierte un rango con <code>list(range(...))</code> cuando de verdad necesites guardar todos los valores simultáneamente para indexarlos, recortarlos o pasarlos a otra operación.
      </p>
      <p>
        En los dos widgets interactivos de abajo puedes mover los límites <code>start</code>, <code>stop</code> y <code>step</code> para comprobar en tiempo real qué números entran en la secuencia y cuáles quedan excluidos en el borde superior. Probar varios pasos positivos y negativos te permitirá anticipar cualquier rango sin adivinar.
      </p>

      <div class="interactive-widget" id="m3-range-lab">
        <div class="widget-title">Visualizador interactivo de <code>range(inicio, fin)</code></div>
        <div class="slice-sliders">
          <label>inicio: <strong id="m3-range-s-val">1</strong> <input type="range" id="m3-range-s" min="0" max="10" value="1" /></label>
          <label>fin (no incluido): <strong id="m3-range-e-val">5</strong> <input type="range" id="m3-range-e" min="1" max="15" value="5" /></label>
        </div>
        <div class="list-visualizer" id="m3-range-cells"></div>
        <div class="demo-code-line" id="m3-range-code"></div>
      </div>

      <div class="interactive-widget" id="m3-range-builder">
        <div class="widget-title">Constructor visual de <code>range(start, stop, step)</code></div>
        <div class="demo-controls">
          <label>start: <input type="number" id="m3-rb-start" value="2" min="-20" max="20" style="width:62px;padding:4px 6px;" /></label>
          <label>stop: <input type="number" id="m3-rb-stop" value="12" min="-20" max="25" style="width:62px;padding:4px 6px;" /></label>
          <label>step: <input type="number" id="m3-rb-step" value="2" min="-10" max="10" style="width:62px;padding:4px 6px;" /></label>
        </div>
        <div class="demo-code-line" id="m3-rb-code"></div>
        <div class="list-visualizer" id="m3-rb-cells"></div>
        <div id="m3-rb-msg" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>

      <h2>2. Construir listas transformadas y calcular estadísticas</h2>
      <p>
        Al combinar una lista vacía <code>[]</code>, un bucle <code>for</code> sobre <code>range()</code> y <code>.append()</code> puedes generar cualquier serie numérica (múltiplos, cuadrados, cubos o tablas de precios con recargo). Este patrón en tres pasos —crear lista vacía, recorrer valores y acumular con <code>append()</code>— aparecerá constantemente a lo largo de todo el libro porque separa con claridad el origen de los datos y su transformación.</p>
      <p>
        Una vez que tienes una lista de números, Python incluye tres funciones integradas optimizadas para resumirla sin escribir acumuladores a mano: <code>min(datos)</code> devuelve el menor valor, <code>max(datos)</code> devuelve el mayor y <code>sum(datos)</code> suma todos los elementos en una sola pasada lineal <code>O(n)</code>. Si además combinas <code>sum(datos) / len(datos)</code>, obtienes el promedio aritmético exacto en una sola expresión limpia y fácil de verificar.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-3-a">En <code>temperaturas_valpo.py</code>, ¿qué valor devuelve <code>min(temperaturas)</code>, cuál <code>max(temperaturas)</code> y cuántos elementos tiene la lista?</label>
          <textarea id="pred-m3-3-a" class="predict-input" rows="2" placeholder="Anota mínimo, máximo y largo..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> el mínimo es <code>13</code>, el máximo es <code>22</code> y el promedio es <code>sum(temperaturas) / len(temperaturas)</code> = <code>17.5</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="temperaturas_valpo.py">
        <textarea class="code-editor" spellcheck="false">temperaturas = [14, 18, 22, 19, 13, 19]
print("Mínima:", min(temperaturas), "°C")
print("Máxima:", max(temperaturas), "°C")
print("Suma:", sum(temperaturas))
print("Promedio:", sum(temperaturas) / len(temperaturas))</textarea>
      </div>

      <div class="code-playground" data-filename="cuadrados_bucle.py">
        <textarea class="code-editor" spellcheck="false">cuadrados = []
for valor in range(1, 6):
    cuadrados.append(valor ** 2)

print("Cuadrados del 1 al 5:", cuadrados)
print("Suma de cuadrados:", sum(cuadrados))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>valor ** 2</code> por <code>valor ** 3</code> en <code>cuadrados_bucle.py</code> y amplía el rango a <code>range(1, 8)</code>. Antes de pulsar ejecutar, predice cuántos elementos tendrá la lista resultante y cuál será el último cubo; luego comprueba el resultado y verifica cuánto vale la suma total con <code>sum()</code> y cuál es el valor máximo con <code>max()</code>.
        </p>
      </div>

      <details class="under-the-hood">
        <summary>🔎 Adelanto opcional: comprensiones de listas (se enseñan en el Módulo 11)</summary>
        <p>
          Más adelante, en el <a href="#m11-leccion-2">Módulo 11 · Lección 2 (Comprensiones de listas)</a>, verás una forma compacta de escribir ese mismo bucle en una sola línea: <code>[v ** 2 for v in range(1, 6)]</code>. Aquí puedes explorarlo visualmente sin necesidad de usarlo todavía en los ejercicios de este módulo:
        </p>
        <div class="interactive-widget" id="m3-comp-lab">
          <div class="widget-title">Demo interactiva (adelanto M11): expresiones de <span lang="en">list comprehension</span></div>
          <div class="demo-controls">
            <select id="m3-comp-expr" class="code-btn" aria-label="Expresión">
              <option value="v ** 2">v ** 2 (cuadrados)</option>
              <option value="v * 2">v * 2 (dobles)</option>
              <option value="v + 10">v + 10 (sumar 10)</option>
              <option value="v ** 3">v ** 3 (cubos)</option>
            </select>
          </div>
          <div class="demo-code-line" id="m3-comp-code"></div>
          <div class="list-visualizer" id="m3-comp-cells"></div>
        </div>
      </details>

      <h2>3. Errores reales de <code>range()</code> y listas vacías</h2>
      <p>
        <code>range()</code> exige exclusivamente enteros y prohíbe un paso igual a cero. Si pasas <code>0</code> como tercer argumento, Python 3.12 detiene la ejecución con <code>ValueError: range() arg 3 must not be zero</code> porque la secuencia jamás se acercaría al límite superior. Si en cambio pasas un número decimal como <code>range(0, 1, 0.5)</code>, lanza <code>TypeError: 'float' object cannot be interpreted as an integer</code>. Cuando en un proyecto necesites avanzar en incrementos decimales (por ejemplo de medio grado en medio grado o de diez en diez centavos), la técnica estándar consiste en generar enteros con <code>range()</code> y dividir dentro del bucle (por ejemplo <code>n / 2</code> o <code>n / 10</code>).
      </p>

      <div class="code-playground" data-filename="error_range_cero.py" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false">print(list(range(1, 10, 0)))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: desfase por uno en el límite superior</div>
        <p>
          <code>range(1, 10)</code> termina en <code>9</code>, nunca en <code>10</code>. Si necesitas incluir el <code>10</code>, escribe <code>range(1, 11)</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: llamar a <code>min([])</code> o <code>max([])</code> sobre una lista vacía</div>
        <p>
          Aunque <code>sum([])</code> devuelve <code>0</code> sin problemas, pedir el mínimo o el máximo de una lista vacía produce <code>ValueError: min() arg is an empty sequence</code>.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l3">
        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">1. (Esta lección) ¿Qué lista produce <code>list(range(2, 10, 3))</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: el paso es 3, no 2."><input type="radio" name="qm3l3_1" value="a" /> <code>[2, 4, 6, 8]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: 10 no se alcanza ni está incluido; después de 8 vendría 11."><input type="radio" name="qm3l3_1" value="b" /> <code>[2, 5, 8, 10]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Empieza en 2, suma 3 (5), suma 3 (8) y se detiene antes de 10."><input type="radio" name="qm3l3_1" value="c" /> <code>[2, 5, 8]</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M2) Si tienes <code>precios = [500, 1200, 800]</code> y quieres saber cuántos elementos hay sin contarlos a mano, ¿qué función usas?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! len(precios) devuelve 3 en tiempo constante O(1)."><input type="radio" name="qm3l3_2" value="a" /> <code>len(precios)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: sum(precios) devuelve la suma (2500), no la cantidad de elementos."><input type="radio" name="qm3l3_2" value="b" /> <code>sum(precios)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: max(precios) devuelve el mayor número (1200), no el total de elementos."><input type="radio" name="qm3l3_2" value="c" /> <code>max(precios)</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) ¿Qué ocurre al ejecutar <code>list(range(1, 5, 0))</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: Python rechaza explícitamente el paso cero antes de iterar."><input type="radio" name="qm3l3_3" value="a" /> Devuelve una lista vacía <code>[]</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Un paso 0 jamás avanzaría hacia el final, por lo que Python lanza ValueError: range() arg 3 must not be zero."><input type="radio" name="qm3l3_3" value="b" /> Lanza <code>ValueError: range() arg 3 must not be zero</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: TypeError ocurre cuando pasas un float como 0.5, no el entero 0."><input type="radio" name="qm3l3_3" value="c" /> Lanza <code>TypeError</code>.</label>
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
        <li><code>range(inicio, fin, paso)</code> genera enteros en el semi-intervalo <code>[inicio, fin)</code> de forma perezosa.</li>
        <li>Usa <code>list(range(...))</code> cuando necesites guardar los números en una lista real.</li>
        <li>Combina <code>[]</code>, <code>for</code> y <code>append()</code> para construir listas transformadas.</li>
        <li><code>min()</code>, <code>max()</code> y <code>sum()</code> calculan extremos y totales en una sola llamada.</li>
        <li>Un paso <code>0</code> lanza <code>ValueError: range() arg 3 must not be zero</code>; un paso decimal lanza <code>TypeError</code>; y pedir <code>min([])</code> o <code>max([])</code> sobre una lista vacía lanza <code>ValueError</code>. Comprobar siempre los extremos del rango ahorra casi todos los fallos numéricos.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m3-leccion-4">Lección 4 (Trabajar con una parte de una lista)</a> aprenderás a recortar segmentos con <em>slices</em> y a recorrer subconjuntos con <code>for</code>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-4-3"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-7"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-9"></div>
    `
  }
];
