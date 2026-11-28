window.MOD3_PART2 = [
  {
    id: "m3-leccion-4",
    title: "Lección 4. Trabajar con una parte de una lista (slices)",
    isSub: false,
    html: `
      <h1>Lección 4 — Trabajar con una parte de una lista (slices)</h1>
      <p>
        Muchas veces no necesitas toda la lista, sino un subconjunto concreto (por ejemplo los 3 primeros
        lugares de un podio). En Python esto se llama <strong>segmentación</strong> (<em>slicing</em>).
      </p>

      <h2>4.1 Hacer una segmentación (<code>slicing</code>)</h2>
      <p>
        La sintaxis es <code>lista[inicio:fin]</code> (el índice <code>fin</code> no se incluye). Si omites
        <code>inicio</code> (<code>lista[:3]</code>) empieza desde <code>0</code>; si omites <code>fin</code>
        (<code>lista[2:]</code>) llega hasta el final. Con índices negativos puedes tomar los últimos elementos
        (<code>lista[-3:]</code>).
      </p>

      <div class="interactive-widget" id="m3-slice-lab">
        <div class="widget-title">Visualizador interactivo de slicing en listas</div>
        <div class="slice-sliders">
          <label>inicio: <strong id="m3-sl-s-val">1</strong> <input type="range" id="m3-sl-s" min="0" max="5" value="1" /></label>
          <label>fin: <strong id="m3-sl-e-val">4</strong> <input type="range" id="m3-sl-e" min="0" max="5" value="4" /></label>
        </div>
        <div class="list-visualizer" id="m3-slice-cells"></div>
        <div class="demo-code-line" id="m3-slice-code"></div>
      </div>

      <h2>4.2 Recorrer un segmento con un bucle <code>for</code></h2>
      <div class="code-playground" data-filename="slice_loop.py">
        <textarea class="code-editor" spellcheck="false">jugadores = ["charles", "martina", "michael", "florence", "eli"]
print("Los tres primeros jugadores:")
for jugador in jugadores[:3]:
    print(jugador.title())</textarea>
      </div>

      <h2>4.3 Copiar una lista (<code>lista[:]</code> vs. asignación directa)</h2>
      <p>
        Para copiar una lista de forma independiente usa un slice completo <code>nueva = original[:]</code>
        (o <code>original.copy()</code>). Escribir <code>nueva = original</code> <strong>no copia</strong>:
        solo crea dos etiquetas apuntando a la <strong>misma caja</strong> en memoria, mientras que
        <code>[:]</code> crea <strong>dos cajas distintas</strong>.
      </p>

      <div class="interactive-widget" id="m3-copy-demo">
        <div class="widget-title">Demo interactiva: asignación directa (<code>=</code>) vs. copia real (<code>[:]</code>)</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-mod" data-copy-mode="alias">Probar nueva = original</button>
          <button type="button" class="code-btn btn-viz-copy" data-copy-mode="slice">Probar nueva = original[:]</button>
          <button type="button" class="code-btn btn-viz-add" id="m3-copy-append">nueva.append("helado")</button>
        </div>
        <div class="demo-code-line" id="m3-copy-code"></div>
        <div class="sort-row-label">Lista <code>original</code>:</div>
        <div class="list-visualizer" id="m3-copy-orig"></div>
        <div class="sort-row-label">Lista <code>nueva</code>:</div>
        <div class="list-visualizer" id="m3-copy-new"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-4-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-11"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-12"></div>
    `
  },
  {
    id: "m3-leccion-5",
    title: "Lección 5. Tuplas",
    isSub: false,
    html: `
      <h1>Lección 5 — Tuplas</h1>
      <p>
        A veces necesitas una colección de valores que <strong>no deba cambiar</strong> durante la ejecución
        del programa (por ejemplo las dimensiones fijas de una ventana). En Python, una lista inmutable se
        llama <strong>tupla</strong>.
      </p>

      <h2>5.1 Definir una tupla</h2>
      <p>
        Se define usando paréntesis <code>()</code> en lugar de corchetes. Se accede por índice igual que en
        las listas, pero si intentas modificar un elemento Python lanza
        <code>TypeError: 'tuple' object does not support item assignment</code>. Nota: una tupla de un solo
        elemento necesita una coma al final: <code>(3,)</code>.
      </p>

      <div class="code-playground" data-filename="dimensions.py">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
print("Ancho:", dimensiones[0])
print("Alto:", dimensiones[1])

unica = (3,)
print("Tupla de 1 elemento:", unica, type(unica))</textarea>
      </div>

      <table>
        <thead>
          <tr><th>Característica</th><th>Lista (<code>list</code>)</th><th>Tupla (<code>tuple</code>)</th></tr>
        </thead>
        <tbody>
          <tr><td>Sintaxis</td><td>Corchetes <code>[1, 2]</code></td><td>Paréntesis <code>(1, 2)</code></td></tr>
          <tr><td>¿Se puede modificar?</td><td>Sí (mutable)</td><td>No (inmutable)</td></tr>
          <tr><td>Cuándo usarla</td><td>Colecciones que crecen o cambian</td><td>Datos fijos (ej. dimensiones de pantalla)</td></tr>
        </tbody>
      </table>

      <h2>5.2 Recorrer todos los valores de una tupla con un bucle <code>for</code></h2>
      <div class="code-playground" data-filename="tuple_loop.py">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
for d in dimensiones:
    print(d)</textarea>
      </div>

      <h2>5.3 Sobrescribir una tupla</h2>
      <p>
        Aunque no puedes modificar un elemento individual, sí puedes <strong>reasignar la variable</strong> a una
        tupla completamente nueva:
      </p>

      <div class="code-playground" data-filename="tuple_reassign.py">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
print("Original:", dimensiones)

dimensiones = (400, 100)
print("Nueva tupla:", dimensiones)</textarea>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-4-13"></div>
    `
  },
  {
    id: "m3-leccion-6",
    title: "Lección 6. Dar estilo a tu código (PEP 8)",
    isSub: false,
    html: `
      <h1>Lección 6 — Dar estilo a tu código (PEP 8)</h1>
      <p>
        Escribir código que funcione es solo la mitad del trabajo; la otra mitad es que sea fácil de leer
        para ti y para otras personas. La comunidad de Python sigue la guía de estilo oficial llamada
        <strong>PEP 8</strong>.
      </p>

      <h2>6.1 La guía de estilo PEP 8</h2>
      <p>
        <em>PEP</em> significa <em>Python Enhancement Proposal</em>. PEP 8 reúne convenciones compartidas para
        que todo proyecto en Python tenga una apariencia limpia y coherente.
      </p>

      <h2>6.2 Indentación: 4 espacios por nivel</h2>
      <p>
        Usa siempre <strong>4 espacios</strong> por nivel de indentación y evita mezclar tabulaciones con
        espacios.
      </p>

      <h2>6.3 Longitud de línea: máximo 79 caracteres</h2>
      <p>
        PEP 8 recomienda limitar las líneas de código a <strong>79 caracteres</strong> (y comentarios/docstrings
        a 72) para poder ver dos archivos lado a lado cómodamente sin desplazamiento horizontal.
      </p>

      <h2>6.4 Líneas en blanco</h2>
      <p>
        Usa líneas en blanco con moderación para separar bloques lógicos relacionados, sin dejar espacios
        excesivos que fragmenten el archivo.
      </p>

      <h2>6.5 Otras pautas de estilo</h2>
      <p>
        Coloca un espacio alrededor de operadores (<code>x = 1 + 2</code> en lugar de <code>x=1+2</code>),
        usa <code>snake_case</code> para variables y escribe comentarios claros que expliquen el porqué.
      </p>

      <div class="interactive-widget" id="m3-pep8-game">
        <div class="widget-title">Mini juego: ¿Cuál versión sigue PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Versión A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>Nombres=["ana","luis"]
for N in Nombres:
  print(N)</code></pre>
          </div>
          <div class="div-card">
            <strong>Versión B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>nombres = ["ana", "luis"]

for nombre in nombres:
    print(nombre)</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep="a">Elegir Versión A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep="b">Elegir Versión B</button>
        </div>
        <div id="m3-pep8-feedback" style="font-size: 0.9rem;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-4-14"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-15"></div>
    `
  },
  {
    id: "m3-resumen",
    title: "Resumen del Módulo 3",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 3</h1>
      <p>
        En este módulo dominaste cómo recorrer listas con <code>for</code>, generar rangos numéricos, usar
        comprensiones, extraer segmentos, proteger datos con tuplas y escribir código limpio según PEP 8.
      </p>

      <h2>Insignias del Módulo 3</h2>
      <div class="badge-grid" id="m3-badges">
        <div class="mod-badge" data-badge="rey-bucle">
          <div class="mod-badge-title">👑 Rey del bucle</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="maestro-range">
          <div class="mod-badge-title">🔢 Maestro de range</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="cortador">
          <div class="mod-badge-title">✂️ Cortador de listas</div>
          <div class="mod-badge-desc">Completa la Lección 4 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="inmutable">
          <div class="mod-badge-title">🔒 Inmutable</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 4-13 (Tuplas).</div>
        </div>
        <div class="mod-badge" data-badge="codigo-limpio">
          <div class="mod-badge-title">✨ Código limpio</div>
          <div class="mod-badge-desc">Resuelve los Ejercicios 4-14 y 4-15 (PEP 8).</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 3</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m3-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m3-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Herramienta</th><th>Sintaxis</th><th>Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Bucle <code>for</code></td><td><code>for x in lista:</code></td><td>Recorrer cada elemento uno por uno.</td></tr>
          <tr><td><code>range()</code></td><td><code>range(1, 6)</code> / <code>range(2, 11, 2)</code></td><td>Secuencias numéricas (límite superior excluido).</td></tr>
          <tr><td>Estadísticas</td><td><code>min(l)</code>, <code>max(l)</code>, <code>sum(l)</code></td><td>Mínimo, máximo y suma de una lista numérica.</td></tr>
          <tr><td>Comprensión</td><td><code>[x ** 2 for x in range(1, 6)]</code></td><td>Construir listas en una línea.</td></tr>
          <tr><td>Slices</td><td><code>lista[1:4]</code>, <code>lista[:3]</code>, <code>lista[-3:]</code></td><td>Extraer segmentos de una lista.</td></tr>
          <tr><td>Copia real</td><td><code>copia = original[:]</code></td><td>Crear lista independiente (no alias).</td></tr>
          <tr><td>Tuplas</td><td><code>dims = (200, 50)</code>, <code>(3,)</code></td><td>Colecciones inmutables con paréntesis.</td></tr>
          <tr><td>PEP 8</td><td>4 espacios, &le; 79 chars, <code>snake_case</code></td><td>Mantener el código legible y uniforme.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod3-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué convención de nombres se recomienda en <code>for ... in ...:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q1" value="a" /> Todo en mayúsculas.</label>
            <label class="quiz-option"><input type="radio" name="m3q1" value="b" /> Singular para el elemento y plural para la lista (<code>for gato in gatos:</code>).</label>
            <label class="quiz-option"><input type="radio" name="m3q1" value="c" /> Usar siempre <code>x</code> e <code>y</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cuándo ocurre un error lógico de indentación después de un bucle <code>for</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q2" value="a" /> Cuando dejas indentada una línea que debía ejecutarse una sola vez al final.</label>
            <label class="quiz-option"><input type="radio" name="m3q2" value="b" /> Cuando olvidas los dos puntos <code>:</code>.</label>
            <label class="quiz-option"><input type="radio" name="m3q2" value="c" /> Cuando no indentas la primera línea del bucle.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué números genera <code>list(range(1, 5))</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q3" value="a" /> <code>[1, 2, 3, 4, 5]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q3" value="b" /> <code>[0, 1, 2, 3, 4]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q3" value="c" /> <code>[1, 2, 3, 4]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué hace el tercer argumento de <code>range(2, 11, 2)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q4" value="a" /> Repite la lista 2 veces.</label>
            <label class="quiz-option"><input type="radio" name="m3q4" value="b" /> Indica el incremento o paso entre cada número.</label>
            <label class="quiz-option"><input type="radio" name="m3q4" value="c" /> Limita la lista a 2 elementos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Cuál es la sintaxis correcta de una list comprehension?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q5" value="a" /> <code>[n ** 2 for n in range(1, 6)]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="b" /> <code>(for n in range(1, 6): n ** 2)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="c" /> <code>{n ** 2; n in range(1, 6)}</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Qué devuelve <code>items[-3:]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q6" value="a" /> Los primeros 3 elementos.</label>
            <label class="quiz-option"><input type="radio" name="m3q6" value="b" /> Solo el tercer elemento desde el final.</label>
            <label class="quiz-option"><input type="radio" name="m3q6" value="c" /> Los últimos 3 elementos de la lista.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cómo copias correctamente una lista para que sea independiente?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q7" value="a" /> <code>copia = original</code></label>
            <label class="quiz-option"><input type="radio" name="m3q7" value="b" /> <code>copia = original[:]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q7" value="c" /> <code>copia = original[0]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Cómo se define una tupla de un solo elemento?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q8" value="a" /> <code>(3,)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q8" value="b" /> <code>(3)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q8" value="c" /> <code>[3,]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué ocurre si intentas cambiar <code>tupla[0] = 99</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q9" value="a" /> Se actualiza sin problemas.</label>
            <label class="quiz-option"><input type="radio" name="m3q9" value="b" /> Crea una copia nueva automáticamente.</label>
            <label class="quiz-option"><input type="radio" name="m3q9" value="c" /> Lanza <code>TypeError</code> porque las tuplas son inmutables.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Según PEP 8, ¿cuántos espacios se usan por nivel de indentación y cuál es el límite clásico de caracteres por línea?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q10" value="a" /> 2 espacios y 120 caracteres.</label>
            <label class="quiz-option"><input type="radio" name="m3q10" value="b" /> 4 espacios y 79 caracteres.</label>
            <label class="quiz-option"><input type="radio" name="m3q10" value="c" /> 8 espacios y 60 caracteres.</label>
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
