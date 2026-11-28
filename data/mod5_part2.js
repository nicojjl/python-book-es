window.MOD5_PART2 = [
  {
    id: "m5-leccion-4",
    title: "Lección 4. Anidamiento",
    isSub: false,
    html: `
      <h1>Lección 4 — Anidamiento</h1>
      <p>
        En programas reales, las estructuras de datos se combinan: puedes guardar diccionarios dentro de una
        lista, listas dentro de un diccionario o incluso diccionarios dentro de otro diccionario.
      </p>

      <h2>4.1 Una lista de diccionarios</h2>
      <p>
        Útil cuando tienes muchos objetos del mismo tipo (por ejemplo una flota de 30 alienígenas generada
        con <code>for</code> + <code>range()</code>, modificando luego solo un segmento con slicing e <code>if</code>):
      </p>

      <div class="code-playground" data-filename="aliens_fleet.py">
        <textarea class="code-editor" spellcheck="false">aliens = []
for _ in range(30):
    aliens.append({"color": "verde", "puntos": 5, "velocidad": "lenta"})

for alien in aliens[:3]:
    if alien["color"] == "verde":
        alien["color"] = "amarillo"
        alien["puntos"] = 10
        alien["velocidad"] = "media"

print("Total alienígenas:", len(aliens))
print("Primeros 4:", aliens[:4])</textarea>
      </div>

      <h2>4.2 Una lista en un diccionario</h2>
      <p>
        Útil cuando una clave necesita asociarse a varios valores (una pizza con varios ingredientes o una
        persona con varios lenguajes favoritos), recorriéndolos con bucles anidados:
      </p>

      <div class="code-playground" data-filename="pizza_dict.py">
        <textarea class="code-editor" spellcheck="false">pizza = {
    "masa": "gruesa",
    "ingredientes": ["champiñones", "queso extra"],
}
print(f"Pediste una pizza de masa {pizza['masa']} con:")
for ing in pizza["ingredientes"]:
    print(" -", ing)</textarea>
      </div>

      <h2>4.3 Un diccionario en un diccionario</h2>
      <p>
        Útil para registros indexados por un identificador único (como nombre de usuario), donde cada usuario
        tiene su propio diccionario de datos:
      </p>

      <div class="code-playground" data-filename="many_users.py">
        <textarea class="code-editor" spellcheck="false">usuarios = {
    "aeinstein": {"nombre": "albert", "apellido": "einstein", "ubicacion": "princeton"},
    "mcurie": {"nombre": "marie", "apellido": "curie", "ubicacion": "parís"},
}
for username, info in usuarios.items():
    completo = f"{info['nombre']} {info['apellido']}"
    print(f"Usuario: {username} | {completo.title()} ({info['ubicacion'].title()})")</textarea>
      </div>

      <div class="interactive-widget" id="m5-nest-tree">
        <div class="widget-title">Visualizador de anidamiento: cajas dentro de cajas</div>
        <details class="exercise-solution" open>
          <summary class="solution-toggle">usuarios (dict)</summary>
          <div style="padding: 8px 14px;">
            <details class="exercise-solution" open>
              <summary class="solution-toggle">"aeinstein" (dict)</summary>
              <div style="padding: 6px 14px; font-family: 'JetBrains Mono', monospace; font-size: 0.84rem;">
                "nombre": "albert"<br/>"apellido": "einstein"<br/>"ubicacion": "princeton"
              </div>
            </details>
            <details class="exercise-solution">
              <summary class="solution-toggle">"mcurie" (dict)</summary>
              <div style="padding: 6px 14px; font-family: 'JetBrains Mono', monospace; font-size: 0.84rem;">
                "nombre": "marie"<br/>"apellido": "curie"<br/>"ubicacion": "parís"
              </div>
            </details>
          </div>
        </details>
      </div>

      <table>
        <thead>
          <tr><th>Estructura</th><th>Cuándo elegirla</th><th>Ejemplo real</th></tr>
        </thead>
        <tbody>
          <tr><td>Lista de diccionarios</td><td>Muchos registros similares sin clave única obligatoria</td><td>Flota de enemigos o filas de un carrito</td></tr>
          <tr><td>Diccionario de listas</td><td>Cada clave agrupa múltiples valores</td><td>Usuario → lista de lenguajes favoritos</td></tr>
          <tr><td>Diccionario de diccionarios</td><td>Cada registro tiene ID único y varios atributos</td><td><code>usuarios["aeinstein"]["ubicacion"]</code></td></tr>
        </tbody>
      </table>

      <div class="interactive-widget" id="m5-nav-game">
        <div class="widget-title">Juego: Navega la estructura (<span id="m5-nav-count">1/3</span>)</div>
        <div class="demo-code-line" id="m5-nav-prompt" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <input type="text" class="judge-inputs-field" id="m5-nav-input" placeholder="Ej: usuarios['aeinstein']['ubicacion']" aria-label="Expresión de acceso" />
          <button type="button" class="code-btn btn-viz-add" id="m5-nav-check">Comprobar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m5-nav-next">Siguiente →</button>
        </div>
        <div id="m5-nav-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-6-7"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-11"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-12"></div>
    `
  },
  {
    id: "m5-resumen",
    title: "Resumen del Módulo 5",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 5</h1>
      <p>
        En este módulo aprendiste a modelar datos reales mediante diccionarios, evitar <code>KeyError</code>,
        recorrer claves y valores, y combinar listas y diccionarios en estructuras anidadas.
      </p>

      <h2>Insignias del Módulo 5</h2>
      <div class="badge-grid" id="m5-badges">
        <div class="mod-badge" data-badge="bibliotecario">
          <div class="mod-badge-title">📚 Bibliotecario</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 5.</div>
        </div>
        <div class="mod-badge" data-badge="explorador">
          <div class="mod-badge-title">🔑 Explorador de claves</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 5.</div>
        </div>
        <div class="mod-badge" data-badge="arquitecto">
          <div class="mod-badge-title">🏛️ Arquitecto de datos</div>
          <div class="mod-badge-desc">Completa la Lección 4 del Módulo 5.</div>
        </div>
        <div class="mod-badge" data-badge="munecas">
          <div class="mod-badge-title">🪆 Constructor de muñecas rusas</div>
          <div class="mod-badge-desc">Resuelve los ejercicios 6-7 al 6-11.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 5</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m5-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m5-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Operación</th><th>Sintaxis</th><th>Resultado / Uso</th></tr>
        </thead>
        <tbody>
          <tr><td>Crear / Vacío</td><td><code>d = {"a": 1}</code> / <code>d = {}</code></td><td>Define pares clave → valor.</td></tr>
          <tr><td>Acceder seguro</td><td><code>d.get("x", 0)</code></td><td>Evita <code>KeyError</code> si falta la clave.</td></tr>
          <tr><td>Agregar / Modificar</td><td><code>d["k"] = val</code></td><td>Crea la clave o actualiza su valor.</td></tr>
          <tr><td>Eliminar</td><td><code>del d["k"]</code></td><td>Elimina permanentemente el par.</td></tr>
          <tr><td>Recorrer pares</td><td><code>for k, v in d.items():</code></td><td>Entrega clave y valor en cada vuelta.</td></tr>
          <tr><td>Claves / Orden</td><td><code>d.keys()</code> / <code>sorted(d.keys())</code></td><td>Todas las claves (u ordenadas).</td></tr>
          <tr><td>Valores únicos</td><td><code>set(d.values())</code></td><td>Elimina valores duplicados.</td></tr>
          <tr><td>Anidamiento</td><td><code>lista[0]["k"]</code>, <code>d["u"]["c"]</code></td><td>Combina listas y diccionarios.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod5-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué símbolos delimitan un diccionario en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q1" value="a" /> Corchetes <code>[]</code>.</label>
            <label class="quiz-option"><input type="radio" name="m5q1" value="b" /> Llaves <code>{}</code> con pares <code>clave: valor</code>.</label>
            <label class="quiz-option"><input type="radio" name="m5q1" value="c" /> Paréntesis <code>()</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. ¿Qué error ocurre si intentas leer <code>d["clave_inexistente"]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q2" value="a" /> <code>IndexError</code></label>
            <label class="quiz-option"><input type="radio" name="m5q2" value="b" /> <code>ValueError</code></label>
            <label class="quiz-option"><input type="radio" name="m5q2" value="c" /> <code>KeyError</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. ¿Para qué sirve <code>d.get("puntos", 0)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q3" value="a" /> Devuelve el valor de <code>"puntos"</code> o <code>0</code> si la clave no existe.</label>
            <label class="quiz-option"><input type="radio" name="m5q3" value="b" /> Elimina la clave <code>"puntos"</code>.</label>
            <label class="quiz-option"><input type="radio" name="m5q3" value="c" /> Ordena el diccionario.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Cómo eliminas permanentemente una clave de un diccionario?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q4" value="a" /> <code>d.remove("clave")</code></label>
            <label class="quiz-option"><input type="radio" name="m5q4" value="b" /> <code>del d["clave"]</code></label>
            <label class="quiz-option"><input type="radio" name="m5q4" value="c" /> <code>d["clave"] = del</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">5. ¿Qué método recorre tanto las claves como los valores al mismo tiempo?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q5" value="a" /> <code>d.keys()</code></label>
            <label class="quiz-option"><input type="radio" name="m5q5" value="b" /> <code>d.values()</code></label>
            <label class="quiz-option"><input type="radio" name="m5q5" value="c" /> <code>d.items()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">6. Si haces <code>for x in diccionario:</code>, ¿qué recibe <code>x</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q6" value="a" /> Cada clave del diccionario (equivale a <code>.keys()</code>).</label>
            <label class="quiz-option"><input type="radio" name="m5q6" value="b" /> Cada valor del diccionario.</label>
            <label class="quiz-option"><input type="radio" name="m5q6" value="c" /> Un número de índice.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cómo recorres las claves en orden alfabético?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q7" value="a" /> <code>for k in d.sort():</code></label>
            <label class="quiz-option"><input type="radio" name="m5q7" value="b" /> <code>for k in sorted(d.keys()):</code></label>
            <label class="quiz-option"><input type="radio" name="m5q7" value="c" /> <code>for k in d.reverse():</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">8. ¿Qué función elimina valores duplicados al recorrer <code>d.values()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q8" value="a" /> <code>list()</code></label>
            <label class="quiz-option"><input type="radio" name="m5q8" value="b" /> <code>tuple()</code></label>
            <label class="quiz-option"><input type="radio" name="m5q8" value="c" /> <code>set()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">9. ¿Qué estructura representa mejor "una persona con varios lugares favoritos"?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q9" value="a" /> Una lista dentro de un diccionario (<code>{"ana": ["roma", "kioto"]}</code>).</label>
            <label class="quiz-option"><input type="radio" name="m5q9" value="b" /> Una tupla vacía.</label>
            <label class="quiz-option"><input type="radio" name="m5q9" value="c" /> Un entero.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. En <code>usuarios = {"aeinstein": {"ubicacion": "princeton"}}</code>, ¿cómo accedes a <code>"princeton"</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q10" value="a" /> <code>usuarios[0]["ubicacion"]</code></label>
            <label class="quiz-option"><input type="radio" name="m5q10" value="b" /> <code>usuarios["aeinstein"]["ubicacion"]</code></label>
            <label class="quiz-option"><input type="radio" name="m5q10" value="c" /> <code>usuarios.ubicacion</code></label>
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
