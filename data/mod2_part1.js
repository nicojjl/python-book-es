window.MOD2_PART1 = [
  {
    id: "m2-leccion-1",
    title: "Lección 1. ¿Qué es una lista?",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 2 · Lección 1: ¿Qué es una lista?</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-2">M1-L2 (Variables)</a> y <a href="#m1-leccion-3">M1-L3 (Strings y <span lang="en">f-strings</span>)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Crear una lista (<code>list</code>) con corchetes y medir su tamaño con <code>len()</code>.</li>
            <li>Acceder a cualquier elemento usando índices positivos (desde <code>0</code>) y negativos (desde <code>-1</code>).</li>
            <li>Combinar elementos de una lista con métodos de texto y <span lang="en">f-strings</span> aprendidos en el Módulo 1.</li>
            <li>Distinguir las causas de un <code>IndexError</code> y un <code>TypeError</code> al indexar una lista.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que atiendes una cafetería de barrio en hora punta. Si solo llega un pedido, alcanza con una variable <code>pedido = "café cortado"</code>. Pero cuando entran cuarenta clientes en quince minutos, crear cuarenta variables sueltas (<code>pedido_1</code>, <code>pedido_2</code>, ..., <code>pedido_40</code>) vuelve el programa inmanejable. Para agrupar muchos valores ordenados bajo un mismo nombre, Python ofrece las <strong>listas</strong>.
      </p>

      <h2>1. Qué es una lista y cómo la guarda Python</h2>
      <p>
        Una <strong>lista</strong> (<code>list</code>) es una colección ordenada y modificable de elementos encerrados entre corchetes <code>[...]</code> y separados por comas. Por convención, como una lista agrupa varios datos, elegimos siempre <strong>nombres en plural</strong> en <code>snake_case</code>: <code>pedidos</code>, <code>estaciones</code>, <code>precios</code> o <code>puntajes</code>.
      </p>
      <p>
        Por dentro, una lista de Python funciona como un arreglo dinámico de referencias: cada casilla guarda una dirección hacia el objeto real en memoria, no una copia pesada del valor. Esa arquitectura produce dos ventajas inmediatas. Primero, acceder a la posición <code>lista[i]</code> tarda exactamente el mismo tiempo —<strong>tiempo constante <code>O(1)</code></strong>— tenga la lista cuatro elementos o cuatro millones. Segundo, una lista puede mezclar distintos tipos (textos, números, booleanos o incluso otras listas), aunque en programas reales conviene guardar datos del mismo tipo para mantener el código claro.
      </p>

      <div class="code-playground" data-filename="pedidos_cafeteria.py">
        <textarea class="code-editor" spellcheck="false">pedidos = ["cafe cortado", "te verde", "medialuna", "jugo natural"]
print("Pedidos del turno:", pedidos)
print("Tipo:", type(pedidos), "| Total:", len(pedidos))

ficha = ["Mesa 4", 3500, True]
print("Lista mixta:", ficha)</textarea>
      </div>

      <p>
        Al ejecutar <code>pedidos_cafeteria.py</code>, la línea 1 construye cuatro strings en memoria y crea un objeto <code>list</code> con cuatro referencias ordenadas hacia ellos. La función integrada <code>len(pedidos)</code> devuelve el número entero de casillas (<code>4</code>) sin recorrer la lista una por una.
      </p>

      <div class="interactive-widget" id="m2-index-visualizer">
        <div class="widget-title">Visualizador interactivo de índices (haz clic en cualquier casilla)</div>
        <div class="list-visualizer" id="m2-index-cells"></div>
        <div class="demo-code-line" id="m2-index-readout">
          Haz clic en un vagón para ver su índice positivo y negativo.
        </div>
      </div>

      <h2>2. Por qué los índices empiezan en 0 y cómo encadenar métodos</h2>
      <p>
        En la vida cotidiana contamos desde 1, así que al principio sorprende que el primer elemento de una lista sea <code>estaciones[0]</code>. No es un capricho: el índice indica el <strong>desplazamiento</strong> (<em>offset</em>) desde el comienzo del bloque de memoria. El primer elemento está a cero pasos del inicio (<code>inicio + 0</code>); el segundo, a un paso (<code>inicio + 1</code>); el tercero, a dos pasos (<code>inicio + 2</code>).
      </p>
      <p>
        Cuando extraes un elemento con <code>estaciones[0]</code>, recibes el objeto real que está guardado en esa casilla. Si ese elemento es un texto (<code>str</code>), puedes encadenar de inmediato los métodos de formato que aprendiste en la Lección 3 del Módulo 1, como <code>.title()</code> o <code>.upper()</code>, sin modificar la lista original.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m2-1-a">En <code>estaciones_metro.py</code>, la lista tiene cuatro estaciones. ¿Qué estación imprimirá <code>estaciones[2]</code> y qué efecto tendrá <code>.upper()</code> sobre la lista original?</label>
          <textarea id="pred-m2-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de pulsar Ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>estaciones[2]</code> imprime la tercera estación (<code>los leones</code>), y <code>.upper()</code> devuelve un texto nuevo en mayúsculas sin alterar la cadena guardada dentro de <code>estaciones</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="estaciones_metro.py">
        <textarea class="code-editor" spellcheck="false">estaciones = ["baquedano", "salvador", "los leones", "tobalaba"]
primera = estaciones[0]
print("Primera sin formato:", primera)
print("Con .title():", estaciones[0].title())
print("Índice 2 en mayúsculas:", estaciones[2].upper())
print("Lista intacta:", estaciones)</textarea>
      </div>

      <p>
        Observa la última línea: aunque aplicaste <code>.title()</code> y <code>.upper()</code> sobre elementos de <code>estaciones</code>, los strings en Python son inmutables, de modo que la lista sigue guardando las cadenas originales en minúscula.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>estaciones[2]</code> por <code>estaciones[3]</code> en <code>estaciones_metro.py</code> y pulsa <strong>▶ Ejecutar</strong>. Luego agrega una quinta estación al final de la lista, verifica cómo cambia <code>len(estaciones)</code> y comprueba cuál es ahora el elemento devuelto por <code>estaciones[-1]</code>. Este ciclo de predecir, ejecutar y modificar te ayudará a interiorizar el conteo desde cero sin dudar.
        </p>
      </div>

      <h2>3. Índices negativos y combinación con <span lang="en">f-strings</span></h2>
      <p>
        Con frecuencia necesitas leer el último elemento de una lista cuyo tamaño cambia durante la ejecución. Escribir <code>paraderos[len(paraderos) - 1]</code> funciona, pero recarga la lectura. Python ofrece los <strong>índices negativos</strong>, que cuentan desde el final hacia atrás: <code>-1</code> siempre apunta al último elemento, <code>-2</code> al penúltimo y <code>-len(lista)</code> al primero.
      </p>
      <p>
        Además, cualquier acceso por índice es una expresión válida dentro de las llaves de una <span lang="en">f-string</span>. Así puedes redactar avisos claros para el usuario combinando la primera y la última parada de un recorrido en una sola línea legible.
      </p>

      <div class="code-playground" data-filename="paraderos_micro.py">
        <textarea class="code-editor" spellcheck="false">paraderos = ["terminal sur", "plaza italia", "escuela militar", "los dominicos"]
print("Último [-1]:", paraderos[-1].title())
print("Penúltimo [-2]:", paraderos[-2].title())

aviso = f"Recorrido: desde {paraderos[0].title()} hasta {paraderos[-1].title()}."
print(aviso)</textarea>
      </div>

      <p>
        Cuando Python evalúa <code>paraderos[-1]</code>, suma internamente la longitud de la lista (<code>4 + (-1) = 3</code>) y salta en tiempo constante a la última casilla. Dentro de la <span lang="en">f-string</span> de la línea 5, primero se resuelven las expresiones entre llaves y después se ensambla el texto definitivo.
      </p>

      <h2>4. Errores típicos al indexar: <code>IndexError</code> y <code>TypeError</code></h2>
      <p>
        Si pides una posición que no existe —por ejemplo <code>paraderos[4]</code> en una lista de 4 elementos cuyos índices positivos son <code>0, 1, 2, 3</code>— Python detiene la ejecución con <code>IndexError: list index out of range</code>. En cambio, si pasas un texto o un decimal dentro de los corchetes (como <code>paraderos["0"]</code>), lanza <code>TypeError: list indices must be integers or slices, not str</code>.
      </p>

      <div class="code-playground" data-filename="error_indice_lista.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">estaciones = ["Baquedano", "Tobalaba", "Los Leones"]
print("Cantidad:", len(estaciones))
print(estaciones[3])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: confundir posición humana (1..N) con índice (0..N-1)</div>
        <p>
          En una lista de 3 elementos, el tercer elemento está en el índice <code>2</code>, nunca en el <code>3</code>. Este desfase por uno (<em>off-by-one</em>) es la causa más frecuente de <code>IndexError</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: llamar a una variable <code>list</code></div>
        <p>
          Si escribes <code>list = ["pan", "queso"]</code>, tapas la función integrada <code>list()</code> en el resto del archivo. Usa siempre un nombre descriptivo en plural, como <code>productos</code> o <code>compras</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 3: usar <code>[-1]</code> en una lista vacía</div>
        <p>
          El índice <code>-1</code> solo es seguro si la lista tiene al menos un elemento. En <code>[]</code>, tanto <code>[0]</code> como <code>[-1]</code> lanzan <code>IndexError: list index out of range</code>.
        </p>
      </div>

      <h2>5. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m2-l1">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. Dada <code>frutas = ["palta", "tuna", "higo", "uva"]</code>, ¿qué devuelve <code>frutas[-2]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: 'uva' está en el índice -1 (el último elemento)."><input type="radio" name="qm2l1_1" value="a" /> <code>"uva"</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! -1 es el último ('uva') y -2 es el penúltimo ('higo')."><input type="radio" name="qm2l1_1" value="b" /> <code>"higo"</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: 'tuna' está en el índice positivo 1 o negativo -3."><input type="radio" name="qm2l1_1" value="c" /> <code>"tuna"</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M1) Si ejecutas <code>nombre = ciudades[0].title()</code> sobre <code>ciudades = ["valdivia", "arica"]</code>, ¿qué queda guardado en <code>ciudades[0]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: los strings son inmutables, así que .title() nunca modifica la cadena original."><input type="radio" name="qm2l1_2" value="a" /> <code>"Valdivia"</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: .title() devuelve un nuevo string, no None."><input type="radio" name="qm2l1_2" value="b" /> <code>None</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! .title() crea un string nuevo para la variable nombre y deja 'valdivia' intacto en la lista."><input type="radio" name="qm2l1_2" value="c" /> <code>"valdivia"</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. Tienes <code>turnos = ["mañana", "tarde", "noche"]</code> y escribes <code>print(turnos[3])</code>. ¿Qué sucede?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Los índices válidos son 0, 1 y 2; pedir el 3 lanza IndexError: list index out of range."><input type="radio" name="qm2l1_3" value="a" /> Lanza <code>IndexError: list index out of range</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: Python no da la vuelta al principio cuando superas el último índice."><input type="radio" name="qm2l1_3" value="b" /> Imprime <code>"mañana"</code> dando la vuelta.</label>
            <label class="quiz-option" data-feedback="Incorrecto: TypeError ocurre cuando el índice no es entero (por ejemplo un string), no cuando está fuera de rango."><input type="radio" name="qm2l1_3" value="c" /> Lanza <code>TypeError</code>.</label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>6. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Una lista (<code>list</code>) agrupa valores ordenados entre corchetes <code>[...]</code> bajo un nombre en plural.</li>
        <li>Los índices positivos parten en <code>0</code> y terminan en <code>len(lista) - 1</code>.</li>
        <li>Los índices negativos cuentan desde el final: <code>-1</code> es el último y <code>-2</code> el penúltimo.</li>
        <li>Puedes encadenar métodos del elemento extraído (como <code>lista[0].title()</code>) e insertarlo en <span lang="en">f-strings</span>.</li>
        <li>Un índice fuera de rango produce <code>IndexError</code>; un índice que no es entero produce <code>TypeError</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m2-leccion-2">Lección 2 (Cambiar, agregar y eliminar elementos)</a> aprenderás a modificar una lista en vivo con <code>append()</code>, <code>insert()</code>, <code>del</code>, <code>pop()</code> y <code>remove()</code>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-3-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-3"></div>
    `
  },
  {
    id: "m2-leccion-2",
    title: "Lección 2. Cambiar, agregar y eliminar elementos",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 2 · Lección 2: Cambiar, agregar y eliminar elementos</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m2-leccion-1">M2-L1 (¿Qué es una lista?)</a> y <a href="#m1-leccion-3">M1-L3 (Inmutabilidad de strings)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Reemplazar un elemento existente mediante asignación por índice (<code>lista[i] = nuevo</code>).</li>
            <li>Agregar datos al final con <code>append()</code> o en una posición concreta con <code>insert()</code>.</li>
            <li>Elegir correctamente entre <code>del</code>, <code>pop()</code> y <code>remove()</code> según si necesitas recuperar el elemento o borrar por valor.</li>
            <li>Reconocer por qué <code>remove()</code> lanza <code>ValueError</code> cuando el valor buscado no existe.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando armas una lista de compras para la feria, casi nunca queda igual del principio al fin: cambias las manzanas por peras, agregas cilantro al final, anotas pan al principio para no olvidarlo y tachas lo que ya metiste a la bolsa. A diferencia de los strings, las listas de Python son <strong>mutables</strong>: su contenido y su largo cambian en el mismo lugar de memoria.
      </p>

      <h2>1. Reemplazar, agregar al final (<code>append</code>) e insertar (<code>insert</code>)</h2>
      <p>
        En la Lección 3 del Módulo 1 viste que un string no se puede modificar por partes. Con una lista ocurre lo contrario: escribir <code>feria[0] = "durazno"</code> reemplaza directamente la referencia guardada en la casilla <code>0</code> sin crear una lista nueva.
      </p>
      <p>
        Para agregar elementos nuevos existen dos métodos muy distintos en rendimiento. <code>append(valor)</code> agrega al final en <strong>tiempo constante amortizado <code>O(1)</code></strong> porque Python reserva algo de espacio extra al final del bloque. En cambio, <code>insert(i, valor)</code> coloca el dato en el índice <code>i</code> y debe desplazar una casilla a la derecha a todos los elementos que siguen, lo que cuesta <strong>tiempo lineal <code>O(n)</code></strong> si insertas al principio de una lista muy grande.
      </p>

      <div class="code-playground" data-filename="carrito_feria.py">
        <textarea class="code-editor" spellcheck="false">feria = ["palta", "tomate", "lechuga"]
feria[1] = "tomate cherry"
feria.append("cilantro")
feria.insert(0, "pan amasado")
print("Lista actualizada:", feria)
print("Total de productos:", len(feria))</textarea>
      </div>

      <p>
        Fíjate en la línea 4: <code>feria.insert(0, "pan amasado")</code> empujó <code>"palta"</code> del índice <code>0</code> al <code>1</code>, y el resto se corrió una posición hacia la derecha. Todos los cambios ocurrieron sobre la misma lista <code>feria</code>, conservando exactamente el mismo contenedor en memoria.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>carrito_feria.py</code>, cambia el índice de <code>feria.insert(0, "pan amasado")</code> por <code>2</code> y vuelve a ejecutar el código. Observa qué elemento queda desplazado a la derecha y comprueba que <code>len(feria)</code> sigue siendo <code>5</code> porque insertaste la misma cantidad de productos, solo que en otra ubicación.
        </p>
      </div>

      <h2>2. Construir una lista desde vacío <code>[]</code></h2>
      <p>
        En programas reales rara vez conoces todos los datos de antemano. El patrón más habitual consiste en empezar con una lista vacía (<code>cola = []</code>) e ir agregando elementos con <code>append()</code> a medida que aparecen.
      </p>
      <p>
        Como las listas son mutables, una duda natural es qué pasa si escribes <code>respaldo = cola</code> y luego modificas una de las dos. Ese comportamiento (referencias, <code>is</code> frente a <code>==</code>, copia superficial y copia profunda) merece un estudio propio y lo veremos en profundidad en el <a href="#m5-leccion-4">Módulo 5 · Lección 4</a>. Por ahora, céntrate en dominar cómo mutar una sola lista con precisión.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m2-2-a">En <code>lista_desde_vacio.py</code> se ejecutan dos <code>append()</code> y luego un <code>insert(1, ...)</code>. ¿Qué elemento quedará en el índice <code>1</code> y cuál en el índice <code>-1</code>?</label>
          <textarea id="pred-m2-2-a" class="predict-input" rows="2" placeholder="Anota el orden esperado de los tres elementos..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> tras los dos <code>append()</code> la lista es <code>["boleta 101", "boleta 102"]</code>; al insertar <code>"boleta urgente"</code> en el índice <code>1</code>, desplaza a <code>"boleta 102"</code> al final (<code>-1</code>).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="lista_desde_vacio.py">
        <textarea class="code-editor" spellcheck="false">turnos = []
turnos.append("boleta 101")
turnos.append("boleta 102")
turnos.insert(1, "boleta urgente")
print("Orden de atención:", turnos)
print("Último en espera:", turnos[-1])</textarea>
      </div>

      <h2>3. Eliminar elementos: <code>del</code>, <code>pop()</code> y <code>remove()</code></h2>
      <p>
        Python entrega tres mecanismos para quitar datos de una lista, según si conoces la posición o el valor y si necesitas conservar el elemento eliminado:
      </p>
      <ul>
        <li><strong><code>del lista[i]</code>:</strong> borra el elemento del índice <code>i</code> y lo descarta para siempre (no devuelve ningún valor).</li>
        <li><strong><code>lista.pop([i])</code>:</strong> elimina el último elemento (o el del índice <code>i</code> si lo indicas) y <strong>lo devuelve</strong> para que puedas guardarlo en una variable o imprimirlo. <code>pop()</code> al final es <code>O(1)</code>; <code>pop(0)</code> es <code>O(n)</code>.</li>
        <li><strong><code>lista.remove(valor)</code>:</strong> busca el elemento por su contenido de izquierda a derecha y borra únicamente la <strong>primera coincidencia</strong>.</li>
      </ul>

      <div class="code-playground" data-filename="despacho_pedidos.py">
        <textarea class="code-editor" spellcheck="false">pedidos = ["empanada", "humita", "empanada", "pastel de choclo"]
del pedidos[1]
ultimo = pedidos.pop()
pedidos.remove("empanada")
print("Entregado con pop():", ultimo)
print("Pendientes:", pedidos)</textarea>
      </div>

      <p>
        Nota que en la línea 1 había dos <code>"empanada"</code>. Después de <code>del pedidos[1]</code> (que borró <code>"humita"</code>) y <code>pedidos.pop()</code> (que sacó y devolvió <code>"pastel de choclo"</code>), <code>pedidos.remove("empanada")</code> eliminó solo la primera aparición y dejó la segunda intacta. Elegir bien entre las tres operaciones hace tu código más legible: usa <code>del</code> cuando solo importa borrar por posición, <code>pop()</code> cuando necesitas mostrar o procesar el elemento que acabas de retirar, y <code>remove()</code> cuando conoces el valor pero no su índice exacto dentro de la lista.
      </p>
      <p>
        En la demo interactiva siguiente puedes probar cada botón paso a paso y ver en tiempo real cómo se desplazan las casillas y qué valor devuelve <code>pop()</code> en el encabezado superior.
      </p>

      <div class="interactive-widget" id="m2-mutator-demo">
        <div class="widget-title">Demo interactiva: modifica la lista en vivo <span id="m2-mutator-popped"></span></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-op="append">append("kiwi")</button>
          <button type="button" class="code-btn btn-viz-add" data-op="insert">insert(1, "pera")</button>
          <button type="button" class="code-btn btn-viz-mod" data-op="modify">frutas[0] = "fresa"</button>
          <button type="button" class="code-btn btn-viz-del" data-op="pop">pop()</button>
          <button type="button" class="code-btn btn-viz-del" data-op="remove">remove("uva")</button>
          <button type="button" class="code-btn btn-viz-del" data-op="del">del frutas[0]</button>
          <button type="button" class="code-btn" data-op="reset">↺ Reiniciar</button>
        </div>
        <div class="list-visualizer" id="m2-mutator-cells"></div>
        <div class="demo-code-line" id="m2-mutator-code"></div>
      </div>

      <h2>4. Cuando <code>remove()</code> no encuentra el valor: <code>ValueError</code></h2>
      <p>
        Mientras <code>del</code> y <code>pop()</code> fallan con <code>IndexError</code> si les pasas una posición inexistente, <code>remove(valor)</code> busca por contenido y detiene el programa con <code>ValueError: list.remove(x): x not in list</code> cuando el elemento no está en la lista.
      </p>

      <div class="code-playground" data-filename="error_remove_valor.py" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false">frutas = ["palta", "chirimoya"]
frutas.remove("durazno")
print(frutas)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: escribir <code>lista = lista.append("x")</code></div>
        <p>
          Los métodos <code>append()</code>, <code>insert()</code> y <code>remove()</code> modifican la lista en su sitio y devuelven <code>None</code>. Si asignas su resultado a la variable, reemplazas tu lista por <code>None</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: creer que <code>remove()</code> borra todos los duplicados</div>
        <p>
          <code>lista.remove(x)</code> elimina únicamente la primera aparición de <code>x</code>. En el Módulo 6 aprenderás a borrar todas las repeticiones con un bucle <code>while</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 3: abusar de <code>insert(0, x)</code> y <code>pop(0)</code></div>
        <p>
          Insertar o sacar en la posición <code>0</code> desplaza todos los demás elementos en memoria (<code>O(n)</code>). Cuando el orden lo permita, prefiere operar al final con <code>append()</code> y <code>pop()</code>.
        </p>
      </div>

      <h2>5. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m2-l2">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. Necesitas quitar el último elemento de <code>pendientes</code> y mostrarlo en pantalla en un aviso. ¿Qué herramienta conviene usar?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: del borra el elemento sin devolverlo, así que no podrías guardarlo para mostrarlo."><input type="radio" name="qm2l2_1" value="a" /> <code>del pendientes[-1]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! pop() elimina el último elemento y lo devuelve para asignarlo a una variable o imprimirlo."><input type="radio" name="qm2l2_1" value="b" /> <code>pendientes.pop()</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: remove() exige conocer el valor exacto y devuelve None."><input type="radio" name="qm2l2_1" value="c" /> <code>pendientes.remove(-1)</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M1) Si ejecutas <code>total = 1200 + 800</code> y luego <code>compras = ["pan"]; compras = compras.append("queso")</code>, ¿qué contiene ahora <code>compras</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! append() muta la lista y devuelve None, sobrescribiendo la variable compras."><input type="radio" name="qm2l2_2" value="a" /> <code>None</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: esa sería la lista si hubieras llamado a compras.append('queso') sin reasignar compras = ..."><input type="radio" name="qm2l2_2" value="b" /> <code>["pan", "queso"]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: la sintaxis es válida, no produce SyntaxError, pero sí un bug lógico al guardar None."><input type="radio" name="qm2l2_2" value="c" /> Lanza <code>SyntaxError</code>.</label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. Tienes <code>stock = ["sal", "azucar", "sal"]</code> y ejecutas <code>stock.remove("sal")</code>. ¿Cómo queda <code>stock</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: remove() solo elimina la primera coincidencia, no todas."><input type="radio" name="qm2l2_3" value="a" /> <code>["azucar"]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: 'sal' sí existe en la lista, así que no lanza ValueError."><input type="radio" name="qm2l2_3" value="b" /> Lanza <code>ValueError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Se elimina la primera 'sal' (índice 0) y queda ['azucar', 'sal']."><input type="radio" name="qm2l2_3" value="c" /> <code>["azucar", "sal"]</code></label>
          </div>
                  <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>6. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Las listas son mutables: puedes reemplazar una posición con <code>lista[i] = nuevo</code>.</li>
        <li><code>append(x)</code> agrega al final en <code>O(1)</code>; <code>insert(i, x)</code> inserta en el índice <code>i</code> desplazando el resto (<code>O(n)</code>).</li>
        <li><code>del lista[i]</code> borra por posición sin devolver; <code>pop([i])</code> borra y devuelve el dato.</li>
        <li><code>remove(valor)</code> borra solo la primera coincidencia y lanza <code>ValueError</code> si el valor no existe.</li>
        <li>Nunca reasignes el retorno de <code>append()</code>, <code>insert()</code> o <code>remove()</code> porque devuelven <code>None</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m2-leccion-3">Lección 3 (Organizar una lista)</a> aprenderás a ordenar datos de forma temporal o permanente con <code>sorted()</code>, <code>sort()</code> y <code>reverse()</code>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-3-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-7"></div>
    `
  }
];
