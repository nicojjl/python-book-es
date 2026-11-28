/**
 * Módulo 12 (Extra / Intermedio): Funciones Avanzadas.
 */
window.MOD12_DATA = [
  {
    id: "m12-leccion-1",
    title: "Lección 1. Funciones como objetos",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Lección 1: Funciones como objetos</h1>
      <p>
        En Python, las funciones no son simples bloques de texto estático: son <strong>objetos completos</strong> ("ciudadanos de primera clase"), exactamente igual que un entero, una cadena o un diccionario.
        Eso significa que puedes asignar una función a una variable sin paréntesis (<code>f = saludar</code>), guardarla dentro de una lista o un diccionario, devolverla desde otra función o pasarla como argumento.
      </p>

      <h2>1.1 Guardar funciones en variables y diccionarios</h2>
      <p>
        Fíjate en la diferencia crucial: escribir <code>saludar()</code> con paréntesis <strong>ejecuta</strong> la función, mientras que escribir <code>saludar</code> sin paréntesis hace referencia al <strong>objeto función</strong> en sí.
        Esta técnica permite construir tablas de despacho (<em>dispatch tables</em>) con diccionarios para reemplazar largas cadenas de <code>if-elif</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="primera_clase.py" spellcheck="false">def gritar(texto):
    return texto.upper() + "!"

def susurrar(texto):
    return texto.lower() + "..."

# Pasamos una función como argumento (función de orden superior)
def aplicar_estilo(fn, mensaje):
    return fn(mensaje)

estilos = {"fuerte": gritar, "suave": susurrar}
print(aplicar_estilo(estilos["fuerte"], "hola python"))
print(aplicar_estilo(estilos["suave"], "HOLA PYTHON"))</textarea>
      </div>

      <h2>1.2 Funciones <code>lambda</code> y funciones de orden superior</h2>
      <p>
        Una función <code>lambda</code> es una función anónima de <strong>una sola expresión</strong> cuya sintaxis es <code>lambda argumentos: expresion</code> (el resultado de la expresión se devuelve automáticamente, sin escribir <code>return</code>).
        Son ideales como argumentos rápidos para <code>sorted(..., key=...)</code>, <code>min()</code>, <code>max()</code>, <code>map()</code> y <code>filter()</code>.
      </p>
      <div class="note-box">
        <strong>Error común:</strong> No intentes meter sentencias como <code>if/else</code> de bloque, bucles <code>for</code> o asignaciones dentro de una <code>lambda</code> (solo admite una expresión, incluido el operador ternario <code>a if cond else b</code>). Si necesitas más de una línea, usa <code>def</code>.
      </div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="lambda_orden_superior.py" spellcheck="false">productos = [("Teclado", 45), ("Monitor", 220), ("Ratón", 18)]
por_precio = sorted(productos, key=lambda item: item[1])
print("Ordenados por precio:", por_precio)

etiquetas = list(map(lambda item: f"{item[0]}: $" + str(item[1]), por_precio))
print("Etiquetas:", etiquetas)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e12-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-2"></div>
    `
  },
  {
    id: "m12-leccion-2",
    title: "Lección 2. Alcance (LEGB) y closures",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Lección 2: Alcance de variables y closures</h1>
      <p>
        Cuando Python encuentra el nombre de una variable dentro de una función, ¿cómo sabe qué valor usar si existen variables con el mismo nombre en distintos lugares del archivo?
        Python sigue siempre la regla <strong>LEGB</strong> en orden estricto: <strong>L</strong>ocal (dentro de la función actual) → <strong>E</strong>nclosing (funciones externas que envuelven a la actual) → <strong>G</strong>lobal (nivel superior del módulo) → <strong>B</strong>uilt-in (nombres predefinidos como <code>len</code>, <code>print</code>, <code>int</code>).
      </p>

      <h2>2.1 Regla LEGB y la trampa de <code>UnboundLocalError</code></h2>
      <p>
        Una variable creada dentro de una función es <strong>local</strong> y desaparece al terminar la llamada.
        Si lees una variable global dentro de una función, funciona; pero si además intentas <strong>reasignarla</strong> (<code>x = x + 1</code>) sin declararla con <code>global</code>, Python considera <code>x</code> como local en toda la función y lanza <code>UnboundLocalError</code> antes de poder leerla.
        En código real, evita usar <code>global</code> porque acopla funciones a estado oculto; es mejor recibir parámetros y devolver valores.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="legb_traza.py" spellcheck="false">x = "global"

def externa():
    x = "enclosing"
    def interna():
        x = "local"
        print("Dentro de interna:", x)
    interna()
    print("Dentro de externa:", x)

externa()
print("Nivel global:", x)</textarea>
      </div>

      <h3>Visualizador interactivo LEGB</h3>
      <div id="m12-legb-viz" class="viz-card"></div>

      <h2>2.2 Closures y <code>nonlocal</code></h2>
      <p>
        Un <strong>closure</strong> (cierre) ocurre cuando una función interna captura y "recuerda" variables de su función externa incluso después de que la función externa haya terminado de ejecutarse.
        Si la función interna solo lee la variable externa, no necesita nada especial; si necesita <strong>modificarla</strong>, debe declararla con <code>nonlocal</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="closures_demo.py" spellcheck="false">def crear_multiplicador(factor):
    def multiplicar(numero):
        return numero * factor  # 'factor' queda recordado en el closure
    return multiplicar

doble = crear_multiplicador(2)
triple = crear_multiplicador(3)
print("Doble de 7:", doble(7))
print("Triple de 7:", triple(7))</textarea>
      </div>

      <h3>Juego: ¿Qué valor tiene <code>x</code>?</h3>
      <div id="m12-scope-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-4"></div>
    `
  },
  {
    id: "m12-leccion-3",
    title: "Lección 3. Decoradores",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Lección 3: Decoradores</h1>
      <p>
        Un <strong>decorador</strong> es una función que recibe otra función, la envuelve en una función interna (<em>wrapper</em>) para añadir comportamiento antes o después de ejecutarla, y devuelve esa nueva función.
        La analogía clásica es <strong>envolver un regalo</strong>: el regalo (tu función original) sigue haciendo lo mismo, pero ahora tiene una capa extra alrededor (por ejemplo, medir el tiempo, registrar llamadas o comprobar permisos).
      </p>

      <h2>3.1 Construir un decorador: sin <code>@</code> y con <code>@</code></h2>
      <p>
        La sintaxis <code>@mi_decorador</code> encima de <code>def saludar():</code> no es magia: es simplemente un atajo elegante para escribir <code>saludar = mi_decorador(saludar)</code>.
        Para que tu decorador sirva para funciones con cualquier número de argumentos, el <code>wrapper</code> debe aceptar <code>*args, **kwargs</code> y reenviarlos a <code>fn(*args, **kwargs)</code>.
        Además, usa siempre <code>@functools.wraps(fn)</code> sobre el <code>wrapper</code> para que la función decorada no pierda su <code>__name__</code> ni su <em>docstring</em>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="decorador_paso_a_paso.py" spellcheck="false">from functools import wraps

def anunciar(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(f"[Antes] Ejecutando {fn.__name__}...")
        resultado = fn(*args, **kwargs)
        print(f"[Después] Terminó {fn.__name__}.")
        return resultado
    return wrapper

# Forma explícita sin @:
def hola():
    print("¡Hola!")
hola = anunciar(hola)
hola()

# Forma idiomática con @:
@anunciar
def sumar(a, b):
    """Suma dos números."""
    return a + b

print("Resultado:", sumar(3, 5), "| Nombre preservado:", sumar.__name__)</textarea>
      </div>

      <h2>3.2 Fábricas de decoradores y <code>@functools.lru_cache</code></h2>
      <p>
        Si quieres pasar argumentos al propio decorador (por ejemplo <code>@repetir(3)</code>), necesitas una función externa que reciba <code>3</code> y devuelva el decorador.
        La biblioteca estándar ya incluye decoradores muy útiles, como <code>@functools.lru_cache</code>, que guarda en caché los resultados de llamadas anteriores para evitar recalcular lo mismo.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="fabrica_y_cache.py" spellcheck="false">from functools import wraps, lru_cache

def repetir(veces):
    def decorador(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for _ in range(veces):
                res = fn(*args, **kwargs)
            return res
        return wrapper
    return decorador

@repetir(3)
def avisar(msg):
    print("Aviso:", msg)

avisar("Servidor activo")

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print("fib(35) instantáneo:", fib(35))</textarea>
      </div>

      <h3>Visualizador animado de un decorador</h3>
      <div id="m12-deco-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-7"></div>
    `
  },
  {
    id: "m12-leccion-4",
    title: "Lección 4. Generadores e iteradores",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Lección 4: Generadores e iteradores</h1>
      <p>
        Un <strong>iterable</strong> (como una lista o una cadena) es cualquier objeto del que puedes obtener un <strong>iterador</strong> usando <code>iter(obj)</code>.
        El iterador recuerda en qué posición va y entrega el siguiente elemento cada vez que llamas a <code>next(it)</code>, hasta lanzar <code>StopIteration</code> cuando se agota.
      </p>

      <h2>4.1 Funciones generadoras con <code>yield</code></h2>
      <p>
        A diferencia de <code>return</code>, que termina la función para siempre, <code>yield</code> devuelve un valor y <strong>pausa</strong> la ejecución conservando todas las variables locales hasta la próxima llamada a <code>next()</code>.
        Esto se llama <strong>evaluación perezosa</strong> (<em>lazy evaluation</em>): si necesitas recorrer un millón de registros o líneas de un archivo, el generador produce uno por uno sin ocupar gigabytes de memoria RAM.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="generador_yield.py" spellcheck="false">def cuenta_regresiva(inicio):
    print("Iniciando generador...")
    while inicio > 0:
        yield inicio
        inicio -= 1

g = cuenta_regresiva(3)
print("Primer next:", next(g))
print("Segundo next:", next(g))
print("Resto con for:", list(g))</textarea>
      </div>

      <h2>4.2 Expresiones generadoras e <code>itertools</code></h2>
      <p>
        Cambiando los corchetes <code>[...]</code> de una comprensión de listas por paréntesis <code>(...)</code> obtienes una <strong>expresión generadora</strong> (<code>sum(x * x for x in range(1_000_000))</code>).
        Además, el módulo estándar <code>itertools</code> ofrece herramientas de alto rendimiento como <code>count()</code> (contador infinito), <code>cycle()</code> (repite en ciclo), <code>chain()</code> (concatena iterables) e <code>islice()</code> (corta un iterador sin convertirlo en lista).
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="itertools_demo.py" spellcheck="false">import itertools

# Expresión generadora (ocupa memoria constante)
total = sum(x * x for x in range(1000))
print("Suma de cuadrados:", total)

# Combinar count e islice para tomar 5 múltiplos de 10
multiplos = itertools.islice(itertools.count(10, 10), 5)
print("Múltiplos:", list(multiplos))</textarea>
      </div>

      <h3>Demo interactiva: Pausa y reanuda en cada <code>yield</code></h3>
      <div id="m12-gen-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-9"></div>
    `
  },
  {
    id: "m12-leccion-5",
    title: "Lección 5. Recursividad",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Lección 5: Recursividad</h1>
      <p>
        La <strong>recursividad</strong> consiste en resolver un problema dividiéndolo en una versión más pequeña del mismo problema hasta llegar a un caso trivial.
        Toda función recursiva correcta necesita dos partes obligatorias: un <strong>caso base</strong> (condición de parada directa sin volver a llamarse) y un <strong>caso recursivo</strong> (donde la función se llama a sí misma acercándose al caso base).
      </p>

      <h2>5.1 La pila de llamadas y ejemplos clásicos</h2>
      <p>
        Cada llamada recursiva se apila en memoria (<em>call stack</em>) esperando el resultado de la siguiente. Cuando se alcanza el caso base, las llamadas empiezan a resolverse en orden inverso.
        Es muy elegante para estructuras jerárquicas (árboles, carpetas, listas anidadas) y algoritmos como la búsqueda binaria.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="recursividad_ejemplos.py" spellcheck="false">def factorial(n):
    if n <= 1:  # Caso base
        return 1
    return n * factorial(n - 1)  # Caso recursivo

def invertir_texto(s):
    if len(s) <= 1:
        return s
    return s[-1] + invertir_texto(s[:-1])

print("5! =", factorial(5))
print("Invertir 'python':", invertir_texto("python"))</textarea>
      </div>

      <h2>5.2 <code>RecursionError</code> y cuándo preferir un bucle</h2>
      <div class="note-box">
        <strong>Cuidado con el límite de recursión:</strong> Python limita la profundidad de la pila (por defecto ~1000 llamadas) para evitar desbordar la memoria. Si olvidas el caso base o pasas un número enorme, lanzará <code>RecursionError</code>. Para secuencias simples y lineales, un bucle <code>for</code> o <code>while</code> suele ser más rápido y seguro.
      </div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="busqueda_binaria.py" spellcheck="false">def busqueda_binaria(lista, objetivo, izq=0, der=None):
    if der is None:
        der = len(lista) - 1
    if izq > der:
        return -1
    medio = (izq + der) // 2
    if lista[medio] == objetivo:
        return medio
    if lista[medio] < objetivo:
        return busqueda_binaria(lista, objetivo, medio + 1, der)
    return busqueda_binaria(lista, objetivo, izq, medio - 1)

nums = [3, 8, 12, 19, 25, 40]
print("Índice de 19:", busqueda_binaria(nums, 19))</textarea>
      </div>

      <h3>Visualizador animado de la pila: <code>factorial(5)</code></h3>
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
