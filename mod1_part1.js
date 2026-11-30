window.MOD1_PART1 = [
  {
    id: "m1-leccion-1",
    title: "Lección 1. Qué pasa cuando ejecutas hello_world.py",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 1: Qué pasa cuando ejecutas hello_world.py</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#portada">Bienvenida y Hoja de Ruta</a> (sin experiencia previa)</span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar con tus propias palabras qué es un programa y qué hace el intérprete de Python.</li>
            <li>Escribir y ejecutar instrucciones secuenciales con <code>print()</code> directamente en el navegador.</li>
            <li>Predecir la salida de un script antes de ejecutarlo y verificar tu hipótesis.</li>
            <li>Leer un error de sintaxis (<code>SyntaxError</code>) e identificar la línea exacta donde corregirlo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que escribes una receta de pan amasado en español para un robot que solo entiende ceros y unos. ¿Cómo logra seguir cada paso? Cuando guardas <code>hello_world.py</code> y pulsas ejecutar, entra en acción un traductor llamado <strong>intérprete</strong> (<em>interpreter</em>). Entender ese viaje te dará claridad cuando algo falle.
      </p>

      <h2>1. Qué es un programa y qué hace el intérprete</h2>
      <p>
        Un <strong>programa</strong> es simplemente una lista ordenada de instrucciones escritas en un archivo de texto plano llamado <strong>código fuente</strong> (<em>source code</em>). Por convención, los archivos de Python terminan en <code>.py</code> para que tanto tu editor como otras personas reconozcan de inmediato qué lenguaje contienen.
      </p>
      <p>
        Tu computador no entiende Python de forma directa. Por eso existe el <strong>intérprete de Python</strong> (en su versión oficial, CPython): un programa intermedio que lee tu archivo de texto, revisa que la escritura respete las reglas del lenguaje y ejecuta cada orden en tu nombre. En este libro, ese intérprete corre dentro de tu propio navegador gracias a Pyodide, así que no necesitas instalar nada para practicar.
      </p>
      <p>
        Observa las tres etapas que recorre tu archivo <code>.py</code> al pulsar <strong>Ejecutar</strong>:
      </p>

      <div class="flow-diagram" id="m1-flow-diagram" aria-label="Flujo de ejecución de un archivo Python">
        <div class="flow-node" data-step="0">
          <div class="flow-node-title">1. Archivo <code>hello_world.py</code></div>
          <div class="flow-node-sub">Código fuente escrito por ti</div>
        </div>
        <div class="flow-arrow" data-arrow="0" aria-hidden="true">→</div>
        <div class="flow-node" data-step="1">
          <div class="flow-node-title">2. Revisión y traducción</div>
          <div class="flow-node-sub">Verifica la sintaxis y prepara instrucciones internas</div>
        </div>
        <div class="flow-arrow" data-arrow="1" aria-hidden="true">→</div>
        <div class="flow-node" data-step="2">
          <div class="flow-node-title">3. Ejecución y salida</div>
          <div class="flow-node-sub"><code>Hello Python world!</code></div>
        </div>
        <div class="flow-controls">
          <button type="button" class="code-btn" id="m1-flow-sim-btn">▶ Simular ejecución</button>
          <span id="m1-flow-status" class="flow-status">Pulsa simular para ver el paso a paso.</span>
        </div>
      </div>

      <p>
        Primero el intérprete revisa todo el archivo y recién después ejecuta. Por eso un error al final impide que aparezca incluso el primer saludo.
      </p>

      <h2>2. Tu primer programa y la ejecución paso a paso</h2>
      <p>
        Empecemos por la orden más útil cuando aprendes a programar: <code>print()</code>. Esta función envía un mensaje a la <strong>salida estándar</strong> (<em>stdout</em>), es decir, la caja oscura de resultados que ves debajo de cada editor. Todo texto literal que quieras mostrar debe ir rodeado por comillas dobles (<code>"..."</code>) o simples (<code>'...'</code>).
      </p>

      <div class="code-playground" data-filename="hello_world.py">
        <textarea class="code-editor" spellcheck="false">print("Hello Python world!")</textarea>
      </div>

      <p>
        Cada llamada a <code>print()</code> imprime el texto y agrega un salto de línea al final.
      </p>
      <p>
        Cuando un programa tiene varias líneas, Python las ejecuta de forma <strong>secuencial</strong>: termina la línea 1 antes de pasar a la 2.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-1-a">Mira el bloque <code>saludo_doble.py</code> de abajo. ¿En qué orden aparecerán los tres mensajes y cuántas líneas verás en total?</label>
          <textarea id="pred-m1-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción aquí antes de pulsar Ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> aparecerán exactamente 3 líneas, en el mismo orden de arriba hacia abajo (Paso 1, luego Paso 2 y finalmente Paso 3).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="saludo_doble.py">
        <textarea class="code-editor" spellcheck="false">print("Paso 1: iniciando programa...")
print("Paso 2: procesando datos...")
print("Paso 3: programa finalizado.")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Intercambia el orden de las líneas 1 y 3 en <code>saludo_doble.py</code> y vuelve a pulsar <strong>▶ Ejecutar</strong>. Luego agrega una cuarta línea con tu nombre y comprueba que aparece al final.
        </p>
      </div>

      <h2>3. De un saludo a un comprobante cotidiano</h2>
      <p>
        Aunque parezca sencillo, con varias llamadas a <code>print()</code> ya puedes construir salidas estructuradas como un comprobante de almacén, un cartel de horarios o una ficha de registro. Además, <code>print()</code> acepta varios elementos separados por coma y coloca un espacio automático entre ellos. También puedes personalizar ese separador con <code>sep=" | "</code> o cambiar el salto de línea final con <code>end=" — "</code> para unir dos llamadas en una misma línea. Además, si pasas una operación entre números con el operador <code>+</code> sin comillas —por ejemplo <code>850 + 650</code>—, Python calcula la suma primero e imprime el resultado.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-1-b">En el siguiente ejemplo, la línea 2 pasa dos datos a <code>print()</code> separados por una coma. ¿Saldrán pegados o con un espacio en medio?</label>
          <textarea id="pred-m1-1-b" class="predict-input" rows="2" placeholder="Anota qué esperas ver en la segunda línea..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Python inserta un espacio automático entre cada argumento separado por coma, imprimiendo <code>Total a pagar: 1500</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="ticket_almacen.py">
        <textarea class="code-editor" spellcheck="false">print("=== Almacén Don Pepe ===")
print("Total a pagar:", 1500)
print("Gracias por su visita")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el número <code>1500</code> por una suma sencilla como <code>850 + 650</code> (sin comillas) y ejecuta de nuevo. Verás que Python calcula el resultado antes de imprimirlo.
        </p>
      </div>

      <p>
        En tu computador puedes usar <strong>modo archivo</strong> (<em>script</em>, guardando un <code>.py</code> reutilizable) o <strong>modo interactivo</strong> / <strong>REPL</strong> (<em>Read-Eval-Print Loop</em>, para pruebas rápidas en consola que no se guardan).
      </p>

      <details class="under-the-hood">
        <summary>🔧 Mira bajo el capó (opcional): bytecode y la PVM</summary>
        <p>
          Por dentro, CPython combina compilación e interpretación: primero traduce tu archivo <code>.py</code> a un formato compacto llamado <strong>código de bytes</strong> (<em>bytecode</em>) que a veces guarda en la carpeta <code>__pycache__</code> con extensión <code>.pyc</code> para arrancar más rápido. Después, una máquina virtual llamada <strong>PVM</strong> (<em>Python Virtual Machine</em>) ejecuta ese código de bytes instrucción por instrucción. Si tienes curiosidad, puedes inspeccionarlo con el módulo estándar <code>dis</code>:
        </p>
        <div class="code-playground" data-filename="inspeccionar_bytecode.py">
          <textarea class="code-editor" spellcheck="false">import dis
import sys

print("Versión de Python:", sys.version.split()[0])
dis.dis('print("Hola")')</textarea>
        </div>
      </details>

      <h2>4. Leer tu primer error sin miedo</h2>
      <p>
        Equivocarse es normal al programar. Cuando rompes una regla de escritura, Python muestra una <strong>traza de error</strong> (<em>traceback</em>) con el archivo, la línea y un puntero <code>^</code> que señala el problema.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>error_sintaxis.py (Traceback real)</span><span>SyntaxError</span></div>
        <pre><code>  File "error_sintaxis.py", line 2
    print("Esta línea nunca cerrará"
         ^
SyntaxError: '(' was never closed</code></pre>
      </div>

      <p>
        Aunque la línea 1 sea válida, <strong>no se imprime nada</strong> porque la sintaxis se revisa antes de ejecutar. Lee siempre primero la <strong>última línea</strong> (tipo de error) y luego el número de línea.
      </p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: olvidar cerrar una comilla</div>
        <p>
          Si escribes <code>print("Hola Chile)</code> sin la comilla final, el intérprete no sabe dónde termina el texto y detiene todo antes de ejecutar:
        </p>
        <pre><code>SyntaxError: unterminated string literal (detected at line 1)</code></pre>
        <p>
          <strong>Cómo leerlo:</strong> <em>unterminated string literal</em> significa "texto sin cerrar". Revisa la línea señalada y asegúrate de abrir y cerrar con el mismo tipo de comilla (ambas dobles o ambas simples).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: escribir <code>Print</code> con mayúscula inicial</div>
        <p>
          Python distingue entre mayúsculas y minúsculas. Si escribes <code>Print("Hola")</code> en lugar de <code>print("Hola")</code>, el programa sí pasa la revisión de sintaxis, pero falla al ejecutar esa línea:
        </p>
        <pre><code>NameError: name 'Print' is not defined. Did you mean: 'print'?</code></pre>
        <p>
          <strong>Cómo leerlo:</strong> <code>NameError</code> indica que Python no reconoce ese nombre. En Python 3.12 el propio mensaje suele sugerirte la corrección exacta al final (<code>Did you mean: 'print'?</code>).
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) Si tu archivo tiene un <code>print("Hola")</code> correcto en la línea 1 y un paréntesis sin cerrar en la línea 2, ¿qué hace Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python revisa la sintaxis de todo el archivo antes de ejecutar la primera línea.">
            <input type="radio" name="q-m1-1-1" value="a" /> Imprime "Hola" y luego muestra el error de la línea 2.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! La revisión de sintaxis ocurre antes de ejecutar cualquier instrucción.">
            <input type="radio" name="q-m1-1-1" value="b" /> No imprime nada y reporta un <code>SyntaxError</code> señalando la línea 2.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python nunca ignora errores de sintaxis ni cierra paréntesis por su cuenta.">
            <input type="radio" name="q-m1-1-1" value="c" /> Cierra el paréntesis automáticamente y termina el programa.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de la introducción) ¿Qué necesitas instalar en tu computador para ejecutar los playgrounds y ejercicios de este libro?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Pyodide ejecuta Python 3 directamente dentro de tu navegador.">
            <input type="radio" name="q-m1-1-2" value="a" /> Nada: el intérprete de Python corre directamente en el navegador.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: aunque puedes instalar Python en local para proyectos propios, este libro funciona sin instalar nada.">
            <input type="radio" name="q-m1-1-2" value="b" /> Debes instalar Python y un servidor local antes de probar cualquier código.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el código se ejecuta localmente en tu navegador, sin enviar tus ejercicios a un servidor externo.">
            <input type="radio" name="q-m1-1-2" value="c" /> Una cuenta en un servidor remoto para compilar cada ejercicio.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) Al ejecutar un script aparece <code>NameError: name 'prnit' is not defined</code>. ¿Cuál es la causa más probable?</p>
          <label class="quiz-option" data-feedback="Incorrecto: olvidar una comilla produce SyntaxError, no NameError.">
            <input type="radio" name="q-m1-1-3" value="a" /> Faltó cerrar una comilla al final del texto.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: la extensión .py no cambia los nombres de las funciones integradas.">
            <input type="radio" name="q-m1-1-3" value="b" /> El archivo no se guardó con extensión <code>.py</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Hay un error de tipeo en el nombre de la función (debe ser print).">
            <input type="radio" name="q-m1-1-3" value="c" /> Escribiste mal el nombre de la función <code>print</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Resuelve estos tres ejercicios en orden creciente de autonomía: primero completarás una salida simple, luego repararás un comprobante con errores reales y finalmente superarás un reto combinando depuración con <code>sep</code> y <code>end</code>. Si te atascas, usa el botón <strong>Pedir pista</strong>.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Un programa en Python es un archivo de texto <code>.py</code> con instrucciones ordenadas.</li>
          <li>El intérprete revisa la sintaxis completa del archivo antes de ejecutar la primera línea.</li>
          <li><code>print()</code> muestra mensajes en pantalla y avanza de arriba hacia abajo, línea por línea.</li>
          <li>Un <code>SyntaxError</code> señala problemas de escritura (comillas o paréntesis); un <code>NameError</code> señala nombres mal escritos.</li>
          <li>Leer la última línea del error y ubicar el número de línea te permite corregir fallos con calma.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m1-leccion-2">Lección 2: Variables</a> aprenderás a guardar datos con nombre en memoria para reutilizarlos sin repetir texto.
        </p>
      </section>
    `
  },
  {
    id: "m1-leccion-2",
    title: "Lección 2. Variables",
    isSub: false,
    html: `
      <h1>Lección 2 — Variables</h1>
      <p>
        Supón que estás calculando el precio con impuestos de cincuenta productos distintos y mañana la tasa cambia del 19% al 21%. Si escribiste <code>0.19</code> a mano en cincuenta líneas diferentes, tendrás que buscar y corregir cada una sin olvidar ninguna.
        ¿Cómo guardamos un dato en memoria bajo un nombre claro para reutilizarlo o actualizarlo desde un único lugar? Para eso existen las <strong>variables</strong>.
      </p>

      <h2>2.1 El modelo de objetos en Python: etiquetas, no cajas</h2>
      <p>
        En muchos lenguajes se enseña que una variable es una "caja" donde guardas un valor. En Python esa metáfora puede confundirte más adelante: aquí <strong>todo dato es un objeto en memoria</strong> y una variable es simplemente una <strong>etiqueta adhesiva</strong> (referencia) que apunta hacia ese objeto.
      </p>
      <p>
        Todo objeto en Python tiene tres propiedades fundamentales que puedes inspeccionar en vivo: su <strong>identidad</strong> única en memoria (<code>id()</code>), su <strong>tipo</strong> (<code>type()</code>) y su <strong>valor</strong>. Veamos cómo se comportan en este primer ejemplo progresivo:
      </p>

      <div class="code-playground" data-filename="variables_etiquetas.py">
        <textarea class="code-editor" spellcheck="false">mensaje = "Hola Python"
print(mensaje, "| id:", id(mensaje), "| tipo:", type(mensaje))

mensaje = "Adiós Python"
print(mensaje, "| nuevo id:", id(mensaje))</textarea>
      </div>

      <p>
        En la línea 1, Python crea un objeto cadena <code>"Hola Python"</code> en alguna dirección de memoria y pega la etiqueta <code>mensaje</code> sobre él. Al ejecutar la línea 4, Python <em>no</em> sobrescribe las letras dentro del primer objeto: crea un objeto cadena nuevo <code>"Adiós Python"</code> con otro <code>id()</code> distinto y mueve la etiqueta <code>mensaje</code> al nuevo objeto.
      </p>
      <p>
        Ahora observa qué ocurre cuando asignas una variable a otra (<code>b = a</code>). Ambas etiquetas apuntan exactamente al <strong>mismo objeto</strong> en memoria hasta que reasignes alguna de ellas:
      </p>

      <div class="code-playground" data-filename="referencias_compartidas.py">
        <textarea class="code-editor" spellcheck="false">a = 1000
b = a
print("¿Mismo objeto?", id(a) == id(b), "| id(a):", id(a), "| id(b):", id(b))

a = 2000
print("Tras reasignar a -> a:", a, "b:", b, "| ¿Mismo objeto?", id(a) == id(b))</textarea>
      </div>

      <p>
        Al principio <code>id(a) == id(b)</code> devuelve <code>True</code> porque copiar una referencia no duplica el objeto en memoria. Cuando luego hacemos <code>a = 2000</code>, movemos únicamente la etiqueta <code>a</code> hacia el nuevo entero <code>2000</code>, mientras que <code>b</code> sigue apuntando tranquilamente a <code>1000</code>.
      </p>

      <div class="interactive-widget" id="m1-vars-memory">
        <div class="widget-title">Simulador animado: Variables como etiquetas en memoria</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-var-step="1">1. message = "Hola"</button>
          <button type="button" class="code-btn btn-viz-mod" data-var-step="2">2. message = "Adiós"</button>
          <button type="button" class="code-btn btn-viz-copy" data-var-step="3">3. a = 10; b = a; a = 20</button>
          <button type="button" class="code-btn" data-var-step="reset">↺ Reiniciar</button>
        </div>
        <div class="mem-grid" id="m1-vars-grid"></div>
        <div class="demo-code-line" id="m1-vars-code"></div>
        <div class="flow-status" id="m1-vars-explain" style="margin-top: 6px;"></div>
      </div>

      <h2>2.2 Reglas de nombrado, palabras reservadas y <code>snake_case</code></h2>
      <p>
        Python impone reglas estrictas para los nombres de variables: solo pueden usar letras, números y guiones bajos (<code>_</code>), jamás pueden empezar por un dígito y distinguen entre mayúsculas y minúsculas (<code>edad</code> y <code>Edad</code> son dos etiquetas diferentes).
      </p>
      <p>
        Además, nunca puedes usar una <strong>palabra reservada</strong> del lenguaje (como <code>if</code>, <code>for</code>, <code>class</code> o <code>return</code>). Puedes consultar la lista completa en tu propia versión de Python usando el módulo estándar <code>keyword</code>. Por convención oficial (PEP 8), las variables se escriben en minúsculas separadas por guiones bajos (<code>snake_case</code>), mientras que las <strong>constantes</strong> (valores que no deberían cambiar) se escriben en <code>MAYÚSCULAS</code>.
      </p>

      <div class="code-playground" data-filename="keywords_y_constantes.py">
        <textarea class="code-editor" spellcheck="false">import keyword

print("Cantidad de palabras reservadas:", len(keyword.kwlist))
print("Primeras 8:", keyword.kwlist[:8])

# Asignación múltiple y constante por convención
x, y, z = 10, 20, 30
MAX_CONEXIONES = 5000
print(f"Coordenadas: {x}, {y}, {z} | Límite: {MAX_CONEXIONES}")</textarea>
      </div>

      <p>
        La primera regla de la lista es la más importante: si un nombre empieza por un dígito (<code>1_usuario</code>) o contiene un espacio o guion medio (<code>mi-variable</code>), Python ni siquiera iniciará el programa y lanzará un <code>SyntaxError</code> durante la lectura inicial del archivo. En cambio, usar <code>snake_case</code> descriptivo como <code>total_factura</code> o <code>nombre_cliente</code> convierte el código en prosa legible.
      </p>
      <p>
        La asignación múltiple (<code>x, y, z = 10, 20, 30</code>) evalúa primero todos los valores de la derecha y luego los enlaza de izquierda a derecha con cada etiqueta. Esto resulta muy práctico para inicializar coordenadas o intercambiar valores en una sola línea sin necesitar variables temporales.
      </p>

      <div class="callout">
        <div class="callout-title">Trampa común: sobrescribir funciones integradas como <code>print</code> o <code>list</code></div>
        <p>
          Python te permite escribir <code>print = "hola"</code> sin lanzar error inmediato, porque <code>print</code> no es una palabra reservada sino un nombre integrado. Sin embargo, a partir de ese instante la etiqueta <code>print</code> deja de apuntar a la función y cuando intentes llamar <code>print("algo")</code> obtendrás <code>TypeError: 'str' object is not callable</code>.
        </p>
      </div>

      <h2>2.3 Tipado dinámico y lectura profunda de <code>NameError</code></h2>
      <p>
        Python es de <strong>tipado dinámico</strong> porque el tipo vive en el objeto y no en la etiqueta: la misma variable puede apuntar primero a un texto y luego a un número sin declarar tipos por adelantado. Sin embargo, es de <strong>tipado fuerte</strong>: no mezcla tipos incompatibles en silencio.
      </p>
      <p>
        Uno de los tropiezos más habituales es escribir mal el nombre de una variable o intentar leerla antes de haberla asignado. Ejecuta este bloque para provocar un <code>NameError</code>:
      </p>

      <div class="code-playground" data-filename="error_nombre.py">
        <textarea class="code-editor" spellcheck="false">message = "Hello Python Crash Course reader!"
print(mesage)</textarea>
      </div>

      <div class="code-block">
        <div class="code-block-header"><span>Traceback</span><span>Salida de error</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_nombre.py", line 2, in &lt;module&gt;
    print(mesage)
          ^^^^^^
NameError: name 'mesage' is not defined</code></pre>
      </div>

      <p>
        Al ejecutar este bloque, Python detecta en tiempo de compilación la estructura general, pero cuando la Máquina Virtual llega a la línea 2 busca el nombre <code>mesage</code> en el espacio de nombres local, luego en el global y por último en los nombres integrados. Al no encontrarlo en ninguno, construye un objeto <code>NameError</code> y detiene la ejecución antes de llamar a <code>print()</code>.
      </p>
      <p>
        Para diagnosticar cualquier <em>traceback</em> sigue siempre este orden: primero mira la última línea (<code>NameError: name 'mesage' is not defined</code>), luego sube una línea para ver qué token exacto señalan los acentos circunflejos (<code>^^^^^^</code>) y finalmente revisa en qué archivo y línea ocurrió (<code>line 2</code>). Verás de inmediato que sobra o falta una letra respecto a <code>message</code>. En versiones recientes de Python (3.10+), el intérprete incluso sugiere al final: <em>Did you mean: 'message'?</em> para ahorrarte tiempo.
      </p>

      <div class="callout">
        <div class="callout-title">Las constantes en Python son una convención social</div>
        <p>
          A diferencia de Rust o C++, escribir <code>PI = 3.1416</code> en mayúsculas no bloquea la reasignación en memoria. Es un acuerdo entre programadores para avisar: "no modifiques este valor".
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-2-1"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-2"></div>
    `
  },
  {
    id: "m1-leccion-3",
    title: "Lección 3. Cadenas de texto (Strings)",
    isSub: false,
    html: `
      <h1>Lección 3 — Cadenas de texto (Strings)</h1>
      <p>
        Piensa en cualquier formulario de registro en internet: un usuario escribe <code>"  ANA@CORREO.COM "</code> con espacios accidentales y mayúsculas mezcladas, mientras otro escribe su nombre todo en minúsculas. Si guardaras esos datos tal cual, las búsquedas fallarían y los correos se duplicarían.
        En Python, todo texto se representa mediante el tipo <strong><code>str</code></strong> (cadena de caracteres), un objeto rico en métodos para limpiar, transformar, dividir y formatear texto con precisión.
      </p>

      <h2>3.1 Inmutabilidad y métodos de transformación</h2>
      <p>
        Un detalle fundamental de las cadenas en Python es que son <strong>inmutables</strong>: una vez creado un objeto <code>str</code> en memoria, sus caracteres internos no pueden modificarse en el mismo lugar. Todos los métodos como <code>title()</code>, <code>upper()</code>, <code>lower()</code>, <code>strip()</code> o <code>replace()</code> devuelven una <strong>nueva cadena</strong> sin alterar la original, a menos que reasignes la variable.
      </p>

      <div class="code-playground" data-filename="metodos_inmutables.py">
        <textarea class="code-editor" spellcheck="false">nombre = "  ada lovelace  "
limpio = nombre.strip().title()
print("Original:", repr(nombre))
print("Limpio:  ", repr(limpio))

url = "https://python.org"
print("Sin prefijo:", url.removeprefix("https://"))</textarea>
      </div>

      <p>
        En la línea 2 encadenamos dos métodos de izquierda a derecha: primero <code>nombre.strip()</code> crea una cadena nueva sin los espacios de los extremos, y sobre esa cadena temporal <code>.title()</code> produce <code>"Ada Lovelace"</code>. Fíjate en que <code>nombre</code> conserva intactos sus espacios originales.
      </p>
      <p>
        Si intentas cambiar una letra por índice (<code>limpio[0] = "a"</code>), Python detendrá el programa con un <code>TypeError</code> porque las cadenas no permiten mutación directa:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>inmutabilidad_error.py (Traceback real)</span><span>TypeError</span></div>
        <pre><code>Traceback (most recent call last):
  File "inmutabilidad_error.py", line 2, in &lt;module&gt;
    limpio[0] = "a"
    ~~~~~~^^^
TypeError: 'str' object does not support item assignment</code></pre>
      </div>

      <h2>3.2 Indexación, slicing con paso y <code>split()</code> / <code>join()</code></h2>
      <p>
        Cada carácter ocupa un índice desde <code>0</code> (o negativo desde el final, donde <code>-1</code> es el último carácter). Con la sintaxis de corte <code>cadena[inicio:fin:paso]</code> puedes extraer subcadenas e incluso invertir el texto usando paso negativo <code>[::-1]</code>.
      </p>
      <p>
        Además, cuando necesites partir una frase en palabras o unir una lista de textos con un separador, usa <code>split()</code> y <code>join()</code>:
      </p>

      <div class="code-playground" data-filename="slicing_split_join.py">
        <textarea class="code-editor" spellcheck="false">lenguaje = "Python"
print("Primeras 4:", lenguaje[0:4], "| Invertida:", lenguaje[::-1])
print("De 2 en 2:", lenguaje[::2])

frase = "aprender python paso a paso"
palabras = frase.split()
print("Lista de palabras:", palabras)
print("Unidas con guion:", "-".join(palabras))</textarea>
      </div>

      <p>
        Observa que en <code>lenguaje[0:4]</code> el índice inicial <code>0</code> se incluye, mientras que el límite final <code>4</code> queda excluido (toma los índices 0, 1, 2 y 3). Esta convención semiabierta <code>[inicio, fin)</code> tiene una ventaja matemática muy práctica: la longitud del fragmento es exactamente <code>fin - inicio</code> (<code>4 - 0 = 4</code>) y puedes partir una cadena en dos trozos consecutivos con <code>s[:k] + s[k:]</code> sin repetir ni perder ninguna letra.
      </p>
      <p>
        Cuando omites <code>inicio</code> y <code>fin</code> y pones <code>-1</code> como paso (<code>[::-1]</code>), Python recorre la cadena de atrás hacia adelante devolviendo <code>"nohtyP"</code>. Por su parte, <code>frase.split()</code> sin argumentos corta por cualquier cantidad de espacios en blanco y devuelve una lista de palabras, mientras que <code>"-".join(palabras)</code> realiza la operación inversa: toma una lista de cadenas y las une insertando el separador entre cada elemento. Si intentas usar <code>join()</code> sobre una lista que contenga números en lugar de cadenas, Python lanzará <code>TypeError</code>.
      </p>

      <div class="code-playground" data-filename="metodos_limpieza_extra.py">
        <textarea class="code-editor" spellcheck="false">correo = "  Usuario.Prueba@Correo.COM  "
normalizado = correo.strip().lower()
usuario, dominio = normalizado.split("@")
print("Usuario:", usuario, "| Dominio:", dominio)</textarea>
      </div>

      <p>
        Fíjate en cómo combinamos cuatro ideas en tres líneas: limpiamos espacios laterales con <code>strip()</code>, unificamos mayúsculas con <code>lower()</code>, dividimos exactamente en dos mitades usando <code>split("@")</code> y desempaquetamos el resultado en dos variables descriptivas. Esta misma secuencia se repite constantemente al procesar archivos CSV, formularios web y registros de sistema en proyectos reales.
      </p>

      <div class="interactive-widget" id="m1-string-lab">
        <div class="widget-title">Laboratorio visual de Strings y Slicing</div>
        <input type="text" class="str-lab-input" id="m1-str-input" value="  ada lovelace  " aria-label="Texto de prueba" />
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-str-op="strip">.strip()</button>
          <button type="button" class="code-btn btn-viz-copy" data-str-op="title">.title()</button>
          <button type="button" class="code-btn btn-viz-mod" data-str-op="upper">.upper()</button>
          <button type="button" class="code-btn btn-viz-mod" data-str-op="lower">.lower()</button>
          <button type="button" class="code-btn" data-str-op="reset">↺ Reiniciar</button>
        </div>
        <div class="slice-sliders">
          <label>inicio: <strong id="m1-slice-start-val">2</strong> <input type="range" id="m1-slice-start" min="0" max="16" value="2" /></label>
          <label>fin: <strong id="m1-slice-end-val">5</strong> <input type="range" id="m1-slice-end" min="0" max="16" value="5" /></label>
          <label>paso: <strong id="m1-slice-step-val">1</strong>
            <select id="m1-slice-step">
              <option value="1" selected>1 (normal)</option>
              <option value="2">2 (de 2 en 2)</option>
              <option value="-1">-1 (invertido)</option>
            </select>
          </label>
        </div>
        <div class="char-strip" id="m1-str-chars"></div>
        <div class="demo-code-line" id="m1-str-code"></div>
      </div>

      <h2>3.3 f-strings, formato numérico, escapes y raw strings</h2>
      <p>
        Las <strong>f-strings</strong> (<code>f"..."</code>) evalúan cualquier expresión dentro de llaves <code>{...}</code> y permiten formatear números con gran precisión: <code>{precio:.2f}</code> muestra exactamente dos decimales y <code>{n:,}</code> inserta separadores de miles.
      </p>
      <p>
        Para caracteres especiales usas secuencias de escape como <code>\\n</code> (salto de línea) o <code>\\t</code> (tabulación). Y cuando trabajes con rutas de Windows o expresiones regulares donde no quieras que <code>\\</code> actúe como escape, antepón una <code>r</code> para crear un <strong>raw string</strong> (<code>r"C:\\nuevo\\texto"</code>).
      </p>

      <div class="code-playground" data-filename="fstrings_y_raw.py">
        <textarea class="code-editor" spellcheck="false">precio = 49.5
poblacion = 7_500_000
print(f"Precio final: \${precio:.2f} | Habitantes: {poblacion:,}")

print("Con escape:\\n\\tLínea tabulada")
print(r"Raw string (sin escape): C:\\nuevo\\archivo.txt")</textarea>
      </div>

      <p>
        En la primera línea, <code>{precio:.2f}</code> rellena con un cero final convirtiendo <code>49.5</code> en <code>49.50</code>, mientras que <code>{poblacion:,}</code> añade comas cada tres dígitos facilitando la lectura humana de cifras grandes. Si necesitas alinear columnas en un reporte de consola, también puedes combinar ancho y decimales dentro de las llaves, por ejemplo <code>{precio:&gt;8.2f}</code>.
      </p>
      <p>
        En la última línea, la <code>r</code> delante de las comillas desactiva los escapes <code>\\n</code> y <code>\\a</code>, conservando la ruta literal intacta. Sin esa <code>r</code>, Python interpretaría <code>\\n</code> como un salto de línea y rompería cualquier ruta de carpeta en Windows que empiece por la letra <code>n</code> o <code>t</code>. Por último, recuerda que aunque las comillas triples <code>"""..."""</code> permiten escribir textos de varias líneas, conservan todos los saltos de línea y espacios que escribas dentro.
      </p>

      <div class="callout">
        <div class="callout-title">Comillas simples vs. dobles cuando hay apóstrofos</div>
        <p>
          Si escribes <code>'Python's power'</code>, Python cierra la cadena en el apóstrofo central y lanza <code>SyntaxError</code>. Usa comillas dobles por fuera (<code>"Python's power"</code>) o escapa el apóstrofo interno con <code>\\'</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nota histórica: <code>print</code> en Python 2 vs. Python 3</div>
        <p>
          En Python 2 (retirado oficialmente en 2020), <code>print</code> era una sentencia sin paréntesis (<code>print "Hola"</code>). En <strong>Python 3</strong> es una función obligatoria con paréntesis: <code>print("Hola")</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-2-3"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-4"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-5"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-6"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-7"></div>
    `
  }
];
