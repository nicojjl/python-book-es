window.MOD17_DATA = [
  {
    id: "m17-leccion-1",
    title: "Lección 1. Texto, Unicode y bytes",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Texto, Unicode y bytes</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m16-proyecto-minibanco-v4">Mini Banco v4 (M16)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Distinguir puntos de código Unicode (<code>str</code>) frente a secuencias codificadas en disco (<code>bytes</code>).</li>
      <li>Diagnosticar y capturar <code>UnicodeDecodeError</code> y <code>UnicodeEncodeError</code> con codificación explícita.</li>
      <li>Normalizar tildes compuestas y descompuestas con <code>unicodedata.normalize</code> y <code>.casefold()</code>.</li>
    </ul>
  </div>
</section>

<p>Imagina que descargas la nómina de socios de una cooperativa agrícola en Temuco o el padrón de una feria en Bogotá y, al abrir el archivo en Python, aparece <code>ConcepcÃ³n</code> en lugar de <code>Concepción</code> o salta un <code>UnicodeDecodeError</code> antes de leer la primera fila. Ese problema no es un fallo misterioso de Python: ocurre cuando se confunde el <strong>texto abstracto</strong> (<code>str</code>) con su <strong>representación en disco</strong> (<code>bytes</code>). En esta lección construirás el modelo mental exacto para codificar, decodificar y normalizar texto en español sin sorpresas.</p>

<h2>1. Modelo mental: puntos de código (<code>str</code>) frente a <code>bytes</code></h2>
<p>En Python 3, una cadena <code>str</code> es una secuencia inmutable de <strong>puntos de código Unicode</strong>: cada letra, tilde, signo de puntuación o emoji del mundo tiene un identificador numérico único (por ejemplo, <code>U+00F1</code> para <code>ñ</code> y <code>U+00E9</code> para <code>é</code>). En cambio, un objeto <code>bytes</code> es una secuencia de enteros entre 0 y 255 lista para guardarse en disco o viajar por la red. La frontera entre ambos mundos es explícita: <code>.encode("utf-8")</code> traduce texto a bytes, y <code>.decode("utf-8")</code> traduce bytes a texto.</p>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿cuántos caracteres tiene <code>"Valparaíso"</code> y cuántos bytes ocupa en UTF-8 frente a Latin-1?</p></details>
<div class="code-playground" data-filename="unicode_bytes_modelo.py">
  <textarea class="code-editor" spellcheck="false">ciudad = "Valparaíso"
utf8 = ciudad.encode("utf-8")
latin1 = ciudad.encode("latin-1")

print("Caracteres (str):", len(ciudad))
print("Bytes en UTF-8:  ", len(utf8), list(utf8))
print("Bytes en Latin-1:", len(latin1), list(latin1))
print("Punto de codigo de i con tilde:", hex(ord("í")))
print("Decodificado:", utf8.decode("utf-8"))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Regla de oro de fronteras:</strong> decodifica a <code>str</code> apenas los bytes entren a tu programa (al leer un archivo o respuesta HTTP), procesa siempre en <code>str</code> y codifica a <code>bytes</code> solo al salir.
</div>

<p>Comprender esta separación evita una de las fuentes más persistentes de errores silenciosos en sistemas latinoamericanos. Cuando recibes un archivo CSV de una municipalidad en Concepción, un padrón de estudiantes en Medellín o una planilla de ventas en Ciudad de México, el archivo en disco no contiene «letras»: contiene únicamente una secuencia de bytes. Si no conoces qué tabla de codificación se usó al grabarlo, interpretar esos bytes con la tabla equivocada puede producir dos resultados distintos: un <code>UnicodeDecodeError</code> inmediato (si la secuencia viola las reglas de UTF-8) o, peor aún, <em>mojibake</em> silencioso (cuando lees UTF-8 usando <code>latin-1</code>, que acepta cualquier byte entre 0 y 255 sin quejarse, pero convierte cada carácter multibyte en dos símbolos corruptos como <code>Ã±</code> o <code>Ã¡</code>).</p>
<p>En entornos profesionales la disciplina es siempre la misma: declara <code>encoding="utf-8"</code> de forma explícita en toda llamada a <code>open()</code>, <code>Path.read_text()</code> o <code>Path.write_text()</code>, porque el valor por defecto del sistema operativo todavía varía entre Linux, macOS y algunas configuraciones de Windows. Si necesitas inspeccionar exactamente qué bytes llegaron por la red o desde un archivo legado, imprime los primeros octetos en hexadecimal con <code>crudo[:16].hex(" ")</code>: los caracteres UTF-8 con tilde en español comienzan típicamente con el byte <code>c3</code>, mientras que en <code>latin-1</code> aparecen como un único byte entre <code>c0</code> y <code>ff</code>.</p>
<h2>2. Trampas reales: <code>UnicodeDecodeError</code> y <code>UnicodeEncodeError</code></h2>
<p>Cuando un sistema antiguo de facturación en Windows guarda un archivo en <code>latin-1</code> o <code>cp1252</code> y tu script intenta leerlo como <code>utf-8</code>, los bytes de tildes y eñes no forman secuencias UTF-8 válidas y Python detiene la ejecución con <code>UnicodeDecodeError</code>. A la inversa, si intentas codificar un carácter que no existe en una codificación limitada (como el símbolo del euro o un emoji en <code>ascii</code>), obtienes <code>UnicodeEncodeError</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Leer bytes Latin-1 como UTF-8:</strong> en Python 3.12, ejecutar <code>"ñoño".encode("latin-1").decode("utf-8")</code> falla con la salida real: <code>UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte</code>. Nunca «adivines» ignorando errores con <code>errors="ignore"</code> en datos financieros porque borrarías letras sin aviso; verifica la codificación de origen.
</div>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿qué ocurre al intentar codificar <code>"Café €"</code> en <code>ascii</code>? Ejecuta este bloque para ver el error real y su captura controlada.</p></details>
<div class="code-playground" data-filename="errores_codificacion.py">
  <textarea class="code-editor" spellcheck="false">crudo_latin = "niño".encode("latin-1")
try:
    print(crudo_latin.decode("utf-8"))
except UnicodeDecodeError as err:
    print("Error real de decodificacion:", type(err).__name__, "->", err.reason)

try:
    "Café €".encode("ascii")
except UnicodeEncodeError as err:
    print("Error real de codificacion:", type(err).__name__, "->", err.reason)

print("Lectura correcta:", crudo_latin.decode("latin-1"))</textarea>
</div>

<h2>3. Normalización Unicode (<code>NFC</code> vs <code>NFD</code>) y <code>casefold()</code></h2>
<p>Un mismo carácter visual como <code>é</code> o <code>ñ</code> puede representarse en Unicode de dos formas completamente distintas: <strong>compuesta (NFC)</strong>, usando un solo punto de código (<code>U+00E9</code>), o <strong>descompuesta (NFD)</strong>, usando la letra base <code>e</code> seguida de la marca combinante de tilde (<code>U+0065</code> + <code>U+0301</code>). Aunque en pantalla se ven idénticas, para Python sus longitudes y su igualdad directa con <code>==</code> difieren. Esto ocurre con frecuencia al recibir nombres de archivos creados en macOS (que históricamente usa NFD) y compararlos contra bases de datos en Linux o Windows (que usan NFC).</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Cadenas «idénticas» que dan <code>False</code>:</strong> en Python 3.12, <code>"caf\\u00e9" == "cafe\\u0301"</code> imprime <code>False</code>, mientras <code>len("caf\\u00e9")</code> es <code>4</code> y <code>len("cafe\\u0301")</code> es <code>5</code>. Además, para comparaciones sin distinción de mayúsculas en texto internacional, <code>.lower()</code> no siempre basta (por ejemplo, la letra alemana <code>"ß".lower()</code> sigue siendo <code>"ß"</code>, mientras <code>"ß".casefold()</code> produce <code>"ss"</code>).
</div>
<p>La biblioteca estándar incluye <code>unicodedata.normalize("NFC", texto)</code> para unificar representaciones antes de comparar, indexar en un diccionario o guardar en disco. Y si necesitas comparar nombres ignorando tildes, descomponer a <code>NFD</code> y filtrar las marcas de categoría <code>"Mn"</code> (<em>Nonspacing Mark</em>) seguido de <code>.casefold()</code> es el patrón limpio y determinista.</p>
<div class="code-playground" data-filename="normalizacion_unicode.py">
  <textarea class="code-editor" spellcheck="false">import unicodedata

compuesta = "caf\\\\u00e9"
descompuesta = "cafe\\\\u0301"
print("Iguales sin normalizar:", compuesta == descompuesta)
print("Longitudes:", len(compuesta), "vs", len(descompuesta))

nfc_a = unicodedata.normalize("NFC", compuesta)
nfc_b = unicodedata.normalize("NFC", descompuesta)
print("Iguales tras NFC:", nfc_a == nfc_b, "len:", len(nfc_b))

print("lower vs casefold en ß:", "straße".lower() == "STRASSE".lower(), "vs", "straße".casefold() == "STRASSE".casefold())</textarea>
</div>

<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> Partiendo del <code>IndiceCuentas</code> del Módulo 16, el extracto de texto que importaremos en Mini Banco v5 puede llegar con glosas mezclando NFC y NFD (por ejemplo, <code>"Depo\\u0301sito"</code> vs <code>"Depósito"</code>). Normalizar cada glosa a <code>NFC</code> al ingerirla evita duplicados silenciosos en el índice y reportes desalineados.
</div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué diferencia esencial existe entre <code>str</code> y <code>bytes</code> en Python 3?</p>
  <label class="quiz-option" data-feedback="¡Exacto! str es texto abstracto y bytes es su representación binaria codificada."><input type="radio" name="m17l1q1" value="a" /> <code>str</code> almacena puntos de código Unicode y <code>bytes</code> almacena enteros de 0 a 255.</label>
  <label class="quiz-option" data-feedback="Incorrecto: bytes guarda cualquier secuencia de octetos; UTF-8 representa tildes con 2 bytes."><input type="radio" name="m17l1q1" value="b" /> <code>bytes</code> solo acepta letras inglesas y nunca puede guardar tildes.</label>
  <label class="quiz-option" data-feedback="Incorrecto: en Python 3, 'a' == b'a' siempre es False."><input type="radio" name="m17l1q1" value="c" /> Son equivalentes y Python los convierte automáticamente al usar <code>==</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">2. Repaso M16: si normalizas las claves de cuentas a <code>NFC</code> antes de insertarlas en un diccionario (tabla hash), ¿cuál es el costo promedio de consultar una cuenta por clave?</p>
  <label class="quiz-option" data-feedback="Incorrecto: recorrer todas las cuentas sería búsqueda lineal, no tabla hash."><input type="radio" name="m17l1q2" value="a" /> O(n) porque recorre todas las cuentas.</label>
  <label class="quiz-option" data-feedback="¡Correcto! La normalización garantiza que dos claves equivalentes generen exactamente el mismo hash en O(1) promedio."><input type="radio" name="m17l1q2" value="b" /> O(1) promedio gracias a la tabla hash del diccionario.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los diccionarios en Python no ordenan las claves al insertar."><input type="radio" name="m17l1q2" value="c" /> O(n log n) por el ordenamiento interno.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. Tienes dos cadenas: <code>a = 'ma\\u00f1ana'</code> y <code>b = 'man\\u0303ana'</code>. ¿Cómo las comparas correctamente en español?</p>
  <label class="quiz-option" data-feedback="Incorrecto: .lower() no unifica formas compuestas (NFC) y descompuestas (NFD)."><input type="radio" name="m17l1q3" value="a" /> Usando <code>a.lower() == b.lower()</code> directamente.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Unifica la forma Unicode y aplica plegado de mayúsculas completo."><input type="radio" name="m17l1q3" value="b" /> Aplicando <code>unicodedata.normalize('NFC', s).casefold()</code> a ambas antes de comparar.</label>
  <label class="quiz-option" data-feedback="Incorrecto: en NFD la ñ ocupa 2 puntos de código y las longitudes no coinciden."><input type="radio" name="m17l1q3" value="c" /> Comparando <code>len(a) == len(b)</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) <code>str</code> representa puntos de código Unicode; <code>bytes</code> representa octetos en disco o red. (2) Usa <code>.encode("utf-8")</code> al salir y <code>.decode("utf-8")</code> al entrar. (3) <code>UnicodeDecodeError</code> indica desajuste entre la codificación real del archivo y la asumida. (4) <code>unicodedata.normalize("NFC", s)</code> resuelve diferencias invisibles entre tildes compuestas y descompuestas. (5) Prefiere <code>.casefold()</code> sobre <code>.lower()</code> al comparar texto sin distinguir mayúsculas.<br>
  <strong>Qué sigue:</strong> en la Lección 2 aprenderás a formatear reportes tabulares con <span lang="en">f-strings</span> avanzados, ajustar párrafos con <code>textwrap</code> y comparar diferencias con <code>difflib</code>.
</div>

<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e17-2"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-1-2"></div>
`
  },
  {
    id: "m17-l2",
    title: "Lección 2. Formato avanzado y comparación de texto",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. Formato avanzado y comparación de texto</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-leccion-1">Unicode y bytes (M17-L1)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Construir tablas alineadas y cifras con separador de miles usando el mini-lenguaje de <span lang="en">f-strings</span>.</li>
      <li>Envolver párrafos y acortar glosas largas respetando palabras mediante <code>textwrap</code>.</li>
      <li>Sugerir coincidencias aproximadas y generar diffs legibles con <code>difflib</code>.</li>
    </ul>
  </div>
</section>

<p>Un dato correcto presentado en una salida caótica —columnas chuecas, montos sin separador de miles o párrafos que desbordan la consola— cuesta horas de revisión en cualquier equipo de operaciones. Piensa en una boleta de almacén en Valdivia o una cartola bancaria en Lima: alinear textos a la izquierda, cifras a la derecha, envolver glosas largas sin cortar palabras y mostrar qué cambió entre dos versiones de un contrato son tareas diarias que la biblioteca estándar de Python resuelve sin instalar nada.</p>

<h2>1. Mini-lenguaje de formato en <span lang="en">f-strings</span></h2>
<p>Después de los dos puntos dentro de una llave (<code>{valor:especificacion}</code>), Python ofrece un mini-lenguaje preciso para controlar relleno, alineación (<code>&lt;</code> izquierda, <code>&gt;</code> derecha, <code>^</code> centrado), ancho mínimo, signo, separador de miles (<code>,</code>) y precisión decimal (<code>.2f</code>). Así evitas sumar espacios a mano con <code>" " * n</code> y garantizas columnas perfectamente rectas con fuentes monoespaciadas.</p>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿hacia qué lado se alinea por defecto un texto frente a un número si solo indicas el ancho <code>{x:10}</code>?</p></details>
<div class="code-playground" data-filename="fstrings_tabla.py">
  <textarea class="code-editor" spellcheck="false">productos = [
    ("Café grano 500g", 2, 6450),
    ("Pan amasado", 4, 950),
    ("Queso mantecoso", 1, 4890),
]
print(f"{'Producto':<18} {'Cant':>4} {'Subtotal':>10}")
print("-" * 34)
total = 0
for nombre, cant, precio in productos:
    sub = cant * precio
    total += sub
    print(f"{nombre:<18} {cant:>4d} {sub:>10,d}")
print("-" * 34)
print(f"{'TOTAL':<23} {total:>10,d}")</textarea>
</div>

<div id="m17-format-lab" class="viz-card"></div>

<div class="callout callout-trap">
  <strong>Trampa 1 — Especificador incompatible con el tipo:</strong> si aplicas formato decimal <code>:.2f</code> a una cadena (<code>f"{'1200':.2f}"</code>), Python 3.12 lanza <code>ValueError: Unknown format code 'f' for object of type 'str'</code>. Convierte primero a <code>int</code> o <code>float</code> (o usa <code>Decimal</code> en finanzas) antes de formatear.
</div>

<p>Dominar el mini-lenguaje de formato te ahorra escribir lógica frágil de concatenación cada vez que generas boletas, reportes diarios de caja, recibos de transferencia o tablas de diagnóstico en consola. Fíjate en el orden estricto de los componentes dentro de la especificación de formato: primero el carácter de relleno y la alineación (<code>&lt;</code>, <code>&gt;</code>, <code>^</code>), luego el signo (<code>+</code> para mostrar siempre el signo en variaciones financieras), después el ancho total de columna, el separador de miles (<code>,</code> o <code>_</code>), la precisión decimal (<code>.2f</code>) y finalmente el código de tipo (<code>d</code>, <code>f</code>, <code>s</code>, <code>%</code>). Por ejemplo, <code>f"{0.045:+.1%}"</code> produce <code>"+4.5%"</code> en una sola expresión legible.</p>
<p>En reportes financieros de Chile, Perú o Colombia donde las cifras enteras superan con facilidad el millón, alinear los montos a la derecha con separador de miles permite comparar órdenes de magnitud de un solo vistazo: las unidades, decenas y centenas quedan en la misma vertical y cualquier error de un cero extra salta a la vista de inmediato. Además, el ancho y la precisión también pueden ser variables dinámicas anidadas (<code>f"{valor:>{ancho},d}"</code>), lo que permite adaptar automáticamente el ancho de una tabla al título más largo de tus datos sin recalcular espacios a mano.</p>
<p>Un detalle práctico importante al alinear texto en español: el ancho de columna en <span lang="en">f-strings</span> cuenta puntos de código Unicode, por lo que si una cadena llega en forma descompuesta (NFD), una sola letra con tilde ocupará dos posiciones lógicas y desplazará la columna un espacio hacia la izquierda. Por eso, normalizar a <code>NFC</code> antes de formatear tablas es una buena práctica que conecta directamente la Lección 1 con esta lección.</p>
<h2>2. Ajuste de párrafos y glosas con <code>textwrap</code></h2>
<p>Al escribir plantillas multilínea dentro de funciones indentadas, las comillas triples arrastran los espacios de sangría del código fuente. <code>textwrap.dedent()</code> elimina la sangría común sin tocar el contenido; <code>textwrap.fill(texto, width=40)</code> envuelve párrafos respetando límites de palabra; y <code>textwrap.shorten(texto, width=28, placeholder="...")</code> recorta glosas demasiado largas para que nunca rompan una tabla de ancho fijo.</p>
<div class="code-playground" data-filename="textwrap_demo.py">
  <textarea class="code-editor" spellcheck="false">import textwrap

plantilla = textwrap.dedent("""
    Transferencia recibida desde Cooperativa del Sur
    para pago de cuota mensual de equipamiento.
""").strip()

print("=== Párrafo ajustado a 34 columnas ===")
print(textwrap.fill(plantilla, width=34))
print("=== Glosa acortada a 28 columnas ===")
print(textwrap.shorten(plantilla, width=28, placeholder="..."))</textarea>
</div>

<div class="callout callout-trap">
  <strong>Trampa 2 — <code>width</code> más pequeño que <code>placeholder</code>:</strong> en Python 3.12, llamar a <code>textwrap.shorten("Hola mundo", width=2, placeholder="...")</code> falla con <code>ValueError: placeholder too large for max width</code>. Además, si una palabra sola supera <code>width</code>, <code>shorten()</code> devuelve solo el <code>placeholder</code>.
</div>

<p>Cuando combines <code>textwrap.dedent()</code> con plantillas de correos o informes largos, recuerda que <code>dedent()</code> elimina solo los espacios comunes a todas las líneas no vacías; si mezclas tabulaciones y espacios en el mismo bloque, el cálculo de sangría puede quedar desigual. Mantener siempre cuatro espacios consistentes garantiza salidas limpias.</p>
<h2>3. Comparación de texto y sugerencias con <code>difflib</code></h2>
<p>Cuando un usuario escribe <code>"Valparaso"</code> en un buscador o necesitas auditar qué líneas cambiaron entre la versión 1 y la versión 2 de un archivo de configuración, el módulo estándar <code>difflib</code> ofrece dos herramientas inmediatas: <code>get_close_matches(palabra, candidatos, n=3, cutoff=0.6)</code> para sugerir correcciones deterministas por similitud de secuencias, y <code>unified_diff(antes, despues, lineterm="")</code> para generar diferencias en el mismo formato estándar que <code>git diff</code>.</p>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿qué líneas marcará <code>unified_diff</code> con <code>-</code> y cuáles con <code>+</code> al comparar dos versiones de una lista de tarifas?</p></details>
<div class="code-playground" data-filename="difflib_demo.py">
  <textarea class="code-editor" spellcheck="false">import difflib

comunas = ["Valparaíso", "Viña del Mar", "Concepción", "Antofagasta", "Temuco"]
print("Sugerencias para 'Valparaso':", difflib.get_close_matches("Valparaso", comunas, n=2, cutoff=0.6))

v1 = ["tarifa_base=1200", "comision=0.02", "moneda=CLP"]
v2 = ["tarifa_base=1200", "comision=0.015", "moneda=CLP", "tope=500000"]
diff = list(difflib.unified_diff(v1, v2, fromfile="v1.cfg", tofile="v2.cfg", lineterm=""))
for linea in diff:
    print(linea)</textarea>
</div>

<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> En Mini Banco v5, las cartolas de clientes tienen glosas de longitud variable y montos de hasta siete cifras. Combinar <span lang="en">f-strings</span> alineados (<code>:&lt;10</code>, <code>:&gt;12,d</code>) con <code>textwrap.shorten</code> garantiza que el reporte final de Mini Banco v5 se imprima impecable incluso con descripciones de 90 caracteres.
</div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué produce <code>f'{4500:>8,d}'</code> en Python 3.12?</p>
  <label class="quiz-option" data-feedback="¡Exacto! &gt; alinea a la derecha, 8 fija el ancho y ,d agrega separador de miles entero."><input type="radio" name="m17l2q1" value="a" /> <code>'   4,500'</code> (alineado a la derecha en 8 caracteres con separador de miles).</label>
  <label class="quiz-option" data-feedback="Incorrecto:  es izquierda; &gt; alinea a la derecha."><input type="radio" name="m17l2q1" value="b" /> <code>'4,500   '</code> (alineado a la izquierda).</label>
  <label class="quiz-option" data-feedback="Incorrecto: d formatea enteros, no flotantes."><input type="radio" name="m17l2q1" value="c" /> <code>'4500.00'</code> con dos decimales.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">2. Repaso M16: si quieres mostrar el Top-3 de movimientos de mayor monto en una tabla formateada a partir de 50.000 registros sin ordenar todo el historial, ¿qué estructura de M16 conviene usar antes de formatear?</p>
  <label class="quiz-option" data-feedback="Incorrecto: extraer los 3 mayores con una lista enlazada no reduce las comparaciones."><input type="radio" name="m17l2q2" value="a" /> Una lista enlazada simple recorriendo desde la cabeza.</label>
  <label class="quiz-option" data-feedback="¡Correcto! Mantienes un min-heap de tamaño 3 y solo formateas esos 3 registros finales."><input type="radio" name="m17l2q2" value="b" /> Un montículo (<code>heapq</code>) de tamaño k en O(n log k).</label>
  <label class="quiz-option" data-feedback="Incorrecto: la búsqueda binaria requiere que la lista ya esté ordenada."><input type="radio" name="m17l2q2" value="c" /> Una búsqueda binaria sobre la lista desordenada.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. ¿Qué hace <code>textwrap.shorten('Pago de arriendo mensual', width=16, placeholder='...')</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: shorten() nunca corta palabras por la mitad."><input type="radio" name="m17l2q3" value="a" /> Corta a la mitad la palabra <code>'arriendo'</code>.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Encaja las palabras completas que caben junto al placeholder."><input type="radio" name="m17l2q3" value="b" /> Devuelve <code>'Pago de...'</code> respetando límites de palabra dentro de 16 caracteres.</label>
  <label class="quiz-option" data-feedback="Incorrecto: shorten() normaliza espacios y solo falla si placeholder excede width."><input type="radio" name="m17l2q3" value="c" /> Lanza <code>ValueError</code> porque el texto tiene espacios.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) El mini-lenguaje de <span lang="en">f-strings</span> (<code>:&lt;</code>, <code>:&gt;</code>, <code>:^</code>, <code>:,</code>, <code>:.2f</code>) construye tablas alineadas sin concatenar espacios a mano. (2) Evita aplicar códigos numéricos a cadenas para prevenir <code>ValueError</code>. (3) <code>textwrap.dedent</code>, <code>fill</code> y <code>shorten</code> limpian y ajustan texto multilínea respetando palabras. (4) <code>difflib.get_close_matches</code> sugiere correcciones y <code>unified_diff</code> compara versiones línea a línea. (5) Todas estas utilidades son deterministas y parte de la biblioteca estándar.<br>
  <strong>Qué sigue:</strong> en la Lección 3 entrarás a las expresiones regulares (<code>re</code>) para buscar y validar patrones complejos en texto libre.
</div>

<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e17-1"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-2-2"></div>
`
  },
  {
    id: "m17-leccion-2",
    title: "Lección 3. Expresiones regulares I: patrones y búsqueda",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. Expresiones regulares I: patrones y búsqueda</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-l2">Formato avanzado (M17-L2)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Construir patrones regex con clases de caracteres, cuantificadores y anclas usando raw strings <code>r"..."</code>.</li>
      <li>Elegir correctamente entre <code>search</code>, <code>match</code>, <code>fullmatch</code>, <code>findall</code> y <code>finditer</code>.</li>
      <li>Probar patrones frente a cadenas válidas e inválidas evitando falsos positivos y <code>re.error</code>.</li>
    </ul>
  </div>
</section>

<p>Cuando necesitas extraer todos los correos de una planilla de inscritos, validar si un número de teléfono chileno o una patente vehicular cumple el formato oficial, o localizar fechas dentro de un texto libre, encadenar decenas de <code>.split()</code> e <code>if</code> se vuelve frágil e ilegible. Las <strong>expresiones regulares (regex)</strong> son un lenguaje compacto para describir patrones de texto. En Python se usan mediante el módulo estándar <code>re</code> y conviene aprenderlas paso a paso con un modelo mental claro.</p>

<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>Al deslizar <code>r"[A-Z]2-\\d3"</code> sobre <code>"CL-042, CL-908 y C-12"</code>, ¿cuántas coincidencias encontrará <code>re.findall</code>?</p></details>
<h2>1. Modelo mental: una plantilla que se desliza sobre el texto</h2>
<p>Piensa en una expresión regular como una <strong>plantilla transparente con casillas</strong> que el motor <code>re</code> desliza de izquierda a derecha sobre la cadena, intentando hacer coincidir cada casilla con el carácter debajo. Cada construcción básica responde a una pregunta concreta:</p>
<ul>
  <li><strong>Clases de caracteres:</strong> <code>\\d</code> coincide con un dígito (<code>0–9</code>), <code>\\w</code> con letras/dígitos/guion bajo, <code>\\s</code> con espacios, y <code>[A-Z]</code> con cualquier mayúscula ASCII. Negar con <code>[^0-9]</code> coincide con todo lo que NO sea dígito.</li>
  <li><strong>Cuantificadores:</strong> <code>+</code> exige 1 o más repeticiones; <code>*</code> acepta 0 o más; <code>?</code> hace el elemento opcional (0 o 1); <code>{n}</code> y <code>{m,n}</code> fijan cantidades exactas o rangos.</li>
  <li><strong>Anclas:</strong> <code>^</code> ancla al inicio, <code>$</code> al final y <code>\\b</code> a un borde de palabra (útil para que <code>\\bsol\\b</code> coincida con <code>"sol"</code> pero no con <code>"girasol"</code>).</li>
</ul>
<p><strong>Traza mínima:</strong> al deslizar <code>r"\\b[A-Z]{2}-\\d{3}\\b"</code> sobre <code>"Pedido AB-402 y X-9"</code>, el motor descarta <code>"Pedido "</code>, alinea <code>AB</code> con <code>[A-Z]{2}</code>, el guion <code>-</code> literal y <code>402</code> con <code>\\d{3}</code>, logrando una coincidencia exacta en los índices <code>7..13</code>; luego descarta <code>X-9</code> porque solo tiene 1 letra y 1 dígito.</p>
<div class="code-playground" data-filename="regex_basicos.py">
  <textarea class="code-editor" spellcheck="false">import re

texto = "Boletas emitidas: CL-042, CL-908 y código inválido C-12."
patron = r"\\b[A-Z]{2}-\\d{3}\\b"
print("Coincidencias con findall:", re.findall(patron, texto))

for m in re.finditer(patron, texto):
    print(f"Hallado {m.group()!r} en posiciones {m.span()}")</textarea>
</div>

<div id="m17-regex-tester" class="viz-card"></div>

<p>Cuando diseñes tu primera expresión regular para un caso real —por ejemplo, validar códigos de boleta, números de pedido o correos de asistentes a una feria tecnológica—, evita escribir un patrón enorme de una sola vez. Construye el patrón por piezas pequeñas y pruébalo siempre contra <strong>dos listas separadas</strong>: una lista de ejemplos válidos que <em>deben</em> coincidir y una lista de ejemplos mal formados que <em>no deben</em> coincidir (cadenas vacías, caracteres sobrantes al inicio o al final, dígitos de más o de menos, espacios perdidos). Un patrón demasiado permisivo como <code>r".+@.+"</code> pasa todas las pruebas positivas, pero deja pasar textos rotos como <code>"@@@ sin dominio"</code>.</p>
<p>Otra distinción clave para escribir patrones mantenibles es entender cuándo usar el carácter comodín punto (<code>.</code>) y cuándo usar una clase explícita. El punto coincide con prácticamente cualquier carácter salvo el salto de línea, lo que suele ser demasiado amplio cuando en realidad solo quieres aceptar dígitos (<code>\\d</code>), letras específicas (<code>[A-Z]</code>) o caracteres permitidos en un identificador (<code>[A-Za-z0-9_-]</code>). Cuanto más precisa sea tu clase de caracteres, menos falsos positivos aparecerán en producción y más rápido trabajará el motor de expresiones regulares.</p>
<p>Si vas a reutilizar el mismo patrón dentro de un bucle sobre miles de registros, compílalo una sola vez fuera del bucle con <code>patron = re.compile(r"...")</code>. Además de evitar búsquedas repetidas en la caché interna del módulo <code>re</code>, un objeto compilado lleva un nombre descriptivo en tu código (como <code>PATRON_CORREO</code> o <code>PATRON_PATENTE</code>) que documenta su propósito para cualquier persona que lea el archivo meses después.</p>
<h2>2. <code>search</code> vs <code>match</code> vs <code>fullmatch</code> y <code>findall</code> vs <code>finditer</code></h2>
<p>Elegir la función equivocada de <code>re</code> es la causa más común de falsos positivos y falsos negativos:</p>
<ul>
  <li><code>re.search(patron, texto)</code> busca la <strong>primera coincidencia en cualquier posición</strong> del texto.</li>
  <li><code>re.match(patron, texto)</code> solo intenta coincidir desde el <strong>índice 0</strong> (ignora lo que venga después).</li>
  <li><code>re.fullmatch(patron, texto)</code> exige que la <strong>cadena completa</strong> cumpla el patrón de principio a fin: es la función ideal para <strong>validar formularios</strong> (patentes, RUT, teléfonos).</li>
  <li><code>re.findall()</code> devuelve una lista de cadenas en memoria; <code>re.finditer()</code> devuelve un iterador perezoso de objetos <code>Match</code> con <code>.group()</code>, <code>.start()</code>, <code>.end()</code> y <code>.span()</code>, ideal para textos grandes o cuando necesitas las posiciones exactas.</li>
</ul>
<div class="code-playground" data-filename="regex_funciones.py">
  <textarea class="code-editor" spellcheck="false">import re

codigo = "ID: 2026-CL"
print("search('\\d{4}'):", re.search(r"\\d{4}", codigo).group())
print("match('\\d{4}'): ", re.match(r"\\d{4}", codigo))
print("fullmatch valid:", bool(re.fullmatch(r"\\d{4}-[A-Z]{2}", "2026-CL")))
print("fullmatch extra:", bool(re.fullmatch(r"\\d{4}-[A-Z]{2}", "2026-CL!!!")))</textarea>
</div>

<h2>3. Trampas clásicas con salida real en Python 3.12</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Olvidar el prefijo <code>r"..."</code> (raw string):</strong> sin <code>r</code>, Python interpreta <code>"\\b"</code> como el carácter de retroceso ASCII (backspace <code>\\x08</code>) antes de que <code>re</code> lo vea. Así, <code>re.findall("\\bsol\\b", "el sol sale")</code> devuelve <code>[]</code> (lista vacía), mientras que <code>re.findall(r"\\bsol\\b", "el sol sale")</code> devuelve <code>['sol']</code>. Escribe <strong>siempre</strong> tus patrones como raw strings <code>r"..."</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Confundir <code>match</code> con validación completa y cometer <code>re.error</code>:</strong> usar <code>re.match(r"\\d4", "2026abc")</code> devuelve un <code>Match</code> válido aunque sobren letras al final (usa <code>fullmatch</code>). Además, un paréntesis o corchete sin cerrar (por ejemplo <code>re.compile(r"[0-9")</code>) lanza la excepción real <code>re.error: unterminated character set at position 0</code>.
</div>
<div class="code-playground" data-filename="regex_trampas_basicas.py">
  <textarea class="code-editor" spellcheck="false">import re

print("Sin r (trampa \\\\\\\\b):", re.findall("\\\\bsol\\b", "el sol sale"))
print("Con r (correcto):  ", re.findall(r"\\bsol\\b", "el sol sale"))

try:
    re.compile(r"[0-9")
except re.error as err:
    print("Error real de sintaxis regex:", type(err).__name__, "->", err)</textarea>
</div>

<div id="m17-pattern-hunter" class="viz-card"></div>

<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> En el extracto de texto de Mini Banco v5, validar primero que cada línea cumpla la estructura completa con <code>re.fullmatch(...)</code> evita aceptar líneas truncadas o con basura al final como <code>"2026-05-10 | ABONO | CL-01 | 5000 | Sueldo ???"</code> sin pasar por nuestras reglas.
</div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">1. ¿Qué función de <code>re</code> debes usar para validar que una patente chilena completa cumpla exactamente el patrón sin caracteres sobrantes?</p>
  <label class="quiz-option" data-feedback="Incorrecto: match() solo exige coincidencia al inicio y permite basura al final."><input type="radio" name="m17l3q1" value="a" /> <code>re.match()</code>, porque valida toda la cadena.</label>
  <label class="quiz-option" data-feedback="¡Exacto! fullmatch() evita falsos positivos por caracteres extra."><input type="radio" name="m17l3q1" value="b" /> <code>re.fullmatch()</code>, porque exige que coincida desde el primer hasta el último carácter.</label>
  <label class="quiz-option" data-feedback="Incorrecto: search() aceptaría cualquier cadena que contenga una subcadena válida."><input type="radio" name="m17l3q1" value="c" /> <code>re.search()</code>, porque busca en toda la cadena.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M16: al recorrer un archivo de 100.000 líneas con <code>re.finditer()</code> en vez de acumular todas las coincidencias con <code>re.findall()</code>, ¿qué recurso ahorras principalmente?</p>
  <label class="quiz-option" data-feedback="¡Correcto! finditer() entrega un Match por vez sin materializar una lista gigante."><input type="radio" name="m17l3q2" value="a" /> Memoria auxiliar (complejidad espacial O(1) frente a O(k) coincidencias en RAM).</label>
  <label class="quiz-option" data-feedback="Incorrecto: leer un texto completo sigue siendo O(n)."><input type="radio" name="m17l3q2" value="b" /> Tiempo asintótico de lectura de disco a O(log n).</label>
  <label class="quiz-option" data-feedback="Incorrecto: findall() devuelve una lista completa; finditer() devuelve un iterador."><input type="radio" name="m17l3q2" value="c" /> Ninguno, ambas crean exactamente la misma lista.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. ¿Por qué <code>re.findall('\\bpan\\b', 'pan tostado')</code> devuelve <code>[]</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: \\b sí coincide al inicio de la cadena si se pasa como raw string."><input type="radio" name="m17l3q3" value="a" /> Porque <code>pan</code> está al inicio de la cadena.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Siempre escribe patrones regex con r'...'."><input type="radio" name="m17l3q3" value="b" /> Porque sin el prefijo <code>r</code>, Python convierte <code>\\b</code> en el carácter de retroceso ASCII.</label>
  <label class="quiz-option" data-feedback="Incorrecto: ambas cadenas están en minúsculas."><input type="radio" name="m17l3q3" value="c" /> Porque <code>findall</code> exige <code>re.IGNORECASE</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Una regex es una plantilla que se desliza de izquierda a derecha sobre el texto. (2) Usa clases (<code>\\d</code>, <code>\\w</code>, <code>[...]</code>), cuantificadores (<code>+</code>, <code>*</code>, <code>?</code>, <code>{m,n}</code>) y anclas (<code>^</code>, <code>$</code>, <code>\\b</code>). (3) Prefiere <code>fullmatch()</code> para validar cadenas completas y <code>finditer()</code> cuando necesites posiciones o eficiencia en memoria. (4) Usa siempre raw strings <code>r"..."</code> para que Python no consuma las barras invertidas. (5) Los patrones mal formados lanzan <code>re.error</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 4 dominarás grupos con nombre, sustituciones dinámicas con funciones, cuantificadores perezosos y riesgos de backtracking.
</div>

<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e17-3"></div>
<div class="exercise-mount" data-exercise-id="ej-e17-4"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-3-3"></div>
`
  },
  {
    id: "m17-l4",
    title: "Lección 4. Expresiones regulares II: grupos, sustitución y rendimiento",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Expresiones regulares II: grupos, sustitución y rendimiento</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-leccion-2">Regex I (M17-L3)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Extraer campos estructurados mediante grupos con nombre <code>(?P&lt;campo&gt;...)</code> y manejar grupos opcionales (<code>None</code>).</li>
      <li>Transformar coincidencias dinámicamente pasando funciones a <code>re.sub()</code>.</li>
      <li>Controlar cuantificadores perezosos, banderas (<code>re.VERBOSE</code>) y prevenir el backtracking catastrófico.</li>
    </ul>
  </div>
</section>

<p>Detectar si un texto coincide con un patrón es solo la mitad del trabajo. En producción casi siempre necesitas <strong>extraer campos estructurados</strong> (fecha, cuenta, monto y glosa desde un log), <strong>transformar valores al vuelo</strong> (por ejemplo, censurar parcialmente correos o convertir fechas al formato ISO) y evitar que un patrón mal escrito capture media página de más o congele el servidor. En esta lección verás las herramientas avanzadas de <code>re</code> y sus trampas reales.</p>

<h2>1. Grupos posicionales, grupos con nombre y grupos opcionales (<code>None</code>)</h2>
<p>Rodear una subexpresión con paréntesis <code>(...)</code> crea un <strong>grupo de captura</strong> accesible con <code>m.group(1)</code>, <code>m.group(2)</code>, etc. Sin embargo, cuando un patrón tiene cuatro o cinco campos, recordar qué era el grupo 3 se vuelve propenso a errores. Los <strong>grupos con nombre</strong> <code>(?P&lt;nombre&gt;...)</code> permiten leer cada campo por su nombre con <code>m.group("fecha")</code> o convertir toda la coincidencia en un diccionario listo para usar con <code>m.groupdict()</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Grupo opcional que no participa devuelve <code>None</code>:</strong> si escribes un grupo opcional como <code>(?P&lt;ext&gt;x\\d+)?</code> y el texto no tiene extensión, <code>m.group("ext")</code> devuelve <code>None</code> (no <code>""</code>). Si haces <code>m.group("ext").strip()</code> sin verificar, Python 3.12 lanza <code>AttributeError: 'NoneType' object has no attribute 'strip'</code>.
</div>
<div class="code-playground" data-filename="regex_grupos_nombre.py">
  <textarea class="code-editor" spellcheck="false">import re

patron = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s+\\[(?P<nivel>INFO|WARN|ERROR)\\]\\s+(?P<msg>.+?)(?:\\s+#(?P<tag>\\w+))?$"
)
lineas = [
    "2026-11-30 [ERROR] Tiempo agotado en pasarela #pagos",
    "2026-11-30 [INFO] Respaldo nocturno completado",
]
for linea in lineas:
    m = patron.fullmatch(linea)
    if m:
        print(m.groupdict())</textarea>
</div>

<p>Los paréntesis en expresiones regulares cumplen dos papeles que conviene distinguir desde el principio: <strong>agrupar</strong> (para aplicar un cuantificador o una alternancia <code>|</code> a varias letras juntas) y <strong>capturar</strong> (para recordar el fragmento coincidente y recuperarlo después con <code>.group()</code> o <code>.groupdict()</code>). Cuando solo necesitas agrupar una alternancia sin ensuciar tus grupos capturados —por ejemplo, aceptar <code>"CLP"</code> o <code>"USD"</code> como prefijo opcional sin incluirlo en el resultado de <code>findall()</code>—, utiliza un <strong>grupo de no captura</strong> con la sintaxis <code>(?:...)</code>. Ese pequeño detalle mantiene limpia la salida de <code>findall()</code>, que de otro modo devolvería tuplas con cada grupo intermedio.</p>
<p>En la práctica profesional, los grupos con nombre brillan especialmente al analizar registros de servidores, extractos bancarios o archivos de telemetría semiestructurados. En vez de indexar posiciones frágiles como <code>m.group(4)</code> que se rompen si alguien inserta un paréntesis nuevo al principio del patrón, leer <code>m.group("monto")</code> o <code>m.groupdict()</code> hace que tu código siga funcionando sin cambios incluso cuando el patrón evoluciona. Si además combinas grupos con nombre con la bandera <code>re.VERBOSE</code>, el patrón se lee casi como una especificación formal documentada línea por línea.</p>
<p>También existen las <strong>aserciones de mirada adelante (<em>lookaheads</em>)</strong> con sintaxis <code>(?=...)</code>: verifican que una condición se cumpla más adelante en la cadena <em>sin consumir caracteres</em>. Son el recurso estándar para validadores con múltiples requisitos independientes —como exigir que una contraseña contenga al menos una mayúscula, un dígito y un mínimo de ocho caracteres— en una sola evaluación con <code>re.fullmatch()</code>.</p>
<h2>2. Sustitución dinámica con <code>re.sub()</code> y funciones</h2>
<p><code>re.sub(patron, reemplazo, texto)</code> no solo acepta una cadena fija o referencias como <code>r"\\3-\\2-\\1"</code>: también acepta una <strong>función</strong> que recibe cada objeto <code>Match</code> y devuelve el texto transformado. Eso te permite calcular valores (por ejemplo, aplicar un recargo, enmascarar dígitos manteniendo los últimos 4 o normalizar monedas) directamente durante la sustitución.</p>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿cómo transformará <code>enmascarar</code> el correo <code>"camila.rojas@feria.cl"</code>?</p></details>
<div class="code-playground" data-filename="regex_sub_funcion.py">
  <textarea class="code-editor" spellcheck="false">import re

texto = "Contactos: camila.rojas@feria.cl y diego@cooperativa.pe"

def enmascarar(m):
    usuario = m.group("usuario")
    dominio = m.group("dominio")
    visible = usuario[:2]
    return f"{visible}***@{dominio}"

patron = r"(?P<usuario>[\\w.+-]+)@(?P<dominio>[\\w.-]+\\.[a-zA-Z]{2,})"
print(re.sub(patron, enmascarar, texto))</textarea>
</div>

<p>Al usar una función dentro de <code>re.sub()</code>, aprovecha que recibes el objeto <code>Match</code> completo: puedes inspeccionar varios grupos con nombre, consultar tablas de conversión o aplicar validaciones adicionales antes de construir la cadena de reemplazo. Si no quieres modificar una coincidencia particular, basta devolver <code>m.group(0)</code> intacto para conservar el texto original sin alterarlo; ese patrón evita sorpresas al encadenar sustituciones sobre reportes largos o archivos de configuración complejos.</p>
<h2>3. Voraz (<code>.*</code>) vs perezoso (<code>.*?</code>), banderas y backtracking catastrófico</h2>
<p>Por defecto, los cuantificadores <code>*</code>, <code>+</code> y <code>{m,n}</code> son <strong>voraces (<em>greedy</em>)</strong>: intentan absorber la mayor cantidad posible de texto que aún permita completar la coincidencia. Agregar un signo de interrogación detrás (<code>*?</code>, <code>+?</code>) los vuelve <strong>perezosos (<em>lazy</em>)</strong>: se detienen en la primera coincidencia válida.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — El cuantificador voraz <code>&lt;.*&gt;</code> se come etiquetas intermedias:</strong> en Python 3.12, <code>re.findall(r"&lt;.*&gt;", "&lt;b&gt;hola&lt;/b&gt; y &lt;i&gt;mundo&lt;/i&gt;")</code> devuelve una sola cadena gigante: <code>['&lt;b&gt;hola&lt;/b&gt; y &lt;i&gt;mundo&lt;/i&gt;']</code>. Con cuantificador perezoso <code>r"&lt;.*?&gt;"</code> (o mejor aún, clase negada <code>r"&lt;[^&gt;]+&gt;"</code>) obtienes correctamente <code>['&lt;b&gt;', '&lt;/b&gt;', '&lt;i&gt;', '&lt;/i&gt;']</code>.
</div>
<p>Además, las <strong>banderas</strong> hacen los patrones mucho más legibles: <code>re.IGNORECASE</code> ignora mayúsculas, <code>re.MULTILINE</code> hace que <code>^</code> y <code>$</code> coincidan al inicio y fin de cada línea, y <code>re.VERBOSE</code> permite escribir patrones complejos en varias líneas con comentarios <code>#</code> explicativos.</p>
<p><strong>Advertencia de seguridad — Backtracking catastrófico (ReDoS):</strong> cuando anidas cuantificadores ambiguos sobre el mismo conjunto de caracteres —por ejemplo el patrón clásico <code>(a+)+$</code> frente a una cadena larga de <code>"a"</code> terminada en <code>"b"</code>—, el motor de retroceso de Python prueba exponencialmente 2ⁿ particiones distintas antes de rendirse, congelando el proceso (esto se explica aquí <strong>sin ejecutarlo</strong> a propósito). La defensa es sencilla: evita cuantificadores anidados ambiguos y usa clases de caracteres mutuamente excluyentes (como <code>[^&gt;]+</code> en lugar de <code>.*</code>).</p>
<div class="code-playground" data-filename="regex_voraz_banderas.py">
  <textarea class="code-editor" spellcheck="false">import re

html = "<b>hola</b> y <i>mundo</i>"
print("Voraz <.*>:   ", re.findall(r"<.*>", html))
print("Perezoso <.*?>:", re.findall(r"<.*?>", html))

patron_legible = re.compile(r"""
    ^                      # inicio de linea
    (?P<clave>[a-z_]+)     # nombre de parametro
    \\s*=\\s*                # signo igual con espacios opcionales
    (?P<valor>[^\\s#]+)     # valor sin espacios ni comentarios
""", re.VERBOSE | re.MULTILINE | re.IGNORECASE)

cfg = "MONEDA = CLP\\\\nTope_Diario=500000"
print("Configuracion:", [m.groupdict() for m in patron_legible.finditer(cfg)])</textarea>
</div>

<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> El analizador de extractos de Mini Banco v5 usará un patrón compilado con <code>re.VERBOSE</code> y cinco grupos con nombre (<code>fecha</code>, <code>tipo</code>, <code>cuenta</code>, <code>monto</code>, <code>glosa</code>) sin cuantificadores anidados ambiguos, devolviendo directamente diccionarios limpios y seguros ante entradas adversarias.
</div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">1. ¿Qué devuelve <code>re.findall(r'&lt;.*&gt;', '&lt;p&gt;uno&lt;/p&gt;')</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: .* es voraz y absorbe desde el primer &lt; hasta el último &gt;."><input type="radio" name="m17l4q1" value="a" /> <code>['&lt;p&gt;', '&lt;/p&gt;']</code>.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Para detenerte en cada etiqueta usa &lt;.*?&gt; o &lt;[^&gt;]+&gt;."><input type="radio" name="m17l4q1" value="b" /> <code>['&lt;p&gt;uno&lt;/p&gt;']</code> porque <code>.*</code> es voraz.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no hay saltos de línea en la cadena."><input type="radio" name="m17l4q1" value="c" /> <code>[]</code> porque falta <code>re.MULTILINE</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">2. Repaso M16: ¿a qué clase de complejidad se parece el peor caso del backtracking catastrófico de <code>(a+)+$</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: el retroceso ambiguo no descarta mitades."><input type="radio" name="m17l4q2" value="a" /> O(log n), porque divide la cadena por la mitad.</label>
  <label class="quiz-option" data-feedback="¡Correcto! Igual que una recursión sin memoización en M16, crece exponencialmente y bloquea la CPU."><input type="radio" name="m17l4q2" value="b" /> O(2ⁿ) exponencial, porque explora combinaciones repetidas de subcadenas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: crece drásticamente con el largo de la entrada."><input type="radio" name="m17l4q2" value="c" /> O(1) constante.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. Si un patrón contiene un grupo opcional con nombre <code>(?P&lt;prefijo&gt;\\+\\d{2})?</code> y no aparece en la entrada, ¿qué devuelve <code>m.group('prefijo')</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: en Python, un grupo que no participó en la coincidencia devuelve None."><input type="radio" name="m17l4q3" value="a" /> La cadena vacía <code>''</code>.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Debes comprobar if m.group('prefijo') is not None antes de llamar métodos de str."><input type="radio" name="m17l4q3" value="b" /> <code>None</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el grupo sí existe en el patrón, solo que no capturó nada."><input type="radio" name="m17l4q3" value="c" /> Lanza <code>KeyError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Los grupos con nombre <code>(?P&lt;campo&gt;...)</code> y <code>.groupdict()</code> vuelven mantenible cualquier parser regex. (2) Un grupo opcional ausente devuelve <code>None</code>. (3) <code>re.sub()</code> acepta una función <code>callable</code> para transformar cada coincidencia dinámicamente. (4) Usa cuantificadores perezosos (<code>*?</code>, <code>+?</code>) o clases negadas (<code>[^&gt;]+</code>) para evitar capturas voraces excesivas. (5) Evita cuantificadores anidados ambiguos para prevenir backtracking catastrófico (ReDoS).<br>
  <strong>Qué sigue:</strong> en la Lección 5 integrarás Unicode, formato y regex en un proyecto completo de análisis de texto original.
</div>

<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-e17-5"></div>
<div class="exercise-mount" data-exercise-id="ej-e17-6"></div>
<div class="exercise-mount" data-exercise-id="ej-e17-7"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-4-4"></div>
`
  },
  {
    id: "m17-leccion-3",
    title: "Lección 5. Proyecto: Analizador de texto original",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Proyecto: Analizador de texto original</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 40 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m17-l4">Regex II (M17-L4)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Construir un analizador de texto portable en Python sin depender de archivos externos ausentes.</li>
      <li>Integrar normalización <code>NFC</code>, tokenización regex y rankings deterministas por frecuencia.</li>
      <li>Proteger métricas y reportes frente a entradas vacías, puntuación y caracteres NFD.</li>
    </ul>
  </div>
</section>

<p>En lugar de depender de archivos externos que fallan fuera del navegador, en esta lección construirás desde cero un <strong>analizador de texto completo y portable</strong> sobre una crónica original breve: <em>Crónica de la Feria del Libro de Valparaíso</em>. Combinarás normalización Unicode (<code>NFC</code> + <code>casefold()</code>), tokenización con expresiones regulares, conteo determinista de frecuencias y salida tabular formateada con <span lang="en">f-strings</span>.</p>

<h2>1. Enunciado, objetivos y criterios de aceptación</h2>
<p>El texto de práctica está incrustado como constante en Python para que cada bloque se ejecute de forma idéntica en el navegador (Pyodide), en el validador automático y en cualquier instalación local de Python 3.12, sin depender de <code>alicia.txt</code> ni de archivos ausentes.</p>
<ul>
  <li><strong>Objetivo 1 (Limpieza Unicode):</strong> normalizar el texto a <code>NFC</code> antes de tokenizar para que palabras con tildes o eñes (como <code>Valparaíso</code> o <code>reseña</code>) nunca se cuenten dos veces.</li>
  <li><strong>Objetivo 2 (Tokenización y métricas):</strong> separar oraciones, contar palabras reales mediante <code>re.findall(r"[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+", texto)</code>, calcular longitud media y detectar menciones estructuradas (fechas, horarios y precios).</li>
  <li><strong>Objetivo 3 (Reporte determinista):</strong> ordenar las palabras más frecuentes por <code>(-conteo, palabra)</code> para desempatar alfabéticamente y presentar el resumen alineado con <span lang="en">f-strings</span>.</li>
  <li><strong>Criterios de aceptación:</strong> (a) funciona con texto vacío sin lanzar <code>ZeroDivisionError</code>; (b) ignora signos de puntuación y diferencias de mayúsculas; (c) dos ejecuciones consecutivas producen exactamente la misma salida carácter por carácter.</li>
</ul>

<p>Un error muy común al abordar proyectos de análisis de texto es mezclar todas las tareas dentro de una única función gigante: limpiar tildes, contar palabras, extraer fechas y formatear el reporte en un solo bloque de ochenta líneas. Esa mezcla dificulta escribir pruebas unitarias y vuelve riesgoso cualquier cambio pequeño. En este proyecto aplicarás la misma arquitectura en tubería (<em>pipeline</em>) que usan los sistemas reales de procesamiento de lenguaje: primero una etapa pura de normalización Unicode (<code>NFC</code> + <code>casefold()</code>), segundo una etapa de tokenización y extracción estructurada con expresiones regulares compiladas, tercero una etapa de agregación determinista sobre diccionarios y cuarto una capa separada de presentación tabular.</p>
<p>Separar cálculo y presentación tiene además una ventaja inmediata para las pruebas automáticas: tus funciones de análisis devuelven estructuras de datos limpias (diccionarios, listas de tuplas ordenadas, promedios redondeados) que puedes verificar con aserciones exactas independientemente del ancho de pantalla o del formato visual del reporte. Y al probar con entradas adversas —cadena vacía, texto compuesto solo de signos de puntuación, palabras repetidas con distintas mayúsculas o tildes codificadas en NFD— confirmas que ninguna etapa asume datos «perfectos».</p>
<p>Presta especial atención al determinismo en el ranking de frecuencias: cuando dos palabras aparecen exactamente la misma cantidad de veces (por ejemplo, tres ocurrencias cada una), ordenar solo por <code>-conteo</code> puede dejar el desempate atado al orden de primera aparición. Usar la clave <code>(-conteo, palabra)</code> garantiza que el resultado sea 100 % reproducible en cualquier corrida.</p>
<h2>2. Paso 1: Normalización, tokenización y frecuencias deterministas</h2>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>¿qué ocurre si divides por <code>len(palabras)</code> en un texto que solo contiene signos de puntuación como <code>"!!! ..."</code>?</p></details>
<div class="code-playground" data-filename="proyecto_texto_tokens.py">
  <textarea class="code-editor" spellcheck="false">import re
import unicodedata

CRONICA = """
La Feria del Libro de Valparaíso abrió el 14/11/2026 en Plaza Sotomayor.
Más de 320 lectores visitaron el puesto de poesía chilena y narrativa andina.
El taller de Python y datos comenzó a las 10:30 con entrada gratuita ($0).
A las 16:45, una reseña colectiva destacó tres novelas de Valparaíso y Lima.
""".strip()

texto_nfc = unicodedata.normalize("NFC", CRONICA)
palabras = [p.casefold() for p in re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+", texto_nfc)]
conteo = {}
for p in palabras:
    conteo[p] = conteo.get(p, 0) + 1

top5 = sorted(conteo.items(), key=lambda par: (-par[1], par[0]))[:5]
print("Total palabras:", len(palabras), "| Vocabulario unico:", len(conteo))
for palabra, freq in top5:
    print(f"  {palabra:<14} {freq:>3d}")</textarea>
</div>

<div class="callout callout-trap">
  <strong>Trampa 1 — Dividir por cero en textos sin palabras:</strong> calcular <code>sum(len(p) for p in palabras) / len(palabras)</code> sobre <code>""</code> o <code>"--- 123 ---"</code> lanza en Python 3.12 <code>ZeroDivisionError: division by zero</code>. Protege siempre el denominador con <code>if not palabras: return 0.0</code>.
</div>

<p>Comprueba también cómo el diccionario de frecuencias crece únicamente con el número de palabras distintas del texto (el vocabulario), no con el largo total del archivo: incluso un ensayo de veinte mil palabras en español suele tener apenas unos pocos miles de vocablos únicos.</p>
<h2>3. Paso 2: Extracción de entidades y reporte alineado</h2>
<p>Además de frecuencias léxicas, un analizador útil extrae datos estructurados del mismo documento: fechas (<code>dd/mm/aaaa</code>), horas (<code>hh:mm</code>) y montos (<code>$...</code>), y presenta un tablero compacto con <code>textwrap</code> y <span lang="en">f-strings</span>.</p>
<div class="code-playground" data-filename="proyecto_texto_reporte.py">
  <textarea class="code-editor" spellcheck="false">import re
import textwrap

CRONICA = """
La Feria del Libro de Valparaíso abrió el 14/11/2026 en Plaza Sotomayor.
El taller de Python comenzó a las 10:30 ($0) y la charla de redes a las 16:45 ($3500).
""".strip()

fechas = re.findall(r"\\b\\d{2}/\\d{2}/\\d{4}\\b", CRONICA)
horas = re.findall(r"\\b\\d{2}:\\d{2}\\b", CRONICA)
montos = [int(m) for m in re.findall(r"\\$(\\d+)", CRONICA)]

print(f"{'Métrica':<20} {'Valor':>16}")
print("-" * 38)
print(f"{'Fechas detectadas':<20} {', '.join(fechas):>16}")
print(f"{'Horarios':<20} {', '.join(horas):>16}")
print(f"{'Suma montos':<20} {sum(montos):>16,d}")
print("-" * 38)
print(textwrap.shorten(CRONICA, width=52, placeholder="..."))</textarea>
</div>

<div class="callout callout-trap">
  <strong>Trampa 2 — Tokenizar solo con <code>.split()</code>:</strong> en Python 3.12, <code>"Valparaíso.".split()</code> deja el punto pegado (<code>'Valparaíso.'</code>), haciendo que <code>"Valparaíso"</code> y <code>"Valparaíso."</code> se cuenten como palabras distintas. Usar una regex explícita de letras con tildes o limpiar signos evita ese sesgo.
</div>

<h2>4. Paso 3: Prueba rápida de casos borde</h2>
<p>Antes de pasar a los ejercicios del proyecto, verifica siempre tu analizador con tres entradas extremas: cadena vacía, texto solo con símbolos y texto con tildes en forma NFD.</p>
<div class="code-playground" data-filename="proyecto_texto_bordes.py">
  <textarea class="code-editor" spellcheck="false">import re
import unicodedata

def resumen_palabras(texto):
    nfc = unicodedata.normalize("NFC", texto)
    tokens = [p.casefold() for p in re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+", nfc)]
    promedio = round(sum(len(p) for p in tokens) / len(tokens), 2) if tokens else 0.0
    return {"total": len(tokens), "unicas": len(set(tokens)), "promedio": promedio}

for caso in ["", "12345 !!!", "Cafe\\\\u0301 y café"]:
    print(repr(caso), "->", resumen_palabras(caso))</textarea>
</div>

<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> El mismo patrón de tres etapas —normalizar a <code>NFC</code>, extraer campos con regex y generar un reporte tabular protegido contra colecciones vacías— es exactamente la base del proyecto de cierre <strong>Mini Banco v5</strong> que viene justo después del resumen.
</div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué conviene desempatar las frecuencias con <code>key=lambda par: (-par[1], par[0])</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Ordena primero por frecuencia descendente y, en empate, alfabéticamente."><input type="radio" name="m17l5q1" value="a" /> Para que el orden sea 100 % determinista cuando dos palabras tienen la misma frecuencia.</label>
  <label class="quiz-option" data-feedback="Incorrecto: Python sí ordena tuplas, pero sin invertir el signo ordenaría de menor a mayor."><input type="radio" name="m17l5q1" value="b" /> Porque Python prohíbe ordenar tuplas sin <code>lambda</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: la clave solo define el orden, no filtra palabras."><input type="radio" name="m17l5q1" value="c" /> Para eliminar automáticamente las palabras con tilde.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">2. Repaso M16: ¿cuál es la complejidad temporal de contar las frecuencias de <em>n</em> palabras usando un diccionario <code>conteo</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: el diccionario busca en O(1) promedio."><input type="radio" name="m17l5q2" value="a" /> O(n²) por buscar cada palabra desde el inicio.</label>
  <label class="quiz-option" data-feedback="¡Correcto! Solo al ordenar los u vocablos únicos al final se paga O(u log u)."><input type="radio" name="m17l5q2" value="b" /> O(n) promedio, porque cada inserción o actualización en el diccionario es O(1).</label>
  <label class="quiz-option" data-feedback="Incorrecto: es un solo recorrido lineal sobre los tokens."><input type="radio" name="m17l5q2" value="c" /> O(2ⁿ) exponencial.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. ¿Por qué reemplazamos <code>alicia.txt</code> por un texto original embebido en M17?</p>
  <label class="quiz-option" data-feedback="Incorrecto: re funciona sobre cualquier str leído de un archivo o variable."><input type="radio" name="m17l5q3" value="a" /> Porque <code>re</code> no puede procesar archivos de texto.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Además asegura autoría original y trazabilidad completa."><input type="radio" name="m17l5q3" value="b" /> Para que cada ejemplo sea 100 % portable en Pyodide, el validador y Python local sin fallar con <code>FileNotFoundError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: open() sigue vigente en Python 3.12."><input type="radio" name="m17l5q3" value="c" /> Porque Python 3.12 eliminó la función <code>open()</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Todo analizador de texto fiable empieza normalizando a <code>NFC</code> y aplicando <code>.casefold()</code>. (2) Tokenizar con regex evita que la puntuación duplique palabras. (3) Protege siempre divisiones y promedios frente a entradas vacías o sin palabras. (4) Desempata rankings con tuplas deterministas <code>(-freq, palabra)</code>. (5) Embebe datos de práctica propios cuando quieras portabilidad total entre navegador y Python local.<br>
  <strong>Qué sigue:</strong> repasa la tabla maestra de expresiones regulares en el <strong>Resumen del Módulo 17</strong> y luego completa el cierre en <strong>Mini Banco v5</strong>.
</div>

<h2>Práctica del proyecto</h2>
<div class="exercise-mount" data-exercise-id="ej-e17-8"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-5-2"></div>
`
  },
  {
    id: "m17-resumen",
    title: "Resumen del Módulo 17",
    isSub: false,
    html: `<h1>Resumen del Módulo 17</h1>
<p>En este módulo dominaste las tres capas del procesamiento profesional de texto en Python 3.12: la frontera estricta entre <code>str</code> (puntos de código Unicode) y <code>bytes</code> (octeto en disco o red), el formateo tabular y comparación con <code>f-strings</code>, <code>textwrap</code> y <code>difflib</code>, y la búsqueda, validación y transformación estructurada mediante expresiones regulares (<code>re</code>).</p>

<h2>Tabla maestra de construcciones regex</h2>
<table class="summary-table">
  <thead>
    <tr><th scope="col">Construcción</th><th scope="col">Significado</th><th scope="col">Ejemplo mínimo</th><th scope="col">Qué coincide</th></tr>
  </thead>
  <tbody>
    <tr><td><code>\\d</code> / <code>\\w</code> / <code>\\s</code></td><td>Dígito / alfanumérico / espacio</td><td><code>r"\\d{4}"</code></td><td><code>"2026"</code></td></tr>
    <tr><td><code>[abc]</code> / <code>[^0-9]</code></td><td>Clase de caracteres / negada</td><td><code>r"[^&gt;]+"</code></td><td>Texto hasta <code>&gt;</code></td></tr>
    <tr><td><code>+</code> / <code>*</code> / <code>?</code> / <code>{m,n}</code></td><td>1+, 0+, opcional, rango</td><td><code>r"\\d{2,4}"</code></td><td><code>"42"</code>, <code>"2026"</code></td></tr>
    <tr><td><code>*?</code> / <code>+?</code></td><td>Cuantificadores perezosos</td><td><code>r"&lt;.*?&gt;"</code></td><td><code>"&lt;b&gt;"</code> (sin comerse el resto)</td></tr>
    <tr><td><code>^</code> / <code>$</code> / <code>\\b</code></td><td>Inicio, fin, borde de palabra</td><td><code>r"\\bsol\\b"</code></td><td><code>"sol"</code>, no <code>"girasol"</code></td></tr>
    <tr><td><code>(?P&lt;id&gt;...)</code></td><td>Grupo con nombre</td><td><code>r"(?P&lt;mes&gt;\\d{2})"</code></td><td><code>m.groupdict()["mes"]</code></td></tr>
    <tr><td><code>(?=...)</code></td><td>Lookahead positivo (sin consumir)</td><td><code>r"(?=.*\\d)"</code></td><td>Exige al menos un dígito</td></tr>
    <tr><td><code>re.fullmatch</code></td><td>Valida la cadena completa</td><td><code>re.fullmatch(p, s)</code></td><td>Sin basura antes ni después</td></tr>
    <tr><td><code>re.finditer</code></td><td>Iterador de objetos <code>Match</code></td><td><code>m.group(), m.span()</code></td><td>Coincidencia + posiciones</td></tr>
    <tr><td><code>re.sub(p, fn, s)</code></td><td>Sustitución dinámica con función</td><td><code>re.sub(p, mask, s)</code></td><td>Transforma cada hallazgo</td></tr>
  </tbody>
</table>

<h2>Criterios rápidos para elegir la herramienta de texto</h2>
<p>Antes de escribir una expresión regular compleja, pregúntate si basta un método de cadena (<code>.startswith()</code>, <code>.strip()</code>, <code>.casefold()</code>) o una normalización con <code>unicodedata.normalize("NFC", s)</code>: las operaciones nativas son más legibles y más rápidas. Reserva <code>re</code> para patrones variables (fechas, correos, logs, extractos), compila patrones reutilizados con <code>re.compile(..., re.VERBOSE)</code>, usa siempre <code>r"..."</code> y prueba tanto casos positivos como negativos para evitar patrones demasiado permisivos como <code>.*</code>.</p>
<p>Recuerda también las tres salvaguardas de producción que practicaste en este módulo: especifica <code>encoding="utf-8"</code> explícitamente en toda lectura o escritura, valida que los grupos opcionales no sean <code>None</code> antes de operar sobre ellos y nunca anides cuantificadores ambiguos como <code>(a+)+</code> para evitar bloqueos por backtracking catastrófico.</p>

<h2>Insignias, hoja de trucos y quiz final</h2>
<div id="m17-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m17-b1"><div class="mod-badge-title">📐 Formateador</div><div class="mod-badge-desc">Lección 1 o E17.1–E17.2.</div></div>
        <div class="mod-badge" data-badge-id="m17-b2"><div class="mod-badge-title">🔎 Cazador de patrones</div><div class="mod-badge-desc">Lección 2 o E17.3–E17.5.</div></div>
        <div class="mod-badge" data-badge-id="m17-b3"><div class="mod-badge-title">📊 Analista de texto</div><div class="mod-badge-desc">Lección 3 o E17.8.</div></div>
      </div>
      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m17-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m17-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <h2>Quiz final del Módulo 17 (10 preguntas)</h2>
      <div id="mod17-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">1. ¿Qué formatea <code>f"{1234.5:,.2f}"</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q1" value="a" /> <code>1,234.50</code></label><label class="quiz-option"><input type="radio" name="m17q1" value="b" /> <code>1234.5</code></label><label class="quiz-option"><input type="radio" name="m17q1" value="c" /> <code>001234</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">2. ¿Qué método convierte <code>str</code> a <code>bytes</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q2" value="a" /> <code>decode()</code></label><label class="quiz-option"><input type="radio" name="m17q2" value="b" /> <code>encode()</code></label><label class="quiz-option"><input type="radio" name="m17q2" value="c" /> <code>normalize()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué representa <code>\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\d+</code> en regex?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q3" value="a" /> Un espacio.</label><label class="quiz-option"><input type="radio" name="m17q3" value="b" /> Una letra.</label><label class="quiz-option"><input type="radio" name="m17q3" value="c" /> Uno o más dígitos.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">4. ¿Para qué sirve el <code>?</code> en <code>.*?</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q4" value="a" /> Hace el cuantificador perezoso (coincide con lo mínimo posible).</label><label class="quiz-option"><input type="radio" name="m17q4" value="b" /> Lo hace obligatorio.</label><label class="quiz-option"><input type="radio" name="m17q4" value="c" /> Ignora mayúsculas.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">5. ¿Qué función de <code>re</code> exige que TODA la cadena coincida con el patrón?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q5" value="a" /> <code>re.search()</code></label><label class="quiz-option"><input type="radio" name="m17q5" value="b" /> <code>re.fullmatch()</code></label><label class="quiz-option"><input type="radio" name="m17q5" value="c" /> <code>re.findall()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué define <code>(?P&lt;id&gt;\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\d+)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q6" value="a" /> Un lookahead.</label><label class="quiz-option"><input type="radio" name="m17q6" value="b" /> Un grupo no capturante.</label><label class="quiz-option"><input type="radio" name="m17q6" value="c" /> Un grupo capturante con nombre <code>id</code>.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">7. ¿Para qué NO debes usar regex?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q7" value="a" /> Para parsear HTML arbitrario o anidado.</label><label class="quiz-option"><input type="radio" name="m17q7" value="b" /> Para validar correos.</label><label class="quiz-option"><input type="radio" name="m17q7" value="c" /> Para extraer fechas de logs.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">8. ¿Qué bandera permite escribir comentarios y espacios dentro de una regex larga?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q8" value="a" /> <code>re.IGNORECASE</code></label><label class="quiz-option"><input type="radio" name="m17q8" value="b" /> <code>re.VERBOSE</code></label><label class="quiz-option"><input type="radio" name="m17q8" value="c" /> <code>re.MULTILINE</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué es <code>(?=...)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q9" value="a" /> Grupo con nombre.</label><label class="quiz-option"><input type="radio" name="m17q9" value="b" /> Referencia hacia atrás.</label><label class="quiz-option"><input type="radio" name="m17q9" value="c" /> Lookahead positivo (sin consumir caracteres).</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">10. ¿Qué función de <code>re</code> reemplaza coincidencias por otra cadena o función?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q10" value="a" /> <code>re.sub()</code></label><label class="quiz-option"><input type="radio" name="m17q10" value="b" /> <code>re.split()</code></label><label class="quiz-option"><input type="radio" name="m17q10" value="c" /> <code>re.compile()</code></label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
`
  },
  {
    id: "m17-proyecto-minibanco-v5",
    title: "Proyecto: Mini Banco v5 — Ingesta de texto y reportes",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v5 — Ingesta de texto y reportes</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m16-proyecto-minibanco-v4">Mini Banco v4 (M16)</a> y <a href="#m17-leccion-3">Proyecto Texto (M17-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar este proyecto podrás:</strong>
    <ul>
      <li>Importar extractos de texto validados con regex con grupos con nombre sin abortar ante líneas corruptas.</li>
      <li>Aplicar movimientos sobre <code>IndiceCuentas</code> de M16 respetando todas las invariantes previas.</li>
      <li>Generar cartolas tabulares alineadas y glosas recortadas con <code>textwrap.shorten</code>.</li>
    </ul>
  </div>
</section>

<p>Hasta el Módulo 16 tu <strong>Mini Banco v4</strong> ya gestionaba cuentas con <code>IndiceCuentas</code> en O(1), buscaba movimientos en O(log n), despachaba transferencias con cola FIFO y detectaba triangulaciones en grafos. Pero en la operación diaria de una cooperativa o fintech latinoamericana, los movimientos de corresponsales externos casi nunca llegan como objetos Python listos: llegan como <strong>extractos de texto plano</strong> con fechas, tipos, cuentas, montos y glosas llenas de espacios extra, tildes en NFD y alguna que otra línea corrupta.</p>

<h2>1. Qué hereda de Mini Banco v4 y qué añade v5</h2>
<p>Siguiendo la regla de continuidad de <code>docs/MINIBANCO.md</code>, Mini Banco v5 <strong>no reescribe</strong> las clases ni las invariantes de v1–v4: parte directamente de <code>IndiceCuentas</code> (saldos no negativos, identificadores únicos, errores explícitos <code>ValueError</code> y <code>KeyError</code>) y construye encima una tubería de texto en tres etapas limpias:</p>
<ul>
  <li><strong>Etapa 1 (Normalización y validación de líneas con regex):</strong> normaliza cada línea a <code>NFC</code>, valida el formato <code>YYYY-MM-DD | TIPO | CUENTA | MONTO | GLOSA</code> mediante un patrón compilado con grupos con nombre y rechaza líneas mal formadas registrando su número de línea sin interrumpir el resto del lote.</li>
  <li><strong>Etapa 2 (Ingesta sobre <code>IndiceCuentas</code> de M16):</strong> aplica cada movimiento válido (<code>ABONO</code> suma saldo, <code>CARGO</code> descuenta saldo solo si hay fondos suficientes) manteniendo intactas las invariantes de v4 y reportando por separado los rechazos de formato y los rechazos de negocio.</li>
  <li><strong>Etapa 3 (Reporte tabular formateado):</strong> produce una cartola profesional alineada con <span lang="en">f-strings</span> (<code>:&lt;</code>, <code>:&gt;</code>, <code>:,d</code>) y glosas recortadas con <code>textwrap.shorten</code> para que ninguna columna se desborde.</li>
</ul>

<p>Esta evolución refleja un escenario muy frecuente en ingeniería de software real: el núcleo del negocio ya funciona y tiene pruebas sólidas (tu <code>IndiceCuentas</code> y las invariantes de Mini Banco v1–v4), pero aparece un nuevo canal de entrada externo que no puedes controlar —en este caso, extractos de texto enviados por corresponsales o cajas vecinas—. Reescribir el núcleo desde cero introduciría regresiones innecesarias; en cambio, construir una <strong>capa adaptadora de texto</strong> delante de <code>IndiceCuentas</code> aísla toda la complejidad de Unicode, expresiones regulares y limpieza de glosas en funciones pequeñas, puras y fáciles de probar.</p>
<p>Observa cómo cada pieza del Módulo 17 cumple un rol específico dentro de esta capa adaptadora: la normalización <code>NFC</code> evita que una glosa con tilde descompuesta desalinee el reporte o rompa una búsqueda por texto; el patrón compilado con <code>re.VERBOSE</code> y grupos con nombre valida fecha, tipo de operación, formato de cuenta, monto entero positivo y glosa no vacía en un solo paso verificable; el manejo explícito de errores por fila separa rechazos de formato de rechazos de negocio (como cuenta inexistente o saldo insuficiente); y el formateador final con <span lang="en">f-strings</span> y <code>textwrap.shorten</code> entrega una cartola legible tanto para auditoría humana como para pruebas automatizadas.</p>
<details class="predict-box"><summary>🔮 Predice antes de ejecutar</summary><p>Si un extracto tiene 2 líneas válidas y 1 línea corrupta en la fila 2, ¿qué saldo final debe quedar en <code>CL-01</code> y cuántas líneas se rechazan?</p></details>
<h2>2. Demostración integrada sobre Mini Banco v4</h2>
<p>Ejecuta este playground para observar cómo Mini Banco v5 importa un extracto con tildes descompuestas (NFD) y una línea mal formada, aplica los movimientos válidos sobre <code>IndiceCuentas</code> de M16 y genera el reporte final sin caerse.</p>
<div class="code-playground" data-filename="minibanco_v5_demo.py">
  <textarea class="code-editor" spellcheck="false">import re
import textwrap
import unicodedata

# Reutilizamos exactamente IndiceCuentas de Mini Banco v4 (M16)
class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo inicial no puede ser negativo")
        if cuenta_id in self._cuentas:
            raise ValueError("Cuenta duplicada")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]

PATRON_LINEA = re.compile(r"""
    ^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*
    (?P<tipo>ABONO|CARGO)\\s*\\|\\s*
    (?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*
    (?P<monto>[1-9]\\d*)\\s*\\|\\s*
    (?P<glosa>.+)$
""", re.VERBOSE)

extracto = """
2026-11-28 | ABONO | CL-01 | 45000 | Depo\\\\u0301sito   remuneración
LINEA CORRUPTA SIN SEPARADORES
2026-11-29 | CARGO | CL-01 | 12500 | Pago cuenta luz departamento Valparaíso centro
""".strip()

banco = IndiceCuentas()
banco.registrar("CL-01", "Camila Rojas", 10000)

validos, rechazadas = [], []
for num, linea in enumerate(extracto.splitlines(), 1):
    limpia = unicodedata.normalize("NFC", linea).strip()
    m = PATRON_LINEA.fullmatch(limpia)
    if not m:
        rechazadas.append((num, limpia))
        continue
    datos = m.groupdict()
    datos["monto"] = int(datos["monto"])
    datos["glosa"] = " ".join(datos["glosa"].split())
    cta = banco.obtener(datos["cuenta"])
    if datos["tipo"] == "ABONO":
        cta["saldo"] += datos["monto"]
    else:
        cta["saldo"] -= datos["monto"]
    validos.append(datos)

print(f"Procesados: {len(validos)} | Rechazadas: {len(rechazadas)} | Saldo final: {banco.obtener('CL-01')['saldo']:,d}")
for mov in validos:
    glosa_corta = textwrap.shorten(mov["glosa"], width=24, placeholder="...")
    print(f"{mov['fecha']}  {mov['tipo']:<5}  {mov['monto']:>8,d}  {glosa_corta:<24}")</textarea>
</div>

<div class="callout callout-trap">
  <strong>Trampa 1 — Abortar todo el lote ante una línea inválida:</strong> si lanzas una excepción sin capturar en la línea 2 del extracto, pierdes los 500 movimientos válidos que venían después. En procesamiento por lotes, captura los errores por línea, regístralos con su número de fila y continúa con el resto.
</div>

<p>Esta separación entre errores de formato y errores de negocio resulta clave cuando un equipo de soporte revisa por qué se rechazó una transferencia: un código de cuenta mal escrito se corrige en el archivo origen, mientras que un saldo insuficiente requiere aprobación financiera.</p>
<h2>3. Validación de casos borde en extractos reales</h2>
<p>En extractos bancarios reales aparecen líneas en blanco, montos en cero o negativos (<code>-500</code> o <code>0</code>) y cuentas que no existen en el índice. Comprueba cómo se filtran antes de tocar los saldos.</p>
<div class="code-playground" data-filename="minibanco_v5_bordes.py">
  <textarea class="code-editor" spellcheck="false">import re

PATRON = re.compile(r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*(?P<tipo>ABONO|CARGO)\\s*\\|\\s*(?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*(?P<monto>[1-9]\\d*)\\s*\\|\\s*(?P<glosa>.+)$")

pruebas = [
    "2026-11-30 | ABONO | CL-01 | 0 | Monto cero invalido",
    "2026-11-30 | RETIRO | CL-01 | 5000 | Tipo no permitido",
    "2026-11-30 | CARGO | CL-01 | 5000 | Compra supermercado",
]
for p in pruebas:
    print(bool(PATRON.fullmatch(p)), "<-", p)</textarea>
</div>

<div class="callout callout-trap">
  <strong>Trampa 2 — Permitir <code>\\d+</code> en el monto:</strong> el patrón <code>\\d+</code> acepta <code>"0"</code> o <code>"000"</code>, violando la invariante de Mini Banco de que todo movimiento debe tener monto estrictamente positivo. Usar <code>[1-9]\\d*</code> rechaza el cero desde la propia regex.
</div>

<h2>4. Prueba de formato de reporte vacío y glosas largas</h2>
<p>Antes de resolver las tres etapas evaluadas, comprueba que tu generador de reporte produzca encabezados claros incluso cuando una cuenta no tiene movimientos en el periodo.</p>
<div class="code-playground" data-filename="minibanco_v5_reporte_vacio.py">
  <textarea class="code-editor" spellcheck="false">import textwrap

def render_cartola(cuenta_id, saldo, movimientos):
    lineas = [f"CARTOLA {cuenta_id} | SALDO: {saldo:,d}", "-" * 48]
    if not movimientos:
        lineas.append("(Sin movimientos registrados)")
        return "\\\\n".join(lineas)
    for m in movimientos:
        glosa = textwrap.shorten(m["glosa"], width=22, placeholder="...")
        lineas.append(f"{m['fecha']} | {m['tipo']:<5} | {m['monto']:>8,d} | {glosa}")
    return "\\\\n".join(lineas)

print(render_cartola("CL-99", 0, []))</textarea>
</div>

<h2>Etapas del proyecto Mini Banco v5</h2>
<p>Completa las tres etapas en orden progresivo: Etapa 1 (guiada), Etapa 2 (aplicada sobre <code>IndiceCuentas</code> de M16) y Etapa 3 (reto de reporte formateado).</p>
<div class="exercise-mount" data-exercise-id="ej-m17-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-m17-mb-3"></div>

<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">1. ¿Qué debe hacer el importador de Mini Banco v5 cuando encuentra una línea mal formada en la fila 3 de un extracto de 20 líneas?</p>
  <label class="quiz-option" data-feedback="Incorrecto: una línea defectuosa no debe impedir procesar las líneas válidas."><input type="radio" name="m17mbq1" value="a" /> Detener el proceso y descartar las 17 líneas siguientes.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Así se conserva la resiliencia y la trazabilidad del lote."><input type="radio" name="m17mbq1" value="b" /> Registrar la fila 3 en la lista de errores y continuar procesando el resto.</label>
  <label class="quiz-option" data-feedback="Incorrecto: viola la invariante de montos estrictamente positivos."><input type="radio" name="m17mbq1" value="c" /> Reemplazar el monto por 0 e insertarla igual.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M16: ¿qué excepción lanza <code>IndiceCuentas.obtener()</code> cuando un extracto menciona una cuenta inexistente?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Y Mini Banco v5 debe capturarla para registrar el error de negocio sin abortar el lote."><input type="radio" name="m17mbq2" value="a" /> <code>KeyError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: IndiceCuentas usa un diccionario hash, no índices numéricos."><input type="radio" name="m17mbq2" value="b" /> <code>IndexError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no hay división en la búsqueda por clave."><input type="radio" name="m17mbq2" value="c" /> <code>ZeroDivisionError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="b">
  <p class="quiz-prompt">3. ¿Por qué el patrón de monto usa <code>[1-9]\\d*</code> en lugar de <code>\\d+</code>?</p>
  <label class="quiz-option" data-feedback="Incorrecto: \\d+ acepta cualquier secuencia de dígitos, incluido 0."><input type="radio" name="m17mbq3" value="a" /> Porque <code>\\d+</code> no acepta números mayores que 9.</label>
  <label class="quiz-option" data-feedback="¡Exacto! Refuerza directamente la invariante de montos positivos."><input type="radio" name="m17mbq3" value="b" /> Para rechazar montos iguales a 0 o con ceros iniciales desde la validación regex.</label>
  <label class="quiz-option" data-feedback="Incorrecto: \\d+ es completamente válido."><input type="radio" name="m17mbq3" value="c" /> Porque Python 3.12 eliminó <code>\\d+</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>

<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v5):</strong><br>
  ☐ Todas las glosas quedan normalizadas en <code>NFC</code> y sin espacios duplicados.<br>
  ☐ Las líneas mal formadas, tipos inválidos o montos en 0 se rechazan con su número de línea sin detener el lote.<br>
  ☐ La Etapa 2 reutiliza <code>IndiceCuentas</code> de M16 y rechaza sobregiros o cuentas inexistentes.<br>
  ☐ El reporte final alinea fechas, tipos y montos con separador de miles y recorta glosas largas con <code>textwrap.shorten</code>.<br>
  <strong>Qué sigue:</strong> en el <strong>Módulo 18</strong> cerrarás la carrera profesional del libro integrando concurrencia, redes/APIs y la versión final del Mini Banco.
</div>
`
  },
];
