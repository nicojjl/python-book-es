window.MOD6_PART2 = [
  {
    id: "m6-leccion-3",
    title: "Lección 3. while con listas y diccionarios",
    isSub: false,
    html: `
      <h1>Lección 3 — while con listas y diccionarios</h1>
      <p>
        Imagina que estás limpiando una cola de usuarios pendientes por verificar, o filtrando una lista de mascotas donde
        necesitas borrar todas las apariciones de <code>"gato"</code>. Tu primer instinto podría ser escribir un bucle
        <code>for</code> que recorra la lista y llame a <code>.remove()</code> o <code>.pop()</code> en cada
        coincidencia. Sin embargo, si haces eso en producción, descubrirás un bug desconcertante: ¡algunos elementos
        quedan sin borrarse aunque cumplan la condición!
      </p>
      <p>
        A diferencia del bucle <code>for</code> (diseñado para recorrer colecciones de tamaño estable), el bucle
        <code>while</code> brilla cuando necesitas <strong>agregar, mover o eliminar elementos</strong> de una lista
        mientras procesas su contenido, o llenar diccionarios dinámicamente desde respuestas del usuario.
      </p>

      <h2>3.1 Por qué NO debes borrar ni agregar elementos dentro de un <code>for</code></h2>
      <p>
        Cuando ejecutas <code>for mascota in mascotas:</code>, Python mantiene un contador interno oculto que avanza paso
        a paso: índice <code>0</code>, índice <code>1</code>, índice <code>2</code>... Si en el índice <code>1</code>
        eliminas un elemento, todos los elementos a la derecha se recorren una casilla hacia la izquierda en memoria, pero
        el contador del <code>for</code> igual avanza al índice <code>2</code>, saltándose sin piedad al elemento que cayó
        en la posición <code>1</code>:
      </p>

      <div class="code-block"><pre><code># BUG SILENCIOSO: borrar dentro de un bucle for
mascotas = ["perro", "gato", "gato", "pez"]
for m in mascotas:
    if m == "gato":
        mascotas.remove(m)

print(mascotas)
# Resultado real: ['perro', 'gato', 'pez'] -> ¡Sobrevivió un "gato"!
# En i=1 borró el primer "gato"; el segundo "gato" cayó a i=1, pero el for avanzó a i=2 ("pez").</code></pre></div>

      <p>
        Este desfase de índices no lanza ninguna excepción ni traceback: simplemente deja datos basura en tu lista. Por
        esa razón, la regla en Python es tajante: nunca modifiques la longitud de una lista mientras la recorres con un
        <code>for</code> directo sobre la propia colección original.
      </p>

      <h2>3.2 Mover elementos con seguridad usando <code>while lista_origen:</code> y <code>.pop()</code></h2>
      <p>
        Cuando quieres vaciar una cola de elementos pendientes e ir transfiriéndolos a una lista de procesados, la
        combinación idiomática es <code>while sin_confirmar:</code> (que es <code>True</code> mientras quede al menos un
        elemento) junto con <code>.pop()</code> y <code>.append()</code>.
      </p>

      <div class="code-playground" data-filename="confirmed_users.py">
        <textarea class="code-editor" spellcheck="false">sin_confirmar = ["alice", "brian", "candace"]
confirmados = []

while sin_confirmar:
    usuario = sin_confirmar.pop()
    print(f"Verificando usuario: {usuario.title()}")
    confirmados.append(usuario)

print("Pendientes:", sin_confirmar)
print("Confirmados:", confirmados)</textarea>
      </div>

      <p>
        En la línea 4, <code>while sin_confirmar:</code> aprovecha la evaluación booleana de listas: mientras no esté
        vacía, entra al cuerpo. En la línea 5, <code>.pop()</code> extrae el último elemento (<code>"candace"</code>) en
        tiempo constante <code>O(1)</code> y reduce el tamaño de <code>sin_confirmar</code> en uno.
      </p>
      <p>
        Luego la línea 7 agrega ese usuario a <code>confirmados</code>. Tras tres vueltas, <code>sin_confirmar</code> queda
        vacía (<code>[]</code>), la condición del <code>while</code> evalúa a <code>False</code> y el bucle termina con
        exactitud. Si necesitabas respetar el orden de llegada (primero en entrar, primero en salir), usarías
        <code>.pop(0)</code> (o <code>collections.deque.popleft()</code> en colas grandes).
      </p>

      <div class="interactive-widget" id="m6-conveyor-demo">
        <div class="widget-title">Demo interactiva "Cinta transportadora"</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m6-conv-step">Mover siguiente (pop → append)</button>
          <button type="button" class="code-btn" id="m6-conv-reset">↺ Reiniciar</button>
        </div>
        <div class="sort-row-label"><code>sin_confirmar</code>:</div>
        <div class="list-visualizer" id="m6-conv-src"></div>
        <div class="sort-row-label"><code>confirmados</code>:</div>
        <div class="list-visualizer" id="m6-conv-dst"></div>
      </div>

      <h2>3.3 Eliminar todas las apariciones con <code>while valor in lista:</code></h2>
      <p>
        El método <code>lista.remove(valor)</code> elimina únicamente la <em>primera</em> coincidencia que encuentra. Para
        purgar todas las apariciones de un valor sin sufrir el desfase de índices del <code>for</code>, simplemente
        envuélvelo en un <code>while valor in lista:</code>.
      </p>

      <div class="code-playground" data-filename="pets.py">
        <textarea class="code-editor" spellcheck="false">mascotas = ["perro", "gato", "perro", "pez", "gato", "conejo", "gato"]

while "gato" in mascotas:
    mascotas.remove("gato")

print("Lista limpia:", mascotas)</textarea>
      </div>

      <p>
        En cada iteración, Python vuelve a preguntar <code>"gato" in mascotas</code> desde el principio. Mientras exista
        al menos un <code>"gato"</code>, ejecuta <code>.remove("gato")</code>; cuando borra el último, la condición pasa a
        <code>False</code> y el bucle se detiene. Para listas enormes de millones de elementos, una comprensión de listas
        como <code>[m for m in mascotas if m != "gato"]</code> logra lo mismo en una sola pasada <code>O(n)</code> en lugar de
        buscar repetidamente.
      </p>

      <h2>3.4 Llenar un diccionario de encuesta validando respuestas</h2>
      <p>
        También puedes combinar un <code>while</code> con una bandera booleana y validación de entrada para construir un
        diccionario con respuestas limpias de múltiples participantes:
      </p>

      <div class="code-playground" data-filename="mountain_poll.py">
        <textarea class="code-editor" spellcheck="false">respuestas = {}
encuesta_activa = True

while encuesta_activa:
    nombre = input("¿Cómo te llamas? ").strip()
    montana = input("¿Qué montaña te gustaría escalar? ").strip()
    if nombre and montana:
        respuestas[nombre] = montana

    repetir = input("¿Alguien más responderá? (si/no) ").strip().lower()
    while repetir not in ("si", "sí", "no"):
        repetir = input("Por favor responde 'si' o 'no': ").strip().lower()
    if repetir == "no":
        encuesta_activa = False

for nombre, montana in respuestas.items():
    print(f"{nombre.title()} quisiera escalar {montana.title()}.")</textarea>
      </div>

      <p>
        Observa las capas de protección de este programa: primero sanitizamos <code>nombre</code> y <code>montana</code>
        con <code>.strip()</code> y verificamos <code>if nombre and montana:</code> antes de guardar en el diccionario
        para no registrar entradas vacías.
      </p>
      <p>
        Luego, el bucle interno <code>while repetir not in ("si", "sí", "no"):</code> actúa como guardián: si el usuario
        teclea <code>"tal vez"</code> o pulsa Enter sin texto, vuelve a preguntar hasta recibir una respuesta válida antes
        de decidir si apaga la bandera <code>encuesta_activa = False</code>.
      </p>

      <div class="callout">
        <div class="callout-title">No olvides actualizar la lista dentro de <code>while lista:</code></div>
        <p>
          Si lees elementos con <code>lista[0]</code> dentro de <code>while lista:</code> sin hacer <code>.pop()</code> ni
          vaciarla, la lista nunca perderá elementos y tendrás un bucle infinito instantáneo.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Diferencia de rendimiento: <code>while x in l: l.remove(x)</code> vs. comprensión</div>
        <p>
          Cada llamada a <code>in</code> y <code>remove()</code> recorre la lista desde el inicio (<code>O(n)</code>), por lo que en
          listas muy largas el <code>while</code> toma tiempo <code>O(n²)</code>. Para listas grandes, prefiere
          <code>mascotas = [m for m in mascotas if m != "gato"]</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Claves repetidas en la encuesta sobrescriben la respuesta anterior</div>
        <p>
          Si dos personas se llaman igual (por ejemplo <code>"Ana"</code>) y usas <code>respuestas[nombre] = montana</code>,
          la segunda sobrescribirá a la primera. En sistemas reales usarías un identificador único o una lista de valores.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Alternativa segura si necesitas usar <code>for</code> para filtrar</div>
        <p>
          Si alguna vez necesitas iterar con <code>for</code> mientras decides qué borrar del original, itera sobre una
          copia superficial (<code>for m in mascotas[:]:</code>) para mantener intactos los índices del recorrido, o
          construye una lista nueva filtrada con una comprensión.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-7-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-7-10"></div>
    `
  },
  {
    id: "m6-resumen",
    title: "Resumen del Módulo 6",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 6</h1>
      <p>
        En este módulo aprendiste a recibir datos del usuario con <code>input()</code>, convertirlos con
        <code>int()</code>, controlar bucles <code>while</code> con banderas, <code>break</code> y
        <code>continue</code>, evitar bucles infinitos y actualizar listas y diccionarios en marcha.
      </p>

      <h2>Insignias del Módulo 6</h2>
      <div class="badge-grid" id="m6-badges">
        <div class="mod-badge" data-badge="conversador">
          <div class="mod-badge-title">💬 Conversador</div>
          <div class="mod-badge-desc">Completa la Lección 1 del Módulo 6.</div>
        </div>
        <div class="mod-badge" data-badge="dueno-bucle">
          <div class="mod-badge-title">🔄 Dueño del bucle</div>
          <div class="mod-badge-desc">Completa la Lección 2 del Módulo 6.</div>
        </div>
        <div class="mod-badge" data-badge="rompe-bucles">
          <div class="mod-badge-title">⚡ Rompe-bucles</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 7-6 (<code>break</code> / bandera).</div>
        </div>
        <div class="mod-badge" data-badge="domador">
          <div class="mod-badge-title">♾️ Domador de infinitos</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 7-7 (Bucle infinito).</div>
        </div>
        <div class="mod-badge" data-badge="gestor">
          <div class="mod-badge-title">📦 Gestor de datos</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 6.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 6</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m6-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m6-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Herramienta</th><th>Sintaxis</th><th>Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td><code>input()</code></td><td><code>x = input("Nombre: ")</code></td><td>Lee texto del usuario (<code>str</code>).</td></tr>
          <tr><td><code>int()</code></td><td><code>edad = int(input("Edad: "))</code></td><td>Convierte la entrada a entero.</td></tr>
          <tr><td>Módulo <code>%</code></td><td><code>n % 2 == 0</code></td><td>Obtiene el resto de la división.</td></tr>
          <tr><td><code>while</code> + bandera</td><td><code>while activo:</code></td><td>Repite mientras la condición sea <code>True</code>.</td></tr>
          <tr><td><code>break</code> / <code>continue</code></td><td><code>break</code> / <code>continue</code></td><td>Sale del bucle / salta a la siguiente vuelta.</td></tr>
          <tr><td>Mover elementos</td><td><code>while a: b.append(a.pop())</code></td><td>Transfiere elementos de una lista a otra.</td></tr>
          <tr><td>Borrar repetidos</td><td><code>while x in l: l.remove(x)</code></td><td>Elimina todas las apariciones de <code>x</code>.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod6-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué tipo de dato devuelve siempre <code>input()</code> en Python 3?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q1" value="a" /> <code>int</code> si escribes dígitos.</label>
            <label class="quiz-option"><input type="radio" name="m6q1" value="b" /> Siempre <code>str</code> (cadena de texto).</label>
            <label class="quiz-option"><input type="radio" name="m6q1" value="c" /> <code>bool</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Qué ocurre si el usuario escribe <code>"hola"</code> cuando tu código ejecuta <code>int(input())</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q2" value="a" /> Lanza <code>ValueError</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q2" value="b" /> Devuelve <code>0</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q2" value="c" /> Devuelve <code>"hola"</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Cuál es el resultado de <code>17 % 5</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q3" value="a" /> <code>3</code></label>
            <label class="quiz-option"><input type="radio" name="m6q3" value="b" /> <code>3.4</code></label>
            <label class="quiz-option"><input type="radio" name="m6q3" value="c" /> <code>2</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Cuándo conviene usar un bucle <code>while</code> en lugar de <code>for</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q4" value="a" /> Cuando solo quieres recorrer una tupla fija.</label>
            <label class="quiz-option"><input type="radio" name="m6q4" value="b" /> Cuando quieres repetir mientras una condición sea verdadera o modificas la lista.</label>
            <label class="quiz-option"><input type="radio" name="m6q4" value="c" /> Nunca, son idénticos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué hace <code>break</code> dentro de un bucle?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q5" value="a" /> Sale inmediatamente del bucle actual.</label>
            <label class="quiz-option"><input type="radio" name="m6q5" value="b" /> Salta solo a la siguiente iteración.</label>
            <label class="quiz-option"><input type="radio" name="m6q5" value="c" /> Reinicia el programa desde la línea 1.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Qué hace <code>continue</code> dentro de un bucle?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q6" value="a" /> Termina el bucle para siempre.</label>
            <label class="quiz-option"><input type="radio" name="m6q6" value="b" /> Pausa el programa 5 segundos.</label>
            <label class="quiz-option"><input type="radio" name="m6q6" value="c" /> Salta el resto de la vuelta actual y vuelve a evaluar la condición.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Por qué se produce un bucle infinito en <code>x = 1; while x &lt;= 5: print(x)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q7" value="a" /> Porque falta <code>else:</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q7" value="b" /> Porque <code>x</code> nunca se actualiza y <code>x &lt;= 5</code> siempre es <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q7" value="c" /> Porque <code>print()</code> no funciona en <code>while</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Cómo eliminas TODAS las apariciones de <code>"gato"</code> en <code>mascotas</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q8" value="a" /> <code>while "gato" in mascotas: mascotas.remove("gato")</code></label>
            <label class="quiz-option"><input type="radio" name="m6q8" value="b" /> <code>mascotas.remove("gato")</code> una sola vez.</label>
            <label class="quiz-option"><input type="radio" name="m6q8" value="c" /> <code>del mascotas["gato"]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué ventaja tiene usar una bandera (<code>activo = True</code>) en un <code>while</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q9" value="a" /> Hace que el código corra más lento.</label>
            <label class="quiz-option"><input type="radio" name="m6q9" value="b" /> Evita usar <code>if</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q9" value="c" /> Permite que múltiples eventos distintos detengan el bucle limpiamente.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. En Python 2.7, ¿qué función leía texto sin evaluarlo como código?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q10" value="a" /> <code>scan()</code></label>
            <label class="quiz-option"><input type="radio" name="m6q10" value="b" /> <code>raw_input()</code></label>
            <label class="quiz-option"><input type="radio" name="m6q10" value="c" /> <code>read_str()</code></label>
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
