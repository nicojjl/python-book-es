window.MOD4_PART2 = [
  {
    id: "m4-leccion-4",
    title: "Lección 4. Usar sentencias if con listas",
    isSub: false,
    html: `
      <h1>Lección 4 — Usar sentencias <code>if</code> con listas</h1>
      <p>
        Combinar bucles <code>for</code> con sentencias <code>if</code> te permite detectar valores especiales,
        validar listas vacías y cruzar pedidos contra inventario disponible.
      </p>

      <h2>4.1 Comprobar elementos especiales</h2>
      <div class="code-playground" data-filename="toppings.py">
        <textarea class="code-editor" spellcheck="false">ingredientes = ["champiñones", "pimientos verdes", "queso extra"]

for ingrediente in ingredientes:
    if ingrediente == "pimientos verdes":
        print("Lo siento, no tenemos pimientos verdes ahora.")
    else:
        print(f"Añadiendo {ingrediente}.")</textarea>
      </div>

      <h2>4.2 Comprobar que una lista no esté vacía</h2>
      <p>
        En Python, una lista vacía (<code>[]</code>) se evalúa como <code>False</code> y una lista con al menos
        un elemento se evalúa como <code>True</code>. El patrón estándar es <code>if lista: ... else: ...</code>:
      </p>

      <div class="code-playground" data-filename="lista_vacia.py">
        <textarea class="code-editor" spellcheck="false">ingredientes = []

if ingredientes:
    for ing in ingredientes:
        print(f"Añadiendo {ing}.")
else:
    print("¿Seguro que quieres una pizza solo de masa y queso?")</textarea>
      </div>

      <h2>4.3 Usar varias listas</h2>
      <p>
        Puedes comparar los ingredientes que pide un cliente contra una lista (o tupla) de ingredientes
        disponibles usando <code>in</code>:
      </p>

      <div class="interactive-widget" id="m4-pizza-demo">
        <div class="widget-title">Demo interactiva "Pizzería": disponibles vs. solicitados</div>
        <p style="font-size: 0.88rem; margin-bottom: 8px;">
          Disponibles: <code>["champiñones", "aceitunas", "pepperoni", "queso extra"]</code>
        </p>
        <div class="demo-controls" id="m4-pizza-checks">
          <label class="quiz-option"><input type="checkbox" value="champiñones" checked /> champiñones</label>
          <label class="quiz-option"><input type="checkbox" value="papas fritas" checked /> papas fritas</label>
          <label class="quiz-option"><input type="checkbox" value="queso extra" checked /> queso extra</label>
          <label class="quiz-option"><input type="checkbox" value="piña" /> piña</label>
        </div>
        <div class="demo-code-line" id="m4-pizza-out" style="white-space: pre-wrap;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-11"></div>
    `
  },
  {
    id: "m4-leccion-5",
    title: "Lección 5. Dar estilo a tus sentencias if",
    isSub: false,
    html: `
      <h1>Lección 5 — Dar estilo a tus sentencias <code>if</code></h1>
      <p>
        PEP 8 recomienda colocar <strong>un solo espacio</strong> alrededor de los operadores de comparación
        como <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y
        <code>&gt;=</code>. Por ejemplo, <code>if edad &lt; 4:</code> es mucho más legible que
        <code>if edad&lt;4:</code>.
      </p>

      <div class="interactive-widget" id="m4-pep8-if-game">
        <div class="widget-title">Mini juego: ¿Cuál sentencia <code>if</code> sigue PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Opción A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>if edad&lt;4:
  precio=0
elif edad&lt;18:
  precio=25</code></pre>
          </div>
          <div class="div-card">
            <strong>Opción B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>if edad < 4:
    precio = 0
elif edad < 18:
    precio = 25</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep4="a">Elegir Opción A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep4="b">Elegir Opción B</button>
        </div>
        <div id="m4-pep8-if-fb" style="font-size: 0.9rem;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-12"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-13"></div>
    `
  },
  {
    id: "m4-resumen",
    title: "Resumen del Módulo 4",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 4</h1>
      <p>
        En este módulo aprendiste a controlar el flujo de tus programas mediante pruebas condicionales,
        cadenas <code>if-elif-else</code>, combinación con listas y estilo PEP 8.
      </p>

      <h2>Insignias del Módulo 4</h2>
      <div class="badge-grid" id="m4-badges">
        <div class="mod-badge" data-badge="detective">
          <div class="mod-badge-title">🔍 Detective de condiciones</div>
          <div class="mod-badge-desc">Completa la Lección 2 del Módulo 4.</div>
        </div>
        <div class="mod-badge" data-badge="decisiones">
          <div class="mod-badge-title">🧭 Tomador de decisiones</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 4.</div>
        </div>
        <div class="mod-badge" data-badge="guardian">
          <div class="mod-badge-title">🛡️ Guardián de listas</div>
          <div class="mod-badge-desc">Completa la Lección 4 del Módulo 4.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 4</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m4-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m4-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Concepto</th><th>Sintaxis</th><th>Descripción</th></tr>
        </thead>
        <tbody>
          <tr><td>Comparación</td><td><code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td><td>Devuelve <code>True</code> o <code>False</code>.</td></tr>
          <tr><td>Lógicos</td><td><code>cond1 and cond2</code> / <code>cond1 or cond2</code></td><td>Combinan múltiples pruebas condicionales.</td></tr>
          <tr><td>Pertenencia</td><td><code>x in lista</code> / <code>x not in lista</code></td><td>Comprueba si un elemento está o no en una lista.</td></tr>
          <tr><td><code>if-elif-else</code></td><td><code>if c1: ... elif c2: ... else: ...</code></td><td>Ejecuta solo la primera rama verdadera.</td></tr>
          <tr><td>Lista vacía</td><td><code>if lista:</code></td><td><code>True</code> si tiene elementos; <code>False</code> si está vacía.</td></tr>
          <tr><td>Estilo PEP 8</td><td><code>if edad &lt; 4:</code></td><td>Un espacio alrededor de operadores de comparación.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod4-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué diferencia hay entre <code>=</code> y <code>==</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q1" value="a" /> Son idénticos.</label>
            <label class="quiz-option"><input type="radio" name="m4q1" value="b" /> <code>=</code> asigna un valor; <code>==</code> compara igualdad.</label>
            <label class="quiz-option"><input type="radio" name="m4q1" value="c" /> <code>==</code> solo funciona con números.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cómo comparas dos textos ignorando mayúsculas sin modificar la variable original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q2" value="a" /> <code>nombre.lower() == "audi"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="b" /> <code>nombre = "audi"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="c" /> <code>nombre.strip() == "Audi"</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué devuelve <code>True and False</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q3" value="a" /> <code>True</code></label>
            <label class="quiz-option"><input type="radio" name="m4q3" value="b" /> <code>None</code></label>
            <label class="quiz-option"><input type="radio" name="m4q3" value="c" /> <code>False</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué operador comprueba si un usuario NO está en una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q4" value="a" /> <code>!= in</code></label>
            <label class="quiz-option"><input type="radio" name="m4q4" value="b" /> <code>not in</code></label>
            <label class="quiz-option"><input type="radio" name="m4q4" value="c" /> <code>out of</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. En una cadena <code>if-elif-else</code>, ¿cuántos bloques se ejecutan como máximo?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q5" value="a" /> Solo uno (el primero cuya condición sea <code>True</code>).</label>
            <label class="quiz-option"><input type="radio" name="m4q5" value="b" /> Todos los que sean <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q5" value="c" /> Siempre se ejecuta también el <code>else</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Cuándo debes usar varios <code>if</code> seguidos en lugar de <code>if-elif-else</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q6" value="a" /> Cuando solo debe ejecutarse una opción.</label>
            <label class="quiz-option"><input type="radio" name="m4q6" value="b" /> Cuando quieres ahorrar dos puntos.</label>
            <label class="quiz-option"><input type="radio" name="m4q6" value="c" /> Cuando necesitas evaluar todas las condiciones independientemente.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cómo evalúa Python <code>if []:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q7" value="a" /> Como <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q7" value="b" /> Como <code>False</code> (lista vacía).</label>
            <label class="quiz-option"><input type="radio" name="m4q7" value="c" /> Lanza <code>ValueError</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Es obligatorio incluir siempre un bloque <code>else</code> al final de un <code>if-elif</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q8" value="a" /> No, se puede omitir o terminar con un <code>elif</code> específico.</label>
            <label class="quiz-option"><input type="radio" name="m4q8" value="b" /> Sí, siempre da error de sintaxis sin <code>else</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q8" value="c" /> Solo si usas números.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Cuál línea sigue correctamente el estilo PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q9" value="a" /> <code>if edad&lt;18:</code></label>
            <label class="quiz-option"><input type="radio" name="m4q9" value="b" /> <code>if edad  &lt;  18 :</code></label>
            <label class="quiz-option"><input type="radio" name="m4q9" value="c" /> <code>if edad &lt; 18:</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué valores booleanos válidos existen en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q10" value="a" /> <code>true</code> y <code>false</code> en minúsculas.</label>
            <label class="quiz-option"><input type="radio" name="m4q10" value="b" /> <code>True</code> y <code>False</code> con inicial mayúscula.</label>
            <label class="quiz-option"><input type="radio" name="m4q10" value="c" /> <code>YES</code> y <code>NO</code>.</label>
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
