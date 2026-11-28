window.MOD5_PART1 = [
  {
    id: "m5-leccion-1",
    title: "Lección 1. Un diccionario simple",
    isSub: false,
    html: `
      <h1>Lección 1 — Un diccionario simple</h1>
      <p>
        En Python, un <strong>diccionario</strong> es una colección de pares <strong>clave → valor</strong>.
        Puedes imaginarlo como un <strong>diccionario real</strong> (palabra → definición) o una
        <strong>agenda de contactos</strong> (nombre → teléfono): en lugar de buscar por una posición numérica
        como en las listas, buscas directamente por un nombre o etiqueta.
      </p>
      <p>
        Se escriben entre llaves <code>{}</code>, separando cada clave de su valor con dos puntos
        (<code>:</code>) y cada par con comas. Observa este ejemplo de un alienígena en un videojuego:
      </p>

      <div class="code-playground" data-filename="alien.py">
        <textarea class="code-editor" spellcheck="false">alien = {"color": "verde", "puntos": 5}
print(alien["color"])
print(alien["puntos"])</textarea>
      </div>

      <div class="interactive-widget" id="m5-dict-card">
        <div class="widget-title">Visualizador animado: el diccionario como tarjeta clave → valor</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m5-card-anim">▶ Recorrer pares</button>
        </div>
        <div class="mem-grid" id="m5-card-grid"></div>
        <div class="demo-code-line" id="m5-card-status">Haz clic en "▶ Recorrer pares" para resaltar cada clave y su valor.</div>
      </div>
    `
  },
  {
    id: "m5-leccion-2",
    title: "Lección 2. Trabajar con diccionarios",
    isSub: false,
    html: `
      <h1>Lección 2 — Trabajar con diccionarios</h1>

      <h2>2.1 Acceder a los valores y usar <code>get()</code></h2>
      <p>
        Para leer un valor, escribe el nombre del diccionario seguido de la clave entre corchetes:
        <code>alien["color"]</code>. Sin embargo, si pides una clave que <strong>no existe</strong>, Python
        detiene el programa con un <code>KeyError</code>. Para evitarlo y devolver un valor por defecto, usa
        <code>alien.get("velocidad", "No asignada")</code>.
      </p>

      <div class="code-playground" data-filename="get_demo.py">
        <textarea class="code-editor" spellcheck="false">alien = {"color": "verde", "velocidad": "lenta"}
# print(alien["puntos"])  # Provocaría KeyError

puntos = alien.get("puntos", "Sin puntos asignados")
print("Puntos:", puntos)</textarea>
      </div>

      <h2>2.2 Agregar nuevos pares clave-valor</h2>
      <p>
        Los diccionarios son dinámicos: basta con asignar una clave nueva entre corchetes
        (<code>dict["nueva_clave"] = valor</code>). Desde Python 3.7+, los diccionarios
        <strong>mantienen el orden de inserción</strong>.
      </p>

      <h2>2.3 Empezar con un diccionario vacío</h2>
      <p>
        Al igual que con las listas, es muy común iniciar con un diccionario vacío (<code>alien = {}</code>)
        e ir llenándolo poco a poco según llegan datos del usuario o de un archivo.
      </p>

      <h2>2.4 Modificar valores de un diccionario</h2>
      <p>
        Para actualizar un valor existente, reasigna su clave. Por ejemplo, podemos mover un alienígena más
        rápido o más lento usando <code>if-elif-else</code> sobre su clave <code>"velocidad"</code>:
      </p>

      <div class="code-playground" data-filename="alien_move.py">
        <textarea class="code-editor" spellcheck="false">alien = {"x_pos": 0, "y_pos": 25, "velocidad": "media"}
print("Posición inicial:", alien["x_pos"])

if alien["velocidad"] == "lenta":
    incremento_x = 1
elif alien["velocidad"] == "media":
    incremento_x = 2
else:
    incremento_x = 3

alien["x_pos"] += incremento_x
print("Nueva posición:", alien["x_pos"])</textarea>
      </div>

      <h2>2.5 Eliminar pares clave-valor</h2>
      <p>
        Usa <code>del dict["clave"]</code> para eliminar permanentemente un par clave-valor.
      </p>

      <h2>2.6 Un diccionario de objetos similares</h2>
      <p>
        También puedes usar un diccionario para guardar un mismo tipo de dato de varias personas (como una
        encuesta de lenguajes favoritos). Por buena práctica (PEP 8), escribe los diccionarios largos en
        <strong>varias líneas</strong>, con las llaves en líneas separadas y una <strong>coma final</strong>
        en el último elemento:
      </p>

      <div class="code-playground" data-filename="favorite_languages.py">
        <textarea class="code-editor" spellcheck="false">lenguajes_favoritos = {
    "jen": "python",
    "sarah": "c",
    "edward": "rust",
    "phil": "python",
}
print(f"El lenguaje favorito de Sarah es {lenguajes_favoritos['sarah'].title()}.")</textarea>
      </div>

      <div class="interactive-widget" id="m5-dict-demo">
        <div class="widget-title">Demo interactiva "Mi diccionario"</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m5-d-key" placeholder="Clave (ej. edad)" value="puntos" aria-label="Clave" />
          <input type="text" class="judge-inputs-field" id="m5-d-val" placeholder="Valor (ej. 10)" value="10" aria-label="Valor" />
        </div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m5-d-set">Agregar / Modificar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m5-d-get">Consultar con get()</button>
          <button type="button" class="code-btn btn-viz-del" id="m5-d-del">Eliminar (del)</button>
          <button type="button" class="code-btn" id="m5-d-reset">↺ Reiniciar</button>
        </div>
        <div class="mem-grid" id="m5-d-grid"></div>
        <div class="demo-code-line" id="m5-d-code"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-6-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-3"></div>
    `
  },
  {
    id: "m5-leccion-3",
    title: "Lección 3. Recorrer un diccionario",
    isSub: false,
    html: `
      <h1>Lección 3 — Recorrer un diccionario</h1>
      <p>
        Un diccionario puede guardar desde unos pocos pares hasta millones. Python permite recorrer sus pares
        clave-valor, solo sus claves o solo sus valores.
      </p>

      <h2>3.1 Recorrer todos los pares clave-valor (<code>items()</code>)</h2>
      <p>
        Usa <code>for clave, valor in dict.items():</code>. Elige siempre <strong>nombres descriptivos</strong>
        (como <code>nombre, lenguaje</code>) en lugar de letras genéricas como <code>k, v</code>.
      </p>

      <h2>3.2 Recorrer todas las claves (<code>keys()</code>)</h2>
      <p>
        Usa <code>for clave in dict.keys():</code> (o la forma abreviada <code>for clave in dict:</code>, ya
        que recorrer las claves es el comportamiento por defecto). También sirve para comprobar si una clave
        existe: <code>if "erin" not in dict.keys():</code>.
      </p>

      <h2>3.3 Recorrer las claves en orden (<code>sorted()</code>)</h2>
      <p>
        Si necesitas recorrer las claves en orden alfabético, envuelve <code>dict.keys()</code> con
        <code>sorted(dict.keys())</code>.
      </p>

      <h2>3.4 Recorrer todos los valores (<code>values()</code> y <code>set()</code>)</h2>
      <p>
        Usa <code>for valor in dict.values():</code> para obtener únicamente los valores. Si hay valores
        repetidos y quieres ver solo los <strong>únicos</strong>, envuelve el resultado en <code>set(...)</code>:
        un <strong>conjunto</strong> (<em>set</em>) es una colección donde cada elemento aparece como máximo una vez.
      </p>

      <div class="code-playground" data-filename="loop_dict.py">
        <textarea class="code-editor" spellcheck="false">lenguajes = {
    "jen": "python",
    "sarah": "c",
    "edward": "rust",
    "phil": "python",
}

for nombre, lang in lenguajes.items():
    print(f"{nombre.title()} -> {lang.title()}")

print("\\nLenguajes únicos:", set(lenguajes.values()))</textarea>
      </div>

      <div class="interactive-widget" id="m5-iter-demo">
        <div class="widget-title">Demo interactiva: elige el método de recorrido</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-iter="items">.items()</button>
          <button type="button" class="code-btn btn-viz-add" data-iter="keys">.keys()</button>
          <button type="button" class="code-btn btn-viz-mod" data-iter="sorted">sorted(d.keys())</button>
          <button type="button" class="code-btn btn-viz-del" data-iter="values">.values()</button>
        </div>
        <div class="demo-code-line" id="m5-iter-code"></div>
        <div class="list-visualizer" id="m5-iter-cells"></div>
      </div>

      <table>
        <thead>
          <tr><th>Método</th><th>Qué entrega en cada vuelta</th><th>Caso de uso típico</th></tr>
        </thead>
        <tbody>
          <tr><td><code>dict.items()</code></td><td>Par <code>(clave, valor)</code></td><td>Mostrar o procesar ambos datos a la vez.</td></tr>
          <tr><td><code>dict.keys()</code></td><td>Solo <code>clave</code></td><td>Listar claves o comprobar pertenencia.</td></tr>
          <tr><td><code>dict.values()</code></td><td>Solo <code>valor</code></td><td>Resumir valores (combinable con <code>set()</code>).</td></tr>
        </tbody>
      </table>

      <div class="exercise-judge" data-exercise-id="ej-6-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-6"></div>
    `
  }
];
