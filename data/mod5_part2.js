window.MOD5_PART2 = [
  {
    id: "m5-leccion-4",
    title: "Lección 4. Anidamiento, referencias y copias",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 5 · Lección 4: Anidamiento, referencias y copias</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30–35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-3">M5-L3 (Recorrer diccionarios)</a> y <a href="#m3-leccion-4">M3-L4 (Slices)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Modelar datos compuestos con listas de diccionarios, diccionarios de listas y diccionarios de diccionarios.</li>
            <li>Leer niveles anidados de forma segura encadenando <code>.get(clave, {})</code> sin provocar <code>KeyError</code>.</li>
            <li>Explicar el modelo de referencias (etiquetas hacia objetos) y distinguir <code>is</code> (mismo objeto) de <code>==</code> (mismo valor).</li>
            <li>Diferenciar entre alias (<code>=</code>), copia superficial (<code>.copy()</code> / <code>[:]</code>) y copia profunda (<code>copy.deepcopy()</code>) sobre estructuras anidadas.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En proyectos reales casi nunca basta un diccionario plano: un pedido de almacén guarda una lista de ítems dentro de un diccionario, y un registro de pasajeros guarda un diccionario completo por cada RUT o usuario. Cuando esas cajas viven unas dentro de otras, copiar un registro con <code>=</code> o incluso con <code>.copy()</code> puede corromper tus datos originales sin aviso. Aquí aprenderás a anidar estructuras y dominar para siempre las referencias y copias en Python.
      </p>

      <h2>1. Modelos de anidamiento y lectura segura encadenada</h2>
      <p>
        Elige la combinación según cómo vas a consultar los datos: usa una <strong>lista de diccionarios</strong> cuando tengas muchos registros similares en orden (como pedidos del día), un <strong>diccionario de listas</strong> cuando cada clave agrupa varios elementos (como productos por pasillo), y un <strong>diccionario de diccionarios</strong> cuando cada entidad tiene un identificador único y múltiples atributos.
      </p>

      <div class="code-playground" data-filename="pedidos_anidados.py">
        <textarea class="code-editor" spellcheck="false">puestos = []
for numero in range(1, 4):
    puestos.append({"numero": numero, "estado": "abierto", "ventas": 0})

puestos[0]["ventas"] = 18500
print("Total puestos:", len(puestos))
print("Primer puesto:", puestos[0])

pasajeros = {
    "camila": {"comuna": "valparaíso", "pase": "tne"},
    "diego": {"comuna": "viña del mar", "pase": "adulto"},
}
comuna_camila = pasajeros.get("camila", {}).get("comuna", "N/A")
comuna_ausente = pasajeros.get("x", {}).get("comuna", "N/A")
print("Camila:", comuna_camila, "| Ausente:", comuna_ausente)</textarea>
      </div>

      <p>
        Observa la línea 14: <code>pasajeros.get("x", {})</code> devuelve un diccionario vacío <code>{}</code> en vez de <code>None</code> cuando falta la clave exterior, permitiendo encadenar el segundo <code>.get("comuna", "N/A")</code> sin lanzar <code>AttributeError: 'NoneType' object has no attribute 'get'</code> ni <code>KeyError</code>. Si hubieras omitido el respaldo <code>{}</code>, la segunda llamada habría intentado ejecutar <code>None.get(...)</code> y habría detenido el programa.</p>
      <p>
        Al diseñar estructuras anidadas, procura que todos los diccionarios internos de una misma colección compartan exactamente las mismas claves (por ejemplo <code>"comuna"</code> y <code>"pase"</code>) y evita superar tres niveles de profundidad; si necesitas más niveles, más adelante aprenderás a encapsularlos con funciones y clases limpias.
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

      <h2>2. Referencias en memoria: variables como etiquetas e <code>is</code> frente a <code>==</code></h2>
      <p>
        En Python una variable no es una caja que contiene un objeto: es una <strong>etiqueta</strong> pegada a un objeto en memoria. Cuando escribes <code>alias = original</code> con una lista o un diccionario, no creas ningún objeto nuevo: ambas etiquetas apuntan exactamente al mismo objeto mutable.
      </p>
      <p>
        Por eso existen dos operadores distintos que conviene no confundir jamás: <strong><code>==</code></strong> pregunta si dos objetos tienen el <em>mismo valor</em> (contenido equivalente), mientras que <strong><code>is</code></strong> pregunta si dos variables apuntan exactamente al <em>mismo objeto en memoria</em> (identidad). Dos billetes distintos de mil pesos tienen el mismo valor (<code>==</code> es <code>True</code>), pero no son el mismo objeto físico (<code>is</code> es <code>False</code>). Con un alias (<code>alias = original</code>), ambas etiquetas señalan el mismo objeto, así que tanto <code>==</code> como <code>is</code> devuelven <code>True</code> y mutar uno muta al otro. Observa esta diferencia de forma totalmente determinista sin depender de direcciones numéricas:
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m5-4-a">En <code>identidad_vs_igualdad.py</code>, <code>copia = original.copy()</code> tiene exactamente los mismos pares que <code>original</code>. ¿Qué devolverán <code>copia == original</code> y <code>copia is original</code>?</label>
          <textarea id="pred-m5-4-a" class="predict-input" rows="2" placeholder="Anota True o False para cada comparación..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>copia == original</code> es <code>True</code> (mismo contenido), pero <code>copia is original</code> es <code>False</code> porque viven en dos objetos distintos en memoria.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="identidad_vs_igualdad.py">
        <textarea class="code-editor" spellcheck="false">original = {"palta": 3500, "tomate": 1800}
alias = original
copia = original.copy()

print("alias == original:", alias == original, "| alias is original:", alias is original)
print("copia == original:", copia == original, "| copia is original:", copia is original)

alias["palta"] = 4000
print("original tras mutar alias:", original)
print("copia intacta:", copia)</textarea>
      </div>

      <h2>3. Copia superficial (<code>.copy()</code>) frente a copia profunda (<code>copy.deepcopy()</code>)</h2>
      <p>
        Con diccionarios planos (valores inmutables como enteros o textos), <code>.copy()</code> alcanza. Pero cuando un diccionario contiene <strong>listas o diccionarios anidados</strong>, <code>.copy()</code> (y <code>[:]</code> en listas) solo duplica el contenedor exterior: los contenedores internos siguen compartidos (<code>superficial["camila"] is original["camila"]</code> es <code>True</code>). Modificar una lista interna desde la copia superficial altera también al original:
      </p>

      <div class="code-playground" data-filename="copia_superficial_trampa.py">
        <textarea class="code-editor" spellcheck="false">original = {"camila": {"comuna": "valparaíso", "compras": ["pan"]}}
superficial = original.copy()

print("¿Mismo dict exterior?:", superficial is original)
print("¿Mismo dict interior?:", superficial["camila"] is original["camila"])

superficial["camila"]["compras"].append("queso")
print("Original afectado:", original["camila"]["compras"])</textarea>
      </div>

      <p>
        Para clonar de forma completamente independiente todos los niveles internos, usamos la biblioteca estándar <code>copy</code> con <code>copy.deepcopy()</code> (en el <a href="#m7-leccion-6">Módulo 7 · Lección 6</a> profundizaremos en cómo funcionan los módulos e <code>import</code>). <code>deepcopy()</code> recorre recursivamente el diccionario exterior y cada lista o diccionario interno, creando objetos nuevos independientes en cada nivel para que puedas mutar el clon sin tocar ni un solo dato del original:
      </p>

      <div class="code-playground" data-filename="deepcopy_demo.py">
        <textarea class="code-editor" spellcheck="false">import copy

original = {
    "camila": {"comuna": "valparaíso", "compras": ["pan"]},
}

clon_total = copy.deepcopy(original)
print("¿Mismo dict interior?:", clon_total["camila"] is original["camila"])

clon_total["camila"]["comuna"] = "viña del mar"
clon_total["camila"]["compras"].append("palta")

print("Original intacto:", original)
print("Clon modificado:", clon_total)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>deepcopy_demo.py</code>, añade una línea que imprima <code>clon_total["camila"]["compras"] is original["camila"]["compras"]</code> y comprueba que devuelve <code>False</code>. Luego compara con <code>copia_superficial_trampa.py</code> para verificar con tus propios ojos por qué una copia superficial comparte la lista interna mientras una copia profunda aísla todos los niveles.
        </p>
      </div>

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

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: multiplicar diccionarios con <code>[{}] * 3</code></div>
        <p>
          Escribir <code>puestos = [{"ventas": 0}] * 3</code> coloca tres referencias al <strong>mismo</strong> diccionario (<code>puestos[0] is puestos[1]</code> es <code>True</code>). Cambiar <code>puestos[0]["ventas"]</code> cambiará los tres a la vez. Crea siempre cada diccionario por separado dentro de un bucle <code>for</code> para garantizar que cada registro sea un objeto independiente en memoria.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: usar <code>.copy()</code> creyendo que aísla listas anidadas</div>
        <p>
          <code>.copy()</code> y <code>[:]</code> son copias superficiales: solo clonan el primer nivel. Si vas a editar listas o diccionarios internos por separado, usa siempre <code>copy.deepcopy()</code>.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m5-l4">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) Si <code>a = {"x": [1, 2]}</code> y haces <code>b = a.copy(); b["x"].append(3)</code>, ¿qué contiene <code>a["x"]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: .copy() es superficial, así que a['x'] y b['x'] siguen apuntando a la misma lista interna."><input type="radio" name="qm5l4_1" value="a" /> <code>[1, 2]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Como la lista interna es compartida (b['x'] is a['x']), el cambio aparece también en a."><input type="radio" name="qm5l4_1" value="b" /> <code>[1, 2, 3]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: no lanza error, sino que muta silenciosamente la lista compartida."><input type="radio" name="qm5l4_1" value="c" /> Lanza <code>TypeError</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M4) ¿Cuándo debes usar <code>==</code> frente a <code>is</code> en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! == compara igualdad de valor; is comprueba si dos nombres apuntan al mismo objeto (y es estándar para None)."><input type="radio" name="qm5l4_2" value="a" /> <code>==</code> para comparar valores y <code>is</code> para identidad de objeto (como <code>is None</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: usar is para comparar números o textos produce resultados impredecibles."><input type="radio" name="qm5l4_2" value="b" /> <code>is</code> siempre que compares textos o números.</label>
            <label class="quiz-option" data-feedback="Incorrecto: son operadores distintos (identidad vs igualdad de contenido)."><input type="radio" name="qm5l4_2" value="c" /> Son equivalentes y pueden intercambiarse.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) ¿Qué devuelve <code>copia = copy.deepcopy(orig)</code> al comprobar <code>copia["lista"] is orig["lista"]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: deepcopy crea objetos nuevos en todos los niveles, así que no comparten identidad."><input type="radio" name="qm5l4_3" value="a" /> <code>True</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: el operador is devuelve siempre un booleano (True o False)."><input type="radio" name="qm5l4_3" value="b" /> <code>None</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Son dos listas independientes con el mismo contenido inicial, así que is devuelve False."><input type="radio" name="qm5l4_3" value="c" /> <code>False</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Combina listas y diccionarios anidados según si necesitas orden secuencial o búsqueda por ID único.</li>
        <li>Encadena <code>d.get("k1", {}).get("k2", "N/A")</code> para leer niveles profundos sin <code>KeyError</code>.</li>
        <li><code>==</code> compara contenido; <code>is</code> comprueba si dos variables apuntan exactamente al mismo objeto.</li>
        <li><code>b = a</code> crea un alias; <code>a.copy()</code> crea una copia superficial que aún comparte estructuras internas.</li>
        <li>Usa <code>copy.deepcopy()</code> cuando necesites clonar de forma independiente estructuras anidadas (listas dentro de diccionarios o diccionarios dentro de listas) y editar cada copia por separado sin efectos colaterales. Recuerda que comprobar identidad con <code>is</code> y contenido con <code>==</code> te permite verificar de forma totalmente determinista si dos variables comparten referencia o son objetos independientes, sin depender jamás de direcciones numéricas de memoria que cambian en cada ejecución.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m5-resumen">Resumen del Módulo 5</a> antes de aprender entrada interactiva con <code>input()</code> y bucles <code>while</code> en el Módulo 6.
      </p>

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
      <h1>Resumen del Módulo 5 — Diccionarios y Anidamiento</h1>
      <p>
        En este módulo incorporaste una de las estructuras más versátiles de Python: el <strong>diccionario</strong> (<code>dict</code>). Aprendiste a asociar claves inmutables (<em>hashables</em>) con valores de cualquier tipo para consultar datos en tiempo promedio constante <code>O(1)</code>, a evitar <code>KeyError</code> mediante <code>.get(clave, default)</code> y <code>.pop(clave, default)</code>, y a fusionar configuraciones sin mutar los originales con el operador <code>|</code>.
      </p>
      <p>
        También dominaste el recorrido de vistas dinámicas (<code>.items()</code>, <code>.keys()</code>, <code>.values()</code>), el ordenamiento de reportes por clave o por valor mediante tuplas <code>(valor, clave)</code>, la deduplicación determinista con <code>sorted(set(d.values()))</code> y la prevención de <code>RuntimeError: dictionary changed size during iteration</code> congelando las claves con <code>list(d.keys())</code>.
      </p>
      <p>
        Finalmente, en la Lección 4 consolidaste el modelo mental de <strong>referencias y copias</strong> para todo el libro: cómo distinguir igualdad de valor (<code>==</code>) frente a identidad de objeto (<code>is</code>), por qué un alias (<code>b = a</code>) o una copia superficial (<code>.copy()</code>) comparte estructuras internas, y cuándo recurrir a <code>copy.deepcopy()</code>. En el <a href="#m6-leccion-1">Módulo 6 (<code>input()</code> y bucles <code>while</code>)</a> tus programas comenzarán a dialogar directamente con el usuario y a repetirse mientras una condición se mantenga activa.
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
          <tr><th scope="col">Operación</th><th scope="col">Sintaxis</th><th scope="col">Resultado / Uso</th></tr>
        </thead>
        <tbody>
          <tr><td>Crear / Vacío</td><td><code>d = {"a": 1}</code> / <code>d = {}</code></td><td>Define pares clave → valor.</td></tr>
          <tr><td>Acceder seguro</td><td><code>d.get("x", 0)</code></td><td>Evita <code>KeyError</code> si falta la clave.</td></tr>
          <tr><td>Agregar / Modificar</td><td><code>d["k"] = val</code></td><td>Crea la clave o actualiza su valor.</td></tr>
          <tr><td>Eliminar</td><td><code>del d["k"]</code> / <code>d.pop("k", None)</code></td><td>Elimina el par (o lo extrae de forma segura).</td></tr>
          <tr><td>Recorrer pares</td><td><code>for k, v in d.items():</code></td><td>Entrega clave y valor en cada vuelta.</td></tr>
          <tr><td>Claves / Orden</td><td><code>sorted(d)</code> / <code>sorted(set(d.values()))</code></td><td>Claves ordenadas o valores únicos deterministas.</td></tr>
          <tr><td>Identidad vs. valor</td><td><code>a is b</code> / <code>a == b</code></td><td>Mismo objeto en memoria vs. mismo contenido.</td></tr>
          <tr><td>Copias</td><td><code>d.copy()</code> / <code>copy.deepcopy(d)</code></td><td>Copia superficial (1 nivel) vs. copia profunda.</td></tr>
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
            <label class="quiz-option"><input type="radio" name="m5q9" value="a" /> Una lista dentro de un diccionario (<code>{"ana": ["valdivia", "chiloé"]}</code>).</label>
            <label class="quiz-option"><input type="radio" name="m5q9" value="b" /> Una tupla vacía.</label>
            <label class="quiz-option"><input type="radio" name="m5q9" value="c" /> Un entero.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué herramienta clona de forma independiente un diccionario con listas anidadas adentro?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m5q10" value="a" /> <code>copia = original</code></label>
            <label class="quiz-option"><input type="radio" name="m5q10" value="b" /> <code>copy.deepcopy(original)</code></label>
            <label class="quiz-option"><input type="radio" name="m5q10" value="c" /> <code>original.copy()</code></label>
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
