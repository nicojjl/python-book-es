window.MOD12_DATA = [
  {
    id: "m12-leccion-1",
    title: "Lección 1. Funciones como objetos",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 1: Funciones como objetos de primera clase</h1>
      <p>
        En muchos lenguajes clásicos, los datos (números, cadenas, estructuras) viven en un mundo y las funciones viven en otro distinto: los datos pueden guardarse en variables o pasarse como argumentos, mientras que las funciones solo sirven para ser llamadas. Si alguna vez intentaste diseñar un menú con diez operaciones distintas o un sistema de ordenamiento configurable, probablemente terminaste escribiendo una cadena interminable de <code>if / elif / else</code> que resulta difícil de leer y todavía más difícil de ampliar cuando aparece una nueva operación.
      </p>
      <p>
        En Python esa separación no existe. Cuando escribes <code>def saludar():</code>, el intérprete no solo registra un bloque de instrucciones: crea un <strong>objeto función en memoria</strong> y pega la etiqueta <code>saludar</code> a ese objeto, exactamente igual que cuando escribes <code>x = 42</code>. Por eso se dice que en Python las funciones son <strong>ciudadanos de primera clase</strong> (<em>first-class objects</em>): pueden asignarse a otras variables, almacenarse dentro de listas o diccionarios, pasarse como argumento a otras funciones y devolverse como resultado.
      </p>

      <h2>1.1 Referenciar una función frente a invocarla</h2>
      <p>
        La distinción más importante de esta lección cabe en dos caracteres: los paréntesis <code>()</code>. Escribir <code>saludar</code> sin paréntesis evalúa el <strong>objeto función en sí mismo</strong> (su dirección y metadatos en memoria). En cambio, escribir <code>saludar()</code> ordena al intérprete <strong>ejecutar</strong> el cuerpo de la función y devolver su valor de retorno. Confundir ambos conceptos es el origen de muchos errores sutiles al programar en estilo funcional.
      </p>

      <div class="code-playground" data-filename="funciones_como_objetos.py">
        <textarea class="code-editor" spellcheck="false">def aplicar_iva(monto: float) -> float:
    """Devuelve el monto con un 19% de IVA incluido."""
    return round(monto * 1.19, 2)

# Referencia al objeto función (SIN paréntesis)
calculador = aplicar_iva

print("Nombre interno:", calculador.__name__)
print("Documentación:", calculador.__doc__)
print("¿Es invocable?:", callable(calculador))
print("Resultado:", calculador(10000))</textarea>
      </div>

      <p>
        Analicemos qué ocurrió en memoria línea por línea. En la primera línea, <code>def aplicar_iva(...)</code> construye un objeto de clase <code>function</code> en el <em>heap</em> y le asigna atributos internos como <code>__name__</code> y <code>__doc__</code>. Cuando ejecutamos <code>calculador = aplicar_iva</code> sin paréntesis, no se calcula ningún IVA ni se duplica el código: simplemente creamos una segunda etiqueta que apunta al mismo objeto función.
      </p>
      <p>
        Al inspeccionar <code>calculador.__name__</code>, Python responde <code>"aplicar_iva"</code> porque el nombre pertenece al objeto, no a la variable que lo referencia. La función incorporada <code>callable(obj)</code> confirma si un objeto soporta el protocolo de llamada <code>()</code>, devolviendo <code>True</code> para funciones, métodos y clases, y <code>False</code> para números o cadenas. Finalmente, <code>calculador(10000)</code> sí incluye paréntesis y dispara la ejecución real.
      </p>

      <div class="callout">
        <div class="callout-title">Trampa clásica: olvidar o sobrar paréntesis</div>
        <p>Si escribes <code>calculador = aplicar_iva()</code> en lugar de <code>calculador = aplicar_iva</code>, Python intenta ejecutar la función en ese instante (lanzando <code>TypeError</code> si faltan argumentos) y guarda el <em>resultado</em>, no la función. Recuerda siempre: sin paréntesis transportas la herramienta; con paréntesis la usas.</p>
      </div>

      <h2>1.2 Tablas de despacho (<em>dispatch tables</em>) con diccionarios</h2>
      <p>
        Una aplicación inmediata y muy limpia de las funciones como objetos es reemplazar cadenas largas de <code>if / elif</code> por un diccionario que asocie comandos (claves) con funciones (valores). Este patrón se conoce en ingeniería de software como <strong>tabla de despacho</strong> (<em>dispatch table</em>): ofrece búsqueda en tiempo promedio O(1) y permite añadir operaciones nuevas agregando solo una entrada al diccionario, sin tocar la lógica de control.
      </p>

      <div class="code-playground" data-filename="dispatch_table.py">
        <textarea class="code-editor" spellcheck="false">def sumar(a, b):
    return a + b

def restar(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

operaciones = {
    "sumar": sumar,
    "restar": restar,
    "multiplicar": multiplicar,
}

for nombre in ["sumar", "multiplicar", "dividir"]:
    fn = operaciones.get(nombre)
    if fn is not None:
        print(f"{nombre}(8, 3) = {fn(8, 3)}")
    else:
        print(f"Operación desconocida: {nombre}")</textarea>
      </div>

      <p>
        Observa cómo el diccionario <code>operaciones</code> guarda referencias directas a las funciones sin ejecutarlas. Dentro del bucle, <code>operaciones.get(nombre)</code> devuelve la función correspondiente o <code>None</code> si el comando no existe, evitando un <code>KeyError</code>. Solo cuando comprobamos <code>if fn is not None:</code> invocamos <code>fn(8, 3)</code>. Si mañana tu aplicación necesita <code>potencia</code> o <code>modulo</code>, basta con definir la función y registrarla en el diccionario.
      </p>

      <h2>1.3 Funciones de orden superior y expresiones <code>lambda</code></h2>
      <p>
        Una <strong>función de orden superior</strong> (<em>higher-order function</em>) es aquella que recibe otra función como argumento o devuelve una función como resultado. Ya usaste varias sin darte cuenta: <code>sorted()</code>, <code>min()</code>, <code>max()</code>, <code>map()</code> y <code>filter()</code> aceptan una función de transformación mediante el parámetro <code>key</code>. Cuando la función que necesitas pasar es muy corta y solo se usará una vez, Python ofrece las expresiones <strong><code>lambda</code></strong>: funciones anónimas de una sola expresión que devuelven su resultado automáticamente sin escribir <code>return</code>.
      </p>

      <div class="code-playground" data-filename="orden_superior_lambda.py">
        <textarea class="code-editor" spellcheck="false">productos = [
    {"nombre": "Teclado", "precio": 45000, "stock": 12},
    {"nombre": "Mouse", "precio": 18000, "stock": 35},
    {"nombre": "Monitor", "precio": 195000, "stock": 4},
]

por_precio = sorted(productos, key=lambda p: p["precio"])
mas_caro = max(productos, key=lambda p: p["precio"])

for item in por_precio:
    print(f"{item['nombre']}: CLP {item['precio']:,}")
print("Más caro:", mas_caro["nombre"])</textarea>
      </div>

      <p>
        En este listado, <code>sorted()</code> no sabe cómo comparar dos diccionarios directamente: si intentaras ejecutar <code>sorted(productos)</code> sin <code>key</code>, Python lanzaría un error inmediato porque el operador <code>&lt;</code> no está definido entre diccionarios. Al pasar <code>key=lambda p: p["precio"]</code>, le entregas una regla de extracción: por cada diccionario <code>p</code>, Python evalúa <code>p["precio"]</code> y usa ese número como criterio de ordenamiento.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: ordenar diccionarios sin key</span><span>Traceback</span></div>
        <pre><code>Traceback (most recent call last):
  File "orden.py", line 1, in &lt;module&gt;
    sorted([{"precio": 20}, {"precio": 10}])
TypeError: '&lt;' not supported between instances of 'dict' and 'dict'</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Cuándo usar <code>def</code> en vez de <code>lambda</code> (PEP 8)</div>
        <p>Las expresiones <code>lambda</code> están limitadas a una sola expresión (no admiten sentencias como <code>for</code>, <code>try</code> ni asignaciones clásicas) y su <code>__name__</code> siempre aparece como <code>&lt;lambda&gt;</code> en los tracebacks. PEP 8 recomienda <strong>nunca</strong> asignar una lambda a una variable (<code>doble = lambda x: x * 2</code>); si la función merece un nombre, defínela con <code>def</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Nota de arquitectura: pruebas y extensibilidad</div>
        <p>Pasar funciones como argumentos (inyección de comportamiento) permite desacoplar tu código: una función de procesamiento de pagos puede recibir la función de validación como parámetro, haciendo que probarla en <code>unittest</code> sea trivial sin tocar la lógica interna.</p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e12-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-2"></div>
    `
  },
  {
    id: "m12-leccion-2",
    title: "Lección 2. Alcance (LEGB) y closures",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 2: Alcance (LEGB) y <em>closures</em></h1>
      <p>
        A medida que tus programas crecen y aparecen funciones dentro de otras funciones o módulos con decenas de variables, surge una pregunta inevitable: cuando escribes el nombre <code>x</code> dentro de una función, ¿de dónde saca Python su valor? Si existe una variable <code>x</code> afuera y otra <code>x</code> adentro, ¿cuál gana y qué pasa si intentas modificar la de afuera?
      </p>
      <p>
        Entender las reglas de <strong>alcance (<em>scope</em>)</strong> es indispensable para evitar errores fantasma donde una variable cambia en un lugar inesperado o lanza un misterioso <code>UnboundLocalError</code> justo cuando pensabas que estabas leyendo una variable global. Además, comprender el alcance envolvente te abrirá la puerta a los <strong><em>closures</em></strong> (clausuras), la pieza exacta que hace posibles los decoradores en la lección siguiente.
      </p>

      <h2>2.1 La regla LEGB: el orden de búsqueda de Python</h2>
      <p>
        Cada vez que Python necesita resolver un nombre de variable, busca en exactamente cuatro niveles en un orden estricto conocido por el acrónimo <strong>LEGB</strong>:
      </p>
      <ul>
        <li><strong>L — Local:</strong> nombres definidos dentro de la función actual (parámetros y asignaciones locales).</li>
        <li><strong>E — Enclosing (Envolvente):</strong> nombres definidos en cualquier función externa que envuelva a la función actual (funciones anidadas).</li>
        <li><strong>G — Global:</strong> nombres definidos en el nivel superior del módulo (archivo <code>.py</code> actual).</li>
        <li><strong>B — Built-in:</strong> nombres predefinidos por Python (<code>len</code>, <code>print</code>, <code>range</code>, <code>ValueError</code>).</li>
      </ul>

      <div class="code-playground" data-filename="regla_legb.py">
        <textarea class="code-editor" spellcheck="false">mensaje = "Global"

def externa():
    mensaje = "Enclosing"

    def interna():
        mensaje = "Local"
        print("Desde interna():", mensaje)

    interna()
    print("Desde externa():", mensaje)

externa()
print("Desde el módulo:", mensaje)</textarea>
      </div>

      <p>
        En este programa coexisten tres variables llamadas <code>mensaje</code>, pero ninguna pisa a la otra porque viven en espacios de nombres completamente independientes. Cuando <code>interna()</code> imprime <code>mensaje</code>, Python encuentra la etiqueta en el nivel <strong>Local</strong> y detiene la búsqueda de inmediato. Al salir de <code>interna()</code>, su marco de ejecución desaparece y <code>externa()</code> sigue viendo su propia variable <strong>Enclosing</strong>; por último, el módulo conserva intacta su variable <strong>Global</strong>.
      </p>

      <div id="m12-legb-viz" class="viz-card"></div>

      <h2>2.2 El error <code>UnboundLocalError</code>, <code>global</code> y <code>nonlocal</code></h2>
      <p>
        Un detalle que sorprende a casi todo programador en Python es que el alcance de una variable se determina en <strong>tiempo de compilación de la función</strong>, no línea por línea durante la ejecución. Si dentro de una función existe una asignación a <code>contador</code> (por ejemplo <code>contador += 1</code>), Python marca <code>contador</code> como variable <strong>local</strong> para toda la función. Si intentas leer su valor antes de asignarla localmente, Python no busca en el ámbito externo: lanza <code>UnboundLocalError</code>.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: reasignar variable externa sin nonlocal</span><span>Traceback</span></div>
        <pre><code>def crear_contador():
    cuenta = 0
    def incrementar():
        cuenta += 1  # Python asume que 'cuenta' es local
        return cuenta
    return incrementar

c = crear_contador()
c()
# Traceback (most recent call last):
#   File "scope.py", line 4, in incrementar
#     cuenta += 1
# UnboundLocalError: cannot access local variable 'cuenta' where it is not associated with a value</code></pre>
      </div>

      <p>
        Para indicarle explícitamente al intérprete que deseas <strong>reasignar</strong> una variable del ámbito envolvente (y no crear una local nueva), se utiliza la palabra clave <code>nonlocal</code>. Existe también <code>global</code> para modificar variables del nivel del módulo, pero en código profesional conviene evitar <code>global</code> casi siempre porque introduce estado compartido oculto que dificulta probar y depurar el programa.
      </p>

      <h2>2.3 <em>Closures</em>: funciones con memoria propia</h2>
      <p>
        Un <strong><em>closure</em></strong> ocurre cuando una función interna captura y recuerda variables de su función externa (<em>variables libres</em>), incluso después de que la función externa haya terminado su ejecución. En lugar de destruir esas variables al retornar, Python las conserva dentro de celdas especiales accesibles en <code>func.__closure__</code>. Esto permite fabricar funciones configurables con estado privado sin necesidad de escribir una clase completa.
      </p>

      <div class="code-playground" data-filename="closures_contador.py">
        <textarea class="code-editor" spellcheck="false">def crear_contador(inicio: int = 0):
    cuenta = inicio

    def incrementar(paso: int = 1) -> int:
        nonlocal cuenta
        cuenta += paso
        return cuenta

    return incrementar

c_ventas = crear_contador(100)
c_errores = crear_contador(0)

print("Ventas:", c_ventas(), c_ventas(5))
print("Errores:", c_errores(), c_errores())
print("Estado encapsulado en c_ventas:", c_ventas.__closure__[0].cell_contents)</textarea>
      </div>

      <p>
        Observa la potencia de este patrón: <code>c_ventas</code> y <code>c_errores</code> fueron fabricados por la misma función <code>crear_contador</code>, pero cada uno posee su propia celda de memoria independiente. Nadie desde afuera puede corromper accidentalmente la variable <code>cuenta</code> de <code>c_ventas</code> porque no existe en el ámbito global; la única puerta de acceso es llamar a la función devuelta.
      </p>

      <div class="code-playground" data-filename="late_binding_trampa.py">
        <textarea class="code-editor" spellcheck="false"># Trampa clásica: late binding en bucles
malos = [lambda: i for i in range(3)]
print("Late binding (trampa):", [f() for f in malos])

# Solución: capturar el valor actual como parámetro por defecto
buenos = [lambda i=i: i for i in range(3)]
print("Captura inmediata (OK):", [f() for f in buenos])</textarea>
      </div>

      <p>
        En la lista <code>malos</code>, las tres lambdas capturan la <strong>misma variable <code>i</code></strong> del bucle, no su valor en cada vuelta. Cuando finalmente las llamamos, el bucle ya terminó y <code>i</code> vale <code>2</code> para todas. Al escribir <code>lambda i=i: i</code>, el valor por defecto se evalúa en el momento exacto en que se crea cada función, congelando <code>0</code>, <code>1</code> y <code>2</code> por separado.
      </p>

      <div class="callout">
        <div class="callout-title">Nunca sobrescribas nombres Built-in</div>
        <p>Si defines una variable global llamada <code>list = [1, 2, 3]</code> o <code>sum = 10</code>, la regla LEGB encontrará tu variable en el nivel <strong>G</strong> antes que la función nativa en <strong>B</strong>, rompiendo futuras llamadas a <code>list()</code> o <code>sum()</code> con un confuso <code>TypeError: 'list' object is not callable</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">¿Closure o clase?</div>
        <p>Usa un <em>closure</em> cuando necesites encapsular 1 o 2 variables privadas detrás de una sola operación (como un multiplicador, contador o caché simple). Si el objeto necesita múltiples métodos (<code>depositar</code>, <code>retirar</code>, <code>transferir</code>) o inspección clara de atributos, una clase resulta mucho más legible.</p>
      </div>

            <h2>2.4 Inspeccionar espacios de nombres con <code>locals()</code> y <code>globals()</code></h2>
      <p>
        En Python, los espacios de nombres no son cajas negras misteriosas: son diccionarios reales que puedes inspeccionar mientras depuras. Llamar a <code>locals()</code> dentro de una función devuelve un diccionario con las variables locales vigentes en ese instante, mientras que <code>globals()</code> devuelve el diccionario del módulo completo. Entender que cada ámbito se apoya en un diccionario te ayuda a comprender por qué buscar una variable local es rapidísimo (CPython incluso optimiza las locales a un arreglo indexado llamado <em>fast locals</em>).
      </p>
      <p>
        Cuando depures un <em>closure</em> complejo, recuerda además que puedes leer las variables capturadas sin ejecutar la función inspeccionando la tupla <code>fn.__closure__</code> y los nombres libres en <code>fn.__code__.co_freevars</code>. Esta transparencia hace que Python sea mucho más fácil de diagnosticar cuando un valor inesperado aparece dentro de una función anidada.
      </p>
      <div id="m12-scope-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-4"></div>
    `
  },
  {
    id: "m12-leccion-3",
    title: "Lección 3. Decoradores",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 3: Decoradores en profundidad</h1>
      <p>
        Imagina que tienes veinte funciones distintas en una aplicación web o científica y necesitas medir cuánto tarda en ejecutarse cada una, registrar en un log qué argumentos recibieron o verificar si el usuario tiene permisos antes de ejecutarlas. Copiar y pegar el mismo código de temporización o validación al principio y al final de las veinte funciones violaría el principio DRY y convertiría cualquier cambio futuro en una pesadilla de mantenimiento.
      </p>
      <p>
        Los <strong>decoradores</strong> son la respuesta elegante de Python a este problema de <em>intereses transversales</em> (<em>cross-cutting concerns</em>). Aunque la sintaxis con arroba (<code>@mi_decorador</code>) suele parecer mágica al principio, un decorador no es nada nuevo en el lenguaje: es simplemente una <strong>función de orden superior que recibe una función, construye un <em>closure</em> envoltorio (<em>wrapper</em>) alrededor de ella y devuelve esa nueva función</strong>.
      </p>

      <h2>3.1 Desmitificando el <code>@</code>: decoradores a mano</h2>
      <p>
        Antes de usar el símbolo <code>@</code>, conviene construir y aplicar un decorador de forma manual. Cuando escribes <code>@registrar</code> encima de <code>def saludar():</code>, Python ejecuta literalmente la reasignación <code>saludar = registrar(saludar)</code> justo después de definir la función. No hay magia oculta: es azúcar sintáctica pura.
      </p>

      <div class="code-playground" data-filename="decorador_manual.py">
        <textarea class="code-editor" spellcheck="false">def anunciar(func):
    def envoltorio():
        print(f"[INICIO] Ejecutando {func.__name__}...")
        func()
        print(f"[FIN] Terminó {func.__name__}.")
    return envoltorio

def saludar():
    print("¡Hola desde el núcleo de la función!")

# Aplicación manual (exactamente lo que hace @anunciar)
saludar = anunciar(saludar)
saludar()</textarea>
      </div>

      <p>
        Sigamos el rastro de lo que hizo el intérprete. Primero, <code>def anunciar(func)</code> define la fábrica de envoltorios. Cuando llamamos <code>anunciar(saludar)</code>, Python crea una nueva función <code>envoltorio</code> cuyo <em>closure</em> recuerda la referencia original de <code>saludar</code> en el parámetro <code>func</code>. Al reasignar <code>saludar = anunciar(saludar)</code>, el nombre <code>saludar</code> ahora apunta al envoltorio. Por eso, al invocar <code>saludar()</code>, se imprime el mensaje de inicio, luego se ejecuta la función original y por último se imprime el mensaje de cierre.
      </p>

      <h2>3.2 Soportar cualquier firma y preservar metadatos con <code>@functools.wraps</code></h2>
      <p>
        El decorador anterior tiene tres limitaciones graves en el mundo real: falla si la función decorada recibe argumentos, descarta su valor de retorno (devolviendo <code>None</code>) y borra los metadatos originales (<code>saludar.__name__</code> pasa a ser <code>"envoltorio"</code> y <code>__doc__</code> se pierde). La plantilla profesional de todo decorador en Python resuelve los tres problemas a la vez usando <code>*args, **kwargs</code>, capturando y retornando el resultado, y aplicando <code>@functools.wraps(func)</code> sobre el envoltorio.
      </p>

      <div class="code-playground" data-filename="decorador_profesional.py">
        <textarea class="code-editor" spellcheck="false">import functools
import time

def medir_tiempo(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        inicio = time.perf_counter()
        resultado = func(*args, **kwargs)
        duracion_ms = (time.perf_counter() - inicio) * 1000
        print(f"{func.__name__} tardó {duracion_ms:.3f} ms")
        return resultado
    return wrapper

@medir_tiempo
def suma_cuadrados(n: int) -> int:
    """Calcula la suma de los cuadrados hasta n."""
    return sum(i * i for i in range(n))

print("Resultado:", suma_cuadrados(5000))
print("Nombre preservado:", suma_cuadrados.__name__)
print("Docstring preservado:", suma_cuadrados.__doc__)</textarea>
      </div>

      <p>
        Fíjate en dos detalles cruciales del cuerpo de <code>wrapper</code>. Primero, <code>*args, **kwargs</code> recolecta cualquier combinación de argumentos posicionales y por nombre y los reenvía intactos a <code>func(*args, **kwargs)</code>. Segundo, guardamos <code>resultado = func(...)</code> y hacemos <code>return resultado</code> al final: si olvidaras ese <code>return</code>, tu función decorada devolvería silenciosamente <code>None</code> y rompería a quien dependa de su valor.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: decorador sin *args ni return</span><span>Traceback</span></div>
        <pre><code>def malo(func):
    def wrapper():
        func()
    return wrapper

@malo
def duplicar(x):
    return x * 2

duplicar(5)
# TypeError: malo.&lt;locals&gt;.wrapper() takes 0 positional arguments but 1 was given</code></pre>
      </div>

      <h2>3.3 Decoradores con parámetros y apilamiento</h2>
      <p>
        ¿Qué pasa si quieres configurar el comportamiento del decorador, como escribir <code>@repetir(veces=3)</code>? En ese caso necesitas <strong>tres niveles de funciones</strong>: la función más externa recibe la configuración (<code>veces</code>) y devuelve el decorador real; el decorador recibe <code>func</code> y devuelve <code>wrapper</code>; y <code>wrapper</code> ejecuta la lógica cada vez que se llama la función. Además, puedes apilar varios decoradores uno encima de otro: se aplican de abajo hacia arriba (el más cercano al <code>def</code> envuelve primero), pero al ejecutarse el flujo entra desde el más externo hacia adentro.
      </p>

      <div class="code-playground" data-filename="decorador_parametrizado.py">
        <textarea class="code-editor" spellcheck="false">import functools

def repetir(veces: int):
    def decorador(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            ultimo = None
            for _ in range(veces):
                ultimo = func(*args, **kwargs)
            return ultimo
        return wrapper
    return decorador

@repetir(veces=3)
def notificar(msg: str) -> str:
    print("Aviso:", msg)
    return msg

notificar("Respaldo completado")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">¿Por qué <code>@functools.wraps</code> importa tanto?</div>
        <p>Herramientas de documentación, depuradores, frameworks web (FastAPI, Flask) y <code>pytest</code> inspeccionan <code>__name__</code>, <code>__doc__</code> y la firma original de tus funciones. Sin <code>@functools.wraps(func)</code>, todas tus funciones decoradas aparecen como <code>wrapper</code>, ocultando el origen real de los fallos.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Momento de ejecución del decorador</div>
        <p>El código del cuerpo del decorador (fuera de <code>wrapper</code>) corre <strong>una sola vez al importar el módulo</strong> (cuando Python ejecuta el <code>def</code>), mientras que el código dentro de <code>wrapper</code> corre <strong>cada vez que llamas a la función</strong>. Aprovecha eso para precalcular configuraciones o registrar rutas al inicio.</p>
      </div>

            <h2>3.4 Apilamiento de decoradores y casos de uso en producción</h2>
      <p>
        En proyectos reales es muy frecuente combinar varios decoradores sobre la misma función, por ejemplo validar autenticación, registrar métricas y cachear la respuesta. Cuando apilas <code>@deco_a</code> encima de <code>@deco_b</code> sobre <code>def f():</code>, Python aplica primero el más cercano a la definición y luego el exterior: equivale exactamente a <code>f = deco_a(deco_b(f))</code>. Al momento de llamar <code>f()</code>, la ejecución entra primero en el envoltorio de <code>deco_a</code>, luego pasa a <code>deco_b</code>, llega al cuerpo original de <code>f</code> y finalmente regresa en orden inverso.
      </p>
      <p>
        Comprender este orden evita errores sutiles de seguridad o rendimiento. Por ejemplo, si colocas un decorador de caché <code>@lru_cache</code> <em>por encima</em> de un decorador de verificación de permisos <code>@requiere_admin</code>, una respuesta cacheada por un administrador podría devolverse a un usuario sin permisos sin volver a ejecutar la comprobación. En cambio, al poner <code>@requiere_admin</code> arriba (más externo), la autorización se verifica siempre antes de consultar la caché.
      </p>
      <p>
        A lo largo del ecosistema profesional de Python verás decoradores por todas partes: <code>@property</code>, <code>@classmethod</code> y <code>@staticmethod</code> en POO; <code>@dataclass</code> para generar clases de datos; <code>@lru_cache</code> para memoización; <code>@pytest.mark.parametrize</code> en pruebas; y <code>@app.get("/ruta")</code> en frameworks web modernos. Dominar cómo funcionan por dentro te permitirá leer cualquier librería de terceros sin sentir que hay magia oculta.
      </p>
      <div id="m12-deco-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-7"></div>
    `
  },
  {
    id: "m12-leccion-4",
    title: "Lección 4. Generadores e iteradores",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 4: Generadores e iteradores</h1>
      <p>
        Supón que necesitas analizar un archivo de registros (<em>logs</em>) de 10 millones de líneas para contar cuántos errores críticos ocurrieron hoy. Si escribes una función tradicional que lee todo el archivo en una lista y la devuelve con <code>return lineas</code>, tu programa intentará cargar gigabytes completos en memoria RAM antes de procesar siquiera la primera línea, pudiendo provocar un cierre abrupto por falta de memoria.
      </p>
      <p>
        Python resuelve este problema de raíz mediante el <strong>protocolo iterador</strong> y los <strong>generadores</strong>. En lugar de fabricar y almacenar todos los elementos de golpe (<em>evaluación ansiosa</em> o <em>eager</em>), un generador produce <strong>un único elemento bajo demanda</strong> (<em>evaluación perezosa</em> o <em>lazy</em>), manteniendo un consumo de memoria constante O(1) sin importar si la secuencia tiene diez elementos o mil millones —o incluso si es infinita.
      </p>

      <h2>4.1 El protocolo iterador: <code>iter()</code>, <code>next()</code> y <code>StopIteration</code></h2>
      <p>
        Todo objeto que puedes recorrer con un bucle <code>for</code> es un <strong>iterable</strong> (implementa <code>__iter__()</code>). Cuando Python ejecuta <code>for x in coleccion:</code>, primero llama internamente a <code>it = iter(coleccion)</code> para obtener un <strong>iterador</strong> (que recuerda en qué posición va), y luego llama repetidamente a <code>next(it)</code> en cada vuelta hasta que el iterador lanza la excepción <code>StopIteration</code>, señal limpia que detiene el bucle.
      </p>

      <div class="code-playground" data-filename="protocolo_iterador.py">
        <textarea class="code-editor" spellcheck="false">colores = ["rojo", "verde", "azul"]
it = iter(colores)

print("1.º:", next(it))
print("2.º:", next(it))
print("3.º:", next(it))
print("4.º con default seguro:", next(it, "AGOTADO"))</textarea>
      </div>

      <p>
        Pasar un segundo argumento a <code>next(it, "AGOTADO")</code> evita que el programa lance <code>StopIteration</code> cuando el iterador ya entregó su último elemento. Si omitieras ese valor por defecto en la cuarta llamada, Python detendría la ejecución con el traceback correspondiente.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: pedir next() a un iterador agotado</span><span>Traceback</span></div>
        <pre><code>it = iter([10])
next(it)  # 10
next(it)
# Traceback (most recent call last):
#   File "iter.py", line 3, in &lt;module&gt;
#     next(it)
# StopIteration</code></pre>
      </div>

      <h2>4.2 Funciones generadoras con <code>yield</code></h2>
      <p>
        Escribir una clase iteradora completa con <code>__iter__</code> y <code>__next__</code> suele ser verboso. Por eso Python incluye la palabra clave <strong><code>yield</code></strong>: cualquier función que contenga <code>yield</code> en su cuerpo deja de ejecutarse como una función normal y se convierte en una <strong>función generadora</strong>. Al llamarla, no corre su código todavía; devuelve un objeto generador listo para avanzar. Cada vez que pides <code>next()</code>, ejecuta hasta el siguiente <code>yield</code>, entrega ese valor y <strong>congela</strong> todas sus variables locales y su línea exacta de ejecución hasta la próxima solicitud.
      </p>

      <div class="code-playground" data-filename="generador_yield.py">
        <textarea class="code-editor" spellcheck="false">def cuenta_regresiva(n: int):
    print("-> Iniciando generador")
    while n > 0:
        yield n
        n -= 1
    print("-> Generador terminado")

gen = cuenta_regresiva(3)
print("Objeto creado:", type(gen))

for numero in gen:
    print("Recibido:", numero)

# Un generador agotado ya no vuelve a producir elementos
print("Segundo recorrido:", list(gen))</textarea>
      </div>

      <p>
        Observa la última línea del resultado: <code>list(gen)</code> devuelve <code>[]</code> (lista vacía). Esta es una propiedad esencial de los generadores: son <strong>de un solo uso</strong>. Una vez consumidos hasta el final, quedan agotados y para recorrerlos de nuevo debes llamar otra vez a <code>cuenta_regresiva(3)</code> para crear un generador fresco.
      </p>

      <h2>4.3 Expresiones generadoras y tuberías (<em>pipelines</em>)</h2>
      <p>
        Así como las <em>list comprehensions</em> usan corchetes <code>[...]</code>, puedes crear un generador compacto en una sola línea cambiando corchetes por paréntesis: <code>(x * 2 for x in range(1_000_000))</code>. Esta sintaxis te permite encadenar etapas de procesamiento (leer → limpiar → filtrar → sumar) formando una <strong>tubería perezosa</strong> donde cada dato fluye de principio a fin sin crear listas intermedias gigantes en RAM.
      </p>

      <div class="code-playground" data-filename="memoria_y_pipeline.py">
        <textarea class="code-editor" spellcheck="false">import sys

N = 20_000
lista = [x * x for x in range(N)]
generador = (x * x for x in range(N))

print(f"RAM lista ({N} items):     {sys.getsizeof(lista):,} bytes")
print(f"RAM generador ({N} items): {sys.getsizeof(generador):,} bytes")

# Pipeline perezoso sin listas intermedias
total = sum(x for x in range(1, 1001) if x % 3 == 0)
print("Suma múltiplos de 3:", total)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Cuándo NO usar un generador</div>
        <p>Si necesitas acceder por índice (<code>datos[5]</code>), calcular <code>len(datos)</code> o recorrer la colección múltiples veces, un generador no sirve (lanzará <code>TypeError: object of type 'generator' has no len()</code>). En esos casos materializa una lista o tupla.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Generadores infinitos seguros</div>
        <p>Con <code>yield</code> puedes modelar secuencias infinitas (como un generador de IDs secuenciales o la sucesión de Fibonacci sin límite) y consumir solo los primeros <em>k</em> elementos usando <code>itertools.islice(gen, k)</code> sin agotar jamás la memoria.</p>
      </div>

            <h2>4.4 Delegación limpia con <code>yield from</code> y composición de flujos</h2>
      <p>
        Cuando un generador necesita emitir todos los elementos producidos por otro iterable o subgenerador, escribir un bucle manual <code>for elem in sub: yield elem</code> funciona, pero Python ofrece una forma mucho más directa y expresiva: <code>yield from sub</code>. Esta sentencia delega la iteración completa al subgenerador, reduciendo código repetitivo y permitiendo construir recorridos recursivos sobre árboles o estructuras anidadas con total claridad.
      </p>
      <p>
        Piensa en los generadores como piezas de una cadena de montaje industrial: una primera función generadora lee líneas de un archivo de varios gigabytes sin cargarlo en RAM; una segunda función recibe ese iterador y filtra solo las líneas que contienen la palabra <code>"ERROR"</code>; una tercera función extrae la fecha y el código de estado. En cada instante, solo <strong>una línea</strong> está viajando por las tres etapas. Si detienes el proceso tras encontrar los primeros diez errores, el resto del archivo ni siquiera se lee del disco.
      </p>
      <p>
        Esta mentalidad perezosa es una de las mayores diferencias entre escribir scripts pequeños y diseñar ingeniería de datos robusta en Python. Además, la biblioteca estándar ofrece el módulo <code>itertools</code> (<code>islice</code>, <code>chain</code>, <code>groupby</code>, <code>takewhile</code>) lleno de bloques de construcción perezosos escritos en C que se combinan directamente con tus propios generadores.
      </p>
      <p>En la práctica profesional, el patrón de devolver generadores en funciones de consulta de archivos o APIs paginadas es la norma: quien consume tu función puede decidir si toma solo los primeros cinco resultados o si procesa el flujo completo, sin pagar memoria por datos que jamás usará.</p>
      <div id="m12-gen-viz" class="viz-card"></div>
      <div id="m12-gen-vs-list" class="interactive-widget"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-9"></div>
    `
  },
  {
    id: "m12-leccion-5",
    title: "Lección 5. Recursividad",
    isSub: false,
    html: `
      <h1>Módulo 12 · Lección 5: Recursividad y pila de llamadas</h1>
      <p>
        Algunos problemas en computación tienen una estructura naturalmente autosemejante: una carpeta en tu disco contiene subcarpetas que a su vez contienen más subcarpetas; un diccionario JSON puede contener diccionarios anidados a profundidad desconocida; un árbol genealógico está formado por subárboles más pequeños. Intentar resolver este tipo de estructuras con bucles <code>for</code> anidados fijos fracasa en cuanto no sabes cuántos niveles de profundidad existen.
      </p>
      <p>
        La <strong>recursividad</strong> consiste en una función que se llama a sí misma para resolver una versión más pequeña del mismo problema. Bien aplicada, transforma algoritmos complejos sobre árboles, grafos o divide-y-vencerás en soluciones breves y cristalinas; mal aplicada, conduce a desbordamientos de pila o tiempos de ejecución exponenciales.
      </p>

      <h2>5.1 Las dos leyes obligatorias: caso base y paso recursivo</h2>
      <p>
        Toda función recursiva correcta descansa sobre exactamente dos pilares. Primero, un <strong>caso base</strong>: una condición simple que devuelve un resultado directo <em>sin</em> volver a llamar a la función, deteniendo la cadena. Segundo, un <strong>paso recursivo</strong>: la llamada a sí misma con un argumento estrictamente más cercano al caso base. Si falta el caso base o el argumento nunca converge hacia él, las llamadas se apilan sin fin hasta que Python detiene el programa.
      </p>

      <div class="code-playground" data-filename="factorial_trazado.py">
        <textarea class="code-editor" spellcheck="false">def factorial(n: int, nivel: int = 0) -> int:
    margen = "  " * nivel
    print(f"{margen}-> Entrando a factorial({n})")
    if n <= 1:
        print(f"{margen}<- Caso base: retorna 1")
        return 1
    resultado = n * factorial(n - 1, nivel + 1)
    print(f"{margen}<- Saliendo de factorial({n}) = {resultado}")
    return resultado

print("Final:", factorial(4))</textarea>
      </div>

      <p>
        Ejecuta el listado y observa las dos fases de la <strong>pila de llamadas (<em>call stack</em>)</strong>: primero la fase de descenso, donde cada invocación abre un marco nuevo en memoria y queda en espera (<code>factorial(4)</code> espera a <code>factorial(3)</code>, que espera a <code>factorial(2)</code>, que espera a <code>factorial(1)</code>); luego la fase de retorno (<em>unwinding</em>), donde el caso base devuelve <code>1</code> y cada marco pendiente completa su multiplicación y libera su memoria.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: recursión sin caso base</span><span>Traceback</span></div>
        <pre><code>def infinita(n):
    return infinita(n + 1)

infinita(1)
# Traceback (most recent call last):
#   ...
#   [Previous line repeated 996 more times]
# RecursionError: maximum recursion depth exceeded</code></pre>
      </div>

      <h2>5.2 El peligro exponencial y la memoización con <code>@lru_cache</code></h2>
      <p>
        No toda función recursiva que termina es eficiente. El ejemplo clásico es la sucesión de Fibonacci definida como <code>fib(n) = fib(n - 1) + fib(n - 2)</code>. Como cada llamada bifurca en dos llamadas nuevas, el árbol de llamadas recalcula los mismos subproblemas millones de veces, produciendo una complejidad temporal exponencial $O(2^n)$: calcular <code>fib(35)</code> ya tarda segundos enteros.
      </p>
      <p>
        La solución idiomática en Python es la <strong>memoización</strong>: recordar en caché el resultado de cada entrada ya calculada usando el decorador estándar <code>@functools.lru_cache(maxsize=None)</code>. Con una sola línea, la complejidad se desploma de exponencial $O(2^n)$ a lineal $O(n)$, porque cada valor desde <code>0</code> hasta <code>n</code> se calcula una única vez.
      </p>

      <div class="code-playground" data-filename="fibonacci_memo.py">
        <textarea class="code-editor" spellcheck="false">from functools import lru_cache

llamadas_sin_cache = 0
def fib_lento(n: int) -> int:
    global llamadas_sin_cache
    llamadas_sin_cache += 1
    if n <= 1:
        return n
    return fib_lento(n - 1) + fib_lento(n - 2)

llamadas_con_cache = 0
@lru_cache(maxsize=None)
def fib_rapido(n: int) -> int:
    global llamadas_con_cache
    llamadas_con_cache += 1
    if n <= 1:
        return n
    return fib_rapido(n - 1) + fib_rapido(n - 2)

print(f"fib(20) sin caché: {fib_lento(20)} ({llamadas_sin_cache} llamadas)")
print(f"fib(20) con caché: {fib_rapido(20)} ({llamadas_con_cache} llamadas)")
print("fib(50) instantáneo:", fib_rapido(50))</textarea>
      </div>

      <h2>5.3 Dónde brilla la recursividad (y cuándo usar un bucle)</h2>
      <p>
        La recursividad es la herramienta ideal para recorrer estructuras anidadas de profundidad arbitraria, como aplanar listas de listas o explorar JSON complejos. En cambio, para problemas lineales simples como sumar una lista o calcular un factorial grande, una solución iterativa con <code>for</code> es más rápida, consume O(1) de pila y nunca choca contra el límite de ~1,000 llamadas recursivas de CPython.
      </p>

      <div class="code-playground" data-filename="aplanar_anidado.py">
        <textarea class="code-editor" spellcheck="false">def sumar_anidado(dato) -> int:
    """Suma todos los enteros dentro de listas anidadas a cualquier profundidad."""
    if isinstance(dato, int):
        return dato
    total = 0
    for elem in dato:
        total += sumar_anidado(elem)
    return total

estructura = [1, [2, 3], [4, [5, [6]]]]
print("Suma total:", sumar_anidado(estructura))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Python NO optimiza recursión de cola (TCO)</div>
        <p>A diferencia de lenguajes funcionales como Haskell o Scheme, CPython <strong>no</strong> implementa <em>Tail Call Optimization</em> para preservar tracebacks claros y exactos. Cada llamada recursiva consume un marco real de pila; por eso el límite por defecto (<code>sys.getrecursionlimit()</code>) es 1000.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Regla práctica de ingeniería</div>
        <p>Si el problema tiene ramificación natural (árboles, directorios, JSON anidado, backtracking), usa recursividad. Si solo avanza en línea recta (<code>n -> n - 1</code>), prefiere un bucle <code>for</code> o <code>while</code>.</p>
      </div>

            <h2>5.4 Cuándo convertir una función recursiva en iterativa</h2>
      <p>
        Todo algoritmo recursivo puede reescribirse de forma iterativa usando un bucle <code>while</code> y una pila explícita (una lista de Python con <code>.append()</code> y <code>.pop()</code>). Hacer esta conversión resulta fundamental cuando tus datos pueden superar los 1,000 niveles de profundidad —por ejemplo, una lista enlazada de 50,000 nodos o un grafo muy profundo— donde la pila de llamadas de CPython lanzaría <code>RecursionError</code> inevitablemente.
      </p>
      <p>
        Al transformar una recursión lineal simple (como factorial o búsqueda binaria) en un bucle iterativo, eliminas el costo de crear y destruir cientos de marcos de función y reduces el uso de memoria auxiliar de O(n) a O(1). Por el contrario, cuando implementas algoritmos de ramificación natural como recorridos en árboles balanceados (cuya altura es apenas $O(\log n)$, alrededor de 20 niveles incluso para un millón de elementos), la recursividad es totalmente segura, mucho más corta y considerablemente más fácil de verificar formalmente.
      </p>
      <p>
        Antes de escribir una función recursiva en producción, hazte siempre tres preguntas: ¿cuál es exactamente mi caso base?, ¿garantizo que cada llamada reduce el tamaño del problema hacia ese caso base?, y ¿cuál es la profundidad máxima posible en el peor caso? Si respondes con seguridad a las tres, tu recursión será limpia y confiable.
      </p>
      <p>Finalmente, recuerda que cuando uses <code>@lru_cache</code> sobre funciones recursivas, todos los argumentos de la función deben ser <strong>hashables</strong> (enteros, tuplas, cadenas): pasar una lista mutable provocará <code>TypeError: unhashable type: 'list'</code> al intentar usarla como clave de caché.</p>
      <div id="m12-rec-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-11"></div>
    `
  },
  {
    id: "m12-resumen",
    title: "Resumen del Módulo 12",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 12: Funciones Avanzadas</h1>
      <h2>Insignias del Módulo 12</h2>
      <div id="m12-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m12-b1"><div class="mod-badge-title">⚡ Funcional</div><div class="mod-badge-desc">Lección 1 o E12.1 y E12.2.</div></div>
        <div class="mod-badge" data-badge-id="m12-b2"><div class="mod-badge-title">🧠 Recordador</div><div class="mod-badge-desc">Lección 2 o E12.3 y E12.4.</div></div>
        <div class="mod-badge" data-badge-id="m12-b3"><div class="mod-badge-title">🎁 Decorador</div><div class="mod-badge-desc">Lección 3 o E12.5 a E12.7.</div></div>
        <div class="mod-badge" data-badge-id="m12-b4"><div class="mod-badge-title">🦥 Perezoso (en el buen sentido)</div><div class="mod-badge-desc">Lección 4 o E12.8 y E12.9.</div></div>
        <div class="mod-badge" data-badge-id="m12-b5"><div class="mod-badge-title">🌀 Recursión controlada</div><div class="mod-badge-desc">Lección 5 o E12.10 y E12.11.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m12-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m12-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 12 (10 preguntas)</h2>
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
    `
  }
];
