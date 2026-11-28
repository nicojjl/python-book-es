/**
 * Módulo 14 (Extra / Intermedio): Errores, Recursos y Datos Estructurados.
 */
window.MOD14_DATA = [
  {
    id: "m14-leccion-1",
    title: "Lección 1. Excepciones avanzadas",
    isSub: true,
    html: `
      <h1>Módulo 14 (Extra) · Errores, Recursos y Datos Estructurados</h1>
      <h2>Lección 1: Excepciones avanzadas</h2>
      <ul>
        <li><strong><code>raise</code> y excepciones personalizadas:</strong> crea <code>class SaldoInsuficiente(Exception): pass</code> y lánzala con <code>raise</code> (o encadena con <code>raise ... from e</code>).</li>
        <li><strong><code>finally</code>:</strong> se ejecuta siempre (haya o no error) para liberar recursos.</li>
        <li><strong>Buenas prácticas:</strong> evita <code>except:</code> desnudo; captura excepciones específicas; conoce <strong>EAFP</strong> (<em>es más fácil pedir perdón que permiso</em>, usar <code>try-except</code>) frente a <strong>LBYL</strong> (<em>mira antes de saltar</em>, usar <code>if</code>).</li>
        <li><strong><code>assert</code>:</strong> útil en depuración/pruebas, pero <strong>no</strong> para validar entradas de usuario (puede desactivarse con <code>python -O</code>).</li>
      </ul>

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
      <h2>Lección 2: Administradores de contexto (<code>with</code>)</h2>
      <p>
        Detrás de <code>with obj as x:</code> Python ejecuta <code>__enter__()</code> al entrar y garantiza llamar a <code>__exit__()</code> al salir, incluso si ocurre una excepción.
        Puedes crearlos con una clase o de forma concisa usando <code>@contextlib.contextmanager</code> + <code>yield</code> (y suprimir errores esperados con <code>contextlib.suppress</code>).
      </p>

      <div class="exercise-mount" data-exercise-id="ej-e14-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-4"></div>
    `
  },
  {
    id: "m14-leccion-3",
    title: "Lección 3. Registro con logging",
    isSub: true,
    html: `
      <h2>Lección 3: Registro profesional con <code>logging</code></h2>
      <p>
        En programas reales, <code>logging</code> reemplaza a <code>print()</code> porque permite filtrar por severidad, añadir fecha/hora y escribir a consola o archivos.
        Usa <code>logging.basicConfig(level=...)</code>, <code>logging.getLogger(__name__)</code> y <code>logger.exception(...)</code> dentro de un <code>except</code> para registrar el <em>traceback</em> completo.
      </p>

      <table>
        <thead><tr><th>Nivel</th><th>Cuándo usarlo</th></tr></thead>
        <tbody>
          <tr><td><code>DEBUG</code></td><td>Detalle fino para diagnosticar problemas.</td></tr>
          <tr><td><code>INFO</code></td><td>Confirmación de que el flujo normal avanza.</td></tr>
          <tr><td><code>WARNING</code></td><td>Algo inesperado ocurrió, pero el programa sigue.</td></tr>
          <tr><td><code>ERROR</code></td><td>Fallo en una operación concreta.</td></tr>
          <tr><td><code>CRITICAL</code></td><td>Fallo grave que impide continuar.</td></tr>
        </tbody>
      </table>

      <div class="exercise-mount" data-exercise-id="ej-e14-5"></div>
    `
  },
  {
    id: "m14-leccion-4",
    title: "Lección 4. Archivos y formatos modernos",
    isSub: true,
    html: `
      <h2>Lección 4: <code>pathlib</code>, <code>csv</code>, <code>json</code> y <code>datetime</code></h2>
      <ul>
        <li><strong><code>pathlib.Path</code>:</strong> rutas orientadas a objetos (<code>Path("datos.txt").read_text()</code>, <code>write_text()</code>, <code>exists()</code>, <code>iterdir()</code>, <code>glob("*.txt")</code>).</li>
        <li><strong><code>csv</code>:</strong> lectura y escritura tabular con <code>csv.reader</code>, <code>csv.writer</code>, <code>DictReader</code> y <code>DictWriter</code>.</li>
        <li><strong><code>json</code> a fondo:</strong> <code>indent=2</code>, <code>ensure_ascii=False</code> y serialización de objetos propios mediante <code>default=</code>.</li>
        <li><strong><code>datetime</code>:</strong> <code>date</code>, <code>datetime</code>, <code>strftime</code> (formatear), <code>strptime</code> (interpretar) y <code>timedelta</code> (aritmética de fechas).</li>
      </ul>

      <div class="exercise-mount" data-exercise-id="ej-e14-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e14-7"></div>

      <h3>Proyecto del Módulo 14: Mini banco con POO completo</h3>
      <div class="code-playground" data-vfs="true">
        <textarea class="code-editor" data-file="mini_banco_completo.py" spellcheck="false">import json
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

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
      <h2>Resumen del Módulo 14: Errores, Recursos y Datos Estructurados</h2>
      <h3>Insignias del Módulo 14</h3>
      <div id="m14-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m14-b1"><div class="mod-badge-title">🚨 Lanzador de excepciones</div><div class="mod-badge-desc">Lección 1 o E14.1 y E14.2.</div></div>
        <div class="mod-badge" data-badge-id="m14-b2"><div class="mod-badge-title">🧹 Gestor de contextos</div><div class="mod-badge-desc">Lección 2 o E14.3 y E14.4.</div></div>
        <div class="mod-badge" data-badge-id="m14-b3"><div class="mod-badge-title">📜 Bitácora</div><div class="mod-badge-desc">Lección 3 o E14.5.</div></div>
        <div class="mod-badge" data-badge-id="m14-b4"><div class="mod-badge-title">🗄️ Archivista</div><div class="mod-badge-desc">Lección 4 o E14.6 y E14.7.</div></div>
      </div>

      <h3>Hoja de trucos</h3>
      <div class="demo-controls">
        <button type="button" id="m14-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m14-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h3>Quiz final del Módulo 14 (10 preguntas)</h3>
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
