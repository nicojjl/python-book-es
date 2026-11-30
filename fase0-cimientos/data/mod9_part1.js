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
      <p>
        Hasta ahora, todos los datos que procesaban tus programas —listas de usuarios, puntajes o diccionarios de
        configuración— vivían exclusivamente en la memoria RAM y desaparecían en el instante en que terminaba la
        ejecución. En aplicaciones reales de análisis de datos, servidores web o herramientas científicas, necesitas leer
        información persistente guardada en archivos de texto, CSV o registros históricos que pueden pesar desde unos pocos
        bytes hasta varios gigabytes.
      </p>
      <p>
        En este libro interactivo, Python se ejecuta en tu navegador mediante Pyodide sobre un <strong>sistema de archivos
        virtual (VFS)</strong> en memoria que persiste entre bloques y se actualiza en el panel inferior. Aprenderemos a
        leer archivos de forma segura, eficiente en memoria y compatible entre sistemas operativos.
      </p>

      <h2>1.1 Por qué <code>with open(...) as f:</code> es obligatorio frente a <code>close()</code> manual</h2>
      <p>
        Cuando abres un archivo con <code>open()</code>, el sistema operativo reserva un descriptor de archivo (un recurso
        finito del sistema). Si llamaras manualmente a <code>f = open(...)</code> y <code>f.close()</code> al final,
        cualquier excepción inesperada que ocurra en medio dejaría el archivo abierto y bloqueado. El gestor de contexto
        <code>with</code> garantiza que Python cierre el archivo automáticamente al salir del bloque indentado, incluso si
        se produce un error.
      </p>

      <div class="code-playground" data-vfs="true">
        <div class="code-header" style="display:none"></div>
        <textarea class="code-editor" data-file="leer_pi.py" spellcheck="false">with open("pi_digits.txt", encoding="utf-8") as archivo:
    contenido = archivo.read()

print(contenido.rstrip())</textarea>
      </div>

      <p>
        En la línea 1, <code>open("pi_digits.txt", encoding="utf-8")</code> abre el archivo en modo lectura por defecto
        (<code>"r"</code>) especificando explícitamente UTF-8 para interpretar correctamente tildes y caracteres como la
        <code>ñ</code> en Windows, macOS y Linux.
      </p>
      <p>
        En la línea 2, <code>archivo.read()</code> lee todo el archivo completo en un único string en memoria. Al llegar
        al final de la línea 2 se termina el bloque indentado de <code>with</code> y Python invoca internamente a
        <code>archivo.close()</code> de manera automática antes de pasar a la línea 4, donde <code>.rstrip()</code>
        elimina el salto de línea vacío final que suelen traer los archivos de texto.
      </p>

      <h2>1.2 Lectura completa (<code>.read()</code>) vs. iteración línea por línea (<code>O(1)</code> en RAM)</h2>
      <p>
        <code>archivo.read()</code> es cómodo para archivos pequeños, pero si intentas leer un archivo de logs de 4 GB
        de golpe, intentarás cargar 4 GB en RAM y colgarás tu programa. Para archivos grandes, iterar directamente con
        <code>for linea in archivo:</code> lee una sola línea a la vez en memoria constante <code>O(1)</code>. También puedes usar
        <code>archivo.readlines()</code> si quieres guardar todas las líneas en una lista para procesarlas después.
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="leer_lineas.py" spellcheck="false">with open("pi_digits.txt", encoding="utf-8") as archivo:
    for numero_linea, linea in enumerate(archivo, start=1):
        print(f"Línea {numero_linea}: {linea.rstrip()}")</textarea>
      </div>

      <p>
        En la línea 2, el objeto archivo actúa como un iterador perezoso: en cada vuelta del bucle solicita únicamente la
        siguiente línea hasta encontrar el salto de línea <code>\\n</code>. Como la línea leída ya incluye su propio
        <code>\\n</code> y <code>print()</code> añade otro, usamos <code>linea.rstrip()</code> en la línea 3 para evitar
        renglones en blanco dobles en la salida.
      </p>

      <h3>Demo interactiva: Lector de archivos</h3>
      <p>
        Elige el método de lectura (<code>read()</code>, <code>for linea</code> o <code>readlines()</code>) y observa cómo se procesa <code>pi_digits.txt</code>.
      </p>
      <div id="m9-file-reader-viz" class="viz-card"></div>

      <h2>1.3 Rutas relativas vs. absolutas, <code>pathlib.Path</code> y error <code>FileNotFoundError</code></h2>
      <p>
        Si el archivo vive en una subcarpeta, indicas su ruta. Una <strong>ruta relativa</strong> parte desde la carpeta
        actual de ejecución (<code>"datos/saludo.txt"</code>), mientras que una <strong>ruta absoluta</strong> especifica
        el camino completo desde la raíz del sistema (<code>"/home/ana/proyecto/datos/saludo.txt"</code>). Usar
        <code>pathlib.Path</code> con barras <code>/</code> garantiza compatibilidad automática entre Windows y Linux.
      </p>

      <div class="code-block"><pre><code>with open("archivo_inexistente.txt", encoding="utf-8") as f:
    print(f.read())

# Traceback (most recent call last):
#   File "missing.py", line 1, in &lt;module&gt;
#     with open("archivo_inexistente.txt", encoding="utf-8") as f:
# FileNotFoundError: [Errno 2] No such file or directory: 'archivo_inexistente.txt'</code></pre></div>

      <p>
        Si el archivo no existe o escribiste mal una letra de la ruta, Python lanza <code>FileNotFoundError</code>. De
        forma similar, abrir un archivo guardado en codificación Latin-1 leyendo como UTF-8 lanza
        <code>UnicodeDecodeError</code> porque ciertos bytes de tildes o eñes no forman secuencias UTF-8 válidas.
      </p>

      <div id="m9-path-tree" class="viz-card"></div>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="pi_cumple.py" spellcheck="false">from pathlib import Path

ruta = Path("pi_grande.txt")
with open(ruta, "w", encoding="utf-8") as f:
    f.write("3.14159265358979323846264338327950288419716939937510" * 200)

with open(ruta, encoding="utf-8") as f:
    pi_str = f.read().strip()

print(f"Primeros 52 caracteres: {pi_str[:52]}...")
print(f"Longitud total: {len(pi_str)} caracteres")

cumple = input("Escribe tu cumpleaños (ddmmaa, ej. 141592): ")
print("¿Aparece en pi?:", cumple in pi_str)</textarea>
      </div>

      <p>
        En las líneas 3 a 8 creamos un archivo largo en el sistema virtual y lo leemos usando un objeto <code>Path</code>
        de la biblioteca estándar. Luego verificamos en la línea 14 si la subcadena ingresada existe dentro de los dígitos
        mediante el operador <code>in</code>, evitando imprimir los diez mil caracteres completos en pantalla. De esta
        forma trabajas con archivos extensos manteniendo la salida limpia y respondiendo al instante.
      </p>

      <div class="callout">
        <div class="callout-title">Especifica siempre <code>encoding="utf-8"</code> en Windows</div>
        <p>
          En Windows, si omites <code>encoding</code>, Python puede usar la página de códigos local (como <code>cp1252</code>),
          provocando <code>UnicodeDecodeError</code> o caracteres corruptos al leer tildes, eñes o emojis guardados en
          UTF-8.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No intentes leer de nuevo después de llamar a <code>f.read()</code></div>
        <p>
          Cada archivo abierto mantiene un cursor de lectura en memoria. Tras llamar a <code>f.read()</code>, el cursor
          queda al final del archivo; una segunda llamada a <code>f.read()</code> devolverá <code>""</code> (cadena
          vacía) salvo que rebobines con <code>f.seek(0)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca uses barras invertidas sin escapar en rutas de Windows</div>
        <p>
          Escribir <code>"C:\\\\datos\\\\nuevo.txt"</code> funciona, pero <code>"C:\\datos\\nuevo.txt"</code> interpreta
          <code>\\n</code> como salto de línea! Usa siempre barras normales <code>/</code> o <code>pathlib.Path</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El objeto archivo muere fuera del bloque <code>with</code></div>
        <p>
          Si intentas llamar a <code>archivo.read()</code> después de salir de la indentación de <code>with</code>, Python
          lanzará <code>ValueError: I/O operation on closed file</code>. Guarda primero el texto o las líneas en una
          variable antes de cerrar el bloque para seguir procesándolos sin errores.
        </p>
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
        Leer archivos de texto es solo la mitad de la persistencia. En cualquier aplicación útil necesitas guardar los
        resultados hacia el exterior: registrar logs de actividad de un servidor, exportar reportes procesados o conservar
        las notas y puntuaciones de tus usuarios. Sin embargo, abrir un archivo para escribir con el modo equivocado
        puede destruir en una milésima de segundo gigabytes de datos históricos sin pedir confirmación ni enviarlos a la
        papelera de reciclaje.
      </p>
      <p>
        En esta lección dominarás los cuatro modos críticos de apertura (<code>"r"</code>, <code>"w"</code>,
        <code>"a"</code> y <code>"x"</code>), la escritura multilínea y cómo persisten los archivos en nuestro sistema
        de archivos virtual (VFS).
      </p>

      <h2>2.1 Modos de apertura: <code>"w"</code> (sobrescribir), <code>"a"</code> (añadir) y <code>"x"</code> (exclusivo)</h2>
      <p>
        El segundo argumento de <code>open(ruta, modo, encoding="utf-8")</code> define exactamente qué permiso pides al
        sistema operativo. El modo <strong><code>"w"</code></strong> (<em>write</em>) crea el archivo si no existe, pero si
        ya existía <strong>trunca y destruye todo su contenido anterior al instante</strong>. El modo
        <strong><code>"a"</code></strong> (<em>append</em>) añade datos al final conservando el historial previo. Por su
        parte, el modo <strong><code>"x"</code></strong> (<em>exclusive creation</em>) crea un archivo nuevo únicamente si
        no existe todavía, lanzando <code>FileExistsError</code> si ya estaba presente para evitar sobrescrituras
        accidentales.
      </p>

      <table>
        <thead>
          <tr><th>Modo</th><th>Significado</th><th>Comportamiento si el archivo ya existe</th></tr>
        </thead>
        <tbody>
          <tr><td><code>'r'</code></td><td>Lectura (por defecto)</td><td>Lee sin modificar; falla con <code>FileNotFoundError</code> si falta.</td></tr>
          <tr><td><code>'w'</code></td><td>Escritura (<em>write</em>)</td><td><strong>Borra todo</strong> el contenido anterior y escribe desde cero.</td></tr>
          <tr><td><code>'a'</code></td><td>Añadir (<em>append</em>)</td><td>Conserva lo previo y escribe al final del archivo.</td></tr>
          <tr><td><code>'x'</code></td><td>Creación exclusiva</td><td>Protege datos previos lanzando <code>FileExistsError</code>.</td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="escribir.py" spellcheck="false">with open("notas.txt", "w", encoding="utf-8") as f:
    f.write("Me encanta programar en Python.\\n")
    f.write("Estoy aprendiendo a guardar archivos.\\n")

with open("notas.txt", "a", encoding="utf-8") as f:
    f.write("Esta línea se añadió al final con modo 'a'.\\n")

with open("notas.txt", encoding="utf-8") as f:
    print(f.read().rstrip())</textarea>
      </div>

      <p>
        En las líneas 1 a 3 abrimos <code>notas.txt</code> con <code>"w"</code>, creando el archivo desde cero en el VFS y
        escribiendo dos líneas separadas explícitamente por <code>\\n</code>. A diferencia de <code>print()</code>,
        <code>f.write()</code> jamás inserta saltos de línea por su cuenta.
      </p>
      <p>
        En la línea 5 reabrimos el mismo archivo con <code>"a"</code>: el cursor se posiciona automáticamente al final del
        contenido previo, agregando la tercera línea sin destruir las dos primeras. Finalmente, en la línea 8 leemos y
        verificamos las tres líneas completas.
      </p>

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

      <h3>Demo interactiva: Modos de apertura (<code>'w'</code> vs <code>'a'</code>)</h3>
      <p>
        Escribe una línea, elige el modo <code>'w'</code> o <code>'a'</code> y pulsa ejecutar varias veces para ver la diferencia en el archivo virtual.
      </p>
      <div id="m9-modes-demo" class="viz-card"></div>

      <h2>2.2 Error deliberado: intentar crear un archivo existente con modo <code>"x"</code></h2>
      <p>
        Cuando generas reportes diarios o exportaciones únicas y no quieres correr el riesgo de destruir una ejecución
        previa, usar modo <code>"x"</code> hace que Python aborte con <code>FileExistsError</code> si el archivo ya está
        en disco:
      </p>

      <div class="code-block"><pre><code>with open("notas.txt", "x", encoding="utf-8") as f:
    f.write("Nuevo reporte\\n")

# Traceback (most recent call last):
#   File "exclusive_err.py", line 1, in &lt;module&gt;
#     with open("notas.txt", "x", encoding="utf-8") as f:
# FileExistsError: [Errno 17] File exists: 'notas.txt'</code></pre></div>

      <p>
        Este error es tu aliado: en lugar de borrar datos valiosos en silencio como haría <code>"w"</code>, te avisa que
        el archivo destino ya existe para que elijas otro nombre o confirmes la acción.
      </p>

      <h2>2.3 Escribir múltiples líneas con <code>writelines()</code> y persistencia en VFS</h2>
      <p>
        Si ya tienes una lista de cadenas preparada en memoria, puedes escribirlas todas de una sola vez con
        <code>f.writelines(lista)</code>. Recuerda que <code>writelines()</code> tampoco añade <code>\\n</code> entre los
        elementos de la lista, así que debes incluirlos en cada cadena o unirlos con <code>"\\n".join(lista)</code>.
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="writelines_demo.py" spellcheck="false">lineas = [
    "Registro 1: inicio del sistema\\n",
    "Registro 2: usuario autenticado\\n",
    "Registro 3: sesión cerrada\\n",
]

with open("eventos.log", "w", encoding="utf-8") as f:
    f.writelines(lineas)

with open("eventos.log", encoding="utf-8") as f:
    print(f.read().rstrip())</textarea>
      </div>

      <p>
        En la línea 8, <code>f.writelines(lineas)</code> recorre la lista e imprime cada string seguido en el archivo
        virtual <code>eventos.log</code>, que queda persistido en el almacenamiento local de tu navegador para que puedas
        inspeccionarlo en el panel inferior o reutilizarlo en otro bloque.
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="write_numbers.py" spellcheck="false">puntajes = [120, 340, 290]

with open("puntajes.txt", "w", encoding="utf-8") as f:
    for pts in puntajes:
        f.write(f"{pts}\\n")

with open("puntajes.txt", encoding="utf-8") as f:
    print("Contenido guardado:\\n" + f.read().rstrip())</textarea>
      </div>

      <p>
        Observa la línea 5: <code>f.write()</code> acepta únicamente cadenas de texto (<code>str</code>). Si intentaras
        escribir directamente un entero como <code>f.write(120)</code>, Python lanzaría <code>TypeError: write() argument
        must be str, not int</code>. Por eso convertimos con <code>str(pts)</code> o un f-string antes de enviar los
        datos al archivo, asegurando además el salto de línea explícito para que los números no queden pegados entre sí.
      </p>

      <div class="callout">
        <div class="callout-title">El modo <code>"w"</code> trunca el archivo en cuanto se abre, aunque no escribas nada</div>
        <p>
          Incluso si haces <code>with open("datos.txt", "w") as f: pass</code> sin llamar a <code>f.write()</code>, el
          archivo queda completamente vacío (0 bytes) al instante.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>f.write()</code> solo acepta <code>str</code>, nunca números ni listas</div>
        <p>
          Convierte siempre enteros, floats o estructuras antes de escribirlos en archivos de texto usando
          <code>str()</code>, f-strings o el módulo <code>json</code> (que veremos en la Lección 4).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>writelines()</code> no agrega saltos de línea automáticamente</div>
        <p>
          Si pasas <code>["a", "b", "c"]</code> a <code>writelines()</code>, el archivo contendrá <code>"abc"</code> todo
          junto. Usa <code>f.write("\\n".join(lista) + "\\n")</code> si quieres asegurar saltos de línea limpios.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al abrir en modo lectura <code>"r"</code> un archivo recién escrito sin cerrar</div>
        <p>
          Los datos escritos con <code>f.write()</code> pueden permanecer temporalmente en un búfer de memoria hasta que
          el bloque <code>with</code> se cierra o llamas a <code>f.flush()</code>. Lee siempre en un bloque
          <code>with</code> separado después de terminar de escribir.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-10-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-10-5"></div>
    `
  }
];
