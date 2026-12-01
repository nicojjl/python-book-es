window.MOD7_PART1 = [
  {
    id: "m7-leccion-1",
    v: 2,
    title: "Lección 1. Definir una función",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 1: Definir una función</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m6-leccion-2">Bucles <code>while</code></a> y <a href="#m6-proyecto-2">Proyecto Integrador 2</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Definir una función en <code>snake_case</code> con <code>def</code>, <span lang="en">docstring</span> y llamarla con paréntesis.</li>
            <li>Distinguir entre <strong>parámetro</strong> (hueco en la definición) y <strong>argumento</strong> (valor pasado al llamar).</li>
            <li>Explicar el alcance local frente al alcance global y diagnosticar <code>NameError</code> y <code>UnboundLocalError</code>.</li>
            <li>Trazar paso a paso qué ocurre en memoria al invocar la misma función con distintos argumentos.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En el cajero de kiosco del Módulo 6 viste lo cómodo que sería reutilizar un cálculo de descuento o un saludo en
        distintos puntos del programa sin copiar y pegar las mismas cinco líneas cada vez. Si la tasa de impuesto cambia
        mañana y pegaste la fórmula en diez lugares, basta olvidar uno para cobrar mal. En esta lección aprenderás a
        empaquetar tareas con nombre propio mediante <strong>funciones</strong> (<code>def</code>).
      </p>

      <h2>1. Una receta con nombre: definir con <code>def</code> y llamar</h2>
      <p>
        El modelo mental más claro de una función es una <strong>receta con nombre</strong> guardada en un cuaderno.
        Escribir la receta con <code>def nombre_funcion():</code> no cocina nada todavía: Python solo compila el bloque
        indentado y lo guarda en memoria bajo ese nombre. Recién cuando la <strong>llamas</strong> escribiendo sus
        paréntesis —por ejemplo <code>saludar_feria()</code>— Python salta al interior de la receta, ejecuta sus
        instrucciones de arriba abajo y vuelve a la línea siguiente.
      </p>
      <p>
        Justo en la primera línea del cuerpo suele escribirse un <strong><span lang="en">docstring</span></strong> entre triples comillas
        <code>"""..."""</code>. Ese comentario estructurado explica brevemente qué hace la función y permite consultar su
        propósito al instante mediante la función integrada <code>help()</code> o el atributo <code>__doc__</code>.
        Separar el trabajo en funciones cortas cumple el principio de no repetir código: cuando necesitas corregir un
        mensaje o una fórmula, editas una única definición y todo el programa se actualiza de inmediato.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-1-a">Si borras la línea <code>saludar_feria()</code> del siguiente código y dejas solo el bloque <code>def</code>, ¿aparecerá el saludo en pantalla?</label>
          <textarea id="pred-m7-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> No aparecería ningún saludo. <code>def</code> únicamente registra la función en memoria; solo la llamada con paréntesis ejecuta su cuerpo.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="greeter.py">
        <textarea class="code-editor" spellcheck="false">def saludar_feria():
    """Muestra un saludo de bienvenida para la feria del barrio."""
    print("¡Bienvenido a la feria libre de Valparaíso!")

saludar_feria()
print("Documentación:", saludar_feria.__doc__)</textarea>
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

      <h2>2. Parámetros (huecos) frente a argumentos (valores)</h2>
      <p>
        Una receta fija sirve poco si siempre cocina lo mismo. Para que una función se adapte a cada situación, le
        agregamos <strong>parámetros</strong> dentro de los paréntesis de <code>def</code>: son los huecos con nombre que
        esperan recibir datos. Cuando llamas a la función, entregas <strong>argumentos</strong>: los valores concretos que
        llenan esos huecos en esa ejecución puntual.
      </p>
      <p>
        Cada llamada crea su propio espacio temporal en la pila de llamadas (<em>call stack</em>). Así puedes llamar a
        <code>saludar_cliente("camila", "temuco")</code> y enseguida a <code>saludar_cliente("mateo", "córdoba")</code>
        sin que la segunda llamada pise ni altere las variables de la primera. Cuando termina la ejecución de la función,
        Python libera ese marco temporal y regresa a la línea siguiente del programa principal.
      </p>

      <div class="code-playground" data-filename="parametros_multiples.py">
        <textarea class="code-editor" spellcheck="false">def saludar_cliente(nombre, ciudad):
    """Imprime un saludo personalizado con nombre y ciudad."""
    mensaje = f"Hola, {nombre.title()} desde {ciudad.title()}."
    print(mensaje)

saludar_cliente("camila", "temuco")
saludar_cliente("mateo", "córdoba")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega una tercera llamada con tu propio nombre y ciudad. Luego intenta llamar a <code>saludar_cliente("ana")</code>
          olvidando el segundo argumento y observa el mensaje exacto de <code>TypeError</code> que muestra Python.
        </p>
      </div>

      <div class="interactive-widget" id="m7-param-viz">
        <div class="widget-title">Visualizador: el argumento viaja hacia el parámetro</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m7-pv-arg" value="ana" aria-label="Argumento" />
          <button type="button" class="code-btn btn-viz-copy" id="m7-pv-run">Pasar argumento →</button>
        </div>
        <div class="mem-grid" id="m7-pv-grid"></div>
      </div>

      <h2>3. Alcance local frente a alcance global</h2>
      <p>
        Toda variable creada dentro de una función —incluidos sus parámetros— tiene <strong>alcance local</strong>: nace
        al iniciar la llamada y desaparece por completo cuando la función termina. Desde adentro puedes <em>leer</em> una
        variable global definida fuera de la función, pero desde afuera nunca puedes leer una variable local. Además, si
        intentas reasignar una variable global dentro de una función con <code>+=</code> sin recibirla como parámetro,
        Python detiene el programa con <code>UnboundLocalError</code>.
      </p>
      <p>
        Esta separación entre alcance local y global es una ventaja enorme al depurar programas medianos: si dos funciones
        distintas usan una variable auxiliar llamada <code>subtotal</code>, nunca chocan entre sí porque cada una vive en
        su propio marco aislado. Para depurar una función, acostúmbrate a trazar en papel qué argumentos entran, qué valor
        toma cada variable local línea a línea y qué ocurre al salir del marco.
      </p>

      <div class="code-playground" data-filename="scope_demo.py">
        <textarea class="code-editor" spellcheck="false">moneda = "CLP"

def mostrar_precio(monto):
    etiqueta = f"Precio: {monto} {moneda}"
    print(etiqueta)

mostrar_precio(2500)
print("Moneda global:", moneda)</textarea>
      </div>

      <div class="code-playground" data-filename="error_scope_local.py" data-expected-error="NameError">
        <textarea class="code-editor" spellcheck="false">def preparar_clave():
    secreto = 42
    print("Dentro:", secreto)

preparar_clave()
print(secreto)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: leer una variable local fuera de la función</div>
        <p>
          Intentar imprimir <code>secreto</code> fuera de <code>preparar_clave()</code> produce en Python 3.12:
        </p>
        <pre><code>NameError: name 'secreto' is not defined</code></pre>
        <p>
          La variable <code>secreto</code> dejó de existir en cuanto terminó la función. Si necesitas usar ese resultado
          afuera, deberás devolverlo con <code>return</code> (lo verás en la Lección 3).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: modificar una variable global con <code>+=</code> dentro de <code>def</code></div>
        <p>
          Si defines <code>total = 10</code> afuera y escribes <code>total += 1</code> dentro de una función sin pasarla
          como parámetro, Python 3.12 lanza:
        </p>
        <pre><code>UnboundLocalError: cannot access local variable 'total' where it is not associated with a value</code></pre>
        <p>
          También recuerda que si olvidas un argumento obligatorio al llamar, verás
          <code>TypeError: saludar() missing 1 required positional argument: 'nombre'</code>. Pasa siempre los datos
          necesarios como parámetros y evita depender de variables globales mutables.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En <code>def cobrar(monto):</code> y la llamada <code>cobrar(1500)</code>, ¿qué es <code>1500</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: monto es el parámetro en la definición; 1500 es el valor concreto enviado en la llamada.">
            <input type="radio" name="q-m7-1-1" value="a" /> El parámetro
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El argumento es el valor real que pasas al invocar la función.">
            <input type="radio" name="q-m7-1-1" value="b" /> El argumento
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el docstring es el texto documental entre triples comillas al inicio de la función.">
            <input type="radio" name="q-m7-1-1" value="c" /> El <span lang="en">docstring</span>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M6) Si lees una cantidad con <code>input()</code> antes de pasarla a una función que multiplica precios, ¿qué conversión necesitas?</p>
          <label class="quiz-option" data-feedback="Incorrecto: .strip() devuelve str; multiplicar una cadena por un entero la repite como texto.">
            <input type="radio" name="q-m7-1-2" value="a" /> Solo <code>.strip()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: str() mantiene el valor como texto.">
            <input type="radio" name="q-m7-1-2" value="b" /> <code>str()</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! int() o float() convierte el texto de input() en un número operable.">
            <input type="radio" name="q-m7-1-2" value="c" /> <code>int()</code> o <code>float()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Defines <code>def f(): x = 5</code>, llamas a <code>f()</code> y luego ejecutas <code>print(x)</code> afuera. ¿Qué ocurre?</p>
          <label class="quiz-option" data-feedback="¡Correcto! x es una variable local de f() y deja de existir al terminar la llamada.">
            <input type="radio" name="q-m7-1-3" value="a" /> Lanza <code>NameError</code> porque <code>x</code> es local
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: las variables locales no sobreviven fuera de la función.">
            <input type="radio" name="q-m7-1-3" value="b" /> Imprime <code>5</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python no imprime None por una variable inexistente; lanza NameError.">
            <input type="radio" name="q-m7-1-3" value="c" /> Imprime <code>None</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>def</code> registra una receta en memoria; solo llamarla con paréntesis <code>()</code> ejecuta su cuerpo.</li>
          <li>El parámetro es la variable en la firma; el argumento es el valor real entregado en cada llamada.</li>
          <li>Usa docstrings <code>"""..."""</code> para documentar el propósito de cada función.</li>
          <li>Las variables creadas dentro de una función son locales y desaparecen al terminar la llamada.</li>
          <li>Evita mutar variables globales con <code>+=</code> dentro de <code>def</code> para no disparar <code>UnboundLocalError</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-2">Lección 2: Pasar argumentos</a> verás cómo combinar
          argumentos posicionales, con nombre y valores por defecto sin caer en la trampa de los defaults mutables.
        </p>
      </section>
`
  },
  {
    id: "m7-leccion-2",
    v: 2,
    title: "Lección 2. Pasar argumentos",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 2: Pasar argumentos</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-1">Definir una función</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Pasar argumentos posicionales respetando el orden de la firma y evitar intercambios silenciosos.</li>
            <li>Usar argumentos con nombre (<em>keyword arguments</em>) para mejorar la claridad de la llamada.</li>
            <li>Definir valores por defecto seguros en parámetros opcionales colocándolos al final de la firma.</li>
            <li>Reconocer y corregir la trampa del valor por defecto mutable (<code>lista=[]</code> frente a <code>lista=None</code>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina una función que calcula pasajes de colectivo o emite etiquetas de envío con origen, destino y tipo de
        tarifa. Si al llamarla inviertes dos textos por descuido, Python no se queja: simplemente imprime un boleto al
        revés. En esta lección aprenderás a controlar con precisión cómo viajan los argumentos desde la llamada hacia los
        parámetros y cómo ofrecer valores por defecto sin trampas ocultas.
      </p>

      <h2>1. Argumentos posicionales frente a argumentos con nombre</h2>
      <p>
        Cuando llamas a una función usando <strong>argumentos posicionales</strong>, Python empareja cada valor según su
        posición exacta de izquierda a derecha: el primer argumento llena el primer parámetro, el segundo llena el segundo,
        y así sucesivamente. Es compacto, pero si inviertes el orden obtendrás resultados absurdos sin ningún mensaje de
        error porque ambos valores tienen el mismo tipo de dato.
      </p>
      <p>
        Con <strong>argumentos con nombre</strong> (<em>keyword arguments</em>) escribes explícitamente
        <code>parametro=valor</code> en la llamada. Así el orden deja de importar y cualquier persona que lea el código
        entiende al instante qué representa cada dato. Si mezclas ambos estilos en una misma llamada, los posicionales
        siempre deben aparecer antes que los argumentos con nombre.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-2-a">¿Qué pasará en la segunda llamada de <code>describir_ruta</code> donde los argumentos vienen en orden invertido pero con nombre?</label>
          <textarea id="pred-m7-2-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Al indicar <code>destino=</code> y <code>origen=</code>, Python asigna cada texto a su parámetro exacto sin importar el orden en la llamada.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="mascotas_posicional.py">
        <textarea class="code-editor" spellcheck="false">def describir_ruta(origen, destino):
    """Muestra el recorrido de un bus interurbano."""
    print(f"Bus desde {origen.title()} hacia {destino.title()}.")

describir_ruta("valparaíso", "santiago")
describir_ruta(destino="concepción", origen="talca")</textarea>
      </div>

      <h2>2. Valores por defecto para parámetros opcionales</h2>
      <p>
        Muchas veces un parámetro toma casi siempre el mismo valor —por ejemplo, una tarifa normal o un país por defecto—
        y solo cambia en casos puntuales. Puedes asignar un <strong>valor por defecto</strong> directamente en la firma:
        <code>def emitir_pasaje(destino, tarifa="general"):</code>. Si quien llama omite <code>tarifa</code>, Python usa
        <code>"general"</code>; si la especifica, reemplaza el valor por defecto.
      </p>
      <p>
        Regla de sintaxis importante: todo parámetro con valor por defecto debe ir <strong>después</strong> de los
        parámetros obligatorios. Si colocas un parámetro opcional antes de uno obligatorio, Python detiene el programa con
        <code>SyntaxError</code> antes siquiera de ejecutar la primera línea. Diseñar buenos valores por defecto permite
        mantener llamadas breves para el caso habitual sin perder flexibilidad para los casos especiales.
      </p>

      <div class="code-playground" data-filename="default_calls.py">
        <textarea class="code-editor" spellcheck="false">def emitir_pasaje(destino, tarifa="general"):
    """Muestra el destino y la tarifa aplicada."""
    print(f"Destino: {destino.title()} | Tarifa: {tarifa}")

emitir_pasaje("viña del mar")
emitir_pasaje("la serena", "estudiante")
emitir_pasaje(tarifa="adulto mayor", destino="arica")</textarea>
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

      <h2>3. La trampa clásica: valores por defecto mutables (<code>lista=[]</code>)</h2>
      <p>
        En Python, los valores por defecto se evalúan <strong>una sola vez</strong> cuando se ejecuta el <code>def</code>,
        no cada vez que llamas a la función. Si pones una lista vacía <code>lista=[]</code> o un diccionario
        <code>datos={}</code> como valor por defecto y lo modificas con <code>.append()</code>, todas las llamadas
        futuras compartirán exactamente la misma lista acumulada en memoria.
      </p>
      <p>
        El patrón seguro y estándar en Python es usar <code>None</code> como valor por defecto y crear una lista nueva
        dentro del cuerpo cuando el parámetro sea <code>None</code>. Así cada llamada que omita el argumento recibe una
        lista limpia e independiente, evitando que los datos de un cliente se mezclen con los del siguiente.
      </p>

      <div class="code-playground" data-filename="default_mutable_trampa.py">
        <textarea class="code-editor" spellcheck="false">def agregar_pedido_seguro(item, carrito=None):
    if carrito is None:
        carrito = []
    carrito.append(item)
    return carrito

print("Cliente 1:", agregar_pedido_seguro("empanada"))
print("Cliente 2:", agregar_pedido_seguro("jugo"))</textarea>
      </div>

      <p>
        Cuando diseñas una función que recibirá tres o más datos, vale la pena detenerse unos segundos a pensar en cómo
        la leerá otra persona seis meses después. Si ves una llamada como <code>emitir_pasaje("arica", "adulto mayor")</code>
        sin nombres de parámetro, tienes que recordar la firma de memoria para confirmar qué significa el segundo valor.
        Al escribir argumentos con nombre para los parámetros opcionales, el código se vuelve autodocumentado y resistente
        a reordenamientos futuros. También es una buena costumbre comprobar las llamadas borde —como pasar solo el
        argumento obligatorio o pasar todos explícitamente— antes de dar la función por terminada.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>carrito=None</code> por <code>carrito=[]</code> y borra el <code>if carrito is None:</code> para ver
          con tus propios ojos cómo el carrito del Cliente 2 hereda la empanada del Cliente 1. Luego vuelve a dejar la
          versión segura con <code>None</code>.
        </p>
      </div>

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

      <div class="code-playground" data-filename="error_argumento_faltante.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">def saludar(nombre):
    print(f"Hola, {nombre}")

saludar()</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar un argumento obligatorio o escribir mal su nombre</div>
        <p>
          Si omites un parámetro sin valor por defecto, Python 3.12 detiene la ejecución con:
        </p>
        <pre><code>TypeError: saludar() missing 1 required positional argument: 'nombre'</code></pre>
        <p>
          Y si pasas un argumento con un nombre que no existe en la firma (por ejemplo <code>f(b=1)</code> cuando el
          parámetro se llama <code>a</code>), obtendrás:
        </p>
        <pre><code>TypeError: f() got an unexpected keyword argument 'b'</code></pre>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>[]</code> o <code>{}</code> como valor por defecto</div>
        <p>
          Escribir <code>def registrar(x, historial=[]):</code> no crea una lista nueva por llamada: reutiliza siempre la
          misma instancia creada al definir la función. Usa siempre <code>historial=None</code> seguido de
          <code>if historial is None: historial = []</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. Dada <code>def calcular_envio(ciudad, peso=1):</code>, ¿cuál llamada produce <code>TypeError</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: peso tiene valor por defecto 1, así que pasar solo ciudad es válido.">
            <input type="radio" name="q-m7-2-1" value="a" /> <code>calcular_envio("lima")</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: con argumentos con nombre el orden puede invertirse libremente.">
            <input type="radio" name="q-m7-2-1" value="b" /> <code>calcular_envio(peso=3, ciudad="quito")</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! ciudad es obligatorio y no tiene valor por defecto; omitirlo lanza TypeError.">
            <input type="radio" name="q-m7-2-1" value="c" /> <code>calcular_envio(peso=2)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M6) Dentro de un bucle <code>while</code>, ¿qué sentencia omite solo la iteración actual y regresa a evaluar la condición?</p>
          <label class="quiz-option" data-feedback="Incorrecto: break abandona el bucle por completo.">
            <input type="radio" name="q-m7-2-2" value="a" /> <code>break</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! continue salta el resto de la vuelta actual y vuelve arriba.">
            <input type="radio" name="q-m7-2-2" value="b" /> <code>continue</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: return sale de la función entera, no solo de una iteración.">
            <input type="radio" name="q-m7-2-2" value="c" /> <code>return</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Cuál es la forma segura de definir un parámetro opcional que acumula elementos en una lista?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Usar None y crear [] dentro del cuerpo asegura una lista fresca en cada llamada.">
            <input type="radio" name="q-m7-2-3" value="a" /> <code>def agregar(x, lista=None):</code> y crear <code>[]</code> si es <code>None</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: lista=[] se crea una sola vez y comparte datos entre llamadas distintas.">
            <input type="radio" name="q-m7-2-3" value="b" /> <code>def agregar(x, lista=[]):</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el valor por defecto debe ir después de los parámetros obligatorios y no ser mutable.">
            <input type="radio" name="q-m7-2-3" value="c" /> <code>def agregar(lista=[], x=0):</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-3"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-4"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-5"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Los argumentos posicionales dependen del orden exacto; los argumentos con nombre (<code>clave=valor</code>) no.</li>
          <li>Los parámetros con valor por defecto van siempre después de los obligatorios.</li>
          <li>Omitir un argumento obligatorio o equivocar el nombre de un keyword argument lanza <code>TypeError</code>.</li>
          <li>Los valores por defecto se evalúan una sola vez al definir la función, no en cada llamada.</li>
          <li>Nunca uses <code>[]</code> ni <code>{}</code> como valor por defecto; usa <code>None</code> e inicializa adentro.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-3">Lección 3: Valores de retorno</a> descubrirás por qué
          <code>return</code> convierte a tus funciones en bloques componibles y por qué olvidar <code>return</code> devuelve <code>None</code>.
        </p>
      </section>
`
  },
  {
    id: "m7-leccion-3",
    v: 2,
    title: "Lección 3. Valores de retorno",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 3: Valores de retorno</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-2">Pasar argumentos</a> y <a href="#m5-leccion-1">Diccionarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar la diferencia entre mostrar un dato con <code>print()</code> y entregarlo al llamador con <code>return</code>.</li>
            <li>Diagnosticar por qué una función sin <code>return</code> entrega <code>None</code> y rompe operaciones posteriores.</li>
            <li>Devolver estructuras ricas (diccionarios y tuplas) y desempaquetar múltiples valores devueltos.</li>
            <li>Usar salidas tempranas (<em>early return</em>) para simplificar validaciones y conectar funciones con bucles <code>while</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Piensa en una calculadora de bolsillo: si calculas el descuento de una compra y el resultado solo se pinta en un
        cartel en la pared, no puedes volver a usarlo para sumarle el envío ni guardarlo en una boleta. Hasta ahora tus
        funciones imprimían directo en pantalla; en esta lección aprenderás a devolver valores con <code>return</code> para
        que el resto del programa pueda almacenarlos, combinarlos y probarlos.
      </p>

      <h2>1. <code>print()</code> muestra; <code>return</code> entrega un valor</h2>
      <p>
        La distinción entre <code>print()</code> y <code>return</code> es una de las ideas más importantes de toda la
        programación. <code>print()</code> envía texto a la pantalla para que una persona lo lea, pero no entrega nada al
        código que llamó a la función: toda función que termina sin ejecutar un <code>return</code> devuelve
        automáticamente <code>None</code>.
      </p>
      <p>
        En cambio, <code>return valor</code> detiene inmediatamente la función y le devuelve ese objeto al punto exacto
        donde fue llamada. Así puedes guardar el resultado en una variable, pasarlo como argumento a otra función o
        compararlo dentro de un <code>if</code>. Gracias a <code>return</code>, tus funciones se convierten en piezas
        reutilizables y verificables automáticamente con muchos casos de prueba distintos.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-3-a">En el siguiente bloque, ¿qué valor queda guardado en la variable <code>r1</code> frente a la variable <code>r2</code>?</label>
          <textarea id="pred-m7-3-a" class="predict-input" rows="2" placeholder="Escribe qué contiene r1 y qué contiene r2..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>r1</code> recibe <code>None</code> porque <code>doble_impreso</code> solo imprimió y no devolvió nada; <code>r2</code> recibe el entero <code>20</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="return_vs_print.py">
        <textarea class="code-editor" spellcheck="false">def doble_impreso(n):
    print("Impreso dentro:", n * 2)

def doble_devuelto(n):
    return n * 2

r1 = doble_impreso(10)
r2 = doble_devuelto(10)
print("Valor guardado en r1:", r1)
print("Valor guardado en r2:", r2)
print("Puedo seguir operando r2 + 5 =", r2 + 5)</textarea>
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

      <h2>2. Devolver diccionarios y múltiples valores</h2>
      <p>
        <code>return</code> no se limita a números o textos: puede devolver listas, diccionarios o tuplas con varios datos
        empaquetados a la vez. Cuando construyes un perfil de cliente o el resumen de una boleta, devolver un diccionario
        permite acceder a cada campo por su clave (<code>boleta["total"]</code>) de manera clara y ordenada, y agregar
        campos opcionales solo cuando el llamador entregue información adicional.
      </p>
      <p>
        También puedes devolver dos o más valores separados por comas —por ejemplo <code>return minimo, maximo</code>— y
        Python los empaqueta automáticamente en una tupla que el llamador puede desempaquetar en una sola línea. Este
        patrón mantiene cada función enfocada en producir datos limpios, dejando al programa principal la decisión de
        cómo mostrarlos o guardarlos.
      </p>

      <div class="code-playground" data-filename="persona_dict.py">
        <textarea class="code-editor" spellcheck="false">def construir_boleta(cliente, subtotal, descuento=0):
    """Devuelve un diccionario con el resumen de compra."""
    total = subtotal - descuento
    return {
        "cliente": cliente.title(),
        "subtotal": subtotal,
        "total": total
    }

boleta = construir_boleta("sofía paredes", 8500, 850)
print(boleta)
print("Total a pagar:", boleta["total"])</textarea>
      </div>

      <p>
        Otro beneficio decisivo de usar valores de retorno aparece cuando encadenas varias funciones pequeñas para
        construir un flujo completo. Por ejemplo, una primera función limpia el nombre del cliente, una segunda calcula
        el descuento según el monto y una tercera arma el diccionario final de la boleta. Como cada pieza recibe datos
        por parámetro y devuelve un resultado limpio en lugar de imprimirlo directo, puedes combinarlas en cualquier
        orden, reutilizarlas en otros archivos y probar cada una de manera aislada con casos típicos, casos borde y
        entradas vacías.
      </p>
      <p>
        Cuando depures una función que devuelve un resultado inesperado, revisa siempre todas sus ramas condicionales:
        si un bloque <code>if</code> devuelve un número pero olvidaste el <code>return</code> en el bloque
        <code>else</code>, Python entregará <code>None</code> únicamente cuando caiga en esa rama secundaria, provocando
        un error difícil de detectar si no probaste ambos caminos.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Llama a <code>construir_boleta("mateo", 4000)</code> sin el tercer argumento y comprueba cómo el valor por
          defecto <code>descuento=0</code> deja intacto el total en el diccionario devuelto.
        </p>
      </div>

      <h2>3. Salida temprana (<em>early return</em>) y funciones dentro de <code>while</code></h2>
      <p>
        Como <code>return</code> termina la función al instante, puedes validar casos borde arriba del cuerpo y salir
        temprano sin anidar múltiples <code>else</code>. Además, las funciones que devuelven valores encajan de maravilla
        dentro de bucles interactivos <code>while</code>: el bucle se encarga de pedir datos al usuario con <code>input()</code>
        y la función se mantiene pura, dedicada únicamente al cálculo o formato.
      </p>
      <p>
        Separar la lógica de cálculo de la entrada por teclado hace que tu código sea mucho más fácil de probar: puedes
        verificar <code>formatear_ubicacion</code> con diez combinaciones de ciudades y países en un segundo sin tener
        que teclearlas a mano cada vez.
      </p>

      <div class="code-playground" data-filename="while_function.py" data-inputs="valparaíso|chile|no">
        <textarea class="code-editor" spellcheck="false">def formatear_ubicacion(ciudad, pais):
    """Devuelve 'Ciudad, País' con mayúsculas iniciales."""
    if not ciudad or not pais:
        return "Ubicación incompleta"
    return f"{ciudad.strip().title()}, {pais.strip().title()}"

while True:
    c = input("Ciudad: ")
    p = input("País: ")
    print("Registrado:", formatear_ubicacion(c, p))
    if input("¿Otra ubicación? (si/no): ").strip().lower() == "no":
        break</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>return</code> y operar con <code>None</code></div>
        <p>
          Si olvidas escribir <code>return</code> en una función de cálculo y luego haces <code>resultado + 500</code>,
          Python 3.12 detiene el programa con:
        </p>
        <pre><code>TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'</code></pre>
        <p>
          Cada vez que veas <code>NoneType</code> en un error aritmético, revisa la función que produjo esa variable: casi
          siempre usó <code>print()</code> en lugar de <code>return</code> o le faltó un <code>return</code> en una rama <code>if</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: código inalcanzable después de <code>return</code></div>
        <p>
          Cualquier línea escrita dentro de la misma rama <em>después</em> de <code>return</code> nunca se ejecuta porque
          la función ya salió y devolvió el control al llamador. Coloca siempre el <code>return</code> al final de la
          rama correspondiente.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué devuelve una función en Python si llega al final de su cuerpo sin ejecutar ningún <code>return</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python no inventa 0 como valor de retorno por defecto.">
            <input type="radio" name="q-m7-3-1" value="a" /> <code>0</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Toda función sin return devuelve implícitamente None.">
            <input type="radio" name="q-m7-3-1" value="b" /> <code>None</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: omitir return es completamente válido en Python y no lanza SyntaxError.">
            <input type="radio" name="q-m7-3-1" value="c" /> Lanza <code>SyntaxError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M6) Al leer un comando de salida con <code>input()</code> dentro de un <code>while</code>, ¿qué encadenamiento evita fallos por mayúsculas o espacios?</p>
          <label class="quiz-option" data-feedback="¡Correcto! .strip().lower() elimina espacios en los bordes y normaliza a minúsculas.">
            <input type="radio" name="q-m7-3-2" value="a" /> <code>.strip().lower()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .title() deja la primera letra en mayúscula y no quita espacios externos.">
            <input type="radio" name="q-m7-3-2" value="b" /> <code>.title()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: int() fallaría con ValueError al recibir texto como 'no' o 'fin'.">
            <input type="radio" name="q-m7-3-2" value="c" /> <code>int()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Quieres escribir una función <code>aplicar_iva(monto)</code> cuyo resultado se sumará después al costo de envío. ¿Qué debe hacer al final?</p>
          <label class="quiz-option" data-feedback="Incorrecto: print() solo muestra en pantalla y devuelve None, impidiendo sumar el envío.">
            <input type="radio" name="q-m7-3-3" value="a" /> <code>print(monto * 1.19)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: break solo funciona dentro de bucles for o while.">
            <input type="radio" name="q-m7-3-3" value="b" /> <code>break monto * 1.19</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! return entrega el número calculado para seguir operando con él.">
            <input type="radio" name="q-m7-3-3" value="c" /> <code>return monto * 1.19</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-6"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-7"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-8"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>print()</code> muestra texto para humanos; <code>return</code> entrega un objeto real al código que llamó.</li>
          <li>Una función que termina sin ejecutar <code>return</code> devuelve automáticamente <code>None</code>.</li>
          <li>Puedes devolver números, textos, listas, diccionarios o varios valores empaquetados en una tupla.</li>
          <li>El <em>early return</em> permite resolver casos borde arriba de la función y mantener el código plano.</li>
          <li>Separa la lógica de cálculo (función con <code>return</code>) de la interacción por teclado (<code>input()</code>/<code>print()</code>).</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-4">Lección 4: Pasar una lista a una función</a> verás qué
          ocurre cuando una función modifica una lista recibida como argumento y cómo proteger el original con una copia.
        </p>
      </section>
`
  },
  {
    id: "m7-leccion-4",
    v: 2,
    title: "Lección 4. Pasar una lista a una función",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 4: Pasar una lista a una función</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-3">Valores de retorno</a> y <a href="#m5-leccion-4">Referencias y copias</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Pasar listas a funciones para procesar colecciones de pedidos, puntajes o nombres sin repetir código.</li>
            <li>Explicar por qué mutar una lista dentro de una función afecta directamente a la lista original del llamador.</li>
            <li>Proteger la lista original enviando una copia con <code>lista[:]</code> o <code>lista.copy()</code>.</li>
            <li>Distinguir entre una función mutadora (efecto secundario) y una función pura que devuelve una lista nueva.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En el Módulo 5 aprendiste que dos variables pueden apuntar exactamente a la misma lista en memoria. Al pasar una
        lista como argumento a una función ocurre lo mismo: el parámetro recibe una referencia al objeto original, no una
        fotocopia. Si la función vacía esa lista con <code>.pop()</code>, la lista original de tu programa también queda
        vacía. En esta lección aprenderás cuándo aprovechar ese comportamiento y cuándo proteger tus datos.
      </p>

      <h2>1. Modificar una lista compartida dentro de una función</h2>
      <p>
        Cuando pasas una lista a una función que usa <code>while lista:</code> y <code>.pop()</code> para mover tareas de
        una cola de pendientes a una lista de completados, la modificación es permanente y visible desde afuera apenas
        termina la llamada. Esto resulta eficiente porque evita duplicar datos grandes cuando realmente quieres consumir la
        cola original y actualizar su estado en el programa principal.
      </p>
      <p>
        Fíjate en la diferencia respecto a los números o cadenas inmutables: si recibes un entero y lo reasignas adentro,
        la variable original afuera no cambia; pero si recibes una lista mutable y llamas a métodos como <code>.pop()</code>,
        <code>.append()</code> o <code>.remove()</code>, estás editando el mismo objeto compartido en memoria.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-4-a">Después de llamar a <code>despachar_pedidos(cola, listos)</code>, ¿cuántos elementos quedarán dentro de <code>cola</code>?</label>
          <textarea id="pred-m7-4-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Quedarán <code>0</code> elementos (<code>[]</code>) porque el parámetro apunta a la misma lista <code>cola</code> y <code>.pop()</code> la vació por completo.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="printing_models.py">
        <textarea class="code-editor" spellcheck="false">def despachar_pedidos(pendientes, despachados):
    """Mueve cada pedido pendiente a la lista de despachados."""
    while pendientes:
        actual = pendientes.pop()
        print(f"Despachando: {actual}")
        despachados.append(actual)

cola = ["marraqueta", "empanada", "kuchen"]
listos = []
despachar_pedidos(cola, listos)
print("Cola original tras llamar:", cola)
print("Despachados:", listos)</textarea>
      </div>

      <h2>2. Proteger el original enviando una copia (<code>lista[:]</code>)</h2>
      <p>
        ¿Y si necesitas conservar intacto el historial de pedidos originales para imprimir un reporte de cierre o para
        volver a procesarlo con otra regla? Basta con pasar una copia superficial usando <em><span lang="en">slicing</span></em>
        (<code>cola[:]</code>) o <code>cola.copy()</code> en la llamada. La función vacía su copia temporal mientras la
        lista original permanece intacta en memoria, lista para el resto del programa.
      </p>
      <p>
        Recuerda que esta protección mediante copia superficial funciona a la perfección para listas de textos o números.
        Si alguna vez trabajas con listas que contienen diccionarios o listas anidadas, ya sabes desde el Módulo 5 que
        debes recurrir a una copia profunda para evitar referencias compartidas internas.
      </p>

      <div class="code-playground" data-filename="proteger_lista.py">
        <textarea class="code-editor" spellcheck="false">def despachar_pedidos(pendientes, despachados):
    while pendientes:
        despachados.append(pendientes.pop())

cola = ["marraqueta", "empanada", "kuchen"]
listos = []
despachar_pedidos(cola[:], listos)
print("Cola original intacta:", cola)
print("Despachados:", listos)</textarea>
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

      <h2>3. Funciones puras frente a funciones mutadoras</h2>
      <p>
        Una <strong>función pura</strong> nunca altera los argumentos que recibe: crea una lista nueva en su interior,
        transforma los datos y la devuelve con <code>return</code>. Una <strong>función mutadora</strong> modifica la
        lista recibida <em>in-place</em> y suele devolver <code>None</code> (igual que <code>lista.sort()</code>). En
        proyectos reales, preferir funciones puras hace el código más predecible y fácil de probar porque cada llamada
        depende solo de sus entradas y no deja efectos colaterales escondidos.
      </p>
      <p>
        Una buena regla práctica al nombrar tus funciones es reflejar su intención: si modifica la lista recibida, usa un
        verbo de acción claro (<code>vaciar_cola</code>, <code>ordenar_en_sitio</code>); si devuelve una lista nueva sin
        tocar el original, nómbrala según el resultado (<code>aplicar_iva</code>, <code>filtrar_aprobados</code>).
      </p>

      <div class="code-playground" data-filename="pure_vs_mutating.py">
        <textarea class="code-editor" spellcheck="false">def aplicar_iva_puro(precios):
    """Devuelve una lista nueva con 19% de IVA sin tocar la original."""
    con_iva = []
    for p in precios:
        con_iva.append(round(p * 1.19))
    return con_iva

base = [1000, 2000, 3000]
finales = aplicar_iva_puro(base)
print("Base intacta:", base)
print("Con IVA:", finales)</textarea>
      </div>

      <p>
        Elegir entre modificar una lista existente o devolver una copia nueva depende siempre del contrato que quieras
        ofrecer a quien llame tu función. Si estás escribiendo un despachador de turnos cuya única misión es vaciar una
        cola compartida, mutar la lista en su sitio ahorra memoria y deja claro el nuevo estado. En cambio, si estás
        calculando precios con impuesto, filtrando notas aprobadas o normalizando nombres para un reporte, devolver una
        lista nueva sin tocar la original evita sorpresas desagradables en el resto del programa.
      </p>
      <p>
        Cuando te encuentres con una función escrita por otra persona y tengas dudas sobre si alterará tu lista, una
        estrategia defensiva rápida consiste en pasar una copia en la llamada o revisar su <span lang="en">docstring</span> antes de invocarla.
        Acostumbrarte a documentar explícitamente si una función muta sus argumentos te evitará bugs sutiles en proyectos
        colaborativos.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el porcentaje en <code>aplicar_iva_puro</code> por un segundo parámetro con valor por defecto
          <code>tasa=0.19</code> y prueba llamarla con dos tasas distintas sobre la misma lista <code>base</code>,
          verificando que <code>base</code> nunca cambia.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: creer que pasar una lista hace una copia automática</div>
        <p>
          En Python pasar <code>f(mi_lista)</code> entrega una referencia al mismo objeto en memoria. Si dentro de
          <code>f</code> haces <code>.append()</code>, <code>.pop()</code> o <code>.sort()</code>, la variable
          <code>mi_lista</code> afuera queda modificada. Usa <code>mi_lista[:]</code> o devuelve una lista nueva si
          quieres preservar el original.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: hacer <code>return lista.sort()</code> o <code>return lista.append(x)</code></div>
        <p>
          Tanto <code>.sort()</code> como <code>.append()</code> modifican la lista en su sitio y devuelven
          <code>None</code>. Si escribes <code>return precios.sort()</code>, tu función devolverá <code>None</code> en
          lugar de la lista ordenada. Si quieres devolver una lista nueva ordenada sin mutar la original, usa
          <code>return sorted(precios)</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Si llamas a <code>vaciar(cola[:])</code> donde <code>vaciar</code> usa <code>.pop()</code>, ¿cómo queda <code>cola</code> al terminar?</p>
          <label class="quiz-option" data-feedback="Incorrecto: cola[:] envió una copia independiente, así que .pop() no toca el original.">
            <input type="radio" name="q-m7-4-1" value="a" /> Vacía (<code>[]</code>)
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El slicing [:] crea una copia superficial y protege la lista original.">
            <input type="radio" name="q-m7-4-1" value="b" /> Intacta con todos sus elementos originales
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el slicing [:] es sintaxis válida sobre cualquier lista.">
            <input type="radio" name="q-m7-4-1" value="c" /> Lanza <code>TypeError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M6) ¿Cuál es la forma segura de vaciar una lista de elementos pendientes uno por uno en un bucle?</p>
          <label class="quiz-option" data-feedback="Incorrecto: borrar con .pop() mientras recorres directamente con for salta elementos.">
            <input type="radio" name="q-m7-4-2" value="a" /> <code>for x in pendientes: pendientes.pop()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: leer pendientes[0] sin sacar elementos produce un bucle infinito.">
            <input type="radio" name="q-m7-4-2" value="b" /> <code>while pendientes: print(pendientes[0])</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! while pendientes: con .pop() reduce la lista hasta vaciarla sin desfasar índices.">
            <input type="radio" name="q-m7-4-2" value="c" /> <code>while pendientes: actual = pendientes.pop()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Qué devuelve una función que ejecuta <code>return datos.append(99)</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! .append() muta la lista in-place y siempre devuelve None.">
            <input type="radio" name="q-m7-4-3" value="a" /> <code>None</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .append() no devuelve la lista modificada.">
            <input type="radio" name="q-m7-4-3" value="b" /> La lista con <code>99</code> al final
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: .append() no devuelve el elemento agregado.">
            <input type="radio" name="q-m7-4-3" value="c" /> El entero <code>99</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-9"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-10"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-11"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Al pasar una lista a una función, el parámetro apunta al mismo objeto en memoria que el original.</li>
          <li>Mutar la lista con <code>.pop()</code> o <code>.append()</code> dentro de <code>def</code> modifica la lista del llamador.</li>
          <li>Pasa <code>lista[:]</code> o <code>lista.copy()</code> cuando necesites conservar el original intacto.</li>
          <li>Las funciones puras crean y devuelven una lista nueva con <code>return</code> sin efectos secundarios.</li>
          <li>Nunca escribas <code>return lista.sort()</code> ni <code>return lista.append(x)</code> porque ambos devuelven <code>None</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-5">Lección 5: Número arbitrario de argumentos (<code>*args</code> / <code>**kwargs</code>)</a>
          aprenderás a crear funciones flexibles capaces de aceptar cualquier cantidad de datos.
        </p>
      </section>
`
  }
];
