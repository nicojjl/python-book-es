window.MOD_DIAG_DATA = [
  {
    id: "mdiag-inicial",
    title: "Evaluación Diagnóstica Inicial (Orientativa)",
    isSub: false,
    v: 2,
    noCodeExercises: true,
    html: `<h1>Evaluación Diagnóstica Inicial (Orientativa)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m0-leccion-1">Ninguno (punto de entrada para ubicar tu nivel)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Identificar en qué módulo te conviene iniciar o retomar la lectura según tus conocimientos previos.</li>
      <li>Detectar brechas puntuales en fundamentos, POO, archivos, estilo pythónico o complejidad.</li>
      <li>Comprender cómo interpretar tu puntaje de manera orientativa sin considerarlo una certificación formal.</li>
    </ul>
  </div>
</section>
<p>¿Ya programaste algo antes o quieres saber exactamente desde qué módulo empezar el libro? Esta evaluación diagnóstica reúne <strong>16 preguntas breves</strong> que recorren desde aritmética y listas hasta POO, complejidad y expresiones regulares. Es una herramienta <strong>estrictamente orientativa</strong> (no es un examen oficial ni una certificación) pensada para ahorrarte tiempo y dirigirte directo a la lección adecuada.</p>
<h2>1. Cómo interpretar tu resultado orientativo</h2>
<p>Cada pregunta indica entre paréntesis la lección exacta donde se enseña ese tema. Responde sin adivinar y pulsa <strong>Comprobar respuestas</strong> al final del cuestionario para revisar la retroalimentación de cada alternativa:</p>
<ul>
  <li><strong>0–4 aciertos:</strong> empieza desde <a href="#m0-leccion-1">Módulo 0</a> o <a href="#m1-leccion-1">Módulo 1</a> para construir bases firmes paso a paso.</li>
  <li><strong>5–9 aciertos:</strong> ya manejas sintaxis inicial; revisa tus fallos puntuales y arranca en <a href="#m7-leccion-1">Módulo 7 (Funciones)</a> o <a href="#m8-leccion-1">Módulo 8 (POO)</a>.</li>
  <li><strong>10–13 aciertos:</strong> tienes buen dominio de Python base; continúa en <a href="#m13-leccion-1">Módulo 13 (Profesional)</a> o en las rutas opcionales.</li>
  <li><strong>14–16 aciertos:</strong> puedes ir directo a <a href="#m16-leccion-1">M16 (Algorítmico)</a>, <a href="#m17-leccion-1">M17–M18</a> o al <a href="#mportafolio-guia">Proyecto Final de Portafolio</a>.</li>
</ul>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Antes de empezar el cuestionario: si dudas entre dos opciones en una pregunta del diagnóstico, ¿conviene adivinar o marcar la que realmente entiendes para obtener una ubicación honesta?</p>
</details>
<div class="code-playground" data-filename="diag_calibracion_demo.py">
  <textarea class="code-editor" spellcheck="false">def recomendar_modulo(aciertos):
    if aciertos <= 4:
        return "M0 / M1 (Fundamentos desde cero)"
    if aciertos <= 9:
        return "M7 / M8 (Funciones y POO)"
    if aciertos <= 13:
        return "M13 (Nivel Profesional)"
    return "M16-M18 o Rutas y Portafolio"

for pts in (2, 7, 12, 15):
    print(f"{pts:2d}/16 -> {recomendar_modulo(pts)}")</textarea>
</div>
<h2>2. Trampas típicas que mide este diagnóstico</h2>
<p>Muchas preguntas del diagnóstico evalúan si conoces cómo responde Python 3.12 ante errores cotidianos de tipos y sintaxis en lugar de suponer comportamientos de otros lenguajes.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Suponer que <code>int("12.5")</code> trunca decimales automáticamente:</strong> en Python 3.12 lanzar <code>int("12.5")</code> falla con <code>ValueError: invalid literal for int() with base 10: '12.5'</code>; primero debes convertir a <code>float</code> o <code>Decimal</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Sumar texto con números sin convertir tipos:</strong> <code>"Total: " + 10</code> produce <code>TypeError: can only concatenate str (not "int") to str</code>.
</div>
<div class="code-playground" data-filename="diag_trampas_reales.py">
  <textarea class="code-editor" spellcheck="false">for fn in (lambda: int("12.5"), lambda: "Total: " + 10):
    try:
        fn()
    except (ValueError, TypeError) as err:
        print("Error real:", type(err).__name__, "->", err)</textarea>
</div>
<p>Fíjate en las dos excepciones reales mostradas arriba: Python 3.12 nunca convierte silenciosamente cadenas con punto decimal dentro de <code>int()</code> ni mezcla texto con enteros sin conversión explícita. Si al leer una pregunta del diagnóstico reconoces de inmediato por qué falla y sabes qué función usar para resolverlo, es una señal clara de que puedes avanzar al bloque siguiente; si en cambio dudas o te sorprende el resultado, conviene repasar la lección enlazada antes de saltar módulos.</p>
<p>Recuerda también que este cuestionario cubre únicamente nociones puntuales de sintaxis y modelos mentales; la verdadera práctica está en los ejercicios autocorregibles de cada capítulo y en los proyectos integradores de Mini Banco.</p>
<h2>3. Prueba rápida de tu entorno antes del cuestionario</h2>
<p>Ejecuta este último bloque para confirmar que el intérprete del navegador responde de manera determinista antes de completar las 16 preguntas de diagnóstico.</p>
<p>Cuando termines el cuestionario, no te preocupes si obtienes un puntaje intermedio: el objetivo del diagnóstico es detectar exactamente qué piezas te falta consolidar para que aproveches el libro sin repetir temas que ya dominas ni saltar conceptos fundamentales que luego necesitarás en proyectos más complejos. Tómate diez o quince minutos con tranquilidad y responde cada pregunta según lo que ya sabes hoy, sin presiones ni cronómetros estrictos, para obtener una ruta de estudio realista y útil.</p>
<div class="code-playground" data-filename="diag_entorno_listo.py">
  <textarea class="code-editor" spellcheck="false">import sys
print("Python en navegador listo:", sys.version.split()[0])
print("Ejemplo de comprension:", [n * n for n in range(1, 5)])</textarea>
</div>
<section class="quiz-container" aria-label="Cuestionario diagnóstico (16 preguntas)">
<h2>Cuestionario diagnóstico (16 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué imprime <code>print(2 + 3 * 4)</code> en Python? (<a href='#m1-leccion-2'>M1-L2</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: la multiplicación tiene prioridad sobre la suma (M1-L2)."><input type="radio" name="mdiagqq1" value="a" /> <code>14</code></label>
  <label class="quiz-option" data-feedback="Revisa la precedencia de operadores en M1-L2."><input type="radio" name="mdiagqq1" value="b" /> <code>20</code></label>
  <label class="quiz-option" data-feedback="Revisa las operaciones aritméticas básicas en M1-L2."><input type="radio" name="mdiagqq1" value="c" /> <code>24</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Si ejecutas <code>int('12.5')</code>, ¿qué ocurre? (<a href='#m2-leccion-1'>M2-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: int() no acepta punto decimal en cadena (M2-L1)."><input type="radio" name="mdiagqq2" value="a" /> <code>ValueError</code></label>
  <label class="quiz-option" data-feedback="Revisa conversión de tipos en M2-L1."><input type="radio" name="mdiagqq2" value="b" /> <code>12</code></label>
  <label class="quiz-option" data-feedback="Revisa int() frente a float() en M2-L1."><input type="radio" name="mdiagqq2" value="c" /> <code>12.5</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. En una lista <code>nums = [10, 20, 30]</code>, ¿qué devuelve <code>nums[-1]</code>? (<a href='#m3-leccion-1'>M3-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: los índices negativos cuentan desde el final (M3-L1)."><input type="radio" name="mdiagqq3" value="a" /> <code>30</code></label>
  <label class="quiz-option" data-feedback="Revisa indexación negativa en M3-L1."><input type="radio" name="mdiagqq3" value="b" /> <code>10</code></label>
  <label class="quiz-option" data-feedback="Revisa acceso por índice en M3-L1."><input type="radio" name="mdiagqq3" value="c" /> <code>IndexError</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. ¿Cuál es la diferencia clave entre <code>if/elif</code> y múltiples <code>if</code> seguidos? (<a href='#m4-leccion-1'>M4-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: las ramas elif son mutuamente excluyentes (M4-L1)."><input type="radio" name="mdiagqq4" value="a" /> Con <code>if/elif</code> se ejecuta como máximo una rama.</label>
  <label class="quiz-option" data-feedback="Revisa condicionales en M4-L1."><input type="radio" name="mdiagqq4" value="b" /> <code>elif</code> repite el bloque varias veces.</label>
  <label class="quiz-option" data-feedback="Revisa control de flujo en M4-L1."><input type="radio" name="mdiagqq4" value="c" /> No hay diferencia.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. ¿Cómo evitas <code>KeyError</code> al leer una clave opcional de un diccionario <code>d</code>? (<a href='#m5-leccion-1'>M5-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: .get() devuelve el valor por defecto si falta la clave (M5-L1)."><input type="radio" name="mdiagqq5" value="a" /> <code>d.get('clave', valor_defecto)</code></label>
  <label class="quiz-option" data-feedback="Revisa acceso seguro a diccionarios en M5-L1."><input type="radio" name="mdiagqq5" value="b" /> <code>d['clave']</code></label>
  <label class="quiz-option" data-feedback="Revisa métodos de dict en M5-L1."><input type="radio" name="mdiagqq5" value="c" /> <code>d.append('clave')</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Para qué sirve <code>break</code> dentro de un bucle <code>while</code>? (<a href='#m6-leccion-2'>M6-L2</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: break sale del bucle más interno (M6-L2)."><input type="radio" name="mdiagqq6" value="a" /> Termina el bucle inmediatamente.</label>
  <label class="quiz-option" data-feedback="Eso es continue; revisa M6-L2."><input type="radio" name="mdiagqq6" value="b" /> Salta solo la iteración actual.</label>
  <label class="quiz-option" data-feedback="Revisa bucles en M6-L2."><input type="radio" name="mdiagqq6" value="c" /> Reinicia el programa.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Qué devuelve una función en Python si no tiene sentencia <code>return</code>? (<a href='#m7-leccion-1'>M7-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: toda función sin return explícito retorna None (M7-L1)."><input type="radio" name="mdiagqq7" value="a" /> <code>None</code></label>
  <label class="quiz-option" data-feedback="Revisa funciones en M7-L1."><input type="radio" name="mdiagqq7" value="b" /> <code>0</code></label>
  <label class="quiz-option" data-feedback="Revisa retorno de funciones en M7-L1."><input type="radio" name="mdiagqq7" value="c" /> <code>False</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. En una subclase, ¿qué función llama al inicializador de la clase padre? (<a href='#m8-leccion-3'>M8-L3</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: super() delega en la clase base (M8-L3)."><input type="radio" name="mdiagqq8" value="a" /> <code>super().__init__(...)</code></label>
  <label class="quiz-option" data-feedback="Revisa herencia en M8-L3."><input type="radio" name="mdiagqq8" value="b" /> <code>self.parent()</code></label>
  <label class="quiz-option" data-feedback="Revisa POO en M8-L3."><input type="radio" name="mdiagqq8" value="c" /> <code>init_base()</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. ¿Por qué conviene abrir archivos con <code>with open(...) as f:</code>? (<a href='#m9-leccion-1'>M9-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: el gestor de contexto garantiza el cierre (M9-L1)."><input type="radio" name="mdiagqq9" value="a" /> Cierra el archivo automáticamente incluso si ocurre un error.</label>
  <label class="quiz-option" data-feedback="Revisa manejo de archivos en M9-L1."><input type="radio" name="mdiagqq9" value="b" /> Convierte el archivo en JSON.</label>
  <label class="quiz-option" data-feedback="Revisa M9-L1."><input type="radio" name="mdiagqq9" value="c" /> Evita tener que pasar la ruta.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. En <code>unittest</code>, ¿qué método verifica que dos valores son iguales? (<a href='#m10-leccion-1'>M10-L1</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: assertEqual reporta diferencias claras (M10-L1)."><input type="radio" name="mdiagqq10" value="a" /> <code>self.assertEqual(a, b)</code></label>
  <label class="quiz-option" data-feedback="Revisa unittest en M10-L1."><input type="radio" name="mdiagqq10" value="b" /> <code>self.check(a, b)</code></label>
  <label class="quiz-option" data-feedback="Revisa pruebas unitarias en M10-L1."><input type="radio" name="mdiagqq10" value="c" /> <code>print(a == b)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">11. ¿Qué produce <code>[x * 2 for x in range(3)]</code>? (<a href='#m11-leccion-2'>M11-L2</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: comprensión de lista sobre 0, 1 y 2 (M11-L2)."><input type="radio" name="mdiagqq11" value="a" /> <code>[0, 2, 4]</code></label>
  <label class="quiz-option" data-feedback="Recuerda que range(3) empieza en 0 (M11-L2)."><input type="radio" name="mdiagqq11" value="b" /> <code>[2, 4, 6]</code></label>
  <label class="quiz-option" data-feedback="Revisa comprensiones de lista en M11-L2."><input type="radio" name="mdiagqq11" value="c" /> <code>(0, 2, 4)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">12. ¿Qué palabra clave convierte una función en generador perezoso? (<a href='#m12-leccion-3'>M12-L3</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: yield produce valores bajo demanda (M12-L3)."><input type="radio" name="mdiagqq12" value="a" /> <code>yield</code></label>
  <label class="quiz-option" data-feedback="Revisa generadores en M12-L3."><input type="radio" name="mdiagqq12" value="b" /> <code>lambda</code></label>
  <label class="quiz-option" data-feedback="Revisa M12-L3."><input type="radio" name="mdiagqq12" value="c" /> <code>nonlocal</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">13. ¿Qué decorador reduce código repetitivo al definir clases de datos? (<a href='#m13-leccion-4'>M13-L4</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: genera __init__, __repr__ y __eq__ (M13-L4)."><input type="radio" name="mdiagqq13" value="a" /> <code>@dataclass</code></label>
  <label class="quiz-option" data-feedback="Revisa dataclasses en M13-L4."><input type="radio" name="mdiagqq13" value="b" /> <code>@staticmethod</code></label>
  <label class="quiz-option" data-feedback="Revisa M13-L4."><input type="radio" name="mdiagqq13" value="c" /> <code>@property</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">14. ¿Por qué se usa <code>Decimal</code> en lugar de <code>float</code> para montos monetarios? (<a href='#mdatos-leccion-1'>DAT-L1</a> / <a href='#m14-leccion-4'>M14-L4</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: aritmética decimal exacta en base 10."><input type="radio" name="mdiagqq14" value="a" /> Evita errores binarios como <code>0.1 + 0.2 = 0.30000000000000004</code>.</label>
  <label class="quiz-option" data-feedback="Revisa tipos numéricos para dinero."><input type="radio" name="mdiagqq14" value="b" /> No existe división en Decimal.</label>
  <label class="quiz-option" data-feedback="Revisa DAT-L1."><input type="radio" name="mdiagqq14" value="c" /> Es obligatorio para usar print().</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">15. ¿Cuál es la complejidad de buscar un elemento en un diccionario promedio frente a una lista? (<a href='#m16-leccion-2'>M16-L2</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: las tablas hash permiten acceso constante promedio (M16-L2)."><input type="radio" name="mdiagqq15" value="a" /> O(1) en diccionario vs O(n) en lista.</label>
  <label class="quiz-option" data-feedback="Revisa Big-O en M16-L2."><input type="radio" name="mdiagqq15" value="b" /> O(n^2) en diccionario vs O(1) en lista.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L2."><input type="radio" name="mdiagqq15" value="c" /> Ambas son O(log n).</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">16. En expresiones regulares, ¿qué hace <code>(?P&lt;monto&gt;\\d+)</code>? (<a href='#m17-leccion-3'>M17-L3</a>)</p>
  <label class="quiz-option" data-feedback="Correcto: nombra capturas para leerlas con claridad (M17-L3)."><input type="radio" name="mdiagqq16" value="a" /> Define un grupo con nombre <code>monto</code> accesible vía <code>.groupdict()</code>.</label>
  <label class="quiz-option" data-feedback="Revisa regex con nombre en M17-L3."><input type="radio" name="mdiagqq16" value="b" /> Borra todos los dígitos.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L3."><input type="radio" name="mdiagqq16" value="c" /> Ejecuta una corrutina asyncio.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Este diagnóstico orientativo de 16 preguntas ubica tu punto de partida ideal. (2) Cada pregunta enlaza a la lección exacta donde se enseña el tema. (3) No adivines al responder para obtener una recomendación útil. (4) No constituye una certificación formal ni mide habilidades de diseño abierto. (5) Puedes repetirlo tras completar un bloque para medir tu avance.<br>
  <strong>Qué sigue:</strong> dirígete al módulo recomendado en el índice o revisa los <strong>Exámenes Acumulativos</strong> en la sección de Evaluación.
</div>
`
  },
];

window.MOD_EXAM_DATA = [
  {
    id: "mexam-fundamentos",
    title: "Examen Acumulativo 1: Fundamentos (M1–M7)",
    isSub: false,
    v: 2,
    html: `<h1>Examen Acumulativo 1: Fundamentos (M1–M7)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m7-leccion-1">Bloque correspondiente</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Demostrar dominio integrado de los módulos del bloque respondiendo 10 preguntas conceptuales y resolviendo 2 ejercicios prácticos.</li>
      <li>Criterio explícito de aprobación: obtener <strong>≥ 8/10 aciertos</strong> en el cuestionario y <strong>2/2 ejercicios</strong> aprobados por el juez.</li>
      <li>Identificar cada error con su enlace de origen para repasar exactamente la lección necesaria.</li>
    </ul>
  </div>
</section>
<p>Este examen acumulativo reúne los conceptos clave del bloque en una sola evaluación práctica. El criterio de aprobación sugerido es alcanzar al menos <strong>8 de 10 respuestas correctas</strong> en el cuestionario y aprobar los <strong>2 ejercicios prácticos</strong> sin pistas desbloqueadas a la fuerza. Cada alternativa errónea incluye un enlace directo a la lección de origen.</p>
<h2>1. Repaso rápido de verificación</h2>
<p>Antes de iniciar el examen, recuerda que el juez verifica tanto la salida exacta como las reglas estructurales AST del bloque: no uses atajos prohibidos, no devuelvas respuestas precalculadas ni silencies errores con <code>except: pass</code>.</p>
<p>Puedes usar los dos bloques interactivos siguientes como borrador rápido para comprobar ideas antes de responder las preguntas y pasar a los ejercicios evaluados.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repruebas una pregunta del examen, ¿qué debes revisar primero según la retroalimentación?</p>
</details>
<div class="code-playground" data-filename="mexam-fundamentos_borrador_1.py">
  <textarea class="code-editor" spellcheck="false"># Borrador de verificacion rapida
aprobado = lambda aciertos, ejs: aciertos >= 8 and ejs == 2
print("8/10 + 2/2:", aprobado(8, 2))
print("7/10 + 2/2:", aprobado(7, 2))</textarea>
</div>
<p>Al resolver los ejercicios del examen, tómate un minuto para leer los casos de prueba visibles y anticipar qué casos borde podrían quedar ocultos: listas vacías, valores límite iguales al umbral, entradas con tipos inválidos o secuencias repetidas. Un código robusto no solo aprueba el primer ejemplo del enunciado, sino que mantiene sus invariantes limpias frente a cualquier entrada válida o inválida prevista en la especificación.</p>
<p>Ten en cuenta también cómo funciona la retroalimentación inmediata de las diez preguntas de selección múltiple: cada opción incorrecta te remite directamente al número de módulo y lección donde se explica ese concepto, para que no pierdas tiempo buscando en todo el libro qué necesitas reforzar.</p>
<h2>2. Trampas frecuentes del bloque</h2>
<p>Repasa estas dos trampas clásicas de Python 3.12 antes de enviar tus soluciones al juez.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Silenciar fallos con <code>except Exception: pass</code>:</strong> ocultar errores devuelve <code>None</code> y oculta fallos reales de datos o invariantes.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Precalcular resultados a mano:</strong> el analizador AST rechaza funciones que devuelven constantes en lugar de calcular sobre los parámetros.
</div>
<div class="code-playground" data-filename="mexam-fundamentos_trampa_demo.py">
  <textarea class="code-editor" spellcheck="false">try:
    int("no_numero")
except ValueError as err:
    print("Error real capturado explicitamente:", type(err).__name__)</textarea>
</div>
<div class="code-playground" data-filename="mexam-fundamentos_borrador_2.py">
  <textarea class="code-editor" spellcheck="false"># Espacio libre de pruebas para el examen
datos = [1, 2, 3, 4]
print("Suma verificada:", sum(datos))</textarea>
</div>
<p>Recuerda que aprobar este examen acumulativo con ocho o más aciertos y ambos ejercicios en verde confirma que dominas las herramientas del bloque y estás listo para avanzar al siguiente nivel o combinar lo aprendido en el proyecto de portafolio. Si alguna pregunta falla, anótala mentalmente o repásala luego usando el sistema de tarjetas espaciadas Leitner en la página de Competencias.</p>
<p>Por último, verifica que tu solución final en cada ejercicio práctico use identificadores claros en español sin tildes ni eñes, devuelva los valores mediante <code>return</code> cuando el enunciado lo pida y no dependa de variables globales ocultas ni de constantes escritas a mano.</p>
<p>Durante el desarrollo del examen, trabaja con calma leyendo cada enunciado de principio a fin antes de escribir la primera línea de código. Si un ejercicio práctico te devuelve un error de sintaxis o un rechazo del analizador AST, lee el mensaje completo con atención: te indicará exactamente qué regla estructural falta cumplir o qué caso de prueba falló, permitiéndote corregir tu enfoque sin perder tiempo.</p>
<p>Recuerda también que puedes guardar una copia de todo tu progreso —incluyendo lecciones completadas, ejercicios resueltos y tarjetas de repaso Leitner— en formato JSON local desde la página de Competencias y Respaldo en cualquier momento. Además, todos los ejercicios del examen están diseñados para ejecutarse de forma determinista y sin depender de recursos externos ni internet, de modo que puedas concentrarte únicamente en la lógica y la estructura de tu solución. Una vez que completes el cuestionario y ambos ejercicios prácticos, revisa el siguiente bloque del libro o consolida tu dominio integrando todo en el proyecto final de portafolio, aplicando pruebas unitarias, estructuras limpias y manejo explícito de errores en cada entrega profesional, verificando además tus casos borde con listas vacías, valores límite y entradas inesperadas antes de pasar al siguiente módulo.</p>
<section class="quiz-container" aria-label="Cuestionario del examen (10 preguntas)">
<h2>Cuestionario del examen (10 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué imprime <code>print(7 // 2, 7 % 2)</code>?</p>
  <label class="quiz-option" data-feedback="Correcto: división entera y módulo (M1-L2)."><input type="radio" name="mexamfundamentosq1" value="a" /> <code>3 1</code></label>
  <label class="quiz-option" data-feedback="Revisa // en M1-L2."><input type="radio" name="mexamfundamentosq1" value="b" /> <code>3.5 1</code></label>
  <label class="quiz-option" data-feedback="Revisa % en M1-L2."><input type="radio" name="mexamfundamentosq1" value="c" /> <code>3 0</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. ¿Qué tipo devuelve siempre <code>input()</code>?</p>
  <label class="quiz-option" data-feedback="Correcto: siempre cadena (M2-L1)."><input type="radio" name="mexamfundamentosq2" value="a" /> <code>str</code></label>
  <label class="quiz-option" data-feedback="Revisa input() en M2-L1."><input type="radio" name="mexamfundamentosq2" value="b" /> <code>int</code></label>
  <label class="quiz-option" data-feedback="Revisa M2-L1."><input type="radio" name="mexamfundamentosq2" value="c" /> <code>float</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué hace <code>lista.append([4, 5])</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M3-L2)."><input type="radio" name="mexamfundamentosq3" value="a" /> Agrega una sublista como un único elemento al final.</label>
  <label class="quiz-option" data-feedback="Eso es extend(); revisa M3-L2."><input type="radio" name="mexamfundamentosq3" value="b" /> Extiende con dos enteros separados.</label>
  <label class="quiz-option" data-feedback="Revisa M3-L2."><input type="radio" name="mexamfundamentosq3" value="c" /> Ordena la lista.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. ¿Cuándo se ejecuta la rama <code>else:</code> de un <code>if/elif/else</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M4-L1)."><input type="radio" name="mexamfundamentosq4" value="a" /> Solo si todas las condiciones anteriores fueron falsas.</label>
  <label class="quiz-option" data-feedback="Revisa M4-L1."><input type="radio" name="mexamfundamentosq4" value="b" /> Siempre al final.</label>
  <label class="quiz-option" data-feedback="Revisa M4-L1."><input type="radio" name="mexamfundamentosq4" value="c" /> Solo si el primer if fue verdadero.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. ¿Qué método recorre pares <code>(clave, valor)</code> de un diccionario?</p>
  <label class="quiz-option" data-feedback="Correcto (M5-L2)."><input type="radio" name="mexamfundamentosq5" value="a" /> <code>d.items()</code></label>
  <label class="quiz-option" data-feedback="Eso solo entrega claves (M5-L2)."><input type="radio" name="mexamfundamentosq5" value="b" /> <code>d.keys()</code></label>
  <label class="quiz-option" data-feedback="Eso solo entrega valores (M5-L2)."><input type="radio" name="mexamfundamentosq5" value="c" /> <code>d.values()</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Qué diferencia a <code>continue</code> de <code>break</code> en un bucle?</p>
  <label class="quiz-option" data-feedback="Correcto (M6-L2)."><input type="radio" name="mexamfundamentosq6" value="a" /> <code>continue</code> pasa a la siguiente iteración; <code>break</code> sale del bucle.</label>
  <label class="quiz-option" data-feedback="Revisa M6-L2."><input type="radio" name="mexamfundamentosq6" value="b" /> Ambos salen del bucle.</label>
  <label class="quiz-option" data-feedback="Revisa M6-L2."><input type="radio" name="mexamfundamentosq6" value="c" /> Ambos reinician el contador.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Por qué evitar <code>def f(items=[]):</code> con valor por defecto mutable?</p>
  <label class="quiz-option" data-feedback="Correcto (M7-L3)."><input type="radio" name="mexamfundamentosq7" value="a" /> Porque la misma lista se comparte entre llamadas sucesivas.</label>
  <label class="quiz-option" data-feedback="Revisa M7-L3."><input type="radio" name="mexamfundamentosq7" value="b" /> Porque Python prohíbe listas en funciones.</label>
  <label class="quiz-option" data-feedback="Revisa M7-L3."><input type="radio" name="mexamfundamentosq7" value="c" /> Porque convierte la lista en tupla.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. ¿Qué devuelve <code>'hola'.upper()</code> sin reasignar?</p>
  <label class="quiz-option" data-feedback="Correcto (M3-L1)."><input type="radio" name="mexamfundamentosq8" value="a" /> Una cadena nueva <code>'HOLA'</code>; los <code>str</code> son inmutables.</label>
  <label class="quiz-option" data-feedback="Los strings son inmutables (M3-L1)."><input type="radio" name="mexamfundamentosq8" value="b" /> Modifica la cadena original en sitio.</label>
  <label class="quiz-option" data-feedback="Revisa M3-L1."><input type="radio" name="mexamfundamentosq8" value="c" /> <code>None</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. ¿Cuál es la salida de <code>list(range(2, 7, 2))</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M6-L1)."><input type="radio" name="mexamfundamentosq9" value="a" /> <code>[2, 4, 6]</code></label>
  <label class="quiz-option" data-feedback="Revisa el límite exclusivo (M6-L1)."><input type="radio" name="mexamfundamentosq9" value="b" /> <code>[2, 4]</code></label>
  <label class="quiz-option" data-feedback="Revisa el paso 2 (M6-L1)."><input type="radio" name="mexamfundamentosq9" value="c" /> <code>[2, 3, 4, 5, 6]</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. Si una función imprime el resultado pero no tiene <code>return</code>, ¿qué pasa al asignarla a <code>x = f()</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M7-L1)."><input type="radio" name="mexamfundamentosq10" value="a" /> <code>x</code> vale <code>None</code>.</label>
  <label class="quiz-option" data-feedback="Revisa print vs return (M7-L1)."><input type="radio" name="mexamfundamentosq10" value="b" /> <code>x</code> recibe el texto impreso.</label>
  <label class="quiz-option" data-feedback="Revisa M7-L1."><input type="radio" name="mexamfundamentosq10" value="c" /> Lanza <code>SyntaxError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen y criterio:</strong> (1) Criterio de aprobación: ≥ 8/10 en el cuestionario y 2/2 ejercicios. (2) Cada error enlaza a su lección de origen. (3) Cero respuestas precalculadas. (4) Cero <code>except: pass</code>. (5) Registra tus tarjetas difíciles en el repaso espaciado Leitner.<br>
  <strong>Qué sigue:</strong> resuelve ambos ejercicios prácticos abajo y continúa con el siguiente bloque o la página de Competencias y Repaso Leitner.
</div>
<h2>Ejercicios prácticos del examen</h2>
<div class="exercise-mount" data-exercise-id="ej-mexam-fundamentos-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mexam-fundamentos-2"></div>
`
  },
  {
    id: "mexam-programador",
    title: "Examen Acumulativo 2: Programador (M8–M12)",
    isSub: false,
    v: 2,
    html: `<h1>Examen Acumulativo 2: Programador (M8–M12)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m12-leccion-1">Bloque correspondiente</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Demostrar dominio integrado de los módulos del bloque respondiendo 10 preguntas conceptuales y resolviendo 2 ejercicios prácticos.</li>
      <li>Criterio explícito de aprobación: obtener <strong>≥ 8/10 aciertos</strong> en el cuestionario y <strong>2/2 ejercicios</strong> aprobados por el juez.</li>
      <li>Identificar cada error con su enlace de origen para repasar exactamente la lección necesaria.</li>
    </ul>
  </div>
</section>
<p>Este examen acumulativo reúne los conceptos clave del bloque en una sola evaluación práctica. El criterio de aprobación sugerido es alcanzar al menos <strong>8 de 10 respuestas correctas</strong> en el cuestionario y aprobar los <strong>2 ejercicios prácticos</strong> sin pistas desbloqueadas a la fuerza. Cada alternativa errónea incluye un enlace directo a la lección de origen.</p>
<h2>1. Repaso rápido de verificación</h2>
<p>Antes de iniciar el examen, recuerda que el juez verifica tanto la salida exacta como las reglas estructurales AST del bloque: no uses atajos prohibidos, no devuelvas respuestas precalculadas ni silencies errores con <code>except: pass</code>.</p>
<p>Puedes usar los dos bloques interactivos siguientes como borrador rápido para comprobar ideas antes de responder las preguntas y pasar a los ejercicios evaluados.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repruebas una pregunta del examen, ¿qué debes revisar primero según la retroalimentación?</p>
</details>
<div class="code-playground" data-filename="mexam-programador_borrador_1.py">
  <textarea class="code-editor" spellcheck="false"># Borrador de verificacion rapida
aprobado = lambda aciertos, ejs: aciertos >= 8 and ejs == 2
print("8/10 + 2/2:", aprobado(8, 2))
print("7/10 + 2/2:", aprobado(7, 2))</textarea>
</div>
<p>Al resolver los ejercicios del examen, tómate un minuto para leer los casos de prueba visibles y anticipar qué casos borde podrían quedar ocultos: listas vacías, valores límite iguales al umbral, entradas con tipos inválidos o secuencias repetidas. Un código robusto no solo aprueba el primer ejemplo del enunciado, sino que mantiene sus invariantes limpias frente a cualquier entrada válida o inválida prevista en la especificación.</p>
<p>Ten en cuenta también cómo funciona la retroalimentación inmediata de las diez preguntas de selección múltiple: cada opción incorrecta te remite directamente al número de módulo y lección donde se explica ese concepto, para que no pierdas tiempo buscando en todo el libro qué necesitas reforzar.</p>
<h2>2. Trampas frecuentes del bloque</h2>
<p>Repasa estas dos trampas clásicas de Python 3.12 antes de enviar tus soluciones al juez.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Silenciar fallos con <code>except Exception: pass</code>:</strong> ocultar errores devuelve <code>None</code> y oculta fallos reales de datos o invariantes.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Precalcular resultados a mano:</strong> el analizador AST rechaza funciones que devuelven constantes en lugar de calcular sobre los parámetros.
</div>
<div class="code-playground" data-filename="mexam-programador_trampa_demo.py">
  <textarea class="code-editor" spellcheck="false">try:
    int("no_numero")
except ValueError as err:
    print("Error real capturado explicitamente:", type(err).__name__)</textarea>
</div>
<div class="code-playground" data-filename="mexam-programador_borrador_2.py">
  <textarea class="code-editor" spellcheck="false"># Espacio libre de pruebas para el examen
datos = [1, 2, 3, 4]
print("Suma verificada:", sum(datos))</textarea>
</div>
<p>Recuerda que aprobar este examen acumulativo con ocho o más aciertos y ambos ejercicios en verde confirma que dominas las herramientas del bloque y estás listo para avanzar al siguiente nivel o combinar lo aprendido en el proyecto de portafolio. Si alguna pregunta falla, anótala mentalmente o repásala luego usando el sistema de tarjetas espaciadas Leitner en la página de Competencias.</p>
<p>Por último, verifica que tu solución final en cada ejercicio práctico use identificadores claros en español sin tildes ni eñes, devuelva los valores mediante <code>return</code> cuando el enunciado lo pida y no dependa de variables globales ocultas ni de constantes escritas a mano.</p>
<p>Durante el desarrollo del examen, trabaja con calma leyendo cada enunciado de principio a fin antes de escribir la primera línea de código. Si un ejercicio práctico te devuelve un error de sintaxis o un rechazo del analizador AST, lee el mensaje completo con atención: te indicará exactamente qué regla estructural falta cumplir o qué caso de prueba falló, permitiéndote corregir tu enfoque sin perder tiempo.</p>
<p>Recuerda también que puedes guardar una copia de todo tu progreso —incluyendo lecciones completadas, ejercicios resueltos y tarjetas de repaso Leitner— en formato JSON local desde la página de Competencias y Respaldo en cualquier momento. Además, todos los ejercicios del examen están diseñados para ejecutarse de forma determinista y sin depender de recursos externos ni internet, de modo que puedas concentrarte únicamente en la lógica y la estructura de tu solución. Una vez que completes el cuestionario y ambos ejercicios prácticos, revisa el siguiente bloque del libro o consolida tu dominio integrando todo en el proyecto final de portafolio, aplicando pruebas unitarias, estructuras limpias y manejo explícito de errores en cada entrega profesional, verificando además tus casos borde con listas vacías, valores límite y entradas inesperadas antes de pasar al siguiente módulo.</p>
<section class="quiz-container" aria-label="Cuestionario del examen (10 preguntas)">
<h2>Cuestionario del examen (10 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. En POO, ¿qué representa <code>self</code> en un método de instancia?</p>
  <label class="quiz-option" data-feedback="Correcto (M8-L1)."><input type="radio" name="mexamprogramadorq1" value="a" /> La referencia a la instancia concreta sobre la que se llama el método.</label>
  <label class="quiz-option" data-feedback="Revisa clases en M8-L1."><input type="radio" name="mexamprogramadorq1" value="b" /> Una palabra reservada obligatoria para variables globales.</label>
  <label class="quiz-option" data-feedback="Revisa M8-L1."><input type="radio" name="mexamprogramadorq1" value="c" /> El nombre del módulo.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. ¿Qué bloque garantiza cerrar un archivo abierto incluso ante una excepción?</p>
  <label class="quiz-option" data-feedback="Correcto (M9-L1)."><input type="radio" name="mexamprogramadorq2" value="a" /> <code>with open(...) as f:</code></label>
  <label class="quiz-option" data-feedback="Revisa M9-L1."><input type="radio" name="mexamprogramadorq2" value="b" /> <code>try: open(...)</code> sin <code>finally</code>.</label>
  <label class="quiz-option" data-feedback="Revisa M9-L1."><input type="radio" name="mexamprogramadorq2" value="c" /> <code>except: pass</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué función de <code>json</code> convierte un diccionario de Python en cadena JSON?</p>
  <label class="quiz-option" data-feedback="Correcto (M9-L3)."><input type="radio" name="mexamprogramadorq3" value="a" /> <code>json.dumps(dicc)</code></label>
  <label class="quiz-option" data-feedback="loads() hace lo inverso (M9-L3)."><input type="radio" name="mexamprogramadorq3" value="b" /> <code>json.loads(dicc)</code></label>
  <label class="quiz-option" data-feedback="str() usa comillas simples no válidas en JSON (M9-L3)."><input type="radio" name="mexamprogramadorq3" value="c" /> <code>str(dicc)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. En <code>unittest</code>, ¿qué verifica <code>with self.assertRaises(ValueError):</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M10-L2)."><input type="radio" name="mexamprogramadorq4" value="a" /> Que el bloque lance exactamente <code>ValueError</code>.</label>
  <label class="quiz-option" data-feedback="Revisa M10-L2."><input type="radio" name="mexamprogramadorq4" value="b" /> Que el bloque no lance ningún error.</label>
  <label class="quiz-option" data-feedback="Revisa M10-L2."><input type="radio" name="mexamprogramadorq4" value="c" /> Que el programa termine con código 0.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. ¿Qué devuelve <code>list(enumerate(['a', 'b'], start=1))</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M11-L1)."><input type="radio" name="mexamprogramadorq5" value="a" /> <code>[(1, 'a'), (2, 'b')]</code></label>
  <label class="quiz-option" data-feedback="Revisa start=1 en M11-L1."><input type="radio" name="mexamprogramadorq5" value="b" /> <code>[(0, 'a'), (1, 'b')]</code></label>
  <label class="quiz-option" data-feedback="Revisa enumerate en M11-L1."><input type="radio" name="mexamprogramadorq5" value="c" /> <code>['a', 'b']</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Qué ventaja tiene usar un conjunto (<code>set</code>) para comprobar pertenencia <code>x in s</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M11-L3)."><input type="radio" name="mexamprogramadorq6" value="a" /> Es mucho más rápido que buscar en una lista grande.</label>
  <label class="quiz-option" data-feedback="Los sets no garantizan orden (M11-L3)."><input type="radio" name="mexamprogramadorq6" value="b" /> Mantiene orden de inserción estricto.</label>
  <label class="quiz-option" data-feedback="Los sets eliminan duplicados (M11-L3)."><input type="radio" name="mexamprogramadorq6" value="c" /> Permite duplicados.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Para qué sirve <code>nonlocal</code> dentro de una función anidada?</p>
  <label class="quiz-option" data-feedback="Correcto (M12-L2)."><input type="radio" name="mexamprogramadorq7" value="a" /> Permite reasignar una variable de la función envolvente.</label>
  <label class="quiz-option" data-feedback="Eso es global (M12-L2)."><input type="radio" name="mexamprogramadorq7" value="b" /> Crea una variable global del módulo.</label>
  <label class="quiz-option" data-feedback="Revisa M12-L2."><input type="radio" name="mexamprogramadorq7" value="c" /> Detiene un generador.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. ¿Qué hace un decorador como <code>@medir</code> sobre una función <code>f</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M12-L4)."><input type="radio" name="mexamprogramadorq8" value="a" /> Envuelve <code>f</code> devolviendo una función modificada sin alterar sus llamadas.</label>
  <label class="quiz-option" data-feedback="Revisa decoradores en M12-L4."><input type="radio" name="mexamprogramadorq8" value="b" /> Elimina los parámetros de <code>f</code>.</label>
  <label class="quiz-option" data-feedback="Revisa M12-L4."><input type="radio" name="mexamprogramadorq8" value="c" /> Convierte <code>f</code> en clase.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. ¿Por qué un generador con <code>yield</code> ahorra memoria frente a una lista completa?</p>
  <label class="quiz-option" data-feedback="Correcto (M12-L3)."><input type="radio" name="mexamprogramadorq9" value="a" /> Calcula y entrega un elemento a la vez bajo demanda.</label>
  <label class="quiz-option" data-feedback="Revisa M12-L3."><input type="radio" name="mexamprogramadorq9" value="b" /> Comprime los datos en disco.</label>
  <label class="quiz-option" data-feedback="Revisa M12-L3."><input type="radio" name="mexamprogramadorq9" value="c" /> Usa menos líneas de texto.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. ¿Qué hace <code>zip(['A', 'B'], [10, 20])</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M11-L1)."><input type="radio" name="mexamprogramadorq10" value="a" /> Empareja elementos por posición: <code>('A', 10), ('B', 20)</code>.</label>
  <label class="quiz-option" data-feedback="Revisa zip() en M11-L1."><input type="radio" name="mexamprogramadorq10" value="b" /> Crea un archivo comprimido.</label>
  <label class="quiz-option" data-feedback="Revisa M11-L1."><input type="radio" name="mexamprogramadorq10" value="c" /> Concatena ambas listas.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen y criterio:</strong> (1) Criterio de aprobación: ≥ 8/10 en el cuestionario y 2/2 ejercicios. (2) Cada error enlaza a su lección de origen. (3) Cero respuestas precalculadas. (4) Cero <code>except: pass</code>. (5) Registra tus tarjetas difíciles en el repaso espaciado Leitner.<br>
  <strong>Qué sigue:</strong> resuelve ambos ejercicios prácticos abajo y continúa con el siguiente bloque o la página de Competencias y Repaso Leitner.
</div>
<h2>Ejercicios prácticos del examen</h2>
<div class="exercise-mount" data-exercise-id="ej-mexam-programador-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mexam-programador-2"></div>
`
  },
  {
    id: "mexam-profesional",
    title: "Examen Acumulativo 3: Profesional (M13–M15)",
    isSub: false,
    v: 2,
    html: `<h1>Examen Acumulativo 3: Profesional (M13–M15)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m15-leccion-1">Bloque correspondiente</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Demostrar dominio integrado de los módulos del bloque respondiendo 10 preguntas conceptuales y resolviendo 2 ejercicios prácticos.</li>
      <li>Criterio explícito de aprobación: obtener <strong>≥ 8/10 aciertos</strong> en el cuestionario y <strong>2/2 ejercicios</strong> aprobados por el juez.</li>
      <li>Identificar cada error con su enlace de origen para repasar exactamente la lección necesaria.</li>
    </ul>
  </div>
</section>
<p>Este examen acumulativo reúne los conceptos clave del bloque en una sola evaluación práctica. El criterio de aprobación sugerido es alcanzar al menos <strong>8 de 10 respuestas correctas</strong> en el cuestionario y aprobar los <strong>2 ejercicios prácticos</strong> sin pistas desbloqueadas a la fuerza. Cada alternativa errónea incluye un enlace directo a la lección de origen.</p>
<h2>1. Repaso rápido de verificación</h2>
<p>Antes de iniciar el examen, recuerda que el juez verifica tanto la salida exacta como las reglas estructurales AST del bloque: no uses atajos prohibidos, no devuelvas respuestas precalculadas ni silencies errores con <code>except: pass</code>.</p>
<p>Puedes usar los dos bloques interactivos siguientes como borrador rápido para comprobar ideas antes de responder las preguntas y pasar a los ejercicios evaluados.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repruebas una pregunta del examen, ¿qué debes revisar primero según la retroalimentación?</p>
</details>
<div class="code-playground" data-filename="mexam-profesional_borrador_1.py">
  <textarea class="code-editor" spellcheck="false"># Borrador de verificacion rapida
aprobado = lambda aciertos, ejs: aciertos >= 8 and ejs == 2
print("8/10 + 2/2:", aprobado(8, 2))
print("7/10 + 2/2:", aprobado(7, 2))</textarea>
</div>
<p>Al resolver los ejercicios del examen, tómate un minuto para leer los casos de prueba visibles y anticipar qué casos borde podrían quedar ocultos: listas vacías, valores límite iguales al umbral, entradas con tipos inválidos o secuencias repetidas. Un código robusto no solo aprueba el primer ejemplo del enunciado, sino que mantiene sus invariantes limpias frente a cualquier entrada válida o inválida prevista en la especificación.</p>
<p>Ten en cuenta también cómo funciona la retroalimentación inmediata de las diez preguntas de selección múltiple: cada opción incorrecta te remite directamente al número de módulo y lección donde se explica ese concepto, para que no pierdas tiempo buscando en todo el libro qué necesitas reforzar.</p>
<h2>2. Trampas frecuentes del bloque</h2>
<p>Repasa estas dos trampas clásicas de Python 3.12 antes de enviar tus soluciones al juez.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Silenciar fallos con <code>except Exception: pass</code>:</strong> ocultar errores devuelve <code>None</code> y oculta fallos reales de datos o invariantes.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Precalcular resultados a mano:</strong> el analizador AST rechaza funciones que devuelven constantes en lugar de calcular sobre los parámetros.
</div>
<div class="code-playground" data-filename="mexam-profesional_trampa_demo.py">
  <textarea class="code-editor" spellcheck="false">try:
    int("no_numero")
except ValueError as err:
    print("Error real capturado explicitamente:", type(err).__name__)</textarea>
</div>
<div class="code-playground" data-filename="mexam-profesional_borrador_2.py">
  <textarea class="code-editor" spellcheck="false"># Espacio libre de pruebas para el examen
datos = [1, 2, 3, 4]
print("Suma verificada:", sum(datos))</textarea>
</div>
<p>Recuerda que aprobar este examen acumulativo con ocho o más aciertos y ambos ejercicios en verde confirma que dominas las herramientas del bloque y estás listo para avanzar al siguiente nivel o combinar lo aprendido en el proyecto de portafolio. Si alguna pregunta falla, anótala mentalmente o repásala luego usando el sistema de tarjetas espaciadas Leitner en la página de Competencias.</p>
<p>Por último, verifica que tu solución final en cada ejercicio práctico use identificadores claros en español sin tildes ni eñes, devuelva los valores mediante <code>return</code> cuando el enunciado lo pida y no dependa de variables globales ocultas ni de constantes escritas a mano.</p>
<p>Durante el desarrollo del examen, trabaja con calma leyendo cada enunciado de principio a fin antes de escribir la primera línea de código. Si un ejercicio práctico te devuelve un error de sintaxis o un rechazo del analizador AST, lee el mensaje completo con atención: te indicará exactamente qué regla estructural falta cumplir o qué caso de prueba falló, permitiéndote corregir tu enfoque sin perder tiempo.</p>
<p>Recuerda también que puedes guardar una copia de todo tu progreso —incluyendo lecciones completadas, ejercicios resueltos y tarjetas de repaso Leitner— en formato JSON local desde la página de Competencias y Respaldo en cualquier momento. Además, todos los ejercicios del examen están diseñados para ejecutarse de forma determinista y sin depender de recursos externos ni internet, de modo que puedas concentrarte únicamente en la lógica y la estructura de tu solución. Una vez que completes el cuestionario y ambos ejercicios prácticos, revisa el siguiente bloque del libro o consolida tu dominio integrando todo en el proyecto final de portafolio, aplicando pruebas unitarias, estructuras limpias y manejo explícito de errores en cada entrega profesional, verificando además tus casos borde con listas vacías, valores límite y entradas inesperadas antes de pasar al siguiente módulo.</p>
<section class="quiz-container" aria-label="Cuestionario del examen (10 preguntas)">
<h2>Cuestionario del examen (10 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué método especial permite comparar objetos con <code>&lt;</code> para ordenarlos?</p>
  <label class="quiz-option" data-feedback="Correcto (M13-L1)."><input type="radio" name="mexamprofesionalq1" value="a" /> <code>__lt__(self, otro)</code></label>
  <label class="quiz-option" data-feedback="Revisa métodos especiales en M13-L1."><input type="radio" name="mexamprofesionalq1" value="b" /> <code>__str__(self)</code></label>
  <label class="quiz-option" data-feedback="Revisa M13-L1."><input type="radio" name="mexamprofesionalq1" value="c" /> <code>__len__(self)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. ¿Qué logra <code>@property</code> junto a <code>@prop.setter</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M13-L2)."><input type="radio" name="mexamprofesionalq2" value="a" /> Validar asignaciones manteniendo sintaxis de atributo.</label>
  <label class="quiz-option" data-feedback="Revisa propiedades en M13-L2."><input type="radio" name="mexamprofesionalq2" value="b" /> Ocultar todos los errores.</label>
  <label class="quiz-option" data-feedback="Revisa M13-L2."><input type="radio" name="mexamprofesionalq2" value="c" /> Hacer la clase abstracta.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Para qué se define <code>__slots__</code> en una clase con millones de instancias?</p>
  <label class="quiz-option" data-feedback="Correcto (M13-L5)."><input type="radio" name="mexamprofesionalq3" value="a" /> Reduce memoria evitando crear un diccionario <code>__dict__</code> por instancia.</label>
  <label class="quiz-option" data-feedback="Revisa __slots__ en M13-L5."><input type="radio" name="mexamprofesionalq3" value="b" /> Permite herencia múltiple automática.</label>
  <label class="quiz-option" data-feedback="Revisa M13-L5."><input type="radio" name="mexamprofesionalq3" value="c" /> Serializa a JSON.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. ¿Qué garantiza <code>@dataclass(frozen=True)</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M13-L4)."><input type="radio" name="mexamprofesionalq4" value="a" /> Instancias inmutables y hashables si sus campos lo son.</label>
  <label class="quiz-option" data-feedback="Revisa frozen=True en M13-L4."><input type="radio" name="mexamprofesionalq4" value="b" /> Que los campos puedan mutarse libremente.</label>
  <label class="quiz-option" data-feedback="Revisa M13-L4."><input type="radio" name="mexamprofesionalq4" value="c" /> Que la clase no tenga __init__.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. Al abrir un archivo CSV en escritura, ¿por qué se pasa <code>newline=''</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M14-L4)."><input type="radio" name="mexamprofesionalq5" value="a" /> Evita filas en blanco dobles en Windows.</label>
  <label class="quiz-option" data-feedback="Revisa M14-L4."><input type="radio" name="mexamprofesionalq5" value="b" /> Borra la cabecera.</label>
  <label class="quiz-option" data-feedback="Revisa M14-L4."><input type="radio" name="mexamprofesionalq5" value="c" /> Cifra el CSV.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Qué módulo estándar parsea archivos <code>pyproject.toml</code> desde Python 3.11?</p>
  <label class="quiz-option" data-feedback="Correcto (M15-L1)."><input type="radio" name="mexamprofesionalq6" value="a" /> <code>tomllib</code></label>
  <label class="quiz-option" data-feedback="Revisa M15-L1."><input type="radio" name="mexamprofesionalq6" value="b" /> <code>csv</code></label>
  <label class="quiz-option" data-feedback="Revisa M15-L1."><input type="radio" name="mexamprofesionalq6" value="c" /> <code>sqlite3</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Qué ventaja ofrece <code>logging</code> frente a usar <code>print()</code> en producción?</p>
  <label class="quiz-option" data-feedback="Correcto (M14-L3)."><input type="radio" name="mexamprofesionalq7" value="a" /> Soporta niveles (INFO, WARNING, ERROR), formatos y múltiples destinos.</label>
  <label class="quiz-option" data-feedback="Revisa logging en M14-L3."><input type="radio" name="mexamprofesionalq7" value="b" /> Es más corto de escribir.</label>
  <label class="quiz-option" data-feedback="Revisa M14-L3."><input type="radio" name="mexamprofesionalq7" value="c" /> Elimina errores de sintaxis.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. ¿Qué hace <code>raise ErrorNegocio('detalle') from err</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M14-L1)."><input type="radio" name="mexamprofesionalq8" value="a" /> Encadena la causa original preservando el contexto del fallo.</label>
  <label class="quiz-option" data-feedback="Revisa encadenamiento en M14-L1."><input type="radio" name="mexamprofesionalq8" value="b" /> Ignora la excepción.</label>
  <label class="quiz-option" data-feedback="Revisa M14-L1."><input type="radio" name="mexamprofesionalq8" value="c" /> Convierte el error en warning.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. ¿Por qué fijar versiones exactas (<code>==</code>) en un entorno profesional?</p>
  <label class="quiz-option" data-feedback="Correcto (M15-L1)."><input type="radio" name="mexamprofesionalq9" value="a" /> Asegura builds reproducibles sin roturas inesperadas por actualizaciones.</label>
  <label class="quiz-option" data-feedback="Revisa M15-L1."><input type="radio" name="mexamprofesionalq9" value="b" /> Impide usar Git.</label>
  <label class="quiz-option" data-feedback="Revisa M15-L1."><input type="radio" name="mexamprofesionalq9" value="c" /> Acelera la CPU.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. ¿Qué comprueba una anotación de tipo como <code>def total(x: int) -&gt; int:</code> en tiempo de ejecución?</p>
  <label class="quiz-option" data-feedback="Correcto (M15-L3)."><input type="radio" name="mexamprofesionalq10" value="a" /> No detiene la ejecución por sí sola; documenta y permite chequeo estático.</label>
  <label class="quiz-option" data-feedback="Python no fuerza tipos en runtime (M15-L3)."><input type="radio" name="mexamprofesionalq10" value="b" /> Lanza TypeError automático si pasas float.</label>
  <label class="quiz-option" data-feedback="Revisa M15-L3."><input type="radio" name="mexamprofesionalq10" value="c" /> Compila a binario.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen y criterio:</strong> (1) Criterio de aprobación: ≥ 8/10 en el cuestionario y 2/2 ejercicios. (2) Cada error enlaza a su lección de origen. (3) Cero respuestas precalculadas. (4) Cero <code>except: pass</code>. (5) Registra tus tarjetas difíciles en el repaso espaciado Leitner.<br>
  <strong>Qué sigue:</strong> resuelve ambos ejercicios prácticos abajo y continúa con el siguiente bloque o la página de Competencias y Repaso Leitner.
</div>
<h2>Ejercicios prácticos del examen</h2>
<div class="exercise-mount" data-exercise-id="ej-mexam-profesional-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mexam-profesional-2"></div>
`
  },
  {
    id: "mexam-algoritmico",
    title: "Examen Acumulativo 4: Algorítmico (M16)",
    isSub: false,
    v: 2,
    html: `<h1>Examen Acumulativo 4: Algorítmico (M16)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m16-leccion-1">Bloque correspondiente</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Demostrar dominio integrado de los módulos del bloque respondiendo 10 preguntas conceptuales y resolviendo 2 ejercicios prácticos.</li>
      <li>Criterio explícito de aprobación: obtener <strong>≥ 8/10 aciertos</strong> en el cuestionario y <strong>2/2 ejercicios</strong> aprobados por el juez.</li>
      <li>Identificar cada error con su enlace de origen para repasar exactamente la lección necesaria.</li>
    </ul>
  </div>
</section>
<p>Este examen acumulativo reúne los conceptos clave del bloque en una sola evaluación práctica. El criterio de aprobación sugerido es alcanzar al menos <strong>8 de 10 respuestas correctas</strong> en el cuestionario y aprobar los <strong>2 ejercicios prácticos</strong> sin pistas desbloqueadas a la fuerza. Cada alternativa errónea incluye un enlace directo a la lección de origen.</p>
<h2>1. Repaso rápido de verificación</h2>
<p>Antes de iniciar el examen, recuerda que el juez verifica tanto la salida exacta como las reglas estructurales AST del bloque: no uses atajos prohibidos, no devuelvas respuestas precalculadas ni silencies errores con <code>except: pass</code>.</p>
<p>Puedes usar los dos bloques interactivos siguientes como borrador rápido para comprobar ideas antes de responder las preguntas y pasar a los ejercicios evaluados.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repruebas una pregunta del examen, ¿qué debes revisar primero según la retroalimentación?</p>
</details>
<div class="code-playground" data-filename="mexam-algoritmico_borrador_1.py">
  <textarea class="code-editor" spellcheck="false"># Borrador de verificacion rapida
aprobado = lambda aciertos, ejs: aciertos >= 8 and ejs == 2
print("8/10 + 2/2:", aprobado(8, 2))
print("7/10 + 2/2:", aprobado(7, 2))</textarea>
</div>
<p>Al resolver los ejercicios del examen, tómate un minuto para leer los casos de prueba visibles y anticipar qué casos borde podrían quedar ocultos: listas vacías, valores límite iguales al umbral, entradas con tipos inválidos o secuencias repetidas. Un código robusto no solo aprueba el primer ejemplo del enunciado, sino que mantiene sus invariantes limpias frente a cualquier entrada válida o inválida prevista en la especificación.</p>
<p>Ten en cuenta también cómo funciona la retroalimentación inmediata de las diez preguntas de selección múltiple: cada opción incorrecta te remite directamente al número de módulo y lección donde se explica ese concepto, para que no pierdas tiempo buscando en todo el libro qué necesitas reforzar.</p>
<h2>2. Trampas frecuentes del bloque</h2>
<p>Repasa estas dos trampas clásicas de Python 3.12 antes de enviar tus soluciones al juez.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Silenciar fallos con <code>except Exception: pass</code>:</strong> ocultar errores devuelve <code>None</code> y oculta fallos reales de datos o invariantes.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Precalcular resultados a mano:</strong> el analizador AST rechaza funciones que devuelven constantes en lugar de calcular sobre los parámetros.
</div>
<div class="code-playground" data-filename="mexam-algoritmico_trampa_demo.py">
  <textarea class="code-editor" spellcheck="false">try:
    int("no_numero")
except ValueError as err:
    print("Error real capturado explicitamente:", type(err).__name__)</textarea>
</div>
<div class="code-playground" data-filename="mexam-algoritmico_borrador_2.py">
  <textarea class="code-editor" spellcheck="false"># Espacio libre de pruebas para el examen
datos = [1, 2, 3, 4]
print("Suma verificada:", sum(datos))</textarea>
</div>
<p>Recuerda que aprobar este examen acumulativo con ocho o más aciertos y ambos ejercicios en verde confirma que dominas las herramientas del bloque y estás listo para avanzar al siguiente nivel o combinar lo aprendido en el proyecto de portafolio. Si alguna pregunta falla, anótala mentalmente o repásala luego usando el sistema de tarjetas espaciadas Leitner en la página de Competencias.</p>
<p>Por último, verifica que tu solución final en cada ejercicio práctico use identificadores claros en español sin tildes ni eñes, devuelva los valores mediante <code>return</code> cuando el enunciado lo pida y no dependa de variables globales ocultas ni de constantes escritas a mano.</p>
<p>Durante el desarrollo del examen, trabaja con calma leyendo cada enunciado de principio a fin antes de escribir la primera línea de código. Si un ejercicio práctico te devuelve un error de sintaxis o un rechazo del analizador AST, lee el mensaje completo con atención: te indicará exactamente qué regla estructural falta cumplir o qué caso de prueba falló, permitiéndote corregir tu enfoque sin perder tiempo.</p>
<p>Recuerda también que puedes guardar una copia de todo tu progreso —incluyendo lecciones completadas, ejercicios resueltos y tarjetas de repaso Leitner— en formato JSON local desde la página de Competencias y Respaldo en cualquier momento. Además, todos los ejercicios del examen están diseñados para ejecutarse de forma determinista y sin depender de recursos externos ni internet, de modo que puedas concentrarte únicamente en la lógica y la estructura de tu solución. Una vez que completes el cuestionario y ambos ejercicios prácticos, revisa el siguiente bloque del libro o consolida tu dominio integrando todo en el proyecto final de portafolio, aplicando pruebas unitarias, estructuras limpias y manejo explícito de errores en cada entrega profesional, verificando además tus casos borde con listas vacías, valores límite y entradas inesperadas antes de pasar al siguiente módulo.</p>
<section class="quiz-container" aria-label="Cuestionario del examen (10 preguntas)">
<h2>Cuestionario del examen (10 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Cuál es la complejidad temporal de la búsqueda binaria sobre una lista ordenada de tamaño <code>n</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L2)."><input type="radio" name="mexamalgoritmicoq1" value="a" /> <code>O(log n)</code></label>
  <label class="quiz-option" data-feedback="Eso es búsqueda lineal (M16-L2)."><input type="radio" name="mexamalgoritmicoq1" value="b" /> <code>O(n)</code></label>
  <label class="quiz-option" data-feedback="Revisa M16-L2."><input type="radio" name="mexamalgoritmicoq1" value="c" /> <code>O(n^2)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. ¿Qué estructura sigue el principio LIFO (último en entrar, primero en salir)?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L3)."><input type="radio" name="mexamalgoritmicoq2" value="a" /> Pila (stack).</label>
  <label class="quiz-option" data-feedback="La cola es FIFO (M16-L3)."><input type="radio" name="mexamalgoritmicoq2" value="b" /> Cola (queue).</label>
  <label class="quiz-option" data-feedback="Revisa M16-L3."><input type="radio" name="mexamalgoritmicoq2" value="c" /> Grafo.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Por qué <code>list.pop(0)</code> es ineficiente en colas grandes frente a <code>collections.deque.popleft()</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L3)."><input type="radio" name="mexamalgoritmicoq3" value="a" /> <code>pop(0)</code> desplaza todos los elementos (<code>O(n)</code>) mientras <code>popleft()</code> es <code>O(1)</code>.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L3."><input type="radio" name="mexamalgoritmicoq3" value="b" /> <code>pop(0)</code> borra el último elemento.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L3."><input type="radio" name="mexamalgoritmicoq3" value="c" /> <code>deque</code> no permite strings.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. ¿Qué condición es obligatoria en toda función recursiva para evitar desbordamiento de pila?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L4)."><input type="radio" name="mexamalgoritmicoq4" value="a" /> Un caso base que detenga las llamadas acercándose en cada paso.</label>
  <label class="quiz-option" data-feedback="Revisa recursión en M16-L4."><input type="radio" name="mexamalgoritmicoq4" value="b" /> Usar un bucle while True.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L4."><input type="radio" name="mexamalgoritmicoq4" value="c" /> Importar random.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. ¿Qué orden de complejidad tiene Merge Sort en el peor caso?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L5)."><input type="radio" name="mexamalgoritmicoq5" value="a" /> <code>O(n log n)</code></label>
  <label class="quiz-option" data-feedback="Eso es inserción/burbuja (M16-L5)."><input type="radio" name="mexamalgoritmicoq5" value="b" /> <code>O(n^2)</code></label>
  <label class="quiz-option" data-feedback="Revisa M16-L5."><input type="radio" name="mexamalgoritmicoq5" value="c" /> <code>O(1)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Qué recorrido de grafo encuentra el camino más corto en número de aristas (sin pesos)?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L6)."><input type="radio" name="mexamalgoritmicoq6" value="a" /> BFS (recorrido en anchura).</label>
  <label class="quiz-option" data-feedback="DFS no garantiza camino mínimo (M16-L6)."><input type="radio" name="mexamalgoritmicoq6" value="b" /> DFS sin cola.</label>
  <label class="quiz-option" data-feedback="Revisa grafos en M16-L6."><input type="radio" name="mexamalgoritmicoq6" value="c" /> Bubble Sort.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Qué problema resuelve la memoización en programación dinámica?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L7)."><input type="radio" name="mexamalgoritmicoq7" value="a" /> Evita recalcular subproblemas repetidos guardando resultados previos.</label>
  <label class="quiz-option" data-feedback="Revisa DP en M16-L7."><input type="radio" name="mexamalgoritmicoq7" value="b" /> Ordena diccionarios.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L7."><input type="radio" name="mexamalgoritmicoq7" value="c" /> Cierra archivos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. ¿Qué ocurre si aplicas búsqueda binaria sobre una lista NO ordenada?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L2)."><input type="radio" name="mexamalgoritmicoq8" value="a" /> Puede fallar devolviendo índice incorrecto o no encontrar un elemento existente.</label>
  <label class="quiz-option" data-feedback="No ordena (M16-L2)."><input type="radio" name="mexamalgoritmicoq8" value="b" /> La ordena automáticamente.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L2."><input type="radio" name="mexamalgoritmicoq8" value="c" /> Lanza SyntaxError.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. En dos punteros sobre un arreglo ordenado para buscar suma objetivo, ¿cuál es su complejidad?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L1)."><input type="radio" name="mexamalgoritmicoq9" value="a" /> <code>O(n)</code></label>
  <label class="quiz-option" data-feedback="Evita el doble bucle (M16-L1)."><input type="radio" name="mexamalgoritmicoq9" value="b" /> <code>O(n^2)</code></label>
  <label class="quiz-option" data-feedback="Revisa M16-L1."><input type="radio" name="mexamalgoritmicoq9" value="c" /> <code>O(2^n)</code></label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. ¿Para qué se usa un conjunto <code>visitados</code> al recorrer un grafo con ciclos?</p>
  <label class="quiz-option" data-feedback="Correcto (M16-L6)."><input type="radio" name="mexamalgoritmicoq10" value="a" /> Para no quedar atrapado en ciclos infinitos.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L6."><input type="radio" name="mexamalgoritmicoq10" value="b" /> Para borrar nodos.</label>
  <label class="quiz-option" data-feedback="Revisa M16-L6."><input type="radio" name="mexamalgoritmicoq10" value="c" /> Para duplicar aristas.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen y criterio:</strong> (1) Criterio de aprobación: ≥ 8/10 en el cuestionario y 2/2 ejercicios. (2) Cada error enlaza a su lección de origen. (3) Cero respuestas precalculadas. (4) Cero <code>except: pass</code>. (5) Registra tus tarjetas difíciles en el repaso espaciado Leitner.<br>
  <strong>Qué sigue:</strong> resuelve ambos ejercicios prácticos abajo y continúa con el siguiente bloque o la página de Competencias y Repaso Leitner.
</div>
<h2>Ejercicios prácticos del examen</h2>
<div class="exercise-mount" data-exercise-id="ej-mexam-algoritmico-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mexam-algoritmico-2"></div>
`
  },
  {
    id: "mexam-experto",
    title: "Examen Acumulativo 5: Experto (M17–M18)",
    isSub: false,
    v: 2,
    html: `<h1>Examen Acumulativo 5: Experto (M17–M18)</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-leccion-1">Bloque correspondiente</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Demostrar dominio integrado de los módulos del bloque respondiendo 10 preguntas conceptuales y resolviendo 2 ejercicios prácticos.</li>
      <li>Criterio explícito de aprobación: obtener <strong>≥ 8/10 aciertos</strong> en el cuestionario y <strong>2/2 ejercicios</strong> aprobados por el juez.</li>
      <li>Identificar cada error con su enlace de origen para repasar exactamente la lección necesaria.</li>
    </ul>
  </div>
</section>
<p>Este examen acumulativo reúne los conceptos clave del bloque en una sola evaluación práctica. El criterio de aprobación sugerido es alcanzar al menos <strong>8 de 10 respuestas correctas</strong> en el cuestionario y aprobar los <strong>2 ejercicios prácticos</strong> sin pistas desbloqueadas a la fuerza. Cada alternativa errónea incluye un enlace directo a la lección de origen.</p>
<h2>1. Repaso rápido de verificación</h2>
<p>Antes de iniciar el examen, recuerda que el juez verifica tanto la salida exacta como las reglas estructurales AST del bloque: no uses atajos prohibidos, no devuelvas respuestas precalculadas ni silencies errores con <code>except: pass</code>.</p>
<p>Puedes usar los dos bloques interactivos siguientes como borrador rápido para comprobar ideas antes de responder las preguntas y pasar a los ejercicios evaluados.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si repruebas una pregunta del examen, ¿qué debes revisar primero según la retroalimentación?</p>
</details>
<div class="code-playground" data-filename="mexam-experto_borrador_1.py">
  <textarea class="code-editor" spellcheck="false"># Borrador de verificacion rapida
aprobado = lambda aciertos, ejs: aciertos >= 8 and ejs == 2
print("8/10 + 2/2:", aprobado(8, 2))
print("7/10 + 2/2:", aprobado(7, 2))</textarea>
</div>
<p>Al resolver los ejercicios del examen, tómate un minuto para leer los casos de prueba visibles y anticipar qué casos borde podrían quedar ocultos: listas vacías, valores límite iguales al umbral, entradas con tipos inválidos o secuencias repetidas. Un código robusto no solo aprueba el primer ejemplo del enunciado, sino que mantiene sus invariantes limpias frente a cualquier entrada válida o inválida prevista en la especificación.</p>
<p>Ten en cuenta también cómo funciona la retroalimentación inmediata de las diez preguntas de selección múltiple: cada opción incorrecta te remite directamente al número de módulo y lección donde se explica ese concepto, para que no pierdas tiempo buscando en todo el libro qué necesitas reforzar.</p>
<h2>2. Trampas frecuentes del bloque</h2>
<p>Repasa estas dos trampas clásicas de Python 3.12 antes de enviar tus soluciones al juez.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Silenciar fallos con <code>except Exception: pass</code>:</strong> ocultar errores devuelve <code>None</code> y oculta fallos reales de datos o invariantes.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Precalcular resultados a mano:</strong> el analizador AST rechaza funciones que devuelven constantes en lugar de calcular sobre los parámetros.
</div>
<div class="code-playground" data-filename="mexam-experto_trampa_demo.py">
  <textarea class="code-editor" spellcheck="false">try:
    int("no_numero")
except ValueError as err:
    print("Error real capturado explicitamente:", type(err).__name__)</textarea>
</div>
<div class="code-playground" data-filename="mexam-experto_borrador_2.py">
  <textarea class="code-editor" spellcheck="false"># Espacio libre de pruebas para el examen
datos = [1, 2, 3, 4]
print("Suma verificada:", sum(datos))</textarea>
</div>
<p>Recuerda que aprobar este examen acumulativo con ocho o más aciertos y ambos ejercicios en verde confirma que dominas las herramientas del bloque y estás listo para avanzar al siguiente nivel o combinar lo aprendido en el proyecto de portafolio. Si alguna pregunta falla, anótala mentalmente o repásala luego usando el sistema de tarjetas espaciadas Leitner en la página de Competencias.</p>
<p>Por último, verifica que tu solución final en cada ejercicio práctico use identificadores claros en español sin tildes ni eñes, devuelva los valores mediante <code>return</code> cuando el enunciado lo pida y no dependa de variables globales ocultas ni de constantes escritas a mano.</p>
<p>Durante el desarrollo del examen, trabaja con calma leyendo cada enunciado de principio a fin antes de escribir la primera línea de código. Si un ejercicio práctico te devuelve un error de sintaxis o un rechazo del analizador AST, lee el mensaje completo con atención: te indicará exactamente qué regla estructural falta cumplir o qué caso de prueba falló, permitiéndote corregir tu enfoque sin perder tiempo.</p>
<p>Recuerda también que puedes guardar una copia de todo tu progreso —incluyendo lecciones completadas, ejercicios resueltos y tarjetas de repaso Leitner— en formato JSON local desde la página de Competencias y Respaldo en cualquier momento. Además, todos los ejercicios del examen están diseñados para ejecutarse de forma determinista y sin depender de recursos externos ni internet, de modo que puedas concentrarte únicamente en la lógica y la estructura de tu solución. Una vez que completes el cuestionario y ambos ejercicios prácticos, revisa el siguiente bloque del libro o consolida tu dominio integrando todo en el proyecto final de portafolio, aplicando pruebas unitarias, estructuras limpias y manejo explícito de errores en cada entrega profesional, verificando además tus casos borde con listas vacías, valores límite y entradas inesperadas antes de pasar al siguiente módulo.</p>
<section class="quiz-container" aria-label="Cuestionario del examen (10 preguntas)">
<h2>Cuestionario del examen (10 preguntas)</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué <code>'café' == 'cafe\\u0301'</code> puede dar <code>False</code> sin normalizar?</p>
  <label class="quiz-option" data-feedback="Correcto (M17-L1)."><input type="radio" name="mexamexpertoq1" value="a" /> Tienen distinta representación Unicode (NFC precompuesto vs NFD descompuesto).</label>
  <label class="quiz-option" data-feedback="Revisa Unicode en M17-L1."><input type="radio" name="mexamexpertoq1" value="b" /> Porque Python no soporta tildes.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L1."><input type="radio" name="mexamexpertoq1" value="c" /> Porque == compara longitudes de archivo.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. En regex, ¿cuál es el riesgo del cuantificador codicioso <code>.*</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M17-L2)."><input type="radio" name="mexamexpertoq2" value="a" /> Consume todo hasta el último delimitador posible capturando de más.</label>
  <label class="quiz-option" data-feedback="Revisa cuantificadores en M17-L2."><input type="radio" name="mexamexpertoq2" value="b" /> No coincide con ningún carácter.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L2."><input type="radio" name="mexamexpertoq2" value="c" /> Solo coincide con dígitos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué ventaja ofrece <code>re.compile(patron)</code> cuando aplicas la misma regex mil veces?</p>
  <label class="quiz-option" data-feedback="Correcto (M17-L2)."><input type="radio" name="mexamexpertoq3" value="a" /> Compila el autómata una sola vez evitando repetir trabajo.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L2."><input type="radio" name="mexamexpertoq3" value="b" /> Traduce la regex a SQL.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L2."><input type="radio" name="mexamexpertoq3" value="c" /> Elimina errores de lógica automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">4. ¿Qué permite pasar una función como reemplazo a <code>re.sub(patron, fn, texto)</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M17-L4)."><input type="radio" name="mexamexpertoq4" value="a" /> Transformar dinámicamente cada coincidencia (<code>Match</code>) según su contenido.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L4."><input type="radio" name="mexamexpertoq4" value="b" /> Reemplazar solo la primera letra del archivo.</label>
  <label class="quiz-option" data-feedback="Revisa M17-L4."><input type="radio" name="mexamexpertoq4" value="c" /> Desactivar grupos con nombre.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">5. ¿Qué diferencia a una tarea limitada por E/S (I/O) de una limitada por CPU?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L1)."><input type="radio" name="mexamexpertoq5" value="a" /> E/S espera red o disco (ideal para <code>asyncio</code>/hilos); CPU computa intensamente.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L1."><input type="radio" name="mexamexpertoq5" value="b" /> No hay diferencia en Python.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L1."><input type="radio" name="mexamexpertoq5" value="c" /> CPU se acelera con <code>time.sleep</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">6. ¿Por qué nunca debes llamar a <code>time.sleep(1)</code> dentro de una corrutina <code>async def</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L4)."><input type="radio" name="mexamexpertoq6" value="a" /> Bloquea todo el bucle de eventos impidiendo que otras tareas avancen; usa <code>await asyncio.sleep(...)</code>.</label>
  <label class="quiz-option" data-feedback="Revisa asyncio en M18-L4."><input type="radio" name="mexamexpertoq6" value="b" /> Lanza SyntaxError.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L4."><input type="radio" name="mexamexpertoq6" value="c" /> Borra el <span lang="en">event loop</span>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">7. ¿Qué resuelve <code>asyncio.Lock()</code> o <code>threading.Lock()</code> en una sección crítica?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L3)."><input type="radio" name="mexamexpertoq7" value="a" /> Evita condiciones de carrera garantizando exclusión mutua al leer y actualizar estado.</label>
  <label class="quiz-option" data-feedback="Revisa Lock en M18-L3."><input type="radio" name="mexamexpertoq7" value="b" /> Acelera las regex.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L3."><input type="radio" name="mexamexpertoq7" value="c" /> Reemplaza a try/except.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">8. ¿Para qué sirve <code>await asyncio.wait_for(coro, timeout=...)</code>?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L5)."><input type="radio" name="mexamexpertoq8" value="a" /> Limita el tiempo máximo de espera lanzando <code>TimeoutError</code> si se excede.</label>
  <label class="quiz-option" data-feedback="Revisa wait_for en M18-L5."><input type="radio" name="mexamexpertoq8" value="b" /> Ejecuta en paralelo infinito.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L5."><input type="radio" name="mexamexpertoq8" value="c" /> Desactiva semáforos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">9. ¿Cómo limita <code>asyncio.Semaphore(k)</code> un lote concurrente?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L5)."><input type="radio" name="mexamexpertoq9" value="a" /> Permite como máximo <code>k</code> tareas activas simultáneamente dentro del bloque.</label>
  <label class="quiz-option" data-feedback="Revisa Semaphore en M18-L5."><input type="radio" name="mexamexpertoq9" value="b" /> Detiene todas las tareas para siempre.</label>
  <label class="quiz-option" data-feedback="Revisa M18-L5."><input type="radio" name="mexamexpertoq9" value="c" /> Convierte corrutinas en procesos.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">10. ¿Qué ocurre en Pyodide (navegador) respecto a hilos/procesos reales del sistema operativo?</p>
  <label class="quiz-option" data-feedback="Correcto (M18-L2)."><input type="radio" name="mexamexpertoq10" value="a" /> Están restringidos por el sandbox WASM; <code>asyncio</code> cooperativo sí corre real.</label>
  <label class="quiz-option" data-feedback="Revisa viabilidad en M18-L2."><input type="radio" name="mexamexpertoq10" value="b" /> Crea procesos Linux nativos.</label>
  <label class="quiz-option" data-feedback="asyncio sí corre en Pyodide (M18-L2)."><input type="radio" name="mexamexpertoq10" value="c" /> No existe asyncio.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen y criterio:</strong> (1) Criterio de aprobación: ≥ 8/10 en el cuestionario y 2/2 ejercicios. (2) Cada error enlaza a su lección de origen. (3) Cero respuestas precalculadas. (4) Cero <code>except: pass</code>. (5) Registra tus tarjetas difíciles en el repaso espaciado Leitner.<br>
  <strong>Qué sigue:</strong> resuelve ambos ejercicios prácticos abajo y continúa con el siguiente bloque o la página de Competencias y Repaso Leitner.
</div>
<h2>Ejercicios prácticos del examen</h2>
<div class="exercise-mount" data-exercise-id="ej-mexam-experto-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mexam-experto-2"></div>
`
  },
  {
    id: "mexam-competencias",
    title: "Competencias por Nivel, Repaso Espaciado (Leitner) y Respaldo",
    isSub: false,
    html: `<h1>Competencias por Nivel, Repaso Espaciado (Leitner) y Respaldo</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdiag-inicial">Evaluación diagnóstica</a> y exámenes acumulativos</span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta evaluación podrás:</strong>
    <ul>
      <li>Consultar las conductas técnicas observables de cada nivel (Fundamentos a Experto) con enlaces a su evidencia.</li>
      <li>Practicar con el sistema de repaso espaciado Leitner de 3 cajas almacenado localmente sin telemetría.</li>
      <li>Exportar e importar tu progreso completo (lecciones, ejercicios, pistas y Leitner) como archivo JSON local.</li>
    </ul>
  </div>
</section>
<p>Esta página reúne la versión visible de la rúbrica de competencias (<code>docs/COMPETENCIAS.md</code>), tu panel interactivo de <strong>repaso espaciado Leitner (3 cajas)</strong> y la herramienta de <strong>respaldo completo en JSON</strong> para que nunca pierdas tu avance guardado en <code>localStorage</code>.</p>
<h2>1. Rúbrica de competencias observables</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Nivel</th><th scope="col">Conducta observable</th><th scope="col">Evidencia en el libro</th></tr></thead>
  <tbody>
    <tr><td><strong>Fundamentos (M1–M7)</strong></td><td>Escribe scripts, bucles, diccionarios y funciones puras con <code>return</code>.</td><td><a href="#m1-leccion-1">M1</a>–<a href="#m7-leccion-1">M7</a> · <a href="#mexam-fundamentos">Examen 1</a></td></tr>
    <tr><td><strong>Programador (M8–M12)</strong></td><td>Modela clases, archivos JSON con <code>with</code>, pruebas y comprensiones/generadores.</td><td><a href="#m8-leccion-1">M8</a>–<a href="#m12-leccion-1">M12</a> · <a href="#mexam-programador">Examen 2</a></td></tr>
    <tr><td><strong>Profesional (M13–M15)</strong></td><td>Usa dataclasses, propiedades, logging, CSV, <code>tomllib</code> y tipado estático.</td><td><a href="#m13-leccion-1">M13</a>–<a href="#m15-leccion-1">M15</a> · <a href="#mexam-profesional">Examen 3</a></td></tr>
    <tr><td><strong>Algorítmico (M16)</strong></td><td>Implementa ordenamiento, búsqueda binaria, grafos y DP midiendo operaciones.</td><td><a href="#m16-leccion-1">M16</a> · <a href="#mexam-algoritmico">Examen 4</a></td></tr>
    <tr><td><strong>Experto (M17–M18)</strong></td><td>Normaliza Unicode, usa regex con nombre y coordina concurrencia con <code>Lock</code>.</td><td><a href=  </tbody>
</table>
<h2>2. Repaso espaciado (Leitner de 3 cajas) y respaldo JSON</h2>
<p>Las tarjetas nuevas parten en la <strong>Caja 1</strong>. Si aciertas suben a la Caja 2 y luego a la Caja 3; si fallas regresan a la Caja 1 para aparecer antes en tu próxima sesión. Todo se guarda localmente en tu navegador (<code>pybook_leitner_v1</code>) sin enviar nada a servidores externos. Usa los botones de exportar e importar para guardar una copia JSON de tu progreso completo.</p>
<div id="eval-leitner-root" class="eval-leitner-panel" aria-live="polite"></div>
<div class="callout callout-info">
  <strong>Honestidad de alcance:</strong> esta rúbrica describe únicamente lo que puedes demostrar dentro de los ejercicios y exámenes del libro; no declara horas de estudio ni promete resultados laborales.
</div>
`
  },
];
