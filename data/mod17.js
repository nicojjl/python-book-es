/**
 * Módulo 17 (Extra / Profesional): Expresiones Regulares y Procesamiento de Texto.
 */
window.MOD17_DATA = [
  {
    id: "m17-leccion-1",
    title: "Lección 1. Texto a fondo y Unicode",
    isSub: true,
    html: `
      <h1>Módulo 17 (Extra / Profesional) · Lección 1: Texto a fondo</h1>
      <p>
        Más allá de <code>split()</code> y <code>replace()</code>, Python incluye métodos potentes como <code>partition()</code>, <code>translate()</code>, <code>casefold()</code> (mejor que <code>lower()</code> para idiomas internacionales) y una mini-lengua de formato en f-strings (<code>f"{x:&gt;10.2f}"</code>, <code>f"{n:,}"</code>).
      </p>

      <h2>1.1 Formato avanzado, Unicode y módulos de texto</h2>
      <p>
        En Python 3, <code>str</code> es texto Unicode y <code>bytes</code> es una secuencia cruda de bytes; entre ambos conviertes con <code>.encode("utf-8")</code> y <code>.decode("utf-8")</code>. Cuando ves caracteres rotos como <code>"Ã±"</code>, es un texto UTF-8 decodificado erróneamente como Latin-1.
        Con <code>unicodedata.normalize("NFD", s)</code> puedes separar tildes para quitarlas, y con <code>textwrap</code>, <code>string</code> y <code>difflib</code> formatear párrafos o comparar textos.
      </p>

      <div id="m17-format-lab" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="texto_unicode.py" spellcheck="false">import unicodedata, difflib

def quitar_tildes(s):
    nfd = unicodedata.normalize("NFD", s)
    return "".join(c for c in nfd if unicodedata.category(c) != "Mn")

print(quitar_tildes("Programación en Español: pingüino"))
print("Similitud:", round(difflib.SequenceMatcher(None, "python", "pyton").ratio(), 2))</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e17-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e17-2"></div>
    `
  },
  {
    id: "m17-leccion-2",
    title: "Lección 2. Expresiones regulares (regex)",
    isSub: true,
    html: `
      <h1>Módulo 17 (Extra / Profesional) · Lección 2: Expresiones regulares (<code>re</code>)</h1>
      <p>
        Las <strong>expresiones regulares</strong> describen patrones de texto mediante un lenguaje compacto. Son ideales para validar formatos (correos, fechas, logs) o extraer datos; pero <strong>no las uses para analizar HTML complejo</strong> (para eso existen parsers dedicados).
      </p>

      <h2>2.1 Metacaracteres, cuantificadores, grupos y banderas</h2>
      <ul>
        <li><strong>Funciones:</strong> <code>re.search</code>, <code>re.match</code>, <code>re.fullmatch</code>, <code>re.findall</code>, <code>re.finditer</code>, <code>re.sub</code>, <code>re.split</code>, <code>re.compile</code>.</li>
        <li><strong>Clases:</strong> <code>.</code>, <code>\\d</code>, <code>\\w</code>, <code>\\s</code>, <code>\\b</code>, <code>^</code>, <code>$</code>, <code>[abc]</code>, <code>[^abc]</code>.</li>
        <li><strong>Cuantificadores:</strong> <code>*</code>, <code>+</code>, <code>?</code>, <code>{n,m}</code>; perezosos con <code>*?</code> o <code>+?</code>.</li>
        <li><strong>Grupos y lookarounds:</strong> <code>(...)</code>, con nombre <code>(?P&lt;nombre&gt;...)</code>, no capturantes <code>(?:...)</code>, lookahead positivo <code>(?=...)</code> y banderas (<code>IGNORECASE</code>, <code>MULTILINE</code>, <code>VERBOSE</code>).</li>
      </ul>

      <div class="demo-controls" style="flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <button type="button" class="code-btn" data-rx-preset="\\b\\d{2}/\\d{2}/\\d{4}\\b">Fechas dd/mm/aaaa</button>
        <button type="button" class="code-btn" data-rx-preset="#[A-Za-z0-9_]+">Hashtags</button>
        <button type="button" class="code-btn" data-rx-preset="(?P<usuario>[\\w.]+)@(?P<dominio>[\\w.-]+)">Correo con grupos</button>
      </div>
      <div id="m17-regex-tester" class="viz-card"></div>

      <div id="m17-pattern-hunter" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="regex_re_sub.py" spellcheck="false">import re

texto = "Fechas: 28/11/2026 y 01/01/2027"
iso = re.sub(r"(\\d{2})/(\\d{2})/(\\d{4})", r"\\3-\\2-\\1", texto)
print(iso)</textarea>
      </div>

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
    isSub: true,
    html: `
      <h1>Módulo 17 (Extra / Profesional) · Lección 3: Analizador de texto</h1>
      <p>
        Combinemos <code>Counter</code> (Módulo 16), <code>re</code> y el sistema de archivos virtual (<code>alicia.txt</code>) para construir un analizador completo de palabras, frecuencias, oraciones, URLs y hashtags.
      </p>

      <h2>3.1 Analizador con gráfico de barras en HTML/CSS</h2>
      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="analizador_demo.py" spellcheck="false">import re
from collections import Counter

with open("alicia.txt", encoding="utf-8") as f:
    txt = f.read()

palabras = re.findall(r"[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+", txt.lower())
vacias = {"de", "la", "a", "y", "el", "en", "que", "su", "con", "no", "sin"}
top = Counter(p for p in palabras if p not in vacias).most_common(5)
print("Total palabras:", len(palabras), "| Top 5:", top)</textarea>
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
