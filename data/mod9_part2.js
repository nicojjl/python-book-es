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
        En el mundo real, los programas no fallan únicamente por errores de sintaxis del programador. Un usuario escribe
        <code>"cero"</code> donde esperabas un número, intenta dividir por <code>0</code>, o un archivo externo de
        reportes fue borrado o renombrado antes de que tu script intentara leerlo. Si no anticipas esas fallas externas,
        Python detiene el programa completo y muestra un <em>traceback</em> crudo al usuario final.
      </p>
      <p>
        Para construir software resiliente que responda con mensajes claros o continúe procesando otros archivos ante un
        imprevisto, Python gestiona los errores en tiempo de ejecución mediante objetos llamados
        <strong>excepciones</strong> y la estructura <code>try / except / else / finally</code>.
      </p>

      <h2>3.1 Flujo completo de <code>try / except / else / finally</code></h2>
      <p>
        Esta estructura de cuatro bloques separa con precisión qué puede fallar de qué debe ocurrir después:
        <code>try</code> envuelve únicamente las líneas riesgosas; <code>except</code> captura la excepción específica si
        ocurre; <code>else</code> se ejecuta <strong>solo si <code>try</code> tuvo éxito sin errores</strong>; y
        <code>finally</code> se ejecuta <strong>siempre</strong> al final, haya habido error o no (ideal para liberar
        recursos o cerrar conexiones).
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
        print(f"Resultado: {resultado}")
    finally:
        print("--- Operación finalizada ---")</textarea>
      </div>

      <p>
        Analiza el orden exacto de ejecución en las líneas 10 a 19. Si el usuario escribe <code>10</code> y
        <code>0</code>, <code>int(primero) / int(segundo)</code> lanza <code>ZeroDivisionError</code>; Python salta de
        inmediato a la línea 12, imprime el aviso, <strong>omite</strong> el bloque <code>else</code> y ejecuta el
        <code>finally</code> de la línea 18.
      </p>
      <p>
        Si escribe <code>"abc"</code>, <code>int("abc")</code> lanza <code>ValueError</code> antes siquiera de intentar
        dividir, entrando en la línea 14. Solo cuando ambas conversiones y la división tienen éxito entra en el
        <code>else</code> de la línea 16 para mostrar <code>resultado</code>.
      </p>

      <h2>3.2 Capturar excepciones específicas vs. el peligro del <code>except:</code> desnudo</h2>
      <p>
        Nunca escribas un <code>except:</code> vacío sin indicar el tipo de excepción. Un <code>except:</code> desnudo
        atrapa absolutamente todo: errores de tipeo (<code>NameError</code>), bugs reales en tu lógica e incluso señales
        del sistema como <code>KeyboardInterrupt</code> cuando el usuario presiona <code>Ctrl+C</code> para cancelar el
        programa:
      </p>

      <div class="code-block"><pre><code># Anti-patrón peligroso: except desnudo oculta bugs reales
try:
    valor = 5 / 0
except:
    pass   # ¡Ni siquiera te enterarías si escribiste mal una variable!

# Traceback sin try (lo que realmente ocurrió):
# ZeroDivisionError: division by zero</code></pre></div>

      <p>
        Mantén el bloque <code>try</code> lo más corto posible y captura únicamente los tipos de excepción concretos que
        sabes manejar (como <code>ZeroDivisionError</code>, <code>ValueError</code> o <code>FileNotFoundError</code>).
        Así, si dentro de tu código existe un error real de programación como un <code>NameError</code> o un
        <code>TypeError</code> inesperado, Python te mostrará el traceback completo durante el desarrollo en lugar de
        ocultarlo en silencio detrás de un <code>except:</code> demasiado amplio.
      </p>

      <h2>3.3 Múltiples archivos faltantes y cuándo fallar en silencio con <code>pass</code></h2>
      <p>
        Cuando procesas un lote de archivos y uno de ellos no existe, capturar <code>FileNotFoundError</code> evita que
        se aborte el análisis de los archivos restantes. Si la ausencia de un archivo opcional no requiere avisar al
        usuario, puedes usar <code>pass</code> dentro del <code>except</code> como una decisión explícita de silencio.
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="analizar_libros.py" spellcheck="false">def contar_palabras(nombre_archivo):
    try:
        with open(nombre_archivo, encoding="utf-8") as f:
            contenido = f.read()
    except FileNotFoundError:
        print(f"Aviso: '{nombre_archivo}' no existe, continuando...")
    else:
        palabras = contenido.split()
        print(f"{nombre_archivo}: {len(palabras)} palabras aprox.")


for archivo in ["pi_digits.txt", "no_existe.txt", "notas.txt"]:
    contar_palabras(archivo)</textarea>
      </div>

      <p>
        En la línea 3 colocamos únicamente la apertura y lectura dentro del <code>try</code>; el conteo de palabras con
        <code>contenido.split()</code> va en el <code>else</code> de la línea 8 para no capturar por accidente errores
        distintos a la apertura del archivo. Cuando <code>for archivo in [...]</code> llega a <code>"no_existe.txt"</code>,
        la función atrapa <code>FileNotFoundError</code>, imprime un aviso informativo y permite que el bucle continúe
        procesando <code>"notas.txt"</code> sin interrumpir el lote completo.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="excepcion_as_e.py" spellcheck="false">entradas = ["42", "hola", "0"]

for texto in entradas:
    try:
        num = int(texto)
        print("100 / num =", 100 / num)
    except (ValueError, ZeroDivisionError) as err:
        print(f"Entrada inválida '{texto}': {err}")</textarea>
      </div>

      <p>
        En la línea 7 agrupamos dos excepciones en una tupla <code>(ValueError, ZeroDivisionError)</code> y capturamos la
        instancia del error en la variable <code>err</code> para inspeccionar o registrar el detalle exacto del fallo.
        De este modo, tanto una entrada no numérica como un divisor igual a cero comparten el mismo manejo limpio sin
        duplicar bloques <code>except</code> idénticos.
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

      <div class="callout">
        <div class="callout-title">No metas código de más dentro del <code>try</code></div>
        <p>
          Si pones veinte líneas dentro de <code>try:</code> y capturas <code>ValueError</code>, podrías atrapar un error
          que ocurrió diez líneas después en un cálculo distinto al que querías proteger. Usa <code>else:</code> para el
          código que depende del éxito del <code>try</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Ordena los <code>except</code> del más específico al más general</div>
        <p>
          <code>FileNotFoundError</code> es una subclase de <code>OSError</code>. Si pones <code>except OSError:</code>
          arriba de <code>except FileNotFoundError:</code>, el primero interceptará siempre el error y el segundo nunca
          se ejecutará.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>except: pass</code> solo cuando el silencio sea intencional</div>
        <p>
          Tragarse excepciones con <code>pass</code> dificulta depurar fallos reales. Úsalo únicamente para recursos
          genuinamente opcionales (como un archivo de caché que puede faltar sin afectar el programa).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>finally</code> corre incluso si hay un <code>return</code> en <code>try</code></div>
        <p>
          Si una función ejecuta <code>return</code> dentro de <code>try</code> o <code>except</code>, Python ejecuta
          igualmente el bloque <code>finally</code> justo antes de entregar el valor de retorno, asegurando que la
          limpieza siempre ocurra.
        </p>
      </div>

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
        Escribir listas o diccionarios como texto plano con <code>f.write(str(diccionario))</code> es una mala idea: al
        leer ese archivo después obtendrás un string plano en vez de un diccionario real, y si un servicio en JavaScript,
        Rust o Go intenta leerlo, no entenderá la sintaxis propia de Python (como <code>True</code> con mayúscula,
        <code>None</code> o comillas simples alrededor de las claves).
      </p>
      <p>
        Para guardar e intercambiar datos estructurados entre ejecuciones y entre distintos lenguajes de programación, la
        industria utiliza el formato estándar <strong>JSON</strong> (<em>JavaScript Object Notation</em>), soportado de
        serie mediante el módulo <code>json</code> de la biblioteca estándar sin instalar dependencias externas.
      </p>

      <h2>4.1 Equivalencias Python ↔ JSON y <code>dump/load</code> vs. <code>dumps/loads</code></h2>
      <p>
        El módulo <code>json</code> distingue dos pares de funciones según dónde quieras guardar o leer los datos:
        <strong><code>json.dump(datos, archivo)</code></strong> y <strong><code>json.load(archivo)</code></strong>
        trabajan directamente sobre un archivo abierto con <code>open()</code>; mientras que
        <strong><code>json.dumps(datos)</code></strong> y <strong><code>json.loads(texto)</code></strong> (con
        <code>s</code> de <em>string</em>) serializan o deserializan cadenas de texto en memoria para redes o APIs.
      </p>

      <table>
        <thead>
          <tr><th>Tipo en Python</th><th>Equivalente en JSON</th><th>Ejemplo en JSON</th></tr>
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

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="json_formato.py" spellcheck="false">import json

perfil = {
    "usuario": "sofía_dev",
    "nivel": 12,
    "activo": True,
    "insignias": ["lector", "escritor"],
    "ultima_mision": None,
}

texto_json = json.dumps(perfil, indent=2, ensure_ascii=False)
print("JSON en memoria:\\n" + texto_json)

with open("perfil_demo.json", "w", encoding="utf-8") as f:
    json.dump(perfil, f, indent=2, ensure_ascii=False)</textarea>
      </div>

      <p>
        Observa los dos parámetros clave en las líneas 11 y 15: <code>indent=2</code> formatea el JSON con sangría legible
        en lugar de aplastarlo en una sola línea, y <code>ensure_ascii=False</code> permite conservar caracteres como la
        <code>í</code> de <code>"sofía_dev"</code> intactos en UTF-8 en lugar de escaparlos como <code>\\u00ed</code>.
        Para configuraciones editables por humanos, combinar ambos parámetros es una práctica estándar indispensable.
      </p>
      <p>
        Además, nota cómo <code>True</code> pasó a <code>true</code> y <code>None</code> pasó a <code>null</code> al
        convertirse al estándar JSON. En este libro, el sistema de archivos virtual guarda estos archivos <code>.json</code>
        en el <code>localStorage</code> del navegador para que sobrevivan incluso si recargas la página, permitiéndote
        probar la persistencia real entre sesiones como si trabajaras en disco.
      </p>

      <h2>4.2 Error deliberado: archivo JSON corrupto (<code>json.JSONDecodeError</code>)</h2>
      <p>
        Si un archivo <code>.json</code> quedó vacío, fue editado a mano con comillas simples o tiene una coma colgante al
        final, <code>json.load()</code> no puede parsearlo y lanza <code>json.JSONDecodeError</code> (que hereda de
        <code>ValueError</code>):
      </p>

      <div class="code-block"><pre><code>import json
json.loads("{'nombre': 'Ana'}")   # JSON exige comillas dobles ""

# Traceback (most recent call last):
#   ...
# json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2</code></pre></div>

      <p>
        El mensaje indica la línea y columna exacta donde se rompió el formato JSON. En producción conviene capturar tanto
        <code>FileNotFoundError</code> como <code>json.JSONDecodeError</code> al leer archivos externos, ya que nunca
        puedes garantizar que un archivo generado fuera de tu programa esté intacto o bien formado.
      </p>

      <h2>4.3 Patrón real: cargar si existe o crear y guardar, más refactorización</h2>
      <p>
        Combinando <code>try-except</code> con <code>json.load()</code> y <code>json.dump()</code> implementamos el
        patrón clásico de recordar al usuario entre ejecuciones, y luego lo refactorizamos en funciones pequeñas de una
        sola responsabilidad:
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="recordar_usuario.py" spellcheck="false">import json

archivo = "usuario_sesion.json"
try:
    with open(archivo, encoding="utf-8") as f:
        nombre = json.load(f)
except (FileNotFoundError, json.JSONDecodeError):
    nombre = input("¿Cómo te llamas? ").strip()
    with open(archivo, "w", encoding="utf-8") as f:
        json.dump(nombre, f, ensure_ascii=False)
    print(f"¡Te recordaré cuando vuelvas, {nombre}!")
else:
    print(f"¡Bienvenido de nuevo, {nombre}!")</textarea>
      </div>

      <p>
        En la línea 7 protegemos tanto el caso de primera ejecución (<code>FileNotFoundError</code>) como el de un archivo
        dañado (<code>JSONDecodeError</code>). Si ocurre cualquiera de los dos, pedimos el nombre con <code>input()</code>,
        abrimos el archivo en modo <code>"w"</code> y guardamos el dato con <code>json.dump()</code>. Si ya existía y era
        válido, salta al <code>else</code> de la línea 12 y saluda directamente sin volver a pedir el nombre.
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="refactor_json.py" spellcheck="false">import json

def obtener_nombre_guardado(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return None

def guardar_nombre(ruta, nombre):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(nombre, f, ensure_ascii=False)

ruta = "usuario_ref.json"
usuario = obtener_nombre_guardado(ruta)
if usuario:
    print(f"Hola de nuevo, {usuario}.")
else:
    nuevo = input("Nuevo usuario: ").strip()
    guardar_nombre(ruta, nuevo)
    print(f"Guardado: {nuevo}")</textarea>
      </div>

      <p>
        Al dividir la lógica en <code>obtener_nombre_guardado</code> y <code>guardar_nombre</code>, cada función tiene una
        única tarea clara y puede probarse por separado de forma independiente. Si mañana decides cambiar el almacenamiento
        de un archivo JSON local a una base de datos o a una API remota, solo tendrás que actualizar esas dos funciones
        pequeñas sin tocar el flujo principal de bienvenida.
      </p>
      <p>
        Además, nota cómo <code>obtener_nombre_guardado</code> devuelve <code>None</code> cuando el archivo falta o está
        corrupto, permitiendo que el código llamador decida con un simple <code>if usuario:</code> si muestra el saludo o
        solicita un registro nuevo.
      </p>

      <h3>Demo interactiva: Mini base de datos JSON</h3>
      <p>
        Edita o agrega datos de un diccionario, guárdalos con <code>json.dump()</code> en <code>perfil.json</code> y recárgalos con <code>json.load()</code>.
      </p>
      <div id="m9-json-db" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">Las tuplas se convierten en listas al pasar por JSON</div>
        <p>
          JSON solo tiene arreglos (<code>array</code>), no distingue entre <code>list</code> y <code>tuple</code>. Si
          guardas <code>(10, 20)</code> con <code>json.dump()</code>, al cargarlo de vuelta obtendrás <code>[10, 20]</code>;
          si tu programa necesita una tupla inmutable después, reconviértela con <code>tuple(...)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Las claves de un diccionario JSON siempre se vuelven <code>str</code></div>
        <p>
          Si guardas <code>{1: "uno"}</code> en JSON, las claves se serializan como <code>{"1": "uno"}</code> porque el
          estándar JSON solo permite strings como nombres de propiedad dentro de un objeto.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Objetos personalizados o fechas lanzan <code>TypeError: not JSON serializable</code></div>
        <p>
          <code>json.dump()</code> no sabe convertir directamente instancias de clases propias ni objetos <code>date</code>.
          Conviértelos antes a diccionarios de tipos básicos o strings (por ejemplo con <code>.isoformat()</code> para
          fechas).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No confundas <code>dump</code> con <code>dumps</code></div>
        <p>
          Si pasas un archivo abierto a <code>json.dumps(datos, f)</code> o un solo argumento a <code>json.dump(datos)</code>,
          Python lanzará <code>TypeError</code>. Recuerda: la <code>s</code> final es siempre para <em>string</em>, y las
          versiones sin <code>s</code> trabajan con archivos.
        </p>
      </div>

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
