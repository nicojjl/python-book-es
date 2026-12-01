window.MOD12_DATA = [
  {
    id: "m12-leccion-1",
    v: 2,
    title: "Lección 1. Funciones como objetos",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 1: Funciones como objetos</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-3">Funciones con <code>return</code></a> y <a href="#m5-leccion-1">Diccionarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Tratar funciones como valores de primera clase: asignarlas a variables, guardarlas en diccionarios y pasarlas como argumentos.</li>
            <li>Reemplazar cadenas largas de <code>if-elif</code> por una tabla de despacho (<em>dispatch table</em>).</li>
            <li>Escribir funciones anónimas breves con <code>lambda</code> para ordenar y transformar colecciones con <code>sorted()</code>, <code>map()</code> y <code>filter()</code>.</li>
            <li>Distinguir cuándo pasar una referencia a función (<code>f</code>) frente a invocarla (<code>f()</code>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En Python, una función no es un bloque especial atrapado en la sintaxis: es un <strong>objeto común y
        corriente</strong>, igual que un entero o un texto. Puedes guardarla en una variable, meterla dentro de un
        diccionario de operaciones de caja o entregársela a otra función para que decida cómo ordenar una lista de
        productos. Esa idea desbloquea los patrones más expresivos del lenguaje.
      </p>

      <h2>1. Referenciar (<code>f</code>) frente a invocar (<code>f()</code>)</h2>
      <p>
        Cuando escribes <code>aplicar_iva</code> sin paréntesis, te refieres al objeto función en sí mismo; cuando
        escribes <code>aplicar_iva(1000)</code> con paréntesis, la ejecutas y obtienes su resultado. Gracias a esta
        distinción puedes crear una <strong>función de orden superior</strong>: una función que recibe otra función
        como parámetro y la aplica sobre sus datos.
      </p>
      <p>
        Piensa en una máquina etiquetadora en una feria: la máquina recorre siempre los mismos productos, pero tú le
        cambias el cabezal (la función) según quieras calcular IVA, aplicar descuento o formatear el nombre. Así evitas
        duplicar el bucle una y otra vez.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-1-a">Al pasar <code>doble</code> (sin paréntesis) a <code>transformar([100, 200], doble)</code>, ¿qué lista se imprimirá?</label>
          <textarea id="pred-m12-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>transformar</code> invoca <code>doble(x)</code> sobre cada elemento y devuelve <code>[200, 400]</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="funciones_como_objetos.py">
        <textarea class="code-editor" spellcheck="false">def doble(x):
    return x * 2

def transformar(lista, operacion):
    salida = []
    for elem in lista:
        salida.append(operacion(elem))
    return salida

fn = doble
print("Nombre:", fn.__name__)
print("Resultado:", transformar([100, 200, 300], fn))</textarea>
      </div>

      <h2>2. Tablas de despacho (<em>dispatch tables</em>) con diccionarios</h2>
      <p>
        Cuando un programa debe elegir entre varias operaciones según un comando de texto (como <code>"iva"</code>,
        <code>"descuento"</code> o <code>"envio"</code>), guardar las funciones directamente como valores de un
        diccionario reemplaza largas cadenas de <code>if-elif-else</code> por una búsqueda limpia en tiempo constante.
        Agregar una operación nueva consiste simplemente en añadir una clave más al diccionario.
      </p>

      <div class="code-playground" data-filename="dispatch_table.py">
        <textarea class="code-editor" spellcheck="false">def sumar_iva(m):
    return round(m * 1.19)

def quitar_diez(m):
    return m * 90 // 100

reglas = {
    "iva": sumar_iva,
    "descuento": quitar_diez,
}

for clave in ["iva", "descuento"]:
    print(clave, "->", reglas[clave](10000))</textarea>
      </div>

      <h2>3. Funciones anónimas con <code>lambda</code> para ordenar y filtrar</h2>
      <p>
        A veces solo necesitas una función minúscula de una sola expresión para pasarla como argumento <code>key=</code>
        a <code>sorted()</code>, <code>min()</code> o <code>max()</code> (tal como te adelantamos en
        <a href="#m5-leccion-3">Módulo 5 · Lección 3</a>). La sintaxis <code>lambda parametros: expresion</code> crea
        esa función al vuelo sin necesidad de un bloque <code>def</code> separado.
      </p>
      <p>
        Usa <code>lambda</code> únicamente para expresiones cortas y evidentes. Si la lógica necesita más de una línea,
        condicionales complejos o un <span lang="en">docstring</span>, define siempre una función normal con <code>def</code> y un nombre claro.
      </p>

      <div class="code-playground" data-filename="orden_superior_lambda.py">
        <textarea class="code-editor" spellcheck="false">productos = [
    {"nombre": "Café", "precio": 1200},
    {"nombre": "Empanada", "precio": 1800},
    {"nombre": "Galleta", "precio": 900},
]

ordenados = sorted(productos, key=lambda p: p["precio"])
print("Por precio:", [p["nombre"] for p in ordenados])

caros = list(filter(lambda p: p["precio"] >= 1200, productos))
print("Desde $1200:", [p["nombre"] for p in caros])</textarea>
      </div>

      <div class="code-playground" data-filename="error_no_invocable.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">valor = 5
valor()</textarea>
      </div>

      <p>
        Comprender que una función es un objeto más te abre la puerta a escribir programas mucho más modulares y
        extensibles. En una aplicación de punto de venta o un sistema de reportes, en lugar de modificar una función
        gigante llena de condicionales cada vez que aparece una nueva tarifa, una nueva comisión o un nuevo criterio de
        ordenamiento, simplemente pasas una función nueva como argumento o la registras en tu tabla de despacho. El
        código que recorre los datos permanece completamente intacto y libre de regresiones.
      </p>
      <p>
        Al decidir entre una función anónima y una función tradicional, guíate por una regla sencilla de legibilidad:
        cuando una expresión corta cabe cómodamente dentro de una llamada a ordenar o filtrar y su intención salta a la
        vista en medio segundo, la forma anónima ahorra ruido visual. Apenas necesites un nombre descriptivo, varias
        ramas condicionales o documentación reutilizable en varios sitios del módulo, crea una función con nombre claro y
        <span lang="en">docstring</span>. Así combinas la concisión del estilo funcional con la claridad que exige el mantenimiento en equipo.
      </p>
      <p>
        También vale la pena observar que muchas funciones de la biblioteca estándar esperan recibir funciones como
        argumento: ordenar diccionarios por un campo concreto, buscar el elemento máximo según una métrica calculada o
        aplicar una transformación uniforme sobre una secuencia son tareas cotidianas que se resuelven en una línea
        cuando dominas las funciones como objetos de primera clase y mantienes tus módulos flexibles ante nuevas reglas de negocio sin duplicar bucles.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>orden_superior_lambda.py</code>, cambia <code>sorted(...)</code> agregando <code>reverse=True</code>
          para ordenar del producto más caro al más barato sin modificar la lista <code>productos</code> original.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: llamar a la función con <code>()</code> al pasarla como argumento</div>
        <p>
          Si escribes <code>transformar([1, 2], doble(5))</code> en lugar de <code>doble</code>, Python evalúa primero
          <code>doble(5)</code> (el entero <code>10</code>) y luego intenta llamarlo como función, lanzando en Python 3.12:
        </p>
        <pre><code>TypeError: 'int' object is not callable</code></pre>
        <p>
          Recuerda: pasa la referencia <strong>sin paréntesis</strong> cuando otra función deba invocarla después.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: asignar una <code>lambda</code> a una variable en vez de usar <code>def</code></div>
        <p>
          PEP 8 desaconseja escribir <code>f = lambda x: x * 2</code>: su nombre en los tracebacks aparece como
          <code>&lt;lambda&gt;</code> y dificulta la depuración. Si una función merece nombre propio, usa siempre
          <code>def</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Al guardar una función en un diccionario de despacho <code>ops = {"iva": sumar_iva}</code>, ¿por qué NO lleva paréntesis?</p>
          <label class="quiz-option" data-feedback="Incorrecto: los paréntesis no son un error de sintaxis, pero ejecutarían la función de inmediato.">
            <input type="radio" name="q-m12-1-1" value="a" /> Porque poner paréntesis lanza <code>SyntaxError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Sin paréntesis guardas la referencia a la función para invocarla más tarde.">
            <input type="radio" name="q-m12-1-1" value="b" /> Para guardar la función misma y no el resultado de ejecutarla ahora
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los diccionarios aceptan funciones como valores sin restricciones.">
            <input type="radio" name="q-m12-1-1" value="c" /> Porque los diccionarios solo admiten strings
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M11) ¿Qué sintaxis pythónica transforma una lista de precios aplicando una expresión en una sola línea?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Una comprensión de listas [p * 2 for p in precios] es concisa y legible.">
            <input type="radio" name="q-m12-1-2" value="a" /> Comprensión de listas <code>[p * 2 for p in precios]</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: while no es la forma pythónica para mapear una lista.">
            <input type="radio" name="q-m12-1-2" value="b" /> Un bucle <code>while True:</code> con contador manual
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: del elimina elementos, no transforma valores.">
            <input type="radio" name="q-m12-1-2" value="c" /> La sentencia <code>del</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Cuál expresión ordena una lista de tuplas <code>(nombre, puntaje)</code> de mayor a menor puntaje?</p>
          <label class="quiz-option" data-feedback="Incorrecto: sin key=, Python ordena alfabéticamente por el primer elemento (nombre).">
            <input type="radio" name="q-m12-1-3" value="a" /> <code>sorted(datos, reverse=True)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: key=lambda x: x[0] ordena por nombre, no por puntaje.">
            <input type="radio" name="q-m12-1-3" value="b" /> <code>sorted(datos, key=lambda x: x[0])</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! key=lambda x: x[1] selecciona el puntaje y reverse=True ordena de mayor a menor.">
            <input type="radio" name="q-m12-1-3" value="c" /> <code>sorted(datos, key=lambda x: x[1], reverse=True)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>En Python las funciones son objetos de primera clase: se asignan, pasan y devuelven como cualquier dato.</li>
          <li><code>f</code> referencia la función; <code>f()</code> la ejecuta. Confundirlos produce <code>TypeError: ... is not callable</code>.</li>
          <li>Las tablas de despacho en diccionarios reemplazan cadenas largas de <code>if-elif</code> de forma extensible.</li>
          <li><code>lambda</code> crea funciones anónimas breves de una sola expresión, ideales para <code>sorted(..., key=...)</code>.</li>
          <li>Usa <code>def</code> siempre que una función necesite nombre propio, <span lang="en">docstring</span> o más de una línea.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m12-leccion-2">Lección 2: Alcance (LEGB) y closures</a> verás cómo
          una función interna puede recordar variables de su entorno aun después de que la función externa terminó.
        </p>
      </section>
`
  },
  {
    id: "m12-leccion-2",
    v: 2,
    title: "Lección 2. Alcance (LEGB) y closures",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 2: Alcance (LEGB) y closures</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-leccion-1">Funciones como objetos</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Predecir qué variable encuentra Python aplicando la regla <strong>LEGB</strong> (Local, Enclosing, Global, Built-in).</li>
            <li>Construir <strong>closures</strong> (fábricas de funciones) que recuerden configuración privada sin usar variables globales.</li>
            <li>Modificar una variable del ámbito envolvente de forma explícita con <code>nonlocal</code> evitando <code>UnboundLocalError</code>.</li>
            <li>Detectar y corregir el bug clásico de <em>late binding</em> al crear funciones dentro de un bucle <code>for</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que necesitas fabricar varias calculadoras de descuento distintas —una del 10 % para estudiantes y otra
        del 25 % para convenios— sin escribir una clase completa ni usar variables globales. En Python puedes devolver una
        función desde otra función y dejar que la función devuelta "recuerde" su tasa en una mochila privada llamada
        <strong><span lang="en">closure</span></strong>.
      </p>

      <h2>1. La regla LEGB: en qué orden busca Python un nombre</h2>
      <p>
        Cada vez que usas un nombre de variable, Python lo busca en cuatro capas ordenadas de adentro hacia afuera:
        <strong>L</strong>ocal (dentro de la función actual), <strong>E</strong>nclosing (en funciones externas que la
        contienen), <strong>G</strong>lobal (al nivel del módulo) y <strong>B</strong>uilt-in (nombres integrados como
        <code>len</code> o <code>print</code>). Apenas encuentra una coincidencia, detiene la búsqueda.
      </p>

      <div id="m12-legb-viz" class="viz-card"></div>

      <div class="code-playground" data-filename="regla_legb.py">
        <textarea class="code-editor" spellcheck="false">x = "global"

def externa():
    x = "enclosing"
    def interna():
        x = "local"
        print("Desde interna:", x)
    interna()
    print("Desde externa:", x)

externa()
print("Desde módulo:", x)</textarea>
      </div>

      <div id="m12-scope-game" class="viz-card"></div>

      <h2>2. Closures y la palabra clave <code>nonlocal</code></h2>
      <p>
        Un <strong><span lang="en">closure</span></strong> nace cuando una función interna usa variables definidas en su función externa y esa
        función interna es devuelta al exterior. Aunque la función externa ya terminó, Python mantiene vivas las celdas
        de memoria que necesita la función interna. Si la función interna solo <em>lee</em> la variable externa, no hace
        falta declarar nada especial; pero si necesita <em>reasignarla</em> (como un contador <code>n += 1</code>), debe
        declarar <code>nonlocal n</code> para avisar a Python que no está creando una variable local nueva.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-2-a">Si creas dos contadores independientes <code>c1 = crear_contador()</code> y <code>c2 = crear_contador()</code>, ¿llamar dos veces a <code>c1()</code> afecta el primer valor de <code>c2()</code>?</label>
          <textarea id="pred-m12-2-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> No se afectan: cada llamada a <code>crear_contador()</code> fabrica su propia celda privada, así que <code>c1</code> devuelve <code>1, 2</code> y <code>c2</code> arranca en <code>1</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="closures_contador.py">
        <textarea class="code-editor" spellcheck="false">def crear_contador(inicio=0):
    cuenta = inicio
    def siguiente():
        nonlocal cuenta
        cuenta += 1
        return cuenta
    return siguiente

c1 = crear_contador()
c2 = crear_contador(100)
print("c1:", c1(), c1())
print("c2:", c2(), c2())</textarea>
      </div>

      <h2>3. La trampa de <em>late binding</em> en bucles y <code>UnboundLocalError</code></h2>
      <p>
        Cuando creas varias funciones dentro de un bucle <code>for i in range(3):</code>, las funciones no copian el
        valor actual de <code>i</code> al definirse: capturan la variable <code>i</code> misma y la leen recién cuando se
        ejecutan (<em>late binding</em>), por lo que todas ven el último valor (<code>2</code>). Para fijar el valor de
        cada vuelta, pásalo como argumento por defecto (<code>lambda x, k=i: x + k</code>).
      </p>

      <div class="code-playground" data-filename="late_binding_trampa.py">
        <textarea class="code-editor" spellcheck="false"># Captura temprana correcta fijando k=i en el parámetro por defecto
sumadores = [lambda x, k=i: x + k for i in range(3)]
print("Con k=i:", [f(10) for f in sumadores])</textarea>
      </div>

      <div class="code-playground" data-filename="error_nonlocal.py" data-expected-error="UnboundLocalError">
        <textarea class="code-editor" spellcheck="false">def externa():
    c = 0
    def incrementar():
        c += 1  # Faltó nonlocal c
    incrementar()

externa()</textarea>
      </div>

      <p>
        La regla de resolución de nombres en cuatro niveles explica casi todos los misterios de alcance que aparecen al
        crecer un programa en Python. Cuando una función pequeña vive dentro de otra función, puede leer sin esfuerzo
        toda la configuración recibida por su función envolvente —como una tasa de descuento, un prefijo de boleta o un
        límite máximo— sin contaminar el espacio global del archivo ni obligar a crear una clase completa cuando solo
        necesitas un comportamiento sencillo con estado privado.
      </p>
      <p>
        Un punto práctico fundamental es recordar la diferencia entre leer y reasignar una variable envolvente. Mientras
        solo consultes su valor o llames a métodos de un contenedor, Python encuentra la variable automáticamente en el
        ámbito envolvente. En cambio, en cuanto escribes una asignación o una suma compuesta dentro de la función
        interna, el compilador asume que quieres crear una variable local nueva a menos que declares explícitamente que
        pertenece al ámbito envolvente. Esa protección evita modificar variables externas por accidente cuando reutilizas
        nombres comunes como contador o total.
      </p>
      <p>
        Por último, el fenómeno de captura tardía en bucles suele sorprender incluso a programadores con experiencia:
        recordar que las funciones creadas dentro de un bucle comparten la misma referencia de la variable de iteración
        y fijar su valor mediante un parámetro por defecto te evitará bugs sutiles en callbacks, tablas de botones y fábricas de validadores. Cada vez que una función interna recuerde estado privado sin ensuciar el espacio global, comprobarás lo limpio que resulta encapsular configuraciones pequeñas en closures bien nombrados y fáciles de probar. Antes de crear una clase completa para guardar un solo número o parámetro de configuración, pregúntate siempre si un <span lang="en">closure</span> limpio resuelve el problema en la mitad de líneas y con el mismo nivel de aislamiento.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>closures_contador.py</code>, agrega un parámetro <code>paso=1</code> a <code>crear_contador</code> y
          haz que <code>siguiente()</code> sume <code>paso</code> en cada llamada para contar de 5 en 5.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>nonlocal</code> al reasignar una variable envolvente</div>
        <p>
          Escribir <code>c += 1</code> dentro de una función anidada sin <code>nonlocal c</code> provoca en Python 3.12:
        </p>
        <pre><code>UnboundLocalError: cannot access local variable 'c' where it is not associated with a value</code></pre>
        <p>
          Declara <code>nonlocal c</code> al principio de la función interna cuando necesites reasignar una variable de la
          función externa.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sobrescribir nombres Built-in como <code>list</code> o <code>sum</code></div>
        <p>
          Como Local y Global se buscan antes que Built-in en LEGB, asignar <code>sum = 10</code> oculta la función
          integrada <code>sum()</code> en ese ámbito y provoca <code>TypeError: 'int' object is not callable</code> al
          intentar usarla después.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. En la regla LEGB, ¿qué significa la letra <strong>E</strong>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: E no se refiere a errores ni excepciones.">
            <input type="radio" name="q-m12-2-1" value="a" /> Error (excepciones capturadas)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el ámbito del módulo corresponde a la letra G (Global).">
            <input type="radio" name="q-m12-2-1" value="b" /> Externo del sistema operativo
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Enclosing es el ámbito de las funciones externas que envuelven a una función anidada.">
            <input type="radio" name="q-m12-2-1" value="c" /> Enclosing (ámbito de funciones envolventes)
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M11) ¿Qué función integrada permite recorrer una lista obteniendo a la vez índice y valor?</p>
          <label class="quiz-option" data-feedback="Incorrecto: zip() combina varias listas en paralelo, no genera índices automáticamente.">
            <input type="radio" name="q-m12-2-2" value="a" /> <code>zip()</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! enumerate(lista) entrega pares (indice, elemento) de forma limpia.">
            <input type="radio" name="q-m12-2-2" value="b" /> <code>enumerate()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: sorted() ordena elementos, no entrega pares índice-valor.">
            <input type="radio" name="q-m12-2-2" value="c" /> <code>sorted()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Dentro de un <span lang="en">closure</span>, ¿qué palabra clave necesitas para reasignar una variable definida en la función externa?</p>
          <label class="quiz-option" data-feedback="¡Correcto! nonlocal vincula la variable al ámbito envolvente más cercano.">
            <input type="radio" name="q-m12-2-3" value="a" /> <code>nonlocal</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: global apunta al nivel del módulo, no a la función envolvente.">
            <input type="radio" name="q-m12-2-3" value="b" /> <code>global</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: return sale de la función, no declara el ámbito de una variable.">
            <input type="radio" name="q-m12-2-3" value="c" /> <code>return</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-3"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-4"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Python resuelve nombres en orden LEGB: Local → Enclosing → Global → Built-in.</li>
          <li>Un <span lang="en">closure</span> es una función interna que recuerda variables del ámbito envolvente tras finalizar la función externa.</li>
          <li>Usa <code>nonlocal</code> si el <span lang="en">closure</span> necesita reasignar una variable envolvente.</li>
          <li>En bucles <code>for</code>, fija el valor de cada iteración con un parámetro por defecto (<code>k=i</code>) para evitar <em>late binding</em>.</li>
          <li>Nunca uses nombres integrados (<code>list</code>, <code>sum</code>, <code>str</code>) como variables propias.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m12-leccion-3">Lección 3: Decoradores</a> combinarás funciones como
          objetos y closures para envolver funciones existentes con <code>@decorador</code> sin modificar su código interno.
        </p>
      </section>
`
  },
  {
    id: "m12-leccion-3",
    v: 2,
    title: "Lección 3. Decoradores",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 3: Decoradores</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-leccion-2">Alcance (LEGB) y closures</a> y <a href="#m7-leccion-5"><code>*args</code> y <code>**kwargs</code></a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar que <code>@decorador</code> es azúcar sintáctica para <code>fn = decorador(fn)</code>.</li>
            <li>Escribir decoradores genéricos con <code>*args</code>, <code>**kwargs</code> y <code>return</code> del resultado.</li>
            <li>Preservar <code>__name__</code> y <code>__doc__</code> de la función original mediante <code>@functools.wraps(fn)</code>.</li>
            <li>Crear decoradores parametrizados (fábricas de tres niveles) como <code>@repetir(3)</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Supón que tienes diez funciones bancarias y necesitas que todas registren su ejecución o validen que el monto sea
        positivo. Repetir el mismo bloque de validación al inicio de las diez funciones ensucia tu lógica y rompe DRY. Un
        <strong>decorador</strong> es una envoltura reutilizable que añade comportamiento antes o después de cualquier
        función con una sola línea: <code>@mi_decorador</code>.
      </p>

      <h2>1. Cómo funciona un decorador por dentro</h2>
      <p>
        Un decorador no tiene magia secreta: es simplemente una función que recibe otra función <code>fn</code>, define
        una función envolvente <code>wrapper(*args, **kwargs)</code> que hace algo antes o después de llamar a
        <code>fn(*args, **kwargs)</code> y devuelve <code>wrapper</code>. Escribir <code>@auditar</code> encima de
        <code>def cobrar(...):</code> equivale exactamente a ejecutar <code>cobrar = auditar(cobrar)</code>.
      </p>

      <div id="m12-deco-viz" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-3-a">Al ejecutar <code>saludar("Camila")</code> decorada con <code>@anunciar</code>, ¿en qué orden aparecerán las líneas impresas?</label>
          <textarea id="pred-m12-3-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Primero corre el mensaje "Antes", luego el cuerpo de <code>saludar</code> y al final el mensaje "Después", devolviendo el texto original.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="decorador_manual.py">
        <textarea class="code-editor" spellcheck="false">def anunciar(fn):
    def wrapper(*args, **kwargs):
        print(f"-> Entrando a {fn.__name__}")
        res = fn(*args, **kwargs)
        print(f"<- Saliendo de {fn.__name__}")
        return res
    return wrapper

@anunciar
def saludar(nombre):
    return f"Hola, {nombre}!"

print("Retorno:", saludar("Camila"))</textarea>
      </div>

      <h2>2. Decorador profesional con <code>@functools.wraps</code></h2>
      <p>
        Si inspeccionas <code>saludar.__name__</code> en el ejemplo anterior, verás <code>"wrapper"</code> en lugar de
        <code>"saludar"</code> y su docstring desaparecerá. Para evitar perder los metadatos de la función original, todo
        decorador profesional aplica <code>@wraps(fn)</code> (importado de <code>functools</code>) directamente sobre
        <code>wrapper</code>.
      </p>

      <div class="code-playground" data-filename="decorador_profesional.py">
        <textarea class="code-editor" spellcheck="false">from functools import wraps

def exigir_positivo(fn):
    @wraps(fn)
    def wrapper(monto):
        if monto <= 0:
            raise ValueError("El monto debe ser mayor que cero")
        return fn(monto)
    return wrapper

@exigir_positivo
def calcular_iva(monto):
    """Devuelve el 19% de IVA redondeado."""
    return round(monto * 0.19)

print("Nombre conservado:", calcular_iva.__name__)
print("Docstring:", calcular_iva.__doc__)
print("IVA de 10000:", calcular_iva(10000))</textarea>
      </div>

      <h2>3. Decoradores con parámetros (fábricas de decoradores)</h2>
      <p>
        Cuando necesitas configurar el decorador —por ejemplo <code>@repetir(3)</code> o <code>@aplicar_tope(5000)</code>—
        añades una función externa que recibe la configuración y devuelve el decorador real. Aunque son tres capas
        anidadas (configuración → decorador → wrapper), el uso desde afuera queda limpísimo.
      </p>

      <div class="code-playground" data-filename="decorador_parametrizado.py">
        <textarea class="code-editor" spellcheck="false">from functools import wraps

def repetir(veces):
    def decorador(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            resultados = []
            for _ in range(veces):
                resultados.append(fn(*args, **kwargs))
            return resultados
        return wrapper
    return decorador

@repetir(3)
def emitir_ticket(prefijo):
    return f"{prefijo}-OK"

print(emitir_ticket("CAJA"))</textarea>
      </div>

      <p>
        Los decoradores resuelven un problema clásico de arquitectura de software conocido como responsabilidades
        transversales: validaciones de entrada, registro de auditoría, control de permisos, caché de resultados o
        reintentos ante fallos temporales. Todas esas tareas se repiten en docenas de funciones distintas, pero no forman
        parte de la fórmula matemática principal de cada función. Al extraerlas a un decorador reutilizable, el cuerpo de
        tus funciones de negocio queda limpio, enfocado en su objetivo único y mucho más fácil de leer y probar.
      </p>
      <p>
        Para dominar la escritura de decoradores sin memorizar recetas de memoria, visualiza siempre el momento exacto en
        que ocurre cada paso. Primero, cuando Python lee el archivo y encuentra la anotación con arroba encima de una
        función, invoca al decorador una sola vez pasándole la función original y guarda la función envolvente devuelta
        bajo el mismo nombre. Segundo, mucho después, cada vez que tu programa llama a esa función, en realidad está
        invocando a la envolvente, que recibe los argumentos genéricos, ejecuta la lógica previa, llama a la función
        original, captura su valor de retorno, ejecuta la lógica posterior y devuelve exactamente ese resultado al
        llamador.
      </p>
      <p>
        Asegurarte de copiar los metadatos de la función original hacia la envolvente es igualmente importante en
        proyectos reales: permite que las herramientas de ayuda, los mensajes de prueba y los registros de errores
        muestren el nombre verdadero de tu función en lugar de un nombre genérico repetido por todo el programa. Cuando
        además necesitas parametrizar el comportamiento —como elegir cuántas veces repetir o qué umbral exigir— basta
        añadir una capa externa que reciba la configuración y entregue el decorador configurado.
      </p>
      <p>
        Conocer este patrón también te permitirá entender de inmediato decoradores integrados que verás en el siguiente
        módulo de programación orientada a objetos avanzada, como propiedades calculadas, métodos de clase y clases de datos. Practica escribir primero la versión manual sin arroba para verificar que entiendes cómo entra la función original y cómo sale la función envuelta; luego aplica la sintaxis con arroba y confirma que los metadatos, el nombre real y el valor de retorno permanecen intactos en cada llamada de prueba. Esa base sólida te ahorrará los errores más comunes cuando leas frameworks web o bibliotecas científicas en proyectos futuros. Además, recuerda que puedes apilar dos o más decoradores sobre la misma función: Python los aplica de abajo hacia arriba, de modo que el decorador más cercano a la definición envuelve primero a la función original y el superior envuelve el resultado. Probar cada decorador por separado con pruebas unitarias garantiza que esa composición funcione sin sorpresas.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>decorador_profesional.py</code>, prueba llamar a <code>calcular_iva(-500)</code> y observa cómo el
          decorador bloquea el monto negativo con <code>ValueError</code> antes de entrar al cálculo.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>return</code> dentro de <code>wrapper</code></div>
        <p>
          Si tu <code>wrapper</code> ejecuta <code>fn(*args, **kwargs)</code> sin devolver su resultado con
          <code>return</code>, toda función decorada comenzará a devolver <code>None</code> silenciosamente, provocando
          <code>TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'</code> en quien use el resultado.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: omitir <code>*args, **kwargs</code> en <code>wrapper</code></div>
        <p>
          Si escribes <code>def wrapper():</code> sin parámetros y decoras una función que recibe argumentos, al llamarla
          Python 3.12 lanzará <code>TypeError: ... wrapper() takes 0 positional arguments but 1 was given</code>. Usa
          siempre <code>*args, **kwargs</code> para que el decorador sirva con cualquier firma.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿A qué equivale exactamente colocar <code>@auditar</code> justo encima de <code>def pagar():</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! La sintaxis @auditar reemplaza pagar por el objeto devuelto por auditar(pagar).">
            <input type="radio" name="q-m12-3-1" value="a" /> A ejecutar <code>pagar = auditar(pagar)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no hereda de ninguna clase.">
            <input type="radio" name="q-m12-3-1" value="b" /> A crear una subclase llamada <code>auditar</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el decorador envuelve la función sin borrar su código.">
            <input type="radio" name="q-m12-3-1" value="c" /> A ejecutar <code>pagar()</code> automáticamente al definirla
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M11) ¿Qué herramienta estándar de <code>collections</code> permite crear tuplas con campos con nombre?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Counter cuenta frecuencias, no define campos con nombre.">
            <input type="radio" name="q-m12-3-2" value="a" /> <code>Counter</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: deque es una cola de doble extremo.">
            <input type="radio" name="q-m12-3-2" value="b" /> <code>deque</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! namedtuple crea tuplas ligeras accesibles por nombre de atributo.">
            <input type="radio" name="q-m12-3-2" value="c" /> <code>namedtuple</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Para qué sirve <code>@wraps(fn)</code> dentro de un decorador?</p>
          <label class="quiz-option" data-feedback="Incorrecto: @wraps no cambia la velocidad de ejecución.">
            <input type="radio" name="q-m12-3-3" value="a" /> Hace que el decorador se ejecute en paralelo
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Copia __name__, __doc__ y metadatos de fn hacia wrapper.">
            <input type="radio" name="q-m12-3-3" value="b" /> Conserva el nombre <code>__name__</code> y el docstring <code>__doc__</code> originales
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el valor devuelto sigue dependiendo de tu return dentro de wrapper.">
            <input type="radio" name="q-m12-3-3" value="c" /> Agrega un <code>return</code> automático si lo olvidaste
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-5"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-6"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-7"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>@decorador</code> sobre <code>def f</code> equivale a <code>f = decorador(f)</code>.</li>
          <li>Usa <code>*args, **kwargs</code> en <code>wrapper</code> para aceptar cualquier firma de argumentos.</li>
          <li>No olvides devolver el resultado de <code>fn(*args, **kwargs)</code> con <code>return</code>.</li>
          <li>Aplica siempre <code>@functools.wraps(fn)</code> para conservar <code>__name__</code> y <code>__doc__</code>.</li>
          <li>Los decoradores con parámetros usan una fábrica de tres niveles: configuración → decorador → wrapper.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m12-leccion-4">Lección 4: Generadores e iteradores</a> aprenderás a
          producir secuencias enormes bajo demanda con <code>yield</code> sin saturar la memoria.
        </p>
      </section>
`
  },
  {
    id: "m12-leccion-4",
    v: 2,
    title: "Lección 4. Generadores e iteradores",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 4: Generadores e iteradores</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-leccion-3">Decoradores</a> y <a href="#m3-leccion-1">Bucles <code>for</code></a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar el protocolo iterador de Python (<code>iter()</code>, <code>next()</code> y <code>StopIteration</code>).</li>
            <li>Escribir funciones generadoras con <code>yield</code> que pausan y reanudan su estado entre entregas.</li>
            <li>Comparar el consumo de memoria entre una lista completa y un generador perezoso (<em>lazy evaluation</em>).</li>
            <li>Encadenar generadores en un <em>pipeline</em> de datos limpio y recordar que un generador se agota al recorrerlo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina procesar un millón de movimientos bancarios para encontrar los tres más altos. Si primero cargas una lista
        completa con el millón de registros transformados en memoria, desperdicias gigabytes antes siquiera de mirar el
        primero. Un <strong>generador</strong> con <code>yield</code> produce cada elemento uno por uno justo cuando lo
        pides, ocupando memoria constante <code>O(1)</code>.
      </p>

      <h2>1. El protocolo iterador: <code>iter()</code>, <code>next()</code> y <code>StopIteration</code></h2>
      <p>
        Cada vez que ejecutas un bucle <code>for x in coleccion:</code>, Python pide un iterador con <code>iter(coleccion)</code>
        y llama repetidamente a <code>next(it)</code> hasta recibir la señal de fin llamada <code>StopIteration</code>.
        Cuando el bucle captura esa señal, termina limpiamente sin mostrar ningún error.
      </p>

      <div class="code-playground" data-filename="protocolo_iterador.py">
        <textarea class="code-editor" spellcheck="false">colores = ["rojo", "azul"]
it = iter(colores)
print("Primero:", next(it))
print("Segundo:", next(it))
print("Tercero con defecto:", next(it, "FIN"))</textarea>
      </div>

      <h2>2. Funciones generadoras con <code>yield</code></h2>
      <p>
        Cualquier función que contenga <code>yield</code> en lugar de devolver una lista completa se convierte en un
        <strong>generador</strong>. Al llamarla, no ejecuta el cuerpo todavía: entrega un objeto generador. Cada vez que
        pides un elemento (con <code>next()</code> o un <code>for</code>), la función avanza hasta el siguiente
        <code>yield</code>, entrega el valor y <strong>congela todas sus variables locales</strong> hasta la próxima
        solicitud.
      </p>

      <div id="m12-gen-viz" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-4-a">Si recorres el generador <code>pares = generar_pares(6)</code> una vez con <code>list(pares)</code> y luego vuelves a ejecutar <code>list(pares)</code>, ¿qué devolverá la segunda vez?</label>
          <textarea id="pred-m12-4-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> La segunda vez devuelve <code>[]</code> (lista vacía) porque un generador es de un solo uso y queda agotado tras el primer recorrido.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="generador_yield.py">
        <textarea class="code-editor" spellcheck="false">def generar_pares(limite):
    """Produce números pares desde 0 hasta limite inclusive."""
    n = 0
    while n <= limite:
        yield n
        n += 2

gen = generar_pares(6)
print("Primer recorrido:", list(gen))
print("Segundo recorrido (agotado):", list(gen))</textarea>
      </div>

      <div id="m12-gen-vs-list" class="interactive-widget"></div>

      <h2>3. Pipelines perezosos y error <code>StopIteration</code></h2>
      <p>
        Puedes encadenar expresiones generadoras (<code>(x for x in ...)</code>) igual que tuberías de fábrica: el primer
        generador lee los montos, el segundo filtra los mayores a un umbral y <code>sum()</code> los acumula sin crear
        jamás una lista intermedia en memoria.
      </p>

      <div class="code-playground" data-filename="memoria_y_pipeline.py">
        <textarea class="code-editor" spellcheck="false">movimientos = [1200, -500, 4500, 800, 9000]
mayores = (m for m in movimientos if m >= 2000)
con_bono = (m + 100 for m in mayores)
print("Total pipeline:", sum(con_bono))</textarea>
      </div>

      <div class="code-playground" data-filename="error_stop_iteration.py" data-expected-error="StopIteration">
        <textarea class="code-editor" spellcheck="false">g = (x for x in [10])
print(next(g))
print(next(g))</textarea>
      </div>

      <p>
        La evaluación perezosa que introducen los generadores cambia radicalmente la escala de datos que tus programas
        pueden procesar sin quedarse sin memoria. Imagina leer un archivo de registros bancarios de varios cientos de
        megabytes: si construyes una lista con todas las líneas filtradas y luego otra lista con los montos convertidos,
        multiplicas el consumo de memoria antes de calcular un solo total. Al encadenar generadores, cada registro fluye
        de una etapa a la siguiente de uno en uno, como piezas en una cinta transportadora, manteniendo el uso de memoria
        prácticamente plano sin importar cuántos millones de filas tenga el archivo.
      </p>
      <p>
        Otro beneficio inmediato de los generadores es la posibilidad de detener el cálculo apenas encuentras lo que
        buscabas. Si solo necesitas los primeros cinco movimientos sospechosos de un historial enorme, un generador
        calcula únicamente hasta el quinto hallazgo y nunca pierde tiempo procesando el resto de la secuencia. Incluso
        puedes escribir generadores potencialmente infinitos —como secuencias de números de boleta o turnos correlativos—
        y extraer de ellos exactamente la cantidad que necesites en cada sesión.
      </p>
      <p>
        Recuerda siempre el contrato fundamental de todo iterador en Python: avanza únicamente hacia adelante y no guarda
        copia de los elementos ya entregados. Si necesitas recorrer los mismos datos varias veces, ordenarlos o medir su
        longitud total con anticipación, conviértelos conscientemente a una lista pequeña o crea una nueva instancia del
        generador llamando otra vez a la función. Adoptar el hábito de usar generadores en flujos de filtrado, lectura de registros extensos y transformación paso a paso mantiene tus programas rápidos y amables con la memoria, incluso cuando el volumen de datos crece diez o cien veces respecto a tus pruebas iniciales. Cuando combines generadores con funciones integradas como suma, mínimo o máximo, obtendrás pipelines declarativos casi tan cortos como una frase en español y con consumo constante de memoria, incluso sobre millones de registros bancarios.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>generador_yield.py</code>, cambia <code>generar_pares(6)</code> por <code>generar_pares(10)</code> y
          extrae únicamente los dos primeros valores con <code>next(gen)</code> para comprobar que el resto nunca se calcula.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: llamar a <code>next()</code> en un generador agotado</div>
        <p>
          Pedir un elemento más cuando ya no quedan valores dispara en Python 3.12:
        </p>
        <pre><code>StopIteration</code></pre>
        <p>
          Usa siempre un valor por defecto <code>next(gen, None)</code> o recorre el generador con un bucle <code>for</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: reutilizar un generador agotado creyendo que es una lista</div>
        <p>
          A diferencia de una lista, un generador no se rebobina: si haces <code>len</code> (que además lanza
          <code>TypeError</code>) o lo recorres dos veces, la segunda vuelta dará vacío silenciosamente. Si necesitas
          múltiples pasadas, vuelve a llamar a la función generadora o conviértelo a lista si es pequeño.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué hace la palabra clave <code>yield</code> dentro de una función generadora?</p>
          <label class="quiz-option" data-feedback="Incorrecto: eso es lo que hace return; yield pausa la función sin destruir su estado.">
            <input type="radio" name="q-m12-4-1" value="a" /> Termina la función definitivamente y borra sus variables locales
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! yield entrega un valor y pausa la función conservando sus variables para la siguiente llamada.">
            <input type="radio" name="q-m12-4-1" value="b" /> Entrega un valor y pausa el estado de la función hasta el próximo <code>next()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: yield produce un elemento a la vez, no construye una lista completa.">
            <input type="radio" name="q-m12-4-1" value="c" /> Construye y devuelve una lista con todos los valores de inmediato
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M11) ¿Qué operador permite asignar y usar una variable dentro de una misma expresión (<em>walrus</em>)?</p>
          <label class="quiz-option" data-feedback="Incorrecto: == solo compara igualdad.">
            <input type="radio" name="q-m12-4-2" value="a" /> <code>==</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: -&gt; se usa en anotaciones de retorno de funciones.">
            <input type="radio" name="q-m12-4-2" value="b" /> <code>-&gt;</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El operador morsa := asigna un valor y lo devuelve como expresión.">
            <input type="radio" name="q-m12-4-2" value="c" /> <code>:=</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Qué ocurre si intentas recorrer por segunda vez el mismo objeto generador <code>g</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El generador ya quedó agotado en el primer recorrido y no produce más elementos.">
            <input type="radio" name="q-m12-4-3" value="a" /> No entrega ningún elemento (queda vacío porque ya se agotó)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los generadores no se reinician automáticamente.">
            <input type="radio" name="q-m12-4-3" value="b" /> Se reinicia automáticamente desde el primer elemento
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: un for sobre un generador agotado simplemente da 0 vueltas sin lanzar error.">
            <input type="radio" name="q-m12-4-3" value="c" /> Lanza <code>ValueError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-8"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-9"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Los bucles <code>for</code> usan el protocolo iterador: <code>iter()</code>, <code>next()</code> y <code>StopIteration</code>.</li>
          <li><code>yield</code> pausa una función generadora y conserva sus variables locales entre entregas.</li>
          <li>Los generadores evalúan valores bajo demanda (<code>O(1)</code> en memoria) y permiten encadenar pipelines.</li>
          <li>Un generador es de un solo uso: una vez agotado, no se rebobina.</li>
          <li>Usa <code>next(gen, defecto)</code> si extraes valores manualmente para evitar <code>StopIteration</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m12-leccion-5">Lección 5: Recursividad</a> aprenderás a resolver
          problemas anidados dividiéndolos en subproblemas idénticos más pequeños con caso base y memoización.
        </p>
      </section>
`
  },
  {
    id: "m12-leccion-5",
    v: 2,
    title: "Lección 5. Recursividad",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 5: Recursividad</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-leccion-3">Decoradores</a> y <a href="#m7-leccion-1">Pila de llamadas</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Diseñar funciones recursivas combinando un <strong>caso base</strong> alcanzable y un <strong>paso recursivo</strong>.</li>
            <li>Diagnosticar <code>RecursionError</code> cuando falta el caso base o el argumento no converge hacia él.</li>
            <li>Acelerar recursiones repetitivas con memoización mediante <code>@functools.lru_cache</code>.</li>
            <li>Decidir cuándo la recursividad aporta claridad (estructuras anidadas/árboles) frente a un bucle iterativo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina una caja que contiene sobres y otras cajas más pequeñas adentro, a una profundidad desconocida: un bucle
        <code>for</code> simple solo abre el primer nivel. La <strong>recursividad</strong> —una función que se llama a sí
        misma sobre una versión más pequeña del problema— resuelve estructuras anidadas en apenas cinco líneas limpias.
      </p>

      <h2>1. Caso base y paso recursivo</h2>
      <p>
        Toda función recursiva correcta necesita exactamente dos piezas: un <strong>caso base</strong> que responde de
        inmediato sin volver a llamarse (por ejemplo <code>factorial(0) == 1</code>), y un <strong>paso recursivo</strong>
        que reduce el problema acercándolo al caso base (<code>n * factorial(n - 1)</code>). Cada llamada apila un marco
        nuevo en la pila de llamadas (<em>call stack</em>) hasta tocar el caso base y luego regresa resolviendo los
        resultados pendientes hacia arriba.
      </p>

      <div id="m12-rec-viz" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-5-a">¿Qué resultado devuelve <code>factorial(4)</code> y cuántas veces se llama a <code>factorial</code> en total (incluyendo el caso base <code>0</code>)?</label>
          <textarea id="pred-m12-5-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Devuelve <code>24</code> (<code>4 * 3 * 2 * 1 * 1</code>) tras 5 llamadas (<code>4, 3, 2, 1, 0</code>).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="factorial_trazado.py">
        <textarea class="code-editor" spellcheck="false">def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("factorial(4) =", factorial(4))
print("factorial(0) =", factorial(0))</textarea>
      </div>

      <h2>2. Memoización con <code>@lru_cache</code> y estructuras anidadas</h2>
      <p>
        Una recursión ingenua como Fibonacci recalcula los mismos subproblemas millones de veces. Aplicando el decorador
        estándar <code>@lru_cache(maxsize=None)</code> de <code>functools</code>, Python guarda en caché el resultado de
        cada argumento ya calculado y transforma un algoritmo exponencial en lineal en una sola línea. Además, la
        recursividad brilla al recorrer listas o diccionarios anidados de profundidad arbitraria, donde la solución
        iterativa sería mucho más verbosa.
      </p>

      <div class="code-playground" data-filename="fibonacci_memo.py">
        <textarea class="code-editor" spellcheck="false">from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("fib(10) =", fib(10))
print("fib(30) =", fib(30))</textarea>
      </div>

      <div class="code-playground" data-filename="aplanar_anidado.py">
        <textarea class="code-editor" spellcheck="false">def aplanar(datos):
    """Aplana listas anidadas de cualquier profundidad."""
    salida = []
    for elem in datos:
        if isinstance(elem, list):
            salida.extend(aplanar(elem))
        else:
            salida.append(elem)
    return salida

print(aplanar([1, [2, [3, 4]], 5]))</textarea>
      </div>

      <h2>3. Límite de pila y error <code>RecursionError</code></h2>
      <p>
        Para evitar que una recursión infinita agote la memoria del computador, Python impone un límite por defecto de
        ~1.000 llamadas anidadas. Si olvidas el caso base o llamas con un valor que se aleja de él, Python 3.12 detiene
        la ejecución con <code>RecursionError</code>.
      </p>

      <div class="code-playground" data-filename="error_recursion.py" data-expected-error="RecursionError">
        <textarea class="code-editor" spellcheck="false">def contar_sin_fin(n):
    return contar_sin_fin(n + 1)

contar_sin_fin(1)</textarea>
      </div>

      <p>
        Pensar de manera recursiva consiste en hacerse dos preguntas ordenadas antes de escribir una sola línea de código:
        cuál es el caso más pequeño posible cuya respuesta conozco de inmediato sin subdividir nada, y cómo puedo reducir
        cualquier caso más grande a uno o más subproblemas de la misma forma que estén estrictamente más cerca de ese
        caso trivial. Cuando ambas respuestas son claras, el código recursivo suele resultar sorprendentemente breve y
        refleja directamente la definición matemática o estructural del problema.
      </p>
      <p>
        En la práctica profesional, el criterio clave es saber elegir entre iteración y recursividad. Para recorrer una
        lista plana, sumar precios o contar turnos, un bucle tradicional es más rápido, usa memoria constante y jamás
        corre riesgo de desbordar la pila de llamadas. En cambio, cuando trabajas con datos jerárquicos de profundidad
        desconocida —como carpetas dentro de carpetas, categorías con subcategorías, expresiones aritméticas o lotes de
        transferencias anidadas— la recursividad elimina la necesidad de administrar pilas manuales y deja el código
        mucho más legible.
      </p>
      <p>
        Finalmente, cuando un problema recursivo repite exactamente los mismos subproblemas una y otra vez, combinar la
        recursividad con memoización mediante caché automática te ofrece lo mejor de ambos mundos: la claridad de la
        definición recursiva junto con la velocidad de recordar resultados ya calculados. Antes de elegir recursividad en un problema nuevo, dibuja dos o tres niveles del árbol de llamadas en papel: si ves una estructura naturalmente jerárquica o una recurrencia con subproblemas repetidos que puedes memorizar, la solución recursiva será elegante y segura. En cambio, si el dibujo muestra una sola línea recta sin ramificaciones de miles de pasos, un bucle iterativo directo evitará el costo de apilar marcos y el riesgo de alcanzar el límite máximo de recursión.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>aplanar_anidado.py</code>, agrega un nivel extra de anidación (por ejemplo <code>[[[6]]]</code>) y
          comprueba que la misma función de 7 líneas lo resuelve sin cambiar nada.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar el caso base o no acercarse a él</div>
        <p>
          Una función recursiva sin caso base alcanzable detiene el programa en Python 3.12 con:
        </p>
        <pre><code>RecursionError: maximum recursion depth exceeded</code></pre>
        <p>
          Antes de ejecutar cualquier función recursiva, comprueba siempre qué entrada detiene la recursión y si cada
          llamada reduce estrictamente el tamaño del problema.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar recursividad para un recorrido lineal enorme</div>
        <p>
          Sumar una lista plana de 5.000 números con recursividad rompe el límite de pila de Python. Usa bucles
          <code>for</code> para recorridos lineales simples y reserva la recursividad para árboles, carpetas o listas
          anidadas.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué dos elementos son obligatorios en toda función recursiva que termina?</p>
          <label class="quiz-option" data-feedback="Incorrecto: los bucles while no son obligatorios en recursividad.">
            <input type="radio" name="q-m12-5-1" value="a" /> Un bucle <code>while</code> y un <code>break</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Necesitas un caso base que detenga la recursión y un paso recursivo que reduzca el problema hacia él.">
            <input type="radio" name="q-m12-5-1" value="b" /> Un caso base y un paso recursivo que se acerque al caso base
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: las variables globales no son necesarias ni recomendables en recursividad.">
            <input type="radio" name="q-m12-5-1" value="c" /> Una variable global y un diccionario
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M11) ¿Qué estructura es ideal para comprobar pertenencia <code>x in vistos</code> en tiempo constante <code>O(1)</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Un conjunto (set) comprueba pertenencia en O(1) promedio.">
            <input type="radio" name="q-m12-5-2" value="a" /> Un conjunto (<code>set</code>)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: buscar en una lista recorre elemento por elemento en O(n).">
            <input type="radio" name="q-m12-5-2" value="b" /> Una lista (<code>list</code>)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: una tupla también busca linealmente en O(n).">
            <input type="radio" name="q-m12-5-2" value="c" /> Una tupla (<code>tuple</code>)
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué ventaja inmediata aporta decorar Fibonacci recursivo con <code>@lru_cache(maxsize=None)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: @lru_cache no elimina la necesidad del caso base.">
            <input type="radio" name="q-m12-5-3" value="a" /> Permite borrar el caso base
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: convierte resultados en caché, no en un generador.">
            <input type="radio" name="q-m12-5-3" value="b" /> Convierte la función en un generador con <code>yield</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Memoriza resultados ya calculados y evita recalcular subproblemas repetidos.">
            <input type="radio" name="q-m12-5-3" value="c" /> Almacena resultados previos evitando recalcular las mismas llamadas
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-10"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-e12-11"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>La recursividad resuelve un problema dividiéndolo en versiones más pequeñas de sí mismo.</li>
          <li>Toda función recursiva requiere un caso base alcanzable y un paso que reduzca el problema.</li>
          <li>Sin caso base (o si la profundidad supera ~1.000 niveles), Python lanza <code>RecursionError</code>.</li>
          <li><code>@functools.lru_cache</code> memoriza resultados repetidos y acelera drásticamente recursiones con solapamiento.</li>
          <li>Prefiere bucles <code>for</code> para recorridos planos y recursividad para datos anidados o árboles.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Repasa tus insignias en el <a href="#m12-resumen">Resumen del Módulo 12</a> y luego
          construye el <a href="#m12-proyecto-4">Proyecto Integrador 4: Mini Banco</a> como puente hacia el Módulo 13.
        </p>
      </section>
`
  },
  {
    id: "m12-resumen",
    title: "Resumen del Módulo 12",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 12</h1>
      <p>
        Con este módulo completaste el bloque fundamental de Python (Módulos 0 a 12) dominando las herramientas más
        potentes alrededor de las funciones. Aprendiste que las funciones son objetos de primera clase que pueden
        guardarse en tablas de despacho o escribirse de forma breve con <code>lambda</code>, comprendiste el orden de
        resolución <strong>LEGB</strong> y cómo los <strong>closures</strong> con <code>nonlocal</code> encapsulan estado
        privado.
      </p>
      <p>
        También construiste <strong>decoradores</strong> reutilizables con <code>@functools.wraps</code>, diseñaste
        <strong>generadores</strong> perezosos con <code>yield</code> para procesar datos en memoria constante
        <code>O(1)</code> y aplicaste <strong>recursividad</strong> con caso base y <code>@lru_cache</code> para
        estructuras anidadas.
      </p>

      <h2>Insignias del Módulo 12</h2>
      <div id="m12-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m12-b1"><div class="mod-badge-title">⚡ Funcional</div><div class="mod-badge-desc">Lección 1 o E12.1 y E12.2.</div></div>
        <div class="mod-badge" data-badge-id="m12-b2"><div class="mod-badge-title">🧠 Recordador</div><div class="mod-badge-desc">Lección 2 o E12.3 y E12.4.</div></div>
        <div class="mod-badge" data-badge-id="m12-b3"><div class="mod-badge-title">🎁 Decorador</div><div class="mod-badge-desc">Lección 3 o E12.5 a E12.7.</div></div>
        <div class="mod-badge" data-badge-id="m12-b4"><div class="mod-badge-title">🦥 Perezoso (en el buen sentido)</div><div class="mod-badge-desc">Lección 4 o E12.8 y E12.9.</div></div>
        <div class="mod-badge" data-badge-id="m12-b5"><div class="mod-badge-title">🌀 Recursión controlada</div><div class="mod-badge-desc">Lección 5 o E12.10 y E12.11.</div></div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 12</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m12-cheatsheet-print">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m12-cheatsheet-download">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Concepto</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td><code>lambda</code></td><td><code>sorted(l, key=lambda x: x[1])</code></td><td>Función anónima breve de una expresión.</td></tr>
          <tr><td><span lang="en">Closure</span> + <code>nonlocal</code></td><td><code>nonlocal cuenta</code></td><td>Reasigna una variable del ámbito envolvente.</td></tr>
          <tr><td>Decorador</td><td><code>@wraps(fn)</code> + <code>@mi_deco</code></td><td>Envuelve funciones conservando metadatos.</td></tr>
          <tr><td>Generador</td><td><code>yield valor</code></td><td>Produce elementos bajo demanda en memoria <code>O(1)</code>.</td></tr>
          <tr><td>Recursividad + caché</td><td><code>@lru_cache(maxsize=None)</code></td><td>Resuelve problemas anidados sin recalcular subproblemas.</td></tr>
        </tbody>
      </table>

      <h2>Errores típicos para recordar</h2>
      <ul>
        <li>Pasar <code>fn()</code> con paréntesis en vez de <code>fn</code> y disparar <code>TypeError: ... is not callable</code>.</li>
        <li>Olvidar <code>nonlocal</code> en un <span lang="en">closure</span> (<code>UnboundLocalError</code>) o <code>return</code> en un decorador (devuelve <code>None</code>).</li>
        <li>Reutilizar un generador agotado o llamar a <code>next()</code> sin defecto (<code>StopIteration</code>).</li>
        <li>Omitir el caso base en una función recursiva (<code>RecursionError</code>).</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final antes de pasar al Proyecto Integrador 4.</p>

      <div id="mod12-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Qué significa que las funciones son ciudadanos de primera clase?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q1" value="a" /> Que solo existen en módulos.</label><label class="quiz-option"><input type="radio" name="m12q1" value="b" /> Que pueden asignarse a variables, guardarse en colecciones y pasarse como argumentos.</label><label class="quiz-option"><input type="radio" name="m12q1" value="c" /> Que no aceptan parámetros.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Cuántas expresiones puede contener el cuerpo de una función <code>lambda</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q2" value="a" /> Una sola expresión.</label><label class="quiz-option"><input type="radio" name="m12q2" value="b" /> Hasta 5 sentencias.</label><label class="quiz-option"><input type="radio" name="m12q2" value="c" /> Cualquier bucle <code>for</code>.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué significa la sigla LEGB?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q3" value="a" /> List, Enum, Global, Bool.</label><label class="quiz-option"><input type="radio" name="m12q3" value="b" /> Loop, Else, Generator, Break.</label><label class="quiz-option"><input type="radio" name="m12q3" value="c" /> Local, Enclosing, Global, Built-in.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Qué palabra clave permite a una función interna modificar una variable del ámbito envolvente (enclosing)?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q4" value="a" /> <code>global</code></label><label class="quiz-option"><input type="radio" name="m12q4" value="b" /> <code>nonlocal</code></label><label class="quiz-option"><input type="radio" name="m12q4" value="c" /> <code>outer</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Para qué sirve <code>@functools.wraps(fn)</code> dentro de un decorador?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q5" value="a" /> Preserva metadatos como <code>__name__</code> y <code>__doc__</code> de la función decorada.</label><label class="quiz-option"><input type="radio" name="m12q5" value="b" /> Acelera los bucles.</label><label class="quiz-option"><input type="radio" name="m12q5" value="c" /> Evita usar <code>*args</code>.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué decorador de <code>functools</code> memoriza resultados de llamadas repetidas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q6" value="a" /> <code>@wraps</code></label><label class="quiz-option"><input type="radio" name="m12q6" value="b" /> <code>@partial</code></label><label class="quiz-option"><input type="radio" name="m12q6" value="c" /> <code>@lru_cache</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. ¿Qué palabra clave convierte una función en un generador perezoso?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q7" value="a" /> <code>return</code></label><label class="quiz-option"><input type="radio" name="m12q7" value="b" /> <code>yield</code></label><label class="quiz-option"><input type="radio" name="m12q7" value="c" /> <code>next</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Qué excepción lanza un iterador cuando ya no quedan más elementos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q8" value="a" /> <code>StopIteration</code></label><label class="quiz-option"><input type="radio" name="m12q8" value="b" /> <code>IndexError</code></label><label class="quiz-option"><input type="radio" name="m12q8" value="c" /> <code>ValueError</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué función de <code>itertools</code> permite tomar los primeros N elementos de un generador infinito?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q9" value="a" /> <code>itertools.cycle</code></label><label class="quiz-option"><input type="radio" name="m12q9" value="b" /> <code>itertools.count</code></label><label class="quiz-option"><input type="radio" name="m12q9" value="c" /> <code>itertools.islice</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué ocurre si una función recursiva no tiene caso base?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q10" value="a" /> Devuelve <code>0</code>.</label><label class="quiz-option"><input type="radio" name="m12q10" value="b" /> Lanza <code>RecursionError</code> al agotar la pila.</label><label class="quiz-option"><input type="radio" name="m12q10" value="c" /> Se convierte en generador.</label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente paso:</strong> Integra todo M0–M12 en el
        <a href="#m12-proyecto-4">Proyecto Integrador 4: Mini Banco</a>, que deja lista la base para el Módulo 13.
      </p>
`
  },
  {
    id: "m12-proyecto-4",
    v: 2,
    title: "Proyecto Integrador 4: Mini Banco",
    isSub: false,
    html: `
      <h1>Módulo 12 · Proyecto Integrador 4: Mini Banco</h1>

      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 40 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-resumen">Módulos 0 a 12 completos</a> (0 conceptos nuevos)</span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar este proyecto podrás:</strong>
          <ul>
            <li>Combinar decoradores (<code>@wraps</code>), clases, <code>lambda</code>, generadores (<code>yield</code>) y recursividad en una sola aplicación.</li>
            <li>Construir las clases base <code>CuentaBancaria</code> y <code>MiniBanco</code> con <code>moneda="CLP"</code> compatibles con el Módulo 13.</li>
            <li>Validar operaciones bancarias lanzando <code>ValueError</code> sin duplicar condicionales en cada método.</li>
            <li>Filtrar movimientos perezosamente con <code>yield</code> y sumar lotes de transferencias anidadas de forma recursiva.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Este proyecto cierra el bloque base M0–M12 y construye los cimientos del <strong>Mini Banco</strong> que seguirás
        expandiendo a partir del Módulo 13 con POO avanzada. No introduce ninguna sintaxis nueva: reúne clases,
        excepciones, decoradores, <code>lambda</code>, generadores y recursividad en tres etapas progresivas y verificables.
      </p>

      <h2>1. Decorador de validación y clase <code>CuentaBancaria</code></h2>
      <p>
        En un banco, tanto depositar como retirar exigen que el monto sea estrictamente positivo. En lugar de repetir el
        mismo <code>if monto &lt;= 0: raise ValueError(...)</code> en cada método, creamos el decorador
        <code>@exigir_monto_positivo</code> usando <code>@wraps(fn)</code>. La clase
        <code>CuentaBancaria(titular, saldo=0, moneda="CLP")</code> adopta la misma convención <code>moneda="CLP"</code>
        que <code>Dinero</code> en el Módulo 13 para facilitar su evolución futura.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m12-p4-a">Si decoras <code>depositar(self, monto)</code> con <code>@exigir_monto_positivo</code> y llamas a <code>cuenta.depositar(5000)</code>, ¿qué argumento recibe <code>wrapper</code> en primer lugar?</label>
          <textarea id="pred-m12-p4-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> En un método de instancia, el primer parámetro es siempre <code>self</code> y el segundo es <code>monto</code>: <code>def wrapper(self, monto):</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="mini_banco_etapa1.py">
        <textarea class="code-editor" spellcheck="false">from functools import wraps

def exigir_monto_positivo(fn):
    @wraps(fn)
    def wrapper(self, monto):
        if monto <= 0:
            raise ValueError("El monto debe ser positivo")
        return fn(self, monto)
    return wrapper


class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda
        self.movimientos = []

    @exigir_monto_positivo
    def depositar(self, monto):
        self.saldo += monto
        self.movimientos.append(monto)
        return self.saldo


c = CuentaBancaria("Camila", 10000)
print("Nuevo saldo:", c.depositar(5000), c.moneda)</textarea>
      </div>

      <h2>2. Coordinación en <code>MiniBanco</code> y ranking con <code>lambda</code></h2>
      <p>
        La clase <code>MiniBanco</code> agrupa cuentas en un diccionario <code>self.cuentas</code> (composición), coordina
        transferencias atómicas (solo deposita en el destino si el retiro en origen tiene éxito) y genera un ranking
        ordenado de mayor a menor saldo usando <code>sorted(..., key=lambda c: c.saldo, reverse=True)</code> sin alterar
        el diccionario original.
      </p>

      <div class="code-playground" data-filename="mini_banco_etapa2.py">
        <textarea class="code-editor" spellcheck="false">class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda


class MiniBanco:
    def __init__(self):
        self.cuentas = {}

    def abrir_cuenta(self, titular, saldo=0):
        self.cuentas[titular] = CuentaBancaria(titular, saldo)

    def ranking_por_saldo(self):
        ordenadas = sorted(self.cuentas.values(), key=lambda c: c.saldo, reverse=True)
        return [(c.titular, c.saldo) for c in ordenadas]


banco = MiniBanco()
banco.abrir_cuenta("Ana", 12000)
banco.abrir_cuenta("Mateo", 25000)
print("Ranking:", banco.ranking_por_saldo())</textarea>
      </div>

      <h2>3. Auditoría perezosa con <code>yield</code> y lotes anidados recursivos</h2>
      <p>
        Para cerrar la base del banco, un generador <code>filtrar_movimientos(movs, minimo)</code> entrega con
        <code>yield</code> solo los movimientos cuyo valor absoluto supera o iguala un umbral de auditoría, mientras que
        una función recursiva <code>sumar_lotes(datos)</code> totaliza transferencias agrupadas en listas anidadas de
        cualquier profundidad.
      </p>

      <div class="code-playground" data-filename="mini_banco_etapa3.py">
        <textarea class="code-editor" spellcheck="false">def filtrar_movimientos(movimientos, minimo):
    for m in movimientos:
        if abs(m) >= minimo:
            yield m

def sumar_lotes(datos):
    total = 0
    for elem in datos:
        if isinstance(elem, list):
            total += sumar_lotes(elem)
        else:
            total += elem
    return total

print("Grandes:", list(filtrar_movimientos([500, -3000, 1200, 5000], 2000)))
print("Total lotes:", sumar_lotes([1000, [2000, [500, 500]], 1000]))</textarea>
      </div>

      <p>
        Este proyecto integrador marca el cierre completo de los fundamentos de Python y sirve como puente directo hacia
        el siguiente bloque del libro. Fíjate en cómo cada decisión de diseño fue pensada para crecer sin reescribir lo
        que ya funciona: el decorador de validación protege las operaciones monetarias en un único lugar; la clase de
        cuenta concentra el estado individual de cada cliente con su moneda y su lista de movimientos; el banco coordina
        múltiples cuentas mediante composición y consultas ordenadas; y las herramientas de auditoría trabajan de forma
        perezosa y recursiva sobre historiales complejos.
      </p>
      <p>
        Al estructurar el desarrollo en tres etapas verificables por separado, puedes validar primero que el decorador y
        la cuenta individual bloqueen montos inválidos y conserven sus metadatos; luego comprobar que las transferencias
        entre cuentas mantengan intacto el balance total del banco incluso ante intentos sin fondos; y finalmente añadir
        la capa de análisis con generadores y suma recursiva de lotes anidados.
      </p>
      <p>
        Cuando pases al Módulo 13 de programación orientada a objetos avanzada, retomarás esta misma arquitectura de Mini
        Banco para proteger los saldos internos con propiedades, modelar montos con objetos de dinero que se suman y
        comparan mediante métodos mágicos, y extender distintos tipos de cuentas con contratos estrictos. Completar estas
        tres etapas con todas las pruebas en verde te garantiza una base sólida para dar ese salto sin fricciones. Tómate unos minutos al concluir cada etapa para ejecutar tus propias pruebas borde: intenta depositar cero pesos, retirar más dinero del disponible, transferir entre cuentas distintas, filtrar una lista vacía con tu generador y sumar lotes profundamente anidados. Verificar tanto los caminos exitosos como los rechazos controlados consolida todo lo aprendido desde el primer módulo y deja tu Mini Banco listo para crecer con garantías reales. Recuerda también que la separación entre validación en decoradores, estado en instancias, consultas funcionales con ordenamiento y procesamiento perezoso con generadores refleja la arquitectura real de servicios profesionales en Python. Una vez que superes las tres etapas del proyecto y revises la rúbrica de cinco ítems, estarás preparado para incorporar propiedades, operadores sobrecargados y contratos abstractos en el siguiente módulo sin tener que descartar ni una sola pieza de tu diseño actual.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>mini_banco_etapa3.py</code>, pasa una lista vacía <code>[]</code> tanto a
          <code>filtrar_movimientos</code> como a <code>sumar_lotes</code> y confirma que ambos casos borde devuelven
          <code>[]</code> y <code>0</code> sin fallar.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>self</code> al decorar métodos de una clase</div>
        <p>
          Si tu decorador define <code>def wrapper(monto):</code> sin incluir <code>self</code> (o
          <code>*args, **kwargs</code>), al llamar a <code>cuenta.depositar(1000)</code> recibirás
          <code>TypeError: ... wrapper() takes 1 positional argument but 2 were given</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: acreditar al destino antes de comprobar saldo en origen</div>
        <p>
          En una transferencia bancaria, descuenta siempre del origen <em>primero</em> (lanzando <code>ValueError</code>
          si no hay fondos suficientes) y solo entonces deposita en el destino, evitando crear dinero de la nada.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. Al decorar un método de instancia <code>depositar(self, monto)</code>, ¿qué firma de <code>wrapper</code> recibe correctamente la instancia y el monto?</p>
          <label class="quiz-option" data-feedback="¡Correcto! wrapper(self, monto) (o *args, **kwargs) recibe tanto la instancia como el monto.">
            <input type="radio" name="q-m12-p4-1" value="a" /> <code>def wrapper(self, monto):</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: falta el parámetro self que Python pasa automáticamente.">
            <input type="radio" name="q-m12-p4-1" value="b" /> <code>def wrapper(monto):</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: sin argumentos no puede recibir ni self ni monto.">
            <input type="radio" name="q-m12-p4-1" value="c" /> <code>def wrapper():</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M12) ¿Por qué conviene usar <code>yield</code> en <code>filtrar_movimientos</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: yield no ordena los elementos.">
            <input type="radio" name="q-m12-p4-2" value="a" /> Ordena automáticamente los montos de mayor a menor
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: yield devuelve un generador, no un diccionario.">
            <input type="radio" name="q-m12-p4-2" value="b" /> Convierte los movimientos en un diccionario JSON
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Entrega los movimientos filtrados uno a uno bajo demanda sin duplicar listas grandes en memoria.">
            <input type="radio" name="q-m12-p4-2" value="c" /> Produce resultados bajo demanda sin construir una lista completa en memoria
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. En <code>MiniBanco.transferir(origen, destino, monto)</code>, ¿qué debe ocurrir si la cuenta de origen no tiene saldo suficiente?</p>
          <label class="quiz-option" data-feedback="Incorrecto: acreditar al destino sin descontar del origen rompe el balance del banco.">
            <input type="radio" name="q-m12-p4-3" value="a" /> Depositar en el destino y dejar el origen en negativo
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Debe lanzar ValueError antes de modificar el saldo del destino.">
            <input type="radio" name="q-m12-p4-3" value="b" /> Lanzar <code>ValueError</code> y no modificar el saldo de ninguna cuenta
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar la cuenta destruiría los datos del cliente.">
            <input type="radio" name="q-m12-p4-3" value="c" /> Eliminar la cuenta del diccionario
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Construye el Mini Banco en 3 etapas</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m12-p4-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m12-p4-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m12-p4-3"></div>

      <section class="lesson-summary-box">
        <h2>Rúbrica de autoevaluación (5 ítems)</h2>
        <ul>
          <li>Mi decorador conserva <code>__name__</code> con <code>@wraps(fn)</code> y bloquea montos <code>&lt;= 0</code> con <code>ValueError</code>.</li>
          <li><code>CuentaBancaria</code> y <code>MiniBanco</code> mantienen <code>moneda="CLP"</code> y métodos limpios compatibles con M13.</li>
          <li><code>ranking_por_saldo()</code> usa <code>sorted()</code> con <code>lambda</code> sin mutar el registro de cuentas.</li>
          <li><code>filtrar_movimientos()</code> usa <code>yield</code> perezoso y maneja listas vacías sin fallar.</li>
          <li><code>sumar_lotes()</code> maneja listas anidadas de cualquier profundidad con caso base claro.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Ya tienes la base del Mini Banco lista. En el
          <a href="#m13-leccion-1">Módulo 13 · Lección 1: POO Avanzada</a> lo extenderás con encapsulamiento,
          <code>@property</code>, <code>Dinero</code> y métodos mágicos.
        </p>
      </section>
`
  }
];
