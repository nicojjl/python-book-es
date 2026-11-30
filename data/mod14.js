window.MOD14_DATA = [
  {
    id: "m14-leccion-1",
    title: "Lección 1. Excepciones avanzadas",
    isSub: false,
    html: `
      <h1>Módulo 14 · Lección 1: Excepciones avanzadas y diseño defensivo</h1>
      <p>
        En los módulos básicos aprendiste a capturar errores puntuales como <code>ZeroDivisionError</code> o <code>FileNotFoundError</code> para evitar que un script sencillo se detuviera abruptamente. Sin embargo, cuando construyes aplicaciones reales que interactúan con usuarios, archivos, redes y reglas de negocio, capturar errores genéricos no basta: necesitas distinguir entre un fallo técnico (un archivo corrupto) y una violación de regla de negocio (un retiro que excede el saldo), conservar la causa raíz de los fallos y garantizar que la limpieza de recursos se ejecute siempre.
      </p>
      <p>
        El sistema de excepciones de Python está organizado como una <strong>jerarquía de clases</strong> que desciende de <code>BaseException</code>. Comprender esta jerarquía, dominar el ciclo completo <code>try / except / else / finally</code>, crear excepciones personalizadas con contexto rico y encadenar causas con <code>raise ... from e</code> separa los scripts frágiles del software profesional confiable.
      </p>

      <h2>1.1 El flujo completo: <code>try / except / else / finally</code></h2>
      <p>
        Cada bloque de una estructura de manejo de errores tiene una responsabilidad exacta y no conviene mezclarlas:
      </p>
      <ul>
        <li><strong><code>try:</code></strong> debe envolver <em>únicamente</em> la operación mínima que puede fallar, nunca cien líneas de lógica mezclada.</li>
        <li><strong><code>except TipoError as e:</code></strong> corre solo si ocurrió esa excepción (o una subclase suya).</li>
        <li><strong><code>else:</code></strong> corre únicamente si el bloque <code>try</code> terminó <strong>sin lanzar ninguna excepción</strong>. Permite mantener fuera del <code>try</code> el código de continuación, evitando capturar errores accidentales de líneas posteriores.</li>
        <li><strong><code>finally:</code></strong> corre <strong>siempre</strong> —haya habido error, éxito o incluso una sentencia <code>return</code> dentro del <code>try</code>— garantizando la liberación de archivos, bloqueos o conexiones.</li>
      </ul>

      <div class="code-playground" data-filename="flujo_completo_try.py">
        <textarea class="code-editor" spellcheck="false">def parsear_edad(texto: str) -> int | None:
    try:
        edad = int(texto)
    except ValueError as e:
        print(f"[ERROR] '{texto}' no es un entero válido: {e}")
        return None
    else:
        print(f"[OK] Conversión exitosa: {edad}")
        return edad
    finally:
        print("-> Bloque finally ejecutado siempre.\n")

parsear_edad("28")
parsear_edad("veinte")</textarea>
      </div>

      <p>
        Fíjate en la primera llamada: aunque <code>else</code> ejecuta <code>return edad</code>, Python <strong>detiene el retorno un instante para ejecutar <code>finally</code></strong> antes de devolver el control al llamador. Lo mismo ocurre en la segunda llamada tras el <code>return None</code> dentro del <code>except</code>. Nunca pongas un <code>return</code> dentro de <code>finally</code> porque sobrescribiría silenciosamente tanto el valor devuelto como cualquier excepción activa.
      </p>

      <h2>1.2 Excepciones personalizadas y jerarquía de dominio</h2>
      <p>
        Lanzar un <code>ValueError</code> genérico para todo funciona en programas pequeños, pero en sistemas reales conviene definir <strong>excepciones personalizadas</strong> que hereden de <code>Exception</code> (nunca directamente de <code>BaseException</code>, que está reservada para señales del sistema como <code>KeyboardInterrupt</code> y <code>SystemExit</code>). Al crear tu propia clase de error puedes adjuntar atributos útiles (como el saldo actual y el monto solicitado) para que quien la capture pueda reaccionar con precisión o mostrar mensajes claros al usuario.
      </p>

      <div class="code-playground" data-filename="excepciones_personalizadas.py">
        <textarea class="code-editor" spellcheck="false">class ErrorBancario(Exception):
    """Clase base para errores de dominio bancario."""

class SaldoInsuficiente(ErrorBancario):
    def __init__(self, saldo: float, monto: float):
        self.saldo = saldo
        self.monto = monto
        faltante = monto - saldo
        super().__init__(f"Saldo insuficiente: tienes {saldo}, faltan {faltante}.")

def retirar(saldo: float, monto: float) -> float:
    if monto <= 0:
        raise ValueError("El monto a retirar debe ser positivo.")
    if monto > saldo:
        raise SaldoInsuficiente(saldo, monto)
    return saldo - monto

try:
    retirar(500, 800)
except SaldoInsuficiente as err:
    print("Capturada con contexto:", err)
    print(f"Detalle numérico -> saldo={err.saldo}, monto={err.monto}")</textarea>
      </div>

      <p>
        Al crear una clase base común (<code>ErrorBancario</code>) y heredar de ella errores específicos (<code>SaldoInsuficiente</code>, <code>CuentaBloqueada</code>), el código llamador puede elegir entre capturar un caso puntual o atrapar cualquier fallo del módulo bancario con <code>except ErrorBancario:</code> sin tocar otros errores inesperados de Python.
      </p>

      <h2>1.3 Encadenamiento de excepciones con <code>raise ... from e</code></h2>
      <p>
        Cuando una capa de alto nivel (por ejemplo <code>cargar_configuracion()</code>) captura un error técnico de bajo nivel (como <code>KeyError</code> o <code>JSONDecodeError</code>) y decide lanzar una excepción propia de dominio (<code>ConfiguracionInvalidaError</code>), usar <code>raise ConfiguracionInvalidaError("...") from e</code> preserva el traceback original completo, facilitando enormemente la depuración en producción.
      </p>

      <div class="code-playground" data-filename="encadenamiento_excepciones.py">
        <textarea class="code-editor" spellcheck="false">class ConfigError(Exception):
    pass

def leer_puerto(cfg: dict) -> int:
    try:
        return int(cfg["puerto"])
    except (KeyError, ValueError) as e:
        raise ConfigError("El campo 'puerto' es obligatorio y debe ser entero.") from e

try:
    leer_puerto({"puerto": "abc"})
except ConfigError as err:
    print("Error de dominio:", err)
    print("Causa original (__cause__):", repr(err.__cause__))</textarea>
      </div>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: antipatrón except desnudo</span><span>Riesgo en producción</span></div>
        <pre><code># ❌ NUNCA hagas esto: atrapa KeyboardInterrupt, SystemExit y oculta bugs de tipeo
try:
    procesar_datos()
except:
    pass</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">El orden de los bloques <code>except</code> importa</div>
        <p>Coloca siempre las excepciones <strong>más específicas arriba</strong> y las más generales abajo. Si pones <code>except Exception:</code> antes que <code>except ValueError:</code>, el bloque de <code>ValueError</code> nunca llegará a ejecutarse porque <code>ValueError</code> es subclase de <code>Exception</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Principio EAFP frente a LBYL en Python</div>
        <p>En Python se prefiere <strong>EAFP</strong> (<em>Easier to Ask for Forgiveness than Permission</em>: intentar la operación y capturar el fallo con <code>try/except</code>) sobre <strong>LBYL</strong> (comprobar mil condiciones antes), porque evita condiciones de carrera (por ejemplo, que un archivo se borre justo entre <code>exists()</code> y <code>open()</code>).</p>
      </div>

            <h2>1.4 Buenas prácticas al propagar y registrar errores en capas</h2>
      <p>
        En una aplicación bien estructurada en capas (acceso a datos, lógica de negocio e interfaz de usuario), no todas las funciones deben capturar excepciones. Una función interna de cálculo o lectura de archivo debería dejar que el error suba —o traducirlo a una excepción de dominio con <code>raise ... from e</code>— para que la capa superior decida cómo responder: reintentar la operación, mostrar un mensaje amigable al usuario o devolver un código HTTP 400/500.
      </p>
      <p>
        Atrapar una excepción demasiado pronto e imprimir solo un mensaje en pantalla devolviendo <code>None</code> suele esconder el fallo y provocar un <code>AttributeError</code> desconcertante diez líneas más adelante. Recuerda el principio del Zen de Python: los errores nunca deben pasar silenciosamente, a menos que se silencien explícitamente por una razón de diseño clara y documentada. Asimismo, asegúrate de que tus pruebas unitarias verifiquen tanto el camino exitoso como el lanzamiento exacto de tus excepciones personalizadas usando <code>assertRaises</code> o <code>pytest.raises</code>.
      </p>
      <div id="m14-finally-flow" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e14-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-2"></div>
    `
  },
  {
    id: "m14-leccion-2",
    title: "Lección 2. Administradores de contexto",
    isSub: false,
    html: `
      <h1>Módulo 14 · Lección 2: Administradores de contexto (<code>with</code>)</h1>
      <p>
        Todo programa profesional gestiona recursos limitados del sistema operativo: archivos abiertos, conexiones a bases de datos, sockets de red, candados (<em>locks</em>) de concurrencia o configuraciones temporales durante una prueba. Si abres un recurso y ocurre una excepción a mitad del camino antes de llegar a la línea de cierre, el recurso queda "colgado" (una <strong>fuga de recursos</strong> o <em>resource leak</em>). En un servidor que corre días enteros, esas fugas terminan agotando los descriptores de archivo y tumbando el sistema.
      </p>
      <p>
        Ya conoces <code>with open("datos.txt") as f:</code>, pero la sentencia <code>with</code> no es exclusiva de los archivos: es un protocolo abierto y extensible llamado <strong>protocolo de administrador de contexto</strong> (<em>context manager</em>). Cualquier clase o función generadora tuya puede implementarlo para garantizar preparación al entrar y limpieza automática e infalible al salir, ocurra o no un error.
      </p>

      <h2>2.1 Cómo funciona <code>with</code> por dentro: <code>__enter__</code> y <code>__exit__</code></h2>
      <p>
        Cuando Python ejecuta <code>with gestor as recurso:</code>, realiza exactamente tres pasos garantizados:
      </p>
      <ol>
        <li>Invoca <code>gestor.__enter__()</code> y asigna su valor de retorno a la variable <code>recurso</code> (tras el <code>as</code>).</li>
        <li>Ejecuta el cuerpo indentado del bloque <code>with</code>.</li>
        <li>Al salir del bloque —ya sea de forma normal, por <code>return</code> o por una excepción—, invoca obligatoriamente <code>gestor.__exit__(exc_type, exc_val, exc_tb)</code>.</li>
      </ol>
      <p>
        Si no hubo error, los tres argumentos de <code>__exit__</code> son <code>None</code>. Si hubo una excepción, reciben el tipo, la instancia y el traceback. Si <code>__exit__</code> devuelve <code>False</code> (o <code>None</code>), la excepción continúa propagándose normalmente; si devuelve <code>True</code>, la excepción queda suprimida (algo que solo debes hacer en casos muy puntuales y bien documentados).
      </p>

      <div class="code-playground" data-filename="context_manager_clase.py">
        <textarea class="code-editor" spellcheck="false">import time

class Cronometro:
    def __init__(self, etiqueta: str):
        self.etiqueta = etiqueta

    def __enter__(self):
        self.inicio = time.perf_counter()
        print(f"[INICIO] {self.etiqueta}")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.duracion_ms = (time.perf_counter() - self.inicio) * 1000
        estado = "con error" if exc_type else "exitosamente"
        print(f"[FIN] {self.etiqueta} terminó {estado} en {self.duracion_ms:.3f} ms")
        return False  # Nunca ocultar excepciones reales

with Cronometro("Cálculo pesado") as c:
    total = sum(i * i for i in range(10_000))
print("Duración registrada en el objeto:", round(c.duracion_ms, 3), "ms")</textarea>
      </div>

      <p>
        Observa la elegancia de este diseño: el código dentro del bloque <code>with</code> queda completamente libre de variables de tiempo o bloques <code>try/finally</code> manuales. Además, como <code>__enter__</code> devuelve <code>self</code>, después de salir del <code>with</code> podemos consultar <code>c.duracion_ms</code> para registrar métricas o validar tiempos en un test.
      </p>

      <h2>2.2 La forma concisa: <code>@contextlib.contextmanager</code></h2>
      <p>
        Para muchos casos sencillos, escribir una clase completa con <code>__init__</code>, <code>__enter__</code> y <code>__exit__</code> resulta innecesariamente largo. El módulo estándar <code>contextlib</code> ofrece el decorador <strong><code>@contextmanager</code></strong>, que transforma una función generadora con un único <code>yield</code> en un administrador de contexto completo: todo lo que está <strong>antes del <code>yield</code></strong> actúa como <code>__enter__</code>, el valor cedido por <code>yield</code> es lo que recibe el <code>as</code>, y todo lo que está <strong>después del <code>yield</code></strong> actúa como <code>__exit__</code>.
      </p>

      <div class="code-playground" data-filename="contextmanager_decorador.py">
        <textarea class="code-editor" spellcheck="false">from contextlib import contextmanager

@contextmanager
def sesion_simulada(usuario: str):
    print(f"-> Abriendo sesión para {usuario}")
    try:
        yield {"usuario": usuario, "permisos": ["leer", "escribir"]}
    finally:
        print(f"<- Cerrando sesión de {usuario} (limpieza garantizada)")

with sesion_simulada("nicolas") as sesion:
    print("Trabajando con:", sesion)</textarea>
      </div>

      <p>
        Fíjate en el detalle vital que distingue a un programador experimentado: dentro de una función decorada con <code>@contextmanager</code>, <strong>siempre debes envolver el <code>yield</code> en un bloque <code>try / finally</code></strong>. Si ocurre una excepción dentro del bloque <code>with</code> del usuario, Python la inyecta exactamente en la línea del <code>yield</code>; sin el <code>finally</code>, el código de limpieza posterior al <code>yield</code> jamás se ejecutaría.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: olvidar try/finally alrededor del yield</span><span>Fuga de recurso</span></div>
        <pre><code>@contextmanager
def gestor_fragil():
    recurso = abrir_recurso()
    yield recurso
    cerrar_recurso(recurso)  # ❌ Si el bloque 'with' lanza ValueError, ¡esta línea NO corre!</code></pre>
      </div>

      <h2>2.3 Múltiples contextos y utilidades de <code>contextlib</code></h2>
      <p>
        Python permite gestionar varios recursos en un mismo <code>with</code> usando paréntesis (desde Python 3.10+), lo que evita anidar bloques innecesariamente. Además, <code>contextlib</code> incluye herramientas listas para usar como <code>contextlib.suppress(FileNotFoundError)</code> (para ignorar explícitamente una excepción esperada de forma mucho más limpia que un <code>try/except: pass</code>) y <code>ExitStack</code> para abrir una cantidad dinámica de archivos.
      </p>

      <div class="code-playground" data-filename="contextlib_utilidades.py">
        <textarea class="code-editor" spellcheck="false">from contextlib import suppress

datos = {"a": 1}
with suppress(KeyError):
    del datos["clave_inexistente"]

print("El programa siguió limpio sin try/except vacío:", datos)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Cuándo usar clase vs <code>@contextmanager</code></div>
        <p>Usa <code>@contextmanager</code> para gestores breves sin estado complejo (temporizadores, cambios temporales de configuración, sesiones). Usa una clase con <code>__enter__</code>/<code>__exit__</code> cuando el gestor necesite almacenar resultados inspeccionables o ofrecer múltiples métodos auxiliares.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con devolver <code>True</code> en <code>__exit__</code></div>
        <p>Devolver <code>True</code> en <code>__exit__</code> traga <strong>todas</strong> las excepciones que ocurran dentro del bloque <code>with</code>, incluidos errores tipográficos como <code>NameError</code>. Devuelve <code>False</code> (o nada) por defecto, salvo que compruebes explícitamente <code>isinstance(exc_val, MiErrorEsperado)</code>.</p>
      </div>

            <h2>2.4 Casos reales en ingeniería: transacciones, temporales y pruebas</h2>
      <p>
        Más allá de abrir archivos, los administradores de contexto resuelven problemas críticos del día a día en ingeniería de software. En bases de datos, un gestor de transacción inicia la transacción en <code>__enter__</code>, ejecuta <code>commit()</code> al salir sin errores y dispara <code>rollback()</code> automáticamente si ocurre cualquier excepción en el medio, garantizando que la base de datos nunca quede a medias.
      </p>
      <p>
        En automatización y pruebas, módulos estándar como <code>tempfile.TemporaryDirectory()</code> crean una carpeta temporal única al entrar al bloque <code>with</code> y borran todos los archivos temporales al salir, incluso si la prueba falló. Del mismo modo, en concurrencia verás <code>with lock:</code> para adquirir y liberar candados de hilos sin riesgo de bloqueos permanentes (<em>deadlocks</em>). Siempre que detectes en tu código un par simétrico de acciones —abrir/cerrar, adquirir/liberar, iniciar/detener, cambiar/restaurar—, es una señal clarísima de que conviene encapsularlo en un administrador de contexto.
      </p>
      <div class="exercise-mount" data-exercise-id="ej-e14-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-4"></div>
    `
  },
  {
    id: "m14-leccion-3",
    title: "Lección 3. Registro con logging",
    isSub: false,
    html: `
      <h1>Módulo 14 · Lección 3: Registro profesional con <code>logging</code></h1>
      <p>
        Cuando empiezas a programar, <code>print("aqui voy", x)</code> es tu mejor amigo para ver qué está haciendo tu código. Pero en cuanto una aplicación crece o corre en un servidor sin pantalla a las tres de la mañana, llenar el código de <code>print()</code> se convierte en un problema serio: no puedes apagar los mensajes de depuración sin borrarlos a mano, no sabes a qué hora ocurrió cada evento, no distingues un aviso rutinario de un fallo crítico, y mezclas los mensajes de diagnóstico con la salida real del programa (<code>stdout</code>).
      </p>
      <p>
        La biblioteca estándar de Python incluye el módulo <strong><code>logging</code></strong> precisamente para reemplazar a <code>print()</code> en cualquier software serio. Te permite clasificar cada evento por severidad, incluir automáticamente marcas de tiempo y nombres de módulo, enviar registros a la consola o a archivos rotativos, y cambiar el nivel de detalle con una sola línea de configuración.
      </p>

      <h2>3.1 Los 5 niveles de severidad y por qué el umbral por defecto es <code>WARNING</code></h2>
      <p>
        En <code>logging</code>, cada mensaje lleva un nivel numérico de importancia. Al configurar un nivel mínimo (por ejemplo <code>level=logging.INFO</code>), Python emite ese nivel y todos los superiores, ignorando los inferiores sin necesidad de borrar ninguna línea de tu código:
      </p>

      <table>
        <thead>
          <tr><th>Nivel</th><th>Valor</th><th>Cuándo usarlo en producción</th></tr>
        </thead>
        <tbody>
          <tr><td><code>DEBUG</code></td><td>10</td><td>Diagnóstico detallado paso a paso durante desarrollo.</td></tr>
          <tr><td><code>INFO</code></td><td>20</td><td>Confirmación de hitos normales (servidor iniciado, archivo procesado).</td></tr>
          <tr><td><code>WARNING</code></td><td>30</td><td>Algo inesperado ocurrió (disco al 85%, parámetro obsoleto), pero el programa sigue.</td></tr>
          <tr><td><code>ERROR</code></td><td>40</td><td>Un problema serio impidió completar una operación específica.</td></tr>
          <tr><td><code>CRITICAL</code></td><td>50</td><td>Fallo grave que puede obligar a detener toda la aplicación.</td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-filename="logging_basico.py">
        <textarea class="code-editor" spellcheck="false">import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(message)s",
    datefmt="%H:%M:%S",
    force=True,
)

logging.debug("Este detalle técnico queda oculto en nivel INFO")
logging.info("Servicio iniciado correctamente")
logging.warning("Uso de memoria elevado: 82%")
logging.error("No se pudo conectar al servidor de correo")</textarea>
      </div>

      <p>
        Observa dos detalles clave de <code>basicConfig</code>. Primero, <code>logging</code> escribe por defecto en <strong><code>stderr</code></strong> (flujo de error estándar), manteniendo intacto <code>stdout</code> para los datos reales de tu programa. Segundo, el parámetro <code>force=True</code> (Python 3.8+) reconfigura el logger raíz aunque ya existiera una configuración previa en el entorno, algo muy útil en cuadernos interactivos y entornos como Pyodide.
      </p>

      <h2>3.2 Loggers por módulo (<code>getLogger(__name__)</code>) y trazas con <code>exception()</code></h2>
      <p>
        En proyectos con múltiples archivos <code>.py</code>, la buena práctica profesional es <strong>no llamar directamente</strong> a <code>logging.info()</code> sobre el logger raíz, sino crear un logger con el nombre de cada módulo mediante <code>logger = logging.getLogger(__name__)</code>. Así cada línea del registro muestra automáticamente exactamente desde qué archivo provino el mensaje.
      </p>
      <p>
        Además, cuando capturas una excepción dentro de un <code>except</code> y quieres registrarla con su traceback completo sin perder el rastro de la línea que falló, usa <code>logger.exception("Mensaje")</code> (equivalente a <code>logger.error(..., exc_info=True)</code>).
      </p>

      <div class="code-playground" data-filename="logger_y_exception.py">
        <textarea class="code-editor" spellcheck="false">import logging

logging.basicConfig(
    level=logging.DEBUG,
    format="%(levelname)s [%(name)s]: %(message)s",
    force=True,
)
logger = logging.getLogger("pagos.procesador")

def cobrar(monto: float, cuotas: int):
    logger.info("Intentando cobro de %s en %s cuotas", monto, cuotas)
    try:
        valor_cuota = monto / cuotas
    except ZeroDivisionError:
        logger.exception("Fallo al dividir cobro por cero cuotas")
        return None
    logger.debug("Cuota calculada: %.2f", valor_cuota)
    return valor_cuota

cobrar(12000, 3)
cobrar(12000, 0)</textarea>
      </div>

      <div class="code-block">
        <div class="code-block-header"><span>Trampa común: por qué tus logging.info() "no imprimen nada"</span><span>Diagnóstico</span></div>
        <pre><code>import logging
logging.info("Hola")  # ¡No muestra nada!
# Motivo: el nivel por defecto de logging es WARNING (30),
# por lo que DEBUG (10) e INFO (20) se filtran hasta configurar basicConfig(level=logging.INFO).</code></pre>
      </div>

      <h2>3.3 Formateo perezoso y seguridad en los registros</h2>
      <p>
        Habrás notado en el ejemplo anterior que escribimos <code>logger.debug("Cuota calculada: %.2f", valor_cuota)</code> en lugar de una f-string. ¿Por qué? Porque el formateo estilo <code>%s</code> es <strong>perezoso</strong>: si el nivel actual es <code>WARNING</code>, Python ni siquiera formatea la cadena ni llama a <code>str()</code> sobre objetos pesados. Por último, una regla de seguridad innegociable: <strong>nunca</strong> registres contraseñas, tokens de API ni números de tarjeta en los logs, ya que los archivos de bitácora suelen compartirse entre desarrolladores y sistemas de monitoreo.
      </p>

      <div class="code-playground" data-filename="logging_seguro.py">
        <textarea class="code-editor" spellcheck="false">import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)
log = logging.getLogger("auth")

usuario = "nicolas"
log.info("Inicio de sesión exitoso para usuario=%s", usuario)
log.warning("3 intentos fallidos para usuario=%s (credenciales omitidas)", usuario)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title"><code>print()</code> vs <code>logging</code>: regla simple</div>
        <p>Usa <code>print()</code> únicamente para la salida directa que el usuario espera ver en una herramienta de línea de comandos (CLI). Usa <code>logging</code> para todo evento de diagnóstico, auditoría, advertencia o error interno.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Handlers: consola y archivo a la vez</div>
        <p>En aplicaciones reales puedes adjuntar múltiples <em>handlers</em> a un mismo logger: por ejemplo un <code>StreamHandler</code> en nivel <code>INFO</code> para la terminal y un <code>RotatingFileHandler</code> en nivel <code>DEBUG</code> para guardar archivos en disco sin llenar el almacenamiento.</p>
      </div>

            <h2>3.4 Propagación, jerarquía de loggers y depuración en producción</h2>
      <p>
        El sistema de <code>logging</code> de Python está diseñado como un árbol jerárquico basado en puntos en el nombre del logger. Si creas un logger llamado <code>"app.pagos.stripe"</code>, sus mensajes se propagan automáticamente hacia arriba a <code>"app.pagos"</code>, luego a <code>"app"</code> y finalmente al logger raíz. Esto te permite configurar una sola vez el formato y el destino de salida en el nivel superior, y silenciar o subir el detalle de un submódulo específico (por ejemplo poner solo <code>"app.pagos"</code> en nivel <code>DEBUG</code>) sin inundar la consola con ruido de todo el resto del programa.
      </p>
      <p>
        Otra ventaja decisiva al diagnosticar incidentes reales es incluir siempre identificadores clave en cada registro (por ejemplo <code>pedido_id</code> o <code>usuario_id</code>) para poder reconstruir la línea temporal exacta de una petición fallida. Cuando combinas <code>logging</code> bien estructurado con excepciones personalizadas encadenadas, investigar un fallo en producción pasa de ser una adivinanza a una lectura directa y cronológica de los hechos.
      </p>
      <div class="exercise-mount" data-exercise-id="ej-e14-5"></div>
    `
  },
  {
    id: "m14-leccion-4",
    title: "Lección 4. Archivos y formatos modernos",
    isSub: false,
    html: `
      <h1>Módulo 14 · Lección 4: <code>pathlib</code> y formatos de datos modernos (CSV, JSON y TOML)</h1>
      <p>
        Durante años, trabajar con rutas de archivos en Python significaba concatenar cadenas con barras invertidas en Windows (<code>"carpeta\\archivo.csv"</code>) y barras normales en Linux/macOS (<code>"carpeta/archivo.csv"</code>), usando funciones dispersas de <code>os.path</code>. Al mismo tiempo, cualquier proyecto real necesita intercambiar datos tabulares (CSV), estructuras jerárquicas (JSON) y archivos de configuración legibles por humanos (TOML, el estándar actual de <code>pyproject.toml</code>).
      </p>
      <p>
        En esta lección dominarás el enfoque moderno de Python 3.12: rutas orientadas a objetos con <strong><code>pathlib.Path</code></strong>, lectura y escritura segura de tablas con <strong><code>csv.DictReader</code> / <code>DictWriter</code></strong>, y configuración estructurada con <strong><code>tomllib</code></strong> (incluido en la biblioteca estándar desde Python 3.11).
      </p>

      <h2>4.1 Rutas limpias y multiplataforma con <code>pathlib.Path</code></h2>
      <p>
        La clase <code>Path</code> del módulo <code>pathlib</code> trata cada ruta como un objeto inteligente en vez de un string frágil. Sobrecarga el operador de división <code>/</code> para unir carpetas y archivos de forma segura en cualquier sistema operativo, ofrece propiedades directas como <code>.name</code> (nombre completo), <code>.stem</code> (nombre sin extensión), <code>.suffix</code> (extensión) y <code>.parent</code> (carpeta contenedora), y permite leer o escribir texto breve en una sola línea con <code>.read_text(encoding="utf-8")</code> y <code>.write_text(..., encoding="utf-8")</code>.
      </p>

      <div class="code-playground" data-filename="pathlib_moderno.py">
        <textarea class="code-editor" spellcheck="false">from pathlib import Path

ruta = Path("datos") / "reportes" / "ventas_2026.csv"
print("Ruta completa:", ruta)
print("Carpeta padre:", ruta.parent)
print("Nombre:       ", ruta.name)
print("Sin extensión:", ruta.stem)
print("Extensión:    ", ruta.suffix)
print("Cambiar ext.: ", ruta.with_suffix(".json"))</textarea>
      </div>

      <p>
        Observa <code>ruta.with_suffix(".json")</code>: sin recurrir a slicing ni a <code>.replace(".csv", ".json")</code> (que fallaría si la carpeta se llamara <code>mis_csv/</code>), <code>Path</code> reemplaza únicamente la extensión final de manera exacta y segura.
      </p>

      <h2>4.2 Datos tabulares con <code>csv.DictReader</code> y <code>csv.DictWriter</code></h2>
      <p>
        Un error clásico de principiante al leer un archivo CSV es hacer <code>linea.split(",")</code>. Eso falla en cuanto un campo contiene una coma dentro de comillas (como <code>"Valparaíso, Chile"</code> o <code>"$1,250"</code>). El módulo estándar <code>csv</code> maneja correctamente comillas, escapes y saltos de línea internos. En particular, <strong><code>csv.DictReader</code></strong> usa automáticamente la primera fila como encabezados y entrega cada fila como un diccionario limpio, haciendo tu código inmune a reordenamientos de columnas.
      </p>

      <div class="code-playground" data-filename="csv_dictreader.py">
        <textarea class="code-editor" spellcheck="false">import csv
import io

csv_texto = """nombre,ciudad,puntaje
Ada,"Londres, UK",98
Alan,"Manchester, UK",95
Grace,"Nueva York, US",99
"""

# io.StringIO simula un archivo en memoria para probar aquí
lector = csv.DictReader(io.StringIO(csv_texto))
for fila in lector:
    print(f"{fila['nombre']} ({fila['ciudad']}) -> {int(fila['puntaje'])} pts")</textarea>
      </div>

      <p>
        Fíjate que <code>"Londres, UK"</code> tenía una coma interna y <code>csv.DictReader</code> la conservó intacta como un único campo bajo la clave <code>fila["ciudad"]</code>. Recuerda también que todo valor leído desde CSV llega como <code>str</code>, por lo que debemos convertir explícitamente <code>int(fila["puntaje"])</code> antes de operar numéricamente.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Trampa clásica en Windows al escribir CSV</span><span>Buena práctica</span></div>
        <pre><code># ❌ Sin newline="", en Windows csv.writer inserta líneas en blanco entre cada fila
# with open("salida.csv", "w", encoding="utf-8") as f:

# ✅ Siempre pasa newline="" al abrir archivos para el módulo csv
with open("salida.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["nombre", "puntaje"])
    writer.writeheader()</code></pre>
      </div>

      <h2>4.3 Configuración moderna con <code>tomllib</code> (Python 3.11+)</h2>
      <p>
        A diferencia de JSON —que no admite comentarios ni comas finales—, <strong>TOML</strong> fue diseñado específicamente para archivos de configuración legibles por humanos (como <code>pyproject.toml</code> en Python o <code>Cargo.toml</code> en Rust). Desde Python 3.11, <code>tomllib</code> viene integrado en la biblioteca estándar para parsear TOML directamente a diccionarios, listas, fechas y números de Python.
      </p>

      <div class="code-playground" data-filename="tomllib_demo.py">
        <textarea class="code-editor" spellcheck="false">import tomllib

config_toml = """
# Configuración del proyecto
[proyecto]
nombre = "python-book-es"
version = "1.0.0"

[servidor]
puerto = 8000
debug = true
etiquetas = ["educacion", "python3"]
"""

cfg = tomllib.loads(config_toml)
print("Proyecto:", cfg["proyecto"]["nombre"], cfg["proyecto"]["version"])
print("Puerto:", cfg["servidor"]["puerto"], "| Tipo:", type(cfg["servidor"]["puerto"]).__name__)
print("Etiquetas:", cfg["servidor"]["etiquetas"])</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Atención al abrir archivos para <code>tomllib.load()</code></div>
        <p>A diferencia de <code>json.load()</code>, la función <code>tomllib.load(f)</code> exige abrir el archivo en <strong>modo binario</strong> (<code>open("pyproject.toml", "rb")</code>), porque la especificación TOML obliga siempre a codificación UTF-8.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Guía rápida para elegir formato</div>
        <p>Usa <strong>CSV</strong> para tablas planas compatibles con Excel/pandas; <strong>JSON</strong> para APIs web e intercambio estructurado entre servicios; y <strong>TOML</strong> para archivos de configuración escritos y comentados por humanos.</p>
      </div>

            <h2>4.4 Recorrer carpetas, validación de esquemas y flujos seguros en disco</h2>
      <p>
        Además de manipular nombres de archivo, <code>pathlib.Path</code> simplifica tareas cotidianas de administración de archivos que antes requerían varias llamadas crípticas a <code>os</code>. Con <code>Path("datos").mkdir(parents=True, exist_ok=True)</code> creas toda la jerarquía de carpetas necesarias sin lanzar error si ya existían; con <code>Path("src").glob("*.py")</code> o <code>.rglob("*.csv")</code> recorres archivos por patrón de forma perezosa y multiplataforma; y con <code>ruta.exists()</code>, <code>ruta.is_file()</code> y <code>ruta.stat().st_size</code> inspeccionas metadatos directamente.
      </p>
      <p>
        Al escribir datos críticos en disco (como configuraciones JSON o reportes CSV), una buena práctica de producción es la <strong>escritura atómica</strong>: escribir primero en un archivo temporal dentro de la misma carpeta (<code>datos.json.tmp</code>) y luego reemplazar el archivo destino con <code>tmp.replace(destino)</code>. De este modo, si el programa se interrumpe a mitad de la escritura por un corte de luz o una excepción, jamás dejarás el archivo original truncado o corrupto a la mitad.
      </p>
      <p>
        Finalmente, recuerda validar siempre los datos que provienen de cualquier archivo externo —CSV, JSON o TOML— antes de pasarlos a la lógica central de tu aplicación: verifica claves obligatorias, convierte tipos de forma controlada y captura errores de formato (<code>JSONDecodeError</code>, <code>tomllib.TOMLDecodeError</code>, <code>ValueError</code>) para reportar exactamente qué archivo y qué campo están mal formados.
      </p>
      <div class="exercise-mount" data-exercise-id="ej-e14-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-7"></div>
    `
  },
  {
    id: "m14-resumen",
    title: "Resumen del Módulo 14",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 14: Errores, Recursos y Datos Estructurados</h1>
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
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">5. ¿Qué decorador permite crear un context manager usando una función con <code>yield</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q5" value="a" /> <code>@dataclass</code></label><label class="quiz-option"><input type="radio" name="m14q5" value="b" /> <code>@wraps</code></label><label class="quiz-option"><input type="radio" name="m14q5" value="c" /> <code>@contextlib.contextmanager</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">6. ¿Qué método de <code>logging</code> registra además el traceback dentro de un bloque <code>except</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q6" value="a" /> <code>logger.exception(...)</code></label><label class="quiz-option"><input type="radio" name="m14q6" value="b" /> <code>logger.debug(...)</code></label><label class="quiz-option"><input type="radio" name="m14q6" value="c" /> <code>logger.print(...)</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. En <code>pathlib</code>, ¿qué método lee todo el texto de un <code>Path</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q7" value="a" /> <code>read_all()</code></label><label class="quiz-option"><input type="radio" name="m14q7" value="b" /> <code>read_text()</code></label><label class="quiz-option"><input type="radio" name="m14q7" value="c" /> <code>load_str()</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">8. ¿Qué clase del módulo <code>csv</code> devuelve cada fila como un diccionario usando la cabecera?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q8" value="a" /> <code>csv.reader</code></label><label class="quiz-option"><input type="radio" name="m14q8" value="b" /> <code>csv.writer</code></label><label class="quiz-option"><input type="radio" name="m14q8" value="c" /> <code>csv.DictReader</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">9. ¿Qué parámetro de <code>json.dumps()</code> mantiene tildes y ñ sin escaparlas como <code>\\u00f1</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q9" value="a" /> <code>ensure_ascii=False</code></label><label class="quiz-option"><input type="radio" name="m14q9" value="b" /> <code>indent=2</code></label><label class="quiz-option"><input type="radio" name="m14q9" value="c" /> <code>utf8=True</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué clase de <code>datetime</code> representa una duración o diferencia entre dos fechas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m14q10" value="a" /> <code>strptime</code></label><label class="quiz-option"><input type="radio" name="m14q10" value="b" /> <code>timedelta</code></label><label class="quiz-option"><input type="radio" name="m14q10" value="c" /> <code>strftime</code></label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
