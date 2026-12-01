/**
 * Módulo 9 (Parte 1): Archivos y Excepciones — Lecciones 1 y 2 (Migrado a plantilla v2).
 */
window.MOD9_PART1 = [
  {
    id: "m9-leccion-1",
    title: "Lección 1. Leer desde un archivo",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-1">Diccionarios y colecciones (M5-L1)</a>, <a href="#m7-leccion-6">Módulos e import (M7-L6)</a> y <a href="#m8-leccion-1">Clases y objetos (M8-L1)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Abrir y leer archivos de texto de forma segura usando <code>with open(..., encoding="utf-8") as f:</code>.</li>
            <li>Elegir entre leer todo el contenido con <code>.read()</code> o iterar línea por línea en memoria constante.</li>
            <li>Construir rutas portables con <code>pathlib.Path</code> y diagnosticar <code>FileNotFoundError</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 9 · Lección 1: Leer desde un archivo</h1>

      <p>Hasta ahora todos tus programas vivían en la memoria RAM: apenas terminaba la ejecución, cualquier dato ingresado desaparecía. Piensa en una estación meteorológica en Santiago que registra temperaturas diarias en un archivo de texto <code>bitacora.txt</code>: para analizar esos registros sin copiarlos a mano dentro del código, tu programa necesita leer archivos directamente del disco. En esta lección aprenderás cómo abre, recorre y cierra archivos Python de manera segura y portable usando el sistema de archivos virtual (VFS) del libro.</p>

      <h2>1. Por qué <code>with open(...) as f:</code> es obligatorio frente a <code>close()</code> manual</h2>
      <p>Cada vez que abres un archivo, el sistema operativo te presta un <em>descriptor de archivo</em>. Si abres el archivo con <code>f = open("datos.txt")</code> y olvidas llamar a <code>f.close()</code> —o si ocurre un error antes de llegar a esa línea—, el recurso queda abierto innecesariamente. La sentencia <code>with</code> (llamada <strong>gestor de contexto</strong>) garantiza que Python cerrará el archivo de forma automática en cuanto termine el bloque indentado, incluso si ocurre una excepción dentro. Además, especificar <code>encoding="utf-8"</code> asegura que tildes y eñes se lean igual en Windows, macOS y Linux.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente leemos <code>learning_python.txt</code> dos veces: primero completo con <code>.read()</code> y luego línea por línea en un bucle <code>for</code>. ¿Por qué llamamos a <code>.strip()</code> al imprimir cada línea?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="leer_completo.py">
        <textarea class="code-editor" spellcheck="false">with open("learning_python.txt", encoding="utf-8") as f:
    contenido = f.read()

print("--- Lectura completa ---")
print(contenido.rstrip())

print("--- Línea por línea ---")
with open("learning_python.txt", encoding="utf-8") as f:
    for numero, linea in enumerate(f, start=1):
        print(f"Línea {numero}: {linea.strip()}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Quita <code>.strip()</code> del segundo bucle y vuelve a ejecutar: verás líneas en blanco dobles porque cada línea leída del archivo conserva su salto de línea <code>
</code> final y <code>print()</code> agrega otro automáticamente.</p>
      </div>

      <p>Piensa en el archivo abierto como una cinta con un <strong>cursor de lectura</strong> que empieza en el primer carácter y avanza a medida que lees. Si llamas a <code>f.read()</code> una vez, el cursor llega al final del archivo; una segunda llamada inmediata a <code>f.read()</code> dentro del mismo <code>with</code> devolverá una cadena vacía <code>""</code> porque ya no queda nada por delante. Si necesitas recorrer el contenido de nuevo, lo más limpio es guardar el texto en una variable o volver a abrir el archivo en otro bloque <code>with</code>.</p>
      <p>En cuanto a la codificación, <code>UTF-8</code> es el estándar universal en la web y en proyectos de ciencia de datos. Omitir <code>encoding="utf-8"</code> en computadoras con Windows en español suele provocar que tildes y eñes se lean como símbolos corruptos o lancen <code>UnicodeDecodeError</code>; escribirlo siempre como hábito te ahorra horas de depuración.</p>

      <h3>Visualizador interactivo de lectura de archivos</h3>
      <div id="m9-file-reader-viz" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar el archivo fuera del bloque <code>with</code></div>
        <p>Apenas sales de la indentación del bloque <code>with</code>, el archivo ya está cerrado. Si intentas ejecutar <code>f.read()</code> fuera del bloque, Python 3.12 detiene el programa con <code>ValueError: I/O operation on closed file.</code>. Guarda en una variable el texto o las líneas que necesites antes de salir del bloque.</p>
      </div>

      <h2>2. Lectura completa (<code>.read()</code>) frente a iteración línea por línea</h2>
      <p>Cargar un archivo pequeño con <code>.read()</code> o <code>.readlines()</code> es cómodo cuando necesitas buscar una subcadena en todo el texto (por ejemplo, buscar tu fecha de cumpleaños dentro de los dígitos de <code>pi_digits.txt</code>). Sin embargo, si el archivo pesa varios gigabytes —como un registro de accesos de un servidor—, <code>.read()</code> puede agotar la RAM. Iterar directamente con <code>for linea in f:</code> lee una sola línea a la vez en memoria constante <strong>O(1)</strong> y funciona tanto para archivos pequeños como enormes.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>El archivo <code>pi_digits.txt</code> guarda los primeros 30 decimales de pi repartidos en tres líneas con espacios a la izquierda. Al unir cada línea con <code>linea.strip()</code> y buscar <code>"1509"</code>, ¿lo encontrará dentro de esos primeros 30 dígitos?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="pi_cumple.py" data-inputs="1509">
        <textarea class="code-editor" spellcheck="false">with open("pi_digits.txt", encoding="utf-8") as f:
    cadena_pi = ""
    for linea in f:
        cadena_pi += linea.strip()

cumple = input("Escribe tu cumpleaños (DDMM): ")
if cumple in cadena_pi:
    print("¡Tu cumpleaños aparece en los primeros dígitos de pi!")
else:
    print("Tu cumpleaños no aparece en estos primeros dígitos.")
print("Dígitos analizados:", len(cadena_pi))</textarea>
      </div>

      <h2>3. Rutas relativas, <code>pathlib.Path</code> y <code>FileNotFoundError</code></h2>
      <p>Una <strong>ruta relativa</strong> busca el archivo a partir de la carpeta actual del programa (por ejemplo <code>text_files/saludo.txt</code>), mientras que una <strong>ruta absoluta</strong> parte desde la raíz del sistema. Para evitar mezclar barras inclinadas entre Windows (<code>\\</code>) y Linux/macOS (<code>/</code>), Python moderno incluye el módulo estándar <code>pathlib</code>. Con <code>Path("text_files") / "saludo.txt"</code> construyes rutas limpias e independientes del sistema operativo, y puedes leer texto directamente con <code>ruta.read_text(encoding="utf-8")</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Usamos <code>Path("text_files") / "saludo.txt"</code>. ¿Qué imprime <code>ruta.exists()</code> y qué texto devuelve <code>ruta.read_text(encoding="utf-8")</code>?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="rutas_pathlib.py">
        <textarea class="code-editor" spellcheck="false">from pathlib import Path

ruta = Path("text_files") / "saludo.txt"
print("¿Existe el archivo?:", ruta.exists())
print("Contenido:", ruta.read_text(encoding="utf-8").strip())</textarea>
      </div>

      <h3>Árbol interactivo de rutas relativas y absolutas</h3>
      <div id="m9-path-tree" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: ruta mal escrita (<code>FileNotFoundError</code>)</div>
        <p>Un solo carácter distinto, una mayúscula equivocada o una subcarpeta omitida hace que Python 3.12 lance <code>FileNotFoundError: [Errno 2] No such file or directory: 'no_existe.txt'</code>. Verifica siempre la carpeta actual, comprueba mayúsculas y minúsculas en sistemas Linux y usa <code>ruta.exists()</code> o <code>try / except</code> (Lección 3) cuando el archivo pueda faltar durante una ejecución real.</p>
      </div>

      <div class="code-playground" data-vfs="true" data-filename="archivo_inexistente.py" data-expected-error="FileNotFoundError">
        <textarea class="code-editor" spellcheck="false">with open("no_existe.txt", encoding="utf-8") as f:
    print(f.read())</textarea>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Cuál es la ventaja principal de abrir un archivo con <code>with open(...) as f:</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: with no comprime archivos; gestiona su apertura y cierre seguro."><input type="radio" name="m9l1q1" value="a" /> Comprime el archivo automáticamente.</label>
          <label class="quiz-option" data-feedback="¡Correcto! El gestor de contexto cierra el archivo automáticamente al salir del bloque, incluso si ocurre un error."><input type="radio" name="m9l1q1" value="b" /> Garantiza el cierre automático del archivo al salir del bloque, incluso si ocurre una excepción.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el modo por defecto sigue siendo lectura ('r') y falla si no existe."><input type="radio" name="m9l1q1" value="c" /> Crea el archivo aunque no exista en modo lectura.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M8) Cuando escribes <code>ruta = Path("datos.txt")</code> y llamas a <code>ruta.exists()</code>, ¿qué es <code>exists</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M8: Path es una clase, ruta es una instancia y exists() es un método de esa instancia."><input type="radio" name="m9l1q2" value="a" /> Un método definido en la clase <code>Path</code> que opera sobre la instancia <code>ruta</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: una palabra reservada no se invoca con punto sobre un objeto."><input type="radio" name="m9l1q2" value="b" /> Una palabra reservada del lenguaje.</label>
          <label class="quiz-option" data-feedback="Incorrecto: exists() es un método que devuelve un booleano, no un diccionario."><input type="radio" name="m9l1q2" value="c" /> Un diccionario global del sistema operativo.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Necesitas contar cuántas líneas contienen la palabra <code>"ERROR"</code> en un archivo de registro de 4 GB. ¿Qué enfoque conviene usar?</p>
          <label class="quiz-option" data-feedback="Incorrecto: .read() cargaría los 4 GB completos en memoria RAM de una sola vez."><input type="radio" name="m9l1q3" value="a" /> Cargar todo con <code>f.read()</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: .readlines() también carga todas las líneas en una lista en RAM."><input type="radio" name="m9l1q3" value="b" /> Guardar todas las líneas con <code>f.readlines()</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Iterar con for linea in f: procesa una línea a la vez usando memoria constante O(1)."><input type="radio" name="m9l1q3" value="c" /> Recorrer el archivo directamente con <code>for linea in f:</code>.</label>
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
          <li>Usa siempre <code>with open(ruta, encoding="utf-8") as f:</code> para cerrar archivos automáticamente.</li>
          <li><code>.read()</code> carga todo el texto en RAM; <code>for linea in f:</code> recorre línea a línea en memoria constante.</li>
          <li>Cada línea de un archivo conserva <code>
</code> al final; usa <code>.strip()</code> o <code>.rstrip()</code> al limpiarla.</li>
          <li><code>pathlib.Path</code> construye rutas portables entre sistemas operativos con el operador <code>/</code>.</li>
          <li>Una ruta incorrecta lanza <code>FileNotFoundError</code>; leer un archivo cerrado lanza <code>ValueError</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m9-leccion-2">Lección 2</a> aprenderás a crear y modificar archivos con los modos <code>"w"</code>, <code>"a"</code> y <code>"x"</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-10-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-2"></div>
`
  },
  {
    id: "m9-leccion-2",
    title: "Lección 2. Escribir en un archivo",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-1">Leer archivos (M9-L1)</a> y <a href="#m6-leccion-2">Bucles while (M6-L2)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Elegir el modo correcto (<code>"w"</code>, <code>"a"</code> o <code>"x"</code>) según quieras sobrescribir, añadir o proteger archivos.</li>
            <li>Manejar el comportamiento de <code>write()</code> y <code>writelines()</code> respecto a los saltos de línea <code>
</code>.</li>
            <li>Verificar la persistencia real leyendo el archivo escrito en el VFS.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 9 · Lección 2: Escribir en un archivo</h1>

      <p>Imagina el puesto de bienvenida de la Feria Internacional del Libro de Guadalajara: cada visitante deja su nombre y ciudad en una pantalla y necesitas guardarlos en un archivo para generar estadísticas al cierre del día. Si abres el archivo en el modo equivocado, cada nuevo visitante borraría a todos los anteriores. Entender cómo operan los modos de escritura <code>"w"</code>, <code>"a"</code> y <code>"x"</code> te permite guardar datos con precisión y evitar pérdidas accidentales.</p>

      <h2>1. Modos de apertura: <code>"w"</code> (sobrescribir), <code>"a"</code> (añadir) y <code>"x"</code> (exclusivo)</h2>
      <p>Al abrir un archivo para escribir, el segundo argumento de <code>open()</code> define el comportamiento sobre el disco. El modo <code>"w"</code> crea el archivo si no existe, pero si ya existe <strong>borra todo su contenido previo</strong> al instante sin pedir confirmación. El modo <code>"a"</code> (<em>append</em>) coloca el cursor al final para agregar texto nuevo conservando lo anterior. Por último, el modo <code>"x"</code> (creación exclusiva) solo crea el archivo si todavía no existe; si ya existe, protege los datos lanzando <code>FileExistsError</code>.</p>

      <table>
        <thead>
          <tr><th scope="col">Modo</th><th scope="col">Significado</th><th scope="col">Comportamiento si el archivo ya existe</th></tr>
        </thead>
        <tbody>
          <tr><td><code>'r'</code></td><td>Lectura (por defecto)</td><td>Lee sin modificar; falla con <code>FileNotFoundError</code> si falta.</td></tr>
          <tr><td><code>'w'</code></td><td>Escritura (<em>write</em>)</td><td><strong>Borra todo</strong> el contenido anterior y escribe desde cero.</td></tr>
          <tr><td><code>'a'</code></td><td>Añadir (<em>append</em>)</td><td>Conserva lo previo y escribe al final del archivo.</td></tr>
          <tr><td><code>'x'</code></td><td>Creación exclusiva</td><td>Protege datos previos lanzando <code>FileExistsError</code>.</td></tr>
        </tbody>
      </table>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente escribimos dos líneas en <code>feria.txt</code> con <code>"w"</code> y luego agregamos una tercera con <code>"a"</code>. ¿Cuántas líneas tendrá <code>feria.txt</code> al leerlo al final?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="escribir_y_anadir.py">
        <textarea class="code-editor" spellcheck="false">with open("feria.txt", "w", encoding="utf-8") as f:
    f.write("Elena - Guadalajara\\n")
    f.write("Tomás - Monterrey\\n")

with open("feria.txt", "a", encoding="utf-8") as f:
    f.write("Sofía - Puebla\\n")

with open("feria.txt", encoding="utf-8") as f:
    print(f.read().rstrip())</textarea>
      </div>

      <p>Cuando abres un archivo con <code>"w"</code> o <code>"a"</code>, Python escribe primero en un búfer de memoria por eficiencia y vuelca los datos al disco al cerrar el archivo. Esa es otra razón clave para usar siempre <code>with open(...) as f:</code>: al terminar el bloque indentado, Python vacía el búfer automáticamente y garantiza que los últimos caracteres realmente quedaron guardados. Si olvidas cerrar el archivo manualmente, tus datos pueden quedar truncados a mitad de línea. En el entorno interactivo de este libro, todos los archivos que creas viven en el <strong>sistema de archivos virtual (VFS)</strong> del navegador, por lo que puedes experimentar libremente sin riesgo de borrar documentos reales de tu computadora. Aprovecha el laboratorio inferior para alternar entre los modos y observar en vivo cuándo el archivo conserva su historial y cuándo se reinicia desde cero.</p>

      <h3>Laboratorio interactivo de modos de archivo</h3>
      <div class="interactive-widget" id="m9-file-modes-lab">
        <div class="widget-title">Simulador de modos <code>"r"</code>, <code>"w"</code>, <code>"a"</code>, <code>"x"</code> sobre <code>notas.txt</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-fmode="r">Modo "r" (leer)</button>
          <button type="button" class="code-btn btn-viz-del" data-fmode="w">Modo "w" (sobrescribir)</button>
          <button type="button" class="code-btn btn-viz-add" data-fmode="a">Modo "a" (añadir)</button>
          <button type="button" class="code-btn btn-viz-mod" data-fmode="x">Modo "x" (exclusivo)</button>
          <button type="button" class="code-btn" id="m9-fml-reset">↺ Reiniciar archivo</button>
        </div>
        <div class="demo-code-line" id="m9-fml-code"></div>
        <div class="demo-code-line" id="m9-fml-content" style="margin-top:6px;white-space:pre-wrap;"></div>
        <div id="m9-fml-msg" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>
      <div id="m9-modes-demo" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sobrescribir sin querer con modo <code>"w"</code></div>
        <p>Abrir un archivo existente con <code>open("bitacora.txt", "w")</code> trunca su tamaño a cero bytes inmediatamente, incluso antes de llamar a <code>f.write()</code>. Para registros acumulativos o libros de visitas, usa siempre <code>"a"</code> (añadir) y reserva <code>"w"</code> para regenerar un archivo completo desde cero.</p>
      </div>

      <h2>2. Protección contra sobrescritura con modo <code>"x"</code></h2>
      <p>Cuando generas un comprobante único, una factura o un respaldo diario con fecha, sobrescribir un archivo ya existente sería un error grave. El modo <code>"x"</code> actúa como un seguro automático: si el archivo no existe, lo crea y te deja escribir; si ya existe, Python 3.12 interrumpe la operación con <code>FileExistsError</code> antes de tocar un solo byte del archivo original.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Primero creamos <code>respaldo.txt</code> con modo <code>"w"</code> y en la línea siguiente intentamos abrirlo otra vez con modo <code>"x"</code>. ¿Qué excepción exacta lanzará Python 3.12?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="modo_exclusivo_error.py" data-expected-error="FileExistsError">
        <textarea class="code-editor" spellcheck="false">with open("respaldo.txt", "w", encoding="utf-8") as f:
    f.write("Respaldo inicial\\n")

with open("respaldo.txt", "x", encoding="utf-8") as f:
    f.write("Intento de sobrescribir\\n")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Cambia el segundo nombre de archivo de <code>"respaldo.txt"</code> a <code>"respaldo_2.txt"</code> en el bloque anterior y vuelve a ejecutarlo: comprobarás que el modo <code>"x"</code> crea el nuevo archivo sin error cuando la ruta está libre.</p>
      </div>

      <h2>3. Escribir múltiples líneas con <code>writelines()</code> y persistencia en VFS</h2>
      <p>El método <code>f.write(texto)</code> solo acepta cadenas (<code>str</code>); si necesitas guardar números, conviértelos antes con <code>str()</code> o con un <span lang="en">f-string</span>. Si ya tienes una lista de líneas preparadas, <code>f.writelines(lista)</code> escribe todos sus elementos seguidos. Ten mucho cuidado con un detalle clásico: ni <code>write()</code> ni <code>writelines()</code> agregan saltos de línea <code>
</code> por su cuenta; si los omites, todas las palabras quedarán pegadas en una sola línea.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Guardamos tres ciudades en <code>ciudades.txt</code> añadiendo <code>
</code> al final de cada cadena. ¿Cuántas líneas leerá <code>f.readlines()</code> al abrir el archivo de vuelta?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="escribir_varias_lineas.py">
        <textarea class="code-editor" spellcheck="false">ciudades = ["Oaxaca\\n", "Mérida\\n", "Querétaro\\n"]

with open("ciudades.txt", "w", encoding="utf-8") as f:
    f.writelines(ciudades)

with open("ciudades.txt", encoding="utf-8") as f:
    lineas = f.readlines()

print("Total de líneas:", len(lineas))
for c in lineas:
    print("-", c.strip())</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: pasar un número a <code>write()</code> u olvidar <code>
</code></div>
        <p>Llamar a <code>f.write(1500)</code> lanza en Python 3.12 <code>TypeError: write() argument must be str, not int</code>. Convierte siempre a cadena (por ejemplo <code>f.write(f"{monto}\\n")</code>) y añade el salto de línea explícitamente cuando quieras separar registros.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué ocurre si abres un archivo existente que contiene 50 líneas con <code>open("notas.txt", "w")</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: para conservar las 50 líneas y escribir al final debes usar el modo 'a'."><input type="radio" name="m9l2q1" value="a" /> Conserva las 50 líneas y añade al final.</label>
          <label class="quiz-option" data-feedback="¡Correcto! El modo 'w' vacía el archivo existente inmediatamente antes de escribir."><input type="radio" name="m9l2q1" value="b" /> Borra todo el contenido previo y deja el archivo listo para escribir desde cero.</label>
          <label class="quiz-option" data-feedback="Incorrecto: quien lanza FileExistsError cuando el archivo ya existe es el modo 'x'."><input type="radio" name="m9l2q1" value="c" /> Lanza <code>FileExistsError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M8) Si una clase <code>RegistroVisitas</code> tiene un método <code>guardar(self, nombre)</code> que escribe en disco, ¿qué referencia representa <code>self</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: self no es el archivo; el archivo se abre dentro del método con with open(...)."><input type="radio" name="m9l2q2" value="a" /> El archivo abierto en el disco.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el nombre recibido viene en el segundo parámetro nombre."><input type="radio" name="m9l2q2" value="b" /> La cadena de texto del visitante.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M8: self siempre apunta a la instancia concreta de la clase sobre la que se invoca el método."><input type="radio" name="m9l2q2" value="c" /> La instancia actual de <code>RegistroVisitas</code> que invocó el método.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Quieres escribir <code>["Ana", "Luis"]</code> en dos líneas separadas usando <code>f.writelines(...)</code>. ¿Qué debes asegurarte de incluir?</p>
          <label class="quiz-option" data-feedback="¡Correcto! writelines() no añade saltos de línea automáticamente; cada elemento debe terminar en \\n."><input type="radio" name="m9l2q3" value="a" /> Un salto de línea <code>
</code> al final de cada cadena.</label>
          <label class="quiz-option" data-feedback="Incorrecto: usar modo 'r' impediría escribir (UnsupportedOperation)."><input type="radio" name="m9l2q3" value="b" /> Abrir el archivo en modo <code>"r"</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no necesitas cerrar el archivo manualmente si usas with."><input type="radio" name="m9l2q3" value="c" /> Llamar a <code>f.close()</code> entre cada nombre.</label>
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
          <li>El modo <code>"w"</code> crea o sobrescribe un archivo desde cero; el modo <code>"a"</code> añade al final sin borrar lo previo.</li>
          <li>El modo <code>"x"</code> crea un archivo solo si no existe y lanza <code>FileExistsError</code> en caso contrario.</li>
          <li><code>write()</code> exige una cadena (<code>str</code>) y lanza <code>TypeError</code> si recibe un número sin convertir.</li>
          <li>Ni <code>write()</code> ni <code>writelines()</code> agregan <code>
</code> automáticamente: inclúyelo de forma explícita.</li>
          <li>Usa siempre <code>encoding="utf-8"</code> para conservar tildes y eñes correctamente.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m9-leccion-3">Lección 3</a> aprenderás a controlar errores en tiempo de ejecución con <code>try / except / else / finally</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-10-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-5"></div>
`
  },
];
