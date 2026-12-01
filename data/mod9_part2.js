/**
 * Módulo 9 (Parte 2): Archivos y Excepciones — Lecciones 3 y 4, Resumen y Proyecto Integrador 3 (Migrado a plantilla v2).
 */
window.MOD9_PART2 = [
  {
    id: "m9-leccion-3",
    title: "Lección 3. Excepciones",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-2">Escribir archivos (M9-L2)</a> y <a href="#m4-leccion-1">Condicionales (M4-L1)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Controlar errores en ejecución separando las cuatro cláusulas <code>try</code>, <code>except</code>, <code>else</code> y <code>finally</code>.</li>
            <li>Capturar excepciones concretas (<code>ValueError</code>, <code>ZeroDivisionError</code>, <code>FileNotFoundError</code>) evitando el <code>except:</code> desnudo.</li>
            <li>Decidir cuándo informar un archivo faltante y cuándo omitirlo silenciosamente con <code>pass</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 9 · Lección 3: Excepciones</h1>

      <p>Imagina una caja rápida en un café de Montevideo donde el personal divide la cuenta entre los comensales: tarde o temprano alguien escribirá <code>0</code> personas o tecleará <code>"dos"</code> en lugar de <code>2</code>. Sin manejo de excepciones, el programa se detiene de golpe mostrando un <em><span lang="en">traceback</span></em> técnico incomprensible y pierde el trabajo de la sesión. Python representa estos imprevistos como objetos llamados <strong>excepciones</strong> que puedes interceptar y resolver limpiamente sin que el programa colapse.</p>

      <h2>1. Flujo completo de <code>try / except / else / finally</code></h2>
      <p>Un bloque defensivo bien escrito mantiene el bloque <code>try</code> lo más pequeño posible: solo las líneas que realmente pueden fallar. Si ocurre el error previsto, Python salta al bloque <code>except TipoDeError:</code>. Si <strong>no</strong> ocurrió ningún error en <code>try</code>, se ejecuta el bloque <code>else:</code> (ideal para continuar usando las variables que sí se calcularon bien). Por último, <code>finally:</code> se ejecuta <em>siempre</em>, haya habido error o no, para tareas de limpieza.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ejecutaremos la calculadora de división con las entradas simuladas <code>10</code> y <code>2</code>, luego <code>10</code> y <code>0</code>, y por último <code>q</code> para salir. ¿Qué mensaje imprimirá en el segundo intento y por qué el programa no se detiene?</p>
      </details>

      <div class="code-playground" data-filename="division_segura.py" data-inputs="10|2|10|0|q">
        <textarea class="code-editor" spellcheck="false">print("Escribe 'q' para salir.")
while True:
    primero = input("Numerador: ")
    if primero == "q":
        break
    segundo = input("Denominador: ")
    if segundo == "q":
        break
    try:
        resultado = int(primero) / int(segundo)
    except ZeroDivisionError:
        print("No se puede dividir entre cero.")
    except ValueError:
        print("Ingresa solo números enteros.")
    else:
        print(f"Resultado: {resultado}")</textarea>
      </div>

      <p>¿Por qué separar <code>try</code> y <code>else</code> en vez de meter todo dentro de <code>try</code>? Porque cuanto más corto es el bloque <code>try</code>, más seguro estás de qué línea exacta provocó la excepción que capturas. Si pusieras veinte líneas dentro de <code>try</code> con un <code>except ValueError:</code>, podrías atrapar por accidente un error de una función completamente distinta que ocurrió diez líneas después. La disciplina profesional consiste en poner en <code>try</code> únicamente la operación riesgosa (como convertir texto con <code>int()</code> o abrir un archivo), atender el fallo en <code>except</code>, continuar el flujo exitoso en <code>else</code> y liberar recursos compartidos en <code>finally</code>.</p>
      <p>Además, puedes inspeccionar el mensaje exacto del error usando la cláusula <code>as</code>, por ejemplo <code>except ValueError as err:</code>, lo cual resulta muy útil para registrar detalles claros en un archivo de bitácora sin exponer un <span lang="en">traceback</span> crudo al usuario final.</p>

      <h3>Diagrama interactivo del flujo <code>try / except / else / finally</code></h3>
      <div id="m9-try-flow" class="viz-card"></div>

      <h2>2. Excepciones específicas frente al peligro de <code>except:</code> desnudo</h2>
      <p>Escribir un <code>except:</code> sin indicar el tipo de excepción parece cómodo, pero es una de las peores prácticas en Python: atrapa silenciosamente errores de escritura como <code>NameError</code>, fallos de tipo o incluso la interrupción manual del usuario, haciendo casi imposible depurar el programa. Nombra siempre la excepción exacta (o una tupla como <code>except (ValueError, ZeroDivisionError):</code>).</p>

      <table>
        <thead>
          <tr><th scope="col">Excepción</th><th scope="col">Cuándo ocurre</th><th scope="col">Ejemplo mínimo</th></tr>
        </thead>
        <tbody>
          <tr><td><code>ZeroDivisionError</code></td><td>Dividir o módulo entre cero.</td><td><code>5 / 0</code></td></tr>
          <tr><td><code>FileNotFoundError</code></td><td>Abrir un archivo que no existe en lectura.</td><td><code>open("no_esta.txt")</code></td></tr>
          <tr><td><code>ValueError</code></td><td>Tipo correcto pero valor inválido.</td><td><code>int("hola")</code></td></tr>
          <tr><td><code>TypeError</code></td><td>Operación entre tipos incompatibles.</td><td><code>"edad: " + 20</code></td></tr>
          <tr><td><code>KeyError</code></td><td>Acceder a una clave inexistente en un <code>dict</code>.</td><td><code>{"a": 1}["b"]</code></td></tr>
          <tr><td><code>IndexError</code></td><td>Índice fuera de rango en una lista o tupla.</td><td><code>[1, 2][5]</code></td></tr>
        </tbody>
      </table>

      <h3>Juego interactivo: elige la excepción correcta</h3>
      <div id="m9-catch-game" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: convertir texto no numérico con <code>int()</code> sin <code>try</code></div>
        <p>Si el usuario escribe <code>"doce"</code> donde tu código espera un número, Python 3.12 lanza <code>ValueError: invalid literal for int() with base 10: 'doce'</code>. Y si divide por cero, lanza <code>ZeroDivisionError: division by zero</code>. Envuelve la conversión y la operación aritmética en <code>try</code> capturando cada error por su nombre.</p>
      </div>

      <div class="code-playground" data-filename="error_no_capturado.py" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false">texto = "doce"
numero = int(texto)
print(numero * 2)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Envuelve <code>numero = int(texto)</code> en un bloque <code>try / except ValueError:</code> en el playground anterior (quitando el error esperado en tu mente) o cambia <code>"doce"</code> por <code>"12"</code> para comprobar que el programa fluye sin interrupción.</p>
      </div>

      <h2>3. Múltiples archivos faltantes y cuándo fallar en silencio con <code>pass</code></h2>
      <p>Al procesar un lote de archivos —por ejemplo, inventarios de varias sucursales—, que falte un archivo opcional no debería impedir leer los demás. Colocar el <code>try / except FileNotFoundError</code> <strong>dentro</strong> del bucle <code>for</code> permite saltar el archivo ausente y continuar con el resto. Cuando el usuario final no necesita ver una advertencia por cada archivo ausente, puedes escribir simplemente <code>pass</code> dentro del <code>except</code> para fallar en silencio de forma deliberada.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>El bucle recorre <code>["cats.txt", "peces.txt", "dogs.txt"]</code>. En el VFS existen <code>cats.txt</code> y <code>dogs.txt</code>, pero no <code>peces.txt</code>. ¿Se imprimirá el contenido de <code>dogs.txt</code> después de encontrar el archivo faltante?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="multiples_archivos.py">
        <textarea class="code-editor" spellcheck="false">archivos = ["cats.txt", "peces.txt", "dogs.txt"]

for nombre in archivos:
    try:
        with open(nombre, encoding="utf-8") as f:
            texto = f.read().rstrip()
    except FileNotFoundError:
        pass
    else:
        print(f"=== {nombre} ===")
        print(texto)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: poner el <code>try</code> por fuera del bucle <code>for</code></div>
        <p>Si colocas <code>try:</code> antes del <code>for</code>, apenas falle <code>peces.txt</code> el bucle entero se abortará y nunca llegarás a leer <code>dogs.txt</code>. Cuando cada iteración es independiente, el <code>try / except</code> siempre va <strong>dentro</strong> del bucle. Así una incidencia aislada en un archivo opcional se registra o se omite sin perder el trabajo del resto del lote. Esta misma técnica se aplica al consultar registros de bases de datos, leer múltiples reportes mensuales o procesar envíos de varias sucursales en paralelo sin interrumpir todo el proceso nocturno. Documentar con un comentario breve por qué se ignora un error concreto ayuda a que tu equipo entienda que el silencio fue intencional y no un descuido.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Cuándo se ejecuta el bloque <code>else:</code> en una estructura <code>try / except / else</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: quien se ejecuta siempre, ocurra error o no, es finally:."><input type="radio" name="m9l3q1" value="a" /> Siempre, ocurra o no una excepción.</label>
          <label class="quiz-option" data-feedback="¡Correcto! El bloque else: solo corre cuando el bloque try termina sin lanzar ninguna excepción."><input type="radio" name="m9l3q1" value="b" /> Únicamente si el bloque <code>try</code> finalizó sin lanzar excepciones.</label>
          <label class="quiz-option" data-feedback="Incorrecto: cuando ocurre una excepción salta al bloque except:, no al else:."><input type="radio" name="m9l3q1" value="c" /> Solo cuando se captura un error en <code>except</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M8) En Python, <code>FileNotFoundError</code> hereda de <code>OSError</code>, que a su vez hereda de <code>Exception</code>. ¿Qué concepto de POO describe esa relación?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M8: la jerarquía de excepciones de Python es un ejemplo real de herencia de clases."><input type="radio" name="m9l3q2" value="a" /> Herencia de clases (subclase y superclase).</label>
          <label class="quiz-option" data-feedback="Incorrecto: un bucle for es una estructura de control, no una relación entre clases."><input type="radio" name="m9l3q2" value="b" /> Iteración con bucle <code>for</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los módulos organizan archivos, mientras que esta relación es entre clases."><input type="radio" name="m9l3q2" value="c" /> Importación relativa.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Por qué debes evitar escribir <code>except:</code> sin especificar el tipo de error?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python permite la sintaxis, pero oculta fallos graves durante el desarrollo."><input type="radio" name="m9l3q3" value="a" /> Porque produce un <code>SyntaxError</code> en Python 3.12.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no vuelve más lento el bucle; el problema es que enmascara errores inesperados."><input type="radio" name="m9l3q3" value="b" /> Porque hace que el archivo se borre automáticamente.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Un except: desnudo oculta errores de programación como NameError o TypeError que deberían detectarse de inmediato."><input type="radio" name="m9l3q3" value="c" /> Porque oculta errores imprevistos (como errores tipográficos) y dificulta depurar.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Mantén el bloque <code>try</code> breve y coloca el código que depende de su éxito en <code>else</code>.</li>
          <li><code>finally</code> se ejecuta siempre, haya habido excepción o no.</li>
          <li>Captura siempre excepciones concretas (<code>ValueError</code>, <code>ZeroDivisionError</code>, <code>FileNotFoundError</code>), nunca <code>except:</code> desnudo.</li>
          <li>Para procesar lotes de archivos independientes, coloca el <code>try / except</code> dentro del bucle <code>for</code>.</li>
          <li>Usa <code>pass</code> en <code>except</code> únicamente cuando omitir el error en silencio sea un requisito explícito.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m9-leccion-4">Lección 4</a> guardarás estructuras completas de Python (listas y diccionarios) en archivos JSON.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-10-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-9"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-10"></div>
`
  },
  {
    id: "m9-leccion-4",
    title: "Lección 4. Almacenar datos (JSON)",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-1">Diccionarios (M5-L1)</a> y <a href="#m9-leccion-3">Excepciones (M9-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Guardar y recuperar listas y diccionarios con <code>json.dump()</code> y <code>json.load()</code>.</li>
            <li>Distinguir las funciones de archivo (<code>dump/load</code>) de las de cadena (<code>dumps/loads</code>).</li>
            <li>Implementar el patrón cargar-o-crear tolerante a <code>FileNotFoundError</code> y <code>json.JSONDecodeError</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 9 · Lección 4: Almacenar datos (JSON)</h1>

      <p>Una aplicación de biblioteca comunitaria en Bogotá quiere recordar el perfil de cada lector: su nombre, libros favoritos (una lista) y si tiene préstamos activos (un booleano). Guardar todo eso como texto plano obliga a inventar separadores y volver a analizar cada línea al leer. El formato <strong>JSON</strong> (<em>JavaScript Object Notation</em>) resuelve ese problema de raíz: conserva la estructura de diccionarios, listas, números y booleanos en un archivo ligero, legible por humanos y compatible con casi cualquier lenguaje moderno.</p>

      <h2>1. Equivalencias Python ↔ JSON y <code>dump/load</code> frente a <code>dumps/loads</code></h2>
      <p>El módulo estándar <code>json</code> ofrece cuatro funciones clave. Las que <strong>no</strong> llevan <code>s</code> al final (<code>json.dump(obj, f)</code> y <code>json.load(f)</code>) trabajan directamente con un archivo abierto. Las que llevan <code>s</code> de <em>string</em> (<code>json.dumps(obj)</code> y <code>json.loads(texto)</code>) convierten hacia y desde cadenas en memoria. Al guardar texto en español, pasar <code>ensure_ascii=False, indent=2</code> conserva tildes legibles y formatea el archivo con sangría ordenada.</p>

      <table>
        <thead>
          <tr><th scope="col">Tipo en Python</th><th scope="col">Equivalente en JSON</th><th scope="col">Ejemplo en JSON</th></tr>
        </thead>
        <tbody>
          <tr><td><code>dict</code></td><td>object</td><td><code>{"nombre": "Ana"}</code></td></tr>
          <tr><td><code>list</code> / <code>tuple</code></td><td>array</td><td><code>[1, 2, 3]</code></td></tr>
          <tr><td><code>str</code></td><td>string</td><td><code>"hola"</code> (siempre comillas dobles)</td></tr>
          <tr><td><code>int</code> / <code>float</code></td><td>number</td><td><code>42</code>, <code>3.14</code></td></tr>
          <tr><td><code>True</code> / <code>False</code></td><td>boolean</td><td><code>true</code> / <code>false</code></td></tr>
          <tr><td><code>None</code></td><td>null</td><td><code>null</code></td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Guardamos un diccionario con un booleano <code>True</code> y una tupla <code>(2025, 2026)</code> en <code>perfil.json</code>. Al recuperarlo con <code>json.load()</code>, ¿de qué tipo volverá la tupla?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="json_dump_load.py">
        <textarea class="code-editor" spellcheck="false">import json

perfil = {
    "nombre": "Valeria",
    "ciudad": "Bogotá",
    "activo": True,
    "anios": (2025, 2026),
}

with open("perfil.json", "w", encoding="utf-8") as f:
    json.dump(perfil, f, ensure_ascii=False, indent=2)

with open("perfil.json", encoding="utf-8") as f:
    cargado = json.load(f)

print("Recuperado:", cargado)
print("Tipo de anios:", type(cargado["anios"]).__name__)</textarea>
      </div>

      <p>Aunque JSON nació en el mundo de JavaScript, hoy es el idioma común para intercambiar datos entre aplicaciones móviles, servidores web y scripts en Python. A diferencia de un archivo de texto libre donde tendrías que inventar separadores como comas o barras verticales (y rezar para que ningún nombre incluya ese símbolo), JSON escapa automáticamente comillas, saltos de línea y caracteres especiales. Eso sí, conviene tener presentes sus límites: JSON no soporta conjuntos (<code>set</code>), fechas nativas (<code>datetime</code>) ni comentarios dentro del archivo; para esos casos primero transformas los datos a listas o cadenas ISO antes de guardar.</p>
      <p>Por otro lado, <code>json.dumps(obj, ensure_ascii=False, indent=2)</code> resulta ideal para imprimir en consola un diccionario anidado de manera ordenada durante la depuración, mientras que <code>json.loads(cadena)</code> te permite analizar respuestas JSON recibidas desde Internet sin necesidad de escribirlas primero en un archivo temporal.</p>

      <h3>Base de datos JSON interactiva</h3>
      <div id="m9-json-db" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: confundir <code>dump/load</code> con <code>dumps/loads</code></div>
        <p>Si pasas un archivo abierto a <code>json.loads(f)</code> en vez de <code>json.load(f)</code>, Python 3.12 lanza <code>TypeError: the JSON object must be str, bytes or bytearray, not TextIOWrapper</code>. Recuerda la regla mnemotécnica: la <strong>s</strong> final siempre significa <em>string</em>. Recuerda también que JSON convierte las claves numéricas de diccionarios a cadenas y las tuplas a listas.</p>
      </div>

      <h2>2. Error deliberado: archivo JSON corrupto (<code>json.JSONDecodeError</code>)</h2>
      <p>Un archivo JSON puede existir en el disco y aun así estar vacío o dañado (por ejemplo, si el programa se cerró a mitad de escritura o alguien editó una coma de más). Al intentar leerlo con <code>json.load()</code>, Python 3.12 lanza <code>json.decoder.JSONDecodeError</code> (que es subclase de <code>ValueError</code>). En código real conviene capturar tanto <code>FileNotFoundError</code> como <code>json.JSONDecodeError</code> para recuperarte limpiamente.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>El playground siguiente escribe un texto incompleto <code>"{roto:"</code> en <code>corrupto.json</code> y luego llama a <code>json.load(f)</code>. ¿Qué excepción exacta produce Python?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="json_corrupto.py" data-expected-error="JSONDecodeError">
        <textarea class="code-editor" spellcheck="false">import json

with open("corrupto.json", "w", encoding="utf-8") as f:
    f.write("{roto:")

with open("corrupto.json", encoding="utf-8") as f:
    datos = json.load(f)
print(datos)</textarea>
      </div>

      <h2>3. Patrón cargar-o-crear y refactorización en funciones</h2>
      <p>Uno de los patrones más útiles al trabajar con persistencia es <em>cargar si existe; si no, pedir datos y guardar</em>. Observa primero la versión directa en un solo flujo y luego cómo mejora drásticamente al refactorizarla en funciones pequeñas con una única responsabilidad (cargar usuario, pedir nuevo usuario y saludar). Separar esas piezas hace que luego sea facilísimo probarlas en el Módulo 10.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Como <code>usuario.json</code> todavía no existe en el VFS, el programa pedirá un nombre (<code>"Camila"</code>), lo guardará y confirmará el registro. ¿Qué pasaría si lo ejecutases una segunda vez con el archivo ya creado?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="recordar_usuario.py" data-inputs="Camila">
        <textarea class="code-editor" spellcheck="false">import json

archivo = "usuario.json"
try:
    with open(archivo, encoding="utf-8") as f:
        nombre = json.load(f)
except (FileNotFoundError, json.JSONDecodeError):
    nombre = input("¿Cómo te llamas? ")
    with open(archivo, "w", encoding="utf-8") as f:
        json.dump(nombre, f, ensure_ascii=False)
    print(f"Te recordaremos cuando vuelvas, {nombre}.")
else:
    print(f"¡Bienvenido de vuelta, {nombre}!")</textarea>
      </div>

      <div class="code-playground" data-vfs="true" data-filename="refactor_json.py" data-inputs="Mateo">
        <textarea class="code-editor" spellcheck="false">import json

def obtener_usuario(archivo="perfil_demo.json"):
    try:
        with open(archivo, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return None

def pedir_y_guardar(archivo="perfil_demo.json"):
    nombre = input("¿Cuál es tu nombre? ")
    with open(archivo, "w", encoding="utf-8") as f:
        json.dump(nombre, f, ensure_ascii=False)
    return nombre

def saludar_usuario():
    nombre = obtener_usuario()
    if nombre:
        print(f"¡Hola de nuevo, {nombre}!")
    else:
        nombre = pedir_y_guardar()
        print(f"Perfil guardado para {nombre}.")

saludar_usuario()</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Llama a <code>saludar_usuario()</code> una segunda vez al final de <code>refactor_json.py</code> y observa cómo la primera llamada guarda <code>"Mateo"</code> en disco y la segunda ya lo saluda directamente desde <code>perfil_demo.json</code> sin volver a ejecutar <code>input()</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: intentar serializar un objeto personalizado directamente</div>
        <p>JSON solo conoce diccionarios, listas, cadenas, números, booleanos y <code>None</code>. Si pasas directamente una instancia de una clase propia a <code>json.dump()</code>, Python 3.12 lanza <code>TypeError: Object of type ... is not JSON serializable</code>. Convierte antes el objeto a un diccionario (por ejemplo mediante un método <code>a_diccionario()</code>) antes de llamar a <code>json.dump()</code>. Al cargar de vuelta el diccionario desde el disco, puedes reconstruir tu instancia pasando esas claves al constructor de la clase. Este patrón de serialización y deserialización explícita mantiene tus archivos limpios, versionables y fáciles de inspeccionar en cualquier editor de texto plano. Cuando trabajes en equipo o publiques tus scripts, incluir siempre <code>indent=2</code> y <code>ensure_ascii=False</code> hace que las diferencias en Git sean legibles línea por línea y que los nombres latinoamericanos con tildes o eñes se lean exactamente como los escribiste sin secuencias escapadas.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Qué función del módulo <code>json</code> lee datos directamente desde un archivo abierto <code>f</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! json.load(f) (sin 's') lee y decodifica desde un objeto archivo abierto."><input type="radio" name="m9l4q1" value="a" /> <code>json.load(f)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: json.loads() (con 's') espera una cadena str, no un archivo abierto."><input type="radio" name="m9l4q1" value="b" /> <code>json.loads(f)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: json.dump() sirve para escribir en un archivo, no para leer."><input type="radio" name="m9l4q1" value="c" /> <code>json.dump(f)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M8) Si tienes una instancia <code>libro = Libro("Rayuela", 1963)</code> y quieres guardarla en JSON, ¿qué estrategia limpia usas?</p>
          <label class="quiz-option" data-feedback="Incorrecto: json.dump(libro, f) lanza TypeError porque Libro no es serializable por defecto."><input type="radio" name="m9l4q2" value="a" /> Pasar <code>libro</code> directamente a <code>json.dump(libro, f)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: guardar el número de memoria no recupera los atributos del objeto."><input type="radio" name="m9l4q2" value="b" /> Guardar <code>id(libro)</code> en el archivo.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M8: un método como a_diccionario() traduce los atributos de la instancia a tipos nativos serializables en JSON."><input type="radio" name="m9l4q2" value="c" /> Añadir un método <code>a_diccionario()</code> que devuelva sus atributos en un <code>dict</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Qué par de excepciones conviene capturar al implementar una función <code>cargar_config(ruta)</code> que lee un archivo JSON?</p>
          <label class="quiz-option" data-feedback="Incorrecto: ZeroDivisionError no ocurre al leer un archivo JSON."><input type="radio" name="m9l4q3" value="a" /> <code>(ZeroDivisionError, IndexError)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Así manejas tanto el caso en que el archivo aún no existe como el caso en que contiene JSON dañado o vacío."><input type="radio" name="m9l4q3" value="b" /> <code>(FileNotFoundError, json.JSONDecodeError)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: ImportError ocurre al importar módulos, no al decodificar un archivo JSON."><input type="radio" name="m9l4q3" value="c" /> <code>(ImportError, KeyError)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>json.dump(obj, f)</code> y <code>json.load(f)</code> trabajan con archivos; <code>dumps/loads</code> trabajan con cadenas.</li>
          <li>Usa <code>ensure_ascii=False, indent=2</code> para generar archivos JSON legibles con tildes y eñes.</li>
          <li>JSON convierte tuplas en listas y claves numéricas en cadenas, y no serializa clases propias directamente.</li>
          <li>Captura <code>(FileNotFoundError, json.JSONDecodeError)</code> para tolerar archivos ausentes o corruptos.</li>
          <li>Refactorizar lectura, escritura y lógica de saludo en funciones separadas prepara tu código para pruebas unitarias.</li>
        </ul>
        <p><strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m9-resumen">Resumen del Módulo 9</a> y construye el <a href="#m9-proyecto-3">Proyecto Integrador 3: Bitácora de Gastos</a>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-10-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-12"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-13"></div>
`
  },
  {
    id: "m9-resumen",
    title: "Resumen del Módulo 9",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 9: Archivos y Excepciones</h1>

      <h2>Mapa del módulo</h2>
      <p>En este módulo tus programas dieron un salto fundamental: dejaron de vivir únicamente en memoria volátil y aprendieron a leer, escribir, proteger y estructurar datos persistentes en disco. Además, incorporaste el manejo defensivo de excepciones para que tus aplicaciones respondan con claridad ante archivos faltantes, datos corruptos o entradas inválidas en lugar de detenerse con un error técnico:</p>
      <ul>
        <li><strong><a href="#m9-leccion-1">Lección 1 — Leer desde un archivo</a>:</strong> usaste <code>with open(..., encoding="utf-8") as f:</code> para garantizar el cierre automático, comparaste <code>.read()</code> frente a la iteración en memoria constante <code>for linea in f:</code> y construiste rutas portables con <code>pathlib.Path</code>.</li>
        <li><strong><a href="#m9-leccion-2">Lección 2 — Escribir en un archivo</a>:</strong> dominaste los modos <code>"w"</code> (sobrescribir), <code>"a"</code> (añadir) y <code>"x"</code> (creación exclusiva segura), cuidando siempre la conversión a <code>str</code> y los saltos de línea <code>
</code>.</li>
        <li><strong><a href="#m9-leccion-3">Lección 3 — Excepciones</a>:</strong> organizaste el flujo de errores con <code>try / except / else / finally</code>, evitaste el <code>except:</code> desnudo y procesaste lotes de archivos colocando el bloque defensivo dentro del bucle.</li>
        <li><strong><a href="#m9-leccion-4">Lección 4 — Almacenar datos (JSON)</a>:</strong> persististe listas y diccionarios con <code>json.dump()</code> y <code>json.load()</code>, toleraste archivos dañados con <code>json.JSONDecodeError</code> y refactorizaste la persistencia en funciones reutilizables.</li>
      </ul>

      <h2>Guía rápida de referencia</h2>
      <table>
        <thead>
          <tr><th scope="col">Tema</th><th scope="col">Sintaxis</th><th scope="col">Nota clave</th></tr>
        </thead>
        <tbody>
          <tr><td>Leer todo</td><td><code>with open("a.txt") as f: txt = f.read()</code></td><td><code>with</code> cierra el archivo; usa <code>rstrip()</code>.</td></tr>
          <tr><td>Líneas / Lista</td><td><code>for linea in f:</code> / <code>f.readlines()</code></td><td>Limpia <code>\\\\n</code> con <code>rstrip()</code>.</td></tr>
          <tr><td>Rutas</td><td><code>"carpeta/archivo.txt"</code></td><td>Usa siempre <code>/</code> (relativa o absoluta).</td></tr>
          <tr><td>Modos</td><td><code>'r'</code>, <code>'w'</code>, <code>'a'</code>, <code>'r+'</code></td><td><code>'w'</code> sobrescribe; <code>'a'</code> añade al final.</td></tr>
          <tr><td>Excepciones</td><td><code>try: ... except Error: ... else: ...</code></td><td><code>else</code> corre solo si no hubo error.</td></tr>
          <tr><td>Fallar en silencio</td><td><code>except FileNotFoundError: pass</code></td><td>Úsalo solo cuando el usuario no necesite aviso.</td></tr>
          <tr><td>Contar palabras</td><td><code>len(texto.split())</code></td><td><code>split()</code> divide por espacios en blanco.</td></tr>
          <tr><td>JSON</td><td><code>json.dump(data, f)</code> / <code>json.load(f)</code></td><td>Guarda y recupera listas o diccionarios.</td></tr>
        </tbody>
      </table>

      <h2>Errores frecuentes de Python 3.12 para recordar</h2>
      <ul>
        <li><code>FileNotFoundError</code>: el archivo no existe en la ruta relativa o absoluta indicada.</li>
        <li><code>FileExistsError</code>: intentaste crear con modo <code>"x"</code> un archivo que ya existe.</li>
        <li><code>ValueError: I/O operation on closed file.</code>: intentaste leer o escribir fuera del bloque <code>with</code>.</li>
        <li><code>TypeError: write() argument must be str</code>: pasaste un número a <code>f.write()</code> sin convertirlo a texto.</li>
        <li><code>json.decoder.JSONDecodeError</code>: el archivo JSON está vacío o tiene sintaxis inválida.</li>
      </ul>

      <h2>Siguiente paso</h2>
      <p>Pon a prueba todo lo aprendido en M0–M9 construyendo el <a href="#m9-proyecto-3">Proyecto Integrador 3: Bitácora de Gastos</a> y luego avanza al <a href="#m10-leccion-1">Módulo 10: Probar tu código</a> para verificar tus programas con pruebas unitarias automatizadas.</p>

      <h2>Insignias del Módulo 9</h2>
      <div id="m9-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m9-b1">
          <div class="mod-badge-title">📖 Lector</div>
          <div class="mod-badge-desc">Completa los ejercicios 10-1 y 10-2 o la Lección 1.</div>
        </div>
        <div class="mod-badge" data-badge-id="m9-b2">
          <div class="mod-badge-title">✍️ Escritor</div>
          <div class="mod-badge-desc">Completa los ejercicios 10-3 a 10-5 o la Lección 2.</div>
        </div>
        <div class="mod-badge" data-badge-id="m9-b3">
          <div class="mod-badge-title">🥅 Atrapa-errores</div>
          <div class="mod-badge-desc">Completa los ejercicios 10-6 a 10-10 o la Lección 3.</div>
        </div>
        <div class="mod-badge" data-badge-id="m9-b4">
          <div class="mod-badge-title">💾 Guardián de datos</div>
          <div class="mod-badge-desc">Completa los ejercicios 10-11 a 10-13 o la Lección 4.</div>
        </div>
        <div class="mod-badge" data-badge-id="m9-b5">
          <div class="mod-badge-title">🛡️ Programa a prueba de balas</div>
          <div class="mod-badge-desc">Completa los ejercicios 10-6 a 10-10 sin cargar la respuesta estándar.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet)</h2>
      <div class="demo-controls">
        <button type="button" id="m9-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m9-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 9 (10 preguntas)</h2>
      <div id="mod9-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué ventaja tiene abrir un archivo con <code>with open(...) as f:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q1" value="a" /> Traduce el archivo a JSON automáticamente.</label>
            <label class="quiz-option"><input type="radio" name="m9q1" value="b" /> Cierra el archivo automáticamente al salir del bloque, incluso si ocurre un error.</label>
            <label class="quiz-option"><input type="radio" name="m9q1" value="c" /> Evita que exista <code>FileNotFoundError</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Por qué suele usarse <code>rstrip()</code> después de <code>f.read()</code> o al imprimir líneas de un archivo?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q2" value="a" /> Para eliminar saltos de línea o espacios finales extra.</label>
            <label class="quiz-option"><input type="radio" name="m9q2" value="b" /> Para convertir el texto en una lista.</label>
            <label class="quiz-option"><input type="radio" name="m9q2" value="c" /> Para cerrar el archivo.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué barra separadora se recomienda escribir en rutas de Python para compatibilidad entre sistemas?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q3" value="a" /> <code>\\\\</code></label>
            <label class="quiz-option"><input type="radio" name="m9q3" value="b" /> <code>|</code></label>
            <label class="quiz-option"><input type="radio" name="m9q3" value="c" /> <code>/</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué ocurre si abres un archivo existente con el modo <code>'w'</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q4" value="a" /> Añade el nuevo texto al final.</label>
            <label class="quiz-option"><input type="radio" name="m9q4" value="b" /> Borra todo su contenido anterior sin avisar.</label>
            <label class="quiz-option"><input type="radio" name="m9q4" value="c" /> Lanza <code>FileExistsError</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué carácter debes incluir manualmente en <code>f.write(...)</code> para bajar de línea?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q5" value="a" /> <code>\\\\n</code></label>
            <label class="quiz-option"><input type="radio" name="m9q5" value="b" /> <code>\\\\t</code></label>
            <label class="quiz-option"><input type="radio" name="m9q5" value="c" /> Ninguno, <code>write()</code> siempre agrega un salto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Cuándo se ejecuta el bloque <code>else</code> en una estructura <code>try / except / else</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q6" value="a" /> Siempre, ocurra o no una excepción.</label>
            <label class="quiz-option"><input type="radio" name="m9q6" value="b" /> Solo cuando ocurre una excepción en <code>try</code>.</label>
            <label class="quiz-option"><input type="radio" name="m9q6" value="c" /> Únicamente si el bloque <code>try</code> se ejecutó sin lanzar excepciones.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Qué excepción lanza <code>int("hola")</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q7" value="a" /> <code>ZeroDivisionError</code></label>
            <label class="quiz-option"><input type="radio" name="m9q7" value="b" /> <code>ValueError</code></label>
            <label class="quiz-option"><input type="radio" name="m9q7" value="c" /> <code>FileNotFoundError</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Para qué se usa <code>pass</code> dentro de un bloque <code>except</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q8" value="a" /> Para fallar en silencio sin mostrar mensaje ni detener el programa.</label>
            <label class="quiz-option"><input type="radio" name="m9q8" value="b" /> Para volver a ejecutar el bloque <code>try</code>.</label>
            <label class="quiz-option"><input type="radio" name="m9q8" value="c" /> Para cerrar todos los archivos abiertos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué función del módulo <code>json</code> lee datos desde un archivo abierto y los devuelve como objeto Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q9" value="a" /> <code>json.dump()</code></label>
            <label class="quiz-option"><input type="radio" name="m9q9" value="b" /> <code>json.write()</code></label>
            <label class="quiz-option"><input type="radio" name="m9q9" value="c" /> <code>json.load()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Cuál es el objetivo principal de la refactorización vista en la Lección 4?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m9q10" value="a" /> Meter todo el código en una sola función larga.</label>
            <label class="quiz-option"><input type="radio" name="m9q10" value="b" /> Dividir el código en funciones pequeñas con una única responsabilidad.</label>
            <label class="quiz-option"><input type="radio" name="m9q10" value="c" /> Eliminar los bloques <code>try-except</code>.</label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
`
  },
  {
    id: "m9-proyecto-3",
    title: "Proyecto Integrador 3: Bitácora de Gastos",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-3">Funciones (M7)</a>, <a href="#m8-leccion-2">Clases (M8)</a> y <a href="#m9-leccion-4">Archivos, Excepciones y JSON (M9)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar las 3 etapas podrás:</strong>
          <ul>
            <li>Persistir y recuperar listas de gastos en JSON protegiéndote ante archivos faltantes o corruptos.</li>
            <li>Diseñar una clase <code>BitacoraViaje</code> que colabore con funciones de persistencia y valide montos.</li>
            <li>Exportar un reporte ordenado en texto plano tolerando registros malformados sin detener el programa.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 9 · Proyecto Integrador 3: Bitácora de Gastos</h1>

      <p>Un grupo de estudiantes recorre la Patagonia entre Valdivia, Bariloche y Puerto Natales y necesita una <strong>bitácora persistente de gastos compartidos</strong>. A diferencia de los proyectos anteriores, los datos deben guardarse en un archivo JSON real, sobrevivir entre sesiones, resistir archivos dañados o inexistentes y generar un reporte final en texto plano para rendir cuentas. Construirás el sistema en tres etapas progresivas integrando funciones (M7), clases (M8) y archivos, excepciones y JSON (M9), sin ningún concepto nuevo.</p>

      <h2>1. Etapa 1 (Guiada): Persistencia segura en JSON</h2>
      <p>Toda aplicación con datos duraderos necesita primero una capa pequeña y confiable de lectura y escritura. Si el archivo <code>gastos_viaje.json</code> aún no existe (primer día del viaje) o quedó corrupto por un corte de energía, la función <code>cargar_gastos(ruta)</code> no debe lanzar una excepción sin controlar: debe devolver una lista vacía <code>[]</code>. Por su parte, <code>guardar_gastos(ruta, gastos)</code> serializa la lista con <code>ensure_ascii=False</code> e indentación limpia.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En este playground demostrativo guardamos un gasto en <code>demo_p3.json</code> y luego probamos leer un archivo inexistente <code>vacio.json</code>. ¿Qué devolverá la lectura del archivo inexistente?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="p3_capa_json.py">
        <textarea class="code-editor" spellcheck="false">import json

def guardar_demo(ruta, datos):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(datos, f, ensure_ascii=False, indent=2)

def cargar_demo(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

guardar_demo("demo_p3.json", [{"categoria": "transporte", "monto": 18000}])
print("Guardado:", cargar_demo("demo_p3.json"))
print("Inexistente:", cargar_demo("vacio.json"))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: capturar solo <code>FileNotFoundError</code> y olvidar <code>JSONDecodeError</code></div>
        <p>Si el archivo existe pero está vacío (0 bytes), <code>open()</code> no falla y <code>json.load()</code> lanza <code>json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)</code>. Captura siempre ambas excepciones en una tupla.</p>
      </div>

      <p>Fíjate en la arquitectura colaborativa que estamos construyendo: en lugar de escribir un único script monolítico de cien líneas donde la lectura de disco, las validaciones y el formato de texto aparecen mezclados, separamos el proyecto en <strong>tres responsabilidades independientes</strong>. Esta capa de persistencia en la Etapa 1 será reutilizada tal cual tanto por la clase de negocio de la Etapa 2 como por el exportador de reportes de la Etapa 3. Si el día de mañana decides cambiar la ruta del archivo o añadir copias de respaldo, solo modificas estas dos funciones sin romper el resto del sistema.</p>

      <div class="exercise-mount" data-exercise-id="ej-m9-p3-1"></div>

      <h2>2. Etapa 2 (Aplicada): Clase <code>BitacoraViaje</code> que colabora con persistencia</h2>
      <p>Con las funciones de persistencia listas, encapsulamos las reglas del viaje en la clase <code>BitacoraViaje(ruta)</code>. Al instanciarse, carga automáticamente los registros previos llamando a <code>cargar_gastos(self.ruta)</code>. Su método <code>registrar(categoria, monto, descripcion)</code> rechaza montos menores o iguales a cero devolviendo <code>False</code>; cuando el monto es válido, añade el diccionario, persiste la lista en disco con <code>guardar_gastos()</code> y devuelve <code>True</code>. Finalmente, <code>total_por_categoria()</code> recorre los gastos y devuelve un diccionario con el acumulado de cada categoría.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si creamos una segunda instancia apuntando a la misma ruta JSON, ¿por qué conserva los gastos que registró la primera instancia?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="p3_flujo_clase.py">
        <textarea class="code-editor" spellcheck="false">gastos = [
    {"categoria": "transporte", "monto": 15000, "descripcion": "Bus a Bariloche"},
    {"categoria": "comida", "monto": 8500, "descripcion": "Almuerzo"},
    {"categoria": "transporte", "monto": 5000, "descripcion": "Ferry"},
]
totales = {}
for g in gastos:
    cat = g["categoria"]
    totales[cat] = totales.get(cat, 0) + g["monto"]
print("Totales:", totales)</textarea>
      </div>

      <p>Observa cómo se conectan los módulos que ya dominas: <code>BitacoraViaje</code> aplica encapsulamiento de estado del Módulo 8 (guardando <code>self.ruta</code> y <code>self.gastos</code>), invoca tus funciones del Módulo 7 (<code>cargar_gastos</code> y <code>guardar_gastos</code>) y utiliza diccionarios del Módulo 5 para agrupar los subtotales por categoría. Validar que <code>monto &gt; 0</code> antes de guardar evita contaminar el archivo JSON con registros negativos o en cero que distorsionarían la rendición de cuentas del grupo.</p>

      <div class="exercise-mount" data-exercise-id="ej-m9-p3-2"></div>

      <h2>3. Etapa 3 (Reto): Exportador resiliente a texto plano</h2>
      <p>En el cierre del viaje necesitas entregar un archivo <code>resumen.txt</code> con el formato <code>categoria: $subtotal</code> ordenado alfabéticamente por categoría y una última línea <code>TOTAL: $gran_total</code>. Como distintos compañeros pudieron editar el JSON a mano, algún registro podría llegar sin la clave <code>"monto"</code> o con texto en vez de un número positivo. Tu función <code>exportar_resumen(ruta_json, ruta_txt)</code> debe validar cada entrada dentro de un bloque <code>try / except</code>, omitir los registros corruptos sin detener el lote, escribir el archivo de texto y devolver la cantidad de registros válidos procesados.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si el archivo de entrada tiene 3 registros y 1 de ellos trae <code>"monto": "mil"</code>, ¿cuántos registros válidos debería contar y sumar el exportador?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="p3_formato_reporte.py">
        <textarea class="code-editor" spellcheck="false">totales = {"transporte": 20000, "comida": 8500}
lineas = []
for cat in sorted(totales):
    lineas.append(f"{cat}: \${totales[cat]}\\n")
lineas.append(f"TOTAL: \${sum(totales.values())}\\n")

with open("resumen_demo.txt", "w", encoding="utf-8") as f:
    f.writelines(lineas)

with open("resumen_demo.txt", encoding="utf-8") as f:
    print(f.read().rstrip())</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: dejar que un registro dañado aborte todo el reporte</div>
        <p>Recuerda la regla de la Lección 3: coloca el <code>try / except (KeyError, TypeError, ValueError)</code> <strong>dentro</strong> del bucle <code>for</code> que inspecciona cada gasto, así un único elemento malformado se descarta sin perder los demás. Antes de dar por terminada cada etapa, ejecuta los casos de prueba pensando en entradas límite: archivos inexistentes, listas vacías, montos negativos y diccionarios sin claves obligatorias. Ese hábito de probar bordes es exactamente el puente que te llevará al Módulo 10. Cuando completes las tres etapas, tendrás una aplicación completa con persistencia en disco, validación de negocio y tolerancia real a fallos, lista para protegerla con pruebas unitarias automatizadas en el siguiente módulo.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-m9-p3-3"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué conviene separar <code>cargar_gastos</code> y <code>guardar_gastos</code> de la clase <code>BitacoraViaje</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: las funciones colaboran con la clase; no sustituyen los métodos de negocio."><input type="radio" name="m9p3q1" value="a" /> Porque las clases no pueden abrir archivos en Python.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Separar persistencia y lógica facilita reutilizar cargar_gastos en exportar_resumen y probar cada pieza por separado."><input type="radio" name="m9p3q1" value="b" /> Porque permite reutilizar la lectura/escritura segura en otras funciones como <code>exportar_resumen</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: json.dump funciona igual dentro de funciones o métodos."><input type="radio" name="m9p3q1" value="c" /> Porque <code>json.dump</code> solo funciona fuera de clases.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M8) Al crear una segunda instancia <code>b2 = BitacoraViaje(ruta)</code>, ¿qué método especial ejecuta automáticamente la carga inicial desde el archivo?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M8: __init__(self, ruta) inicializa el estado de cada instancia nueva leyendo el archivo JSON."><input type="radio" name="m9p3q2" value="a" /> <code>__init__(self, ruta)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __str__ solo devuelve una representación en texto de la instancia."><input type="radio" name="m9p3q2" value="b" /> <code>__str__(self)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __len__ solo devuelve la cantidad de elementos cuando se llama a len()."><input type="radio" name="m9p3q2" value="c" /> <code>__len__(self)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. En <code>exportar_resumen</code>, ¿por qué ordenamos las claves con <code>sorted(totales)</code> antes de escribir <code>resumen.txt</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un diccionario ya mantiene orden de inserción, pero ese orden depende de qué gasto se registró primero."><input type="radio" name="m9p3q3" value="a" /> Porque los diccionarios lanzan error si se iteran sin <code>sorted()</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: sorted() no convierte montos a texto."><input type="radio" name="m9p3q3" value="b" /> Porque <code>writelines()</code> exige listas ordenadas.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Ordenar alfabéticamente garantiza un reporte determinista y fácil de comparar sin importar el orden de carga."><input type="radio" name="m9p3q3" value="c" /> Para producir un reporte alfabético predecible y reproducible.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Checklist de autoevaluación (5 ítems)</h3>
        <ul>
          <li>Todas las lecturas y escrituras usan <code>with open(..., encoding="utf-8")</code> sin <code>.close()</code> manual.</li>
          <li>Solo capturas excepciones específicas (<code>FileNotFoundError</code>, <code>json.JSONDecodeError</code>, <code>KeyError</code>, <code>TypeError</code>, <code>ValueError</code>).</li>
          <li><code>cargar_gastos</code>, <code>guardar_gastos</code>, <code>BitacoraViaje</code> y <code>exportar_resumen</code> colaboran con responsabilidades claras.</li>
          <li>Crear una segunda instancia de <code>BitacoraViaje</code> sobre la misma ruta recupera los datos guardados.</li>
          <li>Un archivo faltante, JSON corrupto o registro incompleto nunca rompe el programa con un <span lang="en">traceback</span>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> ahora que escribes sistemas con varias funciones y persistencia real, en el <a href="#m10-leccion-1">Módulo 10: Probar tu código</a> aprenderás a blindarlos con pruebas unitarias automatizadas en <code>unittest</code>.</p>
      </div>
`
  },
];
