/**
 * Módulo 15 (Extra / Profesional): Herramientas del Desarrollador.
 */
window.MOD15_DATA = [
  {
    id: "m15-leccion-1",
    title: "Lección 1. Entornos virtuales y paquetes",
    isSub: true,
    html: `
      <h1>Módulo 15 (Extra / Profesional) · Lección 1: Entornos virtuales y paquetes</h1>
      <p>
        Cuando trabajas en un solo proyecto, instalar librerías de forma global parece cómodo. Pero en cuanto tienes dos proyectos —uno que usa <code>django==4.2</code> y otro que necesita <code>django==5.1</code>— instalar paquetes globalmente provoca conflictos inmediatos.
        La solución profesional es usar un <strong>entorno virtual</strong>: una "caja de herramientas" aislada por proyecto con su propia copia de Python y sus propias librerías.
      </p>

      <h2>1.1 Crear, activar y gestionar paquetes con <code>venv</code> y <code>pip</code></h2>
      <p>
        El flujo estándar en tu computador es: crear el entorno con <code>python -m venv .venv</code>, activarlo (en Windows: <code>.venv\\Scripts\\activate</code>; en Linux/macOS: <code>source .venv/bin/activate</code>), instalar paquetes con <code>pip install paquete</code>, listar con <code>pip list</code> y congelar versiones exactas en <code>requirements.txt</code> mediante <code>pip freeze &gt; requirements.txt</code>.
      </p>
      <div class="callout">
        <div class="callout-title">Versiones fijas (<code>==</code>) vs. rangos (<code>&gt;=</code>, <code>~=</code>)</div>
        <p>En aplicaciones finales usa <code>==</code> para garantizar reproducibilidad exacta; en librerías reutilizables usa rangos compatibles como <code>~=2.31.0</code>.</p>
      </div>

      <div id="m15-venv-term" class="viz-card"></div>

      <h2>1.2 Estructura de proyecto y <code>micropip</code> en el navegador</h2>
      <p>
        Un proyecto profesional separa su código fuente en <code>src/</code>, sus pruebas en <code>tests/</code>, documenta en <code>README.md</code>, configura metadatos en <code>pyproject.toml</code> y excluye <code>.venv/</code> y <code>__pycache__/</code> en <code>.gitignore</code>.
        Dentro del navegador (Pyodide), el equivalente a <code>pip</code> es <code>micropip</code> (solo compatible con paquetes Python puros o compilados para WebAssembly).
      </p>
      <div id="m15-proj-tree" class="viz-card"></div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="requisitos_parser.py" spellcheck="false"># Ejemplo ejecutable: analizar líneas de un requirements.txt
req_txt = "requests==2.31.0\npytest>=8.0\nblack~=24.4.0"
for linea in req_txt.splitlines():
    print("Dependencia declarada:", linea)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e15-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-2"></div>
    `
  },
  {
    id: "m15-leccion-2",
    title: "Lección 2. Depuración (debugging)",
    isSub: true,
    html: `
      <h1>Módulo 15 (Extra / Profesional) · Lección 2: Depuración (debugging)</h1>
      <p>
        Depurar no es adivinar al azar cambiando líneas: es un método científico (reproducir el fallo, aislar la causa, formular una hipótesis y comprobarla; técnica conocida como <em>depuración del patito de goma</em>).
      </p>

      <h2>2.1 Leer tracebacks avanzados y errores lógicos típicos</h2>
      <p>
        Un <em>traceback</em> se lee <strong>de abajo hacia arriba</strong>: la última línea indica el tipo de excepción y mensaje, y las anteriores muestran la ruta exacta de llamadas (<em>call stack</em>). Cuando veas <code>During handling of the above exception...</code>, significa que ocurrió una excepción encadenada dentro de un <code>except</code>.
        Los errores lógicos más frecuentes que no lanzan excepción son: <em>off-by-one</em> (empezar en índice 1 o errar por 1), mutabilidad compartida, comparar <code>float</code> con <code>==</code> y mutar una lista mientras la recorres con <code>for</code>.
      </p>

      <h2>2.2 El depurador <code>pdb</code> y el Depurador Visual</h2>
      <p>
        En terminal puedes insertar <code>breakpoint()</code> para pausar el programa y usar los comandos de <code>pdb</code>: <code>n</code> (next), <code>s</code> (step into), <code>c</code> (continue), <code>p var</code> (print), <code>l</code> (list), <code>b</code> (breakpoint) y <code>q</code> (quit).
        Aquí abajo tienes un <strong>Depurador Visual</strong> real impulsado por <code>sys.settrace</code> dentro de Pyodide:
      </p>
      <div id="m15-visual-debugger" class="viz-card"></div>

      <h2>2.3 Juego: Detective de bugs</h2>
      <div id="m15-bug-detective" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-4"></div>
    `
  },
  {
    id: "m15-leccion-3",
    title: "Lección 3. Anotaciones de tipos (type hints)",
    isSub: true,
    html: `
      <h1>Módulo 15 (Extra / Profesional) · Lección 3: Anotaciones de tipos</h1>
      <p>
        Python sigue siendo dinámicamente tipado, pero desde Python 3.5+ permite añadir <strong>anotaciones de tipos</strong> (<em>type hints</em>) para documentar qué espera y qué devuelve cada función: <code>def f(x: int, y: str = "a") -&gt; bool:</code>.
      </p>

      <h2>3.1 Colecciones, uniones (<code>|</code>) y qué hacen realmente</h2>
      <p>
        Puedes anotar colecciones modernas directamente (<code>list[int]</code>, <code>dict[str, float]</code>, <code>tuple[int, ...]</code>, <code>set[str]</code>), valores opcionales (<code>str | None</code>), uniones (<code>int | float</code>), <code>Any</code>, <code>Callable</code> y <code>Literal</code>.
        <strong>Importante:</strong> Python no bloquea el programa en tiempo de ejecución si pasas un tipo distinto; los tipos los verifican editores (VS Code) y herramientas estáticas como <code>mypy</code> antes de ejecutar.
      </p>
      <div class="callout">
        <div class="callout-title">Antes vs. después con type hints</div>
        <p>Sin tipos: <code>def calcular(a, b):</code>. Con tipos: <code>def calcular(a: float, b: float) -&gt; float:</code>. Tu editor autocompleta métodos y detecta errores antes de correr el código.</p>
      </div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="type_hints_demo.py" spellcheck="false">from typing import Callable

def procesar(valores: list[int], fn: Callable[[int], int]) -> list[int]:
    return [fn(v) for v in valores]

print(procesar([1, 2, 3], lambda n: n * 10))</textarea>
      </div>

      <h2>3.2 Verificador de tipos simplificado (AST)</h2>
      <div id="m15-type-checker" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-6"></div>
    `
  },
  {
    id: "m15-leccion-4",
    title: "Lección 4. pytest, el estándar actual",
    isSub: true,
    html: `
      <h1>Módulo 15 (Extra / Profesional) · Lección 4: <code>pytest</code></h1>
      <p>
        Aunque <code>unittest</code> viene incluido en Python, en la industria el estándar dominante es <strong><code>pytest</code></strong> porque elimina el código repetitivo: no necesitas heredar de <code>TestCase</code> ni recordar <code>self.assertEqual</code>; basta con funciones <code>test_*</code> y el <code>assert</code> nativo de Python.
      </p>

      <h2>4.1 <code>assert</code> simple, <code>pytest.raises</code>, fixtures y parametrización</h2>
      <ul>
        <li><strong><code>pytest.raises(Error):</code></strong> verifica que se lance la excepción esperada.</li>
        <li><strong><code>@pytest.fixture:</code></strong> reemplaza a <code>setUp()</code> inyectando datos frescos por nombre de parámetro.</li>
        <li><strong><code>@pytest.mark.parametrize:</code></strong> ejecuta una misma función de prueba con decenas de casos sin duplicar código.</li>
        <li><strong>Organización:</strong> carpeta <code>tests/</code>, archivos <code>test_*.py</code> y <code>conftest.py</code> para fixtures compartidas.</li>
      </ul>

      <div id="m15-pytest-demo" class="viz-card"></div>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="comparacion_pytest.py" spellcheck="false"># Equivalente ejecutable en Pyodide usando assert directo
def sumar(a: int, b: int) -> int:
    return a + b

def test_sumar():
    assert sumar(2, 3) == 5
    assert sumar(-1, 1) == 0

test_sumar()
print("2 passed (simulación estilo pytest)")</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e15-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-9"></div>
    `
  },
  {
    id: "m15-leccion-5",
    title: "Lección 5. Git y GitHub (con simulador)",
    isSub: true,
    html: `
      <h1>Módulo 15 (Extra / Profesional) · Lección 5: Git y GitHub</h1>
      <p>
        <strong>Git</strong> es el sistema de control de versiones más usado del mundo. Piénsalo como guardar "partidas" de tu proyecto con una etiqueta y una descripción, pudiendo volver atrás o trabajar en paralelo sin pisar el código de nadie.
      </p>

      <h2>5.1 Las 3 áreas, ramas y remotos</h2>
      <p>
        Un archivo pasa por tres áreas: <strong>directorio de trabajo</strong> → <code>git add</code> → <strong>área de preparación (staging)</strong> → <code>git commit</code> → <strong>repositorio</strong>.
        Con <code>git switch -c rama</code> creas una línea paralela de trabajo, y con <code>git merge rama</code> la integras de vuelta (resolviendo conflictos si dos personas editaron la misma línea).
        Para colaborar usas remotos en GitHub: <code>clone</code>, <code>push</code>, <code>pull</code>, <code>fork</code> y <em>Pull Request</em>. Recuerda incluir siempre un <code>.gitignore</code> para no subir <code>.venv</code>, <code>__pycache__</code> ni contraseñas.
      </p>

      <div id="m15-git-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-12"></div>
    `
  },
  {
    id: "m15-resumen",
    title: "Resumen del Módulo 15",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 15: Herramientas del Desarrollador</h1>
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
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿En qué dirección se lee un traceback de Python?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q3" value="a" /> Solo la primera línea.</label><label class="quiz-option"><input type="radio" name="m15q3" value="b" /> Alfabéticamente.</label><label class="quiz-option"><input type="radio" name="m15q3" value="c" /> De abajo hacia arriba.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. En <code>pdb</code>, ¿qué comando entra dentro de una llamada a función?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q4" value="a" /> <code>n</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="b" /> <code>s</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="c" /> <code>c</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Python exige los type hints en tiempo de ejecución?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q5" value="a" /> No, los verifican herramientas estáticas como mypy o tu IDE.</label><label class="quiz-option"><input type="radio" name="m15q5" value="b" /> Sí, lanza TypeError automáticamente.</label><label class="quiz-option"><input type="radio" name="m15q5" value="c" /> Solo en listas.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Cómo se anota un parámetro entero que también puede ser <code>None</code> en Python 3.10+?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q6" value="a" /> <code>int &amp; None</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="b" /> <code>Maybe[int]</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="c" /> <code>int | None</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. En <code>pytest</code>, ¿qué reemplaza al método <code>setUp()</code> de <code>unittest</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q7" value="a" /> <code>@pytest.init</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="b" /> <code>@pytest.fixture</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="c" /> <code>TestCase</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Qué decorador de <code>pytest</code> ejecuta un test con múltiples entradas distintas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q8" value="a" /> <code>@pytest.mark.parametrize</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="b" /> <code>@pytest.loop</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="c" /> <code>@pytest.repeat</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué comando pasa archivos al área de preparación (staging) en Git?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q9" value="a" /> <code>git commit</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="b" /> <code>git push</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="c" /> <code>git add</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué carpeta NO debes subir nunca a GitHub?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q10" value="a" /> <code>src/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="b" /> <code>.venv/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="c" /> <code>tests/</code></label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
    `
  }
];
