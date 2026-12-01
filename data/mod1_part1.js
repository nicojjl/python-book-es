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
        <summary>🔧 Mira bajo el capó (opcional): <span lang="en">bytecode</span> y la PVM</summary>
        <p>
          Por dentro, CPython combina compilación e interpretación: primero traduce tu archivo <code>.py</code> a un formato compacto llamado <strong>código de bytes</strong> (<em><span lang="en">bytecode</span></em>) que a veces guarda en la carpeta <code>__pycache__</code> con extensión <code>.pyc</code> para arrancar más rápido. Después, una máquina virtual llamada <strong>PVM</strong> (<em>Python Virtual Machine</em>) ejecuta ese código de bytes instrucción por instrucción. Si tienes curiosidad, puedes inspeccionarlo con el módulo estándar <code>dis</code>:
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
        Equivocarse es normal al programar. Cuando rompes una regla de escritura, Python muestra una <strong>traza de error</strong> (<em><span lang="en">traceback</span></em>) con el archivo, la línea y un puntero <code>^</code> que señala el problema.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>error_sintaxis.py (<span lang="en">Traceback</span> real)</span><span>SyntaxError</span></div>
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
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 2: Variables</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-1">M1-L1: Qué pasa cuando ejecutas hello_world.py</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar el modelo de variables en Python como etiquetas adhesivas sobre objetos en memoria.</li>
            <li>Crear, reutilizar y reasignar variables siguiendo las reglas de nombrado y <code>snake_case</code>.</li>
            <li>Usar asignación múltiple y constantes por convención sin usar características de lecciones posteriores.</li>
            <li>Diagnosticar un <code>NameError</code> identificando errores tipográficos o usos antes de asignar.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Supón que gestionas los precios de un almacén en Valparaíso y la tasa de IVA cambia del 19 % al 21 %. Si escribiste <code>0.19</code> a mano en cincuenta líneas distintas, tendrás que buscarlas una por una rezando por no olvidar ninguna. ¿Cómo guardamos un dato en memoria bajo un nombre claro para reutilizarlo y actualizarlo desde un único lugar? Para eso existen las <strong>variables</strong> (<em>variables</em>).
      </p>

      <h2>1. El modelo de objetos: etiquetas, no cajas</h2>
      <p>
        En muchos cursos se enseña que una variable es una "caja" donde guardas un valor. En Python esa metáfora suele confundir más adelante: aquí <strong>todo dato es un objeto en memoria</strong> y una variable es simplemente una <strong>etiqueta adhesiva</strong> (<em>reference</em>) que apunta hacia ese objeto.
      </p>
      <p>
        Todo objeto en Python tiene tres propiedades fundamentales: su <strong>identidad</strong> única en memoria (<code>id()</code>), su <strong>tipo</strong> (<code>type()</code>) y su <strong>valor</strong>. Cuando reasignas una variable a un dato nuevo, Python no sobrescribe el texto anterior: crea un objeto nuevo y despega la etiqueta para pegarla sobre él.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-2-a">En <code>variables_etiquetas.py</code>, reasignamos <code>mensaje</code> a un texto distinto. ¿Cambiará el número devuelto por <code>id(mensaje)</code> o seguirá siendo el mismo?</label>
          <textarea id="pred-m1-2-a" class="predict-input" rows="2" placeholder="Anota tu predicción antes de pulsar Ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> el <code>id()</code> cambia, porque Python crea un objeto de texto nuevo y mueve la etiqueta <code>mensaje</code> hacia él.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="variables_etiquetas.py">
        <textarea class="code-editor" spellcheck="false">mensaje = "Hola Python"
print(mensaje, "| id:", id(mensaje), "| tipo:", type(mensaje))

mensaje = "Adiós Python"
print(mensaje, "| nuevo id:", id(mensaje))</textarea>
      </div>

      <p>
        Ahora observa qué ocurre cuando asignas una variable a otra (<code>b = a</code>). Ambas etiquetas apuntan al <strong>mismo objeto</strong> en memoria hasta que reasignes alguna de las dos. Comprueba el efecto en el siguiente bloque y en el simulador interactivo:
      </p>

      <div class="code-playground" data-filename="referencias_compartidas.py">
        <textarea class="code-editor" spellcheck="false">a = 1000
b = a
print("¿Mismo objeto?", id(a) == id(b))

a = 2000
print("a:", a, "| b:", b, "| ¿Mismo objeto?", id(a) == id(b))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>referencias_compartidas.py</code>, agrega una línea final <code>b = 2000</code> e imprime <code>a</code> y <code>b</code>. Comprueba que <code>a</code> y <code>b</code> ahora valen lo mismo sin interferir entre sí.
        </p>
      </div>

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

      <h2>2. Reglas de nombrado, <code>snake_case</code> y asignación múltiple</h2>
      <p>
        Python impone reglas claras para los nombres de variables: solo admiten letras, números y guiones bajos (<code>_</code>), jamás pueden empezar por un dígito y distinguen mayúsculas de minúsculas (<code>edad</code> y <code>Edad</code> son etiquetas distintas). Por convención oficial (PEP 8), las variables se escriben en minúsculas separadas por guiones bajos (<code>snake_case</code>, como <code>precio_pan</code>) y las <strong>constantes</strong> en <code>MAYÚSCULAS</code> (como <code>IVA_CHILE</code>).
      </p>
      <p>
        Además, puedes crear varias variables en una misma línea usando <strong>asignación múltiple</strong> (<em>multiple assignment</em>) e incluso intercambiar sus valores sin variables temporales:
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-2-b">Si hacemos <code>x, y = 10, 20</code> y luego <code>x, y = y, x</code>, ¿qué imprimirá <code>print(x, y)</code>?</label>
          <textarea id="pred-m1-2-b" class="predict-input" rows="2" placeholder="Anota qué valores esperas para x e y..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Python evalúa toda la derecha primero y luego asigna a la izquierda, intercambiando ambos valores limpiamente (<code>20 10</code>).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="keywords_y_constantes.py">
        <textarea class="code-editor" spellcheck="false">x, y, z = 10, 20, 30
MAX_CONEXIONES = 5000
print("Coordenadas:", x, y, z, "| Límite:", MAX_CONEXIONES)

x, y = y, x
print("Tras intercambiar -> x:", x, "| y:", y)</textarea>
      </div>

      <details class="under-the-hood">
        <summary>🔧 Mira bajo el capó (opcional): palabras reservadas del lenguaje</summary>
        <p>
          Python reserva ciertas palabras clave (como <code>if</code>, <code>for</code>, <code>class</code> o <code>return</code>) que nunca puedes usar como nombres de variable. Más adelante aprenderás a usar <code>import</code> para inspeccionar módulos de la biblioteca estándar como <code>keyword</code>, donde vive la lista oficial <code>keyword.kwlist</code> (35 palabras en Python 3.12).
        </p>
      </details>

      <h2>3. Tipado dinámico y cómo leer un <code>NameError</code></h2>
      <p>
        Python tiene <strong>tipado dinámico</strong> (<em>dynamic typing</em>): la misma etiqueta puede apuntar primero a un texto y después a un número, porque el tipo pertenece al objeto y no a la variable. Sin embargo, si intentas leer una etiqueta que nunca asignaste o que escribiste con una letra de menos, Python lanza un <code>NameError</code>. Ejecuta este bloque para ver el mensaje real:
      </p>

      <div class="code-playground" data-filename="error_nombre.py" data-expected-error="NameError">
        <textarea class="code-editor" spellcheck="false">mensaje = "Hola lectores de Python"
print(mesage)</textarea>
      </div>

      <p>
        En Python 3.12 el intérprete incluso sugiere la corrección probable (<code>NameError: name 'mesage' is not defined</code>). Esta característica de tipado dinámico hace que escribir prototipos sea muy ágil, pero exige disciplina al nombrar tus etiquetas: elige siempre nombres descriptivos que revelen qué dato guardan y en qué unidad se mide (por ejemplo, <code>duracion_segundos</code> o <code>temperatura_celsius</code> en lugar de <code>d</code> o <code>t</code>). Cuando vuelvas a leer tu propio código dos semanas después, agradecerás haber escrito nombres que se lean casi como una oración en español. Leer el nombre exacto entre comillas simples y compararlo letra por letra con tu asignación resuelve casi el 100 % de estos fallos.
      </p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: sobrescribir funciones integradas como <code>print</code></div>
        <p>
          Python te permite escribir <code>print = "hola"</code> porque <code>print</code> no es una palabra reservada. Pero desde ese instante pierdes la función y al volver a llamarla aparece:
        </p>
        <pre><code>TypeError: 'str' object is not callable</code></pre>
        <p>
          <strong>Cómo evitarlo:</strong> nunca llames a tus variables <code>print</code>, <code>list</code>, <code>str</code> o <code>id</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: empezar nombres con números o usar guion medio</div>
        <p>
          Nombres como <code>1_usuario</code> o <code>total-boleta</code> rompen las reglas léxicas y detienen el script antes de arrancar con:
        </p>
        <pre><code>SyntaxError: invalid decimal literal</code></pre>
        <p>
          <strong>Cómo evitarlo:</strong> usa siempre guion bajo (<code>usuario_1</code>, <code>total_boleta</code>) y empieza por una letra.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) Si ejecutas <code>a = 500</code>, luego <code>b = a</code> y después <code>a = 900</code>, ¿qué valor tiene <code>b</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: reasignar a solo mueve la etiqueta a; no modifica el objeto al que apunta b.">
            <input type="radio" name="q-m1-2-1" value="a" /> <code>900</code>, porque <code>b</code> siempre sigue a <code>a</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! b sigue apuntando al objeto 500 mientras a pasó a apuntar a 900.">
            <input type="radio" name="q-m1-2-1" value="b" /> <code>500</code>, porque <code>b</code> sigue apuntando al objeto original.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: ambas variables son válidas y no se produce ningún error.">
            <input type="radio" name="q-m1-2-1" value="c" /> Produce un <code>NameError</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de M1-L1) Si la línea 1 crea una variable válida pero la línea 2 olvida cerrar un paréntesis en <code>print(</code>, ¿qué imprime Python?</p>
          <label class="quiz-option" data-feedback="¡Correcto! La revisión de sintaxis detiene el archivo completo antes de ejecutar la línea 1.">
            <input type="radio" name="q-m1-2-2" value="a" /> Nada: lanza <code>SyntaxError</code> antes de ejecutar la línea 1.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: SyntaxError impide que comience la ejecución.">
            <input type="radio" name="q-m1-2-2" value="b" /> Ejecuta la línea 1 y falla recién al llegar a la línea 2.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: un paréntesis sin cerrar es SyntaxError, no NameError.">
            <input type="radio" name="q-m1-2-2" value="c" /> Lanza <code>NameError</code> en la línea 1.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) ¿Cuál de estos nombres cumple PEP 8 y es válido en Python para guardar el precio del pan?</p>
          <label class="quiz-option" data-feedback="Incorrecto: los nombres de variables no pueden empezar con un dígito.">
            <input type="radio" name="q-m1-2-3" value="a" /> <code>1_precio_pan</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el guion medio se interpreta como resta, no como parte del nombre.">
            <input type="radio" name="q-m1-2-3" value="b" /> <code>precio-pan</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Usa minúsculas y guion bajo (snake_case) sin tildes ni espacios.">
            <input type="radio" name="q-m1-2-3" value="c" /> <code>precio_pan</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Resuelve estos tres ejercicios para dominar creación, reasignación e intercambio de variables.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-2-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>En Python, una variable es una etiqueta (referencia) que apunta a un objeto en memoria.</li>
          <li>Reasignar una variable crea un objeto nuevo y mueve la etiqueta, sin alterar otras etiquetas previas.</li>
          <li>Usa <code>snake_case</code> en minúsculas para variables y <code>MAYÚSCULAS</code> para constantes (PEP 8).</li>
          <li>La asignación múltiple (<code>a, b = b, a</code>) permite inicializar e intercambiar valores en una línea.</li>
          <li>Un <code>NameError</code> indica una variable mal escrita o usada antes de definirla.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m1-leccion-3">Lección 3: Cadenas de texto (Strings)</a> aprenderás a limpiar, combinar y cortar texto con métodos modernos y <em><span lang="en">f-strings</span></em>.
        </p>
      </section>
    `
  },
  {
    id: "m1-leccion-3",
    title: "Lección 3. Cadenas de texto (Strings)",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 3: Cadenas de texto (Strings)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-2">M1-L2: Variables</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Transformar y limpiar texto usando métodos de cadenas (<code>strip</code>, <code>lower</code>, <code>upper</code>, <code>title</code>, <code>removeprefix</code>).</li>
            <li>Explicar por qué las cadenas en Python son inmutables y cómo conservar los cambios al asignar.</li>
            <li>Extraer subcadenas mediante rebanado (<em><span lang="en">slicing</span></em>) y dividir o unir texto con <code>split()</code> y <code>join()</code>.</li>
            <li>Formatear mensajes legibles combinando variables con <em><span lang="en">f-strings</span></em> y cadenas crudas (<em>raw strings</em>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cada vez que alguien llena un formulario en internet, escribe cosas como <code>"  SOFÍA.perez@Correo.CL  "</code> con espacios sobrantes y mayúsculas mezcladas. Si tu programa compara ese texto tal como llegó contra tu base de datos, fallará. Las <strong>cadenas de texto</strong> (<em>strings</em>, tipo <code>str</code>) y sus métodos integrados te permiten limpiar, recortar y dar formato profesional a cualquier texto en pocas líneas.
      </p>

      <h2>1. Inmutabilidad y métodos de limpieza</h2>
      <p>
        Una cadena de texto en Python es <strong>inmutable</strong> (<em>immutable</em>): una vez creada en memoria, sus caracteres jamás cambian en el lugar. Por eso métodos como <code>.strip()</code> (quita espacios y saltos de línea de los bordes), <code>.title()</code> (pone mayúscula inicial a cada palabra) o <code>.removeprefix()</code> (quita un prefijo exacto) <strong>devuelven una cadena nueva</strong> sin tocar la original. Si quieres conservar el resultado transformado, debes reasignar la variable (<code>nombre = nombre.strip()</code>) o guardar el valor en una etiqueta nueva.
      </p>
      <p>
        Otra ventaja de que los métodos devuelvan cadenas nuevas es el <strong>encadenamiento de métodos</strong> (<em>method chaining</em>): puedes aplicar varias operaciones en secuencia de izquierda a derecha, como <code>texto.strip().lower().removeprefix("https://")</code>. Primero se limpian los bordes, sobre ese resultado se pasa todo a minúsculas y finalmente se quita el prefijo. En datos reales provenientes de formularios, encuestas o archivos de texto, encadenar dos o tres métodos convierte entradas caóticas en información consistente y lista para comparar.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-3-a">En <code>metodos_inmutables.py</code> aplicamos <code>nombre.strip().title()</code> y guardamos el resultado en <code>limpio</code>. ¿Seguirá teniendo espacios la variable <code>nombre</code> original?</label>
          <textarea id="pred-m1-3-a" class="predict-input" rows="2" placeholder="Anota si nombre cambia o se mantiene igual..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>nombre</code> permanece intacto con sus espacios porque los <code>str</code> son inmutables; la versión limpia queda en <code>limpio</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="metodos_inmutables.py">
        <textarea class="code-editor" spellcheck="false">nombre = "  camila rojas  "
limpio = nombre.strip().title()
print("Original:", repr(nombre))
print("Limpio:  ", repr(limpio))

url = "https://python.org"
print("Sin prefijo:", url.removeprefix("https://"))</textarea>
      </div>

      <h2>2. Rebanado (<em><span lang="en">slicing</span></em>), <code>split()</code> y <code>join()</code></h2>
      <p>
        Cada carácter de una cadena ocupa una posición llamada <strong>índice</strong> (<em>index</em>), empezando en <code>0</code> desde la izquierda y en <code>-1</code> desde la derecha. Con la sintaxis de <strong>rebanado</strong> (<em><span lang="en">slicing</span></em>) <code>texto[inicio:fin:paso]</code> extraes cualquier tramo (el índice <code>fin</code> no se incluye). Además, <code>.split()</code> parte una frase en trozos y <code>"-".join(...)</code> vuelve a unirlos con el separador que elijas. Para no equivocarte con los índices negativos, imagina la cadena como una fila de casillas numeradas desde <code>0</code> hacia la derecha y desde <code>-1</code> hacia la izquierda: así <code>texto[0]</code> siempre es el primer carácter y <code>texto[-1]</code> siempre es el último, sin importar cuán larga sea la palabra.
      </p>
      <p>
        Cuando omites el inicio (<code>texto[:4]</code>), Python comienza automáticamente desde el índice <code>0</code>; cuando omites el final (<code>texto[2:]</code>), continúa hasta el último carácter inclusive. El tercer valor, llamado <strong>paso</strong> (<em>step</em>), indica de cuánto en cuánto avanzar: un paso <code>2</code> salta de dos en dos y un paso negativo <code>-1</code> recorre la cadena en sentido inverso. Dominar <code>split()</code> y <code>join()</code> te permitirá separar correos por <code>@</code>, dividir nombres completos en palabras o reconstruir rutas y etiquetas con un solo renglón de código.
      </p>

      <div class="code-playground" data-filename="slicing_split_join.py">
        <textarea class="code-editor" spellcheck="false">lenguaje = "Python"
print("Primeras 4:", lenguaje[0:4], "| Invertida:", lenguaje[::-1])
print("De 2 en 2:", lenguaje[::2])

frase = "aprender python paso a paso"
palabras = frase.split()
print("Unidas con guion:", "-".join(palabras))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el separador <code>"-"</code> por <code>" / "</code> en <code>slicing_split_join.py</code> y prueba extraer solo las tres últimas letras de <code>lenguaje</code> usando <code>lenguaje[-3:]</code>.
        </p>
      </div>

      <div class="interactive-widget" id="m1-string-lab">
        <div class="widget-title">Laboratorio visual de Strings y <span lang="en">Slicing</span></div>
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

      <h2>3. Normalización, <em><span lang="en">f-strings</span></em> y secuencias de escape</h2>
      <p>
        Para insertar variables dentro de un texto de forma limpia, Python ofrece las <strong>cadenas formateadas</strong> o <strong><em><span lang="en">f-strings</span></em></strong>: antepones la letra <code>f</code> antes de las comillas y colocas cualquier variable o expresión dentro de llaves <code>{...}</code>. Incluso puedes dar formato a decimales (<code>:.2f</code>) o separadores de miles (<code>:,</code>). Antes de las <em><span lang="en">f-strings</span></em> (introducidas en Python 3.6), había que concatenar textos con <code>+</code> y convertir números a mano con <code>str()</code>, lo que generaba código difícil de leer y propenso a <code>TypeError</code>. Hoy las <em><span lang="en">f-strings</span></em> son el estándar indiscutido en Python moderno porque evalúan expresiones directamente dentro de las llaves, son más rápidas y dejan claro a simple vista cómo quedará la salida final.
      </p>

      <div class="code-playground" data-filename="metodos_limpieza_extra.py">
        <textarea class="code-editor" spellcheck="false">correo = "  Usuario.Prueba@Correo.CL  "
normalizado = correo.strip().lower()
usuario, dominio = normalizado.split("@")
print(f"Usuario: {usuario} | Dominio: {dominio}")</textarea>
      </div>

      <p>
        Por último, las <strong>secuencias de escape</strong> como <code>\n</code> (salto de línea) y <code>\t</code> (tabulación) controlan el diseño del texto. Cuando escribes rutas de Windows con barras invertidas, usa una <strong>cadena cruda</strong> (<em>raw string</em>) con prefijo <code>r"..."</code> para que Python trate cada barra como texto literal sin activar saltos ni tabulaciones accidentales en medio de la ruta de un archivo o carpeta:
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-3-b">¿Qué diferencia verás entre <code>print("Con escape:\\n\\tLínea tabulada")</code> y la cadena cruda <code>r"C:\nuevo\archivo.txt"</code>?</label>
          <textarea id="pred-m1-3-b" class="predict-input" rows="2" placeholder="Describe cómo saldrá cada una..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> la primera salta de línea y tabula; la segunda muestra las barras literalmente sin interpretar <code>\n</code> como salto.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="fstrings_y_raw.py">
        <textarea class="code-editor" spellcheck="false">precio = 49.5
poblacion = 7_500_000
print(f"Precio final: \${precio:.2f} | Habitantes: {poblacion:,}")

print("Con escape:\\n\\tLínea tabulada")
print(r"Raw string (sin escape): C:\\nuevo\\archivo.txt")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: llamar a <code>.strip()</code> sin guardar el resultado</div>
        <p>
          Escribir solo <code>nombre.strip()</code> sin asignarlo (<code>nombre = nombre.strip()</code>) calcula la cadena limpia y la descarta de inmediato. Como las cadenas son inmutables, <code>nombre</code> seguirá teniendo los espacios originales.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: olvidar la <code>f</code> delante de una <em><span lang="en">f-string</span></em> o intentar modificar un índice</div>
        <p>
          Si escribes <code>print("Hola {nombre}")</code> sin la <code>f</code>, Python imprimirá literalmente las llaves. Y si intentas cambiar una letra con <code>texto[0] = "P"</code>, lanzará:
        </p>
        <pre><code>TypeError: 'str' object does not support item assignment</code></pre>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. (Esta lección) ¿Qué devuelve <code>"Python"[0:3]</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Toma índices 0, 1 y 2 sin incluir el índice final 3.">
            <input type="radio" name="q-m1-3-1" value="a" /> <code>"Pyt"</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: en slicing el índice final es exclusivo (no incluye la posición 3).">
            <input type="radio" name="q-m1-3-1" value="b" /> <code>"Pyth"</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los índices comienzan en 0, por lo que incluye la 'P'.">
            <input type="radio" name="q-m1-3-1" value="c" /> <code>"yth"</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso de M1-L2) Si haces <code>texto = "  hola  "</code> y luego <code>texto.strip()</code> sin reasignar, ¿qué imprime <code>repr(texto)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: strip() no modifica el objeto original en memoria.">
            <input type="radio" name="q-m1-3-2" value="a" /> <code>'hola'</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: strip() es válido aunque no guardes su retorno; no lanza error.">
            <input type="radio" name="q-m1-3-2" value="b" /> Lanza <code>NameError</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! La etiqueta texto sigue apuntando al objeto original con espacios.">
            <input type="radio" name="q-m1-3-2" value="c" /> <code>'  hola  '</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. (Aplicación) Quieres quitar <code>"https://"</code> del inicio de una dirección web. ¿Qué método es el más preciso?</p>
          <label class="quiz-option" data-feedback="Incorrecto: lstrip() elimina cualquier carácter del conjunto, no el prefijo exacto.">
            <input type="radio" name="q-m1-3-3" value="a" /> <code>.lstrip("https://")</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! removeprefix() elimina exactamente ese prefijo solo si aparece al inicio.">
            <input type="radio" name="q-m1-3-3" value="b" /> <code>.removeprefix("https://")</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: upper() solo convierte letras a mayúsculas.">
            <input type="radio" name="q-m1-3-3" value="c" /> <code>.upper()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Resuelve estos cinco ejercicios progresivos usando <em><span lang="en">f-strings</span></em> y métodos de limpieza de texto.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-3"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-4"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-5"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-6"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-7"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Las cadenas (<code>str</code>) son inmutables: sus métodos siempre devuelven una cadena nueva.</li>
          <li>Usa <code>.strip()</code>, <code>.lower()</code>, <code>.upper()</code>, <code>.title()</code> y <code>.removeprefix()</code> para normalizar texto.</li>
          <li>El rebanado <code>[inicio:fin:paso]</code> extrae subcadenas con <code>fin</code> exclusivo.</li>
          <li>Las <em><span lang="en">f-strings</span></em> (<code>f"...{var}..."</code>) insertan y formatean variables con máxima claridad.</li>
          <li>Usa cadenas crudas (<code>r"..."</code>) cuando necesites barras invertidas literales.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m1-leccion-4">Lección 4: Números</a> trabajarás con enteros, decimales, división entera y conversiones seguras de tipo.
        </p>
      </section>
    `
  }
];
