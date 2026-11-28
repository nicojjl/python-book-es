window.MOD6_PART1 = [
  {
    id: "m6-leccion-1",
    title: "Lección 1. Cómo funciona la función input()",
    isSub: false,
    html: `
      <h1>Lección 1 — Cómo funciona la función <code>input()</code></h1>
      <p>
        Hasta ahora tus programas usaban valores escritos directamente en el código. Con <code>input()</code>
        el programa se detiene, muestra un mensaje (<em>prompt</em>) y espera a que el usuario escriba algo.
        Aquí en el libro, cuando pulses <strong>▶ Ejecutar</strong> sobre un bloque con <code>input()</code>,
        aparecerá un cuadro de entrada interactivo junto a la salida.
      </p>

      <h2>1.1 Escribir indicaciones claras (<em>prompts</em>)</h2>
      <p>
        Termina siempre tu mensaje con un espacio (<code>"¿Cómo te llamas? "</code>) para separar la
        pregunta de la respuesta. Si el mensaje es largo, constrúyelo en varias líneas usando <code>+=</code>:
      </p>

      <div class="code-playground" data-filename="greeter.py">
        <textarea class="code-editor" spellcheck="false">prompt = "Si nos dices tu nombre, podemos personalizar los mensajes.\\n"
prompt += "¿Cómo te llamas? "

nombre = input(prompt)
print(f"¡Hola, {nombre}!")</textarea>
      </div>

      <h2>1.2 Usar <code>int()</code> para aceptar entrada numérica</h2>
      <p>
        <code>input()</code> <strong>siempre devuelve texto (<code>str</code>)</strong>, incluso si el usuario
        escribe <code>25</code>. Si intentas comparar texto con un número (<code>edad &gt;= 18</code>), Python
        lanzará <code>TypeError</code>. La solución es convertir con <code>int(input(...))</code>. (Si el
        usuario escribe letras en lugar de dígitos, Python lanzará <code>ValueError</code> indicando que no
        puede convertir esas letras a entero).
      </p>

      <div class="code-playground" data-filename="rollercoaster.py">
        <textarea class="code-editor" spellcheck="false">altura = int(input("¿Cuánto mides en cm? "))
if altura >= 120:
    print("¡Tienes altura suficiente para subir!")
else:
    print("Podrás subir cuando crezcas un poco más.")</textarea>
      </div>

      <h2>1.3 El operador módulo (<code>%</code>)</h2>
      <p>
        El operador módulo devuelve el <strong>resto</strong> de una división (<code>7 % 3 = 1</code>). Su uso
        clásico es comprobar si un número es par o impar (<code>numero % 2 == 0</code>).
      </p>

      <div class="interactive-widget" id="m6-mod-calc">
        <div class="widget-title">Calculadora visual de división larga: cociente (<code>//</code>) y resto (<code>%</code>)</div>
        <div class="demo-controls">
          <label>Dividendo: <input type="number" class="judge-inputs-field" id="m6-mod-a" value="7" min="0" max="999" style="width:80px;" /></label>
          <label>Divisor: <input type="number" class="judge-inputs-field" id="m6-mod-b" value="3" min="1" max="99" style="width:80px;" /></label>
        </div>
        <div class="demo-code-line" id="m6-mod-drawing" style="white-space: pre;"></div>
        <div class="div-cards" id="m6-mod-cards"></div>
      </div>

      <h2>1.4 Aceptar entrada en Python 2.7 (nota histórica)</h2>
      <div class="callout">
        <div class="callout-title">Nota histórica: <code>raw_input()</code> vs. <code>input()</code></div>
        <p>
          En Python 2.7 se usaba <code>raw_input()</code> para leer texto, mientras que <code>input()</code>
          evaluaba el texto como código Python. En <strong>Python 3</strong> solo existe <code>input()</code>
          y siempre devuelve una cadena de texto segura.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-7-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-3"></div>
    `
  },
  {
    id: "m6-leccion-2",
    title: "Lección 2. Introducción a los bucles while",
    isSub: false,
    html: `
      <h1>Lección 2 — Introducción a los bucles <code>while</code></h1>
      <p>
        Mientras que <code>for</code> recorre una colección finita, el bucle <code>while</code> repite un
        bloque <strong>MIENTRAS</strong> una condición sea verdadera. Analogía: <em>"mientras tengas hambre,
        sigue comiendo"</em>.
      </p>

      <h2>2.1 El bucle <code>while</code> en acción</h2>
      <div class="code-playground" data-filename="counting.py">
        <textarea class="code-editor" spellcheck="false">numero = 1
while numero <= 5:
    print(numero)
    numero += 1</textarea>
      </div>

      <div class="flow-diagram" id="m6-flow-while" aria-label="Flujo de ejecución del bucle while">
        <div class="flow-node" data-w-step="0">
          <div class="flow-node-title">1. Condición</div>
          <div class="flow-node-sub"><code>numero &lt;= 5</code></div>
        </div>
        <div class="flow-arrow" data-w-arrow="0" aria-hidden="true">→</div>
        <div class="flow-node" data-w-step="1">
          <div class="flow-node-title">2. ¿True?</div>
          <div class="flow-node-sub">Ejecuta el bloque y vuelve a evaluar</div>
        </div>
        <div class="flow-arrow" data-w-arrow="1" aria-hidden="true">→</div>
        <div class="flow-node" data-w-step="2">
          <div class="flow-node-title">3. ¿False?</div>
          <div class="flow-node-sub">Sale del bucle</div>
        </div>
        <div class="flow-controls">
          <button type="button" class="code-btn btn-viz-add" id="m6-w-sim-btn">▶ Simular ciclo while</button>
          <span id="m6-w-status" class="flow-status">Pulsa para animar el ciclo.</span>
        </div>
      </div>

      <h2>2.2 Dejar que el usuario decida cuándo salir</h2>
      <p>
        Inicializa la variable de control antes del bucle (ej. <code>mensaje = ""</code>) para que Python
        pueda evaluar <code>while mensaje != "salir":</code> en la primera vuelta.
      </p>

      <h2>2.3 Usar una bandera (<em>flag</em>)</h2>
      <p>
        Cuando hay varias condiciones que pueden detener un programa (como en un videojuego), usa una
        variable booleana <code>activo = True</code> y corre <code>while activo:</code>; cualquiera de los
        eventos puede cambiar <code>activo = False</code>.
      </p>

      <h2>2.4 Usar <code>break</code> para salir de un bucle</h2>
      <p>
        La sentencia <code>break</code> termina inmediatamente el bucle actual sin ejecutar el resto del
        bloque (también funciona dentro de bucles <code>for</code>).
      </p>

      <h2>2.5 Usar <code>continue</code> en un bucle</h2>
      <p>
        <code>continue</code> salta el resto de la vuelta actual y regresa al inicio del bucle para evaluar la
        siguiente iteración (útil para imprimir solo impares, saltando los pares).
      </p>

      <table>
        <thead>
          <tr><th>Sentencia</th><th>Efecto inmediato</th><th>Cuándo usarla</th></tr>
        </thead>
        <tbody>
          <tr><td><code>break</code></td><td>Abandona el bucle por completo</td><td>Cuando encuentras lo buscado o el usuario pide salir.</td></tr>
          <tr><td><code>continue</code></td><td>Salta a la siguiente iteración</td><td>Cuando quieres omitir ciertos elementos sin parar el bucle.</td></tr>
        </tbody>
      </table>

      <h2>2.6 Evitar bucles infinitos</h2>
      <p>
        Si la condición nunca pasa a <code>False</code> (por ejemplo al olvidar <code>x += 1</code>), tendrás
        un <strong>bucle infinito</strong>. En una terminal local se detiene con <code>Ctrl+C</code>. En esta
        web, Pyodide corre dentro de un <strong>Web Worker</strong> con límite de tiempo: si un programa tarda
        demasiado, se corta automáticamente con un aviso amigable.
      </p>

      <div class="interactive-widget" id="m6-while-sim">
        <div class="widget-title">Demo interactiva: Simulador de <code>while</code></div>
        <div class="demo-controls">
          <label class="quiz-option"><input type="checkbox" id="m6-sim-inc" checked /> Incluir <code>x += 1</code></label>
          <button type="button" class="code-btn btn-viz-copy" id="m6-sim-step">Paso a paso</button>
          <button type="button" class="code-btn btn-viz-add" id="m6-sim-all">Ejecutar todo</button>
          <button type="button" class="code-btn" id="m6-sim-reset">↺ Reiniciar</button>
        </div>
        <div class="demo-code-line" id="m6-sim-out">x = 1 | while x &lt;= 5</div>
      </div>

      <div class="interactive-widget" id="m6-loops-game">
        <div class="widget-title">Juego: ¿Cuántas vueltas da este <code>while</code>? (<span id="m6-lg-count">1/3</span>)</div>
        <div class="demo-code-line" id="m6-lg-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" id="m6-lg-opts" style="margin-top: 10px;"></div>
        <div id="m6-lg-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-7-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-7"></div>
    `
  }
];
