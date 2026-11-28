/**
 * Módulo 14 (Extra / Intermedio): Errores, Recursos y Datos Estructurados.
 */
window.MOD14_DATA = [
  {
    id: "m14-leccion-1",
    title: "Lección 1. Excepciones avanzadas",
    isSub: true,
    html: `
      <h1>Módulo 14 (Extra) · Lección 1: Excepciones avanzadas</h1>
      <p>
        En el Módulo 9 aprendiste a capturar excepciones con <code>try/except</code>. En aplicaciones reales, además necesitarás <strong>lanzar</strong> tus propios errores de negocio cuando algo viola una regla (<code>raise</code>), definir jerarquías de excepciones personalizadas y garantizar la limpieza de recursos con <code>finally</code>.
      </p>

      <h2>1.1 <code>raise</code>, excepciones personalizadas y <code>finally</code></h2>
      <p>
        Para crear una excepción propia basta con heredar de <code>Exception</code>: <code>class SaldoInsuficiente(Exception): pass</code>.
        Al incluir <code>finally:</code> al final de un <code>try / except / else</code>, garantizas que ese bloque se ejecutará <strong>siempre</strong>, haya ocurrido o no un error (y también si se ejecuta un <code>return</code> dentro del <code>try</code>).
        Si necesitas traducir una excepción técnica a una propia sin perder la causa original, usa <code>raise NuevoError(...) from e</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="raise_finally.py" spellcheck="false">class SaldoInsuficiente(Exception):
    pass

def retirar(saldo, monto):
    try:
        if monto > saldo:
            raise SaldoInsuficiente("Faltan $" + str(monto - saldo))
        return saldo - monto
    finally:
        print("[finally] Operación bancaria cerrada.")

try:
    print("Nuevo saldo:", retirar(100, 150))
except SaldoInsuficiente as e:
    print("Error de negocio:", e)</textarea>
      </div>

      <h2>1.2 Buenas prácticas: EAFP vs. LBYL y cuándo no usar <code>assert</code></h2>
      <div class="callout">
        <div class="callout-title">Trampa común: nunca uses <code>except:</code> desnudo ni <code>assert</code> para validar entradas</div>
        <p>Un <code>except:</code> sin tipo atrapa incluso <code>KeyboardInterrupt</code> y oculta errores graves. Tampoco uses <code>assert</code> para validar datos de usuarios porque <code>python -O</code> desactiva las aserciones.</p>
      </div>
      <p>
        En Python se prefiere el estilo <strong>EAFP</strong> (<em>Easier to Ask for Forgiveness than Permission</em>: intentar la operación y capturar la excepción) frente a <strong>LBYL</strong> (<em>Look Before You Leap</em>: llenar el código de <code>if</code> previos).
        Nunca uses <code>except:</code> desnudo (atrapa hasta <code>KeyboardInterrupt</code>); captura siempre clases concretas o <code>except Exception as e:</code>.
        Tampoco uses <code>assert</code> para validar entradas de usuario, ya que Python desactiva los <code>assert</code> si se ejecuta con <code>python -O</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="eafp_vs_lbyl.py" spellcheck="false">config = {"puerto": "8080"}

# Estilo EAFP (pythónico)
try:
    puerto = int(config["puerto"])
except (KeyError, ValueError) as e:
    print("Configuración inválida:", e)
    puerto = 80
else:
    print("Puerto listo:", puerto)</textarea>
      </div>

      <h3>Flujo animado: <code>try / except / else / finally</code></h3>
      <div id="m14-finally-flow" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e14-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-2"></div>
    `
  },
  {
    id: "m14-leccion-2",
    title: "Lección 2. Administradores de contexto",
    isSub: true,
    html: `
      <h1>Módulo 14 (Extra) · Lección 2: Administradores de contexto (<code>with</code>)</h1>
      <p>
        La sentencia <code>with</code> es una de las piezas más elegantes de Python para gestionar recursos temporales (archivos, conexiones de red, bloqueos o cronómetros).
        Garantiza que la fase de limpieza se ejecute automáticamente al salir del bloque, incluso si dentro ocurre una excepción o un <code>return</code> anticipado.
      </p>

      <h2>2.1 Cómo funciona <code>with</code> por dentro: <code>__enter__</code> y <code>__exit__</code></h2>
      <p>
        Todo objeto que implemente los métodos <code>__enter__(self)</code> (prepara el recurso y devuelve el valor asignado a <code>as ...</code>) y <code>__exit__(self, exc_type, exc_val, exc_tb)</code> (limpia al salir) es un <strong>administrador de contexto</strong>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="context_clase.py" spellcheck="false">class SeccionLog:
    def __init__(self, nombre):
        self.nombre = nombre

    def __enter__(self):
        print(f"--> Entrando en {self.nombre}")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print(f"<-- Saliendo de {self.nombre} (error={exc_type is not None})")
        return False  # No oculta excepciones reales

with SeccionLog("Carga de datos"):
    print("Procesando registros...")</textarea>
      </div>

      <h2>2.2 <code>@contextlib.contextmanager</code> y <code>contextlib.suppress</code></h2>
      <p>
        Escribir una clase entera puede ser verboso para casos simples. Con el decorador <code>@contextlib.contextmanager</code> y un <code>yield</code> dentro de <code>try / finally</code> creas un administrador de contexto en 6 líneas.
        Además, <code>contextlib.suppress(FileNotFoundError)</code> reemplaza limpiamente el patrón <code>try: ... except FileNotFoundError: pass</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="contextlib_demo.py" spellcheck="false">from contextlib import contextmanager, suppress

@contextmanager
def etiqueta(nombre):
    print(f"<{nombre}>")
    try:
        yield
    finally:
        print(f"</{nombre}>")

with etiqueta("mensaje"):
    print("Hola desde contextmanager")

with suppress(ZeroDivisionError):
    x = 1 / 0
print("El programa continuó sin romperse.")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e14-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-4"></div>
    `
  },
  {
    id: "m14-leccion-3",
    title: "Lección 3. Registro con logging",
    isSub: true,
    html: `
      <h1>Módulo 14 (Extra) · Lección 3: Registro profesional con <code>logging</code></h1>
      <p>
        Usar <code>print()</code> para depurar funciona en scripts de 20 líneas, pero en programas reales se vuelve inmanejable: no puedes desactivar mensajes de prueba sin borrarlos, no muestran fecha ni severidad y se mezclan con la salida normal del usuario (<code>stdout</code>).
        El módulo estándar <code>logging</code> escribe por defecto en el flujo de errores (<code>stderr</code>), permite formatear cada mensaje y filtra automáticamente según el nivel de severidad configurado.
      </p>

      <h2>3.1 Niveles de severidad y cuándo usar cada uno</h2>
      <table>
        <thead><tr><th>Nivel</th><th>Cuándo usarlo</th></tr></thead>
        <tbody>
          <tr><td><code>DEBUG</code></td><td>Detalle fino para diagnosticar problemas en desarrollo.</td></tr>
          <tr><td><code>INFO</code></td><td>Confirmación de que el flujo normal avanza como se espera.</td></tr>
          <tr><td><code>WARNING</code></td><td>Algo inesperado ocurrió, pero el programa puede continuar.</td></tr>
          <tr><td><code>ERROR</code></td><td>Fallo en una operación concreta que impidió completarla.</td></tr>
          <tr><td><code>CRITICAL</code></td><td>Fallo grave que impide que la aplicación siga funcionando.</td></tr>
        </tbody>
      </table>

      <div class="code-playground">
        <textarea class="code-editor" data-file="logging_basico.py" spellcheck="false">import logging

logging.basicConfig(
    level=logging.DEBUG,
    format="%(levelname)s | %(message)s",
    force=True
)

logging.debug("Variable x = 42")
logging.info("Conexión establecida")
logging.warning("Caché casi llena")
logging.error("No se pudo guardar el registro")</textarea>
      </div>

      <h2>3.2 <code>getLogger(__name__)</code> y <code>logger.exception()</code></h2>
      <p>
        En proyectos con varios módulos conviene crear un logger por archivo con <code>logger = logging.getLogger(__name__)</code>.
        Y dentro de un bloque <code>except</code>, llamar a <code>logger.exception("Mensaje")</code> registra el mensaje con nivel <code>ERROR</code> junto con el <em>traceback</em> completo automáticamente.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="logging_exception.py" spellcheck="false">import logging

logging.basicConfig(level=logging.INFO, format="%(name)s - %(levelname)s - %(message)s", force=True)
logger = logging.getLogger("pagos")

try:
    10 / 0
except ZeroDivisionError:
    logger.exception("Fallo al dividir el monto")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e14-5"></div>
    `
  },
  {
    id: "m14-leccion-4",
    title: "Lección 4. Archivos y formatos modernos",
    isSub: true,
    html: `
      <h1>Módulo 14 (Extra) · Lección 4: <code>pathlib</code>, <code>csv</code>, <code>json</code> y <code>datetime</code></h1>
      <p>
        En Python moderno trabajamos con rutas como objetos usando <code>pathlib.Path</code> (en lugar de concatenar cadenas con <code>os.path</code>), leemos tablas con <code>csv</code>, serializamos datos complejos con <code>json</code> y operamos fechas sin errores manuales mediante <code>datetime</code>.
      </p>

      <h2>4.1 <code>pathlib.Path</code> y módulo <code>csv</code></h2>
      <p>
        Un objeto <code>Path</code> permite unir rutas con el operador <code>/</code> (<code>Path("datos") / "archivo.csv"</code>), leer y escribir texto en una línea (<code>read_text()</code>, <code>write_text()</code>), comprobar existencia (<code>exists()</code>) y listar archivos (<code>iterdir()</code>, <code>glob("*.txt")</code>).
        Para datos tabulares usa <code>csv.reader</code> / <code>csv.writer</code> o <code>csv.DictReader</code> / <code>csv.DictWriter</code> (que acceden a cada columna por su nombre de cabecera).
      </p>

      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="pathlib_csv.py" spellcheck="false">import csv
from pathlib import Path

ruta = Path("ventas.csv")
with ruta.open("w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["producto", "total"])
    writer.writeheader()
    writer.writerow({"producto": "Libro Python", "total": 35})

with ruta.open(encoding="utf-8") as f:
    for fila in csv.DictReader(f):
        print(fila["producto"], "->", fila["total"])</textarea>
      </div>

      <h2>4.2 <code>json</code> avanzado y fechas con <code>datetime</code></h2>
      <p>
        En <code>json.dumps(datos, indent=2, ensure_ascii=False)</code> mejoras la legibilidad y conservas tildes/ñ. Si quieres serializar objetos propios (como una fecha), pasa una función en <code>default=</code>.
        Con <code>datetime</code> puedes formatear fechas con <code>strftime("%d/%m/%Y")</code>, interpretar cadenas con <code>strptime()</code> y sumar o restar días con <code>timedelta</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="json_datetime.py" spellcheck="false">import json
from datetime import date, datetime, timedelta

hoy = date(2026, 11, 28)
entrega = hoy + timedelta(days=14)
print("Entrega:", entrega.strftime("%d/%m/%Y"))

fecha_parseada = datetime.strptime("2026-12-31", "%Y-%m-%d").date()
print("Días hasta fin de año:", (fecha_parseada - hoy).days)

payload = {"evento": "Lanzamiento", "fecha": hoy}
print(json.dumps(payload, indent=2, ensure_ascii=False, default=str))</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e14-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-7"></div>

      <h2>Proyecto del Módulo 14: Mini banco con POO completo</h2>
      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="mini_banco_completo.py" spellcheck="false">import json
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)

class SaldoInsuficiente(Exception):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        self.saldo += monto
        logging.info(f"Depósito de {monto} en cuenta de {self.titular}")

    def retirar(self, monto):
        if monto > self.saldo:
            raise SaldoInsuficiente(f"Saldo actual ({self.saldo}) menor a {monto}")
        self.saldo -= monto
        logging.info(f"Retiro de {monto} en cuenta de {self.titular}")

    def guardar_json(self, ruta="banco_cuenta.json"):
        Path(ruta).write_text(
            json.dumps({"titular": self.titular, "saldo": self.saldo}, indent=2, ensure_ascii=False),
            encoding="utf-8"
        )

cuenta = CuentaBancaria("Ada", 1000)
cuenta.depositar(250)
try:
    cuenta.retirar(2000)
except SaldoInsuficiente as err:
    logging.warning(f"Operación rechazada: {err}")
cuenta.guardar_json()
print("Estado final:", Path("banco_cuenta.json").read_text(encoding="utf-8"))</textarea>
      </div>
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
