window.MOD_AUTO_DATA = [
  {
    id: "mauto-leccion-1",
    title: "Lección 1. Del script al programa reutilizable",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Del script al programa reutilizable</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m7-leccion-1">Funciones (M7)</a>, <a href="#m9-leccion-1">Archivos (M9)</a> y <a href="#m14-leccion-1">Errores y pathlib (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Estructurar scripts con <code>def main(argv=None)</code> e <code>if __name__ == '__main__':</code> para que sean importables sin efectos secundarios.</li>
      <li>Comunicar éxito o error al sistema mediante códigos de salida (<code>0</code> vs distinto de <code>0</code>).</li>
      <li>Leer variables de configuración con <code>os.environ</code> sin exponer credenciales en el código.</li>
    </ul>
  </div>
</section>
<p>Imagina que escribiste un pequeño script para limpiar las ventas de una feria en Quito y guardarlo como CSV. Al principio lo corres tú a mano, pero la semana siguiente otra persona del equipo quiere importar una de tus funciones desde otro archivo —y de pronto tu script empieza a borrar y escribir archivos apenas lo importan—. Convertir un borrador rápido en una herramienta de automatización confiable empieza separando la lógica reutilizable del punto de entrada de la línea de comandos.</p>
<h2>1. Modelo mental: receta, ingredientes y señal de término</h2>
<p>Piensa en un script profesional como una <strong>receta que otra persona (o un programador de tareas nocturno) ejecutará sin que tú estés presente</strong>: los argumentos de entrada (<code>argv</code>) son los datos que le entregas al llegar; la función <code>main(argv=None)</code> orquesta el trabajo y devuelve un <strong>código de salida entero</strong> (<code>0</code> significa «todo salió bien»; cualquier entero distinto de <code>0</code>, como <code>1</code> o <code>2</code>, le avisa al sistema operativo o a otro script que algo falló).</p>
<p>Proteger la ejecución automática con <code>if __name__ == "__main__":</code> evita que importar tu archivo como módulo dispare acciones indeseadas. Cuando Python ejecuta el archivo directamente, la variable especial <code>__name__</code> vale <code>"__main__"</code>; cuando otro módulo lo importa con <code>import mi_script</code>, <code>__name__</code> toma el nombre del módulo y ese bloque no se ejecuta.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si un script define <code>def saludar(nombre):</code> y pone el llamado principal dentro de <code>if __name__ == '__main__':</code>, ¿qué devuelve <code>main([])</code> cuando retorna <code>0</code>?</p>
</details>
<div class="code-playground" data-filename="script_reutilizable_main.py">
  <textarea class="code-editor" spellcheck="false">import sys

def procesar(nombre):
    return f"Reporte generado para {nombre.strip()}"

def main(argv=None):
    args = sys.argv[1:] if argv is None else argv
    if not args:
        print("Falta el nombre de la feria", file=sys.stderr)
        return 1
    print(procesar(args[0]))
    return 0

if __name__ == "__main__":
    print("__name__ =", __name__)
    codigo = main(["Feria Valdivia"])
    print("Codigo de salida:", codigo)</textarea>
</div>
<div class="callout callout-tip">
  <strong>Regla de diseño para pruebas:</strong> hacer que <code>main(argv=None)</code> devuelva un entero (<code>0</code> o <code>1</code>) en lugar de llamar a <code>sys.exit()</code> en cada línea hace mucho más fácil probar tu script desde Python y desde pruebas unitarias sin matar el proceso.
</div>
<p>Fíjate en la firma <code>def main(argv=None):</code> del ejemplo anterior: si alguien llama a <code>main(["Feria Valdivia"])</code> desde una prueba automatizada o desde otro script, el programa usa exactamente esa lista sin tocar <code>sys.argv</code> global. Si en cambio alguien ejecuta el archivo desde la terminal, <code>argv</code> vale <code>None</code> y la expresión <code>sys.argv[1:] if argv is None else argv</code> toma los argumentos reales que escribió el usuario después del nombre del script. Ese pequeño patrón convierte un archivo rígido en una pieza modular que puedes probar en milisegundos, reutilizar en paquetes más grandes y encadenar con otras herramientas sin duplicar lógica ni depender de entradas por teclado con <code>input()</code>.</p>
<h2>2. Códigos de salida y configuración con <code>os.environ</code></h2>
<p>En automatización, imprimir un texto bonito no basta: si tu script falla al procesar un archivo ausente y termina con código <code>0</code>, cualquier flujo encadenado pensará que todo estuvo correcto y seguirá adelante con datos incompletos. Al devolver o lanzar <code>sys.exit(1)</code> (o <code>raise SystemExit(1)</code>), señalizas explícitamente el fallo. Por otro lado, para parámetros de entorno como el modo de ejecución o la carpeta de salida, <code>os.environ.get("FERIA_MODO", "produccion")</code> lee variables de entorno con un valor por defecto seguro.</p>
<p>Cuando necesites probar cómo responde el intérprete ante un código de salida distinto de cero sin detener el resto de un programa de pruebas, puedes capturar <code>SystemExit</code> y leer su atributo <code>err.code</code>.</p>
<div class="code-playground" data-filename="codigos_salida_environ.py">
  <textarea class="code-editor" spellcheck="false">import os
import sys

def verificar_modo(env):
    modo = env.get("MODO_FERIA", "seguro")
    if modo not in ("seguro", "produccion"):
        print(f"Modo invalido: {modo}", file=sys.stderr)
        sys.exit(2)
    return modo

print("Modo por defecto:", verificar_modo(os.environ))
try:
    verificar_modo({"MODO_FERIA": "desconocido"})
except SystemExit as err:
    print("SystemExit capturado con codigo:", err.code)</textarea>
</div>
<p>Además de <code>MODO_FERIA</code>, en proyectos reales usarás variables de entorno para rutas de carpetas, niveles de registro o claves de servicios externos que jamás deben quedar escritas dentro del código fuente ni subirse a un repositorio Git. Cuando un compañero clona tu script en su computador, le basta definir la variable en su terminal antes de ejecutarlo, mientras tu código conserva un valor por defecto inofensivo para desarrollo local. Si una variable obligatoria falta en producción, la regla de oro es fallar de inmediato al iniciar <code>main()</code> imprimiendo un mensaje claro en <code>sys.stderr</code> y devolviendo un código de salida distinto de cero.</p>
<h2>3. Trampas clásicas al escribir scripts de consola</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Acceder a <code>sys.argv[1]</code> sin comprobar su longitud:</strong> si el usuario ejecuta tu script sin pasar argumentos y lees directo <code>sys.argv[1]</code>, Python 3.12 falla con <code>IndexError: list index out of range</code> en vez de mostrar un mensaje útil de ayuda y salir con código <code>1</code> o <code>2</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Imprimir el error con <code>print(...)</code> y salir con código <code>0</code>:</strong> si tu función escribe <code>"Error: archivo no encontrado"</code> y termina normalmente, el sistema operativo recibe código <code>0</code> (éxito) y nunca detiene una cadena de automatización. Usa <code>file=sys.stderr</code> y código distinto de cero.
</div>
<div class="code-playground" data-filename="trampa_sys_argv_indexerror.py" data-args='["--feria", "Santiago"]'>
  <textarea class="code-editor" spellcheck="false">import sys

def leer_primer_arg(argv):
    return argv[1]

try:
    print(leer_primer_arg(["script.py"]))
except IndexError as err:
    print("Error real sin validar len(argv):", type(err).__name__, "->", err)

print("Con script seguro usando data-args:", sys.argv)</textarea>
</div>
<div class="callout callout-info">
  <strong>En tu computador (Python 3.12.3, Linux/macOS/Windows):</strong> guarda el script como <code>reporte.py</code> y ejecuta <code>python3 reporte.py "Feria Valdivia"</code>; en consola verás <code>Reporte generado para Feria Valdivia</code> y al consultar <code>echo $?</code> (Linux/macOS) o <code>LASTEXITCODE</code> (PowerShell) obtendrás <code>0</code> (o <code>1</code> si faltó el argumento). En el navegador, los playgrounds inyectan <code>sys.argv</code> mediante <code>data-args</code> y no ejecutan una terminal real del sistema.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> Partiendo de <code>RepositorioSQLite</code> y <code>RepositorioMemoria</code> de Mini Banco v7, nuestra futura CLI de Mini Banco v8 usará exactamente la firma <code>main(argv=None, repo=None)</code> devolviendo <code>0</code> en operaciones exitosas y <code>1</code> ante errores de negocio.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Para qué sirve envolver la ejecución principal de un script dentro de <code>if __name__ == '__main__':</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Separa la librería reutilizable del punto de entrada."><input type="radio" name="mautol1q1" value="a" /> Para que puedas importar funciones del archivo desde otro módulo o prueba sin disparar la ejecución CLI.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no cambia la compilación del bytecode."><input type="radio" name="mautol1q1" value="b" /> Para que Python compile el archivo en C.</label>
  <label class="quiz-option" data-feedback="Incorrecto: controla únicamente cuándo se ejecuta el bloque principal."><input type="radio" name="mautol1q1" value="c" /> Para acelerar los bucles <code>for</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: si un script falla al validar sus argumentos, ¿qué combinación sigue las buenas prácticas de M14 y automatización?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Separa mensajes de error de la salida útil y avisa al sistema que falló."><input type="radio" name="mautol1q2" value="a" /> Escribir el mensaje en <code>sys.stderr</code> y terminar con código de salida distinto de <code>0</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: silenciar errores oculta fallos críticos."><input type="radio" name="mautol1q2" value="b" /> Capturar el error con <code>except: pass</code> y devolver <code>0</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: devuelve falso éxito al sistema."><input type="radio" name="mautol1q2" value="c" /> Usar <code>print</code> normal y retornar <code>0</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué pasa si ejecutas <code>sys.argv[1]</code> cuando el usuario no pasó ningún argumento?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Siempre verifica len(sys.argv) o usa argparse."><input type="radio" name="mautol1q3" value="a" /> Python lanza <code>IndexError: list index out of range</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: indexar fuera de rango siempre lanza IndexError."><input type="radio" name="mautol1q3" value="b" /> Devuelve <code>None</code> silenciosamente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sys.argv no interactúa con el teclado."><input type="radio" name="mautol1q3" value="c" /> Pide el dato por <code>input()</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Un script reutilizable separa funciones puras de <code>main(argv=None)</code>. (2) <code>if __name__ == "__main__":</code> evita ejecuciones accidentales al importar. (3) Código de salida <code>0</code> indica éxito; distinto de <code>0</code> indica error. (4) Comprueba siempre <code>sys.argv</code> antes de indexar o delega en <code>argparse</code>. (5) Usa <code>os.environ.get(...)</code> para configuración externa.<br>
  <strong>Qué sigue:</strong> en la Lección 2 reemplazarás el manejo manual de <code>sys.argv</code> por interfaces profesionales con <code>argparse</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-1-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-1-2"></div>
`
  },
  {
    id: "mauto-leccion-2",
    title: "Lección 2. sys.argv y argparse",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. sys.argv y argparse</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mauto-leccion-1">Scripts reutilizables (AUTO-L1)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Definir argumentos posicionales, opciones (<code>--limite</code>), banderas booleanas (<code>--dry-run</code>) y <code>choices</code> con <code>argparse</code>.</li>
      <li>Configurar <code>prog='...'</code> y pasar listas explícitas a <code>parse_args(argv)</code> para pruebas deterministas.</li>
      <li>Diagnosticar errores reales de <code>argparse</code> (<code>SystemExit: 2</code>, argumentos faltantes y tipos inválidos).</li>
    </ul>
  </div>
</section>
<p>Leer <code>sys.argv</code> a mano sirve para un argumento suelto, pero en cuanto tu script necesita un archivo de entrada, un límite numérico opcional, una bandera <code>--dry-run</code> y un menú <code>--help</code> legible, los <code>if</code> manuales se vuelven un caos frágil. La biblioteca estándar incluye <code>argparse</code>, que valida tipos, genera ayuda automática, restringe valores permitidos y entrega mensajes de error claros por <code>stderr</code> sin instalar nada.</p>
<h2>1. Posicionales, opciones, banderas, <code>choices</code> y <code>prog</code></h2>
<p>Con <code>argparse.ArgumentParser(prog="feria.py", description="...")</code> defines qué espera tu script: un <strong>argumento posicional</strong> (sin guiones, obligatorio por defecto), una <strong>opción con valor</strong> (<code>--limite</code> con <code>type=int, default=10</code>), una <strong>bandera booleana</strong> (<code>--dry-run</code> con <code>action="store_true"</code>) y una lista cerrada de opciones válidas (<code>choices=["csv", "json"]</code>). Fijar <code>prog="..."</code> garantiza que la línea <code>usage: ...</code> sea idéntica sin importar desde qué ruta o nombre temporal se ejecute el archivo.</p>
<p>Observa cómo cada tipo de argumento cumple un rol distinto en la interfaz de usuario de tu programa. Los <strong>argumentos posicionales</strong> (como <code>entrada</code>) representan el recurso principal sobre el cual actúa el script y su orden importa al escribir el comando. Las <strong>opciones con nombre</strong> (como <code>--limite 5</code> o <code>--formato json</code>) comienzan con doble guion, pueden escribirse en cualquier orden y admiten valores por defecto con <code>default=...</code> para que el usuario no tenga que repetir configuraciones frecuentes. Por último, las <strong>banderas booleanas</strong> (<code>action="store_true"</code>) no reciben ningún valor a continuación: su sola presencia en la línea de comandos cambia el atributo de <code>False</code> a <code>True</code>.</p>
<p>Otra ventaja enorme de <code>argparse</code> frente a leer <code>sys.argv</code> manualmente es la validación automática de tipos y la ayuda integrada. Si declaras <code>type=int</code>, <code>argparse</code> convierte la cadena recibida en un entero antes de entregarte el objeto <code>Namespace</code>; si el usuario escribe texto no numérico, el parser detiene la ejecución antes de que tu lógica falle a mitad de camino. Y si alguien pasa <code>--help</code> o <code>-h</code>, <code>argparse</code> imprime la descripción, cada argumento con su texto <code>help=...</code> y termina limpiamente con código <code>0</code>.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si defines <code>parser.add_argument('--formato', choices=['csv', 'json'], default='csv')</code> y llamas a <code>parser.parse_args(['datos.txt', '--dry-run'])</code>, ¿qué valores tendrán <code>args.formato</code> y <code>args.dry_run</code>?</p>
</details>
<div class="code-playground" data-filename="argparse_basico_prog.py">
  <textarea class="code-editor" spellcheck="false">import argparse

def construir_parser():
    p = argparse.ArgumentParser(prog="feria.py", description="Procesa ventas de la feria")
    p.add_argument("entrada", help="Archivo de entrada")
    p.add_argument("--limite", type=int, default=10, help="Maximo de filas")
    p.add_argument("--formato", choices=["csv", "json"], default="csv")
    p.add_argument("--dry-run", action="store_true", help="Simula sin escribir cambios")
    return p

parser = construir_parser()
ns = parser.parse_args(["ventas.txt", "--limite", "5", "--dry-run"])
print("entrada:", ns.entrada, "| limite:", ns.limite, "| formato:", ns.formato, "| dry_run:", ns.dry_run)</textarea>
</div>
<div class="callout callout-tip">
  <strong>Siempre acepta <code>argv=None</code> en <code>main(argv=None)</code>:</strong> pasar <code>parser.parse_args(argv)</code> permite que el usuario real use <code>sys.argv[1:]</code> cuando <code>argv is None</code>, y que tus pruebas pasen listas explícitas como <code>["--limite", "3"]</code> de forma determinista.
</div>
<h2>2. Trampas reales de <code>argparse</code> en Python 3.12</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Argumento requerido ausente o tipo inválido lanzan <code>SystemExit(2)</code>:</strong> en Python 3.12, omitir una opción marcada con <code>required=True</code> imprime en <code>stderr</code> <code>feria.py: error: the following arguments are required: --n</code> y lanza <code>SystemExit: 2</code>; pasar texto a un entero imprime <code>feria.py: error: argument --n: invalid int value: 'abc'</code> y también lanza <code>SystemExit: 2</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Llamar a <code>parse_args()</code> sin argumentos cuando el ejercicio inyecta una lista:</strong> si escribes <code>parser.parse_args()</code> ignorando el parámetro <code>argv</code> de tu función <code>main(argv)</code>, tus pruebas unitarias leerán <code>sys.argv</code> del sistema en vez de la lista de prueba.
</div>
<div class="code-playground" data-filename="argparse_errores_reales.py">
  <textarea class="code-editor" spellcheck="false">import argparse

parser = argparse.ArgumentParser(prog="feria.py")
parser.add_argument("--n", type=int, required=True)

for caso in ([], ["--n", "abc"], ["--n", "7"]):
    try:
        print("Caso", caso, "->", parser.parse_args(caso))
    except SystemExit as err:
        print("Caso", caso, "-> SystemExit:", err.code)</textarea>
</div>
<p>Cuando escribes pruebas unitarias o funciones de automatización en Python, es muy común querer verificar qué ocurre cuando el usuario comete un error de sintaxis al invocar la CLI. Por defecto, <code>argparse</code> llama internamente a <code>sys.exit(2)</code> al detectar un argumento faltante o inválido. Si envuelves <code>args = parser.parse_args(argv)</code> dentro de un bloque <code>try ... except SystemExit as err:</code> en tu función <code>main</code>, puedes capturar ese código de salida y devolverlo como entero sin abortar el proceso completo de pruebas.</p>
<h2>3. Subcomandos con <code>add_subparsers</code></h2>
<p>Herramientas reales como <code>git</code> o <code>pip</code> agrupan múltiples acciones bajo un mismo comando usando <code>subparsers = parser.add_subparsers(dest="comando", required=True)</code>. Cada subcomando (<code>saldo</code>, <code>depositar</code>, <code>exportar</code>) tiene sus propios argumentos y su propia ayuda <code>--help</code> independiente, manteniendo limpio el código de despacho.</p>
<p>Imagina que administras una cooperativa de ahorro en Valparaíso y necesitas un único punto de entrada para registrar depósitos, consultar saldos y exportar reportes mensuales. En lugar de mantener tres scripts separados con código repetido, <code>add_subparsers(dest="comando", required=True)</code> crea un árbol de subcomandos donde el atributo <code>args.comando</code> te indica exactamente qué rama ejecutar. Puedes incluso asociar una función manejadora con <code>set_defaults(func=...)</code> o despachar con un condicional limpio según <code>args.comando</code>.</p>
<div class="code-playground" data-filename="argparse_subcomandos.py">
  <textarea class="code-editor" spellcheck="false">import argparse

parser = argparse.ArgumentParser(prog="cooperativa.py")
sub = parser.add_subparsers(dest="comando", required=True)

p_dep = sub.add_parser("depositar", help="Abonar a una cuenta")
p_dep.add_argument("--cuenta", required=True)
p_dep.add_argument("--monto", type=int, required=True)

p_sal = sub.add_parser("saldo", help="Consultar saldo")
p_sal.add_argument("--cuenta", required=True)

print(parser.parse_args(["depositar", "--cuenta", "CL-01", "--monto", "5000"]))
print(parser.parse_args(["saldo", "--cuenta", "CL-01"]))</textarea>
</div>
<p>Piensa también en la experiencia de quien usará tu script seis meses después: un buen texto en <code>description=...</code> y en cada argumento <code>help=...</code> convierte la bandera <code>--help</code> en un manual vivo que nunca queda desactualizado. Además, puedes definir valores por defecto sensatos con <code>default=...</code> para las opciones menos frecuentes y exigir únicamente los datos indispensables mediante <code>required=True</code> o argumentos posicionales. De ese modo, tu herramienta es rápida para el uso diario y segura frente a olvidos o errores de tipeo en la terminal. Cuando alguien consulta el menú de ayuda en otro equipo, encuentra ejemplos claros, rangos esperados y opciones válidas sin tener que abrir el código fuente del archivo ni adivinar nombres de parámetros, lo que ahorra tiempo y evita errores operativos frecuentes en equipo.</p>
<div class="callout callout-info">
  <strong>En tu computador (Python 3.12.3, Linux/macOS/Windows):</strong> ejecuta <code>python3 cooperativa.py --help</code> o <code>python3 cooperativa.py depositar --cuenta CL-01 --monto 5000</code> en tu terminal para ver la ayuda generada automáticamente. En los playgrounds del navegador pasamos listas explícitas a <code>parse_args([...])</code> o mediante <code>data-args</code>.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> Acabas de prototipar exactamente los subcomandos que usará <strong>Mini Banco v8</strong> (<code>depositar</code>, <code>retirar</code>, <code>saldo</code> y <code>exportar</code>) sobre una sola CLI limpia.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué código de salida produce <code>argparse</code> cuando el usuario pasa texto a un argumento con <code>type=int</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! argparse estandariza el código 2 para errores de sintaxis o uso en CLI."><input type="radio" name="mautol2q1" value="a" /> <code>SystemExit(2)</code> con mensaje de error en <code>stderr</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: rechaza el argumento inválido antes de ejecutar el cuerpo."><input type="radio" name="mautol2q1" value="b" /> <code>0</code> y asigna <code>None</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: imprime el error y lanza SystemExit(2)."><input type="radio" name="mautol2q1" value="c" /> <code>KeyError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M7: ¿por qué fijar <code>prog='mi_script.py'</code> y recibir <code>argv=None</code> en <code>parse_args(argv)</code> sigue las buenas prácticas de funciones de M7?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita depender del nombre temporal del archivo o del estado global."><input type="radio" name="mautol2q2" value="a" /> Hace que la función sea pura frente a sus argumentos y 100 % determinista en pruebas unitarias.</label>
  <label class="quiz-option" data-feedback="Incorrecto: organiza la función para que sea testable."><input type="radio" name="mautol2q2" value="b" /> Elimina la necesidad de <code>def</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo controla el nombre mostrado en usage:."><input type="radio" name="mautol2q2" value="c" /> Convierte todas las cadenas en enteros.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué parámetro de <code>add_argument</code> restringe un argumento a un conjunto cerrado de opciones?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Cualquier valor fuera de la lista falla automáticamente con error claro."><input type="radio" name="mautol2q3" value="a" /> <code>choices=['csv', 'json']</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso crea una bandera booleana sin valor adicional."><input type="radio" name="mautol2q3" value="b" /> <code>action='store_true'</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: default fija el valor cuando no se pasa la opción, pero no restringe otros valores."><input type="radio" name="mautol2q3" value="c" /> <code>default='csv'</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa <code>argparse</code> en lugar de parsear <code>sys.argv</code> a mano en scripts con opciones. (2) Combina posicionales, opciones (<code>--clave</code>), banderas (<code>store_true</code>) y <code>choices</code>. (3) Fija <code>prog="..."</code> para mensajes de uso reproducibles. (4) Los errores de argumentos lanzan <code>SystemExit(2)</code> hacia <code>stderr</code>. (5) Usa <code>add_subparsers(required=True)</code> para CLIs con múltiples subcomandos.<br>
  <strong>Qué sigue:</strong> en la Lección 3 automatizarás carpetas y archivos de forma segura con <code>pathlib</code>, <code>shutil</code> y <code>--dry-run</code>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-2-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-2-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-2-3"></div>
`
  },
  {
    id: "mauto-leccion-3",
    title: "Lección 3. Automatizar archivos: pathlib, shutil y --dry-run",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. Automatizar archivos: pathlib, shutil y --dry-run</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mauto-leccion-2">argparse (AUTO-L2)</a> y <a href="#m14-leccion-1">pathlib (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Recorrer directorios de forma determinista con <code>Path.iterdir()</code>, <code>glob()</code> y <code>os.walk()</code> ordenados con <code>sorted()</code>.</li>
      <li>Copiar, mover y renombrar archivos de manera segura con <code>shutil.copy2</code>, <code>shutil.move</code> y <code>Path.rename</code>.</li>
      <li>Implementar siempre un modo simulacro (<code>--dry-run</code>) antes de ejecutar cambios destructivos en disco o VFS.</li>
    </ul>
  </div>
</section>
<p>Tienes una carpeta con trescientas fotos y boletas mezcladas llamadas <code>IMG_01.jpg</code>, <code>boleta_luz.pdf</code> y <code>resumen.csv</code>. Un pequeño error al escribir un bucle que renombra o mueve archivos puede sobrescribir veinte documentos en medio segundo sin papelera de reciclaje. Por eso los scripts profesionales de archivos combinan la claridad orientada a objetos de <code>pathlib</code>, las operaciones seguras de <code>shutil</code> y una regla innegociable: probar primero con <strong><code>--dry-run</code></strong>.</p>
<h2>1. Recorrer carpetas de forma portable y determinista (<code>sorted()</code>)</h2>
<p>Evita concatenar rutas con <code>carpeta + "/" + archivo</code> o usar rutas absolutas fijas de tu computador como <code>C:\\Users\\...</code> o <code>/home/usuario/...</code>: usa rutas relativas sobre <code>pathlib.Path</code> con el operador <code>/</code> (<code>base / "imagenes" / nombre</code>). Además, el sistema de archivos no garantiza el orden en que <code>iterdir()</code> o <code>os.walk()</code> devuelven los nombres: envuelve siempre tus listados con <code>sorted(..., key=lambda p: p.name)</code> para que tus scripts produzcan exactamente la misma salida en cualquier sistema operativo.</p>
<p>Recuerda que dentro del navegador todas las operaciones de archivos ocurren dentro de una carpeta temporal aislada del <strong>VFS</strong> (nunca tocan el disco real de tu computador).</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si una carpeta tiene <code>a.jpg</code>, <code>b.csv</code> y <code>sub/c.jpg</code>, ¿cuáles archivos devuelve <code>sorted(p.name for p in base.glob('*.jpg'))</code> frente a <code>rglob('*.jpg')</code>?</p>
</details>
<div class="code-playground" data-filename="pathlib_recorrer_ordenado.py">
  <textarea class="code-editor" spellcheck="false">from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "sub").mkdir()
    for rel in ["b.csv", "a.jpg", "sub/c.jpg", "z.jpg"]:
        (base / rel).write_text("demo", encoding="utf-8")

    solo_raiz = sorted(p.name for p in base.glob("*.jpg"))
    recursivo = sorted(p.relative_to(base).as_posix() for p in base.rglob("*.jpg"))
    print("glob('*.jpg'): ", solo_raiz)
    print("rglob('*.jpg'):", recursivo)</textarea>
</div>
<div class="callout callout-tip">
  <strong>Usa <code>.as_posix()</code> al comparar o reportar rutas:</strong> convierte separadores a <code>/</code> incluso si alguien ejecuta tu script en Windows, manteniendo salidas idénticas en cualquier máquina.
</div>
<p>Además de <code>glob()</code> y <code>rglob()</code>, la biblioteca estándar ofrece <code>os.walk(base)</code> cuando necesitas recorrer árboles profundos controlando qué subcarpetas podar sobre la marcha (por ejemplo, saltarte una carpeta <code>respaldos</code> modificando la lista <code>dirs[:]</code>). En todos los casos, ordena tanto los nombres de directorios como los de archivos con <code>sorted()</code> antes de procesarlos. También recuerda comprobar siempre <code>item.is_file()</code> antes de leer o mover un elemento, porque <code>iterdir()</code> devuelve tanto archivos como subcarpetas; intentar abrir una carpeta como si fuera un archivo de texto lanzará <code>IsADirectoryError</code>.</p>
<h2>2. Copiar, mover y la regla obligatoria de <code>--dry-run</code></h2>
<p><code>shutil.copy2(origen, destino)</code> copia un archivo preservando sus metadatos (fechas de modificación), mientras <code>shutil.move(origen, destino)</code> lo mueve incluso entre distintos discos. Antes de ejecutar un cambio real, el patrón profesional añade una bandera <code>dry_run=True</code> (activada con <code>--dry-run</code>): cuando está activa, el script crea únicamente la lista de acciones planificadas e imprime qué haría <strong>sin crear carpetas ni mover ni un solo archivo</strong>.</p>
<p>Separar la fase de <strong>planificación</strong> (calcular el par origen-destino y verificar colisiones) de la fase de <strong>ejecución</strong> (crear directorios con <code>mkdir(parents=True, exist_ok=True)</code> y llamar a <code>shutil.move</code>) hace que tu código sea mucho más fácil de auditar. Cuando el usuario activa <code>--dry-run</code>, el script recorre exactamente la misma lógica de decisión y devuelve la lista de movimientos propuestos, pero omite las escrituras en el sistema de archivos. Así puedes revisar con calma que ninguna boleta ni fotografía vaya a parar a una carpeta equivocada antes de aplicar los cambios reales.</p>
<div class="code-playground" data-filename="organizar_con_dry_run.py">
  <textarea class="code-editor" spellcheck="false">from pathlib import Path
import shutil
import tempfile

def organizar_por_extension(base, dry_run=False):
    base = Path(base)
    acciones = []
    for archivo in sorted(base.iterdir(), key=lambda p: p.name):
        if not archivo.is_file():
            continue
        ext = archivo.suffix.lstrip(".").lower() or "sin_ext"
        destino = base / ext / archivo.name
        acciones.append((archivo.name, f"{ext}/{archivo.name}"))
        if not dry_run:
            destino.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(archivo), str(destino))
    return acciones

with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    (p / "foto.jpg").write_text("img", encoding="utf-8")
    (p / "datos.csv").write_text("a,b", encoding="utf-8")

    print("Dry-run:", organizar_por_extension(p, dry_run=True))
    print("Siguen en raiz tras dry-run:", sorted(x.name for x in p.iterdir()))
    organizar_por_extension(p, dry_run=False)
    print("Tras ejecucion real:", sorted(x.relative_to(p).as_posix() for x in p.rglob("*") if x.is_file()))</textarea>
</div>
<p>Cuando necesites respaldar archivos antes de transformarlos, prefiere <code>shutil.copy2</code> sobre <code>shutil.copy</code> para conservar la fecha original de modificación; y cuando trabajes en pruebas automatizadas, crea siempre tus archivos de ensayo dentro de <code>tempfile.TemporaryDirectory()</code> para que al salir del bloque <code>with</code> no quede basura residual.</p>
<h2>3. Trampas reales con archivos y rutas</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Mover sobre una ruta inexistente o archivo faltante:</strong> si intentas copiar o abrir un archivo que no existe, Python 3.12 lanza <code>FileNotFoundError: [Errno 2] No such file or directory: 'ausente.txt'</code>. Y si mueves o escribes en un directorio protegido del sistema operativo en tu computador, el SO rechaza la operación con <code>PermissionError: [Errno 13] Permission denied</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Sobrescribir archivos silenciosamente sin verificar <code>destino.exists()</code> ni <code>--dry-run</code>:</strong> si dos carpetas tienen un archivo llamado <code>boleta.pdf</code> y los mueves a la misma carpeta destino con <code>shutil.move</code> sin comprobar si <code>destino.exists()</code>, el segundo pisa al primero sin avisar y pierdes el documento original.
</div>
<div class="code-playground" data-filename="trampas_archivos_reales.py">
  <textarea class="code-editor" spellcheck="false">from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    try:
        (p / "ausente.txt").read_text(encoding="utf-8")
    except FileNotFoundError as err:
        print("Error real FileNotFoundError:", type(err).__name__, "->", err.filename)

    # Chequeo seguro anti-sobrescritura:
    destino = p / "boleta.pdf"
    destino.write_text("original", encoding="utf-8")
    if destino.exists():
        print("Protegido: destino ya existe, no se sobrescribe.")</textarea>
</div>
<p>Otro detalle práctico al automatizar carpetas es decidir qué hacer con archivos sin extensión o con mayúsculas mixtas (como <code>FOTO.JPG</code> frente a <code>foto.jpg</code>). Normalizar con <code>archivo.suffix.lstrip(".").lower() or "sin_ext"</code> evita crear carpetas duplicadas como <code>JPG/</code> y <code>jpg/</code> en sistemas sensibles a mayúsculas como Linux, manteniendo un único criterio limpio y predecible en cualquier equipo. Si además combinas ese criterio con un conteo final de archivos movidos y omitidos, tu reporte de ejecución queda completo y auditable desde la primera hasta la última corrida.</p>
<div class="callout callout-info">
  <strong>En tu computador (Python 3.12.3, Linux/macOS/Windows):</strong> ejecuta <code>python3 organizar.py ./descargas --dry-run</code> para revisar la lista de movimientos antes de correrlo sin <code>--dry-run</code>. Recuerda que <code>PermissionError</code> ocurre al escribir en rutas del sistema sin permisos o en archivos abiertos en modo exclusivo en Windows.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> El subcomando <code>exportar --salida reporte.csv</code> de Mini Banco v8 usará <code>pathlib.Path</code> para crear el directorio padre si hace falta (<code>mkdir(parents=True, exist_ok=True)</code>) y evitar errores al guardar archivos en rutas relativas.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué conviene envolver <code>base.iterdir()</code> con <code>sorted(..., key=lambda p: p.name)</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Evita pruebas inestables entre sistemas operativos."><input type="radio" name="mautol3q1" value="a" /> Porque el sistema de archivos no garantiza el orden de recorrido y <code>sorted()</code> hace el resultado 100 % determinista.</label>
  <label class="quiz-option" data-feedback="Incorrecto: funciona, pero en orden arbitrario."><input type="radio" name="mautol3q1" value="b" /> Porque sin <code>sorted()</code> Python lanza <code>FileNotFoundError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sorted() solo ordena la secuencia."><input type="radio" name="mautol3q1" value="c" /> Para borrar archivos duplicados.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M9: ¿qué método de <code>Path</code> evita que falle si las carpetas intermedias del destino aún no existen?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Crea toda la ruta padre sin fallar si ya existía."><input type="radio" name="mautol3q2" value="a" /> <code>destino.parent.mkdir(parents=True, exist_ok=True)</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: unlink() borra un archivo."><input type="radio" name="mautol3q2" value="b" /> <code>destino.unlink()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: rmtree() elimina un directorio completo."><input type="radio" name="mautol3q2" value="c" /> <code>shutil.rmtree()</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué debe ocurrir exactamente cuando el usuario pasa <code>--dry-run</code> a un organizador de archivos?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Permite auditar el impacto antes de modificar nada."><input type="radio" name="mautol3q3" value="a" /> Debe reportar las acciones planificadas sin mover, copiar, renombrar ni crear ningún archivo en disco.</label>
  <label class="quiz-option" data-feedback="Incorrecto: destruiría datos."><input type="radio" name="mautol3q3" value="b" /> Debe mover los archivos y luego borrarlos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es una ejecución normal en modo simulación."><input type="radio" name="mautol3q3" value="c" /> Debe lanzar <code>PermissionError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Usa rutas relativas con <code>pathlib.Path</code> y ordena siempre los listados con <code>sorted()</code>. (2) Usa <code>shutil.copy2</code> y <code>shutil.move</code> para copiar y mover de forma segura. (3) Implementa siempre <code>--dry-run</code> para previsualizar cambios sin tocar archivos. (4) Comprueba <code>destino.exists()</code> antes de mover para evitar sobrescrituras silenciosas. (5) Captura <code>FileNotFoundError</code> y ten presente <code>PermissionError</code> en disco real.<br>
  <strong>Qué sigue:</strong> en la Lección 4 dominarás flujos estándar (<code>stdin</code>, <code>stdout</code>, <code>stderr</code>), salidas CSV/JSON y registro con <code>logging</code> a archivo.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-3-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-3-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-3-3"></div>
`
  },
  {
    id: "mauto-leccion-4",
    title: "Lección 4. Entrada y salida de un script: stdin, stdout/stderr, CSV/JSON y logging",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Entrada y salida de un script: stdin, stdout/stderr, CSV/JSON y logging</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mauto-leccion-3">Automatizar archivos (AUTO-L3)</a> y <a href="#m14-leccion-4">CSV/JSON y logging (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Separar la salida de datos útiles (<code>stdout</code>) de los avisos y errores (<code>stderr</code>) para permitir tuberías limpias.</li>
      <li>Producir salidas estructuradas en texto legible, CSV o JSON según lo que pida quien consume el script.</li>
      <li>Registrar eventos persistentes hacia un archivo de bitácora con <code>logging.FileHandler</code> sin contaminar <code>stdout</code>.</li>
    </ul>
  </div>
</section>
<p>Cuando automatizas flujos de trabajo conectando la salida de un script con la entrada de otro (por ejemplo, exportar ventas en JSON y pasárselas a otro programa), imprimir mensajes decorativos como <code>"Cargando..."</code> en la salida estándar rompe al programa receptor con un error de formato. Por eso los sistemas UNIX y Windows separan dos canales distintos: <strong><code>stdout</code></strong> para el resultado limpio del programa y <strong><code>stderr</code></strong> para diagnósticos y errores.</p>
<h2>1. <code>stdin</code>, <code>stdout</code> y <code>stderr</code>: canales separados</h2>
<p>En Python, <code>print(dato)</code> escribe por defecto en <code>sys.stdout</code>, mientras que <code>print(error, file=sys.stderr)</code> envía el diagnóstico al canal de errores. Si tu script recibe líneas desde <code>sys.stdin</code> (o desde un objeto <code>io.StringIO</code> en pruebas), puede procesar flujos línea por línea sin cargar archivos gigantes en memoria y emitir JSON válido en <code>stdout</code> manteniendo los avisos de líneas inválidas en <code>stderr</code>.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si un script lee líneas desde un flujo <code>entrada</code> e imprime un JSON válido en <code>stdout</code> mientras manda una advertencia a <code>stderr</code>, ¿puede <code>json.loads()</code> parsear el contenido capturado de <code>stdout</code> sin romperse?</p>
</details>
<div class="code-playground" data-filename="stdout_vs_stderr_json.py">
  <textarea class="code-editor" spellcheck="false">import io
import json
import sys

def procesar_flujo(flujo_in, flujo_out, flujo_err):
    validos = []
    for num, linea in enumerate(flujo_in, 1):
        limpia = linea.strip()
        if not limpia:
            continue
        if ":" not in limpia:
            print(f"Linea {num} ignorada: falta ':'", file=flujo_err)
            continue
        clave, val = limpia.split(":", 1)
        validos.append({"item": clave.strip(), "valor": int(val)})
    flujo_out.write(json.dumps(validos, ensure_ascii=False))

entrada = io.StringIO("cafe: 6500\\nlinea_mala\\nmiel: 4800\\n")
out, err = io.StringIO(), io.StringIO()
procesar_flujo(entrada, out, err)
print("stdout JSON parseable:", json.loads(out.getvalue()))
print("stderr diagnostico:   ", err.getvalue().strip())</textarea>
</div>
<div class="callout callout-tip">
  <strong>Inyectar flujos en funciones de E/S:</strong> pasar <code>flujo_in=sys.stdin, flujo_out=sys.stdout</code> como parámetros con valor por defecto vuelve tu script igual de fácil de ejecutar en consola y de probar en memoria con <code>io.StringIO</code>.
</div>
<p>Este diseño por tuberías es el corazón de la filosofía UNIX: cada script hace una sola tarea bien y se comunica mediante texto o JSON por <code>stdout</code>. Si estás procesando un archivo de inventario de una librería en Montevideo con cinco mil filas y tres de ellas tienen un precio mal escrito, tu script no debe abortar todo el lote ni mezclar la advertencia dentro del JSON final. En su lugar, envía las tres advertencias con número de línea a <code>sys.stderr</code>, conserva intacto el arreglo JSON en <code>sys.stdout</code> y, si la política del negocio exige marcar fallo parcial, devuelve un código de salida distinto de cero al finalizar.</p>
<h2>2. Exportar en CSV o JSON con <code>newline=""</code> y UTF-8</h2>
<p>Cuando un script automatizado genera reportes para Excel, sistemas contables u otros scripts, los formatos estándar son <strong>CSV</strong> (<code>csv.DictWriter</code>) y <strong>JSON</strong> (<code>json.dump(..., ensure_ascii=False, indent=2)</code>). Recuerda abrir siempre los archivos CSV en escritura con <code>newline=""</code> y <code>encoding="utf-8"</code> para no generar líneas en blanco extra en Windows ni corromper tildes y eñes.</p>
<p>Elegir entre CSV y JSON depende de quién consumirá el archivo. El formato <strong>CSV</strong> resulta ideal para datos tabulares planos que alguien abrirá en una planilla de cálculo o importará en una base de datos relacional; <code>csv.DictWriter</code> te protege automáticamente de comas o comillas internas en los nombres. En cambio, <strong>JSON</strong> brilla cuando los registros tienen estructuras anidadas (por ejemplo, una boleta con lista de ítems) o cuando otro programa Python o JavaScript leerá los tipos numéricos y booleanos sin tener que volver a convertir cadenas a enteros.</p>
<div class="code-playground" data-filename="exportar_csv_json.py">
  <textarea class="code-editor" spellcheck="false">import csv
import json
from pathlib import Path
import tempfile

registros = [
    {"cuenta": "CL-01", "titular": "Camila", "saldo": 15000},
    {"cuenta": "CL-02", "titular": "Diego", "saldo": 8500},
]

with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    csv_path = p / "cuentas.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["cuenta", "titular", "saldo"])
        writer.writeheader()
        writer.writerows(registros)

    json_path = p / "cuentas.json"
    json_path.write_text(json.dumps(registros, ensure_ascii=False, indent=2), encoding="utf-8")

    print("CSV:\\n" + csv_path.read_text(encoding="utf-8").strip())
    print("JSON chars:", len(json_path.read_text(encoding="utf-8")))</textarea>
</div>
<p>Por último, cuando tu script corre de madrugada sin nadie mirando la pantalla, necesitas una bitácora persistente con marcas de nivel (<code>INFO</code>, <code>WARNING</code>, <code>ERROR</code>) para reconstruir qué pasó ante cualquier incidente. Usar <code>logging.FileHandler</code> hacia un archivo dedicado deja <code>stdout</code> libre para datos y guarda un historial ordenado en disco.</p>
<h2>3. Bitácoras con <code>logging</code> a archivo y trampas reales</h2>
<div class="callout callout-trap">
  <strong>Trampa 1 — Mezclar logs informativos con salida JSON en <code>stdout</code>:</strong> si configuras <code>logging</code> hacia la consola por defecto o pones <code>print("Iniciando...")</code> antes de imprimir JSON, quien lea <code>stdout</code> recibirá texto inválido y fallará con <code>json.JSONDecodeError: Expecting value: line 1 column 1</code>. Envía los logs a un archivo (<code>logging.FileHandler</code>) o a <code>stderr</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Olvidar cerrar el <code>FileHandler</code> al cambiar de archivo de log:</strong> si creas un <code>logging.FileHandler</code> dentro de una función o prueba y no lo cierras ni lo remueves del logger al terminar, el descriptor queda abierto y las siguientes ejecuciones escriben duplicado.
</div>
<div class="code-playground" data-filename="logging_a_archivo.py">
  <textarea class="code-editor" spellcheck="false">import logging
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    log_path = Path(tmp) / "proceso.log"
    logger = logging.getLogger("feria_auto_demo")
    logger.setLevel(logging.INFO)
    logger.handlers.clear()
    handler = logging.FileHandler(log_path, encoding="utf-8")
    handler.setFormatter(logging.Formatter("%(levelname)s | %(message)s"))
    logger.addHandler(handler)

    logger.info("Inicio de lote: 2 cuentas")
    logger.warning("Cuenta CL-99 omitida por formato")
    handler.close()
    logger.removeHandler(handler)

    print("Contenido del log:\\n" + log_path.read_text(encoding="utf-8").strip())</textarea>
</div>
<p>Recuerda además que en scripts de consola no debes mezclar texto decorativo con datos estructurados: si tu usuario pide <code>--formato json</code>, todo lo que salga por <code>stdout</code> debe ser JSON válido de principio a fin, mientras los conteos de progreso o avisos van por <code>stderr</code> o al archivo de bitácora.</p>
<div class="callout callout-info">
  <strong>En tu computador (Python 3.12.3, Linux/macOS/Windows):</strong> puedes encadenar scripts en terminal con tuberías reales como <code>cat ventas.txt | python3 procesar.py &gt; salida.json 2&gt; errores.log</code>: <code>&gt;</code> captura solo <code>stdout</code> en <code>salida.json</code> y <code>2&gt;</code> redirige <code>stderr</code> a <code>errores.log</code>.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> El subcomando <code>exportar --salida ... --formato csv|json</code> de Mini Banco v8 aprovechará exactamente <code>csv.DictWriter</code> (con <code>newline=""</code>) y <code>json.dumps</code> para generar reportes portables sin mezclar avisos de error en la salida de datos.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué un script que produce JSON debe enviar sus mensajes de diagnóstico a <code>sys.stderr</code> y no a <code>sys.stdout</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Mantiene los canales de datos y diagnóstico completamente separados."><input type="radio" name="mautol4q1" value="a" /> Para no corromper la salida JSON en <code>stdout</code> que consumirá otro programa.</label>
  <label class="quiz-option" data-feedback="Incorrecto: stdout acepta UTF-8 normalmente."><input type="radio" name="mautol4q1" value="b" /> Porque <code>stdout</code> no acepta texto UTF-8.</label>
  <label class="quiz-option" data-feedback="Incorrecto: stderr va a la consola salvo redirección explícita."><input type="radio" name="mautol4q1" value="c" /> Porque <code>stderr</code> guarda archivos automáticamente.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿por qué al abrir un CSV en modo escritura debes pasar <code>newline=''</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Es un requisito estándar de la biblioteca csv de Python."><input type="radio" name="mautol4q2" value="a" /> Para evitar que <code>csv.writer</code> introduzca filas en blanco dobles en Windows.</label>
  <label class="quiz-option" data-feedback="Incorrecto: las comas separan las columnas."><input type="radio" name="mautol4q2" value="b" /> Para eliminar todas las comas del archivo.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso pertenece a SQLite."><input type="radio" name="mautol4q2" value="c" /> Para habilitar claves foráneas.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué evita cerrar y remover el <code>FileHandler</code> tras escribir un log en una función reutilizable?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Mantiene limpio el estado del logger."><input type="radio" name="mautol4q3" value="a" /> Evita fugas de descriptores y mensajes duplicados en llamadas posteriores.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo gestiona recursos del logger."><input type="radio" name="mautol4q3" value="b" /> Acelera las expresiones regulares.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sigue siendo texto UTF-8."><input type="radio" name="mautol4q3" value="c" /> Convierte el archivo log a binario.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Separa <code>stdout</code> (datos útiles) de <code>stderr</code> (avisos y errores). (2) Inyecta flujos como parámetros para probar fácilmente con <code>io.StringIO</code>. (3) Exporta en CSV con <code>newline=""</code> y UTF-8 o en JSON con <code>ensure_ascii=False</code>. (4) Usa <code>logging.FileHandler</code> para bitácoras en archivo sin ensuciar <code>stdout</code>. (5) Cierra y remueve los handlers de logging al finalizar.<br>
  <strong>Qué sigue:</strong> en la Lección 5 integrarás argumentos, archivos, idempotencia y códigos de salida en un proyecto organizador robusto.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-4-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-4-2"></div>
`
  },
  {
    id: "mauto-leccion-5",
    title: "Lección 5. Scripts robustos, idempotencia y proyecto integrador",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Scripts robustos, idempotencia y proyecto integrador</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 40 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mauto-leccion-4">E/S y logging (AUTO-L4)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Validar argumentos y rutas de entrada fallando rápido con mensajes en <code>stderr</code> y código de salida distinto de <code>0</code>.</li>
      <li>Diseñar scripts <strong>idempotentes</strong>: ejecutarlos dos veces sobre la misma carpeta produce exactamente el mismo estado final sin errores ni duplicados.</li>
      <li>Construir el proyecto integrador de la ruta: un organizador CLI de archivos por tipo con <code>--dry-run</code> e informe resumido.</li>
    </ul>
  </div>
</section>
<p>Un script que funciona solo la primera vez que lo corres es una trampa esperando explotar. Si un programador de tareas vuelve a lanzar tu script porque la primera corrida se cortó a mitad de camino, ¿duplica carpetas, falla porque el destino ya existe o sobrescribe archivos? En esta lección final de la ruta construirás scripts <strong>idempotentes</strong>, con validación estricta de errores y listos para automatización desatendida.</p>
<h2>1. Idempotencia y validación temprana (<em>fail-fast</em>)</h2>
<p>Decimos que una operación es <strong>idempotente</strong> cuando aplicarla una vez o aplicarla diez veces seguidas sobre los mismos datos deja exactamente el mismo resultado final. En un organizador de archivos, eso significa que si la carpeta <code>jpg/</code> ya existe y los archivos ya fueron movidos allí, una segunda ejecución no falla con <code>FileExistsError</code> ni mueve <code>jpg/foto.jpg</code> dentro de <code>jpg/jpg/foto.jpg</code>: solo organiza los archivos nuevos que estén en la raíz (ignorando subcarpetas ya creadas) y reporta cero cambios adicionales.</p>
<p>Junto con la idempotencia, aplica <strong>validación temprana</strong>: antes de crear carpetas o abrir archivos de salida, comprueba que la carpeta origen exista y sea un directorio; si no, escribe en <code>stderr</code> y retorna código <code>1</code>.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si ejecutas un organizador idempotente dos veces sobre una carpeta que contiene <code>foto.jpg</code> y <code>notas.txt</code>, ¿cuántos archivos mueve en la primera corrida y cuántos en la segunda?</p>
</details>
<div class="code-playground" data-filename="organizador_idempotente.py">
  <textarea class="code-editor" spellcheck="false">from pathlib import Path
import shutil
import sys
import tempfile

def organizar_carpeta(origen, dry_run=False, err_stream=None):
    err_stream = err_stream or sys.stderr
    raiz = Path(origen)
    if not raiz.exists() or not raiz.is_dir():
        print(f"Error: carpeta inexistente: {raiz.name}", file=err_stream)
        return 1, []
    movidos = []
    # Solo iterdir() en primer nivel -> nunca re-procesa subcarpetas ya organizadas (idempotente)
    for item in sorted(raiz.iterdir(), key=lambda p: p.name):
        if not item.is_file():
            continue
        ext = item.suffix.lstrip(".").lower() or "otros"
        dest_dir = raiz / ext
        dest = dest_dir / item.name
        if dest.exists():
            continue
        movidos.append((item.name, f"{ext}/{item.name}"))
        if not dry_run:
            dest_dir.mkdir(parents=True, exist_ok=True)
            shutil.move(str(item), str(dest))
    return 0, movidos

with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    (p / "foto.jpg").write_text("img", encoding="utf-8")
    (p / "notas.txt").write_text("txt", encoding="utf-8")
    print("Corrida 1:", organizar_carpeta(p))
    print("Corrida 2 (idempotente):", organizar_carpeta(p))
    print("Carpeta ausente:", organizar_carpeta(p / "no_existe"))</textarea>
</div>
<p>Piensa en cómo se comporta un script robusto en una farmacia de Bogotá que cada noche clasifica comprobantes PDF, facturas XML y respaldos CSV en subcarpetas por extensión. Si el servidor se reinicia a mitad de la noche y el programador vuelve a lanzar el script diez minutos después, los comprobantes que ya estaban dentro de <code>pdf/</code> quedan intactos y solo se mueven los archivos nuevos que seguían pendientes en la carpeta raíz. Además, si por error ya existe un archivo con el mismo nombre en la carpeta destino, el script lo salta o lo reporta sin sobrescribir información contable.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Ocultar errores con <code>except Exception: pass</code>:</strong> silenciar excepciones devuelve código <code>0</code> incluso cuando falló el disco o faltó un argumento, haciendo imposible detectar fallos en ejecución automática. Registra el error y retorna un código distinto de <code>0</code>.
</div>
<div class="code-playground" data-filename="trampa_silenciar_errores.py">
  <textarea class="code-editor" spellcheck="false">import io
import sys

def ejecutar_seguro(accion, err_stream=None):
    err_stream = err_stream or sys.stderr
    try:
        accion()
        return 0
    except (OSError, ValueError) as err:
        print(f"Fallo controlado: {err}", file=err_stream)
        return 1

buf = io.StringIO()
codigo = ejecutar_seguro(lambda: (_ for _ in ()).throw(ValueError("Ruta invalida")), buf)
print("Codigo retornado:", codigo, "| stderr:", buf.getvalue().strip())</textarea>
</div>
<h2>2. Programación de tareas periódicas (solo lectura / referencia externa)</h2>
<div class="callout callout-info">
  <strong>Solo lectura — Cómo se programa un script en el sistema operativo (no ejecutable en el navegador):</strong> Pyodide en el navegador no tiene demonio <code>cron</code> ni <code>subprocess</code> real hacia tu sistema. En tu computador real, una vez que tu script CLI es idempotente y devuelve códigos de salida correctos, puedes programarlo para correr cada noche a las 23:00:<br>
  • <strong>Linux / macOS (<code>crontab -e</code>):</strong> <code>0 23 * * * /usr/bin/python3 /ruta/organizar.py /ruta/descargas &gt;&gt; /ruta/auto.log 2&gt;&amp;1</code><br>
  • <strong>Windows (Programador de tareas / <code>schtasks</code>):</strong> apunta la acción a <code>python.exe</code> con argumentos <code>C:\\ruta\\organizar.py C:\\ruta\\descargas</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Rutas relativas ambiguas bajo <code>cron</code>:</strong> cuando <code>cron</code> ejecuta un script, su directorio actual suele ser la carpeta del usuario (no la carpeta donde vive el script). Pasa siempre la carpeta objetivo explícitamente por argumento CLI (<code>--origen ...</code>) en lugar de asumir <code>"."</code>.
</div>
<h2>3. Proyecto integrador de la ruta: organizador CLI completo</h2>
<p>Este proyecto integra <code>argparse</code>, <code>pathlib</code>, <code>shutil</code>, <code>--dry-run</code>, idempotencia y códigos de salida en una sola función <code>main(argv=None)</code> verificable.</p>
<p>En el proyecto integrador de abajo verás cómo todas las piezas de la ruta encajan juntas: <code>argparse</code> fija <code>prog="organizar.py"</code> y la bandera <code>--dry-run</code>; el bloque <code>try ... except SystemExit</code> captura errores de sintaxis; la validación temprana comprueba que el directorio exista antes de iterar; y el bucle ordenado con <code>sorted()</code> solo inspecciona archivos en primer nivel para garantizar idempotencia total entre corridas consecutivas.</p>
<div class="code-playground" data-filename="proyecto_organizador_cli.py">
  <textarea class="code-editor" spellcheck="false">import argparse
from pathlib import Path
import shutil
import sys
import tempfile

def main(argv=None):
    parser = argparse.ArgumentParser(prog="organizar.py")
    parser.add_argument("carpeta", help="Carpeta a organizar por extension")
    parser.add_argument("--dry-run", action="store_true")
    try:
        args = parser.parse_args(argv)
    except SystemExit as err:
        return err.code if isinstance(err.code, int) else 2

    raiz = Path(args.carpeta)
    if not raiz.exists() or not raiz.is_dir():
        print(f"Error: no existe el directorio {args.carpeta}", file=sys.stderr)
        return 1

    conteo = 0
    for item in sorted(raiz.iterdir(), key=lambda p: p.name):
        if not item.is_file():
            continue
        ext = item.suffix.lstrip(".").lower() or "otros"
        dest = raiz / ext / item.name
        if not dest.exists():
            conteo += 1
            if not args.dry_run:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(item), str(dest))
    print(f"Procesados: {conteo} (dry_run={args.dry_run})")
    return 0

with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp)
    (p / "boleta.pdf").write_text("pdf", encoding="utf-8")
    print("Dry-run exit:", main([str(p), "--dry-run"]))
    print("Real exit:   ", main([str(p)]))
    print("Idempotente: ", main([str(p)]))
    print("Ausente exit:", main([str(p / "nada")]))</textarea>
</div>
<p>Por último, fíjate en que devolver siempre un código entero desde <code>main(argv=None)</code> te permite encadenar este organizador con alertas o respaldos posteriores: si el código es <code>0</code>, el siguiente paso del flujo se ejecuta; si es <code>1</code> o <code>2</code>, el flujo se detiene de forma segura sin propagar un estado inconsistente.</p>
<div class="callout callout-info">
  <strong>En tu computador (Python 3.12.3, Linux/macOS/Windows):</strong> ejecuta <code>python3 organizar.py ./descargas --dry-run</code> y luego <code>python3 organizar.py ./descargas</code>; volver a ejecutarlo imprimirá <code>Procesados: 0 (dry_run=False)</code> con código de salida <code>0</code>.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> Con el patrón completo de validación temprana, idempotencia, códigos de salida y pruebas con listas de argumentos, estás listo para construir la CLI completa de <strong>Mini Banco v8</strong>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué significa que un script de automatización de archivos sea <em>idempotente</em>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Es clave para scripts programados o reintentados tras un fallo."><input type="radio" name="mautol5q1" value="a" /> Que ejecutarlo dos o más veces sobre los mismos datos produce el mismo estado final sin errores ni duplicados.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso destruiría los datos."><input type="radio" name="mautol5q1" value="b" /> Que borra todos los archivos al terminar.</label>
  <label class="quiz-option" data-feedback="Incorrecto: todo lo contrario, soporta re-ejecuciones seguras."><input type="radio" name="mautol5q1" value="c" /> Que solo funciona una vez.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿por qué debes evitar <code>except Exception: pass</code> en scripts desatendidos?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Registra el error en stderr y retorna un código distinto de 0."><input type="radio" name="mautol5q2" value="a" /> Porque oculta errores reales y hace que el script devuelva código 0 como si hubiera tenido éxito.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el problema es silenciar fallos."><input type="radio" name="mautol5q2" value="b" /> Porque <code>pass</code> consume mucha memoria RAM.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no tiene relación con argparse."><input type="radio" name="mautol5q2" value="c" /> Porque impide usar <code>argparse</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Por qué el bloque sobre <code>cron</code> y <code>schtasks</code> se presenta como referencia de solo lectura en el navegador?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Se explica honestamente cómo aplicarlo en tu computador local."><input type="radio" name="mautol5q3" value="a" /> Porque Pyodide en el navegador no puede registrar tareas en el sistema operativo del usuario ni ejecutar <code>subprocess</code> real.</label>
  <label class="quiz-option" data-feedback="Incorrecto: sys.exit funciona normalmente."><input type="radio" name="mautol5q3" value="b" /> Porque Python 3.12 eliminó <code>sys.exit</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: pathlib es multiplataforma."><input type="radio" name="mautol5q3" value="c" /> Porque <code>pathlib</code> solo corre en Linux.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Valida carpetas y argumentos al inicio fallando rápido con código distinto de <code>0</code>. (2) Diseña scripts idempotentes que no re-procesen ni fallen en una segunda corrida. (3) Nunca silencies errores con <code>except: pass</code>. (4) Pasa rutas explícitas por CLI antes de programar tareas en <code>cron</code> o Windows. (5) Prueba siempre con <code>--dry-run</code> antes de mover archivos.<br>
  <strong>Qué sigue:</strong> consulta la tabla de referencia en el <strong>Resumen de la Ruta de Automatización</strong> y completa la CLI de <strong>Mini Banco v8</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-5-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-5-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-5-3"></div>
`
  },
  {
    id: "mauto-resumen",
    title: "Resumen de la Ruta: Automatización",
    isSub: false,
    html: `<h1>Resumen de la Ruta: Automatización en Python</h1>
<p>En esta ruta opcional aprendiste a transformar scripts puntuales en herramientas de línea de comandos confiables, probables e idempotentes usando únicamente la biblioteca estándar de Python 3.12.</p>
<h2>Tabla maestra: tarea de automatización → herramienta de la biblioteca estándar</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Tarea</th><th scope="col">Herramienta estándar</th><th scope="col">En Pyodide / navegador</th></tr></thead>
  <tbody>
    <tr><td>Punto de entrada importable</td><td><code>if __name__ == "__main__":</code> + <code>main(argv=None)</code></td><td>Ejecutable real (<code>__name__ == "__main__"</code>)</td></tr>
    <tr><td>Parsear flags, opciones y subcomandos</td><td><code>argparse.ArgumentParser(prog=...)</code></td><td>Ejecutable real con lista explícita o <code>data-args</code></td></tr>
    <tr><td>Señalizar éxito o error al sistema</td><td>Retorno entero / <code>sys.exit(n)</code></td><td>Ejecutable real (<code>SystemExit</code> capturado)</td></tr>
    <tr><td>Rutas y recorridos deterministas</td><td><code>pathlib.Path</code>, <code>sorted(iterdir())</code>, <code>os.walk</code></td><td>Ejecutable real sobre VFS temporal</td></tr>
    <tr><td>Copiar y mover archivos con seguridad</td><td><code>shutil.copy2</code>, <code>shutil.move</code> + <code>--dry-run</code></td><td>Ejecutable real en VFS aislado</td></tr>
    <tr><td>Separar datos de diagnósticos</td><td><code>sys.stdout</code> vs <code>sys.stderr</code></td><td>Ejecutable real (capturados por worker/juez)</td></tr>
    <tr><td>Exportar tablas e informes</td><td><code>csv.DictWriter(..., newline="")</code>, <code>json.dumps</code></td><td>Ejecutable real en VFS</td></tr>
    <tr><td>Bitácoras persistentes</td><td><code>logging.FileHandler</code></td><td>Ejecutable real en VFS (efímero al recargar)</td></tr>
    <tr><td>Ejecutar comandos externos o programar tareas</td><td><code>subprocess</code>, <code>cron</code>, Programador de tareas</td><td>Solo lectura (ejecutar en Python 3.12 local)</td></tr>
  </tbody>
</table>
<h2>Lista de verificación antes de pasar a Mini Banco v8</h2>
<p>Antes de construir la CLI final de Mini Banco v8, verifica que tus funciones sigan estas cuatro reglas: nunca uses rutas absolutas ni <code>os.getcwd()</code> implícito, acepta siempre una lista de argumentos opcional <code>argv=None</code> para poder probar cada subcomando sin tocar <code>sys.argv</code> global, devuelve códigos de salida distintos de cero ante errores del dominio y asegúrate de que correr la exportación o la organización dos veces seguidas sea completamente idempotente.</p>
<p>Recuerda también separar con claridad los mensajes de error (hacia <code>sys.stderr</code>) de los datos estructurados (hacia <code>sys.stdout</code> o archivo), de modo que cualquier otro programa o flujo automatizado pueda consumir la salida sin fallos de parseo.</p>
<h2>Patrones clave de diseño para scripts confiables</h2>
<ul>
  <li><strong>Punto de entrada testeable:</strong> define siempre <code>def main(argv=None):</code> devolviendo un entero (<code>0</code> en éxito, distinto de <code>0</code> en error) y llama a <code>raise SystemExit(main())</code> dentro de <code>if __name__ == "__main__":</code>.</li>
  <li><strong>Simulación previa obligatoria:</strong> en cualquier script que mueva, renombre o elimine archivos, incorpora una bandera <code>--dry-run</code> que informe las acciones planeadas sin modificar el disco.</li>
  <li><strong>Determinismo y portabilidad:</strong> usa <code>pathlib.Path</code>, rutas relativas y <code>sorted()</code> sobre listados de directorios para evitar diferencias entre Linux, macOS, Windows y el navegador.</li>
  <li><strong>Honestidad de entorno:</strong> prueba en el navegador toda la lógica de Python puro, archivos temporales y CLI; reserva la programación con <code>cron</code>, Programador de tareas o <code>subprocess</code> para tu terminal local con Python 3.12.</li>
</ul>
<p>Con estas herramientas cubres el ciclo completo de cualquier script de automatización: recibir parámetros validados, recorrer carpetas sin sorpresas, simular cambios antes de aplicarlos, separar salida de datos y errores, y registrar cada corrida de forma ordenada en cualquier computador con Python 3.12 o superior instalado.</p>
`
  },
  {
    id: "mauto-proyecto-minibanco-v8",
    title: "Proyecto: Mini Banco v8 — Interfaz CLI con argparse sobre JSON y SQLite",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v8 — Interfaz CLI con argparse sobre JSON y SQLite</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 50 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mdb-proyecto-minibanco-v7">Mini Banco v7 (MDB)</a> y <a href="#mauto-leccion-5">Scripts robustos (AUTO-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Construir una CLI verificable <code>main(argv=None, repo=None)</code> con subcomandos <code>depositar</code>, <code>retirar</code>, <code>saldo</code> y <code>exportar</code>.</li>
      <li>Propagar errores del dominio (saldo insuficiente, cuenta inexistente, monto inválido) hacia <code>stderr</code> con código de salida distinto de <code>0</code>.</li>
      <li>Demostrar comportamiento idéntico e idempotente tanto con <code>RepositorioMemoria</code> (JSON) como con <code>RepositorioSQLite</code> de v7.</li>
    </ul>
  </div>
</section>
<p>Hasta Mini Banco v7 ya contabas con un núcleo bancario completo y dos backends intercambiables: memoria/JSON y SQLite transaccional. Pero para operar ese banco desde scripts automáticos o desde una terminal sin abrir un editor Python, necesitas una <strong>interfaz de línea de comandos (CLI)</strong> profesional. En <strong>Mini Banco v8</strong> construirás esa CLI con <code>argparse</code> sin reescribir una sola línea de la lógica de v7.</p>
<h2>1. Diseño de subcomandos y compatibilidad v7 → v8</h2>
<p>Nuestra función raíz <code>main(argv=None, repo=None)</code> recibe una lista explícita de argumentos (o lee <code>sys.argv[1:]</code> cuando <code>argv is None</code>) y un repositorio cualquiera que implemente <code>obtener(id)</code>, <code>depositar(id, monto)</code>, <code>retirar(id, monto)</code> y <code>listar_ordenadas()</code>. Así, tanto un repositorio en memoria/JSON como <code>RepositorioSQLite</code> de v7 producen exactamente la misma salida y los mismos códigos de retorno:</p>
<ul>
  <li><strong>Etapa 1 (Guiada):</strong> construir el parser con <code>prog="minibanco"</code> y los cuatro subcomandos (<code>depositar</code>, <code>retirar</code>, <code>saldo</code>, <code>exportar</code>).</li>
  <li><strong>Etapa 2 (Aplicada):</strong> ejecutar <code>depositar</code>, <code>retirar</code> y <code>saldo</code> sobre cualquier repositorio devolviendo <code>0</code> en éxito y <code>1</code> (con mensaje en <code>stderr</code>) ante errores del dominio.</li>
  <li><strong>Etapa 3 (Reto):</strong> integrar la CLI completa con <code>exportar --salida ...</code> de forma idempotente y verificar resultados idénticos con repositorio JSON/Memoria y repositorio SQLite.</li>
</ul>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si ejecutas <code>main(['retirar', '--cuenta', 'CL-01', '--monto', '99999'], repo)</code> cuando <code>CL-01</code> solo tiene $5.000, ¿qué código de retorno debe devolver <code>main</code> y en cuánto queda el saldo?</p>
</details>
<p>¿Por qué insistimos en desacoplar la interfaz CLI (<code>argparse</code>) del motor de persistencia (<code>RepoMemoria</code> o <code>RepositorioSQLite</code>)? Porque en el mundo real los programas evolucionan por capas: hoy un script local guarda cuentas en un archivo JSON para pruebas rápidas, mañana migra a una base SQLite transaccional y pasado mañana puede exponerse como API web. Al mantener un contrato uniforme entre <code>main(argv=None, repo=None)</code> y el repositorio, ni un solo subcomando necesita saber si los datos viven en memoria, en un archivo JSON o en tablas SQL.</p>
<p>Fíjate también en cómo el manejo de errores respeta las reglas de negocio de ambos mundos: cuando alguien intenta retirar más saldo del disponible o consultar una cuenta inexistente, el repositorio lanza <code>ValueError</code> o <code>KeyError</code> (o SQLite dispara <code>sqlite3.IntegrityError</code>). La CLI intercepta esas excepciones del dominio, imprime un mensaje limpio en <code>sys.stderr</code> y retorna código <code>1</code> sin dejar cambios parciales ni escribir mensajes de error en <code>stdout</code>.</p>
<h2>2. Demostración integrada sobre repositorio en memoria y SQLite</h2>
<div class="code-playground" data-filename="minibanco_v8_cli_demo.py">
  <textarea class="code-editor" spellcheck="false">import argparse
import csv
from pathlib import Path
import sqlite3
import sys
import tempfile

class RepoMemoria:
    def __init__(self):
        self.cuentas = {}
    def registrar(self, cid, titular, saldo):
        self.cuentas[cid] = {"id": cid, "titular": titular, "saldo": saldo}
    def obtener(self, cid):
        if cid not in self.cuentas:
            raise KeyError(cid)
        return dict(self.cuentas[cid])
    def depositar(self, cid, monto):
        if monto <= 0:
            raise ValueError("Monto debe ser positivo")
        if cid not in self.cuentas:
            raise KeyError(cid)
        self.cuentas[cid]["saldo"] += monto
    def retirar(self, cid, monto):
        if monto <= 0:
            raise ValueError("Monto debe ser positivo")
        if cid not in self.cuentas:
            raise KeyError(cid)
        if self.cuentas[cid]["saldo"] < monto:
            raise ValueError("Saldo insuficiente")
        self.cuentas[cid]["saldo"] -= monto
    def listar_ordenadas(self):
        return [dict(self.cuentas[k]) for k in sorted(self.cuentas)]

def main(argv=None, repo=None):
    parser = argparse.ArgumentParser(prog="minibanco")
    sub = parser.add_subparsers(dest="cmd", required=True)
    for name in ("depositar", "retirar"):
        p = sub.add_parser(name)
        p.add_argument("--cuenta", required=True)
        p.add_argument("--monto", type=int, required=True)
    p_s = sub.add_parser("saldo")
    p_s.add_argument("--cuenta", required=True)
    p_e = sub.add_parser("exportar")
    p_e.add_argument("--salida", required=True)

    try:
        args = parser.parse_args(argv)
    except SystemExit as err:
        return err.code if isinstance(err.code, int) else 2

    try:
        if args.cmd == "depositar":
            repo.depositar(args.cuenta, args.monto)
            print(f"OK saldo={repo.obtener(args.cuenta)['saldo']}")
        elif args.cmd == "retirar":
            repo.retirar(args.cuenta, args.monto)
            print(f"OK saldo={repo.obtener(args.cuenta)['saldo']}")
        elif args.cmd == "saldo":
            print(repo.obtener(args.cuenta)["saldo"])
        elif args.cmd == "exportar":
            out = Path(args.salida)
            out.parent.mkdir(parents=True, exist_ok=True)
            with out.open("w", encoding="utf-8", newline="") as f:
                w = csv.DictWriter(f, fieldnames=["id", "titular", "saldo"])
                w.writeheader()
                w.writerows(repo.listar_ordenadas())
        return 0
    except (KeyError, ValueError, sqlite3.IntegrityError) as err:
        print(f"Error: {err}", file=sys.stderr)
        return 1

repo = RepoMemoria()
repo.registrar("CL-01", "Camila", 10000)
print("Depositar:", main(["depositar", "--cuenta", "CL-01", "--monto", "5000"], repo))
print("Sobregiro:", main(["retirar", "--cuenta", "CL-01", "--monto", "99999"], repo))
print("Saldo:    ", main(["saldo", "--cuenta", "CL-01"], repo))</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Dejar que <code>SystemExit(2)</code> de <code>argparse</code> escape cuando quieres inspeccionar el código de retorno:</strong> si en una prueba llamas a <code>main(["--invalido"])</code> esperando recibir un entero, captura <code>SystemExit</code> dentro de <code>main</code> (o en el arnés) y devuelve <code>err.code</code>.
</div>
<p>En el ejemplo anterior ejecutamos <code>depositar</code>, un retiro fallido por sobregiro y una consulta de <code>saldo</code> sobre <code>RepoMemoria</code>. Si reemplazas ese objeto por una instancia de <code>RepositorioSQLite</code> (vista en la ruta de Bases de datos), el código de <code>main</code> funciona exactamente igual sin cambiar ni una coma: el depósito suma en la transacción SQLite, el retiro excesivo es rechazado por la restricción <code>CHECK (saldo >= 0)</code> dejando el saldo intacto, y la consulta final refleja el saldo exacto.</p>
<h2>3. Exportación idempotente y pruebas de código de salida</h2>
<p>Al exportar cuentas a CSV con <code>exportar --salida ruta.csv</code>, sobrescribir el archivo de reporte con los mismos datos ordenados por <code>id</code> garantiza que ejecutar el comando dos veces produzca exactamente el mismo archivo byte por byte (idempotencia).</p>
<div class="code-playground" data-filename="minibanco_v8_exportar_idempotente.py">
  <textarea class="code-editor" spellcheck="false">import csv
from pathlib import Path
import tempfile

def exportar_csv(cuentas, ruta):
    out = Path(ruta)
    out.parent.mkdir(parents=True, exist_ok=True)
    ordenadas = sorted(cuentas, key=lambda c: c["id"])
    with out.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["id", "titular", "saldo"])
        w.writeheader()
        w.writerows(ordenadas)

datos = [{"id": "CL-02", "titular": "Diego", "saldo": 3000}, {"id": "CL-01", "titular": "Camila", "saldo": 15000}]
with tempfile.TemporaryDirectory() as tmp:
    archivo = Path(tmp) / "rep.csv"
    exportar_csv(datos, archivo)
    primero = archivo.read_text(encoding="utf-8")
    exportar_csv(datos, archivo)
    segundo = archivo.read_text(encoding="utf-8")
    print("Exportacion idempotente:", primero == segundo)</textarea>
</div>
<p>Además de mantener la salida idéntica byte a byte, la exportación ordenada facilita comparar reportes diarios en control de versiones o detectar diferencias reales entre fechas sin ruido por cambios de orden en diccionarios o tablas SQL.</p>
<div class="callout callout-trap">
  <strong>Trampa 2 — Imprimir el saldo en <code>stderr</code> o mandar errores a <code>stdout</code>:</strong> si envías un error de sobregiro a <code>stdout</code> con código <code>0</code>, otro script que lea el saldo fallará al intentar convertir el texto de error a entero.
</div>
<div class="code-playground" data-filename="minibanco_v8_errores_salida.py">
  <textarea class="code-editor" spellcheck="false">import io
import sys

def ejecutar_seguro(fn, err_stream=None):
    err_stream = err_stream or sys.stderr
    try:
        fn()
        return 0
    except (KeyError, ValueError) as err:
        print(f"Error de dominio: {err}", file=err_stream)
        return 1

buf = io.StringIO()
code = ejecutar_seguro(lambda: (_ for _ in ()).throw(ValueError("Saldo insuficiente")), buf)
print("Codigo retorno:", code, "| stderr:", buf.getvalue().strip())</textarea>
</div>
<p>Antes de pasar a las tres etapas prácticas, recuerda verificar tres detalles que suelen causar fallos en pruebas automáticas: primero, asigna <code>prog="minibanco"</code> al parser principal; segundo, usa <code>newline=""</code> y <code>encoding="utf-8"</code> al abrir el CSV en <code>exportar</code>; tercero, ordena siempre las cuentas por <code>id</code> antes de exportar para que dos ejecuciones seguidas generen exactamente el mismo archivo.</p>
<p>En conjunto, las tres etapas consolidan todo lo aprendido en la ruta: diseño modular con <code>argparse</code>, manejo explícito de errores de dominio hacia <code>stderr</code> y persistencia intercambiable entre memoria y SQLite, manteniendo un contrato idéntico, determinista y fácil de probar en cualquier entorno.</p>
<h2>Etapas del proyecto Mini Banco v8</h2>
<div class="exercise-mount" data-exercise-id="ej-mauto-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mauto-mb-3"></div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué <code>main(argv=None, repo=None)</code> recibe ambos parámetros opcionales en Mini Banco v8?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Permite verificar la CLI de forma determinista con ambos backends."><input type="radio" name="mautombq1" value="a" /> Para ejecutar con <code>sys.argv[1:]</code> en consola real y poder inyectar listas y repositorios JSON o SQLite en pruebas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: argparse funciona con cualquier objeto."><input type="radio" name="mautombq1" value="b" /> Porque <code>argparse</code> prohíbe usar clases.</label>
  <label class="quiz-option" data-feedback="Incorrecto: RepositorioSQLite mantiene todas sus restricciones activas."><input type="radio" name="mautombq1" value="c" /> Para desactivar las restricciones de SQLite.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso MDB: si ejecutas <code>retirar</code> con un monto mayor que el saldo sobre <code>RepositorioSQLite</code>, ¿qué debe hacer la CLI?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Respeta tanto la atomicidad de v7 como el contrato de salida de v8."><input type="radio" name="mautombq2" value="a" /> Dejar el saldo intacto, escribir el error en <code>stderr</code> y devolver código distinto de <code>0</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: viola la invariante CHECK (saldo &gt;= 0)."><input type="radio" name="mautombq2" value="b" /> Dejar el saldo en negativo y devolver <code>0</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: nunca se borra una cuenta ante un error de retiro."><input type="radio" name="mautombq2" value="c" /> Borrar la cuenta.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué garantiza que <code>exportar --salida rep.csv</code> sea idempotente?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Dos corridas seguidas producen exactamente el mismo archivo."><input type="radio" name="mautombq3" value="a" /> Ordenar las cuentas por <code>id</code> y escribir el archivo completo con <code>newline=''</code> y UTF-8.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso duplicaría las filas en cada ejecución."><input type="radio" name="mautombq3" value="b" /> Agregar las filas al final en modo <code>'a'</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: rompe la portabilidad."><input type="radio" name="mautombq3" value="c" /> Usar rutas absolutas fijas.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v8):</strong><br>
  ☐ Parser con <code>prog="minibanco"</code> y subcomandos <code>depositar</code>, <code>retirar</code>, <code>saldo</code>, <code>exportar</code>.<br>
  ☐ <code>main(argv=None, repo=None)</code> retorna <code>0</code> en éxito y distinto de <code>0</code> ante errores del dominio o CLI.<br>
  ☐ Funciona de forma idéntica con repositorio en memoria/JSON y con <code>RepositorioSQLite</code>.<br>
  ☐ La exportación CSV es idempotente y usa <code>newline=""</code> y UTF-8.<br>
  <strong>Qué sigue:</strong> con <code>sqlite3</code> (v7) y la CLI profesional (v8), tu Mini Banco ya tiene almacenamiento relacional y automatización desde línea de comandos listos para cualquier servidor o flujo programado.
</div>
`
  },
];
