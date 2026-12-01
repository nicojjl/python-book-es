window.MOD_DATOS_DATA = [
  {
    id: "mdatos-leccion-1",
    title: "Lección 1. Datos tabulares y lectura CSV con la biblioteca estándar",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Datos tabulares y lectura CSV con la biblioteca estándar</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m5-leccion-1">Diccionarios (M5)</a>, <a href="#m9-leccion-1">Archivos (M9)</a> y <a href="#m14-leccion-4">CSV y JSON (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Comprender la estructura tabular (filas como observaciones y columnas como variables con tipo).</li>
      <li>Leer archivos CSV reales con comas internas, comillas y celdas vacías usando <code>csv.DictReader</code> y <code>io.StringIO</code>.</li>
      <li>Usar <code>decimal.Decimal</code> para dinero en lugar de <code>float</code> binario.</li>
    </ul>
  </div>
</section>
<p>Imagina que administras una feria libre en Valdivia y recibes cada domingo una planilla CSV con los puestos, productos vendidos y montos recaudados. Algunos nombres traen comas adentro (como <code>"Miel, frasco 500g"</code>) y algunas filas tienen celdas vacías. Antes de calcular cualquier total o promedio, necesitas leer esa tabla con precisión sin partir columnas por error ni perder centavos en redondeos binarios.</p>
<h2>1. Modelo mental: la tabla como hoja de cálculo</h2>
<p>Piensa en un conjunto de datos tabulares como una <strong>hoja de cálculo ordenada</strong>: cada <strong>fila</strong> representa una observación individual (una venta, un día de medición o un asistente a un taller), y cada <strong>columna</strong> representa un atributo del mismo tipo (fecha, categoría, monto). En Python estándar, la representación más natural es una lista de diccionarios (<code>list[dict]</code>), exactamente lo que entrega <code>csv.DictReader</code>.</p>
<p>Todos los conjuntos de esta ruta son <strong>datos de ejemplo inventados</strong> cargados como cadenas CSV en <code>io.StringIO</code>, lo que garantiza que corran de forma idéntica en tu navegador y en Python local. Al leerlos con <code>csv.DictReader</code>, cada columna llega como cadena de texto (<code>str</code>), por lo que tú decides explícitamente qué columnas convertir a entero, fecha o <code>Decimal</code>.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si una fila CSV dice <code>2026-11-01,"Miel, 500g",4800</code>, ¿cuántas columnas devuelve <code>linea.split(',')</code> frente a <code>csv.reader</code>?</p>
</details>
<div class="code-playground" data-filename="csv_dictreader_comillas.py">
  <textarea class="code-editor" spellcheck="false">import csv
import io
from decimal import Decimal

# Datos de ejemplo inventados: ventas de una feria
csv_feria = """fecha,producto,categoria,monto
2026-11-01,"Miel, 500g",Dulces,4800.50
2026-11-01,Pan amasado,Panaderia,1500.00
2026-11-02,"Queso, cabra",Lacteos,
"""

filas = list(csv.DictReader(io.StringIO(csv_feria)))
for f in filas:
    monto = Decimal(f["monto"]) if f["monto"] else None
    print(f["fecha"], "|", f["producto"], "|", monto)</textarea>
</div>
<div class="callout callout-tip">
  <strong>Usa <code>Decimal</code> para dinero:</strong> construye siempre <code>Decimal("0.1")</code> desde cadena de texto, nunca desde flotante (<code>Decimal(0.1)</code> arrastraría el error binario de <code>float</code>).
</div>
<h2>2. Tipos explícitos y la trampa binaria de <code>float</code></h2>
<p>En computación, los números de punto flotante (<code>float</code>) representan fracciones en base 2, por lo que sumas cotidianas en base 10 como <code>0.1 + 0.2</code> producen <code>0.30000000000000004</code>. Para temperaturas o mediciones continuas eso es aceptable, pero en contabilidad o cajas de feria acumularía diferencias de pesos. El módulo estándar <code>decimal.Decimal</code> realiza aritmética exacta en base 10.</p>
<p>De igual modo, cuando analices series de tiempo o fechas fijas en reportes (por ejemplo agrupar ventas por mes), convierte la cadena <code>"2026-11-01"</code> con <code>datetime.date.fromisoformat(texto)</code> para validar que la fecha exista realmente en el calendario.</p>
<div class="code-playground" data-filename="decimal_vs_float_dinero.py">
  <textarea class="code-editor" spellcheck="false">from decimal import Decimal
import datetime

print("float 0.1 + 0.2 =", 0.1 + 0.2)
print("Decimal 0.1 + 0.2 =", Decimal("0.1") + Decimal("0.2"))

fecha = datetime.date.fromisoformat("2026-11-01")
print("Mes:", fecha.strftime("%Y-%m"))</textarea>
</div>
<div class="callout callout-info">
  <strong>No se ejecuta aquí (solo lectura — equivalente conceptual en <code>pandas</code>):</strong> en un computador con <code>pandas</code> instalado, la lectura anterior se escribiría en una línea:<br>
  <code>import pandas as pd; df = pd.read_csv("feria.csv", dtype={"monto": str})</code>
</div>
<h2>3. Trampas reales al leer archivos CSV</h2>
<p>Dos errores clásicos destruyen análisis completos antes de empezar: partir líneas CSV usando <code>.split(",")</code> sin respetar comillas y olvidar que las celdas vacías llegan como cadena vacía <code>""</code>.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Usar <code>split(",")</code> en lugar del módulo <code>csv</code>:</strong> si un producto contiene una coma entre comillas (<code>"Miel, 500g"</code>), <code>split(",")</code> parte el nombre en dos columnas falsas y desplaza todos los montos hacia la derecha.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Convertir celdas vacías directamente con <code>float("")</code> o <code>Decimal("")</code>:</strong> en Python 3.12, pasar una cadena vacía a <code>float("")</code> lanza <code>ValueError: could not convert string to float: ''</code> y detiene todo el proceso.
</div>
<div class="code-playground" data-filename="trampa_split_y_float_vacio.py">
  <textarea class="code-editor" spellcheck="false">fila_cruda = '2026-11-01,"Miel, 500g",4800'
print("split(',') rompe columnas:", fila_cruda.split(","))

try:
    float("")
except ValueError as err:
    print("Error real float(''):", type(err).__name__, "->", err)</textarea>
</div>
<p>Fíjate en cómo la demostración de arriba expone ambos errores reales: al dividir con <code>split(",")</code>, el nombre entre comillas se parte en dos columnas artificiales (<code>"Miel</code> y <code>500g"</code>), desplazando el resto de la fila; y al intentar convertir una celda vacía con <code>float("")</code>, Python lanza <code>ValueError</code>. Usar <code>csv.DictReader</code> junto con comprobaciones explícitas de cadenas vacías evita ambos problemas desde la primera línea.</p>
<p>Además, recuerda que los archivos CSV pueden venir con espacios alrededor de los números o con separadores distintos según la configuración regional de una planilla. Inspeccionar siempre las primeras filas antes de sumar o promediar te ahorrará horas de depuración silenciosa en cualquier proyecto de análisis de datos. Recuerda también usar <code>fractions.Fraction</code> cuando trabajes con proporciones exactas (por ejemplo un tercio más un sexto) y <code>math.floor</code> o <code>math.ceil</code> cuando necesites redondear cantidades discretas de inventario o empaques sin perder precisión en los totales previos. En conjunto, dominar <code>csv.DictReader</code>, validar cadenas vacías, elegir <code>Decimal</code> para dinero y validar fechas con <code>datetime.date.fromisoformat</code> sienta la base de cualquier tubería de datos confiable en Python estándar, incluso antes de pensar en librerías externas. Con estos fundamentos claros, cualquier tabla pequeña o mediana que recibas de una feria, un taller o un municipio queda lista para limpiarse, resumirse y auditarse paso a paso con total precisión y reproducibilidad en cualquier entorno Python sin depender de paquetes externos ni configuraciones complejas, manteniendo el código limpio, legible y portable en cualquier sistema.</p>
<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> En <a href="#mweb-proyecto-minibanco-v9">Mini Banco v9</a> exportamos y consultamos saldos enteros; en <strong>Mini Banco v10</strong> leeremos el historial de transacciones CSV con <code>csv.DictReader</code> y usaremos <code>Decimal</code> para mantener centavos exactos en los reportes.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué debes usar <code>csv.DictReader</code> en lugar de <code>linea.split(',')</code> al leer tablas CSV?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Evita desalinear columnas cuando un texto contiene comas."><input type="radio" name="mdatosl1q1" value="a" /> Porque <code>csv</code> respeta campos con comas internas entre comillas y asocia cada valor al nombre de su columna.</label>
  <label class="quiz-option" data-feedback="Incorrecto: existe, pero no entiende el formato RFC de comillas CSV."><input type="radio" name="mdatosl1q1" value="b" /> Porque <code>split(',')</code> no existe en Python 3.12.</label>
  <label class="quiz-option" data-feedback="Incorrecto: csv entrega cadenas y tú conviertes cada tipo explícitamente."><input type="radio" name="mdatosl1q1" value="c" /> Para convertir automáticamente todas las cadenas en <code>float</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿qué ventaja ofrece <code>Decimal('0.1') + Decimal('0.2')</code> frente a <code>0.1 + 0.2</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita sorpresas como 0.30000000000000004 en montos."><input type="radio" name="mdatosl1q2" value="a" /> Calcula aritmética decimal exacta sin errores binarios de redondeo, ideal para dinero.</label>
  <label class="quiz-option" data-feedback="Incorrecto: su propósito es la exactitud decimal, no el cálculo vectorial."><input type="radio" name="mdatosl1q2" value="b" /> Es más rápido en cálculos de matrices 3D.</label>
  <label class="quiz-option" data-feedback="Incorrecto: debes validar cadenas vacías antes de construir un Decimal."><input type="radio" name="mdatosl1q2" value="c" /> Ignora las celdas vacías automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué error lanza Python 3.12 al ejecutar <code>float('')</code> sobre una celda vacía?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Siempre comprueba si el texto está vacío antes de convertirlo."><input type="radio" name="mdatosl1q3" value="a" /> <code>ValueError: could not convert string to float: ''</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre con claves faltantes en diccionarios."><input type="radio" name="mdatosl1q3" value="b" /> <code>KeyError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no hay división alguna."><input type="radio" name="mdatosl1q3" value="c" /> <code>ZeroDivisionError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) En datos tabulares, cada fila es una observación y cada columna un atributo con tipo definido. (2) Usa <code>csv.DictReader</code> para manejar comas internas, comillas y cabeceras. (3) Comprueba cadenas vacías antes de convertir tipos numéricos. (4) Usa <code>Decimal</code> desde texto para dinero y <code>datetime.date.fromisoformat</code> para fechas. (5) Todos los datasets aquí son datos de ejemplo inventados.<br>
  <strong>Qué sigue:</strong> en la Lección 2 aprenderás a limpiar datos sucios: faltantes, errores de formato, duplicados y normalización de texto.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-1-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-1-2"></div>
`
  },
  {
    id: "mdatos-leccion-2",
    title: "Lección 2. Limpiar datos: faltantes, duplicados y normalización",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. Limpiar datos: faltantes, duplicados y normalización</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdatos-leccion-1">Datos tabulares (DAT-L1)</a> y <a href="#m17-leccion-1">Texto y Unicode (M17)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Detectar y decidir qué hacer ante valores faltantes o mal formados (descartar con reporte o imputar con criterio explícito).</li>
      <li>Eliminar registros duplicados de forma determinista conservando un conteo auditable de filas descartadas.</li>
      <li>Normalizar etiquetas de texto en español (espacios, mayúsculas y tildes) reutilizando herramientas de M17.</li>
    </ul>
  </div>
</section>
<p>Imagina que recibes el registro de asistencia a un taller comunitario en La Serena o el consumo de agua de un edificio: algunos nombres de categorías vienen escritos como <code>"Panadería"</code>, <code>"panaderia"</code> y <code>" PANADERIA "</code>; dos filas idénticas aparecen repetidas; y un registro trae <code>"N/A"</code> en el campo numérico. Antes de resumir o graficar, necesitas <strong>limpiar</strong> esos ingredientes sin ocultar ni inventar datos en silencio.</p>
<h2>1. Modelo mental: revisar los ingredientes antes de cocinar</h2>
<p>Limpiar datos es como revisar los ingredientes antes de cocinar: separas lo que viene dañado, quitas envoltorios repetidos y unificas medidas. En términos técnicos, toda rutina de limpieza honesta devuelve dos cosas: los <strong>registros limpios</strong> y un <strong>resumen de calidad</strong> (cuántas filas entraron, cuántas se descartaron por formato inválido y cuántas por duplicadas). Nunca uses <code>except Exception: pass</code> para borrar errores sin dejar rastro.</p>
<p>Para normalizar categorías de texto en español reutilizamos <code>unicodedata.normalize("NFD", ...)</code> y <code>.casefold()</code> vistos en <a href="#m17-leccion-1">Módulo 17</a>: así <code>" Panadería "</code> y <code>"panaderia"</code> se unifican bajo la misma clave limpia <code>"panaderia"</code>.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si una tabla tiene 5 filas, de las cuales 1 tiene monto vacío y 1 está duplicada, ¿por qué conviene devolver tanto las 3 filas limpias como el conteo de descartes?</p>
</details>
<div class="code-playground" data-filename="limpiar_y_normalizar_tabla.py">
  <textarea class="code-editor" spellcheck="false">import csv
import io
from decimal import Decimal, InvalidOperation
import unicodedata

def normalizar_cat(texto):
    sin_espacios = " ".join(texto.strip().split())
    nfd = unicodedata.normalize("NFD", sin_espacios)
    return "".join(c for c in nfd if unicodedata.category(c) != "Mn").casefold()

# Datos de ejemplo inventados: consumo de agua (litros)
csv_agua = """id_reg,depto,zona,litros
1,101," Cocina ",120.5
2,101,cocina,120.5
3,102,Baño,N/A
4,103,Jardín,85.0
"""

vistas = set()
limpios, desc_formato, desc_dup = [], 0, 0
for fila in csv.DictReader(io.StringIO(csv_agua)):
    try:
        litros = Decimal(fila["litros"].strip())
    except InvalidOperation:
        desc_formato += 1
        continue
    clave = (fila["depto"].strip(), normalizar_cat(fila["zona"]), litros)
    if clave in vistas:
        desc_dup += 1
        continue
    vistas.add(clave)
    limpios.append({"id": fila["id_reg"], "depto": fila["depto"].strip(), "zona": clave[1], "litros": litros})

print("Limpios:", len(limpios), "| Desc formato:", desc_formato, "| Desc dup:", desc_dup)
print("Primera fila:", limpios[0])</textarea>
</div>
<div class="callout callout-tip">
  <strong>Decisión explícita ante faltantes:</strong> descartar filas inválidas funciona bien cuando son errores puntuales de captura; si en cambio necesitas conservar la fila, reemplaza explícitamente el faltante con la mediana o una etiqueta <code>"desconocido"</code> y documéntalo en el reporte.
</div>
<h2>2. Determinismo al deduplicar y ordenar</h2>
<p>Un error sutil al limpiar datos con conjuntos (<code>set</code>) es iterar directamente sobre el conjunto para construir el resultado final: en Python, el orden de un <code>set</code> cambia entre ejecuciones. Usa el <code>set</code> únicamente para comprobar pertenencia (<code>if clave in vistas</code>) mientras agregas las filas válidas a una lista en su orden original (o usa <code>sorted()</code> explícito al terminar).</p>
<div class="code-playground" data-filename="deduplicacion_determinista.py">
  <textarea class="code-editor" spellcheck="false"># Datos de ejemplo inventados: asistentes a taller
registros = [("T-01", "Camila"), ("T-02", "Diego"), ("T-01", "Camila"), ("T-03", "Sol")]
vistos = set()
unicos = []
for tid, nombre in registros:
    if tid not in vistos:
        vistos.add(tid)
        unicos.append((tid, nombre))
print("Orden preservado y determinista:", unicos)</textarea>
</div>
<div class="callout callout-info">
  <strong>No se ejecuta aquí (solo lectura — equivalente conceptual en <code>pandas</code>):</strong> en <code>pandas</code>, la deduplicación y conversión segura suelen verse así:<br>
  <code>df["litros"] = pd.to_numeric(df["litros"], errors="coerce"); df = df.dropna().drop_duplicates()</code>
</div>
<h2>3. Trampas reales al limpiar datos</h2>
<p>Silenciar errores de conversión o mezclar tildes y mayúsculas en etiquetas de agrupación distorsiona silenciosamente todos los totales posteriores.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Usar <code>except Exception: pass</code> sin contar descartes:</strong> si ignoras filas corruptas sin registrarlas, tu informe dirá que el consumo total bajó cuando en realidad la mitad del archivo venía mal escrito.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — No normalizar categorías antes de agrupar:</strong> <code>"Panadería"</code> y <code>"panaderia"</code> terminarán como dos filas separadas en tu resumen, partiendo el total real del rubro.
</div>
<div class="code-playground" data-filename="trampa_invalid_operation_y_silencio.py">
  <textarea class="code-editor" spellcheck="false">from decimal import Decimal, InvalidOperation

for valor in ("1500", "N/A", ""):
    try:
        print(valor, "->", Decimal(valor))
    except InvalidOperation as err:
        print(f"Error real InvalidOperation para {valor!r}:", type(err).__name__)</textarea>
</div>
<p>En el ejemplo anterior observamos por qué capturar <code>decimal.InvalidOperation</code> y contar explícitamente <code>desc_formato</code> y <code>desc_dup</code> resulta mucho más responsable que silenciar errores: si un sensor de consumo de agua falla durante medio día y envía <code>"N/A"</code> en cincuenta filas seguidas, el reporte numérico te avisará de inmediato que hubo cincuenta descartes por formato en lugar de presentar un total aparentemente normal.</p>
<p>Del mismo modo, elegir entre descartar una fila incompleta o imputar un valor de reemplazo (como la mediana del grupo) depende del contexto del problema. Lo importante es que la regla de limpieza quede documentada en el código y que nunca se mezclen valores inventados con mediciones reales sin advertirlo en el resumen final. Cuando trabajes en equipo, definir por escrito qué significa cada estado de descarte (formato inválido, rango imposible, registro duplicado) permite que otra persona audite tu flujo de limpieza en minutos y reproduzca exactamente las mismas cifras limpias sobre el mismo archivo CSV de entrada. Recuerda que limpiar no significa maquillar los números: cada descarte o reemplazo debe quedar documentado en tu reporte final para que cualquier lector comprenda exactamente qué porcentaje de los registros originales sobrevivió a la etapa de depuración. Además, separar claramente la lógica de normalización de texto en una función pequeña y pura facilita probarla por separado con tildes, eñes y espacios irregulares antes de integrarla al flujo completo de limpieza de manera ordenada, transparente y reutilizable en futuros análisis y reportes de calidad de datos.</p>
<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> En <strong>Mini Banco v10</strong> aplicaremos exactamente esta limpieza auditable: al ingestar un CSV con transacciones inválidas o duplicadas por <code>id_tx</code>, descartaremos las erróneas informando cuántas cayeron y por qué motivo.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué conviene que una función de limpieza devuelva también el conteo de filas descartadas y su motivo?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Nunca se deben descartar datos en silencio."><input type="radio" name="mdatosl2q1" value="a" /> Para mantener la transparencia del análisis y detectar si una fuente de datos viene muy corrupta.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es para auditar la calidad de los datos."><input type="radio" name="mdatosl2q1" value="b" /> Para aumentar el tamaño del archivo CSV.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es una buena práctica de ingeniería de datos."><input type="radio" name="mdatosl2q1" value="c" /> Porque Python prohíbe retornar listas simples.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M17: ¿qué combinación de M17 permite tratar <code>'Panadería'</code> y <code>'panaderia'</code> como la misma categoría?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Elimina tildes y diferencias de mayúsculas de forma limpia."><input type="radio" name="mdatosl2q2" value="a" /> <code>unicodedata.normalize('NFD', ...)</code> quitando marcas <code>'Mn'</code> más <code>.casefold()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo comprueba si hay dígitos."><input type="radio" name="mdatosl2q2" value="b" /> <code>str.isdigit()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no tiene relación con limpieza de texto."><input type="radio" name="mdatosl2q2" value="c" /> <code>random.seed(42)</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si usas un <code>set</code> para detectar duplicados, ¿cómo evitas perder el determinismo del orden?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Iterar directo sobre un set produce orden variable."><input type="radio" name="mdatosl2q3" value="a" /> Usa el <code>set</code> solo para consultar membresía y guarda los elementos válidos en una <code>list</code> (o ordena con <code>sorted()</code>).</label>
  <label class="quiz-option" data-feedback="Incorrecto: perderías los datos."><input type="radio" name="mdatosl2q3" value="b" /> Convierte el <code>set</code> en diccionario vacío.</label>
  <label class="quiz-option" data-feedback="Incorrecto: ocultaría errores."><input type="radio" name="mdatosl2q3" value="c" /> Usa <code>except: pass</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Limpiar datos exige tratar faltantes, tipos inválidos, duplicados y texto sucio antes de calcular. (2) Registra siempre cuántas filas descartas y por qué; nunca uses <code>except: pass</code>. (3) Normaliza categorías en español con NFD + <code>casefold()</code>. (4) Usa conjuntos solo para detectar duplicados manteniendo una lista ordenada. (5) Documenta si imputas o descartas faltantes.<br>
  <strong>Qué sigue:</strong> en la Lección 3 resumirás conjuntos numéricos con <code>statistics</code> y descubrirás cuándo la media engaña y por qué correlación no implica causalidad.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-2-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-2-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-2-3"></div>
`
  },
  {
    id: "mdatos-leccion-3",
    title: "Lección 3. Resumir datos: statistics, atípicos y honestidad estadística",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. Resumir datos: <code>statistics</code>, atípicos y honestidad estadística</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdatos-leccion-2">Limpiar datos (DAT-L2)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Calcular media, mediana, moda, desviación estándar, cuartiles y correlación con el módulo estándar <code>statistics</code>.</li>
      <li>Distinguir cuándo usar la <strong>mediana</strong> frente a la <strong>media</strong> ante valores atípicos extremos.</li>
      <li>Aplicar honestidad estadística: reconocer por qué <strong>correlación no es causalidad</strong> y no generalizar muestras diminutas.</li>
    </ul>
  </div>
</section>
<p>Imagina que analizas las ventas diarias de diez puestos en una feria artesanal: nueve puestos vendieron entre $15.000 y $25.000, y uno vendió $900.000 por un pedido institucional único. Si publicas únicamente el promedio ($108.000), harás creer a cualquiera que un puesto típico gana cinco veces más de lo real. Resumir datos es mirar el bosque sin dejarse engañar por un solo árbol gigante.</p>
<h2>1. Media, mediana, dispersión y cuartiles con <code>statistics</code></h2>
<p>La biblioteca estándar incluye el módulo <code>statistics</code> con funciones listas para usar: <code>mean(datos)</code> (promedio aritmético), <code>median(datos)</code> (valor central resistente a extremos), <code>mode(datos)</code> (valor más frecuente), <code>stdev(datos)</code> (desviación estándar muestral), <code>quantiles(datos, n=4)</code> (cuartiles) y <code>correlation(x, y)</code> (correlación de Pearson). Cuando un conjunto está sesgado por un valor atípico, reportar <strong>mediana + cuartiles</strong> (o mediana junto a la media) cuenta la historia completa.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>En la lista <code>[15, 18, 20, 22, 900]</code>, ¿qué valor cambia drásticamente al quitar el <code>900</code>: <code>statistics.mean</code> o <code>statistics.median</code>?</p>
</details>
<div class="code-playground" data-filename="statistics_media_mediana_cuartiles.py">
  <textarea class="code-editor" spellcheck="false">import statistics

# Datos de ejemplo inventados: ventas en miles de pesos
ventas = [15, 18, 19, 20, 21, 22, 24, 25, 900]
print(f"Media:   {statistics.mean(ventas):.2f}")
print(f"Mediana: {statistics.median(ventas):.2f}")
print(f"Stdev:   {statistics.stdev(ventas):.2f}")
print("Cuartiles:", [round(q, 2) for q in statistics.quantiles(ventas, n=4)])</textarea>
</div>
<div class="callout callout-tip">
  <strong>Muestras pequeñas:</strong> si solo tienes 4 o 5 datos, evita sacar conclusiones definitivas o generalizaciones fuertes; indícalo explícitamente en tu reporte.
</div>
<h2>2. Honestidad estadística: correlación no es causalidad</h2>
<p>Con <code>statistics.correlation(x, y)</code> puedes medir si dos variables suben o bajan juntas (un valor cercano a <code>1.0</code> o <code>-1.0</code>). Sin embargo, <strong>correlación no implica causalidad</strong>: en nuestros datos de ejemplo inventados sobre temperaturas mensuales, las ventas de helados y el consumo de protector solar tienen una correlación cercana a <code>0.99</code>, pero comprar helados no causa quemaduras solares; ambas variables responden a una tercera causa común (el calor del verano).</p>
<div class="code-playground" data-filename="correlacion_no_es_causalidad.py">
  <textarea class="code-editor" spellcheck="false">import statistics

# Datos de ejemplo inventados (meses de primavera-verano)
temp_c   = [16, 19, 23, 27, 30]
helados  = [40, 62, 85, 110, 132]
bloquead = [12, 20, 29, 41, 49]

r = statistics.correlation(helados, bloquead)
print(f"Correlacion helados vs bloqueador: {r:.2f} (causa comun: temperatura)")</textarea>
</div>
<div class="callout callout-info">
  <strong>No se ejecuta aquí (solo lectura — equivalente conceptual en <code>pandas</code>):</strong> en <code>pandas</code>, el resumen de media, desviación y cuartiles se obtiene con <code>df["ventas"].describe()</code>.
</div>
<h2>3. Trampas reales con <code>statistics</code></h2>
<p>Pasar listas vacías, tener un solo dato para la desviación estándar o dividir por cero al calcular promedios manuales son fallos frecuentes cuando un filtro deja cero filas.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Llamar a <code>statistics.mean([])</code> o dividir por cero:</strong> en Python 3.12, pasar una lista vacía lanza <code>StatisticsError: mean requires at least one data point</code> (y un cálculo manual <code>sum(x)/len(x)</code> lanza <code>ZeroDivisionError: division by zero</code>).
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Pedir <code>stdev</code> con menos de 2 elementos:</strong> <code>statistics.stdev([10])</code> falla con <code>StatisticsError: stdev requires at least two data points</code>.
</div>
<div class="code-playground" data-filename="trampa_statisticserror_y_zerodiv.py">
  <textarea class="code-editor" spellcheck="false">import statistics

for fn in (lambda: statistics.mean([]), lambda: statistics.stdev([10]), lambda: sum([]) / len([])):
    try:
        fn()
    except (statistics.StatisticsError, ZeroDivisionError) as err:
        print("Error real:", type(err).__name__, "->", err)</textarea>
</div>
<p>Si comparas los números de la primera demostración, el impacto de un solo valor atípico salta a la vista: ocho puestos vendieron entre 15 y 25 mil pesos, pero el noveno puesto vendió 900 mil pesos. Ese único dato empujó la media hasta superar los 118 mil pesos, mientras que la mediana permaneció en 21 mil pesos, reflejando con fidelidad lo que ganó un puesto típico de la feria.</p>
<p>Por eso, cada vez que presentes un informe numérico sobre ingresos, tiempos de espera o consumos, acompaña la media con la mediana y los cuartiles. Además, cuando uses <code>random.Random(42)</code> para tomar muestras reproducibles de prueba, fija siempre la semilla para que tus compañeros obtengan exactamente la misma muestra y las mismas métricas en cualquier computador. Asimismo, si calculas un resumen para un curso pequeño de cuatro estudiantes o una semana de tres días, deja anotado explícitamente el tamaño de la muestra junto a cada indicador para no inducir conclusiones apresuradas sobre tendencias más amplias. Finalmente, cuando explores pares de variables con <code>statistics.correlation</code>, pregúntate siempre si existe una tercera variable oculta (como la estación del año, el tamaño de la tienda o el día de la semana) que explique ambas variaciones simultáneamente. Esta mirada crítica te protege de tomar decisiones equivocadas basadas en coincidencias numéricas pasajeras o en promedios engañosos. En resumen, combinar medidas centrales (media y mediana), medidas de dispersión (desviación estándar y cuartiles) y una lectura crítica del contexto te da una base sólida para interpretar cualquier conjunto numérico con honestidad, sin exagerar hallazgos sobre muestras pequeñas ni confundir correlaciones aparentes con relaciones de causa y efecto reales. De este modo tus análisis estadísticos resultan claros, responsables y fáciles de verificar por cualquier persona que lea tus cifras.</p>
<p>Por eso, al analizar cualquier tabla numérica, verifica siempre el tamaño de la muestra, revisa si existen valores extremos que distorsionen el promedio y confirma con sentido crítico si una correlación observada tiene respaldo real o responde a un factor externo común.</p>
<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> En <strong>Mini Banco v10</strong> calcularemos tanto la media como la mediana de los montos de transacción y marcaremos como atípica cualquier operación que supere el doble de la mediana.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. Cuando un conjunto de ingresos contiene un único valor 100 veces mayor que el resto, ¿qué medida representa mejor el caso típico?</p>
  <label class="quiz-option" data-feedback="¡Exacto! La media se dispara hacia el valor atípico."><input type="radio" name="mdatosl3q1" value="a" /> La mediana (<code>statistics.median</code>), porque no se deja arrastrar por extremos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el promedio queda distorsionado."><input type="radio" name="mdatosl3q1" value="b" /> La media aritmética exclusivamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: produce ZeroDivisionError."><input type="radio" name="mdatosl3q1" value="c" /> Dividir por cero.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso DAT-L2: ¿qué ocurre si un filtro previo deja 0 filas válidas y llamas a <code>statistics.mean(valores)</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita caídas en reportes vacíos."><input type="radio" name="mdatosl3q2" value="a" /> Lanza <code>statistics.StatisticsError</code>; debes comprobar <code>if not valores:</code> antes.</label>
  <label class="quiz-option" data-feedback="Incorrecto: Python rechaza calcular media sin datos."><input type="radio" name="mdatosl3q2" value="b" /> Devuelve <code>0.0</code> silenciosamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: lanza StatisticsError."><input type="radio" name="mdatosl3q2" value="c" /> Devuelve <code>None</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si dos series inventadas tienen <code>statistics.correlation(x, y) == 0.98</code>, ¿qué puedes concluir con rigor?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Puede existir una tercera variable o coincidencia."><input type="radio" name="mdatosl3q3" value="a" /> Que varían juntas de forma lineal, pero eso por sí solo NO demuestra que una cause a la otra.</label>
  <label class="quiz-option" data-feedback="Incorrecto: correlación no implica causalidad."><input type="radio" name="mdatosl3q3" value="b" /> Que <code>x</code> causa obligatoriamente a <code>y</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no tiene relación."><input type="radio" name="mdatosl3q3" value="c" /> Que la mediana es igual a la moda.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa <code>statistics</code> para media, mediana, moda, <code>stdev</code>, cuartiles y correlación. (2) Acompaña siempre la media con la mediana cuando existan valores atípicos. (3) Comprueba listas vacías antes de llamar a <code>mean</code> o <code>stdev</code>. (4) Recuerda que correlación alta no prueba causalidad. (5) No saques conclusiones fuertes de muestras diminutas.<br>
  <strong>Qué sigue:</strong> en la Lección 4 agruparás datos por categoría y mes usando <code>Counter</code>, <code>defaultdict</code> y <code>itertools.groupby</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-3-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-3-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-3-3"></div>
`
  },
  {
    id: "mdatos-leccion-4",
    title: "Lección 4. Agrupar y transformar: Counter, defaultdict y groupby",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Agrupar y transformar: <code>Counter</code>, <code>defaultdict</code> y <code>groupby</code></h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdatos-leccion-3">Resumir datos (DAT-L3)</a> y <a href="#m11-leccion-1">Comprensiones y sorted (M11)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Contar frecuencias y obtener los elementos más comunes de forma determinista con <code>collections.Counter</code>.</li>
      <li>Acumular listas o totales exactos con <code>collections.defaultdict</code> y <code>Decimal</code>.</li>
      <li>Usar <code>itertools.groupby</code> ordenando previamente por la clave de agrupación y armar tablas cruzadas a mano.</li>
    </ul>
  </div>
</section>
<p>Una vez limpios tus datos, rara vez quieres un único promedio global: quieres saber cuánto se vendió <em>por categoría</em>, cuál es la asistencia promedio <em>por mes</em> o cuántas operaciones hubo en cada cruce de <em>tipo × categoría</em>. La biblioteca estándar ofrece <code>collections</code> e <code>itertools</code> para resolver agrupaciones y tablas cruzadas sin dependencias externas.</p>
<h2>1. <code>Counter</code>, <code>defaultdict</code> y <code>accumulate</code></h2>
<p><code>collections.Counter(elementos)</code> cuenta ocurrencias en una línea y entrega los más frecuentes con <code>.most_common(n)</code>. Para sumar montos <code>Decimal</code> o agrupar filas por clave sin escribir <code>if clave not in d: d[clave] = ...</code> en cada bucle, usa <code>defaultdict(lambda: Decimal("0"))</code> o <code>defaultdict(list)</code>. Por su parte, <code>itertools.accumulate(serie)</code> calcula sumas acumuladas paso a paso (útiles para curvas de crecimiento o saldo acumulado).</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si tienes una lista de ventas desordenadas por categoría <code>[('Pan', 10), ('Miel', 20), ('Pan', 5)]</code> y llamas directo a <code>itertools.groupby(..., key=itemgetter(0))</code> sin ordenar primero, ¿cuántos grupos devuelve?</p>
</details>
<div class="code-playground" data-filename="counter_defaultdict_accumulate.py">
  <textarea class="code-editor" spellcheck="false">from collections import Counter, defaultdict
from decimal import Decimal
import itertools

# Datos de ejemplo inventados: ventas de feria
ventas = [
    ("Panaderia", Decimal("1500")),
    ("Dulces", Decimal("4800")),
    ("Panaderia", Decimal("2200")),
    ("Lacteos", Decimal("3100")),
]

conteo = Counter(cat for cat, _ in ventas)
totales = defaultdict(lambda: Decimal("0"))
for cat, monto in ventas:
    totales[cat] += monto

print("Conteo ordenado:", sorted(conteo.items()))
print("Totales por cat:", {k: str(totales[k]) for k in sorted(totales)})
print("Acumulado:", list(itertools.accumulate(m for _, m in ventas)))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Desempate determinista en rankings:</strong> al ordenar frecuencias usa <code>sorted(conteo.items(), key=lambda par: (-par[1], par[0]))</code> para que ante un empate el orden alfabético sea siempre idéntico.
</div>
<h2>2. <code>itertools.groupby</code> y tablas cruzadas</h2>
<p>A diferencia de SQL <code>GROUP BY</code>, <code>itertools.groupby(iterable, key=...)</code> únicamente agrupa elementos <strong>consecutivos</strong> con la misma clave. Por eso es obligatorio ordenar primero los datos con <code>sorted(datos, key=clave)</code> (apoyándote en <code>operator.itemgetter</code>) antes de llamar a <code>groupby</code>. Con un diccionario anidado de dos niveles puedes además construir una <strong>tabla cruzada</strong> (por ejemplo, filas = mes y columnas = categoría) en pocas líneas.</p>
<div class="code-playground" data-filename="groupby_ordenado_y_tabla_cruzada.py">
  <textarea class="code-editor" spellcheck="false">from decimal import Decimal
import itertools
import operator

# Datos de ejemplo inventados
movs = [
    ("2026-10", "Cafe", Decimal("2500")),
    ("2026-11", "Pan", Decimal("1200")),
    ("2026-10", "Pan", Decimal("1000")),
    ("2026-11", "Cafe", Decimal("3000")),
]

clave_mes = operator.itemgetter(0)
ordenados = sorted(movs, key=clave_mes)
for mes, grupo in itertools.groupby(ordenados, key=clave_mes):
    subtotal = sum((m for _, _, m in grupo), Decimal("0"))
    print(f"Mes {mes}: {subtotal}")</textarea>
</div>
<div class="callout callout-info">
  <strong>No se ejecuta aquí (solo lectura — equivalente conceptual en <code>pandas</code>):</strong> en <code>pandas</code>, agrupar y hacer tablas cruzadas se escribe como:<br>
  <code>df.groupby("mes")["monto"].sum()</code> y <code>pd.crosstab(df["mes"], df["categoria"])</code>
</div>
<h2>3. Trampas reales al agrupar en Python</h2>
<p>Olvidar el paso previo de ordenación en <code>groupby</code> o consumir dos veces el iterador del grupo son dos tropiezos muy comunes.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Llamar a <code>itertools.groupby</code> sin ordenar primero por la misma clave:</strong> como viste en nuestra prueba inicial, <code>groupby(["a", "b", "a"])</code> produce tres grupos separados (<code>a</code>, <code>b</code>, <code>a</code>) en vez de dos, partiendo los totales.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Recorrer el iterador de grupo dos veces:</strong> el sub-iterador que entrega <code>groupby</code> se agota en la primera lectura; si necesitas usarlo dos veces (por ejemplo para contar y sumar), conviértelo primero a lista con <code>items = list(grupo)</code>.
</div>
<div class="code-playground" data-filename="trampa_groupby_sin_ordenar.py">
  <textarea class="code-editor" spellcheck="false">import itertools

datos = ["a", "b", "a"]
print("Sin ordenar:", [(k, len(list(g))) for k, g in itertools.groupby(datos)])
print("Ordenado:   ", [(k, len(list(g))) for k, g in itertools.groupby(sorted(datos))])</textarea>
</div>
<p>Mira el contraste en la salida anterior: al pasar <code>["a", "b", "a"]</code> sin ordenar, <code>itertools.groupby</code> devolvió tres grupos porque la segunda <code>"a"</code> no estaba pegada a la primera. Al ordenar primero con <code>sorted(datos)</code>, las dos ocurrencias de <code>"a"</code> quedaron juntas y se consolidaron en un único grupo de tamaño 2. Esta regla aplica igual cuando agrupas diccionarios o tuplas por mes o por categoría usando <code>operator.itemgetter</code>.</p>
<p>También puedes combinar <code>defaultdict</code> en dos niveles (<code>defaultdict(lambda: defaultdict(lambda: Decimal("0")))</code>) para construir tablas cruzadas de mes contra categoría en pocas líneas, y usar <code>itertools.islice</code> cuando necesites mostrar únicamente las primeras cinco filas de un resumen largo sin copiar toda la lista en memoria. De este modo, combinar <code>Counter</code>, <code>defaultdict</code>, <code>itertools.groupby</code> (siempre ordenado primero) y <code>operator.itemgetter</code> te da un conjunto completo de herramientas para responder prácticamente cualquier pregunta de agrupación, conteo, ranking o cruce bidimensional usando únicamente la biblioteca estándar de Python. Por ejemplo, si necesitas armar una tabla cruzada donde las filas sean meses y las columnas sean categorías de gasto, basta recorrer una sola vez la lista limpia de movimientos acumulando en <code>tabla[mes][categoria] += monto</code> y luego imprimir las cabeceras y celdas en orden alfabético con <code>sorted()</code>. Este patrón de una sola pasada es rápido, claro y evita recorrer el archivo completo múltiples veces, preparándote mentalmente para usar luego tablas dinámicas o <code>groupby</code> en herramientas especializadas. Recuerda también que al construir tablas cruzadas o rankings en Python conviene convertir las claves y totales a estructuras ordenadas antes de imprimir o exportar, evitando que el orden de inserción de un diccionario o de un conjunto afecte la presentación. De este modo, cada informe por categoría o por mes resulta claro, reproducible y verificable línea por línea en pruebas automáticas y en revisiones manuales del equipo. Dominar estas agrupaciones en Python puro te dará una comprensión profunda de cómo funcionan por dentro las tablas dinámicas y las consultas agregadas antes de dar el salto a herramientas especializadas en proyectos locales de mayor escala con herramientas como pandas, donde estos mismos conceptos de agrupación, acumulación y desempate ordenado se aplican exactamente igual en tablas mucho más grandes y complejas del mundo profesional con miles o millones de filas ordenadas por clave y mes.</p>
<p>Dominar <code>Counter</code>, <code>defaultdict</code> y <code>groupby</code> ordenado te permite resumir miles de registros en una sola pasada limpia y determinista.</p>
<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> En <strong>Mini Banco v10</strong> usaremos <code>defaultdict(lambda: Decimal("0"))</code> y <code>sorted()</code> para sumar el gasto por categoría y por mes de forma determinista.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué debes hacer SIEMPRE antes de pasar una lista a <code>itertools.groupby(datos, key=fn)</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! groupby solo fusiona elementos consecutivos iguales."><input type="radio" name="mdatosl4q1" value="a" /> Ordenar la lista previamente usando la misma clave (<code>sorted(datos, key=fn)</code>).</label>
  <label class="quiz-option" data-feedback="Incorrecto: perderías duplicados y orden."><input type="radio" name="mdatosl4q1" value="b" /> Convertir la lista en un <code>set</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: desordenaría aún más los grupos."><input type="radio" name="mdatosl4q1" value="c" /> Llamar a <code>random.shuffle</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M11: ¿para qué sirve <code>operator.itemgetter(0)</code> dentro de <code>sorted(..., key=...)</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita escribir lambdas triviales repetidas."><input type="radio" name="mdatosl4q2" value="a" /> Para extraer el primer elemento de cada tupla o fila de forma limpia y rápida como clave de orden.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo lee el índice 0 al comparar."><input type="radio" name="mdatosl4q2" value="b" /> Para eliminar el primer elemento de la lista.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no realiza aritmética."><input type="radio" name="mdatosl4q2" value="c" /> Para redondear números <code>Decimal</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. Si un <code>Counter</code> tiene empate entre dos categorías, ¿cómo garantizas que <code>most_common</code> no dependa del orden de inserción?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Desempata alfabéticamente de manera determinista."><input type="radio" name="mdatosl4q3" value="a" /> Ordenando <code>conteo.items()</code> con <code>key=lambda p: (-p[1], p[0])</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: perderías las frecuencias."><input type="radio" name="mdatosl4q3" value="b" /> Usando <code>set(conteo)</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no resuelve empates."><input type="radio" name="mdatosl4q3" value="c" /> Llamando a <code>groupby</code> sin ordenar.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa <code>Counter</code> para frecuencias y <code>defaultdict</code> para acumular totales o listas. (2) Ordena siempre con la misma clave antes de llamar a <code>itertools.groupby</code>. (3) Materializa <code>list(grupo)</code> si necesitas recorrer un grupo más de una vez. (4) Usa <code>itertools.accumulate</code> para acumulados y <code>islice</code> para tomar primeras filas. (5) Desempata ordenando explícitamente con <code>sorted()</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 5 construirás histogramas de texto alineados y gráficos SVG accesibles sin ninguna librería externa.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-4-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-4-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-4-3"></div>
`
  },
  {
    id: "mdatos-leccion-5",
    title: "Lección 5. Visualizar sin librerías: texto alineado y SVG accesible",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Visualizar sin librerías: texto alineado y SVG accesible</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdatos-leccion-4">Agrupar y transformar (DAT-L4)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Dibujar gráficos de barras e histogramas en texto plano alineados con <code>ljust</code>, <code>rjust</code> y escalado explícito.</li>
      <li>Generar gráficos <strong>SVG</strong> deterministas como cadena de texto sin usar <code>matplotlib</code> ni dependencias externas.</li>
      <li>Garantizar accesibilidad e integridad visual incluyendo título, descripción y tabla alternativa de datos.</li>
    </ul>
  </div>
</section>
<p>Un resumen numérico dice mucho, pero un gráfico deja ver al instante qué categoría domina el presupuesto o en qué rango se concentran las temperaturas de un mes. Aunque en el navegador no cargamos <code>matplotlib</code> ni librerías externas, Python puro puede generar dos visualizaciones profesionales y 100 % deterministas: <strong>barras e histogramas en texto</strong> para la terminal y <strong>gráficos vectoriales SVG</strong> listos para cualquier página web.</p>
<h2>1. Gráficos de barras e histogramas en texto alineado</h2>
<p>Para que un gráfico de texto sea legible, todas las etiquetas deben ocupar el mismo ancho con <code>etiqueta.ljust(ancho)</code> y cada barra debe escalarse proporcionalmente al valor máximo: si el máximo es <code>4800</code> y el ancho máximo de barra es <code>20</code> caracteres, una categoría con <code>2400</code> recibe <code>round(2400 / 4800 * 20) = 10</code> bloques (<code>"#" * 10</code>). Si todos los valores son cero, protege el cálculo contra división por cero devolviendo barras vacías.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si la categoría máxima vale <code>4000</code> y fijas un ancho máximo de <code>20</code> símbolos <code>#</code>, ¿cuántos <code>#</code> dibuja una categoría con valor <code>1000</code>?</p>
</details>
<div class="code-playground" data-filename="histograma_texto_alineado.py">
  <textarea class="code-editor" spellcheck="false"># Datos de ejemplo inventados: ventas por categoria
totales = [("Dulces", 4800), ("Lacteos", 3100), ("Panaderia", 3700)]

def barras_texto(pares, ancho_barra=20):
    if not pares:
        return ""
    max_val = max(v for _, v in pares)
    ancho_lbl = max(len(k) for k, _ in pares)
    lineas = []
    for k, v in sorted(pares):
        n = round((v / max_val) * ancho_barra) if max_val > 0 else 0
        lineas.append(f"{k.ljust(ancho_lbl)} | {('#' * n).ljust(ancho_barra)} | {str(v).rjust(5)}")
    return "\\n".join(lineas)

print(barras_texto(totales))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Alternativa textual obligatoria:</strong> todo gráfico visual debe ir acompañado de los números exactos o una tabla legible para personas que usan lectores de pantalla o trabajan solo en consola.
</div>
<h2>2. Generador de SVG determinista y accesible</h2>
<p>Un gráfico <strong>SVG</strong> no es más que texto XML con etiquetas <code>&lt;svg&gt;</code>, <code>&lt;title&gt;</code>, <code>&lt;desc&gt;</code>, <code>&lt;rect&gt;</code> y <code>&lt;text&gt;</code>. Al construirlo con <span lang="en">f-strings</span> y coordenadas redondeadas de forma fija, obtienes exactamente la misma cadena SVG en cada ejecución. Incluir <code>&lt;title&gt;</code>, <code>&lt;desc&gt;</code> y <code>role="img"</code> asegura accesibilidad, mientras <code>html.escape()</code> protege las etiquetas contra caracteres especiales como <code>&amp;</code> o <code>&lt;</code>.</p>
<div class="code-playground" data-filename="generador_svg_accesible.py">
  <textarea class="code-editor" spellcheck="false">import html

# Datos de ejemplo inventados: temperaturas promedio (C)
datos = [("Ene", 24), ("Feb", 23), ("Mar", 20)]

def barras_svg(pares, titulo="Grafico de barras"):
    max_v = max((v for _, v in pares), default=0)
    alto_tot = 30 + len(pares) * 28
    partes = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="{alto_tot}" role="img">',
        f'  <title>{html.escape(titulo)}</title>',
        f'  <desc>Barras horizontales para {len(pares)} categorias</desc>',
    ]
    for idx, (lbl, val) in enumerate(pares):
        y = 20 + idx * 28
        w = round((val / max_v) * 180) if max_v > 0 else 0
        partes.append(f'  <text x="8" y="{y + 14}" font-size="12">{html.escape(lbl)}</text>')
        partes.append(f'  <rect x="70" y="{y}" width="{w}" height="18" fill="#2563eb" />')
        partes.append(f'  <text x="{76 + w}" y="{y + 14}" font-size="12">{val}</text>')
    partes.append("</svg>")
    return "\\n".join(partes)

svg = barras_svg(datos, "Temperaturas inventadas")
print(svg)</textarea>
</div>
<div class="callout callout-info">
  <strong>No se ejecuta aquí (solo lectura — equivalente conceptual en <code>matplotlib</code>):</strong> en un computador con <code>matplotlib</code> instalado, un gráfico de barras equivalente sería:<br>
  <code>import matplotlib.pyplot as plt; plt.barh(["Ene", "Feb", "Mar"], [24, 23, 20]); plt.savefig("temp.png")</code>
</div>
<h2>3. Trampas reales al generar gráficos y escalas</h2>
<p>Escalar por un máximo igual a cero o olvidar escapar caracteres XML dentro de un SVG rompe silenciosamente la visualización generada.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Dividir por <code>max_val</code> cuando todos los datos valen <code>0</code>:</strong> si una categoría aún no tiene ventas y el máximo es <code>0</code>, <code>val / max_val</code> falla con <code>ZeroDivisionError: division by zero</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Insertar etiquetas con <code>&amp;</code> o <code>&lt;</code> sin <code>html.escape()</code> en SVG:</strong> una etiqueta como <code>"Pan &amp; Cafe"</code> sin escapar produce XML mal formado que el navegador rechaza al renderizar el SVG.
</div>
<div class="code-playground" data-filename="trampa_max_cero_y_escape_svg.py">
  <textarea class="code-editor" spellcheck="false">import html

try:
    _ = 0 / 0
except ZeroDivisionError as err:
    print("Error real ZeroDivisionError:", type(err).__name__, "->", err)

print("Etiqueta segura en SVG:", html.escape("Café & Té <2026>"))</textarea>
</div>
<p>Fíjate en dos detalles clave de nuestras funciones de visualización: primero, tanto en las barras de texto como en el generador de SVG ordenamos las categorías y protegemos el divisor comprobando <code>max_val &gt; 0</code> para no caer jamás en <code>ZeroDivisionError</code>; segundo, escapamos cada etiqueta con <code>html.escape()</code> y añadimos <code>&lt;title&gt;</code> y <code>&lt;desc&gt;</code> para que el gráfico sea seguro y accesible.</p>
<p>Además, recuerda que un buen gráfico nunca reemplaza a los números exactos: mostrar las cifras alineadas al costado derecho de cada barra de texto o incluir una pequeña tabla alternativa junto al SVG permite que cualquier persona verifique los totales con exactitud sin tener que estimar longitudes a ojo. Así logras visualizaciones claras, ligeras, reproducibles y compatibles tanto con terminales de texto como con cualquier navegador moderno sin instalar dependencias externas ni exponer datos fuera de tu entorno local. Además, en tu computador local puedes guardar directamente la cadena generada en un archivo <code>reporte.svg</code> con <code>Path("reporte.svg").write_text(svg, encoding="utf-8")</code> y abrirlo en cualquier navegador o insertarlo en un documento HTML. Mantener separados los datos limpios de la función que construye el SVG te permite reutilizar el mismo generador para ventas, temperaturas o consumos mensuales sin duplicar lógica. Finalmente, comprueba siempre que tus barras de texto mantengan las columnas alineadas usando <code>ljust</code> para las etiquetas y <code>rjust</code> para las cifras numéricas, y que tus gráficos SVG usen un ancho proporcional fijo y colores contrastados para que cualquier persona pueda leer la información con comodidad y rapidez. Recuerda además acompañar siempre cada visualización con sus datos numéricos exactos para garantizar accesibilidad completa en cualquier lector de pantalla o consola, manteniendo el compromiso de claridad y accesibilidad en cada entrega y facilitando la lectura rápida de los resultados clave tanto para personas usuarias como para lectores de pantalla y terminales simples.</p>
<p>De este modo cada barra de texto o gráfico SVG mantiene escalas exactas, etiquetas seguras y lectura accesible en cualquier pantalla o terminal.</p>
<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> Con barras de texto escaladas de forma segura y protegidas contra máximo cero, ya tienes todo listo para generar el histograma por categoría del reporte final de <strong>Mini Banco v10</strong>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué debes comprobar antes de dividir <code>valor / max_val * ancho</code> al escalar una barra?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Protege el gráfico cuando todos los valores son cero."><input type="radio" name="mdatosl5q1" value="a" /> Que <code>max_val &gt; 0</code>; si es <code>0</code>, la barra mide <code>0</code> y evitas <code>ZeroDivisionError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: trabajamos con números reales o decimales."><input type="radio" name="mdatosl5q1" value="b" /> Que <code>valor</code> sea un número complejo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: una lista vacía también debe manejarse antes."><input type="radio" name="mdatosl5q1" value="c" /> Que la lista esté vacía sin comprobarla.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso WEB-L1: ¿por qué usar <code>html.escape(etiqueta)</code> al construir una cadena SVG?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Mantiene válido el documento SVG y evita inyecciones."><input type="radio" name="mdatosl5q2" value="a" /> Porque caracteres como <code>&amp;</code> o <code>&lt;</code> en los datos romperían la sintaxis XML del SVG.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo escapa caracteres especiales XML/HTML."><input type="radio" name="mdatosl5q2" value="b" /> Para convertir el SVG en archivo PNG.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el orden se controla con sorted()."><input type="radio" name="mdatosl5q2" value="c" /> Para ordenar las barras alfabéticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Por qué incluimos etiquetas <code>&lt;title&gt;</code>, <code>&lt;desc&gt;</code> y los valores numéricos junto al gráfico?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Todo gráfico debe tener alternativa textual accesible."><input type="radio" name="mdatosl5q3" value="a" /> Para garantizar accesibilidad (lectores de pantalla) y lectura exacta sin depender solo del dibujo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no se instala ninguna librería externa."><input type="radio" name="mdatosl5q3" value="b" /> Para instalar <code>matplotlib</code> automáticamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: todos los gráficos deben ser deterministas."><input type="radio" name="mdatosl5q3" value="c" /> Para activar aleatoriedad sin semilla.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa <code>ljust</code>, <code>rjust</code> y escalado proporcional para histogramas y barras en texto. (2) Protege siempre el escalado contra <code>max_val == 0</code>. (3) Genera gráficos SVG deterministas como cadenas XML con <code>html.escape()</code>. (4) Incluye siempre título, descripción y alternativa numérica accesible. (5) Todo funciona 100 % con la biblioteca estándar sin <code>matplotlib</code>.<br>
  <strong>Qué sigue:</strong> consulta la tabla de referencia en el <strong>Resumen de la Ruta de Datos</strong> y completa el reporte estadístico de <strong>Mini Banco v10</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-5-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-5-2"></div>
`
  },
  {
    id: "mdatos-resumen",
    title: "Resumen de la Ruta: Datos",
    isSub: false,
    html: `<h1>Resumen de la Ruta: Datos con la biblioteca estándar</h1>
<p>En esta ruta opcional aprendiste a pensar con datos —leer, limpiar, resumir, agrupar y visualizar— usando únicamente la biblioteca estándar de Python 3.12, sentando bases sólidas para trabajar luego con herramientas como <code>pandas</code>.</p>
<h2>Tabla maestra: pregunta sobre los datos → herramienta estándar</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Pregunta o tarea sobre los datos</th><th scope="col">Herramienta estándar</th><th scope="col">Cuidado clave</th></tr></thead>
  <tbody>
    <tr><td>Leer CSV con comas y comillas</td><td><code>csv.DictReader</code> + <code>io.StringIO</code></td><td>Nunca uses <code>split(",")</code>; valida celdas vacías antes de convertir.</td></tr>
    <tr><td>Sumar y restar dinero exacto</td><td><code>decimal.Decimal("...")</code></td><td>Construye desde <code>str</code>, nunca desde <code>float</code> binario.</td></tr>
    <tr><td>Normalizar categorías en español</td><td><code>unicodedata.normalize("NFD", ...)</code> + <code>.casefold()</code></td><td>Limpia espacios y tildes antes de agrupar o deduplicar.</td></tr>
    <tr><td>Valor típico resistente a extremos</td><td><code>statistics.median</code> y <code>quantiles</code></td><td>Acompaña siempre la media si hay valores atípicos; revisa listas vacías.</td></tr>
    <tr><td>Contar frecuencias y top N</td><td><code>collections.Counter</code></td><td>Desempata ordenando con <code>sorted(..., key=lambda p: (-p[1], p[0]))</code>.</td></tr>
    <tr><td>Acumular totales por clave o mes</td><td><code>collections.defaultdict</code></td><td>Itera sobre claves ordenadas con <code>sorted()</code>.</td></tr>
    <tr><td>Agrupar secuencias por clave</td><td><code>itertools.groupby</code></td><td>Ordena siempre por la misma clave antes de agrupar.</td></tr>
    <tr><td>Visualizar barras o histogramas</td><td>Texto alineado (<code>ljust</code>/<code>rjust</code>) o cadena SVG</td><td>Protege contra <code>max_val == 0</code>, usa <code>html.escape</code> y da alternativa textual.</td></tr>
    <tr><td>Muestras reproducibles</td><td><code>random.Random(42)</code></td><td>Fija siempre la semilla para obtener resultados idénticos.</td></tr>
  </tbody>
</table>
<h2>Buenas prácticas de análisis y honestidad estadística</h2>
<p>Todo conjunto de datos reales trae ruido: filas vacías, formatos erróneos, duplicados y etiquetas inconsistentes. Reporta siempre cuántas observaciones se descartaron y por qué motivo, evita el silencio de <code>except: pass</code> y recuerda que una correlación alta entre dos series nunca basta por sí sola para demostrar causalidad.</p>
<p>Además, recuerda que todos los datasets de esta ruta son datos de ejemplo inventados para practicar sin exponer información personal real, y que mantener semillas fijas y salidas ordenadas con <code>sorted()</code> garantiza reproducibilidad total.</p>
<p>Cuando más adelante migres a un entorno local con <code>pandas</code> o <code>matplotlib</code>, notarás que las operaciones tienen exactamente la misma lógica conceptual: leer con tipos explícitos, limpiar faltantes y duplicados dejando constancia de los descartes, resumir con media y mediana, agrupar por claves limpias y visualizar con escalas honestas y accesibles.</p>
<p>Por último, verifica siempre que tus funciones de resumen protejan las divisiones por cero y las listas vacías, que tus gráficos incluyan una alternativa en texto con las cifras exactas y que cada conjunto sintético usado en pruebas quede identificado como dato de ejemplo inventado y completamente reproducible en cualquier sistema operativo con Python 3.12 o superior instalado.</p>
<h2>Lista de verificación antes de pasar a Mini Banco v10</h2>
<ul>
  <li>Usas <code>csv.DictReader</code> / <code>DictWriter</code> y jamás <code>split(",")</code> sobre CSV.</li>
  <li>Usas <code>Decimal</code> para dinero y compruebas listas vacías antes de llamar a <code>statistics</code>.</li>
  <li>Tus gráficos incluyen los valores numéricos como alternativa accesible.</li>
</ul>
`
  },
  {
    id: "mdatos-proyecto-minibanco-v10",
    title: "Proyecto: Mini Banco v10 — Reporte estadístico del historial con Decimal",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v10 — Reporte estadístico del historial con <code>Decimal</code></h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 50 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mweb-proyecto-minibanco-v9">Mini Banco v9 (WEB)</a> y <a href="#mdatos-leccion-5">Visualizar sin librerías (DAT-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Ingestar un CSV de transacciones (con filas inválidas y duplicadas) usando <code>csv.DictReader</code> y <code>Decimal</code> sin abortar ni perder el conteo de descartes.</li>
      <li>Agrupar gastos por categoría y por mes, calcular media y mediana con <code>statistics</code> y detectar transacciones atípicas.</li>
      <li>Generar un histograma de texto alineado y exportar el resumen agregado a CSV con <code>csv.DictWriter</code> partiendo de v9.</li>
    </ul>
  </div>
</section>
<p>A lo largo de la evolución de Mini Banco construiste clases y propiedades (v1–v3), índices O(1) (v4), parser de extractos (v5), concurrencia (v6), SQLite (v7), CLI (v8) y API HTTP (v9). En <strong>Mini Banco v10</strong> cierras el ciclo añadiendo <strong>inteligencia de datos</strong> sobre el historial del banco usando exclusivamente la biblioteca estándar: limpieza auditable, métricas exactas con <code>Decimal</code>, detección de atípicos, histograma de texto y exportación CSV.</p>
<h2>1. Arquitectura v9 → v10 y etapas del proyecto</h2>
<p>Mini Banco v10 reutiliza los movimientos generados o almacenados por v7/v8/v9 sin modificar ninguno de sus nombres públicos. Toda la lógica de reporte trabaja sobre transacciones limpias con fecha <code>YYYY-MM</code>, categoría normalizada y monto exacto en <code>Decimal</code>:</p>
<ul>
  <li><strong>Etapa 1 (Guiada):</strong> ingestar transacciones desde CSV con <code>csv.DictReader</code> y <code>Decimal</code>, descartando filas con monto inválido y duplicados por <code>id_tx</code> y reportando el conteo exacto de descartes.</li>
  <li><strong>Etapa 2 (Aplicada):</strong> agrupar totales por categoría y por mes, calcular media y mediana de montos y listar los <code>id_tx</code> atípicos (<code>monto &gt; 2 * mediana</code>).</li>
  <li><strong>Etapa 3 (Reto):</strong> integrar el informe completo sobre un CSV con filas inválidas y duplicadas, dibujar el histograma de texto alineado por categoría y exportar el resumen a CSV.</li>
</ul>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si un historial limpio tiene montos <code>[1000, 1200, 1500, 1800, 12000]</code>, ¿cuál es la mediana y qué transacción supera el umbral atípico de <code>2 * mediana</code>?</p>
</details>
<h2>2. Demostración integrada con datos de ejemplo inventados</h2>
<div class="code-playground" data-filename="minibanco_v10_reporte_demo.py">
  <textarea class="code-editor" spellcheck="false">from collections import defaultdict
import csv
from decimal import Decimal, InvalidOperation
import io
import statistics

# Datos de ejemplo inventados de movimientos Mini Banco
csv_movs = """id_tx,fecha,categoria,monto
TX-1,2026-10-05,Alimentacion,4500.50
TX-2,2026-10-05,Alimentacion,4500.50
TX-1,2026-10-05,Alimentacion,4500.50
TX-3,2026-10-12,Transporte,1800.00
TX-4,2026-11-02,Salud,35000.00
TX-5,2026-11-08,Transporte,
"""

vistos = set()
validas = []
desc_fmt, desc_dup = 0, 0
for f in csv.DictReader(io.StringIO(csv_movs)):
    tid = f["id_tx"].strip()
    if tid in vistos:
        desc_dup += 1
        continue
    try:
        monto = Decimal(f["monto"].strip())
        if monto <= 0:
            raise InvalidOperation()
    except InvalidOperation:
        desc_fmt += 1
        continue
    vistos.add(tid)
    validas.append({"id_tx": tid, "mes": f["fecha"][:7], "cat": f["categoria"].strip(), "monto": monto})

por_cat = defaultdict(lambda: Decimal("0"))
for tx in validas:
    por_cat[tx["cat"]] += tx["monto"]

montos = [tx["monto"] for tx in validas]
mediana = statistics.median(montos)
atipicos = [tx["id_tx"] for tx in validas if tx["monto"] > 2 * mediana]
print(f"Validas: {len(validas)} | Desc formato: {desc_fmt} | Desc dup: {desc_dup}")
print(f"Media: {statistics.mean(montos):.2f} | Mediana: {mediana:.2f} | Atipicos: {atipicos}")
print("Por categoria:", {k: str(por_cat[k]) for k in sorted(por_cat)})</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Sumar montos con <code>float</code> antes de exportar el reporte bancario:</strong> acumular cientos de transacciones con <code>float</code> introduce decimales fantasma (<code>0.30000000000000004</code>); usa <code>Decimal</code> en todas las sumas y formatea con <code>:.2f</code>.
</div>
<h2>3. Exportación CSV y visualización en texto</h2>
<p>Para que el informe de Mini Banco v10 pueda abrirse tanto en consola como en una planilla de cálculo, genera dos salidas complementarias: un histograma de texto con barras alineadas por categoría y un archivo CSV ordenado alfabéticamente usando <code>csv.DictWriter(..., newline="")</code>.</p>
<div class="code-playground" data-filename="minibanco_v10_exportar_y_barras.py">
  <textarea class="code-editor" spellcheck="false">import csv
from decimal import Decimal
import io

totales = {"Alimentacion": Decimal("9001.00"), "Salud": Decimal("35000.00"), "Transporte": Decimal("1800.00")}
max_v = max(totales.values())
for cat in sorted(totales):
    n = round(float(totales[cat] / max_v) * 16) if max_v > 0 else 0
    print(f"{cat.ljust(13)} | {('#' * n).ljust(16)} | {totales[cat]:.2f}")

buf = io.StringIO()
w = csv.DictWriter(buf, fieldnames=["categoria", "total"], lineterminator="\\n")
w.writeheader()
for cat in sorted(totales):
    w.writerow({"categoria": cat, "total": f"{totales[cat]:.2f}"})
print("CSV exportado:\\n" + buf.getvalue().strip())</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Calcular <code>statistics.median</code> o <code>mean</code> cuando todas las filas del CSV fueron descartadas:</strong> si el archivo de entrada trae cero transacciones válidas, protege la llamada comprobando <code>if not validas:</code> antes de invocar a <code>statistics</code>.
</div>
<div class="code-playground" data-filename="minibanco_v10_vacio_seguro.py">
  <textarea class="code-editor" spellcheck="false">from decimal import Decimal
import statistics

def resumir_seguro(montos):
    if not montos:
        return {"cantidad": 0, "media": Decimal("0.00"), "mediana": Decimal("0.00")}
    return {"cantidad": len(montos), "media": statistics.mean(montos), "mediana": statistics.median(montos)}

print("Historial vacio:", resumir_seguro([]))</textarea>
</div>
<p>En el ejemplo anterior queda reflejada la importancia de validar antes de resumir: si todas las filas del archivo vienen vacías o corruptas, <code>resumir_seguro([])</code> devuelve conteo cero y valores decimales neutros en lugar de romperse con <code>StatisticsError</code>. Del mismo modo, en el exportador CSV fijamos <code>lineterminator="
"</code> o <code>newline=""</code> para que el archivo generado sea limpio y portable entre sistemas.</p>
<p>A continuación completarás las tres etapas del proyecto Mini Banco v10: primero la ingesta tolerante con conteo de descartes y <code>Decimal</code>; segundo el resumen por categoría, mes y detección de transacciones atípicas; y tercero el reporte integral con histograma de texto y exportación CSV sobre datos sucios con filas inválidas y duplicadas. Al finalizar, comprobarás cómo el módulo de datos se acopla limpiamente al historial existente de Mini Banco sin alterar ni una sola línea de las versiones anteriores. De hecho, puedes tomar el archivo CSV exportado por la CLI de Mini Banco v8 o las transacciones procesadas por la API de Mini Banco v9 y alimentar directamente estas funciones de análisis estadístico sin cambiar ni un solo nombre público del núcleo bancario. Esa continuidad demuestra cómo una arquitectura modular permite crecer desde la consola hasta SQL, la web y la ciencia de datos manteniendo intacta la base del sistema. Gracias a esta integración, cualquier reporte mensual o auditoría contable parte de datos validados, suma montos con exactitud decimal y entrega tanto salidas visuales en consola como archivos CSV listos para compartir o archivar en cualquier flujo de trabajo. Así cierras la evolución completa de Mini Banco integrando modelado de datos, persistencia, automatización, web y análisis estadístico con exactitud decimal y visualización clara en cualquier entorno de Python 3.12 sin depender de librerías externas ni instalaciones adicionales.</p>
<h2>Etapas del proyecto Mini Banco v10</h2>
<div class="exercise-mount" data-exercise-id="ej-mdatos-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mdatos-mb-3"></div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué Mini Banco v10 usa <code>Decimal</code> en lugar de <code>float</code> para sumar transacciones por categoría y mes?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Garantiza exactitud decimal en reportes financieros."><input type="radio" name="mdatosmbq1" value="a" /> Para evitar errores binarios de punto flotante (<code>0.1 + 0.2</code>) en sumas monetarias.</label>
  <label class="quiz-option" data-feedback="Incorrecto: csv entrega cadenas de texto."><input type="radio" name="mdatosmbq1" value="b" /> Porque <code>csv.DictReader</code> solo lee números <code>Decimal</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: InvalidOperation ayuda a detectar datos inválidos."><input type="radio" name="mdatosmbq1" value="c" /> Para desactivar las excepciones.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso DAT-L2: si un CSV trae 2 filas con monto vacío y 1 duplicada por <code>id_tx</code>, ¿qué debe hacer el informe de Mini Banco v10?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Mantiene trazabilidad total de la limpieza."><input type="radio" name="mdatosmbq2" value="a" /> Descartarlas sin modificar el resto y reportar exactamente cuántas se descartaron por formato y cuántas por duplicado.</label>
  <label class="quiz-option" data-feedback="Incorrecto: ocultaría los descartes."><input type="radio" name="mdatosmbq2" value="b" /> Detener todo con <code>except: pass</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: corrompería los totales reales."><input type="radio" name="mdatosmbq2" value="c" /> Inventar montos aleatorios.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué aportarían <code>pandas</code> y <code>matplotlib</code> al llevar este mismo análisis a un proyecto local en tu computador?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Lo aprendido aquí se transfiere directamente."><input type="radio" name="mdatosmbq3" value="a" /> <code>pandas</code> permitiría tablas vectorizadas (<code>DataFrame</code>) para millones de filas y <code>matplotlib</code> gráficos exportables a PNG/PDF sobre los mismos conceptos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: siempre hace falta limpiar y validar datos."><input type="radio" name="mdatosmbq3" value="b" /> Reemplazarían la necesidad de limpiar datos sucios.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los flotantes siguen siendo binarios en IEEE 754."><input type="radio" name="mdatosmbq3" value="c" /> Permitirían usar <code>float</code> sin redondeo binario.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v10):</strong><br>
  ☐ Ingesta CSV con <code>csv.DictReader</code> y <code>Decimal</code> reportando descartes por formato y duplicados.<br>
  ☐ Agrupa totales por categoría y por mes en orden determinista.<br>
  ☐ Calcula media, mediana y transacciones atípicas protegiendo listas vacías.<br>
  ☐ Genera histograma de texto alineado y exporta resumen a CSV.<br>
  <strong>Qué sigue:</strong> en tu computador (Python 3.12), cuando necesites procesar cientos de miles de filas o generar gráficos de publicación, podrás instalar <code>pandas</code> y <code>matplotlib</code> aplicando exactamente estos mismos conceptos de limpieza, agrupación y visualización honesta.
</div>
`
  },
];
