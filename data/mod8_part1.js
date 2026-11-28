/**
 * Módulo 8 (Parte 1): Clases — Lecciones 1 a 3.
 */
window.MOD8_PART1 = [
  {
    id: "m8-leccion-1",
    title: "Lección 1. Crear y usar una clase",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 1: Crear y usar una clase</h1>
      <p>
        La <strong>programación orientada a objetos (POO)</strong> es una de las formas más efectivas de organizar programas grandes.
        En lugar de tener variables y funciones sueltas, agrupas datos y comportamientos relacionados dentro de una <strong>clase</strong>.
      </p>

      <h2>1.1 Crear la clase <code>Perro</code></h2>
      <p>
        Piensa en una <strong>clase</strong> como el <strong>plano de una casa</strong> (o un molde de galletas): define qué características tendrá y qué podrá hacer, pero todavía no es una casa real.
        Un <strong>objeto</strong> (o <strong>instancia</strong>) es una casa construida a partir de ese plano: puedes construir muchas casas distintas usando el mismo plano.
      </p>

      <div id="m8-mold-diagram" class="viz-card"></div>

      <p>
        Por convención en Python, los nombres de las clases se escriben en <strong>CamelCase</strong> (primera letra de cada palabra en mayúscula y sin guiones bajos, como <code>Perro</code> o <code>CocheElectrico</code>).
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">perro.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    """Un intento simple de modelar un perro."""

    def __init__(self, nombre, edad):
        """Inicializa los atributos nombre y edad."""
        self.nombre = nombre
        self.edad = edad

    def sentarse(self):
        """Simula un perro sentándose en respuesta a una orden."""
        print(f"{self.nombre} ahora está sentado.")

    def rodar(self):
        """Simula un perro rodando en respuesta a una orden."""
        print(f"{self.nombre} ¡dio una vuelta!")


mi_perro = Perro("Willie", 6)
print(f"Mi perro se llama {mi_perro.nombre}.")
print(f"Mi perro tiene {mi_perro.edad} años.")
mi_perro.sentarse()
mi_perro.rodar()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <ul>
        <li><strong>El método <code>__init__()</code>:</strong> es un método especial que Python ejecuta automáticamente cada vez que creas una nueva instancia a partir de la clase. Lleva guiones bajos dobles antes y después (<em>dunder</em>) para evitar que choque con nombres normales de tus propios métodos.</li>
        <li><strong>El parámetro <code>self</code>:</strong> siempre debe ir primero en <code>__init__()</code> y en todos los métodos de instancia. Representa la referencia a la instancia concreta que se está creando o usando; Python lo pasa automáticamente cuando llamas a <code>mi_perro.sentarse()</code>.</li>
        <li><strong>Atributos y métodos:</strong> las variables unidas a <code>self</code> (como <code>self.nombre</code> y <code>self.edad</code>) son <strong>atributos</strong>, disponibles en toda la instancia. Las funciones definidas dentro de una clase (como <code>sentarse()</code> y <code>rodar()</code>) se llaman <strong>métodos</strong>.</li>
      </ul>

      <h2>1.2 Crear instancias a partir de una clase</h2>
      <p>
        Con <code>mi_perro = Perro("Willie", 6)</code> le pides a Python que cree un objeto usando la clase <code>Perro</code>.
        Para leer un atributo usas la <strong>notación de punto</strong> (<code>mi_perro.nombre</code>), y para ejecutar una acción llamas a su método (<code>mi_perro.sentarse()</code>).
        Puedes crear tantas instancias como quieras: cada una guarda sus propios atributos de forma independiente.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">varios_perros.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def sentarse(self):
        print(f"{self.nombre} ahora está sentado.")


mi_perro = Perro("Willie", 6)
tu_perro = Perro("Lucy", 3)

print(f"Mi perro es {mi_perro.nombre} ({mi_perro.edad} años).")
mi_perro.sentarse()

print(f"Tu perro es {tu_perro.nombre} ({tu_perro.edad} años).")
tu_perro.sentarse()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <h3>Fábrica interactiva de objetos</h3>
      <p>
        Prueba el molde <code>Perro</code> en vivo: escribe un nombre y una edad, crea varias instancias y llama a sus métodos para ver cómo cada tarjeta mantiene su propio estado.
      </p>
      <div id="m8-factory-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-9-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-2"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-3"></div>
    `
  },
  {
    id: "m8-leccion-2",
    title: "Lección 2. Trabajar con clases e instancias",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 2: Trabajar con clases e instancias</h1>
      <p>
        Una vez que creas una clase, pasarás la mayor parte del tiempo trabajando con sus instancias y modificando sus atributos a medida que cambia el estado del programa.
      </p>

      <h2>2.1 La clase <code>Coche</code> y 2.2 Valores predeterminados</h2>
      <p>
        No todos los atributos tienen que recibirse como parámetros en <code>__init__()</code>. Si un atributo empieza siempre igual (por ejemplo, un coche nuevo con <code>0</code> kilómetros), puedes asignarle un <strong>valor predeterminado</strong> directamente dentro de <code>__init__()</code>.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    """Un intento simple de representar un coche."""

    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio
        self.cuentakilometros = 0

    def obtener_nombre_descriptivo(self):
        nombre_largo = f"{self.anio} {self.fabricante} {self.modelo}"
        return nombre_largo.title()

    def leer_cuentakilometros(self):
        print(f"Este coche tiene {self.cuentakilometros} kilómetros.")


mi_coche = Coche("audi", "a4", 2024)
print(mi_coche.obtener_nombre_descriptivo())
mi_coche.leer_cuentakilometros()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <h2>2.3 Modificar valores de atributos (3 formas)</h2>
      <p>Puedes cambiar el valor de un atributo de tres maneras:</p>

      <table>
        <thead>
          <tr>
            <th>Forma</th>
            <th>Ejemplo</th>
            <th>Cuándo usarla</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Directamente en la instancia</strong></td>
            <td><code>mi_coche.cuentakilometros = 23</code></td>
            <td>Cambios simples cuando no necesitas validar reglas.</td>
          </tr>
          <tr>
            <td><strong>2. Mediante un método</strong></td>
            <td><code>mi_coche.actualizar_cuentakilometros(23)</code></td>
            <td>Cuando quieres validar (por ejemplo, impedir que el kilometraje retroceda).</td>
          </tr>
          <tr>
            <td><strong>3. Incrementando mediante un método</strong></td>
            <td><code>mi_coche.incrementar_cuentakilometros(100)</code></td>
            <td>Cuando quieres sumar una cantidad al valor actual de forma segura.</td>
          </tr>
        </tbody>
      </table>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche_metodos.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio
        self.cuentakilometros = 0

    def actualizar_cuentakilometros(self, kilometraje):
        if kilometraje >= self.cuentakilometros:
            self.cuentakilometros = kilometraje
        else:
            print("¡No puedes hacer retroceder el cuentakilómetros!")

    def incrementar_cuentakilometros(self, kms):
        if kms >= 0:
            self.cuentakilometros += kms

    def leer_cuentakilometros(self):
        print(f"Este coche tiene {self.cuentakilometros} kilómetros.")


mi_coche = Coche("subaru", "outback", 2021)
mi_coche.actualizar_cuentakilometros(23500)
mi_coche.leer_cuentakilometros()
mi_coche.actualizar_cuentakilometros(15000)
mi_coche.incrementar_cuentakilometros(100)
mi_coche.leer_cuentakilometros()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <h3>Demo interactiva: Coche en vivo</h3>
      <p>
        Crea un coche y prueba las tres formas de actualizar el kilometraje. Si intentas retroceder con <code>actualizar_cuentakilometros()</code>, verás la validación en acción.
      </p>
      <div id="m8-car-live" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-9-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-5"></div>
    `
  },
  {
    id: "m8-leccion-3",
    title: "Lección 3. Herencia",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 3: Herencia</h1>
      <p>
        No siempre tienes que empezar una clase desde cero. Si la clase que estás escribiendo es una versión especializada de otra que ya existe, puedes usar la <strong>herencia</strong>.
        La clase original se llama <strong>clase padre</strong> (o superclase) y la nueva se llama <strong>clase hija</strong> (o subclase).
      </p>
      <p>
        Piénsalo como un hijo que hereda rasgos de sus padres y además añade sus propias características.
      </p>

      <h2>3.1 El método <code>__init__()</code> de una clase hija y <code>super()</code></h2>
      <p>
        Al crear <code>class CocheElectrico(Coche):</code>, el nombre de la clase padre va entre paréntesis.
        Dentro de su <code>__init__()</code>, llamas a <code>super().__init__(fabricante, modelo, anio)</code> para que Python inicialice primero los atributos definidos en <code>Coche</code>.
      </p>

      <div class="note-box">
        <strong>Nota histórica sobre Python 2.7:</strong> en Python 2.7 la herencia requería escribir <code>class Coche(object):</code> y llamar a <code>super(CocheElectrico, self).__init__(...)</code>.
        En <strong>Python 3</strong> moderno basta con <code>class Coche:</code> y <code>super().__init__(...)</code>.
      </div>

      <h2>3.3 Atributos propios, 3.4 sobrescritura y 3.5 composición</h2>
      <ul>
        <li><strong>Atributos y métodos nuevos:</strong> <code>CocheElectrico</code> puede tener atributos propios como <code>self.bateria</code>.</li>
        <li><strong>Sobrescribir métodos:</strong> si defines un método con el mismo nombre que uno de la clase padre (por ejemplo, <code>llenar_tanque()</code>), Python usará la versión de la hija para las instancias hijas, mientras el padre sigue igual.</li>
        <li><strong>Instancias como atributos (composición):</strong> cuando una parte de una clase crece mucho, puedes extraerla a su propia clase (como <code>Bateria</code>) y guardar una instancia en <code>self.bateria = Bateria()</code>. Regla práctica: <em>herencia</em> es relación "ES un" (un coche eléctrico <strong>es un</strong> coche); <em>composición</em> es "TIENE un" (un coche eléctrico <strong>tiene una</strong> batería).</li>
      </ul>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche_electrico.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio

    def obtener_nombre_descriptivo(self):
        return f"{self.anio} {self.fabricante} {self.modelo}".title()

    def llenar_tanque(self):
        print("Llenando el tanque de gasolina.")


class Bateria:
    def __init__(self, tamano_bateria=40):
        self.tamano_bateria = tamano_bateria

    def describir_bateria(self):
        print(f"Este coche tiene una batería de {self.tamano_bateria} kWh.")


class CocheElectrico(Coche):
    def __init__(self, fabricante, modelo, anio):
        super().__init__(fabricante, modelo, anio)
        self.bateria = Bateria()

    def llenar_tanque(self):
        print("¡Este coche no necesita tanque de gasolina!")


mi_tesla = CocheElectrico("nissan", "leaf", 2024)
print(mi_tesla.obtener_nombre_descriptivo())
mi_tesla.bateria.describir_bateria()
mi_tesla.llenar_tanque()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <h3>3.6 Modelar objetos del mundo real</h3>
      <p>
        Al diseñar clases, pregúntate qué pertenece al concepto general y qué pertenece a una pieza separada. No tengas miedo de refactorizar y reorganizar tus clases cuando el código crezca: encontrar la mejor estructura es un proceso iterativo.
      </p>

      <h3>Visualizador interactivo de herencia</h3>
      <p>
        Haz clic en cualquier método del árbol para ver si se hereda del padre, si fue sobrescrito en la hija o si pertenece a un atributo compuesto.
      </p>
      <div id="m8-inherit-tree" class="viz-card"></div>

      <h3>Juego: ¿Quién responde?</h3>
      <p>
        Observa la jerarquía y la llamada al método. Elige qué versión se ejecutará.
      </p>
      <div id="m8-who-responds" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-9-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-9"></div>
    `
  }
];
