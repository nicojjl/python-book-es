/**
 * Módulo 15: Herramientas del Desarrollador + Mini Banco v3 (Plantilla v2 — 6 lecciones, resumen y proyecto).
 */
window.MOD15_DATA = [
  {
    id: "m15-leccion-1",
    title: "Lección 1. Entornos virtuales y paquetes",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-6">Módulos e import (M7-L6)</a> y <a href="#m14-proyecto-minibanco-v2">Mini Banco v2 (M14)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar por qué cada proyecto necesita un entorno virtual aislado (<code>venv</code>) antes de instalar librerías con <code>pip</code>.</li>
            <li>Interpretar y validar archivos de dependencias con restricciones de versión (<code>==</code>, <code>&gt;=</code>, <code>~=</code>).</li>
            <li>Diagnosticar <code>ModuleNotFoundError</code> y conflictos de versiones en tu computador local.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 1: Entornos virtuales y paquetes</h1>

      <p>Imagina que trabajas en dos proyectos en tu computador en Santiago: un sistema de facturación antiguo que necesita la librería <code>requests==2.28.0</code> y una aplicación nueva de análisis que exige <code>requests&gt;=2.32.0</code>. Si instalas todo en el Python global del sistema operativo, actualizar un proyecto rompe inmediatamente el otro. Un <strong>entorno virtual</strong> funciona como una <em>caja de herramientas aislada por proyecto</em>: guarda su propia copia del intérprete y de las librerías dentro de una carpeta local (<code>.venv/</code>) sin contaminar ningún otro trabajo.</p>

      <h2>1. Ciclo de vida de un entorno virtual con <code>venv</code> y <code>pip</code></h2>
      <p><strong>Aviso de entorno:</strong> en el navegador (Pyodide 0.26.4) no se ejecutan subprocesos reales de <code>venv</code> ni descargas de red con <code>pip</code>. Para ejecutar estos comandos de verdad, corre los siguientes pasos en la terminal de tu computador (salida real verificada en Python 3.12):</p>
      <pre><code># 1. Crear el entorno aislado en la carpeta .venv (ejecútalo en tu computador)
python3 -m venv .venv

# 2. Activar el entorno
# Linux / macOS:
source .venv/bin/activate
# Windows (PowerShell):
.venv\\Scripts\\Activate.ps1

# 3. Instalar paquetes y congelar versiones exactas
pip install requests==2.32.3
pip freeze &gt; requirements.txt</code></pre>
      <p>¿Cómo sabe Python desde qué carpeta importar los módulos cuando activas <code>.venv</code>? Modifica la lista <code>sys.path</code> para anteponer la carpeta <code>site-packages</code> del entorno virtual delante de la instalación global. Podemos comprobar esa mecánica real en Python 3.12 directamente aquí:</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente inspeccionamos cómo <code>sys.path</code> decide dónde buscar módulos y qué ocurre cuando intentamos importar un paquete que no está instalado en el entorno activo.</p>
      </details>

      <div class="code-playground" data-filename="inspeccion_entorno.py">
        <textarea class="code-editor" spellcheck="false">import sys

print("Versión activa:", f"{sys.version_info.major}.{sys.version_info.minor}")
print("¿Tiene sys.path entradas?:", len(sys.path) > 0)
print("Módulo estándar 'json' ya disponible:", "json" in sys.stdlib_module_names)</textarea>
      </div>

      <h3>Simulación interactiva de terminal (<code>venv</code> y <code>pip</code>)</h3>
      <p><em>Nota — Simulación:</em> el panel siguiente simula los comandos de terminal para practicar la secuencia sin salir del navegador; no ejecuta <code>pip</code> real en la red.</p>
      <div id="m15-venv-term" class="viz-card"></div>

      <h2>2. Especificadores de versiones y análisis de <code>requirements.txt</code></h2>
      <p>Instalar librerías sin fijar versiones (escribir solo <code>requests</code>) es una receta para el clásico «en mi máquina sí funciona»: seis meses después, una nueva versión mayor puede cambiar una función y romper tu proyecto. Por eso se usan especificadores explícitos: <code>==2.32.3</code> fija la versión exacta (reproducibilidad total en despliegues), <code>&gt;=2.31,&lt;3.0</code> acepta parches compatibles y <code>~=2.32.0</code> (<em>compatible release</em>) permite actualizaciones menores dentro de <code>2.32.x</code> sin saltar a <code>2.33</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Escribimos un analizador real en Python puro para leer un archivo <code>requirements.txt</code> ignorando comentarios (<code>#</code>) y líneas vacías. ¿Cuántas dependencias activas detectará?</p>
      </details>

      <div class="code-playground" data-filename="requisitos_parser.py">
        <textarea class="code-editor" spellcheck="false">contenido = '''# Dependencias de la cooperativa
requests==2.32.3
pydantic>=2.7.0,<3.0

# Solo desarrollo
pytest~=8.3.0
'''

def parsear_requisitos(texto):
    deps = []
    for linea in texto.splitlines():
        limpia = linea.strip()
        if not limpia or limpia.startswith("#"):
            continue
        deps.append(limpia)
    return deps

print("Dependencias:", parsear_requisitos(contenido))</textarea>
      </div>

      <h2>3. Errores reales: <code>ModuleNotFoundError</code> y conflictos de versiones</h2>
      <p>El error más frecuente de cualquier principiante al usar entornos virtuales es instalar un paquete dentro de <code>.venv</code> y luego ejecutar <code>python3 app.py</code> sin haber activado el entorno (o desde un editor apuntando al Python global). Python busca en el entorno equivocado y detiene la ejecución de inmediato con <code>ModuleNotFoundError</code>.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar activar el entorno virtual (<code>ModuleNotFoundError</code>)</div>
        <p>Cuando ejecutas un script con el intérprete global en lugar del de <code>.venv</code>, Python 3.12 lanza <code>ModuleNotFoundError: No module named 'paquete_inexistente'</code>. Comprueba siempre que tu terminal muestre el prefijo <code>(.venv)</code> o ejecuta explícitamente <code>.venv/bin/python</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_modulo_faltante.py" data-expected-error="ModuleNotFoundError">
        <textarea class="code-editor" spellcheck="false">import paquete_inexistente_demo</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: conflicto de versiones y subir <code>.venv/</code> a Git</div>
        <p>Si el paquete A exige <code>libreria&lt;2.0</code> y el paquete B exige <code>libreria&gt;=2.0</code>, <code>pip</code> reporta <code>ResolutionImpossible</code> (conflicto de dependencias). Además, <strong>nunca subas la carpeta <code>.venv/</code> a tu repositorio</strong>: pesa decenas de megabytes y depende de tu sistema operativo; versiona solo tus archivos de declaración (<code>pyproject.toml</code> o <code>requirements.txt</code>).</p>
      </div>

      <p>Piensa también en qué sucede cuando incorporas a una nueva persona al equipo o despliegas tu proyecto en un servidor remoto de integración continua. Con un entorno aislado y un archivo de dependencias versionado, reproducir exactamente el mismo ambiente toma dos comandos (<code>python3 -m venv .venv</code> e instalar desde el manifiesto), sin depender de qué versiones tenía instaladas la máquina anfitriona. En contraste, trabajar en el entorno global del sistema suele acumular decenas de paquetes huérfanos de proyectos pasados que terminan generando conflictos inexplicables semanas después. Como regla práctica: si el prompt de tu terminal no muestra el nombre del entorno activo, detente y actívalo antes de instalar nada. Para desactivar el entorno cuando termines de trabajar en ese proyecto, basta escribir <code>deactivate</code> en la misma terminal; si en algún momento el entorno queda corrupto, puedes borrar la carpeta <code>.venv/</code> completa y recrearla desde cero en segundos sin tocar una sola línea de tu código fuente. Ese aislamiento desechable es lo que permite experimentar con nuevas versiones de librerías con total tranquilidad. Adoptar <code>venv</code> como reflejo automático en cada repositorio nuevo evita conflictos costosos en producción.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 1</div>
        <p>Antes de empaquetar Mini Banco v3, definimos su política de entorno: Python <code>&gt;=3.12</code>, entorno local <code>.venv/</code> excluido de Git y cero dependencias externas obligatorias en ejecución (solo <code>pytest</code> y <code>mypy</code> como herramientas de desarrollo).</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué conviene crear un entorno virtual (<code>venv</code>) distinto para cada proyecto Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: venv no acelera la CPU; su propósito es el aislamiento de dependencias."><input type="radio" name="m15l1q1" value="a" /> Porque hace que el código se ejecute diez veces más rápido.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Aísla las versiones de paquetes de cada proyecto evitando conflictos globales."><input type="radio" name="m15l1q1" value="b" /> Para aislar las librerías y versiones de cada proyecto sin romper los demás.</label>
          <label class="quiz-option" data-feedback="Incorrecto: nunca debes subir .venv a Git; se versiona pyproject.toml o requirements.txt."><input type="radio" name="m15l1q1" value="c" /> Para subir toda la carpeta <code>.venv/</code> directamente a GitHub.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) Si un script intenta abrir <code>requirements.txt</code> y el archivo no existe, ¿qué excepción concreta lanza Python 3.12?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M14: abrir una ruta inexistente lanza FileNotFoundError."><input type="radio" name="m15l1q2" value="a" /> <code>FileNotFoundError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: ZeroDivisionError ocurre al dividir por cero."><input type="radio" name="m15l1q2" value="b" /> <code>ZeroDivisionError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre con claves ausentes en diccionarios."><input type="radio" name="m15l1q2" value="c" /> <code>KeyError</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Instalaste <code>requests</code> en <code>.venv</code>, pero al correr tu script obtienes <code>ModuleNotFoundError</code>. ¿Cuál es la causa más probable?</p>
          <label class="quiz-option" data-feedback="Incorrecto: requests funciona en Python 3.12 sin problema."><input type="radio" name="m15l1q3" value="a" /> Que <code>requests</code> no existe para Python 3.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los comentarios no impiden importar librerías."><input type="radio" name="m15l1q3" value="b" /> Que dejaste un comentario al inicio del archivo.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Estás ejecutando el Python global en vez del intérprete de .venv activado."><input type="radio" name="m15l1q3" value="c" /> Que ejecutaste el script sin activar el entorno virtual <code>.venv</code>.</label>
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
          <li>Un entorno virtual (<code>python3 -m venv .venv</code>) aísla las dependencias de cada proyecto.</li>
          <li>Usa especificadores explícitos (<code>==</code>, <code>&gt;=</code>, <code>~=</code>) para evitar roturas silenciosas.</li>
          <li><code>ModuleNotFoundError</code> suele indicar que olvidaste activar <code>.venv</code> antes de ejecutar.</li>
          <li>Nunca subas la carpeta <code>.venv/</code> a Git; versiona solo el manifiesto de dependencias.</li>
          <li>En el navegador <code>venv</code> y <code>pip</code> se simulan; ejecútalos en tu terminal local para proyectos reales.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m15-l2">Lección 2</a> organizarás un proyecto profesional como paquete y aprenderás a leer y validar <code>pyproject.toml</code> con <code>tomllib</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e15-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-2"></div>
`
  },
  {
    id: "m15-l2",
    title: "Lección 2. Estructura de proyecto y pyproject.toml",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m15-leccion-1">Entornos virtuales (M15-L1)</a> y <a href="#m14-leccion-4">pathlib (M14-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Organizar un repositorio Python con paquete (<code>__init__.py</code>), carpeta <code>tests/</code> y metadatos centralizados.</li>
            <li>Comparar <code>requirements.txt</code> frente al estándar moderno <code>pyproject.toml</code> (PEP 621).</li>
            <li>Leer y validar archivos <code>pyproject.toml</code> en Python 3.12 usando el módulo estándar <code>tomllib</code> y capturar <code>TOMLDecodeError</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 2: Estructura de proyecto y <code>pyproject.toml</code></h1>

      <p>Al principio de tu aprendizaje todo cabía en un archivo <code>programa.py</code>. Pero cuando tu aplicación crece —como Mini Banco, que ya tiene excepciones propias, cuentas, persistencia JSON y pruebas— meter 600 líneas en un solo archivo dificulta encontrar errores y colaborar con otras personas. La solución es estructurar tu repositorio como un <strong>paquete Python</strong> con responsabilidades separadas y un único archivo de configuración estándar: <strong><code>pyproject.toml</code></strong>.</p>

      <h2>1. Estructura profesional de un paquete Python</h2>
      <p>En Python, una carpeta con un archivo <code>__init__.py</code> se convierte en un <strong>paquete importable</strong>. El archivo <code>__init__.py</code> define qué clases y funciones expones como API pública (por ejemplo <code>from minibanco import CuentaBancaria, MiniBanco</code>) sin obligar a los usuarios a memorizar en qué subarchivo interno vive cada clase. Separar el código fuente (<code>minibanco/</code> o <code>src/minibanco/</code>) de las pruebas (<code>tests/</code>) y la documentación (<code>README.md</code>) evita importaciones accidentales y hace que herramientas como <code>pytest</code> y <code>mypy</code> descubran todo automáticamente.</p>

      <h3>Simulación interactiva: árbol de proyecto profesional</h3>
      <p><em>Nota — Simulación:</em> explora la estructura recomendada de carpetas y qué responsabilidad cumple cada archivo.</p>
      <div id="m15-proj-tree" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente creamos en el VFS un paquete real <code>minibanco_demo/</code> con <code>__init__.py</code> y <code>modelos.py</code>, y luego lo importamos con <code>from minibanco_demo import Dinero</code>. ¿Funcionará la importación directa desde el paquete?</p>
      </details>

      <div class="code-playground" data-vfs="true" data-filename="paquete_vfs_demo.py">
        <textarea class="code-editor" spellcheck="false">from pathlib import Path
import importlib

pkg = Path("minibanco_demo")
pkg.mkdir(exist_ok=True)
nl = chr(10)
(pkg / "modelos.py").write_text(nl.join(["class Dinero:", "    def __init__(self, m):", "        self.m = m", ""]), encoding="utf-8")
(pkg / "__init__.py").write_text(nl.join(["from .modelos import Dinero", "__all__ = ['Dinero']", ""]), encoding="utf-8")

importlib.invalidate_caches()
from minibanco_demo import Dinero
print("Importado desde paquete:", Dinero(5000).m)</textarea>
      </div>

      <h2>2. <code>requirements.txt</code> frente a <code>pyproject.toml</code></h2>
      <p>Durante años la comunidad repartía la configuración en media docena de archivos (<code>setup.py</code>, <code>requirements.txt</code>, <code>pytest.ini</code>, <code>.flake8</code>). Hoy el estándar oficial (PEP 518 y PEP 621) unifica todo en <code>pyproject.toml</code>:</p>
      <table>
        <thead>
          <tr><th scope="col">Aspecto</th><th scope="col"><code>requirements.txt</code></th><th scope="col"><code>pyproject.toml</code> (estándar actual)</th></tr>
        </thead>
        <tbody>
          <tr><td>Propósito principal</td><td>Lista plana de paquetes para <code>pip install -r</code></td><td>Metadatos del proyecto, dependencias y configuración de herramientas</td></tr>
          <tr><td>Dependencias opcionales (<code>dev</code>/<code>test</code>)</td><td>Requiere varios archivos (<code>requirements-dev.txt</code>)</td><td>Sección <code>[project.optional-dependencies]</code> en el mismo archivo</td></tr>
          <tr><td>Soporte en Python 3.12</td><td>Requiere parseo manual de texto</td><td>Lectura nativa con el módulo estándar <code>tomllib</code></td></tr>
          <tr><td>Uso recomendado hoy</td><td>Congelar versiones exactas en un despliegue</td><td>Fuente de verdad de cualquier paquete o aplicación moderna</td></tr>
        </tbody>
      </table>

      <h2>3. Leer y validar <code>pyproject.toml</code> con <code>tomllib</code> (Python 3.11+)</h2>
      <p>Desde Python 3.11 la biblioteca estándar incluye <code>tomllib</code>, que convierte un texto TOML en diccionarios y listas nativos de Python mediante <code>tomllib.loads(texto)</code> (o <code>tomllib.load(f)</code> abriendo el archivo en modo binario <code>"rb"</code>). Eso te permite escribir scripts reales de verificación de proyectos sin instalar librerías externas.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Parseamos el <code>pyproject.toml</code> de Mini Banco con <code>tomllib.loads()</code>. ¿Qué nombre, versión y dependencias de desarrollo devolverá el diccionario resultante?</p>
      </details>

      <div class="code-playground" data-filename="leer_pyproject.py">
        <textarea class="code-editor" spellcheck="false">import tomllib

toml_texto = '''
[project]
name = "minibanco"
version = "3.0.0"
requires-python = ">=3.12"
dependencies = []

[project.optional-dependencies]
dev = ["pytest>=8.0", "mypy>=1.10"]
'''

config = tomllib.loads(toml_texto)
print("Paquete:", config["project"]["name"], config["project"]["version"])
print("Python mínimo:", config["project"]["requires-python"])
print("Herramientas dev:", config["project"]["optional-dependencies"]["dev"])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: <code>pyproject.toml</code> mal formado (<code>tomllib.TOMLDecodeError</code>)</div>
        <p>Olvidar cerrar unas comillas o repetir una clave en la misma tabla hace que Python 3.12 lance <code>tomllib.TOMLDecodeError: Unterminated string</code> (o <code>Cannot overwrite a value</code>). Además, si usas <code>tomllib.load(f)</code> recuerda abrir el archivo en modo binario <code>"rb"</code>, nunca en modo texto <code>"r"</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_toml_invalido.py" data-expected-error="TOMLDecodeError">
        <textarea class="code-editor" spellcheck="false">import tomllib

roto = '''
[project]
name = "minibanco
version = "3.0.0"
'''
tomllib.loads(roto)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: nombrar un archivo propio igual que un módulo estándar</div>
        <p>Si creas un archivo llamado <code>json.py</code> o <code>logging.py</code> dentro de tu proyecto, Python importará tu archivo en lugar del módulo de la biblioteca estándar y fallará con errores confusos de <code>AttributeError</code>. Usa nombres propios de dominio dentro de tu paquete (por ejemplo <code>minibanco/persistencia.py</code>).</p>
      </div>

      <p>Otra ventaja decisiva de usar una estructura de paquete con <code>pyproject.toml</code> es la instalación en modo editable (<code>pip install -e ".[dev]"</code> en tu computador local): tu paquete queda importable desde cualquier carpeta de pruebas sin manipular manualmente <code>sys.path</code> ni copiar archivos entre directorios. Además, mantener <code>__all__</code> en <code>__init__.py</code> documenta de forma explícita qué símbolos forman parte de la interfaz pública estable y cuáles son detalles internos que puedes refactorizar libremente sin romper el código de terceros. Al validar el manifiesto con <code>tomllib</code> en tus scripts de automatización, aseguras que los metadatos y las dependencias de desarrollo nunca queden corruptos antes de publicar una nueva versión. Observa también cómo la tabla <code>[tool.pytest.ini_options]</code> o <code>[tool.mypy]</code> dentro del mismo <code>pyproject.toml</code> reemplaza antiguos archivos sueltos de configuración: cualquier integrante que clone el repositorio obtiene de inmediato las mismas reglas de pruebas, rutas de búsqueda y severidad de tipado sin configurar nada manualmente. Además, separar el código del paquete en una carpeta propia evita que scripts temporales en la raíz se importen por accidente durante las pruebas automatizadas y mantiene el repositorio limpio y profesional desde el primer commit. Recuerda también que en proyectos que se publican en PyPI o se instalan internamente en una empresa, <code>pyproject.toml</code> declara la tabla <code>[build-system]</code> indicando qué motor construye el paquete (como <code>setuptools</code> o <code>hatchling</code>), lo que permite empaquetar, versionar e instalar tu librería con un único comando estándar en cualquier sistema operativo sin escribir scripts de instalación artesanales. Mantener una estructura clara con carpeta de paquete, carpeta de pruebas separada y un manifiesto <code>pyproject.toml</code> validado con <code>tomllib</code> te prepara para colaborar en cualquier repositorio moderno de Python desde el primer día, reduciendo errores de configuración en tu equipo.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 2</div>
        <p>Definimos el manifiesto <code>pyproject.toml</code> oficial de <code>minibanco</code> versión <code>3.0.0</code> y organizamos el paquete en <code>minibanco/__init__.py</code>, <code>excepciones.py</code>, <code>cuentas.py</code> y <code>banco.py</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿En qué modo debes abrir un archivo al pasarlo a <code>tomllib.load(f)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: modo texto 'r' lanza TypeError en tomllib.load porque espera bytes."><input type="radio" name="m15l2q1" value="a" /> Modo texto <code>"r"</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! tomllib.load() exige un archivo abierto en modo binario 'rb' (y gestiona UTF-8 internamente)."><input type="radio" name="m15l2q1" value="b" /> Modo binario <code>"rb"</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: 'w' es escritura y borraría el archivo."><input type="radio" name="m15l2q1" value="c" /> Modo escritura <code>"w"</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) Si quisieras traducir un <code>tomllib.TOMLDecodeError</code> a una excepción propia <code>ConfigInvalidaError</code> sin perder la causa, ¿qué sintaxis usas?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M14: raise ConfigInvalidaError(...) from err preserva el TOMLDecodeError en __cause__."><input type="radio" name="m15l2q2" value="a" /> <code>raise ConfigInvalidaError("TOML roto") from err</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: except: pass ocultaría por completo el error de configuración."><input type="radio" name="m15l2q2" value="b" /> <code>except: pass</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: return None pierde la información de dónde falló el archivo TOML."><input type="radio" name="m15l2q2" value="c" /> <code>return None</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué ventaja central tiene <code>pyproject.toml</code> frente a mantener solo <code>requirements.txt</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: pyproject.toml no ejecuta código por sí solo; es un formato declarativo."><input type="radio" name="m15l2q3" value="a" /> Compila Python a código máquina automáticamente.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los entornos virtuales siguen siendo igual de necesarios."><input type="radio" name="m15l2q3" value="b" /> Elimina la necesidad de usar entornos virtuales.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Centraliza metadatos del paquete, dependencias principales, dependencias opcionales y configuración de herramientas en un estándar único."><input type="radio" name="m15l2q3" value="c" /> Unifica metadatos, dependencias principales/opcionales y configuración de herramientas en un solo estándar.</label>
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
          <li>Una carpeta con <code>__init__.py</code> organiza tu código como paquete importable con una API pública clara.</li>
          <li><code>pyproject.toml</code> (PEP 621) unifica metadatos, dependencias y configuración de herramientas.</li>
          <li>Usa <code>tomllib.loads()</code> o <code>tomllib.load(open(..., "rb"))</code> de la biblioteca estándar de Python 3.12.</li>
          <li>Un TOML mal formado lanza <code>tomllib.TOMLDecodeError</code>.</li>
          <li>Nunca llames a tus archivos igual que módulos estándar (<code>json.py</code>, <code>csv.py</code>, <code>logging.py</code>).</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m15-leccion-2">Lección 3</a> aplicarás un método sistemático de depuración con <code>f"{x=}"</code>, <code>assert</code>, <code>sys.settrace</code> y <code>pdb</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-m15-2-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-m15-2-2"></div>
`
  },
  {
    id: "m15-leccion-2",
    title: "Lección 3. Depuración (debugging)",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m14-leccion-1">Lectura de tracebacks (M14-L1)</a> y <a href="#m14-leccion-3">logging (M14-L4)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar el método científico de depuración: reproducir, aislar hipótesis, observar estado y confirmar corrección.</li>
            <li>Inspeccionar variables con <span lang="en">f-strings</span> de depuración (<code>f"{var=}"</code>), aserciones de invariantes (<code>assert</code>) y trazado con <code>sys.settrace</code>.</li>
            <li>Usar los comandos esenciales de <code>pdb</code> (<code>n</code>, <code>s</code>, <code>p</code>, <code>c</code>, <code>q</code>) en sesiones locales de Python 3.12.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 3: Depuración (<span lang="en">debugging</span>)</h1>

      <p>Cambiar líneas al azar esperando que el error desaparezca es la forma más lenta de depurar. Piensa en la depuración como el trabajo de un detective en una ferretería con un error de inventario: primero <strong>reproduces</strong> el fallo con el caso más pequeño posible, luego formulas una <strong>hipótesis</strong> sobre qué variable tiene un valor distinto al que crees, la <strong>compruebas</strong> inspeccionando el estado real y solo entonces corriges el código. Python incluye herramientas ligeras y potentes para observar cada paso sin adivinar.</p>

      <h2>1. Inspección rápida con <code>f"{x=}"</code> y trazado real con <code>sys.settrace</code></h2>
      <p>Desde Python 3.8 puedes escribir <code>f"{precio=}"</code> dentro de cualquier <span lang="en">f-string</span>: imprime automáticamente tanto el nombre de la expresión como su valor (<code>precio=4500</code>), evitando mensajes ambiguos como <code>print(4500)</code>. Y cuando quieres ver la secuencia exacta de llamadas y retornos de una función recursiva o compleja sin modificar su interior, la biblioteca estándar ofrece <code>sys.settrace</code>, el mismo motor interno sobre el que está construido el depurador <code>pdb</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Usamos <code>f"{subtotal=}"</code> y un trazador sencillo con <code>sys.settrace</code> sobre <code>calcular_total([1000, 2000])</code>. ¿Qué eventos <code>call</code> y <code>return</code> registrará la traza?</p>
      </details>

      <div class="code-playground" data-filename="debug_fstring_trace.py">
        <textarea class="code-editor" spellcheck="false">import sys

eventos = []

def trazador(frame, evento, arg):
    if frame.f_code.co_name == "calcular_total" and evento in ("call", "return"):
        eventos.append((evento, arg))
    return trazador

def calcular_total(precios, tasa=0.19):
    subtotal = sum(precios)
    iva = round(subtotal * tasa)
    print(f"Inspección -> {subtotal=}, {iva=}")
    return subtotal + iva

sys.settrace(trazador)
res = calcular_total([1000, 2000])
sys.settrace(None)
print("Resultado:", res)
print("Traza real (sys.settrace):", eventos)</textarea>
      </div>

      <h3>Simulación interactiva: depurador visual y detective de bugs</h3>
      <p><em>Nota — Simulación:</em> estos dos paneles simulan la ejecución paso a paso y el análisis de bugs en el navegador.</p>
      <div id="m15-visual-debugger" class="viz-card"></div>
      <div id="m15-bug-detective" class="viz-card"></div>

      <h2>2. Depuración interactiva con <code>breakpoint()</code> y <code>pdb</code> (en tu computador)</h2>
      <p><strong>Aviso de entorno:</strong> <code>pdb</code> espera comandos interactivos desde una terminal real, por lo que no se ejecuta de forma interactiva dentro del navegador. En tu computador con Python 3.12, coloca <code>breakpoint()</code> en la línea sospechosa y ejecuta tu script; la salida real de una sesión en Python 3.12 luce así:</p>
      <pre><code># Salida real copiada de Python 3.12 (ejecútalo en tu computador)
&gt; caja.py(4)aplicar_descuento()
-&gt; return precio - descuento
(Pdb) p precio, descuento
(10000, 1500)
(Pdb) n
--Return--
&gt; caja.py(4)aplicar_descuento()-&gt;8500
(Pdb) c</code></pre>
      <p>Cinco comandos de <code>pdb</code> cubren el 90 % de las sesiones: <code>n</code> (<em>next</em>, siguiente línea), <code>s</code> (<em>step</em>, entrar a la función llamada), <code>p expr</code> (<em>print</em>, evaluar una expresión), <code>l</code> (<em>list</em>, ver el código alrededor) y <code>c</code> (<em>continue</em>, seguir hasta el siguiente punto de ruptura).</p>

      <h2>3. Aserciones (<code>assert</code>) para detectar estados imposibles</h2>
      <p>La sentencia <code>assert condicion, "mensaje"</code> verifica una <strong>invariante interna</strong> que nunca debería ser falsa si tu código está bien programado. Cuando falla, Python 3.12 lanza <code>AssertionError</code> con el mensaje indicado. Regla crucial: <strong>nunca uses <code>assert</code> para validar datos externos del usuario o permisos</strong>, porque ejecutar Python con la bandera de optimización <code>python3 -O</code> desactiva por completo todas las sentencias <code>assert</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ejecutamos <code>calcular_margen(1000, 1200)</code> donde una aserción exige <code>costo &lt;= venta</code>. ¿Qué excepción y mensaje exacto produce Python 3.12?</p>
      </details>

      <div class="code-playground" data-filename="error_assert.py" data-expected-error="AssertionError">
        <textarea class="code-editor" spellcheck="false">def calcular_margen(venta, costo):
    assert costo <= venta, f"Invariante rota: {costo=} > {venta=}"
    return venta - costo

calcular_margen(1000, 1200)</textarea>
      </div>

      <div class="code-playground" data-filename="debug_invariante_ok.py">
        <textarea class="code-editor" spellcheck="false">def promedio_seguro(valores):
    if not valores:
        raise ValueError("La lista no puede estar vacía")
    total = sum(valores)
    assert len(valores) > 0, "Longitud positiva garantizada"
    return round(total / len(valores), 2)

print("Promedio:", promedio_seguro([10, 20, 35]))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>assert</code> para validar entradas de usuario</div>
        <p>Si validas un retiro bancario con <code>assert monto &gt; 0</code> y en producción alguien lanza el servidor con <code>python3 -O</code>, la validación desaparece por completo y permite retiros negativos. Usa siempre <code>if monto &lt;= 0: raise MontoInvalidoError(...)</code> para reglas de negocio.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir <code>assert (condicion, "mensaje")</code> con paréntesis</div>
        <p>En Python, <code>assert (False, "error")</code> evalúa una <strong>tupla no vacía</strong>, que siempre es verdadera (<code>True</code>), por lo que la aserción jamás falla (Python 3.12 emite un <code>SyntaxWarning</code>). Nunca rodees la condición y el mensaje juntos con paréntesis.</p>
      </div>

      <p>Una técnica especialmente efectiva cuando un error parece aparecer solo con archivos grandes o listas largas es la <strong>búsqueda binaria de bugs</strong>: reduce la entrada a la mitad hasta encontrar el caso mínimo que todavía reproduce el fallo. Una vez aislado ese ejemplo mínimo, combinas <code>f"{variable=}"</code> o una sesión breve de <code>pdb</code> para contrastar tu modelo mental con los valores reales en memoria. Cuando detectes la causa raíz, corrige el defecto y transforma ese mismo caso mínimo en una prueba automatizada permanente para garantizar que el bug nunca regrese en una futura refactorización. Recuerda también aprovechar los mensajes de <code>AssertionError</code> con contexto claro (por ejemplo <code>assert saldo &gt;= 0, f"Invariante rota: {saldo=}"</code>): cuando una suposición interna falla durante el desarrollo, un mensaje descriptivo te muestra los valores exactos en el instante del fallo sin tener que volver a ejecutar todo el programa bajo un depurador. Combinar reproducción mínima, <code>f"{x=}"</code>, <code>sys.settrace</code>/<code>pdb</code> y pruebas de regresión convierte la depuración en un proceso predecible y sereno. Conviene también acostumbrarse a revisar primero los supuestos más simples: tipos recibidos, signos de operaciones, límites de índices y casos vacíos, porque la mayoría de los errores reales se esconden justo en esas fronteras. Un buen hábito profesional consiste en comprobar esos límites antes de dar por resuelta cualquier incidencia.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 3</div>
        <p>Definimos las invariantes internas de <code>MiniBanco</code>: las validaciones de entrada usan siempre <code>MontoInvalidoError</code> / <code>SaldoInsuficienteError</code> (nunca <code>assert</code>), y usamos <code>f"{saldo=}"</code> y trazas estructuradas para investigar bugs sin editar datos reales.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. ¿Por qué NO debes usar <code>assert monto &gt; 0</code> para validar datos ingresados por un usuario en producción?</p>
          <label class="quiz-option" data-feedback="Incorrecto: assert sí funciona en Python 3.12, el problema ocurre con la bandera -O."><input type="radio" name="m15l3q1" value="a" /> Porque <code>assert</code> fue eliminado en Python 3.12.</label>
          <label class="quiz-option" data-feedback="Incorrecto: assert no imprime la contraseña del usuario."><input type="radio" name="m15l3q1" value="b" /> Porque imprime automáticamente todas las variables locales.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Al ejecutar Python con -O (modo optimizado), todas las sentencias assert se omiten por completo."><input type="radio" name="m15l3q1" value="c" /> Porque ejecutar <code>python3 -O</code> elimina todas las sentencias <code>assert</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) Si estás depurando un servicio en producción y quieres dejar trazas que puedas encender o apagar por nivel sin editar el código, ¿qué herramienta usas?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M14: logging con nivel DEBUG/INFO permite activar diagnóstico sin tocar el código fuente."><input type="radio" name="m15l3q2" value="a" /> El módulo <code>logging</code> con niveles <code>DEBUG</code> / <code>INFO</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: breakpoint() detendría un servidor en producción esperando teclado."><input type="radio" name="m15l3q2" value="b" /> Dejar llamadas a <code>breakpoint()</code> activas en producción.</label>
          <label class="quiz-option" data-feedback="Incorrecto: print() no tiene niveles ni redirección configurable."><input type="radio" name="m15l3q2" value="c" /> Decenas de <code>print()</code> sueltos.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Qué produce exactamente <code>x = 42; print(f"{x=}")</code> en Python 3.12?</p>
          <label class="quiz-option" data-feedback="Incorrecto: la sintaxis '=' dentro de un f-string incluye el nombre de la variable y el signo '='."><input type="radio" name="m15l3q3" value="a" /> <code>42</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Muestra el nombre de la expresión seguido de '=' y su representación: x=42."><input type="radio" name="m15l3q3" value="b" /> <code>x=42</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: es una característica válida desde Python 3.8."><input type="radio" name="m15l3q3" value="c" /> <code>SyntaxError</code></label>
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
          <li>Depura con método: reproduce en pequeño, formula una hipótesis, verifica el estado y corrige.</li>
          <li><code>f"{variable=}"</code> imprime nombre y valor al instante; <code>sys.settrace</code> traza llamadas y retornos.</li>
          <li><code>breakpoint()</code> abre <code>pdb</code> en tu computador local (<code>n</code>, <code>s</code>, <code>p</code>, <code>l</code>, <code>c</code>).</li>
          <li>Usa <code>assert</code> solo para invariantes internas, nunca para validar datos de usuarios ni con paréntesis de tupla.</li>
          <li>Al terminar de corregir un bug, convierte el caso que lo reprodujo en una prueba automatizada.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m15-leccion-3">Lección 4</a> documentarás contratos con <em>type hints</em> y comprobarás qué hace y qué no hace Python con ellos.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e15-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-4"></div>
`
  },
  {
    id: "m15-leccion-3",
    title: "Lección 4. Anotaciones de tipos (type hints)",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-l5">Protocol (M13-L5)</a> y <a href="#m13-leccion-4">Dataclasses (M13-L6)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Escribir anotaciones de tipos modernas de Python 3.10+ (<code>list[int]</code>, <code>dict[str, int]</code>, <code>int | None</code>).</li>
            <li>Explicar por qué Python <strong>no</strong> valida tipos en tiempo de ejecución y qué papel cumplen verificadores estáticos como <code>mypy</code>.</li>
            <li>Inspeccionar anotaciones en tiempo de ejecución mediante <code>typing.get_type_hints()</code> y <code>inspect.signature()</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 4: Anotaciones de tipos (<span lang="en">type hints</span>)</h1>

      <p>Piensa en una anotación de tipo como un <strong>comentario estructurado que otra herramienta puede comprobar automáticamente antes de ejecutar tu código</strong>. Cuando lees <code>def transferir(origen: str, destino: str, monto: int) -&gt; bool:</code>, sabes en un segundo qué recibe y qué devuelve la función sin abrir su implementación. En Python 3.10+ ya no necesitas importar <code>List</code>, <code>Dict</code> ni <code>Optional</code> para lo cotidiano: puedes usar directamente <code>list[int]</code>, <code>dict[str, float]</code> y el operador unión <code>str | None</code>.</p>

      <h2>1. Sintaxis moderna y tipos avanzados de <code>typing</code></h2>
      <p>Además de los genéricos nativos (<code>list[T]</code>, <code>dict[K, V]</code>, <code>tuple[int, str]</code>) y la unión <code>A | B</code>, el módulo <code>typing</code> aporta herramientas muy expresivas: <code>Callable[[int], int]</code> para funciones pasadas como argumento, <code>Literal["deposito", "retiro"]</code> para restringir valores exactos permitidos y <code>TypedDict</code> para describir la forma exacta de un diccionario con claves fijas. Evita abusar de <code>Any</code>: poner <code>Any</code> en todos los parámetros desactiva por completo la ayuda del verificador estático.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente anotamos dos funciones con sintaxis moderna e inspeccionamos sus metadatos reales usando <code>typing.get_type_hints()</code>. ¿Qué diccionario devolverá para <code>aplicar_impuesto</code>?</p>
      </details>

      <div class="code-playground" data-filename="type_hints_inspeccion.py">
        <textarea class="code-editor" spellcheck="false">from typing import Callable, Literal, get_type_hints

def aplicar_impuesto(monto: int, tasa: float = 0.19) -> int:
    return round(monto * (1 + tasa))

def operar(valor: int, fn: Callable[[int], int], modo: Literal["neto", "bruto"]) -> int:
    return fn(valor) if modo == "bruto" else valor

print("Hints:", get_type_hints(aplicar_impuesto))
print("Resultado:", operar(1000, aplicar_impuesto, "bruto"))</textarea>
      </div>

      <h3>Simulación interactiva: verificador estático de tipos</h3>
      <p><em>Nota — Simulación:</em> <code>mypy</code> no está instalado en Pyodide; este widget simula las alertas estáticas que verías en tu computador al correr <code>mypy minibanco/</code>.</p>
      <div id="m15-type-checker" class="viz-card"></div>

      <h2>2. Lo más importante: Python NO verifica tipos en tiempo de ejecución</h2>
      <p>Esta es la confusión número uno sobre los <em><span lang="en">type hints</span></em>: anotar <code>def duplicar(n: int) -&gt; int:</code> <strong>NO impide</strong> que alguien llame a <code>duplicar("hola")</code> en tiempo de ejecución. El intérprete de Python guarda las anotaciones en el atributo <code>__annotations__</code>, pero ejecuta la función con tipado dinámico exactamente igual que antes. Quien detecta el error <code>Argument 1 to "duplicar" has incompatible type "str"; expected "int"</code> antes de desplegar es un <strong>verificador estático</strong> externo como <code>mypy</code> o <code>pyright</code> ejecutado en tu editor o en CI.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Llamamos a <code>duplicar("hola")</code> aunque el parámetro está anotado como <code>n: int</code>. ¿Lanzará <code>TypeError</code> o devolverá <code>"holahola"</code>?</p>
      </details>

      <div class="code-playground" data-filename="hints_no_en_runtime.py">
        <textarea class="code-editor" spellcheck="false">def duplicar(n: int) -> int:
    return n * 2

# Python NO bloquea la llamada aunque el tipo no coincida con la anotación:
print("Llamada con int:", duplicar(5))
print("Llamada con str (pasa en runtime!):", duplicar("hola"))
print("Anotaciones guardadas:", duplicar.__annotations__)</textarea>
      </div>

      <h2>3. Inspección programática con <code>get_type_hints()</code> y verificación manual</h2>
      <p>Aunque Python no impone las anotaciones automáticamente, bibliotecas como <code>pydantic</code>, <code>FastAPI</code> y tus propias herramientas de validación leen esos metadatos usando <code>typing.get_type_hints(fn)</code> e <code>inspect.signature(fn)</code>. Así puedes verificar en pruebas que tu API pública esté completamente anotada o construir validadores puntuales en la frontera del sistema.</p>

      <div class="code-playground" data-filename="validar_firma_inspect.py">
        <textarea class="code-editor" spellcheck="false">import inspect
from typing import get_type_hints

def buscar_cuenta(cuentas: dict[str, int], titular: str) -> int | None:
    return cuentas.get(titular)

firma = inspect.signature(buscar_cuenta)
hints = get_type_hints(buscar_cuenta)
print("Parámetros:", list(firma.parameters.keys()))
print("Retorno anotado:", hints["return"])</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: creer que anotar <code>monto: int</code> sustituye la validación de negocio</div>
        <p>Como Python ignora las anotaciones al ejecutar, nunca elimines tus comprobaciones de invariantes (<code>if monto &lt;= 0: raise MontoInvalidoError(...)</code>) confiando en que el <em><span lang="en">type hint</span></em> protegerá la función frente a entradas externas o JSON malformados.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>Any</code> en todas partes o anotar <code>list</code> sin tipo interno</div>
        <p>Escribir <code>def total(items: list) -&gt; Any:</code> le impide a <code>mypy</code> detectar errores dentro de la lista o en el valor devuelto. Especifica siempre el tipo de los elementos (<code>list[int]</code>) y el tipo concreto de retorno (<code>int</code> o <code>int | None</code>).</p>
      </div>

      <p>¿Conviene anotar absolutamente todas las variables locales de una función? En la práctica, el mayor retorno de inversión está en anotar las <strong>fronteras públicas</strong>: parámetros y tipos de retorno de funciones, métodos de clases y campos de dataclasses. Dentro del cuerpo de la función, los verificadores estáticos como <code>mypy</code> y <code>pyright</code> suelen inferir automáticamente el tipo de las variables locales a partir de la expresión asignada (solo necesitas anotar una variable local cuando empieza vacía, por ejemplo <code>movimientos: list[str] = []</code>). Así obtienes autocompletado preciso en tu editor y detección temprana de errores sin llenar el código de ruido innecesario.</p>
      <p>Recuerda además que en proyectos reales que se ejecutan en equipos grandes, ejecutar <code>mypy</code> dentro de la integración continua (CI) convierte los <em><span lang="en">type hints</span></em> en una red de seguridad automática junto a las pruebas unitarias: antes de fusionar un cambio a <code>main</code>, el verificador confirma que ningún módulo llama a <code>transferir()</code> pasando una cadena donde se esperaba un entero. Otro caso práctico habitual al anotar funciones que reciben colecciones de solo lectura es preferir <code>Sequence[int]</code> o <code>Iterable[int]</code> (de <code>collections.abc</code>) en lugar de <code>list[int]</code> cuando tu función no necesita mutar la colección: así aceptas listas, tuplas y generadores sin perder seguridad de tipos. Y cuando una clase todavía está definiéndose y un método se referencia a sí misma (como <code>def __add__(self, otro: "Dinero") -&gt; "Dinero":</code>), escribir el nombre entre comillas o añadir <code>from __future__ import annotations</code> al inicio del archivo resuelve la referencia adelantada limpiamente en Python 3.12. Al combinar <em><span lang="en">type hints</span></em> claros en tus firmas públicas con herramientas como <code>mypy</code> en tu computador local, transformas documentación que antes quedaba desactualizada en contratos vivos que se comprueban automáticamente cada vez que modificas un archivo del repositorio. Además, cuanto más explícitas sean las anotaciones en tus funciones y clases públicas, más rápido entenderán el proyecto quienes se sumen al equipo meses después y menos errores silenciosos de tipo se colarán en tus integraciones diarias de código en producción.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 4</div>
        <p>Anotamos toda la API pública de <code>CuentaBancaria</code> y <code>MiniBanco</code> con tipos modernos (<code>titular: str</code>, <code>saldo: int = 0</code>, <code>moneda: str = "CLP"</code>, <code>-&gt; None</code>, <code>-&gt; int</code>) verificables con <code>typing.get_type_hints()</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Si defines <code>def doble(x: int) -&gt; int: return x * 2</code> y ejecutas <code>doble("ab")</code>, ¿qué ocurre en Python 3.12?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python no valida type hints en tiempo de ejecución."><input type="radio" name="m15l4q1" value="a" /> Lanza <code>TypeError</code> automáticamente.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Devuelve 'abab' porque Python ignora los type hints en runtime; para atraparlo antes se usa mypy o pyright."><input type="radio" name="m15l4q1" value="b" /> Devuelve <code>"abab"</code> porque los <em><span lang="en">type hints</span></em> no se aplican en tiempo de ejecución.</label>
          <label class="quiz-option" data-feedback="Incorrecto: las anotaciones son sintaxis válida y nunca producen SyntaxError al llamar."><input type="radio" name="m15l4q1" value="c" /> Lanza <code>SyntaxError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) ¿Cuál es la anotación moderna correcta para una función que recibe una fecha <code>datetime</code> y puede devolver un <code>dict[str, str]</code> o <code>None</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! En Python 3.10+ se usa dict[str, str] | None directamente."><input type="radio" name="m15l4q2" value="a" /> <code>def convertir(fecha: datetime) -&gt; dict[str, str] | None:</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: Any oculta completamente el tipo real de retorno."><input type="radio" name="m15l4q2" value="b" /> <code>def convertir(fecha: Any) -&gt; Any:</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: dict[str] omite el tipo de los valores y None no puede ir sin |."><input type="radio" name="m15l4q2" value="c" /> <code>def convertir(fecha) -&gt; dict[str], None:</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué función de la biblioteca estándar permite leer en tiempo de ejecución las anotaciones resueltas de una función?</p>
          <label class="quiz-option" data-feedback="Incorrecto: tomllib lee archivos TOML."><input type="radio" name="m15l4q3" value="a" /> <code>tomllib.loads()</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: sys.settrace registra eventos de ejecución."><input type="radio" name="m15l4q3" value="b" /> <code>sys.settrace()</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! typing.get_type_hints(fn) devuelve un diccionario con los tipos de cada parámetro y de 'return'."><input type="radio" name="m15l4q3" value="c" /> <code>typing.get_type_hints()</code></label>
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
          <li>Usa sintaxis moderna 3.10+: <code>list[int]</code>, <code>dict[str, int]</code> y <code>int | None</code>.</li>
          <li>Python no impone los <em><span lang="en">type hints</span></em> en tiempo de ejecución; sirven para documentación, editores y verificadores estáticos (<code>mypy</code>/<code>pyright</code>).</li>
          <li><code>Callable</code>, <code>Literal</code> y <code>TypedDict</code> expresan contratos precisos sin caer en <code>Any</code>.</li>
          <li><code>typing.get_type_hints()</code> e <code>inspect.signature()</code> permiten inspeccionar anotaciones en <span lang="en">runtime</span>.</li>
          <li>Nunca reemplaces validaciones de negocio (<code>ValueError</code>/excepciones propias) por simples anotaciones de tipo.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m15-leccion-4">Lección 5</a> dominarás el modelo de pruebas estilo <code>pytest</code>: funciones <code>test_*</code>, <code>assert</code> limpio, parametrización y <em>fixtures</em>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e15-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-6"></div>
`
  },
  {
    id: "m15-leccion-4",
    title: "Lección 5. pytest, el estándar actual",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m10-leccion-1">Pruebas con unittest (M10-L1)</a> y <a href="#m14-leccion-2">Contextos (M14-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Escribir pruebas concisas estilo <code>pytest</code> usando funciones <code>test_*</code> y <code>assert</code> sin clases repetitivas.</li>
            <li>Verificar excepciones esperadas, parametrizar múltiples casos de prueba y preparar datos limpios con <em>fixtures</em>.</li>
            <li>Distinguir qué cubre un mini-ejecutor estándar en el navegador y qué añade el <code>pytest</code> real en tu computador.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 5: pytest, el estándar actual</h1>

      <p>En el Módulo 10 aprendiste a escribir pruebas unitarias con <code>unittest.TestCase</code>, creando una clase y memorizando <code>assertEqual</code>, <code>assertTrue</code> y <code>assertRaises</code>. Piensa en una prueba automatizada como un <strong>revisor incansable que verifica cada cambio antes de llegar a los usuarios</strong>. En la industria actual, la gran mayoría de los proyectos Python utilizan <strong><code>pytest</code></strong> porque elimina toda esa ceremonia: escribes funciones simples que empiezan por <code>test_</code> y usas el <code>assert</code> nativo de Python.</p>

      <h2>1. Modelo mental real de <code>pytest</code> (con mini-ejecutor en biblioteca estándar)</h2>
      <p><strong>Aviso de entorno:</strong> <code>pytest</code> es un paquete externo que no viene instalado en Pyodide 0.26.4. Para que puedas experimentar su <strong>modelo mental real</strong> (descubrimiento automático de funciones <code>test_*</code>, evaluación de <code>assert</code> simples y reporte detallado de <code>AssertionError</code> con valor esperado frente a obtenido), aquí usamos un mini-ejecutor de 15 líneas en Python estándar. La diferencia con el <code>pytest</code> real en tu computador (<code>pip install pytest</code> y luego <code>pytest -v</code>) es que <code>pytest</code> real además reescribe el AST de cada <code>assert</code> para mostrar diferencias ricas sin escribir mensajes manuales, descubre archivos <code>test_*.py</code> en carpetas y gestiona plugins y <em>fixtures</em> por inyección automática.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ejecutamos nuestro mini-ejecutor sobre tres funciones <code>test_*</code> (dos pasan y una falla a propósito para mostrar el reporte esperado vs obtenido). ¿Cuál será el resumen final de pruebas pasadas y falladas?</p>
      </details>

      <div class="code-playground" data-filename="mini_pytest_runner.py">
        <textarea class="code-editor" spellcheck="false">def aplicar_descuento(precio: int, pct: int) -> int:
    return round(precio * (100 - pct) / 100)

def test_descuento_diez():
    obtenido = aplicar_descuento(10000, 10)
    assert obtenido == 9000, f"esperado=9000, obtenido={obtenido}"

def test_descuento_cero():
    obtenido = aplicar_descuento(5000, 0)
    assert obtenido == 5000, f"esperado=5000, obtenido={obtenido}"

def test_fallo_demostrativo():
    obtenido = aplicar_descuento(10000, 20)
    assert obtenido == 7500, f"esperado=7500, obtenido={obtenido}"

def ejecutar_pruebas(espacio):
    ok, fail = 0, 0
    for nombre, fn in sorted(espacio.items()):
        if nombre.startswith("test_") and callable(fn):
            try:
                fn()
                print(f"PASS {nombre}")
                ok += 1
            except AssertionError as err:
                print(f"FAIL {nombre} -> AssertionError: {err}")
                fail += 1
    print(f"Resumen: {ok} pasaron, {fail} fallaron")

ejecutar_pruebas(globals())</textarea>
      </div>

      <h3>Simulación interactiva de salida de <code>pytest</code></h3>
      <p><em>Nota — Simulación:</em> observa cómo se ve la salida coloreada y las opciones de <code>pytest</code> en una terminal local.</p>
      <div id="m15-pytest-demo" class="viz-card"></div>

      <h2>2. Verificar excepciones, parametrización y <em>fixtures</em></h2>
      <p>En <code>pytest</code> real verificas excepciones con <code>with pytest.raises(MontoInvalidoError):</code> (equivalente directo al administrador de contexto que construiste en el Módulo 14). Para evitar copiar y pegar cinco pruebas casi iguales, usas <code>@pytest.mark.parametrize("entrada,esperado", [...])</code>, y para entregar datos frescos y aislados a cada prueba usas <em>fixtures</em> (funciones fábrica que crean un objeto limpio cada vez para que una prueba nunca contamine a la siguiente).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Construimos un gestor <code>exigir_error(TipoError)</code> con <code>@contextmanager</code> (el mismo mecanismo interno de <code>pytest.raises</code>) y ejecutamos una tabla parametrizada de 3 casos. ¿Pasarán todos?</p>
      </details>

      <div class="code-playground" data-filename="raises_y_parametrize.py">
        <textarea class="code-editor" spellcheck="false">from contextlib import contextmanager

@contextmanager
def exigir_error(tipo_esperado):
    try:
        yield
    except tipo_esperado:
        return
    raise AssertionError(f"No se lanzó {tipo_esperado.__name__}")

def dividir(a: int, b: int) -> float:
    if b == 0:
        raise ZeroDivisionError("División por cero")
    return a / b

casos = [(10, 2, 5.0), (9, 3, 3.0), (0, 5, 0.0)]
for a, b, esp in casos:
    assert dividir(a, b) == esp

with exigir_error(ZeroDivisionError):
    dividir(10, 0)
print("Parametrización y verificación de excepciones: OK")</textarea>
      </div>

      <h2>3. Errores reales: <code>AssertionError</code> y pruebas que pasan por casualidad</h2>
      <p>Un peligro silencioso al escribir pruebas es crear una prueba que pasa incluso cuando el código está roto (por ejemplo, olvidar el <code>assert</code>, escribir <code>assert True</code> o probar solo el caso trivial <code>0 + 0 == 0</code>). Una buena suite de pruebas debe <strong>fallar</strong> cuando introduces un defecto deliberado (un <em>mutante</em>) en la función probada.</p>

      <div class="code-playground" data-filename="error_assertion_real.py" data-expected-error="AssertionError">
        <textarea class="code-editor" spellcheck="false">esperado = 9000
obtenido = 8500
assert obtenido == esperado, f"esperado={esperado}, obtenido={obtenido}"</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: prueba que pasa por casualidad (sin <code>assert</code> o caso débil)</div>
        <p>Si una función <code>test_retiro()</code> llama a <code>cuenta.retirar(500)</code> pero olvida escribir <code>assert cuenta.saldo == 500</code>, la prueba saldrá en verde aunque <code>retirar()</code> no haya restado nada. Comprueba siempre que tus pruebas fallen ante una implementación defectuosa.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: compartir un objeto mutable entre pruebas sin fixture fresca</div>
        <p>Si dos funciones <code>test_*</code> modifican la misma instancia global de <code>MiniBanco</code>, el resultado dependerá del orden de ejecución. Usa siempre una función fábrica (o <code>@pytest.fixture</code> en local) que devuelva una instancia nueva por cada prueba.</p>
      </div>

      <p>Cuando traslades este flujo a tu computador real con <code>pytest</code> instalado dentro de <code>.venv</code>, notarás tres comodidades adicionales que complementan lo que acabas de practicar: primero, puedes filtrar pruebas por palabra clave con <code>pytest -k transferencia</code> para ejecutar solo el subconjunto en el que estás trabajando; segundo, la bandera <code>pytest -x</code> detiene la ejecución en el primer fallo para enfocarte de inmediato; y tercero, puedes definir <em>fixtures</em> reutilizables en un archivo especial <code>tests/conftest.py</code> que <code>pytest</code> inyecta automáticamente por nombre de parámetro en cualquier función <code>test_*</code> del repositorio. Sin embargo, el corazón metodológico es exactamente el mismo que practicaste aquí: pruebas pequeñas, independientes, deterministas y capaces de detectar mutantes. Al organizar un proyecto real con <code>pytest</code>, conviene reflejar en <code>tests/</code> la misma estructura del paquete principal (por ejemplo <code>tests/test_cuentas.py</code> y <code>tests/test_banco.py</code>) y elegir nombres de pruebas que describan el comportamiento esperado como una frase clara (<code>test_retiro_sin_fondos_lanza_error</code>). Cuando una prueba falla meses después, ese nombre te explica de inmediato qué contrato de negocio se rompió sin tener que leer treinta líneas de preparación. Recuerda ejecutar toda tu suite antes de cada commit y mantener cada prueba rápida y determinista para que correrlas sea un hábito natural y no un obstáculo. Esa confianza es la que te permite refactorizar sin miedo.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 5</div>
        <p>Escribimos las funciones <code>test_*</code> para <code>CuentaBancaria</code> y <code>MiniBanco</code> con una fábrica de datos frescos y verificación de <code>SaldoInsuficienteError</code>, comprobando que fallen ante mutantes.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Qué convención de nombres usa <code>pytest</code> por defecto para descubrir funciones de prueba?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Descubre funciones que comienzan con test_ dentro de archivos test_*.py o *_test.py."><input type="radio" name="m15l5q1" value="a" /> Funciones cuyo nombre empieza por <code>test_</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: check_ no es descubierto automáticamente por defecto."><input type="radio" name="m15l5q1" value="b" /> Funciones cuyo nombre empieza por <code>check_</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: en pytest no hace falta heredar de unittest.TestCase."><input type="radio" name="m15l5q1" value="c" /> Solo métodos dentro de subclases de <code>TestCase</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M14) ¿Qué mecanismo del Módulo 14 permite implementar <code>with exigir_error(ValueError):</code> igual que <code>pytest.raises</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: csv.DictReader lee tablas CSV."><input type="radio" name="m15l5q2" value="a" /> <code>csv.DictReader</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M14: un administrador de contexto (@contextmanager o __enter__/__exit__) envuelve el bloque with y verifica la excepción."><input type="radio" name="m15l5q2" value="b" /> Un administrador de contexto (<code>@contextmanager</code> o <code>__enter__</code>/<code>__exit__</code>).</label>
          <label class="quiz-option" data-feedback="Incorrecto: logging emite mensajes pero no captura excepciones de un bloque with."><input type="radio" name="m15l5q2" value="c" /> <code>logging.basicConfig</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Cómo sabes con certeza que tu suite de pruebas realmente protege contra regresiones y no pasa solo por casualidad?</p>
          <label class="quiz-option" data-feedback="Incorrecto: correr la misma prueba vacía diez veces no añade cobertura real."><input type="radio" name="m15l5q3" value="a" /> Ejecutándola diez veces seguidas.</label>
          <label class="quiz-option" data-feedback="Incorrecto: assert True siempre pasa sin probar el código."><input type="radio" name="m15l5q3" value="b" /> Añadiendo <code>assert True</code> al final de cada función.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Introducir un cambio erróneo (mutante) en la implementación debe hacer que al menos una prueba falle."><input type="radio" name="m15l5q3" value="c" /> Verificando que falla cuando introduces un defecto (mutante) en la implementación.</label>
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
          <li><code>pytest</code> simplifica las pruebas a funciones <code>test_*</code> con <code>assert</code> nativos.</li>
          <li>Usa gestores de contexto (<code>pytest.raises</code>) para comprobar que se lancen las excepciones esperadas.</li>
          <li>Parametrizar pruebas evita copiar y pegar casos similares y cubre bordes con claridad.</li>
          <li>Las <em>fixtures</em> entregan datos limpios y aislados a cada prueba.</li>
          <li>Una prueba útil debe pasar con la implementación correcta y fallar ante mutantes defectuosos.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m15-leccion-5">Lección 6</a> aprenderás el flujo profesional de control de versiones con Git, <code>.gitignore</code> y resolución de conflictos.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e15-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-9"></div>
`
  },
  {
    id: "m15-leccion-5",
    title: "Lección 6. Git y GitHub (con simulador)",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m15-l2">Estructura de proyecto (M15-L2)</a> y <a href="#m15-leccion-4">Pruebas estilo pytest (M15-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar las tres áreas de Git (Working Directory, Staging Area y Repositorio) y el ciclo <code>add → commit → branch → merge</code>.</li>
            <li>Escribir un archivo <code>.gitignore</code> correcto para proyectos Python y comprobar qué rutas excluye usando <code>fnmatch</code>.</li>
            <li>Interpretar salidas reales de Git 2.39.5 (commit sin <code>add</code> y conflictos de fusión) y detectar marcadores de conflicto en archivos.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Lección 6: Git y GitHub (con simulador)</h1>

      <p>Piensa en un <strong>commit</strong> de Git como una <em>fotografía completa de tu proyecto acompañada de un mensaje que explica el porqué del cambio</em>. En lugar de guardar carpetas llamadas <code>proyecto_final</code>, <code>proyecto_final_v2_ahora_si</code>, Git mantiene un historial exacto con ramas independientes para trabajar en nuevas funciones sin romper la rama principal <code>main</code>. <strong>Aviso de entorno:</strong> el binario <code>git</code> no corre dentro de Pyodide en el navegador; aquí combinamos salidas reales copiadas de <code>git version 2.39.5</code>, un simulador visual y playgrounds ejecutables en Python para practicar las reglas de <code>.gitignore</code>, grafos de commits y detección de conflictos.</p>

      <h2>1. Las tres áreas de Git y el flujo diario</h2>
      <p>Todo archivo en un repositorio pasa por tres zonas: el <strong>Working Directory</strong> (donde editas), el <strong>Staging Area</strong> (la bandeja donde eliges exactamente qué cambios entran en la próxima foto con <code>git add</code>) y el <strong>Repositorio</strong> (el historial inmutable guardado con <code>git commit -m "..."</code>). En tu computador con Git 2.39.5, el ciclo mínimo luce así:</p>
      <pre><code># Ejecútalo en tu computador (salidas verificadas en git version 2.39.5)
git init
git add minibanco/ pyproject.toml .gitignore
git commit -m "feat(minibanco): inicializar paquete v3"
git checkout -b feat/reportes</code></pre>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Modelamos en Python el ciclo de las tres áreas (<code>working</code>, <code>staging</code>, <code>commits</code>). Si modificamos dos archivos pero solo hacemos <code>add</code> de uno antes de <code>commit</code>, ¿cuántos archivos quedan dentro de la foto del commit?</p>
      </details>

      <div class="code-playground" data-filename="git_tres_areas_modelo.py">
        <textarea class="code-editor" spellcheck="false">working = {"cuentas.py": "v2", "borrador.tmp": "wip"}
staging = {}
commits = []

# git add cuentas.py
staging["cuentas.py"] = working["cuentas.py"]
# git commit -m "feat: cuentas v2"
commits.append({"mensaje": "feat: cuentas v2", "archivos": dict(staging)})
staging.clear()

print("Commits guardados:", commits)
print("Staging tras commit:", staging)</textarea>
      </div>

      <h3>Simulación interactiva de Git (ramas y fusiones)</h3>
      <p><em>Nota — Simulación:</em> practica los comandos de ramas y fusiones de forma visual en el navegador; para repositorios reales usa <code>git</code> en tu terminal local.</p>
      <div id="m15-git-sim" class="viz-card"></div>

      <h2>2. Proteger tu repositorio con <code>.gitignore</code></h2>
      <p>Antes del primer commit, todo proyecto Python debe incluir un archivo <code>.gitignore</code> que excluya entornos virtuales (<code>.venv/</code>), cachés compiladas (<code>__pycache__/</code>, <code>*.pyc</code>), archivos de pruebas temporales (<code>.pytest_cache/</code>) y secretos locales (<code>.env</code>). Podemos comprobar con el módulo estándar <code>fnmatch</code> exactamente qué archivos coinciden con las reglas de un <code>.gitignore</code>:</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Evaluamos cinco rutas contra un <code>.gitignore</code> típico de Python. ¿Cuáles quedarán ignoradas y cuáles sí entrarán al repositorio?</p>
      </details>

      <div class="code-playground" data-filename="gitignore_matcher.py">
        <textarea class="code-editor" spellcheck="false">from fnmatch import fnmatch

reglas = [".venv/*", "__pycache__/*", "*.pyc", ".env"]
archivos = ["minibanco/cuentas.py", ".venv/bin/python", "minibanco/__pycache__/a.pyc", ".env", "pyproject.toml"]

def esta_ignorado(ruta, patrones):
    return any(fnmatch(ruta, p) or fnmatch(ruta.split("/")[-1], p) for p in patrones)

incluidos = [a for a in archivos if not esta_ignorado(a, reglas)]
ignorados = [a for a in archivos if esta_ignorado(a, reglas)]
print("Incluidos en Git:", incluidos)
print("Ignorados por .gitignore:", ignorados)</textarea>
      </div>

      <h2>3. Accidentes reales: <code>commit</code> sin <code>add</code> y conflictos de fusión</h2>
      <p>Cuando dos ramas editan la misma línea de un mismo archivo y ejecutas <code>git merge</code>, Git no adivina cuál versión vale: detiene la fusión e inserta marcadores explícitos <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> y <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> para que decidas manualmente la versión final, guardes el archivo, hagas <code>git add</code> y cierres con <code>git commit</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Escribimos un detector real en Python que revisa si un archivo aún contiene marcadores de conflicto sin resolver antes de hacer commit. ¿Qué devuelve para el bloque en conflicto y para el bloque ya limpio?</p>
      </details>

      <div class="code-playground" data-filename="detector_conflictos_git.py">
        <textarea class="code-editor" spellcheck="false">MARCADORES = ("<<<<<<<", "=======", ">>>>>>>")

def tiene_conflicto(texto):
    return any(linea.startswith(MARCADORES) for linea in texto.splitlines())

con_conflicto = '''MONEDA = "CLP"
<<<<<<< HEAD
COMISION = 100
=======
COMISION = 250
>>>>>>> feat/comisiones
'''

resuelto = 'MONEDA = "CLP"\\nCOMISION = 250\\n'
print("¿Bloque 1 tiene conflicto?:", tiene_conflicto(con_conflicto))
print("¿Bloque 2 tiene conflicto?:", tiene_conflicto(resuelto))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: ejecutar <code>git commit</code> sin hacer <code>git add</code> primero</div>
        <p>Salida real copiada de <code>git version 2.39.5</code>:<br /><code>Changes not staged for commit: modified: minibanco/cuentas.py / no changes added to commit (use "git add" and/or "git commit -a")</code>. Git solo fotografía lo que pusiste explícitamente en el Staging Area con <code>git add</code>.</p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: hacer commit dejando marcadores <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> en el código</div>
        <p>Salida real copiada de <code>git version 2.39.5</code> al fusionar:<br /><code>CONFLICT (content): Merge conflict in minibanco/cuentas.py / Automatic merge failed; fix conflicts and then commit the result.</code> Si haces <code>git add</code> sin borrar los marcadores, Python lanzará <code>SyntaxError</code> al intentar ejecutar el archivo.</p>
      </div>

      <p>Una costumbre que marca una gran diferencia al trabajar en equipo son los <strong>commits atómicos y con mensajes descriptivos</strong>. En lugar de acumular cinco cambios distintos de tres días en un solo commit llamado <code>"cambios varios"</code>, agrupa cada unidad coherente en su propio commit siguiendo un prefijo claro (<code>feat:</code> para una nueva función, <code>fix:</code> para una corrección de bug, <code>test:</code> para nuevas pruebas). Si una semana después descubres una regresión, un historial limpio te permite identificar exactamente qué commit la introdujo y revertir solo ese cambio con seguridad sin deshacer el trabajo útil del resto del equipo. Antes de abrir un Pull Request hacia <code>main</code>, adquiere tres hábitos rápidos en tu terminal local: ejecuta <code>git status</code> para confirmar que no estás subiendo archivos temporales ni secretos, revisa tus cambios línea por línea con <code>git diff</code> y corre toda la batería de pruebas automatizadas. Si trabajas con varias personas sobre la misma rama, actualiza tu copia con <code>git pull</code> antes de empezar una tarea nueva para reducir al mínimo la probabilidad de conflictos de fusión. Dominar este ciclo sencillo de ramas cortas, revisión con <code>git diff</code> y mensajes claros te prepara para colaborar en cualquier repositorio real de GitHub.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 6</div>
        <p>Añadimos el archivo <code>.gitignore</code> oficial de Mini Banco (excluyendo <code>.venv/</code>, <code>__pycache__/</code>, <code>*.pyc</code>, <code>.pytest_cache/</code> y <code>.env</code>) y el flujo de trabajo con ramas cortas antes de fusionar a <code>main</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Modificaste <code>cuentas.py</code> y corriste <code>git commit -m "fix"</code> directamente, pero Git dice <code>no changes added to commit</code>. ¿Qué faltó?</p>
          <label class="quiz-option" data-feedback="Incorrecto: git init solo se ejecuta una vez al crear el repositorio."><input type="radio" name="m15l6q1" value="a" /> Ejecutar <code>git init</code> otra vez.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Debes pasar los cambios al Staging Area con git add cuentas.py antes de hacer commit."><input type="radio" name="m15l6q1" value="b" /> Añadir el archivo al Staging Area con <code>git add cuentas.py</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar .gitignore no agrega archivos al staging."><input type="radio" name="m15l6q1" value="c" /> Borrar el archivo <code>.gitignore</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) ¿Por qué conviene guardar las contraseñas o tokens en un archivo <code>.env</code> listado en <code>.gitignore</code> y nunca escribirlos en <code>logging</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M14: evita exponer credenciales en el historial público de Git y en los archivos de logs."><input type="radio" name="m15l6q2" value="a" /> Para no exponer credenciales ni en el historial de Git ni en los registros de <code>logging</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: Git puede almacenar cualquier archivo de texto; el motivo es estrictamente de seguridad."><input type="radio" name="m15l6q2" value="b" /> Porque Git no soporta archivos que empiecen por punto.</label>
          <label class="quiz-option" data-feedback="Incorrecto: logging puede imprimir cadenas sin error, por eso es responsabilidad tuya filtrar secretos."><input type="radio" name="m15l6q2" value="c" /> Porque <code>logging</code> lanza <code>SyntaxError</code> con claves.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Al aparecer un conflicto de fusión con <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code>, ¿cuál es la secuencia correcta para resolverlo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: borrar toda la carpeta perdería el repositorio."><input type="radio" name="m15l6q3" value="a" /> Borrar toda la carpeta del proyecto.</label>
          <label class="quiz-option" data-feedback="Incorrecto: dejar los marcadores rompe la sintaxis de Python."><input type="radio" name="m15l6q3" value="b" /> Dejar los marcadores y hacer <code>git push --force</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Editas el archivo dejando la versión definitiva sin marcadores, pruebas el código y ejecutas git add + git commit."><input type="radio" name="m15l6q3" value="c" /> Elegir el código definitivo eliminando los marcadores, verificar pruebas y ejecutar <code>git add</code> + <code>git commit</code>.</label>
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
          <li>Git organiza tu trabajo en tres áreas: Working Directory, Staging Area (<code>git add</code>) y Repositorio (<code>git commit</code>).</li>
          <li>Usa ramas cortas por funcionalidad para no romper <code>main</code> y fusiona cuando las pruebas estén en verde.</li>
          <li>Incluye siempre un <code>.gitignore</code> excluyendo <code>.venv/</code>, <code>__pycache__/</code>, <code>*.pyc</code> y <code>.env</code>.</li>
          <li>Un conflicto de fusión marca ambas versiones con <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> y <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>; resuélvelo y borra los marcadores antes de commitear.</li>
          <li>Los widgets del navegador son simulaciones visuales; practica el flujo real en tu terminal local.</li>
        </ul>
        <p><strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m15-resumen">Resumen del Módulo 15</a> y arma <a href="#m15-proyecto-minibanco-v3">Mini Banco v3</a>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e15-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-12"></div>
`
  },
  {
    id: "m15-resumen",
    title: "Resumen del Módulo 15",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 15: Herramientas del Desarrollador</h1>

      <h2>Mapa del módulo</h2>
      <p>En este módulo incorporaste el conjunto de herramientas que separa un script suelto de un proyecto profesional mantenible en equipo. Además, distinguiste con claridad qué puedes ejecutar directamente en Python estándar dentro del navegador (<code>tomllib</code>, <code>sys.settrace</code>, <code>typing.get_type_hints</code>, mini-ejecutor de pruebas y <code>fnmatch</code>) y qué herramientas de terminal (<code>venv</code>, <code>pip</code>, <code>pdb</code>, <code>mypy</code>, <code>pytest</code> y <code>git</code>) practicas aquí de forma simulada antes de usarlas en tu computador:</p>
      <ul>
        <li><strong><a href="#m15-leccion-1">Lección 1 — Entornos virtuales y paquetes</a>:</strong> aislamiento con <code>venv</code>, fijación de versiones (<code>==</code>, <code>&gt;=</code>, <code>~=</code>) y diagnóstico de <code>ModuleNotFoundError</code>.</li>
        <li><strong><a href="#m15-l2">Lección 2 — Estructura de proyecto y <code>pyproject.toml</code></a>:</strong> paquetes con <code>__init__.py</code>, tabla comparativa frente a <code>requirements.txt</code> y parseo real con <code>tomllib</code>.</li>
        <li><strong><a href="#m15-leccion-2">Lección 3 — Depuración con método</a>:</strong> <code>f"{x=}"</code>, <code>sys.settrace</code>, sesión real de <code>pdb</code> y uso correcto de <code>assert</code>.</li>
        <li><strong><a href="#m15-leccion-3">Lección 4 — Anotaciones de tipos</a>:</strong> sintaxis 3.10+ (<code>list[int]</code>, <code>int | None</code>), por qué no se aplican en <span lang="en">runtime</span> y verificación con <code>get_type_hints()</code>.</li>
        <li><strong><a href="#m15-leccion-4">Lección 5 — Pruebas estilo <code>pytest</code></a>:</strong> funciones <code>test_*</code>, <code>assert</code> limpios, verificación de excepciones, parametrización, <em>fixtures</em> y pruebas contra mutantes.</li>
        <li><strong><a href="#m15-leccion-5">Lección 6 — Control de versiones con Git</a>:</strong> tres áreas, ramas, <code>.gitignore</code> y detección de marcadores de conflicto.</li>
      </ul>

      <h2>Errores frecuentes para recordar</h2>
      <ul>
        <li><code>ModuleNotFoundError</code> por ejecutar el Python global en vez del entorno virtual <code>.venv</code> activado.</li>
        <li><code>tomllib.TOMLDecodeError</code> al escribir claves duplicadas o cadenas sin cerrar en <code>pyproject.toml</code>.</li>
        <li>Confiar en <em><span lang="en">type hints</span></em> para validar datos en <span lang="en">runtime</span> o usar <code>assert</code> para reglas de negocio desactivables con <code>-O</code>.</li>
        <li>Escribir pruebas <code>test_*</code> sin aserciones efectivas que dejan pasar mutantes defectuosos, o dejar marcadores <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> de Git sin resolver.</li>
      </ul>

      <h2>Siguiente paso</h2>
      <p>Integra empaquetado, tipado y pruebas contra mutantes en <a href="#m15-proyecto-minibanco-v3">Mini Banco v3</a> antes de optimizar algoritmos y estructuras de datos en el <a href="#m16-leccion-1">Módulo 16</a>.</p>

      <h2>Insignias del Módulo 15</h2>
      <div id="m15-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m15-b1"><div class="mod-badge-title">🌱 Ambientalista</div><div class="mod-badge-desc">Lección 1 o E15.1–E15.2.</div></div>
        <div class="mod-badge" data-badge-id="m15-b2"><div class="mod-badge-title">🐛 Depurador</div><div class="mod-badge-desc">Lección 2 o E15.3–E15.4.</div></div>
        <div class="mod-badge" data-badge-id="m15-b3"><div class="mod-badge-title">🏷️ Tipado</div><div class="mod-badge-desc">Lección 3 o E15.5–E15.6.</div></div>
        <div class="mod-badge" data-badge-id="m15-b4"><div class="mod-badge-title">🧪 Probador pro</div><div class="mod-badge-desc">Lección 4 o E15.7–E15.9.</div></div>
        <div class="mod-badge" data-badge-id="m15-b5"><div class="mod-badge-title">🌿 Versionador</div><div class="mod-badge-desc">Lección 5 o E15.10–E15.12.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m15-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m15-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 15 (10 preguntas)</h2>
      <div id="mod15-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Para qué sirve <code>python -m venv .venv</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q1" value="a" /> Borrar paquetes.</label><label class="quiz-option"><input type="radio" name="m15q1" value="b" /> Crear un entorno virtual aislado por proyecto.</label><label class="quiz-option"><input type="radio" name="m15q1" value="c" /> Iniciar Git.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Qué comando exporta las versiones exactas instaladas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q2" value="a" /> <code>pip freeze</code></label><label class="quiz-option"><input type="radio" name="m15q2" value="b" /> <code>pip show</code></label><label class="quiz-option"><input type="radio" name="m15q2" value="c" /> <code>pip init</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿En qué dirección se lee un <span lang="en">traceback</span> de Python?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q3" value="a" /> Solo la primera línea.</label><label class="quiz-option"><input type="radio" name="m15q3" value="b" /> Alfabéticamente.</label><label class="quiz-option"><input type="radio" name="m15q3" value="c" /> De abajo hacia arriba.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. En <code>pdb</code>, ¿qué comando entra dentro de una llamada a función?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q4" value="a" /> <code>n</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="b" /> <code>s</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="c" /> <code>c</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Python exige los <span lang="en">type hints</span> en tiempo de ejecución?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q5" value="a" /> No, los verifican herramientas estáticas como mypy o tu IDE.</label><label class="quiz-option"><input type="radio" name="m15q5" value="b" /> Sí, lanza TypeError automáticamente.</label><label class="quiz-option"><input type="radio" name="m15q5" value="c" /> Solo en listas.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Cómo se anota un parámetro entero que también puede ser <code>None</code> en Python 3.10+?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q6" value="a" /> <code>int &amp; None</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="b" /> <code>Maybe[int]</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="c" /> <code>int | None</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. En <code>pytest</code>, ¿qué reemplaza al método <code>setUp()</code> de <code>unittest</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q7" value="a" /> <code>@pytest.init</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="b" /> <code>@pytest.fixture</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="c" /> <code>TestCase</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Qué decorador de <code>pytest</code> ejecuta un test con múltiples entradas distintas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q8" value="a" /> <code>@pytest.mark.parametrize</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="b" /> <code>@pytest.loop</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="c" /> <code>@pytest.repeat</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué comando pasa archivos al área de preparación (staging) en Git?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q9" value="a" /> <code>git commit</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="b" /> <code>git push</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="c" /> <code>git add</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué carpeta NO debes subir nunca a GitHub?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q10" value="a" /> <code>src/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="b" /> <code>.venv/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="c" /> <code>tests/</code></label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
`
  },
  {
    id: "m15-proyecto-minibanco-v3",
    title: "Proyecto Mini Banco v3",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m14-proyecto-minibanco-v2">Mini Banco v2 (M14)</a> y <a href="#m15-resumen">Módulo 15 completo</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar Mini Banco v3 podrás:</strong>
          <ul>
            <li>Empaquetar Mini Banco de M14 con un manifiesto <code>pyproject.toml</code> válido (parseable con <code>tomllib</code>) y estructura de paquete.</li>
            <li>Anotar la API pública de <code>CuentaBancaria</code> y <code>MiniBanco</code> con <em><span lang="en">type hints</span></em> verificables mediante <code>typing.get_type_hints()</code>.</li>
            <li>Construir una suite de pruebas estilo <code>pytest</code> (funciones <code>test_*</code> con <code>assert</code>) verificada contra la implementación sana y contra ≥ 2 mutantes defectuosos.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 15 · Proyecto Mini Banco v3</h1>

      <p>Siguiendo <code>docs/MINIBANCO.md</code>, en <strong>Mini Banco v3</strong> no reescribimos las reglas de negocio de M13 ni las excepciones de M14: profesionalizamos el proyecto alrededor del código existente. Vas a definir su configuración <code>pyproject.toml</code> y estructura de paquete, añadir <em><span lang="en">type hints</span></em> completos a su API pública y blindar las operaciones bancarias con una suite de pruebas estilo <code>pytest</code> verificada automáticamente contra implementaciones mutantes.</p>

      <h2>1. Etapa 1 (Guiada): Manifiesto <code>pyproject.toml</code> y verificación de paquete</h2>
      <p>Todo paquete Python distribuible parte de un manifiesto <code>pyproject.toml</code> válido. En esta etapa completarás una función que lee el archivo <code>pyproject.toml</code> con <code>tomllib.loads()</code>, valida que existan los campos obligatorios (<code>name</code>, <code>version</code>, <code>requires-python</code>) y verifica que las dependencias de desarrollo incluyan <code>pytest</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Parseamos un <code>pyproject.toml</code> de Mini Banco v3 con <code>tomllib.loads()</code> y comprobamos su nombre y versión. ¿Qué diccionario resumen devolverá?</p>
      </details>

      <div class="code-playground" data-filename="mb3_etapa1_demo.py">
        <textarea class="code-editor" spellcheck="false">import tomllib

manifest = '''
[project]
name = "minibanco"
version = "3.0.0"
requires-python = ">=3.12"
[project.optional-dependencies]
dev = ["pytest>=8.0", "mypy>=1.10"]
'''
data = tomllib.loads(manifest)
print(data["project"]["name"], data["project"]["version"], len(data["project"]["optional-dependencies"]["dev"]))</textarea>
      </div>

      <p>Recuerda por qué empezamos por el manifiesto: <code>pyproject.toml</code> es la tarjeta de presentación oficial de cualquier paquete Python moderno. Verificarlo automáticamente con <code>tomllib</code> garantiza que el nombre del paquete, la versión semántica, la versión mínima de Python y las dependencias de desarrollo estén declaradas de forma válida y reproducible antes de compartir o publicar el repositorio.</p>

      <div class="exercise-mount" data-exercise-id="ej-m15-mb-1"></div>

      <h2>2. Etapa 2 (Aplicada): API pública de Mini Banco v2 completamente anotada</h2>
      <p>Partiendo directamente de <code>CuentaBancaria(titular, saldo=0, moneda="CLP")</code> y <code>MiniBanco</code> de M14 (con <code>ErrorBanco</code>, <code>MontoInvalidoError</code> y <code>SaldoInsuficienteError</code>), añades anotaciones de tipo modernas en cada método público (<code>depositar(self, monto: int) -&gt; None</code>, <code>retirar(self, monto: int) -&gt; None</code>, <code>transferir(self, origen: str, destino: str, monto: int) -&gt; None</code>) sin usar <code>Any</code>, y lo comprobamos en ejecución con <code>typing.get_type_hints()</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Inspeccionamos con <code>get_type_hints()</code> un método anotado <code>depositar(self, monto: int) -&gt; None</code>. ¿Qué claves contendrá el diccionario de anotaciones?</p>
      </details>

      <div class="code-playground" data-filename="mb3_etapa2_demo.py">
        <textarea class="code-editor" spellcheck="false">from typing import get_type_hints

class CuentaDemo:
    def depositar(self, monto: int) -> None:
        pass

print("Hints de depositar:", get_type_hints(CuentaDemo.depositar))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar anotar <code>-&gt; None</code> en métodos que no devuelven valor</div>
        <p>En <code>mypy</code>, una función sin anotación de retorno se trata como no tipada y puede omitirse del chequeo estático. Anota explícitamente <code>-&gt; None</code> en <code>depositar</code>, <code>retirar</code> y <code>transferir</code>.</p>
      </div>

      <p>En esta segunda etapa comprobamos en práctica la regla «crece, no se reescribe»: tomas las clases exactas de Mini Banco v2 (<code>CuentaBancaria</code> y <code>MiniBanco</code> con sus excepciones propias <code>ErrorBanco</code>, <code>MontoInvalidoError</code> y <code>SaldoInsuficienteError</code>) y añades anotaciones de tipos limpias en toda su API pública. Con <code>typing.get_type_hints()</code> verificamos que no quede ningún parámetro ni retorno sin tipar y que no se use <code>Any</code> como atajo.</p>

      <div class="exercise-mount" data-exercise-id="ej-m15-mb-2"></div>

      <h2>3. Etapa 3 (Reto): Suite estilo <code>pytest</code> verificada contra mutantes</h2>
      <p>En la etapa final escribes la suite de pruebas del paquete en funciones <code>test_*</code> con <code>assert</code> nativos (importando <code>CuentaBancaria</code>, <code>MiniBanco</code>, <code>MontoInvalidoError</code> y <code>SaldoInsuficienteError</code> desde <code>minibanco_core.py</code>). Igual que en el Módulo 10, el juez ejecutará tu suite contra la implementación sana (debe pasar 100 %) y contra <strong>dos mutantes defectuosos</strong> (uno que permite retirar sin fondos y otro que no resta en origen al transferir): tu suite debe atrapar ambos mutantes lanzando <code>AssertionError</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>¿Por qué una prueba de transferencia que solo verifica <code>destino.saldo</code> sin verificar <code>origen.saldo</code> dejaría escapar un mutante que duplica dinero?</p>
      </details>

      <div class="code-playground" data-filename="mb3_etapa3_demo.py">
        <textarea class="code-editor" spellcheck="false">def test_ejemplo():
    saldo_origen, saldo_destino = 7000, 5000
    assert saldo_origen == 7000
    assert saldo_destino == 5000

test_ejemplo()
print("Prueba verificada: OK")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir pruebas que solo cubren el camino feliz</div>
        <p>Si tu suite solo prueba depósitos positivos y nunca comprueba que un retiro excesivo lance <code>SaldoInsuficienteError</code> ni que un monto <code>&lt;= 0</code> lance <code>MontoInvalidoError</code>, un mutante que elimine las validaciones pasará todas las pruebas sin ser detectado.</p>
      </div>

      <p>Al completar esta tercera etapa tendrás una suite estilo <code>pytest</code> verdaderamente exigente: tus funciones <code>test_*</code> ejercitan depósitos, retiros, transferencias atómicas y excepciones de dominio usando cuentas frescas en cada prueba, pasan al 100 % contra la implementación correcta y rechazan inmediatamente ambos mutantes defectuosos. Esa red de seguridad será esencial en el Módulo 16 cuando optimicemos la búsqueda y el ordenamiento de grandes historiales bancarios. Revisa también cómo las tres etapas se integran como un flujo real de ingeniería: el manifiesto <code>pyproject.toml</code> de la Etapa 1 declara las dependencias y versión del paquete; las anotaciones de tipos de la Etapa 2 documentan el contrato público de <code>CuentaBancaria</code> y <code>MiniBanco</code> heredados de M14 sin cambiar un solo nombre; y la suite de la Etapa 3 blinda esas reglas frente a regresiones verificando que ambos mutantes queden atrapados antes de cualquier fusión a <code>main</code>. Completa cada etapa en orden, revisa el checklist de autoevaluación y comprueba que tanto el manifiesto TOML como las firmas tipadas y las pruebas contra mutantes pasen sin advertencias. Con Mini Banco v3 listo como paquete tipado y probado, tienes la base sólida necesaria para optimizar algoritmos y estructuras de datos en el Módulo 16. Recuerda conservar todos los nombres públicos intactos para que el proyecto siga creciendo sin reescrituras.</p>

      <div class="exercise-mount" data-exercise-id="ej-m15-mb-3"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué comprueba el juez al ejecutar tu suite de la Etapa 3 contra mutantes de <code>minibanco_core.py</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: contra un mutante defectuoso tu suite DEBE fallar para demostrar que detecta bugs."><input type="radio" name="m15mbq1" value="a" /> Que tus pruebas pasen incluso cuando el banco tiene bugs.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Verifica que pasan con la implementación correcta y fallan con implementaciones defectuosas."><input type="radio" name="m15mbq1" value="b" /> Que tus pruebas pasen con el código sano y fallen ante defectos deliberados.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los mutantes prueban la calidad de tus aserciones, no la velocidad de la CPU."><input type="radio" name="m15mbq1" value="c" /> Qué tan rápido se ejecuta <code>tomllib</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M14) Al reorganizar Mini Banco como paquete en M15, ¿qué ocurrió con <code>MontoInvalidoError</code> y <code>SaldoInsuficienteError</code> de M14?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Mini Banco crece sin reescribirse: las excepciones de M14 siguen siendo exactamente las mismas."><input type="radio" name="m15mbq2" value="a" /> Se conservaron intactas con la misma jerarquía y nombres públicos.</label>
          <label class="quiz-option" data-feedback="Incorrecto: nunca eliminamos las excepciones de dominio creadas en M14."><input type="radio" name="m15mbq2" value="b" /> Se reemplazaron por <code>print()</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: assert no sustituye las excepciones de negocio."><input type="radio" name="m15mbq2" value="c" /> Se reemplazaron por sentencias <code>assert</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué archivo centraliza el nombre, versión y dependencias de desarrollo de Mini Banco v3?</p>
          <label class="quiz-option" data-feedback="Incorrecto: .gitignore excluye archivos de Git, no declara metadatos del paquete."><input type="radio" name="m15mbq3" value="a" /> <code>.gitignore</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: __init__.py expone la API Python, no los metadatos TOML de distribución."><input type="radio" name="m15mbq3" value="b" /> <code>__init__.py</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! pyproject.toml (PEP 621) centraliza metadatos y dependencias."><input type="radio" name="m15mbq3" value="c" /> <code>pyproject.toml</code></label>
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
          <li><code>pyproject.toml</code> se valida con <code>tomllib.loads()</code> sin errores de sintaxis.</li>
          <li>La API pública de <code>CuentaBancaria</code> y <code>MiniBanco</code> mantiene compatibilidad con M13–M14 y tiene <em><span lang="en">type hints</span></em> completos.</li>
          <li>Todas las pruebas usan funciones <code>test_*</code> y <code>assert</code> claros sin compartir estado mutable.</li>
          <li>La suite verifica tanto operaciones válidas como excepciones (<code>MontoInvalidoError</code>, <code>SaldoInsuficienteError</code>).</li>
          <li>La suite atrapa al menos dos mutantes defectuosos del banco.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en el <a href="#m16-leccion-1">Módulo 16: Algoritmos y Estructuras de Datos</a> optimizarás la búsqueda y el ordenamiento de grandes historiales de transacciones de Mini Banco.</p>
      </div>
`
  },
];
