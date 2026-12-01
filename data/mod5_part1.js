window.MOD5_PART1 = [
  {
    id: "m5-leccion-1",
    title: "Lección 1. Un diccionario simple",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 5 · Lección 1: Un diccionario simple</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m2-leccion-1">M2-L1 (Listas)</a> y <a href="#m3-leccion-5">M3-L5 (Tuplas)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Crear un diccionario (<code>dict</code>) con pares <code>clave: valor</code> y leer datos por clave con corchetes.</li>
            <li>Explicar por qué las búsquedas por clave en una tabla hash son en tiempo promedio <code>O(1)</code> frente a <code>O(n)</code> en listas.</li>
            <li>Distinguir qué tipos inmutables pueden servir como clave (strings, números, tuplas) frente a tipos mutables.</li>
            <li>Reconocer el mensaje real <code>TypeError: unhashable type: 'list'</code> al intentar usar una lista como clave.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que registras los datos de un puesto de feria en una lista: <code>puesto = ["Palta Hass", 3800, 24]</code>. Tendrías que recordar siempre que el índice <code>0</code> es el nombre, el <code>1</code> el precio y el <code>2</code> los kilos en stock. Si mañana alguien inserta el número de pasillo al principio, todos los índices se corren y el programa se rompe en silencio. Para guardar datos etiquetados por nombre y consultarlos al instante, Python ofrece el <strong>diccionario</strong> (<code>dict</code>).
      </p>

      <h2>1. Pares clave-valor frente a índices numéricos</h2>
      <p>
        Un diccionario asocia cada <strong>clave</strong> única con un <strong>valor</strong> dentro de llaves <code>{...}</code>, separando clave y valor con dos puntos <code>:</code> y cada par con comas. En lugar de adivinar qué había en la casilla <code>1</code>, pides directamente <code>producto["precio"]</code>. Además, un diccionario puede guardar valores de cualquier tipo: enteros, flotantes, cadenas, booleanos, listas o incluso otros diccionarios.
      </p>

      <div class="code-playground" data-filename="puesto_feria.py">
        <textarea class="code-editor" spellcheck="false">producto = {"nombre": "Palta Hass", "precio": 3800, "kilos": 24}

print("Producto:", producto["nombre"])
print("Precio por kilo:", producto["precio"])
print("Cantidad de campos:", len(producto))</textarea>
      </div>

      <p>
        En la línea 1 creamos un diccionario con tres pares en memoria: la clave <code>"nombre"</code> apunta al string <code>"Palta Hass"</code>, la clave <code>"precio"</code> al entero <code>3800</code> y <code>"kilos"</code> a <code>24</code>. Al leer <code>producto["nombre"]</code> o <code>producto["precio"]</code>, el código se documenta solo y sigue funcionando aunque mañana agregues nuevos campos al principio o al final. La función <code>len(producto)</code> devuelve la cantidad de pares clave-valor almacenados (<code>3</code>).</p>
      <p>
        En la práctica profesional, el diccionario es la estructura base para representar cualquier ficha con atributos nombrados: perfiles de usuarios, artículos de un inventario, configuraciones de una aplicación o respuestas en formato JSON provenientes de servicios web. Siempre que tus datos respondan a la pregunta "¿qué propiedad corresponde a esta etiqueta?", un diccionario supera en claridad y mantenibilidad a una lista de posiciones numéricas.
      </p>

      <div class="interactive-widget" id="m5-dict-card">
        <div class="widget-title">Visualizador animado: el diccionario como tarjeta clave → valor</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" id="m5-card-anim">▶ Recorrer pares</button>
        </div>
        <div class="mem-grid" id="m5-card-grid"></div>
        <div class="demo-code-line" id="m5-card-status">Haz clic en "▶ Recorrer pares" para resaltar cada clave y su valor.</div>
      </div>

      <h2>2. Por qué buscar en un diccionario es instantáneo (<code>O(1)</code>)</h2>
      <p>
        Si buscas un apellido dentro de una lista de cien mil contactos, Python debe revisar uno por uno hasta encontrarlo (tiempo lineal <code>O(n)</code>). Un diccionario, en cambio, se organiza por dentro como una <strong>tabla hash</strong>: transforma cada clave en una posición directa en memoria, de modo que leer <code>precios["palta"]</code> o comprobar <code>"palta" in precios</code> toma tiempo promedio constante <strong><code>O(1)</code></strong>, tenga el diccionario cinco entradas o cinco millones.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m5-1-a">En <code>claves_y_unicidad.py</code>, la clave <code>"palta"</code> aparece dos veces con precios distintos (<code>3500</code> y <code>3900</code>). ¿Lanzará error o qué precio quedará guardado?</label>
          <textarea id="pred-m5-1-a" class="predict-input" rows="2" placeholder="Anota qué pasará con la clave repetida..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> no lanza error; Python lee de izquierda a derecha y la última aparición sobrescribe silenciosamente a la primera, dejando <code>3900</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="claves_y_unicidad.py">
        <textarea class="code-editor" spellcheck="false">mapa_feria = {
    (1, 2): "verduras",
    (3, 4): "frutas",
}
print("Pasillo (3, 4):", mapa_feria[(3, 4)])
print("¿Existe (1, 2)?:", (1, 2) in mapa_feria)

duplicado = {"palta": 3500, "tomate": 1800, "palta": 3900}
print("Clave repetida:", duplicado)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega una coordenada <code>(5, 1): "quesos"</code> a <code>mapa_feria</code> en <code>claves_y_unicidad.py</code> y comprueba con <code>(5, 1) in mapa_feria</code> que las tuplas de enteros funcionan como claves válidas porque son inmutables.
        </p>
      </div>

      <h2>3. Qué tipos pueden ser claves y el error <code>unhashable type</code></h2>
      <p>
        Para que la tabla hash encuentre siempre cada clave en la misma casilla, la clave debe ser <strong>inmutable (<em><span lang="en">hashable</span></em>)</strong>: strings, enteros, flotantes, booleanos o tuplas compuestas solo de valores inmutables. Si intentas usar una lista mutable como clave, Python 3.12 detiene la ejecución con el mensaje real <code>TypeError: unhashable type: 'list'</code>:
      </p>

      <div class="code-playground" data-filename="error_clave_lista.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">ubicaciones = {[1, 2]: "verduras"}
print(ubicaciones)</textarea>
      </div>

      <p>
        Si una lista cambiara de contenido después de insertarse, su posición en la tabla hash cambiaría y el diccionario perdería el registro para siempre. Por la misma razón tampoco puedes usar otro diccionario ni un conjunto (<code>set</code>) como clave. Cuando necesites una clave compuesta por varios datos —como coordenadas de un tablero, pares <code>(año, mes)</code> o códigos de pasillo y puesto—, conviértela siempre en una tupla inmutable como <code>(1, 2)</code> cuyos elementos internos también sean inmutables.
      </p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: repetir una clave sin darse cuenta</div>
        <p>
          En diccionarios largos, escribir dos veces la misma clave no produce <code>SyntaxError</code>: la segunda sobrescribe a la primera en silencio. Herramientas como <code>ruff</code> avisan de claves duplicadas antes de que lleguen a producción, evitando horas de depuración buscando por qué desapareció un precio o una configuración antigua.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: <code>{}</code> crea un diccionario vacío, nunca un conjunto</div>
        <p>
          Escribir <code>registro = {}</code> siempre crea un <code>dict</code> vacío. Además, evita mezclar enteros y booleanos como claves en el mismo diccionario porque <code>1 == True</code> y <code>1.0</code> comparten exactamente el mismo hash y colisionan en la misma entrada, sobrescribiendo el valor anterior sin previo aviso.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m5-l1">
        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">1. (Esta lección) ¿Cuál de las siguientes claves provocará <code>TypeError: unhashable type: 'list'</code> en Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: los strings son inmutables y son el tipo de clave más común."><input type="radio" name="qm5l1_1" value="a" /> <code>"palta"</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: una tupla de enteros es inmutable y perfectamente válida como clave."><input type="radio" name="qm5l1_1" value="b" /> <code>(2, 5)</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Las listas son mutables, así que no pueden calcular un hash estable para servir de clave."><input type="radio" name="qm5l1_1" value="c" /> <code>[2, 5]</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M4) Si tienes un diccionario <code>datos = {}</code> vacío, ¿cómo evalúa Python <code>if datos:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Igual que [] o '', un diccionario vacío {} es falsy."><input type="radio" name="qm5l1_2" value="a" /> Como <code>False</code> (<em>falsy</em>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: toda colección vacía en Python es falsy."><input type="radio" name="qm5l1_2" value="b" /> Como <code>True</code> (<em>truthy</em>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: evaluar un diccionario vacío en un if es completamente válido y pythónico."><input type="radio" name="qm5l1_2" value="c" /> Lanza <code>KeyError</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) ¿Qué valor tiene <code>d["a"]</code> tras ejecutar <code>d = {"a": 10, "b": 20, "a": 99}</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: la segunda definición de 'a' reemplaza el valor inicial 10."><input type="radio" name="qm5l1_3" value="a" /> <code>10</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Las claves son únicas y prevalece el último valor asignado (99)."><input type="radio" name="qm5l1_3" value="b" /> <code>99</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: Python no guarda ambos valores en una lista automáticamente."><input type="radio" name="qm5l1_3" value="c" /> <code>[10, 99]</code></label>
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
        <li>Un diccionario (<code>dict</code>) guarda pares <code>clave: valor</code> entre llaves <code>{}</code>.</li>
        <li>Buscar con <code>d[clave]</code> o <code>clave in d</code> toma tiempo promedio constante <code>O(1)</code> gracias a su tabla hash.</li>
        <li>Solo tipos inmutables (strings, números, tuplas de inmutables) pueden ser claves.</li>
        <li>Usar una lista como clave produce <code>TypeError: unhashable type: 'list'</code>.</li>
        <li>Las claves son únicas: repetir una clave en un literal sobrescribe el valor anterior sin lanzar ningún error ni advertencia en tiempo de ejecución. Por eso conviene mantener diccionarios largos bien ordenados en varias líneas (una clave por línea con coma final) y revisarlos con atención cuando registres inventarios, tarifas o fichas de usuarios. Con esta base ya estás listo para consultar, modificar y fusionar diccionarios de forma defensiva sin que un campo ausente detenga tus programas.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m5-leccion-2">Lección 2 (Trabajar con diccionarios)</a> aprenderás a evitar <code>KeyError</code> con <code>.get()</code>, modificar pares, borrar con <code>del</code> / <code>.pop()</code> y fusionar diccionarios con <code>|</code>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-m5-1-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-m5-1-2"></div>
    `
  },
  {
    id: "m5-leccion-2",
    title: "Lección 2. Trabajar con diccionarios",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 5 · Lección 2: Trabajar con diccionarios</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-1">M5-L1 (Diccionarios)</a> y <a href="#m4-leccion-3">M4-L3 (if-elif-else)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Leer claves opcionales de forma segura con <code>.get(clave, default)</code> para evitar <code>KeyError</code>.</li>
            <li>Insertar y actualizar pares conservando el orden de inserción garantizado desde Python 3.7+.</li>
            <li>Eliminar entradas con <code>del</code> o extraerlas de forma segura con <code>.pop(clave, default)</code>.</li>
            <li>Agrupar valores con <code>.setdefault()</code> y fusionar diccionarios sin mutarlos usando <code>|</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando recibes fichas reales de pasajeros o productos de una feria, casi siempre falta algún dato opcional: un cliente no anotó su correo o un artículo aún no tiene descuento. Si lees <code>ficha["descuento"]</code> directo con corchetes, el programa entero se cae con un <code>KeyError</code>. Aprender a consultar, actualizar y borrar pares de forma defensiva mantiene tus programas estables.
      </p>

      <h2>1. Lectura directa frente a <code>.get(clave, default)</code> y el <code>KeyError</code></h2>
      <p>
        Pedir una clave ausente con corchetes (<code>precios["tomate"]</code>) detiene el script con el mensaje real de Python 3.12: <code>KeyError: 'tomate'</code>. Para claves opcionales, el método <code>d.get(clave, respaldo)</code> devuelve el valor real si la clave existe o el respaldo indicado (o <code>None</code> si no pasas segundo argumento) sin lanzar error ni modificar el diccionario.
      </p>

      <div class="code-playground" data-filename="error_key_error.py" data-expected-error="KeyError">
        <textarea class="code-editor" spellcheck="false">precios = {"palta": 3500}
print(precios["tomate"])</textarea>
      </div>

      <div class="code-playground" data-filename="lectura_segura_get.py">
        <textarea class="code-editor" spellcheck="false">ficha = {"pasajero": "Camila", "tarifa": "tne"}

descuento = ficha.get("descuento", 0)
correo = ficha.get("correo")

print("Descuento:", descuento)
print("Correo:", correo)</textarea>
      </div>

      <p>
        En la línea 3, <code>ficha.get("descuento", 0)</code> consulta la tabla hash por <code>"descuento"</code>; como no existe, retorna el valor de respaldo <code>0</code> sin agregar la clave ni alterar <code>ficha</code>. En la línea 4, al omitir el segundo argumento, <code>.get("correo")</code> devuelve <code>None</code>, que luego puedes validar de forma limpia con <code>if correo is None:</code> según las reglas de PEP 8 vistas en el Módulo 4.</p>
      <p>
        ¿Cuándo usar corchetes <code>d[clave]</code> y cuándo <code>d.get(clave, default)</code>? Usa corchetes cuando la clave es <strong>obligatoria</strong> y su ausencia representa un error real en tus datos que quieres detectar de inmediato. Usa <code>.get()</code> cuando la clave es <strong>opcional</strong> y existe un valor por defecto razonable (como <code>0</code> para un descuento o <code>"Sin especificar"</code> para una comuna).
      </p>

      <h2>2. Agregar, modificar, eliminar (<code>del</code> / <code>.pop()</code>) y orden de inserción</h2>
      <p>
        Los diccionarios son mutables y desde <strong>Python 3.7+</strong> garantizan oficialmente el <strong>orden exacto de inserción</strong>: cuando recorras o imprimas el diccionario, las claves aparecerán en el mismo orden en que fueron creadas. Asignar <code>d[clave] = valor</code> inserta la clave al final si era nueva, o actualiza su valor manteniendo su posición original si ya existía.</p>
      <p>
        Al escribir diccionarios de varias líneas, sigue el formato PEP 8: llave de apertura al final de la primera línea, cada par indentado con 4 espacios terminado en una coma final (<em>trailing comma</em>) y llave de cierre al margen izquierdo. Para eliminar entradas, usa <code>del d[clave]</code> cuando estés seguro de que la clave existe y quieras descartar su valor, o <code>d.pop(clave, respaldo)</code> cuando necesites recuperar el valor extraído o protegerte contra un <code>KeyError</code> si la clave ya había sido borrada.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m5-2-a">En <code>mutar_y_borrar.py</code> se ejecuta <code>perfil.pop("extra", "ninguno")</code> sobre una clave que no existe. ¿Lanzará <code>KeyError</code> o qué devolverá?</label>
          <textarea id="pred-m5-2-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> no lanza error porque pasamos un segundo argumento de respaldo; devuelve <code>"ninguno"</code> y deja <code>perfil</code> sin cambios.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="mutar_y_borrar.py">
        <textarea class="code-editor" spellcheck="false">perfil = {
    "usuario": "diego_valpo",
    "rol": "editor",
    "token_temp": "abc99",
}
perfil["activo"] = True
del perfil["token_temp"]
rol_previo = perfil.pop("rol", "invitado")
faltante = perfil.pop("extra", "ninguno")

print("Rol quitado:", rol_previo, "| Faltante:", faltante)
print("Perfil final:", perfil)</textarea>
      </div>

      <h2>3. Agrupar con <code>.setdefault()</code> y fusionar con <code>|</code></h2>
      <p>
        Cuando agrupas elementos en listas dentro de un diccionario (por ejemplo, personas por turno o pedidos por comuna), <code>d.setdefault(clave, [])</code> inserta una lista vacía únicamente si la clave todavía no existe y devuelve esa lista lista para encadenar <code>.append()</code>. Además, desde Python 3.9 puedes combinar dos diccionarios sin mutar ninguno de los originales usando el operador de unión <code>d1 | d2</code>: si ambos comparten una clave, el resultado conserva el valor del diccionario de la derecha (<code>d2</code>). Prueba agregar, consultar y borrar claves en la demo interactiva de abajo.
      </p>

      <div class="code-playground" data-filename="setdefault_y_union.py">
        <textarea class="code-editor" spellcheck="false">turnos = {}
turnos.setdefault("mañana", []).append("Ana")
turnos.setdefault("mañana", []).append("Luis")
print("Turnos:", turnos)

base = {"tarifa": 700, "zona": "Valparaíso"}
ajuste = {"tarifa": 250, "pase": "TNE"}
final = base | ajuste
print("Fusionado:", final)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Invierte el orden de la unión a <code>ajuste | base</code> en <code>setdefault_y_union.py</code> y observa qué valor gana ahora para la clave <code>"tarifa"</code>. Comprueba también que ni <code>base</code> ni <code>ajuste</code> fueron modificados imprimiendo ambos diccionarios al final. Luego agrega una nueva clave opcional en <code>ajuste</code> y observa cómo aparece al final del diccionario fusionado respetando el orden de inserción garantizado desde Python 3.7+. Esta combinación de <code>.get()</code>, <code>.pop()</code>, <code>.setdefault()</code> y <code>|</code> cubre la inmensa mayoría de las operaciones diarias con diccionarios en proyectos reales.
        </p>
      </div>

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

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: llamar dos veces a <code>del d[clave]</code></div>
        <p>
          La segunda llamada lanza <code>KeyError</code> porque la clave ya no existe. Cuando una clave pueda estar ausente, usa <code>d.pop(clave, None)</code> en lugar de <code>del</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: confundir valor <code>None</code> con clave ausente en <code>.get()</code></div>
        <p>
          Si <code>d = {"correo": None}</code>, entonces <code>d.get("correo")</code> devuelve <code>None</code> igual que si la clave no existiera. Para distinguir ambos casos con precisión, verifica primero <code>if "correo" in d:</code> antes de consultar su valor. Ese hábito te evita confundir un campo que el usuario dejó vacío a propósito con una clave que nunca existió en la ficha original, especialmente cuando procesas registros provenientes de formularios web o archivos externos.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m5-l2">
        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">1. (Esta lección) Tienes <code>stock = {"pan": 12}</code> y ejecutas <code>stock.get("queso", 0)</code>. ¿Qué ocurre?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Devuelve el respaldo 0 y mantiene stock sin cambios."><input type="radio" name="qm5l2_1" value="a" /> Devuelve <code>0</code> sin modificar <code>stock</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: .get() nunca agrega la clave al diccionario (eso lo hace .setdefault())."><input type="radio" name="qm5l2_1" value="b" /> Agrega <code>"queso": 0</code> dentro de <code>stock</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: el propósito de .get() es justamente evitar KeyError."><input type="radio" name="qm5l2_1" value="c" /> Lanza <code>KeyError: 'queso'</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">2. (Repaso M4) Si <code>correo = ficha.get("correo")</code> puede devolver <code>None</code>, ¿cómo lo compruebas siguiendo PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: PEP 8 prohíbe == None y exige el operador is."><input type="radio" name="qm5l2_2" value="a" /> <code>if correo == None:</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! is None compara identidad contra el objeto único None según PEP 8."><input type="radio" name="qm5l2_2" value="b" /> <code>if correo is None:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: not correo is None es menos legible que correo is not None."><input type="radio" name="qm5l2_2" value="c" /> <code>if not correo is None:</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) ¿Qué devuelve <code>{"a": 1, "b": 2} | {"b": 9, "c": 3}</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: en d1 | d2, para claves repetidas prevalece el valor del diccionario de la derecha."><input type="radio" name="qm5l2_3" value="a" /> <code>{"a": 1, "b": 2, "c": 3}</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: el operador | es válido para fusionar diccionarios desde Python 3.9."><input type="radio" name="qm5l2_3" value="b" /> Lanza <code>TypeError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Combina ambos diccionarios en uno nuevo y el valor 9 de la derecha sobrescribe a 2."><input type="radio" name="qm5l2_3" value="c" /> <code>{"a": 1, "b": 9, "c": 3}</code></label>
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
        <li><code>d[k]</code> exige que la clave exista o lanza <code>KeyError</code>; <code>d.get(k, default)</code> es seguro para campos opcionales.</li>
        <li>Los diccionarios conservan el orden de inserción (Python 3.7+).</li>
        <li><code>del d[k]</code> descarta una clave existente; <code>d.pop(k, default)</code> la extrae de forma segura.</li>
        <li><code>d.setdefault(k, [])</code> inicializa una lista solo si falta y la devuelve para agregar elementos.</li>
        <li><code>d1 | d2</code> crea un nuevo diccionario fusionado donde gana el valor de la derecha sin modificar ninguno de los dos diccionarios originales. Si en cambio necesitas actualizar un diccionario existente en su sitio, existe la versión <code>d1 |= d2</code> (equivalente a <code>d1.update(d2)</code>). Recuerda también que el segundo argumento de <code>setdefault(k, expr)</code> se evalúa siempre antes de llamar al método, así que úsalo únicamente con valores simples como <code>[]</code> o <code>0</code>.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m5-leccion-3">Lección 3 (Recorrer un diccionario)</a> aprenderás a iterar sobre claves, valores y pares con <code>.items()</code>, <code>sorted()</code> y <code>set()</code> sin caer en <code>RuntimeError</code> ni perder datos por modificar el diccionario mientras lo recorres en un bucle.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-6-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-2"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-3"></div>
    `
  },
  {
    id: "m5-leccion-3",
    title: "Lección 3. Recorrer un diccionario",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 5 · Lección 3: Recorrer un diccionario</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-2">M5-L2 (Trabajar con diccionarios)</a> y <a href="#m3-leccion-5">M3-L5 (Desempaquetado)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Recorrer diccionarios con <code>.items()</code>, <code>.keys()</code> y <code>.values()</code> entendiendo las vistas dinámicas.</li>
            <li>Ordenar reportes por clave con <code>sorted()</code> y por valor usando tuplas <code>(valor, clave)</code> ya aprendidas en M3.</li>
            <li>Eliminar valores duplicados con <code>sorted(set(d.values()))</code> de manera determinista.</li>
            <li>Evitar <code>RuntimeError: dictionary changed size during iteration</code> al borrar claves durante un bucle.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que registraste los resultados de un campeonato escolar en un diccionario <code>{equipo: puntos}</code>. Ahora necesitas listar a todos los equipos con su puntaje, mostrar la tabla ordenada alfabéticamente o por puntaje, sacar la lista de comunas participantes sin repetidos y eliminar los equipos de prueba sin que Python detenga el programa a mitad del recorrido.
      </p>

      <h2>1. Vistas dinámicas y desempaquetado con <code>.items()</code></h2>
      <p>
        Cuando llamas a <code>d.keys()</code>, <code>d.values()</code> o <code>d.items()</code>, Python no duplica el diccionario en una lista nueva: devuelve una <strong>vista dinámica</strong> conectada al diccionario vivo. Si agregas una clave después, la vista refleja el cambio al instante. Al recorrer con <code>for equipo, puntos in tabla.items():</code>, desempaquetas cada par en dos variables legibles. Además, recorrer <code>for clave in d:</code> equivale exactamente a <code>for clave in d.keys():</code>.
      </p>

      <div class="code-playground" data-filename="vistas_diccionario.py">
        <textarea class="code-editor" spellcheck="false">comunas = {
    "camila": "valparaíso",
    "diego": "viña del mar",
    "sofía": "quilpué",
}
vista = comunas.keys()
print("Claves iniciales:", list(vista))

comunas["mateo"] = "valparaíso"
print("Claves tras insertar:", list(vista))

for persona, comuna in comunas.items():
    print(f"{persona.title()} vive en {comuna.title()}.")</textarea>
      </div>

      <p>
        Fíjate en la línea 9: al insertar <code>"mateo"</code>, la variable <code>vista</code> se actualizó sola sin volver a llamar a <code>.keys()</code> porque apunta directamente a la tabla hash viva en memoria. Esa característica ahorra RAM cuando trabajas con diccionarios grandes, ya que no hace copias innecesarias cada vez que recorres sus claves o sus valores.</p>
      <p>
        Recuerda además el hábito de claridad del Módulo 3: al desempaquetar <code>for persona, comuna in comunas.items():</code>, elige siempre nombres descriptivos en lugar de letras sueltas como <code>k</code> y <code>v</code>. En cuanto otra persona lee <code>persona</code> y <code>comuna</code> entiende al instante qué representa la clave y qué representa el valor sin tener que subir a revisar la definición del diccionario.
      </p>

      <h2>2. Ordenar reportes con <code>sorted()</code> y valores únicos con <code>set()</code></h2>
      <p>
        Para imprimir las claves en orden alfabético basta envolver el diccionario en <code>sorted(puntajes)</code> (que crea una lista temporal ordenada sin modificar el diccionario original). ¿Y si quieres ordenar por <strong>puntaje de mayor a menor</strong> sin usar sintaxis de módulos avanzados? Aprovecha las tuplas que ya dominas desde el Módulo 3: construye una lista auxiliar de pares <code>(puntos, equipo)</code> colocando el número en la posición <code>0</code> y aplícale <code>sorted(ranking, reverse=True)</code>, porque Python compara tuplas elemento a elemento desde la izquierda.</p>
      <p>
        Del mismo modo, cuando quieras conocer qué valores distintos aparecen en un diccionario (por ejemplo, qué comunas o categorías distintas se registraron en una encuesta), envuelve <code>d.values()</code> en <code>set(...)</code> para descartar duplicados y luego pásalo por <code>sorted(...)</code> para obtener una lista ordenada y siempre reproducible entre ejecuciones.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m5-3-a">En <code>ordenar_y_unicos.py</code>, ¿por qué construimos <code>(pts, equipo)</code> con el puntaje primero antes de llamar a <code>sorted(ranking, reverse=True)</code>?</label>
          <textarea id="pred-m5-3-a" class="predict-input" rows="2" placeholder="Explica qué elemento compara primero sorted() en una tupla..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> al comparar tuplas, Python ordena por la posición <code>0</code> (el puntaje numérico) y solo desempata por la posición <code>1</code> (el nombre del equipo).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="ordenar_y_unicos.py">
        <textarea class="code-editor" spellcheck="false">puntajes = {"los cerros": 18, "playa ancha": 24, "reñaca": 21}

print("Orden alfabético:")
for equipo in sorted(puntajes):
    print(f"- {equipo.title()}: {puntajes[equipo]}")

ranking = []
for equipo, pts in puntajes.items():
    ranking.append((pts, equipo))

print("Ranking por puntaje:")
for pts, equipo in sorted(ranking, reverse=True):
    print(f"* {equipo.title()} -> {pts}")

sedes = {"e1": "valparaíso", "e2": "viña", "e3": "valparaíso"}
print("Sedes únicas:", sorted(set(sedes.values())))</textarea>
      </div>

      <details class="under-the-hood">
        <summary>🔎 Adelanto opcional: ordenar con <code>key=lambda</code> (se enseña en el Módulo 12)</summary>
        <p>
          En el <a href="#m12-leccion-1">Módulo 12 · Lección 1 (Funciones lambda)</a> aprenderás a ordenar directamente los pares sin crear la lista auxiliar de tuplas escribiendo <code>sorted(puntajes.items(), key=lambda par: par[1], reverse=True)</code>. Por ahora, el patrón con tuplas <code>(valor, clave)</code> te permite resolverlo usando solo herramientas que ya dominas.
        </p>
      </details>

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

      <h2>3. Error real: cambiar el tamaño del diccionario mientras iteras</h2>
      <p>
        Como <code>.keys()</code> y <code>.items()</code> son vistas vivas, agregar o borrar claves mientras un <code>for</code> las recorre provoca el error real de Python 3.12: <code>RuntimeError: dictionary changed size during iteration</code>:
      </p>

      <div class="code-playground" data-filename="error_mutar_iterando.py" data-expected-error="RuntimeError">
        <textarea class="code-editor" spellcheck="false">cuentas = {"ana": "ok", "test_1": "borrador"}
for clave in cuentas:
    if clave.startswith("test_"):
        del cuentas[clave]</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>error_mutar_iterando.py</code>, cambia la línea 2 a <code>for clave in list(cuentas.keys()):</code> y agrega <code>print(cuentas)</code> al final. Al iterar sobre una instantánea en lista congelada, puedes borrar claves del diccionario sin provocar <code>RuntimeError</code>. Prueba también agregar una cuenta más con prefijo <code>"test_"</code> y otra cuenta real para confirmar que solo desaparecen las cuentas de prueba y que las vistas dinámicas reflejan el nuevo tamaño del diccionario al terminar el bucle. Usa además la demo interactiva de abajo para comparar de un vistazo qué entrega cada método de recorrido (<code>.items()</code>, <code>.keys()</code>, <code>sorted()</code> y <code>.values()</code>).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: imprimir un <code>set</code> sin <code>sorted()</code></div>
        <p>
          Un <code>set</code> no garantiza orden de inserción y puede variar entre ejecuciones. Envuelve siempre <code>set(d.values())</code> en <code>sorted(...)</code> cuando quieras una salida estable y determinista.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: indexar una vista con <code>d.keys()[0]</code></div>
        <p>
          Las vistas de diccionario no soportan corchetes y lanzan <code>TypeError: 'dict_keys' object is not subscriptable</code>. Convierte primero a lista con <code>list(d.keys())[0]</code> si necesitas leer una posición concreta por índice. Ten presente además que iterar sobre <code>for clave in d:</code> es más rápido y legible que escribir <code>for clave in d.keys():</code> cuando solo necesitas consultar las claves del diccionario sin crear listas intermedias innecesarias en memoria.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m5-l3">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) ¿Cómo evitas <code>RuntimeError: dictionary changed size during iteration</code> si necesitas borrar claves dentro de un <code>for</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: .keys() devuelve una vista viva, así que sigue lanzando RuntimeError."><input type="radio" name="qm5l3_1" value="a" /> Iterando sobre <code>d.keys()</code> directamente.</label>
            <label class="quiz-option" data-feedback="¡Correcto! list(d.keys()) congela una copia de las claves antes de empezar el bucle."><input type="radio" name="qm5l3_1" value="b" /> Iterando sobre una copia en lista: <code>for k in list(d.keys()):</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: .pop() también cambia el tamaño del diccionario durante la iteración."><input type="radio" name="qm5l3_1" value="c" /> Usando <code>d.pop(k)</code> en lugar de <code>del d[k]</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M4) ¿Cuál forma es más limpia y pythónica para verificar si una clave NO está en <code>precios</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Buscar directamente en el diccionario revisa sus claves en O(1) y es más breve."><input type="radio" name="qm5l3_2" value="a" /> <code>if "uva" not in precios:</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: .values() busca en los valores (precios), no en las claves."><input type="radio" name="qm5l3_2" value="b" /> <code>if "uva" not in precios.values():</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: == None no verifica pertenencia y además viola PEP 8."><input type="radio" name="qm5l3_2" value="c" /> <code>if precios["uva"] == None:</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) Si haces <code>for k, v in notas.items():</code>, ¿qué entrega <code>.items()</code> en cada vuelta?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: solo las claves las entrega .keys() o iterar directo sobre el dict."><input type="radio" name="qm5l3_3" value="a" /> Solo la clave.</label>
            <label class="quiz-option" data-feedback="Incorrecto: solo los valores los entrega .values()."><input type="radio" name="qm5l3_3" value="b" /> Solo el valor.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Cada iteración entrega una tupla (clave, valor) que se desempaqueta en k y v."><input type="radio" name="qm5l3_3" value="c" /> Un par <code>(clave, valor)</code> que se desempaqueta en <code>k</code> y <code>v</code>.</label>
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
        <li><code>.items()</code> entrega pares <code>(clave, valor)</code>; <code>.keys()</code> y <code>.values()</code> entregan vistas dinámicas.</li>
        <li>Iterar sobre <code>for k in d:</code> recorre las claves sin necesidad de escribir <code>.keys()</code>.</li>
        <li>Usa <code>sorted(d)</code> para orden alfabético y tuplas <code>(valor, clave)</code> para ordenar por valor.</li>
        <li>Usa <code>sorted(set(d.values()))</code> para listar valores únicos en orden determinista.</li>
        <li>Itera sobre <code>list(d.keys())</code> si vas a borrar claves dentro del bucle para evitar <code>RuntimeError: dictionary changed size during iteration</code>. Otra alternativa muy limpia cuando quieres filtrar entradas consiste en construir un diccionario nuevo vacío e ir copiando allí únicamente los pares que cumplen tu condición, dejando el diccionario original intacto durante todo el recorrido.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m5-leccion-4">Lección 4 (Anidamiento, referencias y copias)</a> combinarás listas y diccionarios anidados y dominarás el modelo mental de referencias, <code>is</code> frente a <code>==</code> y copia superficial frente a profunda, un modelo mental clave que te acompañará durante todo el resto del libro y en tus proyectos personales.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-6-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-6-6"></div>
    `
  }
];
