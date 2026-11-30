window.MOD2_PART1 = [
  {
    id: "m2-leccion-1",
    title: "Lección 1. ¿Qué es una lista?",
    isSub: false,
    html: `
      <h1>Lección 1 — ¿Qué es una lista?</h1>
      <p>
        Imagina que estás construyendo un sistema para gestionar los pedidos de una cafetería. Si solo atiendes a un cliente, basta con una variable <code>cliente = "Ana"</code>; pero ¿qué haces cuando llegan cincuenta clientes en una hora? Crear cincuenta variables sueltas (<code>cliente_1</code>, <code>cliente_2</code>, ..., <code>cliente_50</code>) haría tu código imposible de mantener y no te permitiría saber cuántos pedidos hay sin contar a mano.
      </p>
      <p>
        Necesitamos una estructura capaz de agrupar múltiples valores en un orden concreto bajo un único nombre, crecer o encogerse sobre la marcha y dejarnos acceder a cualquier elemento al instante. En Python, esa estructura fundamental es la <strong>lista</strong> (<code>list</code>).
      </p>

      <h2>1.1 Cómo guarda Python una lista internamente (O(1) y heterogeneidad)</h2>
      <p>
        En lenguajes de bajo nivel como C, un arreglo almacena valores del mismo tamaño pegados unos tras otros en memoria. En Python, una lista es un <strong>array dinámico de referencias</strong>: en lugar de guardar los objetos pesados directamente dentro de la lista, cada casilla guarda únicamente un puntero (una dirección de memoria) hacia el objeto real.
      </p>
      <p>
        Este diseño explica dos superpoderes inmediatos de las listas en Python. Primero, pueden ser <strong>heterogéneas</strong> (mezclar enteros, cadenas, booleanos o incluso otras listas dentro de una misma lista, aunque en proyectos reales conviene mantener datos del mismo tipo). Segundo, acceder a cualquier posición <code>lista[i]</code> tarda exactamente el mismo tiempo —<strong>tiempo constante <code>O(1)</code></strong>— tenga la lista cinco elementos o cinco millones, porque Python calcula la dirección de la casilla mediante una simple suma aritmética en memoria.
      </p>

      <div class="code-playground" data-filename="bicycles.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
print("Lista completa:", bicicletas)
print("Tipo:", type(bicicletas), "| Largo:", len(bicicletas))

# Una lista puede almacenar referencias a distintos tipos de objeto
mixta = ["Python", 3.12, True, [1, 2]]
print("Lista heterogénea:", mixta)</textarea>
      </div>

      <p>
        En la línea 1, Python crea cuatro objetos <code>str</code> en memoria y construye un objeto <code>list</code> con cuatro referencias ordenadas hacia ellos, asociando la etiqueta <code>bicicletas</code> a ese contenedor. Al imprimirla en la línea 2, Python recorre las referencias y muestra los corchetes <code>[...]</code>.
      </p>
      <p>
        Por convención en Python, como una lista agrupa varios elementos, siempre le damos <strong>nombres en plural</strong> (<code>bicicletas</code>, <code>usuarios</code>, <code>precios</code>). En la línea 6 confirmamos que <code>mixta</code> puede apuntar simultáneamente a un texto, un decimal, un booleano y otra lista anidada sin que el intérprete se queje.
      </p>

      <div class="interactive-widget" id="m2-index-visualizer">
        <div class="widget-title">Visualizador interactivo de índices (haz clic en cualquier casilla)</div>
        <div class="list-visualizer" id="m2-index-cells"></div>
        <div class="demo-code-line" id="m2-index-readout">
          Haz clic en un vagón para ver su índice positivo y negativo.
        </div>
      </div>

      <h2>1.2 Por qué los índices empiezan en 0 y acceso en memoria</h2>
      <p>
        Para cualquier persona acostumbrada a contar desde <code>1</code>, resulta extraño que el primer elemento de una lista sea <code>bicicletas[0]</code>. Sin embargo, no es un capricho histórico: el índice representa el <strong>desplazamiento</strong> (<em>offset</em>) desde el inicio del bloque de memoria.
      </p>
      <p>
        El primer elemento está a cero pasos del comienzo (<code>inicio + 0</code>); el segundo está a un paso del comienzo (<code>inicio + 1</code>), y así sucesivamente. Además, una vez que extraes un elemento con <code>bicicletas[0]</code>, obtienes el objeto original al que apunta esa casilla, por lo que puedes encadenar métodos propios de su tipo directamente, como <code>.title()</code> o <code>.upper()</code>.
      </p>

      <div class="code-playground" data-filename="acceso_y_metodos.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
primera = bicicletas[0]
print("Sin formato:", primera)
print("Encadenando .title():", bicicletas[0].title())
print("Segunda en mayúsculas:", bicicletas[1].upper())</textarea>
      </div>

      <p>
        En la línea 2, <code>bicicletas[0]</code> sigue la primera referencia y enlaza la variable <code>primera</code> con el objeto <code>"trek"</code>. En la línea 4, <code>bicicletas[0].title()</code> evalúa primero <code>bicicletas[0]</code> (obteniendo un <code>str</code>) y sobre ese string llama inmediatamente al método <code>.title()</code>, devolviendo una nueva cadena <code>"Trek"</code> sin modificar la lista original.
      </p>

      <h2>1.3 Índices negativos y uso práctico dentro de f-strings</h2>
      <p>
        ¿Qué ocurre si necesitas siempre el último elemento de una lista cuyo tamaño cambia cada segundo? Contar con <code>bicicletas[len(bicicletas) - 1]</code> funciona, pero es verboso y propenso a errores. Python ofrece una sintaxis mucho más limpia: los <strong>índices negativos</strong>, que cuentan hacia atrás desde el final de la lista.
      </p>
      <p>
        El índice <code>-1</code> apunta siempre al último elemento, <code>-2</code> al penúltimo, y así sucesivamente. Por supuesto, puedes combinar cualquier elemento extraído por índice dentro de f-strings para redactar mensajes claros para el usuario.
      </p>

      <div class="code-playground" data-filename="indices_negativos.py">
        <textarea class="code-editor" spellcheck="false">bicicletas = ["trek", "cannondale", "redline", "specialized"]
print("Último [-1]:", bicicletas[-1].title())
print("Penúltimo [-2]:", bicicletas[-2].title())

mensaje = f"Mi primera bicicleta fue una {bicicletas[0].title()} y la última una {bicicletas[-1].title()}."
print(mensaje)</textarea>
      </div>

      <p>
        Cuando Python ve un índice negativo como <code>-1</code>, internamente suma la longitud de la lista (<code>4 + (-1) = 3</code>) y accede directamente en tiempo <code>O(1)</code> al cuarto elemento (<code>"specialized"</code>). En la línea 5, ambas expresiones dentro de las llaves se evalúan primero y sus resultados se insertan en la f-string final.
      </p>

      <h2>1.4 Errores comunes: <code>IndexError</code> y <code>TypeError</code> al indexar</h2>
      <p>
        Si pides un índice fuera del rango válido —por ejemplo <code>bicicletas[4]</code> en una lista de 4 elementos cuyos índices positivos son <code>0, 1, 2, 3</code>— Python lanza un <code>IndexError</code>. Si en cambio pasas un índice decimal o de texto, lanzará <code>TypeError</code>:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>error_indice_tipo.py (Traceback real)</span><span>IndexError</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_indice_tipo.py", line 2, in &lt;module&gt;
    print(bicicletas[4])
          ~~~~~~~~~~^^^
IndexError: list index out of range</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Trampa común: confundir posición humana (1..N) con índice (0..N-1)</div>
        <p>
          Si una lista tiene 4 elementos, el cuarto elemento está en <code>lista[3]</code>, nunca en <code>lista[4]</code>. Ese desfase de uno se conoce como <em>off-by-one error</em>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses <code>list</code> como nombre de variable</div>
        <p>
          Llamar a tu variable <code>list = [1, 2, 3]</code> ocultará la función integrada <code>list()</code> en todo tu archivo, provocando errores inesperados cuando intentes convertir otros datos a lista.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Los índices negativos también fallan si la lista está vacía</div>
        <p>
          <code>lista[-1]</code> es seguro únicamente cuando la lista tiene al menos un elemento. En una lista vacía <code>[]</code>, incluso <code>[-1]</code> lanzará <code>IndexError</code>.
        </p>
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
        En la lección anterior viste cómo leer datos guardados en una lista. Sin embargo, los programas reales rara vez trabajan con listas congeladas: un usuario agrega productos al carrito, un juego elimina enemigos derrotados y una cola de impresión despacha documentos uno tras otro.
      </p>
      <p>
        ¿Cómo modificamos una lista sin tener que reconstruirla desde cero cada vez? A diferencia de los strings (que son inmutables), las listas en Python son <strong>dinámicas y mutables</strong>: su contenido y su longitud cambian directamente en memoria. Pero cuidado: esa mutabilidad tiene costos de rendimiento y trampas ocultas si dos variables apuntan a la misma lista.
      </p>

      <h2>2.1 Mutabilidad en vivo y costo de <code>append()</code> vs. <code>insert(0, x)</code></h2>
      <p>
        Cuando reemplazas un elemento con <code>motos[0] = "ducati"</code>, Python simplemente cambia el puntero guardado en la casilla <code>0</code> manteniendo intacto el objeto lista (su <code>id()</code> no cambia).
      </p>
      <p>
        Para agregar datos nuevos tienes dos métodos principales con comportamientos muy distintos en memoria. <code>append(valor)</code> añade el elemento al final reservando espacio extra de forma amortizada en <strong>tiempo constante <code>O(1)</code></strong>. En cambio, <code>insert(0, valor)</code> debe empujar todos los elementos existentes una casilla hacia la derecha, lo que cuesta <strong>tiempo lineal <code>O(n)</code></strong>: en una lista de un millón de elementos, insertar al principio mueve un millón de referencias.
      </p>

      <div class="code-playground" data-filename="mutar_y_agregar.py">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki"]
print("ID inicial:", id(motos), "| Lista:", motos)

motos[0] = "ducati"
motos.append("kawasaki")
motos.insert(1, "bmw")
print("Mismo ID tras mutar:", id(motos), "| Lista:", motos)</textarea>
      </div>

      <p>
        Observa en la salida que el número devuelto por <code>id(motos)</code> antes y después de modificar, añadir al final e insertar en medio es exactamente el mismo. Python no creó una lista nueva en otra dirección de memoria: transformó el mismo contenedor en su sitio.
      </p>
      <p>
        En proyectos reales, el patrón más habitual consiste en empezar con una lista vacía <code>motos = []</code> e ir llenándola con <code>motos.append(...)</code> conforme llegan datos desde un formulario, un archivo o la red.
      </p>

      <h2>2.2 Eliminar elementos: <code>del</code> vs. <code>pop()</code> vs. <code>remove()</code></h2>
      <p>
        Python ofrece tres herramientas distintas para borrar elementos, según si conoces la posición o el valor y según si necesitas recuperar el dato eliminado:
      </p>
      <ul>
        <li><strong><code>del lista[i]</code>:</strong> sentencia que elimina la referencia en el índice <code>i</code> y descarta el elemento sin devolver nada.</li>
        <li><strong><code>lista.pop([i])</code>:</strong> método que elimina el último elemento (o el del índice <code>i</code>) y <strong>lo devuelve</strong> para que puedas guardarlo en una variable. Ten en cuenta que <code>pop()</code> al final es <code>O(1)</code>, pero <code>pop(0)</code> es <code>O(n)</code> por el desplazamiento.</li>
        <li><strong><code>lista.remove(valor)</code>:</strong> busca el elemento por su <strong>valor</strong> recorriendo la lista de izquierda a derecha (<code>O(n)</code>) y elimina únicamente la <strong>primera coincidencia</strong>.</li>
      </ul>

      <div class="code-playground" data-filename="eliminar_elementos.py">
        <textarea class="code-editor" spellcheck="false">motos = ["honda", "yamaha", "suzuki", "honda", "ducati"]
del motos[1]
print("Tras del motos[1]:", motos)

ultima = motos.pop()
print("Extraída con pop():", ultima, "| Restan:", motos)

motos.remove("honda")
print("Tras remove('honda') (solo borra la primera):", motos)</textarea>
      </div>

      <p>
        Fíjate en la línea 8: aunque había dos ocurrencias de <code>"honda"</code> en la lista, <code>motos.remove("honda")</code> eliminó únicamente la primera que encontró al principio y dejó intacta la segunda. Si necesitas eliminar todas las apariciones de un valor, en el Módulo 6 verás cómo hacerlo de forma segura con un bucle <code>while</code>. Si el valor buscado no existe en la lista, Python detiene la ejecución con un <code>ValueError</code>:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>error_remove.py (Traceback real)</span><span>ValueError</span></div>
        <pre><code>Traceback (most recent call last):
  File "error_remove.py", line 2, in &lt;module&gt;
    motos.remove("vespa")
ValueError: list.remove(x): x not in list</code></pre>
      </div>

      <p>
        En este traceback, Python te indica exactamente qué falló: <code>x not in list</code>. A diferencia de <code>del</code> o <code>pop()</code>, que fallan con <code>IndexError</code> cuando el índice está fuera de rango, <code>remove()</code> busca por contenido y lanza <code>ValueError</code> cuando el dato no aparece en ninguna casilla.
      </p>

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

      <h2>2.3 Aliasing (<code>b = a</code>) frente a copia independiente (<code>a.copy()</code>)</h2>
      <p>
        Como las variables en Python son etiquetas que apuntan a objetos en memoria, escribir <code>b = a</code> con una lista <strong>no crea una lista nueva</strong>. Crea un <strong>alias</strong>: dos nombres distintos apuntando exactamente al mismo contenedor mutable. Si modificas <code>b</code>, verás el cambio reflejado en <code>a</code> sin previo aviso.
      </p>
      <p>
        Para obtener una copia independiente (superficial) donde los cambios en <code>c</code> no afecten a <code>a</code>, usa <code>c = a.copy()</code> o el slicing completo <code>c = a[:]</code>:
      </p>

      <div class="code-playground" data-filename="aliasing_vs_copia.py">
        <textarea class="code-editor" spellcheck="false">a = [1, 2, 3]
b = a          # Alias: comparten id()
b.append(4)
print("a tras modificar b:", a, "| ¿Mismo id?", id(a) == id(b))

c = a.copy()   # Copia independiente: distinto id()
c.append(99)
print("a intacta:", a, "| c:", c, "| ¿Mismo id?", id(a) == id(c))</textarea>
      </div>

      <p>
        En las líneas 2 y 3, <code>b.append(4)</code> muta el único objeto lista que existe en memoria, por lo que tanto <code>a</code> como <code>b</code> pasan a mostrar <code>[1, 2, 3, 4]</code>. Este fenómeno es una de las fuentes más sutiles de bugs cuando pasas listas entre funciones o guardas copias de respaldo antes de filtrar datos.
      </p>
      <p>
        En la línea 6, <code>a.copy()</code> reserva un nuevo objeto lista en otro <code>id()</code> con las mismas referencias iniciales; a partir de ahí, <code>c.append(99)</code> modifica únicamente la lista nueva y deja <code>a</code> completamente intacta.
      </p>

      <div class="callout">
        <div class="callout-title">Trampa de producción: comprobar antes de usar <code>remove()</code></div>
        <p>
          Como <code>remove(val)</code> lanza <code>ValueError</code> si el elemento no está, en código defensivo conviene comprobar <code>if val in lista: lista.remove(val)</code> antes de borrar.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Evita <code>insert(0, x)</code> y <code>pop(0)</code> en listas grandes</div>
        <p>
          Ambos desplazan toda la memoria (<code>O(n)</code>). Si necesitas insertar y extraer por ambos extremos con frecuencia, usa <code>collections.deque</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>copy()</code> realiza una copia superficial (<em>shallow copy</em>)</div>
        <p>
          <code>a.copy()</code> duplica la lista exterior, pero si dentro hay listas anidadas, las sublistas siguen compartidas. Para copias totalmente profundas existe <code>copy.deepcopy()</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-3-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-3-7"></div>
    `
  }
];
