window.MOD_DB_DATA = [
  {
    id: "mdb-leccion-1",
    title: "Lección 1. Tablas, filas y el modelo relacional",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Tablas, filas y el modelo relacional</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m13-leccion-1">POO Avanzada (M13)</a> y <a href="#m14-leccion-1">Errores y Recursos (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Comprender el modelo relacional: tablas, columnas tipadas, filas y clave primaria.</li>
      <li>Crear conexiones con <code>sqlite3.connect(':memory:')</code>, definir esquemas con <code>CREATE TABLE</code> y cerrar recursos.</li>
      <li>Distinguir la persistencia efímera en el navegador frente a un archivo <code>.db</code> en Python local.</li>
    </ul>
  </div>
</section>
<p>Hasta ahora en este libro guardaste datos en listas, diccionarios y archivos JSON. Eso funciona muy bien para colecciones pequeñas que caben completas en memoria, pero cuando una cooperativa en Valdivia o una feria de libros en Bogotá acumula miles de socios y decenas de miles de movimientos, buscar sin escanear todo el archivo, impedir saldos negativos y evitar datos corruptos a mitad de un fallo se vuelve difícil. Para resolver exactamente ese problema nacieron las <strong>bases de datos relacionales</strong> y <strong>SQLite</strong>, incluido de serie en Python mediante <code>sqlite3</code>.</p>
<h2>1. Modelo mental: una hoja de cálculo con reglas estrictas</h2>
<p>Imagina una <strong>tabla</strong> como una hoja de cálculo disciplinada: cada <strong>columna</strong> tiene un nombre y un tipo esperado (<code>INTEGER</code>, <code>TEXT</code>, <code>REAL</code>), cada <strong>fila</strong> representa una entidad completa (un socio, un producto, una cuenta) y una columna especial llamada <strong>clave primaria (<code>PRIMARY KEY</code>)</strong> identifica de forma única a cada fila como su número de cédula o código interno.</p>
<p>A diferencia de un diccionario en memoria o un archivo JSON que debes reescribir entero cada vez que cambia un campo, SQLite permite consultar y modificar filas puntuales de forma atómica usando el lenguaje <strong>SQL</strong>. En este navegador (Pyodide 0.26.4), todas las bases <code>:memory:</code> son <strong>efímeras</strong>: viven mientras dura la ejecución y se reinician al recargar la página; cuando ejecutes este mismo código en tu computador reemplazando <code>":memory:"</code> por una ruta como <code>"feria.db"</code>, los datos quedarán guardados en disco entre sesiones.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si creas una tabla <code>productos</code> con <code>id INTEGER PRIMARY KEY</code> y ejecutas <code>SELECT * FROM productos ORDER BY id</code> antes de insertar filas, ¿qué devuelve <code>fetchall()</code>?</p>
</details>
<div class="code-playground" data-filename="sqlite_conexion_memoria.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

with sqlite3.connect(":memory:") as con:
    con.execute("""
        CREATE TABLE productos (
            id INTEGER PRIMARY KEY,
            nombre TEXT NOT NULL,
            precio INTEGER NOT NULL,
            stock INTEGER NOT NULL
        )
    """)
    con.execute("INSERT INTO productos (id, nombre, precio, stock) VALUES (1, 'Café grano', 6500, 12)")
    con.execute("INSERT INTO productos (id, nombre, precio, stock) VALUES (2, 'Miel ulmo', 4800, 8)")
    filas = con.execute("SELECT id, nombre, precio, stock FROM productos ORDER BY id").fetchall()

print("Version SQLite:", sqlite3.sqlite_version)
print("Filas leidas:  ", filas)</textarea>
</div>
<div class="callout callout-tip">
  <strong>Buenas prácticas de conexión:</strong> aunque <code>with sqlite3.connect(...) as con:</code> hace <code>commit</code> o <code>rollback</code> automático de transacciones, en scripts largos conviene llamar explícitamente a <code>con.close()</code> (o usar <code>contextlib.closing</code>) para liberar descriptores de archivo en disco.
</div>
<p>Comprender por qué SQLite exige declarar tipos y claves primarias desde el principio ahorra horas de depuración más adelante. En un archivo JSON cualquiera puedes guardar por error un saldo como texto <code>"5000"</code> en una fila y como entero <code>5000</code> en otra, o repetir dos veces el mismo código de producto sin que el formato proteste. Una tabla relacional impone un contrato estructural único sobre todas las filas: si defines <code>id INTEGER PRIMARY KEY</code> y <code>NOT NULL</code> en las columnas esenciales, ninguna inserción incompleta o duplicada podrá ensuciar tus datos.</p>
<p>Otro concepto fundamental al trabajar con <code>sqlite3</code> en Python es distinguir entre el <strong>objeto conexión</strong> (<code>con</code>, que representa el canal abierto hacia la base en memoria o en disco) y el <strong>cursor</strong> (que recorre las filas devueltas por una consulta). Para simplificar tu código, <code>con.execute(...)</code> crea un cursor implícito listo para llamar <code>.fetchone()</code> (una fila o <code>None</code>) o <code>.fetchall()</code> (todas las filas en una lista).</p>
<p>Recuerda siempre ser transparente respecto al entorno: en el navegador con Pyodide 0.26.4, <code>sqlite3.connect(":memory:")</code> vive solo durante la sesión actual; si quieres conservar tus tablas de una feria o cooperativa entre distintos días, ejecuta el mismo script en Python 3.12 local apuntando a un archivo <code>feria.db</code> en tu carpeta de proyecto.</p>
<h2>2. <code>row_factory</code> para leer columnas por nombre</h2>
<p>Por defecto, cada fila devuelta por <code>fetchall()</code> o <code>fetchone()</code> es una tupla posicional (<code>(1, "Café grano", 6500, 12)</code>). Si alguien agrega o reordena una columna en la consulta, los índices <code>fila[2]</code> se rompen en silencio. Asignar <code>con.row_factory = sqlite3.Row</code> hace que cada fila soporte acceso por nombre como un diccionario (<code>fila["nombre"]</code>) manteniendo la ligereza de una tupla, y se convierte limpiamente con <code>dict(fila)</code>.</p>
<p>Además, usar <code>CREATE TABLE IF NOT EXISTS ...</code> evita errores cuando un script de inicialización se ejecuta más de una vez sobre una base existente, algo indispensable en aplicaciones reales que arrancan múltiples veces sin borrar datos previos.</p>
<div class="code-playground" data-filename="sqlite_row_factory.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.row_factory = sqlite3.Row
con.execute("CREATE TABLE IF NOT EXISTS socios (codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL, ciudad TEXT NOT NULL)")
con.execute("INSERT INTO socios VALUES ('S-01', 'Camila Rojas', 'Valparaíso')")
con.execute("INSERT INTO socios VALUES ('S-02', 'Diego Paredes', 'Temuco')")

filas = [dict(r) for r in con.execute("SELECT codigo, nombre, ciudad FROM socios ORDER BY codigo")]
print("Como diccionarios:", filas)
con.close()</textarea>
</div>
<p>Al diseñar tu primera tabla en SQLite, dedica unos segundos a elegir tipos e invariantes claros desde el inicio: <code>INTEGER</code> para contadores, cantidades y montos enteros (como pesos chilenos o centavos), <code>TEXT</code> para códigos, nombres y fechas en formato ISO (<code>YYYY-MM-DD</code>), y <code>NOT NULL</code> en todo campo obligatorio. Ese pequeño cuidado inicial evita conversiones ambiguas y simplifica cada consulta posterior.</p>
<h2>3. Trampas reales de <code>sqlite3</code> en Python 3.12</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Consultar una tabla que no existe:</strong> si olvidas ejecutar <code>CREATE TABLE</code> o escribes mal el nombre de la tabla, Python 3.12 (SQLite 3.40.1) lanza inmediatamente <code>sqlite3.OperationalError: no such table: productos</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Repetir una clave primaria (<code>PRIMARY KEY</code>):</strong> intentar insertar dos filas con el mismo <code>id</code> viola la unicidad de la clave y lanza <code>sqlite3.IntegrityError: UNIQUE constraint failed: productos.id</code>.
</div>
<div class="code-playground" data-filename="sqlite_errores_iniciales.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
try:
    con.execute("SELECT * FROM inexistente")
except sqlite3.OperationalError as err:
    print("Error tabla ausente:", type(err).__name__, "->", err)

con.execute("CREATE TABLE cajas (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL)")
con.execute("INSERT INTO cajas VALUES (1, 'Principal')")
try:
    con.execute("INSERT INTO cajas VALUES (1, 'Duplicada')")
except sqlite3.IntegrityError as err:
    print("Error clave duplicada:", type(err).__name__, "->", err)
con.close()</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> Partiendo de <code>IndiceCuentas</code> y el formato de extractos de Mini Banco v6, en Mini Banco v7 diseñaremos una tabla relacional <code>cuentas</code> con <code>id TEXT PRIMARY KEY</code> y un repositorio que devuelve diccionarios idénticos gracias a <code>sqlite3.Row</code>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué ocurre en el navegador (Pyodide) cuando te conectas con <code>sqlite3.connect(':memory:')</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Para persistir en disco real entre ejecuciones debes usar Python local con una ruta de archivo .db."><input type="radio" name="mdbl1q1" value="a" /> La base vive únicamente en RAM durante la sesión y se reinicia al recargar la página.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no existe comunicación con servidores externos."><input type="radio" name="mdbl1q1" value="b" /> Se guarda automáticamente en GitHub.</label>
  <label class="quiz-option" data-feedback="Incorrecto: :memory: soporta todo el lenguaje SQL de SQLite."><input type="radio" name="mdbl1q1" value="c" /> No soporta <code>CREATE TABLE</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿por qué conviene envolver la conexión o las operaciones en un gestor <code>with</code> y capturar <code>sqlite3.IntegrityError</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Aplica directamente las buenas prácticas de manejo de recursos y excepciones de M14."><input type="radio" name="mdbl1q2" value="a" /> Para garantizar cierre/transacción segura y responder explícitamente a violaciones de reglas sin dejar estado corrupto.</label>
  <label class="quiz-option" data-feedback="Incorrecto: funciona también fuera, pero sin gestión automática de transacciones."><input type="radio" name="mdbl1q2" value="b" /> Porque SQLite solo funciona dentro de bloques <code>with</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: with gestiona transacciones/recursos, no índices."><input type="radio" name="mdbl1q2" value="c" /> Para acelerar las consultas a O(1).</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué ventaja ofrece <code>con.row_factory = sqlite3.Row</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Y facilita convertir cada fila a dict(fila)."><input type="radio" name="mdbl1q3" value="a" /> Permite acceder a cada columna por su nombre (<code>fila['nombre']</code>) en vez de índices frágiles.</label>
  <label class="quiz-option" data-feedback="Incorrecto: para ordenar debes usar ORDER BY en SQL."><input type="radio" name="mdbl1q3" value="b" /> Ordena automáticamente las filas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo cambia cómo se representan las filas devueltas."><input type="radio" name="mdbl1q3" value="c" /> Elimina la necesidad de <code>PRIMARY KEY</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Una tabla relacional es una estructura de columnas tipadas y filas identificadas por una <code>PRIMARY KEY</code>. (2) En Pyodide <code>:memory:</code> es efímero; la persistencia en disco requiere un archivo <code>.db</code> en Python local. (3) <code>con.row_factory = sqlite3.Row</code> permite leer columnas por nombre con seguridad. (4) Consultar tablas inexistentes lanza <code>OperationalError</code>. (5) Duplicar claves primarias lanza <code>IntegrityError</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 2 consultarás datos con <code>SELECT</code>, filtros <code>WHERE</code>, ordenamiento <code>ORDER BY</code> y agregaciones.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-1-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-1-2"></div>
`
  },
  {
    id: "mdb-leccion-2",
    title: "Lección 2. SELECT, filtros, orden y agregaciones",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. SELECT, filtros, orden y agregaciones</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdb-leccion-1">Modelo relacional (MDB-L1)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Proyectar columnas explícitas en <code>SELECT</code> evitando <code>SELECT *</code> en código de producción.</li>
      <li>Filtrar filas en el motor SQL con <code>WHERE</code>, <code>AND/OR</code>, <code>LIKE</code> y ordenar de forma determinista con <code>ORDER BY</code> y <code>LIMIT</code>.</li>
      <li>Resumir conjuntos de filas con <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>GROUP BY</code> y <code>HAVING</code>.</li>
    </ul>
  </div>
</section>
<p>Imagina que el inventario de una feria artesanal en Oaxaca tiene diez mil productos registrados en SQLite, pero tu pantalla solo necesita mostrar los tres cafés disponibles con menor precio. Si haces <code>SELECT * FROM inventario</code>, traes todas las columnas de los diez mil productos a Python para luego filtrarlos y ordenarlos en RAM: desperdicias memoria y trabajo. Dejar que SQLite filtre, ordene y agregue dentro del motor antes de entregarte el resultado es una de las mayores ventajas de usar una base de datos.</p>
<p>En esta lección aprenderás a escribir consultas declarativas limpias que delegan el filtrado, la ordenación y la agregación directamente al motor SQLite, evitando traer tablas enteras a Python para procesarlas con bucles y listas.</p>
<p>Recuerda comprobar siempre qué columnas necesitas mostrar realmente antes de escribir la consulta, evitando arrastrar campos pesados o innecesarios desde la base.</p>
<h2>1. Proyección explícita, <code>WHERE</code> y <code>ORDER BY</code> determinista</h2>
<p>Indica siempre las columnas exactas que necesitas (<code>SELECT nombre, precio FROM ...</code>) en lugar de <code>SELECT *</code>: así tu código no se rompe si mañana la tabla añade una columna nueva de auditoría y transfieres menos datos. Para filtrar, utiliza <code>WHERE</code> con operadores (<code>=</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN</code>, <code>LIKE</code>) y cierra siempre tus consultas de listado con un <code>ORDER BY</code> explícito (por ejemplo <code>ORDER BY precio ASC, id ASC</code>) para garantizar que el orden sea 100 % determinista entre ejecuciones.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si ordenas un inventario por <code>ORDER BY precio DESC, nombre ASC</code> y hay dos productos con precio 4500, ¿cuál aparece primero?</p>
</details>
<div class="code-playground" data-filename="select_filtros_orden.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE feria (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio INTEGER, stock INTEGER)")
con.executemany("INSERT INTO feria VALUES (?, ?, ?, ?, ?)", [
    (1, "Café altura", "Bebida", 6500, 10),
    (2, "Té verde", "Bebida", 4500, 0),
    (3, "Miel bosque", "Despensa", 4500, 7),
    (4, "Cacao puro", "Despensa", 5200, 4),
])

consulta = """
    SELECT nombre, precio
    FROM feria
    WHERE stock > 0 AND precio <= 6500
    ORDER BY precio DESC, nombre ASC
    LIMIT 3
"""
print("Top disponibles:", con.execute(consulta).fetchall())
con.close()</textarea>
</div>
<div class="callout callout-tip">
  <strong>Desempates en <code>ORDER BY</code>:</strong> sin una segunda columna única en <code>ORDER BY</code> (como <code>nombre ASC</code> o <code>id ASC</code>), SQLite no promete un orden fijo entre filas empatadas.
</div>
<p>Cuando empiezas a consultar bases de datos reales, una tentación frecuente es traer todas las filas con <code>SELECT * FROM tabla</code> y luego escribir bucles <code>for</code>, condicionales <code>if</code> y llamadas a <code>sorted()</code> en Python para filtrar y ordenar. Aunque en tablas de diez filas parece inofensivo, en tablas de cien mil filas obliga a construir cientos de miles de tuplas u objetos en la memoria de Python solo para descartar el noventa por ciento inmediatamente después.</p>
<p>El motor de SQLite está escrito en C y diseñado precisamente para filtrar, proyectar columnas y ordenar usando sus índices internos antes de entregar una sola fila a Python. Además, usar <code>LIMIT</code> junto con <code>ORDER BY</code> permite implementar paginación determinista (por ejemplo, mostrar de 20 en 20 productos ordenados por precio y desempate por <code>id</code>) manteniendo constante el consumo de memoria RAM sin importar cuánto crezca el inventario.</p>
<p>Acostúmbrate también a usar alias legibles con <code>AS</code> en columnas calculadas (como <code>SUM(monto) AS total_ventas</code>): cuando combines esto con <code>row_factory = sqlite3.Row</code>, podrás leer <code>fila["total_ventas"]</code> directamente en Python sin depender de posiciones numéricas frágiles.</p>
<h2>2. Agregaciones con <code>COUNT</code>, <code>SUM</code>, <code>GROUP BY</code> y <code>HAVING</code></h2>
<p>SQLite incluye funciones de agregación que resumen miles de filas en una sola operación: <code>COUNT(*)</code> cuenta filas, <code>SUM(col)</code> suma valores, <code>AVG(col)</code> calcula promedios, y <code>MIN</code>/<code>MAX</code> obtienen extremos. Al combinarlas con <code>GROUP BY categoria</code>, obtienes un resumen por cada grupo. Y recuerda la diferencia clave entre <code>WHERE</code> y <code>HAVING</code>: <code>WHERE</code> filtra <strong>filas individuales antes</strong> de agrupar; <code>HAVING</code> filtra <strong>grupos ya agregados después</strong> de ejecutar <code>GROUP BY</code>.</p>
<div class="code-playground" data-filename="select_agregaciones.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE ventas (id INTEGER PRIMARY KEY, puesto TEXT, monto INTEGER)")
con.executemany("INSERT INTO ventas VALUES (?, ?, ?)", [
    (1, "Cerámica", 12000),
    (2, "Textiles", 8000),
    (3, "Cerámica", 15000),
    (4, "Madera", 4000),
])

resumen = con.execute("""
    SELECT puesto, COUNT(*) AS ops, SUM(monto) AS total
    FROM ventas
    GROUP BY puesto
    HAVING SUM(monto) >= 8000
    ORDER BY total DESC, puesto ASC
""").fetchall()
print("Puestos >= 8000:", resumen)
con.close()</textarea>
</div>
<p>Otra ventaja enorme de trabajar con <code>SELECT</code> declarativo es que puedes combinar múltiples filtros y cálculos en una sola lectura atómica sin preocuparte por el orden interno en que SQLite guarda las páginas en disco. Mientras recuerdes proyectar únicamente las columnas necesarias, proteger tus agregaciones con <code>COALESCE</code> cuando el resultado pueda estar vacío y cerrar la consulta con un <code>ORDER BY</code> determinista, tus reportes serán rápidos, claros y reproducibles tanto en el navegador como en cualquier servidor local.</p>
<p>Cuando necesites buscar subcadenas parciales de texto, recuerda también que el operador <code>LIKE</code> en SQLite es insensible a mayúsculas para caracteres ASCII (<code>%cafe%</code>), mientras que para búsquedas insensibles a tildes en español conviene guardar o normalizar una columna auxiliar en forma <code>NFC</code> sin marcas combinantes tal como aprendiste en el Módulo 17.</p>
<p>Finalmente, si una consulta usa alias claros en cada cálculo agregado y proyecta únicamente los campos necesarios para la vista, el consumo de memoria se mantiene bajo incluso al consultar catálogos de miles de ítems en ferias regionales.</p>
<h2>3. Trampas reales al consultar en SQLite</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — <code>SUM()</code> sobre tabla vacía o filtro sin coincidencias devuelve <code>None</code>:</strong> en Python 3.12 / SQLite, <code>SELECT SUM(monto) FROM ventas WHERE monto > 999999</code> devuelve <code>(None,)</code> (no <code>(0,)</code>!). Usar <code>COALESCE(SUM(monto), 0)</code> garantiza recibir siempre un entero <code>0</code> y evita <code>TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Comparar <code>NULL</code> con <code>=</code> o filtrar agregados en <code>WHERE</code>:</strong> escribir <code>WHERE SUM(monto) > 100</code> lanza <code>sqlite3.OperationalError: misuse of aggregate: SUM()</code>, y escribir <code>WHERE nota = NULL</code> nunca coincide con nada (usa siempre <code>IS NULL</code> o <code>IS NOT NULL</code>).
</div>
<div class="code-playground" data-filename="select_trampas_reales.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE pagos (id INTEGER PRIMARY KEY, monto INTEGER, nota TEXT)")
con.execute("INSERT INTO pagos VALUES (1, 5000, NULL)")

print("SUM sin COALESCE en vacio:", con.execute("SELECT SUM(monto) FROM pagos WHERE monto > 9999").fetchone())
print("SUM con COALESCE:         ", con.execute("SELECT COALESCE(SUM(monto), 0) FROM pagos WHERE monto > 9999").fetchone())
print("Filtro correcto IS NULL:  ", con.execute("SELECT id FROM pagos WHERE nota IS NULL ORDER BY id").fetchall())

try:
    con.execute("SELECT id FROM pagos WHERE SUM(monto) > 100")
except sqlite3.OperationalError as err:
    print("Error real agregado en WHERE:", type(err).__name__, "->", err)
con.close()</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> En Mini Banco v7 calcularemos el total abonado, el total cargado y las últimas <em>k</em> transacciones de cualquier cuenta directamente con <code>SUM</code>, <code>WHERE</code> y <code>ORDER BY id DESC LIMIT ?</code> en SQL, sin cargar todo el historial a memoria.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué devuelve <code>SELECT COALESCE(SUM(monto), 0) FROM movimientos WHERE cuenta = 'NO-EXISTE'</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! COALESCE sustituye NULL/None por 0."><input type="radio" name="mdbl2q1" value="a" /> <code>(0,)</code>, evitando recibir <code>None</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso ocurriría sin COALESCE."><input type="radio" name="mdbl2q1" value="b" /> <code>(None,)</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: SUM sobre conjunto vacío nunca divide."><input type="radio" name="mdbl2q1" value="c" /> Lanza <code>ZeroDivisionError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M16: si ya creaste un índice o clave primaria en SQLite y buscas por esa clave con <code>WHERE id = ?</code>, ¿con qué algoritmo interno evita SQLite escanear toda la tabla?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Aplica directamente la ventaja de búsqueda ordenada que viste en M16."><input type="radio" name="mdbl2q2" value="a" /> Búsqueda en árbol (B-Tree) en tiempo logarítmico O(log n) en vez de escaneo lineal O(n).</label>
  <label class="quiz-option" data-feedback="Incorrecto: los índices mantienen la estructura ordenada continuamente."><input type="radio" name="mdbl2q2" value="b" /> Ordenamiento burbuja en cada consulta.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los B-Trees tienen altura logarítmica muy pequeña."><input type="radio" name="mdbl2q2" value="c" /> Recursión infinita.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Cuál es la diferencia entre <code>WHERE</code> y <code>HAVING</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Usar funciones agregadas dentro de WHERE lanza OperationalError."><input type="radio" name="mdbl2q3" value="a" /> <code>WHERE</code> filtra filas antes de agrupar; <code>HAVING</code> filtra grupos después de <code>GROUP BY</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: cumplen etapas distintas de la consulta."><input type="radio" name="mdbl2q3" value="b" /> Son sinónimos intercambiables.</label>
  <label class="quiz-option" data-feedback="Incorrecto: HAVING acompaña precisamente a GROUP BY."><input type="radio" name="mdbl2q3" value="c" /> <code>HAVING</code> solo funciona sin <code>GROUP BY</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Selecciona columnas explícitas en vez de <code>SELECT *</code>. (2) Deja que <code>WHERE</code> y <code>ORDER BY ... LIMIT</code> filtren y ordenen dentro de SQLite. (3) Usa siempre un desempate determinista en <code>ORDER BY</code>. (4) Protege <code>SUM()</code> sobre conjuntos vacíos con <code>COALESCE(SUM(...), 0)</code> y compara nulos con <code>IS NULL</code>. (5) Usa <code>WHERE</code> para filas individuales y <code>HAVING</code> para grupos agregados.<br>
  <strong>Qué sigue:</strong> en la Lección 3 aprenderás a insertar, actualizar y borrar filas de forma segura bloqueando la inyección SQL con parámetros <code>?</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-2-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-2-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-2-3"></div>
`
  },
  {
    id: "mdb-leccion-3",
    title: "Lección 3. INSERT, UPDATE, DELETE, parámetros e inyección SQL",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. INSERT, UPDATE, DELETE, parámetros e inyección SQL</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdb-leccion-2">SELECT y agregaciones (MDB-L2)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Insertar lotes con <code>executemany</code> y modificar o borrar filas específicas mediante <code>UPDATE</code> y <code>DELETE</code> con <code>WHERE</code>.</li>
      <li>Demostrar el peligro real de la inyección SQL al armar consultas con <span lang="en">f-strings</span> y erradicarla con marcadores <code>?</code>.</li>
      <li>Manejar errores reales de enlace de parámetros (<code>ProgrammingError</code>) y confirmar cambios con <code>commit()</code>.</li>
    </ul>
  </div>
</section>
<p>Uno de los fallos de seguridad más costosos de la historia informática —la <strong>inyección SQL</strong>— nace de una línea de código aparentemente inocente: construir una consulta pegando texto del usuario con un <span lang="en">f-string</span> (<code>f"SELECT * FROM usuarios WHERE rut = '{rut}'"</code>). Si un atacante escribe <code>"' OR '1'='1"</code>, altera la lógica completa de tu consulta y puede leer o borrar toda la base de datos. En esta lección aprenderás a escribir sentencias de modificación seguras desde el primer día.</p>
<p>Dominar la parametrización de consultas y el uso controlado de <code>executemany()</code>, <code>UPDATE</code> y <code>DELETE</code> con <code>WHERE</code> específico marca la frontera entre un script frágil y un sistema seguro apto para producción.</p>
<p>Antes de ejecutar cualquier sentencia que modifique filas existentes, tómate el hábito de comprobar la condición <code>WHERE</code> primero con un <code>SELECT</code> equivalente para confirmar qué registros exactos serán modificados o eliminados.</p>
<p>Separar estrictamente la plantilla SQL compilada de los datos proporcionados por el usuario protege tanto la confidencialidad como la integridad de cada tabla, incluso cuando los textos incluyen comillas simples, guiones o palabras reservadas del lenguaje SQL como <code>SELECT</code>, <code>DROP</code> o <code>UNION</code> enviadas desde formularios reales, cajas vecinas o archivos externos sin validación previa de formato ni longitud.</p>
<h2>1. Demostración real: consulta vulnerable con <span lang="en">f-string</span> vs parámetros <code>?</code></h2>
<p>Cuando pasas valores mediante una tupla al segundo argumento de <code>con.execute(sql, (val1, val2))</code>, SQLite compila primero la estructura de la sentencia SQL y luego enlaza cada marcador <code>?</code> como un dato literal aislado. Es físicamente imposible que el contenido del parámetro se interprete como instrucción SQL, sin importar cuántas comillas o palabras clave contenga.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si consultas <code>f"SELECT codigo FROM cuentas WHERE codigo = '{entrada}'"</code> pasando <code>entrada = "X' OR '1'='1"</code>, ¿cuántas filas devuelve frente a la consulta parametrizada con <code>?</code>?</p>
</details>
<div class="code-playground" data-filename="inyeccion_sql_demo.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE cuentas (codigo TEXT PRIMARY KEY, titular TEXT, saldo INTEGER)")
con.executemany("INSERT INTO cuentas VALUES (?, ?, ?)", [
    ("CL-01", "Ana", 50000),
    ("CL-02", "Luis", 80000),
])

entrada_maliciosa = "CL-99' OR '1'='1"

# 1. VULNERABLE (f-string): expone TODAS las cuentas
sql_vulnerable = f"SELECT codigo, saldo FROM cuentas WHERE codigo = '{entrada_maliciosa}' ORDER BY codigo"
print("Vulnerable (f-string):", con.execute(sql_vulnerable).fetchall())

# 2. SEGURA (parametros ?): trata la entrada como texto literal y devuelve []
sql_segura = "SELECT codigo, saldo FROM cuentas WHERE codigo = ? ORDER BY codigo"
print("Segura (parametro ?):", con.execute(sql_segura, (entrada_maliciosa,)).fetchall())
con.close()</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Tupla de un solo elemento sin coma final o número incorrecto de parámetros:</strong> en Python, <code>("CL-01")</code> es un <code>str</code>, NO una tupla; la tupla de un elemento se escribe <code>("CL-01",)</code>. Si pasas un argumento incorrecto, Python 3.12 lanza <code>sqlite3.ProgrammingError: Incorrect number of bindings supplied. The current statement uses 1, and there are 5 supplied.</code>
</div>
<p>La inyección SQL no es un problema exclusivo de grandes sitios web: ocurre en cualquier script interno, bot o herramienta de escritorio que construya sentencias SQL concatenando cadenas de entrada. Bastan unas comillas simples y un operador <code>OR</code> o un punto y coma en un campo de búsqueda para transformar una consulta de lectura inocente en una fuga masiva de registros o en una modificación no autorizada.</p>
<p>La regla de oro en Python es absoluta y no admite excepciones: <strong>todo valor variable</strong> (cadenas, números, fechas, filtros <code>LIKE</code>) debe viajar como parámetro <code>?</code> en el segundo argumento de <code>execute()</code> o <code>executemany()</code>, jamás dentro de un <span lang="en">f-string</span> ni unido con <code>+</code>. Incluso si primero construyes el patrón de búsqueda <code>f"%{termino}%"</code> en una variable de Python, esa variable completa se pasa después mediante <code>WHERE nombre LIKE ?</code> como un único parámetro seguro.</p>
<p>Si alguna vez necesitas parametrizar el nombre de una tabla o columna (algo que SQLite no permite poner en un <code>?</code>), nunca lo tomes directamente del usuario: valídalo contra una lista blanca cerrada en Python (<code>if col not in ("nombre", "precio"): raise ValueError(...)</code>) antes de interpolarlo.</p>
<h2>2. <code>executemany</code>, <code>UPDATE</code> y <code>DELETE</code> con <code>WHERE</code> obligatorio</h2>
<p>Para insertar decenas o miles de filas de una vez, <code>con.executemany(sql, lista_de_tuplas)</code> reutiliza la misma sentencia compilada y resulta mucho más limpio y rápido que llamar <code>execute</code> en un bucle. Al usar <code>UPDATE</code> o <code>DELETE</code>, incluye <strong>siempre</strong> una cláusula <code>WHERE</code> específica (idealmente por clave primaria); omitir el <code>WHERE</code> actualiza o borra todas las filas de la tabla sin pedir confirmación. Además, revisa <code>cur.rowcount</code> para saber cuántas filas fueron realmente afectadas.</p>
<div class="code-playground" data-filename="crud_executemany_update_delete.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, activo INTEGER NOT NULL)")
con.executemany(
    "INSERT INTO socios (id, nombre, activo) VALUES (?, ?, ?)",
    [(1, "María", 1), (2, "Pedro", 1), (3, "Sofía", 0)],
)

cur_upd = con.execute("UPDATE socios SET activo = ? WHERE id = ?", (1, 3))
cur_del = con.execute("DELETE FROM socios WHERE id = ?", (2,))
con.commit()

print("Filas actualizadas:", cur_upd.rowcount, "| Filas borradas:", cur_del.rowcount)
print("Estado final:", con.execute("SELECT id, nombre, activo FROM socios ORDER BY id").fetchall())
con.close()</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Olvidar <code>con.commit()</code> al modificar datos:</strong> si abres una conexión con <code>con = sqlite3.connect("archivo.db")</code> sin usar <code>with con:</code> ni llamar a <code>con.commit()</code> antes de cerrar, SQLite revierte silenciosamente todos tus <code>INSERT</code>, <code>UPDATE</code> y <code>DELETE</code> pendientes al cerrar la conexión.
</div>
<p>Observa también el error real de enlace cuando faltan parámetros en una consulta parametrizada:</p>
<div class="code-playground" data-filename="error_programming_bindings.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE items (codigo TEXT PRIMARY KEY, precio INTEGER)")
try:
    # Error clasico: falta la coma en ("A1",) -> pasa 2 caracteres ('A', '1') para 1 '?'
    con.execute("INSERT INTO items VALUES (?, ?)", ("A1",))
except sqlite3.ProgrammingError as err:
    print("Error real de bindings:", type(err).__name__, "->", err)
con.close()</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> Todas las inserciones y actualizaciones de saldo de la cooperativa usan parámetros <code>?</code> y <code>executemany()</code> dentro de transacciones explícitas; además, verificar <code>cur.rowcount</code> tras cada <code>UPDATE</code> o <code>DELETE</code> permite saber al instante si el registro existía antes de confirmar con <code>commit()</code>. Por último, recuerda distinguir cuándo usar <code>execute()</code> frente a <code>executemany()</code>: para un solo socio basta <code>execute()</code>, mientras que para lotes de cientos de filas <code>executemany()</code> dentro de una única transacción evita abrir escrituras repetidas.<br><strong>Detalle operativo:</strong>  Todas las operaciones de escritura en Mini Banco v7 (<code>registrar_cuenta</code>, abonos y cargos) usarán exclusivamente marcadores <code>?</code> y confirmarán con <code>commit()</code>, bloqueando cualquier intento de inyección SQL a través de glosas o identificadores de cuenta.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué las consultas parametrizadas con <code>?</code> previenen la inyección SQL?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Ninguna comilla o comando dentro del parámetro puede alterar la estructura de la consulta."><input type="radio" name="mdbl3q1" value="a" /> Porque SQLite separa el código SQL compilado de los valores literales enlazados.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el texto con comillas se guarda tal cual como dato literal."><input type="radio" name="mdbl3q1" value="b" /> Porque borran automáticamente todas las comillas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: aceptan cadenas, enteros, reales, bytes y None."><input type="radio" name="mdbl3q1" value="c" /> Porque solo aceptan números enteros.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: si un usuario ingresa una glosa como <code>'Depo\\u0301sito'</code> antes de insertarla con <code>?</code>, ¿qué conviene aplicar en Python para mantener consistencia en búsquedas futuras?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evitas almacenar dos representaciones binarias distintas para la misma palabra."><input type="radio" name="mdbl3q2" value="a" /> Normalizar a <code>NFC</code> con <code>unicodedata.normalize('NFC', texto)</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso abriría una vulnerabilidad de inyección SQL."><input type="radio" name="mdbl3q2" value="b" /> Usar un <span lang="en">f-string</span> dentro de <code>execute()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: SQLite trabaja nativamente en UTF-8."><input type="radio" name="mdbl3q2" value="c" /> Convertir toda la tabla a Latin-1.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué ocurre si ejecutas <code>con.execute('SELECT * FROM usuarios WHERE id = ?', ('U-1'))</code> olvidando la coma en <code>('U-1',)</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Una tupla de 1 elemento en Python siempre requiere coma final: ('U-1',)."><input type="radio" name="mdbl3q3" value="a" /> Python pasa la cadena <code>'U-1'</code> de 3 caracteres y SQLite lanza <code>ProgrammingError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: falla por cantidad incorrecta de parámetros."><input type="radio" name="mdbl3q3" value="b" /> Funciona exactamente igual.</label>
  <label class="quiz-option" data-feedback="Incorrecto: lanza ProgrammingError antes de ejecutar."><input type="radio" name="mdbl3q3" value="c" /> Borra la tabla.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Jamás construyas consultas SQL concatenando entradas con <span lang="en">f-strings</span> o <code>+</code>. (2) Usa siempre marcadores <code>?</code> y recuerda la coma en tuplas de un elemento <code>(x,)</code>. (3) Utiliza <code>executemany()</code> para inserciones en lote. (4) Incluye siempre <code>WHERE</code> en <code>UPDATE</code> y <code>DELETE</code> y confirma con <code>commit()</code>. (5) Desajustar los <code>?</code> lanza <code>sqlite3.ProgrammingError</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 4 conectarás tablas mediante claves foráneas (<code>FOREIGN KEY</code>), restricciones y <code>JOIN</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-3-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-3-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-3-3"></div>
`
  },
  {
    id: "mdb-leccion-4",
    title: "Lección 4. Claves, restricciones y JOIN",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Claves, restricciones y JOIN</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdb-leccion-3">Parámetros e inyección SQL (MDB-L3)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Declarar reglas de negocio directamente en el esquema mediante <code>UNIQUE</code>, <code>NOT NULL</code>, <code>CHECK</code> y <code>FOREIGN KEY</code>.</li>
      <li>Activar <code>PRAGMA foreign_keys = ON</code> en cada conexión SQLite para impedir registros huérfanos.</li>
      <li>Combinar información de múltiples tablas con <code>INNER JOIN</code> y <code>LEFT JOIN</code> de forma determinista.</li>
    </ul>
  </div>
</section>
<p>Si guardas el nombre y correo del socio repetidos dentro de cada una de sus cien boletas, cuando el socio cambie de correo tendrás que actualizar cien filas distintas (y si falla a la mitad, la base queda inconsistente). El diseño relacional divide los datos en tablas sin duplicación —por ejemplo, <code>socios</code> por un lado y <code>pedidos</code> por otro— conectadas por una <strong>clave foránea (<code>FOREIGN KEY</code>)</strong> y combinadas al consultar mediante <code>JOIN</code>.</p>
<p>Un esquema bien diseñado convierte las reglas del negocio —saldos no negativos, identificadores únicos, referencias válidas entre socios y pedidos— en invariantes automáticas del motor relacional, evitando que cualquier error futuro en Python corrompa tus tablas.</p>
<p>En esta lección combinarás restricciones declarativas con consultas <code>INNER JOIN</code> y <code>LEFT JOIN</code> para cruzar entidades normalizadas sin duplicar datos ni perder registros sin movimientos.</p>
<p>En aplicaciones reales de cooperativas, inventarios o registros académicos, confiar únicamente en validaciones dentro de Python deja expuesta la base de datos si otro script o tarea batch escribe directamente en el archivo; declarar restricciones en SQL convierte al propio motor en tu última línea de defensa.</p>
<p>Asimismo, comprender cómo se comportan <code>INNER JOIN</code> y <code>LEFT JOIN</code> frente a filas sin correspondencia evita perder registros válidos o contar ocurrencias fantasma en tus reportes resumidos al agrupar pedidos, aportes de socios o categorías de productos sin ventas registradas durante el período consultado en la cooperativa.</p>
<h2>1. Restricciones (<code>UNIQUE</code>, <code>CHECK</code>, <code>FOREIGN KEY</code>) y <code>PRAGMA</code></h2>
<p>Las restricciones permiten que la propia base de datos rechace datos inválidos sin importar qué función o script intente escribirlos: <code>NOT NULL</code> prohíbe nulos, <code>UNIQUE</code> impide duplicados (como dos cuentas con el mismo RUT), <code>CHECK (saldo &gt;= 0)</code> garantiza invariantes numéricas y <code>REFERENCES tabla(col)</code> exige que el padre exista.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — En SQLite las claves foráneas vienen DESACTIVADAS por defecto:</strong> si no ejecutas <code>con.execute("PRAGMA foreign_keys = ON")</code> al abrir cada conexión, SQLite acepta insertar un pedido apuntando a un <code>socio_id = 999</code> inexistente sin lanzar ningún error. Activa siempre ese <code>PRAGMA</code> al conectarte.
</div>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Con <code>PRAGMA foreign_keys = ON</code> activo y <code>CHECK (monto &gt; 0)</code> en la tabla <code>pedidos</code>, ¿qué excepción lanza SQLite si insertas un pedido con <code>monto = 0</code> o con un <code>socio_id</code> inexistente?</p>
</details>
<div class="code-playground" data-filename="restricciones_fk_check.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.execute("CREATE TABLE socios (id INTEGER PRIMARY KEY, rut TEXT UNIQUE NOT NULL)")
con.execute("""
    CREATE TABLE pedidos (
        id INTEGER PRIMARY KEY,
        socio_id INTEGER NOT NULL REFERENCES socios(id),
        monto INTEGER NOT NULL CHECK (monto > 0)
    )
""")
con.execute("INSERT INTO socios VALUES (1, '11.111.111-1')")

for etiqueta, sql, params in [
    ("FK inexistente", "INSERT INTO pedidos VALUES (1, 99, 5000)", ()),
    ("CHECK monto=0", "INSERT INTO pedidos VALUES (2, 1, 0)", ()),
    ("RUT duplicado", "INSERT INTO socios VALUES (2, '11.111.111-1')", ()),
]:
    try:
        con.execute(sql, params)
    except sqlite3.IntegrityError as err:
        print(f"{etiqueta:14s} -> {type(err).__name__}: {err}")
con.close()</textarea>
</div>
<p>Diseñar bien un esquema relacional consiste en decidir qué datos pertenecen a la misma entidad y qué datos deben separarse en una tabla relacionada. Cuando un mismo cliente realiza veinte compras en una cooperativa, repetir su nombre completo, teléfono y comuna en cada una de las veinte filas de ventas desperdicia espacio y abre la puerta a inconsistencias cada vez que el cliente actualiza su teléfono: si cambias diecinueve filas y olvidas una, tu base queda contradiciéndose a sí misma.</p>
<p>Al separar <code>clientes</code> y <code>ventas</code>, cada venta guarda únicamente el identificador <code>cliente_id</code> apuntando a la clave primaria de <code>clientes</code>. Con <code>PRAGMA foreign_keys = ON</code> activo en cada conexión, SQLite impide registrar una venta para un <code>cliente_id</code> inexistente y también bloquea borrar un cliente que todavía tiene ventas asociadas (a menos que configures explícitamente una política como <code>ON DELETE CASCADE</code>). De ese modo, la integridad referencial deja de depender de la memoria de quien programa y pasa a ser garantizada por el propio motor.</p>
<p>Al escribir consultas con <code>JOIN</code>, utiliza alias cortos y claros para cada tabla (como <code>s</code> para <code>socios</code> y <code>p</code> para <code>pedidos</code>) y califica siempre cada columna (<code>s.nombre</code>, <code>p.monto</code>) para evitar errores de ambigüedad cuando ambas tablas tienen una columna llamada <code>id</code>.</p>
<h2>2. Combinar tablas con <code>INNER JOIN</code> y <code>LEFT JOIN</code></h2>
<p>Para reconstruir la vista completa en una consulta, <code>INNER JOIN</code> devuelve únicamente las filas que tienen coincidencia en ambas tablas (por ejemplo, socios que sí han hecho pedidos). En cambio, <code>LEFT JOIN</code> conserva <strong>todas</strong> las filas de la tabla izquierda aunque no tengan filas relacionadas en la derecha (mostrando <code>NULL</code>/<code>None</code> en las columnas derechas, ideal para listar socios con <code>0</code> pedidos usando <code>COUNT(p.id)</code>).</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Usar <code>COUNT(*)</code> en vez de <code>COUNT(p.id)</code> en un <code>LEFT JOIN</code>:</strong> en un <code>LEFT JOIN</code>, un socio sin pedidos igualmente genera una fila con <code>p.id = NULL</code>. <code>COUNT(*)</code> contaría <code>1</code> pedido falso, mientras que <code>COUNT(p.id)</code> ignora los <code>NULL</code> y devuelve correctamente <code>0</code>.
</div>
<div class="code-playground" data-filename="joins_inner_vs_left.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL)")
con.execute("CREATE TABLE pedidos (id INTEGER PRIMARY KEY, socio_id INTEGER NOT NULL, monto INTEGER NOT NULL)")
con.executemany("INSERT INTO socios VALUES (?, ?)", [(1, "Camila"), (2, "Diego"), (3, "Valentina")])
con.executemany("INSERT INTO pedidos VALUES (?, ?, ?)", [(10, 1, 5000), (11, 1, 3000), (12, 2, 4000)])

print("INNER JOIN:")
for fila in con.execute("""
    SELECT s.nombre, p.monto
    FROM socios s
    INNER JOIN pedidos p ON p.socio_id = s.id
    ORDER BY s.nombre, p.id
"""):
    print(" ", fila)

print("LEFT JOIN con COUNT(p.id) y COALESCE:")
for fila in con.execute("""
    SELECT s.nombre, COUNT(p.id) AS num_pedidos, COALESCE(SUM(p.monto), 0) AS total
    FROM socios s
    LEFT JOIN pedidos p ON p.socio_id = s.id
    GROUP BY s.id, s.nombre
    ORDER BY total DESC, s.nombre ASC
"""):
    print(" ", fila)
con.close()</textarea>
</div>
<div class="code-playground" data-filename="join_filtro_orden.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.execute("CREATE TABLE cat (id INTEGER PRIMARY KEY, nombre TEXT UNIQUE NOT NULL)")
con.execute("CREATE TABLE prod (id INTEGER PRIMARY KEY, cat_id INTEGER REFERENCES cat(id), nombre TEXT, precio INTEGER)")
con.executemany("INSERT INTO cat VALUES (?, ?)", [(1, "Café"), (2, "Miel")])
con.executemany("INSERT INTO prod VALUES (?, ?, ?, ?)", [(1, 1, "Grano sur", 6500), (2, 1, "Molido", 5500)])

rows = con.execute("SELECT c.nombre, COUNT(p.id) FROM cat c LEFT JOIN prod p ON p.cat_id = c.id GROUP BY c.id, c.nombre ORDER BY c.id").fetchall()
print("Categorias con conteo:", rows)
con.close()</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> Cuando combines tres o más tablas con <code>JOIN</code>, construye la consulta de forma incremental: primero verifica el cruce entre las dos primeras tablas con <code>ORDER BY</code> explícito, luego agrega el tercer <code>JOIN</code> y finalmente añade las agregaciones (<code>GROUP BY</code>, <code>COUNT</code>, <code>SUM</code>). Este enfoque paso a paso facilita detectar cualquier condición de cruce faltante antes de que multiplique filas por error.  En Mini Banco v7 definiremos las tablas <code>cuentas</code> (<code>CHECK (saldo &gt;= 0)</code>) y <code>transacciones</code> (<code>FOREIGN KEY</code> hacia <code>cuentas</code> y <code>CHECK (monto &gt; 0)</code>) con <code>PRAGMA foreign_keys = ON</code>, de modo que la propia base impida transferencias hacia cuentas inexistentes o saldos negativos.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué debes ejecutar en cada nueva conexión SQLite para que se validen las claves foráneas (<code>FOREIGN KEY</code>)?</p>
  <label class="quiz-option" data-feedback="¡Exacto! En SQLite viene desactivado por defecto por compatibilidad histórica."><input type="radio" name="mdbl4q1" value="a" /> <code>con.execute('PRAGMA foreign_keys = ON')</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sin ese PRAGMA, SQLite ignora las restricciones REFERENCES."><input type="radio" name="mdbl4q1" value="b" /> Nada; SQLite siempre las valida automáticamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: row_factory solo cambia el formato de las filas devueltas."><input type="radio" name="mdbl4q1" value="c" /> <code>con.row_factory = sqlite3.Row</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M13: ¿qué relación guarda una clave foránea en SQL con la composición entre objetos de POO vista en M13?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Conecta entidades distintas sin duplicar atributos."><input type="radio" name="mdbl4q2" value="a" /> Modela una relación «tiene muchos / pertenece a» manteniendo referencias válidas entre entidades separadas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: las claves foráneas modelan relaciones de datos."><input type="radio" name="mdbl4q2" value="b" /> Reemplaza el uso de funciones.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no tiene relación con tipos de colección."><input type="radio" name="mdbl4q2" value="c" /> Convierte listas en tuplas.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. En un <code>LEFT JOIN</code> de <code>socios</code> con <code>pedidos</code>, ¿por qué debes usar <code>COUNT(p.id)</code> en vez de <code>COUNT(*)</code> para contar los pedidos de cada socio?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Es una diferencia crítica al reportar elementos con cero ocurrencias."><input type="radio" name="mdbl4q3" value="a" /> Porque <code>COUNT(*)</code> cuenta la fila vacía de un socio sin pedidos como 1, mientras <code>COUNT(p.id)</code> ignora <code>NULL</code> y da 0.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sí funciona, pero cuenta filas con NULL."><input type="radio" name="mdbl4q3" value="b" /> Porque <code>COUNT(*)</code> no funciona con <code>GROUP BY</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: COUNT solo cuenta valores no nulos."><input type="radio" name="mdbl4q3" value="c" /> Porque <code>COUNT(p.id)</code> suma los montos.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) <code>UNIQUE</code>, <code>NOT NULL</code> y <code>CHECK</code> protegen la integridad de los datos en el propio motor. (2) Activa siempre <code>PRAGMA foreign_keys = ON</code> al abrir una conexión SQLite. (3) <code>INNER JOIN</code> devuelve solo coincidencias en ambas tablas; <code>LEFT JOIN</code> conserva toda la tabla izquierda. (4) Usa <code>COUNT(col_derecha)</code> y <code>COALESCE(SUM(...), 0)</code> al resumir <code>LEFT JOIN</code>. (5) Toda violación de restricción lanza <code>sqlite3.IntegrityError</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 5 dominarás transacciones atómicas ("todo o nada"), índices con <code>EXPLAIN QUERY PLAN</code> y el proyecto integrador.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-4-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-4-2"></div>
`
  },
  {
    id: "mdb-leccion-5",
    title: "Lección 5. Transacciones, índices y proyecto integrador",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Transacciones, índices y proyecto integrador</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 40 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdb-leccion-4">Claves y JOIN (MDB-L4)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Ejecutar operaciones compuestas dentro de transacciones atómicas (<code>with con:</code> / <code>commit</code> / <code>rollback</code>) bajo la regla «todo o nada».</li>
      <li>Crear índices con <code>CREATE INDEX</code> y verificar su uso real mediante <code>EXPLAIN QUERY PLAN</code>.</li>
      <li>Construir un proyecto integrador relacional completo sobre inventario y ventas de una feria.</li>
    </ul>
  </div>
</section>
<p>Imagina que transfieres $10.000 desde la cuenta A a la cuenta B: restas $10.000 en A, y justo antes de sumarlos en B se corta la energía o falla una restricción <code>CHECK</code>. Si ambos cambios no forman una sola unidad indivisible, desaparecieron $10.000 del sistema. Una <strong>transacción</strong> resuelve esto garantizando el principio <strong>«todo o nada»</strong> (atomicidad): o se aplican todas las sentencias juntas con <code>commit</code>, o se deshacen todas con <code>rollback</code>.</p>
<p>Cerrar esta ruta conectando atomicidad transaccional e índices verificados con <code>EXPLAIN QUERY PLAN</code> te permite construir sistemas de inventario y pagos donde ni una caída inesperada ni el crecimiento de los datos comprometen la integridad.</p>
<p>Mantener las transacciones cortas y enfocadas en las operaciones indivisibles reduce bloqueos en disco y garantiza consistencia contable permanente.</p>
<h2>1. Transacciones atómicas: «todo o nada»</h2>
<p>En Python <code>sqlite3</code>, el administrador de contexto <code>with con:</code> envuelve automáticamente tus operaciones en una transacción: si el bloque termina sin excepciones, ejecuta <code>con.commit()</code>; si ocurre cualquier excepción dentro del bloque <code>with</code>, ejecuta automáticamente <code>con.rollback()</code> y propaga el error, dejando la base exactamente igual que antes de empezar.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si dentro de <code>with con:</code> descuentas 3.000 de la cuenta A y luego intentas descontar 99.000 de la cuenta B (que solo tiene 5.000 y viola <code>CHECK (saldo &gt;= 0)</code>), ¿en cuánto queda el saldo de la cuenta A?</p>
</details>
<div class="code-playground" data-filename="transaccion_rollback_atomico.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE cuentas (id TEXT PRIMARY KEY, saldo INTEGER NOT NULL CHECK (saldo >= 0))")
con.executemany("INSERT INTO cuentas VALUES (?, ?)", [("A", 10000), ("B", 5000)])
con.commit()

try:
    with con:
        con.execute("UPDATE cuentas SET saldo = saldo - 3000 WHERE id = 'A'")
        con.execute("UPDATE cuentas SET saldo = saldo - 99000 WHERE id = 'B'")
except sqlite3.IntegrityError as err:
    print("Fallo capturado y revertido:", err)

print("Saldos intactos tras rollback:", con.execute("SELECT id, saldo FROM cuentas ORDER BY id").fetchall())
con.close()</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Hacer <code>commit()</code> intermedio dentro de una operación compuesta:</strong> si ejecutas <code>con.commit()</code> justo después de descontar de A y antes de acreditar en B, ya confirmaste el descuento y un fallo posterior no podrá revertirlo.
</div>
<p>En sistemas financieros y de inventario, una operación de negocio casi nunca consiste en una sola escritura aislada. Vender un producto implica descontar el stock y registrar la venta; transferir dinero implica restar en origen, sumar en destino y dejar un asiento en la bitácora; cerrar un pedido implica marcar la orden como pagada y reservar el despacho. Si cualquiera de esos pasos falla —por saldo insuficiente, clave foránea inválida o corte de luz— y los pasos previos ya quedaron grabados, la base de datos queda en un estado roto que cuesta horas reparar manualmente.</p>
<p>Las transacciones SQLite resuelven este problema de raíz cumpliendo el principio de <strong>atomicidad</strong>: todas las sentencias dentro de una transacción se confirman juntas con <code>commit()</code> o se revierten juntas con <code>rollback()</code>. En Python, el patrón idiomático <code>with con:</code> inicia y cierra la transacción automáticamente sin riesgo de olvidar un <code>rollback()</code> dentro de un bloque <code>except</code>.</p>
<h2>2. Índices y diagnóstico con <code>EXPLAIN QUERY PLAN</code></h2>
<p>Por defecto, filtrar por una columna sin índice obliga a SQLite a hacer un <code>SCAN</code> completo fila por fila (O(n)). Al crear un índice con <code>CREATE INDEX idx_nombre ON tabla(columna)</code>, SQLite mantiene una estructura ordenada aparte y cambia el plan de ejecución a <code>SEARCH ... USING INDEX</code> (O(log n)). Puedes comprobarlo de forma 100 % determinista (sin medir segundos) usando <code>EXPLAIN QUERY PLAN</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Crear índices en todas las columnas sin criterio:</strong> cada índice acelera las lecturas <code>SELECT ... WHERE</code> sobre esa columna, pero ocupa memoria adicional y obliga a actualizar el índice en cada <code>INSERT</code>, <code>UPDATE</code> o <code>DELETE</code>. Crea índices solo en columnas frecuentes de búsqueda o claves foráneas.
</div>
<div class="code-playground" data-filename="indices_explain_plan.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE movimientos (id INTEGER PRIMARY KEY, cuenta TEXT NOT NULL, monto INTEGER NOT NULL)")
con.executemany("INSERT INTO movimientos (cuenta, monto) VALUES (?, ?)", [(f"CL-{i%5}", i * 100) for i in range(1, 51)])

plan_sin = [tuple(r) for r in con.execute("EXPLAIN QUERY PLAN SELECT id, monto FROM movimientos WHERE cuenta = 'CL-2'")]
con.execute("CREATE INDEX idx_mov_cuenta ON movimientos(cuenta)")
plan_con = [tuple(r) for r in con.execute("EXPLAIN QUERY PLAN SELECT id, monto FROM movimientos WHERE cuenta = 'CL-2'")]

print("Sin indice:", plan_sin)
print("Con indice:", plan_con)
con.close()</textarea>
</div>
<p>Aprender a leer la salida de <code>EXPLAIN QUERY PLAN</code> es una habilidad práctica de enorme valor porque te permite comprobar en un instante si tu consulta está recorriendo toda la tabla fila por fila (<code>SCAN</code>) o si está aprovechando un índice (<code>SEARCH ... USING INDEX</code>) sin necesidad de cronometrar tiempos ni llenar la base con millones de registros de prueba. Esta verificación determinista encaja directamente con la disciplina de pruebas y complejidad algorítmica que practicaste en los módulos anteriores.</p>
<h2>3. Proyecto integrador de la ruta: registro de ventas con stock atómico</h2>
<p>En este proyecto aplicas todo el ciclo relacional: esquema con restricciones <code>CHECK</code> y <code>FOREIGN KEY</code>, índice sobre el producto vendido, actualización atómica de stock y registro de la venta dentro de una sola transacción.</p>
<div class="code-playground" data-filename="proyecto_feria_atomico.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

def crear_bd():
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    con.execute("CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT UNIQUE NOT NULL, stock INTEGER NOT NULL CHECK (stock >= 0))")
    con.execute("CREATE TABLE ventas (id INTEGER PRIMARY KEY AUTOINCREMENT, prod_id INTEGER NOT NULL REFERENCES productos(id), cant INTEGER NOT NULL CHECK (cant > 0))")
    con.execute("CREATE INDEX idx_ventas_prod ON ventas(prod_id)")
    con.execute("INSERT INTO productos VALUES (1, 'Miel ulmo', 5)")
    con.commit()
    return con

def vender(con, prod_id, cant):
    with con:
        cur = con.execute("UPDATE productos SET stock = stock - ? WHERE id = ?", (cant, prod_id))
        if cur.rowcount == 0:
            raise KeyError("Producto inexistente")
        con.execute("INSERT INTO ventas (prod_id, cant) VALUES (?, ?)", (prod_id, cant))

bd = crear_bd()
vender(bd, 1, 2)
try:
    vender(bd, 1, 10)  # excede stock -> revierte todo
except sqlite3.IntegrityError:
    print("Venta rechazada por falta de stock; stock intacto.")
print("Stock:", bd.execute("SELECT stock FROM productos WHERE id = 1").fetchone()[0], "| Ventas:", bd.execute("SELECT COUNT(*) FROM ventas").fetchone()[0])
bd.close()</textarea>
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> Con estos tres pilares —esquema con restricciones, índices verificados mediante <code>EXPLAIN QUERY PLAN</code> y transacciones atómicas— tienes todo lo necesario para construir aplicaciones de datos confiables en Python usando únicamente la biblioteca estándar.  Acabas de implementar exactamente el corazón de Mini Banco v7: una transferencia atómica donde descontar en origen, acreditar en destino y guardar la transacción ocurren dentro de <code>with con:</code> o se revierten por completo.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué hace <code>with con:</code> en <code>sqlite3</code> cuando ocurre una excepción en la segunda sentencia del bloque?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Garantiza atomicidad «todo o nada»."><input type="radio" name="mdbl5q1" value="a" /> Ejecuta <code>rollback()</code> automáticamente deshaciendo también la primera sentencia.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso rompería la atomicidad de la transacción."><input type="radio" name="mdbl5q1" value="b" /> Guarda la primera sentencia y solo ignora la segunda.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo revierte la transacción pendiente."><input type="radio" name="mdbl5q1" value="c" /> Borra toda la base de datos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M16: ¿qué diferencia en <code>EXPLAIN QUERY PLAN</code> confirma que SQLite dejó de hacer un escaneo lineal O(n)?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Demuestra de forma determinista el acceso indexado O(log n)."><input type="radio" name="mdbl5q2" value="a" /> El plan cambia de <code>SCAN tabla</code> a <code>SEARCH tabla USING INDEX ...</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: EXPLAIN QUERY PLAN muestra SCAN o SEARCH ... USING INDEX."><input type="radio" name="mdbl5q2" value="b" /> El plan imprime <code>O(1)</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: siempre describe los pasos del planificador."><input type="radio" name="mdbl5q2" value="c" /> Devuelve una lista vacía.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si ya llamaste <code>con.commit()</code> después de restar dinero en A y luego falla la suma en B, ¿puede <code>rollback()</code> deshacer la resta en A?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Nunca hagas commits intermedios dentro de una operación atómica."><input type="radio" name="mdbl5q3" value="a" /> No; una vez confirmado con <code>commit()</code>, el cambio ya quedó consolidado.</label>
  <label class="quiz-option" data-feedback="Incorrecto: rollback() solo revierte la transacción abierta actual."><input type="radio" name="mdbl5q3" value="b" /> Sí, siempre que la conexión siga abierta.</label>
  <label class="quiz-option" data-feedback="Incorrecto: las claves foráneas no reemplazan los límites de una transacción."><input type="radio" name="mdbl5q3" value="c" /> Sí, si activas <code>PRAGMA foreign_keys = ON</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa transacciones (<code>with con:</code>) para agrupar operaciones indivisibles bajo la regla «todo o nada». (2) No hagas <code>commit()</code> intermedios dentro de una operación compuesta. (3) Crea índices con <code>CREATE INDEX</code> en columnas muy consultadas o claves foráneas. (4) Verifica planes de ejecución deterministamente con <code>EXPLAIN QUERY PLAN</code>. (5) Combina restricciones de esquema con transacciones para garantizar integridad total.<br>
  <strong>Qué sigue:</strong> repasa la referencia rápida en el <strong>Resumen de la Ruta de Bases de Datos</strong> y completa el proyecto final en <strong>Mini Banco v7</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-5-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-5-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-5-3"></div>
`
  },
  {
    id: "mdb-resumen",
    title: "Resumen de la Ruta: Bases de datos",
    isSub: false,
    html: `<h1>Resumen de la Ruta: Bases de Datos (sqlite3)</h1>
<p>En esta ruta opcional aprendiste a modelar datos relacionales con <code>sqlite3</code> de la biblioteca estándar de Python: desde crear tablas con restricciones hasta proteger consultas contra inyección SQL, cruzar tablas con <code>JOIN</code>, acelerar búsquedas con índices y garantizar atomicidad mediante transacciones.</p>
<p>Consulta esta guía rápida siempre que necesites verificar la sintaxis exacta de conexión, restricciones, consultas parametrizadas o transacciones en <code>sqlite3</code>.</p>
<h2>Tabla rápida de comandos y patrones en sqlite3</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Necesidad</th><th scope="col">Construcción SQL / Python</th><th scope="col">Regla clave</th></tr></thead>
  <tbody>
    <tr><td>Conexión efímera o en disco</td><td><code>sqlite3.connect(":memory:")</code> / <code>"datos.db"</code></td><td>En Pyodide <code>:memory:</code> es efímero</td></tr>
    <tr><td>Leer columnas por nombre</td><td><code>con.row_factory = sqlite3.Row</code></td><td>Convierte con <code>dict(fila)</code></td></tr>
    <tr><td>Activar claves foráneas</td><td><code>PRAGMA foreign_keys = ON</code></td><td>Ejecutar en cada nueva conexión</td></tr>
    <tr><td>Evitar inyección SQL</td><td><code>con.execute(sql, (val,))</code></td><td>Nunca usar <span lang="en">f-strings</span>; coma en tupla de 1</td></tr>
    <tr><td>Orden determinista y nulos</td><td><code>ORDER BY col, id</code> / <code>COALESCE(SUM(x), 0)</code></td><td><code>SUM</code> vacío devuelve <code>None</code> sin <code>COALESCE</code></td></tr>
    <tr><td>Transacción «todo o nada»</td><td><code>with con:</code></td><td><code>commit</code> al salir bien; <code>rollback</code> al fallar</td></tr>
    <tr><td>Verificar uso de índice</td><td><code>EXPLAIN QUERY PLAN SELECT ...</code></td><td>Busca <code>SEARCH ... USING INDEX</code></td></tr>
  </tbody>
</table>
<h2>Errores frecuentes y cómo diagnosticarlos rápido</h2>
<p>Cuando algo falle al trabajar con <code>sqlite3</code>, el nombre de la excepción te da de inmediato la pista exacta: <code>OperationalError</code> suele indicar una tabla o columna mal escrita o faltante (<code>no such table</code>) o un uso inválido de agregados en <code>WHERE</code>; <code>IntegrityError</code> revela que intentaste violar una regla del esquema (<code>UNIQUE</code>, <code>NOT NULL</code>, <code>CHECK</code> o <code>FOREIGN KEY</code>); y <code>ProgrammingError</code> aparece cuando la cantidad de marcadores <code>?</code> no coincide con el largo de la tupla de parámetros (muy típico al olvidar la coma en una tupla de un elemento como <code>(codigo,)</code>).</p>
<p>Recuerda también las tres salvaguardas de producción que vimos en esta ruta: activa <code>PRAGMA foreign_keys = ON</code> en cada conexión, protege siempre <code>SUM()</code> con <code>COALESCE(SUM(...), 0)</code> y usa <code>ORDER BY</code> con desempate único para garantizar resultados reproducibles.</p>
<p>Además, nunca olvides que <code>:memory:</code> en Pyodide es ideal para aprender y probar consultas deterministas al instante, pero cualquier proyecto real que deba recordar usuarios, inventarios o movimientos entre ejecuciones necesita abrir una ruta de archivo local en Python 3.12 y proteger todas sus escrituras con <code>with con:</code>. Mantener esa frontera clara entre pruebas efímeras en navegador y almacenamiento persistente en disco evitará sorpresas al desplegar tus proyectos.</p>
<h2>Criterios de diseño antes de pasar a Mini Banco v7</h2>
<p>Antes de escribir el código final de Mini Banco v7, recuerda mantener siempre la lógica de negocio separada de la persistencia: si tu repositorio SQLite expone exactamente los mismos métodos públicos que el repositorio en memoria o JSON (<code>registrar_cuenta</code>, <code>obtener_cuenta</code>, <code>transferir</code>), cualquier módulo que los consuma podrá cambiar de almacenamiento sin modificar sus pruebas ni su interfaz.</p>
<p>Asegúrate también de delegar en el motor relacional las invariantes estructurales (<code>CHECK (saldo &gt;= 0)</code>, <code>CHECK (monto &gt; 0)</code>, <code>FOREIGN KEY</code>), filtrar y ordenar en SQL con desempate determinista y cerrar tus conexiones cuando trabajes en scripts locales de Python 3.12.</p>
`
  },
  {
    id: "mdb-proyecto-minibanco-v7",
    title: "Proyecto: Mini Banco v7 — Persistencia SQLite y repositorio intercambiable",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v7 — Persistencia SQLite y repositorio intercambiable</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 50 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-proyecto-minibanco-v6">Mini Banco v6 (M18)</a> y <a href="#mdb-leccion-5">Transacciones SQLite (MDB-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Diseñar un esquema relacional completo (<code>cuentas</code> y <code>transacciones</code>) con integridad referencial y reglas <code>CHECK</code>.</li>
      <li>Implementar <code>RepositorioSQLite</code> con exactamente los mismos métodos públicos que la versión en memoria/JSON para mantenerlos intercambiables.</li>
      <li>Ejecutar transferencias atómicas «todo o nada» que dejen ambos saldos intactos si fallan a la mitad.</li>
    </ul>
  </div>
</section>
<p>En Mini Banco v1–v6 guardaste las cuentas y movimientos en memoria o en JSON. Eso cumplió su objetivo hasta el Módulo 18, pero al escalar o ante un fallo a mitad de una transferencia entre dos cuentas, mantener archivos JSON sincronizados sin corrupción se vuelve frágil. En esta versión <strong>v7</strong> reemplazarás la capa de almacenamiento por <strong>SQLite</strong> conservando intactos los nombres públicos y las invariantes de negocio para que ambos repositorios (JSON y SQLite) sigan siendo intercambiables.</p>
<p>Este proyecto integrador de cierre demuestra cómo una arquitectura limpia permite evolucionar desde listas y JSON hacia persistencia relacional en SQLite manteniendo intactos los nombres públicos, las validaciones y todas las invariantes de negocio.</p>
<p>Al respetar la misma firma de métodos públicos y devolver diccionarios estándar desde <code>RepositorioSQLite</code>, cualquier módulo de negocio o suite de pruebas puede alternar entre almacenamiento en memoria/JSON y base de datos SQLite sin cambiar una sola línea en la capa superior ni en las pruebas unitarias existentes.</p>
<h2>1. Contrato común intercambiable (JSON / SQLite)</h2>
<p>Partiendo de la interfaz de <code>IndiceCuentas</code> (M16–M18), definimos un contrato común con tres operaciones claras: <code>registrar_cuenta(cuenta_id, titular, saldo_inicial)</code>, <code>obtener_cuenta(cuenta_id)</code> y <code>transferir(origen_id, destino_id, monto, glosa)</code>. Así, tanto una prueba rápida en memoria como <code>RepositorioSQLite(":memory:")</code> o <code>RepositorioSQLite("minibanco.db")</code> responden igual ante los mismos casos.</p>
<ul>
  <li><strong>Etapa 1 (Guiada):</strong> crear el esquema SQLite (<code>cuentas</code> y <code>transacciones</code> con <code>PRAGMA foreign_keys = ON</code>) y las operaciones básicas de registro y consulta por diccionario.</li>
  <li><strong>Etapa 2 (Aplicada):</strong> implementar la interfaz común intercambiable entre un repositorio en memoria/JSON y <code>RepositorioSQLite</code> comprobando que ambos pasan exactamente la misma función cliente.</li>
  <li><strong>Etapa 3 (Reto):</strong> ejecutar transferencias atómicas con <code>with con:</code> y demostrar que, cuando una transferencia falla a la mitad (por saldo insuficiente o cuenta destino inexistente), ambos saldos quedan exactamente intactos.</li>
</ul>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si <code>CL-01</code> tiene $10.000 y <code>CL-02</code> tiene $2.000, e intentas transferir $15.000 de <code>CL-01</code> a <code>CL-02</code> dentro de <code>with con:</code>, ¿cuánto queda en cada cuenta y cuántas filas quedan en <code>transacciones</code>?</p>
</details>
<p>Separar la lógica de negocio de la tecnología de almacenamiento mediante un contrato común (lo que en ingeniería se conoce como el <strong>patrón Repositorio</strong>) es una de las decisiones arquitectónicas más rentables que puedes aplicar. Gracias a esta separación, puedes ejecutar tus pruebas unitarias rápidas en memoria o en JSON durante el desarrollo diario, y conectar exactamente las mismas reglas de negocio a <code>RepositorioSQLite</code> en producción sin duplicar validaciones ni reescribir los casos de uso.</p>
<p>Además, al respaldar ese repositorio con las restricciones nativas de SQLite (<code>PRIMARY KEY</code>, <code>CHECK (saldo &gt;= 0)</code>, <code>CHECK (monto &gt; 0)</code> y <code>FOREIGN KEY</code>), obtienes una doble barrera de seguridad: tanto tu código Python como el motor de base de datos impiden que una transferencia deje dinero negativo o movimientos apuntando a cuentas inexistentes.</p>
<h2>2. Demostración integrada de transferencia atómica</h2>
<div class="code-playground" data-filename="minibanco_v7_demo.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

class RepositorioSQLite:
    def __init__(self, ruta=":memory:"):
        self.con = sqlite3.connect(ruta)
        self.con.row_factory = sqlite3.Row
        self.con.execute("PRAGMA foreign_keys = ON")
        with self.con:
            self.con.execute("""
                CREATE TABLE IF NOT EXISTS cuentas (
                    id TEXT PRIMARY KEY,
                    titular TEXT NOT NULL,
                    saldo INTEGER NOT NULL CHECK (saldo >= 0)
                )
            """)
            self.con.execute("""
                CREATE TABLE IF NOT EXISTS transacciones (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    origen_id TEXT NOT NULL REFERENCES cuentas(id),
                    destino_id TEXT NOT NULL REFERENCES cuentas(id),
                    monto INTEGER NOT NULL CHECK (monto > 0),
                    glosa TEXT NOT NULL
                )
            """)

    def registrar_cuenta(self, cuenta_id, titular, saldo):
        with self.con:
            self.con.execute(
                "INSERT INTO cuentas (id, titular, saldo) VALUES (?, ?, ?)",
                (cuenta_id, titular, saldo),
            )

    def obtener_cuenta(self, cuenta_id):
        fila = self.con.execute(
            "SELECT id, titular, saldo FROM cuentas WHERE id = ?",
            (cuenta_id,),
        ).fetchone()
        if fila is None:
            raise KeyError(cuenta_id)
        return dict(fila)

    def transferir(self, origen_id, destino_id, monto, glosa="Transferencia"):
        if monto <= 0 or origen_id == destino_id:
            raise ValueError("Transferencia invalida")
        with self.con:
            self.obtener_cuenta(origen_id)
            self.obtener_cuenta(destino_id)
            self.con.execute("UPDATE cuentas SET saldo = saldo - ? WHERE id = ?", (monto, origen_id))
            self.con.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", (monto, destino_id))
            self.con.execute(
                "INSERT INTO transacciones (origen_id, destino_id, monto, glosa) VALUES (?, ?, ?, ?)",
                (origen_id, destino_id, monto, glosa),
            )

repo = RepositorioSQLite(":memory:")
repo.registrar_cuenta("CL-01", "Camila", 10000)
repo.registrar_cuenta("CL-02", "Diego", 2000)
repo.transferir("CL-01", "CL-02", 4000, "Cuota")
try:
    repo.transferir("CL-01", "CL-02", 99999, "Sobregiro")
except sqlite3.IntegrityError:
    print("Sobregiro revertido por transaccion SQLite.")

print("CL-01:", repo.obtener_cuenta("CL-01")["saldo"], "| CL-02:", repo.obtener_cuenta("CL-02")["saldo"])
repo.con.close()</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Acreditar en destino antes de validar origen o sin <code>PRAGMA foreign_keys = ON</code>:</strong> si sumas primero a <code>destino_id</code> (que podría no existir) sin claves foráneas activas ni orden transaccional, puedes terminar acreditando dinero fantasma o fallando sin revertir.
</div>
<h2>3. Intercambiabilidad entre repositorio en memoria y SQLite</h2>
<p>Observa cómo una función de negocio <code>ejecutar_lote(repo)</code> no necesita saber si <code>repo</code> guarda datos en diccionarios o en SQLite: basta que ambos implementen el mismo contrato.</p>
<div class="code-playground" data-filename="minibanco_v7_intercambiable.py">
  <textarea class="code-editor" spellcheck="false">class RepositorioMemoria:
    def __init__(self):
        self.cuentas = {}
    def registrar_cuenta(self, cuenta_id, titular, saldo):
        if saldo < 0 or cuenta_id in self.cuentas:
            raise ValueError("Invalida")
        self.cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}
    def obtener_cuenta(self, cuenta_id):
        if cuenta_id not in self.cuentas:
            raise KeyError(cuenta_id)
        return dict(self.cuentas[cuenta_id])
    def transferir(self, origen_id, destino_id, monto, glosa="Transferencia"):
        if monto <= 0 or origen_id == destino_id:
            raise ValueError("Invalida")
        o, d = self.obtener_cuenta(origen_id), self.obtener_cuenta(destino_id)
        if o["saldo"] < monto:
            raise ValueError("Saldo insuficiente")
        self.cuentas[origen_id]["saldo"] -= monto
        self.cuentas[destino_id]["saldo"] += monto

def ejecutar_flujo(repo):
    repo.registrar_cuenta("A", "Ana", 5000)
    repo.registrar_cuenta("B", "Luis", 1000)
    repo.transferir("A", "B", 1500)
    return repo.obtener_cuenta("A")["saldo"], repo.obtener_cuenta("B")["saldo"]

print("Memoria:", ejecutar_flujo(RepositorioMemoria()))</textarea>
</div>
<div class="code-playground" data-filename="minibanco_v7_rollback_test.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE c (id TEXT PRIMARY KEY, saldo INTEGER CHECK (saldo >= 0))")
con.executemany("INSERT INTO c VALUES (?, ?)", [("A", 5000), ("B", 1000)])
con.commit()
try:
    with con:
        con.execute("UPDATE c SET saldo = saldo - 2000 WHERE id='A'")
        con.execute("UPDATE c SET saldo = saldo - 9000 WHERE id='B'")
except sqlite3.IntegrityError:
    pass
print("Tras fallo intermedio:", con.execute("SELECT id, saldo FROM c ORDER BY id").fetchall())
con.close()</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Devolver objetos <code>sqlite3.Row</code> crudos en vez de <code>dict(fila)</code>:</strong> si un consumidor intenta hacer <code>.get("saldo")</code> sobre un <code>sqlite3.Row</code> en Python 3.12, falla con <code>AttributeError: 'sqlite3.Row' object has no attribute 'get'</code>. Convertir siempre a <code>dict(fila)</code> mantiene compatibilidad total con el repositorio en memoria/JSON.
</div>
<p>Al probar tus implementaciones en el navegador (Pyodide 0.26.4), recuerda que <code>":memory:"</code> crea una base limpia en cada ejecución, lo cual resulta ideal para verificar pruebas reproducibles con estado inicial conocido; cuando lleves este mismo código a Python 3.12 local con un archivo <code>minibanco.db</code>, todas las cuentas y transferencias quedarán guardadas de forma persistente en disco entre sesiones.</p>
<p>Verifica también que todas las operaciones de escritura en tu repositorio utilicen parámetros <code>?</code>, devuelvan diccionarios limpios y mantengan la ecuación contable invariante después de cada lote de transferencias exitosas o fallidas. Al cerrar las tres etapas de Mini Banco v7 contarás con un almacenamiento relacional atómico e intercambiable con el repositorio previo en memoria/JSON.</p>
<h2>Etapas del proyecto Mini Banco v7</h2>
<div class="exercise-mount" data-exercise-id="ej-mdb-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdb-mb-3"></div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué <code>RepositorioSQLite.obtener_cuenta()</code> convierte el resultado con <code>dict(fila)</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Garantiza que ambos repositorios sean intercambiables sin cambiar el código cliente."><input type="radio" name="mdbmbq1" value="a" /> Para devolver exactamente el mismo tipo <code>dict</code> que la versión en memoria/JSON y soportar <code>.get()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sí soporta texto UTF-8."><input type="radio" name="mdbmbq1" value="b" /> Porque SQLite no soporta cadenas de texto.</label>
  <label class="quiz-option" data-feedback="Incorrecto: dict(fila) solo copia los datos en memoria."><input type="radio" name="mdbmbq1" value="c" /> Para borrar la fila de la base.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M18: ¿qué propiedad comparte una transacción SQLite (<code>with con:</code>) con una sección crítica protegida con <code>Lock</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! En SQLite además se revierte automáticamente si ocurre un error a la mitad."><input type="radio" name="mdbmbq2" value="a" /> Ambas protegen invariantes compuestas para que ningún observador vea un estado intermedio inconsistente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: son mecanismos de integridad y sincronización, no de paralelismo."><input type="radio" name="mdbmbq2" value="b" /> Ambas ejecutan funciones en paralelo en varios núcleos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: with con: es propio de sqlite3 síncrono."><input type="radio" name="mdbmbq2" value="c" /> Ambas solo funcionan con <code>asyncio</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si una transferencia descuenta de origen y falla al intentar acreditar en una cuenta destino inexistente (con <code>PRAGMA foreign_keys = ON</code>), ¿qué debe ocurrir?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Nunca puede quedar dinero descontado sin destino."><input type="radio" name="mdbmbq3" value="a" /> La transacción hace <code>rollback()</code> y el saldo de origen vuelve exactamente a su valor previo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso destruiría dinero del sistema."><input type="radio" name="mdbmbq3" value="b" /> El descuento de origen se mantiene guardado.</label>
  <label class="quiz-option" data-feedback="Incorrecto: las claves foráneas rechazan cuentas inexistentes."><input type="radio" name="mdbmbq3" value="c" /> Se crea automáticamente la cuenta destino.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v7):</strong><br>
  ☐ Esquema con <code>PRIMARY KEY</code>, <code>CHECK (saldo &gt;= 0)</code>, <code>CHECK (monto &gt; 0)</code> y <code>FOREIGN KEY</code> con <code>PRAGMA foreign_keys = ON</code>.<br>
  ☐ Todas las consultas usan marcadores <code>?</code> y <code>dict(fila)</code> con <code>row_factory = sqlite3.Row</code>.<br>
  ☐ Interfaz común intercambiable entre repositorio en memoria/JSON y <code>RepositorioSQLite</code>.<br>
  ☐ Transferencia atómica verificada frente a fallo a la mitad (saldos intactos).<br>
  <strong>Qué sigue:</strong> con SQLite integrado a tu Mini Banco v7 ya tienes la base relacional lista para conectar futuros proyectos web/API o análisis de datos sin dependencias externas.
</div>
`
  },
];
