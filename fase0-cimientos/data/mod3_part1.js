window.MOD3_PART1 = [
  {
    id: "m3-leccion-1",
    title: "Lección 1. Recorrer una lista con un bucle for",
    isSub: false,
    html: `
      <h1>Lección 1 — Recorrer una lista con un bucle for</h1>
      <p>
        Imagina que administras la cartelera de un festival de magia y tienes una lista llamada <code>magos</code> con
        doscientos artistas confirmados. Si quisieras saludar a cada uno usando índices manuales como
        <code>print(magos[0])</code>, <code>print(magos[1])</code> y así sucesivamente, escribirías doscientas líneas
        casi idénticas. Peor aún: en cuanto alguien cancelara su presentación o se sumara un nuevo artista, tendrías
        que reescribir tu código a mano para no quedarte corto ni provocar un <code>IndexError</code>.
      </p>
      <p>
        En programación profesional nunca duplicamos instrucciones para procesar colecciones. Python resuelve este problema
        con el bucle <code>for</code>, una estructura que recorre cualquier secuencia elemento por elemento sin importar si
        contiene tres nombres o tres millones.
      </p>

      <h2>1.1 El protocolo iterador y la convención singular/plural</h2>
      <p>
        A diferencia de lenguajes como C o JavaScript clásico, donde sueles manejar un contador numérico manual
        (<code>i = 0; i &lt; n; i++</code>), el bucle <code>for</code> de Python trabaja directamente sobre los elementos.
        La sintaxis base es <code>for elemento in coleccion:</code>. Por claridad editorial, la comunidad adopta la
        convención de nombrar la lista en plural y la variable de iteración en singular: <code>for mago in magos:</code>,
        <code>for producto in productos:</code> o <code>for fila in filas:</code>.
      </p>

      <div class="code-playground" data-filename="magicians.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
for mago in magos:
    print(mago)

print("Último valor retenido en mago:", mago)</textarea>
      </div>

      <p>
        En la línea 1 creamos una lista de tres cadenas en memoria y la enlazamos al nombre <code>magos</code>. Al llegar
        a <code>for mago in magos:</code>, Python no copia la lista ni crea índices numéricos visibles; en su lugar ejecuta
        internamente el <strong>protocolo iterador</strong>. Primero llama de forma invisible a <code>iter(magos)</code> para
        obtener un objeto iterador con un puntero interno posicionado antes del índice <code>0</code>.
      </p>
      <p>
        En cada vuelta del bucle, Python invoca <code>next()</code> sobre ese iterador. En la primera vuelta, <code>next()</code>
        devuelve la referencia a <code>"alice"</code> y la asigna a la variable <code>mago</code>, ejecutando el bloque
        indentado. En la segunda vuelta, <code>mago</code> pasa a apuntar a <code>"david"</code>; en la tercera, a
        <code>"carolina"</code>. Cuando vuelve a pedir el siguiente elemento y ya no quedan más, el iterador lanza
        internamente la señal <code>StopIteration</code>, que el bucle captura en silencio para terminar con limpieza.
      </p>
      <p>
        Fíjate en la última línea fuera del bucle: <code>mago</code> sigue existiendo y conserva el valor
        <code>"carolina"</code>. En Python, un bucle <code>for</code> no crea un ámbito aislado propio; la variable de
        iteración permanece viva en el ámbito actual con la referencia del último elemento procesado.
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

      <h2>1.2 Ejecutar múltiples instrucciones dentro del bucle</h2>
      <p>
        Un bucle rara vez contiene una sola línea. Todas las sentencias consecutivas que compartan el mismo nivel de
        indentación (por estándar, 4 espacios) forman el cuerpo del bucle y se ejecutan en bloque para cada elemento antes
        de avanzar al siguiente.
      </p>

      <div class="code-playground" data-filename="magicians_msg.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
for mago in magos:
    nombre_limpio = mago.title()
    print(f"{nombre_limpio}, ¡ese fue un gran truco!")
    print(f"No puedo esperar para ver tu próximo truco, {nombre_limpio}.\\n")</textarea>
      </div>

      <p>
        En cada iteración, Python entra al bloque indentado desde arriba hacia abajo. Primero crea la variable temporal
        <code>nombre_limpio</code> llamando a <code>.title()</code> sobre la cadena actual (sin modificar la lista
        <code>magos</code> original, porque los strings son inmutables). Luego imprime dos mensajes personalizados usando
        esa variable recién calculada.
      </p>
      <p>
        Solo cuando termina la última instrucción indentada del cuerpo, Python regresa al encabezado <code>for</code> y
        solicita el siguiente artista al iterador. Por eso ves primero los dos mensajes completos de Alice, después los
        dos de David y finalmente los dos de Carolina, en lugar de ver todos los primeros saludos juntos.
      </p>

      <h2>1.3 Qué ocurre dentro frente a fuera del bloque indentado</h2>
      <p>
        En cuanto escribes una línea al mismo nivel de margen izquierdo que la palabra <code>for</code>, le indicas al
        intérprete que el cuerpo del bucle ha terminado. Esa instrucción se ejecutará exactamente una vez al finalizar
        todas las iteraciones.
      </p>

      <div class="code-playground" data-filename="after_loop.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
total = 0

for mago in magos:
    total += 1
    print(f"[{total}] Presentando a {mago.title()}")

print(f"\\nGracias a los {total} artistas por el espectáculo.")</textarea>
      </div>

      <p>
        Aquí combinamos un acumulador externo <code>total</code> inicializado en <code>0</code> antes de empezar. Dentro del
        bucle incrementamos <code>total</code> en cada vuelta y lo mostramos junto al nombre. Cuando el iterador se agota,
        el flujo sale del bucle y ejecuta el <code>print()</code> final sin indentación una sola vez, mostrando el conteo
        definitivo.
      </p>

      <div class="interactive-widget" id="m3-indent-demo">
        <div class="widget-title">Demo interactiva: mueve la última línea dentro o fuera del bucle</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m3-indent-toggle">Mover línea dentro del bucle</button>
        </div>
        <div class="demo-code-line" id="m3-indent-code"></div>
        <div class="demo-code-line" id="m3-indent-out" style="margin-top: 8px; white-space: pre-wrap;"></div>
      </div>

      <h2>1.4 Qué pasa si intentas iterar sobre algo no iterable</h2>
      <p>
        Como <code>for</code> depende del protocolo <code>iter()</code>, solo funciona sobre objetos que implementen ese
        protocolo (listas, tuplas, strings, rangos, diccionarios). Si por error pasas un número entero o <code>None</code>,
        Python detiene el programa de inmediato con un <code>TypeError</code>:
      </p>

      <div class="code-block"><pre><code>cantidad = 5
for numero in cantidad:
    print(numero)

# Traceback (most recent call last):
#   File "error_iter.py", line 2, in &lt;module&gt;
#     for numero in cantidad:
# TypeError: 'int' object is not iterable</code></pre></div>

      <p>
        Lee el traceback desde la última línea hacia arriba: <code>'int' object is not iterable</code> significa que
        <code>cantidad</code> apunta a un entero único, no a una colección de elementos. Para recorrer del 0 al 4 usarías
        <code>range(cantidad)</code>, que veremos en la Lección 3.
      </p>

      <div class="callout">
        <div class="callout-title">Trampa: la variable del bucle sobrevive al terminar</div>
        <p>
          Si antes del bucle tenías una variable con el mismo nombre (por ejemplo <code>mago = "invitado"</code>), el
          <code>for mago in magos:</code> la sobrescribirá en cada vuelta y al terminar seguirá valiendo el último elemento
          (o quedará con su valor previo si <code>magos</code> estaba vacía, sin entrar jamás al cuerpo).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Trampa: no modifiques el tamaño de la lista mientras la recorres</div>
        <p>
          Hacer <code>magos.remove(mago)</code> o <code>magos.pop()</code> dentro de un <code>for mago in magos:</code>
          desplaza los índices en memoria mientras el iterador sigue avanzando de uno en uno, provocando que Python se salte
          elementos en silencio. Si necesitas filtrar, construye una lista nueva.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con iterar sobre un string por accidente</div>
        <p>
          Una cadena de texto también es iterable. Si escribes <code>for letra in "alice":</code> en lugar de pasar una
          lista de nombres, Python recorrerá carácter por carácter (<code>'a'</code>, <code>'l'</code>, <code>'i'</code>...)
          sin lanzar ningún error.
        </p>
      </div>
    `
  },
  {
    id: "m3-leccion-2",
    title: "Lección 2. Evitar errores de indentación",
    isSub: false,
    html: `
      <h1>Lección 2 — Evitar errores de indentación</h1>
      <p>
        En lenguajes heredados de C, los bloques de código se delimitan con llaves <code>{ ... }</code> y la sangría visual
        es meramente estética: puedes escribir todo en una línea o desalinear el código sin que el compilador proteste.
        Python tomó la decisión opuesta: eliminó las llaves y convirtió la <strong>indentación</strong> (los espacios al
        principio de cada línea) en parte obligatoria de la gramática.
      </p>
      <p>
        Esta regla garantiza que cualquier archivo Python que leas tenga una estructura visual honesta, pero al principio
        origina dos familias de fallos muy distintas: errores que el intérprete detecta antes de ejecutar una sola línea, y
        <strong>errores lógicos silenciosos</strong> donde el programa corre sin quejarse pero calcula resultados falsos.
      </p>

      <h2>2.1 Olvidar la indentación y olvidar los dos puntos (<code>:</code>)</h2>
      <p>
        Todo encabezado compuesto (<code>for</code>, <code>if</code>, <code>def</code>) debe terminar con dos puntos
        <code>:</code> para anunciar que viene un bloque subordinado, y la línea siguiente debe estar desplazada hacia la
        derecha (4 espacios por estándar). Si fallas en cualquiera de estas dos piezas, Python aborta en fase de análisis
        sintáctico.
      </p>

      <div class="code-block"><pre><code># Caso A: olvidar indentar después de los dos puntos
magos = ["alice", "david", "carolina"]
for mago in magos:
print(mago)

# File "indent_1.py", line 3
#     print(mago)
#     ^
# IndentationError: expected an indented block after 'for' statement on line 2

# Caso B: olvidar los dos puntos al final del encabezado
for mago in magos
    print(mago)

# File "colon_err.py", line 1
#     for mago in magos
#                      ^
# SyntaxError: expected ':'</code></pre></div>

      <p>
        Observa cómo el puntero <code>^</code> del traceback señala exactamente el lugar donde la gramática se rompió. En el
        Caso A, el analizador vio el <code>:</code> de la línea 2, abrió un bloque esperando mayor sangría y encontró la
        línea 3 pegada al margen izquierdo: por eso lanza <code>IndentationError</code>. En el Caso B, la línea 1 terminó
        abruptamente sin <code>:</code>, por lo que falla con <code>SyntaxError: expected ':'</code> antes siquiera de
        revisar la línea siguiente.
      </p>

      <h2>2.2 Indentar sin un bloque previo</h2>
      <p>
        El error inverso ocurre cuando presionas la barra espaciadora o el tabulador en una línea suelta que no pertenece a
        ningún <code>for</code> ni <code>if</code> abierto. A veces pasa tras borrar un bucle viejo y dejar una línea
        huérfana con sangría.
      </p>

      <div class="code-block"><pre><code>mensaje = "¡Bienvenidos al espectáculo!"
    print(mensaje)

# File "unexpected.py", line 2
#     print(mensaje)
#     ^
# IndentationError: unexpected indent</code></pre></div>

      <p>
        La línea 1 es una asignación simple al nivel raíz (columna 0). Como no termina en <code>:</code>, Python no espera
        un sub-bloque; al toparse con 4 espacios en la línea 2, rechaza el archivo con <code>unexpected indent</code>.
        Veamos ahora cómo luce el código corregido en el editor ejecutable:
      </p>

      <div class="code-playground" data-filename="clean_indent.py">
        <textarea class="code-editor" spellcheck="false">mensaje = "¡Bienvenidos al espectáculo!"
print(mensaje)

magos = ["alice", "david", "carolina"]
for mago in magos:
    print(f"En escena: {mago.title()}")</textarea>
      </div>

      <p>
        En este ejemplo limpio, las líneas 1, 2, 4 y 5 comparten el nivel raíz (0 espacios), mientras que únicamente la línea
        6 tiene 4 espacios porque pertenece al cuerpo del <code>for</code>.
      </p>

      <h2>2.3 El error lógico silencioso: indentar de menos</h2>
      <p>
        Los errores anteriores son molestos, pero al menos te avisan con un traceback rojo. Mucho más peligroso en
        producción es el <strong>error lógico</strong>: código sintácticamente válido que hace algo distinto a lo que
        imaginabas. El ejemplo clásico es olvidar indentar la segunda línea que debía repetirse dentro del bucle.
      </p>

      <div class="code-playground" data-filename="logic_missing_indent.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
for mago in magos:
    print(f"{mago.title()}, ¡gran truco!")
print(f"Te esperamos de vuelta, {mago.title()}.")</textarea>
      </div>

      <p>
        Ejecuta el bloque y observa la salida: Alice y David reciben el primer mensaje, pero <strong>solo Carolina</strong>
        recibe la despedida final. ¿Por qué? Porque la línea 4 está al nivel del margen izquierdo, así que Python cierra el
        bucle al terminar la línea 3.
      </p>
      <p>
        Como vimos en la Lección 1, la variable <code>mago</code> conserva el último valor asignado al acabar el recorrido
        (<code>"carolina"</code>). Por eso la línea 4 no lanza <code>NameError</code> ni falla: se ejecuta una única vez
        después del bucle usando ese último valor residual, camuflando el bug.
      </p>

      <h2>2.4 El error lógico inverso: indentar de más después del bucle</h2>
      <p>
        El espejo del fallo anterior sucede cuando dejas indentada una línea de resumen o cierre que debía ejecutarse una
        sola vez al final. Python la absorbe dentro del cuerpo del bucle y la repite en cada iteración.
      </p>

      <div class="code-playground" data-filename="logic_extra_indent.py">
        <textarea class="code-editor" spellcheck="false">precios = [12.50, 8.00, 15.50]
total = 0

for precio in precios:
    total += precio
    print(f"Total final a pagar: \${total:.2f}")</textarea>
      </div>

      <p>
        Si esto fuera una pasarela de pagos, imprimirías o enviarías un recibo "final" tres veces distintas con montos
        parciales (<code>12.50</code>, <code>20.50</code>, <code>36.00</code>). Para arreglarlo basta con quitar los 4
        espacios del <code>print()</code> final para sacarlo del bloque <code>for</code>.
      </p>

      <div class="callout">
        <div class="callout-title">Error de sintaxis vs. error lógico</div>
        <p>
          Un <code>SyntaxError</code> o <code>IndentationError</code> detiene el programa antes de empezar y te dice la
          línea exacta del fallo. Un error lógico pasa todas las comprobaciones de sintaxis, corre sin lanzar excepciones y
          corrompe tus cálculos o reportes en silencio.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca mezcles tabulaciones y espacios (<code>TabError</code>)</div>
        <p>
          En Python 3 está prohibido mezclar tabuladores reales (<code>\\t</code>) con espacios dentro del mismo archivo: si
          una línea usa un Tab y la siguiente usa 4 espacios, aunque parezcan alineadas en pantalla, Python lanzará
          <code>TabError: inconsistent use of tabs and spaces in indentation</code>. Configura tu editor para que la tecla
          Tab inserte 4 espacios.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Regla práctica antes de ejecutar un bucle</div>
        <p>
          Pregúntate línea por línea: <em>"¿Esto debe ocurrir una vez por cada elemento o una vez por toda la lista?"</em>
          Si es por cada elemento (acumular, validar, transformar), va indentado; si es por toda la lista (imprimir un
          total, guardar un archivo final), va al margen izquierdo.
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

      <div class="exercise-judge" data-exercise-id="ej-4-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-2"></div>
    `
  },
  {
    id: "m3-leccion-3",
    title: "Lección 3. Crear listas numéricas",
    isSub: false,
    html: `
      <h1>Lección 3 — Crear listas numéricas</h1>
      <p>
        Supongamos que estás programando el sistema de niveles de un videojuego y necesitas simular 10 millones de
        coordenadas o calcular los primeros mil cuadrados perfectos. Escribir <code>[1, 2, 3, ..., 1000]</code> a mano es
        impensable, pero además hay un detalle de ingeniería: si creas una lista gigante en memoria solo para contar del
        <code>0</code> al <code>10_000_000</code>, consumirás cientos de megabytes de RAM innecesariamente.
      </p>
      <p>
        Python resuelve ambos frentes con <code>range()</code>, una herramienta sorprendentemente eficiente que genera
        números bajo demanda sin guardar la secuencia entera en memoria, combinada con funciones estadísticas integradas y
        <strong>comprensiones de listas</strong>.
      </p>

      <h2>3.1 Cómo funciona <code>range()</code> y por qué es perezoso (<em>lazy</em>)</h2>
      <p>
        Cuando escribes <code>range(1, 5)</code>, Python sigue la regla de <strong>semi-intervalo <code>[inicio, fin)</code></strong>:
        empieza en <code>1</code> y se detiene justo antes de llegar a <code>5</code>, produciendo <code>1, 2, 3, 4</code>.
        Si pasas un único argumento, como <code>range(5)</code>, asume que el inicio es <code>0</code> y genera
        <code>0, 1, 2, 3, 4</code>.
      </p>

      <div class="code-playground" data-filename="range_lazy.py">
        <textarea class="code-editor" spellcheck="false">rango = range(1, 1_000_001)
print("Objeto range:", rango)
print("Primeros 5 con list():", list(range(1, 6)))

for n in range(10, 0, -2):
    print("Cuenta regresiva:", n)</textarea>
      </div>

      <p>
        Al imprimir <code>rango</code> en la línea 2 no ves un millón de números, sino <code>range(1, 1000001)</code>.
        Esto ocurre porque <code>range</code> es un objeto de <strong>evaluación perezosa</strong> (<em>lazy</em>): en
        memoria únicamente almacena tres enteros (<code>start</code>, <code>stop</code> y <code>step</code>), ocupando
        espacio constante <code>O(1)</code> sin importar si abarca diez o mil millones de números.
      </p>
      <p>
        Solo cuando lo envuelves en <code>list(range(1, 6))</code> obligas a Python a materializar cada entero dentro de una
        lista real en RAM. El tercer argumento es el <strong>paso</strong> (<code>step</code>): en <code>range(10, 0, -2)</code>
        usamos un paso negativo para descender de dos en dos desde <code>10</code> hasta <code>2</code> (sin incluir el
        <code>0</code>).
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

      <h2>3.2 Errores frecuentes con <code>range()</code>: paso cero y flotantes</h2>
      <p>
        Aunque <code>range()</code> acepta enteros positivos y negativos, exige que todos sus argumentos sean
        <code>int</code> y que el paso jamás sea <code>0</code> (de lo contrario la secuencia jamás avanzaría hacia el
        límite). Observa el error que lanza Python en ese caso:
      </p>

      <div class="code-block"><pre><code>list(range(1, 10, 0))

# Traceback (most recent call last):
#   File "range_zero.py", line 1, in &lt;module&gt;
#     list(range(1, 10, 0))
# ValueError: range() arg 3 must not be zero</code></pre></div>

      <p>
        Si pasas decimales como <code>range(0, 1, 0.2)</code> recibirás <code>TypeError: 'float' object cannot be
        interpreted as an integer</code>. Cuando necesites pasos decimales, trabaja con enteros multiplicados (por ejemplo
        décimas de 0 a 10) y divide por <code>10</code> dentro del bucle.
      </p>

      <h2>3.3 Estadísticas rápidas con <code>min()</code>, <code>max()</code> y <code>sum()</code></h2>
      <p>
        Cuando ya tienes una lista de números, Python incluye tres funciones integradas optimizadas en C para obtener el
        menor valor, el mayor y la suma total en una sola llamada, sin escribir bucles acumuladores manuales.
      </p>

      <div class="code-playground" data-filename="stats.py">
        <textarea class="code-editor" spellcheck="false">puntuaciones = [84, 92, 77, 100, 68, 95]
print("Mínimo:", min(puntuaciones))
print("Máximo:", max(puntuaciones))
print("Suma:", sum(puntuaciones))
print("Promedio:", sum(puntuaciones) / len(puntuaciones))</textarea>
      </div>

      <p>
        Cada una recorre internamente la lista en tiempo lineal <code>O(n)</code>: <code>min()</code> y <code>max()</code> comparan
        elemento a elemento y <code>sum()</code> acumula el total. Combinando <code>sum(puntuaciones) / len(puntuaciones)</code>
        obtienes el promedio en una línea expresiva y sin variables temporales.
      </p>

      <h2>3.4 Anatomía de una <em>list comprehension</em> frente a un <code>for</code></h2>
      <p>
        Construir una lista transformada con <code>lista_vacia = []</code> seguido de un <code>for</code> y
        <code>.append()</code> es tan habitual que Python ofrece una sintaxis compacta y más rápida llamada
        <strong>comprensión de listas</strong> (<em>list comprehension</em>): <code>[expresion for variable in iterable]</code>.
      </p>

      <div class="code-playground" data-filename="comprehensions.py">
        <textarea class="code-editor" spellcheck="false"># Forma clásica con bucle for
cuadrados_for = []
for v in range(1, 6):
    cuadrados_for.append(v ** 2)

# Forma pythónica con list comprehension
cuadrados_comp = [v ** 2 for v in range(1, 6)]

print("Con for:", cuadrados_for)
print("Con comprehension:", cuadrados_comp)</textarea>
      </div>

      <p>
        Lee una comprensión de derecha a izquierda en tres piezas: primero los corchetes <code>[ ... ]</code> indican que
        el resultado será una lista nueva; segundo, la cláusula <code>for v in range(1, 6)</code> genera cada valor de
        <code>v</code>; tercero, la expresión a la izquierda <code>v ** 2</code> calcula el elemento que se insertará en
        la nueva lista.
      </p>
      <p>
        Además de ahorrar tres líneas de código, una comprensión se ejecuta ligeramente más rápido que un bucle con
        <code>.append()</code> porque el intérprete evita buscar y llamar repetidamente al método <code>append</code> en
        cada iteración. También puedes añadir una condición al final, por ejemplo <code>[v ** 2 for v in range(1, 11)
        if v % 2 == 0]</code>, para transformar y filtrar valores en una sola pasada limpia, manteniendo siempre la
        expresión corta y fácil de leer para cualquier miembro del equipo.
      </p>

      <div class="interactive-widget" id="m3-comp-lab">
        <div class="widget-title">Demo interactiva: prueba expresiones de list comprehension</div>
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

      <div class="callout">
        <div class="callout-title">Trampa clásica: error por uno (<em>off-by-one</em>)</div>
        <p>
          Recuerda que <code>range(1, 10)</code> llega solo hasta el <code>9</code>. Si un ejercicio pide los números del
          1 al 10 inclusive, el límite superior debe ser <code>11</code>: <code>range(1, 11)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>min([])</code> y <code>max([])</code> fallan sobre listas vacías</div>
        <p>
          Mientras que <code>sum([])</code> devuelve <code>0</code> con seguridad, llamar a <code>min([])</code> o
          <code>max([])</code> sobre una lista vacía lanza <code>ValueError: min() arg is an empty sequence</code>. Valida
          con <code>if datos:</code> antes de calcular extremos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No abuses de las comprensiones para efectos secundarios</div>
        <p>
          Usa list comprehensions solo cuando quieras <strong>crear una nueva lista</strong> con los resultados. Escribir
          <code>[print(x) for x in datos]</code> crea una lista basura llena de <code>None</code> en memoria; para imprimir,
          usa siempre un bucle <code>for</code> normal.
        </p>
      </div>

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
