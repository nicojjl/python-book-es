window.MOD3_PART1 = [
  {
    id: "m3-leccion-1",
    title: "Lección 1. Recorrer una lista con un bucle for",
    isSub: false,
    html: `
      <h1>Lección 1 — Recorrer una lista completa con un bucle <code>for</code></h1>
      <p>
        Cuando tienes una lista con decenas o miles de elementos, no es práctico repetir
        <code>print(lista[0])</code>, <code>print(lista[1])</code>... Un <strong>bucle <code>for</code></strong>
        le dice a Python: <em>"toma cada elemento de esta lista, uno por uno, y ejecuta estas instrucciones"</em>.
      </p>

      <h2>1.1 Un vistazo más cercano al bucle</h2>
      <p>
        La sintaxis es <code>for elemento in lista:</code>. Imagina un <strong>cajero</strong> que atiende
        a cada cliente de la fila, uno detrás de otro, hasta que no queda nadie. Por buena práctica, usa
        <strong>singular para la variable del bucle y plural para la lista</strong> (por ejemplo
        <code>for gato in gatos:</code> o <code>for mago in magos:</code>).
      </p>

      <div class="code-playground" data-filename="magicians.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
for mago in magos:
    print(mago)</textarea>
      </div>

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

      <h2>1.2 Hacer más trabajo dentro de un bucle <code>for</code></h2>
      <p>
        Todas las líneas indentadas debajo de <code>for ...:</code> forman el cuerpo del bucle y se repiten
        para cada elemento. Puedes combinar métodos de strings y f-strings:
      </p>

      <div class="code-playground" data-filename="magicians_msg.py">
        <textarea class="code-editor" spellcheck="false">magos = ["alice", "david", "carolina"]
for mago in magos:
    print(f"{mago.title()}, ¡ese fue un gran truco!")
    print(f"No puedo esperar para ver tu próximo truco, {mago.title()}.\\n")</textarea>
      </div>

      <h2>1.3 Hacer algo después del bucle <code>for</code></h2>
      <p>
        Cualquier línea escrita <strong>sin indentación</strong> después del bucle se ejecuta
        <strong>una sola vez</strong> cuando el bucle termina.
      </p>

      <div class="interactive-widget" id="m3-indent-demo">
        <div class="widget-title">Demo interactiva: mueve la última línea dentro o fuera del bucle</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m3-indent-toggle">Mover línea dentro del bucle</button>
        </div>
        <div class="demo-code-line" id="m3-indent-code"></div>
        <div class="demo-code-line" id="m3-indent-out" style="margin-top: 8px; white-space: pre-wrap;"></div>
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
        Python usa los espacios al inicio de cada línea (<strong>indentación</strong>) para saber qué
        instrucciones pertenecen a un bloque. Un espacio de más o de menos puede provocar un error de
        sintaxis o un comportamiento inesperado.
      </p>

      <h2>2.1 Olvidar la indentación</h2>
      <p>
        Después de una línea terminada en <code>:</code>, Python espera al menos una línea indentada. Si la
        olvidas, lanza <code>IndentationError: expected an indented block</code>.
      </p>

      <h2>2.2 Olvidar indentar líneas adicionales</h2>
      <p>
        Si querías repetir dos líneas dentro del bucle pero solo indentas la primera, Python no lanza error:
        ejecuta la segunda línea <strong>una sola vez</strong> al final (<strong>error lógico</strong>).
      </p>

      <h2>2.3 Indentar innecesariamente</h2>
      <p>
        Si indentas una línea que no pertenece a ningún bloque (sin <code>for</code> o <code>if</code> previo),
        Python lanza <code>IndentationError: unexpected indent</code>.
      </p>

      <h2>2.4 Indentar innecesariamente después del bucle</h2>
      <p>
        Si dejas indentado un mensaje de despedida que debía salir solo al final, se repetirá en cada vuelta
        del bucle (otro <strong>error lógico</strong>).
      </p>

      <h2>2.5 Olvidar los dos puntos (<code>:</code>)</h2>
      <p>
        Olvidar los dos puntos al final de <code>for elemento in lista</code> provoca
        <code>SyntaxError: expected ':'</code>.
      </p>

      <div class="callout">
        <div class="callout-title">Error de sintaxis vs. error lógico</div>
        <p>
          Un <strong>error de sintaxis</strong> (<code>SyntaxError</code> / <code>IndentationError</code>) impide
          que Python ejecute el programa y te muestra un traceback. Un <strong>error lógico</strong> sí se
          ejecuta sin fallar, pero produce un resultado equivocado (por ejemplo, repetir un resumen final dentro
          de un bucle).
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
        Las listas de números son esenciales para puntuaciones, coordenadas, temperaturas o estadísticas.
        Python ofrece la función <code>range()</code> para generar secuencias numéricas sin escribirlas a mano.
      </p>

      <h2>3.1 Usar la función <code>range()</code></h2>
      <p>
        <code>range(1, 5)</code> genera <code>1, 2, 3, 4</code>: <strong>el límite superior no se incluye</strong>.
        Olvidar esto causa el clásico <strong>error por uno</strong> (<em>off-by-one</em>): si quieres llegar al
        5, debes escribir <code>range(1, 6)</code>.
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

      <h2>3.2 Usar <code>range()</code> para crear una lista de números</h2>
      <p>
        Envuelve <code>range()</code> con <code>list()</code> para convertir la secuencia en lista. Un tercer
        argumento indica el <strong>paso</strong> (por ejemplo <code>range(2, 11, 2)</code> cuenta de 2 en 2).
        También puedes construir listas con <code>for</code> + <code>append()</code>:
      </p>

      <div class="code-playground" data-filename="squares.py">
        <textarea class="code-editor" spellcheck="false">pares = list(range(2, 11, 2))
print("Pares:", pares)

cuadrados = []
for valor in range(1, 11):
    cuadrados.append(valor ** 2)
print("Cuadrados:", cuadrados)</textarea>
      </div>

      <h2>3.3 Estadísticas simples con una lista de números</h2>
      <p>
        Python incluye funciones integradas rápidas para listas numéricas: <code>min()</code>,
        <code>max()</code> y <code>sum()</code>.
      </p>

      <div class="code-playground" data-filename="stats.py">
        <textarea class="code-editor" spellcheck="false">digitos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
print("Mínimo:", min(digitos))
print("Máximo:", max(digitos))
print("Suma:", sum(digitos))</textarea>
      </div>

      <h2>3.4 Comprensiones de listas (<em>list comprehensions</em>)</h2>
      <p>
        Una comprensión de listas combina el bucle <code>for</code> y la creación de elementos en una sola
        línea elegante: <code>[expresión for variable in rango]</code>. Compara ambas versiones:
      </p>

      <table>
        <thead>
          <tr><th>Con bucle <code>for</code></th><th>Con comprensión de listas</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code>cuadrados = []<br/>for v in range(1, 6):<br/>&nbsp;&nbsp;&nbsp;&nbsp;cuadrados.append(v ** 2)</code></td>
            <td><code>cuadrados = [v ** 2 for v in range(1, 6)]</code></td>
          </tr>
        </tbody>
      </table>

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
