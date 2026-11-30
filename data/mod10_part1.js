window.MOD10_PART1 = [
  {
    id: "m10-leccion-1",
    v: 2,
    title: "Lección 1. Probar una función",
    isSub: false,
    html: `
      <h1>Módulo 10 · Lección 1: Probar una función</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-3">Funciones con <code>return</code></a> y <a href="#m8-leccion-3">Herencia de clases</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar la diferencia entre probar a mano y contar con evidencia automática verificable.</li>
            <li>Escribir pruebas unitarias para funciones con <code>unittest.TestCase</code> y <code>self.assertEqual()</code>.</li>
            <li>Distinguir casos típicos, casos borde y casos de error, y comprobar que una prueba realmente puede fallar.</li>
            <li>Interpretar la salida real de <code>unittest</code> en Python 3.12 distinguiendo <code>FAIL</code> de <code>ERROR</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que ajustas una función de descuentos en la tienda de tu barrio para agregar una promoción de fin de
        semana y, sin darte cuenta, rompes el cálculo para compras normales. Nadie lo nota hasta que un cliente reclama
        al revisar su boleta. Una <strong>prueba automática</strong> funciona como un revisor incansable: ejecuta tus
        casos clave en milisegundos tras cada cambio y te avisa de inmediato si algo dejó de cumplirse.
      </p>

      <h2>1. Evidencia automática frente a "creo que funciona"</h2>
      <p>
        Probar un programa tecleando dos ejemplos a mano demuestra que funcionó hace cinco minutos, pero no te protege
        cuando cambias una línea mañana. En Python, el módulo estándar <code>unittest</code> te permite agrupar
        verificaciones dentro de una subclase de <code>unittest.TestCase</code> (aprovechando la herencia que ya dominas
        del <a href="#m8-leccion-3">Módulo 8</a>). Cada método cuyo nombre comienza con <code>test_</code> es ejecutado
        automáticamente por el corredor de pruebas.
      </p>
      <p>
        Piensa en cada método <code>test_*</code> como un experimento reproducible con tres pasos: preparas una entrada
        concreta, llamas a la función bajo prueba y comparas el resultado real contra el resultado esperado usando un
        método de aserción como <code>self.assertEqual(obtenido, esperado)</code>. Si coinciden, la prueba pasa; si
        difieren, Python señala la línea exacta y ambos valores para que corrijas el problema sin adivinar.
      </p>

      <div id="m10-traffic-light" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m10-1-a">Si en <code>test_nombre_apellido.py</code> llamamos a <code>formatear_nombre("ana", "rojas")</code> y esperamos <code>"Ana Rojas"</code>, ¿cuántas pruebas correrán y cuál será el resultado?</label>
          <textarea id="pred-m10-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Corren 2 pruebas (<code>test_nombre_simple</code> y <code>test_con_espacios</code>) y ambas pasan porque la función limpia espacios y aplica <code>.title()</code>.</p>
        </div>
      </details>

      <div class="code-playground">
        <textarea class="code-editor" data-file="nombre_apellido.py" spellcheck="false">def formatear_nombre(nombre, apellido):
    """Devuelve 'Nombre Apellido' limpio y capitalizado."""
    return f"{nombre.strip()} {apellido.strip()}".title()</textarea>
        <textarea class="code-editor" data-file="test_nombre_apellido.py" data-main="true" spellcheck="false">import io
import unittest
from nombre_apellido import formatear_nombre


class TestNombreApellido(unittest.TestCase):
    def test_nombre_simple(self):
        self.assertEqual(formatear_nombre("ana", "rojas"), "Ana Rojas")

    def test_con_espacios(self):
        self.assertEqual(formatear_nombre("  diego ", " soto "), "Diego Soto")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestNombreApellido)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | Fallos: {len(res.failures)} | OK: {res.wasSuccessful()}")</textarea>
      </div>

      <h2>2. Por qué una prueba debe poder fallar: típico, borde y error</h2>
      <p>
        Una prueba que siempre dice "todo bien" —como un método vacío con <code>pass</code> o un
        <code>self.assertTrue(True)</code>— no sirve de nada: te da una falsa sensación de seguridad. Para confiar en
        una batería de pruebas debes diseñar al menos tres familias de casos: un <strong>caso típico</strong> (el uso
        habitual), un <strong>caso borde</strong> (cero, cadena vacía, el límite exacto de una condición) y un
        <strong>caso de error</strong> (verificar con <code>self.assertRaises(ValueError)</code> que una entrada
        inválida dispare la excepción esperada).
      </p>
      <p>
        En el siguiente bloque probamos una calculadora de división con <code>assertEqual</code> y
        <code>assertRaises(ZeroDivisionError)</code> para verificar tanto el camino feliz como la protección ante
        divisiones por cero.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="calculadora.py" spellcheck="false">def dividir(a, b):
    if b == 0:
        raise ZeroDivisionError("No se puede dividir por cero")
    return a / b</textarea>
        <textarea class="code-editor" data-file="test_calculadora.py" data-main="true" spellcheck="false">import io
import unittest
from calculadora import dividir


class TestCalculadora(unittest.TestCase):
    def test_division_tipica(self):
        self.assertEqual(dividir(10, 2), 5.0)

    def test_division_cero_lanza_error(self):
        with self.assertRaises(ZeroDivisionError):
            dividir(10, 0)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestCalculadora)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(f"Pruebas: {res.testsRun} | Fallos: {len(res.failures)} | Errores: {len(res.errors)}")</textarea>
      </div>

      <div id="m10-pass-fail-game" class="viz-card"></div>

      <h2>3. Observar un fallo real: <code>AssertionError</code>, <code>FAIL</code> y <code>ERROR</code></h2>
      <p>
        Cuando una verificación falla porque el resultado real no coincide con lo esperado, Python lanza
        <code>AssertionError</code> y <code>unittest</code> lo clasifica como <strong><code>FAIL</code></strong>. En
        cambio, si el código explota con otra excepción no esperada —como <code>ZeroDivisionError</code> o
        <code>KeyError</code>— antes de llegar a la aserción, <code>unittest</code> lo marca como
        <strong><code>ERROR</code></strong>. Ejecuta el siguiente bloque diseñado para fallar a propósito y observa el
        <code>AssertionError</code> real de Python 3.12.
      </p>

      <div class="code-playground" data-filename="fallo_proposito.py" data-expected-error="AssertionError">
        <textarea class="code-editor" spellcheck="false">def aplicar_descuento(monto, porcentaje):
    # Bug deliberado: suma el descuento en vez de restarlo
    return monto + (monto * porcentaje // 100)

resultado = aplicar_descuento(10000, 10)
assert resultado == 9000, f"Esperaba 9000, obtuve {resultado}"</textarea>
      </div>

      <p>
        Acostumbrarte a leer la salida de una prueba fallida con calma es una de las habilidades más rentables de todo
        este curso. Cuando una prueba falla, Python te entrega tres pistas concretas en un solo bloque: el nombre del
        método de prueba que falló, la línea exacta donde ocurrió la discrepancia y la comparación entre el valor real
        obtenido y el valor que esperabas. Con esa información puedes ir directo a la función defectuosa en lugar de
        llenar tu programa de impresiones temporales buscando a ciegas.
      </p>
      <p>
        Otro principio clave consiste en mantener las pruebas rápidas y completamente deterministas: si una batería de
        pruebas tarda una fracción de segundo y devuelve siempre el mismo veredicto al ejecutarla dos veces seguidas,
        la correrás cada pocos minutos sin pereza. Por eso en nuestros ejemplos capturamos el resumen de resultados sin
        depender de los milisegundos variables que imprime el reloj de la consola. Con esta rutina simple, cada función que publiques en tus proyectos tendrá un respaldo verificable desde el primer día.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Corrige el signo <code>+</code> por <code>-</code> en <code>aplicar_descuento</code> dentro de
          <code>fallo_proposito.py</code> y verifica que la aserción deja de fallar. Luego prueba el borde
          <code>porcentaje=0</code> y <code>porcentaje=100</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar el prefijo <code>test_</code> o dejar el método con <code>pass</code></div>
        <p>
          Si nombras un método <code>def comprobar_descuento(self):</code> sin empezar por <code>test_</code>,
          <code>unittest</code> lo ignora por completo e informa <code>Ran 0 tests ... OK</code>. Del mismo modo, un
          método <code>test_*</code> con solo <code>pass</code> o <code>self.assertTrue(True)</code> pasa incluso si tu
          función está completamente rota.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: confundir <code>FAIL</code> con <code>ERROR</code> en la salida de <code>unittest</code></div>
        <p>
          Al ejecutar pruebas en Python 3.12, una aserción incumplida muestra:
        </p>
        <pre><code>FAIL: test_fail (__main__.Demo.test_fail)
AssertionError: 4 != 5</code></pre>
        <p>
          Mientras que una excepción inesperada antes de evaluar la aserción muestra:
        </p>
        <pre><code>ERROR: test_err (__main__.Demo.test_err)
ZeroDivisionError: division by zero</code></pre>
        <p>
          Leer esa primera palabra (<code>FAIL</code> vs. <code>ERROR</code>) te indica de inmediato si falló tu
          lógica de negocio o si tu código se estrelló con una excepción sin controlar.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En <code>unittest</code>, ¿qué ocurre si un método de prueba se llama <code>verificar_precio(self)</code> sin el prefijo <code>test_</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: unittest no lanza SyntaxError; simplemente no lo reconoce como caso de prueba.">
            <input type="radio" name="q-m10-1-1" value="a" /> Lanza <code>SyntaxError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El cargador de unittest solo ejecuta métodos cuyo nombre empiece por test_.">
            <input type="radio" name="q-m10-1-1" value="b" /> El corredor lo ignora y nunca lo ejecuta
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los métodos sin prefijo test_ se tratan como auxiliares, no se ejecutan solos.">
            <input type="radio" name="q-m10-1-1" value="c" /> Lo ejecuta al final automáticamente
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M9) ¿Qué sentencia permite abrir un archivo garantizando que se cierre automáticamente aunque ocurra un error?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El gestor de contexto with open(...) cierra el archivo automáticamente al salir del bloque.">
            <input type="radio" name="q-m10-1-2" value="a" /> <code>with open(...) as f:</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: un bucle while no cierra archivos por sí solo.">
            <input type="radio" name="q-m10-1-2" value="b" /> <code>while open(...):</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: pass no gestiona recursos ni cierra archivos.">
            <input type="radio" name="q-m10-1-2" value="c" /> <code>pass open(...)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Quieres confirmar que <code>dividir(10, 0)</code> lanza <code>ZeroDivisionError</code>. ¿Qué aserción corresponde?</p>
          <label class="quiz-option" data-feedback="Incorrecto: assertEqual compararía el valor devuelto, pero la llamada explota antes de devolver nada.">
            <input type="radio" name="q-m10-1-3" value="a" /> <code>self.assertEqual(dividir(10, 0), ZeroDivisionError)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: assertTrue(True) nunca ejecuta dividir ni comprueba la excepción.">
            <input type="radio" name="q-m10-1-3" value="b" /> <code>self.assertTrue(True)</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El contexto with self.assertRaises(ZeroDivisionError): pasa solo si el bloque lanza esa excepción.">
            <input type="radio" name="q-m10-1-3" value="c" /> <code>with self.assertRaises(ZeroDivisionError): dividir(10, 0)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-11-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-11-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m10-1-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Una prueba automática es un revisor reproducible que ejecuta tu código y valida evidencia concreta.</li>
          <li>Usa subclases de <code>unittest.TestCase</code> con métodos que empiecen por <code>test_</code>.</li>
          <li>Cubre siempre casos típicos, casos borde y casos de error (<code>self.assertRaises</code>).</li>
          <li>Una prueba vacía con <code>pass</code> o <code>assertTrue(True)</code> siempre pasa y no detecta errores reales.</li>
          <li><code>FAIL</code> indica una aserción incumplida (<code>AssertionError</code>); <code>ERROR</code> indica una excepción inesperada.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m10-leccion-2">Lección 2: Probar una clase</a> aprenderás a usar
          <code>setUp()</code> para aislar instancias entre pruebas y elegir la aserción exacta para cada situación.
        </p>
      </section>
`
  }
];
