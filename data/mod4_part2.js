window.MOD4_PART2 = [
  {
    id: "m4-leccion-4",
    title: "Lección 4. Usar sentencias if con listas",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 4 · Lección 4: Usar sentencias <code>if</code> con listas</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-3">M4-L3 (if-elif-else)</a> y <a href="#m3-leccion-1">M3-L1 (Bucle for)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Combinar <code>for</code> e <code>if</code> para detectar casos especiales mientras recorres una colección.</li>
            <li>Comprobar si una lista está vacía de forma pythónica con <code>if lista:</code> antes de procesarla.</li>
            <li>Cruzar una lista de pedidos contra un catálogo disponible usando <code>in</code> y normalización con <code>.lower()</code>.</li>
            <li>Proteger accesos por índice aprovechando el cortocircuito (<code>if lista and lista[0] == ...:</code>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En una feria o un almacén las decisiones rara vez se toman sobre un dato suelto: se toman sobre pedidos enteros. Hay que detectar cuando el carrito llega vacío antes de cobrar, avisar si un producto específico se agotó sin cancelar el resto de la compra y validar la lista del cliente contra el catálogo real del local. Al unir <code>for</code>, <code>if</code> e <code>in</code> resuelves estos escenarios con muy pocas líneas.
      </p>

      <h2>1. Interceptar casos especiales dentro de un bucle <code>for</code></h2>
      <p>
        Cuando recorres una lista de compras, la mayoría de los productos sigue el flujo normal, pero uno o dos pueden requerir un aviso distinto (por ejemplo, un producto agotado o un ítem con descuento). Colocar un <code>if-else</code> dentro del <code>for</code> evalúa cada elemento por separado sin detener el recorrido de los demás.
      </p>

      <div class="code-playground" data-filename="pedido_almacen.py">
        <textarea class="code-editor" spellcheck="false">productos = ["palta", "tomate", "cilantro"]

for producto in productos:
    if producto == "cilantro":
        print("Lo siento, hoy no llegó cilantro fresco.")
    else:
        print(f"Agregando {producto} a tu bolsa.")

print("Pedido revisado por completo.")</textarea>
      </div>

      <p>
        Observa cómo trabajan juntos los dos niveles de indentación en <code>pedido_almacen.py</code>: el bucle <code>for producto in productos:</code> entrega cada cadena en orden; dentro del bucle (4 espacios), el <code>if producto == "cilantro":</code> decide qué mensaje mostrar (8 espacios); y finalmente la línea 9 sin sangría se ejecuta una sola vez al cerrar el bucle, confirmando que toda la bolsa fue revisada aunque faltara el cilantro.</p>
      <p>
        Este patrón de interceptar excepciones dentro de un recorrido aparece en casi cualquier aplicación real: saltar usuarios inactivos en una lista de envíos, resaltar productos con stock bajo en un inventario o aplicar un trato especial al administrador de un sistema sin duplicar bucles.
      </p>

      <h2>2. Verificar listas vacías con <code>if lista:</code></h2>
      <p>
        Si un cliente envía un carrito vacío (<code>[]</code>) y entras directo al <code>for</code>, el bucle da cero vueltas y el programa podría confirmar un pedido inexistente. Antes de iterar, comprueba si hay elementos escribiendo <code>if carrito:</code> (más limpio y pythónico que <code>if len(carrito) &gt; 0:</code>), porque una lista vacía es <em>falsy</em> y cualquier lista con al menos un elemento es <em>truthy</em>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m4-4-a">En <code>carrito_vacio.py</code>, <code>carrito</code> parte vacío (<code>[]</code>). ¿Entrará al bucle <code>for</code> o saltará directo al <code>else</code>?</label>
          <textarea id="pred-m4-4-a" class="predict-input" rows="2" placeholder="Anota qué mensaje aparecerá en pantalla..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>[]</code> es <em>falsy</em>, así que salta directo al <code>else:</code> e imprime el aviso de carrito vacío sin ejecutar el <code>for</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="carrito_vacio.py">
        <textarea class="code-editor" spellcheck="false">carrito = []

if carrito:
    for item in carrito:
        print(f"Procesando {item}...")
    print("Compra confirmada.")
else:
    print("Tu carrito está vacío. Agrega al menos un producto.")</textarea>
      </div>

      <h2>3. Cruzar dos listas con <code>in</code> y proteger índices por cortocircuito</h2>
      <p>
        Para validar una lista de pedidos contra un catálogo fijo (guardado en una tupla inmutable <code>disponibles</code>), basta preguntar <code>if pedido in disponibles:</code> dentro del bucle. Así no tienes que escribir un <code>elif</code> por cada artículo del local: si mañana agregas diez productos nuevos a <code>disponibles</code>, la lógica del bucle sigue funcionando sin cambiar una sola línea de código.</p>
      <p>
        Nota también cómo combinamos dos capas de protección en <code>cruzar_catalogo.py</code>: primero <code>if not pedidos:</code> atrapa el caso borde de una solicitud vacía antes de entrar al bucle; y dentro del <code>else:</code>, cada elemento solicitado se contrasta contra la tupla de productos disponibles. Si el cliente escribe textos con mayúsculas mixtas o espacios sobrantes, conviene normalizar con <code>pedido.strip().lower()</code> en una variable temporal <code>limpio</code> antes de evaluar <code>limpio in disponibles</code>.
      </p>

      <div class="code-playground" data-filename="cruzar_catalogo.py">
        <textarea class="code-editor" spellcheck="false">disponibles = ("palta", "tomate", "pan", "queso")
pedidos = ["palta", "mango", "queso"]

if not pedidos:
    print("No hay productos solicitados.")
else:
    for pedido in pedidos:
        if pedido in disponibles:
            print(f"Disponible: {pedido}")
        else:
            print(f"Sin stock de: {pedido}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Vacía <code>pedidos = []</code> en <code>cruzar_catalogo.py</code> y ejecuta de nuevo. Luego prueba con <code>pedidos = ["Palta", "pan"]</code> y corrige la línea del <code>if</code> usando <code>pedido.lower() in disponibles</code> para que reconozca <code>"Palta"</code>.
        </p>
      </div>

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

      <p>
        Si además necesitas consultar un índice específico como <code>pedidos[0]</code> o <code>pedidos[-1]</code> dentro de un <code>if</code>, protégelo siempre primero aprovechando el cortocircuito visto en la Lección 2: escribe <code>if pedidos and pedidos[0] == "palta":</code>. Como <code>pedidos</code> va a la izquierda, si la lista está vacía (<code>[]</code>) la condición se detiene de inmediato devolviendo <code>False</code> y jamás intenta leer la posición <code>0</code>. Sin esa guarda previa sobre una lista vacía, Python 3.12 detiene el programa con <code>IndexError: list index out of range</code>:
      </p>

      <div class="code-playground" data-filename="error_indice_vacia.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">pedidos = []
if pedidos[0] == "palta":
    print("Parte con palta")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: olvidar normalizar al buscar con <code>in</code></div>
        <p>
          <code>"Palta" in ("palta", "queso")</code> devuelve <code>False</code> porque la <code>P</code> mayúscula no coincide con <code>p</code>. Usa <code>item.strip().lower() in catalogo</code> cuando el catálogo esté en minúsculas para que los espacios y mayúsculas del usuario no rechacen un producto que sí existe en tu tienda ni obliguen al cliente a adivinar cómo escribiste cada nombre en el catálogo interno.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: invertir el orden del cortocircuito</div>
        <p>
          Escribir <code>if pedidos[0] == "palta" and pedidos:</code> falla con <code>IndexError: list index out of range</code> sobre <code>[]</code> porque evalúa <code>pedidos[0]</code> primero. Pon siempre la guarda <code>pedidos</code> a la izquierda para aprovechar el cortocircuito de <code>and</code>. Este hábito defensivo evita la mayoría de las caídas en producción cuando llegan listas vacías desde formularios o archivos externos.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m4-l4">
        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">1. (Esta lección) ¿Cuál es la forma más segura y pythónica de revisar si el primer elemento de <code>cola</code> es <code>"urgente"</code> aunque <code>cola</code> pueda venir vacía?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Si cola está vacía, el cortocircuito detiene el and antes de leer cola[0]."><input type="radio" name="qm4l4_1" value="a" /> <code>if cola and cola[0] == "urgente":</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: al evaluar cola[0] primero, lanzará IndexError si cola está vacía."><input type="radio" name="qm4l4_1" value="b" /> <code>if cola[0] == "urgente" and cola:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: si cola está vacía, cola[0] lanza IndexError: list index out of range."><input type="radio" name="qm4l4_1" value="c" /> <code>if cola[0] == "urgente":</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M3) ¿Por qué conviene guardar <code>disponibles</code> como tupla en <code>disponibles = ("palta", "tomate")</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: el operador in funciona tanto en listas como en tuplas."><input type="radio" name="qm4l4_2" value="a" /> Porque el operador <code>in</code> solo existe en tuplas.</label>
            <label class="quiz-option" data-feedback="Incorrecto: las tuplas no convierten strings a minúsculas automáticamente."><input type="radio" name="qm4l4_2" value="b" /> Porque ignora automáticamente mayúsculas y minúsculas.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Protege el catálogo fijo contra modificaciones accidentales mientras recorres los pedidos."><input type="radio" name="qm4l4_2" value="c" /> Porque el catálogo es fijo y la tupla evita mutarlo por accidente.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) Si <code>pendientes = []</code>, ¿cómo evalúa Python <code>if not pendientes:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: [] es falsy, por lo que not [] se convierte en True."><input type="radio" name="qm4l4_3" value="a" /> Como <code>False</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Una lista vacía es falsy y not la invierte a True, entrando al bloque."><input type="radio" name="qm4l4_3" value="b" /> Como <code>True</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: no lanza ningún error; es el patrón estándar para detectar listas vacías."><input type="radio" name="qm4l4_3" value="c" /> Lanza <code>ValueError</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Combina <code>for</code> e <code>if</code> para filtrar o destacar elementos especiales durante un recorrido.</li>
        <li>Usa <code>if lista:</code> o <code>if not lista:</code> para detectar listas vacías de forma limpia.</li>
        <li>Cruza pedidos contra un catálogo con <code>if item in disponibles:</code> en lugar de múltiples <code>elif</code>.</li>
        <li>Normaliza con <code>.strip().lower()</code> antes de comprobar pertenencia de textos escritos por usuarios.</li>
        <li>Protege índices con cortocircuito: <code>if lista and lista[0] == ...:</code> evita <code>IndexError</code> cuando la lista llega vacía. Ten presente también que si una variable puede recibir tanto <code>[]</code> como <code>None</code> (ambos son <em>falsy</em>), conviene verificar primero <code>if pedidos is None:</code> antes de evaluar el contenido de la lista. Combinar estas guardas con bucles <code>for</code> convierte datos reales incompletos en mensajes claros para el usuario final en lugar de caídas inesperadas.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m4-leccion-5">Lección 5 (Dar estilo a tus sentencias <code>if</code>)</a> aprenderás comparaciones encadenadas, <code>is None</code> y cómo escribir condicionales limpios bajo PEP 8.
      </p>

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
    v: 2,
    html: `
      <h1>Módulo 4 · Lección 5: Dar estilo a tus sentencias <code>if</code></h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-4">M4-L4 (if con listas)</a> y <a href="#m3-leccion-6">M3-L6 (PEP 8)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar el espaciado oficial de PEP 8 alrededor de los operadores de comparación.</li>
            <li>Reemplazar rangos verbosos con <code>and</code> por comparaciones encadenadas (<code>18 &lt;= edad &lt;= 65</code>).</li>
            <li>Eliminar redundancias como <code>== True</code>, <code>== False</code> y usar <code>is None</code> / <code>is not None</code>.</li>
            <li>Aplanar condicionales profundamente anidados para mejorar la legibilidad.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando un programa acumula reglas de negocio, los bloques <code>if</code> pueden volverse difíciles de seguir: operadores pegados sin aire, comparaciones redundantes contra <code>True</code> y cuatro niveles de sangría uno dentro de otro. Aplicar PEP 8 y los modismos de Python hace que tus condiciones se lean casi como frases en español.
      </p>

      <h2>1. Espaciado PEP 8 y comparaciones encadenadas</h2>
      <p>
        PEP 8 pide exactamente un espacio a cada lado de cada operador de comparación: escribe <code>if edad &lt; 18:</code>, nunca <code>if edad&lt;18:</code>. Además, cuando quieras verificar si un número está dentro de un intervalo, Python permite <strong>encadenar comparaciones</strong> igual que en matemáticas: <code>4.0 &lt;= nota &lt;= 7.0</code> en lugar de <code>nota &gt;= 4.0 and nota &lt;= 7.0</code>.
      </p>

      <div class="code-playground" data-filename="rangos_encadenados.py">
        <textarea class="code-editor" spellcheck="false">nota = 5.8
if 4.0 <= nota <= 7.0:
    print(f"Aprobado con nota {nota}")

temperatura = 19
if 15 <= temperatura <= 24:
    print("Clima templado en Valparaíso.")</textarea>
      </div>

      <p>
        Leer <code>4.0 &lt;= nota &lt;= 7.0</code> de izquierda a derecha muestra de inmediato ambos límites sin repetir la variable ni arriesgarse a invertir un signo por error. Internamente, Python traduce esa expresión encadenada a <code>(4.0 &lt;= nota) and (nota &lt;= 7.0)</code>, con la ventaja extra de que si en medio hubiera un cálculo o una llamada a función, la evaluaría una sola vez.</p>
      <p>
        Esta misma regla funciona con cualquier combinación de comparaciones en cadena (como <code>0 &lt; monto &lt;= 50000</code> o <code>12 &lt;= temp &lt; 22</code>) y también con igualdades múltiples (<code>a == b == c</code>). Mantener un espacio uniforme alrededor de cada operador hace que el ojo identifique de inmediato dónde empieza y termina cada límite numérico.
      </p>

      <h2>2. Evitar <code>== True</code>, <code>== False</code> y usar <code>is None</code></h2>
      <p>
        Si una variable booleana ya guarda <code>True</code> o <code>False</code> (por ejemplo <code>sesion_activa</code>), escribir <code>if sesion_activa == True:</code> es redundante porque equivale a preguntar "¿es verdad que es verdad?". La forma limpia y oficial es simplemente <code>if sesion_activa:</code>, y para el caso opuesto <code>if not sesion_activa:</code>.</p>
      <p>
        Con <code>None</code> ocurre algo aún más importante: en Python existe un único objeto <code>None</code> en toda la memoria, y PEP 8 exige comprobarlo siempre por identidad usando <code>if cupon is None:</code> o <code>if descuento is not None:</code> en lugar de <code>== None</code>. Además, distingue con precisión entre ausencia de dato (<code>None</code>) y un valor numérico cero (<code>0</code>): escribir <code>if descuento:</code> confundiría un descuento válido de cero pesos con un dato faltante porque ambos son <em>falsy</em>, mientras que <code>if descuento is not None:</code> maneja ambos casos sin ambigüedad.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m4-5-a">En <code>estilo_booleanos.py</code>, <code>descuento = 0</code> (cero pesos) y <code>cupon = None</code>. ¿Por qué <code>if descuento is not None:</code> entra a su rama aunque <code>0</code> sea <em>falsy</em>?</label>
          <textarea id="pred-m4-5-a" class="predict-input" rows="2" placeholder="Explica la diferencia entre 0 y None..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>0</code> es un número válido (distinto de <code>None</code>), por eso <code>descuento is not None</code> es <code>True</code>; si hubiéramos escrito <code>if descuento:</code> habría tratado el cero como si faltara el dato.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="estilo_booleanos.py">
        <textarea class="code-editor" spellcheck="false">sesion_activa = True
descuento = 0
cupon = None

if sesion_activa:
    print("Sesión habilitada.")
if descuento is not None:
    print(f"Descuento configurado: \${descuento}")
if cupon is None:
    print("Sin cupón aplicado.")</textarea>
      </div>

      <h2>3. Aplanar anidamiento excesivo con <code>and</code> y paréntesis</h2>
      <p>
        Apilar tres o cuatro <code>if</code> uno dentro de otro (el conocido patrón en forma de flecha) desplaza la lógica útil hacia la derecha y obliga al lector a mantener varias condiciones simultáneas en la cabeza. Cuando todos los requisitos deben cumplirse a la vez para ejecutar una sola acción, unirlos con <code>and</code> reduce la indentación de 12 o 16 espacios a solo 4 espacios. Si la condición resultante supera los 79 caracteres recomendados por PEP 8, envuélvela entre paréntesis para alinear cada requisito en su propia línea de forma limpia y fácil de revisar en Git:
      </p>

      <div class="code-playground" data-filename="condicion_plana.py">
        <textarea class="code-editor" spellcheck="false">tiene_stock = True
pago_confirmado = True
monto = 8500

if (
    tiene_stock
    and pago_confirmado
    and 1000 <= monto <= 50000
):
    print("Pedido autorizado para despacho.")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>monto = 500</code> en <code>condicion_plana.py</code> y agrega un bloque <code>else:</code> limpio que imprima <code>"Monto fuera del rango permitido."</code> manteniendo 4 espacios de sangría y operadores bien espaciados. Luego cambia <code>pago_confirmado = False</code> y comprueba cómo la condición plana con <code>and</code> rechaza de inmediato el despacho sin necesidad de tres niveles de anidamiento.
        </p>
      </div>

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

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: usar <code>is</code> para comparar números o textos</div>
        <p>
          <code>is</code> comprueba identidad de objeto en memoria, no igualdad de valor (lo veremos a fondo en el <a href="#m5-leccion-4">Módulo 5 · Lección 4</a>). Reserva <code>is</code> solo para <code>None</code> y usa siempre <code>==</code> para números, strings y listas; aunque CPython a veces reutiliza enteros pequeños en memoria, depender de ese detalle provoca bugs difíciles de rastrear cuando cambias el tamaño de los números o construyes cadenas dinámicamente durante la ejecución de un programa real.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: escribir <code>if not x is None:</code> en vez de <code>if x is not None:</code></div>
        <p>
          PEP 8 recomienda explícitamente <code>is not None</code> porque se lee casi como inglés natural y evita confusiones con la precedencia de <code>not</code>. Recuerda también que cuando necesites comprobar si un dato numérico es cero (<code>0</code>) frente a ausente (<code>None</code>), escribir <code>if valor is not None:</code> es la única forma segura de no descartar el cero válido. Adoptar estas convenciones desde hoy hará que tus condicionales sean consistentes en cualquier equipo de Python.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m4-l5">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) ¿Cuál de estas líneas sigue correctamente PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: comparar con == None viola PEP 8; debe usarse is None."><input type="radio" name="qm4l5_1" value="a" /> <code>if cupon == None:</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! PEP 8 exige is None / is not None para comprobar identidad contra None."><input type="radio" name="qm4l5_1" value="b" /> <code>if cupon is None:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: not cupon is None es menos legible que cupon is not None según PEP 8."><input type="radio" name="qm4l5_1" value="c" /> <code>if not cupon is None:</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M3) ¿Cuál de estas reglas también forma parte de PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: PEP 8 exige 4 espacios, no 2."><input type="radio" name="qm4l5_2" value="a" /> Usar 2 espacios por nivel de indentación.</label>
            <label class="quiz-option" data-feedback="Incorrecto: PEP 8 recomienda snake_case en minúsculas para variables."><input type="radio" name="qm4l5_2" value="b" /> Nombrar todas las variables con letras sueltas en mayúscula.</label>
            <label class="quiz-option" data-feedback="¡Correcto! 4 espacios por nivel, snake_case y máximo 79 caracteres por línea."><input type="radio" name="qm4l5_2" value="c" /> Usar 4 espacios por nivel y mantener líneas de hasta 79 caracteres.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. (Aplicación) ¿Cómo se escribe de forma más pythónica <code>if edad &gt;= 18 and edad &lt;= 65:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! La comparación encadenada es más limpia, evita repetir edad y sigue la notación matemática."><input type="radio" name="qm4l5_3" value="a" /> <code>if 18 &lt;= edad &lt;= 65:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: sin espacios alrededor de los operadores viola PEP 8."><input type="radio" name="qm4l5_3" value="b" /> <code>if 18&lt;=edad&lt;=65:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: == True es redundante y ensucia la lectura."><input type="radio" name="qm4l5_3" value="c" /> <code>if (edad &gt;= 18) == True:</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Deja un espacio a cada lado de <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code>.</li>
        <li>Usa comparaciones encadenadas (<code>4.0 &lt;= nota &lt;= 7.0</code>) para intervalos numéricos.</li>
        <li>Escribe <code>if activo:</code> en lugar de <code>if activo == True:</code>.</li>
        <li>Usa siempre <code>is None</code> y <code>is not None</code>; reserva <code>==</code> para valores.</li>
        <li>Aplana condicionales anidados combinándolos con <code>and</code> y paréntesis multilínea para mantener tu lógica cerca del margen izquierdo. Recuerda además que elegir nombres de variables booleanas que suenen a pregunta —como <code>es_socio</code>, <code>tiene_stock</code> o <code>pago_confirmado</code>— hace que expresiones como <code>if es_socio and tiene_stock:</code> se lean casi como una oración natural en español sin necesitar comentarios explicativos redundantes. Dedicar unos segundos a pulir tus condiciones con PEP 8 desde ahora hará que tus proyectos de los módulos siguientes sean mucho más fáciles de depurar y compartir.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> repasa todas las reglas de decisión en el <a href="#m4-resumen">Resumen del Módulo 4</a> antes de pasar a diccionarios en el Módulo 5 y aplicar todas estas reglas de estilo en tus próximos ejercicios.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-5-12"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-13"></div>
    `
  },
  {
    id: "m4-resumen",
    title: "Resumen del Módulo 4",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 4 — Sentencias <code>if</code></h1>
      <p>
        En este módulo dotaste a tus programas de capacidad de decisión. Pasaste de ejecutar instrucciones lineales a ramificar el flujo con <code>if</code>, <code>elif</code> y <code>else</code>, combinando comparaciones numéricas, normalización de textos con <code>.strip().lower()</code>, operadores lógicos (<code>and</code>, <code>or</code>, <code>not</code>) con evaluación en cortocircuito y pruebas de pertenencia con <code>in</code> y <code>not in</code>.
      </p>
      <p>
        También aprendiste a distinguir tres patrones esenciales que aparecen en todo proyecto real: usar <code>if-elif-else</code> cuando solo puede cumplirse una categoría exclusiva (ordenando bien los umbrales para no crear ramas muertas), usar varios <code>if</code> independientes cuando pueden acumularse múltiples condiciones, y validar listas vacías con <code>if lista:</code> antes de iterar o leer un índice por cortocircuito (<code>if lista and lista[0] == ...:</code>).
      </p>
      <p>
        Por último, aplicaste el estilo profesional de <strong>PEP 8</strong> a tus condicionales: espacios alrededor de operadores, comparaciones encadenadas (<code>18 &lt;= edad &lt;= 65</code>), booleanos directos sin <code>== True</code> y <code>is None</code> para ausencia de valor. En el <a href="#m5-leccion-1">Módulo 5 (Diccionarios y Anidamiento)</a> darás el siguiente paso: asociar claves y valores para modelar fichas, inventarios y registros complejos.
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
          <tr><th scope="col">Concepto</th><th scope="col">Sintaxis</th><th scope="col">Descripción</th></tr>
        </thead>
        <tbody>
          <tr><td>Comparación</td><td><code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td><td>Devuelve <code>True</code> o <code>False</code>.</td></tr>
          <tr><td>Lógicos</td><td><code>cond1 and cond2</code> / <code>cond1 or cond2</code> / <code>not c</code></td><td>Combinan múltiples pruebas con cortocircuito.</td></tr>
          <tr><td>Pertenencia</td><td><code>x in lista</code> / <code>x not in lista</code></td><td>Comprueba si un elemento está o no en una colección.</td></tr>
          <tr><td><code>if-elif-else</code></td><td><code>if c1: ... elif c2: ... else: ...</code></td><td>Ejecuta solo la primera rama verdadera.</td></tr>
          <tr><td>Lista vacía</td><td><code>if lista:</code> / <code>if not lista:</code></td><td><code>True</code> si tiene elementos; <code>False</code> si está vacía.</td></tr>
          <tr><td>Estilo PEP 8</td><td><code>if 18 &lt;= edad &lt;= 65:</code> / <code>is None</code></td><td>Rangos encadenados, espacios limpios y <code>is None</code>.</td></tr>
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
            <label class="quiz-option"><input type="radio" name="m4q2" value="a" /> <code>nombre.lower() == "tne"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="b" /> <code>nombre = "tne"</code></label>
            <label class="quiz-option"><input type="radio" name="m4q2" value="c" /> <code>nombre.strip() == "Tne"</code></label>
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
