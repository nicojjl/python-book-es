window.MOD7_PART1 = [
  {
    id: "m7-leccion-1",
    title: "Lección 1. Definir una función",
    isSub: false,
    html: `
      <h1>Lección 1 — Definir una función</h1>
      <p>
        Una <strong>función</strong> es un bloque de código con nombre diseñado para realizar una tarea
        concreta. Puedes imaginarla como una <strong>receta guardada</strong> o una <strong>máquina
        expendedora</strong>: defines los pasos una sola vez y luego la llamas cada vez que la necesites.
      </p>

      <h2>1.1 Sintaxis básica y docstring</h2>
      <p>
        Se define con la palabra clave <code>def</code>, el nombre de la función, paréntesis <code>()</code> y
        dos puntos <code>:</code>. Justo debajo puedes escribir un <strong>docstring</strong> entre triples
        comillas <code>"""..."""</code> describiendo qué hace la función.
      </p>

      <div class="code-playground" data-filename="greeter.py">
        <textarea class="code-editor" spellcheck="false">def saludar_usuario():
    """Muestra un saludo simple."""
    print("¡Hola!")

saludar_usuario()</textarea>
      </div>

      <div class="flow-diagram" id="m7-flow-fn" aria-label="Definir vs llamar una función">
        <div class="flow-node" data-fn-step="0">
          <div class="flow-node-title">1. Definir (<code>def</code>)</div>
          <div class="flow-node-sub">Guarda la receta en memoria (aún no imprime nada)</div>
        </div>
        <div class="flow-arrow" data-fn-arrow="0" aria-hidden="true">→</div>
        <div class="flow-node" data-fn-step="1">
          <div class="flow-node-title">2. Llamar (<code>saludar()</code>)</div>
          <div class="flow-node-sub">Ejecuta los pasos de la receta</div>
        </div>
        <div class="flow-controls">
          <button type="button" class="code-btn btn-viz-add" id="m7-fn-sim-btn">▶ Simular definición y llamada</button>
          <span id="m7-fn-status" class="flow-status">Pulsa para ver la diferencia entre definir y llamar.</span>
        </div>
      </div>

      <h2>1.2 Pasar información a una función</h2>
      <p>
        Al colocar una variable dentro de los paréntesis (<code>def saludar(nombre):</code>), la función
        puede recibir un dato distinto en cada llamada (<code>saludar("ana")</code>).
      </p>

      <h2>1.3 Argumentos y parámetros</h2>
      <p>
        Diferencia clave: el <strong>parámetro</strong> es la variable que aparece en la definición de la
        función (<code>nombre</code>), mientras que el <strong>argumento</strong> es el valor real que pasas
        al llamarla (<code>"ana"</code>).
      </p>

      <div class="code-playground" data-filename="parametros_multiples.py">
        <textarea class="code-editor" spellcheck="false">def saludar(nombre):
    """Saluda a una persona usando su nombre."""
    print(f"¡Hola, {nombre.title()}!")

saludar("ana")
saludar("carlos")</textarea>
      </div>

      <div class="interactive-widget" id="m7-param-viz">
        <div class="widget-title">Visualizador: el argumento viaja hacia el parámetro</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m7-pv-arg" value="ana" aria-label="Argumento" />
          <button type="button" class="code-btn btn-viz-copy" id="m7-pv-run">Pasar argumento →</button>
        </div>
        <div class="mem-grid" id="m7-pv-grid"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-2"></div>
    `
  },
  {
    id: "m7-leccion-2",
    title: "Lección 2. Pasar argumentos",
    isSub: false,
    html: `
      <h1>Lección 2 — Pasar argumentos</h1>

      <h2>2.1 Argumentos posicionales</h2>
      <p>
        Python empareja cada argumento con su parámetro según el <strong>orden</strong> en que aparecen.
        Invertir el orden produce resultados absurdos (por ejemplo, llamar a un hámster llamado
        <code>"harry"</code> como <em>"Tengo un harry llamado hámster"</em>). Además, puedes llamar a la
        misma función todas las veces que quieras para reutilizar código.
      </p>

      <div class="code-playground" data-filename="mascotas_posicional.py">
        <textarea class="code-editor" spellcheck="false">def describir_mascota(tipo, nombre):
    print(f"Tengo un {tipo} llamado {nombre.title()}.")

describir_mascota("hámster", "harry")
describir_mascota("perro", "willie")
# ¡Cuidado! Si inviertes el orden, cambia el significado:
describir_mascota("harry", "hámster")</textarea>
      </div>

      <h2>2.2 Argumentos de palabra clave (<em>keyword arguments</em>)</h2>
      <p>
        Al escribir <code>nombre=valor</code> en la llamada (<code>describir_mascota(nombre="harry",
        tipo="hámster")</code>), le dices explícitamente a Python qué argumento va a qué parámetro, así que
        <strong>el orden ya no importa</strong>.
      </p>

      <h2>2.3 Valores predeterminados (<em>default values</em>)</h2>
      <p>
        Puedes dar un valor por defecto a un parámetro en la definición:
        <code>def describir_mascota(nombre, tipo="perro"):</code>. Regla importante: los parámetros con valor
        por defecto deben ir siempre <strong>al final</strong> (después de los obligatorios).
      </p>

      <div class="note-box">
        <strong>Trampa clásica: ¡Nunca uses un valor por defecto mutable!</strong>
        Si escribes <code>def agregar(item, lista=[]):</code>, Python crea esa lista <strong>una sola vez</strong> al definir la función, y todas las llamadas futuras compartirán la misma lista. Usa <code>lista=None</code> y crea <code>if lista is None: lista = []</code> dentro de la función.
      </div>

      <div class="code-playground" data-filename="default_mutable_trampa.py">
        <textarea class="code-editor" spellcheck="false"># Forma segura con valor por defecto None
def agregar_item(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista

print(agregar_item("manzana"))
print(agregar_item("pera"))</textarea>
      </div>

      <h2>2.4 Llamadas de función equivalentes</h2>
      <p>
        Para <code>def describir_mascota(nombre, tipo="perro"):</code>, todas estas llamadas producen el
        mismo resultado: <code>describir_mascota("willie")</code>,
        <code>describir_mascota(nombre="willie")</code>,
        <code>describir_mascota("willie", "perro")</code> y
        <code>describir_mascota(tipo="perro", nombre="willie")</code>.
      </p>

      <h2>2.5 Evitar errores de argumentos (<code>TypeError</code>)</h2>
      <p>
        Si olvidas un argumento obligatorio o pasas demasiados, Python lanza <code>TypeError</code> indicando
        exactamente qué faltó (<em>missing 1 required positional argument</em>) o qué sobró
        (<em>takes 1 positional argument but 2 were given</em>).
      </p>

      <div class="interactive-widget" id="m7-call-lab">
        <div class="widget-title">Laboratorio de llamadas: <code>def describir_mascota(nombre, tipo="perro"):</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-call="pos">Posicional</button>
          <button type="button" class="code-btn btn-viz-add" data-call="kw">Keyword (orden invertido)</button>
          <button type="button" class="code-btn btn-viz-mod" data-call="def">Con valor por defecto</button>
          <button type="button" class="code-btn btn-viz-del" data-call="err">Sin argumentos (Error)</button>
        </div>
        <div class="demo-code-line" id="m7-cl-code"></div>
        <div class="demo-code-line" id="m7-cl-out" style="margin-top: 8px;"></div>
      </div>

      <div class="interactive-widget" id="m7-call-game">
        <div class="widget-title">Juego: ¿Funciona o falla con <code>TypeError</code>? (<span id="m7-cg-count">1/3</span>)</div>
        <div class="demo-code-line" id="m7-cg-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn btn-viz-add" data-cg="ok">✅ Funciona</button>
          <button type="button" class="code-btn btn-viz-del" data-cg="err">❌ Da TypeError</button>
          <button type="button" class="code-btn" id="m7-cg-next">Siguiente →</button>
        </div>
        <div id="m7-cg-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-3"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-5"></div>
    `
  },
  {
    id: "m7-leccion-3",
    title: "Lección 3. Valores de retorno",
    isSub: false,
    html: `
      <h1>Lección 3 — Valores de retorno</h1>

      <h2>3.1 Devolver un valor simple (<code>return</code> vs. <code>print()</code>)</h2>
      <p>
        Una función no siempre tiene que imprimir en pantalla: con <code>return</code> devuelve un resultado
        al código que la llamó para guardarlo en una variable, compararlo o reutilizarlo en otro cálculo.
        <strong>Error muy común:</strong> confundir <code>print()</code> con <code>return</code>. Si una función solo imprime y no tiene <code>return</code>, al asignarla a una variable (<code>x = saludar("ada")</code>) obtendrás <code>None</code>.
      </p>

      <div class="code-playground" data-filename="return_vs_print.py">
        <textarea class="code-editor" spellcheck="false">def formatear_con_print(nombre, apellido):
    print(f"{nombre} {apellido}".title())

def formatear_con_return(nombre, apellido):
    return f"{nombre} {apellido}".title()

a = formatear_con_print("ada", "lovelace")
b = formatear_con_return("ada", "lovelace")
print("Valor guardado en a:", a)
print("Valor guardado en b:", b)</textarea>
      </div>

      <h2>3.2 Hacer opcional un argumento</h2>
      <p>
        Asignando un valor por defecto vacío (<code>segundo_nombre=""</code>) y usando un <code>if</code>,
        un parámetro se vuelve opcional.
      </p>

      <h2>3.3 Devolver un diccionario y 3.4 bucle <code>while</code></h2>
      <p>
        Conectando con los Módulos 5 y 6, una función puede construir y devolver cualquier estructura de datos,
        como un diccionario, y ser llamada repetidamente desde un bucle <code>while</code> con <code>input()</code>.
      </p>

      <div class="code-playground" data-filename="persona_dict.py">
        <textarea class="code-editor" spellcheck="false">def construir_persona(nombre, apellido, edad=None):
    persona = {"nombre": nombre.title(), "apellido": apellido.title()}
    if edad is not None:
        persona["edad"] = edad
    return persona

musico = construir_persona("jimi", "hendrix", edad=27)
print(musico)</textarea>
      </div>

      <div class="interactive-widget" id="m7-blackbox">
        <div class="widget-title">Demo "Caja negra": <code>print()</code> vs. <code>return</code></div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m7-bb-in" value="ada" aria-label="Nombre" />
          <button type="button" class="code-btn btn-viz-mod" id="m7-bb-print">Usando print()</button>
          <button type="button" class="code-btn btn-viz-add" id="m7-bb-ret">Usando return</button>
        </div>
        <div class="demo-code-line" id="m7-bb-out"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-7"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-8"></div>
    `
  },
  {
    id: "m7-leccion-4",
    title: "Lección 4. Pasar una lista a una función",
    isSub: false,
    html: `
      <h1>Lección 4 — Pasar una lista a una función</h1>

      <h2>4.1 Modificar una lista dentro de una función</h2>
      <p>
        Como las listas son mutables, cualquier cambio que haga una función sobre una lista pasada como
        argumento es <strong>permanente</strong>. Por buena práctica, divide tareas grandes en funciones con
        <strong>una sola responsabilidad</strong> (por ejemplo, una función que imprime modelos 3D pendientes y
        otra que muestra los completados).
      </p>

      <div class="code-playground" data-filename="printing_models.py">
        <textarea class="code-editor" spellcheck="false">def imprimir_modelos(pendientes, completados):
    while pendientes:
        actual = pendientes.pop()
        print(f"Imprimiendo: {actual}")
        completados.append(actual)

def mostrar_completados(completados):
    print("\\nModelos completados:")
    for modelo in completados:
        print("-", modelo)

pendientes = ["funda", "robot", "dodecaedro"]
completados = []
imprimir_modelos(pendientes, completados)
mostrar_completados(completados)</textarea>
      </div>

      <h2>4.2 Evitar que una función modifique una lista</h2>
      <p>
        Si quieres conservar la lista original intacta, pasa una copia usando slicing:
        <code>imprimir_modelos(pendientes[:], completados)</code>.
      </p>

      <div class="code-playground" data-filename="proteger_lista.py">
        <textarea class="code-editor" spellcheck="false">def vaciar_copia(items):
    while items:
        print("Procesando:", items.pop())

original = ["tarea1", "tarea2", "tarea3"]
vaciar_copia(original[:])
print("Original intacta:", original)</textarea>
      </div>

      <div class="interactive-widget" id="m7-fn-copy-viz">
        <div class="widget-title">Visualizador: pasar <code>lista</code> vs. <code>lista[:]</code> a una función</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-mod" data-fncopy="orig">Llamar f(original)</button>
          <button type="button" class="code-btn btn-viz-copy" data-fncopy="copy">Llamar f(original[:])</button>
        </div>
        <div class="demo-code-line" id="m7-fnc-code"></div>
        <div class="sort-row-label">Lista <code>original</code> tras llamar la función:</div>
        <div class="list-visualizer" id="m7-fnc-orig"></div>
        <div class="sort-row-label">Lista dentro de la función:</div>
        <div class="list-visualizer" id="m7-fnc-inner"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-11"></div>
    `
  }
];
