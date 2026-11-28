/**
 * Módulo 10 (Parte 1): Probar tu código — Lección 1.
 */
window.MOD10_PART1 = [
  {
    id: "m10-leccion-1",
    title: "Lección 1. Probar una función",
    isSub: true,
    html: `
      <h1>Módulo 10 · Lección 1: Probar una función</h1>
      <p>
        Cuando tu programa tiene veinte líneas, probarlo a mano ejecutándolo y mirando lo que imprime en consola parece
        suficiente. Pero en cuanto el proyecto supera las diez funciones o lo modificas semanas después, probar a mano se
        vuelve insostenible: cada vez que cambias una línea en un módulo, puedes romper sin darte cuenta otra función que
        ya daba resultados correctos ayer.
      </p>
      <p>
        Las <strong>pruebas unitarias automatizadas</strong> son tu red de seguridad profesional. En lugar de verificar a
        ojo cada cambio, escribes código que ejecuta tus funciones con entradas conocidas y comprueba automáticamente si
        devuelven exactamente lo esperado, utilizando el módulo estándar <code>unittest</code>.
      </p>

      <h2>1.1 Prueba unitaria vs. prueba manual y anatomía de <code>unittest.TestCase</code></h2>
      <p>
        Una <strong>prueba unitaria</strong> (<em>unit test</em>) verifica una única pieza aislada de comportamiento —por
        ejemplo, que <code>obtener_nombre_formateado("janis", "joplin")</code> devuelva <code>"Janis Joplin"</code>—.
        Un <strong>caso de prueba</strong> (<em>test case</em>) agrupa varias pruebas unitarias relacionadas dentro de una
        clase que hereda de <code>unittest.TestCase</code>. En este editor sin terminal tradicional, terminamos el archivo
        con <code>unittest.main(argv=[""], exit=False)</code> para ejecutar las pruebas dentro de Pyodide sin cerrar el
        intérprete.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="nombre_apellido.py" spellcheck="false">def obtener_nombre_formateado(nombre, apellido):
    """Genera un nombre completo formateado."""
    nombre_completo = f"{nombre} {apellido}"
    return nombre_completo.title()</textarea>
        <textarea class="code-editor" data-file="test_nombre_apellido.py" data-main="true" spellcheck="false">import unittest
from nombre_apellido import obtener_nombre_formateado


class NombresTestCase(unittest.TestCase):
    """Pruebas para 'nombre_apellido.py'."""

    def test_nombre_apellido(self):
        formateado = obtener_nombre_formateado("janis", "joplin")
        self.assertEqual(formateado, "Janis Joplin")


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Analicemos qué ocurre al ejecutar <code>test_nombre_apellido.py</code>. En la línea 5 declaramos una clase
        <code>NombresTestCase</code> que hereda de <code>unittest.TestCase</code>, obteniendo acceso a todos los métodos
        de comprobación como <code>self.assertEqual()</code>.
      </p>
      <p>
        En la línea 8, el método empieza obligatoriamente con el prefijo <code>test_</code>. Cuando
        <code>unittest.main()</code> inspecciona la clase, busca y ejecuta automáticamente cada método cuyo nombre comience
        por <code>test_</code>. En la línea 10, <code>self.assertEqual(formateado, "Janis Joplin")</code> compara el valor
        real con el esperado; como coinciden, imprime un punto verde <code>.</code>, seguido de <code>Ran 1 test</code> y
        <code>OK</code>.
      </p>

      <h2>1.2 Interpretar la salida (<code>.</code>, <code>F</code>, <code>E</code>) y el error silencioso sin <code>test_</code></h2>
      <p>
        El resumen superior de <code>unittest</code> usa un carácter por cada prueba ejecutada: un punto
        <strong><code>.</code></strong> significa que pasó; una <strong><code>F</code></strong> (<em>Failure</em>) indica
        que la función terminó, pero <code>assertEqual</code> falló porque el valor devuelto no coincide con el esperado;
        y una <strong><code>E</code></strong> (<em>Error</em>) significa que tu código lanzó una excepción no controlada
        antes siquiera de llegar a la aserción. Observa cómo luce un <code>FAIL</code> real y el fallo silencioso de
        olvidar el prefijo <code>test_</code>:
      </p>

      <div class="code-block"><pre><code># Caso A: falla una aserción (FAIL)
# F
# ======================================================================
# FAIL: test_nombre_apellido (test_nombre_apellido.NombresTestCase)
# ----------------------------------------------------------------------
# Traceback (most recent call last):
#   File "test_nombre_apellido.py", line 10, in test_nombre_apellido
#     self.assertEqual(formateado, "Janis Joplin")
# AssertionError: 'janis joplin' != 'Janis Joplin'
# - janis joplin
# + Janis Joplin

# Caso B: nombrar el método verificar_nombre(self) sin prefijo test_
# ----------------------------------------------------------------------
# Ran 0 tests in 0.000s -> OK (¡Engañoso! unittest ignoró el método)</code></pre></div>

      <p>
        En el Caso A, <code>AssertionError: 'janis joplin' != 'Janis Joplin'</code> muestra exactamente el valor obtenido
        a la izquierda y el esperado a la derecha, señalando con <code>-</code> y <code>+</code> dónde difieren. En el
        Caso B, olvidar <code>test_</code> hace que <code>unittest</code> reporte <code>Ran 0 tests</code> con
        <code>OK</code>, dándote una falsa sensación de seguridad sin haber probado nada.
      </p>

      <h2>1.3 Romper un test, diagnosticar y arreglar con compatibilidad</h2>
      <p>
        Supongamos que ahora modificas la función agregando un parámetro obligatorio <code>segundo_nombre</code>: la prueba
        existente explotará con <code>E</code> (<code>TypeError: missing 1 required positional argument</code>). La regla
        de oro es: <strong>no borres ni cambies una prueba válida para que pase; corrige la función</strong> haciendo
        opcional el nuevo parámetro (<code>segundo_nombre=""</code>).
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="nombre_apellido.py" spellcheck="false">def obtener_nombre_formateado(nombre, apellido, segundo_nombre=""):
    """Genera un nombre completo formateado con segundo nombre opcional."""
    if segundo_nombre:
        nombre_completo = f"{nombre} {segundo_nombre} {apellido}"
    else:
        nombre_completo = f"{nombre} {apellido}"
    return nombre_completo.title()</textarea>
        <textarea class="code-editor" data-file="test_nombre_apellido.py" data-main="true" spellcheck="false">import unittest
from nombre_apellido import obtener_nombre_formateado


class NombresTestCase(unittest.TestCase):
    def test_nombre_apellido(self):
        self.assertEqual(obtener_nombre_formateado("janis", "joplin"), "Janis Joplin")

    def test_nombre_segundo_apellido(self):
        res = obtener_nombre_formateado("wolfgang", "mozart", "amadeus")
        self.assertEqual(res, "Wolfgang Amadeus Mozart")


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Al colocar <code>segundo_nombre=""</code> al final con valor predeterminado vacío, todas las llamadas anteriores de
        dos argumentos siguen funcionando y la prueba vieja vuelve a dar verde. A la vez, añadimos un segundo método
        <code>test_nombre_segundo_apellido</code> que verifica el nuevo comportamiento.
      </p>
      <p>
        Observa qué ocurrió en el flujo profesional: la suite de pruebas existente actuó como un detector de regresiones,
        alertándonos al instante de que nuestro cambio rompía a los usuarios actuales de dos argumentos. Al mantener la
        compatibilidad hacia atrás y sumar un test nuevo, ambas variantes quedan protegidas para siempre.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="calculadora.py" spellcheck="false">def calcular_iva(monto, tasa=0.19):
    """Devuelve el monto total con IVA redondeado a 2 decimales."""
    return round(monto * (1 + tasa), 2)</textarea>
        <textarea class="code-editor" data-file="test_calculadora.py" data-main="true" spellcheck="false">import unittest
from calculadora import calcular_iva


class TestCalculadora(unittest.TestCase):
    def test_iva_por_defecto(self):
        self.assertEqual(calcular_iva(100), 119.0)

    def test_iva_personalizado(self):
        self.assertEqual(calcular_iva(200, tasa=0.10), 220.0)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Con cada nueva característica o bug corregido, agregas un método <code>test_*</code> adicional. Con el tiempo,
        construyes una suite que verifica decenas de casos en milisegundos tras cada edición, permitiéndote refactorizar
        el código interno con total tranquilidad sabiendo que cualquier error será atrapado de inmediato.
      </p>

      <h3>Demo interactiva: Semáforo de pruebas</h3>
      <p>
        Edita la función <code>obtener_nombre_formateado</code> y observa en vivo qué pruebas pasan en verde y cuáles fallan en rojo.
      </p>
      <div id="m10-traffic-light" class="viz-card"></div>

      <h3>Juego: ¿Pasa, falla (F) o da error (E)?</h3>
      <div id="m10-pass-fail-game" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">Verifica siempre que <code>Ran N tests</code> coincida con el número real de tests</div>
        <p>
          Si escribiste cinco métodos de prueba y la salida dice <code>Ran 4 tests</code>, uno de ellos no empieza por
          <code>test_</code> o está sobrescribiendo a otro método con el mismo nombre.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses <code>print()</code> dentro de funciones de prueba como sustituto de <code>assert*</code></div>
        <p>
          Un método <code>test_algo</code> que solo llama a <code>print()</code> sin ninguna aserción siempre pasará en
          verde aunque la función devuelva basura. Toda prueba debe afirmar un resultado con <code>self.assert*</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No confíes en el orden en que se ejecutan los métodos <code>test_*</code></div>
        <p>
          <code>unittest</code> ejecuta los métodos en orden alfabético por nombre, no en el orden en que los escribiste en
          el archivo. Cada test debe ser completamente independiente del anterior.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al comparar decimales flotantes con <code>assertEqual</code></div>
        <p>
          Por imprecisión binaria, <code>0.1 + 0.2</code> no es exactamente <code>0.3</code>. Para floats calculados usa
          <code>self.assertAlmostEqual(a, b, places=2)</code> en lugar de <code>assertEqual</code>.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-11-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-11-2"></div>
    `
  }
];
