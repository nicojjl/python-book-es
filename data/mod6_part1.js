window.MOD6_PART1 = [
  {
    id: "m6-leccion-1",
    title: "Lección 1. Cómo funciona la función input()",
    isSub: false,
    html: `
      <h1>Lección 1 — Cómo funciona la función <code>input()</code></h1>
      <p>
        Todos los programas que construiste en los módulos anteriores tenían sus datos escritos a fuego dentro del archivo
        <code>.py</code>. Si querías saludar a otra persona o probar una edad distinta, tenías que editar el código
        fuente a mano y volver a ejecutarlo. Pero ninguna aplicación real —desde un cajero automático hasta un instalador
        en consola o un juego de preguntas— funciona así: los programas reales se detienen, escuchan al usuario y
        reaccionan a lo que escribe en tiempo real.
      </p>
      <p>
        En Python, la puerta de entrada interactiva desde el teclado es la función integrada <code>input()</code>. Aunque
        parece sencilla, esconde un detalle técnico fundamental sobre el tipo de dato que devuelve y sobre cómo debemos
        sanitizar y convertir cada respuesta antes de operarla.
      </p>

      <h2>1.1 Cómo bloquea <code>input()</code>, prompts multilínea y sanitización</h2>
      <p>
        Cuando Python llega a <code>input(prompt)</code>, muestra el texto del argumento <em>prompt</em> en pantalla y
        <strong>bloquea la ejecución del programa</strong> por completo hasta que el usuario presiona la tecla
        <code>Enter</code>. En ese instante, todo lo tecleado antes de <code>Enter</code> se empaqueta en una cadena de
        texto (<code>str</code>) y se asigna a la variable de la izquierda. En este libro interactivo, al pulsar
        <strong>▶ Ejecutar</strong> en un bloque con <code>input()</code>, aparecerá un cuadro de entrada junto a la
        salida.
      </p>

      <div class="code-playground" data-filename="greeter.py">
        <textarea class="code-editor" spellcheck="false">prompt = "Si nos dices tu nombre, podemos personalizar los mensajes.\\n"
prompt += "¿Cómo te llamas? "

nombre = input(prompt).strip()
print(f"¡Hola, {nombre.title()}!")</textarea>
      </div>

      <p>
        En las líneas 1 y 2 construimos un mensaje claro en dos partes usando <code>+=</code>. El salto de línea
        <code>\\n</code> separa la explicación introductoria de la pregunta final, y el espacio al final de
        <code>"¿Cómo te llamas? "</code> evita que el cursor del usuario quede pegado al signo de interrogación en una
        terminal real.
      </p>
      <p>
        Fíjate en la línea 4: encadenamos <code>.strip()</code> directamente sobre el resultado de <code>input(prompt)</code>.
        Los usuarios con frecuencia dejan espacios accidentales antes o después de escribir (<code>"  ana  "</code>);
        sanitizar de inmediato con <code>.strip()</code> —y con <code>.lower()</code> cuando comparamos comandos— evita
        bugs misteriosos en validaciones posteriores.
      </p>

      <h2>1.2 Conversión con <code>int()</code> / <code>float()</code> y los errores <code>TypeError</code> y <code>ValueError</code></h2>
      <p>
        Esta es la regla de oro de <code>input()</code>: <strong>siempre devuelve un <code>str</code></strong>, incluso
        si el usuario escribe dígitos como <code>25</code> o <code>175</code>. Si intentas comparar directamente esa cadena
        con un entero, Python detiene la ejecución con un <code>TypeError</code>; y si intentas convertir letras como
        <code>"veinte"</code> a número con <code>int()</code>, lanzará un <code>ValueError</code>:
      </p>

      <div class="code-block"><pre><code># Caso A: olvidar convertir str a int antes de comparar
edad = input("Edad: ")     # Usuario escribe "20" -> edad es str
if edad >= 18:             # TypeError: '&gt;=' not supported between instances of 'str' and 'int'
    print("Mayor")

# Caso B: pasar texto no numérico a int()
altura = int(input("Altura: "))  # Usuario escribe "veinte"
# ValueError: invalid literal for int() with base 10: 'veinte'</code></pre></div>

      <p>
        Para realizar comparaciones numéricas o aritmética, debes convertir explícitamente la cadena mediante
        <code>int(...)</code> para enteros o <code>float(...)</code> para decimales, como en este control de acceso a una
        montaña rusa:
      </p>

      <div class="code-playground" data-filename="rollercoaster.py">
        <textarea class="code-editor" spellcheck="false">altura_cm = int(input("¿Cuánto mides en cm? "))

if altura_cm >= 120:
    print("¡Tienes altura suficiente para subir!")
else:
    faltan = 120 - altura_cm
    print(f"Podrás subir cuando crezcas {faltan} cm más.")</textarea>
      </div>

      <p>
        En la línea 1 se evalúa primero la llamada interna <code>input(...)</code>. Una vez que el usuario pulsa
        <code>Enter</code>, la cadena resultante (por ejemplo <code>"115"</code>) pasa directo a <code>int("115")</code>,
        que construye el entero <code>115</code> en memoria y lo guarda en <code>altura_cm</code>. Recién entonces la línea
        3 puede evaluar <code>115 &gt;= 120</code> sin lanzar <code>TypeError</code>, y la línea 6 puede restar
        <code>120 - 115</code>.
      </p>

      <h2>1.3 Usos prácticos del operador módulo (<code>%</code>)</h2>
      <p>
        Al validar entradas numéricas, el operador módulo <code>%</code> resulta enormemente útil: devuelve únicamente el
        <strong>resto</strong> de la división entera (<code>7 % 3</code> vale <code>1</code>). Además de comprobar paridad
        (<code>n % 2 == 0</code>), sirve para detectar múltiplos de cualquier número (como turnos cada 5 rondas con
        <code>ronda % 5 == 0</code>) o crear índices cíclicos que vuelven a cero al llegar al final de una lista
        (<code>indice % len(lista)</code>).
      </p>

      <div class="code-playground" data-filename="even_or_odd.py">
        <textarea class="code-editor" spellcheck="false">numero = int(input("Ingresa un número entero: "))

if numero % 2 == 0:
    print(f"El número {numero} es PAR.")
else:
    print(f"El número {numero} es IMPAR (resto {numero % 2}).")</textarea>
      </div>

      <p>
        En la línea 3, Python divide <code>numero</code> entre <code>2</code> y toma el residuo. Si el número es par, el
        residuo es exactamente <code>0</code>, por lo que <code>0 == 0</code> resulta <code>True</code>. Si es impar, el
        residuo es <code>1</code> y ejecuta la rama <code>else:</code>.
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

      <h2>1.4 Nota histórica: <code>raw_input()</code> en Python 2.7</h2>
      <p>
        Si alguna vez lees código heredado de Python 2.7, verás la función <code>raw_input()</code>. En aquella versión
        antigua, <code>input()</code> evaluaba lo que escribía el usuario como código Python ejecutable (un grave riesgo
        de seguridad), mientras que <code>raw_input()</code> leía texto plano. En Python 3, <code>raw_input()</code> se
        eliminó y <code>input()</code> adoptó su comportamiento seguro devolviendo siempre <code>str</code>.
      </p>

      <div class="callout">
        <div class="callout-title">No uses <code>int()</code> sobre una cadena con decimales como <code>"3.14"</code></div>
        <p>
          <code>int("3.14")</code> lanza <code>ValueError</code> porque el punto decimal no es un dígito entero. Si el
          usuario puede escribir decimales, usa <code>float(input(...))</code> (o <code>int(float(texto))</code> si luego
          necesitas truncarlo).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El usuario puede pulsar Enter sin escribir nada</div>
        <p>
          Si el usuario presiona <code>Enter</code> en blanco, <code>input()</code> devuelve la cadena vacía
          <code>""</code>. Comprueba <code>if not entrada:</code> o valida con <code>.isdigit()</code> antes de llamar a
          <code>int(entrada)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con <code>%</code> en números negativos</div>
        <p>
          En Python, el operador <code>%</code> siempre devuelve un resultado con el mismo signo que el divisor
          (<code>-7 % 3</code> devuelve <code>2</code>, no <code>-1</code> como en C o Java). Tenlo presente al programar
          relojes o índices circulares hacia atrás.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca evalúes la entrada del usuario con <code>eval(input())</code></div>
        <p>
          Aunque parezca un atajo cómodo para aceptar números o listas, <code>eval()</code> ejecuta cualquier código
          Python arbitrario que escriba el usuario, abriendo una vulnerabilidad crítica en aplicaciones reales.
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
        El bucle <code>for</code> es perfecto cuando sabes de antemano sobre qué colección finita vas a iterar: diez
        usuarios, cien números de <code>range()</code> o los productos de un carrito. Pero ¿qué ocurre cuando no tienes
        idea de cuántas vueltas dará el programa? Piensa en un menú interactivo que debe seguir pidiendo comandos hasta que
        el jugador escriba <code>"salir"</code>, o en un motor de videojuego que sigue dibujando fotogramas mientras la
        partida siga activa y el jugador conserve vidas.
      </p>
      <p>
        Para esa <strong>iteración indefinida</strong> controlada por una condición viva, Python ofrece el bucle
        <code>while</code>.
      </p>

      <h2>2.1 Diferencia entre <code>for</code> y <code>while</code>, y el patrón centinela</h2>
      <p>
        Un bucle <code>for</code> recorre una colección definida elemento por elemento. Un bucle <code>while</code>, en
        cambio, evalúa una condición booleana antes de cada vuelta: <strong>mientras</strong> la condición sea
        <code>True</code>, ejecuta el cuerpo y vuelve arriba a reevaluarla; en cuanto pasa a <code>False</code>, sale del
        bucle.
      </p>

      <div class="code-playground" data-filename="counting_and_sentinel.py">
        <textarea class="code-editor" spellcheck="false">numero = 1
while numero <= 5:
    print("Contando:", numero)
    numero += 1

mensaje = ""
while mensaje != "salir":
    mensaje = input("Escribe algo (o 'salir' para terminar): ").strip().lower()
    if mensaje != "salir":
        print("Eco:", mensaje)</textarea>
      </div>

      <p>
        En las líneas 1 a 4, inicializamos <code>numero = 1</code> antes del bucle para que <code>numero &lt;= 5</code>
        pueda evaluarse en la primera entrada. En cada vuelta se imprime el valor y <code>numero += 1</code> acerca la
        variable hacia el límite de salida; cuando <code>numero</code> llega a <code>6</code>, la condición pasa a
        <code>False</code> y el bucle concluye.
      </p>
      <p>
        Las líneas 6 a 10 muestran el clásico <strong>patrón de valor centinela</strong>: definimos
        <code>mensaje = ""</code> de partida y repetimos mientras sea distinto de la palabra clave <code>"salir"</code>.
        El <code>if mensaje != "salir":</code> interno evita que el programa imprima el eco de la propia palabra de
        despedida antes de cerrar.
      </p>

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

      <h2>2.2 Bandera booleana (<code>activo = True</code>) para múltiples condiciones de salida</h2>
      <p>
        Cuando un bucle puede detenerse por varios motivos distintos (el usuario escribe <code>"salir"</code>, se agotan
        los intentos o se queda sin energía), meter todas esas comparaciones en el encabezado del <code>while</code> lo
        vuelve ilegible. La solución profesional es usar una <strong>bandera booleana</strong> (<em>flag</em>) llamada
        <code>activo = True</code>.
      </p>

      <div class="code-playground" data-filename="flag_loop.py">
        <textarea class="code-editor" spellcheck="false">activo = True
intentos = 0

while activo:
    texto = input("Comando (o 'salir'): ").strip().lower()
    intentos += 1
    if texto == "salir":
        activo = False
        print("Cerrando sesión por petición del usuario.")
    elif intentos >= 3:
        activo = False
        print("Límite de 3 comandos alcanzado.")
    else:
        print(f"Ejecutando comando #{intentos}: {texto}")</textarea>
      </div>

      <p>
        Aquí el encabezado <code>while activo:</code> permanece limpio y expresivo. Cualquiera de los eventos internos
        (escribir <code>"salir"</code> o llegar a 3 intentos) cambia <code>activo = False</code>, permitiendo terminar la
        vuelta actual de forma ordenada y detener el bucle al volver a evaluar la condición.
      </p>

      <h2>2.3 <code>break</code> vs. <code>continue</code> y el peligro del bucle infinito</h2>
      <p>
        Además de cambiar una bandera, dispones de dos saltos de control inmediatos (válidos también en bucles
        <code>for</code>): <code>break</code> abandona el bucle por completo al instante, mientras que
        <code>continue</code> interrumpe únicamente la iteración actual y regresa directo arriba para evaluar la siguiente
        vuelta.
      </p>

      <div class="code-playground" data-filename="break_continue.py">
        <textarea class="code-editor" spellcheck="false">n = 0
while n < 6:
    n += 1
    if n == 3:
        continue   # Salta solo el 3 y vuelve al while
    if n == 5:
        break      # Corta el bucle por completo al llegar a 5
    print("Procesado:", n)</textarea>
      </div>

      <p>
        Observa con atención el orden de las líneas 3 y 4: <code>n += 1</code> está <strong>antes</strong> del
        <code>continue</code>. Cuando <code>n</code> vale <code>3</code>, <code>continue</code> salta el resto de la
        vuelta (omitiendo imprimir <code>3</code>) y vuelve a <code>while n &lt; 6:</code>. En la siguiente vuelta
        <code>n</code> pasa a <code>4</code>, se imprime <code>4</code>, y al llegar a <code>5</code> el <code>break</code>
        termina todo el bucle sin imprimir <code>5</code> ni <code>6</code>.
      </p>

      <div class="interactive-widget" id="m6-break-continue-lab">
        <div class="widget-title">Simulador visual: <code>break</code> vs. <code>continue</code> sobre <code>n = 1..6</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-del" id="m6-bc-break">Modo: if n == 3: break</button>
          <button type="button" class="code-btn btn-viz-mod" id="m6-bc-cont">Modo: if n == 3: continue</button>
        </div>
        <div class="demo-code-line" id="m6-bc-code"></div>
        <div class="list-visualizer" id="m6-bc-cells"></div>
        <div id="m6-bc-msg" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>

      <h2>2.4 Error deliberado: <code>continue</code> antes de incrementar el contador (bucle infinito)</h2>
      <p>
        Si por descuido colocas <code>n += 1</code> <em>después</em> de un <code>continue</code>, la variable queda
        congelada para siempre en el mismo valor, creando un <strong>bucle infinito</strong>:
      </p>

      <div class="code-block"><pre><code>n = 0
while n &lt; 6:
    if n == 3:
        continue   # ¡TRAMPA! Salta n += 1 para siempre
    print(n)
    n += 1         # Nunca se alcanza cuando n == 3</code></pre></div>

      <p>
        En una terminal local detienes un bucle infinito con <code>Ctrl+C</code>. Aquí en el libro, Pyodide ejecuta tu
        código dentro de un <strong>Web Worker</strong> aislado con límite de tiempo: si un bucle infinito no termina en
        pocos segundos, el navegador cancela el trabajador automáticamente sin congelar la pestaña y te muestra un aviso.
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

      <div class="callout">
        <div class="callout-title">Verifica siempre la "condición de progreso" en cada <code>while</code></div>
        <p>
          Antes de pulsar Ejecutar, localiza la línea dentro del <code>while</code> que modifica la variable de control
          (<code>x += 1</code>, <code>lista.pop()</code> o <code>activo = False</code>) y asegúrate de que sea
          alcanzable en todas las ramas.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>while True:</code> con <code>break</code> vs. bandera <code>activo</code></div>
        <p>
          Escribir <code>while True:</code> combinado con un <code>if ...: break</code> es muy común cuando la condición de
          salida solo se conoce a mitad del bloque (por ejemplo tras llamar a <code>input()</code>), evitando inicializar
          variables ficticias antes del bucle.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>break</code> solo rompe el bucle más interno</div>
        <p>
          Si tienes un <code>while</code> dentro de otro bucle y ejecutas <code>break</code> en el interno, únicamente
          sales de ese bucle interior; el bucle exterior continuará su ejecución normal.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al comparar <code>while x != 10:</code> con pasos de 2</div>
        <p>
          Si empiezas en <code>x = 1</code> y sumas <code>x += 2</code> (1, 3, 5, 7, 9, 11...), <code>x</code> nunca
          valdrá exactamente <code>10</code> y el bucle será infinito. Usa desigualdades seguras como
          <code>while x &lt; 10:</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-7-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-7"></div>
    `
  }
];
