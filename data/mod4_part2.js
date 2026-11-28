window.MOD4_PART2 = [
  {
    id: "m4-leccion-4",
    title: "Lección 4. Usar sentencias if con listas",
    isSub: false,
    html: `
      <h1>Lección 4 — Usar sentencias <code>if</code> con listas</h1>
      <p>
        En una aplicación de comercio electrónico o de gestión de pedidos, las decisiones casi nunca ocurren sobre una
        variable suelta: ocurren sobre colecciones enteras. Tienes que detectar si el carrito de compras llegó vacío antes
        de cobrar, avisar cuando un artículo específico del pedido se quedó sin inventario o cruzar la lista de productos
        solicitados por el cliente contra el catálogo real de la tienda.
      </p>
      <p>
        Al combinar bucles <code>for</code> con sentencias <code>if</code> y el operador <code>in</code>, puedes expresar
        todas estas reglas de negocio en pocas líneas claras, legibles y resistentes a casos borde.
      </p>

      <h2>4.1 Detectar elementos especiales dentro de un recorrido</h2>
      <p>
        Cuando recorres una lista de pedidos, normalmente aplicas una acción estándar a la mayoría de los elementos, pero
        necesitas interceptar uno o varios casos especiales antes de procesarlos.
      </p>

      <div class="code-playground" data-filename="toppings.py">
        <textarea class="code-editor" spellcheck="false">ingredientes = ["champiñones", "pimientos verdes", "queso extra"]

for ingrediente in ingredientes:
    if ingrediente == "pimientos verdes":
        print("Lo siento, no tenemos pimientos verdes ahora.")
    else:
        print(f"Añadiendo {ingrediente} a tu pizza.")

print("\\n¡Tu pizza está lista!")</textarea>
      </div>

      <p>
        En la línea 3, el bucle <code>for</code> extrae cada ingrediente de la lista uno por uno. En la línea 4, el
        <code>if</code> actúa como filtro por cada iteración: cuando <code>ingrediente</code> vale
        <code>"pimientos verdes"</code>, imprime el aviso de falta de stock; para <code>"champiñones"</code> y
        <code>"queso extra"</code>, la condición es <code>False</code> y ejecuta el bloque <code>else:</code> sin
        interrumpir el resto del pedido ni descartar la pizza completa.
      </p>
      <p>
        Observa la línea 9 sin indentación: una vez revisados todos los ingredientes, el flujo sale del bucle y confirma
        el cierre del pedido una sola vez.
      </p>

      <h2>4.2 Verificar listas vacías de forma pythónica (<code>if carrito:</code>)</h2>
      <p>
        ¿Qué pasa si el usuario envía un pedido sin haber elegido ningún ingrediente? Si entras directo al
        <code>for</code> sobre una lista vacía <code>[]</code>, el bucle da cero vueltas y el programa terminaría
        imprimiendo <em>"¡Tu pizza está lista!"</em> sin haber puesto nada. Antes de iterar, debemos comprobar si la lista
        contiene elementos.
      </p>

      <div class="code-playground" data-filename="empty_cart.py">
        <textarea class="code-editor" spellcheck="false">carrito = []

if carrito:
    for producto in carrito:
        print(f"Procesando {producto}...")
    print("Pedido confirmado.")
else:
    print("Tu carrito está vacío. ¿Deseas agregar algún producto?")</textarea>
      </div>

      <p>
        En lugar de escribir <code>if len(carrito) &gt; 0:</code>, la forma idiomática en Python es simplemente
        <code>if carrito:</code>. Como toda colección vacía es <em>falsy</em> y toda colección con al menos un elemento es
        <em>truthy</em>, Python evalúa <code>if []:</code> como <code>False</code> en tiempo constante $O(1)$ y salta
        directamente al bloque <code>else:</code>.
      </p>
      <p>
        Si agregas un artículo (<code>carrito = ["teclado"]</code>), <code>if carrito:</code> pasa a ser <code>True</code>,
        entra al bucle interno y procesa el pedido completo.
      </p>

      <h2>4.3 Cruzar dos listas con <code>in</code> y evitar comparaciones repetitivas</h2>
      <p>
        Un patrón muy común en producción es validar una lista de entrada (<code>pedidos</code>) contra una lista o tupla
        maestra de opciones válidas (<code>disponibles</code>). Si intentaras resolver esto con un <code>if-elif</code> por
        cada producto disponible, tendrías que reescribir el código cada vez que cambiara el menú. Usar <code>in</code>
        elimina toda esa repetición.
      </p>

      <div class="code-playground" data-filename="two_lists.py">
        <textarea class="code-editor" spellcheck="false">disponibles = ("champiñones", "aceitunas", "pepperoni", "queso extra")
pedidos = ["champiñones", "papas fritas", "queso extra"]

if not pedidos:
    print("No se solicitaron ingredientes.")
else:
    for pedido in pedidos:
        if pedido in disponibles:
            print(f"✅ Añadiendo {pedido}.")
        else:
            print(f"❌ Lo siento, no trabajamos {pedido}.")</textarea>
      </div>

      <p>
        Fíjate en la arquitectura de este bloque: primero guardamos <code>disponibles</code> en una tupla inmutable porque
        el menú del día no debería alterarse durante la ejecución. En la línea 4 protegemos el caso borde de una lista de
        <code>pedidos</code> vacía con <code>if not pedidos:</code>.
      </p>
      <p>
        Dentro del <code>else:</code>, el bucle recorre cada elemento solicitado y la línea 8 pregunta
        <code>if pedido in disponibles:</code>. Cuando <code>pedido</code> es <code>"papas fritas"</code>, la búsqueda en
        <code>disponibles</code> devuelve <code>False</code> y el programa rechaza ese ítem con elegancia sin interrumpir
        los demás ingredientes válidos.
      </p>

      <div class="interactive-widget" id="m4-pizza-demo">
        <div class="widget-title">Demo interactiva "Pizzería": disponibles vs. solicitados</div>
        <p style="font-size: 0.88rem; margin-bottom: 8px;">
          Disponibles: <code>["champiñones", "aceitunas", "pepperoni", "queso extra"]</code>
        </p>
        <div class="demo-controls" id="m4-pizza-checks">
          <label class="quiz-option"><input type="checkbox" value="champiñones" checked /> champiñones</label>
          <label class="quiz-option"><input type="checkbox" value="papas fritas" checked /> papas fritas</label>
          <label class="quiz-option"><input type="checkbox" value="queso extra" checked /> queso extra</label>
          <label class="quiz-option"><input type="checkbox" value="piña" /> piña</label>
        </div>
        <div class="demo-code-line" id="m4-pizza-out" style="white-space: pre-wrap;"></div>
      </div>

      <h2>4.4 Error de caso borde: asumir que una lista siempre trae datos o tipos esperados</h2>
      <p>
        Si olvidas comprobar si la lista está vacía o si contiene <code>None</code> antes de acceder al primer elemento o
        normalizar texto, tu programa fallará justo cuando llegue una petición incompleta:
      </p>

      <div class="code-block"><pre><code>pedidos = []
if pedidos[0] == "champiñones":   # No verificamos if pedidos: primero
    print("Con champiñones")

# Traceback (most recent call last):
#   File "edge_case.py", line 2, in &lt;module&gt;
#     if pedidos[0] == "champiñones":
# IndexError: list index out of range</code></pre></div>

      <p>
        La solución limpia aprovecha el cortocircuito visto en la Lección 2:
        <code>if pedidos and pedidos[0] == "champiñones":</code>. Si <code>pedidos</code> está vacía, la parte izquierda
        da <code>False</code> y Python nunca intenta leer <code>pedidos[0]</code>.
      </p>
      <p>
        Este patrón defensivo protege tus programas frente a datos reales incompletos provenientes de formularios, archivos
        CSV o respuestas de APIs. Antes de indexar una posición específica o transformar un elemento con métodos de
        string, verifica primero que la colección no esté vacía y que el dato tenga el formato esperado; así conviertes
        posibles caídas en producción en mensajes claros para el usuario.
      </p>

      <div class="callout">
        <div class="callout-title">Prefiere <code>if lista:</code> sobre <code>if len(lista) &gt; 0:</code></div>
        <p>
          PEP 8 recomienda explícitamente evaluar secuencias por su valor de verdad (<code>if carrito:</code> o
          <code>if not carrito:</code>). Es más rápido de leer, más corto y funciona igual para listas, tuplas, conjuntos y
          diccionarios.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado si la variable puede ser <code>None</code> además de <code>[]</code></div>
        <p>
          Tanto <code>None</code> como <code>[]</code> son <em>falsy</em>. Si necesitas distinguir entre "el usuario no envió
          lista" (<code>None</code>) y "envió una lista vacía" (<code>[]</code>), comprueba primero
          <code>if pedidos is None:</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Normaliza mayúsculas al cruzar listas de usuarios</div>
        <p>
          <code>"Champiñones" in ["champiñones"]</code> devuelve <code>False</code>. Cuando valides texto escrito por
          personas contra un catálogo en minúsculas, compara usando <code>pedido.strip().lower() in disponibles</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-8"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-9"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-11"></div>
    `
  },
  {
    id: "m4-leccion-5",
    title: "Lección 5. Dar estilo a tus sentencias if",
    isSub: false,
    html: `
      <h1>Lección 5 — Dar estilo a tus sentencias <code>if</code></h1>
      <p>
        A medida que tus programas crecen, las sentencias <code>if</code> tienden a acumular comparaciones largas,
        banderas booleanas redundantes y bloques anidados uno dentro de otro en forma de "flecha" hacia la derecha. Ese
        código puede pasar todas las pruebas funcionales, pero cuando vuelves a leerlo semanas después necesitas lápiz y
        papel para entender bajo qué condiciones se ejecuta cada línea.
      </p>
      <p>
        En esta lección reunimos las convenciones oficiales de <strong>PEP 8</strong> y los modismos profesionales de
        Python para que tus condicionales se lean casi como frases en lenguaje natural.
      </p>

      <h2>5.1 Espaciado PEP 8 y comparaciones encadenadas pythónicas</h2>
      <p>
        La regla base de PEP 8 para pruebas condicionales es sencilla: coloca <strong>un único espacio</strong> alrededor
        de cada operador de comparación (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>,
        <code>&gt;</code>, <code>&gt;=</code>), de modo que <code>if edad &lt; 4:</code> respire visualmente frente al
        ilegible <code>if edad&lt;4:</code>.
      </p>
      <p>
        Además, cuando necesites comprobar si un número cae dentro de un intervalo, Python permite <strong>encadenar
        comparaciones</strong> igual que en matemáticas (<code>18 &lt;= edad &lt;= 65</code>) en lugar de repetir la
        variable con <code>and</code>.
      </p>

      <div class="code-playground" data-filename="chained_comparisons.py">
        <textarea class="code-editor" spellcheck="false">edad = 34

# Estilo poco idiomático:
# if edad >= 18 and edad <= 65:

# Estilo pythónico encadenado + PEP 8:
if 18 <= edad <= 65:
    print("Rango laboral activo.")

nota = 8.5
if 0 <= nota <= 10:
    print(f"Nota válida: {nota}")</textarea>
      </div>

      <p>
        En la línea 7, Python evalúa <code>18 &lt;= edad &lt;= 65</code> internamente como
        <code>(18 &lt;= edad) and (edad &lt;= 65)</code>, pero con una ventaja adicional: si en lugar de una variable
        simple hubiera una llamada a función, Python solo la evaluaría una vez. La lectura de izquierda a derecha deja
        claro al instante que <code>edad</code> debe estar atrapada entre <code>18</code> y <code>65</code>, evitando
        errores de signo al escribir dos comparaciones por separado.
      </p>

      <h2>5.2 Evitar <code>== True</code>, <code>== False</code> y <code>== None</code></h2>
      <p>
        Dos redundancias delatan de inmediato a quien viene de otro lenguaje: comparar un booleano contra <code>True</code>
        o <code>False</code>, y comparar contra <code>None</code> usando <code>==</code> en lugar del operador de
        identidad <code>is</code>.
      </p>

      <div class="code-playground" data-filename="boolean_style.py">
        <textarea class="code-editor" spellcheck="false">usuario_activo = True
descuento = None

# Incorrecto en PEP 8: if usuario_activo == True:
if usuario_activo:
    print("Sesión habilitada.")

# Incorrecto en PEP 8: if descuento == None:
if descuento is None:
    print("Sin descuento aplicado todavía.")</textarea>
      </div>

      <p>
        En la línea 5, <code>usuario_activo</code> ya contiene un booleano (<code>True</code>). Escribir
        <code>usuario_activo == True</code> es redundante: equivale a preguntar <em>"¿es verdad que es verdad?"</em>. Para
        el caso opuesto basta <code>if not usuario_activo:</code>.
      </p>
      <p>
        En la línea 9 usamos <code>is None</code> (o <code>is not None</code> cuando esperamos un valor). En Python existe
        una única instancia global de <code>None</code> en memoria; <code>is</code> compara identidad exacta de objeto y es
        el estándar obligatorio de PEP 8 porque ciertos objetos personalizados pueden alterar el comportamiento de
        <code>==</code>.
      </p>

      <h2>5.3 Error de estilo/lógica: anidamiento profundo vs. condiciones planas</h2>
      <p>
        Observa cómo el anidamiento excesivo (el llamado <em>código hadouken</em>) oculta la lógica principal bajo capas de
        indentación, y cómo podemos aplanarlo combinando condiciones o usando salidas tempranas:
      </p>

      <div class="code-block"><pre><code># Difícil de seguir (anidamiento profundo):
if usuario_activo:
    if tiene_permiso:
        if saldo &gt; 0:
            print("Compra autorizada")

# Limpio y plano:
if usuario_activo and tiene_permiso and saldo &gt; 0:
    print("Compra autorizada")</code></pre></div>

      <p>
        Cuando las condiciones simplemente deben cumplirse todas a la vez para ejecutar una acción, unirlas con
        <code>and</code> (o dividirlas en paréntesis multilínea si superan los 79 caracteres) reduce la sangría de 12
        espacios a 4 y hace evidente de un vistazo qué exige el sistema. Dentro de funciones, también se usan
        <strong>cláusulas de guarda</strong> (salir temprano con <code>return</code> si falla una validación) para mantener
        el flujo principal pegado al margen izquierdo.
      </p>

      <div class="code-playground" data-filename="clean_guards.py">
        <textarea class="code-editor" spellcheck="false">tiene_stock = True
pago_aprobado = True
monto = 45.0

if (
    tiene_stock
    and pago_aprobado
    and 0 < monto <= 500
):
    print("Orden lista para despacho.")</textarea>
      </div>

      <p>
        Aquí combinamos todas las reglas en un solo bloque legible: el paréntesis exterior permite alinear cada condición
        en su propia línea respetando el límite de 79 caracteres de PEP 8, y el rango <code>0 &lt; monto &lt;= 500</code>
        valida límite inferior y superior sin repetir <code>monto</code>.
      </p>
      <p>
        Observa también cómo el orden de las variables booleanas al principio facilita la lectura: primero verificamos el
        estado del inventario (<code>tiene_stock</code>), luego la confirmación financiera (<code>pago_aprobado</code>) y
        finalmente la restricción numérica del importe. Cualquier desarrollador que abra este archivo dentro de seis meses
        comprenderá al instante los tres requisitos exactos para despachar una orden, sin tener que descifrar niveles de
        anidamiento ni comparaciones redundantes.
      </p>

      <div class="interactive-widget" id="m4-pep8-if-game">
        <div class="widget-title">Mini juego: ¿Cuál sentencia <code>if</code> sigue PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Opción A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>if edad&lt;4:
  precio=0
elif edad&lt;18:
  precio=25</code></pre>
          </div>
          <div class="div-card">
            <strong>Opción B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>if edad < 4:
    precio = 0
elif edad < 18:
    precio = 25</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep4="a">Elegir Opción A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep4="b">Elegir Opción B</button>
        </div>
        <div id="m4-pep8-if-fb" style="font-size: 0.9rem;"></div>
      </div>

      <div class="callout">
        <div class="callout-title">Usa <code>is not None</code>, nunca <code>not x is None</code></div>
        <p>
          PEP 8 señala expresamente que <code>if valor is not None:</code> es mucho más legible y natural que
          <code>if not valor is None:</code>, aunque ambos funcionen exactamente igual en tiempo de ejecución en Python.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al distinguir <code>if x is not None:</code> de <code>if x:</code></div>
        <p>
          Si una función puede devolver <code>0</code> como dato válido o <code>None</code> cuando falló una búsqueda, no
          escribas <code>if resultado:</code> porque trataría el <code>0</code> válido como un fallo al ser <em>falsy</em>.
          Usa siempre <code>if resultado is not None:</code> para distinguir con precisión entre ausencia de dato y valor
          numérico cero.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses <code>is</code> para comparar números o textos</div>
        <p>
          <code>is</code> comprueba si dos variables apuntan exactamente al <strong>mismo objeto en memoria</strong>, no si
          contienen el mismo valor. Aunque CPython cachea enteros pequeños como <code>5</code>, comparar números grandes o
          cadenas dinámicas con <code>is</code> falla de forma impredecible. Reserva <code>is</code> exclusivamente para
          <code>None</code> (y singletons) y usa siempre <code>==</code> para números, cadenas y listas.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-12"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-13"></div>
    `
  },
  {
    id: "m4-resumen",
    title: "Resumen del Módulo 4",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 4</h1>
      <p>
        En este módulo aprendiste a controlar el flujo de tus programas mediante pruebas condicionales,
        cadenas <code>if-elif-else</code>, combinación con listas y estilo PEP 8.
      </p>

      <h2>Insignias del Módulo 4</h2>
      <div class="badge-grid" id="m4-badges">
        <div class="mod-badge" data-badge="detective">
          <div class="mod-badge-title">🔍 Detective de condiciones</div>
          <div class="mod-badge-desc">Completa la Lección 2 del Módulo 4.</div>
        </div>
        <div class="mod-badge" data-badge="decisiones">
          <div class="mod-badge-title">🧭 Tomador de decisiones</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 4.</div>
        </div>
        <div class="mod-badge" data-badge="guardian">
          <div class="mod-badge-title">🛡️ Guardián de listas</div>
          <div class="mod-badge-desc">Completa la Lección 4 del Módulo 4.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 4</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m4-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m4-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Concepto</th><th>Sintaxis</th><th>Descripción</th></tr>
        </thead>
        <tbody>
          <tr><td>Comparación</td><td><code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td><td>Devuelve <code>True</code> o <code>False</code>.</td></tr>
          <tr><td>Lógicos</td><td><code>cond1 and cond2</code> / <code>cond1 or cond2</code></td><td>Combinan múltiples pruebas condicionales.</td></tr>
          <tr><td>Pertenencia</td><td><code>x in lista</code> / <code>x not in lista</code></td><td>Comprueba si un elemento está o no en una lista.</td></tr>
          <tr><td><code>if-elif-else</code></td><td><code>if c1: ... elif c2: ... else: ...</code></td><td>Ejecuta solo la primera rama verdadera.</td></tr>
          <tr><td>Lista vacía</td><td><code>if lista:</code></td><td><code>True</code> si tiene elementos; <code>False</code> si está vacía.</td></tr>
          <tr><td>Estilo PEP 8</td><td><code>if edad &lt; 4:</code></td><td>Un espacio alrededor de operadores de comparación.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod4-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué diferencia hay entre <code>=</code> y <code>==</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q1" value="a" /> Son idénticos.</label>
            <label class="quiz-option"><input type="radio" name="m4q1" value="b" /> <code>=</code> asigna un valor; <code>==</code> compara igualdad.</label>
            <label class="quiz-option"><input type="radio" name="m4q1" value="c" /> <code>==</code> solo funciona con números.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cómo comparas dos textos ignorando mayúsculas sin modificar la variable original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q2" value="a" /> <code>nombre.lower() == "audi"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="b" /> <code>nombre = "audi"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="c" /> <code>nombre.strip() == "Audi"</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué devuelve <code>True and False</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q3" value="a" /> <code>True</code></label>
            <label class="quiz-option"><input type="radio" name="m4q3" value="b" /> <code>None</code></label>
            <label class="quiz-option"><input type="radio" name="m4q3" value="c" /> <code>False</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué operador comprueba si un usuario NO está en una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q4" value="a" /> <code>!= in</code></label>
            <label class="quiz-option"><input type="radio" name="m4q4" value="b" /> <code>not in</code></label>
            <label class="quiz-option"><input type="radio" name="m4q4" value="c" /> <code>out of</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. En una cadena <code>if-elif-else</code>, ¿cuántos bloques se ejecutan como máximo?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q5" value="a" /> Solo uno (el primero cuya condición sea <code>True</code>).</label>
            <label class="quiz-option"><input type="radio" name="m4q5" value="b" /> Todos los que sean <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q5" value="c" /> Siempre se ejecuta también el <code>else</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Cuándo debes usar varios <code>if</code> seguidos en lugar de <code>if-elif-else</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q6" value="a" /> Cuando solo debe ejecutarse una opción.</label>
            <label class="quiz-option"><input type="radio" name="m4q6" value="b" /> Cuando quieres ahorrar dos puntos.</label>
            <label class="quiz-option"><input type="radio" name="m4q6" value="c" /> Cuando necesitas evaluar todas las condiciones independientemente.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cómo evalúa Python <code>if []:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q7" value="a" /> Como <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q7" value="b" /> Como <code>False</code> (lista vacía).</label>
            <label class="quiz-option"><input type="radio" name="m4q7" value="c" /> Lanza <code>ValueError</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Es obligatorio incluir siempre un bloque <code>else</code> al final de un <code>if-elif</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q8" value="a" /> No, se puede omitir o terminar con un <code>elif</code> específico.</label>
            <label class="quiz-option"><input type="radio" name="m4q8" value="b" /> Sí, siempre da error de sintaxis sin <code>else</code>.</label>
            <label class="quiz-option"><input type="radio" name="m4q8" value="c" /> Solo si usas números.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Cuál línea sigue correctamente el estilo PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q9" value="a" /> <code>if edad&lt;18:</code></label>
            <label class="quiz-option"><input type="radio" name="m4q9" value="b" /> <code>if edad  &lt;  18 :</code></label>
            <label class="quiz-option"><input type="radio" name="m4q9" value="c" /> <code>if edad &lt; 18:</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué valores booleanos válidos existen en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m4q10" value="a" /> <code>true</code> y <code>false</code> en minúsculas.</label>
            <label class="quiz-option"><input type="radio" name="m4q10" value="b" /> <code>True</code> y <code>False</code> con inicial mayúscula.</label>
            <label class="quiz-option"><input type="radio" name="m4q10" value="c" /> <code>YES</code> y <code>NO</code>.</label>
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
