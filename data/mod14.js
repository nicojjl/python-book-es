/**
 * Módulo 14: Errores, Recursos y Datos + Mini Banco v2 (Plantilla v2 — 6 lecciones, resumen y proyecto).
 */
window.MOD14_DATA = [
  {
    id: "m14-leccion-1",
    title: "Lección 1. Excepciones: flujo completo y lectura de tracebacks",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-3">Excepciones básicas (M9-L3)</a> y <a href="#m13-proyecto-minibanco">Mini Banco v1 (M13)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Leer un <em><span lang="en">traceback</span></em> real de Python 3.12 de abajo hacia arriba para aislar la causa raíz en segundos.</li>
            <li>Usar con precisión las cuatro cláusulas <code>try / except / else / finally</code> sin ocultar errores ni valores de retorno.</li>
            <li>Decidir qué capa del programa debe capturar una excepción y cuándo conviene dejarla propagar.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 1: Excepciones: flujo completo y lectura de tracebacks</h1>

      <p>Imagina que a las dos de la madrugada un proceso nocturno de transferencias en una cooperativa de Córdoba falla y deja en la pantalla diez líneas de <em><span lang="en">traceback</span></em>. Quien empieza a programar suele entrar en pánico y lee el mensaje de arriba hacia abajo intentando adivinar qué archivo rompió todo. En realidad, una excepción en Python funciona como una <strong>alarma que sube por la pila de llamadas</strong> desde la función más interna hasta que alguna capa decide atenderla con un <code>except</code> compatible. Dominar ese viaje —y saber leer un <span lang="en">traceback</span> al revés— convierte los fallos en tu mejor herramienta de diagnóstico.</p>

      <h2>1. Lectura guiada de un <em><span lang="en">traceback</span></em> real (de abajo hacia arriba)</h2>
      <p>Cuando una excepción no se captura, Python imprime la pila de llamadas en orden cronológico: la primera función que llamó arriba y el punto exacto donde estalló el error abajo. Por eso la regla práctica es leer siempre <strong>de abajo hacia arriba</strong>: primero miras la última línea (tipo de excepción y mensaje, por ejemplo <code>ZeroDivisionError: division by zero</code>), luego la línea inmediatamente superior (archivo, número de línea y expresión culpable) y solo después subes para entender con qué argumentos llegó tu programa hasta ahí.</p>
      <pre><code>Traceback (most recent call last):
  File "caja.py", line 8, in &lt;module&gt;
    print(cuota_mensual(120000, 0))
  File "caja.py", line 5, in cuota_mensual
    return dividir(monto, cuotas)
  File "caja.py", line 2, in dividir
    return a / b
ZeroDivisionError: division by zero</code></pre>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente llamamos a <code>cuota_mensual(120000, 0)</code> que a su vez llama a <code>dividir(a, b)</code>. ¿En qué función aparecerá la línea culpable justo encima de <code>ZeroDivisionError: division by zero</code>?</p>
      </details>

      <div class="code-playground" data-filename="traceback_real.py" data-expected-error="ZeroDivisionError">
        <textarea class="code-editor" spellcheck="false">def dividir(a, b):
    return a / b

def cuota_mensual(monto, cuotas):
    return dividir(monto, cuotas)

print(cuota_mensual(120000, 0))</textarea>
      </div>

      <h2>2. Flujo completo: <code>try / except / else / finally</code></h2>
      <p>En el Módulo 9 viste lo básico de <code>try / except</code>. En código profesional cada una de las cuatro cláusulas tiene una misión exacta: <code>try</code> encierra <em>únicamente</em> la operación que puede fallar; <code>except TipoError as err:</code> atiende el fallo previsto; <code>else</code> corre solo si <code>try</code> terminó limpio (evitando capturar por accidente errores de pasos posteriores); y <code>finally</code> corre <strong>siempre</strong>, haya error, éxito o incluso un <code>return</code> previo, lo que lo hace ideal para liberar recursos o cerrar sesiones.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ejecutamos <code>procesar_pago("15000")</code> y luego <code>procesar_pago("mil")</code>. ¿En cuál de las dos llamadas se imprime <code>else</code> y en cuántas se imprime <code>finally</code>?</p>
      </details>

      <div class="code-playground" data-filename="flujo_try_completo.py">
        <textarea class="code-editor" spellcheck="false">def procesar_pago(texto):
    try:
        monto = int(texto)
    except ValueError as err:
        print("Rechazado:", err)
        return None
    else:
        print("Validado en else:", monto)
        return monto
    finally:
        print("Cierre de auditoría (finally)")

print("R1:", procesar_pago("15000"))
print("R2:", procesar_pago("mil"))</textarea>
      </div>

      <p>Veamos un criterio práctico que te ahorrará muchos errores de diseño: piensa en cada función como un nivel de responsabilidad. Una función de bajo nivel que convierte texto a número o lee un archivo solo debe capturar la excepción si puede resolverla localmente (por ejemplo, devolviendo un valor por defecto acordado). Si no puede resolverla, lo más limpio es <strong>no poner ningún <code>try</code></strong> y dejar que la excepción suba hasta la capa coordinadora que decide si reintenta, muestra un aviso al usuario o registra el incidente. Atrapar errores demasiado pronto y devolver <code>None</code> sin avisar suele provocar <code>TypeError: unsupported operand type(s)</code> diez líneas más adelante, lejos del origen real del problema.</p>
      <p>Recuerda también que la cláusula <code>finally</code> se ejecuta incluso cuando el bloque <code>try</code> termina con <code>return</code>, <code>break</code> o una excepción no capturada; por eso es el lugar reservado exclusivamente para cerrar archivos, restaurar banderas o registrar marcas de cierre. Cuando domines la lectura de tracebacks de abajo hacia arriba y separes limpiamente las responsabilidades entre <code>try</code>, <code>except</code>, <code>else</code> y <code>finally</code>, tus programas fallarán de forma predecible y mucho más fácil de depurar en producción.</p>

      <h3>Visualizador interactivo del flujo <code>try / except / else / finally</code></h3>
      <div id="m14-finally-flow" class="viz-card"></div>

      <h2>3. Dos errores críticos: <code>except:</code> demasiado amplio y <code>return</code> dentro de <code>finally</code></h2>
      <p>Cuando escribes un <code>except:</code> desnudo (o un <code>except Exception:</code> que traga todo con <code>pass</code>), tu código atrapa también fallos de programación como <code>NameError</code>, <code>TypeError</code> o <code>KeyError</code>, convirtiendo un error evidente en un bug silencioso imposible de rastrear. Captura siempre la excepción más específica posible en la capa que realmente sabe cómo recuperarse; si una función auxiliar no sabe qué hacer ante un fallo, deja que la alarma suba hacia quien la llamó.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: colocar un <code>return</code> dentro de <code>finally</code></div>
        <p>Como <code>finally</code> se ejecuta siempre al salir de la función, poner un <code>return</code> dentro de <code>finally</code> <strong>sobrescribe</strong> el valor devuelto por <code>try</code>/<code>else</code> e incluso <strong>silencia</strong> cualquier excepción que se estuviera propagando. Nunca pongas <code>return</code> ni <code>break</code> dentro de un bloque <code>finally</code>.</p>
      </div>

      <div class="code-playground" data-filename="finally_enmascara_return.py">
        <textarea class="code-editor" spellcheck="false">def ejemplo_peligroso():
    try:
        return "valor_real"
    finally:
        return "valor_enmascarado"

def ejemplo_correcto():
    try:
        return "valor_real"
    finally:
        print("Limpieza sin sobrescribir el retorno")

print("Peligroso devuelve:", ejemplo_peligroso())
print("Correcto devuelve:", ejemplo_correcto())</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: <code>except Exception: pass</code> demasiado amplio</div>
        <p>Capturar <code>Exception</code> sin registrar ni re-lanzar oculta fallos reales de tus propios objetos (como <code>AttributeError: 'CuentaBancaria' object has no attribute 'saldoo'</code>). Reserva <code>except Exception</code> solo para la frontera más externa de una aplicación que registra la traza completa antes de continuar o cerrar.</p>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 1</div>
        <p>En Mini Banco v1 (<a href="#m13-proyecto-minibanco">M13</a>) las cuentas lanzaban <code>ValueError</code>. Antes de crear nuestras excepciones propias en la Lección 2, aseguramos que cada operación en <code>CuentaBancaria</code> deje propagar errores inesperados y use <code>finally</code> únicamente para limpieza sin enmascarar retornos.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Al leer un <em><span lang="en">traceback</span></em> de Python 3.12 con cinco llamadas anidadas, ¿por dónde conviene empezar?</p>
          <label class="quiz-option" data-feedback="Incorrecto: la primera línea arriba suele ser el punto de entrada general, no la causa inmediata."><input type="radio" name="m14l1q1" value="a" /> Por la primera línea de arriba.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Abajo aparecen el tipo exacto de excepción, el mensaje y la línea inmediata donde se produjo el error."><input type="radio" name="m14l1q1" value="b" /> Por la última línea de abajo (tipo de error y mensaje) subiendo por la pila.</label>
          <label class="quiz-option" data-feedback="Incorrecto: la línea media no indica ni el tipo de error ni el origen exacto."><input type="radio" name="m14l1q1" value="c" /> Por la línea del medio.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M13) Si intentas asignar un campo en un <code>@dataclass(frozen=True)</code>, ¿qué excepción concreta debes capturar?</p>
          <label class="quiz-option" data-feedback="Incorrecto: ValueError corresponde a valores fuera de rango, no a inmutabilidad."><input type="radio" name="m14l1q2" value="a" /> <code>ValueError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError corresponde a claves ausentes en diccionarios."><input type="radio" name="m14l1q2" value="b" /> <code>KeyError</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: dataclasses.FrozenInstanceError (subclase de AttributeError)."><input type="radio" name="m14l1q2" value="c" /> <code>FrozenInstanceError</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Qué ocurre si una función tiene <code>return 10</code> en <code>try</code> y <code>return 20</code> en <code>finally</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El return dentro de finally sobrescribe el 10 y devuelve 20, ocultando incluso excepciones."><input type="radio" name="m14l1q3" value="a" /> Devuelve <code>20</code> porque <code>finally</code> enmascara el <code>return</code> anterior.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Python ejecuta finally antes de abandonar la función, reemplazando el retorno."><input type="radio" name="m14l1q3" value="b" /> Devuelve <code>10</code> e ignora <code>finally</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: es sintaxis válida pero una trampa lógica muy peligrosa."><input type="radio" name="m14l1q3" value="c" /> Lanza <code>SyntaxError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Una excepción viaja hacia arriba por la pila de llamadas hasta encontrar un <code>except</code> compatible.</li>
          <li>Lee todo <em><span lang="en">traceback</span></em> de abajo hacia arriba: tipo y mensaje primero, luego la línea culpable.</li>
          <li>Usa <code>try</code> pequeño, <code>except</code> específico, <code>else</code> para el camino feliz y <code>finally</code> para limpieza.</li>
          <li>Nunca pongas <code>return</code> dentro de <code>finally</code> ni uses <code>except:</code> desnudo que oculte bugs.</li>
          <li>Solo captura una excepción en la capa que realmente sabe recuperarse o traducirla.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m14-l2">Lección 2</a> crearás jerarquías de excepciones propias y aprenderás a encadenar causas con <code>raise ... from</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-m14-1-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-m14-1-2"></div>
`
  },
  {
    id: "m14-l2",
    title: "Lección 2. Excepciones propias, raise y raise ... from",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m14-leccion-1">Flujo de excepciones (M14-L1)</a> y <a href="#m13-leccion-3">Herencia (M13-L4)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Diseñar una jerarquía de excepciones propias heredando de <code>Exception</code> con atributos de contexto útiles.</li>
            <li>Reemplazar errores genéricos (<code>ValueError</code>) por errores de dominio precisos sin romper compatibilidad.</li>
            <li>Preservar la causa original de un fallo técnico entre capas usando <code>raise ErrorDominio(...) from err</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 2: Excepciones propias, <code>raise</code> y <code>raise ... from</code></h1>

      <p>En <a href="#m13-proyecto-minibanco">Mini Banco v1 (M13)</a> dejamos una promesa explícita: tanto un monto negativo como un retiro sin fondos lanzaban el mismo <code>ValueError</code> genérico. Si la interfaz de tu cooperativa quiere mostrar un botón «Solicitar aumento de sobregiro» solo cuando faltan fondos —pero nunca cuando alguien teclea <code>-500</code>—, depender de comparar cadenas de texto en el mensaje de <code>ValueError</code> es frágil y se rompe al cambiar una palabra. La solución profesional es definir una <strong>jerarquía de excepciones propias</strong> del dominio.</p>

      <h2>1. Jerarquía de excepciones de dominio con contexto</h2>
      <p>Antes de crear excepciones propias, toda falla de negocio se mezclaba bajo <code>ValueError</code>. Al definir una clase base <code>class ErrorBanco(Exception): pass</code> y derivar subclases concretas (<code>MontoInvalidoError</code>, <code>SaldoInsuficienteError</code>), quien llama a tu biblioteca puede elegir el nivel de granularidad: capturar <code>except SaldoInsuficienteError:</code> para ofrecer una alternativa puntual, o capturar <code>except ErrorBanco:</code> para atrapar cualquier error de negocio del banco en un solo lugar. Además, puedes guardar atributos como <code>self.saldo</code> y <code>self.monto</code> dentro de la excepción para que quien la captura tome decisiones exactas sin analizar texto.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Definimos <code>SaldoInsuficienteError(ErrorBanco, ValueError)</code> guardando <code>saldo</code> y <code>monto</code>. Si capturamos <code>except SaldoInsuficienteError as e:</code>, ¿qué valor tendrá <code>e.faltante</code> al intentar retirar <code>15000</code> con saldo <code>10000</code>?</p>
      </details>

      <div class="code-playground" data-filename="jerarquia_banco.py">
        <textarea class="code-editor" spellcheck="false">class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    def __init__(self, saldo, monto):
        self.saldo = saldo
        self.monto = monto
        self.faltante = monto - saldo
        super().__init__(f"Saldo {saldo} insuficiente para retirar {monto}")

def retirar(saldo, monto):
    if monto <= 0:
        raise MontoInvalidoError("El monto debe ser positivo")
    if monto > saldo:
        raise SaldoInsuficienteError(saldo, monto)
    return saldo - monto

try:
    retirar(10000, 15000)
except SaldoInsuficienteError as err:
    print("Error:", err)
    print("Faltan:", err.faltante)
    print("¿Es también ErrorBanco y ValueError?:", isinstance(err, ErrorBanco), isinstance(err, ValueError))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Fíjate en por qué heredamos de <code>(ErrorBanco, ValueError)</code>: así cualquier prueba o código del Módulo 13 que aún atrape <code>except ValueError:</code> sigue funcionando sin romperse, mientras el código nuevo puede distinguir <code>SaldoInsuficienteError</code> de <code>MontoInvalidoError</code>.</p>
      </div>

      <h2>2. Encadenamiento de excepciones con <code>raise ... from err</code></h2>
      <p>Supón que una función de alto nivel <code>cargar_config_banco(texto)</code> llama a <code>int(texto)</code> y ocurre un <code>ValueError</code> interno. Si quieres traducir ese error técnico a un error claro de tu dominio (<code>ConfigBancoError</code>) sin perder la pista de qué lo causó realmente, usas <code>raise ConfigBancoError("Tasa inválida") from err</code>. Python guarda el error original en el atributo <code>__cause__</code> e imprime ambos en el <span lang="en">traceback</span> conectados por <em>«The above exception was the direct cause of the following exception»</em>. En cambio, si escribes <code>raise ... from None</code>, ocultas deliberadamente el detalle interno.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Al convertir <code>"abc"</code> dentro de <code>parsear_monto</code> y relanzar <code>MontoInvalidoError(...) from err</code>, ¿qué tipo tendrá <code>e.__cause__</code>?</p>
      </details>

      <div class="code-playground" data-filename="raise_from_demo.py">
        <textarea class="code-editor" spellcheck="false">class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

def parsear_monto(texto):
    try:
        valor = int(texto)
    except ValueError as err:
        raise MontoInvalidoError(f"Monto no numérico: {texto!r}") from err
    if valor <= 0:
        raise MontoInvalidoError("El monto debe ser mayor a cero")
    return valor

try:
    parsear_monto("abc")
except MontoInvalidoError as err:
    print("Dominio:", type(err).__name__, "-", err)
    print("Causa original:", type(err.__cause__).__name__)</textarea>
      </div>

      <div class="code-playground" data-filename="error_dominio_no_capturado.py" data-expected-error="SaldoInsuficienteError">
        <textarea class="code-editor" spellcheck="false">class ErrorBanco(Exception):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

raise SaldoInsuficienteError("Fondos insuficientes: saldo 5000, retiro 9000")</textarea>
      </div>

      <h2>3. Reglas para heredar de <code>Exception</code> y no de <code>BaseException</code></h2>
      <p>Toda excepción que definas en tu proyecto debe heredar de <code>Exception</code> (nunca directamente de <code>BaseException</code>). <code>BaseException</code> está reservada para señales del sistema como <code>KeyboardInterrupt</code> y <code>SystemExit</code>; si heredaras de ella, un <code>except Exception:</code> en un servidor web no podría atrapar tus errores de negocio. Recuerda también que al re-lanzar la misma excepción tras registrarla, debes escribir simplemente <code>raise</code> sin argumentos para no truncar la traza original.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir <code>raise err</code> sin <code>from</code> al traducir excepciones</div>
        <p>Si capturas un error técnico y lanzas una excepción nueva sin <code>from err</code>, Python interpreta que ocurrió un <em>segundo</em> error accidental mientras atendías el primero (<code>__context__</code> en vez de <code>__cause__</code>). Usa siempre <code>raise NuevoError(...) from err</code> cuando la traducción sea intencional.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: poner una excepción padre antes de una subclase en <code>except</code></div>
        <p>Python evalúa las cláusulas <code>except</code> de arriba hacia abajo. Si escribes <code>except ErrorBanco:</code> encima de <code>except SaldoInsuficienteError:</code>, la rama hija jamás se ejecutará porque la madre ya la capturó primero. Ordena siempre de la más específica a la más general.</p>
      </div>

      <p>Piensa en cómo escala este patrón en un equipo real. Cuando publicas un módulo bancario o de inventario con su propia jerarquía de excepciones documentada, cualquier otro programador que integre tu código puede escribir bloques <code>except</code> precisos y expresivos sin leer tu implementación interna línea por línea. Además, al heredar las excepciones de validación de una combinación como <code>(ErrorBanco, ValueError)</code> durante una migración gradual, garantizas retrocompatibilidad con el código antiguo mientras habilitas el manejo fino en el código nuevo.</p>
      <p>Por otro lado, el encadenamiento con <code>raise ErrorDominio(...) from err</code> es vital cuando trabajas en capas: la capa de disco conoce <code>FileNotFoundError</code> o <code>JSONDecodeError</code>, pero la capa de interfaz de usuario solo debería conocer <code>PersistenciaBancoError</code>. Gracias a <code>__cause__</code>, el usuario recibe un mensaje entendible y el desarrollador conserva intacta la causa técnica original en los registros. Un consejo adicional al diseñar jerarquías de errores: mantén nombres claros terminados en <code>Error</code> (como <code>MontoInvalidoError</code> o <code>PersistenciaBancoError</code>) siguiendo la convención de PEP 8 y de la biblioteca estándar de Python. Evita crear veinte subclases innecesarias si nadie va a capturarlas de manera diferente: crea una nueva excepción de dominio solo cuando un llamador real necesite reaccionar de forma distinta ante ese fallo o cuando quieras adjuntar atributos estructurados útiles para recuperación automática. En Mini Banco, distinguir entre un monto mal formado y un saldo insuficiente justifica plenamente separar ambas clases desde hoy. Recuerda también que al probar tus propias excepciones en <code>unittest</code> o <code>pytest</code>, comprobar los atributos personalizados de la excepción capturada valida tanto el tipo como los datos de contexto.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 2</div>
        <p>Reemplazamos los <code>ValueError</code> genéricos que dejamos marcados en <a href="#m13-proyecto-minibanco">Mini Banco v1 (M13)</a> por <code>ErrorBanco</code>, <code>MontoInvalidoError(ErrorBanco, ValueError)</code> y <code>SaldoInsuficienteError(ErrorBanco, ValueError)</code>, manteniendo compatibilidad total con las pruebas anteriores.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿De qué clase estándar debe heredar la raíz de tus excepciones de dominio (por ejemplo <code>ErrorBanco</code>)?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Exception es la base estándar de todas las excepciones de aplicación en Python."><input type="radio" name="m14l2q1" value="a" /> <code>Exception</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: BaseException se reserva para señales de sistema como KeyboardInterrupt o SystemExit."><input type="radio" name="m14l2q1" value="b" /> <code>BaseException</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: object no es una excepción; Python lanza TypeError al intentar hacer raise de un object."><input type="radio" name="m14l2q1" value="c" /> <code>object</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M13) En <code>class SaldoInsuficienteError(ErrorBanco, ValueError):</code>, ¿qué herramienta del Módulo 13 define el orden de búsqueda de métodos?</p>
          <label class="quiz-option" data-feedback="Incorrecto: __slots__ controla el almacenamiento de atributos, no la herencia múltiple."><input type="radio" name="m14l2q2" value="a" /> <code>__slots__</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: el MRO calculado por el algoritmo C3 determina el orden de resolución en herencia múltiple."><input type="radio" name="m14l2q2" value="b" /> El orden de resolución de métodos (MRO / C3).</label>
          <label class="quiz-option" data-feedback="Incorrecto: @staticmethod no controla la jerarquía de clases."><input type="radio" name="m14l2q2" value="c" /> <code>@staticmethod</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué atributo de la nueva excepción guarda la causa explícita cuando ejecutas <code>raise ErrorDominio("fallo") from err</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: __dict__ guarda los atributos de instancia del objeto."><input type="radio" name="m14l2q3" value="a" /> <code>__dict__</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __name__ es el nombre de una clase o función, no la causa encadenada."><input type="radio" name="m14l2q3" value="b" /> <code>__name__</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! raise ... from err establece explícitamente el atributo __cause__ de la nueva excepción."><input type="radio" name="m14l2q3" value="c" /> <code>__cause__</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Crea una raíz común (<code>ErrorBanco(Exception)</code>) y subclases específicas para cada regla del dominio.</li>
          <li>Nunca heredes excepciones de negocio directamente desde <code>BaseException</code>.</li>
          <li>Añadir atributos de contexto (<code>saldo</code>, <code>monto</code>) evita analizar mensajes de texto con cadenas.</li>
          <li>Usa <code>raise NuevoError(...) from err</code> para traducir fallos técnicos preservando <code>__cause__</code>.</li>
          <li>Ordena las cláusulas <code>except</code> siempre desde la subclase más concreta hasta la base más general.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m14-leccion-2">Lección 3</a> diseñarás tus propios administradores de contexto con <code>__enter__</code>/<code>__exit__</code> y <code>@contextlib.contextmanager</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e14-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-2"></div>
`
  },
  {
    id: "m14-leccion-2",
    title: "Lección 3. Administradores de contexto",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-1">with open (M9-L1)</a> y <a href="#m12-leccion-4">Generadores con yield (M12-L4)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Construir un administrador de contexto basado en clase implementando <code>__enter__</code> y <code>__exit__</code>.</li>
            <li>Escribir gestores concisos con <code>@contextlib.contextmanager</code> protegiendo la limpieza con <code>try / finally</code>.</li>
            <li>Usar utilidades de <code>contextlib</code> como <code>suppress</code> y entender cómo hacer <em>rollback</em> de estado ante errores.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 3: Administradores de contexto</h1>

      <p>Desde el Módulo 9 sabes que abrir un archivo con <code>with open(...) as f:</code> garantiza su cierre pase lo que pase. Pero <code>with</code> no es exclusivo de los archivos: piensa en un <code>with</code> como una <strong>promesa garantizada de configuración y limpieza</strong>. Cada vez que una tarea tiene un «antes» y un «después» obligatorio —abrir y cerrar una conexión, cambiar temporalmente de carpeta, medir una operación o revertir el saldo de una cuenta si falla un paso intermedio—, puedes encapsular esa promesa en tu propio administrador de contexto.</p>

      <h2>1. Cómo funciona <code>with</code> por dentro: <code>__enter__</code> y <code>__exit__</code></h2>
      <p>En la forma manual, cada persona que usa tu recurso tiene que recordar envolver su código en <code>try / finally</code>. Si creas una clase que implemente dos métodos especiales, Python automatiza esa garantía para siempre:</p>
      <ul>
        <li><code>__enter__(self)</code>: se ejecuta al entrar al bloque <code>with</code>; lo que devuelve se asigna a la variable tras <code>as</code>.</li>
        <li><code>__exit__(self, tipo, valor, tb)</code>: se ejecuta <strong>siempre</strong> al salir del bloque. Si ocurrió una excepción dentro, recibe su tipo, instancia y traza; si devuelve <code>False</code> (o <code>None</code>), la excepción sigue propagándose normalmente; si devuelve <code>True</code>, la suprime.</li>
      </ul>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Implementamos <code>TransaccionSegura(cuenta)</code>: al entrar guarda una copia del saldo, y si ocurre un error dentro del bloque <code>with</code> restaura el saldo original (<em>rollback</em>) antes de propagar la excepción. ¿Con qué saldo quedará la cuenta tras el error?</p>
      </details>

      <div class="code-playground" data-filename="contexto_clase_rollback.py">
        <textarea class="code-editor" spellcheck="false">class CuentaSimple:
    def __init__(self, saldo):
        self.saldo = saldo

class TransaccionSegura:
    def __init__(self, cuenta):
        self.cuenta = cuenta

    def __enter__(self):
        self._respaldo = self.cuenta.saldo
        return self.cuenta

    def __exit__(self, tipo, valor, tb):
        if tipo is not None:
            self.cuenta.saldo = self._respaldo
            print("Rollback aplicado -> saldo restaurado a", self.cuenta.saldo)
        return False

cuenta = CuentaSimple(10000)
try:
    with TransaccionSegura(cuenta) as c:
        c.saldo -= 4000
        raise ValueError("Fallo de red a mitad de operación")
except ValueError as err:
    print("Error capturado fuera:", err)
print("Saldo final seguro:", cuenta.saldo)</textarea>
      </div>

      <h2>2. La forma concisa: <code>@contextlib.contextmanager</code></h2>
      <p>Para gestores ligeros no siempre necesitas escribir una clase entera. El decorador <code>@contextmanager</code> del módulo estándar <code>contextlib</code> convierte una función generadora con un único <code>yield</code> en un administrador de contexto completo: todo lo que está <strong>antes</strong> de <code>yield</code> es <code>__enter__</code>, el valor entregado por <code>yield</code> llega a la variable <code>as</code>, y todo lo que está <strong>después</strong> de <code>yield</code> es <code>__exit__</code>.</p>
      <p>Regla crítica: envuelve siempre el <code>yield</code> en un bloque <code>try / finally</code> dentro de tu función <code>@contextmanager</code>. Si ocurre una excepción dentro del <code>with</code> del usuario, Python la inyecta exactamente en la línea del <code>yield</code>; sin <code>try / finally</code>, tu código de limpieza posterior nunca se ejecutaría.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En <code>bloque_etiquetado(nombre)</code> imprimimos un encabezado antes de <code>yield</code> y un pie en <code>finally</code>. ¿Se imprimirá el pie incluso cuando ocurra una excepción dentro del bloque <code>with</code>?</p>
      </details>

      <div class="code-playground" data-filename="contextmanager_demo.py">
        <textarea class="code-editor" spellcheck="false">from contextlib import contextmanager

@contextmanager
def bloque_etiquetado(nombre):
    print(f"[INICIO {nombre}]")
    try:
        yield nombre.upper()
    finally:
        print(f"[FIN {nombre}]")

with bloque_etiquetado("arqueo") as etiqueta:
    print("Trabajando en:", etiqueta)</textarea>
      </div>

      <h2>3. Utilidades de <code>contextlib</code> y cuándo suprimir errores</h2>
      <p>El módulo <code>contextlib</code> trae herramientas listas para usar que evitan repetir bloques triviales: <code>contextlib.suppress(FileNotFoundError)</code> sustituye con claridad el patrón <code>try: ... except FileNotFoundError: pass</code> cuando quieres ignorar una excepción específica de forma explícita. Además, puedes abrir varios contextos en un mismo <code>with</code> separándolos por comas o paréntesis (<code>with open(a) as f1, open(b, "w") as f2:</code>).</p>

      <div class="code-playground" data-filename="suppress_demo.py">
        <textarea class="code-editor" spellcheck="false">from contextlib import suppress

datos = {"saldo": 15000}
with suppress(KeyError):
    del datos["clave_inexistente"]

print("Programa continuó sin error:", datos)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>try / finally</code> alrededor de <code>yield</code> en <code>@contextmanager</code></div>
        <p>Si escribes la limpieza directamente después de <code>yield</code> sin <code>finally</code> y el cuerpo del <code>with</code> lanza un error, Python abandona el generador en el <code>yield</code> y la limpieza jamás corre, dejando carpetas cambiadas o recursos abiertos.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: devolver <code>True</code> por accidente en <code>__exit__</code></div>
        <p>Devolver <code>True</code> desde <code>__exit__</code> le dice a Python que <em>suprima por completo</em> cualquier excepción ocurrida dentro del bloque <code>with</code>. Salvo que estés construyendo un supresor deliberado como <code>contextlib.suppress</code>, devuelve siempre <code>False</code> (o nada) en <code>__exit__</code>.</p>
      </div>

      <p>¿Cuándo elegir una clase con <code>__enter__</code>/<code>__exit__</code> frente a una función decorada con <code>@contextlib.contextmanager</code>? Si el gestor necesita mantener varios atributos de estado, métodos auxiliares o ser reutilizado con distintas configuraciones (como un cliente de base de datos o una transacción con múltiples pasos de auditoría), la clase ofrece una estructura más clara y fácil de extender. Si solo necesitas envolver una preparación y una limpieza breves en menos de quince líneas (como medir un bloque, redirigir temporalmente la salida o cambiar un parámetro de configuración y restaurarlo), <code>@contextmanager</code> elimina código repetitivo sin sacrificar seguridad.</p>
      <p>En ambos casos, el beneficio arquitectónico es idéntico: sacas la responsabilidad de acordarse de limpiar del código que <em>usa</em> el recurso y la encapsulas una sola vez en el objeto que <em>administra</em> el recurso. También conviene conocer <code>contextlib.ExitStack</code> para cuando el número de recursos que debes abrir en un <code>with</code> solo se conoce en tiempo de ejecución (por ejemplo, abrir una lista variable de archivos CSV de distintas sucursales y asegurar que todos se cierren en orden inverso al salir). Gracias al protocolo <code>__enter__</code> / <code>__exit__</code>, toda herramienta del ecosistema de Python —archivos, bloqueos de concurrencia, transacciones de bases de datos y conexiones HTTP— comparte exactamente la misma sintaxis limpia y predecible. Dominar <code>with</code> y <code>contextlib</code> te ahorra fugas de recursos difíciles de diagnosticar.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 3</div>
        <p>Añadimos un gestor de contexto <code>operacion_atomica(cuenta)</code> que respalda saldo y lista de movimientos antes de operar y revierte ambos automáticamente si ocurre una excepción a mitad de una operación compuesta.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En una clase que implementa <code>__enter__</code> y <code>__exit__</code>, ¿qué sucede si <code>__exit__</code> devuelve <code>True</code> cuando ocurrió un <code>ValueError</code> dentro del <code>with</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: para propagar el error debes devolver False o None."><input type="radio" name="m14l3q1" value="a" /> El <code>ValueError</code> se propaga hacia afuera normalmente.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Devolver True le indica a Python que el gestor ya atendió la excepción y debe suprimirla."><input type="radio" name="m14l3q1" value="b" /> El <code>ValueError</code> queda suprimido y la ejecución continúa después del bloque <code>with</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Python no relanza RuntimeError por devolver True en __exit__."><input type="radio" name="m14l3q1" value="c" /> Python lanza <code>RuntimeError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M13) ¿Por qué <code>__enter__</code> y <code>__exit__</code> llevan dobles guiones bajos?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: son métodos especiales (dunder) que definen el protocolo del gestor de contexto invocado por with."><input type="radio" name="m14l3q2" value="a" /> Porque son métodos especiales (<em><span lang="en">dunder</span></em>) que implementan el protocolo de contexto de Python.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los nombres con doble guion bajo a ambos lados no activan name mangling."><input type="radio" name="m14l3q2" value="b" /> Para activar <em>name mangling</em> privado.</label>
          <label class="quiz-option" data-feedback="Incorrecto: funcionan en cualquier clase, no solo en dataclasses."><input type="radio" name="m14l3q2" value="c" /> Porque solo existen dentro de <code>@dataclass</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. En una función decorada con <code>@contextmanager</code>, ¿qué debes poner alrededor de <code>yield</code> para asegurar que la limpieza corra aunque falle el bloque <code>with</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un simple if no captura ni sobrevive a una excepción inyectada en yield."><input type="radio" name="m14l3q3" value="a" /> Un condicional <code>if True:</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un segundo yield rompe el contrato de @contextmanager (lanza RuntimeError)."><input type="radio" name="m14l3q3" value="b" /> Un segundo <code>yield</code> al final.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Envolver yield en try / finally garantiza que el código posterior siempre se ejecute."><input type="radio" name="m14l3q3" value="c" /> Un bloque <code>try: yield ... finally: ...</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Un bloque <code>with</code> garantiza configuración y limpieza incluso ante excepciones o <code>return</code>.</li>
          <li>Las clases de contexto implementan <code>__enter__</code> y <code>__exit__(self, tipo, valor, tb)</code>.</li>
          <li>Devuelve <code>False</code> en <code>__exit__</code> salvo que quieras suprimir deliberadamente el error.</li>
          <li><code>@contextlib.contextmanager</code> simplifica gestores con un único <code>yield</code> protegido por <code>try / finally</code>.</li>
          <li><code>contextlib.suppress(...)</code> expresa con claridad cuándo ignorar una excepción puntual.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m14-leccion-3">Lección 4</a> reemplazarás los <code>print()</code> de depuración por registros profesionales con el módulo <code>logging</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e14-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-4"></div>
`
  },
  {
    id: "m14-leccion-3",
    title: "Lección 4. Registro profesional con logging",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m14-l2">Excepciones propias (M14-L2)</a> y <a href="#m14-leccion-2">Administradores de contexto (M14-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Elegir el nivel adecuado de severidad (<code>DEBUG</code>, <code>INFO</code>, <code>WARNING</code>, <code>ERROR</code>, <code>CRITICAL</code>) en lugar de usar <code>print()</code>.</li>
            <li>Configurar loggers nombrados con <code>logging.getLogger(nombre)</code> y formatos deterministas sin marcas de tiempo variables en pruebas.</li>
            <li>Usar formateo perezoso (<code>%s</code>) y <code>logger.exception()</code> para registrar incidentes sin filtrar datos sensibles.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 4: Registro profesional con <code>logging</code></h1>

      <p>Cuando un script crece de treinta líneas a un servicio real —como el motor de transferencias de una cooperativa—, llenar el código de llamadas a <code>print("pasó por aquí")</code> se vuelve insostenible: no puedes apagar los mensajes de depuración sin borrarlos, no distingues un aviso menor de un fallo grave y no puedes redirigir la salida a un archivo rotativo. El módulo estándar <strong><code>logging</code></strong> resuelve todo esto con un modelo mental sencillo: tu código emite eventos con un <em>nivel de severidad</em>, y la configuración decide en un solo lugar qué niveles mostrar y hacia dónde enviarlos.</p>

      <h2>1. Los cinco niveles de severidad y el umbral por defecto (<code>WARNING</code>)</h2>
      <p>En orden creciente de gravedad, Python define cinco niveles: <code>DEBUG</code> (10, diagnóstico detallado), <code>INFO</code> (20, hitos normales como un depósito exitoso), <code>WARNING</code> (30, situación inusual pero recuperable como un intento rechazado), <code>ERROR</code> (40, fallo en una operación) y <code>CRITICAL</code> (50, fallo grave que impide continuar). Por defecto, el umbral inicial es <code>WARNING</code>: si llamas a <code>logging.info(...)</code> sin configurar el nivel a <code>logging.INFO</code>, el mensaje se descarta silenciosamente.</p>
      <p>Nota importante para pruebas y este entorno interactivo: tanto en el navegador (Pyodide) como en el validador, <code>stdout</code> y <code>stderr</code> se capturan juntos. Para evitar marcas de tiempo cambiantes (<code>asctime</code>) y asegurar salidas 100 % deterministas y reproducibles, configuramos el formato explícito sin hora (por ejemplo <code>"%(levelname)s:%(name)s:%(message)s"</code>) y pasamos <code>force=True</code> al reconfigurar en sesiones interactivas.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Configuramos el nivel en <code>logging.INFO</code> y emitimos mensajes <code>debug</code>, <code>info</code>, <code>warning</code> y <code>error</code>. ¿Cuál de los cuatro NO aparecerá en la salida?</p>
      </details>

      <div class="code-playground" data-filename="logging_niveles.py">
        <textarea class="code-editor" spellcheck="false">import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s:%(name)s:%(message)s",
    stream=sys.stdout,
    force=True,
)
logger = logging.getLogger("minibanco")

logger.debug("Detalle interno oculto")
logger.info("Depósito aprobado de %s CLP", 15000)
logger.warning("Intento de retiro rechazado para %s", "Camila")
logger.error("Archivo de respaldo dañado")</textarea>
      </div>

      <h2>2. Loggers por módulo y formateo perezoso (<code>%s</code>)</h2>
      <p>En aplicaciones con varios módulos, evita llamar directamente a <code>logging.info()</code> sobre el logger raíz; crea un logger con nombre mediante <code>logger = logging.getLogger(__name__)</code> (o un nombre de dominio como <code>"minibanco"</code>). Así cada registro identifica inmediatamente qué componente lo emitió y puedes silenciar o detallar módulos por separado.</p>
      <p>Observa también cómo pasamos variables: <code>logger.debug("Saldo=%s", saldo)</code> en vez de un <span lang="en">f-string</span> <code>f"Saldo={saldo}"</code>. A esto se le llama <strong>formateo perezoso</strong>: si el nivel está en <code>INFO</code>, Python ni siquiera pierde tiempo formateando la cadena de un mensaje <code>DEBUG</code> descartado.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente usamos un <code>io.StringIO</code> dentro de un <code>StreamHandler</code> para capturar los logs en memoria y verificarlos en una prueba. ¿Qué nivel aparecerá al llamar a <code>logger.error(...)</code>?</p>
      </details>

      <div class="code-playground" data-filename="logging_handler_memoria.py">
        <textarea class="code-editor" spellcheck="false">import io
import logging

buffer = io.StringIO()
logger = logging.getLogger("cooperativa.caja")
logger.handlers.clear()
logger.propagate = False
logger.setLevel(logging.INFO)

handler = logging.StreamHandler(buffer)
handler.setFormatter(logging.Formatter("%(levelname)s|%(message)s"))
logger.addHandler(handler)

logger.info("Turno abierto en %s", "Valparaíso")
logger.warning("Diferencia de caja: %d", 500)
print(buffer.getvalue().strip())</textarea>
      </div>

      <h2>3. Registrar excepciones con <code>logger.exception()</code> y seguridad</h2>
      <p>Dentro de un bloque <code>except</code>, llamar a <code>logger.exception("Fallo al transferir")</code> emite un registro de nivel <code>ERROR</code> y adjunta automáticamente la traza completa sin tener que copiarla a mano. Y una regla de oro en producción: <strong>nunca registres contraseñas, PINs, tokens ni datos bancarios privados</strong> en los logs, porque los archivos de bitácora suelen compartirse entre sistemas de monitoreo y soporte.</p>

      <div class="code-playground" data-filename="logging_exception.py">
        <textarea class="code-editor" spellcheck="false">import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s:%(message)s",
    stream=sys.stdout,
    force=True,
)
logger = logging.getLogger("demo_exc")

try:
    total = 10000 / 0
except ZeroDivisionError:
    logger.error("No se pudo dividir el lote (denominador cero)")
print("Servicio sigue activo.")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: llamar a <code>basicConfig()</code> dos veces sin <code>force=True</code></div>
        <p>Si el logger raíz ya tiene algún handler configurado, una segunda llamada a <code>logging.basicConfig(level=logging.DEBUG)</code> se ignora en silencio a menos que pases <code>force=True</code> (Python 3.8+). Ese detalle explica por qué muchos estudiantes no ven aparecer sus mensajes <code>INFO</code> al reconfigurar.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>%(asctime)s</code> en salidas comparadas exactamente</div>
        <p>Incluir la hora actual del reloj en pruebas automatizadas vuelve no determinista la salida. En producción sí conviene añadir <code>%(asctime)s</code>; en pruebas unitarias y validadores, omite <code>asctime</code> o verifica únicamente nivel y mensaje.</p>
      </div>

      <p>Otro concepto útil cuando una aplicación crece a varios paquetes es la <strong>jerarquía de nombres con puntos</strong>. Si creas un logger <code>logging.getLogger("minibanco.cuentas")</code> y otro <code>logging.getLogger("minibanco.persistencia")</code>, ambos heredan automáticamente la configuración del logger padre <code>"minibanco"</code> gracias a la propagación. Así puedes encender el nivel <code>DEBUG</code> únicamente para <code>minibanco.persistencia</code> cuando investigas un archivo dañado, manteniendo el resto del sistema en <code>INFO</code> sin inundar la consola.</p>
      <p>Finalmente, recuerda la diferencia entre emitir un mensaje para el usuario final (que sigue usando <code>print()</code> en aplicaciones de consola) y registrar eventos de diagnóstico u operación para ingeniería y auditoría (que siempre deben pasar por <code>logging</code>). En entornos productivos es habitual combinar varios <em>handlers</em> en el mismo logger: un <code>StreamHandler</code> que muestra desde <code>INFO</code> en adelante por consola y un <code>FileHandler</code> (o <code>RotatingFileHandler</code>) que guarda desde <code>WARNING</code> o <code>ERROR</code> en disco con rotación por tamaño para no llenar el servidor. Al diseñar tus funciones recibiendo un logger o consultando <code>logging.getLogger(nombre)</code>, separas por completo qué eventos se registran de cómo y dónde se almacenan, lo que vuelve tu código trivial de probar con un simple <code>io.StringIO</code>. Con este hábito, tus servicios quedan listos para monitoreo real desde el primer día.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 4</div>
        <p><code>CuentaBancaria</code> y <code>MiniBanco</code> ahora registran cada depósito, retiro y transferencia válida con <code>logger.info(...)</code> y cada rechazo de saldo o monto con <code>logger.warning(...)</code> usando <code>logging.getLogger("minibanco")</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. Sin llamar a <code>basicConfig</code>, ¿cuál es el nivel mínimo que muestra el módulo <code>logging</code> por defecto?</p>
          <label class="quiz-option" data-feedback="Incorrecto: DEBUG se descarta por defecto."><input type="radio" name="m14l4q1" value="a" /> <code>DEBUG</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: INFO también queda oculto hasta que configures level=logging.INFO."><input type="radio" name="m14l4q1" value="b" /> <code>INFO</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! El umbral predeterminado de logging es WARNING (30)."><input type="radio" name="m14l4q1" value="c" /> <code>WARNING</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M13) Si quisieras inyectar un logger común en varias clases de negocio sin duplicar código, ¿qué patrón del Módulo 13 encajaría bien?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: un mixin pequeño (como AuditoriaMixin) o composición con un colaborador compartido."><input type="radio" name="m14l4q2" value="a" /> Un <em>mixin</em> ligero o composición con un logger nombrado.</label>
          <label class="quiz-option" data-feedback="Incorrecto: __add__ sirve para operadores aritméticos, no para logging."><input type="radio" name="m14l4q2" value="b" /> Sobrecargar <code>__add__</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: frozen=True hace inmutables los campos, no agrega logging."><input type="radio" name="m14l4q2" value="c" /> Marcar la clase con <code>frozen=True</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Por qué se prefiere <code>logger.debug("Monto=%s", monto)</code> frente a un <span lang="en">f-string</span> en logs de alta frecuencia?</p>
          <label class="quiz-option" data-feedback="Incorrecto: ambos producen el mismo texto cuando DEBUG está activo; la ventaja es cuando está desactivado."><input type="radio" name="m14l4q3" value="a" /> Porque los <span lang="en">f-strings</span> están prohibidos en <code>logging</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Con formateo perezoso, Python evita interpolar la cadena si el nivel DEBUG está desactivado."><input type="radio" name="m14l4q3" value="b" /> Porque evita formatear la cadena si el nivel <code>DEBUG</code> está desactivado.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no cambia el nivel del mensaje."><input type="radio" name="m14l4q3" value="c" /> Porque convierte automáticamente el nivel a <code>INFO</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>logging</code> reemplaza a <code>print()</code> con 5 niveles: <code>DEBUG</code>, <code>INFO</code>, <code>WARNING</code>, <code>ERROR</code> y <code>CRITICAL</code>.</li>
          <li>El umbral inicial es <code>WARNING</code>; usa <code>force=True</code> si reconfiguras con <code>basicConfig()</code>.</li>
          <li>Crea loggers por módulo o dominio con <code>logging.getLogger(nombre)</code> y usa formateo perezoso (<code>%s</code>).</li>
          <li>Omite <code>%(asctime)s</code> en salidas deterministas verificadas por pruebas automáticas.</li>
          <li>Nunca escribas contraseñas, tokens ni claves privadas en los logs.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m14-leccion-4">Lección 5</a> trabajarás con rutas portables y tablas en disco mediante <code>pathlib</code> y <code>csv</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e14-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-m14-4-2"></div>
`
  },
  {
    id: "m14-leccion-4",
    title: "Lección 5. Archivos y rutas: pathlib y csv",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-1">Archivos y pathlib (M9-L1)</a> y <a href="#m14-leccion-2">Contextos (M14-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Manipular rutas, carpetas y extensiones de forma multiplataforma con <code>pathlib.Path</code>.</li>
            <li>Leer y escribir tablas estructuradas con <code>csv.DictReader</code> y <code>csv.DictWriter</code> usando <code>newline=""</code>.</li>
            <li>Manejar archivos ausentes (<code>FileNotFoundError</code>) y columnas numéricas convertidas desde cadenas CSV.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 5: Archivos y rutas: <code>pathlib</code> y <code>csv</code></h1>

      <p>Una feria agrícola en Talca exporta sus ventas diarias en archivos <code>.csv</code> para abrirlos en planillas de cálculo. Quien intenta leer un CSV haciendo <code>linea.split(",")</code> pronto tropieza con nombres que contienen comas entre comillas (<code>"Queso, artesanal"</code>) o con rutas concatenadas a mano con barras invertidas que fallan al cambiar de sistema operativo. En esta lección combinarás <code>pathlib.Path</code> para trabajar con carpetas y rutas portables junto con el módulo estándar <code>csv</code> para leer y generar tablas limpias en el sistema de archivos virtual (VFS).</p>

      <h2>1. Rutas orientadas a objetos con <code>pathlib.Path</code></h2>
      <p>En lugar de concatenar cadenas con <code>os.path.join</code>, <code>Path</code> trata cada ruta como un objeto con propiedades expresivas: <code>ruta.name</code> (nombre con extensión), <code>ruta.stem</code> (nombre sin extensión), <code>ruta.suffix</code> (extensión como <code>".csv"</code>), <code>ruta.parent</code> (carpeta contenedora) y <code>ruta.mkdir(parents=True, exist_ok=True)</code> para crear carpetas anidadas sin error si ya existen. También puedes buscar archivos por patrón con <code>carpeta.glob("*.csv")</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Creamos una subcarpeta <code>reportes/2026</code> en el VFS, escribimos dos archivos y consultamos <code>ruta.stem</code>, <code>ruta.suffix</code> y los nombres encontrados con <code>sorted(p.name for p in base.glob("*.txt"))</code>. ¿Cuántos archivos aparecerán?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="pathlib_avanzado.py">
        <textarea class="code-editor" spellcheck="false">from pathlib import Path

base = Path("reportes") / "2026"
base.mkdir(parents=True, exist_ok=True)
(base / "enero.txt").write_text("Ventas enero: 450000\\n", encoding="utf-8")
(base / "febrero.txt").write_text("Ventas febrero: 520000\\n", encoding="utf-8")

ruta = base / "enero.txt"
print("name:", ruta.name, "| stem:", ruta.stem, "| suffix:", ruta.suffix)
print("Archivos .txt:", sorted(p.name for p in base.glob("*.txt")))</textarea>
      </div>

      <h2>2. Lectura y escritura segura con <code>csv.DictWriter</code> y <code>csv.DictReader</code></h2>
      <p>El módulo estándar <code>csv</code> maneja automáticamente comillas, comas internas y saltos de línea. Trabajar con <code>DictWriter</code> y <code>DictReader</code> te permite referirte a cada columna por su nombre de encabezado (<code>fila["producto"]</code>, <code>fila["monto"]</code>) en vez de recordar si el precio era la columna <code>[2]</code> o <code>[3]</code>. Dos reglas obligatorias al trabajar con <code>csv</code>: abre siempre el archivo con <code>newline=""</code> y <code>encoding="utf-8"</code>, y recuerda que <code>DictReader</code> entrega <strong>todos los valores como cadenas (<code>str</code>)</strong>, por lo que debes convertir los campos numéricos explícitamente con <code>int()</code> o <code>float()</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Escribimos dos ventas (una con coma dentro del nombre: <code>"Miel, ulmo"</code>) en <code>ventas.csv</code> y luego sumamos sus montos convirtiendo <code>int(fila["monto"])</code>. ¿Cuál será el total?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="csv_dict_demo.py">
        <textarea class="code-editor" spellcheck="false">import csv

ventas = [
    {"producto": "Miel, ulmo", "monto": 6500},
    {"producto": "Queso de cabra", "monto": 4800},
]

with open("ventas.csv", "w", encoding="utf-8", newline="") as f:
    escritor = csv.DictWriter(f, fieldnames=["producto", "monto"])
    escritor.writeheader()
    escritor.writerows(ventas)

total = 0
with open("ventas.csv", encoding="utf-8", newline="") as f:
    for fila in csv.DictReader(f):
        total += int(fila["monto"])
        print(fila["producto"], "->", fila["monto"])
print("Total recaudado:", total)</textarea>
      </div>

      <h2>3. Errores reales al trabajar con rutas y CSV</h2>
      <p>Al leer archivos del sistema siempre debes prever que una ruta no exista: Python 3.12 lanza <code>FileNotFoundError</code>. En lugar de asumir que el archivo siempre está presente, combina <code>Path</code> con <code>try / except FileNotFoundError</code> (o devuelve una colección vacía según la especificación de tu módulo).</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: abrir un CSV inexistente (<code>FileNotFoundError</code>)</div>
        <p>Intentar leer una ruta que aún no se ha generado detiene el programa con <code>FileNotFoundError: [Errno 2] No such file or directory: 'faltante.csv'</code>. Captura <code>FileNotFoundError</code> explícitamente o valida con <code>ruta.exists()</code> antes de procesar.</p>
      </div>

      <div class="code-playground" data-vfs="true" data-filename="error_csv_faltante.py" data-expected-error="FileNotFoundError">
        <textarea class="code-editor" spellcheck="false">import csv

with open("faltante.csv", encoding="utf-8", newline="") as f:
    print(list(csv.DictReader(f)))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sumar valores de <code>csv.DictReader</code> sin convertir a <code>int</code>/<code>float</code></div>
        <p>Como el formato CSV es puro texto, <code>fila["monto"] + fila["monto"]</code> concatena cadenas (<code>"65006500"</code>) en lugar de sumar números. Convierte siempre los campos numéricos al leerlos y olvida el <code>linea.split(",")</code> manual que se rompe en cuanto un texto contiene comas.</p>
      </div>

      <p>En proyectos de datos latinoamericanos —como planillas de ventas de ferias, registros de asistencia escolar o exportaciones bancarias—, a menudo encontrarás archivos CSV generados por Excel en español que utilizan punto y coma (<code>;</code>) como delimitador en lugar de coma. El módulo estándar <code>csv</code> resuelve ese caso con un solo argumento: <code>csv.DictReader(f, delimiter=";")</code>. Asimismo, al escribir archivos con <code>DictWriter</code>, pasar <code>extrasaction="ignore"</code> te permite ignorar claves adicionales de tus diccionarios que no formen parte de <code>fieldnames</code> sin lanzar <code>ValueError</code>.</p>
      <p>Combinar <code>pathlib.Path</code> para resolver rutas relativas limpias (<code>carpeta / "ventas.csv"</code>), <code>mkdir(parents=True, exist_ok=True)</code> para asegurar que el directorio destino exista y <code>csv.DictWriter</code> con <code>newline=""</code> y <code>encoding="utf-8"</code> elimina casi por completo los errores clásicos de portabilidad entre sistemas operativos. Además, comprobar <code>ruta.is_file()</code> antes de procesar lotes de archivos obtenidos con <code>glob()</code> evita intentar abrir subcarpetas por accidente. Veamos también por qué <code>pathlib</code> supera a las cadenas de texto tradicionales cuando el proyecto crece: con <code>ruta.with_suffix(".json")</code> puedes derivar el nombre de un archivo hermano sin trocear cadenas con <code>.split(".")</code> (que falla apenas un nombre contiene dos puntos como <code>reporte.v2.csv</code>); con <code>ruta.resolve()</code> obtienes la ruta absoluta canónica cuando necesitas depurar desde qué carpeta se ejecutó un script; y con <code>ruta.read_text(encoding="utf-8")</code> o <code>ruta.write_text(..., encoding="utf-8")</code> resuelves lecturas y escrituras breves en una sola línea segura que abre y cierra el archivo automáticamente.</p>
      <p>Respecto a los archivos tabulares, cuando trabajes con conjuntos de datos muy grandes (decenas o cientos de miles de filas de transacciones), recuerda que <code>csv.DictReader</code> es un iterador perezoso: igual que al recorrer un archivo de texto línea por línea, procesa una sola fila en memoria cada vez en lugar de cargar toda la tabla en RAM. Evita llamar a <code>list(csv.DictReader(f))</code> si solo necesitas calcular una suma, un promedio o filtrar filas hacia otro archivo de salida. Otra buena práctica al generar archivos CSV de exportación en sistemas bancarios o de ferias es incluir siempre el encabezado con <code>writeheader()</code> y verificar que las columnas coincidan exactamente con <code>fieldnames</code>: así cualquier persona del equipo puede abrir el archivo en LibreOffice Calc, Google Sheets o pandas sin corregir nombres de columnas manualmente. Además, guardar las rutas de trabajo como objetos <code>Path</code> desde el constructor de tus clases te permite validar su extensión y existencia antes de iniciar un proceso largo.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 5</div>
        <p>Añadimos la exportación de la cartola de <code>Transaccion</code> a formato CSV usando <code>pathlib.Path</code> y <code>csv.DictWriter</code> con <code>newline=""</code> para abrirla en cualquier hoja de cálculo.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué conviene pasar <code>newline=""</code> al abrir un archivo para <code>csv.DictWriter</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: no elimina los encabezados; controla cómo se traducen los saltos de línea."><input type="radio" name="m14l5q1" value="a" /> Para omitir los encabezados de columna.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Permite que el módulo csv gestione los saltos de línea sin insertar filas en blanco dobles en Windows."><input type="radio" name="m14l5q1" value="b" /> Para evitar líneas en blanco duplicadas al delegar los saltos de línea al módulo <code>csv</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: csv siempre lee cadenas; newline='' no cambia los tipos de datos."><input type="radio" name="m14l5q1" value="c" /> Para convertir automáticamente los números a <code>int</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M13) Al escribir <code>Path("datos") / "ventas.csv"</code>, ¿qué método especial de Python implementa el operador <code>/</code> en <code>Path</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: Path sobrecarga __truediv__ para unir segmentos de ruta con el operador /."><input type="radio" name="m14l5q2" value="a" /> Sobrecarga de operadores (<code>__truediv__</code>).</label>
          <label class="quiz-option" data-feedback="Incorrecto: __len__ responde a len(), no al operador /."><input type="radio" name="m14l5q2" value="b" /> <code>__len__</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __slots__ gestiona atributos en memoria."><input type="radio" name="m14l5q2" value="c" /> <code>__slots__</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Dado <code>p = Path("carpeta/ventas_2026.csv")</code>, ¿qué devuelve <code>p.stem</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: '.csv' lo devuelve p.suffix."><input type="radio" name="m14l5q3" value="a" /> <code>".csv"</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: 'ventas_2026.csv' lo devuelve p.name."><input type="radio" name="m14l5q3" value="b" /> <code>"ventas_2026.csv"</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! p.stem devuelve el nombre del archivo sin su extensión final."><input type="radio" name="m14l5q3" value="c" /> <code>"ventas_2026"</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>pathlib.Path</code> manipula rutas, nombres (<code>.stem</code>, <code>.suffix</code>) y carpetas (<code>.mkdir</code>, <code>.glob</code>) de forma portable.</li>
          <li>Usa <code>csv.DictWriter</code> y <code>csv.DictReader</code> en lugar de <code>linea.split(",")</code> manual.</li>
          <li>Abre todo archivo CSV con <code>encoding="utf-8"</code> y <code>newline=""</code>.</li>
          <li>Convierte siempre los valores numéricos leídos desde CSV porque todos llegan como <code>str</code>.</li>
          <li>Protege la lectura con <code>FileNotFoundError</code> cuando el archivo pueda no existir todavía.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m14-l6">Lección 6</a> combinarás <code>json</code> con serializadores <code>default=</code> propios y fechas deterministas con <code>datetime</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e14-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-m14-5-2"></div>
`
  },
  {
    id: "m14-l6",
    title: "Lección 6. Datos estructurados: json y datetime",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m9-leccion-4">JSON básico (M9-L4)</a> y <a href="#m13-leccion-4">Dataclasses (M13-L6)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Operar con fechas, horas e intervalos deterministas mediante <code>datetime</code>, <code>date</code> y <code>timedelta</code>.</li>
            <li>Resolver <code>TypeError: Object of type datetime is not JSON serializable</code> escribiendo una función <code>default=</code> explícita en lugar de <code>default=str</code>.</li>
            <li>Detectar y manejar <code>json.JSONDecodeError</code> y <code>KeyError</code> al cargar archivos JSON externos.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Lección 6: Datos estructurados: <code>json</code> y <code>datetime</code></h1>

      <p>Cada transferencia en Mini Banco lleva una marca de fecha y hora exacta para calcular vencimientos, intereses o reportes mensuales. En Python, el módulo estándar <code>datetime</code> modela fechas (<code>date</code>), instantes (<code>datetime</code>) y diferencias de tiempo (<code>timedelta</code>) con aritmética limpia. Sin embargo, apenas intentas guardar un diccionario que contiene un <code>datetime</code> en JSON, Python detiene el programa porque JSON no tiene un tipo nativo de fecha. En esta lección aprenderás a serializar y reconstruir fechas correctamente sin caer en atajos peligrosos.</p>

      <h2>1. Fechas deterministas y aritmética con <code>datetime</code> y <code>timedelta</code></h2>
      <p>Una regla fundamental al escribir ejemplos y pruebas automatizadas es la <strong>determinismo temporal</strong>: si tu función llama directamente a <code>datetime.now()</code> o <code>date.today()</code>, el resultado cambiará mañana y tus pruebas se volverán frágiles. En código bien diseñado pasas la fecha como parámetro explícito (por ejemplo <code>date(2026, 11, 30)</code>) o la parseas desde formato estándar ISO 8601 con <code>date.fromisoformat("2026-11-30")</code>. Restar dos fechas devuelve un objeto <code>timedelta</code> cuya propiedad <code>.days</code> indica los días exactos transcurridos.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Calculamos los días entre <code>date(2026, 10, 15)</code> y <code>date(2026, 11, 17)</code> y sumamos <code>timedelta(days=10)</code> a la fecha final. ¿Cuántos días hay de diferencia?</p>
      </details>

      <div class="code-playground" data-filename="datetime_determinista.py">
        <textarea class="code-editor" spellcheck="false">from datetime import date, datetime, timedelta

inicio = date.fromisoformat("2026-10-15")
fin = date.fromisoformat("2026-11-17")
diferencia = fin - inicio
vencimiento = fin + timedelta(days=10)

instante = datetime(2026, 11, 30, 14, 30, 0)
print("Días transcurridos:", diferencia.days)
print("Vencimiento ISO:", vencimiento.isoformat())
print("Instante ISO:", instante.isoformat())</textarea>
      </div>

      <h2>2. Serialización JSON con <code>default=</code> propio (y por qué evitar <code>default=str</code>)</h2>
      <p>Si pasas un objeto <code>datetime</code> directamente a <code>json.dumps()</code>, Python 3.12 lanza <code>TypeError: Object of type datetime is not JSON serializable</code>. Muchos tutoriales rápidos sugieren el atajo <code>json.dumps(datos, default=str)</code>, pero ese truco es peligroso en producción: convierte silenciosamente <em>cualquier</em> objeto desconocido (incluso un error de programación o un archivo abierto) en una cadena fea e irrecuperable en lugar de avisarte.</p>
      <p>La solución profesional es escribir una función <code>default=</code> explícita que solo serialice los tipos que realmente autorizas (como <code>datetime</code>/<code>date</code> a ISO 8601 o <code>Decimal</code>/dataclasses) y lance <code>TypeError</code> para todo lo demás.</p>

      <div class="code-playground" data-filename="error_datetime_json.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">import json
from datetime import datetime

evento = {"tipo": "deposito", "fecha": datetime(2026, 11, 30, 10, 0)}
print(json.dumps(evento))</textarea>
      </div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Usamos nuestra función explícita <code>serializar(obj)</code> con <code>json.dumps(..., default=serializar)</code> y luego reconstruimos el <code>datetime</code> con <code>datetime.fromisoformat(...)</code>. ¿Qué tipo recupera <code>reconstruido["fecha"]</code>?</p>
      </details>

      <div class="code-playground" data-filename="json_default_propio.py">
        <textarea class="code-editor" spellcheck="false">import json
from datetime import date, datetime

def serializar(obj):
    if isinstance(obj, (datetime, date)):
        return obj.isoformat()
    raise TypeError(f"Tipo no serializable: {type(obj).__name__}")

evento = {"tipo": "deposito", "monto": 15000, "fecha": datetime(2026, 11, 30, 10, 15)}
texto_json = json.dumps(evento, default=serializar, ensure_ascii=False)
print("JSON:", texto_json)

cargado = json.loads(texto_json)
cargado["fecha"] = datetime.fromisoformat(cargado["fecha"])
print("Tipo recuperado:", type(cargado["fecha"]).__name__, "| Año:", cargado["fecha"].year)</textarea>
      </div>

      <h2>3. Errores reales al leer JSON: <code>JSONDecodeError</code> y <code>KeyError</code></h2>
      <p>Incluso cuando un archivo JSON es sintácticamente válido (pasa <code>json.loads</code> sin lanzar <code>JSONDecodeError</code>), puede faltar una clave obligatoria y provocar <code>KeyError</code> al acceder a <code>datos["cuentas"]</code>. Validar ambos fallos explícitamente —y encadenar el error con <code>raise PersistenciaBancoError(...) from err</code>— blinda tu aplicación frente a archivos editados o incompletos.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>default=str</code> en <code>json.dumps()</code></div>
        <p><code>default=str</code> oculta bugs porque serializa cualquier objeto arbitrario (incluso funciones o instancias erróneas) como texto. Escribe siempre un <code>default=</code> propio que controle exactamente los tipos permitidos y lance <code>TypeError</code> ante cualquier otro.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>KeyError</code> y <code>JSONDecodeError</code> al cargar JSON</div>
        <p>Un archivo vacío o mal cerrado lanza <code>json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)</code>; un JSON válido al que le falta un campo esperado lanza <code>KeyError: 'cuentas'</code>. Captura ambos y tradúcelos a un error claro de persistencia.</p>
      </div>

      <p>Veamos por qué elegir el formato estándar <strong>ISO 8601</strong> (<code>"2026-11-30"</code> o <code>"2026-11-30T14:30:00"</code>) resuelve dos problemas de una sola vez: primero, evita la ambigüedad internacional entre <code>05/06/2026</code> (¿5 de junio o 6 de mayo?); segundo, las cadenas ISO 8601 ordenadas alfabéticamente coinciden exactamente con el orden cronológico real. En Python 3.11+, <code>datetime.fromisoformat()</code> acepta incluso sufijos de zona horaria UTC como <code>"Z"</code>, lo que facilita interoperar con APIs web modernas.</p>
      <p>Cuando necesites persistir objetos compuestos —como una lista de dataclasses <code>Transaccion</code> junto con una fecha de cierre <code>datetime</code>—, tu función <code>default=</code> puede inspeccionar explícitamente cada tipo permitido: devolver <code>obj.isoformat()</code> para <code>(datetime, date)</code>, devolver <code>asdict(obj)</code> si <code>is_dataclass(obj)</code> y lanzar <code>TypeError</code> para cualquier otro objeto no previsto. De ese modo, si por error intentas guardar un socket o una función dentro del diccionario, el programa falla inmediatamente durante las pruebas en lugar de corromper silenciosamente tu archivo JSON en producción. Un segundo detalle muy común al trabajar con fechas en sistemas financieros latinoamericanos son las <strong>zonas horarias</strong>: un objeto <code>datetime(2026, 11, 30, 14, 0)</code> sin zona horaria se llama <em>naive</em> (ingenuo), mientras que uno con <code>timezone.utc</code> es <em>aware</em> (consciente de zona). En servidores que atienden usuarios de Santiago, Bogotá y Ciudad de México a la vez, la práctica estándar es almacenar siempre las marcas de tiempo en UTC (<code>timezone.utc</code>) en formato ISO 8601 y convertirlas a la hora local únicamente al mostrarlas en la interfaz.</p>
      <p>Finalmente, cuando guardes cifras monetarias que admitan centavos en el futuro, recuerda que los números flotantes binarios (<code>0.1 + 0.2</code>) acumulan errores de redondeo: por eso en Mini Banco usamos enteros en pesos chilenos o el tipo exacto <code>decimal.Decimal</code>, que también puedes serializar limpiamente en tu función <code>default=</code> explícita como cadena exacta en vez de flotante aproximado. Al combinar fechas ISO 8601 deterministas, serializadores <code>default=</code> estrictos y manejo explícito de <code>JSONDecodeError</code> y <code>KeyError</code>, tus capas de persistencia se vuelven predecibles, auditables y fáciles de mantener en equipo, evitando conversiones silenciosas y errores difíciles de reproducir entre distintos husos horarios o computadoras.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 6</div>
        <p>Mini Banco ya guarda y restaura su estado completo en JSON con un serializador <code>default=</code> propio para <code>datetime</code> y <code>Transaccion</code>, listo para integrarse en el proyecto Mini Banco v2.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué conviene escribir una función <code>default=</code> propia en lugar de pasar <code>default=str</code> a <code>json.dumps()</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: default=str funciona en Python 3.12, pero es demasiado permisivo y enmascara bugs."><input type="radio" name="m14l6q1" value="a" /> Porque <code>default=str</code> fue eliminado en Python 3.12.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Un serializador propio convierte solo los tipos esperados (como datetime a ISO 8601) y lanza TypeError ante objetos inesperados."><input type="radio" name="m14l6q1" value="b" /> Porque controla exactamente qué tipos se serializan (como <code>datetime</code> a ISO 8601) y rechaza objetos inesperados con <code>TypeError</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: ambos producen JSON de texto; la diferencia es la validación estricta de tipos."><input type="radio" name="m14l6q1" value="c" /> Porque <code>default=str</code> genera archivos binarios.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M13) ¿Qué función utilitaria del módulo <code>dataclasses</code> convierte una instancia de <code>Transaccion</code> en un diccionario listo para JSON?</p>
          <label class="quiz-option" data-feedback="Incorrecto: replace() crea una copia modificada del dataclass, no un diccionario."><input type="radio" name="m14l6q2" value="a" /> <code>replace()</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: field() configura campos en la definición de la clase."><input type="radio" name="m14l6q2" value="b" /> <code>field()</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: dataclasses.asdict(obj) devuelve un diccionario recursivo listo para serializar."><input type="radio" name="m14l6q2" value="c" /> <code>asdict()</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Qué método reconstruye un objeto <code>date</code> a partir de la cadena <code>"2026-11-30"</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! date.fromisoformat('2026-11-30') devuelve date(2026, 11, 30) de forma directa y determinista."><input type="radio" name="m14l6q3" value="a" /> <code>date.fromisoformat("2026-11-30")</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: date.today() devuelve la fecha del reloj actual, no analiza la cadena dada."><input type="radio" name="m14l6q3" value="b" /> <code>date.today("2026-11-30")</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: timedelta representa una duración, no una fecha calendario."><input type="radio" name="m14l6q3" value="c" /> <code>timedelta("2026-11-30")</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Usa <code>date</code>, <code>datetime</code> y <code>timedelta</code> con fechas explícitas o ISO 8601 para mantener código determinista.</li>
          <li>Pasar un <code>datetime</code> directo a <code>json.dumps()</code> lanza <code>TypeError: Object of type datetime is not JSON serializable</code>.</li>
          <li>Escribe siempre una función <code>default=</code> propia en vez de recurrir a <code>default=str</code>.</li>
          <li>Reconstruye fechas desde JSON con <code>datetime.fromisoformat()</code> o <code>date.fromisoformat()</code>.</li>
          <li>Protege la carga de datos externos capturando <code>json.JSONDecodeError</code> y <code>KeyError</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> consolida el módulo en el <a href="#m14-resumen">Resumen del Módulo 14</a> y evoluciona tu aplicación en <a href="#m14-proyecto-minibanco-v2">Mini Banco v2</a>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e14-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-m14-6-2"></div>
`
  },
  {
    id: "m14-resumen",
    title: "Resumen del Módulo 14",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 14: Errores, Recursos y Datos Estructurados</h1>

      <h2>Mapa del módulo</h2>
      <p>En este módulo llevaste tus programas desde código que solo funciona en el camino feliz hasta software resiliente, observable y capaz de persistir datos reales de forma segura. Cada lección resolvió una necesidad práctica de ingeniería que ahora se integra directamente sobre Mini Banco v1:</p>
      <ul>
        <li><strong><a href="#m14-leccion-1">Lección 1 — Flujo de excepciones y tracebacks</a>:</strong> aprendiste a leer tracebacks de abajo hacia arriba, separar <code>try / except / else / finally</code> y evitar tanto <code>except:</code> desnudo como <code>return</code> dentro de <code>finally</code>.</li>
        <li><strong><a href="#m14-l2">Lección 2 — Excepciones propias y <code>raise ... from</code></a>:</strong> diseñaste jerarquías heredadas de <code>Exception</code> con atributos de contexto y preservaste causas técnicas mediante <code>__cause__</code>.</li>
        <li><strong><a href="#m14-leccion-2">Lección 3 — Administradores de contexto</a>:</strong> creaste tus propios bloques <code>with</code> con <code>__enter__</code>/<code>__exit__</code> y <code>@contextlib.contextmanager</code> protegido con <code>try / finally</code>.</li>
        <li><strong><a href="#m14-leccion-3">Lección 4 — Registro con <code>logging</code></a>:</strong> reemplazaste <code>print()</code> por niveles de severidad, loggers nombrados, formateo perezoso y salidas deterministas para pruebas.</li>
        <li><strong><a href="#m14-leccion-4">Lección 5 — Archivos y rutas (<code>pathlib</code> y <code>csv</code>)</a>:</strong> manipulaste rutas portables y tablas con <code>DictReader</code>/<code>DictWriter</code> y <code>newline=""</code>.</li>
        <li><strong><a href="#m14-l6">Lección 6 — Datos estructurados (<code>json</code> y <code>datetime</code>)</a>:</strong> serializaste fechas con un <code>default=</code> explícito (sin <code>default=str</code>) y toleraste <code>JSONDecodeError</code> y <code>KeyError</code>.</li>
      </ul>

      <h2>Errores reales de Python 3.12 para recordar</h2>
      <ul>
        <li><code>ZeroDivisionError: division by zero</code> y tracebacks leídos siempre de abajo hacia arriba.</li>
        <li><code>FileNotFoundError</code> al leer rutas o CSV inexistentes.</li>
        <li><code>TypeError: Object of type datetime is not JSON serializable</code> al omitir un <code>default=</code> explícito.</li>
        <li><code>json.decoder.JSONDecodeError</code> y <code>KeyError</code> al cargar archivos JSON corruptos o incompletos.</li>
      </ul>

      <h2>Siguiente paso</h2>
      <p>Evoluciona tu aplicación del Módulo 13 construyendo <a href="#m14-proyecto-minibanco-v2">Mini Banco v2</a> antes de empaquetarlo y probarlo profesionalmente con <code>pytest</code> en el <a href="#m15-leccion-1">Módulo 15</a>.</p>

      <h2>Insignias del Módulo 14</h2>
      <div id="m14-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m14-b1"><div class="mod-badge-title">🚨 Lanzador de excepciones</div><div class="mod-badge-desc">Lección 1 o E14.1 y E14.2.</div></div>
        <div class="mod-badge" data-badge-id="m14-b2"><div class="mod-badge-title">🧹 Gestor de contextos</div><div class="mod-badge-desc">Lección 2 o E14.3 y E14.4.</div></div>
        <div class="mod-badge" data-badge-id="m14-b3"><div class="mod-badge-title">📜 Bitácora</div><div class="mod-badge-desc">Lección 3 o E14.5.</div></div>
        <div class="mod-badge" data-badge-id="m14-b4"><div class="mod-badge-title">🗄️ Archivista</div><div class="mod-badge-desc">Lección 4 o E14.6 y E14.7.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m14-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m14-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 14 (10 preguntas)</h2>
      <div id="mod14-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿De qué clase suelen heredar las excepciones personalizadas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q1" value="a" /> <code>BaseObject</code></label><label class="quiz-option"><input type="radio" name="m14q1" value="b" /> <code>Exception</code></label><label class="quiz-option"><input type="radio" name="m14q1" value="c" /> <code>ErrorBase</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">2. ¿Cuándo se ejecuta el bloque <code>finally</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q2" value="a" /> Solo si hay error.</label><label class="quiz-option"><input type="radio" name="m14q2" value="b" /> Solo si no hay error.</label><label class="quiz-option"><input type="radio" name="m14q2" value="c" /> Siempre, ocurra o no una excepción.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">3. ¿Qué significa EAFP en Python?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q3" value="a" /> Intentar la operación dentro de <code>try-except</code> en lugar de comprobar todo antes.</label><label class="quiz-option"><input type="radio" name="m14q3" value="b" /> Usar solo <code>assert</code> para validar.</label><label class="quiz-option"><input type="radio" name="m14q3" value="c" /> Usar <code>except:</code> desnudo.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Qué dos métodos definen el protocolo de un administrador de contexto en una clase?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q4" value="a" /> <code>__open__</code> y <code>__close__</code></label><label class="quiz-option"><input type="radio" name="m14q4" value="b" /> <code>__enter__</code> y <code>__exit__</code></label><label class="quiz-option"><input type="radio" name="m14q4" value="c" /> <code>__start__</code> y <code>__stop__</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">5. ¿Qué decorador permite crear un <span lang="en">context manager</span> usando una función con <code>yield</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q5" value="a" /> <code>@dataclass</code></label><label class="quiz-option"><input type="radio" name="m14q5" value="b" /> <code>@wraps</code></label><label class="quiz-option"><input type="radio" name="m14q5" value="c" /> <code>@contextlib.contextmanager</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">6. ¿Qué método de <code>logging</code> registra además el <span lang="en">traceback</span> dentro de un bloque <code>except</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q6" value="a" /> <code>logger.exception(...)</code></label><label class="quiz-option"><input type="radio" name="m14q6" value="b" /> <code>logger.debug(...)</code></label><label class="quiz-option"><input type="radio" name="m14q6" value="c" /> <code>logger.print(...)</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. En <code>pathlib</code>, ¿qué método lee todo el texto de un <code>Path</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q7" value="a" /> <code>read_all()</code></label><label class="quiz-option"><input type="radio" name="m14q7" value="b" /> <code>read_text()</code></label><label class="quiz-option"><input type="radio" name="m14q7" value="c" /> <code>load_str()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">8. ¿Qué clase del módulo <code>csv</code> devuelve cada fila como un diccionario usando la cabecera?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q8" value="a" /> <code>csv.reader</code></label><label class="quiz-option"><input type="radio" name="m14q8" value="b" /> <code>csv.writer</code></label><label class="quiz-option"><input type="radio" name="m14q8" value="c" /> <code>csv.DictReader</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">9. ¿Qué parámetro de <code>json.dumps()</code> mantiene tildes y ñ sin escaparlas como <code>\\\\u00f1</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q9" value="a" /> <code>ensure_ascii=False</code></label><label class="quiz-option"><input type="radio" name="m14q9" value="b" /> <code>indent=2</code></label><label class="quiz-option"><input type="radio" name="m14q9" value="c" /> <code>utf8=True</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué clase de <code>datetime</code> representa una duración o diferencia entre dos fechas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q10" value="a" /> <code>strptime</code></label><label class="quiz-option"><input type="radio" name="m14q10" value="b" /> <code>timedelta</code></label><label class="quiz-option"><input type="radio" name="m14q10" value="c" /> <code>strftime</code></label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
`
  },
  {
    id: "m14-proyecto-minibanco-v2",
    title: "Proyecto Mini Banco v2",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-proyecto-minibanco">Mini Banco v1 (M13)</a> y <a href="#m14-resumen">Módulo 14 completo</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar Mini Banco v2 podrás:</strong>
          <ul>
            <li>Evolucionar <code>CuentaBancaria</code> de M13 con excepciones de dominio propias (<code>ErrorBanco</code>, <code>MontoInvalidoError</code>, <code>SaldoInsuficienteError</code>).</li>
            <li>Registrar operaciones y rechazos mediante <code>logging.getLogger("minibanco")</code> con salida determinista.</li>
            <li>Guardar y restaurar el estado del banco en JSON (VFS) usando un <code>default=</code> propio y encadenando archivos corruptos con <code>raise PersistenciaBancoError(...) from err</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 14 · Proyecto Mini Banco v2</h1>

      <p>Siguiendo la regla de oro de <code>docs/MINIBANCO.md</code> —<strong>crece, no se reescribe</strong>—, aquí tomas exactamente las clases <code>CuentaBancaria(titular, saldo=0, moneda="CLP")</code> y <code>MiniBanco</code> que construiste en <a href="#m13-proyecto-minibanco">Mini Banco v1 (M13)</a> y las equipas para producción: excepciones de dominio específicas, registro estructurado con <code>logging</code>, operación atómica con <code>with</code> y persistencia JSON resistente a archivos corruptos en el VFS.</p>

      <h2>1. Etapa 1 (Guiada): Jerarquía de excepciones y cuentas v2</h2>
      <p>En M13 prometimos mejorar los <code>ValueError</code> genéricos. Aquí defines <code>ErrorBanco(Exception)</code>, <code>MontoInvalidoError(ErrorBanco, ValueError)</code> y <code>SaldoInsuficienteError(ErrorBanco, ValueError)</code> y actualizas <code>CuentaBancaria</code> (conservando <code>@property saldo</code>, <code>depositar</code>, <code>retirar</code> y <code>moneda="CLP"</code>) para lanzar cada error de dominio con precisión. Al heredar también de <code>ValueError</code>, todo el código cliente de M13 sigue siendo compatible sin modificar una línea.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si <code>CuentaBancaria("Camila", 5000)</code> recibe <code>retirar(8000)</code> y luego <code>depositar(-100)</code>, ¿qué excepción concreta lanza cada operación?</p>
      </details>

      <div class="code-playground" data-filename="mb2_etapa1_demo.py">
        <textarea class="code-editor" spellcheck="false">class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaDemo:
    def __init__(self, saldo=0):
        self._saldo = saldo

    def retirar(self, monto):
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

c = CuentaDemo(5000)
for m in [8000, -100]:
    try:
        c.retirar(m)
    except ErrorBanco as err:
        print(type(err).__name__, "->", err)</textarea>
      </div>

      <p>Antes de escribir la Etapa 1, repasa el puente directo con el Módulo 13: no estamos tirando el código de <code>CuentaBancaria</code> ni cambiando los nombres de sus métodos públicos. Conservamos exactamente <code>titular</code>, <code>saldo</code> (como <code>@property</code> de solo lectura), <code>moneda="CLP"</code>, <code>depositar(monto)</code> y <code>retirar(monto)</code>. Lo que cambia es la precisión de los errores que emite el dominio: ahora una interfaz gráfica, una API o una suite de pruebas pueden distinguir al instante entre un monto mal ingresado (<code>MontoInvalidoError</code>) y una cuenta sin fondos disponibles (<code>SaldoInsuficienteError</code>).</p>

      <div class="exercise-mount" data-exercise-id="ej-m14-mb-1"></div>

      <h2>2. Etapa 2 (Aplicada): Trazabilidad con <code>logging</code> y contexto atómico</h2>
      <p>En la segunda etapa incorporas el logger <code>logging.getLogger("minibanco")</code> en <code>MiniBanco.transferir(origen, destino, monto)</code>: cada transferencia exitosa emite un <code>INFO</code> determinista y cada rechazo por fondos o monto emite un <code>WARNING</code> antes de propagar la excepción. Además, envuelves la operación crítica en un gestor de contexto <code>transaccion_atomica(cuenta)</code> que restaura el saldo si algo falla a mitad de camino.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Configuramos <code>minibanco</code> con formato <code>%(levelname)s:%(name)s:%(message)s</code> (sin reloj variable). ¿Qué línea exacta aparecerá al transferir <code>3000</code> CLP de Ana a Luis?</p>
      </details>

      <div class="code-playground" data-filename="mb2_etapa2_demo.py">
        <textarea class="code-editor" spellcheck="false">import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s:%(name)s:%(message)s",
    stream=sys.stdout,
    force=True,
)
logger = logging.getLogger("minibanco")
logger.info("Transferencia Ana->Luis: %d CLP", 3000)
logger.warning("Rechazo en transferencia: saldo insuficiente")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: registrar el error y tragarlo sin relanzar</div>
        <p>Si en <code>transferir()</code> capturas <code>SaldoInsuficienteError</code> para emitir <code>logger.warning(...)</code> pero olvidas escribir <code>raise</code> después, quien llamó a <code>transferir()</code> creerá erróneamente que la transferencia se realizó con éxito.</p>
      </div>

      <p>Observa cómo colaboran las herramientas de las Lecciones 3 y 4 en esta segunda etapa: el gestor de contexto <code>transaccion_atomica(cuenta)</code> protege el estado en memoria restaurando el saldo original si ocurre cualquier fallo imprevisto dentro del bloque <code>with</code>, mientras que el logger nombrado <code>minibanco</code> deja una bitácora clara y determinista de cada transferencia aprobada (<code>INFO</code>) y de cada rechazo (<code>WARNING</code>) sin depender de <code>print()</code> ni de marcas de tiempo variables.</p>

      <div class="exercise-mount" data-exercise-id="ej-m14-mb-2"></div>

      <h2>3. Etapa 3 (Reto): Persistencia JSON con <code>default=</code> propio y tolerancia a archivo corrupto</h2>
      <p>En la etapa final dotas a <code>MiniBanco</code> de <code>guardar_json(ruta, fecha)</code> (usando una función <code>default=</code> explícita para serializar <code>datetime</code> a ISO 8601, nunca <code>default=str</code>) y <code>@classmethod cargar_json(cls, ruta)</code>. Si el archivo JSON está dañado (<code>json.JSONDecodeError</code>) o le faltan claves obligatorias (<code>KeyError</code>), debes lanzar <code>PersistenciaBancoError("Archivo de banco corrupto") from err</code> encadenando la causa original.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Guardamos un estado JSON con <code>actualizado</code> como <code>datetime(2026, 11, 30, 12, 0)</code> en el VFS y lo leemos de vuelta. ¿Qué valor tendrá <code>data["actualizado"]</code> en el archivo JSON?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="mb2_etapa3_demo.py">
        <textarea class="code-editor" spellcheck="false">import json
from datetime import datetime

def serializar_banco(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    raise TypeError(f"No serializable: {type(obj).__name__}")

estado = {"actualizado": datetime(2026, 11, 30, 12, 0), "cuentas": [{"titular": "Ana", "saldo": 12000}]}
with open("banco_demo.json", "w", encoding="utf-8") as f:
    json.dump(estado, f, default=serializar_banco, ensure_ascii=False, indent=2)

with open("banco_demo.json", encoding="utf-8") as f:
    cargado = json.load(f)
print("Actualizado:", cargado["actualizado"], "| Cuentas:", len(cargado["cuentas"]))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: ocultar la causa de un JSON corrupto sin <code>from err</code></div>
        <p>Si traduces <code>json.JSONDecodeError</code> o <code>KeyError</code> a <code>PersistenciaBancoError</code> sin usar <code>raise PersistenciaBancoError(...) from err</code>, el equipo de soporte perderá la línea y columna exacta del archivo dañado almacenada en <code>__cause__</code>.</p>
      </div>

      <p>Con esta tercera etapa completas la arquitectura de Mini Banco v2: tu banco ya sobrevive entre ejecuciones guardando cuentas y fecha de actualización en JSON mediante un serializador <code>default=</code> explícito, se reconstruye limpiamente desde disco con <code>cargar_json()</code> y responde con <code>PersistenciaBancoError</code> encadenado (<code>raise ... from err</code>) si el archivo está ausente, truncado o le faltan claves obligatorias. En el Módulo 15 llevaremos esta misma base a un paquete profesional con pruebas automatizadas en <code>pytest</code>. Fíjate además en cómo cada etapa del proyecto se apoya directamente en las anteriores sin duplicar responsabilidades: las excepciones de la Etapa 1 (<code>ErrorBanco</code>, <code>MontoInvalidoError</code>, <code>SaldoInsuficienteError</code>) son exactamente las que captura y registra el logger de la Etapa 2; el gestor de contexto <code>transaccion_atomica</code> protege la consistencia en memoria ante cualquier imprevisto; y en la Etapa 3 la serialización JSON con <code>default=serializar_banco</code> reutiliza <code>CuentaBancaria.desde_diccionario()</code> que creaste en el Módulo 13. Cuando una prueba carga un archivo corrupto o incompleto en la Etapa 3, verifica tanto la excepción de dominio (<code>PersistenciaBancoError</code>) como la causa encadenada en <code>__cause__</code> (<code>JSONDecodeError</code> o <code>KeyError</code>). Antes de pasar al siguiente módulo, verifica que las tres etapas se ejecuten de punta a punta respetando la compatibilidad con el Módulo 13: las cuentas siguen usando <code>moneda="CLP"</code>, protegen <code>saldo</code> con <code>@property</code>, registran sus eventos en el logger <code>minibanco</code> y persisten su estado en el sistema de archivos virtual sin dejar archivos corruptos sin diagnosticar. Con Mini Banco v2 terminado, tu código tiene la robustez necesaria para empaquetarlo y automatizar pruebas avanzadas en el Módulo 15. Revisa el checklist final y ejecuta cada etapa verificando también los casos borde y archivos corruptos.</p>

      <div class="exercise-mount" data-exercise-id="ej-m14-mb-3"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Por qué <code>SaldoInsuficienteError</code> hereda de <code>(ErrorBanco, ValueError)</code> en Mini Banco v2?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Permite atrapar específicamente ErrorBanco/SaldoInsuficienteError sin romper código de M13 que aún captura ValueError."><input type="radio" name="m14mbq1" value="a" /> Para distinguir errores de dominio sin romper compatibilidad con código de M13 que captura <code>ValueError</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Python permite herencia simple de Exception; aquí es una decisión deliberada de compatibilidad."><input type="radio" name="m14mbq1" value="b" /> Porque Python exige dos padres en toda excepción.</label>
          <label class="quiz-option" data-feedback="Incorrecto: logging funciona con cualquier excepción."><input type="radio" name="m14mbq1" value="c" /> Porque <code>logging</code> solo acepta <code>ValueError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M13) ¿Qué método de clase introducido en Mini Banco v1 facilita reconstruir cada cuenta al leer el JSON en <code>cargar_json</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: __add__ suma objetos Dinero."><input type="radio" name="m14mbq2" value="a" /> <code>__add__</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __slots__ controla atributos de memoria."><input type="radio" name="m14mbq2" value="b" /> <code>__slots__</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M13: CuentaBancaria.desde_diccionario(datos) construye cada cuenta limpiamente desde cada entrada JSON."><input type="radio" name="m14mbq2" value="c" /> <code>CuentaBancaria.desde_diccionario(datos)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. Al cargar un archivo JSON corrupto en <code>cargar_json</code>, ¿qué debe ocurrir?</p>
          <label class="quiz-option" data-feedback="Incorrecto: usar default=str es de escritura, no de lectura."><input type="radio" name="m14mbq3" value="a" /> Ignorarlo en silencio con <code>except: pass</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Encadenar con raise PersistenciaBancoError(...) from err informa claramente el fallo preservando __cause__."><input type="radio" name="m14mbq3" value="b" /> Lanzar <code>PersistenciaBancoError</code> encadenado con <code>from err</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar el archivo del usuario sin aviso haría perder evidencia del fallo."><input type="radio" name="m14mbq3" value="c" /> Borrar el archivo automáticamente.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Checklist de autoevaluación (5 ítems)</h3>
        <ul>
          <li><code>CuentaBancaria</code> conserva la API de M13 y lanza <code>MontoInvalidoError</code> / <code>SaldoInsuficienteError</code>.</li>
          <li><code>MiniBanco.transferir</code> registra eventos <code>INFO</code> y <code>WARNING</code> con <code>logging.getLogger("minibanco")</code> y relanza rechazos.</li>
          <li><code>transaccion_atomica</code> restaura el saldo si ocurre una excepción dentro del bloque <code>with</code>.</li>
          <li><code>guardar_json</code> usa una función <code>default=</code> propia (sin <code>default=str</code>) para serializar <code>datetime</code>.</li>
          <li><code>cargar_json</code> detecta archivos corruptos o incompletos lanzando <code>PersistenciaBancoError</code> con <code>raise ... from err</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en el <a href="#m15-leccion-1">Módulo 15: Herramientas del Desarrollador</a> empaquetarás este mismo Mini Banco y escribirás una suite profesional con <code>pytest</code>.</p>
      </div>
`
  },
];
