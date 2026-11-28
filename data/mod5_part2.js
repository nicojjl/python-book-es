window.MOD5_PART2 = [
  {
    id: "m5-leccion-4",
    title: "Lección 4. Anidamiento",
    isSub: false,
    html: `
      <h1>Lección 4 — Anidamiento</h1>
      <p>
        Los datos del mundo real rara vez caben en un diccionario plano de un solo nivel. Piensa en la base de datos de un
        videojuego con treinta naves enemigas en pantalla (cada una con su color, velocidad y coordenadas), en un pedido de
        restaurante donde cada plato incluye una lista variable de ingredientes, o en un sistema de usuarios donde cada
        identificador único apunta a su propio perfil completo.
      </p>
      <p>
        Para modelar esa complejidad en Python combinamos listas y diccionarios unos dentro de otros —una técnica llamada
        <strong>anidamiento</strong> (<em>nesting</em>)—, eligiendo la estructura adecuada según cómo vayamos a buscar,
        modificar y clonar la información.
      </p>

      <h2>4.1 Cómo elegir el modelo de datos correcto y lista de diccionarios</h2>
      <p>
        Antes de escribir llaves o corchetes, hazte una pregunta de arquitectura: <em>"¿Necesito buscar cada registro por un
        ID único o solo recorrer una colección secuencial?"</em> Si tienes muchos objetos similares sin clave única de
        búsqueda (por ejemplo, una flota de enemigos), usa una <strong>lista de diccionarios</strong>. Además, puedes
        combinar slicing y <code>for</code> para modificar selectivamente solo los primeros registros.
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
for a in aliens[:4]:
    print(a)</textarea>
      </div>

      <p>
        En las líneas 1 a 3 creamos treinta diccionarios independientes en memoria dentro de la lista <code>aliens</code>
        (usando <code>_</code> como convención cuando no necesitamos el número de iteración). En la línea 5 tomamos un
        slice <code>aliens[:3]</code>: aunque el slice crea una lista temporal nueva de tres elementos, cada elemento sigue
        apuntando a los mismos diccionarios reales de los índices <code>0</code>, <code>1</code> y <code>2</code>.
      </p>
      <p>
        Por eso, al cambiar <code>alien["color"] = "amarillo"</code> dentro del bucle, los tres primeros alienígenas de la
        flota original quedan actualizados, mientras que del índice <code>3</code> en adelante permanecen verdes.
      </p>

      <h2>4.2 Diccionario de listas vs. diccionario de diccionarios y lectura segura</h2>
      <p>
        Cuando una entidad tiene un atributo con múltiples valores (como los ingredientes de una pizza), guarda una
        <strong>lista dentro de un diccionario</strong>. En cambio, cuando cada registro tiene un identificador único y
        varios campos propios (como usuarios por su <code>username</code>), usa un <strong>diccionario de
        diccionarios</strong>. Para leer niveles profundos sin arriesgar un <code>KeyError</code>, encadena
        <code>.get()</code> pasando <code>{}</code> como respaldo intermedio.
      </p>

      <div class="code-playground" data-filename="nested_safe_read.py">
        <textarea class="code-editor" spellcheck="false">pizza = {
    "masa": "gruesa",
    "ingredientes": ["champiñones", "queso extra"],
}
print(f"Pizza masa {pizza['masa']} con:", ", ".join(pizza["ingredientes"]))

usuarios = {
    "aeinstein": {"nombre": "albert", "ubicacion": "princeton"},
    "mcurie": {"nombre": "marie", "ubicacion": "parís"},
}

ubic_einstein = usuarios.get("aeinstein", {}).get("ubicacion", "N/A")
ubic_desconocido = usuarios.get("x", {}).get("ubicacion", "N/A")
print("Einstein:", ubic_einstein, "| Desconocido:", ubic_desconocido)</textarea>
      </div>

      <p>
        Observa la línea 13: <code>usuarios.get("x", {})</code> no encuentra la clave <code>"x"</code> y devuelve un
        diccionario vacío temporal <code>{}</code> en lugar de <code>None</code>. Gracias a eso, la segunda llamada
        <code>.get("ubicacion", "N/A")</code> nunca lanza <code>AttributeError: 'NoneType' object has no attribute
        'get'</code> y retorna limpiamente <code>"N/A"</code>.
      </p>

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

      <h2>4.3 Copia superficial (<code>.copy()</code>) vs. copia profunda (<code>copy.deepcopy()</code>)</h2>
      <p>
        Aquí se esconde uno de los bugs más sutiles en estructuras anidadas. El método <code>.copy()</code> de un
        diccionario (igual que <code>[:]</code> en las listas) realiza únicamente una <strong>copia superficial</strong>
        (<em>shallow copy</em>): duplica el diccionario exterior, pero los diccionarios o listas internos siguen
        compartiendo la misma referencia en memoria.
      </p>

      <div class="code-block"><pre><code>original = {"aeinstein": {"ubicacion": "princeton"}}
superficial = original.copy()
superficial["aeinstein"]["ubicacion"] = "zurich"

print(original["aeinstein"]["ubicacion"])
# ¡Imprime "zurich"! Mutar la copia superficial corrompió al original.</code></pre></div>

      <p>
        Aunque <code>superficial</code> y <code>original</code> son dos objetos distintos en el primer nivel, la clave
        <code>"aeinstein"</code> en ambos apunta exactamente al mismo diccionario interno. Para clonar de forma
        completamente independiente todos los niveles internos, debes importar el módulo estándar <code>copy</code> y usar
        <code>copy.deepcopy()</code>:
      </p>

      <div class="code-playground" data-filename="deepcopy_demo.py">
        <textarea class="code-editor" spellcheck="false">import copy

original = {
    "aeinstein": {"ubicacion": "princeton", "premios": ["nobel"]},
}

clon_total = copy.deepcopy(original)
clon_total["aeinstein"]["ubicacion"] = "zurich"
clon_total["aeinstein"]["premios"].append("copley")

print("Original intacto:", original)
print("Clon modificado:", clon_total)</textarea>
      </div>

      <p>
        En la línea 7, <code>copy.deepcopy(original)</code> recorre recursivamente toda la estructura y crea copias nuevas
        tanto del diccionario externo como de los diccionarios y listas internas. Así puedes modificar
        <code>"ubicacion"</code> y hacer <code>.append()</code> sobre <code>"premios"</code> en <code>clon_total</code> sin
        tocar ni un bit de <code>original</code>.
      </p>
      <p>
        Reserva <code>.copy()</code> únicamente para diccionarios planos cuyos valores sean inmutables (números, cadenas,
        tuplas), y recurre siempre a <code>copy.deepcopy()</code> cuando tus registros contengan listas o diccionarios
        anidados que vayas a editar por separado.
      </p>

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

      <div class="callout">
        <div class="callout-title">Trampa al multiplicar diccionarios: <code>[{}] * 3</code></div>
        <p>
          Nunca crees una lista de diccionarios escribiendo <code>aliens = [{"color": "verde"}] * 3</code>. Eso coloca
          <strong>tres referencias al mismo diccionario</strong>: cambiar <code>aliens[0]["color"]</code> cambiará los
          tres a la vez. Usa siempre un bucle o comprensión: <code>[{"color": "verde"} for _ in range(3)]</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Mantén uniforme la estructura de los diccionarios internos</div>
        <p>
          En un diccionario de diccionarios, procura que todos los registros internos compartan las mismas claves (por
          ejemplo <code>nombre</code>, <code>apellido</code>, <code>ubicacion</code>) para simplificar tus bucles
          <code>for</code> sin llenar el código de excepciones.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No abuses de la profundidad de anidamiento</div>
        <p>
          Si necesitas cuatro o cinco niveles seguidos como <code>datos["a"]["b"]["c"][0]["d"]</code>, tu código se vuelve
          frágil y difícil de leer para el resto del equipo. Divide el modelo usando clases o funciones auxiliares claras
          (que veremos en el Módulo 8) para encapsular cada nivel de datos con nombres explícitos.
        </p>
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
