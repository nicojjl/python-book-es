window.MOD10_PART2 = [
  {
    id: "m10-leccion-2",
    v: 2,
    title: "Lección 2. Probar una clase",
    isSub: false,
    html: `
      <h1>Módulo 10 · Lección 2: Probar una clase</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m10-leccion-1">Probar una función</a> y <a href="#m8-leccion-2">Clases e instancias</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Elegir la aserción adecuada de <code>unittest</code> (<code>assertEqual</code>, <code>assertIn</code>, <code>assertTrue</code>, <code>assertAlmostEqual</code>).</li>
            <li>Usar el método <code>setUp(self)</code> para crear instancias limpias antes de cada prueba.</li>
            <li>Explicar por qué las pruebas deben ser <strong>aisladas</strong> y no depender del orden en que se ejecutan.</li>
            <li>Probar cambios de estado en clases reales (saldos, carritos, encuestas) sin efectos secundarios compartidos.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Al probar una función pura basta pasar un argumento y revisar el retorno. Pero una clase como
        <code>CuentaBip</code> o <code>CarritoFeria</code> guarda estado interno que muta con cada método: si la prueba
        1 recarga dinero y la prueba 2 reutiliza la misma instancia, el segundo resultado queda contaminado. Aquí
        aprenderás a aislar cada caso con <code>setUp()</code> y a dominar el catálogo de aserciones de
        <code>unittest</code>.
      </p>

      <h2>1. Aislamiento de estado con <code>setUp(self)</code></h2>
      <p>
        Cuando una clase de pruebas define <code>def setUp(self):</code>, <code>unittest</code> lo ejecuta
        <strong>automáticamente antes de cada método <code>test_*</code></strong>. Esto te da dos ventajas enormes:
        evitas copiar la misma línea de instanciación en cinco pruebas distintas y garantizas que cada prueba arranca
        con un objeto fresco e idéntico, sin heredar mutaciones de pruebas anteriores.
      </p>
      <p>
        Piensa en <code>setUp()</code> como limpiar el mesón de cocina antes de cada receta: aunque la primera prueba
        deposite dinero o vacíe un carrito, la segunda prueba recibe una instancia nueva en su estado inicial exacto.
      </p>

      <div id="m10-setup-lifecycle" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m10-2-a">Si <code>test_deposito</code> suma <code>500</code> al saldo inicial <code>1000</code>, ¿con qué saldo arrancará <code>test_retiro</code> justo después?</label>
          <textarea id="pred-m10-2-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Arranca de nuevo en <code>1000</code> porque <code>setUp()</code> fabrica una instancia nueva de <code>Cuenta</code> antes de cada método <code>test_*</code>.</p>
        </div>
      </details>

      <div class="code-playground">
        <textarea class="code-editor" data-file="cuenta.py" spellcheck="false">class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        if monto > 0:
            self.saldo += monto

    def retirar(self, monto):
        if 0 < monto <= self.saldo:
            self.saldo -= monto
            return True
        return False</textarea>
        <textarea class="code-editor" data-file="test_cuenta.py" data-main="true" spellcheck="false">import io
import unittest
from cuenta import Cuenta


class TestCuenta(unittest.TestCase):
    def setUp(self):
        self.cuenta = Cuenta("Camila", 1000)

    def test_deposito(self):
        self.cuenta.depositar(500)
        self.assertEqual(self.cuenta.saldo, 1500)

    def test_retiro_valido(self):
        self.assertTrue(self.cuenta.retirar(400))
        self.assertEqual(self.cuenta.saldo, 600)

    def test_retiro_sin_fondos(self):
        self.assertFalse(self.cuenta.retirar(2000))
        self.assertEqual(self.cuenta.saldo, 1000)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestCuenta)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | OK: {res.wasSuccessful()}")</textarea>
      </div>

      <h2>2. Catálogo de aserciones expresivas en <code>unittest</code></h2>
      <p>
        Aunque podrías escribir casi todo con <code>assertTrue(a == b)</code>, usar la aserción específica produce
        mensajes de error muchísimo más informativos cuando algo falla. Por ejemplo, <code>assertIn("palta", lista)</code>
        te muestra la lista completa si el elemento falta, y <code>assertAlmostEqual(0.1 + 0.2, 0.3)</code> tolera
        pequeñas diferencias de punto flotante binario sin falsos negativos.
      </p>

      <table>
        <thead>
          <tr><th scope="col">Aserción</th><th scope="col">Qué verifica</th><th scope="col">Cuándo usarla</th></tr>
        </thead>
        <tbody>
          <tr><td><code>assertEqual(a, b)</code></td><td><code>a == b</code></td><td>Enteros, textos, listas y diccionarios exactos.</td></tr>
          <tr><td><code>assertAlmostEqual(a, b)</code></td><td><code>round(a-b, 7) == 0</code></td><td>Cálculos con decimales flotantes (<code>float</code>).</td></tr>
          <tr><td><code>assertIn(x, col)</code></td><td><code>x in col</code></td><td>Pertenencia en listas, claves o subcadenas.</td></tr>
          <tr><td><code>assertTrue(x)</code> / <code>assertFalse(x)</code></td><td>Booleano exacto</td><td>Validadores o métodos que devuelven <code>bool</code>.</td></tr>
          <tr><td><code>assertRaises(Exc)</code></td><td>Lanza <code>Exc</code></td><td>Entradas inválidas que deben disparar error.</td></tr>
        </tbody>
      </table>

      <div class="code-playground">
        <textarea class="code-editor" data-file="encuesta.py" spellcheck="false">class Encuesta:
    def __init__(self, pregunta):
        self.pregunta = pregunta
        self.respuestas = []

    def guardar(self, respuesta):
        limpia = respuesta.strip()
        if limpia:
            self.respuestas.append(limpia)</textarea>
        <textarea class="code-editor" data-file="test_encuesta.py" data-main="true" spellcheck="false">import io
import unittest
from encuesta import Encuesta


class TestEncuesta(unittest.TestCase):
    def setUp(self):
        self.enc = Encuesta("¿Lenguaje favorito?")

    def test_guardar_una_respuesta(self):
        self.enc.guardar("Python")
        self.assertIn("Python", self.enc.respuestas)

    def test_ignora_respuesta_vacia(self):
        self.enc.guardar("   ")
        self.assertEqual(len(self.enc.respuestas), 0)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestEncuesta)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | OK: {res.wasSuccessful()}")</textarea>
      </div>

      <h2>3. Detectar contaminación de estado y errores de redondeo</h2>
      <p>
        Ejecuta el siguiente ejemplo diseñado para fallar con <code>AssertionError</code>: muestra el problema clásico de
        comparar flotantes binarios con igualdad estricta (<code>0.1 + 0.2 == 0.3</code>), razón por la cual
        <code>assertAlmostEqual</code> existe en <code>unittest</code>.
      </p>

      <div class="code-playground" data-filename="error_flotantes_test.py" data-expected-error="AssertionError">
        <textarea class="code-editor" spellcheck="false">total = 0.1 + 0.2
assert total == 0.3, f"Igualdad estricta falló: obtuve {total!r}"</textarea>
      </div>

      <p>
        Cuando pruebas clases reales con estado interno —como una tarjeta de transporte, un carrito de compras o un
        registro de asistencia— el aislamiento entre pruebas deja de ser un detalle menor y se convierte en la regla
        número uno. Si dos pruebas comparten la misma instancia, una prueba que pasa sola puede fallar al ejecutarse
        junto con el resto, o peor aún, una prueba rota puede pasar por pura casualidad porque la prueba anterior dejó
        un saldo favorable en memoria.
      </p>
      <p>
        Definir un método <code>setUp(self)</code> pequeño y claro resuelve ese problema de raíz: describe en dos o tres
        líneas el punto de partida exacto de cada escenario y garantiza que cada método <code>test_*</code> reciba una
        instancia completamente independiente. Si un caso puntual necesita un estado distinto —por ejemplo una cuenta con
        saldo cero o un carrito con diez productos— simplemente creas esa instancia local dentro de ese método de prueba
        específico sin ensuciar las demás pruebas.
      </p>
      <p>
        También conviene probar tanto el valor devuelto por los métodos como el cambio real en los atributos de la
        instancia. En el ejemplo de <code>Cuenta</code>, verificar que <code>retirar(2000)</code> devuelve
        <code>False</code> no basta por sí solo: comprobar además que <code>self.cuenta.saldo</code> sigue siendo
        <code>1000</code> confirma que el intento rechazado no descontó dinero por error. Además, elegir siempre la aserción más específica del catálogo ahorra tiempo valioso cuando una prueba falla en un proyecto grande: en vez de ver un mensaje genérico que solo dice falso no es verdadero, Python te muestra exactamente qué clave faltaba, qué valor difiere o qué excepción se lanzó. Esa precisión convierte a tu suite en documentación viva de cómo debe comportarse cada clase del sistema ante entradas normales y casos extremos, evitando que cambios futuros introduzcan regresiones silenciosas en métodos críticos del negocio y facilitando el mantenimiento a medida que el proyecto crece semana tras semana.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>test_cuenta.py</code>, añade un cuarto método <code>test_deposito_negativo</code> que llame a
          <code>self.cuenta.depositar(-300)</code> y verifique con <code>assertEqual</code> que el saldo sigue en
          <code>1000</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: crear la instancia como atributo de clase en lugar de usar <code>setUp()</code></div>
        <p>
          Si escribes <code>cuenta = Cuenta("Camila", 1000)</code> directamente en el cuerpo de <code>TestCuenta</code>
          en lugar de <code>self.cuenta = ...</code> dentro de <code>setUp()</code>, todas las pruebas compartirán el
          mismo objeto y el resultado dependerá del orden alfabético en que <code>unittest</code> ejecute los métodos.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir <code>setup()</code> en minúsculas en vez de <code>setUp()</code></div>
        <p>
          <code>unittest</code> exige exactamente la letra <code>U</code> mayúscula en <code>setUp(self)</code>. Si
          escribes <code>def setup(self):</code> en minúsculas, nunca se ejecutará y tus pruebas fallarán con
          <code>AttributeError: 'TestCuenta' object has no attribute 'cuenta'</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Cuántas veces ejecuta <code>unittest</code> el método <code>setUp(self)</code> en una clase que tiene 4 métodos <code>test_*</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Se ejecuta 4 veces, una justo antes de cada método de prueba para garantizar aislamiento.">
            <input type="radio" name="q-m10-2-1" value="a" /> 4 veces (una antes de cada prueba)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: una sola vez corresponde a setUpClass; setUp corre antes de cada test.">
            <input type="radio" name="q-m10-2-1" value="b" /> Solo 1 vez al comienzo de toda la clase
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: unittest invoca setUp automáticamente sin que tú lo llames.">
            <input type="radio" name="q-m10-2-1" value="c" /> 0 veces salvo que lo llames a mano
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M9) ¿Qué excepción lanza <code>open("inexistente.txt")</code> cuando el archivo no existe en disco?</p>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre al buscar una clave ausente en un diccionario.">
            <input type="radio" name="q-m10-2-2" value="a" /> <code>KeyError</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: ValueError ocurre por valores inválidos como int('abc').">
            <input type="radio" name="q-m10-2-2" value="b" /> <code>ValueError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Intentar leer un archivo que no existe lanza FileNotFoundError.">
            <input type="radio" name="q-m10-2-2" value="c" /> <code>FileNotFoundError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Qué aserción conviene usar para comprobar que un promedio en <code>float</code> equivale a <code>5.3333333</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: assertIn busca pertenencia en colecciones, no proximidad numérica.">
            <input type="radio" name="q-m10-2-3" value="a" /> <code>self.assertIn</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! assertAlmostEqual tolera pequeñas diferencias de representación flotante.">
            <input type="radio" name="q-m10-2-3" value="b" /> <code>self.assertAlmostEqual</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: assertRaises verifica excepciones, no valores flotantes.">
            <input type="radio" name="q-m10-2-3" value="c" /> <code>self.assertRaises</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-11-3"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-2-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-2-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>setUp(self)</code> se ejecuta antes de cada método <code>test_*</code> para entregar instancias frescas.</li>
          <li>Nunca compartas objetos mutables entre pruebas: cada caso debe poder correr en cualquier orden.</li>
          <li>Usa aserciones específicas (<code>assertEqual</code>, <code>assertIn</code>, <code>assertAlmostEqual</code>, <code>assertRaises</code>).</li>
          <li>Respeta la mayúscula exacta en <code>setUp</code>; en minúsculas no se ejecuta y provoca <code>AttributeError</code>.</li>
          <li>Para dinero o montos exactos prefiere enteros; cuando uses <code>float</code>, verifica con <code>assertAlmostEqual</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m10-leccion-3">Lección 3: Buenas prácticas y TDD</a> aprenderás el
          ciclo Rojo → Verde → Refactor y cómo usar las pruebas para cazar fallos reales en tu código.
        </p>
      </section>
`
  },
  {
    id: "m10-leccion-3",
    v: 2,
    title: "Lección 3. Buenas prácticas y TDD",
    isSub: false,
    html: `
      <h1>Módulo 10 · Lección 3: Buenas prácticas y TDD</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m10-leccion-2">Probar una clase</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar el patrón <strong>AAA</strong> (<em>Arrange, Act, Assert</em>) para escribir pruebas limpias y legibles.</li>
            <li>Explicar el ciclo <strong>TDD</strong> (Rojo → Verde → Refactor) y por qué ver fallar la prueba primero importa.</li>
            <li>Usar pruebas de regresión y <strong>chequeo por mutantes</strong> para medir si tus pruebas realmente detectan bugs.</li>
            <li>Identificar cuándo pasar de <code>unittest</code> a herramientas del ecosistema como <code>pytest</code> (Módulo 15).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        ¿Cómo sabes si tus pruebas son buenas o solo decorativas? Imagina introducir a propósito un error pequeño en tu
        función —cambiar un <code>&gt;=</code> por <code>&gt;</code> o restar mal un porcentaje— y volver a correr la
        suite: si todas tus pruebas siguen en verde, esas pruebas tienen un punto ciego. En esta lección cerrarás el
        Módulo 10 con las técnicas profesionales que hacen que una suite sea realmente confiable.
      </p>

      <h2>1. El patrón AAA y pruebas claras de una sola idea</h2>
      <p>
        Una buena prueba se lee como una historia de tres líneas llamada patrón <strong>AAA</strong>: primero
        <strong>Preparas</strong> los datos de entrada (<em>Arrange</em>), luego <strong>Ejecutas</strong> exactamente la
        operación que quieres evaluar (<em>Act</em>) y finalmente <strong>Verificas</strong> el resultado
        (<em>Assert</em>). Poner un nombre descriptivo a cada método —como
        <code>test_descuento_cero_mantiene_precio</code> en vez de <code>test_1</code>— convierte la lista de fallos en
        un diagnóstico instantáneo.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="normalizar.py" spellcheck="false">def normalizar_patente(texto):
    """Limpia espacios, guiones y convierte a mayúsculas."""
    return texto.strip().replace("-", "").replace(" ", "").upper()</textarea>
        <textarea class="code-editor" data-file="test_normalizar.py" data-main="true" spellcheck="false">import io
import unittest
from normalizar import normalizar_patente


class TestPatente(unittest.TestCase):
    def test_patente_con_guiones_y_minusculas(self):
        # Arrange + Act
        res = normalizar_patente("  bb-cl-12 ")
        # Assert
        self.assertEqual(res, "BBCL12")

    def test_patente_vacia(self):
        self.assertEqual(normalizar_patente("   "), "")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPatente)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | OK: {res.wasSuccessful()}")</textarea>
      </div>

      <h2>2. Desarrollo guiado por pruebas (TDD): Rojo → Verde → Refactor</h2>
      <p>
        En <strong>TDD</strong> (<em>Test-Driven Development</em>) inviertes el orden habitual en tres pasos cortos:
        primero escribes una prueba que falla (<strong>Rojo</strong>) definiendo el contrato deseado; segundo escribes el
        código mínimo necesario para que pase (<strong>Verde</strong>); tercero mejoras la claridad y eliminas
        duplicación sabiendo que la suite te protege (<strong>Refactor</strong>).
      </p>
      <p>
        Ver la prueba fallar en la fase Roja es fundamental: confirma que la prueba realmente está conectada a tu código
        y que no está pasando por accidente. Cuando avances al Módulo 15 conocerás <code>pytest</code>, una herramienta
        muy popular en la industria que aplica exactamente estos mismos principios con una sintaxis aún más breve.
      </p>

      <div class="interactive-widget" id="m10-tdd-cycle">
        <div class="widget-title">Simulador del ciclo TDD: Rojo → Verde → Refactor</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-del" id="m10-tdd-red">1. Rojo (Test falla)</button>
          <button type="button" class="code-btn btn-viz-add" id="m10-tdd-green">2. Verde (Mínimo que pasa)</button>
          <button type="button" class="code-btn btn-viz-copy" id="m10-tdd-ref">3. Refactor (Código limpio)</button>
        </div>
        <div class="demo-code-line" id="m10-tdd-code"></div>
        <div id="m10-tdd-status" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>

      <div id="m10-tdd-demo" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m10-3-a">Si la función <code>precio_final(base, descuento)</code> tiene una regla "si descuento &gt; 50, tope en 50%", ¿qué caso borde debes probar sí o sí?</label>
          <textarea id="pred-m10-3-a" class="predict-input" rows="2" placeholder="Anota qué valores de descuento probarías..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Debes probar exactamente el borde <code>50</code>, un valor por encima (<code>70</code> → tope 50 %) y <code>0</code>.</p>
        </div>
      </details>

      <div class="code-playground">
        <textarea class="code-editor" data-file="precio_tdd.py" spellcheck="false">def precio_final(base, descuento=0):
    """Aplica descuento entero con tope máximo de 50%."""
    if descuento < 0:
        descuento = 0
    if descuento > 50:
        descuento = 50
    return base - (base * descuento // 100)</textarea>
        <textarea class="code-editor" data-file="test_precio_tdd.py" data-main="true" spellcheck="false">import io
import unittest
from precio_tdd import precio_final


class TestPrecioTdd(unittest.TestCase):
    def test_descuento_normal(self):
        self.assertEqual(precio_final(10000, 20), 8000)

    def test_descuento_tope_cincuenta(self):
        self.assertEqual(precio_final(10000, 80), 5000)

    def test_descuento_negativo_se_trata_como_cero(self):
        self.assertEqual(precio_final(10000, -10), 10000)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPrecioTdd)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | OK: {res.wasSuccessful()}")</textarea>
      </div>

      <h2>3. Pruebas que cazan mutantes y errores de borde</h2>
      <p>
        Cuando corriges un bug encontrado en producción, la regla de oro es escribir primero una <strong>prueba de
        regresión</strong> que reproduzca el fallo antes de arreglar el código. Así ese mismo bug nunca volverá a
        colarse en el futuro. En los ejercicios de esta lección tus pruebas se ejecutarán tanto contra la función
        correcta como contra versiones defectuosas escondidas (<strong>mutantes</strong>): tus pruebas solo aprobarán si
        pasan con la versión sana y fallan frente a cada mutante.
      </p>

      <div class="code-playground" data-filename="mutante_ejemplo.py" data-expected-error="AssertionError">
        <textarea class="code-editor" spellcheck="false">def es_mayor_edad(edad):
    # Mutante clásico: usó '>' en vez de '>=' (falla justo en el borde 18)
    return edad > 18

assert es_mayor_edad(20) is True
assert es_mayor_edad(18) is True, "El borde 18 fue detectado por la prueba"</textarea>
      </div>

      <p>
        El chequeo por mutantes que acabas de ver resume toda la filosofía de este módulo: una suite de pruebas vale
        tanto como los defectos que es capaz de atrapar. Si introduces un error sutil en la función bajo prueba —como
        invertir un signo, olvidar limpiar espacios o equivocar un límite— una suite sólida debe ponerse en rojo de
        inmediato. En los ejercicios prácticos de abajo pondrás a prueba tus propios casos contra implementaciones
        defectuosas ocultas para comprobar que tus aserciones realmente protegen el código. Practicar tanto completar pruebas existentes como escribir suites nuevas y cazar fallos reales te dará criterio completo para mantener software confiable en cualquier equipo y afrontar con tranquilidad refactorizaciones grandes en proyectos reales sin miedo a romper funcionalidades que ya funcionaban bien.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>edad &gt; 18</code> por <code>edad &gt;= 18</code> en <code>mutante_ejemplo.py</code> y comprueba
          cómo el caso borde <code>18</code> ahora pasa limpiamente.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: repetir el mismo caso típico varias veces sin probar bordes</div>
        <p>
          Probar <code>es_mayor_edad(20)</code>, <code>es_mayor_edad(25)</code> y <code>es_mayor_edad(30)</code> son tres
          líneas que ejercitan exactamente la misma rama: ninguna detecta el bug de cambiar <code>&gt;=</code> por
          <code>&gt;</code>. Incluye siempre el límite exacto (<code>18</code>) y el valor inmediatamente anterior (<code>17</code>).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: depender del tiempo de ejecución o del orden en las aserciones</div>
        <p>
          La salida cruda de consola de <code>unittest</code> incluye duraciones variables como
          <code>Ran 2 tests in 0.001s</code>. Tus pruebas nunca deben comparar relojes, fechas actuales sin fijar ni
          tiempos de CPU; mantén siempre entradas y salidas 100 % deterministas.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. En el ciclo TDD (Rojo → Verde → Refactor), ¿cuál es el propósito de la fase Roja?</p>
          <label class="quiz-option" data-feedback="Incorrecto: refactorizar ocurre al final, cuando ya tienes pruebas en verde protegiéndote.">
            <input type="radio" name="q-m10-3-1" value="a" /> Limpiar y renombrar variables antes de escribir pruebas
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar pruebas elimina tu red de seguridad.">
            <input type="radio" name="q-m10-3-1" value="b" /> Borrar las pruebas que tardan demasiado
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Confirmar que la nueva prueba falla antes de implementar la solución demuestra que realmente detecta el defecto.">
            <input type="radio" name="q-m10-3-1" value="c" /> Escribir una prueba que falle primero para confirmar que valida el comportamiento deseado
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M9) ¿Qué módulo de la biblioteca estándar permite guardar y leer diccionarios o listas en formato JSON?</p>
          <label class="quiz-option" data-feedback="Incorrecto: random sirve para sorteos y simulaciones, no para serializar JSON.">
            <input type="radio" name="q-m10-3-2" value="a" /> <code>random</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El módulo json ofrece json.dumps()/json.dump() y json.loads()/json.load().">
            <input type="radio" name="q-m10-3-2" value="b" /> <code>json</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: math contiene funciones matemáticas, no serialización JSON.">
            <input type="radio" name="q-m10-3-2" value="c" /> <code>math</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Si ejecutas tu suite contra una versión con bug (mutante) y todas tus pruebas siguen pasando, ¿qué significa?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Un mutante sobreviviente revela un hueco o caso borde faltante en tus pruebas.">
            <input type="radio" name="q-m10-3-3" value="a" /> A tus pruebas les falta cubrir ese caso borde o comportamiento
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: que pasen contra código roto es mala señal, no buena.">
            <input type="radio" name="q-m10-3-3" value="b" /> Tu código original es inmune a todos los errores
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: unittest funcionó bien; el problema es la falta de cobertura de las aserciones.">
            <input type="radio" name="q-m10-3-3" value="c" /> <code>unittest</code> está desactivado en Python 3.12
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-3-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-3-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-3-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Estructura cada prueba con el patrón AAA: Preparar (Arrange), Ejecutar (Act) y Verificar (Assert).</li>
          <li>El ciclo TDD (Rojo → Verde → Refactor) garantiza que toda prueba realmente puede fallar.</li>
          <li>Un mutante que sobrevive a tu suite señala un caso borde faltante en tus aserciones.</li>
          <li>Escribe una prueba de regresión cada vez que corrijas un bug para impedir que vuelva a aparecer.</li>
          <li>Mantén tus pruebas deterministas, rápidas e independientes del reloj o del orden de ejecución.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Repasa tus insignias y tabla de aserciones en el
          <a href="#m10-resumen">Resumen del Módulo 10</a> antes de dar el salto al
          <a href="#m11-leccion-1">Módulo 11: Python Pythónico</a>.
        </p>
      </section>
`
  },
  {
    id: "m10-resumen",
    title: "Resumen del Módulo 10",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 10</h1>
      <p>
        En este módulo aprendiste a construir una red de seguridad automática para tu código con <code>unittest</code>.
        Ahora entiendes la diferencia entre probar a mano y contar con evidencia reproducible, sabes distinguir
        <code>FAIL</code> de <code>ERROR</code> en Python 3.12, dominas las aserciones expresivas
        (<code>assertEqual</code>, <code>assertAlmostEqual</code>, <code>assertIn</code>, <code>assertRaises</code>) y
        usas <code>setUp(self)</code> para aislar instancias en clases con estado.
      </p>
      <p>
        También aplicaste el patrón AAA, el ciclo TDD (Rojo → Verde → Refactor) y la verificación frente a mutantes para
        comprobar que tus pruebas realmente detectan bugs en casos típicos, casos borde y casos de error.
      </p>

      <h2>Insignias del Módulo 10</h2>
      <div id="m10-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m10-b1">
          <div class="mod-badge-title">🧪 Primer test</div>
          <div class="mod-badge-desc">Completa los ejercicios 11-1 y 11-2 o la Lección 1.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b2">
          <div class="mod-badge-title">🏛️ Probador de clases</div>
          <div class="mod-badge-desc">Completa el ejercicio 11-3 o la Lección 2.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b3">
          <div class="mod-badge-title">🟢 Semáforo verde</div>
          <div class="mod-badge-desc">Completa 11-1, 11-2 y 11-3 con todas las pruebas en verde.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b4">
          <div class="mod-badge-title">🔁 Amante del TDD</div>
          <div class="mod-badge-desc">Completa los 3 pasos del mini ejemplo de TDD en la Lección 3.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 10</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m10-cheatsheet-print">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m10-cheatsheet-download">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Herramienta</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Caso de prueba</td><td><code>class TestX(unittest.TestCase):</code></td><td>Agrupa métodos <code>test_*</code> verificables.</td></tr>
          <tr><td>Igualdad exacta</td><td><code>self.assertEqual(a, b)</code></td><td>Verifica retorno exacto en enteros, textos y colecciones.</td></tr>
          <tr><td>Flotantes</td><td><code>self.assertAlmostEqual(a, b)</code></td><td>Evita falsos fallos por decimales binarios.</td></tr>
          <tr><td>Pertenencia</td><td><code>self.assertIn(x, lista)</code></td><td>Comprueba que un elemento o subcadena esté presente.</td></tr>
          <tr><td>Excepciones</td><td><code>with self.assertRaises(ValueError):</code></td><td>Valida que entradas erróneas disparen la excepción esperada.</td></tr>
          <tr><td>Aislamiento</td><td><code>def setUp(self):</code></td><td>Crea instancias frescas antes de cada método <code>test_*</code>.</td></tr>
          <tr><td>Ciclo TDD</td><td>Rojo → Verde → Refactor</td><td>Ver fallar la prueba antes de escribir el código mínimo.</td></tr>
        </tbody>
      </table>

      <h2>Errores típicos para recordar</h2>
      <ul>
        <li>Olvidar el prefijo <code>test_</code> en el nombre del método (<code>unittest</code> lo ignora en silencio).</li>
        <li>Escribir <code>setup()</code> en minúsculas en vez de <code>setUp()</code>, dejando atributos sin inicializar.</li>
        <li>Dejar pruebas vacías con <code>pass</code> o aserciones triviales como <code>self.assertTrue(True)</code> que nunca detectan mutantes.</li>
        <li>Comparar flotantes con <code>assertEqual(0.1 + 0.2, 0.3)</code> en lugar de <code>assertAlmostEqual</code>.</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final antes de pasar al Módulo 11.</p>

      <div id="mod10-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Con qué prefijo deben empezar los métodos dentro de <code>unittest.TestCase</code> para ejecutarse automáticamente?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q1" value="a" /> <code>check_</code></label>
            <label class="quiz-option"><input type="radio" name="m10q1" value="b" /> <code>test_</code></label>
            <label class="quiz-option"><input type="radio" name="m10q1" value="c" /> <code>run_</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Qué significa un punto (<code>.</code>) en la salida de <code>unittest</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q2" value="a" /> Que una prueba unitaria pasó correctamente.</label>
            <label class="quiz-option"><input type="radio" name="m10q2" value="b" /> Que la prueba fue omitida.</label>
            <label class="quiz-option"><input type="radio" name="m10q2" value="c" /> Que ocurrió un error de sintaxis.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Cuál es la diferencia entre <code>F</code> y <code>E</code> en <code>unittest</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q3" value="a" /> Son sinónimos.</label>
            <label class="quiz-option"><input type="radio" name="m10q3" value="b" /> <code>F</code> es error de sintaxis y <code>E</code> es éxito.</label>
            <label class="quiz-option"><input type="radio" name="m10q3" value="c" /> <code>F</code> indica que falló una aserción (<code>assert*</code>); <code>E</code> indica que el código lanzó una excepción no capturada.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. Si una prueba que representa un requisito correcto falla al cambiar tu función, ¿qué debes hacer?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q4" value="a" /> Borrar la prueba.</label>
            <label class="quiz-option"><input type="radio" name="m10q4" value="b" /> Corregir el código de la función para que cumpla el requisito.</label>
            <label class="quiz-option"><input type="radio" name="m10q4" value="c" /> Cambiar el valor esperado en la prueba para que coincida con el bug.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué método usas para comprobar que un elemento está dentro de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q5" value="a" /> <code>self.assertIn(elemento, lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m10q5" value="b" /> <code>self.assertEqual(elemento, lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m10q5" value="c" /> <code>self.assertFalse(elemento)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Cuándo se ejecuta el método <code>setUp(self)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q6" value="a" /> Solo una vez al final de todas las pruebas.</label>
            <label class="quiz-option"><input type="radio" name="m10q6" value="b" /> Únicamente si una prueba falla.</label>
            <label class="quiz-option"><input type="radio" name="m10q6" value="c" /> Antes de cada método <code>test_*</code>, creando objetos limpios e independientes.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Por qué añadimos <code>argv=[""], exit=False</code> en <code>unittest.main(...)</code> en Pyodide?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q7" value="a" /> Para desactivar las aserciones.</label>
            <label class="quiz-option"><input type="radio" name="m10q7" value="b" /> Para que <code>unittest</code> no intente leer argumentos CLI ni cerrar el intérprete con <code>SystemExit</code>.</label>
            <label class="quiz-option"><input type="radio" name="m10q7" value="c" /> Para ejecutar solo la primera prueba.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Qué son los "casos límite" al diseñar pruebas?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q8" value="a" /> Entradas extremas o especiales como cadenas vacías, cero o números negativos.</label>
            <label class="quiz-option"><input type="radio" name="m10q8" value="b" /> Pruebas que siempre deben fallar.</label>
            <label class="quiz-option"><input type="radio" name="m10q8" value="c" /> Comentarios al final del archivo.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Cuál es el ciclo clásico de TDD?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q9" value="a" /> Escribir todo el programa y probarlo al mes siguiente.</label>
            <label class="quiz-option"><input type="radio" name="m10q9" value="b" /> Borrar pruebas → Escribir código → Imprimir.</label>
            <label class="quiz-option"><input type="radio" name="m10q9" value="c" /> Prueba que falla (Rojo) → Código mínimo que pasa (Verde) → Refactorizar.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué método de <code>unittest</code> permite verificar que una función lanza una excepción concreta?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q10" value="a" /> <code>self.assertError()</code></label>
            <label class="quiz-option"><input type="radio" name="m10q10" value="b" /> <code>self.assertRaises()</code></label>
            <label class="quiz-option"><input type="radio" name="m10q10" value="c" /> <code>self.assertExcept()</code></label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente paso:</strong> En el <a href="#m11-leccion-1">Módulo 11 · Lección 1</a> aprenderás a escribir
        código más limpio, conciso y expresivo al estilo pythónico.
      </p>
`
  }
];
