/**
 * Módulo 11 (Extra / Intermedio): Python Pythónico (Código idiomático).
 */
window.MOD11_DATA = [
  {
    id: "m11-leccion-1",
    title: "Lección 1. Recorrer con elegancia",
    isSub: true,
    html: `
      <h1>Módulo 11 (Extra) · Lección 1: Recorrer con elegancia</h1>
      <p>
        Escribir código <strong>pythónico</strong> significa aprovechar las herramientas integradas del lenguaje para expresar tu intención de forma directa, legible y libre de contadores manuales propensos a errores (<em>off-by-one</em>).
        En lenguajes como C es común recorrer listas mediante índices numéricos; en Python iteramos directamente sobre los elementos.
      </p>

      <h2>1.1 <code>enumerate()</code>: índice y valor a la vez</h2>
      <p>
        Cuando necesites la posición además del valor, evita <code>for i in range(len(lista)):</code>. Usa <code>for indice, valor in enumerate(lista, start=1):</code>.
        El parámetro opcional <code>start</code> te permite empezar la numeración en <code>1</code> (ideal para rankings o menús) sin sumar <code>+ 1</code> dentro del bucle.
      </p>

      <h2>1.2 <code>zip()</code>: recorrer varias listas en paralelo</h2>
      <p>
        <code>zip(lista_a, lista_b)</code> empareja elementos posición a posición y se detiene automáticamente cuando termina la lista más corta (evitando <code>IndexError</code>).
        Además, puedes construir un diccionario en una sola línea con <code>dict(zip(claves, valores))</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="enumerate_zip.py" spellcheck="false">estudiantes = ["Ana", "Luis", "Eva"]
notas = [95, 88, 92]

for pos, (nombre, nota) in enumerate(zip(estudiantes, notas), start=1):
    print(f"{pos}. {nombre}: {nota} puntos")

boletin = dict(zip(estudiantes, notas))
print("Diccionario:", boletin)</textarea>
      </div>

      <h2>1.3 <code>reversed()</code> y <code>sorted()</code> con <code>key=</code></h2>
      <p>
        <code>reversed(secuencia)</code> recorre en orden inverso sin crear una copia en memoria.
        Por su parte, <code>sorted(datos, key=funcion, reverse=True)</code> ordena cualquier iterable usando un criterio personalizado, como <code>key=len</code> para ordenar palabras por longitud o una función para ordenar diccionarios por un campo concreto.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="sorted_reversed.py" spellcheck="false">palabras = ["python", "c", "javascript", "go"]
print("Por longitud:", sorted(palabras, key=len))
print("Al revés:", list(reversed(palabras)))

alumnos = [{"nombre": "Luis", "nota": 82}, {"nombre": "Ana", "nota": 96}]
top = sorted(alumnos, key=lambda a: a["nota"], reverse=True)
print("Mejor alumno:", top[0])</textarea>
      </div>

      <h3>Demo interactiva: Antes y después (no pythónico vs. pythónico)</h3>
      <div id="m11-before-after" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e11-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-2"></div>
    `
  },
  {
    id: "m11-leccion-2",
    title: "Lección 2. Comprensiones y conjuntos",
    isSub: true,
    html: `
      <h1>Módulo 11 (Extra) · Lección 2: Comprensiones a fondo</h1>
      <p>
        Las <strong>comprensiones</strong> permiten construir listas, diccionarios o conjuntos a partir de otro iterable en una expresión compacta y muy expresiva, reemplazando el patrón clásico de crear una colección vacía y hacer <code>.append()</code> dentro de un <code>for</code>.
      </p>

      <h2>2.1 Comprensiones de listas: filtrar vs. transformar</h2>
      <p>
        Si pones <code>if</code> <strong>al final</strong> (<code>[x for x in datos if x &gt; 0]</code>), estás <strong>filtrando</strong> elementos.
        Si pones <code>if ... else ...</code> <strong>al principio</strong> (<code>["par" if x % 2 == 0 else "impar" for x in datos]</code>), estás <strong>transformando</strong> cada elemento.
        Aunque existen comprensiones anidadas, recuerda la regla práctica: si cuesta entenderla de un vistazo, escribe un bucle <code>for</code> tradicional.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="comprensiones.py" spellcheck="false">numeros = [-3, 0, 2, 5, 8]
positivos = [n for n in numeros if n > 0]
etiquetas = ["par" if n % 2 == 0 else "impar" for n in positivos]
print("Positivos:", positivos)
print("Etiquetas:", etiquetas)

# Comprensión de diccionario y de conjunto
cuadrados_dict = {n: n ** 2 for n in positivos}
unicos = {len(p) for p in ["sol", "luna", "mar", "estrella"]}
print("Dict:", cuadrados_dict, "| Longitudes únicas:", unicos)</textarea>
      </div>

      <h2>2.2 Conjuntos (<code>set</code>) a fondo y operaciones matemáticas</h2>
      <p>
        Un <code>set</code> almacena elementos <strong>únicos</strong>, sin orden ni índices, y ofrece búsquedas con <code>in</code> prácticamente instantáneas frente a una lista.
        Sus operadores de teoría de conjuntos son muy claros: unión (<code>A | B</code>), intersección (<code>A &amp; B</code>), diferencia (<code>A - B</code>), diferencia simétrica (<code>A ^ B</code>) y subconjunto (<code>A &lt;= B</code>).
      </p>
      <div class="note-box">
        <strong>Error común:</strong> <code>{}</code> vacío crea un <strong>diccionario</strong>, no un conjunto. Para crear un conjunto vacío escribe siempre <code>set()</code>.
      </div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="conjuntos_ops.py" spellcheck="false">backend = {"Python", "SQL", "Docker"}
frontend = {"HTML", "CSS", "Python"}

print("Todos:", backend | frontend)
print("En común:", backend & frontend)
print("Solo backend:", backend - frontend)
print("Exclusivos:", backend ^ frontend)</textarea>
      </div>

      <h3>Diagrama de Venn interactivo</h3>
      <div id="m11-venn-viz" class="viz-card"></div>

      <h2>2.3 ¿Qué estructura uso?</h2>
      <table>
        <thead><tr><th>Estructura</th><th>Ordenada</th><th>Mutable</th><th>Duplicados</th><th>Uso ideal</th></tr></thead>
        <tbody>
          <tr><td><code>list</code></td><td>Sí</td><td>Sí</td><td>Sí</td><td>Secuencias donde importa el orden.</td></tr>
          <tr><td><code>tuple</code></td><td>Sí</td><td>No</td><td>Sí</td><td>Registros fijos que no deben cambiar.</td></tr>
          <tr><td><code>set</code></td><td>No</td><td>Sí</td><td>No</td><td>Unicidad, operaciones de conjuntos, <code>in</code> rápido.</td></tr>
          <tr><td><code>dict</code></td><td>Inserción</td><td>Sí</td><td>Claves únicas</td><td>Asociar clave → valor.</td></tr>
        </tbody>
      </table>

      <h3>Juego: Convierte el bucle</h3>
      <div id="m11-loop-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e11-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-5"></div>
    `
  },
  {
    id: "m11-leccion-3",
    title: "Lección 3. Funciones incorporadas y desempaquetado",
    isSub: true,
    html: `
      <h1>Módulo 11 (Extra) · Lección 3: Funciones útiles incorporadas</h1>
      <p>
        Python incluye funciones integradas que resuelven patrones cotidianos sin necesidad de escribir bucles con banderas booleanas ni variables temporales.
      </p>

      <h2>3.1 <code>any()</code>, <code>all()</code>, <code>min()</code>/<code>max()</code> y <code>sum()</code></h2>
      <ul>
        <li><strong><code>any(iterable)</code>:</strong> devuelve <code>True</code> en cuanto encuentra un elemento verdadero (evaluación en cortocircuito).</li>
        <li><strong><code>all(iterable)</code>:</strong> devuelve <code>True</code> solo si todos los elementos son verdaderos.</li>
        <li><strong><code>min()</code> / <code>max()</code> con <code>key=</code> y <code>sum()</code> con generadores:</strong> evitan crear listas intermedias innecesarias.</li>
      </ul>

      <div class="code-playground">
        <textarea class="code-editor" data-file="builtins_pro.py" spellcheck="false">nums = [4, 7, 2, 9]
print("¿Alguno > 8?", any(n > 8 for n in nums))
print("¿Todos > 0?", all(n > 0 for n in nums))
print("Suma de cuadrados:", sum(n ** 2 for n in nums))

nombres = ["Ana", "Alejandra", "Luis"]
print("Nombre más largo:", max(nombres, key=len))</textarea>
      </div>

      <h2>3.2 Desempaquetado avanzado y operador morsa (<code>:=</code>)</h2>
      <p>
        Puedes intercambiar dos variables sin variable auxiliar (<code>a, b = b, a</code>), capturar elementos sobrantes en una lista con el asterisco (<code>primero, *medio, ultimo = lista</code>) y fusionar diccionarios con <code>{**d1, **d2}</code> o <code>d1 | d2</code> (Python 3.9+).
        El <strong>operador morsa</strong> (<code>:=</code>) asigna y devuelve un valor dentro de una expresión; úsalo cuando evite repetir una llamada costosa, pero nunca si hace la línea difícil de leer.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="desempaquetado_morsa.py" spellcheck="false">a, b = 10, 20
a, b = b, a
print("Intercambiados:", a, b)

primero, *medio, ultimo = [10, 20, 30, 40, 50]
print("Extremos y centro:", primero, medio, ultimo)

d1 = {"a": 1, "b": 2}
d2 = {"b": 99, "c": 3}
print("Fusión:", d1 | d2)

texto = "Python 3.12"
if (n := len(texto)) > 5:
    print(f"Texto largo ({n} caracteres)")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e11-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-7"></div>
    `
  },
  {
    id: "m11-leccion-4",
    title: "Lección 4. match / case (Python 3.10+)",
    isSub: true,
    html: `
      <h1>Módulo 11 (Extra) · Lección 4: <code>match / case</code> (coincidencia estructural)</h1>
      <p>
        Introducido en Python 3.10, <code>match / case</code> no es un simple <code>switch</code> como en C o Java: realiza <strong>coincidencia de patrones estructurales</strong> (<em>structural pattern matching</em>).
        Permite inspeccionar simultáneamente la forma de una tupla, lista o diccionario, extraer valores en variables locales, combinar alternativas con <code>|</code> y añadir condiciones extra mediante guardas <code>if</code>.
      </p>

      <h2>4.1 Patrones con literales, secuencias, <code>|</code> y guardas <code>if</code></h2>
      <p>
        Cuando solo comparas un valor simple o un rango (<code>if edad &gt;= 18:</code>), <code>if-elif-else</code> sigue siendo más claro. Usa <code>match</code> cuando recibas comandos, mensajes JSON o tuplas con distintas formas.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="match_secuencias.py" spellcheck="false">def analizar_punto(punto):
    match punto:
        case (0, 0):
            return "Origen"
        case (x, 0) | (0, x):
            return f"Sobre un eje en {x}"
        case (x, y) if x == y:
            return f"Diagonal en ({x}, {y})"
        case (x, y):
            return f"Punto libre ({x}, {y})"
        case _:
            return "No es un punto 2D"

for p in [(0, 0), (5, 0), (3, 3), (2, 7)]:
    print(p, "->", analizar_punto(p))</textarea>
      </div>

      <h2>4.2 Patrones con diccionarios</h2>
      <p>
        También puedes hacer <code>match</code> directamente sobre diccionarios comprobando que existan ciertas claves y extrayendo sus valores.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="match_diccionarios.py" spellcheck="false">def procesar_evento(evento):
    match evento:
        case {"tipo": "click", "x": x, "y": y}:
            print(f"Clic en ({x}, {y})")
        case {"tipo": "tecla", "valor": "Escape" | "q"}:
            print("Saliendo del programa...")
        case _:
            print("Evento no reconocido")

procesar_evento({"tipo": "click", "x": 120, "y": 45})
procesar_evento({"tipo": "tecla", "valor": "q"})</textarea>
      </div>

      <h3>Demo interactiva: Clasificador de comandos con <code>match</code></h3>
      <div id="m11-match-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e11-8"></div>
    `
  },
  {
    id: "m11-resumen",
    title: "Resumen del Módulo 11",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 11: Python Pythónico</h1>
      <h2>Insignias del Módulo 11</h2>
      <div id="m11-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m11-b1">
          <div class="mod-badge-title">🐍 Pythónico</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 o los ejercicios E11.1 a E11.4.</div>
        </div>
        <div class="mod-badge" data-badge-id="m11-b2">
          <div class="mod-badge-title">⭕ Teórico de conjuntos</div>
          <div class="mod-badge-desc">Completa el ejercicio E11.5 (Amigos en común).</div>
        </div>
        <div class="mod-badge" data-badge-id="m11-b3">
          <div class="mod-badge-title">🎯 Coincidencia perfecta</div>
          <div class="mod-badge-desc">Completa la Lección 4 o el ejercicio E11.8 (<code>match/case</code>).</div>
        </div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m11-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m11-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 11 (10 preguntas)</h2>
      <div id="mod11-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Qué hace <code>enumerate(lista, start=1)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q1" value="a" /> Ordena la lista.</label><label class="quiz-option"><input type="radio" name="m11q1" value="b" /> Devuelve pares <code>(indice, valor)</code> empezando en 1.</label><label class="quiz-option"><input type="radio" name="m11q1" value="c" /> Elimina duplicados.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Qué ocurre con <code>zip(a, b)</code> si <code>a</code> tiene 5 elementos y <code>b</code> tiene 3?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q2" value="a" /> Se detiene al llegar a 3 pares.</label><label class="quiz-option"><input type="radio" name="m11q2" value="b" /> Lanza <code>IndexError</code>.</label><label class="quiz-option"><input type="radio" name="m11q2" value="c" /> Rellena con ceros.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Cuál es una comprensión de diccionario válida?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q3" value="a" /> <code>[k: v for k, v in items]</code></label><label class="quiz-option"><input type="radio" name="m11q3" value="b" /> <code>{k for k in items}</code></label><label class="quiz-option"><input type="radio" name="m11q3" value="c" /> <code>{k: v for k, v in items}</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Qué operador calcula la intersección de dos conjuntos <code>A</code> y <code>B</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q4" value="a" /> <code>|</code></label><label class="quiz-option"><input type="radio" name="m11q4" value="b" /> <code>&amp;</code></label><label class="quiz-option"><input type="radio" name="m11q4" value="c" /> <code>^</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Qué devuelve <code>all([True, False, True])</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q5" value="a" /> <code>False</code></label><label class="quiz-option"><input type="radio" name="m11q5" value="b" /> <code>True</code></label><label class="quiz-option"><input type="radio" name="m11q5" value="c" /> <code>None</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. Tras <code>a, *b, c = [1, 2, 3, 4]</code>, ¿qué vale <code>b</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q6" value="a" /> <code>2</code></label><label class="quiz-option"><input type="radio" name="m11q6" value="b" /> <code>(2, 3)</code></label><label class="quiz-option"><input type="radio" name="m11q6" value="c" /> <code>[2, 3]</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. ¿Cómo fusionas dos diccionarios <code>d1</code> y <code>d2</code> en Python 3.9+?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q7" value="a" /> <code>d1 + d2</code></label><label class="quiz-option"><input type="radio" name="m11q7" value="b" /> <code>d1 | d2</code></label><label class="quiz-option"><input type="radio" name="m11q7" value="c" /> <code>d1 &amp; d2</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Para qué sirve el operador <code>:=</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q8" value="a" /> Asignar un valor a una variable dentro de una expresión.</label><label class="quiz-option"><input type="radio" name="m11q8" value="b" /> Comparar identidad.</label><label class="quiz-option"><input type="radio" name="m11q8" value="c" /> Crear una tupla.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. En <code>match x:</code>, ¿qué patrón actúa como comodín por defecto?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q9" value="a" /> <code>case default:</code></label><label class="quiz-option"><input type="radio" name="m11q9" value="b" /> <code>case else:</code></label><label class="quiz-option"><input type="radio" name="m11q9" value="c" /> <code>case _:</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué ventaja clave tiene un <code>set</code> sobre una <code>list</code> para comprobar <code>x in coleccion</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q10" value="a" /> Mantiene índices numéricos.</label><label class="quiz-option"><input type="radio" name="m11q10" value="b" /> Búsqueda casi instantánea (O(1)) y sin duplicados.</label><label class="quiz-option"><input type="radio" name="m11q10" value="c" /> Permite elementos mutables dentro.</label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
