window.MOD2_PART2 = [
  {
    id: "m2-leccion-3",
    title: "Lección 3. Organizar una lista",
    isSub: false,
    html: `
      <h1>Lección 3 — Organizar una lista</h1>
      <p>
        Muchas veces necesitarás presentar los datos en orden alfabético o numérico, o simplemente invertir
        su secuencia. Python distingue claramente entre operaciones que <strong>modifican la lista original</strong>
        y funciones que devuelven una <strong>copia ordenada</strong>.
      </p>

      <h2>3.1 Ordenar una lista de forma PERMANENTE con <code>sort()</code></h2>
      <p>
        El método <code>lista.sort()</code> ordena los elementos alfabéticamente (o de menor a mayor) de forma
        <strong>permanente</strong>: el orden original se pierde. Si pasas <code>reverse=True</code>, ordena
        en sentido inverso.
      </p>

      <div class="code-playground" data-filename="sort_permanente.py">
        <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota", "subaru"]
autos.sort()
print("Ordenado:", autos)

autos.sort(reverse=True)
print("Orden inverso:", autos)</textarea>
      </div>

      <div class="interactive-widget" id="m2-sort-stepper">
        <div class="widget-title">Visualizador animado de ordenamiento paso a paso</div>
        <div class="demo-controls">
          <select id="m2-stepper-dataset" class="code-btn" aria-label="Tipo de datos">
            <option value="text">Texto: ["bmw", "audi", "toyota", "subaru"]</option>
            <option value="nums">Números: [42, 15, 88, 7, 23]</option>
          </select>
          <button type="button" class="code-btn" id="m2-stepper-rev">reverse=False</button>
          <button type="button" class="code-btn btn-viz-add" id="m2-stepper-play">▶ Animar paso a paso</button>
          <button type="button" class="code-btn" id="m2-stepper-pause">⏸ Pausar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m2-stepper-next">⏭ Siguiente paso</button>
          <button type="button" class="code-btn" id="m2-stepper-reset">↺ Reiniciar</button>
        </div>
        <div class="list-visualizer" id="m2-stepper-cells"></div>
        <div class="demo-code-line" id="m2-stepper-explain">Pulsa "▶ Animar paso a paso" o "⏭ Siguiente paso" para comenzar.</div>
      </div>

      <h2>3.2 Ordenar una lista de forma TEMPORAL con <code>sorted()</code></h2>
      <p>
        Si quieres mostrar la lista ordenada sin alterar el orden original, usa la función
        <code>sorted(lista)</code>. La diferencia clave es que <code>sort()</code> muta la lista original,
        mientras que <code>sorted()</code> devuelve una lista nueva y deja la original intacta.
      </p>

      <div class="interactive-widget" id="m2-sort-demo">
        <div class="widget-title">Demo interactiva: <code>sort()</code> vs. <code>sorted()</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-sort-op="sorted">sorted(autos)</button>
          <button type="button" class="code-btn btn-viz-mod" data-sort-op="sort">autos.sort()</button>
          <button type="button" class="code-btn btn-viz-mod" data-sort-op="sort-rev">autos.sort(reverse=True)</button>
          <button type="button" class="code-btn" data-sort-op="reset">↺ Reiniciar</button>
        </div>
        <div class="sort-row-label">Lista original <code>autos</code>: <span id="m2-sort-orig-badge"></span></div>
        <div class="list-visualizer" id="m2-sort-orig-cells"></div>
        <div class="sort-row-label">Resultado devuelto:</div>
        <div class="list-visualizer" id="m2-sort-res-cells"></div>
        <div class="demo-code-line" id="m2-sort-output">Elige una operación para comparar el efecto.</div>
      </div>

      <div class="callout warning">
        <div class="callout-title">Trampa clásica: <code>autos = autos.sort()</code></div>
        <p>
          Como <code>sort()</code> ordena la lista en su sitio, devuelve <code>None</code>. Si escribes
          <code>autos = autos.sort()</code>, ¡perderás tu lista y <code>autos</code> pasará a valer
          <code>None</code>! Cuando quieras asignar el resultado a una variable, usa <code>sorted(autos)</code>:
        </p>
        <div class="code-playground" data-filename="trampa_sort.py">
          <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota"]
copia_ordenada = sorted(autos)
print("sorted() devuelve:", copia_ordenada)

resultado = autos.sort()
print("sort() devuelve:", resultado)
print("autos ordenada en sitio:", autos)</textarea>
        </div>
      </div>

      <h2>3.3 Imprimir una lista en orden inverso con <code>reverse()</code></h2>
      <p>
        El método <code>lista.reverse()</code> invierte el orden actual de los elementos. Importante:
        <strong>no ordena alfabéticamente</strong>, solo le da la vuelta a la lista tal como está. Es
        permanente, pero puedes volver al orden anterior llamando a <code>reverse()</code> una segunda vez.
      </p>

      <div class="code-playground" data-filename="reverse_demo.py">
        <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota", "subaru"]
autos.reverse()
print("Invertida:", autos)

autos.reverse()
print("Restaurada:", autos)</textarea>
      </div>

      <h2>3.4 Encontrar la longitud de una lista con <code>len()</code></h2>
      <p>
        La función <code>len(lista)</code> devuelve cuántos elementos contiene una lista en ese instante,
        lo cual es muy útil para mostrar resúmenes o evitar pasarse de los límites.
      </p>

      <div class="code-playground" data-filename="len_demo.py">
        <textarea class="code-editor" spellcheck="false">autos = ["bmw", "audi", "toyota", "subaru"]
print(f"Tengo {len(autos)} autos en la lista.")</textarea>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-10"></div>
    `
  },
  {
    id: "m2-leccion-4",
    title: "Lección 4. Evitar errores de índice (IndexError)",
    isSub: false,
    html: `
      <h1>Lección 4 — Evitar errores de índice (<code>IndexError</code>)</h1>
      <p>
        La causa más común de fallo al trabajar con listas es pedir un índice que no existe: por ejemplo,
        tener una lista de 3 elementos (índices válidos <code>0</code>, <code>1</code> y <code>2</code>)
        e intentar leer <code>lista[3]</code>.
      </p>
      <p>
        <strong>Truco práctico:</strong> el último elemento <em>siempre</em> es <code>lista[-1]</code>, sin
        importar cuántos elementos tenga la lista. La única excepción es cuando la lista está
        <strong>vacía</strong> (<code>[]</code>): como no hay ni siquiera un elemento, pedir
        <code>lista[-1]</code> o <code>lista[0]</code> también lanzará <code>IndexError</code>.
      </p>

      <h2>Cómo leer y depurar <code>list index out of range</code></h2>
      <div class="code-block">
        <div class="code-block-header"><span>Traceback</span><span>Salida de error</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_indice.py", line 2, in &lt;module&gt;
    print(motos[3])
          ~~~~~~~~^
IndexError: list index out of range</code></pre>
      </div>
      <p>
        Cuando veas <code>IndexError: list index out of range</code>, imprime la lista y su longitud justo
        antes de la línea del error usando <code>print(lista, len(lista))</code>: si <code>len(lista)</code>
        es <code>3</code>, los únicos índices positivos válidos son <code>0</code>, <code>1</code> y <code>2</code>.
      </p>

      <h2>Provocar el error y evitarlo de forma segura</h2>
      <p>
        Ejecuta primero este bloque para observar el traceback real de un <code>IndexError</code> en Pyodide:
      </p>

      <div class="code-playground" data-filename="provocar_index_error.py">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki"]
print("Longitud:", len(motos))
print(motos[3])  # Índice 3 no existe (máximo válido: 2)</textarea>
      </div>

      <p>
        Para evitarlo en código real, comprueba que la lista no esté vacía (<code>if lista:</code>) y verifica
        el rango usando <code>len(lista)</code>:
      </p>

      <div class="code-playground" data-filename="evitar_index_error.py">
        <textarea class="code-editor" spellcheck="false">motos = []
if motos:
    print("Última moto:", motos[-1])
else:
    print("La lista está vacía, no hay último elemento.")

colores = ["rojo", "verde", "azul"]
indice = 3
if indice < len(colores):
    print(colores[indice])
else:
    print(f"Índice {indice} fuera de rango (len={len(colores)})")</textarea>
      </div>

      <div class="interactive-widget" id="m2-index-game">
        <div class="widget-title">Juego: ¿Funciona o da <code>IndexError</code>?</div>
        <div class="demo-code-line" id="m2-game-prompt"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-guess="ok">✅ Funciona</button>
          <button type="button" class="code-btn" data-guess="err">❌ Da IndexError</button>
          <button type="button" class="code-btn" id="m2-game-next">Siguiente reto →</button>
        </div>
        <div id="m2-game-feedback" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-11"></div>
    `
  },
  {
    id: "m2-resumen",
    title: "Resumen del Módulo 2",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 2</h1>
      <p>
        En este módulo aprendiste a almacenar, modificar, ordenar y depurar colecciones de datos mediante
        listas en Python.
      </p>

      <h2>Insignias del Módulo 2</h2>
      <div class="badge-grid" id="m2-badges">
        <div class="mod-badge" data-badge="dueno">
          <div class="mod-badge-title">🏅 Dueño de la lista</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 2.</div>
        </div>
        <div class="mod-badge" data-badge="organizador">
          <div class="mod-badge-title">🧭 Organizador</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 2.</div>
        </div>
        <div class="mod-badge" data-badge="cazador">
          <div class="mod-badge-title">🛡️ Cazador de IndexError</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 3-11 en la Lección 4.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) de Listas</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m2-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m2-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table id="m2-cheat-table">
        <thead>
          <tr>
            <th>Operación</th>
            <th>Sintaxis</th>
            <th>Efecto</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Acceder</td><td><code>lista[0]</code> / <code>lista[-1]</code></td><td>Obtiene el primero / último elemento.</td></tr>
          <tr><td>Modificar</td><td><code>lista[i] = val</code></td><td>Reemplaza el valor en el índice <code>i</code>.</td></tr>
          <tr><td>Agregar al final</td><td><code>lista.append(val)</code></td><td>Añade <code>val</code> al final de la lista.</td></tr>
          <tr><td>Insertar</td><td><code>lista.insert(i, val)</code></td><td>Inserta <code>val</code> en la posición <code>i</code>.</td></tr>
          <tr><td>Borrar por índice</td><td><code>del lista[i]</code></td><td>Elimina el elemento sin devolverlo.</td></tr>
          <tr><td>Extraer</td><td><code>lista.pop([i])</code></td><td>Elimina y devuelve el último (o índice <code>i</code>).</td></tr>
          <tr><td>Borrar por valor</td><td><code>lista.remove(val)</code></td><td>Elimina la primera aparición de <code>val</code>.</td></tr>
          <tr><td>Ordenar permanente</td><td><code>lista.sort([reverse=True])</code></td><td>Ordena la lista original en el sitio.</td></tr>
          <tr><td>Ordenar temporal</td><td><code>sorted(lista)</code></td><td>Devuelve una copia ordenada sin tocar la original.</td></tr>
          <tr><td>Invertir orden</td><td><code>lista.reverse()</code></td><td>Invierte el orden actual permanentemente.</td></tr>
          <tr><td>Longitud</td><td><code>len(lista)</code></td><td>Devuelve el número total de elementos.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod2-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Con qué índice se accede al primer elemento de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q1" value="a" /> <code>1</code></label>
            <label class="quiz-option"><input type="radio" name="m2q1" value="b" /> <code>0</code></label>
            <label class="quiz-option"><input type="radio" name="m2q1" value="c" /> <code>-1</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. ¿Qué devuelve <code>colores[-1]</code> en una lista no vacía?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q2" value="a" /> El primer elemento.</label>
            <label class="quiz-option"><input type="radio" name="m2q2" value="b" /> Un error de sintaxis.</label>
            <label class="quiz-option"><input type="radio" name="m2q2" value="c" /> El último elemento.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. ¿Qué método añade un elemento al final de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q3" value="a" /> <code>append()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q3" value="b" /> <code>add()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q3" value="c" /> <code>push()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué diferencia hay entre <code>del lista[0]</code> y <code>lista.pop(0)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q4" value="a" /> <code>del</code> borra toda la lista y <code>pop</code> no.</label>
            <label class="quiz-option"><input type="radio" name="m2q4" value="b" /> <code>pop(0)</code> devuelve el elemento eliminado para poder usarlo; <code>del</code> no.</label>
            <label class="quiz-option"><input type="radio" name="m2q4" value="c" /> No hay ninguna diferencia.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">5. Si un valor aparece dos veces y llamas a <code>lista.remove(val)</code>, ¿qué ocurre?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q5" value="a" /> Elimina todas las apariciones.</label>
            <label class="quiz-option"><input type="radio" name="m2q5" value="b" /> Elimina la última aparición.</label>
            <label class="quiz-option"><input type="radio" name="m2q5" value="c" /> Elimina únicamente la primera coincidencia.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">6. ¿Qué herramienta ordena una lista de forma temporal sin modificar la original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q6" value="a" /> <code>sorted(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m2q6" value="b" /> <code>lista.sort()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q6" value="c" /> <code>lista.reverse()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Qué hace <code>lista.reverse()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q7" value="a" /> Ordena alfabéticamente de la Z a la A.</label>
            <label class="quiz-option"><input type="radio" name="m2q7" value="b" /> Invierte el orden actual de los elementos de forma permanente.</label>
            <label class="quiz-option"><input type="radio" name="m2q7" value="c" /> Devuelve una copia invertida sin tocar la original.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">8. ¿Cómo obtienes la cantidad de elementos de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q8" value="a" /> <code>lista.size()</code></label>
            <label class="quiz-option"><input type="radio" name="m2q8" value="b" /> <code>count(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m2q8" value="c" /> <code>len(lista)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">9. ¿Cuándo se produce un <code>IndexError: list index out of range</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q9" value="a" /> Al intentar acceder a un índice que no existe (o a <code>[-1]</code> en una lista vacía).</label>
            <label class="quiz-option"><input type="radio" name="m2q9" value="b" /> Al mezclar mayúsculas y minúsculas en un string.</label>
            <label class="quiz-option"><input type="radio" name="m2q9" value="c" /> Al usar <code>append()</code> en una lista vacía.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Si <code>items = ["a", "b", "c"]</code>, ¿qué índice tiene <code>"c"</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m2q10" value="a" /> <code>3</code></label>
            <label class="quiz-option"><input type="radio" name="m2q10" value="b" /> <code>2</code> (y también <code>-1</code>)</label>
            <label class="quiz-option"><input type="radio" name="m2q10" value="c" /> <code>1</code></label>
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
