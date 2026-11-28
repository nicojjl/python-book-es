/**
 * Módulo 9 (Parte 2): Archivos y Excepciones — Lecciones 3 y 4 y Resumen.
 */
window.MOD9_PART2 = [
  {
    id: "m9-leccion-3",
    title: "Lección 3. Excepciones",
    isSub: true,
    html: `
      <h1>Módulo 9 · Lección 3: Excepciones</h1>
      <p>
        Cada vez que ocurre un error durante la ejecución, Python crea un objeto especial llamado <strong>excepción</strong>.
        Si no la manejas, el programa se detiene y muestra un <em>traceback</em> (como <code>ZeroDivisionError</code> al dividir <code>5 / 0</code>).
        Si la manejas con <code>try-except</code>, tu programa sigue funcionando de forma controlada.
      </p>

      <h3>3.1 a 3.4 <code>try</code>, <code>except</code> y <code>else</code></h3>
      <p>
        El bloque <code>try</code> intenta ejecutar código que podría fallar. Si ocurre esa excepción, Python salta al <code>except</code>; si todo sale bien, ignora el <code>except</code> y ejecuta el bloque <code>else</code>.
        (Como curiosidad avanzada, existe también <code>finally</code>, que se ejecuta siempre haya o no error).
      </p>

      <div id="m9-try-flow" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="division_segura.py" spellcheck="false">print("Escribe dos números para dividir (o 'q' para salir).")

while True:
    primero = input("Primer número: ")
    if primero == "q":
        break
    segundo = input("Segundo número: ")
    if segundo == "q":
        break
    try:
        resultado = int(primero) / int(segundo)
    except ZeroDivisionError:
        print("¡No puedes dividir entre cero!")
    except ValueError:
        print("Por favor ingresa solo números enteros.")
    else:
        print(f"Resultado: {resultado}")</textarea>
      </div>

      <h3>3.5 a 3.7 <code>FileNotFoundError</code> y analizar texto en varios archivos</h3>
      <p>
        Con <code>split()</code> puedes separar un texto en una lista de palabras y contarlas con <code>len()</code>.
        Si envuelves la lectura en una función <code>contar_palabras(nombre_archivo)</code> con <code>try-except FileNotFoundError</code>, un archivo inexistente no detendrá el análisis de los demás:
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="analizar_libros.py" spellcheck="false">def contar_palabras(nombre_archivo):
    try:
        with open(nombre_archivo, encoding="utf-8") as f:
            contenido = f.read()
    except FileNotFoundError:
        print(f"Lo siento, el archivo {nombre_archivo} no existe.")
    else:
        palabras = contenido.split()
        print(f"{nombre_archivo} tiene aproximadamente {len(palabras)} palabras.")


for archivo in ["alicia.txt", "no_existe.txt", "learning_python.txt"]:
    contar_palabras(archivo)</textarea>
      </div>

      <h3>3.8 Fallar en silencio (<code>pass</code>) y 3.9 ¿Qué errores informar?</h3>
      <p>
        Si pones <code>pass</code> dentro de <code>except</code>, Python ignora el error sin mostrar nada.
        Hazte siempre esta pregunta: <strong>¿el usuario necesita saber que ocurrió el error?</strong>
        Informa cuando el usuario espera un resultado de ese archivo o entrada; falla en silencio (o registra en un <em>log</em>) solo cuando la ausencia de un recurso opcional no afecta al resultado.
      </p>

      <h3>Excepciones comunes en Python</h3>
      <table>
        <thead>
          <tr><th>Excepción</th><th>Cuándo ocurre</th><th>Ejemplo mínimo</th></tr>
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

      <h3>Juego: Atrapa la excepción</h3>
      <div id="m9-catch-game" class="viz-card"></div>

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
    html: `
      <h1>Módulo 9 · Lección 4: Almacenar datos (JSON)</h1>
      <p>
        <strong>JSON</strong> (<em>JavaScript Object Notation</em>) es un formato estándar de texto para guardar e intercambiar datos en todo el mundo.
        Se parece muchísimo a las listas y diccionarios de Python, y el módulo <code>json</code> viene incluido en la biblioteca estándar.
      </p>

      <h2>4.1 Usar <code>json.dump()</code> vs. <code>json.dumps()</code></h2>
      <p>
        Usa <code>json.dump(datos, archivo)</code> para escribir directamente en un <strong>archivo abierto</strong>, y <code>json.load(archivo)</code> para leerlo.
        Si en cambio necesitas convertir los datos a una <strong>cadena de texto</strong> en memoria (por ejemplo para enviar por red o imprimir formateado), usa <code>json.dumps(datos)</code> y <code>json.loads(texto)</code> (la <code>s</code> final significa <em>string</em>).
      </p>

      <div class="note-box">
        <strong>Persistencia en el navegador:</strong> en este libro, el sistema de archivos virtual se guarda automáticamente en <code>localStorage</code> del navegador para que tus archivos <code>.json</code> sobrevivan entre ejecuciones e incluso si recargas la página. Puedes usar el botón <em>Reiniciar archivos</em> del panel cuando quieras volver al estado inicial.
      </div>

      <h3>4.2 Guardar y leer datos del usuario</h3>
      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="recordar_usuario.py" spellcheck="false">import json

archivo = "usuario_sesion.json"
try:
    with open(archivo) as f:
        nombre = json.load(f)
except FileNotFoundError:
    nombre = input("¿Cómo te llamas? ")
    with open(archivo, "w") as f:
        json.dump(nombre, f)
    print(f"¡Te recordaré cuando vuelvas, {nombre}!")
else:
    print(f"¡Bienvenido de nuevo, {nombre}!")</textarea>
      </div>

      <h3>4.3 Refactorización: antes y después</h3>
      <p>
        Cuando un programa crece, conviene dividirlo en funciones pequeñas con una única responsabilidad:
      </p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:12px 0;">
        <div style="border:1px solid var(--border);padding:10px;border-radius:6px;background:var(--code-card-bg);">
          <strong>Antes (todo mezclado)</strong>
          <pre style="margin:6px 0 0;font-size:0.85em;overflow-x:auto;"><code>def saludar_usuario():
    try:
        with open("usuario.json") as f:
            u = json.load(f)
    except FileNotFoundError:
        u = input("Nombre: ")
        with open("usuario.json", "w") as f:
            json.dump(u, f)
        print(f"Te recordaré, {u}")
    else:
        print(f"Hola de nuevo, {u}")</code></pre>
        </div>
        <div style="border:1px solid var(--viz-pos);padding:10px;border-radius:6px;background:var(--code-card-bg);">
          <strong>Después (refactorizado en 3 funciones)</strong>
          <pre style="margin:6px 0 0;font-size:0.85em;overflow-x:auto;"><code>def obtener_nombre_guardado(): ...
def obtener_nombre_nuevo(): ...
def saludar_usuario():
    u = obtener_nombre_guardado()
    if u:
        print(f"Hola de nuevo, {u}")
    else:
        u = obtener_nombre_nuevo()
        print(f"Te recordaré, {u}")</code></pre>
        </div>
      </div>

      <h3>Demo interactiva: Mini base de datos JSON</h3>
      <p>
        Edita o agrega datos de un diccionario, guárdalos con <code>json.dump()</code> en <code>perfil.json</code> y recárgalos con <code>json.load()</code>.
      </p>
      <div id="m9-json-db" class="viz-card"></div>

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
      <p>
        Aprendiste a leer y escribir archivos de texto en el sistema virtual, controlar errores sin que tu programa colapse y persistir datos estructurados con JSON.
      </p>

      <h3>Insignias del Módulo 9</h3>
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

      <h3>Hoja de trucos (Cheat Sheet)</h3>
      <div class="demo-controls">
        <button type="button" id="m9-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m9-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <table>
        <thead>
          <tr><th>Tema</th><th>Sintaxis</th><th>Nota clave</th></tr>
        </thead>
        <tbody>
          <tr><td>Leer todo</td><td><code>with open("a.txt") as f: txt = f.read()</code></td><td><code>with</code> cierra el archivo; usa <code>rstrip()</code>.</td></tr>
          <tr><td>Líneas / Lista</td><td><code>for linea in f:</code> / <code>f.readlines()</code></td><td>Limpia <code>\\n</code> con <code>rstrip()</code>.</td></tr>
          <tr><td>Rutas</td><td><code>"carpeta/archivo.txt"</code></td><td>Usa siempre <code>/</code> (relativa o absoluta).</td></tr>
          <tr><td>Modos</td><td><code>'r'</code>, <code>'w'</code>, <code>'a'</code>, <code>'r+'</code></td><td><code>'w'</code> sobrescribe; <code>'a'</code> añade al final.</td></tr>
          <tr><td>Excepciones</td><td><code>try: ... except Error: ... else: ...</code></td><td><code>else</code> corre solo si no hubo error.</td></tr>
          <tr><td>Fallar en silencio</td><td><code>except FileNotFoundError: pass</code></td><td>Úsalo solo cuando el usuario no necesite aviso.</td></tr>
          <tr><td>Contar palabras</td><td><code>len(texto.split())</code></td><td><code>split()</code> divide por espacios en blanco.</td></tr>
          <tr><td>JSON</td><td><code>json.dump(data, f)</code> / <code>json.load(f)</code></td><td>Guarda y recupera listas o diccionarios.</td></tr>
        </tbody>
      </table>

      <h3>Quiz final del Módulo 9 (10 preguntas)</h3>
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
            <label class="quiz-option"><input type="radio" name="m9q3" value="a" /> <code>\\</code></label>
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
            <label class="quiz-option"><input type="radio" name="m9q5" value="a" /> <code>\\n</code></label>
            <label class="quiz-option"><input type="radio" name="m9q5" value="b" /> <code>\\t</code></label>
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
  }
];
