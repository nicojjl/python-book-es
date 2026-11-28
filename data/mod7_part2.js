window.MOD7_PART2 = [
  {
    id: "m7-leccion-5",
    title: "Lección 5. Número arbitrario de argumentos (*args / **kwargs)",
    isSub: false,
    html: `
      <h1>Lección 5 — Pasar un número arbitrario de argumentos</h1>

      <h2>5.1 <code>*args</code>: recoger varios argumentos en una tupla</h2>
      <p>
        El asterisco en <code>def hacer_pizza(*ingredientes):</code> le indica a Python que cree una
        <strong>tupla</strong> vacía llamada <code>ingredientes</code> y empaquete allí todos los argumentos
        recibidos, sin importar cuántos sean.
      </p>

      <h2>5.2 Mezclar argumentos posicionales y arbitrarios</h2>
      <p>
        Si combinas parámetros fijos con <code>*args</code>, el parámetro con asterisco debe ir siempre
        <strong>al final</strong>: <code>def hacer_pizza(tamano, *ingredientes):</code>.
      </p>

      <h2>5.3 Argumentos de palabra clave arbitrarios: <code>**kwargs</code></h2>
      <p>
        El doble asterisco en <code>def construir_perfil(nombre, apellido, **info_usuario):</code> crea un
        <strong>diccionario</strong> con todos los pares <code>clave=valor</code> adicionales que reciba la
        llamada.
      </p>

      <table>
        <thead>
          <tr><th>Sintaxis</th><th>Tipo de dato creado</th><th>Ejemplo de llamada</th></tr>
        </thead>
        <tbody>
          <tr><td><code>*args</code></td><td>Tupla <code>()</code></td><td><code>hacer_pizza("pepperoni", "queso")</code></td></tr>
          <tr><td><code>**kwargs</code></td><td>Diccionario <code>{}</code></td><td><code>perfil("Ada", "Lovelace", ciudad="Londres")</code></td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-filename="args_kwargs_demo.py">
        <textarea class="code-editor" spellcheck="false">def hacer_pizza(tamano, *ingredientes):
    print(f"Pizza de {tamano} cm con tupla:", ingredientes)

def construir_perfil(nombre, apellido, **info):
    info["nombre"] = nombre
    info["apellido"] = apellido
    return info

hacer_pizza(35, "queso", "champiñones", "aceitunas")
print(construir_perfil("Ada", "Lovelace", ciudad="Londres", campo="Informática"))</textarea>
      </div>

      <div class="code-playground" data-filename="desempaquetar_llamada.py">
        <textarea class="code-editor" spellcheck="false">def sumar_tres(a, b, c):
    return a + b + c

valores = [10, 20, 30]
print("Desempaquetando lista con *:", sumar_tres(*valores))</textarea>
      </div>

      <div class="interactive-widget" id="m7-varargs-demo">
        <div class="widget-title">Demo interactiva: cómo se llenan <code>*args</code> y <code>**kwargs</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-va="1">1 argumento</button>
          <button type="button" class="code-btn btn-viz-copy" data-va="3">3 ingredientes (*args)</button>
          <button type="button" class="code-btn btn-viz-mod" data-va="kw">Pares clave=valor (**kwargs)</button>
        </div>
        <div class="demo-code-line" id="m7-va-call"></div>
        <div class="demo-code-line" id="m7-va-res" style="margin-top: 8px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-12"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-13"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-14"></div>
    `
  },
  {
    id: "m7-leccion-6",
    title: "Lección 6. Guardar funciones en módulos",
    isSub: false,
    html: `
      <h1>Lección 6 — Guardar funciones en módulos</h1>
      <p>
        Guardar funciones en un archivo separado llamado <strong>módulo</strong> (como una caja de herramientas
        en otro archivo) mantiene tu programa principal limpio y te permite reutilizar esas funciones en otros
        proyectos. Aquí puedes probar pestañas reales gracias al sistema de archivos virtual de Pyodide:
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="pizza.py" spellcheck="false">def hacer_pizza(tamano, *ingredientes):
    print(f"Preparando pizza de {tamano} cm con:")
    for ing in ingredientes:
        print(" -", ing)</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">import pizza

pizza.hacer_pizza(40, "pepperoni", "champiñones")</textarea>
      </div>

      <h2>Las 5 formas de importar</h2>
      <table>
        <thead>
          <tr><th>Forma</th><th>Sintaxis</th><th>Cómo se llama</th><th>Cuándo usarla</th></tr>
        </thead>
        <tbody>
          <tr><td>6.1 Módulo completo</td><td><code>import pizza</code></td><td><code>pizza.hacer_pizza()</code></td><td>Evita colisiones de nombres.</td></tr>
          <tr><td>6.2 Función específica</td><td><code>from pizza import hacer_pizza</code></td><td><code>hacer_pizza()</code></td><td>Cuando solo necesitas 1 o 2 funciones.</td></tr>
          <tr><td>6.3 Alias a función</td><td><code>from pizza import hacer_pizza as hp</code></td><td><code>hp()</code></td><td>Si el nombre es largo o choca con otro.</td></tr>
          <tr><td>6.4 Alias a módulo</td><td><code>import pizza as p</code></td><td><code>p.hacer_pizza()</code></td><td>Nombres de módulo cortos (ej. <code>np</code>, <code>pd</code>).</td></tr>
          <tr><td>6.5 Todo (<code>*</code>)</td><td><code>from pizza import *</code></td><td><code>hacer_pizza()</code></td><td><strong>No recomendada</strong> (puede sobrescribir nombres).</td></tr>
        </tbody>
      </table>

      <h2>6.6 Proteger código con <code>if __name__ == "__main__":</code></h2>
      <p>
        Cuando un módulo tiene código suelto fuera de funciones (como un <code>print()</code> de prueba), ese código se ejecuta automáticamente al importarlo desde otro archivo.
        Para evitarlo, envuelve las pruebas locales dentro de <code>if __name__ == "__main__":</code>: solo correrá si ejecutas ese archivo directamente, no al importarlo.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="utilidades.py" spellcheck="false">def doble(x):
    return x * 2

if __name__ == "__main__":
    print("Prueba interna en utilidades.py:", doble(5))</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">import utilidades

print("Llamado desde main.py:", utilidades.doble(7))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con <code>from modulo import *</code></div>
        <p>Importar todo con <code>*</code> puede sobrescribir silenciosamente funciones o variables de tu propio archivo si tienen el mismo nombre. Usa <code>import modulo</code> o importa solo las funciones necesarias.</p>
      </div>

      <div class="interactive-widget" id="m7-import-game">
        <div class="widget-title">Juego: ¿Cómo se llama la función después de este import? (<span id="m7-ig-count">1/3</span>)</div>
        <div class="demo-code-line" id="m7-ig-code"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <input type="text" class="judge-inputs-field" id="m7-ig-in" placeholder="Ej: p.hacer_pizza()" aria-label="Llamada" />
          <button type="button" class="code-btn btn-viz-add" id="m7-ig-chk">Comprobar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m7-ig-next">Siguiente →</button>
        </div>
        <div id="m7-ig-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-8-15"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-16"></div>
      <div class="exercise-judge" data-exercise-id="ej-8-17"></div>
    `
  },
  {
    id: "m7-leccion-7",
    title: "Lección 7. Dar estilo a las funciones (PEP 8)",
    isSub: false,
    html: `
      <h1>Lección 7 — Dar estilo a las funciones (PEP 8)</h1>
      <h2>7.1 Reglas clave de formato y documentación</h2>
      <ul>
        <li>Usa nombres descriptivos en minúsculas con <code>snake_case</code>.</li>
        <li>Incluye siempre un <strong>docstring</strong> (<code>"""..."""</code>) debajo de <code>def</code>.</li>
        <li>En valores por defecto y llamadas keyword, <strong>NO</strong> pongas espacios alrededor del <code>=</code>: <code>def fn(param="valor"):</code> y <code>fn(param="x")</code>.</li>
        <li>Deja <strong>dos líneas en blanco</strong> entre funciones de nivel superior y pon los <code>import</code> al inicio del archivo.</li>
        <li>Si los parámetros superan los 79 caracteres, divídelos en varias líneas con indentación extra.</li>
      </ul>

      <div class="code-playground" data-filename="pep8_funciones.py">
        <textarea class="code-editor" spellcheck="false">def crear_perfil(nombre, rol="invitado", activo=True):
    """Devuelve un diccionario con los datos básicos del perfil."""
    return {"nombre": nombre.title(), "rol": rol, "activo": activo}


print(crear_perfil("ana", rol="editor"))</textarea>
      </div>

      <div class="interactive-widget" id="m7-pep8-fn-game">
        <div class="widget-title">Mini juego: ¿Cuál función cumple PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Versión A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>def CrearPerfil(nombre, rol = "invitado"):
  return {"nombre": nombre, "rol": rol}</code></pre>
          </div>
          <div class="div-card">
            <strong>Versión B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>def crear_perfil(nombre, rol="invitado"):
    """Devuelve un diccionario con el perfil."""
    return {"nombre": nombre, "rol": rol}</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep7="a">Elegir Versión A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep7="b">Elegir Versión B</button>
        </div>
        <div id="m7-pep8-fn-fb" style="font-size: 0.9rem;"></div>
      </div>
    `
  },
  {
    id: "m7-resumen",
    title: "Resumen del Módulo 7",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 7</h1>
      <p>
        En este módulo aprendiste a encapsular código en funciones reutilizables, pasar argumentos de todas
        las formas posibles, devolver datos con <code>return</code>, proteger listas con copias, usar
        <code>*args</code>/<code>**kwargs</code> y organizar funciones en módulos.
      </p>

      <h2>Insignias del Módulo 7</h2>
      <div class="badge-grid" id="m7-badges">
        <div class="mod-badge" data-badge="creador">
          <div class="mod-badge-title">🛠️ Creador de funciones</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 7.</div>
        </div>
        <div class="mod-badge" data-badge="devolvedor">
          <div class="mod-badge-title">🎁 Devolvedor</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 7.</div>
        </div>
        <div class="mod-badge" data-badge="guardian2">
          <div class="mod-badge-title">🛡️ Guardián de listas 2</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 8-11 (copia en función).</div>
        </div>
        <div class="mod-badge" data-badge="infinitos">
          <div class="mod-badge-title">♾️ Argumentos infinitos</div>
          <div class="mod-badge-desc">Completa la Lección 5 (<code>*args</code> y <code>**kwargs</code>).</div>
        </div>
        <div class="mod-badge" data-badge="modularizador">
          <div class="mod-badge-title">📦 Modularizador</div>
          <div class="mod-badge-desc">Completa la Lección 6 (módulos e imports).</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 7</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m7-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m7-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th>Concepto</th><th>Sintaxis</th><th>Nota clave</th></tr>
        </thead>
        <tbody>
          <tr><td>Definir</td><td><code>def fn(p="def"):</code></td><td>Docstring <code>"""..."""</code> debajo; defaults al final.</td></tr>
          <tr><td>Retornar</td><td><code>return valor</code></td><td>Sin <code>return</code> devuelve <code>None</code>.</td></tr>
          <tr><td>Proteger lista</td><td><code>fn(lista[:])</code></td><td>Pasa una copia para no mutar la original.</td></tr>
          <tr><td><code>*args</code> / <code>**kwargs</code></td><td><code>def fn(*a, **kw):</code></td><td>Tupla <code>()</code> / Diccionario <code>{}</code>.</td></tr>
          <tr><td>Importar</td><td><code>import m as x</code> / <code>from m import f</code></td><td>Evita <code>from m import *</code>.</td></tr>
          <tr><td>PEP 8</td><td><code>def f(a="x"):</code></td><td>Sin espacios en <code>=</code> de defaults/keywords.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod7-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué palabra clave define una función en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q1" value="a" /> <code>function</code></label>
            <label class="quiz-option"><input type="radio" name="m7q1" value="b" /> <code>def</code></label>
            <label class="quiz-option"><input type="radio" name="m7q1" value="c" /> <code>fn</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cuál es la diferencia entre parámetro y argumento?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q2" value="a" /> El parámetro es la variable en <code>def</code>; el argumento es el valor pasado al llamar.</label>
            <label class="quiz-option"><input type="radio" name="m7q2" value="b" /> Son exactamente lo mismo.</label>
            <label class="quiz-option"><input type="radio" name="m7q2" value="c" /> El parámetro solo existe en módulos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Dónde deben colocarse los parámetros con valor por defecto en <code>def</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q3" value="a" /> Siempre al principio.</label>
            <label class="quiz-option"><input type="radio" name="m7q3" value="b" /> En cualquier posición.</label>
            <label class="quiz-option"><input type="radio" name="m7q3" value="c" /> Después de todos los parámetros sin valor por defecto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué devuelve una función si no tiene sentencia <code>return</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q4" value="a" /> <code>0</code></label>
            <label class="quiz-option"><input type="radio" name="m7q4" value="b" /> <code>None</code></label>
            <label class="quiz-option"><input type="radio" name="m7q4" value="c" /> <code>False</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Cómo pasas una lista a una función evitando que modifique la original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q5" value="a" /> <code>mi_funcion(lista[:])</code></label>
            <label class="quiz-option"><input type="radio" name="m7q5" value="b" /> <code>mi_funcion(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m7q5" value="c" /> <code>mi_funcion(*lista)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿En qué tipo de dato agrupa Python los argumentos recibidos por <code>*args</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q6" value="a" /> Una lista.</label>
            <label class="quiz-option"><input type="radio" name="m7q6" value="b" /> Un diccionario.</label>
            <label class="quiz-option"><input type="radio" name="m7q6" value="c" /> Una tupla.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿En qué tipo de dato agrupa Python los pares recibidos por <code>**kwargs</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q7" value="a" /> Una tupla.</label>
            <label class="quiz-option"><input type="radio" name="m7q7" value="b" /> Un diccionario.</label>
            <label class="quiz-option"><input type="radio" name="m7q7" value="c" /> Un conjunto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. Tras <code>from pizza import hacer_pizza as hp</code>, ¿cómo llamas a la función?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q8" value="a" /> <code>hp()</code></label>
            <label class="quiz-option"><input type="radio" name="m7q8" value="b" /> <code>pizza.hp()</code></label>
            <label class="quiz-option"><input type="radio" name="m7q8" value="c" /> <code>hacer_pizza()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Por qué no se recomienda <code>from modulo import *</code> en proyectos reales?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q9" value="a" /> Porque no funciona en Python 3.</label>
            <label class="quiz-option"><input type="radio" name="m7q9" value="b" /> Porque borra el módulo original.</label>
            <label class="quiz-option"><input type="radio" name="m7q9" value="c" /> Porque puede provocar conflictos de nombres y hace el código menos legible.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Según PEP 8, ¿cómo se escribe un parámetro con valor por defecto?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q10" value="a" /> <code>def fn(color = "rojo"):</code></label>
            <label class="quiz-option"><input type="radio" name="m7q10" value="b" /> <code>def fn(color="rojo"):</code></label>
            <label class="quiz-option"><input type="radio" name="m7q10" value="c" /> <code>def Fn(Color="rojo"):</code></label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
