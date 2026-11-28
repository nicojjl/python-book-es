window.MOD4_PART1 = [
  {
    id: "m4-leccion-1",
    title: "Lección 1. Un ejemplo simple",
    isSub: false,
    html: `
      <h1>Lección 1 — Un ejemplo simple</h1>
      <p>
        Hasta ahora tus programas han avanzado en línea recta: ejecutan la instrucción 1, luego la 2, luego un bucle
        <code>for</code> que trata a todos los elementos exactamente igual. Pero en el software real casi nunca aplicamos
        la misma regla a todo el mundo. Imagina el panel de una concesionaria que imprime marcas de autos en pantalla:
        casi todas se escriben con inicial mayúscula (<code>"Audi"</code>, <code>"Toyota"</code>), pero las siglas como
        <code>"bmw"</code> deben aparecer completamente en mayúsculas (<code>"BMW"</code>).
      </p>
      <p>
        Para que un programa tome decisiones según los datos que recibe en tiempo de ejecución, necesita
        <strong>ramificación condicional</strong>. En Python, esa puerta lógica se construye con la sentencia
        <code>if</code>.
      </p>

      <h2>1.1 Por qué los programas necesitan ramificación y anatomía de <code>if</code></h2>
      <p>
        Una sentencia <code>if</code> evalúa una pregunta cuya respuesta solo puede ser verdadera (<code>True</code>) o
        falsa (<code>False</code>). Si el resultado es <code>True</code>, Python entra en el bloque indentado con 4
        espacios; si es <code>False</code>, salta ese bloque (o ejecuta la rama alternativa <code>else:</code> si existe).
      </p>

      <div class="code-playground" data-filename="cars.py">
        <textarea class="code-editor" spellcheck="false">coches = ["audi", "bmw", "subaru", "toyota"]

for coche in coches:
    if coche == "bmw":
        print(coche.upper())
    else:
        print(coche.title())</textarea>
      </div>

      <p>
        Analicemos qué ocurre en cada línea durante la ejecución. En la línea 1 se crea la lista <code>coches</code> con
        cuatro cadenas en minúsculas. En la línea 3, el bucle <code>for</code> toma el primer elemento (<code>"audi"</code>)
        y lo asigna a la variable <code>coche</code>.
      </p>
      <p>
        Al llegar a la línea 4, Python evalúa la condición <code>coche == "bmw"</code>. Como <code>"audi" == "bmw"</code>
        resulta <code>False</code>, el intérprete omite la línea 5, salta directamente al bloque <code>else:</code> de la
        línea 6 y ejecuta <code>print("audi".title())</code>, imprimiendo <code>Audi</code>. En la segunda iteración,
        <code>coche</code> vale <code>"bmw"</code>, la condición ahora es <code>True</code> y se ejecuta
        <code>coche.upper()</code>, produciendo <code>BMW</code>.
      </p>

      <div class="flow-diagram" id="m4-flow-if" aria-label="Flujo de decisión de if">
        <div class="flow-node" data-if-step="0">
          <div class="flow-node-title">1. Condición</div>
          <div class="flow-node-sub"><code>coche == "bmw"</code></div>
        </div>
        <div class="flow-arrow" data-if-arrow="0" aria-hidden="true">→</div>
        <div class="flow-node" data-if-step="1">
          <div class="flow-node-title">2. ¿Verdadero?</div>
          <div class="flow-node-sub">Ejecuta el bloque <code>if</code></div>
        </div>
        <div class="flow-arrow" data-if-arrow="1" aria-hidden="true">→</div>
        <div class="flow-node" data-if-step="2">
          <div class="flow-node-title">3. ¿Falso?</div>
          <div class="flow-node-sub">Salta el bloque (o va a <code>else</code>)</div>
        </div>
        <div class="flow-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-if-true-btn">Simular con "bmw" (True)</button>
          <button type="button" class="code-btn btn-viz-mod" id="m4-if-false-btn">Simular con "audi" (False)</button>
          <span id="m4-if-status" class="flow-status">Elige un valor para ver la decisión.</span>
        </div>
      </div>

      <h2>1.2 Comparación sensible a mayúsculas y normalización con <code>.lower()</code></h2>
      <p>
        En Python, las cadenas de texto se comparan carácter por carácter usando su código Unicode exacto. Esto significa
        que <code>"BMW" == "bmw"</code> evalúa a <code>False</code>, porque la letra mayúscula <code>'B'</code> (código
        66) y la minúscula <code>'b'</code> (código 98) son caracteres distintos en memoria.
      </p>

      <div class="code-playground" data-filename="normalize_case.py">
        <textarea class="code-editor" spellcheck="false">entradas_usuario = ["BMW", "Bmw", "audi", "Audi"]

for marca in entradas_usuario:
    if marca.lower() == "bmw":
        print(f"Detectado BMW (entrada original: {marca})")
    else:
        print(f"Otra marca: {marca.title()}")</textarea>
      </div>

      <p>
        Observa el truco de la línea 4: en lugar de escribir cuatro condiciones distintas para cubrir <code>"BMW"</code>,
        <code>"Bmw"</code>, <code>"bMw"</code> y <code>"bmw"</code>, normalizamos temporalmente el texto llamando a
        <code>marca.lower()</code> justo dentro de la comparación.
      </p>
      <p>
        Es muy importante notar que <code>marca.lower()</code> no modifica el valor guardado en la lista ni en la variable
        <code>marca</code>; simplemente crea un string temporal en minúsculas para compararlo con <code>"bmw"</code>. Por
        eso en la línea 5 todavía podemos imprimir <code>{marca}</code> conservando las mayúsculas originales que escribió
        el usuario.
      </p>

      <h2>1.3 Flujo dentro y fuera de un condicional en un bucle</h2>
      <p>
        Al igual que en el bucle <code>for</code>, la indentación define qué pertenece al <code>if</code> y qué ocurre
        después de tomar la decisión. Puedes tener múltiples niveles de sangría: 4 espacios para entrar al
        <code>for</code> y 8 espacios para entrar al <code>if</code> interno.
      </p>

      <div class="code-playground" data-filename="inventory_alert.py">
        <textarea class="code-editor" spellcheck="false">stock_productos = [12, 0, 5, 0, 8]
agotados = 0

for cantidad in stock_productos:
    if cantidad == 0:
        agotados += 1
        print("Alerta: producto sin stock.")
    print(f"Revisada unidad con stock={cantidad}")

print(f"Total de productos agotados: {agotados}")</textarea>
      </div>

      <p>
        Aquí la línea 8 (<code>print(f"Revisada unidad...")</code>) tiene 4 espacios: está dentro del <code>for</code>,
        pero <strong>fuera</strong> del <code>if</code>. Se ejecuta en todas las vueltas sin importar si el stock es cero o
        positivo. En cambio, las líneas 6 y 7 tienen 8 espacios y solo se disparan cuando <code>cantidad == 0</code> es
        verdadero. Finalmente, la línea 10 vuelve al margen 0 y se ejecuta una única vez al concluir el bucle.
      </p>

      <h2>1.4 Error clásico: confundir asignación <code>=</code> con igualdad <code>==</code></h2>
      <p>
        Quien empieza en Python suele escribir un solo signo igual dentro del <code>if</code> por costumbre matemática.
        Python bloquea esto de inmediato en tiempo de compilación con un <code>SyntaxError</code> para evitar bugs
        silenciosos donde una variable se sobrescribe por accidente dentro de una condición:
      </p>

      <div class="code-block"><pre><code>coche = "audi"
if coche = "bmw":
    print("Es BMW")

# File "assign_in_if.py", line 2
#     if coche = "bmw":
#        ^^^^^^^^^^^
# SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?</code></pre></div>

      <p>
        El propio mensaje del intérprete moderno te sugiere la corrección: <em>"¿Quizás quisiste decir <code>==</code> en
        lugar de <code>=</code>?"</em>. Recuerda siempre: un igual asigna un valor a un nombre en memoria, mientras que
        dos iguales comparan dos expresiones y producen un booleano. Esta distinción estricta evita que una condición
        modifique accidentalmente el estado de tus variables mientras intenta consultarlo.
      </p>

      <div class="callout">
        <div class="callout-title">Normaliza antes de comparar textos de usuarios</div>
        <p>
          En formularios reales, los usuarios no solo mezclan mayúsculas: también dejan espacios accidentales al principio
          o al final (<code>" bmw "</code>). Combina <code>marca.strip().lower() == "bmw"</code> para limpiar espacios y
          mayúsculas en una sola línea segura.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca compares floats con <code>==</code> tras cálculos decimales</div>
        <p>
          Debido a la representación binaria IEEE 754, <code>0.1 + 0.2 == 0.3</code> devuelve <code>False</code> en Python
          (<code>0.1 + 0.2</code> vale <code>0.30000000000000004</code>). Para decimales usa rangos de tolerancia o
          <code>math.isclose()</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con olvidar el bloque indentado tras <code>else:</code></div>
        <p>
          Tanto <code>if ...:</code> como <code>else:</code> abren bloques obligatorios. Si escribes <code>else:</code> sin
          ninguna línea indentada debajo, Python lanzará <code>IndentationError</code>. Si no necesitas acción alternativa,
          simplemente omite el <code>else:</code>.
        </p>
      </div>
    `
  },
  {
    id: "m4-leccion-2",
    title: "Lección 2. Pruebas condicionales",
    isSub: false,
    html: `
      <h1>Lección 2 — Pruebas condicionales</h1>
      <p>
        Todo condicional descansa sobre una <strong>expresión booleana</strong>: una pregunta que Python reduce a
        <code>True</code> o <code>False</code>. Sin embargo, en aplicaciones reales rara vez comprobamos una sola
        igualdad aislada. Necesitamos verificar rangos numéricos, combinar múltiples reglas de negocio con
        <code>and</code> / <code>or</code>, comprobar pertenencia en listas y evitar operaciones peligrosas (como dividir
        por cero) antes de que ocurran.
      </p>
      <p>
        En esta lección dominaremos todos los operadores de comparación y lógicos de Python, su orden de prioridad y las
        trampas más sutiles que engañan incluso a programadores con experiencia.
      </p>

      <h2>2.1 Comparaciones de igualdad, desigualdad y orden numérico</h2>
      <p>
        Python distingue estrictamente entre <code>=</code> (asignación, que guarda un valor en memoria) y
        <code>==</code> (igualdad, que compara dos valores). Junto a <code>==</code> dispones de <code>!=</code>
        (desigualdad) y los cuatro operadores de orden: <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y
        <code>&gt;=</code>.
      </p>

      <div class="code-playground" data-filename="comparisons.py">
        <textarea class="code-editor" spellcheck="false">edad = 21
saldo = 150.0

print("¿Edad == 21?:", edad == 21)
print("¿Edad != 18?:", edad != 18)
print("¿Mayor o igual a 18?:", edad >= 18)
print("¿Saldo menor a 100?:", saldo < 100)</textarea>
      </div>

      <p>
        Cada llamada a <code>print()</code> recibe directamente el booleano devuelto por el operador. En la línea 4,
        <code>edad == 21</code> consulta el valor entero apuntado por <code>edad</code> y devuelve <code>True</code>. En la
        línea 7, <code>150.0 &lt; 100</code> compara un <code>float</code> contra un <code>int</code> sin problema y
        devuelve <code>False</code>.
      </p>
      <p>
        No obstante, no puedes comparar con <code>&lt;</code> o <code>&gt;</code> tipos incompatibles como un texto y un
        número. Si intentas evaluar <code>"18" &gt; 10</code>, Python detiene la ejecución con
        <code>TypeError: '&gt;' not supported between instances of 'str' and 'int'</code>, obligándote a convertir el
        texto primero con <code>int("18")</code>.
      </p>

      <div class="interactive-widget" id="m4-cond-lab">
        <div class="widget-title">Laboratorio de condiciones</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m4-cond-left" value="18" aria-label="Valor izquierdo" />
          <select id="m4-cond-op" class="code-btn" aria-label="Operador">
            <option value="==">==</option>
            <option value="!=">!=</option>
            <option value="<">&lt;</option>
            <option value=">">&gt;</option>
            <option value="<=">&lt;=</option>
            <option value=">=" selected>&gt;=</option>
            <option value="in">in</option>
            <option value="not in">not in</option>
          </select>
          <input type="text" class="judge-inputs-field" id="m4-cond-right" value="18" aria-label="Valor derecho" />
        </div>
        <div class="demo-code-line" id="m4-cond-result"></div>
      </div>

      <h2>2.2 Cortocircuito en <code>and</code> / <code>or</code> y precedencia <code>not &gt; and &gt; or</code></h2>
      <p>
        Para combinar condiciones usamos <code>and</code> (ambas verdaderas), <code>or</code> (al menos una verdadera) y
        <code>not</code> (invierte el booleano). Un detalle crucial de ingeniería es que <code>and</code> y <code>or</code>
        usan <strong>evaluación en cortocircuito</strong> (<em>short-circuiting</em>): Python evalúa de izquierda a derecha
        y se detiene en cuanto el resultado final ya está garantizado, sin tocar el lado derecho.
      </p>

      <div class="code-playground" data-filename="short_circuit.py">
        <textarea class="code-editor" spellcheck="false">a = 10
b = 0

# Gracias al cortocircuito, si b == 0 nunca se ejecuta a / b
if b != 0 and a / b > 2:
    print("El cociente supera a 2")
else:
    print("División evitada de forma segura (b es 0)")

es_admin = False
tiene_invitacion = True
if not es_admin and tiene_invitacion:
    print("Acceso de invitado concedido")</textarea>
      </div>

      <p>
        Observa la línea 5: <code>b != 0</code> se evalúa primero y da <code>False</code>. Como en una operación
        <code>and</code> basta un <code>False</code> para que toda la expresión sea falsa, Python aplica cortocircuito y
        <strong>ni siquiera evalúa</strong> <code>a / b &gt; 2</code>, salvando al programa de un
        <code>ZeroDivisionError</code>. Si invirtieras el orden (<code>a / b &gt; 2 and b != 0</code>), explotaría al
        instante.
      </p>
      <p>
        En la línea 12 entra en juego la precedencia de operadores lógicos: en Python siempre se evalúa primero
        <code>not</code>, luego <code>and</code> y por último <code>or</code> (<strong><code>not &gt; and &gt; or</code></strong>).
        Así, <code>not es_admin and tiene_invitacion</code> equivale a <code>(not es_admin) and tiene_invitacion</code>.
        Cuando mezcles <code>and</code> y <code>or</code> en una misma regla, usa paréntesis explícitos para que nadie tenga
        que adivinar la prioridad.
      </p>

      <div class="interactive-widget" id="m4-truth-table">
        <div class="widget-title">Tabla de verdad interactiva: <code>and</code> / <code>or</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-a">Condición A: True</button>
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-b">Condición B: True</button>
        </div>
        <div class="div-cards" id="m4-tt-cards"></div>
      </div>

      <div class="interactive-widget" id="m4-truth-lab">
        <div class="widget-title">Evaluador de tablas de verdad + cortocircuito</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-tl-a">A: True</button>
          <select id="m4-tl-op" class="code-btn" aria-label="Operador lógico">
            <option value="and">and</option>
            <option value="or">or</option>
            <option value="not">not A</option>
          </select>
          <button type="button" class="code-btn btn-viz-add" id="m4-tl-b">B: True</button>
        </div>
        <div class="demo-code-line" id="m4-tl-out"></div>
      </div>

      <h2>2.3 Pertenencia (<code>in</code> / <code>not in</code>) y valores <em>truthy</em> / <em>falsy</em></h2>
      <p>
        Para verificar si un elemento existe dentro de una lista, tupla o string, usa <code>in</code> y su negación
        <code>not in</code>. Además, Python permite usar cualquier objeto directamente como condición: los valores vacíos o
        nulos (<code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>None</code>,
        <code>False</code>) son <strong>falsy</strong> (evalúan a falso), mientras que cualquier número distinto de cero o
        colección no vacía es <strong>truthy</strong>.
      </p>

      <div class="code-playground" data-filename="membership_truthy.py">
        <textarea class="code-editor" spellcheck="false">bloqueados = ["carlos", "eva"]
usuario = "lucia"

if usuario not in bloqueados:
    print(f"{usuario.title()} puede publicar comentarios.")

nombre_ingresado = ""
if not nombre_ingresado:
    print("Error: el nombre no puede estar vacío.")</textarea>
      </div>

      <p>
        En la línea 4, <code>usuario not in bloqueados</code> recorre la lista buscando coincidencia exacta y devuelve
        <code>True</code> al no encontrar a <code>"lucia"</code>. En la línea 8, <code>if not nombre_ingresado:</code>
        aprovecha que una cadena vacía <code>""</code> es <em>falsy</em>; negarla con <code>not</code> produce
        <code>True</code>, disparando la alerta de validación sin necesidad de escribir <code>len(nombre_ingresado) == 0</code>.
      </p>

      <h2>2.4 La trampa mortal: <code>if opcion == "si" or "yes":</code></h2>
      <p>
        Este bug aparece constantemente en código real y no lanza ningún error de sintaxis. Observa por qué la condición de
        abajo entra en el <code>if</code> incluso cuando <code>opcion</code> vale <code>"no"</code>:
      </p>

      <div class="code-block"><pre><code>opcion = "no"
if opcion == "si" or "yes":
    print("¡Confirmado!")   # ¡SE EJECUTA SIEMPRE!

# Cómo lo agrupa Python internamente:
# (opcion == "si") or ("yes")
#      False       or  True   --> True (porque "yes" es un string no vacío: truthy)</code></pre></div>

      <p>
        El operador <code>==</code> tiene mayor prioridad que <code>or</code>, así que Python evalúa primero
        <code>opcion == "si"</code> (que da <code>False</code>) y luego hace <code>False or "yes"</code>. Como la cadena
        no vacía <code>"yes"</code> es <em>truthy</em>, la expresión completa siempre resulta verdadera. La forma correcta
        es repetir la comparación (<code>opcion == "si" or opcion == "yes"</code>) o usar pertenencia limpia:
        <code>if opcion in ("si", "yes"):</code>.
      </p>

      <div class="callout">
        <div class="callout-title">Usa paréntesis al mezclar <code>and</code> y <code>or</code></div>
        <p>
          Aunque <code>and</code> se evalúa antes que <code>or</code>, depender de memoria en condiciones largas genera
          bugs sutiles. Escribir <code>(es_vip or tiene_cupon) and saldo &gt; 0</code> documenta tu intención sin
          ambigüedades.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado: <code>"0"</code> es <em>truthy</em>, pero <code>0</code> es <em>falsy</em></div>
        <p>
          El número entero <code>0</code> evalúa a <code>False</code>, pero la cadena de texto <code>"0"</code> (con un
          carácter dentro) no está vacía y evalúa a <code>True</code>. Convierte entradas de texto a entero antes de
          evaluarlas numéricamente.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>in</code> en listas grandes vs. conjuntos</div>
        <p>
          Comprobar <code>x in lista</code> revisa los elementos uno por uno en orden ($O(n)$), lo cual es instantáneo para
          listas pequeñas, pero si tienes cientos de miles de IDs bloqueados conviene usar un conjunto (<code>set</code>).
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-2"></div>
    `
  },
  {
    id: "m4-leccion-3",
    title: "Lección 3. Sentencias if",
    isSub: false,
    html: `
      <h1>Lección 3 — Sentencias <code>if</code></h1>
      <p>
        Imagina que estás programando el sistema de boletos de un parque temático con cuatro tarifas según la edad: gratis
        para menores de 4 años, 25 dólares entre 4 y 17, 40 dólares para adultos y 20 dólares para mayores de 65. Si
        encadenas mal tus condiciones o usas la estructura equivocada, podrías cobrarle 40 dólares a un niño pequeño o
        aplicar dos tarifas distintas a la misma persona.
      </p>
      <p>
        Elegir correctamente entre un <code>if</code> simple, una cadena exclusiva <code>if-elif-else</code>, múltiples
        <code>if</code> independientes o una expresión ternaria determina si tu lógica de negocio es sólida o frágil.
      </p>

      <h2>3.1 De <code>if</code> simple a <code>if-else</code></h2>
      <p>
        Cuando solo hay una acción opcional, basta un <code>if</code> aislado. Cuando existen exactamente dos caminos
        mutuamente excluyentes (o ocurre A, o ocurre B, nunca ambos), usa <code>if-else</code>.
      </p>

      <div class="code-playground" data-filename="voting.py">
        <textarea class="code-editor" spellcheck="false">edad = 19

if edad >= 18:
    print("¡Tienes edad suficiente para votar!")
    print("Recuerda llevar tu documento de identidad.")
else:
    faltan = 18 - edad
    print(f"Aún no puedes votar; te faltan {faltan} año(s).")</textarea>
      </div>

      <p>
        En la línea 3, <code>edad &gt;= 18</code> evalúa <code>19 &gt;= 18</code> y obtiene <code>True</code>. Python
        ejecuta las líneas 4 y 5 y <strong>salta por completo</strong> el bloque <code>else:</code> de las líneas 7 y 8. Si
        cambias <code>edad = 15</code>, la condición da <code>False</code>, se omiten las líneas 4 y 5, y entra al
        <code>else:</code> calculando <code>faltan = 3</code>.
      </p>
      <p>
        Esta estructura garantiza que exactamente una de las dos ramas se ejecutará en cada corrida: es imposible que el
        flujo entre tanto al <code>if</code> como al <code>else</code>, ni que omita ambos. Cuando necesites representar
        una bifurcación binaria clara (aprobado/reprobado, autenticado/invitado, en stock/agotado), <code>if-else</code>
        comunica esa exclusión mutua sin dejar lugar a dudas.
      </p>

      <h2>3.2 Cadena <code>if-elif-else</code>: exclusividad y orden obligatorio</h2>
      <p>
        Cuando necesitas elegir <strong>una única opción</strong> entre tres o más casos, encadena <code>if</code>, uno o
        más <code>elif</code> (<em>else if</em>) y opcionalmente un <code>else</code> final. Python evalúa las condiciones de
        arriba hacia abajo, <strong>ejecuta únicamente la primera rama verdadera</strong> y descarta todas las demás sin
        siquiera evaluarlas.
      </p>

      <div class="code-playground" data-filename="amusement_park.py">
        <textarea class="code-editor" spellcheck="false">edad = 70

if edad < 4:
    precio = 0
elif edad < 18:
    precio = 25
elif edad < 65:
    precio = 40
else:
    precio = 20

print(f"El costo de tu entrada es \${precio}.")</textarea>
      </div>

      <p>
        Gracias a que la cadena se detiene en la primera coincidencia, no hace falta escribir
        <code>elif edad &gt;= 4 and edad &lt; 18:</code> en la línea 5: si Python llegó hasta ahí es porque
        <code>edad &lt; 4</code> ya resultó <code>False</code>. Con <code>edad = 70</code>, fallan las tres primeras
        pruebas y entra al <code>else:</code> asignando <code>precio = 20</code>.
      </p>
      <p>
        Además, puedes <strong>omitir el <code>else</code> final</strong> sustituyéndolo por un
        <code>elif edad &gt;= 65:</code> cuando quieras evitar que un dato corrupto (por ejemplo una edad negativa o
        <code>None</code>) caiga silenciosamente en una rama comodín.
      </p>

      <div class="interactive-widget" id="m4-branch-demo">
        <div class="widget-title">Diagrama interactivo: cadena <code>if-elif-else</code> por edad</div>
        <div class="slice-sliders">
          <label>edad: <strong id="m4-age-val">12</strong> <input type="range" id="m4-age-slider" min="1" max="80" value="12" /></label>
        </div>
        <div id="m4-branch-lines"></div>
        <div class="demo-code-line" id="m4-branch-result" style="margin-top: 8px;"></div>
      </div>

      <h2>3.3 Error silencioso por mal orden en <code>elif</code></h2>
      <p>
        Como <code>if-elif-else</code> solo ejecuta la primera condición verdadera, colocar primero una condición demasiado
        amplia "secuestra" los casos más específicos que vienen debajo:
      </p>

      <div class="code-block"><pre><code>edad = 70
if edad >= 18:          # ¡Trampa! 70 >= 18 es True
    tarifa = "Adulto"
elif edad >= 65:        # ¡Código muerto! Nunca se alcanza si edad >= 18 va primero
    tarifa = "Senior"
print(tarifa)           # Imprime "Adulto" en vez de "Senior"</code></pre></div>

      <p>
        Ningún número mayor o igual a 65 logrará pasar jamás del primer <code>if edad &gt;= 18:</code>. Siempre ordena tus
        condiciones de la más restrictiva a la más general (o de menor a mayor límite superior) y prueba siempre un valor
        en cada frontera para confirmar que ninguna rama quede inaccesible como código muerto.
      </p>

      <h2>3.4 Múltiples <code>if</code> independientes vs. expresión ternaria</h2>
      <p>
        Si en cambio necesitas comprobar <strong>varias condiciones independientes</strong> donde pueden cumplirse varias a
        la vez (por ejemplo, añadir múltiples extras a una pizza), usa sentencias <code>if</code> separadas sin
        <code>elif</code>. Por otro lado, para asignaciones simples de dos opciones en una sola línea, Python ofrece el
        <strong>operador ternario</strong> <code>valor_si_true if condicion else valor_si_false</code>.
      </p>

      <div class="code-playground" data-filename="multi_if_and_ternary.py">
        <textarea class="code-editor" spellcheck="false">extras = ["champiñones", "queso extra"]

if "champiñones" in extras:
    print("Añadiendo champiñones.")
if "pepperoni" in extras:
    print("Añadiendo pepperoni.")
if "queso extra" in extras:
    print("Añadiendo queso extra.")

edad = 20
estado = "mayor" if edad >= 18 else "menor"
print("Estado legal:", estado)</textarea>
      </div>

      <p>
        En las líneas 3 a 8 cada <code>if</code> se evalúa por su cuenta: como <code>"champiñones"</code> y
        <code>"queso extra"</code> están en la lista, se ejecutan el primero y el tercero, mientras que el segundo se
        salta. Si hubiéramos usado <code>elif</code> por error, el sistema habría añadido solo los champiñones y habría
        ignorado el queso extra por completo.
      </p>
      <p>
        En la línea 11, la expresión ternaria evalúa primero la condición central <code>edad &gt;= 18</code>; como es
        <code>True</code>, devuelve la rama izquierda (<code>"mayor"</code>) sin evaluar la parte derecha y la asigna a
        <code>estado</code>. Si <code>edad</code> fuera <code>15</code>, devolvería <code>"menor"</code>. Es ideal para
        asignar etiquetas cortas o valores por defecto en una sola línea limpia, sin inflar el archivo con cuatro líneas
        de <code>if-else</code>.
      </p>

      <div class="interactive-widget" id="m4-branch-router">
        <div class="widget-title">Ruteador animado: <code>if-elif-else</code> vs. múltiples <code>if</code></div>
        <div class="slice-sliders">
          <label>edad: <strong id="m4-br-age-val">20</strong> <input type="range" id="m4-br-age" min="0" max="80" value="20" /></label>
        </div>
        <div class="div-cards" id="m4-br-panels"></div>
      </div>

      <div class="interactive-widget" id="m4-predict-game">
        <div class="widget-title">Juego: ¿Qué se imprime? (<span id="m4-pred-count">1/3</span>)</div>
        <div class="demo-code-line" id="m4-pred-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" id="m4-pred-opts" style="margin-top: 10px;"></div>
        <div id="m4-pred-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="callout">
        <div class="callout-title">Regla rápida: exclusivo vs. acumulativo</div>
        <p>
          Pregúntate: <em>"¿Pueden cumplirse dos casos a la vez para el mismo dato?"</em> Si la respuesta es no (categoría
          única, tarifa, nota), usa <code>if-elif-else</code>. Si la respuesta es sí (etiquetas, permisos, ingredientes),
          usa varios <code>if</code> independientes.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Omitir <code>else</code> protege contra casos inesperados</div>
        <p>
          Un <code>else:</code> genérico atrapa cualquier valor que no coincidió arriba, incluyendo errores de entrada.
          En validaciones críticas, es más seguro usar un último <code>elif</code> explícito para el caso esperado.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No anides expresiones ternarias</div>
        <p>
          <code>a if c1 else b if c2 else c</code> es válido en Python, pero ilegible para cualquier humano. Reserva el
          ternario únicamente para decisiones binarias cortas y usa <code>if-elif-else</code> si hay tres o más ramas.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-3"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-7"></div>
    `
  }
];
