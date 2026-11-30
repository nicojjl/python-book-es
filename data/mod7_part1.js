window.MOD7_PART1 = [
  {
    id: "m7-leccion-1",
    title: "Lección 1. Definir una función",
    isSub: false,
    html: `
      <h1>Lección 1 — Definir una función</h1>
      <p>
        Imagina que estás construyendo una tienda en línea y necesitas calcular el precio con impuesto, formatear el
        nombre del cliente y enviar un recibo en diez lugares distintos del programa. Si copias y pegas esas cinco líneas
        en cada pantalla, el día que cambie la tasa de impuesto tendrás que buscar y editar los diez bloques a mano; si
        olvidas uno, cobrarás mal a tus usuarios. En ingeniería de software, esa repetición viola el principio
        <strong>DRY</strong> (<em>Don't Repeat Yourself</em>: no te repitas).
      </p>
      <p>
        La solución es la <strong>abstracción mediante funciones</strong>: empaquetar una tarea concreta bajo un nombre
        claro, definirla una sola vez y reutilizarla desde cualquier parte del proyecto.
      </p>

      <h2>1.1 Anatomía de <code>def</code>, docstrings y <code>help()</code></h2>
      <p>
        Una función se declara con la palabra reservada <code>def</code>, seguida de un nombre descriptivo en
        <code>snake_case</code>, paréntesis <code>()</code> y dos puntos <code>:</code>. Justo en la primera línea del
        bloque indentado se acostumbra escribir un <strong>docstring</strong> entre triples comillas <code>"""..."""</code>
        que documenta qué hace la función y que Python expone automáticamente mediante <code>help()</code>.
      </p>

      <div class="code-playground" data-filename="greeter.py">
        <textarea class="code-editor" spellcheck="false">def saludar_usuario():
    """Muestra un saludo simple de bienvenida."""
    print("¡Hola! Bienvenido al sistema.")

saludar_usuario()
help(saludar_usuario)</textarea>
      </div>

      <p>
        Cuando Python lee las líneas 1 a 3, <strong>no ejecuta</strong> el <code>print()</code> todavía. Únicamente compila
        el cuerpo de la función y crea un objeto función en memoria asociado al nombre <code>saludar_usuario</code>.
      </p>
      <p>
        Recién en la línea 5, al escribir los paréntesis <code>saludar_usuario()</code>, Python crea un nuevo marco en la
        <strong>pila de llamadas</strong> (<em>call stack</em>), salta al interior de la función, ejecuta sus líneas
        indentadas y, al terminar, destruye ese marco para regresar a la línea 6, donde <code>help()</code> imprime el
        docstring guardado en el atributo <code>__doc__</code> de la función.
      </p>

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

      <h2>1.2 Parámetro vs. argumento al pasar datos</h2>
      <p>
        Una función realmente útil acepta datos de entrada para adaptar su trabajo. Aunque en el habla cotidiana se usan
        como sinónimos, técnicamente son distintos: el <strong>parámetro</strong> es la variable receptora declarada dentro
        de los paréntesis de <code>def</code>, mientras que el <strong>argumento</strong> es el valor concreto que envías
        cuando invocas la función.
      </p>

      <div class="code-playground" data-filename="parametros_multiples.py">
        <textarea class="code-editor" spellcheck="false">def saludar(nombre):
    """Saluda a una persona usando su nombre."""
    mensaje = f"¡Hola, {nombre.title()}!"
    print(mensaje)

saludar("ana")
saludar("carlos")</textarea>
      </div>

      <p>
        En la línea 1, <code>nombre</code> es el parámetro. En la línea 6, <code>"ana"</code> es el argumento: al llamarse
        <code>saludar("ana")</code>, Python crea un marco temporal en el <em>call stack</em> donde la variable local
        <code>nombre</code> apunta a <code>"ana"</code> y <code>mensaje</code> apunta a <code>"¡Hola, Ana!"</code>.
      </p>
      <p>
        Cuando termina la línea 6, ese marco se limpia por completo. En la línea 7 se crea un marco nuevo e independiente
        donde <code>nombre</code> ahora vale <code>"carlos"</code>, sin interferir jamás con la llamada anterior.
      </p>

      <div class="interactive-widget" id="m7-param-viz">
        <div class="widget-title">Visualizador: el argumento viaja hacia el parámetro</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m7-pv-arg" value="ana" aria-label="Argumento" />
          <button type="button" class="code-btn btn-viz-copy" id="m7-pv-run">Pasar argumento →</button>
        </div>
        <div class="mem-grid" id="m7-pv-grid"></div>
      </div>

      <h2>1.3 Alcance local vs. global y el <code>NameError</code> de scope</h2>
      <p>
        Toda variable creada dentro de una función (como <code>mensaje</code> o el propio parámetro <code>nombre</code>)
        tiene <strong>alcance local</strong>: nace cuando arranca la llamada y desaparece cuando la función termina. Desde
        adentro puedes leer variables globales definidas afuera, pero desde afuera jamás puedes acceder a variables locales
        de una función.
      </p>

      <div class="code-block"><pre><code>def calcular_doble(x):
    resultado = x * 2
    print("Dentro:", resultado)

calcular_doble(5)
print("Fuera:", resultado)

# Traceback (most recent call last):
#   File "scope_err.py", line 6, in &lt;module&gt;
#     print("Fuera:", resultado)
# NameError: name 'resultado' is not defined</code></pre></div>

      <p>
        Aunque <code>calcular_doble(5)</code> se ejecutó en la línea 5, su variable local <code>resultado</code> murió en
        cuanto el marco de la pila se cerró. Para sacar un valor hacia afuera, veremos <code>return</code> en la Lección 3.
      </p>

      <div class="code-playground" data-filename="scope_demo.py">
        <textarea class="code-editor" spellcheck="false">tasa_iva = 0.19  # Variable global (solo lectura aquí)

def mostrar_total(subtotal):
    """Calcula e imprime el total usando la tasa global."""
    total = subtotal * (1 + tasa_iva)
    print(f"Subtotal: \${subtotal} -> Total con IVA: \${total:.2f}")

mostrar_total(100)</textarea>
      </div>

      <p>
        En la línea 5, Python busca <code>subtotal</code> en el ámbito local y lo encuentra; luego busca <code>tasa_iva</code>,
        no está en el ámbito local y sube al ámbito global del módulo, leyendo <code>0.19</code> sin modificarlo. Este
        mecanismo de búsqueda escalonada (regla <strong>LEGB</strong>: <em>Local, Enclosing, Global, Built-in</em>)
        garantiza que las variables locales de una función nunca pisen por accidente a las del resto del programa.
      </p>
      <p>
        Si en cambio intentaras reasignar <code>tasa_iva = 0.21</code> dentro de <code>mostrar_total</code> sin declarar
        nada especial, Python crearía una variable local nueva con ese mismo nombre que ocultaría temporalmente a la
        global, dejando intacta la <code>tasa_iva</code> del módulo al terminar la llamada.
      </p>

      <div class="callout">
        <div class="callout-title">Olvidar los paréntesis al llamar: <code>saludar</code> vs. <code>saludar()</code></div>
        <p>
          Si escribes <code>saludar_usuario</code> sin paréntesis, Python no ejecuta la función ni lanza error: simplemente
          evalúa la referencia al objeto función en memoria (<code>&lt;function saludar_usuario&gt;</code>).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No llames a una función antes de definirla</div>
        <p>
          Python ejecuta el archivo de arriba hacia abajo. Si invocas <code>saludar()</code> en la línea 1 y pones
          <code>def saludar():</code> en la línea 5, fallará con <code>NameError: name 'saludar' is not defined</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Evita modificar variables globales desde dentro de funciones</div>
        <p>
          Depender de estado global mutable vuelve impredecibles a las funciones y difíciles de probar. Pasa siempre los
          datos necesarios como parámetros explícitos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El docstring debe ir justo en la primera línea del bloque</div>
        <p>
          Si colocas un comentario o asignación antes del string <code>"""..."""</code>, Python lo tratará como un texto
          suelto ignorado y <code>help(tu_funcion)</code> no mostrará la documentación.
        </p>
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
      <p>
        Cuando una función recibe varios parámetros —por ejemplo, el tipo de mascota, su nombre y su edad—, es muy fácil
        equivocarse al llamarla. Basta con invertir dos valores en la llamada para que tu programa asegure que tienes un
        <em>"harry llamado hámster"</em>, o con omitir un parámetro obligatorio para que la aplicación explote en
        producción. Peor aún: si defines un valor por defecto usando una lista vacía <code>[]</code>, todas las llamadas
        futuras compartirán los datos entre sí de forma invisible.
      </p>
      <p>
        En esta lección dominarás los argumentos posicionales, los argumentos por palabra clave, los valores
        predeterminados y cómo evitar la trampa más famosa de las funciones en Python.
      </p>

      <h2>2.1 Argumentos posicionales vs. argumentos por palabra clave</h2>
      <p>
        Por defecto, Python empareja los argumentos por <strong>posición</strong> (el primero con el primer parámetro, el
        segundo con el segundo). Sin embargo, también puedes nombrar explícitamente cada parámetro en la llamada mediante
        <strong>argumentos de palabra clave</strong> (<em>keyword arguments</em>) usando <code>param=valor</code>, lo que
        hace que el orden deje de importar.
      </p>

      <div class="code-playground" data-filename="mascotas_posicional.py">
        <textarea class="code-editor" spellcheck="false">def describir_mascota(tipo, nombre):
    """Muestra la especie y el nombre de una mascota."""
    print(f"Tengo un {tipo} llamado {nombre.title()}.")

describir_mascota("hámster", "harry")
describir_mascota(nombre="willie", tipo="perro")
# Trampa posicional si inviertes el orden sin nombres:
describir_mascota("harry", "hámster")</textarea>
      </div>

      <p>
        En la línea 5, <code>"hámster"</code> se asigna a <code>tipo</code> y <code>"harry"</code> a <code>nombre</code>
        por orden estricto. En la línea 6 invertimos el orden al llamar, pero al especificar <code>nombre="willie"</code> y
        <code>tipo="perro"</code>, Python los enlaza correctamente por nombre sin confusión.
      </p>
      <p>
        En la línea 8, <code>describir_mascota("harry", "hámster")</code> ilustra el error lógico clásico: Python no sabe
        que <code>"harry"</code> es un nombre y no una especie, así que imprime una frase absurda sin lanzar excepción
        alguna. Usar argumentos de palabra clave en funciones con dos o más parámetros del mismo tipo (como dos textos o
        dos números) elimina por completo este tipo de confusión silenciosa en proyectos grandes.
      </p>

      <h2>2.2 Valores predeterminados y regla sintáctica de orden</h2>
      <p>
        Si la mayoría de las mascotas registradas son perros, puedes asignar un <strong>valor predeterminado</strong> en la
        definición: <code>def describir_mascota(nombre, tipo="perro"):</code>. Regla sintáctica estricta de Python: todos
        los parámetros con valor por defecto deben ir <strong>después</strong> de los parámetros obligatorios; de lo
        contrario, Python lanza <code>SyntaxError</code> antes de ejecutar el archivo:
      </p>

      <div class="code-block"><pre><code>def describir(tipo="perro", nombre):
    print(tipo, nombre)

# SyntaxError: parameter without a default follows parameter with a default</code></pre></div>

      <p>
        Asimismo, si al llamar olvidas un argumento obligatorio o pasas argumentos de más, Python aborta en el acto con
        <code>TypeError</code> indicando cuántos parámetros faltaron o sobraron. Leer ese mensaje con calma te ahorra
        minutos de depuración: <em>missing 1 required positional argument</em> señala exactamente el parámetro faltante,
        mientras que <em>takes 2 positional arguments but 3 were given</em> te avisa que enviaste un valor extra sin
        receptor en la firma.
      </p>

      <div class="code-playground" data-filename="default_calls.py">
        <textarea class="code-editor" spellcheck="false">def describir_mascota(nombre, tipo="perro"):
    print(f"Tengo un {tipo} llamado {nombre.title()}.")

describir_mascota("willie")
describir_mascota("harry", "hámster")
describir_mascota(tipo="gato", nombre="luna")</textarea>
      </div>

      <p>
        En la línea 4 omitimos el segundo argumento, por lo que Python usa automáticamente el respaldo <code>"perro"</code>.
        En las líneas 5 y 6 enviamos un segundo valor que sobrescribe el predeterminado únicamente para esa llamada.
        Observa cómo las cuatro formas equivalentes —<code>describir_mascota("willie")</code>,
        <code>describir_mascota(nombre="willie")</code>, <code>describir_mascota("willie", "perro")</code> y
        <code>describir_mascota(tipo="perro", nombre="willie")</code>— producen exactamente el mismo resultado en
        pantalla, dándote flexibilidad al diseñar APIs claras.
      </p>

      <h2>2.3 La trampa clásica del valor por defecto mutable (<code>lista=[]</code>)</h2>
      <p>
        En Python, los valores predeterminados de una función se evalúan <strong>una sola vez</strong> en el momento en
        que se ejecuta <code>def</code>, no en cada llamada. Si pones un objeto mutable como <code>lista=[]</code> o
        <code>d={}</code> como valor por defecto, todas las llamadas que omitan ese argumento mutarán exactamente la
        <strong>misma lista compartida</strong> en memoria.
      </p>

      <div class="code-playground" data-filename="default_mutable_trampa.py">
        <textarea class="code-editor" spellcheck="false"># Forma segura usando None como centinela
def agregar_item(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista

print("Llamada 1:", agregar_item("manzana"))
print("Llamada 2:", agregar_item("pera"))</textarea>
      </div>

      <p>
        Al usar el centinela inmutable <code>lista=None</code> en la línea 2, el cuerpo de la función evalúa
        <code>if lista is None:</code> en cada invocación y fabrica una lista fresca <code>[]</code> en memoria. Así, la
        llamada 1 devuelve <code>['manzana']</code> y la llamada 2 devuelve <code>['pera']</code> de forma totalmente
        aislada. Si además quien llama pasa explícitamente una lista propia como segundo argumento, la función respeta esa
        lista existente y agrega el elemento sobre ella sin crear una nueva.
      </p>

      <div class="interactive-widget" id="m7-mutable-default-lab">
        <div class="widget-title">Trampa del default mutable: <code>lista=[]</code> vs. <code>lista=None</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-del" id="m7-mdl-bad">Modo Trampa: lista=[]</button>
          <button type="button" class="code-btn btn-viz-add" id="m7-mdl-good">Modo Seguro: lista=None</button>
          <button type="button" class="code-btn btn-viz-copy" id="m7-mdl-call-a">Llamar agregar('a')</button>
          <button type="button" class="code-btn btn-viz-copy" id="m7-mdl-call-b">Llamar agregar('b')</button>
          <button type="button" class="code-btn" id="m7-mdl-reset">↺ Reiniciar</button>
        </div>
        <div class="demo-code-line" id="m7-mdl-code"></div>
        <div class="demo-code-line" id="m7-mdl-out" style="margin-top:6px;"></div>
      </div>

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

      <div class="callout">
        <div class="callout-title">Nunca pongas un argumento posicional después de uno keyword en una llamada</div>
        <p>
          En la llamada puedes mezclar ambos, pero los posicionales van siempre primero:
          <code>fn("harry", tipo="hámster")</code> es válido, mientras que <code>fn(tipo="hámster", "harry")</code> lanza
          <code>SyntaxError: positional argument follows keyword argument</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No pases el mismo parámetro dos veces (posicional + keyword)</div>
        <p>
          Escribir <code>describir_mascota("harry", nombre="willie")</code> provoca
          <code>TypeError: got multiple values for argument 'nombre'</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado también con diccionarios y conjuntos como defaults</div>
        <p>
          La trampa del default mutable aplica igual a <code>{}</code> y <code>set()</code>. Usa siempre <code>None</code>
          como valor por defecto e inicializa adentro.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El error <code>TypeError: missing 1 required positional argument</code></div>
        <p>
          Cuando veas este mensaje en un traceback, revisa la firma de <code>def</code>: te indica exactamente qué
          parámetro sin valor por defecto olvidaste enviar en la llamada. También ocurre si envías argumentos de más en
          una función que no usa <code>*args</code>, en cuyo caso verás el mensaje complementario
          <code>takes N positional arguments but M were given</code>.
        </p>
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
      <p>
        Muchas personas que empiezan a programar escriben funciones que calculan un precio o formatean un nombre y lo
        muestran con <code>print()</code> al final. Eso funciona si solo quieres verlo en la consola, pero en cuanto
        intentas guardar ese resultado en una base de datos, sumarle el envío o pasarlo a otra función, descubres que la
        variable recibió <code>None</code>.
      </p>
      <p>
        La sentencia <code>return</code> es el puente que entrega datos procesados desde el interior de una función de
        vuelta al código llamador, permitiéndote componer funciones pequeñas como bloques de construcción.
      </p>

      <h2>3.1 Diferencia crucial entre <code>return</code> y <code>print()</code></h2>
      <p>
        <code>print()</code> solo dibuja texto en la pantalla y devuelve <code>None</code>. En cambio, <code>return</code>
        termina inmediatamente la ejecución de la función, destruye su marco local en la pila de llamadas y entrega el
        objeto resultante al punto exacto donde se hizo la llamada. Si una función llega al final sin ejecutar ningún
        <code>return</code>, Python devuelve implícitamente <code>None</code>.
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

      <p>
        En la línea 7, <code>formatear_con_print</code> imprime <code>Ada Lovelace</code> en la consola, pero no retorna
        nada explícito; por eso la variable <code>a</code> recibe <code>None</code>. Este comportamiento sorprende a
        quienes vienen de lenguajes con procedimientos separados (<code>void</code>), pero en Python <em>toda</em> función
        devuelve siempre un objeto: si no escribes <code>return</code>, el intérprete inserta un
        <code>return None</code> invisible al final del bloque. Si luego intentaras ejecutar <code>a.upper()</code>, tu
        programa explotaría con:
      </p>

      <div class="code-block"><pre><code>a = formatear_con_print("ada", "lovelace")
print(a.upper())

# Traceback (most recent call last):
#   File "none_err.py", line 2, in &lt;module&gt;
#     print(a.upper())
# AttributeError: 'NoneType' object has no attribute 'upper'</code></pre></div>

      <p>
        En contraste, en la línea 8, <code>formatear_con_return</code> entrega el string <code>"Ada Lovelace"</code> a la
        variable <code>b</code>, lista para almacenarse en un diccionario, compararse o transformarse después. Piensa en
        la diferencia así: <code>print()</code> es un altavoz para el usuario humano frente al monitor, mientras que
        <code>return</code> es el conducto interno mediante el cual las piezas del programa intercambian datos entre sí.
      </p>

      <div class="interactive-widget" id="m7-blackbox">
        <div class="widget-title">Demo "Caja negra": <code>print()</code> vs. <code>return</code></div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m7-bb-in" value="ada" aria-label="Nombre" />
          <button type="button" class="code-btn btn-viz-mod" id="m7-bb-print">Usando print()</button>
          <button type="button" class="code-btn btn-viz-add" id="m7-bb-ret">Usando return</button>
        </div>
        <div class="demo-code-line" id="m7-bb-out"></div>
      </div>

      <h2>3.2 Argumentos opcionales, diccionarios y retorno múltiple en tupla</h2>
      <p>
        Puedes hacer que un parámetro sea opcional asignándole una cadena vacía <code>segundo_nombre=""</code> o
        <code>None</code> por defecto y comprobándolo con <code>if</code> antes de construir el retorno. Además, una
        función puede devolver estructuras completas como un diccionario o incluso <strong>múltiples valores</strong>
        separados por comas (que Python empaqueta automáticamente en una tupla).
      </p>

      <div class="code-playground" data-filename="persona_dict.py">
        <textarea class="code-editor" spellcheck="false">def construir_persona(nombre, apellido, segundo="", edad=None):
    completo = f"{nombre} {segundo} {apellido}" if segundo else f"{nombre} {apellido}"
    persona = {"nombre": completo.title()}
    if edad is not None:
        persona["edad"] = edad
    return persona

def dividir_con_resto(a, b):
    return a // b, a % b   # Devuelve tupla (cociente, resto)

musico = construir_persona("jimi", "hendrix", edad=27)
coc, res = dividir_con_resto(17, 5)
print(musico)
print(f"Cociente={coc}, Resto={res}")</textarea>
      </div>

      <p>
        En la línea 2 usamos una expresión ternaria junto con el hecho de que <code>""</code> es <em>falsy</em> para
        incluir el segundo nombre solo si fue proporcionado. En la línea 4 comprobamos <code>if edad is not None:</code>
        (en lugar de <code>if edad:</code>) para que una edad válida igual a <code>0</code> —por ejemplo un recién
        nacido— sí se incluya en el diccionario en vez de ignorarse por ser <em>falsy</em>.
      </p>
      <p>
        En la línea 9, <code>return a // b, a % b</code> empaqueta ambos resultados en una tupla <code>(3, 2)</code>, que
        en la línea 12 desempaquetamos limpiamente en <code>coc, res</code>. Esta capacidad de devolver múltiples valores
        sin crear clases auxiliares es una de las características más cómodas de Python.
      </p>

      <h2>3.3 Combinar funciones limpias dentro de un bucle <code>while</code></h2>
      <p>
        Cuando separas la lógica de formateo en una función pura con <code>return</code> y la interacción con el usuario
        en un bucle <code>while</code>, tu código queda modular y fácil de probar sin depender de <code>input()</code>
        dentro de la función.
      </p>

      <div class="code-playground" data-filename="while_function.py">
        <textarea class="code-editor" spellcheck="false">def crear_etiqueta(nombre, rol="miembro"):
    return f"[{rol.upper()}] {nombre.strip().title()}"

for dato in ("ana", "luis", "sofia"):
    etiqueta = crear_etiqueta(dato)
    print(etiqueta)</textarea>
      </div>

      <p>
        Aquí <code>crear_etiqueta</code> no imprime nada por sí sola; se limita a transformar entradas y retornar texto
        limpio, dejando al bucle exterior decidir si lo imprime, lo guarda en una lista o lo envía por red. Cuando
        combines esto con un bucle <code>while activo:</code> que pida datos con <code>input()</code>, podrás reutilizar
        <code>crear_etiqueta</code> tanto en el bucle interactivo como en pruebas unitarias automáticas sin tener que
        simular entradas de teclado para verificar que el formato funciona bien.
      </p>

      <div class="callout">
        <div class="callout-title">Código inalcanzable después de <code>return</code></div>
        <p>
          En cuanto Python ejecuta un <code>return</code>, sale de la función inmediatamente y destruye su marco de pila.
          Cualquier línea escrita debajo de un <code>return</code> incondicional dentro del mismo bloque jamás se
          ejecutará (código muerto).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un <code>return</code> temprano limpia los <code>if-else</code> anidados</div>
        <p>
          Dentro de una función, si validas un error al principio con <code>if not datos: return None</code>, no necesitas
          envolver el resto de la función en un <code>else:</code> gigante. Este patrón, llamado <strong>cláusula de
          guarda</strong>, mantiene la lógica principal alineada con poca sangría y resulta mucho más fácil de leer y
          mantener.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>return</code> sin valor equivale a <code>return None</code></div>
        <p>
          Escribir <code>return</code> a secas sirve para salir temprano de una función procedimiento, devolviendo
          <code>None</code> explícitamente al llamador cuando ya no hay nada más que procesar dentro del bloque.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No olvides desempaquetar o indexar cuando retornas varios valores</div>
        <p>
          Si una función hace <code>return x, y</code> y la asignas a una sola variable <code>res = fn()</code>,
          <code>res</code> será una tupla <code>(x, y)</code>, no el primer número. Si intentas sumarle <code>1</code> a
          <code>res</code>, Python lanzará <code>TypeError: can only concatenate tuple (not "int") to tuple</code>.
          Desempaqueta siempre con <code>x, y = fn()</code>.
        </p>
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
      <p>
        Supongamos que escribes una función <code>procesar_cola(pendientes)</code> para imprimir reportes de una lista de
        pedidos y usas <code>pendientes.pop()</code> dentro de un bucle <code>while</code>. Todo funciona de maravilla
        hasta que, unas líneas más abajo, otro módulo intenta volver a leer la lista original de pedidos y la encuentra
        completamente vacía <code>[]</code>.
      </p>
      <p>
        ¿Por qué se vació la lista del llamador si solo la pasaste como argumento? Entender el modelo de paso de argumentos
        de Python —conocido como <strong>paso por referencia de objeto</strong> (<em>pass-by-object-reference</em>)— es
        esencial para controlar cuándo una función debe modificar una lista y cuándo debe protegerla.
      </p>

      <h2>4.1 Paso por referencia de objeto: mutación permanente dentro de funciones</h2>
      <p>
        Cuando pasas una lista a una función, Python <strong>no copia</strong> sus elementos en memoria (eso sería lento si
        la lista tuviera un millón de ítems). En su lugar, pasa la referencia al mismo objeto lista en el <em>heap</em>.
        Tanto la variable externa como el parámetro interno apuntan exactamente a la misma caja en memoria.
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
mostrar_completados(completados)
print("Pendientes tras llamar:", pendientes)</textarea>
      </div>

      <p>
        En la línea 14 pasamos <code>pendientes</code> y <code>completados</code> a <code>imprimir_modelos</code>. Dentro
        del marco de la función, <code>pendientes.pop()</code> y <code>completados.append(actual)</code> actúan
        directamente sobre las listas originales del módulo porque ambos parámetros recibieron las direcciones de memoria
        de esas dos listas en el <em>heap</em> de Python.
      </p>
      <p>
        Cuando la función termina en la línea 5, sus parámetros locales desaparecen, pero las mutaciones sobre ambos
        objetos en memoria permanecen intactas: <code>completados</code> ahora tiene los tres modelos y
        <code>pendientes</code> quedó vacía <code>[]</code>. Aquí ese efecto es deseable porque cada función cumple una
        sola responsabilidad clara y explícita dentro del flujo de trabajo.
      </p>

      <h2>4.2 Proteger la lista original pasando una copia (<code>lista[:]</code> / <code>.copy()</code>)</h2>
      <p>
        Si necesitas que la función consuma o reordene los datos sin alterar la lista maestra del llamador, pasa una copia
        superficial mediante slicing <code>funcion(lista[:])</code> o <code>funcion(lista.copy())</code>.
      </p>

      <div class="code-playground" data-filename="proteger_lista.py">
        <textarea class="code-editor" spellcheck="false">def vaciar_copia(items):
    while items:
        print("Procesando:", items.pop())

original = ["tarea1", "tarea2", "tarea3"]
vaciar_copia(original[:])
print("Original intacta:", original)</textarea>
      </div>

      <p>
        En la línea 6, Python evalúa primero <code>original[:]</code>, creando una segunda lista independiente en memoria
        con los mismos tres strings. La función <code>vaciar_copia</code> recibe la referencia a esa copia y la vacía con
        <code>.pop()</code>, dejando <code>original</code> completamente intacta en la línea 7. Si la lista original
        tuviera pocos cientos o miles de elementos, esta copia rápida en <code>O(n)</code> es un precio mínimo a pagar por la
        tranquilidad de mantener intactos tus datos maestros.
      </p>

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

      <h2>4.3 Bug silencioso de mutación accidental vs. costo de memoria</h2>
      <p>
        Observa qué ocurre cuando una función ordena con <code>.sort()</code> o limpia una lista compartida sin avisar al
        llamador: el orden original se destruye en silencio sin ningún error en consola:
      </p>

      <div class="code-block"><pre><code>def obtener_mayor(puntajes):
    puntajes.sort()          # ¡Muta la lista del llamador!
    return puntajes[-1]

historial = [50, 95, 70]
print("Mayor:", obtener_mayor(historial))
print("Historial cronológico:", historial)  # ¡Quedó alterado: [50, 70, 95]!</code></pre></div>

      <p>
        Hacer copias con <code>[:]</code> protege tus datos, pero implica duplicar la lista en memoria (<code>O(n)</code>). Si la
        lista tiene millones de registros numéricos, copiarla en cada llamada desperdicia RAM y tiempo de CPU. Por eso, en
        Python profesional se prefiere que las funciones de lectura no muten sus entradas (usando <code>sorted(puntajes)</code>
        en vez de <code>puntajes.sort()</code>, o iterando sin <code>.pop()</code>), reservando <code>[:]</code> para
        casos donde realmente quieras aislar una función mutadora.
      </p>

      <div class="code-playground" data-filename="pure_vs_mutating.py">
        <textarea class="code-editor" spellcheck="false">def obtener_mayor_seguro(puntajes):
    """Devuelve el mayor sin alterar el orden de la lista recibida."""
    return sorted(puntajes)[-1]

historial = [50, 95, 70]
print("Mayor:", obtener_mayor_seguro(historial))
print("Historial intacto:", historial)</textarea>
      </div>

      <p>
        <code>sorted(puntajes)</code> crea una copia ordenada temporal dentro de la función y devuelve el último elemento,
        garantizando que <code>historial</code> conserve su orden cronológico original. De este modo evitas efectos
        secundarios sorpresa: quien llama a <code>obtener_mayor_seguro(historial)</code> obtiene el dato máximo sin
        descubrir más adelante que su lista histórica fue reordenada en silencio. En general, siempre que una función no
        tenga como propósito explícito transformar una colección en su lugar, es preferible trabajar sin mutarla.
      </p>

      <div class="callout">
        <div class="callout-title">Reasignar el parámetro dentro de la función NO cambia la variable externa</div>
        <p>
          Si dentro de <code>def f(items):</code> haces <code>items = []</code> (reasignación con <code>=</code>), solo
          despegas el nombre local hacia una lista nueva en memoria; la lista externa no se vacía. En cambio,
          <code>items.clear()</code> o <code>items.pop()</code> sí mutan el objeto compartido por referencia.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>lista[:]</code> no protege listas anidadas (copia superficial)</div>
        <p>
          Si pasas una matriz <code>[[1, 2], [3, 4]][:]</code> a una función y esta modifica <code>matriz[0][0] = 99</code>,
          la matriz original también cambiará porque las sublistas internas siguen compartiéndose por referencia. Usa
          <code>copy.deepcopy()</code> si hay sublistas mutables.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Documenta en el docstring si tu función muta su argumento</div>
        <p>
          En Python, funciones que mutan <em>in-place</em> (como <code>list.sort()</code> o <code>list.append()</code>)
          suelen devolver <code>None</code> a propósito para recordar al programador que modificaron el objeto original en
          lugar de crear una copia nueva. Sigue la misma convención en tus funciones mutadoras.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca iteres sobre una lista y la mutes dentro de la función con <code>for</code></div>
        <p>
          Incluso dentro de una función, el <code>for</code> sufre el mismo desfase de índices al borrar elementos. Usa
          <code>while lista:</code> con <code>.pop()</code> para consumir una cola de trabajo, o devuelve una lista
          filtrada nueva mediante una comprensión cuando quieras conservar los elementos que cumplen cierto criterio.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-11"></div>
    `
  }
];
