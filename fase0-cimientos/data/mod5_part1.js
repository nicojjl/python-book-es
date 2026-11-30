window.MOD5_PART1 = [
  {
    id: "m5-leccion-1",
    title: "Lección 1. Un diccionario simple",
    isSub: false,
    html: `
      <h1>Lección 1 — Un diccionario simple</h1>
      <p>
        Imagina que estás desarrollando un videojuego espacial o un sistema de gestión escolar con diez mil estudiantes.
        Si guardaras los datos de un alienígena en una lista como <code>alien = ["verde", 5, "lenta"]</code>, tendrías
        que memorizar para siempre que el índice <code>0</code> es el color, el <code>1</code> son los puntos y el
        <code>2</code> es la velocidad. En cuanto alguien insertara un nuevo atributo al principio, todos tus índices
        quedarían desplazados y tu código se rompería en silencio.
      </p>
      <p>
        Peor aún: si quisieras buscar el teléfono de <code>"sofia"</code> dentro de una lista de diez mil contactos,
        tendrías que recorrerla uno por uno en tiempo lineal <code>O(n)</code>. Para modelar entidades con atributos nombrados y
        encontrar cualquier dato al instante, Python ofrece el <strong>diccionario</strong> (<code>dict</code>).
      </p>

      <h2>1.1 Pares clave-valor y por qué superan a los índices numéricos</h2>
      <p>
        Un diccionario asocia cada <strong>clave</strong> (una etiqueta única, como <code>"color"</code>) con un
        <strong>valor</strong> (como <code>"verde"</code>). Se escribe entre llaves <code>{}</code>, separando clave y
        valor con dos puntos <code>:</code> y cada par con comas.
      </p>

      <div class="code-playground" data-filename="alien.py">
        <textarea class="code-editor" spellcheck="false">alien = {"color": "verde", "puntos": 5}

print("Color:", alien["color"])
print("Puntos:", alien["puntos"])</textarea>
      </div>

      <p>
        En la línea 1, Python reserva una estructura asociativa en memoria con dos entradas: la clave <code>"color"</code>
        apunta al string <code>"verde"</code> y la clave <code>"puntos"</code> apunta al entero <code>5</code>. A
        diferencia de una lista, ya no dependes de recordar posiciones numéricas: la línea 3 pide directamente
        <code>alien["color"]</code>, haciendo que el código se explique solo.
      </p>
      <p>
        El valor asociado a una clave puede ser cualquier objeto de Python: un número, un texto, un booleano, una lista o
        incluso otro diccionario completo. Eso convierte al <code>dict</code> en la pieza central para representar registros
        reales, configuraciones y respuestas JSON de servicios web.
      </p>

      <div class="interactive-widget" id="m5-dict-card">
        <div class="widget-title">Visualizador animado: el diccionario como tarjeta clave → valor</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m5-card-anim">▶ Recorrer pares</button>
        </div>
        <div class="mem-grid" id="m5-card-grid"></div>
        <div class="demo-code-line" id="m5-card-status">Haz clic en "▶ Recorrer pares" para resaltar cada clave y su valor.</div>
      </div>

      <h2>1.2 Cómo funciona una tabla hash por dentro (O(1) vs. O(n))</h2>
      <p>
        ¿Cómo logra Python encontrar <code>"puntos"</code> en un diccionario de un millón de claves casi al instante, sin
        recorrer las 999.999 entradas anteriores? El secreto es que cada diccionario de Python es una <strong>tabla
        hash</strong> en memoria.
      </p>

      <div class="code-playground" data-filename="hash_demo.py">
        <textarea class="code-editor" spellcheck="false">for clave in ("color", "puntos", "velocidad"):
    print(f"hash({clave!r}) =", hash(clave))

config = {"color": "verde", "puntos": 5}
print("¿Existe 'color'?:", "color" in config)</textarea>
      </div>

      <p>
        Cuando insertas <code>"color": "verde"</code>, Python ejecuta internamente la función <code>hash("color")</code>,
        que transforma la cadena en un número entero enorme llamado <em>valor hash</em>. Con ese número calcula
        directamente la casilla exacta de la tabla interna donde guardar el par, evitando búsquedas secuenciales lentas.
      </p>
      <p>
        Más tarde, al consultar <code>config["color"]</code> o <code>"color" in config</code>, vuelve a calcular
        <code>hash("color")</code> y salta directo a esa casilla en tiempo promedio constante <strong><code>O(1)</code></strong>, en
        lugar de comparar elemento por elemento en tiempo lineal <strong><code>O(n)</code></strong> como ocurriría en una lista.
        Esta diferencia de rendimiento hace que los diccionarios sigan siendo instantáneos incluso con millones de
        registros.
      </p>

      <h2>1.3 Qué tipos pueden ser claves y unicidad de claves</h2>
      <p>
        Para que la tabla hash funcione, el valor de <code>hash(clave)</code> nunca debe cambiar mientras la clave viva
        dentro del diccionario. Por esa razón, solo los objetos <strong>inmutables (hashables)</strong> pueden ser claves:
        strings, enteros, floats, booleanos o tuplas de inmutables. Además, las claves son <strong>únicas</strong>: si
        repites una clave en el mismo literal, la segunda sobrescribe silenciosamente a la primera.
      </p>

      <div class="code-playground" data-filename="keys_rules.py">
        <textarea class="code-editor" spellcheck="false">tablero = {
    (0, 0): "inicio",
    (2, 5): "tesoro",
}
print("Casilla (2, 5):", tablero[(2, 5)])

duplicado = {"a": 1, "b": 2, "a": 99}
print("Clave repetida:", duplicado)</textarea>
      </div>

      <p>
        En las líneas 1 a 4 usamos tuplas de coordenadas <code>(0, 0)</code> y <code>(2, 5)</code> como claves válidas
        porque las tuplas de enteros son inmutables. En la línea 7 definimos <code>"a"</code> dos veces: Python procesa
        el literal de izquierda a derecha, guarda primero <code>"a": 1</code> y luego lo sobrescribe con
        <code>"a": 99</code> sin lanzar advertencia alguna.
      </p>

      <h2>1.4 Error deliberado: usar una lista como clave (<code>unhashable type</code>)</h2>
      <p>
        Si intentas usar una lista (que es mutable y puede cambiar de contenido en cualquier momento) como clave de un
        diccionario, Python te detiene inmediatamente con un <code>TypeError</code>:
      </p>

      <div class="code-block"><pre><code>coordenadas = {[0, 0]: "inicio"}

# Traceback (most recent call last):
#   File "unhashable.py", line 1, in &lt;module&gt;
#     coordenadas = {[0, 0]: "inicio"}
# TypeError: unhashable type: 'list'</code></pre></div>

      <p>
        El mensaje <code>unhashable type: 'list'</code> indica que Python no puede calcular un hash estable para una lista
        porque sus elementos podrían mutar después. Si la lista cambiara de contenido tras guardarse, su hash cambiaría y
        el diccionario jamás volvería a encontrarla en la casilla original. Si necesitas una clave compuesta por varios
        valores, conviértela en tupla: <code>(0, 0)</code>.
      </p>

      <div class="callout">
        <div class="callout-title">Cuidado con repetir claves al escribir diccionarios largos</div>
        <p>
          Repetir una clave en un diccionario de configuración no produce error de sintaxis: la última aparición gana y
          borra silenciosamente la anterior. Linters modernos como <code>ruff</code> alertan sobre claves duplicadas en
          literales.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>1</code>, <code>1.0</code> y <code>True</code> colisionan como la misma clave</div>
        <p>
          En Python, <code>1 == 1.0 == True</code> y los tres comparten el mismo hash. Si creas
          <code>{1: "uno", True: "verdad"}</code>, obtendrás un diccionario de un solo par (<code>{1: "verdad"}</code>).
          No mezcles booleanos y enteros como claves de un mismo diccionario.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un diccionario vacío se crea con <code>{}</code>, no confundirlo con un set</div>
        <p>
          Escribir <code>datos = {}</code> crea siempre un <code>dict</code> vacío. Si alguna vez quieres un conjunto
          (<code>set</code>) vacío, debes escribir explícitamente <code>set()</code>.
        </p>
      </div>
    `
  },
  {
    id: "m5-leccion-2",
    title: "Lección 2. Trabajar con diccionarios",
    isSub: false,
    html: `
      <h1>Lección 2 — Trabajar con diccionarios</h1>
      <p>
        Cuando recibes datos reales desde un formulario web o una API externa, casi nunca vienen completos. Un usuario
        puede haber omitido su número de teléfono, o un jugador nuevo todavía no tiene puntaje asignado. Si tu programa
        asume ciegamente que todas las claves existen y lee <code>usuario["telefono"]</code> directo con corchetes, la
        aplicación entera se estrellará frente al usuario en cuanto falte un campo opcional.
      </p>
      <p>
        En esta lección aprenderás a leer claves de forma segura, insertar y actualizar pares manteniendo el orden de
        inserción, eliminar entradas con <code>del</code> o <code>.pop()</code>, agrupar valores con
        <code>.setdefault()</code> y fusionar diccionarios con el operador moderno <code>|</code>.
      </p>

      <h2>2.1 Lectura directa vs. <code>.get(clave, default)</code> y el <code>KeyError</code></h2>
      <p>
        Acceder con corchetes <code>d[clave]</code> exige que la clave exista obligatoriamente; si falta, Python lanza
        <code>KeyError</code>. Para claves opcionales, el método <code>d.get(clave, valor_por_defecto)</code> devuelve el
        valor si la clave está presente, o el respaldo indicado (o <code>None</code> si omites el segundo argumento) sin
        romper la ejecución.
      </p>

      <div class="code-block"><pre><code>alien = {"color": "verde", "velocidad": "lenta"}
print(alien["puntos"])

# Traceback (most recent call last):
#   File "key_err.py", line 2, in &lt;module&gt;
#     print(alien["puntos"])
# KeyError: 'puntos'</code></pre></div>

      <p>
        El traceback señala la línea exacta y el nombre de la clave ausente (<code>'puntos'</code>). Veamos ahora cómo
        manejar esa misma consulta de forma segura en el editor ejecutable:
      </p>

      <div class="code-playground" data-filename="get_demo.py">
        <textarea class="code-editor" spellcheck="false">alien = {"color": "verde", "velocidad": "lenta"}

puntos = alien.get("puntos", 0)
rango = alien.get("rango")  # Devuelve None si no existe

print("Puntos:", puntos)
print("Rango:", rango)</textarea>
      </div>

      <p>
        En la línea 3, <code>alien.get("puntos", 0)</code> busca <code>"puntos"</code> en la tabla hash; al no hallarla,
        retorna <code>0</code> sin modificar <code>alien</code>. En la línea 4, al omitir el segundo argumento,
        <code>get()</code> retorna <code>None</code>, que luego puedes validar con <code>if rango is None:</code>.
      </p>

      <h2>2.2 Agregar, modificar y conservar el orden de inserción (Python 3.7+)</h2>
      <p>
        Los diccionarios son estructuras mutables: puedes empezar con un diccionario vacío <code>{}</code> e ir añadiendo
        pares con <code>d[clave] = valor</code>. Si la clave ya existía, su valor se actualiza; si era nueva, se añade al
        final. Desde <strong>Python 3.7+</strong>, el lenguaje garantiza oficialmente que el diccionario conserva el
        <strong>orden exacto de inserción</strong>.
      </p>

      <div class="code-playground" data-filename="alien_move.py">
        <textarea class="code-editor" spellcheck="false">alien = {"x_pos": 0, "y_pos": 25, "velocidad": "media"}

if alien["velocidad"] == "lenta":
    incremento_x = 1
elif alien["velocidad"] == "media":
    incremento_x = 2
else:
    incremento_x = 3

alien["x_pos"] += incremento_x
alien["escudo"] = True
print("Alien actualizado:", alien)</textarea>
      </div>

      <p>
        En la línea 10, <code>alien["x_pos"] += incremento_x</code> lee el valor actual (<code>0</code>), suma
        <code>2</code> y guarda el resultado bajo la misma clave existente <code>"x_pos"</code>, manteniéndola en su
        posición original. En la línea 11, <code>"escudo"</code> es una clave nueva y se inserta al final del diccionario.
      </p>
      <p>
        Esta garantía de orden de inserción introducida en Python 3.7 simplifica muchísimo la generación de reportes y
        archivos JSON: las claves saldrán exactamente en el orden en que las definiste o agregaste. Ten en cuenta que
        actualizar el valor de una clave que ya existía no la mueve al final; conserva su turno original en la secuencia.
      </p>

      <h2>2.3 Eliminar pares: <code>del</code> vs. <code>.pop(clave, default)</code></h2>
      <p>
        Para borrar una clave que sabes con certeza que existe, usa <code>del d[clave]</code>. Si además necesitas
        recuperar el valor antes de borrarlo —o evitar un <code>KeyError</code> si la clave pudiera no estar—, usa
        <code>d.pop(clave, valor_por_defecto)</code>.
      </p>

      <div class="code-playground" data-filename="delete_pop_merge.py">
        <textarea class="code-editor" spellcheck="false">perfil = {
    "usuario": "ana_dev",
    "rol": "editor",
    "temporal": "token_123",
}

del perfil["temporal"]
rol_anterior = perfil.pop("rol", "invitado")
extra = perfil.pop("inexistente", None)

print("Rol quitado:", rol_anterior)
print("Perfil final:", perfil)</textarea>
      </div>

      <p>
        En la línea 7, <code>del perfil["temporal"]</code> elimina la clave sin devolver nada (lanzaría <code>KeyError</code>
        si ya hubiera sido borrada). En la línea 8, <code>perfil.pop("rol", "invitado")</code> extrae <code>"editor"</code>
        para guardarlo en <code>rol_anterior</code> y borra la clave. En la línea 9, gracias al valor por defecto
        <code>None</code>, intentar extraer una clave ausente no provoca error.
      </p>

      <h2>2.4 Agrupar con <code>.setdefault()</code>, fusionar con <code>|</code> y estilo PEP 8</h2>
      <p>
        Cuando agrupas elementos por categoría, <code>d.setdefault(clave, [])</code> inserta una lista vacía solo si la
        clave aún no existe y te devuelve esa lista lista para hacer <code>.append()</code>. Por su parte, desde
        <strong>Python 3.9+</strong> puedes combinar dos diccionarios sin mutar los originales usando el operador de unión
        <code>d1 | d2</code> (donde las claves repetidas toman el valor de <code>d2</code>).
      </p>

      <div class="code-playground" data-filename="setdefault_union.py">
        <textarea class="code-editor" spellcheck="false">grupos = {}
grupos.setdefault("python", []).append("jen")
grupos.setdefault("python", []).append("phil")
print("Grupos:", grupos)

base = {
    "tema": "oscuro",
    "fuente": 14,
}
usuario = {
    "fuente": 16,
    "idioma": "es",
}
config_final = base | usuario
print("Configuración fusionada:", config_final)</textarea>
      </div>

      <p>
        Observa también el formato PEP 8 de los diccionarios multilínea: llave de apertura en la primera línea, cada par
        indentado con 4 espacios terminado en una <strong>coma final</strong> (<em>trailing comma</em>) y llave de cierre
        alineada al margen izquierdo. Esa coma final hace mucho más limpios los cambios en Git cuando añades una nueva
        clave debajo, porque el historial muestra únicamente la línea nueva agregada sin tocar la línea anterior. Además,
        cuando fusionas dos diccionarios con <code>base | usuario</code>, ninguno de los dos originales sufre cambios: se
        construye un tercer diccionario nuevo en memoria listo para usarse.
      </p>

      <div class="interactive-widget" id="m5-dict-demo">
        <div class="widget-title">Demo interactiva "Mi diccionario"</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m5-d-key" placeholder="Clave (ej. edad)" value="puntos" aria-label="Clave" />
          <input type="text" class="judge-inputs-field" id="m5-d-val" placeholder="Valor (ej. 10)" value="10" aria-label="Valor" />
        </div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m5-d-set">Agregar / Modificar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m5-d-get">Consultar con get()</button>
          <button type="button" class="code-btn btn-viz-del" id="m5-d-del">Eliminar (del)</button>
          <button type="button" class="code-btn" id="m5-d-reset">↺ Reiniciar</button>
        </div>
        <div class="mem-grid" id="m5-d-grid"></div>
        <div class="demo-code-line" id="m5-d-code"></div>
      </div>

      <div class="callout">
        <div class="callout-title"><code>d.get(k, default)</code> no distingue si el valor real era <code>None</code></div>
        <p>
          Si una clave existe pero su valor guardado es <code>None</code>, <code>d.get(k)</code> devolverá <code>None</code>
          igual que si faltara. Si necesitas distinguir entre ausencia de clave y valor <code>None</code>, comprueba primero
          <code>if k in d:</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con el valor por defecto de <code>.setdefault()</code></div>
        <p>
          El segundo argumento de <code>setdefault(k, expr)</code> se evalúa <em>antes</em> de llamar al método, incluso si
          la clave ya existe. Úsalo con literales baratos como <code>[]</code> o <code>0</code>, nunca con llamadas costosas
          a base de datos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>del d[k]</code> falla si la clave ya fue eliminada</div>
        <p>
          Ejecutar dos veces seguidas <code>del d["token"]</code> lanza <code>KeyError</code> en la segunda llamada. Si
          no estás seguro de que siga presente, prefiere <code>d.pop("token", None)</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-6-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-3"></div>
    `
  },
  {
    id: "m5-leccion-3",
    title: "Lección 3. Recorrer un diccionario",
    isSub: false,
    html: `
      <h1>Lección 3 — Recorrer un diccionario</h1>
      <p>
        Supongamos que realizaste una encuesta tecnológica entre cientos de desarrolladores y guardaste sus respuestas en
        un diccionario <code>{nombre: lenguaje}</code>. Ahora necesitas generar un reporte impreso ordenado alfabéticamente
        por participante, extraer la lista de lenguajes distintos mencionados (sin repetir <code>"python"</code> veinte
        veces) y limpiar del diccionario las cuentas de prueba antes de publicar los resultados.
      </p>
      <p>
        Python ofrece tres métodos especializados para recorrer diccionarios —<code>.items()</code>, <code>.keys()</code>
        y <code>.values()</code>— cuyo comportamiento dinámico en memoria conviene entender a fondo para evitar errores en
        tiempo de ejecución.
      </p>

      <h2>3.1 Objetos vista dinámicos y desempaquetado con <code>.items()</code></h2>
      <p>
        Cuando llamas a <code>d.keys()</code>, <code>d.values()</code> o <code>d.items()</code>, Python <strong>no crea
        una lista nueva</strong> copiando los datos en memoria. En su lugar devuelve un <strong>objeto vista
        dinámico</strong> (<em>dict view</em>) que funciona como una ventana en tiempo real hacia el diccionario original:
        si modificas el diccionario, la vista refleja el cambio al instante en espacio <code>O(1)</code>.
      </p>

      <div class="code-playground" data-filename="dict_views.py">
        <textarea class="code-editor" spellcheck="false">lenguajes = {
    "jen": "python",
    "sarah": "c",
    "edward": "rust",
    "phil": "python",
}

claves_vista = lenguajes.keys()
print("Vista inicial:", claves_vista)

lenguajes["ada"] = "go"
print("Vista tras insertar 'ada':", claves_vista)

for nombre, lenguaje in lenguajes.items():
    print(f"{nombre.title()} prefiere {lenguaje.title()}.")</textarea>
      </div>

      <p>
        Observa las líneas 8 a 12: guardamos <code>lenguajes.keys()</code> en <code>claves_vista</code> antes de añadir a
        <code>"ada"</code>. Al imprimir <code>claves_vista</code> en la línea 12, <code>"ada"</code> ya aparece dentro sin
        haber vuelto a llamar a <code>.keys()</code>. Esto demuestra que la vista no almacena una copia congelada, sino un
        puntero directo al diccionario vivo en memoria.
      </p>
      <p>
        En la línea 14, <code>lenguajes.items()</code> entrega tuplas <code>(clave, valor)</code> en cada vuelta, que
        desempaquetamos directamente en dos variables descriptivas: <code>nombre</code> y <code>lenguaje</code>. Elegir
        nombres claros en lugar de letras genéricas como <code>k</code> y <code>v</code> vuelve mucho más legible el cuerpo
        del bucle. Por último, recuerda que recorrer <code>for nombre in lenguajes:</code> sin método equivale
        exactamente a iterar sobre <code>lenguajes.keys()</code>.
      </p>

      <h2>3.2 Iteración ordenada con <code>sorted()</code> y deduplicación con <code>set()</code></h2>
      <p>
        Aunque el diccionario conserva el orden en que insertaste las claves, muchas veces quieres presentar reportes
        ordenados alfabéticamente o por valor. Basta envolver la vista en <code>sorted()</code>. Y si deseas eliminar
        valores repetidos al consultar <code>d.values()</code>, envuélvelo en un conjunto <code>set()</code>.
      </p>

      <div class="code-playground" data-filename="sorted_and_set.py">
        <textarea class="code-editor" spellcheck="false">puntajes = {"luis": 85, "ana": 98, "carlos": 91}

print("Orden alfabético por clave:")
for nombre in sorted(puntajes.keys()):
    print(f"- {nombre.title()}: {puntajes[nombre]}")

print("\\nOrdenado por puntaje (mayor a menor):")
for nombre, pts in sorted(puntajes.items(), key=lambda par: par[1], reverse=True):
    print(f"* {nombre.title()} -> {pts}")

lenguajes = {"jen": "python", "sarah": "c", "phil": "python"}
print("\\nLenguajes únicos:", sorted(set(lenguajes.values())))</textarea>
      </div>

      <p>
        En la línea 4, <code>sorted(puntajes.keys())</code> construye una lista temporal ordenada de las claves sin alterar
        el diccionario original. En la línea 8 damos un paso más profesional: ordenamos los pares de
        <code>puntajes.items()</code> usando <code>key=lambda par: par[1]</code> (el valor numérico) y
        <code>reverse=True</code> para generar un ranking descendente. Aquí <code>par</code> representa cada tupla
        <code>(clave, valor)</code> entregada por <code>.items()</code>, y <code>par[1]</code> le indica a
        <code>sorted()</code> que compare por el puntaje y no por el nombre alfabético.
      </p>
      <p>
        En la línea 12, <code>set(lenguajes.values())</code> descarta el segundo <code>"python"</code> automáticamente
        porque los conjuntos no admiten duplicados, y <code>sorted(...)</code> convierte ese conjunto en una lista
        alfabética lista para imprimir. Combinar <code>.values()</code> con <code>set()</code> resulta indispensable en
        análisis de datos y encuestas cuando quieres resumir categorías únicas sin escribir bucles manuales con listas
        auxiliares ni comprobar repetidamente <code>if valor not in unicos:</code> en tiempo cuadrático.
      </p>

      <div class="interactive-widget" id="m5-iter-demo">
        <div class="widget-title">Demo interactiva: elige el método de recorrido</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-iter="items">.items()</button>
          <button type="button" class="code-btn btn-viz-add" data-iter="keys">.keys()</button>
          <button type="button" class="code-btn btn-viz-mod" data-iter="sorted">sorted(d.keys())</button>
          <button type="button" class="code-btn btn-viz-del" data-iter="values">.values()</button>
        </div>
        <div class="demo-code-line" id="m5-iter-code"></div>
        <div class="list-visualizer" id="m5-iter-cells"></div>
      </div>

      <h2>3.3 Error deliberado: modificar el tamaño del diccionario mientras iteras</h2>
      <p>
        Como <code>.keys()</code>, <code>.values()</code> y <code>.items()</code> son vistas vivas conectadas a la tabla
        hash, Python prohíbe agregar o eliminar claves mientras un bucle <code>for</code> está recorriendo esa vista:
      </p>

      <div class="code-block"><pre><code>usuarios = {"ana": "activo", "test_1": "inactivo", "luis": "activo"}
for nombre in usuarios.keys():
    if nombre.startswith("test_"):
        del usuarios[nombre]

# Traceback (most recent call last):
#   File "dict_mutate_iter.py", line 2, in &lt;module&gt;
#     for nombre in usuarios.keys():
# RuntimeError: dictionary changed size during iteration</code></pre></div>

      <p>
        Para evitar el <code>RuntimeError</code>, desacopla el recorrido haciendo una instantánea en lista de las claves
        antes de empezar: <code>for nombre in list(usuarios.keys()):</code> (o construye un diccionario nuevo filtrando
        con comprensión de diccionarios). Al iterar sobre la lista congelada, el bucle avanza sobre una copia estática de
        los nombres mientras puedes borrar claves del diccionario original con total seguridad y sin alterar el iterador
        activo en memoria.
      </p>

      <table>
        <thead>
          <tr><th>Método</th><th>Qué entrega en cada vuelta</th><th>Caso de uso típico</th></tr>
        </thead>
        <tbody>
          <tr><td><code>dict.items()</code></td><td>Par <code>(clave, valor)</code></td><td>Mostrar o procesar ambos datos a la vez.</td></tr>
          <tr><td><code>dict.keys()</code></td><td>Solo <code>clave</code></td><td>Listar claves o comprobar pertenencia.</td></tr>
          <tr><td><code>dict.values()</code></td><td>Solo <code>valor</code></td><td>Resumir valores (combinable con <code>set()</code>).</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <div class="callout-title">Prefiere <code>"erin" not in dict</code> sobre <code>"erin" not in dict.keys()</code></div>
        <p>
          Comprobar pertenencia directamente sobre el diccionario busca en las claves por defecto en tiempo constante
          <code>O(1)</code> y es más corto y pythónico que llamar explícitamente a <code>.keys()</code>. De igual manera, escribir
          <code>for clave in diccionario:</code> ahorra una llamada innecesaria y comunica de inmediato que estás
          recorriendo las claves principales de la tabla hash.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un <code>set</code> no mantiene orden de inserción</div>
        <p>
          Al envolver <code>d.values()</code> en <code>set(...)</code>, los elementos pierden su orden original de inserción
          y aparecen según su tabla hash interna, por lo que pueden imprimirse en un orden distinto entre ejecuciones de
          Python. Si necesitas un orden predecible y estable al imprimir un resumen, pasa el resultado por
          <code>sorted()</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No indexas una vista con <code>d.keys()[0]</code></div>
        <p>
          Las vistas <code>dict_keys</code>, <code>dict_values</code> y <code>dict_items</code> no soportan indexación por
          corchetes ni slicing, y lanzan <code>TypeError: 'dict_keys' object is not subscriptable</code> si intentas leer
          la posición cero directamente. Cuando necesites acceder por posición numérica, convierte primero la vista en una
          lista explícita con <code>list(d.keys())[0]</code> o usa <code>next(iter(d.keys()))</code> para tomar solo el
          primer elemento en <code>O(1)</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-6-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-6"></div>
    `
  }
];
