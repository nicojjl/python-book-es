/**
 * Módulo 11 (Extra / Intermedio): Python Pythónico (Código idiomático).
 */
window.MOD11_DATA = [
  {
    id: "m11-leccion-1",
    title: "Lección 1. Recorrer con elegancia",
    isSub: true,
    html: `
      <h1>Módulo 11 (Extra) · Python Pythónico</h1>
      <h2>Lección 1: Recorrer con elegancia</h2>
      <p>
        Escribir código <strong>pythónico</strong> significa aprovechar las herramientas propias de Python para que tus programas sean más claros, breves y menos propensos a errores.
      </p>

      <h3>1.1 <code>enumerate()</code>: índice y valor a la vez</h3>
      <p>
        En lugar de usar <code>for i in range(len(lista)):</code>, usa <code>for i, x in enumerate(lista, start=1):</code> para obtener índice y elemento directamente.
      </p>

      <h3>1.2 <code>zip()</code>: recorrer varias listas en paralelo</h3>
      <p>
        <code>zip(a, b)</code> empareja elementos posición a posición y se detiene en la lista más corta. Además, <code>dict(zip(claves, valores))</code> crea un diccionario en una sola línea.
      </p>

      <h3>1.3 <code>reversed()</code> y <code>sorted(..., key=..., reverse=True)</code></h3>
      <p>
        Usa <code>reversed(secuencia)</code> para recorrer al revés sin copiar la lista, y <code>sorted(datos, key=...)</code> para ordenar por longitud (<code>key=len</code>) o por un campo de un diccionario.
      </p>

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
      <h2>Lección 2: Comprensiones a fondo</h2>
      <h3>2.1 Comprensiones de listas</h3>
      <p>
        Permiten filtrar (<code>[x for x in datos if x &gt; 0]</code>) o transformar con condicional en la expresión (<code>["par" if x % 2 == 0 else "impar" for x in datos]</code>).
        Puedes anidar comprensiones, pero si cuesta leerla en un vistazo, es mejor usar un bucle <code>for</code> normal.
      </p>

      <h3>2.2 Comprensiones de diccionarios y 2.3 conjuntos</h3>
      <p>
        Con llaves creas diccionarios (<code>{k: v for k, v in pares}</code>) o conjuntos (<code>{x for x in datos}</code>).
      </p>

      <h3>2.4 Conjuntos (<code>set</code>) a fondo</h3>
      <p>
        Un <code>set</code> almacena elementos <strong>únicos</strong>, sin orden ni índices, con búsqueda <code>in</code> ultrarrápida.
        Soporta unión (<code>|</code>), intersección (<code>&amp;</code>), diferencia (<code>-</code>), diferencia simétrica (<code>^</code>) y subconjuntos (<code>&lt;=</code>).
      </p>

      <h3>Diagrama de Venn interactivo</h3>
      <div id="m11-venn-viz" class="viz-card"></div>

      <h3>¿Qué estructura uso?</h3>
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
      <h2>Lección 3: Funciones útiles incorporadas</h2>
      <ul>
        <li><strong><code>any()</code> y <code>all()</code>:</strong> devuelven <code>True</code> si al menos uno (<code>any</code>) o todos (<code>all</code>) los elementos son verdaderos.</li>
        <li><strong><code>map()</code> y <code>filter()</code>:</strong> aplican funciones perezosamente; en Python moderno suelen preferirse comprensiones por legibilidad.</li>
        <li><strong><code>min()</code> / <code>max()</code> con <code>key=</code> y <code>sum()</code> con generadores:</strong> por ejemplo <code>sum(x * x for x in nums)</code>.</li>
        <li><strong>Desempaquetado:</strong> intercambio <code>a, b = b, a</code>; captura con estrella <code>primero, *medio, ultimo = lista</code>; fusión de diccionarios con <code>{**a, **b}</code> o <code>a | b</code> (Python 3.9+).</li>
        <li><strong>Operador morsa (<code>:=</code>):</strong> asigna y evalúa dentro de una expresión (útil en <code>while (linea := input()) != "q":</code>; evítalo si oscurece la lectura).</li>
      </ul>

      <div class="code-playground">
        <textarea class="code-editor" data-file="builtins_pro.py" spellcheck="false">nums = [4, 7, 2, 9]
print("¿Alguno > 8?", any(n > 8 for n in nums))
print("¿Todos > 0?", all(n > 0 for n in nums))

primero, *medio, ultimo = [10, 20, 30, 40, 50]
print(primero, medio, ultimo)

d1 = {"a": 1, "b": 2}
d2 = {"b": 99, "c": 3}
print("Fusión:", d1 | d2)</textarea>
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
      <h2>Lección 4: <code>match / case</code> (coincidencia estructural)</h2>
      <p>
        Introducido en Python 3.10, <code>match / case</code> compara no solo valores literales, sino también la <strong>estructura</strong> de tuplas, listas y diccionarios, e incluso admite guardas <code>if</code> y alternativas con <code>|</code>.
        Para comparaciones simples sigue usando <code>if-elif-else</code>; usa <code>match</code> cuando despaches estructuras o comandos complejos.
      </p>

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
      <h2>Resumen del Módulo 11: Python Pythónico</h2>
      <h3>Insignias del Módulo 11</h3>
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

      <h3>Hoja de trucos</h3>
      <div class="demo-controls">
        <button type="button" id="m11-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m11-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h3>Quiz final del Módulo 11 (10 preguntas)</h3>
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
