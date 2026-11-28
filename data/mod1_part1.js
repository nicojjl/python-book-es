window.MOD1_PART1 = [
  {
    id: "m1-leccion-1",
    title: "Lección 1. Qué pasa cuando ejecutas hello_world.py",
    isSub: false,
    html: `
      <h1>Lección 1 — Qué pasa realmente cuando ejecutas <code>hello_world.py</code></h1>
      <p>
        Cuando escribes un programa en Python y lo guardas en un archivo terminado en <code>.py</code>,
        como <code>hello_world.py</code>, ese archivo contiene texto plano pensado para que los humanos
        puedan leerlo. Sin embargo, el procesador de tu computadora no entiende texto en inglés ni en español:
        solo entiende instrucciones binarias.
      </p>
      <p>
        Aquí es donde entra el <strong>intérprete de Python</strong>. A diferencia de lenguajes compilados
        como C o Rust, donde primero generas un archivo ejecutable separado, Python lee tu código y lo
        ejecuta directamente siguiendo tres pasos principales:
      </p>

      <ol>
        <li>
          <strong>Lectura y análisis sintáctico:</strong> el intérprete abre <code>hello_world.py</code>,
          revisa que la sintaxis sea válida (paréntesis cerrados, comillas correctas, indentación adecuada)
          y detecta si hay errores antes de empezar.
        </li>
        <li>
          <strong>Traducción a bytecode:</strong> convierte tu código legible en instrucciones intermedias
          llamadas <em>bytecode</em> (un formato compacto que Python entiende internamente).
        </li>
        <li>
          <strong>Ejecución línea por línea:</strong> la Máquina Virtual de Python (PVM) toma ese bytecode
          y ejecuta cada instrucción en orden, de arriba hacia abajo, mostrando el resultado en pantalla.
        </li>
      </ol>

      <div class="flow-diagram" aria-label="Flujo de ejecución de un archivo Python">
        <div class="flow-node">
          <div class="flow-node-title">1. Archivo <code>hello_world.py</code></div>
          <div class="flow-node-sub">Código fuente escrito por ti</div>
        </div>
        <div class="flow-arrow" aria-hidden="true">→</div>
        <div class="flow-node">
          <div class="flow-node-title">2. Intérprete Python</div>
          <div class="flow-node-sub">Lee, traduce a bytecode y ejecuta línea por línea</div>
        </div>
        <div class="flow-arrow" aria-hidden="true">→</div>
        <div class="flow-node">
          <div class="flow-node-title">3. Resultado en pantalla</div>
          <div class="flow-node-sub"><code>Hello Python world!</code></div>
        </div>
      </div>

      <h2>Tu primer programa</h2>
      <p>
        El ejemplo clásico para comprobar que todo funciona consiste en una única línea usando la función
        <code>print()</code>, que envía texto a la terminal:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>hello_world.py</span><span>Solo lectura</span></div>
        <pre><code>print("Hello Python world!")</code></pre>
      </div>

      <p>Al ejecutarlo desde la terminal, el intérprete procesa la llamada a <code>print()</code> y muestra:</p>

      <div class="code-block">
        <div class="code-block-header"><span>Salida en terminal</span><span>Resultado</span></div>
        <pre><code>Hello Python world!</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">¿Por qué importa la extensión <code>.py</code>?</div>
        <p>
          La extensión <code>.py</code> indica tanto a tu editor de código como al sistema operativo que el
          archivo contiene código Python, activando el resaltado de sintaxis y permitiendo que el intérprete
          lo reconozca de inmediato.
        </p>
      </div>
    `
  },
  {
    id: "m1-leccion-2",
    title: "Lección 2. Variables",
    isSub: false,
    html: `
      <h1>Lección 2 — Variables</h1>
      <p>
        Una <strong>variable</strong> es una etiqueta con nombre que apunta a un valor guardado en memoria.
        Te permite almacenar información (texto, números, resultados de cálculos) y reutilizarla o cambiarla
        a lo largo de tu programa.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>hello_world.py</span><span>Solo lectura</span></div>
        <pre><code>message = "Hello Python world!"
print(message)</code></pre>
      </div>

      <p>
        En este ejemplo, Python asocia la cadena <code>"Hello Python world!"</code> a la variable
        <code>message</code>. Cuando llega a <code>print(message)</code>, busca el valor asociado y lo imprime.
      </p>

      <h2>2.1 Nombrar y usar variables</h2>
      <p>
        Al crear variables en Python debes respetar ciertas reglas obligatorias del lenguaje y seguir
        convenciones de estilo que hacen tu código más legible:
      </p>
      <ul>
        <li>Los nombres solo pueden contener <strong>letras, números y guiones bajos (<code>_</code>)</strong>.</li>
        <li><strong>No pueden empezar con un número</strong> (puedes usar <code>message_1</code>, pero nunca <code>1_message</code>).</li>
        <li><strong>No se permiten espacios</strong>; para separar palabras usa guiones bajos (<code>snake_case</code>), por ejemplo <code>greeting_message</code>.</li>
        <li><strong>No uses palabras reservadas</strong> de Python ni nombres de funciones integradas como <code>print</code>, <code>for</code>, <code>if</code> o <code>class</code>.</li>
        <li>Elige nombres <strong>cortos pero descriptivos</strong>: <code>student_name</code> es mucho más claro que <code>s_n</code> o <code>datos_del_estudiante_registrado</code>.</li>
        <li>Por convención en Python (PEP 8), las variables se escriben en <strong>minúsculas con <code>snake_case</code></strong>.</li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>Nombre de variable</th>
            <th>¿Es válido y recomendable?</th>
            <th>Motivo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>user_name</code></td>
            <td>✅ Correcto</td>
            <td>Usa minúsculas, <code>snake_case</code> y es descriptivo.</td>
          </tr>
          <tr>
            <td><code>score_2</code></td>
            <td>✅ Correcto</td>
            <td>Contiene letras, guion bajo y un número al final.</td>
          </tr>
          <tr>
            <td><code>1_score</code></td>
            <td>❌ Incorrecto</td>
            <td>Empieza por un número (error de sintaxis).</td>
          </tr>
          <tr>
            <td><code>user name</code></td>
            <td>❌ Incorrecto</td>
            <td>Contiene un espacio en blanco.</td>
          </tr>
          <tr>
            <td><code>print</code></td>
            <td>❌ Incorrecto</td>
            <td>Sobrescribe una función integrada de Python.</td>
          </tr>
          <tr>
            <td><code>x</code></td>
            <td>❌ Evitar (salvo contadores)</td>
            <td>No describe qué dato almacena.</td>
          </tr>
        </tbody>
      </table>

      <h2>2.2 Evitar errores de nombre (<code>NameError</code>)</h2>
      <p>
        Uno de los errores más frecuentes al empezar es escribir mal el nombre de una variable o intentar
        usarla antes de definirla. Observa este ejemplo con un error tipográfico intencional:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>error_nombre.py</span><span>Solo lectura</span></div>
        <pre><code>message = "Hello Python Crash Course reader!"
print(mesage)</code></pre>
      </div>

      <p>Al ejecutarlo, Python detiene el programa y muestra un <strong>traceback</strong> (registro del error):</p>

      <div class="code-block">
        <div class="code-block-header"><span>Traceback</span><span>Salida de error</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_nombre.py", line 2, in &lt;module&gt;
    print(mesage)
          ^^^^^^
NameError: name 'mesage' is not defined</code></pre>
      </div>

      <h3>Cómo leer un traceback paso a paso</h3>
      <ol>
        <li><strong>Archivo y línea:</strong> <code>File "error_nombre.py", line 2</code> te indica exactamente dónde falló el intérprete.</li>
        <li><strong>Código problemático:</strong> debajo muestra la línea exacta (<code>print(mesage)</code>) y señala con <code>^^^^^^</code> el elemento sospechoso.</li>
        <li><strong>Tipo y descripción del error:</strong> <code>NameError: name 'mesage' is not defined</code> significa que Python buscó una variable llamada <code>mesage</code>, pero no existe porque arriba se definió como <code>message</code>.</li>
      </ol>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-1: Mensaje simple</div>
        <p>
          Asigna un mensaje a una variable llamada <code>message</code> y luego muéstralo en pantalla
          con <code>print()</code>.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-2: Mensajes simples</div>
        <p>
          Asigna un mensaje a una variable y muéstralo. Después, cambia el valor de esa misma variable
          por un mensaje nuevo y vuelve a imprimirlo para comprobar que las variables pueden reasignarse.
        </p>
      </div>
    `
  },
  {
    id: "m1-leccion-3",
    title: "Lección 3. Cadenas de texto (Strings)",
    isSub: false,
    html: `
      <h1>Lección 3 — Cadenas de texto (Strings)</h1>
      <p>
        Una <strong>cadena</strong> (<em>string</em>) es una secuencia de caracteres. En Python, cualquier
        texto encerrado entre comillas simples (<code>'...'</code>) o comillas dobles (<code>"..."</code>)
        es considerado un string.
      </p>

      <h2>3.1 Cambiar mayúsculas y minúsculas con métodos</h2>
      <p>
        Un <strong>método</strong> es una acción que Python puede ejecutar sobre un dato. Los strings incluyen
        métodos muy útiles para normalizar texto:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>name.py</span><span>Solo lectura</span></div>
        <pre><code>name = "ada lovelace"
print(name.title())  # Ada Lovelace
print(name.upper())  # ADA LOVELACE
print(name.lower())  # ada lovelace</code></pre>
      </div>

      <ul>
        <li><code>title()</code> convierte la primera letra de cada palabra a mayúscula.</li>
        <li><code>upper()</code> pasa toda la cadena a mayúsculas.</li>
        <li><code>lower()</code> pasa toda la cadena a minúsculas (muy útil para comparar textos o guardar correos).</li>
      </ul>

      <h2>3.2 Combinar o concatenar cadenas</h2>
      <p>
        Puedes unir cadenas usando el operador <code>+</code>, aunque en Python moderno la forma más limpia
        y legible son las <strong>f-strings</strong> (cadenas formateadas con una <code>f</code> delante):
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>full_name.py</span><span>Solo lectura</span></div>
        <pre><code>first_name = "ada"
last_name = "lovelace"

# Con operador +
full_name_plus = first_name + " " + last_name

# Con f-string (recomendado en Python 3.6+)
full_name = f"{first_name} {last_name}"
message = f"¡Hola, {full_name.title()}!"
print(message)  # ¡Hola, Ada Lovelace!</code></pre>
      </div>

      <h2>3.3 Añadir espacios en blanco con tabulaciones y saltos de línea</h2>
      <p>
        En programación, los caracteres invisibles como tabulaciones y saltos de línea se representan con
        secuencias de escape:
      </p>
      <ul>
        <li><code>\\t</code> inserta una <strong>tabulación</strong>.</li>
        <li><code>\\n</code> inserta un <strong>salto de línea</strong>.</li>
      </ul>

      <div class="code-block">
        <div class="code-block-header"><span>whitespace.py</span><span>Solo lectura</span></div>
        <pre><code>print("Python")
print("\\tPython")
print("Lenguajes:\\n\\tPython\\n\\tC\\n\\tJavaScript")</code></pre>
      </div>

      <h2>3.4 Eliminar espacios en blanco</h2>
      <p>
        Los espacios sobrantes al inicio o al final de un texto suelen causar problemas al comparar datos
        (por ejemplo, <code>"python "</code> no es igual a <code>"python"</code>). Python ofrece tres métodos
        para limpiarlos:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>strip_demo.py</span><span>Solo lectura</span></div>
        <pre><code>favorite_language = "  python  "
print(favorite_language.rstrip())  # "  python" (quita derecha)
print(favorite_language.lstrip())  # "python  " (quita izquierda)
print(favorite_language.strip())   # "python"   (quita ambos lados)</code></pre>
      </div>

      <h2>3.5 Evitar errores de sintaxis con cadenas</h2>
      <p>
        Un error clásico ocurre cuando usas comillas simples para delimitar una cadena y dentro aparece un
        apóstrofo. Python interpreta el apóstrofo como el cierre de la cadena y lanza un <code>SyntaxError</code>.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>apostrophe.py</span><span>Solo lectura</span></div>
        <pre><code># ❌ Error: el apóstrofo cierra la cadena antes de tiempo
# message = 'One of Python's strengths is its diverse community.'

# ✅ Correcto: usar comillas dobles por fuera
message = "One of Python's strengths is its diverse community."
print(message)</code></pre>
      </div>

      <p>
        También recuerda revisar siempre que cada comilla de apertura tenga su comilla de cierre del mismo tipo.
      </p>

      <h2>3.6 Imprimir en Python 2 (nota histórica)</h2>
      <div class="callout">
        <div class="callout-title">Nota histórica: Python 2 vs. Python 3</div>
        <p>
          En Python 2 (versión retirada oficialmente en 2020), <code>print</code> era una sentencia y se
          escribía sin paréntesis: <code>print "Hello Python 2.7 world!"</code>. Hoy en día todo proyecto nuevo
          usa <strong>Python 3</strong>, donde <code>print()</code> es una función y los paréntesis son obligatorios.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-3: Mensaje personal</div>
        <p>
          Guarda el nombre de una persona en una variable e imprime un mensaje personalizado para ella,
          por ejemplo: <em>"Hola Eric, ¿te gustaría aprender algo de Python hoy?"</em>.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-4: Mayúsculas y minúsculas en nombres</div>
        <p>
          Guarda el nombre de una persona en una variable y luego muéstralo en minúsculas, en mayúsculas
          y en formato título usando <code>lower()</code>, <code>upper()</code> y <code>title()</code>.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-5: Cita famosa</div>
        <p>
          Encuentra una cita de una persona que admires e imprímela junto a su autor, asegurándote de
          incluir las comillas alrededor de la cita en la salida.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-6: Cita famosa 2</div>
        <p>
          Repite el ejercicio anterior, pero esta vez guarda el nombre de la persona en <code>famous_person</code>,
          construye el mensaje completo en <code>message</code> usando una f-string y luego imprímelo.
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-7: Eliminar espacios en nombres</div>
        <p>
          Guarda un nombre incluyendo espacios, tabulaciones (<code>\\t</code>) y saltos de línea (<code>\\n</code>)
          al inicio y al final. Imprímelo tal cual y luego muestra el resultado tras aplicar <code>lstrip()</code>,
          <code>rstrip()</code> y <code>strip()</code>.
        </p>
      </div>
    `
  }
];
