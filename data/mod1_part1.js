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
        <code>print()</code>, que envía texto a la terminal. Pulsa <strong>▶ Ejecutar</strong> para correrlo
        directamente en tu navegador:
      </p>

      <div class="code-playground" data-filename="hello_world.py">
        <textarea class="code-editor" spellcheck="false">print("Hello Python world!")</textarea>
      </div>

      <p>En una terminal local, al ejecutar <code>python hello_world.py</code> verás exactamente la misma salida:</p>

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

      <div class="code-playground" data-filename="hello_world.py">
        <textarea class="code-editor" spellcheck="false">message = "Hello Python world!"
print(message)

message = "Hello Python Crash Course world!"
print(message)</textarea>
      </div>

      <p>
        En este ejemplo, Python asocia primero la cadena <code>"Hello Python world!"</code> a <code>message</code>
        y luego reasigna la misma etiqueta a un nuevo texto.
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

      <h2>2.2 Tipado dinámico, asignación múltiple y constantes</h2>
      <p>
        Python tiene <strong>tipado dinámico</strong>: no necesitas declarar el tipo de una variable antes de
        usarla, y puedes inspeccionar su tipo en cualquier momento con <code>type()</code>. Al mismo tiempo es de
        <strong>tipado fuerte</strong>: no mezcla tipos incompatibles sin una conversión explícita.
      </p>
      <p>
        También permite <strong>asignación múltiple</strong> en una sola línea (<code>x, y = 1, 2</code>) y
        representa <strong>constantes</strong> escribiendo el nombre en <code>MAYÚSCULAS</code> por convención
        para indicar que su valor no debería cambiar.
      </p>

      <div class="code-playground" data-filename="tipos_y_constantes.py">
        <textarea class="code-editor" spellcheck="false"># Tipado dinámico con type()
dato = "Python"
print(dato, type(dato))

dato = 3.12
print(dato, type(dato))

# Asignación múltiple
x, y, z = 10, 20, 30
print(f"x={x}, y={y}, z={z}")

# Constante por convención
MAX_CONNECTIONS = 5000
print("Máximo de conexiones:", MAX_CONNECTIONS)</textarea>
      </div>

      <h2>2.3 Evitar errores de nombre (<code>NameError</code>)</h2>
      <p>
        Uno de los errores más frecuentes al empezar es escribir mal el nombre de una variable o intentar
        usarla antes de definirla. Ejecuta este bloque para ver el error en vivo:
      </p>

      <div class="code-playground" data-filename="error_nombre.py">
        <textarea class="code-editor" spellcheck="false">message = "Hello Python Crash Course reader!"
print(mesage)</textarea>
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
        <div class="code-playground" data-filename="ejercicio_2_1.py">
          <textarea class="code-editor" spellcheck="false">message = "Escribe tu mensaje aquí"
print(message)</textarea>
        </div>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-2: Mensajes simples</div>
        <p>
          Asigna un mensaje a una variable y muéstralo. Después, cambia el valor de esa misma variable
          por un mensaje nuevo y vuelve a imprimirlo para comprobar que las variables pueden reasignarse.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_2.py">
          <textarea class="code-editor" spellcheck="false">message = "Primer mensaje"
print(message)

# Reasigna la variable debajo y vuelve a imprimirla
</textarea>
        </div>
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

      <div class="code-playground" data-filename="name.py">
        <textarea class="code-editor" spellcheck="false">name = "ada lovelace"
print(name.title())
print(name.upper())
print(name.lower())</textarea>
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

      <div class="code-playground" data-filename="full_name.py">
        <textarea class="code-editor" spellcheck="false">first_name = "ada"
last_name = "lovelace"

# Con operador +
full_name_plus = first_name + " " + last_name
print(full_name_plus)

# Con f-string (recomendado)
full_name = f"{first_name} {last_name}"
message = f"¡Hola, {full_name.title()}!"
print(message)</textarea>
      </div>

      <h2>3.3 Añadir espacios en blanco con tabulaciones y saltos de línea</h2>
      <p>
        En programación, los caracteres invisibles como tabulaciones y saltos de línea se representan con
        secuencias de escape: <code>\\t</code> inserta una tabulación y <code>\\n</code> un salto de línea.
      </p>

      <div class="code-playground" data-filename="whitespace.py">
        <textarea class="code-editor" spellcheck="false">print("Python")
print("\\tPython")
print("Lenguajes:\\n\\tPython\\n\\tC\\n\\tJavaScript")</textarea>
      </div>

      <h2>3.4 Limpiar y reemplazar texto (<code>strip</code>, <code>removeprefix</code>, <code>replace</code>)</h2>
      <p>
        Los espacios sobrantes al inicio o al final suelen causar errores al comparar datos. Además de
        <code>rstrip()</code>, <code>lstrip()</code> y <code>strip()</code>, Python 3.9+ incluye
        <code>removeprefix()</code> y <code>removesuffix()</code> para quitar prefijos o sufijos exactos, y
        <code>replace()</code> para sustituir fragmentos:
      </p>

      <div class="code-playground" data-filename="limpiar_strings.py">
        <textarea class="code-editor" spellcheck="false">favorite_language = "  python  "
print(repr(favorite_language.rstrip()))
print(repr(favorite_language.lstrip()))
print(repr(favorite_language.strip()))

url = "https://python.org"
print(url.removeprefix("https://"))

archivo = "reporte_final.pdf"
print(archivo.removesuffix(".pdf"))

saludo = "Hola mundo"
print(saludo.replace("mundo", "Python"))</textarea>
      </div>

      <h2>3.5 Longitud, indexación, slicing, inmutabilidad y cadenas multilínea</h2>
      <p>
        Cada carácter de un string ocupa una posición (índice) empezando desde <code>0</code>. Con
        <code>len()</code> obtienes la longitud total, con <code>s[i]</code> accedes a un carácter
        (los índices negativos cuentan desde el final) y con <code>s[inicio:fin]</code> extraes una
        subcadena (<em>slicing</em>).
      </p>
      <p>
        Los strings son <strong>inmutables</strong>: no puedes modificar un carácter individual en su sitio
        (<code>s[0] = "A"</code> lanza <code>TypeError</code>); en su lugar creas una cadena nueva. Para textos
        largos de varias líneas puedes usar comillas triples <code>"""..."""</code>.
      </p>

      <div class="code-playground" data-filename="slicing_y_multilinea.py">
        <textarea class="code-editor" spellcheck="false">s = "Python"
print("Longitud:", len(s))
print("Primer carácter:", s[0])
print("Último carácter:", s[-1])
print("Primeras 4 letras:", s[0:4])

poema = """Línea uno
Línea dos
Línea tres"""
print(poema)</textarea>
      </div>

      <h2>3.6 Evitar errores de sintaxis con cadenas</h2>
      <p>
        Un error clásico ocurre cuando usas comillas simples para delimitar una cadena y dentro aparece un
        apóstrofo. Python interpreta el apóstrofo como el cierre de la cadena y lanza un <code>SyntaxError</code>.
      </p>

      <div class="code-playground" data-filename="apostrophe.py">
        <textarea class="code-editor" spellcheck="false"># ✅ Correcto: usar comillas dobles por fuera si hay apóstrofo dentro
message = "One of Python's strengths is its diverse community."
print(message)</textarea>
      </div>

      <h2>3.7 Imprimir en Python 2 (nota histórica)</h2>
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
          Guarda el nombre de una persona en una variable e imprime un mensaje personalizado para ella.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_3.py">
          <textarea class="code-editor" spellcheck="false">nombre = "Eric"
print(f"Hola {nombre}, ¿te gustaría aprender algo de Python hoy?")</textarea>
        </div>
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
          Repite el ejercicio anterior guardando el autor en <code>famous_person</code> y el mensaje en
          <code>message</code> usando una f-string.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_6.py">
          <textarea class="code-editor" spellcheck="false">famous_person = "Albert Einstein"
quote = "A person who never made a mistake never tried anything new."
message = f'{famous_person} once said, "{quote}"'
print(message)</textarea>
        </div>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-7: Eliminar espacios en nombres</div>
        <p>
          Guarda un nombre incluyendo espacios, tabulaciones (<code>\\t</code>) y saltos de línea (<code>\\n</code>)
          al inicio y al final, y muestra el resultado tras aplicar <code>lstrip()</code>,
          <code>rstrip()</code> y <code>strip()</code>.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_7.py">
          <textarea class="code-editor" spellcheck="false">nombre = "\\t\\n  Ada Lovelace  \\n\\t"
print("Original:", repr(nombre))
print("lstrip:", repr(nombre.lstrip()))
print("rstrip:", repr(nombre.rstrip()))
print("strip:", repr(nombre.strip()))</textarea>
        </div>
      </div>
    `
  }
];
