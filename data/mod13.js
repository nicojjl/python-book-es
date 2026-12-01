/**
 * Módulo 13: POO Avanzada + Mini Banco v1 (Plantilla v2 — 6 lecciones, resumen y proyecto).
 */
window.MOD13_DATA = [
  {
    id: "m13-leccion-1",
    title: "Lección 1. Representación y comparaciones",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-2">Clases y métodos (M8-L2)</a> y <a href="#m12-proyecto-4">Proyecto Integrador 4: Mini Banco (M12)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Definir representaciones útiles para usuarios y depuración con <code>__str__</code> y <code>__repr__</code>.</li>
            <li>Implementar comparaciones de igualdad y orden con <code>__eq__</code>, <code>__lt__</code> y <code>@total_ordering</code>.</li>
            <li>Entender la relación entre <code>__eq__</code> y <code>__hash__</code> al guardar objetos en conjuntos o diccionarios.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 1: Representación y comparaciones</h1>

      <p>Cuando imprimes una instancia de una clase que escribiste en el Módulo 8, Python muestra algo como <code>&lt;Cuenta object at 0x...&gt;</code>: un mensaje útil para el intérprete, pero inútil para una persona que depura una transferencia en una cooperativa de ahorro en Santiago. Peor aún, si comparas dos objetos con los mismos datos mediante <code>==</code>, Python responde <code>False</code> porque por defecto compara direcciones de memoria, no valores. En esta primera lección del Módulo 13 aprenderás a enseñar a tus clases a presentarse y compararse como tipos nativos de Python.</p>

      <h2>1. Representación legible: <code>__repr__</code> frente a <code>__str__</code></h2>
      <p>Los <strong>métodos especiales</strong> (o <em><span lang="en">dunder</span></em>, por <em>double underscore</em>) son el protocolo interno que Python invoca cuando usas <code>print()</code>, <code>str()</code>, <code>repr()</code>, <code>==</code> o <code>&lt;</code>. Antes de definir ninguno, tendrías que llamar manualmente a métodos ad hoc como <code>dinero.mostrar()</code> en todo tu programa. Al implementar <code>__repr__(self)</code> defines una representación técnica inequívoca pensada para desarrolladores (idealmente válida como expresión Python, por ejemplo <code>Dinero(15000, 'CLP')</code>). Al implementar <code>__str__(self)</code> defines el formato amigable para personas (por ejemplo <code>$15.000 CLP</code>). Si solo escribes <code>__repr__</code>, Python lo reutiliza automáticamente cuando alguien llama a <code>str()</code> o <code>print()</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente definimos tanto <code>__repr__</code> como <code>__str__</code> en la clase <code>Dinero</code>. ¿Cuál de los dos aparece cuando imprimimos <code>pago</code> directamente y cuál aparece cuando imprimimos una lista <code>[pago]</code>?</p>
      </details>

      <div class="code-playground" data-filename="repr_vs_str.py">
        <textarea class="code-editor" spellcheck="false">class Dinero:
    def __init__(self, monto, moneda="CLP"):
        self.monto = monto
        self.moneda = moneda

    def __repr__(self):
        return f"Dinero({self.monto}, {self.moneda!r})"

    def __str__(self):
        return f"\${self.monto} {self.moneda}"

pago = Dinero(15000, "CLP")
print("Con print (usa __str__):", pago)
print("Con repr():", repr(pago))
print("Dentro de una lista (usa __repr__):", [pago])</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Comenta temporalmente el método <code>__str__</code> y vuelve a ejecutar el código: comprobarás que <code>print(pago)</code> recurre automáticamente a <code>__repr__</code> como respaldo limpio.</p>
      </div>

      <h2>2. Comparaciones de valor: <code>__eq__</code>, <code>__lt__</code> y <code>NotImplemented</code></h2>
      <p>Sin <code>__eq__</code>, dos instancias creadas por separado —como <code>Dinero(5000, "CLP")</code> y <code>Dinero(5000, "CLP")</code>— no se consideran iguales porque ocupan lugares distintos en memoria. Al implementar <code>__eq__(self, otro)</code> decides qué significa igualdad de valor. Si <code>otro</code> no es una instancia compatible, el patrón profesional es <code>return NotImplemented</code> (nunca <code>raise NotImplementedError</code>): eso avisa a Python que consulte al otro operando y, si ninguno sabe compararse, devuelva <code>False</code> en <code>==</code> o lance <code>TypeError</code> limpio en <code>&lt;</code>.</p>
      <p>Para ordenar objetos con <code>sorted()</code> basta definir <code>__eq__</code> y <code>__lt__</code> (menor que). Si quieres los seis operadores (<code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>==</code>, <code>!=</code>) sin repetir código, decora tu clase con <code>@functools.total_ordering</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Definimos <code>__eq__</code> y <code>__lt__</code> en <code>Dinero</code> exigiendo la misma moneda para comparar orden. ¿Qué devolverá <code>a == b</code> y en qué orden saldrá <code>sorted([c, a, d])</code>?</p>
      </details>

      <div class="code-playground" data-filename="comparaciones_dinero.py">
        <textarea class="code-editor" spellcheck="false">from functools import total_ordering

@total_ordering
class Dinero:
    def __init__(self, monto, moneda="CLP"):
        self.monto = monto
        self.moneda = moneda

    def __repr__(self):
        return f"Dinero({self.monto}, {self.moneda!r})"

    def __eq__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        return self.monto == otro.monto and self.moneda == otro.moneda

    def __lt__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        if self.moneda != otro.moneda:
            raise ValueError("No se pueden comparar monedas distintas")
        return self.monto < otro.monto

a = Dinero(5000, "CLP")
b = Dinero(5000, "CLP")
c = Dinero(12000, "CLP")
d = Dinero(2500, "CLP")
print("¿a == b?:", a == b)
print("¿c >= a?:", c >= a)
print("Ordenados:", sorted([c, a, d]))</textarea>
      </div>

      <p>Piensa en el modelo mental detrás de las comparaciones en Python: cuando escribes <code>a == b</code>, Python intenta primero <code>a.__eq__(b)</code>. Si ese método devuelve <code>NotImplemented</code>, Python da la vuelta a la operación e intenta <code>b.__eq__(a)</code>. Solo si ambos responden <code>NotImplemented</code>, Python recurre a comparar identidad (<code>a is b</code>). Con <code>a &lt; b</code> ocurre el mismo mecanismo reflejado: si <code>a.__lt__(b)</code> devuelve <code>NotImplemented</code>, Python intenta <code>b.__gt__(a)</code> antes de lanzar un <code>TypeError</code> limpio.</p>
      <p>En la práctica profesional de equipos que mantienen sistemas financieros, escribir un buen <code>__repr__</code> ahorra horas de depuración: cuando una prueba unitaria de <code>unittest</code> falla con <code>AssertionError</code> o cuando inspeccionas una lista de cien transacciones en la consola, ver <code>Dinero(15000, 'CLP') != Dinero(1500, 'CLP')</code> te señala el error en dos segundos, mientras que el formato por defecto de dirección de memoria te obliga a abrir un depurador paso a paso. Y recuerda: si tu clase representa un valor que nunca debería cambiar después de crearse —como una fracción matemática simplificada o un monto con moneda—, conviene dejarla inmutable y definir <code>__hash__</code> devolviendo <code>hash((self.monto, self.moneda))</code> para poder usarla como clave de diccionario o dentro de un conjunto sin sorpresas. Con esta base sólida, tus objetos ya participan de forma natural en listas ordenadas, tablas de búsqueda, reportes legibles y pruebas unitarias expresivas, dejando atrás para siempre las salidas crípticas de direcciones de memoria. Recuerda también que en Python el operador <code>!=</code> se deriva automáticamente de <code>__eq__</code>, por lo que nunca necesitas escribir <code>__ne__</code> manualmente salvo en casos muy excepcionales. Adoptar <code>__repr__</code>, <code>__str__</code> y comparaciones por valor desde el inicio vuelve cualquier clase mucho más fácil de depurar, probar y reutilizar en el resto del libro.</p>

      <h3>Visualizador interactivo de métodos especiales</h3>
      <div id="m13-vector-demo" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar que definir <code>__eq__</code> desactiva <code>__hash__</code></div>
        <p>En Python existe un contrato estricto: si dos objetos son iguales (<code>a == b</code>), deben producir el mismo <code>hash()</code>. Por eso, en cuanto defines <code>__eq__</code> en una clase mutable, Python asigna automáticamente <code>__hash__ = None</code>. Si intentas meter una instancia en un <code>set</code> o usarla como clave de <code>dict</code>, Python 3.12 lanza <code>TypeError: unhashable type: 'Dinero'</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_unhashable.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">class Dinero:
    def __init__(self, monto):
        self.monto = monto

    def __eq__(self, otro):
        return isinstance(otro, Dinero) and self.monto == otro.monto

conjunto = {Dinero(1000)}</textarea>
      </div>

      <h2>3. Comparación por defecto y cuándo sí implementar <code>__hash__</code></h2>
      <p>Observa también qué ocurre cuando intentas comparar con <code>&lt;</code> dos instancias de una clase que no definió <code>__lt__</code>: Python 3.12 detiene el programa con <code>TypeError: '&lt;' not supported between instances of 'Punto' and 'Punto'</code>. Solo debes definir <code>__hash__</code> en objetos <strong>inmutables</strong> (cuyos atributos no cambien tras la creación); si un objeto cambiara después de entrar en un <code>set</code>, quedaría perdido en la tabla hash.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: comparar sin definir <code>__eq__</code> ni <code>__lt__</code></div>
        <p>Sin <code>__eq__</code>, <code>Punto(1, 2) == Punto(1, 2)</code> devuelve <code>False</code> (compara identidad), y <code>Punto(1, 2) &lt; Punto(3, 4)</code> lanza <code>TypeError: '&lt;' not supported between instances of 'Punto' and 'Punto'</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_sin_lt.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p1 = Punto(1, 2)
p2 = Punto(1, 2)
print("Sin __eq__, p1 == p2 es:", p1 == p2)
print(p1 < p2)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 1</div>
        <p>En <code>docs/MINIBANCO.md</code> fijamos la entidad <code>Dinero(monto, moneda="CLP")</code> heredada del puente de M12. Con <code>__repr__</code>, <code>__str__</code>, <code>__eq__</code> y <code>__lt__</code> ya puedes imprimir comprobantes limpios y ordenar montos con <code>sorted()</code> rechazando mezclas de monedas distintas.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Qué debe devolver <code>__eq__(self, otro)</code> cuando <code>otro</code> es de un tipo incompatible?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Devolver NotImplemented permite a Python delegar la comparación al otro operando de forma limpia."><input type="radio" name="m13l1q1" value="a" /> <code>return NotImplemented</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: lanzar NotImplementedError rompe las comparaciones normales como obj == 'texto'."><input type="radio" name="m13l1q1" value="b" /> <code>raise NotImplementedError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: devolver True haría que tu objeto fuera igual a cualquier tipo incompatible."><input type="radio" name="m13l1q1" value="c" /> <code>return True</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M12) Cuando aplicas <code>@total_ordering</code> encima de una clase, ¿qué mecanismo de Python estás usando?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un generador usa yield para producir valores uno a uno."><input type="radio" name="m13l1q2" value="a" /> Un generador con <code>yield</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: un decorador (aquí decorador de clase) recibe la clase y la devuelve enriquecida con los métodos faltantes."><input type="radio" name="m13l1q2" value="b" /> Un decorador que añade automáticamente los métodos de comparación faltantes.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un comentario no altera el comportamiento de la clase."><input type="radio" name="m13l1q2" value="c" /> Un comentario de documentación.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Defines <code>__eq__</code> en tu clase <code>Boleta</code> y luego intentas ejecutar <code>{boleta1, boleta2}</code>. ¿Qué ocurre?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python desactiva __hash__ automáticamente al definir __eq__ sin __hash__."><input type="radio" name="m13l1q3" value="a" /> Se crea el conjunto sin problemas.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no se convierte en lista automáticamente."><input type="radio" name="m13l1q3" value="b" /> Python lo convierte en una lista.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Lanza TypeError: unhashable type: 'Boleta' porque definir __eq__ pone __hash__ = None."><input type="radio" name="m13l1q3" value="c" /> Lanza <code>TypeError: unhashable type: 'Boleta'</code>.</label>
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
          <li><code>__repr__</code> apunta a desarrolladores (depuración y listas); <code>__str__</code> apunta al usuario final.</li>
          <li>Sin <code>__eq__</code>, <code>==</code> compara identidad en memoria y no los atributos del objeto.</li>
          <li>Devuelve siempre <code>NotImplemented</code> cuando el otro operando no sea de un tipo compatible.</li>
          <li><code>@functools.total_ordering</code> completa <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code> a partir de <code>__eq__</code> y <code>__lt__</code>.</li>
          <li>Definir <code>__eq__</code> desactiva <code>__hash__</code>; solo implementa <code>__hash__</code> en objetos inmutables.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m13-l2">Lección 2</a> enseñarás a tus clases a comportarse como contenedores y soportar operadores aritméticos con <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code>, <code>__contains__</code> y <code>__add__</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-m13-1-2"></div>
`
  },
  {
    id: "m13-l2",
    title: "Lección 2. Contenedores y operadores",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-leccion-1">Representación y comparaciones (M13-L1)</a> y <a href="#m12-leccion-4">Generadores (M12-L4)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Integrar tus clases con <code>len()</code>, <code>in</code>, indexado <code>obj[i]</code> y bucles <code>for</code> mediante el protocolo contenedor.</li>
            <li>Sobrecargar operadores aritméticos con <code>__add__</code> devolviendo siempre objetos nuevos sin mutar los operandos.</li>
            <li>Comprender cómo Python usa <code>__bool__</code> y <code>__len__</code> al evaluar tus objetos en un <code>if</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 2: Contenedores y operadores</h1>

      <p>Piensa en una cartelera de movimientos bancarios o un mazo de cartas de truco argentino: en vez de obligar a quien usa tu clase a escribir <code>len(cuenta.movimientos)</code> o <code>for m in cuenta.obtener_todos():</code>, ¿no sería mucho más natural escribir <code>len(cuenta)</code>, <code>cuenta[0]</code>, <code>for m in cuenta:</code> y <code>monto1 + monto2</code>? Python no reserva esos operadores solo para listas y números incorporados: cualquier clase puede adoptarlos implementando el <strong>protocolo contenedor</strong> y los métodos aritméticos.</p>

      <h2>1. Protocolo contenedor: <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> y <code>__contains__</code></h2>
      <p>En la versión manual, cada operación exige recordar nombres de métodos distintos (<code>cantidad()</code>, <code>obtener(i)</code>, <code>existe(x)</code>). Al implementar los métodos <span lang="en">dunder</span> estándar, tu clase se integra de golpe con todo el ecosistema de Python (<code>len()</code>, rebanadas <code>c[:2]</code>, <code>for</code>, <code>in</code> y <code>bool()</code>):</p>
      <ul>
        <li><code>__len__(self)</code>: responde a <code>len(obj)</code> y debe devolver un entero <code>&gt;= 0</code>.</li>
        <li><code>__getitem__(self, indice)</code>: responde a <code>obj[i]</code> y también a rebanadas <code>obj[1:3]</code> si delegas sobre una lista interna.</li>
        <li><code>__iter__(self)</code>: devuelve un iterador (por ejemplo <code>iter(self._items)</code>) para los bucles <code>for</code>.</li>
        <li><code>__contains__(self, elem)</code>: responde a <code>elem in obj</code> (útil para búsquedas rápidas en un <code>dict</code> o <code>set</code> interno).</li>
      </ul>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente creamos un <code>LibroMovimientos</code> con tres registros. ¿Qué imprimirá <code>len(libro)</code>, <code>libro[-1]</code> y <code>"café" in libro</code>?</p>
      </details>

      <div class="code-playground" data-filename="protocolo_contenedor.py">
        <textarea class="code-editor" spellcheck="false">class LibroMovimientos:
    def __init__(self, registros=None):
        self._registros = list(registros) if registros else []

    def agregar(self, detalle):
        self._registros.append(detalle)

    def __len__(self):
        return len(self._registros)

    def __getitem__(self, indice):
        return self._registros[indice]

    def __iter__(self):
        return iter(self._registros)

    def __contains__(self, texto):
        return any(texto in r for r in self._registros)

libro = LibroMovimientos(["depósito sueldo", "pago café", "transferencia arriendo"])
print("Cantidad:", len(libro))
print("Último:", libro[-1])
print("¿Incluye 'café'?:", "café" in libro)
for item in libro:
    print("-", item)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Prueba imprimir una rebanada <code>libro[:2]</code> en el playground anterior: como <code>__getitem__</code> delega directamente en <code>self._registros[indice]</code>, las rebanadas funcionan sin escribir una línea extra.</p>
      </div>

      <h2>2. Sobrecarga de operadores aritméticos con <code>__add__</code></h2>
      <p>Sumar dos objetos de dominio —como dos <code>Dinero</code> o dos <code>Fraccion</code>— se expresa con <code>__add__(self, otro)</code>. Hay dos reglas de oro: primera, <code>a + b</code> <strong>nunca debe mutar</strong> a <code>a</code> ni a <code>b</code>, sino devolver una instancia nueva; segunda, si <code>otro</code> no es del tipo esperado, devuelve <code>NotImplemented</code> para que Python lance un <code>TypeError</code> claro.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Sumamos <code>Dinero(12000, "CLP") + Dinero(3500, "CLP")</code>. ¿Cambia el valor de <code>d1</code> después de la suma?</p>
      </details>

      <div class="code-playground" data-filename="operador_add.py">
        <textarea class="code-editor" spellcheck="false">class Dinero:
    def __init__(self, monto, moneda="CLP"):
        self.monto = monto
        self.moneda = moneda

    def __repr__(self):
        return f"Dinero({self.monto}, {self.moneda!r})"

    def __add__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        if self.moneda != otro.moneda:
            raise ValueError(f"Monedas incompatibles: {self.moneda} vs {otro.moneda}")
        return Dinero(self.monto + otro.monto, self.moneda)

d1 = Dinero(12000, "CLP")
d2 = Dinero(3500, "CLP")
total = d1 + d2
print("Total:", total)
print("d1 intacto:", d1)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sumar tipos incompatibles o monedas distintas</div>
        <p>Si <code>__add__</code> devuelve <code>NotImplemented</code> ante un entero como <code>Dinero(1000) + 500</code>, Python 3.12 lanza el mensaje estándar <code>TypeError: unsupported operand type(s) for +: 'Dinero' and 'int'</code>. Y si mutaras <code>self.monto += otro.monto</code> dentro de <code>__add__</code>, corromperías las variables originales que comparten la referencia.</p>
      </div>

      <div class="code-playground" data-filename="error_add_tipo.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">class Dinero:
    def __init__(self, monto):
        self.monto = monto

    def __add__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        return Dinero(self.monto + otro.monto)

print(Dinero(1000) + 500)</textarea>
      </div>

      <h2>3. Verdad booleana (<code>__bool__</code>) y respaldo en <code>__len__</code></h2>
      <p>Cuando escribes <code>if libro:</code>, Python busca primero <code>__bool__(self)</code>. Si la clase no define <code>__bool__</code>, Python consulta automáticamente <code>__len__(self)</code>: un contenedor con longitud <code>0</code> se evalúa como <code>False</code> y uno con al menos un elemento como <code>True</code>. Si tampoco existe <code>__len__</code>, cualquier instancia se considera <code>True</code>. Eso significa que implementar <code>__len__</code> te regala gratis comprobaciones limpias como <code>if carrito:</code>.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: devolver un número negativo o flotante desde <code>__len__</code></div>
        <p><code>len(obj)</code> exige estrictamente un entero no negativo. Si <code>__len__</code> devuelve <code>-1</code>, Python 3.12 lanza <code>ValueError: __len__() should return &gt;= 0</code>, y si devuelve un flotante lanza <code>TypeError: 'float' object cannot be interpreted as an integer</code>.</p>
      </div>

      <p>Veamos por qué implementar estos cuatro métodos cambia por completo la ergonomía de tus clases. Sin protocolo contenedor, cualquier función auxiliar que reciba tu objeto tiene que conocer sus nombres internos (<code>cuenta._movimientos</code>), acoplando el resto del programa a un detalle privado de implementación. Si mañana cambias la lista interna por una cola de tamaño fijo o por registros cargados bajo demanda, todo el código externo se rompe. En cambio, cuando tu clase expone <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> y <code>__contains__</code>, el código cliente usa únicamente el vocabulario universal de Python: <code>len(cuenta)</code>, <code>cuenta[0]</code>, <code>for m in cuenta:</code> y <code>"arriendo" in cuenta</code>.</p>
      <p>Un detalle sutil muy útil en Python es que <code>__contains__</code> no es estrictamente obligatorio para que funcione el operador <code>in</code>: si no lo defines, Python recorre automáticamente tu objeto con <code>__iter__</code> buscando una coincidencia en tiempo lineal O(n). Sin embargo, definir <code>__contains__</code> explícitamente es clave cuando guardas los elementos en un diccionario o conjunto interno, porque permite responder <code>titular in banco</code> en tiempo promedio constante <strong>O(1)</strong> en vez de revisar todas las cuentas una por una.</p>
      <p>Respecto a la sobrecarga aritmética, Python ofrece también operadores reflejados como <code>__radd__</code> (cuando tu objeto va a la derecha de <code>+</code>) y operadores aumentados como <code>__iadd__</code> (para <code>+=</code>). Como buena práctica inicial, empieza implementando <code>__add__</code> puro (sin mutar ninguno de los operandos) y solo añade <code>__sub__</code> o <code>__mul__</code> cuando la operación tenga una interpretación única y evidente en el dominio: sumar dos <code>Dinero</code> de la misma moneda tiene sentido inmediato; sumar dos clientes no. Otro detalle práctico al diseñar contenedores es decidir si quieres permitir mutación desde fuera (como <code>libro[0] = ...</code> mediante <code>__setitem__</code>) o mantener la colección encapsulada para que solo pueda modificarse a través de métodos validados como <code>agregar()</code> o <code>depositar()</code>. En cuentas bancarias y bitácoras contables, exponer lectura con <code>__getitem__</code> sin definir <code>__setitem__</code> protege el historial frente a alteraciones accidentales mientras conserva toda la comodidad de las rebanadas, la iteración con <code>for</code> y las consultas rápidas con <code>len()</code> e <code>in</code>. Esa combinación de seguridad interna y ergonomía externa es la marca distintiva del diseño orientado a objetos idiomático en Python. Además, recuerda que implementar <code>__iter__</code> te permite pasar tu objeto directamente a <code>sum()</code>, <code>any()</code>, <code>all()</code>, <code>list()</code> o comprensiones sin escribir ningún código puente adicional. De esta manera, tus propias estructuras de datos se sienten indistinguibles de las colecciones nativas del lenguaje desde la primera línea de código.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 2</div>
        <p>Ahora <code>Dinero</code> soporta suma segura <code>d1 + d2</code> validando la moneda, y <code>CuentaBancaria</code> puede comportarse como un contenedor directo de sus movimientos (<code>len(cuenta)</code>, <code>for mov in cuenta:</code> y <code>cuenta[-1]</code>).</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Si una clase define <code>__len__</code> pero no <code>__bool__</code>, ¿qué devuelve <code>bool(instancia)</code> cuando <code>len(instancia) == 0</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: cuando __len__ existe y devuelve 0, bool() devuelve False."><input type="radio" name="m13l2q1" value="a" /> <code>True</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Python usa __len__ como respaldo de __bool__: longitud 0 equivale a False."><input type="radio" name="m13l2q1" value="b" /> <code>False</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: no lanza TypeError; es el comportamiento estándar de los contenedores en Python."><input type="radio" name="m13l2q1" value="c" /> Lanza <code>TypeError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M12) Si quisieras que <code>__iter__</code> produjera elementos filtrados bajo demanda sin construir una lista nueva, ¿qué palabra clave usarías?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: un método __iter__ con yield devuelve automáticamente un generador perezoso."><input type="radio" name="m13l2q2" value="a" /> <code>yield</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: global sirve para variables de módulo, no para iteración perezosa."><input type="radio" name="m13l2q2" value="b" /> <code>global</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: del elimina referencias, no produce elementos de un iterador."><input type="radio" name="m13l2q2" value="c" /> <code>del</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué regla fundamental debe respetar <code>__add__(self, otro)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: modificar self en __add__ provoca efectos secundarios inesperados en a + b."><input type="radio" name="m13l2q3" value="a" /> Modificar <code>self</code> en el sitio y devolver <code>None</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: imprimir no devuelve un valor que pueda asignarse a total = a + b."><input type="radio" name="m13l2q3" value="b" /> Imprimir la suma en pantalla.</label>
          <label class="quiz-option" data-feedback="¡Correcto! __add__ debe devolver un objeto nuevo sin mutar ninguno de los dos operandos."><input type="radio" name="m13l2q3" value="c" /> Devolver una nueva instancia sin mutar <code>self</code> ni <code>otro</code>.</label>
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
          <li><code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> y <code>__contains__</code> integran tus clases con <code>len()</code>, <code>[]</code>, <code>for</code> e <code>in</code>.</li>
          <li>Delegar <code>__getitem__</code> en una lista interna habilita índices negativos y rebanadas automáticamente.</li>
          <li><code>__add__</code> debe devolver siempre un objeto nuevo y retornar <code>NotImplemented</code> ante tipos incompatibles.</li>
          <li>Si defines <code>__len__</code> sin <code>__bool__</code>, las colecciones vacías se evalúan como <code>False</code> en un <code>if</code>.</li>
          <li>Sobrecarga operadores solo cuando el significado sea obvio e inequívoco en tu dominio.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m13-leccion-2">Lección 3</a> protegerás los atributos de tus clases con <code>@property</code>, <code>@classmethod</code> y <code>@staticmethod</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-2"></div>
      <div class="exercise-mount" data-exercise-id="ej-m13-2-2"></div>
`
  },
  {
    id: "m13-leccion-2",
    title: "Lección 3. Propiedades y tipos de métodos",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-l2">Contenedores y operadores (M13-L2)</a> y <a href="#m12-leccion-3">Decoradores (M12-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Validar lecturas y escrituras de atributos sin romper la sintaxis limpia mediante <code>@property</code> y <code>@x.setter</code>.</li>
            <li>Crear constructores alternativos con <code>@classmethod</code> y utilidades relacionadas con <code>@staticmethod</code>.</li>
            <li>Aplicar las convenciones de visibilidad <code>_interno</code> y <code>__privado</code> (name mangling) en Python.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 3: Propiedades y tipos de métodos</h1>

      <p>En la primera versión de una cuenta bancaria dejaste <code>self.saldo</code> como un atributo público cualquiera. Dos meses después, alguien del equipo escribe <code>cuenta.saldo = -50000</code> por error y rompe todas las reglas del negocio. En Java te obligarían desde el día uno a escribir <code>getSaldo()</code> y <code>setSaldo()</code> en todas partes; en Python empiezas con atributos simples y, cuando necesitas validación o cálculo dinámico, los conviertes en <strong>propiedades</strong> (<code>@property</code>) sin cambiar ni una sola línea del código cliente que lee <code>cuenta.saldo</code>.</p>

      <h2>1. Encapsulación pythónica con <code>@property</code> y <em>setters</em></h2>
      <p>Observa primero el enfoque manual: escribir métodos <code>obtener_saldo()</code> y <code>fijar_saldo(valor)</code> vuelve más verbosa toda la interfaz. Con <code>@property</code> expones un método como si fuera un atributo normal, guardando el estado real en un atributo interno con guion bajo (<code>self._saldo</code>). Si solo defines <code>@property</code> sin <code>@saldo.setter</code>, el atributo queda <strong>de solo lectura</strong>. Si defines <code>@saldo.setter</code>, puedes validar cualquier asignación <code>obj.saldo = valor</code> antes de guardarla.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>La clase <code>Boveda</code> protege <code>_saldo</code> con <code>@property</code> y valida en <code>@saldo.setter</code> que no sea negativo. ¿Qué ocurre al asignar <code>boveda.saldo = 25000</code> y luego intentar <code>boveda.saldo = -100</code>?</p>
      </details>

      <div class="code-playground" data-filename="property_boveda.py">
        <textarea class="code-editor" spellcheck="false">class Boveda:
    def __init__(self, saldo_inicial=0):
        self.saldo = saldo_inicial  # pasa por el setter

    @property
    def saldo(self):
        return self._saldo

    @saldo.setter
    def saldo(self, valor):
        if valor < 0:
            raise ValueError("El saldo no puede ser negativo")
        self._saldo = valor

boveda = Boveda(10000)
boveda.saldo = 25000
print("Saldo validado:", boveda.saldo)
try:
    boveda.saldo = -100
except ValueError as err:
    print("Bloqueado:", err)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: recursión infinita dentro de <code>@property</code></div>
        <p>Si dentro del getter <code>def saldo(self):</code> escribes <code>return self.saldo</code> en lugar de <code>return self._saldo</code>, el método se llama a sí mismo sin parar hasta provocar <code>RecursionError: maximum recursion depth exceeded</code>. Usa siempre el prefijo interno <code>_</code> para el campo real.</p>
      </div>

      <div class="code-playground" data-filename="error_solo_lectura.py" data-expected-error="AttributeError">
        <textarea class="code-editor" spellcheck="false">class CuentaSoloLectura:
    def __init__(self, saldo):
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

c = CuentaSoloLectura(5000)
c.saldo = 9999</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>En <code>error_solo_lectura.py</code> verás el error real de Python 3.12: <code>AttributeError: property 'saldo' of 'CuentaSoloLectura' object has no setter</code>. Ese bloqueo automático es justo lo que usamos en Mini Banco para obligar a pasar por <code>depositar()</code> y <code>retirar()</code>.</p>
      </div>

      <h2>2. Métodos de instancia, <code>@classmethod</code> y <code>@staticmethod</code></h2>
      <p>No todos los métodos de una clase necesitan una instancia ya creada:</p>
      <ul>
        <li><strong>Método de instancia (<code>self</code>):</strong> lee o modifica el estado de un objeto concreto.</li>
        <li><strong>Método de clase (<code>@classmethod</code>, recibe <code>cls</code>):</strong> opera sobre la clase entera y brilla como <strong>constructor alternativo</strong> (por ejemplo <code>Cuenta.desde_diccionario(datos)</code> o <code>Fecha.desde_iso("2026-11-30")</code>). Usar <code>cls(...)</code> garantiza que funcione bien también en subclases.</li>
        <li><strong>Método estático (<code>@staticmethod</code>, sin <code>self</code> ni <code>cls</code>):</strong> una función auxiliar agrupada en la clase por cohesión lógica (por ejemplo <code>es_monto_valido(monto)</code>).</li>
      </ul>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Creamos una cuenta usando <code>Cuenta.desde_texto("Camila:18000")</code> y validamos montos con <code>Cuenta.es_monto_valido(-5)</code>. ¿Qué clase devuelve <code>desde_texto</code> si la invocamos desde una subclase <code>CuentaVIP</code>?</p>
      </details>

      <div class="code-playground" data-filename="classmethod_staticmethod.py">
        <textarea class="code-editor" spellcheck="false">class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    @classmethod
    def desde_texto(cls, linea):
        titular, monto = linea.split(":")
        return cls(titular.strip(), int(monto))

    @staticmethod
    def es_monto_valido(monto):
        return isinstance(monto, (int, float)) and monto > 0

class CuentaVIP(Cuenta):
    pass

c1 = Cuenta.desde_texto("Camila:18000")
c2 = CuentaVIP.desde_texto("Mateo:95000")
print(c1.titular, c1.saldo, type(c1).__name__)
print(c2.titular, c2.saldo, type(c2).__name__)
print("¿-5 válido?:", Cuenta.es_monto_valido(-5))</textarea>
      </div>

      <h2>3. Convenciones de visibilidad: <code>_interno</code> frente a <code>__privado</code></h2>
      <p>En Python no existen campos estrictamente privados al estilo C++: la filosofía del lenguaje confía en convenciones explícitas. Un solo guion bajo (<code>_saldo</code>) comunica a otros programadores «detalle interno de implementación, no lo toques directamente». Dos guiones bajos al inicio sin guiones al final (<code>__pin</code>) activan el <em>name mangling</em>: Python renombra internamente el atributo a <code>_Clase__pin</code> para evitar colisiones accidentales de nombres en jerarquías de herencia profunda.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>Cuenta(...)</code> fijo dentro de un <code>@classmethod</code></div>
        <p>Si dentro de <code>@classmethod def desde_texto(cls, linea):</code> escribes <code>return Cuenta(...)</code> en vez de <code>return cls(...)</code>, cualquier subclase como <code>CuentaVIP.desde_texto(...)</code> devolverá erróneamente una <code>Cuenta</code> base perdiendo los métodos de la subclase.</p>
      </div>

      <p>Una gran ventaja arquitectónica de <code>@property</code> es el <strong>diseño evolutivo</strong>. En una feria local o en un prototipo rápido puedes empezar con un atributo sencillo <code>self.precio = precio</code>. Cuando el sistema crece y necesitas impedir precios negativos o calcular el precio con IVA incluido al vuelo, reemplazas el atributo por un <code>@property</code> con su <code>@precio.setter</code>: todas las líneas del proyecto que leían <code>producto.precio</code> o asignaban <code>producto.precio = 3500</code> siguen funcionando sin tocar ni una sola llamada externa.</p>
      <p>También es frecuente confundir cuándo elegir <code>@classmethod</code> frente a <code>@staticmethod</code>. Pregúntate simplemente si el método necesita conocer la clase (<code>cls</code>) para construir instancias o leer atributos de clase compartidos. Si la respuesta es sí —por ejemplo, construir una <code>Fecha</code> a partir de una cadena ISO <code>"2026-11-30"</code> o levantar una <code>CuentaBancaria</code> desde un diccionario JSON—, usa siempre <code>@classmethod</code>. Si la función no necesita ni la instancia ni la clase, sino que es una regla de validación pura (como verificar que una tasa esté entre 0 y 100 o que un monto sea positivo), usa <code>@staticmethod</code> o una función de módulo normal.</p>
      <p>Por último, sobre visibilidad: el <em>name mangling</em> con doble guion bajo (<code>__secreto</code>) no es un mecanismo de seguridad criptográfica, sino una herramienta para evitar que una subclase sobrescriba por accidente un atributo interno crítico de la clase base. Para el 95 % de los casos cotidianos, un solo guion bajo (<code>_saldo</code>) más <code>@property</code> es la forma más limpia y pythónica. Además, una propiedad no tiene por qué respaldarse siempre en un atributo guardado: puedes crear propiedades <strong>calculadas</strong> como <code>temperatura.fahrenheit</code> o <code>rectangulo.area</code> que se recalculan al vuelo a partir del estado interno, garantizando que nunca queden desactualizadas cuando cambia el valor base. Así eliminas estados duplicados y evitas desincronizaciones sutiles entre atributos relacionados dentro del mismo objeto.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 3</div>
        <p><code>CuentaBancaria</code> ahora protege <code>_saldo</code> con <code>@property saldo</code> de solo lectura, añade el constructor alternativo <code>@classmethod desde_diccionario(cls, datos)</code> y centraliza la validación de montos positivos en <code>@staticmethod</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué excepción lanza Python 3.12 si intentas asignar un valor a una propiedad definida solo con <code>@property</code> (sin setter)?</p>
          <label class="quiz-option" data-feedback="Incorrecto: ValueError se lanza manualmente cuando un setter rechaza un valor inválido."><input type="radio" name="m13l3q1" value="a" /> <code>ValueError</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Python lanza AttributeError: property '...' object has no setter."><input type="radio" name="m13l3q1" value="b" /> <code>AttributeError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre al buscar una clave ausente en un diccionario."><input type="radio" name="m13l3q1" value="c" /> <code>KeyError</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M12) ¿Qué hace internamente escribir <code>@classmethod</code> sobre un método?</p>
          <label class="quiz-option" data-feedback="Incorrecto: no elimina el método; cambia cómo se enlaza su primer argumento."><input type="radio" name="m13l3q2" value="a" /> Convierte el método en una variable global.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un classmethod recibe la clase cls, no un generador."><input type="radio" name="m13l3q2" value="b" /> Obliga a usar <code>yield</code> dentro del método.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: es un decorador incorporado que envuelve la función para pasar automáticamente la clase cls como primer parámetro."><input type="radio" name="m13l3q2" value="c" /> Envuelve la función como descriptor/decorador para inyectar <code>cls</code> automáticamente.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Quieres crear un constructor alternativo <code>Producto.desde_csv("Pan,1200")</code> que siga funcionando en subclases como <code>ProductoImportado</code>. ¿Qué decorador eliges?</p>
          <label class="quiz-option" data-feedback="¡Correcto! @classmethod recibe cls, por lo que ProductoImportado.desde_csv(...) construye una instancia de ProductoImportado."><input type="radio" name="m13l3q3" value="a" /> <code>@classmethod</code> devolviendo <code>cls(...)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: @staticmethod no recibe cls, así que tendría que nombrar la clase fija Producto."><input type="radio" name="m13l3q3" value="b" /> <code>@staticmethod</code> devolviendo <code>Producto(...)</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: @property se usa sobre instancias existentes, no como constructor alternativo."><input type="radio" name="m13l3q3" value="c" /> <code>@property</code></label>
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
          <li><code>@property</code> convierte un método en atributo calculado o de solo lectura sin romper código cliente.</li>
          <li><code>@nombre.setter</code> valida asignaciones; guarda siempre el valor real en <code>self._nombre</code> para evitar recursión infinita.</li>
          <li><code>@classmethod</code> recibe <code>cls</code> y es la herramienta ideal para constructores alternativos compatibles con herencia.</li>
          <li><code>@staticmethod</code> agrupa utilidades puras relacionadas con la clase que no necesitan <code>self</code> ni <code>cls</code>.</li>
          <li><code>_interno</code> señala uso privado por convención; <code>__privado</code> activa <em>name mangling</em> para evitar choques en subclases.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m13-leccion-3">Lección 4</a> explorarás herencia múltiple, el algoritmo MRO (C3) y el patrón <em>Mixin</em>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-4"></div>
`
  },
  {
    id: "m13-leccion-3",
    title: "Lección 4. Herencia múltiple, MRO y mixins",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-3">Herencia y super() (M8-L3)</a> y <a href="#m13-leccion-2">Propiedades y métodos (M13-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Predecir el orden de resolución de métodos (MRO) en jerarquías con herencia múltiple usando <code>Clase.__mro__</code>.</li>
            <li>Diseñar <em>mixins</em> pequeños y reutilizables sin estado conflictivo.</li>
            <li>Elegir entre composición y herencia múltiple para mantener jerarquías claras.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 4: Herencia múltiple, MRO y mixins</h1>

      <p>Imagina que tu cooperativa bancaria tiene cuentas, clientes y préstamos, y quieres que los tres lleven un registro de auditoría y se puedan exportar a diccionario sin copiar y pegar el mismo código en tres clases distintas. Antes de duplicar métodos a mano, Python permite combinar capacidades pequeñas mediante <strong>herencia múltiple</strong> y <strong>mixins</strong>. Eso sí: cuando una clase hereda de varias madres a la vez, necesitas entender exactamente en qué orden busca Python cada método.</p>

      <h2>1. Polimorfismo por <em><span lang="en">Duck Typing</span></em> y herencia múltiple</h2>
      <p>En Python, si un objeto camina como pato y grazna como pato, se trata como pato: cualquier función que recorre una lista y llama a <code>item.describir()</code> funciona con todas las clases que implementen ese método, aunque no compartan herencia. Cuando sí compartes código mediante herencia múltiple —<code>class Hija(BaseA, BaseB):</code>—, el peligro clásico es el <strong>problema del diamante</strong>: dos ramas heredan de una misma clase raíz y ambas sobrescriben un método. Python resuelve la ambigüedad de forma determinista con el algoritmo <strong>C3 Linearization</strong>, que calcula el <strong>MRO</strong> (<em>Method Resolution Order</em>), inspeccionable en <code>Clase.__mro__</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Tenemos <code>class CuentaAuditada(AuditoriaMixin, CuentaSimple):</code>. Antes de ejecutar el código, predice el orden exacto de clases que aparecerá en <code>[c.__name__ for c in CuentaAuditada.__mro__]</code> y qué método <code>depositar</code> se ejecutará primero.</p>
      </details>

      <div class="code-playground" data-filename="mixin_mro.py">
        <textarea class="code-editor" spellcheck="false">class AuditoriaMixin:
    def registrar_evento(self, mensaje):
        if not hasattr(self, "auditoria"):
            self.auditoria = []
        self.auditoria.append(mensaje)

class CuentaSimple:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        self.saldo += monto

class CuentaAuditada(AuditoriaMixin, CuentaSimple):
    def depositar(self, monto):
        super().depositar(monto)
        self.registrar_evento(f"Depósito de {monto} para {self.titular}")

print("MRO:", [c.__name__ for c in CuentaAuditada.__mro__])
c = CuentaAuditada("Lucía", 10000)
c.depositar(5000)
print("Saldo:", c.saldo)
print("Auditoría:", c.auditoria)</textarea>
      </div>

      <h3>Visualizador y juego interactivo de MRO</h3>
      <div id="m13-mro-viz" class="viz-card"></div>
      <div id="m13-mro-game" class="viz-card"></div>

      <h2>2. Reglas de diseño de <em>Mixins</em> y cooperatividad con <code>super()</code></h2>
      <p>Un <strong>mixin</strong> es una clase pequeña que aporta una sola capacidad transversal (auditoría, serialización a texto, marcas de tiempo) y <strong>no está pensada para instanciarse sola</strong>. Tres reglas mantienen tus mixins limpios: (1) colócalos siempre a la <strong>izquierda</strong> de la clase principal (<code>class CuentaAuditada(AuditoriaMixin, CuentaSimple):</code>); (2) evita definir un <code>__init__</code> rígido que choque con el constructor de la clase principal, o usa <code>super().__init__(*args, **kwargs)</code>; (3) recuerda que <code>super()</code> no significa «mi padre directo», sino «la siguiente clase en el MRO de <code>type(self)</code>».</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En un diamante clásico <code>D(B, C)</code> donde tanto <code>B</code> como <code>C</code> heredan de <code>A</code> y usan <code>super()</code>, ¿cuántas veces se ejecuta <code>A.saludar</code>: una o dos?</p>
      </details>

      <div class="code-playground" data-filename="diamante_super.py">
        <textarea class="code-editor" spellcheck="false">class A:
    def saludar(self):
        return ["A"]

class B(A):
    def saludar(self):
        return ["B"] + super().saludar()

class C(A):
    def saludar(self):
        return ["C"] + super().saludar()

class D(B, C):
    def saludar(self):
        return ["D"] + super().saludar()

print("MRO de D:", [cls.__name__ for cls in D.__mro__])
print("Cadena:", D().saludar())</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: jerarquía inconsistente (MRO imposible)</div>
        <p>Si una clase hereda de <code>(A, B)</code> y otra de <code>(B, A)</code> y luego intentas combinar ambas, el algoritmo C3 no puede respetar ambos órdenes a la vez y Python 3.12 detiene la definición de la clase con <code>TypeError: Cannot create a consistent method resolution order (MRO) for bases X, Y</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_mro.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">class X:
    pass

class Y:
    pass

class A(X, Y):
    pass

class B(Y, X):
    pass

class Conflicto(A, B):
    pass</textarea>
      </div>

      <h2>3. Composición frente a herencia múltiple</h2>
      <p>Una regla de oro en ingeniería de software es <strong>preferir composición sobre herencia</strong> cuando la relación es «tiene un» en lugar de «es un». Por ejemplo, un <code>MiniBanco</code> <em>tiene</em> cuentas (composición con un diccionario interno), no <em>es</em> una cuenta. Reserva la herencia múltiple únicamente para mixins pequeños e independientes; si tu jerarquía supera dos o tres niveles, casi siempre ganarás claridad componiendo objetos colaboradores.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: poner el mixin a la derecha cuando sobrescribe un método</div>
        <p>Si escribes <code>class CuentaAuditada(CuentaSimple, AuditoriaMixin):</code> y ambos definen un mismo método, Python encontrará primero el de <code>CuentaSimple</code> y el mixin quedará oculto. Coloca los mixins siempre a la izquierda.</p>
      </div>

      <p>Para verificar que realmente entiendes el algoritmo C3 antes de confiar en una jerarquía compleja, aplica siempre dos reglas mentales rápidas: primero, toda clase hija aparece siempre <strong>antes</strong> que cualquiera de sus madres; segundo, el orden relativo de las bases declaradas entre paréntesis (<code>(B, C)</code>) se respeta de izquierda a derecha siempre que no contradiga otra rama. Cuando tengas dudas en un proyecto real, imprime <code>Clase.__mro__</code> o <code>Clase.mro()</code> en la consola interactiva antes de escribir un solo método sobrescrito.</p>
      <p>Fíjate también en cómo colaboran los mixins con <code>super()</code> en un entorno cooperativo. Si dos mixins definen el mismo gancho —por ejemplo <code>AuditoriaMixin</code> y <code>NotificacionMixin</code>— y ambos llaman a <code>super().depositar(monto)</code>, la llamada atraviesa limpiamente toda la cadena del MRO sin saltarse ninguno ni ejecutar la clase base dos veces. En cambio, si uno de los mixins llamara directamente a <code>CuentaSimple.depositar(self, monto)</code> por nombre fijo, rompería la cadena cooperativa y dejaría fuera al otro mixin. Por eso usar <code>super()</code> de forma consistente es imprescindible en herencia múltiple. En la práctica, si alguna vez te cuesta explicar en una sola frase el MRO de una clase nueva, tómalo como una señal clara de alerta: divide esa jerarquía y reemplaza una de las ramas de herencia por un atributo colaborador mediante composición.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 4</div>
        <p>Incorporamos <code>AuditoriaMixin</code> a la izquierda de <code>CuentaBancaria</code> para registrar automáticamente depósitos y retiros en <code>self.auditoria</code> sin duplicar esa lógica en cada subtipo de cuenta.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En un diamante <code>class D(B, C):</code> donde <code>B(A)</code> y <code>C(A)</code>, ¿cuál es el MRO que calcula Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: A no se visita antes que C porque C también hereda de A."><input type="radio" name="m13l4q1" value="a" /> <code>D → B → A → C → object</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! C3 visita D, luego B, luego C y deja la base común A al final antes de object."><input type="radio" name="m13l4q1" value="b" /> <code>D → B → C → A → object</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: el orden de bases (B, C) prioriza B antes que C."><input type="radio" name="m13l4q1" value="c" /> <code>D → C → B → A → object</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M12) ¿Qué alternativa funcional viste en el Módulo 12 para inyectar auditoría en un método sin usar herencia ni mixins?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: un decorador con @wraps(fn) puede registrar llamadas alrededor de cualquier función o método."><input type="radio" name="m13l4q2" value="a" /> Un decorador con <code>@functools.wraps</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: un conjunto set almacena elementos únicos, no envuelve llamadas a métodos."><input type="radio" name="m13l4q2" value="b" /> Un conjunto <code>set</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: reversed() solo recorre secuencias al revés."><input type="radio" name="m13l4q2" value="c" /> La función <code>reversed()</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Dónde conviene colocar un mixin en la declaración de herencia de una clase?</p>
          <label class="quiz-option" data-feedback="Incorrecto: colocarlo a la derecha permite que la clase base oculte sus métodos."><input type="radio" name="m13l4q3" value="a" /> Siempre a la derecha de la clase base.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los mixins no se declaran dentro de __init__."><input type="radio" name="m13l4q3" value="b" /> Dentro del cuerpo de <code>__init__</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! A la izquierda de la clase principal para que aparezca antes en el MRO."><input type="radio" name="m13l4q3" value="c" /> A la izquierda de la clase principal.</label>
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
          <li>El polimorfismo en Python se apoya en <em><span lang="en">duck typing</span></em>: importa qué métodos responde el objeto.</li>
          <li>El algoritmo C3 calcula un MRO determinista que puedes inspeccionar con <code>Clase.__mro__</code>.</li>
          <li><code>super()</code> delega en la siguiente clase del MRO, evitando ejecutar dos veces la base común en un diamante.</li>
          <li>Los mixins aportan una sola capacidad transversal, van a la izquierda y no se instancian solos.</li>
          <li>Prefiere composición sobre herencia cuando modeles relaciones «tiene un».</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m13-l5">Lección 5</a> definirás contratos explícitos y verificables con <code>abc.ABC</code> y <code>typing.Protocol</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-m13-4-2"></div>
`
  },
  {
    id: "m13-l5",
    title: "Lección 5. Contratos formales: ABC y Protocol",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-leccion-3">Herencia múltiple y MRO (M13-L4)</a> y <a href="#m13-leccion-2">Propiedades (M13-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Definir contratos obligatorios en tiempo de ejecución mediante <code>abc.ABC</code> y <code>@abstractmethod</code>.</li>
            <li>Declarar interfaces estructurales con <code>typing.Protocol</code> sin forzar herencia entre clases.</li>
            <li>Decidir cuándo conviene un contrato nominal (<code>ABC</code>) y cuándo uno estructural (<code>Protocol</code>).</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 5: Contratos formales: <code>ABC</code> y <code>Protocol</code></h1>

      <p>Supón que dos equipos de una fintech en Lima programan distintos tipos de cuentas: <code>CuentaAhorro</code> y <code>CuentaCorriente</code>. Si solo dejas una clase base con <code>def retirar(self, monto): pass</code> o <code>raise NotImplementedError</code>, nadie descubrirá que olvidó implementar <code>retirar()</code> hasta que un cliente real intente sacar dinero en producción. Python resuelve esto con dos herramientas complementarias: las <strong>clases base abstractas (<code>ABC</code>)</strong> para contratos exigidos por herencia, y los <strong>protocolos (<code>Protocol</code>)</strong> para contratos estructurales sin herencia obligatoria.</p>

      <h2>1. Contratos estrictos con <code>abc.ABC</code> y <code>@abstractmethod</code></h2>
      <p>Antes de <code>abc</code>, la forma manual era escribir <code>raise NotImplementedError</code> dentro de la clase padre; el problema es que Python te dejaba instanciar la subclase incompleta sin quejarse. Al heredar de <code>abc.ABC</code> y decorar un método con <code>@abstractmethod</code>, Python verifica el contrato <strong>en el instante de instanciar</strong>: tanto intentar crear la clase abstracta directamente como crear una subclase que olvidó implementar algún método abstracto falla de inmediato con <code>TypeError</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p><code>CuentaBase(ABC)</code> exige <code>depositar</code> y <code>retirar</code>. <code>CuentaAhorro</code> implementa ambos y además aprovecha el método concreto heredado <code>resumen()</code>. ¿Cuánto saldo queda tras depositar 20 000 y retirar 7 500?</p>
      </details>

      <div class="code-playground" data-filename="abc_cuenta.py">
        <textarea class="code-editor" spellcheck="false">from abc import ABC, abstractmethod

class CuentaBase(ABC):
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    @abstractmethod
    def depositar(self, monto):
        pass

    @abstractmethod
    def retirar(self, monto):
        pass

    def resumen(self):
        return f"{self.titular}: \${self._saldo}"

class CuentaAhorro(CuentaBase):
    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise ValueError("Fondos insuficientes")
        self._saldo -= monto

c = CuentaAhorro("Fernanda", 0)
c.depositar(20000)
c.retirar(7500)
print(c.resumen())</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: instanciar una clase abstracta o una subclase incompleta</div>
        <p>Si intentas instanciar <code>CuentaIncompleta()</code> sin haber implementado <code>retirar</code>, Python 3.12 detiene el programa inmediatamente con <code>TypeError: Can't instantiate abstract class CuentaIncompleta without an implementation for abstract method 'retirar'</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_abc_incompleta.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">from abc import ABC, abstractmethod

class CuentaBase(ABC):
    @abstractmethod
    def retirar(self, monto):
        pass

class CuentaIncompleta(CuentaBase):
    pass

CuentaIncompleta()</textarea>
      </div>

      <h2>2. Subtipado estructural con <code>typing.Protocol</code></h2>
      <p>A veces quieres aceptar cualquier objeto que tenga un método <code>resumen() -&gt; str</code> (por ejemplo una cuenta, una tarjeta o un recibo creado por una librería externa que tú no puedes modificar para que herede de tu <code>ABC</code>). Ahí entra <code>typing.Protocol</code>: formaliza el <em><span lang="en">duck typing</span></em> declarando qué métodos y firmas debe tener un objeto <strong>sin exigir herencia</strong>. Si además decoras el protocolo con <code>@runtime_checkable</code>, puedes comprobarlo en ejecución con <code>isinstance(obj, Resumible)</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ni <code>Boleta</code> ni <code>Cupon</code> heredan de <code>Resumible</code>, pero <code>Boleta</code> sí tiene <code>resumen()</code> y <code>Cupon</code> no. ¿Qué devolverá <code>isinstance</code> para cada uno?</p>
      </details>

      <div class="code-playground" data-filename="protocol_demo.py">
        <textarea class="code-editor" spellcheck="false">from typing import Protocol, runtime_checkable

@runtime_checkable
class Resumible(Protocol):
    def resumen(self) -> str:
        ...

class Boleta:
    def __init__(self, folio, total):
        self.folio = folio
        self.total = total

    def resumen(self) -> str:
        return f"Boleta #{self.folio}: \${self.total}"

class Cupon:
    def __init__(self, codigo):
        self.codigo = codigo

def imprimir_resumen(doc: Resumible):
    print(doc.resumen())

b = Boleta(104, 8900)
c = Cupon("DESC10")
print("¿Boleta es Resumible?:", isinstance(b, Resumible))
print("¿Cupon es Resumible?:", isinstance(c, Resumible))
imprimir_resumen(b)</textarea>
      </div>

      <h2>3. Cuándo usar <code>ABC</code>, cuándo <code>Protocol</code> y cuándo ninguno</h2>
      <p>Usa <code>ABC</code> cuando construyes una familia de clases propias que comparten código común y quieres garantía estricta en tiempo de ejecución al instanciar. Usa <code>Protocol</code> cuando diseñas funciones desacopladas que deben aceptar objetos de terceros solo por su forma (lo profundizaremos con herramientas de tipado estático en el Módulo 15). Y <strong>no uses ninguno</strong> si solo tienes una única clase concreta: crear abstracciones sin una segunda implementación solo añade complejidad innecesaria.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: esperar que <code>@runtime_checkable</code> verifique tipos de argumentos</div>
        <p>En tiempo de ejecución, <code>isinstance(obj, MiProtocolo)</code> comprueba únicamente que los nombres de métodos y atributos existan, <strong>no</strong> valida los tipos de sus parámetros ni de su retorno (eso lo hacen analizadores estáticos como mypy en el Módulo 15).</p>
      </div>

      <p>Comparemos cara a cara el modelo mental de ambos mecanismos. Una clase abstracta con <code>abc.ABC</code> representa un contrato <strong>nominal</strong>: «para ser aceptado aquí debes declarar explícitamente que heredas de <code>CuentaBase</code> e implementar cada <code>@abstractmethod</code>». Su enorme virtud es que permite compartir código común real —como atributos iniciales, validaciones compartidas o el método concreto <code>resumen()</code>— al mismo tiempo que prohíbe instanciar subclases incompletas desde el minuto cero.</p>
      <p>Un <code>typing.Protocol</code> representa un contrato <strong>estructural</strong>: «no me importa de quién heredas ni en qué módulo te definieron; mientras tengas un método <code>resumen() -&gt; str</code>, puedes trabajar con mi función». Eso desacopla completamente los módulos de un proyecto grande: el módulo de reportes no necesita importar a las clases concretas de cuentas ni a las de boletas, solo declara un pequeño protocolo <code>Resumible</code> con los métodos mínimos que necesita invocar.</p>
      <p>En diseño orientado a objetos moderno en Python, ambos conviven muy bien: defines un <code>ABC</code> dentro de tu propio núcleo de dominio (como <code>CuentaBase</code> en Mini Banco) cuando varias subclases comparten invariantes y comportamiento, y usas <code>Protocol</code> en las fronteras entre módulos o servicios para aceptar cualquier objeto compatible sin crear dependencias circulares. Recuerda también que puedes combinar <code>@property</code> y <code>@abstractmethod</code> poniendo <code>@property</code> arriba y <code>@abstractmethod</code> abajo para exigir una propiedad obligatoria en toda subclase. Así aseguras desde el diseño que tanto las cuentas actuales como cualquier tipo nuevo que se agregue en el futuro —por ejemplo una cuenta vista o un depósito a plazo— cumplan exactamente las mismas reglas antes de llegar a producción. Combinar contratos claros con mensajes de error tempranos reduce drásticamente el tiempo de depuración cuando varios programadores colaboran sobre el mismo paquete de software.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 5</div>
        <p>Definimos <code>CuentaBase(ABC)</code> con los métodos abstractos <code>depositar</code> y <code>retirar</code> y la propiedad <code>saldo</code>. Tanto <code>CuentaBancaria</code> como <code>CuentaCorriente</code> cumplen exactamente ese contrato desde el momento en que se instancian.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿En qué momento detecta Python que una subclase de <code>ABC</code> olvidó implementar un <code>@abstractmethod</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: definir la clase incompleta todavía está permitido (podría ser otra clase abstracta intermedia)."><input type="radio" name="m13l5q1" value="a" /> Al escribir la línea <code>class Sub(Base):</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Python lanza TypeError en cuanto intentas instanciar la subclase incompleta."><input type="radio" name="m13l5q1" value="b" /> Al intentar instanciar la subclase, lanzando <code>TypeError</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: nunca espera hasta llamar al método; falla antes, al crear el objeto."><input type="radio" name="m13l5q1" value="c" /> Solo cuando alguien invoca el método faltante.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M12) ¿Por qué conviene combinar <code>@property</code> encima de <code>@abstractmethod</code> en ese orden exacto?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: los decoradores se aplican de abajo hacia arriba; @abstractmethod debe ser el decorador más interno junto a def."><input type="radio" name="m13l5q2" value="a" /> Porque los decoradores se aplican de abajo hacia arriba y <code>@abstractmethod</code> debe quedar más cerca de <code>def</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: en decoradores el orden siempre importa."><input type="radio" name="m13l5q2" value="b" /> Porque el orden de los decoradores nunca importa en Python.</label>
          <label class="quiz-option" data-feedback="Incorrecto: @abstractmethod no requiere lambdas."><input type="radio" name="m13l5q2" value="c" /> Porque <code>@property</code> solo acepta funciones <code>lambda</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Necesitas aceptar cualquier objeto externo que tenga un método <code>enviar(texto)</code> sin poder modificar su clase para heredar de tu código. ¿Qué herramienta eliges?</p>
          <label class="quiz-option" data-feedback="Incorrecto: ABC requiere herencia explícita o registro virtual."><input type="radio" name="m13l5q3" value="a" /> <code>abc.ABC</code> con herencia obligatoria.</label>
          <label class="quiz-option" data-feedback="Incorrecto: __slots__ optimiza memoria, no define contratos estructurales."><input type="radio" name="m13l5q3" value="b" /> <code>__slots__</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! typing.Protocol define un contrato estructural que cualquier clase compatible cumple sin heredar."><input type="radio" name="m13l5q3" value="c" /> <code>typing.Protocol</code></label>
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
          <li><code>abc.ABC</code> + <code>@abstractmethod</code> impiden instanciar clases incompletas lanzando <code>TypeError</code> al instante.</li>
          <li>Una clase abstracta puede mezclar métodos abstractos obligatorios con métodos concretos reutilizables.</li>
          <li><code>typing.Protocol</code> formaliza el <em><span lang="en">duck typing</span></em> sin exigir herencia entre clases.</li>
          <li><code>@runtime_checkable</code> permite usar <code>isinstance()</code> con protocolos, pero solo verifica nombres de miembros.</li>
          <li>Evita crear <code>ABC</code> o <code>Protocol</code> cuando solo existe una implementación concreta.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m13-leccion-4">Lección 6</a> eliminarás código repetitivo con <code>@dataclass</code> y optimizarás la memoria de miles de objetos con <code>__slots__</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-m13-5-2"></div>
`
  },
  {
    id: "m13-leccion-4",
    title: "Lección 6. Clases de datos (@dataclass) y __slots__",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m13-leccion-1">Métodos especiales (M13-L1)</a> y <a href="#m13-l5">ABC y Protocol (M13-L5)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Generar automáticamente <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code> mediante <code>@dataclass</code>.</li>
            <li>Crear registros inmutables (<code>frozen=True</code>), ordenables (<code>order=True</code>) y con valores por defecto mutables seguros (<code>field(default_factory=...)</code>).</li>
            <li>Reducir memoria y bloquear atributos accidentales con <code>__slots__</code> y <code>slots=True</code>, sabiendo cuándo no usarlos.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Lección 6: Clases de datos (<code>@dataclass</code>) y <code>__slots__</code></h1>

      <p>Piensa en cuántas líneas repetitivas escribiste en la Lección 1 solo para declarar una clase que guarda tres campos: <code>__init__</code> asignando cada parámetro, <code>__repr__</code> formateando cada atributo y <code>__eq__</code> comparándolos uno por uno. Si una feria de artesanías o un banco maneja diez modelos de datos distintos (<code>Producto</code>, <code>Transaccion</code>, <code>Cliente</code>), ese código repetitivo se convierte en una fuente constante de errores. El decorador <code>@dataclass</code> genera esos métodos automáticamente a partir de anotaciones de tipo, y <code>__slots__</code> te permite controlar la huella de memoria cuando creas cientos de miles de instancias.</p>

      <h2>1. De clase manual a <code>@dataclass</code>, <code>frozen=True</code> y <code>default_factory</code></h2>
      <p>Una clase escrita a mano de 20 líneas se reduce con <code>@dataclass</code> a cinco líneas declarativas. Además puedes activar opciones poderosas: <code>frozen=True</code> vuelve cada instancia <strong>inmutable</strong> y automáticamente <span lang="en">hashable</span> (lista para entrar en un <code>set</code> o clave de <code>dict</code>); <code>order=True</code> genera <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code> comparando los campos en orden; y <code>__post_init__(self)</code> se ejecuta justo después de <code>__init__</code> para validar invariantes (como exigir <code>monto &gt; 0</code>). Cuando un campo tenga un valor por defecto mutable como una lista, usa siempre <code>field(default_factory=list)</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Creamos dos instancias de <code>Transaccion</code> con <code>frozen=True</code> e intentamos meterlas en un <code>set</code>. ¿Cuántos elementos únicos tendrá el conjunto y qué produce <code>asdict(t1)</code>?</p>
      </details>

      <div class="code-playground" data-filename="dataclass_transaccion.py">
        <textarea class="code-editor" spellcheck="false">from dataclasses import dataclass, field, asdict, replace

@dataclass(frozen=True)
class Transaccion:
    tipo: str
    monto: int
    detalle: str = "Sin detalle"

    def __post_init__(self):
        if self.monto <= 0:
            raise ValueError("El monto debe ser positivo")

@dataclass
class CarritoFeria:
    cliente: str
    items: list = field(default_factory=list)

t1 = Transaccion("deposito", 15000, "Sueldo")
t2 = Transaccion("deposito", 15000, "Sueldo")
t3 = replace(t1, monto=20000)
print("Únicas en set:", len({t1, t2, t3}))
print("Como dict:", asdict(t1))

c1 = CarritoFeria("Ana")
c2 = CarritoFeria("Luis")
c1.items.append("Mate")
print("Carritos aislados:", c1.items, c2.items)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: intentar mutar un <code>@dataclass(frozen=True)</code></div>
        <p>Un objeto inmutable protege tus registros financieros contra cambios accidentales. Si intentas ejecutar <code>t.monto = 99999</code> sobre una instancia congelada, Python 3.12 lanza <code>dataclasses.FrozenInstanceError: cannot assign to field 'monto'</code>. Si necesitas una variante modificada, crea una copia con <code>replace(t, monto=99999)</code>.</p>
      </div>

      <div class="code-playground" data-filename="error_frozen.py" data-expected-error="FrozenInstanceError">
        <textarea class="code-editor" spellcheck="false">from dataclasses import dataclass

@dataclass(frozen=True)
class Transaccion:
    tipo: str
    monto: int

t = Transaccion("deposito", 10000)
t.monto = 50000</textarea>
      </div>

      <h2>2. Optimización y disciplina de atributos con <code>__slots__</code></h2>
      <p>Por defecto, cada objeto de Python guarda sus atributos en un diccionario interno <code>__dict__</code>, lo que te permite añadir atributos dinámicos en cualquier momento, pero consume memoria adicional por cada instancia. Al declarar <code>__slots__ = ("tipo", "monto")</code> (o pasar <code>slots=True</code> en <code>@dataclass(frozen=True, slots=True)</code> desde Python 3.10), Python elimina <code>__dict__</code> y reserva un espacio fijo y compacto solo para esos campos. Así ahorras memoria en lotes grandes y detectas al instante errores tipográficos como <code>t.montoo = 5</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente definimos <code>__slots__ = ("codigo", "precio")</code> en <code>ItemFeria</code>. ¿Qué imprime <code>hasattr(item, "__dict__")</code> y qué pasa al intentar asignar <code>item.descuento = 10</code>?</p>
      </details>

      <div class="code-playground" data-filename="slots_demo.py" data-expected-error="AttributeError">
        <textarea class="code-editor" spellcheck="false">class ItemFeria:
    __slots__ = ("codigo", "precio")

    def __init__(self, codigo, precio):
        self.codigo = codigo
        self.precio = precio

item = ItemFeria("ART-01", 4500)
print("¿Tiene __dict__?:", hasattr(item, "__dict__"))
item.descuento = 10</textarea>
      </div>

      <h2>3. Cuándo NO usar <code>@dataclass</code> ni <code>__slots__</code></h2>
      <p>No conviertas todas tus clases en <code>@dataclass</code> por inercia: cuando una clase representa un servicio con comportamiento complejo y pocos datos (como un gestor de archivos o un despachador de eventos), una clase normal es más clara. De igual modo, <strong>no uses <code>__slots__</code></strong> en clases pequeñas con pocas instancias si necesitas añadir atributos dinámicos, usar herencia múltiple compleja con varios padres con slots no vacíos o depender de herramientas que inspeccionen <code>__dict__</code>. Resérvalo para objetos de datos que se instancian por miles, como <code>Transaccion</code> o <code>Dinero</code>.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: poner <code>items: list = []</code> directamente en un <code>@dataclass</code></div>
        <p>A diferencia de una clase normal (donde ese error pasa silencioso), <code>@dataclass</code> te protege y lanza <code>ValueError: mutable default &lt;class 'list'&gt; for field items is not allowed: use default_factory</code> apenas defines la clase. Usa siempre <code>field(default_factory=list)</code>.</p>
      </div>

      <p>Observa también cómo <code>@dataclass</code> se integra de maravilla con las funciones utilitarias del módulo <code>dataclasses</code>. Con <code>asdict(instancia)</code> conviertes un registro (incluso con dataclasses anidados dentro) en un diccionario puro listo para serializarse a JSON en el Módulo 14; con <code>astuple(instancia)</code> obtienes una tupla ordenada lista para filas CSV o bases de datos; y con <code>replace(instancia, monto=20000)</code> derivas una nueva copia inmutable cambiando solo el campo indicado sin alterar el objeto original.</p>
      <p>En cuanto a <code>__slots__</code>, conviene visualizar qué ocurre en memoria. Una instancia normal de Python necesita un diccionario interno <code>__dict__</code> que reserva varios cientos de bytes adicionales para poder añadir atributos arbitrarios en tiempo de ejecución. Si tu aplicación procesa un lote de medio millón de objetos <code>Transaccion</code> al cierre de mes, eliminar <code>__dict__</code> con <code>slots=True</code> reduce el consumo de RAM de forma drástica y acelera ligeramente el acceso a los atributos porque Python lee un desplazamiento fijo en memoria en vez de buscar claves en una tabla hash.</p>
      <p>Finalmente, respeta una regla sencilla al combinar <code>@dataclass</code> con herencia y <code>frozen=True</code>: un dataclass congelado solo puede heredar de otro dataclass congelado, y uno mutable solo de uno mutable. Si intentas mezclar ambos, Python 3.12 te avisa inmediatamente con <code>TypeError: cannot inherit non-frozen dataclass from a frozen one</code>, evitando estados inconsistentes. Combinar <code>@dataclass(frozen=True, slots=True)</code> para objetos de valor pequeños con clases regulares y <code>@property</code> para entidades con estado mutable te da lo mejor de ambos mundos: modelos concisos, seguros y rápidos sin sacrificar claridad. Con <code>@dataclass</code> para los datos puros y <code>__slots__</code> donde el volumen realmente lo exige, tus clases quedan listas para escalar en memoria y mantenimiento en los módulos siguientes.</p>

      <div class="callout">
        <div class="callout-title">🏦 Mini banco: paso 6</div>
        <p>Modelamos <code>Dinero(monto, moneda="CLP")</code> y <code>Transaccion(tipo, monto, detalle)</code> con <code>@dataclass(frozen=True, slots=True)</code> y validación en <code>__post_init__</code>: registros inmutables, hashables, compactos en memoria y listos para el proyecto de cierre.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. ¿Qué excepción lanza Python 3.12 al intentar reasignar un campo en un <code>@dataclass(frozen=True)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError corresponde a claves faltantes en diccionarios."><input type="radio" name="m13l6q1" value="a" /> <code>KeyError</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: ValueError se lanza en validaciones de valor, no por inmutabilidad del dataclass."><input type="radio" name="m13l6q1" value="b" /> <code>ValueError</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Lanza FrozenInstanceError (subclase de AttributeError)."><input type="radio" name="m13l6q1" value="c" /> <code>FrozenInstanceError</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M12) Cuando pasas <code>default_factory=list</code> a <code>field()</code>, ¿por qué escribes <code>list</code> sin paréntesis?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M12: pasas la función constructora como objeto para que dataclass la invoque creando una lista nueva en cada instancia."><input type="radio" name="m13l6q2" value="a" /> Para pasar la fábrica como función invocable y que cree una lista nueva por cada instancia.</label>
          <label class="quiz-option" data-feedback="Incorrecto: list() con paréntesis crearía una sola lista compartida y además default_factory exige un callable."><input type="radio" name="m13l6q2" value="b" /> Porque en Python no se puede escribir <code>list()</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no convierte la lista en tupla."><input type="radio" name="m13l6q2" value="c" /> Para convertir el campo en una tupla inmutable.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Qué efecto tiene declarar <code>__slots__ = ("x", "y")</code> en una clase?</p>
          <label class="quiz-option" data-feedback="Incorrecto: __slots__ no vuelve inmutables los atributos existentes; solo impide añadir nuevos fuera de la tupla."><input type="radio" name="m13l6q3" value="a" /> Impide modificar el valor de <code>x</code> e <code>y</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Elimina __dict__ reduciendo memoria y lanza AttributeError si intentas crear atributos fuera de ('x', 'y')."><input type="radio" name="m13l6q3" value="b" /> Elimina <code>__dict__</code>, ahorra memoria y lanza <code>AttributeError</code> ante atributos no declarados.</label>
          <label class="quiz-option" data-feedback="Incorrecto: no genera __eq__ ni __repr__ por sí solo (para eso está @dataclass)."><input type="radio" name="m13l6q3" value="c" /> Genera automáticamente <code>__eq__</code> y <code>__repr__</code>.</label>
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
          <li><code>@dataclass</code> genera <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code> a partir de anotaciones de tipo.</li>
          <li><code>frozen=True</code> crea objetos inmutables y hashables; usa <code>replace()</code> para derivar copias modificadas.</li>
          <li>Usa siempre <code>field(default_factory=list)</code> para valores por defecto mutables y <code>__post_init__</code> para validar invariantes.</li>
          <li><code>__slots__</code> (o <code>slots=True</code>) elimina <code>__dict__</code>, reduce memoria y bloquea atributos accidentales con <code>AttributeError</code>.</li>
          <li>Usa <code>__slots__</code> solo cuando el volumen de instancias o la disciplina de campos justifique perder dinamismo.</li>
        </ul>
        <p><strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m13-resumen">Resumen del Módulo 13</a> y construye <a href="#m13-proyecto-minibanco">Mini Banco v1</a>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e13-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-m13-6-2"></div>
`
  },
  {
    id: "m13-resumen",
    title: "Resumen del Módulo 13",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 13: POO Avanzada</h1>

      <h2>Mapa del módulo</h2>
      <p>En este módulo pasaste de escribir clases básicas a diseñar modelos de dominio idiomáticos, seguros y fáciles de extender. Cada herramienta que incorporaste elimina código repetitivo y hace explícitas las reglas del negocio directamente en tus objetos:</p>
      <ul>
        <li><strong><a href="#m13-leccion-1">Lección 1 — Representación y comparaciones</a>:</strong> distinguiste <code>__repr__</code> (técnico) de <code>__str__</code> (humano), implementaste igualdad y orden con <code>__eq__</code>, <code>__lt__</code>, <code>NotImplemented</code> y <code>@total_ordering</code>, y entendiste por qué definir <code>__eq__</code> desactiva <code>__hash__</code>.</li>
        <li><strong><a href="#m13-l2">Lección 2 — Contenedores y operadores</a>:</strong> integraste tus clases con <code>len()</code>, <code>[]</code>, <code>for</code>, <code>in</code> y <code>+</code> mediante <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code>, <code>__contains__</code> y <code>__add__</code> sin mutar los operandos.</li>
        <li><strong><a href="#m13-leccion-2">Lección 3 — Propiedades y tipos de métodos</a>:</strong> encapsulaste invariantes con <code>@property</code> y setters validados, creaste constructores alternativos con <code>@classmethod</code> y agrupaste utilidades puras con <code>@staticmethod</code>.</li>
        <li><strong><a href="#m13-leccion-3">Lección 4 — Herencia múltiple, MRO y mixins</a>:</strong> predijiste el orden C3 con <code>Clase.__mro__</code>, diseñaste mixins pequeños colocados a la izquierda y aplicaste composición frente a herencia.</li>
        <li><strong><a href="#m13-l5">Lección 5 — Contratos formales (<code>ABC</code> y <code>Protocol</code>)</a>:</strong> exigiste implementaciones obligatorias en ejecución con <code>abc.ABC</code> y definiste interfaces estructurales desacopladas con <code>typing.Protocol</code>.</li>
        <li><strong><a href="#m13-leccion-4">Lección 6 — Clases de datos (<code>@dataclass</code>) y <code>__slots__</code></a>:</strong> generaste modelos inmutables con <code>frozen=True</code>, <code>field(default_factory=...)</code>, <code>__post_init__</code> y memoria compacta con <code>__slots__</code> / <code>slots=True</code>.</li>
      </ul>

      <h2>Errores reales de Python 3.12 para recordar</h2>
      <ul>
        <li><code>TypeError: unhashable type</code>: aparece al insertar en un <code>set</code> un objeto que define <code>__eq__</code> sin <code>__hash__</code>.</li>
        <li><code>AttributeError: property '...' object has no setter</code>: ocurre al intentar reasignar una propiedad de solo lectura.</li>
        <li><code>TypeError: Cannot create a consistent method resolution order (MRO)</code>: conflicto de orden entre clases base en herencia múltiple.</li>
        <li><code>TypeError: Can't instantiate abstract class ...</code>: intento de instanciar una clase <code>ABC</code> sin implementar todos sus <code>@abstractmethod</code>.</li>
        <li><code>FrozenInstanceError</code> y <code>AttributeError</code> en <code>__slots__</code>: intentos de mutar un dataclass congelado o agregar un atributo no declarado.</li>
      </ul>

      <h2>Siguiente paso</h2>
      <p>Integra todas estas piezas construyendo <a href="#m13-proyecto-minibanco">Mini Banco v1</a> (especificado en <code>docs/MINIBANCO.md</code>) antes de pasar al <a href="#m14-leccion-1">Módulo 14: Errores, Recursos y Datos</a>.</p>

      <h2>Insignias del Módulo 13</h2>
      <div id="m13-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m13-b1"><div class="mod-badge-title">🪄 Mago de los <span lang="en">dunder</span></div><div class="mod-badge-desc">Lección 1 o E13.1 y E13.2.</div></div>
        <div class="mod-badge" data-badge-id="m13-b2"><div class="mod-badge-title">🔒 Encapsulador</div><div class="mod-badge-desc">Lección 2 o E13.3 y E13.4.</div></div>
        <div class="mod-badge" data-badge-id="m13-b3"><div class="mod-badge-title">🦆 Polimorfista</div><div class="mod-badge-desc">Lección 3 o E13.5.</div></div>
        <div class="mod-badge" data-badge-id="m13-b4"><div class="mod-badge-title">🏛️ Arquitecto</div><div class="mod-badge-desc">Lección 4 o E13.6 y E13.7.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m13-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m13-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 13 (10 preguntas)</h2>
      <div id="mod13-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">1. ¿Qué método <span lang="en">dunder</span> se llama al hacer <code>print(obj)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q1" value="a" /> <code>__str__</code> (si existe; si no, <code>__repr__</code>).</label><label class="quiz-option"><input type="radio" name="m13q1" value="b" /> <code>__len__</code></label><label class="quiz-option"><input type="radio" name="m13q1" value="c" /> <code>__eq__</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">2. ¿Qué método <span lang="en">dunder</span> implementa el operador <code>+</code> entre dos objetos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q2" value="a" /> <code>__plus__</code></label><label class="quiz-option"><input type="radio" name="m13q2" value="b" /> <code>__add__</code></label><label class="quiz-option"><input type="radio" name="m13q2" value="c" /> <code>__sum__</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué método permite que <code>len(mi_objeto)</code> funcione?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q3" value="a" /> <code>__size__</code></label><label class="quiz-option"><input type="radio" name="m13q3" value="b" /> <code>__count__</code></label><label class="quiz-option"><input type="radio" name="m13q3" value="c" /> <code>__len__</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">4. ¿Para qué sirve el decorador <code>@property</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q4" value="a" /> Exponer un método como atributo de lectura (y permitir setter con validación).</label><label class="quiz-option"><input type="radio" name="m13q4" value="b" /> Hacer la clase abstracta.</label><label class="quiz-option"><input type="radio" name="m13q4" value="c" /> Convertir en diccionario.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">5. ¿Qué primer parámetro recibe un <code>@classmethod</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q5" value="a" /> <code>self</code></label><label class="quiz-option"><input type="radio" name="m13q5" value="b" /> <code>cls</code></label><label class="quiz-option"><input type="radio" name="m13q5" value="c" /> Ninguno</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué problema ocurre si pones una lista <code>items = []</code> como atributo de clase y la modificas desde una instancia?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q6" value="a" /> Lanza <code>TypeError</code>.</label><label class="quiz-option"><input type="radio" name="m13q6" value="b" /> Se vuelve inmutable.</label><label class="quiz-option"><input type="radio" name="m13q6" value="c" /> Todas las instancias comparten la misma lista mutable.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">7. ¿Cómo inspeccionas el orden de resolución de métodos (MRO) de una clase <code>D</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q7" value="a" /> <code>D.__mro__</code> o <code>D.mro()</code></label><label class="quiz-option"><input type="radio" name="m13q7" value="b" /> <code>D.__bases__</code></label><label class="quiz-option"><input type="radio" name="m13q7" value="c" /> <code>len(D)</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">8. ¿Qué ocurre si intentas instanciar una subclase de <code>ABC</code> que no implementó un <code>@abstractmethod</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q8" value="a" /> Se crea con <code>None</code>.</label><label class="quiz-option"><input type="radio" name="m13q8" value="b" /> Python lanza <code>TypeError</code>.</label><label class="quiz-option"><input type="radio" name="m13q8" value="c" /> Se ignora el método.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué genera automáticamente <code>@dataclass</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q9" value="a" /> Solo <code>__str__</code>.</label><label class="quiz-option"><input type="radio" name="m13q9" value="b" /> Solo <code>__len__</code>.</label><label class="quiz-option"><input type="radio" name="m13q9" value="c" /> <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code> entre otros.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">10. ¿Qué parámetro de <code>@dataclass</code> hace que las instancias sean inmutables?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q10" value="a" /> <code>frozen=True</code></label><label class="quiz-option"><input type="radio" name="m13q10" value="b" /> <code>order=True</code></label><label class="quiz-option"><input type="radio" name="m13q10" value="c" /> <code>const=True</code></label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
`
  },
  {
    id: "m13-proyecto-minibanco",
    title: "Proyecto Mini Banco v1",
    isSub: false,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m12-proyecto-4">Proyecto 4 (M12)</a> y <a href="#m13-resumen">Módulo 13 completo</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar Mini Banco v1 podrás:</strong>
          <ul>
            <li>Construir los objetos de valor <code>Dinero</code> y <code>Transaccion</code> con <code>@dataclass(frozen=True, slots=True)</code>.</li>
            <li>Combinar <code>CuentaBase(ABC)</code>, <code>AuditoriaMixin</code>, <code>@property</code> y protocolo contenedor en <code>CuentaBancaria</code> y <code>CuentaCorriente</code>.</li>
            <li>Coordinar cuentas y transferencias en <code>MiniBanco</code> con validaciones <code>ValueError</code> listas para especializarse en M14.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 13 · Proyecto Mini Banco v1</h1>

      <p><strong>Mini Banco</strong> es el proyecto hilo conductor que crecerá contigo desde el Módulo 13 hasta el Módulo 18 (documentado en <code>docs/MINIBANCO.md</code>). En lugar de reescribir un sistema nuevo cada módulo, aquí elevas la base de <code>CuentaBancaria(titular, saldo=0, moneda="CLP")</code> y <code>MiniBanco</code> que iniciaste en el Módulo 12 incorporando POO avanzada: objetos de valor inmutables, contratos abstractos, mixins de auditoría y contenedores pythónicos. Las validaciones usan <code>ValueError</code> estándar por ahora; <a href="#m14-leccion-1">lo mejoraremos con excepciones propias y logging en el Módulo 14</a>.</p>

      <h2>1. Etapa 1 (Guiada): Objetos de valor <code>Dinero</code> y <code>Transaccion</code></h2>
      <p>Todo sistema financiero confiable empieza modelando sus valores atómicos como objetos inmutables para evitar que una transacción ya registrada pueda alterarse después. En esta etapa guiada completarás <code>Dinero(monto, moneda="CLP")</code> y <code>Transaccion(tipo, monto, detalle)</code> usando <code>@dataclass(frozen=True, slots=True)</code>, validación en <code>__post_init__</code> y suma segura <code>__add__</code> que rechaza sumar monedas distintas con <code>ValueError</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground demostrativo creamos dos montos en pesos chilenos (<code>CLP</code>) y los sumamos. ¿Qué ocurre si luego intentamos sumar <code>Dinero(1000, "CLP") + Dinero(10, "USD")</code>?</p>
      </details>

      <div class="code-playground" data-filename="mb_etapa1_demo.py">
        <textarea class="code-editor" spellcheck="false">from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Dinero:
    monto: int
    moneda: str = "CLP"

    def __add__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        if self.moneda != otro.moneda:
            raise ValueError("Monedas distintas")
        return Dinero(self.monto + otro.monto, self.moneda)

a = Dinero(15000, "CLP")
b = Dinero(5000, "CLP")
print("Suma:", a + b)
try:
    _ = a + Dinero(10, "USD")
except ValueError as err:
    print("Protegido:", err)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: permitir montos <code>&lt;= 0</code> en <code>Transaccion</code></div>
        <p>Una transacción de <code>0</code> o <code>-500</code> pesos no tiene sentido en la bitácora del banco. Validar <code>if self.monto &lt;= 0: raise ValueError(...)</code> dentro de <code>__post_init__</code> garantiza la invariante desde el nacimiento del objeto.</p>
      </div>

      <p>¿Por qué dedicamos la primera etapa por completo a los objetos de valor? Porque cuando los datos base (<code>Dinero</code> y <code>Transaccion</code>) garantizan sus propias reglas desde el nacimiento —no se pueden crear montos negativos ni modificar transacciones ya emitidas, y no se pueden sumar pesos con dólares—, el resto del sistema se vuelve muchísimo más simple y seguro. Ninguna clase superior tendrá que volver a preguntarse si una transacción fue alterada por accidente después de registrarse. Además, al usar <code>frozen=True</code> y <code>slots=True</code>, cada movimiento ocupa poca memoria y puede usarse incluso dentro de conjuntos para detectar duplicados.</p>

      <div class="exercise-mount" data-exercise-id="ej-m13-mb-1"></div>

      <h2>2. Etapa 2 (Aplicada): <code>CuentaBase(ABC)</code>, <code>AuditoriaMixin</code> y <code>CuentaBancaria</code></h2>
      <p>En la segunda etapa construyes la jerarquía formal de cuentas: <code>CuentaBase(ABC)</code> fija el contrato obligatorio (<code>@property saldo</code>, <code>depositar</code>, <code>retirar</code>), <code>AuditoriaMixin</code> aporta el historial de eventos, y <code>CuentaBancaria(AuditoriaMixin, CuentaBase)</code> protege <code>_saldo</code> como solo lectura, expone sus transacciones mediante <code>__len__</code> e <code>__iter__</code> y valida montos positivos y fondos suficientes con <code>ValueError</code>.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si <code>CuentaBancaria</code> hereda de <code>(AuditoriaMixin, CuentaBase)</code>, ¿en qué orden aparecen las clases en <code>CuentaBancaria.__mro__</code>?</p>
      </details>

      <div class="code-playground" data-filename="mb_etapa2_demo.py">
        <textarea class="code-editor" spellcheck="false">from abc import ABC, abstractmethod

class AuditoriaMixin:
    def registrar_evento(self, msg):
        if not hasattr(self, "auditoria"):
            self.auditoria = []
        self.auditoria.append(msg)

class CuentaBase(ABC):
    @abstractmethod
    def depositar(self, monto):
        pass

class CuentaDemo(AuditoriaMixin, CuentaBase):
    def depositar(self, monto):
        self.registrar_evento(f"+{monto}")

print("MRO:", [c.__name__ for c in CuentaDemo.__mro__])</textarea>
      </div>

      <p>Fíjate en cómo cada pieza que aprendiste en las seis lecciones encaja aquí sin esfuerzo: <code>CuentaBase(ABC)</code> impide que nadie instancie una cuenta a medias; <code>AuditoriaMixin</code> a la izquierda inyecta trazabilidad en cada operación sin ensuciar la lógica contable; <code>@property saldo</code> impide asignaciones externas arbitrarias como <code>cuenta.saldo = 999999</code>; y el protocolo contenedor (<code>__len__</code> e <code>__iter__</code>) permite inspeccionar las transacciones directamente con <code>len(cuenta)</code> o en un bucle <code>for tx in cuenta:</code>. Todo el historial queda almacenado como instancias inmutables de <code>Transaccion</code>.</p>

      <div class="exercise-mount" data-exercise-id="ej-m13-mb-2"></div>

      <h2>3. Etapa 3 (Reto): <code>CuentaCorriente</code> con sobregiro y contenedor <code>MiniBanco</code></h2>
      <p>En la etapa final amplías el sistema sin reescribir lo anterior: creas <code>CuentaCorriente(CuentaBancaria)</code> que acepta <code>limite_sobregiro</code> (permitiendo retirar hasta <code>self.saldo + self.limite_sobregiro</code>) y la clase coordinadora <code>MiniBanco</code> con protocolo contenedor (<code>__len__</code>, <code>__contains__</code>, <code>__getitem__</code>), <code>abrir_cuenta(cuenta)</code> y <code>transferir(origen, destino, monto)</code> atómica (si el retiro falla por fondos insuficientes, el destino no recibe nada).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Una <code>CuentaCorriente</code> con saldo <code>10000</code> y <code>limite_sobregiro=5000</code> intenta retirar <code>14000</code> y luego <code>2000</code> más. ¿Cuál de los dos retiros se aprueba y cuál lanza <code>ValueError</code>?</p>
      </details>

      <div class="code-playground" data-filename="mb_etapa3_demo.py">
        <textarea class="code-editor" spellcheck="false">saldo = 10000
limite_sobregiro = 5000
for retiro in [14000, 2000]:
    if saldo - retiro < -limite_sobregiro:
        print(f"Rechazado {retiro} (saldo actual {saldo})")
    else:
        saldo -= retiro
        print(f"Aprobado {retiro} -> nuevo saldo {saldo}")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: acreditar antes de debitar en una transferencia</div>
        <p>Si en <code>transferir(origen, destino, monto)</code> llamas primero a <code>destino.depositar(monto)</code> y luego <code>origen.retirar(monto)</code> falla con <code>ValueError</code>, habrás creado dinero de la nada. Siempre debita primero de <code>origen</code> y solo si tiene éxito deposita en <code>destino</code>.</p>
      </div>

      <p>En esta tercera etapa verás el verdadero poder de la regla «crece, no se reescribe». <code>CuentaCorriente</code> no duplica la lógica de depósitos ni la auditoría de <code>CuentaBancaria</code>: hereda de ella y solo redefine la regla de retiro teniendo en cuenta <code>limite_sobregiro</code>. A su vez, <code>MiniBanco</code> utiliza composición para administrar las cuentas por titular en un diccionario interno, exponiendo <code>len(banco)</code>, <code>titular in banco</code> y <code>banco[titular]</code>. Este mismo diseño es el que en el Módulo 14 recibirá excepciones personalizadas (<code>SaldoInsuficienteError</code>), registro con <code>logging</code> y persistencia JSON sin cambiar los nombres públicos que acabas de construir. Antes de entregar cada etapa, comprueba todos los casos límite con mentalidad de evaluador: intenta mutar una transacción congelada, intenta instanciar la clase abstracta <code>CuentaBase</code>, prueba un retiro que exceda exactamente en un peso el límite de sobregiro y verifica que una transferencia rechazada deje intactos los saldos de ambas cuentas. Esa disciplina de validar invariantes desde el código es la base de cualquier sistema bancario o comercial en producción. Al terminar las tres etapas habrás construido la arquitectura completa de Mini Banco v1: objetos de valor inmutables con <code>@dataclass</code> y <code>slots=True</code>, contratos verificables con <code>ABC</code>, trazabilidad reutilizable mediante mixins, encapsulamiento con <code>@property</code> y un contenedor <code>MiniBanco</code> listo para crecer sin reescrituras desde el Módulo 14 hasta el Módulo 18. Guarda tus soluciones y verifica cada caso borde antes de continuar con el siguiente módulo del libro.</p>

      <div class="exercise-mount" data-exercise-id="ej-m13-mb-3"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Por qué <code>transferir(origen, destino, monto)</code> debe llamar primero a <code>origen.retirar(monto)</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Si el retiro falla por fondos insuficientes, se lanza ValueError antes de tocar el saldo de destino."><input type="radio" name="m13mbq1" value="a" /> Para no acreditar dinero en <code>destino</code> si <code>origen</code> no tiene fondos suficientes.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el orden sí afecta la consistencia ante excepciones."><input type="radio" name="m13mbq1" value="b" /> Da exactamente igual el orden.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el orden responde a consistencia financiera, no a sintaxis de ABC."><input type="radio" name="m13mbq1" value="c" /> Porque <code>ABC</code> prohíbe llamar a <code>depositar</code> primero.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M12) ¿Cómo mantuvimos compatibilidad directa entre el Proyecto 4 de M12 y Mini Banco v1?</p>
          <label class="quiz-option" data-feedback="Incorrecto: justamente la regla es crecer sin borrar ni renombrar la interfaz pública."><input type="radio" name="m13mbq2" value="a" /> Borrando <code>CuentaBancaria</code> y renombrando todos sus métodos.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Conservamos moneda='CLP', CuentaBancaria, MiniBanco y los métodos depositar/retirar/transferir ampliándolos con POO avanzada."><input type="radio" name="m13mbq2" value="b" /> Conservando los nombres de clases, <code>moneda="CLP"</code> y métodos públicos mientras añadimos <code>ABC</code>, <code>@property</code> y <code>@dataclass</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: M13 usa POO avanzada en vez de variables globales sueltas."><input type="radio" name="m13mbq2" value="c" /> Guardando los saldos en variables globales.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué módulo ampliará las excepciones <code>ValueError</code> de Mini Banco v1 con excepciones de dominio propias y <code>logging</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el Módulo 11 trata estilo pythónico."><input type="radio" name="m13mbq3" value="a" /> Módulo 11.</label>
          <label class="quiz-option" data-feedback="Incorrecto: el Módulo 17 trata expresiones regulares."><input type="radio" name="m13mbq3" value="b" /> Módulo 17.</label>
          <label class="quiz-option" data-feedback="¡Correcto! En el Módulo 14 añadiremos excepciones propias, logging y persistencia JSON sobre esta misma base."><input type="radio" name="m13mbq3" value="c" /> Módulo 14 (Errores, Recursos y Datos).</label>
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
          <li><code>Dinero</code> y <code>Transaccion</code> son inmutables (<code>frozen=True</code>) y usan <code>slots=True</code>.</li>
          <li><code>CuentaBase</code> hereda de <code>ABC</code> y obliga a implementar <code>depositar</code> y <code>retirar</code>.</li>
          <li><code>CuentaBancaria</code> protege <code>saldo</code> con <code>@property</code> de solo lectura y soporta <code>len(cuenta)</code> e iteración.</li>
          <li><code>CuentaCorriente</code> extiende <code>CuentaBancaria</code> respetando <code>limite_sobregiro</code> sin duplicar código.</li>
          <li><code>MiniBanco</code> valida transferencias atómicas y soporta <code>len(banco)</code>, <code>titular in banco</code> y <code>banco[titular]</code>.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en el <a href="#m14-leccion-1">Módulo 14: Errores, Recursos y Datos</a> equiparás este mismo Mini Banco con excepciones propias, <code>logging</code> y respaldo JSON.</p>
      </div>
`
  },
];
