window.MOD7_PART2 = [
  {
    id: "m7-leccion-5",
    title: "Lección 5. Número arbitrario de argumentos (*args / **kwargs)",
    isSub: false,
    html: `
      <h1>Lección 5 — Número arbitrario de argumentos (*args / **kwargs)</h1>
      <p>
        Piensa en la función integrada <code>print()</code> de Python: puedes llamarla sin argumentos
        (<code>print()</code>), con uno (<code>print("hola")</code>) o con diez valores separados por comas y además
        pasarle opciones con nombre como <code>sep=" - "</code> y <code>end="!"</code>. Si tuvieras que escribir veinte
        parámetros opcionales distintos para una función de pedidos de pizza o de construcción de perfiles de usuario,
        tu firma sería inmanejable.
      </p>
      <p>
        Python resuelve esto con los operadores de empaquetado <code>*args</code> y <code>**kwargs</code>, que permiten a
        una función aceptar cualquier cantidad de argumentos posicionales y de palabra clave.
      </p>

      <h2>5.1 Empaquetado con <code>*args</code> (tupla) y <code>**kwargs</code> (diccionario)</h2>
      <p>
        Un asterisco delante de un parámetro (por convención llamado <code>*args</code>, aunque puedes llamarlo
        <code>*ingredientes</code>) recoge todos los argumentos posicionales sobrantes en una <strong>tupla</strong>.
        Doble asterisco (<code>**kwargs</code> o <code>**info</code>) recoge todos los pares <code>clave=valor</code>
        adicionales en un <strong>diccionario</strong>.
      </p>

      <div class="code-playground" data-filename="args_kwargs_demo.py">
        <textarea class="code-editor" spellcheck="false">def hacer_pizza(tamano, *ingredientes):
    print(f"Pizza de {tamano} cm con tupla:", ingredientes)
    for ing in ingredientes:
        print(f" - {ing}")

def construir_perfil(nombre, apellido, **info):
    info["nombre"] = nombre
    info["apellido"] = apellido
    return info

hacer_pizza(35, "queso", "champiñones", "aceitunas")
print(construir_perfil("Ada", "Lovelace", ciudad="Londres", campo="Informática"))</textarea>
      </div>

      <p>
        En la línea 11, el primer argumento <code>35</code> entra en el parámetro fijo <code>tamano</code>. Los tres
        strings restantes (<code>"queso"</code>, <code>"champiñones"</code>, <code>"aceitunas"</code>) son empaquetados
        automáticamente por Python en la tupla <code>ingredientes</code>, incluso si solo pasaras uno o ninguno (en cuyo
        caso sería una tupla vacía <code>()</code>). Como es una tupla normal, puedes recorrerla con <code>for</code>,
        medir su longitud con <code>len(ingredientes)</code> o indexarla.
      </p>
      <p>
        En la línea 12, <code>"Ada"</code> y <code>"Lovelace"</code> llenan <code>nombre</code> y <code>apellido</code>,
        mientras que <code>ciudad="Londres"</code> y <code>campo="Informática"</code> se guardan dentro del diccionario
        <code>info</code>, al que luego añadimos las claves base antes de retornarlo. Si nadie pasa argumentos clave
        extra, <code>info</code> simplemente será un diccionario vacío <code>{}</code> listo para usarse sin errores.
      </p>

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

      <h2>5.2 Orden estricto de firma y error de sintaxis al violarlo</h2>
      <p>
        Cuando combinas varios tipos de parámetros en una misma función, Python exige un orden estricto de izquierda a
        derecha: primero <strong>posicionales</strong>, luego <strong><code>*args</code></strong>, luego parámetros
        <strong>solo de palabra clave</strong> (<em>keyword-only</em>) y finalmente <strong><code>**kwargs</code></strong>.
        Colocar <code>**kwargs</code> antes de <code>*args</code> o de un posicional lanza <code>SyntaxError</code>:
      </p>

      <div class="code-block"><pre><code>def firma_invalida(**kwargs, *args):
    pass

# File "order_err.py", line 1
#     def firma_invalida(**kwargs, *args):
#                        ^^^^^^^^
# SyntaxError: arguments cannot follow var-keyword argument</code></pre></div>

      <p>
        Todo parámetro normal escrito después de <code>*args</code> (por ejemplo <code>def pedir(a, *args, urgente=False):</code>)
        se vuelve <em>keyword-only</em>: solo puede pasarse por nombre (<code>urgente=True</code>), evitando llamadas
        ambiguas.
      </p>

      <div class="code-playground" data-filename="signature_order.py">
        <textarea class="code-editor" spellcheck="false">def registrar_evento(tipo, *etiquetas, urgente=False, **metadatos):
    print("Tipo:", tipo, "| Urgente:", urgente)
    print("Etiquetas (*args):", etiquetas)
    print("Metadatos (**kwargs):", metadatos)

registrar_evento("login", "web", "oauth", urgente=True, ip="10.0.0.1")</textarea>
      </div>

      <p>
        Observa cómo <code>"login"</code> va a <code>tipo</code>, <code>"web"</code> y <code>"oauth"</code> llenan la
        tupla <code>etiquetas</code>, <code>urgente=True</code> configura el parámetro keyword-only y <code>ip="10.0.0.1"</code>
        entra en <code>metadatos</code>. Si quien llama olvidara escribir el nombre <code>urgente=</code> e intentara
        pasar <code>True</code> por posición, Python lo incluiría dentro de la tupla <code>etiquetas</code> en lugar de
        asignarlo a <code>urgente</code>.
      </p>
      <p>
        Esta separación estricta garantiza que las opciones booleanas críticas nunca se activen por accidente mediante
        un argumento posicional sobrante, haciendo que las llamadas complejas sean mucho más legibles y seguras cuando
        mantienes bibliotecas o funciones compartidas por todo el equipo.
      </p>

      <h2>5.3 Desempaquetar colecciones al llamar (<code>f(*lista, **diccionario)</code>)</h2>
      <p>
        Los mismos asteriscos funcionan en sentido inverso en el momento de la <strong>llamada</strong>: <code>*lista</code>
        desempaqueta cualquier lista o tupla en argumentos posicionales individuales, y <code>**diccionario</code>
        desempaqueta un diccionario completo en argumentos con nombre <code>clave=valor</code> listos para recibirse en
        cualquier función compatible.
      </p>

      <div class="code-playground" data-filename="desempaquetar_llamada.py">
        <textarea class="code-editor" spellcheck="false">def sumar_tres(a, b, c):
    return a + b + c

valores = [10, 20, 30]
print("Desempaquetando lista con *:", sumar_tres(*valores))

def saludar_con_rol(nombre, rol="usuario"):
    print(f"{nombre} -> {rol}")

datos = {"nombre": "Elena", "rol": "admin"}
saludar_con_rol(**datos)</textarea>
      </div>

      <p>
        En la línea 5, <code>*valores</code> expande <code>[10, 20, 30]</code> como si hubieras escrito
        <code>sumar_tres(10, 20, 30)</code> directamente. En la línea 11, <code>**datos</code> expande el diccionario en
        <code>nombre="Elena", rol="admin"</code> de forma automática y limpia.
      </p>
      <p>
        Esta técnica es oro puro cuando lees configuraciones desde archivos JSON o bases de datos como diccionarios y
        quieres pasarlas directamente a funciones que esperan parámetros con nombre, o cuando escribes funciones
        envoltorio (<em>wrappers</em>) que reenvían todos sus argumentos hacia otra función interna mediante
        <code>otra_funcion(*args, **kwargs)</code> sin tener que repetir su lista de parámetros uno por uno.
      </p>

      <div class="callout">
        <div class="callout-title"><code>*args</code> siempre crea una tupla, no una lista</div>
        <p>
          Dentro de la función no puedes hacer <code>args.append(...)</code> porque <code>args</code> es una tupla
          inmutable. Si necesitas mutarla, ordenarla o eliminar elementos, conviértela primero con <code>list(args)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El nombre <code>args</code> y <code>kwargs</code> es convención, el asterisco es la sintaxis</div>
        <p>
          Lo que hace la magia es <code>*</code> y <code>**</code>. En funciones de dominio específico es mucho más claro
          usar nombres descriptivos como <code>*ingredientes</code> o <code>**atributos_usuario</code> para que cualquier
          lector entienda qué valores espera recibir la firma.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al desempaquetar <code>*lista</code> con longitud incorrecta</div>
        <p>
          Si <code>sumar_tres</code> espera 3 argumentos y haces <code>sumar_tres(*[1, 2])</code>, Python lanzará
          <code>TypeError: missing 1 required positional argument: 'c'</code>. Del mismo modo, pasar cuatro elementos con
          <code>*[1, 2, 3, 4]</code> fallará por exceso de argumentos posicionales a menos que la función acepte
          <code>*args</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Las claves de <code>**diccionario</code> deben coincidir con parámetros válidos</div>
        <p>
          Si desempaquetas <code>**datos</code> en una función que no acepta <code>**kwargs</code> y el diccionario trae
          una clave desconocida, fallará con <code>TypeError: got an unexpected keyword argument</code>. Además, todas las
          claves del diccionario deben ser cadenas de texto válidas como identificadores Python.
        </p>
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
        Cuando un programa empieza a crecer y acumula decenas de funciones de cálculo, validación y formato en un solo
        archivo de mil líneas, encontrar un bug se vuelve lento y reutilizar una función en otro proyecto obliga a copiar
        y pegar código. La solución profesional es separar tus funciones por tema en archivos <code>.py</code>
        independientes llamados <strong>módulos</strong> e importarlos desde tu programa principal.
      </p>
      <p>
        Gracias al sistema de archivos virtual de Pyodide en este editor, puedes experimentar con múltiples pestañas
        reales (<code>pizza.py</code> y <code>main.py</code>) ejecutándose juntas en el navegador.
      </p>

      <h2>6.1 Las 5 formas de importar un módulo</h2>
      <p>
        Python ofrece cinco sintaxis de importación según cuánto control necesites sobre el espacio de nombres
        (<em>namespace</em>) de tu archivo actual:
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="pizza.py" spellcheck="false">def hacer_pizza(tamano, *ingredientes):
    """Prepara una pizza con los ingredientes indicados."""
    print(f"Preparando pizza de {tamano} cm con:")
    for ing in ingredientes:
        print(" -", ing)</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">import pizza
from pizza import hacer_pizza as hp

pizza.hacer_pizza(40, "pepperoni", "champiñones")
hp(30, "queso extra")</textarea>
      </div>

      <p>
        Al ejecutar <code>main.py</code>, Python localiza el archivo <code>pizza.py</code> en la misma carpeta, lo
        compila a <em>bytecode</em> y ejecuta su cuerpo una única vez para registrar sus funciones en memoria bajo el
        espacio de nombres <code>pizza</code>. Con <code>import pizza</code> invocas mediante el prefijo
        <code>pizza.hacer_pizza(...)</code>, manteniendo siempre explícito de dónde proviene cada función.
      </p>
      <p>
        Con <code>from pizza import hacer_pizza as hp</code> traes únicamente esa función al ámbito actual con un alias
        corto <code>hp</code>, evitando chocar con otra función local que pudiera llamarse igual y ahorrando escritura
        cuando la invocas muchas veces en el mismo archivo.
      </p>

      <table>
        <thead>
          <tr><th>Forma</th><th>Sintaxis</th><th>Cómo se llama</th><th>Cuándo usarla</th></tr>
        </thead>
        <tbody>
          <tr><td>1. Módulo completo</td><td><code>import pizza</code></td><td><code>pizza.hacer_pizza()</code></td><td>Evita colisiones de nombres.</td></tr>
          <tr><td>2. Función específica</td><td><code>from pizza import hacer_pizza</code></td><td><code>hacer_pizza()</code></td><td>Cuando solo necesitas 1 o 2 funciones.</td></tr>
          <tr><td>3. Alias a función</td><td><code>from pizza import hacer_pizza as hp</code></td><td><code>hp()</code></td><td>Si el nombre es largo o choca con otro.</td></tr>
          <tr><td>4. Alias a módulo</td><td><code>import pizza as p</code></td><td><code>p.hacer_pizza()</code></td><td>Nombres de módulo cortos (ej. <code>np</code>, <code>pd</code>).</td></tr>
          <tr><td>5. Todo (<code>*</code>)</td><td><code>from pizza import *</code></td><td><code>hacer_pizza()</code></td><td><strong>Evitarla</strong> (contamina y sobrescribe nombres).</td></tr>
        </tbody>
      </table>

      <h2>6.2 Error deliberado: <code>ModuleNotFoundError</code> al importar</h2>
      <p>
        Si escribes mal el nombre del archivo o el módulo no existe en la ruta de búsqueda de Python (<code>sys.path</code>),
        la importación falla inmediatamente antes de ejecutar el resto del programa:
      </p>

      <div class="code-block"><pre><code>import piza_inexistente

# Traceback (most recent call last):
#   File "main.py", line 1, in &lt;module&gt;
#     import piza_inexistente
# ModuleNotFoundError: No module named 'piza_inexistente'</code></pre></div>

      <p>
        Verifica siempre que el nombre del archivo <code>.py</code> coincida exactamente (en minúsculas y sin extensión
        <code>.py</code> en el <code>import</code>) y que esté en el mismo directorio del proyecto o dentro de un paquete
        reconocido por el intérprete.
      </p>

      <h2>6.3 Proteger pruebas locales con <code>if __name__ == "__main__":</code></h2>
      <p>
        Cada vez que importas un módulo, Python ejecuta todas las instrucciones de nivel superior que haya en ese archivo.
        Si dejaste un <code>print()</code> de prueba suelto en <code>utilidades.py</code>, se imprimirá cada vez que otro
        archivo lo importe. Para evitarlo, protege el bloque de prueba bajo <code>if __name__ == "__main__":</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="utilidades.py" spellcheck="false">def doble(x):
    return x * 2

if __name__ == "__main__":
    print("Prueba interna en utilidades.py:", doble(5))</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">import utilidades

print("Llamado desde main.py:", utilidades.doble(7))</textarea>
      </div>

      <p>
        Cuando ejecutas directamente <code>utilidades.py</code>, Python asigna a su variable especial <code>__name__</code>
        el valor <code>"__main__"</code> y corre la prueba interna. Pero cuando es importado desde <code>main.py</code>,
        <code>utilidades.__name__</code> vale <code>"utilidades"</code>, por lo que el <code>if</code> da
        <code>False</code> y solo se carga la función <code>doble</code> en silencio sin imprimir mensajes de prueba no
        deseados en la consola del usuario.
      </p>

      <div class="code-playground" data-filename="alias_modulo.py">
        <textarea class="code-editor" spellcheck="false">import math as m
from math import sqrt

print("Raíz con alias de módulo:", m.sqrt(81))
print("Raíz importada directa:", sqrt(81))</textarea>
      </div>

      <p>
        Incluso con módulos de la biblioteca estándar como <code>math</code> puedes combinar alias y funciones directas,
        manteniendo tu código expresivo y libre de ambigüedades. Esta misma arquitectura modular es la que permite que
        proyectos de cientos de miles de líneas —como servidores web o herramientas científicas— se organicen en
        paquetes limpios donde cada archivo tiene una responsabilidad clara y pruebas unitarias independientes.
      </p>
      <p>
        Cuando diseñas tus propios módulos pensando desde el primer día en que otro archivo los importará, evitas
        código suelto con efectos secundarios en el nivel raíz del archivo y concentras toda la ejecución interactiva bajo
        el resguardo seguro de <code>if __name__ == "__main__":</code>.
      </p>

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

      <div class="callout">
        <div class="callout-title">Por qué evitar <code>from modulo import *</code></div>
        <p>
          Importar todo con <code>*</code> vuelca decenas de nombres invisibles en tu archivo y puede sobrescribir en
          silencio una función tuya que se llamara igual. Además, dificulta que cualquier lector o herramienta de análisis
          sepa de qué módulo provino cada función utilizada.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No nombres tus archivos igual que módulos estándar</div>
        <p>
          Si creas un archivo llamado <code>random.py</code> o <code>math.py</code> en tu carpeta, Python lo importará en
          lugar del módulo oficial de la biblioteca estándar, provocando errores extraños de atributos faltantes
          (<code>AttributeError</code>) difícil de rastrear.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Python cachea los módulos ya importados</div>
        <p>
          Si importas el mismo módulo en tres archivos distintos durante una ejecución, Python lo carga solo la primera
          vez y reutiliza la referencia guardada en <code>sys.modules</code>, evitando lecturas repetidas del disco.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Coloca todos los <code>import</code> al inicio del archivo</div>
        <p>
          PEP 8 exige agrupar las importaciones en la parte superior del módulo —primero biblioteca estándar, luego
          librerías de terceros y por último módulos locales— para que cualquier lector vea de inmediato de qué
          dependencias externas depende el archivo.
        </p>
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
      <p>
        Escribir una función que funciona es solo el punto de partida. En un proyecto real, otros ingenieros llamarán a
        tus funciones leyendo únicamente su nombre, su lista de parámetros y su docstring, sin entrar a descifrar cada
        línea del cuerpo interno. Si tus funciones mezclan estilos de nombres, pegan espacios donde no van o concentran
        cien líneas haciendo cinco tareas distintas, mantener el código se vuelve una pesadilla.
      </p>
      <p>
        En esta última lección del módulo repasaremos las reglas oficiales de <strong>PEP 8</strong> y el diseño limpio
        para funciones profesionales en Python.
      </p>

      <h2>7.1 Nombres <code>snake_case</code>, docstrings y espaciado en <code>=</code></h2>
      <p>
        PEP 8 establece tres reglas visuales inmediatas: usa nombres descriptivos en minúsculas con guiones bajos
        (<code>snake_case</code>, nunca <code>CamelCase</code> que se reserva para clases), incluye un docstring conciso
        debajo de <code>def</code>, y <strong>no pongas espacios alrededor del signo <code>=</code></strong> en valores
        por defecto ni en argumentos por palabra clave.
      </p>

      <div class="code-playground" data-filename="pep8_funciones.py">
        <textarea class="code-editor" spellcheck="false">def crear_perfil(nombre, rol="invitado", activo=True):
    """Devuelve un diccionario con los datos básicos del perfil."""
    return {
        "nombre": nombre.strip().title(),
        "rol": rol,
        "activo": activo,
    }


print(crear_perfil("ana", rol="editor"))</textarea>
      </div>

      <p>
        Observa la diferencia visual en la línea 1 y en la línea 10: aunque en asignaciones normales escribimos
        <code>edad = 20</code> con espacios, dentro de los paréntesis de <code>def</code> y en las llamadas keyword
        escribimos <code>rol="invitado"</code> y <code>rol="editor"</code> sin espacios. Así distingues al instante un
        parámetro de una asignación de variable común.
      </p>
      <p>
        También nota las <strong>dos líneas en blanco</strong> entre la definición de la función de nivel superior y el
        código principal en la línea 10: PEP 8 exige exactamente dos líneas en blanco antes y después de cada función o
        clase de nivel superior para dar aire visual al archivo.
      </p>

      <h2>7.2 Dividir firmas largas respetando el límite de 79 caracteres</h2>
      <p>
        Cuando una función recibe cinco o seis parámetros con valores por defecto, escribir toda la firma en una sola
        línea supera fácilmente los 79 caracteres de PEP 8. La solución idiomática es partir la firma poniendo un parámetro
        por línea con doble indentación (8 espacios) para distinguir visualmente la firma del cuerpo de la función:
      </p>

      <div class="code-playground" data-filename="long_signature.py">
        <textarea class="code-editor" spellcheck="false">def generar_factura(
        cliente,
        subtotal,
        impuesto=0.19,
        descuento=0.0,
        moneda="USD"):
    """Calcula el total formateado de una factura."""
    total = (subtotal - descuento) * (1 + impuesto)
    return f"{cliente.title()}: {total:.2f} {moneda}"


print(generar_factura("sofia", 120.0, descuento=10.0))</textarea>
      </div>

      <p>
        Al indentar los parámetros con 8 espacios en las líneas 2 a 6, el lector no los confunde con el cuerpo de la
        función (que comienza en la línea 8 con 4 espacios). Este formato limpio también facilita las revisiones de código
        en Git porque añadir o quitar un parámetro en el futuro modifica una sola línea aislada sin alterar el resto de la
        firma. De forma alternativa, también puedes alinear cada parámetro debajo del paréntesis de apertura siempre que
        no excedas los 79 caracteres.
      </p>

      <h2>7.3 Una sola responsabilidad y comparación de código ilegible vs. limpio</h2>
      <p>
        Observa este anti-patrón típico donde una función viola PEP 8 en nombres, espacios, sangría y mezcla múltiples
        responsabilidades sin docstring:
      </p>

      <div class="code-block"><pre><code># Anti-patrón: mal estilo + demasiadas responsabilidades
def Proc(L, d = 0):
  t=0
  for x in L:
    t+=x
  t=t*(1-d)
  print("Total:",t)
  return t</code></pre></div>

      <p>
        Nadie sabe qué son <code>Proc</code>, <code>L</code> o <code>d</code> sin leer todo el código, mezcla
        indentación de 2 espacios, pega <code>=</code> en asignaciones pero lo separa en el default <code>d = 0</code>, y
        además imprime por consola y retorna a la vez. Veamos cómo queda refactorizado en funciones cortas de una sola
        responsabilidad:
      </p>

      <div class="code-playground" data-filename="single_responsibility.py">
        <textarea class="code-editor" spellcheck="false">def calcular_total_con_descuento(precios, descuento=0.0):
    """Suma una lista de precios y aplica un descuento proporcional."""
    subtotal = sum(precios)
    return subtotal * (1 - descuento)


def mostrar_resumen(total):
    """Imprime el monto final formateado a dos decimales."""
    print(f"Total final: \${total:.2f}")


total_compra = calcular_total_con_descuento([25.0, 15.0], descuento=0.10)
mostrar_resumen(total_compra)</textarea>
      </div>

      <p>
        Ahora cada función hace exactamente una cosa bien hecha, es reutilizable por separado y cumple todas las pautas
        de PEP 8 sin necesidad de comentarios aclaratorios. Separar el cálculo puro (<code>calcular_total_con_descuento</code>)
        de la presentación por pantalla (<code>mostrar_resumen</code>) también te permitirá escribir pruebas automáticas
        en el Módulo 9 sin tener que capturar la salida de <code>print()</code>.
      </p>
      <p>
        Recuerda que aplicar estas reglas desde el principio convierte tu código en una lectura fluida para todo el
        equipo y evita discusiones innecesarias durante las revisiones de código, especialmente cuando las combinas con
        formateadores automáticos modernos como <code>black</code> o <code>ruff</code>.
      </p>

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

      <div class="callout">
        <div class="callout-title">Excepción: con anotaciones de tipo sí van espacios alrededor de <code>=</code></div>
        <p>
          Cuando en proyectos avanzados añadas tipos (<code>def fn(edad: int = 18) -&gt; str:</code>), PEP 8 sí pide
          espacios alrededor de <code>=</code> para separar visualmente el tipo del valor por defecto.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Usa verbos en infinitivo para nombrar funciones</div>
        <p>
          Nombra las funciones por la acción que realizan (<code>calcular_total</code>, <code>validar_correo</code>,
          <code>obtener_usuario</code>) y reserva los sustantivos para variables y clases. Un buen nombre reduce la
          necesidad de comentarios y hace que el código se lea como prosa técnica.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Dos líneas en blanco entre funciones de módulo, una dentro de clases</div>
        <p>
          En el nivel superior del archivo van 2 líneas en blanco entre funciones. Dentro de una clase (que veremos en el
          Módulo 8), entre métodos se deja 1 sola línea en blanco para mantener los métodos agrupados visualmente dentro
          de su bloque.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Evita funciones con más de 4 o 5 parámetros posicionales</div>
        <p>
          Si una función exige ocho argumentos seguidos, es difícil llamarla sin equivocarse de orden o tipo. Agrúpalos
          en un diccionario, usa argumentos keyword-only o divide la función en pasos más pequeños y fáciles de probar.
        </p>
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
