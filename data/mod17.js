window.MOD17_DATA = [
  {
    id: "m17-leccion-1",
    title: "Lección 1. Texto a fondo y Unicode",
    isSub: false,
    html: `
      <h1>Módulo 17 · Lección 1: Texto a fondo, Unicode, UTF-8 y formateo avanzado</h1>
      <p>
        Todo programador que ha trabajado con datos en español se ha topado alguna vez con textos rotos como <code>ValparaÃ­so</code> o <code>aÃ±o</code> (un fenómeno conocido como <em>mojibake</em>) o con un <code>UnicodeDecodeError</code> al abrir un archivo CSV exportado desde Excel. Estos fallos no son misteriosos: ocurren cuando confundimos <strong>texto abstracto (<code>str</code>)</strong> con su <strong>representación en bytes (<code>bytes</code>)</strong>.
      </p>
      <p>
        En Python 3 la frontera entre ambos mundos es estricta y explícita: un <code>str</code> es una secuencia inmutable de <strong>puntos de código Unicode</strong> (cada carácter del mundo tiene un número único, como <code>U+00F1</code> para <code>ñ</code> o <code>U+1F40D</code> para 🐍), mientras que <code>bytes</code> es una secuencia cruda de enteros entre 0 y 255 lista para viajar por red o guardarse en disco. Para pasar de texto a bytes usamos <strong><code>.encode("utf-8")</code></strong>; para volver de bytes a texto usamos <strong><code>.decode("utf-8")</code></strong>.
      </p>

      <h2>1.1 Unicode, UTF-8 y el error <code>UnicodeDecodeError</code></h2>
      <p>
        <strong>UTF-8</strong> es la codificación estándar de la Web y de Python moderno: es compatible hacia atrás con ASCII (las letras inglesas ocupan 1 byte), usa 2 bytes para tildes y eñes, y 4 bytes para emojis. Los problemas aparecen cuando un archivo fue guardado en otra codificación (como <code>latin-1</code> o <code>cp1252</code> en Windows) e intentas decodificarlo como UTF-8.
      </p>

      <div class="code-playground" data-filename="unicode_bytes.py">
        <textarea class="code-editor" spellcheck="false">texto = "Valparaíso 🐍"
crudo = texto.encode("utf-8")

print("Longitud en caracteres (str):", len(texto))
print("Longitud en bytes (UTF-8):   ", len(crudo))
print("Bytes reales:", crudo)
print("Decodificado:", crudo.decode("utf-8"))
print("Código Unicode de 'ñ':", hex(ord("ñ")), "->", chr(0x00F1))</textarea>
      </div>

      <p>
        Observa la diferencia entre <code>len(texto)</code> y <code>len(crudo)</code>: la cadena tiene 12 caracteres humanos, pero ocupa 16 bytes en UTF-8 porque <code>í</code> usa 2 bytes y el emoji 🐍 usa 4 bytes. Nunca asumas que 1 carácter equivale a 1 byte al calcular tamaños de red o buffers.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: decodificar bytes latin-1 como UTF-8</span><span>Traceback</span></div>
        <pre><code>b"a\xf1o".decode("utf-8")
# UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 1: invalid continuation byte
# Solución: conocer el encoding real (ej. b"a\xf1o".decode("latin-1") -> "año").</code></pre>
      </div>

      <h2>1.2 Mini-lenguaje de formato en f-strings y normalización Unicode</h2>
      <p>
        Las f-strings incluyen un mini-lenguaje de formato extremadamente potente después de los dos puntos (<code>:</code>): alineación (<code>&lt;</code> izquierda, <code>&gt;</code> derecha, <code>^</code> centro), relleno, separadores de miles (<code>:,</code>), decimales fijos (<code>:.2f</code>) y porcentajes (<code>:.1%</code>). Además, al comparar textos con tildes provenientes de distintas fuentes (macOS vs Windows), una letra acentuada puede venir compuesta en 1 carácter (NFC) o en 2 (letra base + tilde combinante, NFD); el módulo <code>unicodedata.normalize("NFC", s)</code> garantiza comparaciones consistentes.
      </p>

      <div class="code-playground" data-filename="formato_avanzado.py">
        <textarea class="code-editor" spellcheck="false">reporte = [("Teclado", 45000, 0.19), ("Monitor", 195000, 0.19), ("Cable", 4990, 0.19)]

print(f"{'Producto':<12} | {'Precio':>10} | {'IVA':>6}")
print("-" * 35)
for nombre, precio, iva in reporte:
    print(f"{nombre:<12} | {precio:>10,} | {iva:>6.0%}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Regla del "sándwich Unicode"</div>
        <p>En cualquier aplicación profesional: <strong>decodifica</strong> bytes a <code>str</code> tan pronto entren al sistema, trabaja 100% con <code>str</code> en el interior, y <strong>codifica</strong> a <code>bytes</code> (UTF-8) justo al salir hacia red o disco.</p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>casefold()</code> frente a <code>lower()</code></div>
        <p>Para comparaciones insensibles a mayúsculas en textos internacionales, <code>.casefold()</code> es más estricto y correcto que <code>.lower()</code> (por ejemplo, convierte la letra alemana <code>"ß"</code> en <code>"ss"</code>).</p>
      </div>

      <div id="m17-format-lab" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e17-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-2"></div>
    `
  },
  {
    id: "m17-leccion-2",
    title: "Lección 2. Expresiones regulares (regex)",
    isSub: false,
    html: `
      <h1>Módulo 17 · Lección 2: Expresiones regulares (<em>regex</em>) con el módulo <code>re</code></h1>
      <p>
        Los métodos básicos de strings (<code>.find()</code>, <code>.startswith()</code>, <code>.replace()</code>) son perfectos para buscar texto literal exacto. Pero, ¿cómo extraes todas las fechas con formato <code>YYYY-MM-DD</code> de un informe de 50 páginas, o validas un correo electrónico, o capturas códigos de error del estilo <code>ERR-404</code> dentro de un log? Escribir bucles carácter por carácter para eso sería largo y frágil.
      </p>
      <p>
        Las <strong>expresiones regulares (<em>regex</em>)</strong> son un lenguaje compacto para describir <strong>patrones de texto</strong>. En Python viven en el módulo estándar <code>re</code> y se escriben siempre usando <strong>cadenas crudas (<em>raw strings</em> <code>r"..."</code>)</strong> para que Python no interprete las barras invertidas (<code>\d</code>, <code>\w</code>, <code>\b</code>) antes de entregárselas al motor regex.
      </p>

      <h2>2.1 Bloques fundamentales: clases de caracteres, cuantificadores y anclas</h2>
      <table>
        <thead>
          <tr><th>Símbolo</th><th>Significado</th><th>Ejemplo</th></tr>
        </thead>
        <tbody>
          <tr><td><code>\d</code> / <code>\w</code> / <code>\s</code></td><td>Dígito / alfanumérico / espacio</td><td><code>r"\d{4}"</code> (4 dígitos)</td></tr>
          <tr><td><code>+</code> / <code>*</code> / <code>?</code></td><td>1 o más / 0 o más / opcional (0 o 1)</td><td><code>r"https?://"</code></td></tr>
          <tr><td><code>^</code> / <code>$</code> / <code>\b</code></td><td>Inicio / fin / límite de palabra</td><td><code>r"\bpython\b"</code></td></tr>
          <tr><td><code>(...)</code> / <code>(?P&lt;k&gt;...)</code></td><td>Grupo de captura / grupo nombrado</td><td><code>r"(?P&lt;anio&gt;\d{4})"</code></td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-filename="regex_basico.py">
        <textarea class="code-editor" spellcheck="false">import re

texto = "Contacto: ana@usm.cl y soporte@python.org el 2026-11-30."
correos = re.findall(r"[\w.-]+@[\w.-]+\.\w+", texto)
fecha = re.search(r"(?P<anio>\d{4})-(?P<mes>\d{2})-(?P<dia>\d{2})", texto)

print("Correos encontrados:", correos)
if fecha:
    print("Fecha descompuesta:", fecha.groupdict())</textarea>
      </div>

      <p>
        Nota la diferencia entre las tres funciones principales de <code>re</code>: <code>re.search()</code> busca la primera coincidencia en cualquier parte del texto; <code>re.match()</code> solo coincide si el patrón está al principio (usa <code>re.fullmatch()</code> para validar que <em>todo</em> el string cumple el patrón); y <code>re.findall()</code> devuelve una lista con todas las coincidencias.
      </p>

      <h2>2.2 Codicioso (<em>greedy</em>) vs. perezoso (<em>lazy</em>) y <code>re.compile()</code></h2>
      <p>
        Por defecto, los cuantificadores <code>*</code> y <code>+</code> son <strong>codiciosos</strong>: intentan capturar la mayor cantidad posible de caracteres. Si aplicas <code>r"&lt;.*&gt;"</code> sobre <code>"&lt;b&gt;hola&lt;/b&gt;"</code>, capturará toda la cadena completa en vez de solo <code>"&lt;b&gt;"</code>. Añadir un signo de interrogación (<code>r"&lt;.*?&gt;"</code>) lo vuelve <strong>perezoso</strong>, deteniéndose en el primer cierre posible. Si vas a reutilizar un patrón dentro de un bucle de miles de líneas, precompílalo con <code>patron = re.compile(r"...")</code>.
      </p>

      <div class="code-playground" data-filename="greedy_vs_lazy.py">
        <textarea class="code-editor" spellcheck="false">import re

html_frag = "<b>uno</b> y <i>dos</i>"
print("Codicioso (.*): ", re.findall(r"<.*>", html_frag))
print("Perezoso (.*?):", re.findall(r"<.*?>", html_frag))

# Sustitución con re.sub
censurado = re.sub(r"\d{4}", "XXXX", "Tarjeta 4532-9910-1234")
print("Censurado:", censurado)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Usa siempre raw strings <code>r"..."</code> en regex</div>
        <p>Sin el prefijo <code>r</code>, Python interpreta <code>"\b"</code> como el carácter de retroceso (<em>backspace</em>) en vez de un límite de palabra regex, provocando fallos silenciosos dificilísimos de ver.</p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses regex para parsear HTML o JSON complejos</div>
        <p>Las expresiones regulares son ideales para patrones planos (fechas, IDs, logs, correos), pero no pueden manejar anidamiento arbitrario. Para JSON usa <code>json</code>, para CSV usa <code>csv</code> y para HTML usa un parser dedicado como BeautifulSoup.</p>
      </div>

      <div id="m17-regex-tester" class="viz-card"></div>
      <div id="m17-pattern-hunter" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e17-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-7"></div>
    `
  },
  {
    id: "m17-leccion-3",
    title: "Lección 3. Proyecto: Analizador de texto",
    isSub: false,
    html: `
      <h1>Módulo 17 · Lección 3: Proyecto integrador — Analizador de texto profesional</h1>
      <p>
        Aprender Unicode y expresiones regulares en piezas sueltas solo cobra verdadero sentido cuando las combinas para construir una herramienta real. En esta lección integradora diseñaremos paso a paso un <strong>analizador de texto</strong> capaz de recibir un documento en español, contar palabras y oraciones sin caer en falsos positivos, extraer entidades (URLs, menciones y correos) y calcular frecuencias de términos limpios ignorando puntuación y mayúsculas.
      </p>

      <h2>3.1 Descomposición modular y casos borde reales</h2>
      <p>
        Antes de escribir una línea de código, detectemos las trampas reales que rompen un analizador ingenuo. Primera trampa: <code>texto.split()</code> pega la puntuación a las palabras (<code>"mundo."</code> queda distinto de <code>"mundo"</code>), por lo que <code>re.findall(r"\b\w+\b", texto.lower())</code> extrae palabras limpias respetando tildes y eñes en Unicode. Segunda trampa: contar oraciones buscando cualquier punto <code>r"[.!?]+"</code> cuenta erróneamente los puntos internos de URLs (<code>python.org</code>) o decimales (<code>3.14</code>). La solución elegante es un <strong><em>lookahead</em> positivo</strong>: <code>r"[.!?]+(?=\s|$)"</code> solo coincide con signos de cierre seguidos de espacio o fin de texto.
      </p>

      <div class="code-playground" data-filename="proyecto_analizador_texto.py">
        <textarea class="code-editor" spellcheck="false">import re
from collections import Counter

def analizar_documento(texto: str) -> dict:
    palabras = re.findall(r"\b\w+\b", texto.lower())
    oraciones = re.findall(r"[.!?]+(?=\s|$)", texto)
    urls = re.findall(r"https?://\S+", texto)
    top_palabras = Counter(palabras).most_common(3)
    return {
        "palabras": len(palabras),
        "oraciones": len(oraciones),
        "urls": urls,
        "top_3": top_palabras,
    }

muestra = (
    "Python es claro y expresivo. Visita https://python.org hoy! "
    "Aprender Python paso a paso construye bases sólidas."
)
resultado = analizar_documento(muestra)
for clave, valor in resultado.items():
    print(f"{clave:10s}: {valor}")</textarea>
      </div>

      <h2>3.2 Separar extracción de presentación y facilitar las pruebas</h2>
      <p>
        Observa una decisión arquitectónica fundamental en <code>analizar_documento()</code>: la función <strong>devuelve un diccionario estructurado</strong> en lugar de imprimir el reporte directamente. Separar el cálculo puro de la presentación permite probar la función en <code>pytest</code> con simples <code>assert</code>, reutilizarla desde una API web o exportar el resumen a JSON sin duplicar lógica.
      </p>

      <div class="callout">
        <div class="callout-title">Lookahead positivo <code>(?=...)</code></div>
        <p>El operador <code>(?=\s|$)</code> comprueba que inmediatamente después venga un espacio o el final de la cadena <em>sin consumir</em> ese espacio dentro de la coincidencia. Es una técnica clave para evitar falsos positivos en URLs, siglas y números decimales.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Stopwords en análisis real</div>
        <p>En procesamiento de lenguaje natural (NLP), palabras muy frecuentes pero con poco significado propio (<code>"el"</code>, <code>"de"</code>, <code>"y"</code>, <code>"a"</code>) suelen filtrarse usando un <code>set</code> de <em>stopwords</em> en O(1) antes de pasar las palabras a <code>Counter</code>.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e17-8"></div>
    `
  },
  {
    id: "m17-resumen",
    title: "Resumen del Módulo 17",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 17: Regex y Texto</h1>
      <h2>Insignias del Módulo 17</h2>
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
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué representa <code>\\d+</code> en regex?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q3" value="a" /> Un espacio.</label><label class="quiz-option"><input type="radio" name="m17q3" value="b" /> Una letra.</label><label class="quiz-option"><input type="radio" name="m17q3" value="c" /> Uno o más dígitos.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">4. ¿Para qué sirve el <code>?</code> en <code>.*?</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q4" value="a" /> Hace el cuantificador perezoso (coincide con lo mínimo posible).</label><label class="quiz-option"><input type="radio" name="m17q4" value="b" /> Lo hace obligatorio.</label><label class="quiz-option"><input type="radio" name="m17q4" value="c" /> Ignora mayúsculas.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">5. ¿Qué función de <code>re</code> exige que TODA la cadena coincida con el patrón?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q5" value="a" /> <code>re.search()</code></label><label class="quiz-option"><input type="radio" name="m17q5" value="b" /> <code>re.fullmatch()</code></label><label class="quiz-option"><input type="radio" name="m17q5" value="c" /> <code>re.findall()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué define <code>(?P&lt;id&gt;\\d+)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q6" value="a" /> Un lookahead.</label><label class="quiz-option"><input type="radio" name="m17q6" value="b" /> Un grupo no capturante.</label><label class="quiz-option"><input type="radio" name="m17q6" value="c" /> Un grupo capturante con nombre <code>id</code>.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">7. ¿Para qué NO debes usar regex?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q7" value="a" /> Para parsear HTML arbitrario o anidado.</label><label class="quiz-option"><input type="radio" name="m17q7" value="b" /> Para validar correos.</label><label class="quiz-option"><input type="radio" name="m17q7" value="c" /> Para extraer fechas de logs.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">8. ¿Qué bandera permite escribir comentarios y espacios dentro de una regex larga?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q8" value="a" /> <code>re.IGNORECASE</code></label><label class="quiz-option"><input type="radio" name="m17q8" value="b" /> <code>re.VERBOSE</code></label><label class="quiz-option"><input type="radio" name="m17q8" value="c" /> <code>re.MULTILINE</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué es <code>(?=...)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q9" value="a" /> Grupo con nombre.</label><label class="quiz-option"><input type="radio" name="m17q9" value="b" /> Referencia hacia atrás.</label><label class="quiz-option"><input type="radio" name="m17q9" value="c" /> Lookahead positivo (sin consumir caracteres).</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">10. ¿Qué función de <code>re</code> reemplaza coincidencias por otra cadena o función?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m17q10" value="a" /> <code>re.sub()</code></label><label class="quiz-option"><input type="radio" name="m17q10" value="b" /> <code>re.split()</code></label><label class="quiz-option"><input type="radio" name="m17q10" value="c" /> <code>re.compile()</code></label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
    `
  }
];
