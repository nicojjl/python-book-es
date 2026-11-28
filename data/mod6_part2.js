window.MOD6_PART2 = [
  {
    id: "m6-leccion-3",
    title: "Lección 3. while con listas y diccionarios",
    isSub: false,
    html: `
      <h1>Lección 3 — Usar un bucle <code>while</code> con listas y diccionarios</h1>
      <p>
        Un bucle <code>for</code> es ideal para recorrer una lista sin modificar su tamaño, pero si necesitas
        <strong>agregar o eliminar elementos mientras avanzas</strong>, usa un bucle <code>while</code>.
      </p>

      <h2>3.1 Mover elementos de una lista a otra</h2>
      <p>
        El patrón estándar combina <code>while lista_origen:</code> con <code>pop()</code> y
        <code>append()</code> hasta vaciar la lista de origen:
      </p>

      <div class="code-playground" data-filename="confirmed_users.py">
        <textarea class="code-editor" spellcheck="false">sin_confirmar = ["alice", "brian", "candace"]
confirmados = []

while sin_confirmar:
    usuario = sin_confirmar.pop()
    print(f"Verificando usuario: {usuario.title()}")
    confirmados.append(usuario)

print("Confirmados:", confirmados)</textarea>
      </div>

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

      <h2>3.2 Eliminar todas las apariciones de un valor</h2>
      <p>
        <strong>¿Por qué NO debes borrar elementos de una lista dentro de un bucle <code>for</code>?</strong>
        Porque Python avanza por índice interno (<code>0, 1, 2...</code>): cuando eliminas el elemento en la posición <code>1</code>, el elemento siguiente se desplaza a la posición <code>1</code>, y el bucle pasa a la <code>2</code>, ¡saltándose elementos sin revisarlos!
        Por eso, usar <code>while "gato" in mascotas: mascotas.remove("gato")</code> resuelve el problema limpiamente hasta que no quede ninguno:
      </p>

      <div class="code-playground" data-filename="pets.py">
        <textarea class="code-editor" spellcheck="false">mascotas = ["perro", "gato", "perro", "pez", "gato", "conejo", "gato"]
while "gato" in mascotas:
    mascotas.remove("gato")
print(mascotas)</textarea>
      </div>

      <h2>3.3 Llenar un diccionario y validar entradas con <code>.strip().lower()</code></h2>
      <p>
        Conectando con el Módulo 5, puedes usar una bandera y <code>input()</code> dentro de un <code>while</code>.
        Al validar respuestas de texto del usuario, normaliza siempre con <code>.strip().lower()</code> para evitar que espacios accidentales o mayúsculas (<code>" NO "</code>) rompan la comparación:
      </p>

      <div class="code-playground" data-filename="mountain_poll.py">
        <textarea class="code-editor" spellcheck="false">respuestas = {}
encuesta_activa = True

while encuesta_activa:
    nombre = input("¿Cómo te llamas? ").strip()
    montana = input("¿Qué montaña te gustaría escalar algún día? ").strip()
    respuestas[nombre] = montana
    repetir = input("¿Alguien más responderá? (si/no) ").strip().lower()
    while repetir not in ("si", "sí", "no"):
        repetir = input("Responde 'si' o 'no': ").strip().lower()
    if repetir == "no":
        encuesta_activa = False

for nombre, montana in respuestas.items():
    print(f"{nombre} quisiera escalar {montana}.")</textarea>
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
