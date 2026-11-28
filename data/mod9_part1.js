/**
 * Módulo 9 (Parte 1): Archivos y Excepciones — Lecciones 1 y 2.
 */
window.MOD9_PART1 = [
  {
    id: "m9-leccion-1",
    title: "Lección 1. Leer desde un archivo",
    isSub: true,
    html: `
      <h1>Módulo 9 · Lección 1: Leer desde un archivo</h1>

      <div class="note-box">
        <strong>Importante (cómo funcionan los archivos en este libro):</strong>
        Cuando ejecutas código aquí, Python corre dentro de tu navegador usando <strong>Pyodide</strong>.
        Los archivos que lees o escribes (como <code>pi_digits.txt</code>, <code>guest.txt</code> o <code>numeros.json</code>) viven en el <strong>sistema de archivos virtual en memoria</strong>, no en el disco duro de tu computadora.
        Debajo de los editores verás un <strong>Panel de archivos</strong> que se actualiza automáticamente tras cada ejecución.
      </div>

      <h2>1.1 Leer un archivo completo</h2>
      <p>
        Piensa en trabajar con un archivo como <strong>abrir un libro, leerlo y cerrarlo siempre al terminar</strong>.
        En Python usamos la palabra clave <code>with</code> junto a <code>open()</code>:
      </p>

      <div class="note-box">
        <strong>Buena práctica (Windows y acentos):</strong> especifica siempre <code>encoding="utf-8"</code> al abrir archivos de texto (<code>open("archivo.txt", encoding="utf-8")</code>). En Windows la codificación por defecto puede no ser UTF-8, lo que provoca <code>UnicodeDecodeError</code> o caracteres rotos en tildes y ñ.
      </div>

      <div class="code-playground" data-vfs="true">
        <div class="code-header" style="display:none"></div>
        <textarea class="code-editor" data-file="leer_pi.py" spellcheck="false">with open("pi_digits.txt") as archivo:
    contenido = archivo.read()

print(contenido.rstrip())</textarea>
      </div>

      <ul>
        <li><strong>¿Por qué usar <code>with</code>?</strong> Porque Python cierra el archivo automáticamente en cuanto termina el bloque indentado, incluso si ocurre un error. Es mucho más seguro que llamar a <code>open()</code> y <code>close()</code> manualmente.</li>
        <li><strong>¿Por qué usar <code>rstrip()</code>?</strong> El método <code>read()</code> devuelve una cadena vacía o salto de línea extra al final del archivo; <code>rstrip()</code> elimina esos espacios o saltos finales sobrantes.</li>
      </ul>

      <h3>1.2 Rutas de archivos (<em>file paths</em>)</h3>
      <p>
        Si el archivo está en una subcarpeta, debes indicar su <strong>ruta</strong>:
      </p>
      <ul>
        <li><strong>Ruta relativa:</strong> parte desde la carpeta donde se ejecuta tu programa (ej. <code>"text_files/saludo.txt"</code>).</li>
        <li><strong>Ruta absoluta:</strong> indica la ubicación completa desde la raíz del sistema (ej. <code>"/home/usuario/proyecto/text_files/saludo.txt"</code>).</li>
        <li><strong>Barras <code>/</code> vs <code>\\</code>:</strong> en Windows las rutas usan <code>\\</code>, pero en Python conviene usar siempre la barra inclinada <code>/</code> porque funciona tanto en Windows como en Linux y macOS.</li>
        <li><strong>Error común:</strong> si escribes mal el nombre o la ruta, Python lanzará <code>FileNotFoundError</code>.</li>
      </ul>

      <div id="m9-path-tree" class="viz-card"></div>

      <h3>1.3 Leer línea por línea y 1.4 Hacer una lista de líneas</h3>
      <p>
        Puedes recorrer el objeto archivo con un bucle <code>for linea in archivo:</code> o guardar todas sus líneas en una lista con <code>archivo.readlines()</code> para usarlas fuera del bloque <code>with</code>.
        Al recorrer línea por línea, cada línea ya trae su propio salto de línea <code>\\n</code> y <code>print()</code> agrega otro; por eso usamos <code>linea.rstrip()</code>.
      </p>

      <h3>Demo interactiva: Lector de archivos</h3>
      <p>
        Elige el método de lectura (<code>read()</code>, <code>for linea</code> o <code>readlines()</code>) y observa cómo se procesa <code>pi_digits.txt</code>.
      </p>
      <div id="m9-file-reader-viz" class="viz-card"></div>

      <h3>1.5 Trabajar con el contenido, 1.6 Archivos grandes y 1.7 ¿Tu cumpleaños está en pi?</h3>
      <p>
        Con <code>readlines()</code> puedes unir todas las líneas en una sola cadena, limpiar espacios con <code>strip()</code> y medir su longitud con <code>len()</code>.
        En archivos enormes (como un millón de dígitos de $\pi$), nunca imprimas todo de golpe: muestra solo los primeros 50 caracteres (<code>cadena[:50]</code>) y la longitud total.
        Aquí generamos una secuencia larga de dígitos en memoria y buscamos tu fecha de cumpleaños (<code>ddmmaa</code>) usando el operador <code>in</code>:
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="pi_cumple.py" spellcheck="false"># Generamos un archivo grande simulado en el sistema virtual
with open("pi_grande.txt", "w") as f:
    f.write("3.14159265358979323846264338327950288419716939937510" * 200)

with open("pi_grande.txt") as f:
    pi_str = f.read().strip()

print(f"Primeros 52 caracteres: {pi_str[:52]}...")
print(f"Longitud total: {len(pi_str)} caracteres")

cumple = input("Escribe tu cumpleaños (ddmmaa, ej. 141592): ")
if cumple in pi_str:
    print("¡Tu cumpleaños aparece en estos dígitos de pi!")
else:
    print("No apareció en este fragmento.")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-10-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-2"></div>
    `
  },
  {
    id: "m9-leccion-2",
    title: "Lección 2. Escribir en un archivo",
    isSub: true,
    html: `
      <h1>Módulo 9 · Lección 2: Escribir en un archivo</h1>
      <p>
        Una de las formas más simples de conservar información generada por tu programa es escribirla en un archivo.
      </p>

      <h3>2.1 Escribir en un archivo vacío y modos de apertura</h3>
      <p>
        Para escribir debes pasar un segundo argumento a <code>open()</code> indicando el <strong>modo</strong>:
      </p>
      <table>
        <thead>
          <tr><th>Modo</th><th>Significado</th><th>Comportamiento clave</th></tr>
        </thead>
        <tbody>
          <tr><td><code>'r'</code></td><td>Lectura (por defecto)</td><td>Falla con <code>FileNotFoundError</code> si no existe.</td></tr>
          <tr><td><code>'w'</code></td><td>Escritura (<em>write</em>)</td><td>Crea el archivo si no existe; <strong>BORRA</strong> el contenido anterior si ya existía.</td></tr>
          <tr><td><code>'a'</code></td><td>Añadir (<em>append</em>)</td><td>Crea el archivo si no existe; agrega al final sin borrar lo previo.</td></tr>
          <tr><td><code>'r+'</code></td><td>Lectura y escritura</td><td>Permite leer y escribir sobre un archivo existente.</td></tr>
        </tbody>
      </table>

      <div class="note-box">
        <strong>¡Advertencia sobre el modo <code>"w"</code>!</strong> Abrir un archivo existente con <code>"w"</code> <strong>borra todo su contenido anterior al instante sin pedir confirmación</strong>. Si quieres conservar lo que ya estaba y añadir líneas nuevas al final, usa siempre el modo <code>"a"</code> (<em>append</em>).
      </div>

      <ul>
        <li><strong>Saltos de línea:</strong> <code>write()</code> <strong>no</strong> agrega saltos de línea automáticamente; debes incluir <code>\\n</code> al final de cada línea.</li>
      </ul>

      <h3>2.2 Escribir varias líneas y 2.3 Añadir contenido (<code>'a'</code>)</h3>
      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="escribir.py" spellcheck="false">with open("notas.txt", "w") as f:
    f.write("Me encanta programar en Python.\\n")
    f.write("Estoy aprendiendo a guardar archivos.\\n")

with open("notas.txt", "a") as f:
    f.write("Esta línea se añadió al final con modo 'a'.\\n")

with open("notas.txt") as f:
    print(f.read().rstrip())</textarea>
      </div>

      <h3>Demo interactiva: Modos de apertura (<code>'w'</code> vs <code>'a'</code>)</h3>
      <p>
        Escribe una línea, elige el modo <code>'w'</code> o <code>'a'</code> y pulsa ejecutar varias veces para ver la diferencia en el archivo virtual.
      </p>
      <div id="m9-modes-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-10-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-5"></div>
    `
  }
];
