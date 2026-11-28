window.MOD2_PART1 = [
  {
    id: "m2-leccion-1",
    title: "Lección 1. ¿Qué es una lista?",
    isSub: false,
    html: `
      <h1>Lección 1 — ¿Qué es una lista?</h1>
      <p>
        Una <strong>lista</strong> es una colección ordenada de elementos en un orden específico. Puedes
        imaginarla como una <strong>lista de compras</strong> en papel o como un <strong>tren con vagones
        numerados</strong> uno detrás de otro: cada vagón guarda un dato y ocupa una posición exacta.
      </p>
      <p>
        En Python, las listas se escriben entre corchetes <code>[]</code> separando sus elementos por comas.
        Como suelen almacenar varios elementos, es buena práctica darles <strong>nombres en plural</strong>
        (por ejemplo <code>colores</code>, <code>nombres</code>, <code>bicicletas</code>).
      </p>

      <div class="code-playground" data-filename="bicycles.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
print(bicicletas)</textarea>
      </div>

      <div class="interactive-widget" id="m2-index-visualizer">
        <div class="widget-title">Visualizador interactivo de índices (haz clic en cualquier casilla)</div>
        <div class="list-visualizer" id="m2-index-cells"></div>
        <div class="demo-code-line" id="m2-index-readout">
          Haz clic en un vagón para ver su índice positivo y negativo.
        </div>
      </div>

      <h2>1.1 Acceder a los elementos de una lista</h2>
      <p>
        Para obtener un elemento concreto, escribe el nombre de la lista seguido de su posición (índice)
        entre corchetes: <code>lista[0]</code>. Como los elementos suelen ser cadenas, puedes encadenar
        directamente métodos de strings como <code>.title()</code>.
      </p>

      <div class="code-playground" data-filename="acceso.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
print(bicicletas[0])
print(bicicletas[0].title())</textarea>
      </div>

      <h2>1.2 Las posiciones de índice empiezan en 0, no en 1</h2>
      <p>
        En Python (y en casi todos los lenguajes de programación), la primera posición es el índice
        <code>0</code>, la segunda es <code>1</code>, y así sucesivamente. Confundir la posición humana
        (1, 2, 3...) con el índice real (0, 1, 2...) provoca el famoso <strong>error por uno</strong>
        (<em>off-by-one error</em>).
      </p>
      <p>
        Además, Python ofrece índices negativos contando desde el final: <code>lista[-1]</code> devuelve
        siempre el <strong>último elemento</strong>, <code>lista[-2]</code> el penúltimo, etc.
      </p>

      <div class="code-playground" data-filename="indices_negativos.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
print("Primero [0]:", bicicletas[0])
print("Segundo [1]:", bicicletas[1])
print("Último [-1]:", bicicletas[-1])
print("Penúltimo [-2]:", bicicletas[-2])</textarea>
      </div>

      <h2>1.3 Usar valores individuales de una lista</h2>
      <p>
        Puedes usar cualquier elemento de una lista igual que una variable normal, por ejemplo dentro de
        una <strong>f-string</strong> para construir mensajes dinámicos:
      </p>

      <div class="code-playground" data-filename="fstring_lista.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
mensaje = f"Mi primera bicicleta fue una {bicicletas[0].title()}."
print(mensaje)</textarea>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-3"></div>
    `
  },
  {
    id: "m2-leccion-2",
    title: "Lección 2. Cambiar, agregar y eliminar elementos",
    isSub: false,
    html: `
      <h1>Lección 2 — Cambiar, agregar y eliminar elementos</h1>
      <p>
        Las listas en Python son <strong>dinámicas y mutables</strong>: puedes cambiar sus valores, añadir
        nuevos elementos y eliminar los que ya no necesites mientras el programa se ejecuta.
      </p>

      <h2>2.1 Modificar elementos de una lista</h2>
      <p>
        Para reemplazar un valor existente, indica la lista y el índice entre corchetes y asígnale el
        nuevo valor: <code>lista[0] = "nuevo valor"</code>.
      </p>

      <div class="code-playground" data-filename="modificar.py">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki"]
print("Antes:", motos)

motos[0] = "ducati"
print("Después:", motos)</textarea>
      </div>

      <h2>2.2 Agregar elementos a una lista</h2>
      <ul>
        <li><code>append(valor)</code> agrega un elemento al <strong>final</strong> de la lista sin afectar al resto.</li>
        <li><code>insert(indice, valor)</code> inserta un elemento en la <strong>posición específica</strong> que indiques, desplazando los demás hacia la derecha.</li>
      </ul>
      <p>
        Un patrón muy común en proyectos reales consiste en empezar con una <strong>lista vacía</strong>
        (<code>[]</code>) e ir llenándola con <code>append()</code> conforme llegan datos.
      </p>

      <div class="code-playground" data-filename="agregar.py">
        <textarea class="code-editor" spellcheck="false">motos = []
motos.append("honda")
motos.append("yamaha")
motos.append("suzuki")
print("Con append:", motos)

motos.insert(0, "ducati")
print("Con insert(0):", motos)</textarea>
      </div>

      <h2>2.3 Eliminar elementos de una lista</h2>
      <p>Python ofrece tres formas principales de eliminar elementos según lo que necesites:</p>
      <ul>
        <li><code>del lista[i]</code>: elimina el elemento en la posición <code>i</code> cuando conoces su índice y no necesitas volver a usarlo.</li>
        <li><code>pop()</code> / <code>pop(i)</code>: elimina el último elemento (o el del índice <code>i</code>) y <strong>lo devuelve</strong> para que puedas guardarlo en una variable (por ejemplo: <em>"El último que salió fue..."</em>).</li>
        <li><code>remove(valor)</code>: busca y elimina por su <strong>valor</strong> cuando no conoces su posición. Ten en cuenta que <code>remove()</code> solo borra la <strong>primera coincidencia</strong>.</li>
      </ul>

      <div class="code-playground" data-filename="eliminar.py">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki", "ducati"]
del motos[1]
print("Tras del motos[1]:", motos)

ultima = motos.pop()
print(f"La última moto retirada fue {ultima.title()}.")
print("Lista actual:", motos)

motos.remove("honda")
print("Tras remove('honda'):", motos)</textarea>
      </div>

      <table>
        <thead>
          <tr>
            <th>Herramienta</th>
            <th>Qué recibe</th>
            <th>¿Devuelve el valor?</th>
            <th>Cuándo usarla</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>del lista[i]</code></td>
            <td>Índice</td>
            <td>No</td>
            <td>Sabes la posición y quieres descartar el dato para siempre.</td>
          </tr>
          <tr>
            <td><code>lista.pop([i])</code></td>
            <td>Índice (opcional)</td>
            <td>Sí</td>
            <td>Quieres quitar el último (o uno por índice) y seguir usando su valor.</td>
          </tr>
          <tr>
            <td><code>lista.remove(val)</code></td>
            <td>Valor</td>
            <td>No</td>
            <td>Conoces el valor a borrar pero no su índice (borra la 1.ª coincidencia).</td>
          </tr>
        </tbody>
      </table>

      <div class="interactive-widget" id="m2-mutator-demo">
        <div class="widget-title">Demo interactiva: modifica la lista en vivo <span id="m2-mutator-popped"></span></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-op="append">append("kiwi")</button>
          <button type="button" class="code-btn btn-viz-add" data-op="insert">insert(1, "pera")</button>
          <button type="button" class="code-btn btn-viz-mod" data-op="modify">frutas[0] = "fresa"</button>
          <button type="button" class="code-btn btn-viz-del" data-op="pop">pop()</button>
          <button type="button" class="code-btn btn-viz-del" data-op="remove">remove("uva")</button>
          <button type="button" class="code-btn btn-viz-del" data-op="del">del frutas[0]</button>
          <button type="button" class="code-btn" data-op="reset">↺ Reiniciar</button>
        </div>
        <div class="list-visualizer" id="m2-mutator-cells"></div>
        <div class="demo-code-line" id="m2-mutator-code"></div>
      </div>

      <h2>2.4 Copiar una lista vs. aliasing (<code>copy()</code>)</h2>
      <p>
        Si haces <code>b = a</code>, <strong>no</strong> estás creando una lista nueva: ambas variables
        apuntan al mismo objeto en memoria (<em>aliasing</em>), por lo que modificar <code>b</code> también
        cambia <code>a</code>. Para obtener una copia independiente usa <code>a.copy()</code>:
      </p>

      <div class="code-playground" data-filename="aliasing_vs_copia.py">
        <textarea class="code-editor" spellcheck="false">a = [1, 2, 3]
b = a          # Alias: apuntan a la misma lista
b.append(4)
print("a tras modificar alias b:", a)

c = a.copy()   # Copia real e independiente
c.append(99)
print("a intacta:", a)
print("c independiente:", c)</textarea>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-7"></div>
    `
  }
];
