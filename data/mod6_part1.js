window.MOD6_PART1 = [
  {
    id: "m6-leccion-1",
    v: 2,
    title: "Lección 1. Cómo funciona la función input()",
    isSub: false,
    html: `
      <h1>Módulo 6 · Lección 1: Cómo funciona la función input()</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-2">Condicionales <code>if-elif-else</code></a> y <a href="#m5-leccion-4">Referencias y copias</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar por qué <code>input()</code> pausa el programa y siempre devuelve una cadena (<code>str</code>).</li>
            <li>Limpiar texto ingresado por teclado con <code>.strip()</code> y <code>.lower()</code> antes de compararlo.</li>
            <li>Convertir entradas a enteros o decimales con <code>int()</code> y <code>float()</code>, reconociendo <code>TypeError</code> y <code>ValueError</code>.</li>
            <li>Usar el operador módulo (<code>%</code>) para comprobar paridad, múltiplos y turnos cíclicos.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina la caja de una panadería en Valparaíso o de una cafetería en Bogotá: cada cliente pide una cantidad
        distinta y paga montos distintos. Hasta ahora, todos tus programas llevaban los datos fijos dentro del código;
        si querías calcular otra boleta, debías editar el archivo a mano. En esta lección abrirás la puerta de entrada
        interactiva de Python con <code>input()</code> para que tus programas escuchen al usuario y respondan en tiempo real.
      </p>

      <h2>1. Cómo pausa el programa y devuelve texto <code>input()</code></h2>
      <p>
        Piensa en <code>input(mensaje)</code> como una ventanilla de atención: cuando Python llega a esa línea, imprime el
        <em>mensaje</em> (conocido como <em>prompt</em>) y <strong>detiene la ejecución</strong> hasta que la persona escribe
        algo y pulsa <code>Enter</code>. En ese momento, todo lo tecleado se empaqueta como una cadena de texto
        (<code>str</code>) y se entrega a la expresión que esperaba el resultado.
      </p>
      <p>
        Un hábito profesional desde el primer día es limpiar la entrada en cuanto llega. Quien teclea suele dejar espacios
        sin darse cuenta al principio o al final (<code>"  camila  "</code>) o mezclar mayúsculas y minúsculas. Encadenar
        <code>.strip()</code> quita los espacios sobrantes de los bordes y evita fallos silenciosos cuando luego comparas
        texto o formateas un saludo.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m6-1-a">Si el usuario escribe <code>"  camila  "</code> con espacios extra, ¿qué imprimirá exactamente el programa?</label>
          <textarea id="pred-m6-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>.strip()</code> elimina los espacios de los bordes y <code>.title()</code> pone la inicial en mayúscula, imprimiendo <code>¡Bienvenida al kiosco, Camila!</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="saludo_kiosco.py" data-inputs="  camila  ">
        <textarea class="code-editor" spellcheck="false">aviso = "Sistema de pedidos del kiosco.\\n"
aviso += "¿Cuál es tu nombre? "

cliente = input(aviso).strip()
print(f"¡Bienvenida al kiosco, {cliente.title()}!")</textarea>
      </div>

      <p>
        Observa cada paso que ocurre en memoria cuando corre este pequeño guion. Primero construimos el mensaje en dos
        partes con el operador de asignación compuesta para que el código sea cómodo de leer y no supere el ancho de la
        pantalla. El salto de línea separa la presentación de la pregunta final, y el espacio justo después del signo de
        interrogación evita que el texto escrito por el usuario aparezca pegado al aviso en una consola real.
      </p>
      <p>
        Cuando el usuario presiona la tecla de confirmación, Python crea una cadena nueva con exactamente los caracteres
        tecleados, aplica el recorte de espacios en ambos extremos y guarda el texto limpio en la variable del cliente.
        Esa disciplina de limpiar los datos en la frontera de entrada te ahorrará horas de depuración más adelante:
        cuando una comparación falle en un programa real, muchas veces el culpable es un espacio invisible al final de
        una palabra o una letra mayúscula inesperada.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Prueba pulsar <strong>▶ Ejecutar</strong> e ingresar tu nombre con espacios al inicio y todo en mayúsculas.
          Luego quita <code>.strip()</code> y observa cómo cambia el espacio antes del signo de exclamación.
        </p>
      </div>

      <h2>2. La regla de oro: <code>input()</code> siempre devuelve <code>str</code></h2>
      <p>
        Este es el modelo mental más importante del módulo: <strong><code>input()</code> nunca devuelve un número</strong>,
        aunque el usuario escriba <code>5</code> o <code>1500</code>. Siempre entrega una cadena de caracteres
        (<code>"5"</code>, <code>"1500"</code>). Por eso, si sumas dos entradas sin convertirlas, Python las concatena como
        texto: <code>"5" + "3"</code> produce <code>"53"</code>, no <code>8</code>.
      </p>
      <p>
        Para hacer aritmética o comparaciones numéricas necesitas convertir explícitamente el texto con <code>int()</code>
        (enteros) o <code>float()</code> (decimales). En el siguiente ejemplo calculamos el total de una compra aplicando
        el 19 % de IVA sobre el precio unitario y la cantidad ingresados por teclado.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m6-1-b">Si ingresas precio <code>1500</code> y cantidad <code>3</code>, ¿cuál será el subtotal y el total con 19 % de IVA?</label>
          <textarea id="pred-m6-1-b" class="predict-input" rows="2" placeholder="Calcula el resultado antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> El subtotal es <code>4500</code> y con el 19 % de IVA el total llega a <code>5355.0</code> (o <code>$5355</code> redondeado).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="boleta_iva.py" data-inputs="1500|3">
        <textarea class="code-editor" spellcheck="false">precio = int(input("Precio unitario ($): "))
cantidad = int(input("Cantidad de unidades: "))

subtotal = precio * cantidad
total_iva = round(subtotal * 1.19)

print(f"Subtotal: \${subtotal}")
print(f"Total con IVA (19%): \${total_iva}")</textarea>
      </div>

      <p>
        ¿Qué pasa si la persona escribe una palabra como <code>"veinte"</code> donde el programa espera un entero?
        <code>int()</code> no adivina palabras: detiene el programa con un <code>ValueError</code>. Ejecuta el siguiente
        bloque para observar el mensaje real de Python 3.12 en acción.
      </p>

      <div class="code-playground" data-filename="error_conversion.py" data-inputs="veinte" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false"># Prueba escribir "veinte" para ver el ValueError real
edad = int(input("Ingresa tu edad en números: "))
print("Edad registrada:", edad)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: operar o comparar <code>input()</code> sin convertir</div>
        <p>
          Si guardas <code>edad = input("Edad: ")</code> y luego evalúas <code>if edad &gt; 10:</code>, Python lanza:
        </p>
        <pre><code>TypeError: '&gt;' not supported between instances of 'str' and 'int'</code></pre>
        <p>
          Y si intentas sumar texto con un entero (<code>"5" + 3</code>), obtendrás:
        </p>
        <pre><code>TypeError: can only concatenate str (not "int") to str</code></pre>
        <p>
          Peor aún, <code>"5" + "3"</code> no lanza error: produce silenciosamente <code>"53"</code>. Convierte siempre con
          <code>int()</code> o <code>float()</code> apenas leas un dato numérico.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: pasar letras o decimales a <code>int()</code></div>
        <p>
          Llamar a <code>int("veinte")</code> o incluso a <code>int("3.14")</code> produce un error de valor:
        </p>
        <pre><code>ValueError: invalid literal for int() with base 10: 'veinte'</code></pre>
        <p>
          Si esperas decimales, usa <code>float(input(...))</code>. Además, recuerda que pulsar <code>Enter</code> sin
          escribir nada devuelve la cadena vacía <code>""</code>, que también falla en <code>int("")</code>. En el
          Módulo 9 aprenderás a capturar estos errores con <code>try/except</code> sin que el programa se cierre.
        </p>
      </div>

      <h2>3. Paridad, múltiplos y turnos con el operador módulo (<code>%</code>)</h2>
      <p>
        Al recibir números desde el teclado, el operador módulo <code>%</code> es una herramienta muy práctica: devuelve
        únicamente el <strong>resto</strong> de la división entera. Por ejemplo, <code>14 % 2</code> es <code>0</code>
        (número par) y <code>15 % 2</code> es <code>1</code> (impar). También permite detectar múltiplos de cualquier
        cantidad —como otorgar un cupón cada 5 clientes con <code>turno % 5 == 0</code>— o recorrer listas de forma
        circular usando <code>posicion % len(lista)</code>.
      </p>

      <div class="code-playground" data-filename="turno_par_impar.py" data-inputs="14">
        <textarea class="code-editor" spellcheck="false">turno = int(input("Número de turno: "))

if turno % 2 == 0:
    print(f"El turno {turno} pasa a caja PAR.")
else:
    print(f"El turno {turno} pasa a caja IMPAR (resto {turno % 2}).")</textarea>
      </div>

      <div class="interactive-widget" id="m6-mod-calc">
        <div class="widget-title">Calculadora visual de división larga: cociente (<code>//</code>) y resto (<code>%</code>)</div>
        <div class="demo-controls">
          <label>Dividendo: <input type="number" class="judge-inputs-field" id="m6-mod-a" value="7" min="0" max="999" style="width:80px;" /></label>
          <label>Divisor: <input type="number" class="judge-inputs-field" id="m6-mod-b" value="3" min="1" max="99" style="width:80px;" /></label>
        </div>
        <div class="demo-code-line" id="m6-mod-drawing" style="white-space: pre;"></div>
        <div class="div-cards" id="m6-mod-cards"></div>
      </div>

      <div class="callout">
        <div class="callout-title">🔒 Seguridad: nunca uses <code>eval(input())</code></div>
        <p>
          Nunca intentes convertir entradas escribiendo <code>eval(input())</code>: <code>eval()</code> ejecuta cualquier
          código Python que teclee el usuario, lo que abre una vulnerabilidad crítica. Usa siempre conversiones explícitas
          como <code>int()</code> o <code>float()</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Si ejecutas <code>a = input()</code> y <code>b = input()</code> e ingresas <code>7</code> y <code>2</code>, ¿qué imprime <code>print(a + b)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: input() devuelve texto (str), no enteros; sin int() no hay suma aritmética.">
            <input type="radio" name="q-m6-1-1" value="a" /> <code>9</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Como ambas entradas son str, el operador + las concatena en '72'.">
            <input type="radio" name="q-m6-1-1" value="b" /> <code>72</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: sumar dos str es válido en Python (concatenación); el TypeError solo ocurre al mezclar str con int.">
            <input type="radio" name="q-m6-1-1" value="c" /> Lanza un <code>TypeError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M4) Si <code>monto = 15000</code>, ¿qué condición comprueba si califica para envío gratis (desde 15000 inclusive)?</p>
          <label class="quiz-option" data-feedback="Incorrecto: &gt; 15000 excluye el borde exacto 15000.">
            <input type="radio" name="q-m6-1-2" value="a" /> <code>monto &gt; 15000</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: == 15000 solo aceptaría compras de exactamente 15000 y rechazaría 20000.">
            <input type="radio" name="q-m6-1-2" value="b" /> <code>monto == 15000</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El operador &gt;= incluye tanto el límite 15000 como cualquier monto superior.">
            <input type="radio" name="q-m6-1-2" value="c" /> <code>monto &gt;= 15000</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Quieres pedir un precio que puede tener decimales (por ejemplo <code>4.50</code>). ¿Qué expresión evita un <code>ValueError</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! float() acepta tanto enteros como números con punto decimal.">
            <input type="radio" name="q-m6-1-3" value="a" /> <code>float(input("Precio: "))</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: int('4.50') lanza ValueError porque contiene un punto decimal.">
            <input type="radio" name="q-m6-1-3" value="b" /> <code>int(input("Precio: "))</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .strip() solo quita espacios; el resultado sigue siendo un str.">
            <input type="radio" name="q-m6-1-3" value="c" /> <code>input("Precio: ").strip()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>input(prompt)</code> detiene el programa hasta que el usuario pulsa <code>Enter</code> y siempre devuelve un <code>str</code>.</li>
          <li>Encadenar <code>.strip()</code> y <code>.lower()</code> limpia espacios accidentales y diferencias de mayúsculas.</li>
          <li>Usa <code>int()</code> para enteros y <code>float()</code> para decimales antes de sumar o comparar números.</li>
          <li>Mezclar <code>str</code> e <code>int</code> provoca <code>TypeError</code>; convertir texto no numérico provoca <code>ValueError</code>.</li>
          <li>El operador módulo <code>%</code> devuelve el resto entero y sirve para paridad, múltiplos y turnos cíclicos.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m6-leccion-2">Lección 2: Introducción a los bucles <code>while</code></a>
          combinarás <code>input()</code> con repetición controlada por condición para construir menús y validaciones interactivas.
        </p>
      </section>
    `
  },
  {
    id: "m6-leccion-2",
    v: 2,
    title: "Lección 2. Introducción a los bucles while",
    isSub: false,
    html: `
      <h1>Módulo 6 · Lección 2: Introducción a los bucles while</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m6-leccion-1">Función <code>input()</code></a> y <a href="#m3-leccion-1">Bucles <code>for</code></a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Decidir cuándo usar <code>while</code> en lugar de <code>for</code> y predecir cuántas vueltas dará un bucle.</li>
            <li>Controlar lecturas interactivas con un valor centinela y con una bandera booleana.</li>
            <li>Distinguir el efecto inmediato de <code>break</code> frente a <code>continue</code>.</li>
            <li>Detectar y prevenir bucles infinitos verificando siempre la condición de progreso.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando recorres una lista de diez platos, el bucle <code>for</code> sabe desde el principio cuántas vueltas dará.
        Pero en la barra de una picada o en un cajero automático nunca sabes cuántos pedidos o intentos hará la persona
        frente a la pantalla. Para repetir acciones <strong>mientras</strong> una condición siga vigente, Python te da el
        bucle <code>while</code>.
      </p>

      <h2>1. Condición de parada y contador en <code>while</code></h2>
      <p>
        El modelo mental de <code>while</code> es una pregunta de entrada: antes de cada vuelta, Python evalúa la
        condición booleana. Si da <code>True</code>, ejecuta el bloque indentado y regresa arriba a preguntar de nuevo;
        apenas da <code>False</code>, sale del bucle. Si la condición es falsa desde el inicio, el cuerpo se ejecuta
        <strong>cero veces</strong>.
      </p>
      <p>
        Para que un <code>while</code> con contador termine, necesita tres piezas claras: un valor inicial antes del
        bucle, una condición de límite y una actualización (la <strong>condición de progreso</strong>) que acerque la
        variable al límite en cada vuelta.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m6-2-a">¿Cuántas líneas imprimirá el siguiente contador y con qué valor queda <code>turno</code> al salir del bucle?</label>
          <textarea id="pred-m6-2-a" class="predict-input" rows="2" placeholder="Anota el número de vueltas y el valor final..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Imprime 5 líneas (turnos 1 al 5). El bucle se detiene cuando <code>turno</code> llega a <code>6</code> y <code>6 &lt;= 5</code> resulta <code>False</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="contador_turnos.py">
        <textarea class="code-editor" spellcheck="false">turno = 1
while turno <= 5:
    print(f"Atendiendo turno #{turno}")
    turno += 1

print("Fin de la ronda. Valor final de turno:", turno)</textarea>
      </div>

      <div class="flow-diagram" id="m6-flow-while" aria-label="Flujo de ejecución del bucle while">
        <div class="flow-node" data-w-step="0">
          <div class="flow-node-title">1. Condición</div>
          <div class="flow-node-sub"><code>turno &lt;= 5</code></div>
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

      <h2>2. Valor centinela para detener lecturas con <code>input()</code></h2>
      <p>
        Cuando no conoces la cantidad de entradas, acuerdas una palabra especial de cierre llamada
        <strong>valor centinela</strong> (por ejemplo <code>"fin"</code> o <code>"salir"</code>). Inicializas la variable
        antes del <code>while</code> con una cadena vacía, pides el dato en cada vuelta y verificas dentro que no sea el
        centinela antes de procesarlo.
      </p>

      <div class="code-playground" data-filename="menu_centinela.py" data-inputs="empanada|jugo|fin">
        <textarea class="code-editor" spellcheck="false">pedido = ""
while pedido != "fin":
    pedido = input("Agrega un plato (o 'fin' para cerrar): ").strip().lower()
    if pedido != "fin" and pedido != "":
        print(f"Agregado a la comanda: {pedido}")

print("Comanda enviada a cocina.")</textarea>
      </div>

      <p>
        Fíjate en la diferencia de responsabilidad entre los dos patrones que acabas de practicar. En el contador de
        turnos sabías que querías atender cinco números consecutivos, así que el progreso dependía de sumar una unidad
        en cada vuelta. En el menú de la picada, en cambio, el ritmo de salida depende completamente de la persona que
        está frente al teclado: puede pedir un solo plato, diez platos distintos o cerrar de inmediato sin pedir nada.
      </p>
      <p>
        Esa flexibilidad es exactamente la razón por la que existe el patrón centinela. Al comprobar la palabra de cierre
        después de leer y antes de imprimir la confirmación, evitas que la palabra de despedida aparezca como si fuera un
        plato más de la comanda. Además, filtrar cadenas vacías protege tu programa si el usuario presiona la tecla de
        confirmación por accidente sin escribir ningún texto. Antes de escribir cualquier bucle repetitivo, acostúmbrate
        a hacerte dos preguntas breves: cuál es el estado inicial antes de entrar a la primera vuelta y qué instrucción
        concreta dentro del bloque acercará ese estado hacia la salida.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el centinela de <code>"fin"</code> a <code>"salir"</code> y prueba escribir <code>"  FIN  "</code> con
          espacios y mayúsculas para confirmar cómo <code>.strip().lower()</code> protege la comparación.
        </p>
      </div>

      <h2>3. Bandera booleana (<code>activo = True</code>) para varias salidas</h2>
      <p>
        A veces un programa puede detenerse por más de un motivo: el usuario escribe <code>"salir"</code>, acierta la
        clave o agota el máximo de intentos. En lugar de amontonar tres condiciones en la línea del <code>while</code>,
        usa una <strong>bandera booleana</strong> (<code>activo = True</code>) y cámbiala a <code>False</code> en la
        rama que decida terminar.
      </p>

      <div class="code-playground" data-filename="clave_bandera.py" data-inputs="0000|1234|salir">
        <textarea class="code-editor" spellcheck="false">activo = True
intentos = 0

while activo:
    entrada = input("Clave o 'salir': ").strip().lower()
    intentos += 1
    if entrada == "salir":
        activo = False
        print("Operación cancelada por el usuario.")
    elif entrada == "4321":
        activo = False
        print(f"Acceso concedido en el intento #{intentos}.")
    elif intentos >= 3:
        activo = False
        print("Cuenta bloqueada tras 3 intentos.")
    else:
        print(f"Clave incorrecta (intento {intentos}/3).")</textarea>
      </div>

      <h2>4. <code>break</code>, <code>continue</code> y cómo evitar bucles infinitos</h2>
      <p>
        Python ofrece dos saltos directos dentro de cualquier bucle: <code>break</code> corta el bucle entero de
        inmediato, mientras que <code>continue</code> salta el resto de la vuelta actual y regresa directo a evaluar la
        condición del <code>while</code>.
      </p>

      <div class="code-playground" data-filename="control_flujo_while.py">
        <textarea class="code-editor" spellcheck="false">n = 0
while n < 6:
    n += 1
    if n == 3:
        continue   # Omite imprimir el 3 y pasa a la siguiente vuelta
    if n == 5:
        break      # Termina el bucle completo al llegar a 5
    print("Procesado:", n)</textarea>
      </div>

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

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: bucle infinito por olvidar el avance o poner <code>continue</code> antes</div>
        <p>
          Si colocas <code>n += 1</code> <em>después</em> de un <code>continue</code>, cuando <code>n</code> llega a
          <code>3</code> el incremento nunca se ejecuta y el bucle gira para siempre:
        </p>
        <pre><code>n = 0
while n &lt; 6:
    if n == 3:
        continue   # Salta n += 1 para siempre -&gt; bucle infinito
    n += 1</code></pre>
        <p>
          En una terminal local detienes un bucle infinito con <code>Ctrl+C</code>. En este libro interactivo, Pyodide
          corre dentro de un Web Worker con límite de tiempo: si un bucle no termina, se cancela automáticamente y te
          muestra un aviso sin congelar la pestaña.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>!=</code> con saltos que nunca pisan el límite</div>
        <p>
          Si empiezas en <code>x = 1</code>, avanzas con <code>x += 2</code> (1, 3, 5, 7, 9, 11…) y escribes
          <code>while x != 10:</code>, el número <code>10</code> jamás aparece y el bucle es infinito. Usa siempre
          desigualdades seguras como <code>while x &lt; 10:</code> y verifica que todo <code>while True:</code> tenga un
          <code>break</code> alcanzable.
        </p>
      </div>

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

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. Si <code>x = 10</code> antes de entrar a <code>while x &lt; 5:</code>, ¿cuántas veces se ejecuta el cuerpo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: while evalúa la condición ANTES de la primera vuelta; si es falsa, no entra.">
            <input type="radio" name="q-m6-2-1" value="a" /> 1 vez
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: un bucle infinito solo ocurre si la condición permanece True; aquí ya parte en False.">
            <input type="radio" name="q-m6-2-1" value="b" /> Infinitas veces
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Como 10 &lt; 5 es False desde el inicio, el cuerpo nunca se ejecuta.">
            <input type="radio" name="q-m6-2-1" value="c" /> 0 veces
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M5) ¿Qué método devuelve un valor por defecto si una clave no existe en un diccionario sin lanzar <code>KeyError</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! diccionario.get(clave, defecto) evita KeyError cuando la clave falta.">
            <input type="radio" name="q-m6-2-2" value="a" /> <code>.get()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .pop() sin segundo argumento lanza KeyError y además elimina la clave.">
            <input type="radio" name="q-m6-2-2" value="b" /> <code>.pop()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .keys() devuelve la vista de todas las claves, no un valor por defecto.">
            <input type="radio" name="q-m6-2-2" value="c" /> <code>.keys()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. Dentro de un <code>while</code>, quieres ignorar una entrada vacía y volver a pedir datos sin cerrar el programa. ¿Qué sentencia corresponde?</p>
          <label class="quiz-option" data-feedback="Incorrecto: break abandona el bucle por completo y dejaría de pedir entradas.">
            <input type="radio" name="q-m6-2-3" value="a" /> <code>break</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! continue omite el resto de la iteración actual y regresa al encabezado del while.">
            <input type="radio" name="q-m6-2-3" value="b" /> <code>continue</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: pass no salta el código restante de la vuelta; solo no hace nada.">
            <input type="radio" name="q-m6-2-3" value="c" /> <code>pass</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-4"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-5"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-6"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-7"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Usa <code>while</code> cuando no sabes de antemano cuántas repeticiones necesitará el programa.</li>
          <li>Todo <code>while</code> necesita una condición de progreso alcanzable en todas las ramas para no volverse infinito.</li>
          <li>El patrón centinela detiene el bucle al leer una palabra acordada; las banderas booleanas ordenan múltiples salidas.</li>
          <li><code>break</code> sale del bucle de inmediato; <code>continue</code> salta solo la iteración actual.</li>
          <li>Prefiere desigualdades seguras (<code>&lt;</code>, <code>&lt;=</code>) y asegura un <code>break</code> alcanzable en cualquier <code>while True:</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m6-leccion-3">Lección 3: Bucles <code>while</code> con listas y diccionarios</a>
          verás cómo vaciar colas de pedidos, limpiar duplicados y registrar encuestas en diccionarios sin romper la iteración.
        </p>
      </section>
    `
  }
];
