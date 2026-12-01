/**
 * Definición de ejercicios autocorregibles (casos de prueba + reglas AST anti-trampa).
 */
window.BOOK_EXERCISES = {
  "ej-m0-1-1": {
    id: "ej-m0-1-1",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M0-L1 introduce únicamente print() secuencial sin variables ni input(); los astChecks impiden hardcodear la segunda línea como un solo argumento.",
    title: "Ejercicio 0.1: Receta de té en orden",
    description: "Completa el programa para mostrar los 2 pasos finales de la receta: primero <code>1. Hervir el agua</code> y luego <code>2. Servir el té caliente</code> pasando <code>\"2.\"</code> y <code>\"Servir el té caliente\"</code> separados por coma a <code>print()</code>.",
    filename: "pasos_te.py",
    starterCode: "print(\"1. Hervir el agua\")\n# Agrega la segunda línea usando print() con dos textos separados por coma\n",
    solution: "print(\"1. Hervir el agua\")\nprint(\"2.\", \"Servir el té caliente\")",
    hints: [
      "Mira la línea 2 del editor: allí falta escribir una segunda instrucción debajo del paso 1.",
      "Necesitas llamar a <code>print()</code> con dos cadenas separadas por coma para que Python inserte el espacio entre ellas.",
      "Usa el patrón <code>print(\"2.\", \"...\")</code> cuidando la tilde en <code>té</code>."
    ],
    tests: [
      {
        label: "Imprime ambos pasos ordenados con tilde en té",
        inputs: [],
        expectedLines: ["1. Hervir el agua", "2. Servir el té caliente"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa la función `print()`." },
      { forbidHardcoded: ["2. Servir el té caliente"], message: "Pasa `\"2.\"` y `\"Servir el té caliente\"` como dos argumentos separados por coma." }
    ]
  },
  "ej-m0-1-2": {
    id: "ej-m0-1-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M0-L1 no introduce input(); el ejercicio verifica la corrección del orden lógico y el uso de print() con dos argumentos.",
    title: "Ejercicio 0.2: Ordenar el recorrido de la micro",
    description: "El programa inicial tiene los pasos del viaje invertidos (un error de lógica). Reordena las instrucciones para que imprima en secuencia: <code>1. Subir en Plaza Sotomayor</code>, <code>2. Pagar el pasaje</code> y <code>3. Bajar en Cerro Alegre</code> (usando dos argumentos separados por coma en la línea 3).",
    filename: "viaje_micro.py",
    starterCode: "print(\"3.\", \"Bajar en Cerro Alegre\")\nprint(\"2. Pagar el pasaje\")\nprint(\"1. Subir en Plaza Sotomayor\")\n",
    solution: "print(\"1. Subir en Plaza Sotomayor\")\nprint(\"2. Pagar el pasaje\")\nprint(\"3.\", \"Bajar en Cerro Alegre\")",
    hints: [
      "Ejecuta el código actual y compara el orden en que aparecen los números 3, 2 y 1.",
      "No hay error de sintaxis, sino un error de lógica: las líneas 1 y 3 están intercambiadas.",
      "Mueve <code>print(\"1. Subir en Plaza Sotomayor\")</code> al principio y deja <code>print(\"3.\", \"Bajar en Cerro Alegre\")</code> al final."
    ],
    tests: [
      {
        label: "Muestra los 3 pasos del trayecto en orden cronológico",
        inputs: [],
        expectedLines: ["1. Subir en Plaza Sotomayor", "2. Pagar el pasaje", "3. Bajar en Cerro Alegre"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()` para mostrar cada paso." },
      { forbidHardcoded: ["3. Bajar en Cerro Alegre"], message: "Mantén dos argumentos separados por coma en la tercera línea." }
    ]
  },
  "ej-m0-1-3": {
    id: "ej-m0-1-3",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M0-L1 no usa input(); el reto exige reparar comillas faltantes y calcular una suma dentro de print() verificada por AST.",
    title: "Ejercicio 0.3: Reto — Boleta rápida de verdulería",
    description: "Corrige el error de comillas en la línea 1 y agrega una tercera línea que imprima <code>Total a pagar: 2400</code> calculando <code>1500 + 900</code> dentro de <code>print()</code>.",
    filename: "boleta_verduleria.py",
    starterCode: "print(Verdulería El Puerto)\nprint(\"Paltas y tomates\")\n# Agrega la tercera línea sumando 1500 + 900 dentro de print()\n",
    solution: "print(\"Verdulería El Puerto\")\nprint(\"Paltas y tomates\")\nprint(\"Total a pagar:\", 1500 + 900)",
    hints: [
      "Ejecuta primero el código y fíjate en la línea 1: Python no logra interpretar el título del local.",
      "En la línea 1 falta encerrar el texto entre comillas (<code>SyntaxError</code>), y en la línea 3 debes pasar una suma numérica con <code>+</code> sin comillas.",
      "Escribe <code>print(\"Verdulería El Puerto\")</code> arriba y añade <code>print(\"Total a pagar:\", 1500 + 900)</code> al final."
    ],
    tests: [
      {
        label: "Imprime la boleta completa con tilde en Verdulería y total calculado",
        inputs: [],
        expectedLines: ["Verdulería El Puerto", "Paltas y tomates", "Total a pagar: 2400"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()` para imprimir las tres líneas." },
      { requireNumericAdd: true, message: "Calcula el total sumando dos números con `+` (por ejemplo, `1500 + 900`, no concatenando texto)." },
      { forbidHardcoded: [2400, "2400", "Total a pagar: 2400"], message: "No escribas `2400` fijo: deja que Python calcule `1500 + 900`." }
    ]
  },
  "ej-m0-4-1": {
    id: "ej-m0-4-1",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M0-L4 enseña el uso del entorno y sys; no introduce input() y los astChecks verifican la importación de sys y el uso de print().",
    title: "Ejercicio 0.4: Saludo de tu entorno",
    description: "Importa <code>sys</code> (ya incluido en la línea 1) e imprime 2 líneas exactas: <code>Entorno verificado</code> y <code>Python activo: sí</code> pasando dos argumentos separados por coma en la segunda línea.",
    filename: "entorno_ok.py",
    starterCode: "import sys\nprint(\"Entorno verificado\")\n# Imprime la segunda línea con dos textos separados por coma\n",
    solution: "import sys\nprint(\"Entorno verificado\")\nprint(\"Python activo:\", \"sí\")",
    hints: [
      "Revisa la línea 3: debajo del primer mensaje falta una segunda llamada a <code>print()</code>.",
      "Pasa el rótulo y la palabra <code>sí</code> (con tilde) como dos textos separados por coma.",
      "Completa con <code>print(\"Python activo:\", \"sí\")</code>."
    ],
    tests: [
      {
        label: "Confirma el entorno en 2 líneas con tilde en sí",
        inputs: [],
        expectedLines: ["Entorno verificado", "Python activo: sí"]
      }
    ],
    astChecks: [
      { requireImports: ["sys"], message: "Mantén `import sys` en el programa." },
      { requireCalls: ["print"], message: "Usa la función `print()`." },
      { forbidHardcoded: ["Python activo: sí"], message: "Pasa `\"Python activo:\"` y `\"sí\"` como dos argumentos separados por coma." }
    ]
  },
  "ej-m0-4-2": {
    id: "ej-m0-4-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M0-L4 verifica la consulta real de sys.version_info.major en el entorno sin input().",
    title: "Ejercicio 0.5: Consultar versión principal con sys",
    description: "Usa <code>sys.version_info.major</code> para imprimir exactamente <code>Versión principal: 3</code> (sin escribir el número <code>3</code> a mano).",
    filename: "version_sys.py",
    starterCode: "import sys\n# Imprime \"Versión principal:\" seguido de sys.version_info.major\n",
    solution: "import sys\nprint(\"Versión principal:\", sys.version_info.major)",
    hints: [
      "Fíjate en la línea 2: necesitas mostrar el texto pedido junto con el atributo de <code>sys</code> que indica la versión principal.",
      "Combina el texto con tilde <code>\"Versión principal:\"</code> y <code>sys.version_info.major</code> separados por coma dentro de <code>print()</code>.",
      "Escribe <code>print(\"Versión principal:\", sys.version_info.major)</code>."
    ],
    tests: [
      {
        label: "Imprime la versión principal real (3) con tilde en Versión",
        inputs: [],
        expectedLines: ["Versión principal: 3"]
      }
    ],
    astChecks: [
      { requireImports: ["sys"], message: "Importa `sys`." },
      { requireCalls: ["print"], message: "Usa `print()`." },
      { forbidHardcoded: [3, "Versión principal: 3"], message: "No escribas `3` fijo: obtén el número desde `sys.version_info.major`." }
    ]
  },
  "ej-m0-4-3": {
    id: "ej-m0-4-3",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M0-L4 combina sys.version_info con formato sep=' | ' sin input(); requireKeywordCall y forbidHardcoded impiden hardcodear.",
    title: "Ejercicio 0.6: Reto — Ficha compacta del intérprete",
    description: "Usa <code>sys.version_info.major</code> y <code>sep=\" | \"</code> en una sola llamada a <code>print()</code> para imprimir exactamente: <code>Python | 3 | Listo en navegador</code>.",
    filename: "ficha_entorno.py",
    starterCode: "import sys\n# Imprime los 3 elementos en una sola línea usando sep=\" | \"\n",
    solution: "import sys\nprint(\"Python\", sys.version_info.major, \"Listo en navegador\", sep=\" | \")",
    hints: [
      "Necesitas una única llamada a <code>print()</code> con tres valores y un parámetro con nombre para el separador.",
      "Necesitas combinar el atributo de versión principal del módulo <code>sys</code> con el parámetro con nombre de <code>print()</code> que personaliza el separador entre argumentos.",
      "Sigue el formato <code>print(\"Python\", sys.version_info.major, \"Listo en navegador\", sep=\" | \")</code>."
    ],
    tests: [
      {
        label: "Genera la ficha separada por ' | ' usando sys",
        inputs: [],
        expectedLines: ["Python | 3 | Listo en navegador"]
      }
    ],
    astChecks: [
      { requireImports: ["sys"], message: "Importa `sys`." },
      { requireCalls: ["print"], message: "Usa `print()`." },
      { requireKeywordCall: true, message: "Usa el argumento con nombre `sep=\" | \"`." },
      { forbidHardcoded: [3, "Python | 3 | Listo en navegador"], message: "No hardcodees la línea ni el número `3`: usa `sys.version_info.major` y `sep`." }
    ]
  },
  "ej-m0-5-1": {
    id: "ej-m0-5-1",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M0-L5 se enfoca en depurar errores reales de código existente sin introducir input().",
    title: "Ejercicio 0.7: Corregir un TypeError cotidiano",
    description: "El código inicial intenta unir texto y un número con <code>+</code>, provocando un <code>TypeError</code>. Corrígelo usando una coma en <code>print()</code> para mostrar <code>Pasaje escolar: 250</code>.",
    filename: "fix_type_error.py",
    starterCode: "print(\"Pasaje escolar:\" + 250)\n",
    solution: "print(\"Pasaje escolar:\", 250)",
    hints: [
      "Ejecuta el código actual y lee la última línea del error: observa qué operador está entre el texto y el número.",
      "Python lanza <code>TypeError</code> porque no puede concatenar un <code>str</code> con un <code>int</code> mediante <code>+</code>.",
      "Reemplaza el signo <code>+</code> por una coma <code>,</code> para pasar ambos valores por separado a <code>print()</code>."
    ],
    tests: [
      {
        label: "Elimina el TypeError e imprime 'Pasaje escolar: 250'",
        inputs: [],
        expectedLines: ["Pasaje escolar: 250"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()`." },
      { forbidHardcoded: ["Pasaje escolar: 250"], message: "Mantén el texto y el número `250` como dos argumentos separados por coma." }
    ]
  },
  "ej-m0-5-2": {
    id: "ej-m0-5-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M0-L5 entrena depuración de IndentationError y ZeroDivisionError sin input(); requireOps verifica la división.",
    title: "Ejercicio 0.8: Reparar sangría y división por cero",
    description: "Este script contiene un <code>IndentationError</code> y un <code>ZeroDivisionError</code>. Corrige la sangría de la línea 2 y cambia el divisor <code>0</code> por <code>4</code> para repartir <code>12000</code> pesos entre 4 personas, mostrando <code>Reparto de cuenta</code> y <code>Cuota por persona: 3000.0</code>.",
    filename: "fix_indent_zero.py",
    starterCode: "print(\"Reparto de cuenta\")\n  print(\"Cuota por persona:\", 12000 / 0)\n",
    solution: "print(\"Reparto de cuenta\")\nprint(\"Cuota por persona:\", 12000 / 4)",
    hints: [
      "Ejecuta el código y corrige primero el fallo de la línea 2; al volver a ejecutar verás un segundo error en esa misma línea.",
      "En esa misma línea se combinan dos tipos de fallo distintos: primero un problema de sangría al inicio y luego una operación matemática imposible.",
      "Borra los dos espacios al inicio de la línea 2 y reemplaza <code>12000 / 0</code> por <code>12000 / 4</code>."
    ],
    tests: [
      {
        label: "Corrige ambos errores e imprime la cuota exacta (3000.0)",
        inputs: [],
        expectedLines: ["Reparto de cuenta", "Cuota por persona: 3000.0"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()`." },
      { requireOps: ["Div"], message: "Mantén la operación de división `/` para calcular la cuota." },
      { forbidHardcoded: [3000.0, 3000, "Cuota por persona: 3000.0"], message: "No escribas `3000.0` fijo: calcula `12000 / 4`." }
    ]
  },
  "ej-m0-5-3": {
    id: "ej-m0-5-3",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M0-L5 reta al aprendiz a depurar 4 errores distintos (SyntaxError, IndentationError, NameError, TypeError) sin input().",
    title: "Ejercicio 0.9: Reto — Depurar 4 errores seguidos",
    description: "Aplica el método de 4 pasos (leer, reproducir, aislar, corregir) para reparar este resumen de gastos que contiene <code>SyntaxError</code>, <code>IndentationError</code>, <code>NameError</code> y <code>TypeError</code>. Debe imprimir: <code>Resumen semanal</code>, <code>Pasajes: 6400</code> y <code>Almuerzos: 12000</code>.",
    filename: "fix_cuatro_errores.py",
    starterCode: "print(\"Resumen semanal)\n  Print(\"Pasajes:\", 3200 + 3200)\nprint(\"Almuerzos: \" + 12000)\n",
    solution: "print(\"Resumen semanal\")\nprint(\"Pasajes:\", 3200 + 3200)\nprint(\"Almuerzos:\", 12000)",
    hints: [
      "Corrige un error por vez y vuelve a pulsar Ejecutar tras cada cambio: empieza por la línea 1.",
      "Los errores aparecen de a uno al ejecutar: lee la última línea del mensaje, corrige solo ese primer fallo y vuelve a pulsar Ejecutar para ver el siguiente.",
      "Cierra <code>\"Resumen semanal\"</code>, quita los espacios y cambia <code>Print</code> por <code>print</code> en la línea 2, y cambia <code>\"Almuerzos: \" + 12000</code> por <code>\"Almuerzos:\", 12000</code>."
    ],
    tests: [
      {
        label: "Repara los 4 errores e imprime el resumen completo en 3 líneas",
        inputs: [],
        expectedLines: ["Resumen semanal", "Pasajes: 6400", "Almuerzos: 12000"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()` en las tres líneas." },
      { requireOps: ["Add"], message: "Conserva la suma `3200 + 3200` en la línea 2." },
      { forbidHardcoded: [6400, "Pasajes: 6400", "Almuerzos: 12000"], message: "No hardcodees las líneas completas: mantén la suma y los argumentos separados por coma." }
    ]
  },
  "ej-m1-1-1": {
    id: "ej-m1-1-1",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L1 no introduce input() ni variables; la salida es determinista y los astChecks impiden hardcodear la línea completa.",
    title: "Ejercicio 1.1: Aviso de turno en farmacia",
    description: "Completa el programa para imprimir exactamente 2 líneas: primero <code>Farmacia del Barrio</code> y luego <code>Turno confirmado para: María y Matías</code> pasando dos textos separados por coma a <code>print()</code>.",
    filename: "turno_farmacia.py",
    starterCode: "print(\"Farmacia del Barrio\")\n# Completa la segunda línea pasando dos textos separados por coma a print()\n",
    solution: "print(\"Farmacia del Barrio\")\nprint(\"Turno confirmado para:\", \"María y Matías\")",
    hints: [
      "Fíjate en la línea 2 del editor: ahí falta agregar una nueva instrucción debajo del primer mensaje.",
      "Necesitas llamar a <code>print()</code> pasando dos cadenas de texto separadas por coma para que Python inserte el espacio automático entre ellas.",
      "Sigue el esquema <code>print(\"Turno confirmado para:\", \"...\")</code> colocando ambos nombres con tilde en el segundo texto."
    ],
    tests: [
      {
        label: "Imprime las 2 líneas exactas con tildes (María y Matías)",
        inputs: [],
        expectedLines: ["Farmacia del Barrio", "Turno confirmado para: María y Matías"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa la función `print()`." },
      { forbidHardcoded: ["Turno confirmado para: María y Matías"], message: "Pasa el rótulo y los nombres como dos argumentos separados por coma en `print()`." }
    ]
  },
  "ej-m1-1-2": {
    id: "ej-m1-1-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L1 no introduce input() ni variables; la suma 850 + 650 se verifica con requireOps: ['Add'] y forbidHardcoded: [1500].",
    title: "Ejercicio 1.2: Reparar el comprobante del almacén",
    description: "El comprobante inicial tiene errores que impiden ejecutarlo y le falta la línea del total. Corrige el código para que imprima <code>=== Almacén La Esquina ===</code>, <code>Producto: Pan amasado</code> y <code>Total a pagar: 1500</code> calculando <code>850 + 650</code> dentro de <code>print()</code>.",
    filename: "comprobante_almacen.py",
    starterCode: "print(\"=== Almacén La Esquina ===)\nPrint(\"Producto:\", \"Pan amasado\")\n# Agrega la tercera línea calculando 850 + 650 dentro de print()\n",
    solution: "print(\"=== Almacén La Esquina ===\")\nprint(\"Producto:\", \"Pan amasado\")\nprint(\"Total a pagar:\", 850 + 650)",
    hints: [
      "Ejecuta el código tal como está y observa qué línea señala primero el error; cuando la corrijas, vuelve a ejecutar y revisa la siguiente línea.",
      "Encontrarás dos tipos de fallo distintos: un <code>SyntaxError</code> en la línea 1 y un <code>NameError</code> en la línea 2; además falta una suma numérica en la línea 3.",
      "Cierra la comilla al final de la línea 1, cambia <code>Print</code> por <code>print</code> en la línea 2 y añade <code>print(\"Total a pagar:\", 850 + 650)</code>."
    ],
    tests: [
      {
        label: "Imprime el comprobante completo en 3 líneas con tilde en Almacén",
        inputs: [],
        expectedLines: ["=== Almacén La Esquina ===", "Producto: Pan amasado", "Total a pagar: 1500"]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa `print()` para mostrar las tres líneas." },
      { requireNumericAdd: true, message: "Calcula el total sumando dos números con `+` (por ejemplo, `850 + 650`, no concatenando texto)." },
      { forbidHardcoded: [1500, "1500", "Total a pagar: 1500"], message: "No escribas `1500` fijo: deja que Python sume `850 + 650`." }
    ]
  },
  "ej-m1-1-3": {
    id: "ej-m1-1-3",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M1-L1 no introduce input() ni variables; el uso de sep y end se verifica con requireKeywordCall y forbidHardcoded.",
    title: "Ejercicio 1.3: Reto — Depurar y formatear el cartel del Terminal Sur",
    description: "Este script contiene tres errores distintos y usa <code>sep</code> y <code>end</code> para formatear un cartel en exactamente 2 líneas: <code>Terminal Sur | Valparaíso | Andén 4</code> y <code>Próxima parada: Viña del Mar — Salida confirmada</code>. Repara todos los errores sin eliminar los parámetros <code>sep</code> ni <code>end</code>.",
    filename: "cartel_bus.py",
    starterCode: "print(\"Terminal Sur\", \"Valparaíso\", \"Andén 4\", sep=\" | \"\nprint(\"Próxima parada: Viña del Mar, end=\" — \")\nPrint(\"Salida confirmada\")\n",
    solution: "print(\"Terminal Sur\", \"Valparaíso\", \"Andén 4\", sep=\" | \")\nprint(\"Próxima parada: Viña del Mar\", end=\" — \")\nprint(\"Salida confirmada\")",
    hints: [
      "Revisa cada una de las tres líneas del editor de arriba hacia abajo: cada línea tiene un fallo distinto que impide completar el cartel.",
      "Python 3.12 reportará primero <code>SyntaxError: invalid character '—' (U+2014)</code> en la línea 2: ese mensaje confuso aparece porque falta cerrar las comillas antes de <code>, end=</code>, lo que deja el guion largo <code>—</code> fuera del texto. Al arreglarlo, verás un paréntesis sin cerrar en la línea 1 y un <code>NameError</code> en la línea 3.",
      "Cierra el paréntesis al final de la línea 1, añade <code>\"</code> justo después de <code>Viña del Mar</code> antes de <code>, end=</code> y cambia <code>Print</code> por <code>print</code> en la línea 3."
    ],
    tests: [
      {
        label: "Genera el cartel en exactamente 2 líneas con tildes y ñ (sep y end)",
        inputs: [],
        expectedLines: [
          "Terminal Sur | Valparaíso | Andén 4",
          "Próxima parada: Viña del Mar — Salida confirmada"
        ]
      }
    ],
    astChecks: [
      { requireCalls: ["print"], message: "Usa la función `print()`." },
      { requireKeywordCall: true, message: "Conserva los argumentos con nombre `sep=` y `end=` en `print()`." },
      { forbidHardcoded: ["Terminal Sur | Valparaíso | Andén 4", "Próxima parada: Viña del Mar — Salida confirmada"], message: "No hardcodees las líneas ya unidas: usa `sep` y `end`." }
    ]
  },
  "ej-2-1": {
    id: "ej-2-1",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L2 introduce variables sin input(); los astChecks exigen la variable aviso e impiden hardcodear el texto en print().",
    title: "Ejercicio 1.4: Aviso de horario de biblioteca",
    description: "Crea la variable <code>aviso</code> con el texto <code>\"Biblioteca abierta hasta las 20:00\"</code> y muéstrala en pantalla usando <code>print(aviso)</code>.",
    filename: "aviso_biblioteca.py",
    starterCode: "# Crea la variable aviso e imprímela con print(aviso)\n",
    solution: "aviso = \"Biblioteca abierta hasta las 20:00\"\nprint(aviso)",
    hints: [
      "Revisa la línea 1 del editor: primero necesitas asignar el texto pedido a una etiqueta en memoria.",
      "Crea la variable <code>aviso</code> con <code>=</code> y luego pasa esa variable a <code>print()</code> sin comillas alrededor del nombre.",
      "Escribe <code>aviso = \"Biblioteca abierta hasta las 20:00\"</code> y debajo <code>print(aviso)</code>."
    ],
    tests: [
      {
        label: "Imprime el aviso de la biblioteca desde la variable aviso",
        inputs: [],
        expectedLines: ["Biblioteca abierta hasta las 20:00"]
      }
    ],
    astChecks: [
      { requireVars: ["aviso"], message: "Define la variable `aviso`." },
      { requireCalls: ["print"], message: "Usa `print()`." },
      { forbidHardcoded: ["Biblioteca abierta hasta las 20:00"], message: "Imprime la variable `aviso` en vez de pasar el texto literal directo a `print()`." }
    ]
  },
  "ej-2-2": {
    id: "ej-2-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L2 evalúa reasignación de variables sin input(); requireReassignVars y forbidHardcoded impiden hardcodear.",
    title: "Ejercicio 1.5: Cambio de turno en enfermería",
    description: "Asigna <code>\"Turno mañana: Dra. Rojas\"</code> a la variable <code>turno</code> e imprímela. Luego reasigna la misma variable <code>turno</code> a <code>\"Turno tarde: Dr. Muñoz\"</code> y vuélvela a imprimir.",
    filename: "cambio_turno.py",
    starterCode: "turno = \"Turno mañana: Dra. Rojas\"\n# Imprime turno, reasígnala al turno de la tarde y vuelve a imprimirla\n",
    solution: "turno = \"Turno mañana: Dra. Rojas\"\nprint(turno)\nturno = \"Turno tarde: Dr. Muñoz\"\nprint(turno)",
    hints: [
      "Ya tienes la primera asignación; ahora te faltan imprimirla, cambiar el valor de la misma etiqueta y volver a imprimir.",
      "Debes usar exactamente el mismo nombre de variable (<code>turno</code>) dos veces con <code>=</code> para practicar la reasignación.",
      "Añade <code>print(turno)</code>, luego <code>turno = \"Turno tarde: Dr. Muñoz\"</code> y finalmente otro <code>print(turno)</code>."
    ],
    tests: [
      {
        label: "Imprime ambos turnos con ñ tras reasignar la variable turno",
        inputs: [],
        expectedLines: ["Turno mañana: Dra. Rojas", "Turno tarde: Dr. Muñoz"]
      }
    ],
    astChecks: [
      { requireReassignVars: ["turno"], message: "Reasigna la variable `turno` al menos una vez." },
      { requireCalls: ["print"], message: "Usa `print()`." },
      { forbidHardcoded: ["Turno mañana: Dra. Rojas", "Turno tarde: Dr. Muñoz"], message: "Pasa la variable `turno` a `print()`, no los textos literales." }
    ]
  },
  "ej-m1-2-3": {
    id: "ej-m1-2-3",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M1-L2 evalúa asignación múltiple e intercambio de variables sin input().",
    title: "Ejercicio 1.6: Reto — Intercambio de origen y destino",
    description: "Asigna <code>origen, destino = \"Valparaíso\", \"La Serena\"</code>, imprime <code>Ida: Valparaíso -> La Serena</code> pasando las variables a <code>print()</code>, intercambia <code>origen, destino = destino, origen</code> e imprime <code>Vuelta: La Serena -> Valparaíso</code>.",
    filename: "intercambio_ruta.py",
    starterCode: "origen = \"Valparaíso\"\ndestino = \"La Serena\"\n# Imprime la ida, intercambia origen y destino en una línea e imprime la vuelta\n",
    solution: "origen = \"Valparaíso\"\ndestino = \"La Serena\"\nprint(\"Ida:\", origen, \"->\", destino)\norigen, destino = destino, origen\nprint(\"Vuelta:\", origen, \"->\", destino)",
    hints: [
      "Observa que necesitas dos salidas: una antes de intercambiar las etiquetas y otra después.",
      "Usa asignación múltiple para intercambiar ambos valores sin variable auxiliar y pasa las etiquetas separadas por coma a <code>print()</code>.",
      "Escribe <code>print(\"Ida:\", origen, \"->\", destino)</code>, luego <code>origen, destino = destino, origen</code> y finalmente <code>print(\"Vuelta:\", origen, \"->\", destino)</code>."
    ],
    tests: [
      {
        label: "Muestra ida y vuelta tras intercambiar origen y destino",
        inputs: [],
        expectedLines: ["Ida: Valparaíso -> La Serena", "Vuelta: La Serena -> Valparaíso"]
      }
    ],
    astChecks: [
      { requireVars: ["origen", "destino"], message: "Usa las variables `origen` y `destino`." },
      { requireTuples: true, message: "Usa intercambio simultáneo `origen, destino = destino, origen`." },
      { forbidHardcoded: ["Ida: Valparaíso -> La Serena", "Vuelta: La Serena -> Valparaíso"], message: "No escribas las rutas fijas: imprime las variables `origen` y `destino`." }
    ]
  },
  "ej-2-3": {
    id: "ej-2-3",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L3 evalúa f-strings con una variable sin input(); requireFString y forbidHardcoded impiden hardcodear.",
    title: "Ejercicio 1.7: Aviso de pedido con f-string",
    description: "Guarda <code>\"Sofía\"</code> en la variable <code>cliente</code> y usa una <em>f-string</em> para imprimir exactamente <code>Hola Sofía, tu pedido de pan está listo.</code>.",
    filename: "aviso_pedido.py",
    starterCode: "cliente = \"Sofía\"\n# Imprime el saludo usando una f-string con {cliente}\n",
    solution: "cliente = \"Sofía\"\nprint(f\"Hola {cliente}, tu pedido de pan está listo.\")",
    hints: [
      "Ya tienes la variable <code>cliente</code>; te falta construir el mensaje insertándola dentro del texto.",
      "Recuerda anteponer la letra <code>f</code> antes de las comillas y rodear el nombre de la variable con llaves.",
      "Completa con <code>print(f\"Hola {cliente}, tu pedido de pan está listo.\")</code>."
    ],
    tests: [
      {
        label: "Imprime el aviso personalizado con tilde en Sofía y está",
        inputs: [],
        expectedLines: ["Hola Sofía, tu pedido de pan está listo."]
      }
    ],
    astChecks: [
      { requireVars: ["cliente"], message: "Define la variable `cliente`." },
      { requireFString: true, message: "Usa una f-string (`f\"...\"`)." },
      { forbidHardcoded: ["Hola Sofía, tu pedido de pan está listo."], message: "Interpola `{cliente}` en una f-string en lugar de escribir el texto fijo." }
    ]
  },
  "ej-2-4": {
    id: "ej-2-4",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L3 evalúa métodos .lower(), .upper() y .title() sobre una cadena fija sin input().",
    title: "Ejercicio 1.8: Formatos de nombre de ciudad",
    description: "Dada <code>ciudad = \"viña del mar\"</code>, imprime en 3 líneas sus versiones en minúsculas (<code>.lower()</code>), mayúsculas (<code>.upper()</code>) y formato título (<code>.title()</code>).",
    filename: "formatos_ciudad.py",
    starterCode: "ciudad = \"viña del mar\"\n# Imprime ciudad en lower, upper y title (3 líneas)\n",
    solution: "ciudad = \"viña del mar\"\nprint(ciudad.lower())\nprint(ciudad.upper())\nprint(ciudad.title())",
    hints: [
      "Necesitas tres llamadas a <code>print()</code>, aplicando un método de cadena distinto en cada una.",
      "Los tres métodos se invocan con punto y paréntesis vacíos sobre la variable <code>ciudad</code>.",
      "Escribe <code>print(ciudad.lower())</code>, <code>print(ciudad.upper())</code> y <code>print(ciudad.title())</code>."
    ],
    tests: [
      {
        label: "Muestra viña del mar en minúsculas, mayúsculas y título con ñ/Ñ",
        inputs: [],
        expectedLines: ["viña del mar", "VIÑA DEL MAR", "Viña Del Mar"]
      }
    ],
    astChecks: [
      { requireVars: ["ciudad"], message: "Usa la variable `ciudad`." },
      { requireCalls: ["lower", "upper", "title", "print"], message: "Invoca `.lower()`, `.upper()` y `.title()`." },
      { forbidHardcoded: ["viña del mar", "VIÑA DEL MAR", "Viña Del Mar"], message: "No escribas las salidas fijas: usa los métodos sobre `ciudad`." }
    ]
  },
  "ej-2-5": {
    id: "ej-2-5",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L3 evalúa comillas internas y f-strings sin input().",
    title: "Ejercicio 1.9: Cita de Gabriela Mistral",
    description: "Usando las variables <code>autora</code> y <code>frase</code> junto con una <em>f-string</em>, imprime exactamente: <code>Gabriela Mistral escribió: \"Donde haya un árbol que plantar, plántalo tú.\"</code>.",
    filename: "cita_mistral.py",
    starterCode: "autora = \"Gabriela Mistral\"\nfrase = \"Donde haya un árbol que plantar, plántalo tú.\"\n# Imprime la cita incluyendo las comillas dobles alrededor de {frase}\n",
    solution: "autora = \"Gabriela Mistral\"\nfrase = \"Donde haya un árbol que plantar, plántalo tú.\"\nprint(f'{autora} escribió: \"{frase}\"')",
    hints: [
      "Fíjate en que la salida esperada lleva comillas dobles visibles rodeando la frase.",
      "Puedes envolver la <em>f-string</em> con comillas simples por fuera para escribir comillas dobles dentro sin conflicto (o escaparlas con <code>\\\"</code>).",
      "Escribe <code>print(f'{autora} escribió: \"{frase}\"')</code>."
    ],
    tests: [
      {
        label: "Imprime la cita con comillas dobles y tildes exactas",
        inputs: [],
        expectedLines: ["Gabriela Mistral escribió: \"Donde haya un árbol que plantar, plántalo tú.\""]
      }
    ],
    astChecks: [
      { requireVars: ["autora", "frase"], message: "Conserva las variables `autora` y `frase`." },
      { requireFString: true, message: "Usa una f-string para combinar `autora` y `frase`." },
      { forbidHardcoded: ["Gabriela Mistral escribió: \"Donde haya un árbol que plantar, plántalo tú.\""], message: "Interpola `{autora}` y `{frase}` en la f-string." }
    ]
  },
  "ej-2-6": {
    id: "ej-2-6",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L3 evalúa .strip() y repr() sobre una cadena con espacios y tabulación sin input().",
    title: "Ejercicio 1.10: Limpiar código de boleta",
    description: "Dada <code>codigo = \"  \\tBOL-408\\n  \"</code>, imprime primero <code>repr(codigo)</code> para ver los caracteres ocultos y en la segunda línea imprime <code>codigo.strip()</code>.",
    filename: "limpiar_boleta.py",
    starterCode: "codigo = \"  \\tBOL-408\\n  \"\n# Imprime repr(codigo) y luego codigo.strip()\n",
    solution: "codigo = \"  \\tBOL-408\\n  \"\nprint(repr(codigo))\nprint(codigo.strip())",
    hints: [
      "Necesitas dos llamadas a <code>print()</code>: una que muestre los escapes visibles y otra que muestre el código limpio.",
      "<code>repr()</code> revela espacios, <code>\\t</code> y <code>\\n</code>; el método <code>.strip()</code> los elimina de ambos extremos.",
      "Escribe <code>print(repr(codigo))</code> y debajo <code>print(codigo.strip())</code>."
    ],
    tests: [
      {
        label: "Muestra la cadena cruda con repr() y luego BOL-408 limpio",
        inputs: [],
        expectedLines: ["'  \\tBOL-408\\n  '", "BOL-408"]
      }
    ],
    astChecks: [
      { requireVars: ["codigo"], message: "Usa la variable `codigo`." },
      { requireCalls: ["repr", "strip", "print"], message: "Usa `repr()` y `.strip()`." },
      { forbidHardcoded: ["BOL-408"], message: "Obtén `BOL-408` llamando a `codigo.strip()`." }
    ]
  },
  "ej-2-7": {
    id: "ej-2-7",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M1-L3 evalúa encadenamiento de strip(), removeprefix() y removesuffix() sin input().",
    title: "Ejercicio 1.11: Reto — Extraer dominio limpio de una URL",
    description: "Dada <code>enlace = \"  https://portal.usm.cl/cursos  \"</code>, limpia bordes, quita el prefijo <code>\"https://\"</code> y el sufijo <code>\"/cursos\"</code> encadenando métodos, y muestra con una <em>f-string</em>: <code>Dominio limpio: portal.usm.cl</code>.",
    filename: "limpiar_url.py",
    starterCode: "enlace = \"  https://portal.usm.cl/cursos  \"\n# Encadena strip(), removeprefix() y removesuffix() e imprime con f-string\n",
    solution: "enlace = \"  https://portal.usm.cl/cursos  \"\ndominio = enlace.strip().removeprefix(\"https://\").removesuffix(\"/cursos\")\nprint(f\"Dominio limpio: {dominio}\")",
    hints: [
      "El orden importa: si intentas quitar el prefijo antes de quitar los espacios iniciales, el prefijo no coincidirá.",
      "Aplica primero <code>.strip()</code>, luego <code>.removeprefix()</code> y después <code>.removesuffix()</code>, guardando el resultado en una variable para imprimirlo en una <em>f-string</em>.",
      "Escribe <code>dominio = enlace.strip().removeprefix(\"https://\").removesuffix(\"/cursos\")</code> y luego <code>print(f\"Dominio limpio: {dominio}\")</code>."
    ],
    tests: [
      {
        label: "Extrae exactamente portal.usm.cl y lo formatea con f-string",
        inputs: [],
        expectedLines: ["Dominio limpio: portal.usm.cl"]
      }
    ],
    astChecks: [
      { requireVars: ["enlace"], message: "Usa la variable `enlace`." },
      { requireCalls: ["strip", "removeprefix", "removesuffix", "print"], message: "Usa `.strip()`, `.removeprefix()` y `.removesuffix()`." },
      { requireFString: true, message: "Usa una f-string para mostrar el resultado." },
      { forbidHardcoded: ["Dominio limpio: portal.usm.cl", "portal.usm.cl"], message: "No escribas el dominio fijo: extráelo desde `enlace`." }
    ]
  },
  "ej-2-8": {
    id: "ej-2-8",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L4 evalúa los operadores aritméticos +, -, * y // sin input().",
    title: "Ejercicio 1.12: Cuatro operaciones que dan 12",
    description: "Escribe 4 llamadas a <code>print()</code> que muestren el número <code>12</code> usando respectivamente suma (<code>+</code>), resta (<code>-</code>), multiplicación (<code>*</code>) y división entera (<code>//</code>).",
    filename: "operaciones_doce.py",
    starterCode: "# Imprime 12 en cuatro líneas usando +, -, * y //\n",
    solution: "print(7 + 5)\nprint(20 - 8)\nprint(3 * 4)\nprint(25 // 2)",
    hints: [
      "Necesitas cuatro líneas independientes con <code>print(...)</code> que calculen el mismo número.",
      "Cada línea debe usar un operador aritmético distinto: <code>+</code>, <code>-</code>, <code>*</code> y <code>//</code> (sin escribir el <code>12</code> directamente).",
      "Por ejemplo: <code>print(7 + 5)</code>, <code>print(20 - 8)</code>, <code>print(3 * 4)</code> y <code>print(25 // 2)</code>."
    ],
    tests: [
      {
        label: "Imprime 12 en las 4 líneas calculadas con los 4 operadores",
        inputs: [],
        expectedLines: ["12", "12", "12", "12"]
      }
    ],
    astChecks: [
      { requireNumericAdd: true, message: "Incluye una suma numérica con `+`." },
      { requireOps: ["Sub"], message: "Incluye una resta con `-`." },
      { requireOps: ["Mult"], message: "Incluye una multiplicación con `*`." },
      { requireOps: ["FloorDiv"], message: "Incluye una división entera con `//`." },
      { forbidHardcoded: [12, "12"], message: "No imprimas `12` fijo: calcúlalo con los operadores." }
    ]
  },
  "ej-2-9": {
    id: "ej-2-9",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L4 evalúa división entera // y módulo % sobre variables definidas sin input().",
    title: "Ejercicio 1.13: Reparto de empanadas con // y %",
    description: "Dadas <code>empanadas = 23</code> y <code>personas = 4</code>, calcula <code>por_persona</code> usando <code>//</code> y <code>sobran</code> usando <code>%</code>, e imprime con una <em>f-string</em>: <code>Cada persona recibe 5 y sobran 3</code>.",
    filename: "reparto_empanadas.py",
    starterCode: "empanadas = 23\npersonas = 4\n# Calcula por_persona (//) y sobran (%) e imprime con f-string\n",
    solution: "empanadas = 23\npersonas = 4\npor_persona = empanadas // personas\nsobran = empanadas % personas\nprint(f\"Cada persona recibe {por_persona} y sobran {sobran}\")",
    hints: [
      "Necesitas dos variables nuevas calculadas a partir de <code>empanadas</code> y <code>personas</code>.",
      "Usa <code>//</code> para obtener el cociente entero y <code>%</code> para obtener el resto.",
      "Asigna <code>por_persona = empanadas // personas</code>, <code>sobran = empanadas % personas</code> e imprime con <code>f\"Cada persona recibe {por_persona} y sobran {sobran}\"</code>."
    ],
    tests: [
      {
        label: "Calcula 5 por persona y 3 sobrantes usando // y %",
        inputs: [],
        expectedLines: ["Cada persona recibe 5 y sobran 3"]
      }
    ],
    astChecks: [
      { requireVars: ["empanadas", "personas", "por_persona", "sobran"], message: "Define `por_persona` y `sobran`." },
      { requireOps: ["FloorDiv"], message: "Usa división entera `//`." },
      { requireOps: ["Mod"], message: "Usa el operador módulo `%`." },
      { requireFString: true, message: "Usa una f-string para la salida." },
      { forbidHardcoded: ["Cada persona recibe 5 y sobran 3"], message: "No escribas el resultado fijo." }
    ]
  },
  "ej-suma-input": {
    id: "ej-suma-input",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "ID heredado conservado por retrocompatibilidad; se eliminó input() prematuro (enseñado en M6-L1) y se evalúa conversión explícita con int() + suma numérica.",
    title: "Ejercicio 1.14: Reto — Convertir precios en texto y sumar IVA",
    description: "Los precios llegaron como texto: <code>precio_pan = \"1800\"</code> y <code>precio_queso = \"2200\"</code>. Conviértelos con <code>int()</code> para calcular <code>subtotal</code>, suma <code>760</code> de IVA en <code>total</code> e imprime con una <em>f-string</em>: <code>Subtotal: 4000 | Total: 4760</code>.",
    filename: "suma_convertida.py",
    starterCode: "precio_pan = \"1800\"\nprecio_queso = \"2200\"\n# Convierte con int(), calcula subtotal y total (+ 760) e imprime con f-string\n",
    solution: "precio_pan = \"1800\"\nprecio_queso = \"2200\"\nsubtotal = int(precio_pan) + int(precio_queso)\ntotal = subtotal + 760\nprint(f\"Subtotal: {subtotal} | Total: {total}\")",
    hints: [
      "Si sumas directamente <code>precio_pan + precio_queso</code> obtendrás texto pegado en lugar de una suma matemática.",
      "Convierte cada cadena con <code>int(...)</code> antes de sumar para obtener <code>subtotal</code> y luego súmale <code>760</code>.",
      "Escribe <code>subtotal = int(precio_pan) + int(precio_queso)</code>, <code>total = subtotal + 760</code> y <code>print(f\"Subtotal: {subtotal} | Total: {total}\")</code>."
    ],
    tests: [
      {
        label: "Convierte ambos precios y muestra Subtotal: 4000 | Total: 4760",
        inputs: [],
        expectedLines: ["Subtotal: 4000 | Total: 4760"]
      }
    ],
    astChecks: [
      { requireCalls: ["int", "print"], message: "Usa `int()` para convertir las cadenas a enteros." },
      { requireOps: ["Add"], message: "Suma los valores con `+`." },
      { requireFString: true, message: "Usa una f-string para formatear la salida." },
      { forbidHardcoded: [4000, 4760, "4000", "4760", "Subtotal: 4000 | Total: 4760"], message: "No hardcodees `4000` ni `4760`: calcúlalos convirtiendo con `int()`." }
    ]
  },
  "ej-2-10": {
    id: "ej-2-10",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M1-L5 evalúa escritura de comentarios con # junto a una conversión numérica determinista sin input().",
    title: "Ejercicio 1.15: Documentar una conversión de temperatura",
    description: "Agrega un comentario con <code>#</code> explicando el propósito de la fórmula, convierte <code>celsius = 20</code> a <code>fahrenheit = celsius * 9 / 5 + 32</code> e imprime con una <em>f-string</em>: <code>20 °C equivalen a 68.0 °F</code>.",
    filename: "temperatura_comentada.py",
    starterCode: "celsius = 20\n# Agrega un comentario útil, calcula fahrenheit e imprime el resultado\n",
    solution: "# Convierte temperatura de grados Celsius a Fahrenheit (escala meteorológica)\ncelsius = 20\nfahrenheit = celsius * 9 / 5 + 32\nprint(f\"{celsius} °C equivalen a {fahrenheit} °F\")",
    hints: [
      "Necesitas conservar o escribir un comentario real con <code>#</code> y crear la variable <code>fahrenheit</code>.",
      "Calcula la fórmula aritmética usando <code>celsius</code> y muestra ambos valores dentro de una <em>f-string</em> respetando el símbolo <code>°</code>.",
      "Escribe <code>fahrenheit = celsius * 9 / 5 + 32</code> y luego <code>print(f\"{celsius} °C equivalen a {fahrenheit} °F\")</code>."
    ],
    tests: [
      {
        label: "Calcula 68.0 °F e incluye comentario con #",
        inputs: [],
        expectedLines: ["20 °C equivalen a 68.0 °F"]
      }
    ],
    astChecks: [
      { requireComment: true, message: "Incluye al menos un comentario con `#`." },
      { requireVars: ["celsius", "fahrenheit"], message: "Define `celsius` y `fahrenheit`." },
      { requireFString: true, message: "Usa una f-string para imprimir el resultado." },
      { forbidHardcoded: ["20 °C equivalen a 68.0 °F", 68.0], message: "Calcula `fahrenheit` con la fórmula en vez de escribir `68.0` fijo." }
    ]
  },
  "ej-m1-5-2": {
    id: "ej-m1-5-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L5 evalúa comentarios significativos junto a un cálculo de descuento sin input().",
    title: "Ejercicio 1.16: Documentar regla de descuento estudiantil",
    description: "Escribe un comentario con <code>#</code> explicando la regla de negocio (15 % de descuento estudiantil), calcula <code>precio_final = precio - precio * descuento</code> para <code>precio = 10000</code> y <code>descuento = 0.15</code>, e imprime con <em>f-string</em>: <code>Precio final: 8500.0</code>.",
    filename: "descuento_estudiantil.py",
    starterCode: "precio = 10000\ndescuento = 0.15\n# Explica la regla en un comentario, calcula precio_final e imprímelo\n",
    solution: "# Aplica 15% de descuento estudiantil vigente en librería universitaria\nprecio = 10000\ndescuento = 0.15\nprecio_final = precio - precio * descuento\nprint(f\"Precio final: {precio_final}\")",
    hints: [
      "Te falta calcular el monto tras aplicar el descuento y mostrarlo con una <em>f-string</em>.",
      "Usa multiplicación (<code>*</code>) y resta (<code>-</code>) sobre <code>precio</code> y <code>descuento</code>, manteniendo un comentario que explique el porqué.",
      "Escribe <code>precio_final = precio - precio * descuento</code> y <code>print(f\"Precio final: {precio_final}\")</code>."
    ],
    tests: [
      {
        label: "Calcula Precio final: 8500.0 con comentario incluido",
        inputs: [],
        expectedLines: ["Precio final: 8500.0"]
      }
    ],
    astChecks: [
      { requireComment: true, message: "Incluye un comentario con `#` explicando la regla." },
      { requireVars: ["precio", "descuento", "precio_final"], message: "Define `precio_final`." },
      { requireOps: ["Sub"], message: "Usa `-` para restar el descuento." },
      { requireOps: ["Mult"], message: "Usa `*` para calcular el monto descontado." },
      { requireFString: true, message: "Usa una f-string para mostrar el total." },
      { forbidHardcoded: [8500.0, 8500, "Precio final: 8500.0"], message: "No escribas `8500.0` fijo: calcúlalo desde `precio` y `descuento`." }
    ]
  },
  "ej-2-11": {
    id: "ej-2-11",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "ID heredado conservado; reescrito sin import this (import se enseña en M7-L6) para aplicar legibilidad del Zen de Python.",
    title: "Ejercicio 1.17: Refactorizar nombres crípticos (Zen de Python)",
    description: "Aplica el principio \"la legibilidad cuenta\": reemplaza las variables <code>a</code> y <code>b</code> por <code>precio_entrada = 4500</code>, <code>cantidad_entradas = 3</code> y <code>total_pagar = precio_entrada * cantidad_entradas</code>, e imprime con <em>f-string</em>: <code>Total por 3 entradas: 13500</code>.",
    filename: "zen_legible.py",
    starterCode: "a = 4500\nb = 3\n# Renombra las variables a nombres claros en snake_case y calcula total_pagar\n",
    solution: "precio_entrada = 4500\ncantidad_entradas = 3\ntotal_pagar = precio_entrada * cantidad_entradas\nprint(f\"Total por {cantidad_entradas} entradas: {total_pagar}\")",
    hints: [
      "Observa los nombres poco descriptivos <code>a</code> y <code>b</code> del código inicial: cámbialos por los tres nombres pedidos.",
      "Multiplica <code>precio_entrada</code> por <code>cantidad_entradas</code> y usa una <em>f-string</em> para insertar la cantidad y el total.",
      "Escribe <code>total_pagar = precio_entrada * cantidad_entradas</code> y <code>print(f\"Total por {cantidad_entradas} entradas: {total_pagar}\")</code>."
    ],
    tests: [
      {
        label: "Usa nombres legibles y muestra Total por 3 entradas: 13500",
        inputs: [],
        expectedLines: ["Total por 3 entradas: 13500"]
      }
    ],
    astChecks: [
      { requireVars: ["precio_entrada", "cantidad_entradas", "total_pagar"], message: "Define `precio_entrada`, `cantidad_entradas` y `total_pagar`." },
      { requireOps: ["Mult"], message: "Multiplica precio por cantidad usando `*`." },
      { requireFString: true, message: "Usa una f-string para imprimir el mensaje." },
      { forbidHardcoded: [13500, "Total por 3 entradas: 13500"], message: "Calcula `total_pagar` en lugar de escribir `13500` fijo." }
    ]
  },
  "ej-m1-6-2": {
    id: "ej-m1-6-2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M1-L6 aplica el Zen de Python (explícito y simple) sobre variables de tarifa sin input().",
    title: "Ejercicio 1.18: Reto — Cálculo explícito de tarifa de viaje",
    description: "Aplica \"explícito es mejor que implícito\": define <code>tarifa_base = 800</code>, <code>km_recorridos = 5</code>, <code>costo_km = 250</code> y <code>total_viaje = tarifa_base + km_recorridos * costo_km</code>, e imprime con <em>f-string</em>: <code>Tarifa total del viaje: 2050</code>.",
    filename: "tarifa_explicita.py",
    starterCode: "# Define tarifa_base, km_recorridos, costo_km y total_viaje de forma explícita\n",
    solution: "tarifa_base = 800\nkm_recorridos = 5\ncosto_km = 250\ntotal_viaje = tarifa_base + km_recorridos * costo_km\nprint(f\"Tarifa total del viaje: {total_viaje}\")",
    hints: [
      "Divide el problema en cuatro variables claras antes de imprimir, en lugar de meter todos los números dentro de <code>print()</code>.",
      "Combina <code>+</code> y <code>*</code> para calcular <code>total_viaje</code> a partir de las tres variables de entrada.",
      "Asigna <code>total_viaje = tarifa_base + km_recorridos * costo_km</code> y muestra <code>print(f\"Tarifa total del viaje: {total_viaje}\")</code>."
    ],
    tests: [
      {
        label: "Calcula Tarifa total del viaje: 2050 de forma explícita",
        inputs: [],
        expectedLines: ["Tarifa total del viaje: 2050"]
      }
    ],
    astChecks: [
      { requireVars: ["tarifa_base", "km_recorridos", "costo_km", "total_viaje"], message: "Define las cuatro variables explícitas pedidas." },
      { requireOps: ["Add"], message: "Usa `+` para sumar la tarifa base." },
      { requireOps: ["Mult"], message: "Usa `*` para multiplicar kilómetros por costo." },
      { requireFString: true, message: "Usa una f-string para la salida." },
      { forbidHardcoded: [2050, "Tarifa total del viaje: 2050"], message: "No escribas `2050` fijo: calcúlalo con las variables." }
    ]
  },
  "ej-3-1": {
    id: "ej-3-1",
    title: "Ejercicio 3-1: Estaciones de metro por índice",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M2-L1 enseña creación e indexación de listas sin input() (introducido en M6-L1); los astChecks exigen lista, variable estaciones e impiden imprimir literales hardcodeados.",
    description:
      "Crea la lista <code>estaciones</code> con <code>[\"Baquedano\", \"Salvador\", \"Tobalaba\"]</code> e imprime cada estación en su propia línea usando los índices <code>0</code>, <code>1</code> y <code>-1</code>.",
    filename: "ejercicio_3_1.py",
    starterCode: `# Crea la lista estaciones con Baquedano, Salvador y Tobalaba
# Imprime los índices 0, 1 y -1 en tres líneas distintas
estaciones = []`,
    solution: `estaciones = ["Baquedano", "Salvador", "Tobalaba"]
print(estaciones[0])
print(estaciones[1])
print(estaciones[-1])`,
    hints: [
      "Revisa la lista inicial: ahora está vacía (`[]`) y no tiene ninguna llamada a `print()`.",
      "Guarda los tres nombres entre comillas dentro de `estaciones = [...]` y accede a cada posición con corchetes (`estaciones[0]`, `estaciones[1]`, `estaciones[-1]`).",
      "Usa:\n```python\nestaciones = [\"Baquedano\", \"Salvador\", \"Tobalaba\"]\nprint(estaciones[0])\nprint(estaciones[1])\nprint(estaciones[-1])\n```"
    ],
    tests: [
      {
        label: "Imprime Baquedano, Salvador y Tobalaba en tres líneas exactas",
        inputs: [],
        expectedLines: ["Baquedano", "Salvador", "Tobalaba"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes definir una lista con corchetes `[]`."
      },
      {
        requireVars: ["estaciones"],
        message: "Guarda las estaciones en la variable `estaciones`."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar cada estación."
      },
      {
        forbidHardcoded: ["Baquedano", "Salvador", "Tobalaba"],
        message: "No imprimas los nombres escritos a mano; accede a ellos desde la lista `estaciones`."
      }
    ]
  },

  "ej-3-2": {
    id: "ej-3-2",
    title: "Ejercicio 3-2: Aviso de paraderos con f-strings y .title()",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M2-L1 no usa input(); el ejercicio combina indexación de listas con f-strings y .title() (repaso M1-L3), verificado mediante astChecks.",
    description:
      "Partiendo de <code>paraderos = [\"plaza italia\", \"escuela militar\", \"los dominicos\"]</code>, imprime dos líneas exactas con f-strings y <code>.title()</code>:<br><code>Inicio: Plaza Italia</code><br><code>Término: Los Dominicos</code>",
    filename: "ejercicio_3_2.py",
    starterCode: `paraderos = ["plaza italia", "escuela militar", "los dominicos"]
# Imprime las dos líneas usando f-strings, índices (0 y -1) y .title()
`,
    solution: `paraderos = ["plaza italia", "escuela militar", "los dominicos"]
print(f"Inicio: {paraderos[0].title()}")
print(f"Término: {paraderos[-1].title()}")`,
    hints: [
      "Necesitas dos llamadas a `print()` que lean el primer elemento (`0`) y el último (`-1`) de `paraderos`.",
      "Encadena `.title()` dentro de la f-string: `{paraderos[0].title()}` y `{paraderos[-1].title()}`. Cuida la tilde en `Término:`.",
      "Escribe:\n```python\nprint(f\"Inicio: {paraderos[0].title()}\")\nprint(f\"Término: {paraderos[-1].title()}\")\n```"
    ],
    tests: [
      {
        label: "Muestra inicio y término con formato título",
        inputs: [],
        expectedLines: ["Inicio: Plaza Italia", "Término: Los Dominicos"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Mantén la lista `paraderos`."
      },
      {
        requireFString: true,
        message: "Debes construir los mensajes con f-strings (`f\"...\"`)."
      },
      {
        requireCalls: ["title", "print"],
        message: "Debes encadenar `.title()` y mostrar el resultado con `print()`."
      },
      {
        forbidHardcoded: ["Inicio: Plaza Italia", "Término: Los Dominicos"],
        message: "No escribas los mensajes fijos; constrúyelos leyendo `paraderos`."
      }
    ]
  },

  "ej-3-3": {
    id: "ej-3-3",
    title: "Ejercicio 3-3: Cartelera de horarios de micro",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M2-L1 no usa input(); evalúa índice positivo, índice negativo, len() y f-strings sobre una lista fija con verificación AST.",
    description:
      "Con <code>horarios = [\"07:15\", \"08:00\", \"08:45\", \"09:30\"]</code>, imprime exactamente tres líneas usando f-strings, índices y <code>len()</code>:<br><code>Primera salida: 07:15</code><br><code>Penúltima salida: 08:45</code><br><code>Total salidas: 4</code>",
    filename: "ejercicio_3_3.py",
    starterCode: `horarios = ["07:15", "08:00", "08:45", "09:30"]
# Muestra primera salida (0), penúltima (-2) y el total con len(horarios)
`,
    solution: `horarios = ["07:15", "08:00", "08:45", "09:30"]
print(f"Primera salida: {horarios[0]}")
print(f"Penúltima salida: {horarios[-2]}")
print(f"Total salidas: {len(horarios)}")`,
    hints: [
      "Necesitas leer la primera posición (`0`), la penúltima (`-2`) y el largo total con `len(horarios)`.",
      "Verifica la ortografía exacta: `Primera salida:`, `Penúltima salida:` (con tilde) y `Total salidas:`.",
      "Usa:\n```python\nprint(f\"Primera salida: {horarios[0]}\")\nprint(f\"Penúltima salida: {horarios[-2]}\")\nprint(f\"Total salidas: {len(horarios)}\")\n```"
    ],
    tests: [
      {
        label: "Imprime primera salida, penúltima y total",
        inputs: [],
        expectedLines: [
          "Primera salida: 07:15",
          "Penúltima salida: 08:45",
          "Total salidas: 4"
        ]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes trabajar sobre la lista `horarios`."
      },
      {
        requireFString: true,
        message: "Usa f-strings para formatear cada línea."
      },
      {
        requireCalls: ["len", "print"],
        message: "Usa `len(horarios)` y `print()`."
      },
      {
        forbidHardcoded: ["Primera salida: 07:15", "Penúltima salida: 08:45", "Total salidas: 4", "4"],
        message: "No escribas el resultado ni el 4 a mano; usa índices y `len(horarios)`."
      }
    ]
  },

  "ej-3-4": {
    id: "ej-3-4",
    title: "Ejercicio 3-4: Lista de feria desde cero con append()",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M2-L2 no usa input(); el ejercicio verifica la construcción incremental de una lista desde [] usando append() mediante astChecks.",
    description:
      "Comienza con una lista vacía <code>feria = []</code>, agrega con <code>append()</code> en orden <code>\"palta\"</code>, <code>\"tomate\"</code> y <code>\"cilantro\"</code>, e imprime la lista final y su largo con <code>len()</code>.",
    filename: "ejercicio_3_4.py",
    starterCode: `feria = []
# Agrega "palta", "tomate" y "cilantro" usando append()
# Luego imprime feria y len(feria) en dos líneas
`,
    solution: `feria = []
feria.append("palta")
feria.append("tomate")
feria.append("cilantro")
print(feria)
print(len(feria))`,
    hints: [
      "Tu lista `feria` ya parte vacía; solo faltan las tres llamadas a `.append()` y los dos `print()`.",
      "Recuerda que `feria.append(...)` modifica la lista en su sitio y devuelve `None`, así que no escribas `feria = feria.append(...)`.",
      "Completa con:\n```python\nferia.append(\"palta\")\nferia.append(\"tomate\")\nferia.append(\"cilantro\")\nprint(feria)\nprint(len(feria))\n```"
    ],
    tests: [
      {
        label: "Imprime la lista armada con append() y su longitud 3",
        inputs: [],
        expectedLines: ["['palta', 'tomate', 'cilantro']", "3"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes iniciar la lista `feria = []`."
      },
      {
        requireCalls: ["append", "len", "print"],
        message: "Debes usar `append()`, `len()` y `print()`."
      },
      {
        forbidHardcoded: ["['palta', 'tomate', 'cilantro']", "3"],
        message: "No imprimas la lista ni el 3 escritos a mano; usa `feria` y `len(feria)`."
      }
    ]
  },

  "ej-3-5": {
    id: "ej-3-5",
    title: "Ejercicio 3-5: Reemplazar producto agotado en la feria",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M2-L2 no usa input(); el ejercicio valida mutación por índice (`lista[i] = ...`) y f-string con astChecks.",
    description:
      "En <code>compras = [\"pan\", \"queso\", \"jamón\"]</code> se agotó el queso (índice <code>1</code>). Imprime <code>Sin stock: queso</code> usando <code>compras[1]</code>, reemplázalo por <code>\"palta\"</code> con asignación por índice e imprime la lista actualizada.",
    filename: "ejercicio_3_5.py",
    starterCode: `compras = ["pan", "queso", "jamón"]
# 1. Imprime "Sin stock: queso" usando f-string y compras[1]
# 2. Reemplaza el índice 1 por "palta"
# 3. Imprime la lista compras
`,
    solution: `compras = ["pan", "queso", "jamón"]
print(f"Sin stock: {compras[1]}")
compras[1] = "palta"
print(compras)`,
    hints: [
      "Primero imprime el aviso leyendo `compras[1]` antes de reemplazarlo.",
      "Para mutar la segunda casilla escribe `compras[1] = \"palta\"` y después muestra `compras` con `print()`.",
      "Estructura esperada:\n```python\nprint(f\"Sin stock: {compras[1]}\")\ncompras[1] = \"palta\"\nprint(compras)\n```"
    ],
    tests: [
      {
        label: "Avisa el producto agotado y muestra la lista modificada",
        inputs: [],
        expectedLines: ["Sin stock: queso", "['pan', 'palta', 'jamón']"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Mantén la lista `compras`."
      },
      {
        requireSubscriptAssign: true,
        message: "Debes reemplazar el elemento mediante asignación por índice (`compras[1] = ...`)."
      },
      {
        requireFString: true,
        message: "Usa una f-string para imprimir el aviso de producto agotado."
      },
      {
        requireCalls: ["print"],
        message: "Usa `print()` para mostrar el aviso y la lista."
      },
      {
        forbidHardcoded: ["Sin stock: queso", "['pan', 'palta', 'jamón']"],
        message: "No escribas la salida final a mano; imprime usando la lista `compras`."
      }
    ]
  },

  "ej-3-6": {
    id: "ej-3-6",
    title: "Ejercicio 3-6: Ampliar la cola de pedidos con insert() y append()",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M2-L2 no usa input() ni bucles; verifica el uso combinado de insert() al inicio, insert() en medio y append() al final.",
    description:
      "Partiendo de <code>pedidos = [\"empanada\", \"humita\"]</code>, inserta <code>\"café\"</code> al inicio (índice <code>0</code>), inserta <code>\"jugo\"</code> en el índice <code>2</code> y agrega <code>\"kuchen\"</code> al final con <code>append()</code>. Imprime la lista resultante y su total con <code>len()</code>.",
    filename: "ejercicio_3_6.py",
    starterCode: `pedidos = ["empanada", "humita"]
# Inserta "café" al inicio, "jugo" en índice 2 y agrega "kuchen" al final
# Imprime pedidos y luego len(pedidos)
`,
    solution: `pedidos = ["empanada", "humita"]
pedidos.insert(0, "café")
pedidos.insert(2, "jugo")
pedidos.append("kuchen")
print(pedidos)
print(len(pedidos))`,
    hints: [
      "Recuerda el orden de los pasos: primero `insert(0, \"café\")`, luego `insert(2, \"jugo\")` y al final `append(\"kuchen\")`.",
      "Ninguno de estos métodos devuelve la lista; llámalos directamente sobre `pedidos` sin reasignar.",
      "Código completo:\n```python\npedidos.insert(0, \"café\")\npedidos.insert(2, \"jugo\")\npedidos.append(\"kuchen\")\nprint(pedidos)\nprint(len(pedidos))\n```"
    ],
    tests: [
      {
        label: "Orden final exacto de los 5 pedidos y su longitud",
        inputs: [],
        expectedLines: ["['café', 'empanada', 'jugo', 'humita', 'kuchen']", "5"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes partir de la lista `pedidos`."
      },
      {
        requireCalls: ["insert", "append", "len", "print"],
        message: "Debes usar `insert()`, `append()`, `len()` y `print()`."
      },
      {
        forbidHardcoded: ["['café', 'empanada', 'jugo', 'humita', 'kuchen']", "5"],
        message: "No imprimas la lista ni el 5 a mano; modifica `pedidos` y usa `len(pedidos)`."
      }
    ]
  },

  "ej-3-7": {
    id: "ej-3-7",
    title: "Ejercicio 3-7: Despachar y limpiar pedidos con pop(), remove() y del",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M2-L2 no usa input(); combina las tres formas de eliminación (pop, remove y del) con salida determinista y validación AST.",
    description:
      "Con <code>bandeja = [\"té\", \"sopaipilla\", \"café\", \"queque\"]</code>:<br>1) Extrae el último con <code>pop()</code> e imprime <code>Entregado: queque</code> con f-string.<br>2) Elimina <code>\"sopaipilla\"</code> usando <code>remove()</code>.<br>3) Borra el primer elemento restante con <code>del</code>.<br>4) Imprime la lista final <code>bandeja</code>.",
    filename: "ejercicio_3_7.py",
    starterCode: `bandeja = ["té", "sopaipilla", "café", "queque"]
# 1. Usa pop() y muestra "Entregado: ..."
# 2. Usa remove("sopaipilla")
# 3. Usa del bandeja[0]
# 4. Imprime bandeja
`,
    solution: `bandeja = ["té", "sopaipilla", "café", "queque"]
entregado = bandeja.pop()
print(f"Entregado: {entregado}")
bandeja.remove("sopaipilla")
del bandeja[0]
print(bandeja)`,
    hints: [
      "Guarda el resultado de `bandeja.pop()` en una variable (por ejemplo `entregado`) para imprimirlo con f-string.",
      "Después llama a `bandeja.remove(\"sopaipilla\")` y luego elimina el índice `0` con `del bandeja[0]`.",
      "Secuencia completa:\n```python\nentregado = bandeja.pop()\nprint(f\"Entregado: {entregado}\")\nbandeja.remove(\"sopaipilla\")\ndel bandeja[0]\nprint(bandeja)\n```"
    ],
    tests: [
      {
        label: "Muestra el producto entregado y deja solo ['café']",
        inputs: [],
        expectedLines: ["Entregado: queque", "['café']"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes trabajar con la lista `bandeja`."
      },
      {
        requireCalls: ["pop", "remove", "print"],
        message: "Debes usar `pop()`, `remove()` y `print()`."
      },
      {
        requireStatements: ["del"],
        message: "Debes usar la sentencia `del` para borrar el primer elemento restante."
      },
      {
        requireFString: true,
        message: "Usa una f-string para imprimir `Entregado: ...`."
      },
      {
        forbidHardcoded: ["Entregado: queque", "['café']"],
        message: "No escribas la salida final a mano; usa las operaciones sobre `bandeja`."
      }
    ]
  },

  "ej-3-8": {
    id: "ej-3-8",
    title: "Ejercicio 3-8: Ranking temporal y permanente de ciudades",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M2-L3 no usa input(); evalúa la diferencia entre sorted(), reverse() y sort() sobre una lista fija con reglas AST.",
    description:
      "Con <code>ciudades = [\"Valdivia\", \"Arica\", \"Temuco\", \"Iquique\"]</code>, imprime exactamente 4 líneas:<br>1) Vista ordenada temporal con <code>sorted(ciudades)</code>.<br>2) Confirmación de que <code>ciudades</code> sigue igual.<br>3) Lista tras aplicar <code>ciudades.reverse()</code>.<br>4) Lista tras ordenar permanentemente con <code>ciudades.sort()</code>.",
    filename: "ejercicio_3_8.py",
    starterCode: `ciudades = ["Valdivia", "Arica", "Temuco", "Iquique"]
# Imprime sorted(ciudades), luego ciudades intacta, luego reverse() y finalmente sort()
`,
    solution: `ciudades = ["Valdivia", "Arica", "Temuco", "Iquique"]
print(sorted(ciudades))
print(ciudades)
ciudades.reverse()
print(ciudades)
ciudades.sort()
print(ciudades)`,
    hints: [
      "Usa `print(sorted(ciudades))` primero y `print(ciudades)` justo debajo para comprobar que no cambió.",
      "Recuerda que `ciudades.reverse()` y `ciudades.sort()` devuelven `None`: llámalos en su propia línea antes de `print(ciudades)`.",
      "Bloque final:\n```python\nprint(sorted(ciudades))\nprint(ciudades)\nciudades.reverse()\nprint(ciudades)\nciudades.sort()\nprint(ciudades)\n```"
    ],
    tests: [
      {
        label: "Muestra los 4 estados exactos de la lista",
        inputs: [],
        expectedLines: [
          "['Arica', 'Iquique', 'Temuco', 'Valdivia']",
          "['Valdivia', 'Arica', 'Temuco', 'Iquique']",
          "['Iquique', 'Temuco', 'Arica', 'Valdivia']",
          "['Arica', 'Iquique', 'Temuco', 'Valdivia']"
        ]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes definir la lista `ciudades`."
      },
      {
        requireCalls: ["sorted", "reverse", "sort", "print"],
        message: "Debes usar `sorted()`, `reverse()`, `sort()` y `print()`."
      },
      {
        forbidHardcoded: [
          "['Arica', 'Iquique', 'Temuco', 'Valdivia']",
          "['Iquique', 'Temuco', 'Arica', 'Valdivia']"
        ],
        message: "No imprimas las listas ya ordenadas o invertidas a mano; usa `sorted()`, `reverse()` y `sort()`."
      }
    ]
  },

  "ej-3-9": {
    id: "ej-3-9",
    title: "Ejercicio 3-9: Puntajes de mayor a menor y conteo con len()",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M2-L3 no usa input(); practica sorted(..., reverse=True) y len() con argumentos con nombre y verificación AST.",
    description:
      "Con <code>puntajes = [42, 85, 63, 91, 58]</code>, guarda en <code>ranking</code> una copia ordenada de mayor a menor con <code>sorted(..., reverse=True)</code>, imprime <code>ranking</code> y luego imprime <code>Jugadores: 5</code> usando f-string y <code>len(puntajes)</code>.",
    filename: "ejercicio_3_9.py",
    starterCode: `puntajes = [42, 85, 63, 91, 58]
# Crea ranking con sorted(puntajes, reverse=True), imprímelo y muestra "Jugadores: 5" con len()
`,
    solution: `puntajes = [42, 85, 63, 91, 58]
ranking = sorted(puntajes, reverse=True)
print(ranking)
print(f"Jugadores: {len(puntajes)}")`,
    hints: [
      "Usa `sorted(puntajes, reverse=True)` para ordenar de mayor a menor sin alterar `puntajes`.",
      "Guarda el resultado en `ranking`, imprímelo y en la siguiente línea usa `print(f\"Jugadores: {len(puntajes)}\")`.",
      "Solución:\n```python\nranking = sorted(puntajes, reverse=True)\nprint(ranking)\nprint(f\"Jugadores: {len(puntajes)}\")\n```"
    ],
    tests: [
      {
        label: "Imprime ranking descendente y total de jugadores",
        inputs: [],
        expectedLines: ["[91, 85, 63, 58, 42]", "Jugadores: 5"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes mantener la lista `puntajes`."
      },
      {
        requireVars: ["puntajes", "ranking"],
        message: "Guarda la copia ordenada en la variable `ranking`."
      },
      {
        requireCalls: ["sorted", "len", "print"],
        message: "Debes usar `sorted()`, `len()` y `print()`."
      },
      {
        requireKeywordCall: true,
        message: "Pasa el argumento con nombre `reverse=True` a `sorted()`."
      },
      {
        forbidHardcoded: ["[91, 85, 63, 58, 42]", "Jugadores: 5", "5"],
        message: "No escribas el ranking ni el 5 a mano; calcúlalos con `sorted()` y `len()`."
      }
    ]
  },

  "ej-3-10": {
    id: "ej-3-10",
    title: "Ejercicio 3-10: Inventario completo de panadería",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M2-L3 no usa input(); ejercicio integrador de todas las operaciones de listas de M2 con verificación AST estricta.",
    description:
      "Partiendo de <code>panes = [\"marraqueta\", \"Hallulla\", \"dobladita\", \"coliza\"]</code>:<br>1) Agrega <code>\"ciabatta\"</code> con <code>append()</code> e inserta <code>\"amasado\"</code> en índice <code>0</code>.<br>2) Borra el índice <code>2</code> con <code>del</code>, saca el último con <code>pop()</code> en <code>vendido</code> y elimina <code>\"dobladita\"</code> con <code>remove()</code>.<br>3) Imprime la vista ordenada sin distinguir mayúsculas con <code>sorted(panes, key=str.lower)</code>.<br>4) Ordena <code>panes</code> con <code>sort(key=str.lower)</code>, inviértela con <code>reverse()</code> e imprime <code>panes</code>.<br>5) Imprime <code>Total: 3 | Vendido: ciabatta</code> usando f-string y <code>len(panes)</code>.",
    filename: "ejercicio_3_10.py",
    starterCode: `panes = ["marraqueta", "Hallulla", "dobladita", "coliza"]
# Aplica append, insert, del, pop, remove, sorted(..., key=str.lower), sort, reverse y len
`,
    solution: `panes = ["marraqueta", "Hallulla", "dobladita", "coliza"]
panes.append("ciabatta")
panes.insert(0, "amasado")
del panes[2]
vendido = panes.pop()
panes.remove("dobladita")
print(sorted(panes, key=str.lower))
panes.sort(key=str.lower)
panes.reverse()
print(panes)
print(f"Total: {len(panes)} | Vendido: {vendido}")`,
    hints: [
      "Sigue el orden paso a paso: tras `append` e `insert(0, ...)`, el índice `2` corresponde a `\"Hallulla\"`, y `pop()` extrae `\"ciabatta\"`.",
      "Pasa `key=str.lower` tanto a `sorted()` como a `sort()` para ordenar alfabéticamente sin importar mayúsculas.",
      "Cierre del script:\n```python\nprint(sorted(panes, key=str.lower))\npanes.sort(key=str.lower)\npanes.reverse()\nprint(panes)\nprint(f\"Total: {len(panes)} | Vendido: {vendido}\")\n```"
    ],
    tests: [
      {
        label: "Imprime vista ordenada, lista invertida y resumen final",
        inputs: [],
        expectedLines: [
          "['amasado', 'coliza', 'marraqueta']",
          "['marraqueta', 'coliza', 'amasado']",
          "Total: 3 | Vendido: ciabatta"
        ]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Mantén la lista `panes`."
      },
      {
        requireCalls: ["append", "insert", "pop", "remove", "sort", "sorted", "reverse", "len", "print"],
        message: "Debes usar append, insert, pop, remove, sort, sorted, reverse, len y print."
      },
      {
        requireStatements: ["del"],
        message: "Debes incluir la sentencia `del`."
      },
      {
        requireKeywordCall: true,
        message: "Pasa `key=str.lower` en `sorted()` / `sort()`."
      },
      {
        forbidHardcoded: [
          "['amasado', 'coliza', 'marraqueta']",
          "['marraqueta', 'coliza', 'amasado']",
          "Total: 3 | Vendido: ciabatta"
        ],
        message: "No imprimas las listas ni el resumen escritos a mano; usa las operaciones sobre `panes`."
      }
    ]
  },

  "ej-3-11": {
    id: "ej-3-11",
    title: "Ejercicio 3-11: Reparar un IndexError en horarios de micro",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M2-L4 no usa input(); el reto exige diagnosticar y reparar un IndexError real manteniendo la lista e imprimiendo el último elemento sin hardcodear.",
    description:
      "El código inicial provoca un <code>IndexError: list index out of range</code> al intentar leer el último recorrido con <code>recorridos[3]</code>. Ejecútalo primero para leer el traceback y luego corrígelo para imprimir el último elemento (<code>516</code>) usando un índice válido (como <code>-1</code> o <code>len(recorridos) - 1</code>).",
    filename: "ejercicio_3_11.py",
    starterCode: `recorridos = ["501", "506", "516"]
# Índice 3 provoca IndexError; ejecútalo para verlo y luego corrígelo
print(recorridos[3])`,
    solution: `recorridos = ["501", "506", "516"]
# El índice -1 accede al último elemento de forma segura si la lista no está vacía
print(recorridos[-1])`,
    hints: [
      "Mira la línea 3 y cuenta cuántos elementos tiene `recorridos`: con 3 elementos, los índices positivos son `0`, `1` y `2`.",
      "El error `IndexError: list index out of range` aparece porque `3` supera el último índice válido. Cambia `3` por `-1` (o por `2`).",
      "Reemplaza la última línea por:\n```python\nprint(recorridos[-1])\n```"
    ],
    tests: [
      {
        label: "Se ejecuta sin IndexError e imprime el último recorrido (516)",
        inputs: [],
        expectedLines: ["516"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes mantener la lista `recorridos`."
      },
      {
        requireVars: ["recorridos"],
        message: "Mantén la variable `recorridos`."
      },
      {
        requireCalls: ["print"],
        message: "Debes imprimir el último elemento con `print()`."
      },
      {
        forbidHardcoded: ["516"],
        message: "No imprimas `'516'` escrito a mano; accede al último elemento desde `recorridos`."
      }
    ]
  },

  "ej-m2-4-2": {
    id: "ej-m2-4-2",
    title: "Ejercicio M2-4-2: Verificar límites y subrango seguro",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M2-L4 no usa input() ni sentencias if; evalúa expresiones booleanas de límite con len() y slicing seguro con validación AST.",
    description:
      "Con <code>turnos = [\"mañana\", \"tarde\", \"noche\"]</code> y <code>n = len(turnos)</code>, imprime exactamente tres líneas:<br>1) Si el índice <code>-3</code> es válido usando <code>-n &lt;= -3 &lt; n</code> (<code>True</code>).<br>2) Si el índice <code>3</code> es válido usando <code>-n &lt;= 3 &lt; n</code> (<code>False</code>).<br>3) El subrango seguro <code>turnos[10:15]</code> (<code>[]</code>).",
    filename: "ejercicio_m2_4_2.py",
    starterCode: `turnos = ["mañana", "tarde", "noche"]
n = len(turnos)
# 1. Imprime -n <= -3 < n
# 2. Imprime -n <= 3 < n
# 3. Imprime el slicing seguro turnos[10:15]
`,
    solution: `turnos = ["mañana", "tarde", "noche"]
n = len(turnos)
print(-n <= -3 < n)
print(-n <= 3 < n)
print(turnos[10:15])`,
    hints: [
      "Ya tienes `n = len(turnos)` calculado en la línea 2; solo faltan tres llamadas a `print()`.",
      "Usa la comparación encadenada `-n <= indice < n` para `-3` y para `3`, y slicing `turnos[10:15]` en la tercera línea.",
      "Completa con:\n```python\nprint(-n <= -3 < n)\nprint(-n <= 3 < n)\nprint(turnos[10:15])\n```"
    ],
    tests: [
      {
        label: "Evalúa ambos límites y el subrango fuera de rango sin error",
        inputs: [],
        expectedLines: ["True", "False", "[]"]
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Mantén la lista `turnos`."
      },
      {
        requireCalls: ["len", "print"],
        message: "Usa `len(turnos)` y `print()`."
      },
      {
        requireCmpOps: ["LtE", "Lt"],
        message: "Usa la comparación encadenada `-n <= indice < n`."
      },
      {
        requireSlices: true,
        message: "Usa slicing (`turnos[10:15]`) en la tercera línea."
      },
      {
        forbidHardcoded: ["True", "False", "[]"],
        message: "No imprimas True, False ni [] a mano; calcúlalos con las expresiones."
      }
    ]
  },

  "ej-m3-1-1": {
    id: "ej-m3-1-1",
    title: "Ejercicio M3-1-1: Anunciar recorridos de micro con for",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M3-L1 introduce el bucle for sin input() (M6-L1); los astChecks exigen bucle for, f-string y prohíben imprimir las líneas hardcodeadas.",
    description:
      "Recorre la lista <code>recorridos = [\"501\", \"506\", \"602\"]</code> con un bucle <code>for</code> e imprime una línea por cada micro con el formato <code>Recorrido 501 en servicio</code>.",
    filename: "ejercicio_m3_1_1.py",
    starterCode: `recorridos = ["501", "506", "602"]
# Recorre recorridos con un bucle for e imprime "Recorrido <num> en servicio"
`,
    solution: `recorridos = ["501", "506", "602"]
for recorrido in recorridos:
    print(f"Recorrido {recorrido} en servicio")`,
    hints: [
      "Debes escribir un encabezado `for recorrido in recorridos:` y debajo una línea indentada con 4 espacios.",
      "Dentro del bucle usa una f-string para insertar `recorrido` dentro de `Recorrido ... en servicio`.",
      "Completa con:\n```python\nfor recorrido in recorridos:\n    print(f\"Recorrido {recorrido} en servicio\")\n```"
    ],
    tests: [
      {
        label: "Imprime los tres recorridos en servicio",
        inputs: [],
        expectedLines: [
          "Recorrido 501 en servicio",
          "Recorrido 506 en servicio",
          "Recorrido 602 en servicio"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `recorridos`." },
      { requireLoops: ["for"], message: "Debes usar un bucle `for`." },
      { requireFString: true, message: "Usa una f-string para construir cada aviso." },
      { requireCalls: ["print"], message: "Usa `print()` dentro del bucle." },
      {
        forbidHardcoded: [
          "Recorrido 501 en servicio",
          "Recorrido 506 en servicio",
          "Recorrido 602 en servicio"
        ],
        message: "No escribas los avisos a mano; genéralos recorriendo `recorridos`."
      }
    ]
  },

  "ej-m3-1-2": {
    id: "ej-m3-1-2",
    title: "Ejercicio M3-1-2: Acumulador de precios de feria",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L1 no usa input(); evalúa acumulador en bucle for y print final fuera de la sangría con validación AST.",
    description:
      "Con <code>precios = [1200, 1800, 950, 2050]</code>, inicia <code>total = 0</code>, recorre <code>precios</code> con un <code>for</code> sumando cada valor en <code>total</code> e imprime al final (fuera del bucle) una única línea: <code>Total feria: $6000</code>.",
    filename: "ejercicio_m3_1_2.py",
    starterCode: `precios = [1200, 1800, 950, 2050]
total = 0
# Suma cada precio dentro de un bucle for e imprime "Total feria: $6000" fuera del bucle
`,
    solution: `precios = [1200, 1800, 950, 2050]
total = 0
for precio in precios:
    total += precio

print(f"Total feria: \${total}")`,
    hints: [
      "Usa `for precio in precios:` y acumula con `total += precio` (indentado con 4 espacios).",
      "El `print()` final debe ir sin sangría, pegado al margen izquierdo, para imprimirse una sola vez.",
      "Código esperado:\n```python\nfor precio in precios:\n    total += precio\n\nprint(f\"Total feria: ${total}\")\n```"
    ],
    tests: [
      {
        label: "Imprime únicamente el total acumulado final",
        inputs: [],
        expectedLines: ["Total feria: $6000"]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `precios`." },
      { requireLoops: ["for"], message: "Usa un bucle `for` para sumar los precios." },
      { requireOps: ["Add"], message: "Usa suma (`+=` o `+`) para acumular `total`." },
      { requireFString: true, message: "Usa una f-string para mostrar el total." },
      {
        forbidHardcoded: ["Total feria: $6000", "6000"],
        message: "No imprimas 6000 precalculado; acumúlalo con el bucle `for`."
      }
    ]
  },

  "ej-4-1": {
    id: "ej-4-1",
    title: "Ejercicio 4-1: Reparar indentación en menú de empanadas",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M3-L2 no usa input(); verifica corrección de error sintáctico y lógico de indentación sobre una lista fija.",
    description:
      "El código inicial tiene dos errores de indentación (un <code>IndentationError</code> y un cierre mal ubicado). Corrige la sangría para que imprima <code>Empanada de pino</code>, <code>Empanada de queso</code>, <code>Empanada de marisco</code> y una sola línea final <code>Todas recién horneadas.</code>.",
    filename: "ejercicio_4_1.py",
    starterCode: `rellenos = ["pino", "queso", "marisco"]
for relleno in rellenos:
print(f"Empanada de {relleno}")
    print("Todas recién horneadas.")`,
    solution: `rellenos = ["pino", "queso", "marisco"]
for relleno in rellenos:
    print(f"Empanada de {relleno}")

print("Todas recién horneadas.")`,
    hints: [
      "Revisa las líneas 3 y 4: la línea 3 debe ir dentro del bucle y la línea 4 debe quedar fuera.",
      "Agrega 4 espacios a `print(f\"Empanada de {relleno}\")` y quita los 4 espacios de `print(\"Todas recién horneadas.\")`.",
      "Debe quedar así:\n```python\nfor relleno in rellenos:\n    print(f\"Empanada de {relleno}\")\n\nprint(\"Todas recién horneadas.\")\n```"
    ],
    tests: [
      {
        label: "Imprime los tres rellenos y el cierre una sola vez",
        inputs: [],
        expectedLines: [
          "Empanada de pino",
          "Empanada de queso",
          "Empanada de marisco",
          "Todas recién horneadas."
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `rellenos`." },
      { requireLoops: ["for"], message: "Mantén el bucle `for`." },
      { requireFString: true, message: "Mantén la f-string dentro del bucle." },
      {
        forbidHardcoded: ["Empanada de pino", "Empanada de queso", "Empanada de marisco"],
        message: "No escribas cada empanada a mano; corrige la indentación del bucle."
      }
    ]
  },

  "ej-4-2": {
    id: "ej-4-2",
    title: "Ejercicio 4-2: Corregir dos puntos y error lógico en cierre de caja",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L2 no usa input(); combina reparación de SyntaxError (`:`) y error lógico de indentación con acumulador.",
    description:
      "El script inicial omite los dos puntos del <code>for</code> y repite el total dentro del bucle. Corrígelo para que imprima cada venta (<code>Venta: $1500</code>, etc.) y una sola línea final <code>Caja cerrada: $4800</code>.",
    filename: "ejercicio_4_2.py",
    starterCode: `ventas = [1500, 2100, 1200]
total = 0
for venta in ventas
    total += venta
    print(f"Venta: \${venta}")
    print(f"Caja cerrada: \${total}")`,
    solution: `ventas = [1500, 2100, 1200]
total = 0
for venta in ventas:
    total += venta
    print(f"Venta: \${venta}")

print(f"Caja cerrada: \${total}")`,
    hints: [
      "Primero busca el error de sintaxis en la línea 3 (`for venta in ventas`).",
      "Agrega `:` al final del `for` y saca `print(f\"Caja cerrada: ${total}\")` al margen izquierdo.",
      "Líneas clave:\n```python\nfor venta in ventas:\n    total += venta\n    print(f\"Venta: ${venta}\")\n\nprint(f\"Caja cerrada: ${total}\")\n```"
    ],
    tests: [
      {
        label: "Imprime las 3 ventas y el cierre de caja una sola vez",
        inputs: [],
        expectedLines: [
          "Venta: $1500",
          "Venta: $2100",
          "Venta: $1200",
          "Caja cerrada: $4800"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `ventas`." },
      { requireLoops: ["for"], message: "Mantén el bucle `for`." },
      { requireOps: ["Add"], message: "Mantén la acumulación en `total`." },
      {
        forbidHardcoded: ["Caja cerrada: $4800", "4800"],
        message: "No escribas 4800 a mano; calcúlalo sumando `ventas`."
      }
    ]
  },

  "ej-4-3": {
    id: "ej-4-3",
    title: "Ejercicio 4-3: Numerar boletas del 1 al 10 con range()",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); practica range(1, 11) y el límite superior excluido verificado por AST.",
    description:
      "Usa un bucle <code>for</code> con <code>range()</code> para imprimir los números de boleta del <code>1</code> al <code>10</code> inclusive, uno por línea.",
    filename: "ejercicio_4_3.py",
    starterCode: `# Imprime los números del 1 al 10 inclusive usando for y range()
`,
    solution: `for numero in range(1, 11):
    print(numero)`,
    hints: [
      "Recuerda que el segundo argumento de `range(inicio, fin)` no se incluye.",
      "Para llegar hasta el `10`, debes pasar `11` como límite superior: `range(1, 11)`.",
      "Escribe:\n```python\nfor numero in range(1, 11):\n    print(numero)\n```"
    ],
    tests: [
      {
        label: "Imprime los enteros del 1 al 10 inclusive",
        inputs: [],
        expectedNumericLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Debes usar un bucle `for`." },
      { requireCalls: ["range", "print"], message: "Debes usar `range()` y `print()`." },
      { forbidHardcoded: ["10"], message: "No imprimas los números a mano; usa `range(1, 11)`." }
    ]
  },

  "ej-4-4": {
    id: "ej-4-4",
    title: "Ejercicio 4-4: Lista de días de abril con list(range())",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); evalúa materialización de range() con list() y estadísticas rápidas sin hardcode.",
    description:
      "Crea <code>dias = list(range(1, 31))</code> e imprime en tres líneas: <code>Primer día: 1</code>, <code>Último día: 30</code> y <code>Total días: 30</code> usando índices y <code>len(dias)</code>.",
    filename: "ejercicio_4_4.py",
    starterCode: `# Crea dias = list(range(1, 31)) e imprime primero, último y total con f-strings
`,
    solution: `dias = list(range(1, 31))
print(f"Primer día: {dias[0]}")
print(f"Último día: {dias[-1]}")
print(f"Total días: {len(dias)}")`,
    hints: [
      "Para incluir del 1 al 30, usa `list(range(1, 31))`.",
      "Lee el primero con `dias[0]`, el último con `dias[-1]` y el total con `len(dias)`.",
      "Código esperado:\n```python\ndias = list(range(1, 31))\nprint(f\"Primer día: {dias[0]}\")\nprint(f\"Último día: {dias[-1]}\")\nprint(f\"Total días: {len(dias)}\")\n```"
    ],
    tests: [
      {
        label: "Muestra primer día, último día y total",
        inputs: [],
        expectedLines: ["Primer día: 1", "Último día: 30", "Total días: 30"]
      }
    ],
    astChecks: [
      { requireVars: ["dias"], message: "Guarda la lista en `dias`." },
      { requireCalls: ["list", "range", "len", "print"], message: "Usa `list()`, `range()`, `len()` y `print()`." },
      { requireFString: true, message: "Usa f-strings para formatear las salidas." },
      {
        forbidHardcoded: ["Primer día: 1", "Último día: 30", "Total días: 30", "30"],
        message: "No escribas 1 ni 30 a mano en print(); léelos desde `dias`."
      }
    ]
  },

  "ej-4-5": {
    id: "ej-4-5",
    title: "Ejercicio 4-5: Resumen estadístico de 1 a 1000",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); verifica min(), max() y sum() sobre list(range(1, 1001)) impidiendo el 500500 precalculado.",
    description:
      "Crea <code>numeros = list(range(1, 1001))</code> e imprime en tres líneas su mínimo con <code>min()</code>, su máximo con <code>max()</code> y su suma total con <code>sum()</code>.",
    filename: "ejercicio_4_5.py",
    starterCode: `# Crea numeros = list(range(1, 1001)) e imprime min, max y sum
`,
    solution: `numeros = list(range(1, 1001))
print(min(numeros))
print(max(numeros))
print(sum(numeros))`,
    hints: [
      "Crea la lista con `numeros = list(range(1, 1001))` para incluir el `1000`.",
      "Llama por separado a `print(min(numeros))`, `print(max(numeros))` y `print(sum(numeros))`.",
      "Solución:\n```python\nnumeros = list(range(1, 1001))\nprint(min(numeros))\nprint(max(numeros))\nprint(sum(numeros))\n```"
    ],
    tests: [
      {
        label: "Imprime 1, 1000 y 500500",
        inputs: [],
        expectedNumericLines: [1, 1000, 500500]
      }
    ],
    astChecks: [
      { requireCalls: ["list", "range", "min", "max", "sum", "print"], message: "Debes usar `list()`, `range()`, `min()`, `max()`, `sum()` y `print()`." },
      { forbidHardcoded: ["500500", "1000"], message: "No escribas 500500 ni 1000 a mano; calcúlalos con `sum()` y `max()`." }
    ]
  },

  "ej-4-6": {
    id: "ej-4-6",
    title: "Ejercicio 4-6: Casillas impares de la feria con paso 2",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); evalúa el tercer parámetro (paso) de range(1, 20, 2) mediante AST.",
    description:
      "Los puestos impares de un pasillo de feria van del <code>1</code> al <code>19</code>. Usa <code>range(1, 20, 2)</code> dentro de un bucle <code>for</code> para imprimir todos los impares del <code>1</code> al <code>19</code>, uno por línea.",
    filename: "ejercicio_4_6.py",
    starterCode: `# Imprime los números impares del 1 al 19 usando range() con paso 2
`,
    solution: `for puesto in range(1, 20, 2):
    print(puesto)`,
    hints: [
      "El tercer argumento de `range(inicio, fin, paso)` indica cuánto avanza en cada vuelta.",
      "Parte en `1`, termina antes de `20` y avanza de `2` en `2`: `range(1, 20, 2)`.",
      "Escribe:\n```python\nfor puesto in range(1, 20, 2):\n    print(puesto)\n```"
    ],
    tests: [
      {
        label: "Imprime los impares del 1 al 19",
        inputs: [],
        expectedNumericLines: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
      }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Debes usar un bucle `for`." },
      { requireCalls: ["range", "print"], message: "Debes usar `range(1, 20, 2)` y `print()`." },
      { forbidHardcoded: ["19", "17"], message: "No imprimas los impares a mano; genéralos con `range()`." }
    ]
  },

  "ej-4-7": {
    id: "ej-4-7",
    title: "Ejercicio 4-7: Horarios de buses cada 3 minutos (múltiplos de 3)",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); evalúa range() con paso 3 para múltiplos de 3 del 3 al 30.",
    description:
      "Un bus de acercamiento sale cada 3 minutos entre el minuto <code>3</code> y el minuto <code>30</code> inclusive. Usa <code>range(3, 31, 3)</code> y un bucle <code>for</code> para imprimir cada minuto de salida.",
    filename: "ejercicio_4_7.py",
    starterCode: `# Imprime los múltiplos de 3 del 3 al 30 inclusive usando range() y for
`,
    solution: `for minuto in range(3, 31, 3):
    print(minuto)`,
    hints: [
      "Usa `range()` con tres argumentos: inicio `3`, límite superior `31` y paso `3`.",
      "Recorre ese rango con `for minuto in range(3, 31, 3):` e imprime `minuto`.",
      "Escribe:\n```python\nfor minuto in range(3, 31, 3):\n    print(minuto)\n```"
    ],
    tests: [
      {
        label: "Imprime los múltiplos de 3 del 3 al 30",
        inputs: [],
        expectedNumericLines: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30]
      }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Debes usar un bucle `for`." },
      { requireCalls: ["range", "print"], message: "Debes usar `range()` y `print()`." },
      { forbidHardcoded: ["30", "27"], message: "No escribas los múltiplos a mano; usa `range(3, 31, 3)`." }
    ]
  },

  "ej-4-8": {
    id: "ej-4-8",
    title: "Ejercicio 4-8: Cubos del 1 al 10 con bucle y append()",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input(); practica construcción de lista con for, ** 3 y append() con validación AST.",
    description:
      "Construye la lista <code>cubos = []</code> con los cubos (<code>n ** 3</code>) de los enteros del <code>1</code> al <code>10</code> usando <code>for</code>, <code>range(1, 11)</code> y <code>append()</code>, y luego imprime cada cubo en su propia línea.",
    filename: "ejercicio_4_8.py",
    starterCode: `cubos = []
# Usa for, range(1, 11), ** 3 y append(), luego imprime cada cubo
`,
    solution: `cubos = []
for n in range(1, 11):
    cubos.append(n ** 3)

for cubo in cubos:
    print(cubo)`,
    hints: [
      "Primero llena `cubos` con `for n in range(1, 11): cubos.append(n ** 3)`.",
      "Luego recorre `cubos` con otro `for cubo in cubos:` e imprime cada valor.",
      "Estructura:\n```python\nfor n in range(1, 11):\n    cubos.append(n ** 3)\n\nfor cubo in cubos:\n    print(cubo)\n```"
    ],
    tests: [
      {
        label: "Imprime los cubos del 1 al 10",
        inputs: [],
        expectedNumericLines: [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Inicia la lista `cubos = []`." },
      { requireLoops: ["for"], message: "Debes usar un bucle `for`." },
      { requireOps: ["Pow"], message: "Debes usar el operador de potencia `**`." },
      { requireCalls: ["range", "append", "print"], message: "Debes usar `range()`, `append()` y `print()`." },
      { forbidHardcoded: ["1000", "729"], message: "No escribas los cubos precalculados; calcúlalos con `n ** 3`." }
    ]
  },

  "ej-4-9": {
    id: "ej-4-9",
    title: "Ejercicio 4-9: Temperaturas de Valparaíso en Fahrenheit y promedio",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M3-L3 no usa input() ni comprensiones (M11-L2); construye una lista transformada con for + append() y calcula su promedio.",
    description:
      "Con <code>celsius = [15, 20, 25, 10]</code>, construye una lista vacía <code>fahrenheit = []</code> convirtiendo cada valor con <code>c * 9 / 5 + 32</code> mediante <code>for</code> y <code>append()</code>. Imprime <code>fahrenheit</code> y luego <code>Promedio: 63.5 °F</code> usando <code>sum()</code> y <code>len()</code>.",
    filename: "ejercicio_4_9.py",
    starterCode: `celsius = [15, 20, 25, 10]
fahrenheit = []
# Convierte cada temperatura con c * 9 / 5 + 32 y append()
# Imprime fahrenheit y luego "Promedio: 63.5 °F" usando sum() y len()
`,
    solution: `celsius = [15, 20, 25, 10]
fahrenheit = []
for c in celsius:
    fahrenheit.append(c * 9 / 5 + 32)

promedio = sum(fahrenheit) / len(fahrenheit)
print(fahrenheit)
print(f"Promedio: {promedio} °F")`,
    hints: [
      "Recorre `celsius` con `for c in celsius:` y agrega `c * 9 / 5 + 32` a `fahrenheit` con `.append()`.",
      "Fuera del bucle calcula `promedio = sum(fahrenheit) / len(fahrenheit)` e imprime ambas líneas.",
      "Código:\n```python\nfor c in celsius:\n    fahrenheit.append(c * 9 / 5 + 32)\n\npromedio = sum(fahrenheit) / len(fahrenheit)\nprint(fahrenheit)\nprint(f\"Promedio: {promedio} °F\")\n```"
    ],
    tests: [
      {
        label: "Imprime la lista convertida y el promedio exacto",
        inputs: [],
        expectedLines: ["[59.0, 68.0, 77.0, 50.0]", "Promedio: 63.5 °F"]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén `celsius` y `fahrenheit = []`." },
      { requireLoops: ["for"], message: "Usa un bucle `for` para convertir las temperaturas." },
      { requireCalls: ["append", "sum", "len", "print"], message: "Usa `append()`, `sum()`, `len()` y `print()`." },
      { requireOps: ["Mult", "Div", "Add"], message: "Aplica la fórmula `c * 9 / 5 + 32`." },
      {
        forbidHardcoded: ["[59.0, 68.0, 77.0, 50.0]", "Promedio: 63.5 °F", "63.5"],
        message: "No escribas las temperaturas ni 63.5 a mano; calcúlalos con el bucle y `sum()/len()`."
      }
    ]
  },

  "ej-4-10": {
    id: "ej-4-10",
    title: "Ejercicio 4-10: Segmentos de una semana de ventas (slices)",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "M3-L4 no usa input(); evalúa slicing de inicio, medio y final con salida exacta y reglas AST.",
    description:
      "Con <code>dias = [\"lunes\", \"martes\", \"miércoles\", \"jueves\", \"viernes\", \"sábado\", \"domingo\"]</code>, imprime tres líneas usando slices:<br>1) <code>Inicio: ['lunes', 'martes', 'miércoles']</code> (<code>[:3]</code>)<br>2) <code>Medio: ['miércoles', 'jueves', 'viernes']</code> (<code>[2:5]</code>)<br>3) <code>Cierre: ['viernes', 'sábado', 'domingo']</code> (<code>[-3:]</code>)",
    filename: "ejercicio_4_10.py",
    starterCode: `dias = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
# Imprime los tres segmentos usando [:3], [2:5] y [-3:]
`,
    solution: `dias = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
print("Inicio:", dias[:3])
print("Medio:", dias[2:5])
print("Cierre:", dias[-3:])`,
    hints: [
      "Usa `dias[:3]` para los tres primeros días y `dias[-3:]` para los tres últimos.",
      "Para el tramo central recuerda que el límite superior queda excluido: `dias[2:5]` toma los índices 2, 3 y 4.",
      "Completa con:\n```python\nprint(\"Inicio:\", dias[:3])\nprint(\"Medio:\", dias[2:5])\nprint(\"Cierre:\", dias[-3:])\n```"
    ],
    tests: [
      {
        label: "Muestra los 3 segmentos exactos de la semana",
        inputs: [],
        expectedLines: [
          "Inicio: ['lunes', 'martes', 'miércoles']",
          "Medio: ['miércoles', 'jueves', 'viernes']",
          "Cierre: ['viernes', 'sábado', 'domingo']"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `dias`." },
      { requireSlices: true, message: "Debes usar segmentación (`dias[...]`)." },
      { requireCalls: ["print"], message: "Usa `print()` para mostrar cada segmento." },
      {
        forbidHardcoded: [
          "['lunes', 'martes', 'miércoles']",
          "['miércoles', 'jueves', 'viernes']",
          "['viernes', 'sábado', 'domingo']"
        ],
        message: "No escribas las sublistas a mano; recórtalas con slices."
      }
    ]
  },

  "ej-4-11": {
    id: "ej-4-11",
    title: "Ejercicio 4-11: Copia independiente de lista de feria con [:]",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L4 no usa input(); evalúa copia independiente con [:] frente a alias, append() y bucles for.",
    description:
      "Partiendo de <code>mi_canasta = [\"palta\", \"tomate\", \"pan\"]</code>, crea una copia independiente <code>canasta_vecino = mi_canasta[:]</code>. Agrega <code>\"queso\"</code> a <code>mi_canasta</code> y <code>\"huevo\"</code> a <code>canasta_vecino</code>. Imprime <code>Mía:</code> seguido de sus elementos con <code>for</code>, y luego <code>Vecino:</code> seguido de los suyos con <code>for</code>.",
    filename: "ejercicio_4_11.py",
    starterCode: `mi_canasta = ["palta", "tomate", "pan"]
# Copia con [:], agrega "queso" a mi_canasta y "huevo" a canasta_vecino
# Imprime "Mía:" + elementos con for, y "Vecino:" + elementos con for
`,
    solution: `mi_canasta = ["palta", "tomate", "pan"]
canasta_vecino = mi_canasta[:]

mi_canasta.append("queso")
canasta_vecino.append("huevo")

print("Mía:")
for item in mi_canasta:
    print(f"- {item}")

print("Vecino:")
for item in canasta_vecino:
    print(f"- {item}")`,
    hints: [
      "Copia la lista con `canasta_vecino = mi_canasta[:]` antes de llamar a `.append()`.",
      "Recorre cada lista con un bucle `for` imprimiendo `f\"- {item}\"` debajo de `Mía:` y `Vecino:`.",
      "Estructura:\n```python\ncanasta_vecino = mi_canasta[:]\nmi_canasta.append(\"queso\")\ncanasta_vecino.append(\"huevo\")\nprint(\"Mía:\")\nfor item in mi_canasta:\n    print(f\"- {item}\")\nprint(\"Vecino:\")\nfor item in canasta_vecino:\n    print(f\"- {item}\")\n```"
    ],
    tests: [
      {
        label: "Ambas canastas son independientes y se imprimen con for",
        inputs: [],
        expectedLines: [
          "Mía:",
          "- palta",
          "- tomate",
          "- pan",
          "- queso",
          "Vecino:",
          "- palta",
          "- tomate",
          "- pan",
          "- huevo"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén `mi_canasta`." },
      { requireSlices: true, message: "Debes clonar la lista usando `[:]`." },
      { requireCalls: ["append", "print"], message: "Usa `append()` y `print()`." },
      { requireLoops: ["for"], message: "Recorre las listas con bucles `for`." },
      {
        forbidHardcoded: ["- queso", "- huevo"],
        message: "No imprimas los ítems escritos a mano; recórrelos con `for`."
      }
    ]
  },

  "ej-4-12": {
    id: "ej-4-12",
    title: "Ejercicio 4-12: Top 3 y lista invertida de puntajes sin mutar",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M3-L4 no usa input(); combina sorted(..., reverse=True), slicing [:3] y [::-1] verificados por AST.",
    description:
      "Con <code>puntajes = [72, 95, 81, 88, 64]</code>, imprime exactamente tres líneas sin mutar <code>puntajes</code>:<br>1) <code>Podio: [95, 88, 81]</code> usando <code>sorted(puntajes, reverse=True)[:3]</code>.<br>2) <code>Invertida: [64, 88, 81, 95, 72]</code> usando <code>puntajes[::-1]</code>.<br>3) <code>Original: [72, 95, 81, 88, 64]</code>.",
    filename: "ejercicio_4_12.py",
    starterCode: `puntajes = [72, 95, 81, 88, 64]
# Imprime Podio (top 3), Invertida ([::-1]) y Original intacta
`,
    solution: `puntajes = [72, 95, 81, 88, 64]
print("Podio:", sorted(puntajes, reverse=True)[:3])
print("Invertida:", puntajes[::-1])
print("Original:", puntajes)`,
    hints: [
      "Usa `sorted(puntajes, reverse=True)[:3]` para obtener los tres mayores sin alterar `puntajes`.",
      "Para invertir sin mutar, usa el slice con paso negativo `puntajes[::-1]`.",
      "Completa con:\n```python\nprint(\"Podio:\", sorted(puntajes, reverse=True)[:3])\nprint(\"Invertida:\", puntajes[::-1])\nprint(\"Original:\", puntajes)\n```"
    ],
    tests: [
      {
        label: "Muestra podio, invertida y original intacta",
        inputs: [],
        expectedLines: [
          "Podio: [95, 88, 81]",
          "Invertida: [64, 88, 81, 95, 72]",
          "Original: [72, 95, 81, 88, 64]"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `puntajes`." },
      { requireCalls: ["sorted", "print"], message: "Usa `sorted()` y `print()`." },
      { requireKeywordCall: true, message: "Pasa `reverse=True` a `sorted()`." },
      { requireSlices: true, message: "Usa slicing (`[:3]` y `[::-1]`)." },
      {
        forbidHardcoded: ["[95, 88, 81]", "[64, 88, 81, 95, 72]"],
        message: "No escribas el podio ni la lista invertida a mano."
      }
    ]
  },

  "ej-4-13": {
    id: "ej-4-13",
    title: "Ejercicio 4-13: Menú fijo de colación en tupla y reasignación",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L5 no usa input(); evalúa definición de tupla, recorrido con for y reasignación completa de variable.",
    description:
      "Define la tupla <code>menu = (\"cazuela\", \"humita\", \"charquicán\")</code>, imprime <code>Menú lunes:</code> y recórrela con <code>for</code>. Luego reasigna <code>menu</code> a <code>(\"cazuela\", \"pastel de choclo\", \"porotos\")</code>, imprime <code>Menú martes:</code> y vuelve a recorrerla con <code>for</code>.",
    filename: "ejercicio_4_13.py",
    starterCode: `menu = ("cazuela", "humita", "charquicán")
# Imprime "Menú lunes:" y recorre menu con for
# Reasigna menu a ("cazuela", "pastel de choclo", "porotos"), imprime "Menú martes:" y recorre con for
`,
    solution: `menu = ("cazuela", "humita", "charquicán")
print("Menú lunes:")
for plato in menu:
    print(f"- {plato}")

menu = ("cazuela", "pastel de choclo", "porotos")
print("Menú martes:")
for plato in menu:
    print(f"- {plato}")`,
    hints: [
      "Como una tupla es inmutable, no puedes hacer `menu[1] = ...`; debes reasignar `menu = (...)` completo.",
      "Recorre `menu` dos veces con `for plato in menu: print(f\"- {plato}\")`.",
      "Segunda parte:\n```python\nmenu = (\"cazuela\", \"pastel de choclo\", \"porotos\")\nprint(\"Menú martes:\")\nfor plato in menu:\n    print(f\"- {plato}\")\n```"
    ],
    tests: [
      {
        label: "Imprime ambos menús recorriendo las dos tuplas",
        inputs: [],
        expectedLines: [
          "Menú lunes:",
          "- cazuela",
          "- humita",
          "- charquicán",
          "Menú martes:",
          "- cazuela",
          "- pastel de choclo",
          "- porotos"
        ]
      }
    ],
    astChecks: [
      { requireTuples: true, message: "Debes definir tuplas con paréntesis `(...)`." },
      { requireReassignVars: ["menu"], message: "Debes reasignar la variable `menu` a una nueva tupla." },
      { requireLoops: ["for"], message: "Recorre las tuplas con `for`." },
      { requireCalls: ["print"], message: "Usa `print()` para mostrar los platos." },
      { forbidHardcoded: ["- cazuela", "- humita", "- porotos"], message: "No escribas los platos a mano; recórrelos con `for`." }
    ]
  },

  "ej-m3-5-2": {
    id: "ej-m3-5-2",
    title: "Ejercicio M3-5-2: Desempaquetar boleta de tuplas y tupla de 1 elemento",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M3-L5 no usa input(); evalúa desempaquetado de tuplas en for y tupla unitaria `(valor,)` verificada por AST.",
    description:
      "Con <code>boleta = [(\"pan\", 1200), (\"queso\", 2500), (\"palta\", 3300)]</code>, recorre cada par con <code>for producto, precio in boleta:</code> acumulando <code>total</code> e imprimiendo <code>Pan: $1200</code> (con <code>.title()</code>). Al final crea la tupla de un elemento <code>resumen = (total,)</code> e imprime <code>Resumen: (7000,)</code>.",
    filename: "ejercicio_m3_5_2.py",
    starterCode: `boleta = [("pan", 1200), ("queso", 2500), ("palta", 3300)]
total = 0
# Desempaqueta producto, precio en un bucle for, acumula total y crea resumen = (total,)
`,
    solution: `boleta = [("pan", 1200), ("queso", 2500), ("palta", 3300)]
total = 0
for producto, precio in boleta:
    total += precio
    print(f"{producto.title()}: \${precio}")

resumen = (total,)
print(f"Resumen: {resumen}")`,
    hints: [
      "Usa `for producto, precio in boleta:` para desempaquetar cada tupla automáticamente.",
      "No olvides la coma final en `resumen = (total,)` para que sea una tupla de un solo elemento.",
      "Cierre:\n```python\nresumen = (total,)\nprint(f\"Resumen: {resumen}\")\n```"
    ],
    tests: [
      {
        label: "Imprime el detalle con .title() y la tupla unitaria (7000,)",
        inputs: [],
        expectedLines: [
          "Pan: $1200",
          "Queso: $2500",
          "Palta: $3300",
          "Resumen: (7000,)"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista de tuplas `boleta`." },
      { requireTuples: true, message: "Usa tuplas (incluida la tupla unitaria `(total,)`)." },
      { requireLoops: ["for"], message: "Usa un bucle `for` con desempaquetado." },
      { requireCalls: ["title", "print"], message: "Usa `.title()` y `print()`." },
      {
        forbidHardcoded: ["Pan: $1200", "Resumen: (7000,)", "7000"],
        message: "No escribas el detalle ni 7000 a mano; calcúlalos recorriendo `boleta`."
      }
    ]
  },

  "ej-4-14": {
    id: "ej-4-14",
    title: "Ejercicio 4-14: Refactorizar reporte de notas según PEP 8",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "M3-L6 no usa input(); el starter está incompleto y con mal estilo, obligando a renombrar a snake_case y completar el cálculo.",
    description:
      "Refactoriza el código desordenado aplicando <strong>PEP 8</strong>: renombra <code>N</code> a <code>notas</code>, usa 4 espacios, calcula <code>total = sum(notas)</code> y <code>promedio = total / len(notas)</code>, e imprime exactamente dos líneas: <code>Total: 24.0</code> y <code>Promedio: 6.0</code>.",
    filename: "ejercicio_4_14.py",
    starterCode: `N=[5.5,6.5,6.0,6.0]
# Renombra N a notas, calcula total y promedio siguiendo PEP 8 e imprime ambas líneas
`,
    solution: `notas = [5.5, 6.5, 6.0, 6.0]

total = sum(notas)
promedio = total / len(notas)

print(f"Total: {total:.1f}")
print(f"Promedio: {promedio:.1f}")`,
    hints: [
      "Renombra la lista a `notas = [5.5, 6.5, 6.0, 6.0]` con espacios después de las comas y alrededor del `=`.",
      "Calcula `total = sum(notas)` y `promedio = total / len(notas)` y muéstralos con `:.1f` en f-strings.",
      "Solución PEP 8:\n```python\nnotas = [5.5, 6.5, 6.0, 6.0]\n\ntotal = sum(notas)\npromedio = total / len(notas)\n\nprint(f\"Total: {total:.1f}\")\nprint(f\"Promedio: {promedio:.1f}\")\n```"
    ],
    tests: [
      {
        label: "Imprime Total: 24.0 y Promedio: 6.0",
        inputs: [],
        expectedLines: ["Total: 24.0", "Promedio: 6.0"]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Define la lista `notas`." },
      { requireVars: ["notas", "total", "promedio"], message: "Usa nombres descriptivos en snake_case: `notas`, `total` y `promedio`." },
      { requireCalls: ["sum", "len", "print"], message: "Calcula con `sum()` y `len()`, no a mano." },
      { requireFString: true, message: "Formatea la salida con f-strings." },
      { forbidHardcoded: ["Total: 24.0", "Promedio: 6.0", "24.0", "6.0"], message: "No escribas 24.0 ni 6.0 a mano; calcúlalos." }
    ]
  },

  "ej-4-15": {
    id: "ej-4-15",
    title: "Ejercicio 4-15: Limpiar script de destinos bajo PEP 8",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "M3-L6 no usa input(); exige refactorizar un script con estilo deficiente (2 espacios, nombres en mayúscula) a PEP 8 completo.",
    description:
      "El código inicial tiene mal estilo y además le falta imprimir el resumen final. Refactorízalo a <strong>PEP 8</strong>: usa <code>destinos</code> y <code>destino</code> (<code>snake_case</code>), 4 espacios de indentación, recorre la lista imprimiendo <code>Destino: Valparaíso</code> (con <code>.title()</code>) y al final imprime <code>Total destinos: 3</code> usando <code>len(destinos)</code>.",
    filename: "ejercicio_4_15.py",
    starterCode: `D=["valparaíso","viña del mar","quilpué"]
# Refactoriza a destinos / destino (snake_case, 4 espacios) e imprime cada destino y el total con len()
`,
    solution: `destinos = ["valparaíso", "viña del mar", "quilpué"]

for destino in destinos:
    print(f"Destino: {destino.title()}")

print(f"Total destinos: {len(destinos)}")`,
    hints: [
      "Renombra `D` a `destinos` con espacios tras las comas y usa `for destino in destinos:` con 4 espacios.",
      "Dentro del bucle imprime `f\"Destino: {destino.title()}\"` y fuera del bucle imprime `f\"Total destinos: {len(destinos)}\"`.",
      "Código PEP 8:\n```python\ndestinos = [\"valparaíso\", \"viña del mar\", \"quilpué\"]\n\nfor destino in destinos:\n    print(f\"Destino: {destino.title()}\")\n\nprint(f\"Total destinos: {len(destinos)}\")\n```"
    ],
    tests: [
      {
        label: "Imprime los tres destinos formateados y el total final",
        inputs: [],
        expectedLines: [
          "Destino: Valparaíso",
          "Destino: Viña Del Mar",
          "Destino: Quilpué",
          "Total destinos: 3"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Define la lista `destinos`." },
      { requireVars: ["destinos"], message: "Usa la variable descriptiva `destinos` en snake_case." },
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireCalls: ["title", "len", "print"], message: "Usa `.title()`, `len()` y `print()`." },
      { requireFString: true, message: "Usa f-strings para construir las líneas." },
      {
        forbidHardcoded: ["Destino: Valparaíso", "Total destinos: 3", "3"],
        message: "No escribas los destinos ni el 3 a mano; usa el bucle y `len(destinos)`."
      }
    ]
  },

  "ej-m3-p1-1": {
    id: "ej-m3-p1-1",
    title: "Proyecto 1 · Etapa 1 (Guiada): Detalle numerado y total de gastos",
    level: 1,
    noVariableInput: true,
    noVariableInputReason: "Proyecto Integrador 1 integra exclusivamente M0–M3 sin input() (M6-L1); los astChecks validan tuplas, bucle for, acumulador y f-strings.",
    description:
      "Completa la <strong>Etapa 1</strong> de la mini-libreta: recorre <code>gastos</code> con <code>for concepto, monto in gastos:</code>, incrementa <code>numero += 1</code> y <code>total += monto</code>, imprime cada línea con formato <code>[1] Feria: $4200</code> (usando <code>.title()</code>) y, fuera del bucle, imprime <code>Total gastado: $10900</code>.",
    filename: "proyecto1_etapa1.py",
    starterCode: `gastos = [
    ("feria", 4200),
    ("micro", 1600),
    ("panaderia", 2100),
    ("almacen", 3000),
]
numero = 0
total = 0

# Completa el bucle for con desempaquetado (concepto, monto) y el print final fuera del bucle
`,
    solution: `gastos = [
    ("feria", 4200),
    ("micro", 1600),
    ("panaderia", 2100),
    ("almacen", 3000),
]
numero = 0
total = 0

for concepto, monto in gastos:
    numero += 1
    total += monto
    print(f"[{numero}] {concepto.title()}: \${monto}")

print(f"Total gastado: \${total}")`,
    hints: [
      "Ya tienes `gastos`, `numero = 0` y `total = 0` listos; solo falta el bucle `for concepto, monto in gastos:`.",
      "Dentro del bucle suma `numero += 1`, `total += monto` e imprime `f\"[{numero}] {concepto.title()}: ${monto}\"`. El total final va sin sangría.",
      "Bloque completo:\n```python\nfor concepto, monto in gastos:\n    numero += 1\n    total += monto\n    print(f\"[{numero}] {concepto.title()}: ${monto}\")\n\nprint(f\"Total gastado: ${total}\")\n```"
    ],
    tests: [
      {
        label: "Imprime los 4 gastos numerados y el total final $10900",
        inputs: [],
        expectedLines: [
          "[1] Feria: $4200",
          "[2] Micro: $1600",
          "[3] Panaderia: $2100",
          "[4] Almacen: $3000",
          "Total gastado: $10900"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén la lista `gastos`." },
      { requireTuples: true, message: "Mantén los registros como tuplas `(concepto, monto)`." },
      { requireLoops: ["for"], message: "Usa un bucle `for` para recorrer `gastos`." },
      { requireOps: ["Add"], message: "Acumula `numero` y `total` con suma." },
      { requireCalls: ["title", "print"], message: "Usa `.title()` y `print()`." },
      {
        forbidHardcoded: ["[1] Feria: $4200", "Total gastado: $10900", "10900"],
        message: "No escribas el reporte ni 10900 a mano; calcúlalos con el bucle."
      }
    ]
  },

  "ej-m3-p1-2": {
    id: "ej-m3-p1-2",
    title: "Proyecto 1 · Etapa 2 (Aplicada): Estadísticas y Top 3 de gastos",
    level: 2,
    noVariableInput: true,
    noVariableInputReason: "Proyecto Integrador 1 no usa input(); evalúa extracción con append(), sum/min/max/len y sorted(..., reverse=True)[:3].",
    description:
      "Con los 6 gastos de la semana en <code>gastos</code>, crea <code>montos = []</code> y llénala con un bucle <code>for</code> + <code>append()</code>. Luego imprime exactamente cuatro líneas:<br>1) <code>Total: $18000 | Promedio: $3000.0</code><br>2) <code>Mínimo: $1200 | Máximo: $5400</code><br>3) <code>Top 3: [5400, 4200, 3600]</code> (usando <code>sorted(..., reverse=True)[:3]</code>)<br>4) <code>Orden original intacto: [4200, 1200, 3600, 1800, 5400, 1800]</code>",
    filename: "proyecto1_etapa2.py",
    starterCode: `gastos = [
    ("feria", 4200),
    ("micro", 1200),
    ("almacen", 3600),
    ("panaderia", 1800),
    ("supermercado", 5400),
    ("cafe", 1800),
]
montos = []
# 1. Llena montos con for + append()
# 2. Calcula total, promedio, min, max y top_tres = sorted(montos, reverse=True)[:3]
# 3. Imprime las 4 líneas exactas
`,
    solution: `gastos = [
    ("feria", 4200),
    ("micro", 1200),
    ("almacen", 3600),
    ("panaderia", 1800),
    ("supermercado", 5400),
    ("cafe", 1800),
]
montos = []
for concepto, monto in gastos:
    montos.append(monto)

total = sum(montos)
promedio = total / len(montos)
top_tres = sorted(montos, reverse=True)[:3]

print(f"Total: \${total} | Promedio: \${promedio:.1f}")
print(f"Mínimo: \${min(montos)} | Máximo: \${max(montos)}")
print(f"Top 3: {top_tres}")
print(f"Orden original intacto: {montos}")`,
    hints: [
      "Primero extrae cada `monto` hacia `montos` con `for concepto, monto in gastos: montos.append(monto)`.",
      "Usa `sorted(montos, reverse=True)[:3]` para no alterar `montos`, y calcula extremos con `min(montos)` y `max(montos)`.",
      "Líneas de salida:\n```python\nprint(f\"Total: \${total} | Promedio: ${promedio:.1f}\")\nprint(f\"Mínimo: ${min(montos)} | Máximo: ${max(montos)}\")\nprint(f\"Top 3: {top_tres}\")\nprint(f\"Orden original intacto: {montos}\")\n```"
    ],
    tests: [
      {
        label: "Imprime estadísticas, top 3 y confirma orden original intacto",
        inputs: [],
        expectedLines: [
          "Total: $18000 | Promedio: $3000.0",
          "Mínimo: $1200 | Máximo: $5400",
          "Top 3: [5400, 4200, 3600]",
          "Orden original intacto: [4200, 1200, 3600, 1800, 5400, 1800]"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén `gastos` y `montos = []`." },
      { requireTuples: true, message: "Mantén las tuplas en `gastos`." },
      { requireLoops: ["for"], message: "Usa un bucle `for` para extraer `montos`." },
      { requireCalls: ["append", "sum", "len", "min", "max", "sorted", "print"], message: "Usa `append`, `sum`, `len`, `min`, `max`, `sorted` y `print`." },
      { requireKeywordCall: true, message: "Pasa `reverse=True` a `sorted()`." },
      { requireSlices: true, message: "Usa slicing `[:3]` para obtener el Top 3." },
      {
        forbidHardcoded: ["[5400, 4200, 3600]", "Total: $18000 | Promedio: $3000.0", "18000", "5400"],
        message: "No escribas el Top 3 ni los totales a mano; calcúlalos desde `montos`."
      }
    ]
  },

  "ej-m3-p1-3": {
    id: "ej-m3-p1-3",
    title: "Proyecto 1 · Etapa 3 (Reto): Copia segura, mitades de semana y meta fija",
    level: 3,
    noVariableInput: true,
    noVariableInputReason: "Proyecto Integrador 1 no usa input() ni if; integra copia [:], append(), slices de mitades, tupla desempaquetada y PEP 8.",
    description:
      "Partiendo de <code>montos_base = [3000, 1500, 2500, 4000, 2000]</code> y la tupla inmutable <code>presupuesto = (15000, 10000)</code> (<code>meta_semanal, meta_mitad</code>):<br>1) Crea una copia independiente <code>montos_semana = montos_base[:]</code> y agrega <code>3500</code> con <code>append()</code>.<br>2) Calcula <code>primera_mitad = sum(montos_semana[:3])</code>, <code>segunda_mitad = sum(montos_semana[3:])</code> y <code>total_semana = sum(montos_semana)</code>.<br>3) Desempaqueta <code>meta_semanal, meta_mitad = presupuesto</code> y calcula <code>diferencia = meta_semanal - total_semana</code>.<br>4) Imprime exactamente 4 líneas:<br><code>Base intacta: 5 registros</code><br><code>Primera mitad: $7000 | Segunda mitad: $9500</code><br><code>Total semana: $16500 | Meta semanal: $15000</code><br><code>Saldo frente a meta: $-1500</code>",
    filename: "proyecto1_etapa3.py",
    starterCode: `montos_base = [3000, 1500, 2500, 4000, 2000]
presupuesto = (15000, 10000)

# Completa la copia [:], append(3500), slices de mitades, desempaquetado y las 4 líneas de cierre
`,
    solution: `montos_base = [3000, 1500, 2500, 4000, 2000]
presupuesto = (15000, 10000)

montos_semana = montos_base[:]
montos_semana.append(3500)

primera_mitad = sum(montos_semana[:3])
segunda_mitad = sum(montos_semana[3:])
total_semana = sum(montos_semana)
meta_semanal, meta_mitad = presupuesto
diferencia = meta_semanal - total_semana

print(f"Base intacta: {len(montos_base)} registros")
print(f"Primera mitad: \${primera_mitad} | Segunda mitad: \${segunda_mitad}")
print(f"Total semana: \${total_semana} | Meta semanal: \${meta_semanal}")
print(f"Saldo frente a meta: \${diferencia}")`,
    hints: [
      "Clona con `montos_semana = montos_base[:]` antes de llamar a `montos_semana.append(3500)` para que `len(montos_base)` siga siendo 5.",
      "Usa `sum(montos_semana[:3])` y `sum(montos_semana[3:])` para las mitades, y desempaqueta `meta_semanal, meta_mitad = presupuesto`.",
      "Cierre:\n```python\ndiferencia = meta_semanal - total_semana\nprint(f\"Base intacta: {len(montos_base)} registros\")\nprint(f\"Primera mitad: ${primera_mitad} | Segunda mitad: ${segunda_mitad}\")\nprint(f\"Total semana: ${total_semana} | Meta semanal: ${meta_semanal}\")\nprint(f\"Saldo frente a meta: ${diferencia}\")\n```"
    ],
    tests: [
      {
        label: "Conserva base intacta, compara mitades y calcula saldo frente a meta",
        inputs: [],
        expectedLines: [
          "Base intacta: 5 registros",
          "Primera mitad: $7000 | Segunda mitad: $9500",
          "Total semana: $16500 | Meta semanal: $15000",
          "Saldo frente a meta: $-1500"
        ]
      }
    ],
    astChecks: [
      { requireLists: true, message: "Mantén `montos_base`." },
      { requireTuples: true, message: "Mantén la tupla inmutable `presupuesto`." },
      { requireSlices: true, message: "Usa slicing (`[:]`, `[:3]` y `[3:]`)." },
      { requireCalls: ["append", "sum", "len", "print"], message: "Usa `append()`, `sum()`, `len()` y `print()`." },
      { requireOps: ["Sub"], message: "Calcula `diferencia = meta_semanal - total_semana` con resta `-`." },
      { requireVars: ["montos_semana", "primera_mitad", "segunda_mitad", "total_semana", "diferencia"], message: "Usa las variables descriptivas en snake_case pedidas." },
      {
        forbidHardcoded: ["16500", "-1500", "7000", "9500", "Base intacta: 5 registros"],
        message: "No escribas los totales ni el saldo a mano; calcúlalos con `sum()`, `len()` y `-`."
      }
    ]
  },

  "ej-m4-1-1": {
    id: "ej-m4-1-1",
    title: "Ejercicio M4-1-1: Validar tarifa TNE en la micro",
    level: 1,
    description:
      "Dada la variable <code>pase</code> al inicio del script, normalízala con <code>.strip().lower()</code>. Si equivale a <code>\"tne\"</code>, imprime <code>Tarifa escolar: $250</code>; en caso contrario, imprime <code>Tarifa adulto: $700</code>. El juez probará distintos valores de <code>pase</code>.",
    filename: "ejercicio_m4_1_1.py",
    starterCode: `pase = " TNE "
# Usa if / else con pase.strip().lower() == "tne"
`,
    solution: `pase = " TNE "
if pase.strip().lower() == "tne":
    print("Tarifa escolar: $250")
else:
    print("Tarifa adulto: $700")`,
    hints: [
      "Limpia espacios y mayúsculas con `pase.strip().lower()` dentro de la condición `if`.",
      "Compara con `== \"tne\"` (dos signos igual) y cubre el otro camino con `else:`.",
      "Código:\n```python\nif pase.strip().lower() == \"tne\":\n    print(\"Tarifa escolar: $250\")\nelse:\n    print(\"Tarifa adulto: $700\")\n```"
    ],
    tests: [
      { label: "Con pase ' TNE ' aplica tarifa escolar", vars: { pase: " TNE " }, expectedLines: ["Tarifa escolar: $250"] },
      { label: "Con pase 'adulto' aplica tarifa adulto", vars: { pase: "adulto" }, expectedLines: ["Tarifa adulto: $700"] },
      { label: "Caso borde mayúsculas mixtas 'tNe'", vars: { pase: "tNe" }, expectedLines: ["Tarifa escolar: $250"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Debes usar una sentencia `if`." },
      { forbidTrivialIf: true, message: "La condición del `if` no puede ser constante (`if True:`, `if 1 == 1:`) ni tener ramas vacías." },
      { requireIfUsesVars: ["pase"], message: "La condición del `if` debe evaluar la variable `pase`." },
      { requireCalls: ["lower", "print"], message: "Normaliza con `.lower()` e imprime con `print()`." }
    ]
  },

  "ej-m4-1-2": {
    id: "ej-m4-1-2",
    title: "Ejercicio M4-1-2: Detectar puestos sin stock en la feria",
    level: 2,
    description:
      "Recorre la lista <code>stock</code> con un bucle <code>for</code>. Cada vez que una cantidad sea <code>0</code>, incrementa <code>agotados += 1</code>. Al final (fuera del bucle) imprime <code>Sin stock: &lt;agotados&gt;</code>. El juez probará distintas listas de <code>stock</code>.",
    filename: "ejercicio_m4_1_2.py",
    starterCode: `stock = [10, 0, 4, 0, 7]
agotados = 0
# Recorre stock con for, cuenta los ceros con if y muestra "Sin stock: ..." fuera del bucle
`,
    solution: `stock = [10, 0, 4, 0, 7]
agotados = 0
for cantidad in stock:
    if cantidad == 0:
        agotados += 1
print(f"Sin stock: {agotados}")`,
    hints: [
      "Usa `for cantidad in stock:` y dentro (con 8 espacios) comprueba `if cantidad == 0:`.",
      "Incrementa `agotados += 1` dentro del `if` y deja `print(f\"Sin stock: {agotados}\")` al margen izquierdo.",
      "Bloque:\n```python\nfor cantidad in stock:\n    if cantidad == 0:\n        agotados += 1\nprint(f\"Sin stock: {agotados}\")\n```"
    ],
    tests: [
      { label: "Lista con 2 agotados", vars: { stock: [10, 0, 4, 0, 7] }, expectedLines: ["Sin stock: 2"] },
      { label: "Lista sin agotados (borde 0)", vars: { stock: [3, 5, 1] }, expectedLines: ["Sin stock: 0"] },
      { label: "Todos agotados [0, 0, 0]", vars: { stock: [0, 0, 0] }, expectedLines: ["Sin stock: 3"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for` para recorrer `stock`." },
      { requireIf: true, message: "Usa un `if` para detectar `cantidad == 0`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes en el `if`." },
      { requireCmpOps: ["Eq"], message: "Compara con `==`." },
      { forbidHardcoded: ["Sin stock: 2"], message: "No hardcodees el conteo; calcúlalo con `agotados`." }
    ]
  },

  "ej-5-1": {
    id: "ej-5-1",
    title: "Ejercicio 5-1: Descuento en la feria con and",
    level: 1,
    description:
      "Un puesto ofrece 10 % de descuento solo si <code>monto &gt;= 10000</code> <strong>y</strong> <code>lleva_bolsa</code> es <code>True</code>. Imprime <code>Descuento aplicado</code> si cumple ambas condiciones, o <code>Sin descuento</code> en caso contrario.",
    filename: "ejercicio_5_1.py",
    starterCode: `monto = 12000
lleva_bolsa = True
# Usa if con and para decidir entre "Descuento aplicado" y "Sin descuento"
`,
    solution: `monto = 12000
lleva_bolsa = True
if monto >= 10000 and lleva_bolsa:
    print("Descuento aplicado")
else:
    print("Sin descuento")`,
    hints: [
      "Combina las dos reglas con el operador lógico `and`: `monto >= 10000 and lleva_bolsa`.",
      "Presta atención al borde exacto: `10000` sí debe obtener descuento (`>=`).",
      "Código:\n```python\nif monto >= 10000 and lleva_bolsa:\n    print(\"Descuento aplicado\")\nelse:\n    print(\"Sin descuento\")\n```"
    ],
    tests: [
      { label: "Cumple ambas (borde exacto monto=10000)", vars: { monto: 10000, lleva_bolsa: true }, expectedLines: ["Descuento aplicado"] },
      { label: "Monto suficiente pero sin bolsa", vars: { monto: 15000, lleva_bolsa: false }, expectedLines: ["Sin descuento"] },
      { label: "Monto bajo (9999) con bolsa", vars: { monto: 9999, lleva_bolsa: true }, expectedLines: ["Sin descuento"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Debes usar `if` / `else`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes en `if`." },
      { requireIfUsesVars: ["monto", "lleva_bolsa"], message: "La condición debe usar `monto` y `lleva_bolsa`." },
      { requireBoolOps: ["And"], message: "Combina las condiciones con `and`." }
    ]
  },

  "ej-5-2": {
    id: "ej-5-2",
    title: "Ejercicio 5-2: Acceso con código permitido (in y or)",
    level: 2,
    description:
      "Un vecino puede entrar al gimnasio si <code>es_socio</code> es <code>True</code> <strong>o</strong> su <code>codigo</code> está en la tupla <code>invitados = (\"INV-01\", \"INV-02\", \"INV-03\")</code>. Imprime <code>Acceso permitido</code> o <code>Acceso denegado</code>.",
    filename: "ejercicio_5_2.py",
    starterCode: `invitados = ("INV-01", "INV-02", "INV-03")
es_socio = False
codigo = "INV-02"
# Usa if con or e in para decidir "Acceso permitido" o "Acceso denegado"
`,
    solution: `invitados = ("INV-01", "INV-02", "INV-03")
es_socio = False
codigo = "INV-02"
if es_socio or codigo in invitados:
    print("Acceso permitido")
else:
    print("Acceso denegado")`,
    hints: [
      "Usa `or` para permitir el paso si cualquiera de las dos condiciones es verdadera.",
      "Comprueba pertenencia con `codigo in invitados`.",
      "Código:\n```python\nif es_socio or codigo in invitados:\n    print(\"Acceso permitido\")\nelse:\n    print(\"Acceso denegado\")\n```"
    ],
    tests: [
      { label: "No socio con código invitado válido", vars: { es_socio: false, codigo: "INV-02" }, expectedLines: ["Acceso permitido"] },
      { label: "Socio sin código invitado", vars: { es_socio: true, codigo: "NINGUNO" }, expectedLines: ["Acceso permitido"] },
      { label: "Ni socio ni código válido", vars: { es_socio: false, codigo: "INV-99" }, expectedLines: ["Acceso denegado"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if` / `else`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["es_socio", "codigo", "invitados"], message: "Evalúa `es_socio`, `codigo` e `invitados` en el `if`." },
      { requireBoolOps: ["Or"], message: "Usa el operador lógico `or`." },
      { requireCmpOps: ["In"], message: "Usa el operador de pertenencia `in`." }
    ]
  },

  "ej-5-3": {
    id: "ej-5-3",
    title: "Ejercicio 5-3: Alerta de viento en Valparaíso (if simple)",
    level: 1,
    description:
      "Si <code>viento_kmh &gt;= 45</code>, imprime <code>Alerta de viento fuerte</code>. Si el viento es menor a 45, el programa no debe imprimir nada.",
    filename: "ejercicio_5_3.py",
    starterCode: `viento_kmh = 50
# Si viento_kmh >= 45 imprime "Alerta de viento fuerte"
`,
    solution: `viento_kmh = 50
if viento_kmh >= 45:
    print("Alerta de viento fuerte")`,
    hints: [
      "Solo necesitas un `if` simple sin `else`.",
      "Incluye el umbral exacto `45` usando `>=`.",
      "Escribe:\n```python\nif viento_kmh >= 45:\n    print(\"Alerta de viento fuerte\")\n```"
    ],
    tests: [
      { label: "Viento fuerte (50 km/h)", vars: { viento_kmh: 50 }, expectedLines: ["Alerta de viento fuerte"] },
      { label: "Umbral exacto (45 km/h)", vars: { viento_kmh: 45 }, expectedLines: ["Alerta de viento fuerte"] },
      { label: "Viento normal (44 km/h, sin salida)", vars: { viento_kmh: 44 }, expectedOutput: "", hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Debes usar una sentencia `if`." },
      { forbidTrivialIf: true, message: "La condición del `if` no puede ser constante." },
      { requireIfUsesVars: ["viento_kmh"], message: "Evalúa `viento_kmh` en el `if`." }
    ]
  },

  "ej-5-4": {
    id: "ej-5-4",
    title: "Ejercicio 5-4: Aprobado o reprobado en nota chilena (if-else)",
    level: 1,
    description:
      "En escala de 1.0 a 7.0, se aprueba desde <code>4.0</code> inclusive. Dada la variable <code>nota</code>, imprime <code>Aprobado</code> si <code>nota &gt;= 4.0</code>, o <code>Reprobado</code> en caso contrario.",
    filename: "ejercicio_5_4.py",
    starterCode: `nota = 4.0
# Imprime "Aprobado" si nota >= 4.0, si no "Reprobado"
`,
    solution: `nota = 4.0
if nota >= 4.0:
    print("Aprobado")
else:
    print("Reprobado")`,
    hints: [
      "Usa `if nota >= 4.0:` y un bloque `else:` para el caso contrario.",
      "Asegúrate de usar `>=` para que el borde `4.0` también apruebe.",
      "Código:\n```python\nif nota >= 4.0:\n    print(\"Aprobado\")\nelse:\n    print(\"Reprobado\")\n```"
    ],
    tests: [
      { label: "Borde exacto 4.0 aprueba", vars: { nota: 4.0 }, expectedLines: ["Aprobado"] },
      { label: "Nota 3.9 reprueba", vars: { nota: 3.9 }, expectedLines: ["Reprobado"] },
      { label: "Nota alta 6.5 aprueba", vars: { nota: 6.5 }, expectedLines: ["Aprobado"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if` y `else`." },
      { forbidTrivialIf: true, message: "La condición no puede ser constante." },
      { requireIfUsesVars: ["nota"], message: "Evalúa la variable `nota` en el `if`." }
    ]
  },

  "ej-5-5": {
    id: "ej-5-5",
    title: "Ejercicio 5-5: Clasificar temperatura en Valparaíso (if-elif-else)",
    level: 2,
    description:
      "Clasifica <code>temp</code> (en °C) usando <code>if-elif-else</code>:<br>• Menor a <code>12</code> → <code>Frío</code><br>• De <code>12</code> a <code>22</code> inclusive → <code>Templado</code><br>• Mayor a <code>22</code> → <code>Caluroso</code>",
    filename: "ejercicio_5_5.py",
    starterCode: `temp = 18
# Clasifica temp en "Frío", "Templado" o "Caluroso" usando if-elif-else
`,
    solution: `temp = 18
if temp < 12:
    print("Frío")
elif temp <= 22:
    print("Templado")
else:
    print("Caluroso")`,
    hints: [
      "Ordena los umbrales de menor a mayor: primero `if temp < 12:`, luego `elif temp <= 22:` y al final `else:`.",
      "Revisa la tilde en `Frío` y los bordes exactos `12` y `22` (ambos deben dar `Templado`).",
      "Código:\n```python\nif temp < 12:\n    print(\"Frío\")\nelif temp <= 22:\n    print(\"Templado\")\nelse:\n    print(\"Caluroso\")\n```"
    ],
    tests: [
      { label: "Frío (11 °C)", vars: { temp: 11 }, expectedLines: ["Frío"] },
      { label: "Borde inferior Templado (12 °C)", vars: { temp: 12 }, expectedLines: ["Templado"] },
      { label: "Borde superior Templado (22 °C)", vars: { temp: 22 }, expectedLines: ["Templado"] },
      { label: "Caluroso (23 °C)", vars: { temp: 23 }, expectedLines: ["Caluroso"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if`." },
      { requireElif: true, message: "Usa `elif` para el tramo intermedio." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["temp"], message: "Evalúa la variable `temp`." }
    ]
  },

  "ej-5-6": {
    id: "ej-5-6",
    title: "Ejercicio 5-6: Tarifas de ascensor patrimonial por edad",
    level: 2,
    description:
      "Calcula el pasaje según <code>edad</code> usando <code>if-elif-else</code> (sin <code>input()</code>):<br>• Menor a <code>6</code> → <code>Gratis</code><br>• Menor a <code>18</code> → <code>Escolar: $250</code><br>• Menor a <code>65</code> → <code>Adulto: $700</code><br>• <code>65</code> o más → <code>Adulto mayor: $350</code>",
    filename: "ejercicio_5_6.py",
    starterCode: `edad = 25
# Clasifica edad en los 4 tramos con if-elif-else (sin input())
`,
    solution: `edad = 25
if edad < 6:
    print("Gratis")
elif edad < 18:
    print("Escolar: $250")
elif edad < 65:
    print("Adulto: $700")
else:
    print("Adulto mayor: $350")`,
    hints: [
      "Encadena cuatro ramas en orden creciente: `< 6`, `< 18`, `< 65` y `else:`.",
      "Verifica los bordes exactos: `6` ya paga Escolar, `18` ya paga Adulto y `65` paga Adulto mayor.",
      "Estructura:\n```python\nif edad < 6:\n    print(\"Gratis\")\nelif edad < 18:\n    print(\"Escolar: $250\")\nelif edad < 65:\n    print(\"Adulto: $700\")\nelse:\n    print(\"Adulto mayor: $350\")\n```"
    ],
    tests: [
      { label: "Menor de 6 años (5)", vars: { edad: 5 }, expectedLines: ["Gratis"] },
      { label: "Borde Escolar (6)", vars: { edad: 6 }, expectedLines: ["Escolar: $250"] },
      { label: "Borde Adulto (18)", vars: { edad: 18 }, expectedLines: ["Adulto: $700"] },
      { label: "Borde Adulto mayor (65)", vars: { edad: 65 }, expectedLines: ["Adulto mayor: $350"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if`." },
      { requireElif: true, message: "Usa `elif` para los tramos intermedios." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["edad"], message: "Evalúa `edad` en la cadena condicional." }
    ]
  },

  "ej-5-7": {
    id: "ej-5-7",
    title: "Ejercicio 5-7: Beneficios acumulativos en boleta (múltiples if)",
    level: 3,
    description:
      "Un cliente puede acumular dos beneficios independientes sobre su <code>compra</code>:<br>• Si <code>\"palta\" in compra</code> → imprime <code>Promo palta aplicada</code>.<br>• Si <code>len(compra) &gt;= 3</code> → imprime <code>Despacho gratis</code>.<br>Usa dos <code>if</code> independientes (no <code>elif</code>) para que puedan cumplirse ambos.",
    filename: "ejercicio_5_7.py",
    starterCode: `compra = ["palta", "pan", "queso"]
# Escribe dos if independientes para evaluar ambos beneficios
`,
    solution: `compra = ["palta", "pan", "queso"]
if "palta" in compra:
    print("Promo palta aplicada")
if len(compra) >= 3:
    print("Despacho gratis")`,
    hints: [
      "Como ambos beneficios pueden activarse a la vez, escribe dos bloques `if` separados, nunca `elif`.",
      "El primero revisa `\"palta\" in compra` y el segundo `len(compra) >= 3`.",
      "Código:\n```python\nif \"palta\" in compra:\n    print(\"Promo palta aplicada\")\nif len(compra) >= 3:\n    print(\"Despacho gratis\")\n```"
    ],
    tests: [
      { label: "Cumple ambos beneficios", vars: { compra: ["palta", "pan", "queso"] }, expectedLines: ["Promo palta aplicada", "Despacho gratis"] },
      { label: "Solo promo palta (2 ítems)", vars: { compra: ["palta", "pan"] }, expectedLines: ["Promo palta aplicada"] },
      { label: "Solo despacho gratis (3 ítems sin palta)", vars: { compra: ["pan", "queso", "huevo"] }, expectedLines: ["Despacho gratis"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa sentencias `if` independientes." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["compra"], message: "Evalúa `compra` en los condicionales." },
      { requireCmpOps: ["In"], message: "Usa `in` para comprobar si `'palta'` está en `compra`." },
      { requireCalls: ["len", "print"], message: "Usa `len(compra)` y `print()`." }
    ]
  },

  "ej-5-8": {
    id: "ej-5-8",
    title: "Ejercicio 5-8: Saludo especial a administración en lista de turnos",
    level: 1,
    description:
      "Recorre la lista <code>usuarios</code> con <code>for</code>. Si el usuario es <code>\"admin\"</code>, imprime <code>Hola admin, ¿ver reporte diario?</code>; para cualquier otro usuario imprime <code>Hola &lt;nombre&gt;, bienvenido.</code> (con <code>.title()</code>).",
    filename: "ejercicio_5_8.py",
    starterCode: `usuarios = ["admin", "camila", "diego"]
# Recorre usuarios con for e imprime el saludo correspondiente con if / else
`,
    solution: `usuarios = ["admin", "camila", "diego"]
for usuario in usuarios:
    if usuario == "admin":
        print("Hola admin, ¿ver reporte diario?")
    else:
        print(f"Hola {usuario.title()}, bienvenido.")`,
    hints: [
      "Usa un `for usuario in usuarios:` y dentro un `if usuario == \"admin\":` con `else:`.",
      "En el `else:` usa f-string y `usuario.title()` para capitalizar los nombres.",
      "Bloque:\n```python\nfor usuario in usuarios:\n    if usuario == \"admin\":\n        print(\"Hola admin, ¿ver reporte diario?\")\n    else:\n        print(f\"Hola {usuario.title()}, bienvenido.\")\n```"
    ],
    tests: [
      { label: "Lista con admin y dos usuarios", vars: { usuarios: ["admin", "camila", "diego"] }, expectedLines: ["Hola admin, ¿ver reporte diario?", "Hola Camila, bienvenido.", "Hola Diego, bienvenido."] },
      { label: "Lista sin admin", vars: { usuarios: ["sofía", "mateo"] }, expectedLines: ["Hola Sofía, bienvenido.", "Hola Mateo, bienvenido."] },
      { label: "Solo admin", vars: { usuarios: ["admin"] }, expectedLines: ["Hola admin, ¿ver reporte diario?"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Recorre `usuarios` con un bucle `for`." },
      { requireIf: true, message: "Usa `if` / `else` dentro del bucle." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireCalls: ["title", "print"], message: "Usa `.title()` y `print()`." }
    ]
  },

  "ej-5-9": {
    id: "ej-5-9",
    title: "Ejercicio 5-9: Proteger carrito vacío con if lista:",
    level: 2,
    description:
      "Dada la lista <code>carrito</code>, comprueba primero si tiene elementos con <code>if carrito:</code>. Si tiene elementos, recórrela con <code>for</code> imprimiendo <code>Procesando &lt;item&gt;</code>; si está vacía, imprime <code>Carrito vacío</code>.",
    filename: "ejercicio_5_9.py",
    starterCode: `carrito = []
# Comprueba si carrito tiene elementos con if carrito: antes de recorrerlo
`,
    solution: `carrito = []
if carrito:
    for item in carrito:
        print(f"Procesando {item}")
else:
    print("Carrito vacío")`,
    hints: [
      "Envuelve el bucle `for` dentro de `if carrito:` y coloca el mensaje de vacío en el `else:`.",
      "Recuerda que el `for` queda indentado con 4 espacios y su `print()` con 8 espacios.",
      "Código:\n```python\nif carrito:\n    for item in carrito:\n        print(f\"Procesando {item}\")\nelse:\n    print(\"Carrito vacío\")\n```"
    ],
    tests: [
      { label: "Carrito vacío []", vars: { carrito: [] }, expectedLines: ["Carrito vacío"] },
      { label: "Carrito con 2 productos", vars: { carrito: ["pan", "queso"] }, expectedLines: ["Procesando pan", "Procesando queso"] },
      { label: "Carrito con 1 producto (borde)", vars: { carrito: ["palta"] }, expectedLines: ["Procesando palta"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Comprueba si `carrito` está vacío con `if carrito:`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["carrito"], message: "Evalúa `carrito` en el `if`." },
      { requireLoops: ["for"], message: "Recorre `carrito` con `for` cuando tenga elementos." }
    ]
  },

  "ej-5-10": {
    id: "ej-5-10",
    title: "Ejercicio 5-10: Validar pedidos contra catálogo normalizando mayúsculas",
    level: 2,
    description:
      "Tienes el catálogo fijo <code>disponibles = (\"palta\", \"tomate\", \"pan\", \"queso\")</code> y la lista <code>pedidos</code>. Recorre <code>pedidos</code> con <code>for</code>: si <code>pedido.strip().lower() in disponibles</code>, imprime <code>OK: &lt;pedido limpio&gt;</code>; si no, imprime <code>Sin stock: &lt;pedido limpio&gt;</code> (en minúsculas).",
    filename: "ejercicio_5_10.py",
    starterCode: `disponibles = ("palta", "tomate", "pan", "queso")
pedidos = ["Palta", "mango", " Pan "]
# Recorre pedidos, normaliza con .strip().lower() y verifica si está en disponibles
`,
    solution: `disponibles = ("palta", "tomate", "pan", "queso")
pedidos = ["Palta", "mango", " Pan "]
for pedido in pedidos:
    limpio = pedido.strip().lower()
    if limpio in disponibles:
        print(f"OK: {limpio}")
    else:
        print(f"Sin stock: {limpio}")`,
    hints: [
      "Guarda `limpio = pedido.strip().lower()` al inicio de cada vuelta del `for`.",
      "Luego pregunta `if limpio in disponibles:` para decidir entre `OK:` y `Sin stock:`.",
      "Bloque:\n```python\nfor pedido in pedidos:\n    limpio = pedido.strip().lower()\n    if limpio in disponibles:\n        print(f\"OK: {limpio}\")\n    else:\n        print(f\"Sin stock: {limpio}\")\n```"
    ],
    tests: [
      { label: "Mezcla de disponibles, mayúsculas y agotado", vars: { pedidos: ["Palta", "mango", " Pan "] }, expectedLines: ["OK: palta", "Sin stock: mango", "OK: pan"] },
      { label: "Todos disponibles", vars: { pedidos: ["TOMATE", "queso"] }, expectedLines: ["OK: tomate", "OK: queso"] },
      { label: "Ninguno disponible", vars: { pedidos: ["uva", "pera"] }, expectedLines: ["Sin stock: uva", "Sin stock: pera"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireIf: true, message: "Usa `if` / `else`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireCmpOps: ["In"], message: "Usa `in` para comprobar contra `disponibles`." },
      { requireCalls: ["lower", "print"], message: "Normaliza con `.lower()` e imprime con `print()`." }
    ]
  },

  "ej-5-11": {
    id: "ej-5-11",
    title: "Ejercicio 5-11: Medallas y lugares del 1 al 5 (for + if-elif-else)",
    level: 3,
    description:
      "Recorre <code>puestos = list(range(1, 6))</code> con <code>for</code>. Imprime <code>1.º Oro</code>, <code>2.º Plata</code>, <code>3.º Bronce</code> y para los demás puestos <code>&lt;n&gt;.º Participante</code>.",
    filename: "ejercicio_5_11.py",
    starterCode: `puestos = list(range(1, 6))
# Recorre puestos e imprime el podio (1 Oro, 2 Plata, 3 Bronce) y el resto "Participante"
`,
    solution: `puestos = list(range(1, 6))
for puesto in puestos:
    if puesto == 1:
        print("1.º Oro")
    elif puesto == 2:
        print("2.º Plata")
    elif puesto == 3:
        print("3.º Bronce")
    else:
        print(f"{puesto}.º Participante")`,
    hints: [
      "Dentro de `for puesto in puestos:`, encadena `if puesto == 1:`, `elif puesto == 2:`, `elif puesto == 3:` y `else:`.",
      "Cuida el carácter ordinal `.º` en cada línea (`1.º Oro`, `4.º Participante`).",
      "Código:\n```python\nfor puesto in puestos:\n    if puesto == 1:\n        print(\"1.º Oro\")\n    elif puesto == 2:\n        print(\"2.º Plata\")\n    elif puesto == 3:\n        print(\"3.º Bronce\")\n    else:\n        print(f\"{puesto}.º Participante\")\n```"
    ],
    tests: [
      { label: "Puestos del 1 al 5", vars: { puestos: [1, 2, 3, 4, 5] }, expectedLines: ["1.º Oro", "2.º Plata", "3.º Bronce", "4.º Participante", "5.º Participante"] },
      { label: "Solo podio [1, 2, 3]", vars: { puestos: [1, 2, 3] }, expectedLines: ["1.º Oro", "2.º Plata", "3.º Bronce"] },
      { label: "Sin podio [4, 5]", vars: { puestos: [4, 5] }, expectedLines: ["4.º Participante", "5.º Participante"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireIf: true, message: "Usa `if`." },
      { requireElif: true, message: "Usa `elif` para 2.º y 3.º." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." }
    ]
  },

  "ej-5-12": {
    id: "ej-5-12",
    title: "Ejercicio 5-12: Refactorizar rango laboral a estilo PEP 8",
    level: 2,
    description:
      "Escribe una validación limpia bajo <strong>PEP 8</strong> con comparación encadenada: si <code>18 &lt;= edad &lt;= 65</code>, imprime <code>Edad laboral válida</code>; si no, imprime <code>Fuera de rango laboral</code>.",
    filename: "ejercicio_5_12.py",
    starterCode: `edad = 30
# Escribe if 18 <= edad <= 65: con estilo PEP 8 (4 espacios) e imprime el mensaje correspondiente
`,
    solution: `edad = 30
if 18 <= edad <= 65:
    print("Edad laboral válida")
else:
    print("Fuera de rango laboral")`,
    hints: [
      "Usa la comparación encadenada `18 <= edad <= 65` con un espacio alrededor de cada `<=`.",
      "Verifica los bordes exactos: tanto `18` como `65` son válidos (`<=`).",
      "Código:\n```python\nif 18 <= edad <= 65:\n    print(\"Edad laboral válida\")\nelse:\n    print(\"Fuera de rango laboral\")\n```"
    ],
    tests: [
      { label: "Borde inferior válido (18)", vars: { edad: 18 }, expectedLines: ["Edad laboral válida"] },
      { label: "Borde superior válido (65)", vars: { edad: 65 }, expectedLines: ["Edad laboral válida"] },
      { label: "Menor de edad (17)", vars: { edad: 17 }, expectedLines: ["Fuera de rango laboral"] },
      { label: "Mayor de 65 (66)", vars: { edad: 66 }, expectedLines: ["Fuera de rango laboral"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if` / `else`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["edad"], message: "Evalúa `edad` en la condición." },
      { requireCmpOps: ["LtE"], message: "Usa `<=` en la comparación encadenada `18 <= edad <= 65`." }
    ]
  },

  "ej-5-13": {
    id: "ej-5-13",
    title: "Ejercicio 5-13: Validar cupón opcional con is None (PEP 8)",
    level: 3,
    description:
      "Dadas <code>activo</code> (booleano) y <code>cupon</code> (puede ser <code>None</code> o un número entero, incluso <code>0</code>), sigue PEP 8 (sin <code>== True</code> ni <code>== None</code>):<br>• Si <code>not activo</code> → imprime <code>Cuenta inactiva</code>.<br>• Si <code>cupon is None</code> → imprime <code>Sin cupón</code>.<br>• En otro caso → imprime <code>Cupón aplicado: $&lt;cupon&gt;</code>.",
    filename: "ejercicio_5_13.py",
    starterCode: `activo = True
cupon = 0
# Usa if not activo / elif cupon is None / else siguiendo PEP 8
`,
    solution: `activo = True
cupon = 0
if not activo:
    print("Cuenta inactiva")
elif cupon is None:
    print("Sin cupón")
else:
    print(f"Cupón aplicado: \${cupon}")`,
    hints: [
      "Usa `if not activo:` (nunca `activo == False`) y `elif cupon is None:` (nunca `cupon == None`).",
      "Fíjate en el caso borde `cupon = 0`: como `0 is not None`, debe entrar al `else:` e imprimir `Cupón aplicado: $0`.",
      "Código:\n```python\nif not activo:\n    print(\"Cuenta inactiva\")\nelif cupon is None:\n    print(\"Sin cupón\")\nelse:\n    print(f\"Cupón aplicado: ${cupon}\")\n```"
    ],
    tests: [
      { label: "Caso borde cupon=0 con cuenta activa", vars: { activo: true, cupon: 0 }, expectedLines: ["Cupón aplicado: $0"] },
      { label: "Cuenta activa sin cupón (None)", vars: { activo: true, cupon: null }, expectedLines: ["Sin cupón"] },
      { label: "Cuenta inactiva", vars: { activo: false, cupon: 500 }, expectedLines: ["Cuenta inactiva"] },
      { label: "Cuenta activa con cupón 1500", vars: { activo: true, cupon: 1500 }, expectedLines: ["Cupón aplicado: $1500"], hidden: true }
    ],
    astChecks: [
      { requireIf: true, message: "Usa `if`." },
      { requireElif: true, message: "Usa `elif cupon is None:`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["activo", "cupon"], message: "Evalúa `activo` y `cupon`." },
      { requireCmpOps: ["Is"], message: "Usa el operador `is` (`cupon is None`) según PEP 8." }
    ]
  },

  "ej-m5-1-1": {
    id: "ej-m5-1-1",
    title: "Ejercicio M5-1-1: Ficha de producto de feria con diccionario",
    level: 1,
    description:
      "Dado el diccionario <code>producto</code> con las claves <code>\"nombre\"</code> y <code>\"precio\"</code>, imprime en una línea: <code>&lt;nombre&gt;: $&lt;precio&gt;</code> accediendo por clave con corchetes.",
    filename: "ejercicio_m5_1_1.py",
    starterCode: `producto = {"nombre": "Palta Hass", "precio": 3800}
# Imprime "<nombre>: $<precio>" leyendo producto["nombre"] y producto["precio"]
`,
    solution: `producto = {"nombre": "Palta Hass", "precio": 3800}
print(f"{producto['nombre']}: \${producto['precio']}")`,
    hints: [
      "Accede al nombre con `producto['nombre']` y al precio con `producto['precio']`.",
      "Usa una f-string con comillas dobles por fuera y comillas simples por dentro para las claves.",
      "Escribe:\n```python\nprint(f\"{producto['nombre']}: ${producto['precio']}\")\n```"
    ],
    tests: [
      { label: "Palta Hass $3800", vars: { producto: { nombre: "Palta Hass", precio: 3800 } }, expectedLines: ["Palta Hass: $3800"] },
      { label: "Tomate Limachino $1900", vars: { producto: { nombre: "Tomate Limachino", precio: 1900 } }, expectedLines: ["Tomate Limachino: $1900"] },
      { label: "Pan Amasado $1200", vars: { producto: { nombre: "Pan Amasado", precio: 1200 } }, expectedLines: ["Pan Amasado: $1200"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén el diccionario `producto`." },
      { requireFString: true, message: "Usa una f-string para formatear la ficha." },
      { requireCalls: ["print"], message: "Usa `print()`." },
      { forbidHardcoded: ["Palta Hass: $3800"], message: "No escribas el texto a mano; léelo desde `producto`." }
    ]
  },

  "ej-m5-1-2": {
    id: "ej-m5-1-2",
    title: "Ejercicio M5-1-2: Comprobar si un producto existe en el inventario",
    level: 2,
    description:
      "Dados el diccionario <code>precios</code> y la variable <code>buscado</code>, verifica con <code>in</code>: si <code>buscado in precios</code>, imprime <code>Precio: $&lt;valor&gt;</code>; si no existe, imprime <code>Producto no encontrado</code>.",
    filename: "ejercicio_m5_1_2.py",
    starterCode: `precios = {"palta": 3800, "tomate": 1800, "pan": 1400}
buscado = "palta"
# Comprueba con if buscado in precios: para imprimir el precio o "Producto no encontrado"
`,
    solution: `precios = {"palta": 3800, "tomate": 1800, "pan": 1400}
buscado = "palta"
if buscado in precios:
    print(f"Precio: \${precios[buscado]}")
else:
    print("Producto no encontrado")`,
    hints: [
      "Usa `if buscado in precios:` para verificar la existencia en O(1) antes de leer `precios[buscado]`.",
      "En el `else:` imprime exactamente `Producto no encontrado`.",
      "Código:\n```python\nif buscado in precios:\n    print(f\"Precio: ${precios[buscado]}\")\nelse:\n    print(\"Producto no encontrado\")\n```"
    ],
    tests: [
      { label: "Producto existente ('palta')", vars: { precios: { palta: 3800, tomate: 1800 }, buscado: "palta" }, expectedLines: ["Precio: $3800"] },
      { label: "Clave inexistente ('durazno')", vars: { precios: { palta: 3800, tomate: 1800 }, buscado: "durazno" }, expectedLines: ["Producto no encontrado"] },
      { label: "Diccionario vacío {} (borde)", vars: { precios: {}, buscado: "palta" }, expectedLines: ["Producto no encontrado"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén el diccionario `precios`." },
      { requireIf: true, message: "Usa `if` / `else`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireIfUsesVars: ["buscado", "precios"], message: "Comprueba `buscado in precios`." },
      { requireCmpOps: ["In"], message: "Usa el operador `in`." }
    ]
  },

  "ej-6-1": {
    id: "ej-6-1",
    title: "Ejercicio 6-1: Lectura segura de ficha de pasajero con .get()",
    level: 1,
    description:
      "Dada una <code>ficha</code> de pasajero que siempre tiene <code>\"nombre\"</code> pero puede no incluir <code>\"descuento\"</code>, usa <code>ficha.get(\"descuento\", 0)</code> para imprimir <code>&lt;nombre&gt; - Descuento: $&lt;descuento&gt;</code> sin provocar <code>KeyError</code>.",
    filename: "ejercicio_6_1.py",
    starterCode: `ficha = {"nombre": "Camila"}
# Usa ficha.get("descuento", 0) e imprime "<nombre> - Descuento: $<descuento>"
`,
    solution: `ficha = {"nombre": "Camila"}
descuento = ficha.get("descuento", 0)
print(f"{ficha['nombre']} - Descuento: \${descuento}")`,
    hints: [
      "Obtén el descuento de forma segura con `descuento = ficha.get(\"descuento\", 0)`.",
      "Imprime usando una f-string con `ficha['nombre']` y `descuento`.",
      "Código:\n```python\ndescuento = ficha.get(\"descuento\", 0)\nprint(f\"{ficha['nombre']} - Descuento: \${descuento}\")\n```"
    ],
    tests: [
      { label: "Sin clave descuento (borde ausente)", vars: { ficha: { nombre: "Camila" } }, expectedLines: ["Camila - Descuento: $0"] },
      { label: "Con clave descuento presente", vars: { ficha: { nombre: "Diego", descuento: 450 } }, expectedLines: ["Diego - Descuento: $450"] },
      { label: "Con descuento 0 explícito", vars: { ficha: { nombre: "Sofía", descuento: 0 } }, expectedLines: ["Sofía - Descuento: $0"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén el diccionario `ficha`." },
      { requireCalls: ["get", "print"], message: "Debes usar `.get()` para evitar `KeyError` y `print()`." },
      { forbidHardcoded: ["Camila - Descuento: $0"], message: "No hardcodees la salida." }
    ]
  },

  "ej-6-2": {
    id: "ej-6-2",
    title: "Ejercicio 6-2: Actualizar inventario y quitar clave temporal con .pop()",
    level: 2,
    description:
      "Dado el diccionario <code>stock</code>, suma <code>5</code> al valor actual de <code>\"pan\"</code> (o inicia en <code>5</code> si falta), elimina la clave <code>\"temporal\"</code> de forma segura con <code>.pop(\"temporal\", None)</code> e imprime <code>Pan: &lt;valor&gt; | Claves: &lt;len(stock)&gt;</code>.",
    filename: "ejercicio_6_2.py",
    starterCode: `stock = {"pan": 10, "queso": 4, "temporal": "borrar"}
# Suma 5 a stock["pan"] (con .get()), quita "temporal" con .pop() e imprime el resumen
`,
    solution: `stock = {"pan": 10, "queso": 4, "temporal": "borrar"}
stock["pan"] = stock.get("pan", 0) + 5
stock.pop("temporal", None)
print(f"Pan: {stock['pan']} | Claves: {len(stock)}")`,
    hints: [
      "Usa `stock[\"pan\"] = stock.get(\"pan\", 0) + 5` para que funcione incluso si `\"pan\"` no estaba en el diccionario.",
      "Elimina `\"temporal\"` sin riesgo de `KeyError` mediante `stock.pop(\"temporal\", None)`.",
      "Código:\n```python\nstock[\"pan\"] = stock.get(\"pan\", 0) + 5\nstock.pop(\"temporal\", None)\nprint(f\"Pan: {stock['pan']} | Claves: {len(stock)}\")\n```"
    ],
    tests: [
      { label: "Con pan y clave temporal", vars: { stock: { pan: 10, queso: 4, temporal: "x" } }, expectedLines: ["Pan: 15 | Claves: 2"] },
      { label: "Sin clave temporal (borde)", vars: { stock: { pan: 3, palta: 8 } }, expectedLines: ["Pan: 8 | Claves: 2"] },
      { label: "Diccionario vacío {} (borde)", vars: { stock: {} }, expectedLines: ["Pan: 5 | Claves: 1"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén `stock`." },
      { requireSubscriptAssign: true, message: "Actualiza `stock['pan'] = ...`." },
      { requireCalls: ["get", "pop", "len", "print"], message: "Usa `.get()`, `.pop()`, `len()` y `print()`." }
    ]
  },

  "ej-6-3": {
    id: "ej-6-3",
    title: "Ejercicio 6-3: Fusionar configuración base y de usuario con |",
    level: 2,
    description:
      "Dados dos diccionarios <code>base</code> y <code>usuario</code>, fúsionalos en <code>config = base | usuario</code> (sin mutar <code>base</code>) e imprime <code>Tema: &lt;tema&gt; | Idioma: &lt;idioma&gt; | Base intacta: &lt;base['tema']&gt;</code>.",
    filename: "ejercicio_6_3.py",
    starterCode: `base = {"tema": "claro", "idioma": "es"}
usuario = {"tema": "oscuro"}
# Crea config = base | usuario e imprime el resumen
`,
    solution: `base = {"tema": "claro", "idioma": "es"}
usuario = {"tema": "oscuro"}
config = base | usuario
print(f"Tema: {config['tema']} | Idioma: {config['idioma']} | Base intacta: {base['tema']}")`,
    hints: [
      "El operador `|` crea un tercer diccionario nuevo sin tocar `base` ni `usuario`.",
      "Escribe `config = base | usuario` para que las preferencias de `usuario` tengan prioridad.",
      "Código:\n```python\nconfig = base | usuario\nprint(f\"Tema: {config['tema']} | Idioma: {config['idioma']} | Base intacta: {base['tema']}\")\n```"
    ],
    tests: [
      { label: "Usuario cambia tema", vars: { base: { tema: "claro", idioma: "es" }, usuario: { tema: "oscuro" } }, expectedLines: ["Tema: oscuro | Idioma: es | Base intacta: claro"] },
      { label: "Usuario vacío {} (borde)", vars: { base: { tema: "claro", idioma: "es" }, usuario: {} }, expectedLines: ["Tema: claro | Idioma: es | Base intacta: claro"] },
      { label: "Usuario cambia idioma y tema", vars: { base: { tema: "claro", idioma: "es" }, usuario: { tema: "sepia", idioma: "en" } }, expectedLines: ["Tema: sepia | Idioma: en | Base intacta: claro"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén `base` y `usuario`." },
      { requireOps: ["BitOr"], message: "Usa el operador de unión `|` (`base | usuario`)." },
      { requireVars: ["config"], message: "Guarda el resultado en `config`." }
    ]
  },

  "ej-6-4": {
    id: "ej-6-4",
    title: "Ejercicio 6-4: Glosario técnico ordenado alfabéticamente",
    level: 1,
    description:
      "Dado el diccionario <code>glosario</code>, recórrelo en orden alfabético por clave usando <code>sorted(glosario)</code> e imprime cada entrada con el formato <code>&lt;término&gt;: &lt;definición&gt;</code>. Si está vacío, imprime <code>Glosario vacío</code>.",
    filename: "ejercicio_6_4.py",
    starterCode: `glosario = {"tupla": "colección inmutable", "lista": "colección mutable"}
# Si glosario está vacío imprime "Glosario vacío"; si no, recórrelo en orden con sorted()
`,
    solution: `glosario = {"tupla": "colección inmutable", "lista": "colección mutable"}
if not glosario:
    print("Glosario vacío")
else:
    for termino in sorted(glosario):
        print(f"{termino}: {glosario[termino]}")`,
    hints: [
      "Protege primero el caso vacío con `if not glosario:`.",
      "En el `else:` usa `for termino in sorted(glosario):` e imprime `f\"{termino}: {glosario[termino]}\"`.",
      "Código:\n```python\nif not glosario:\n    print(\"Glosario vacío\")\nelse:\n    for termino in sorted(glosario):\n        print(f\"{termino}: {glosario[termino]}\")\n```"
    ],
    tests: [
      { label: "Dos términos ordenados alfabéticamente", vars: { glosario: { tupla: "colección inmutable", lista: "colección mutable" } }, expectedLines: ["lista: colección mutable", "tupla: colección inmutable"] },
      { label: "Diccionario vacío {} (borde)", vars: { glosario: {} }, expectedLines: ["Glosario vacío"] },
      { label: "Tres términos desordenados", vars: { glosario: { z: "última", a: "primera", m: "media" } }, expectedLines: ["a: primera", "m: media", "z: última"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireCalls: ["sorted", "print"], message: "Usa `sorted()` para ordenar las claves y `print()`." },
      { requireIf: true, message: "Valida el caso de diccionario vacío con `if`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." }
    ]
  },

  "ej-6-5": {
    id: "ej-6-5",
    title: "Ejercicio 6-5: Comunas únicas y total en encuesta de campeonato",
    level: 2,
    description:
      "Dado el diccionario <code>sedes</code> (<code>{equipo: comuna}</code>), imprime en la primera línea la lista ordenada de comunas únicas usando <code>sorted(set(sedes.values()))</code> y en la segunda línea <code>Equipos: &lt;len(sedes)&gt;</code>.",
    filename: "ejercicio_6_5.py",
    starterCode: `sedes = {"Los Cerros": "Valparaíso", "Reñaca": "Viña del Mar", "Playa Ancha": "Valparaíso"}
# Imprime sorted(set(sedes.values())) y luego "Equipos: <total>"
`,
    solution: `sedes = {"Los Cerros": "Valparaíso", "Reñaca": "Viña del Mar", "Playa Ancha": "Valparaíso"}
print(sorted(set(sedes.values())))
print(f"Equipos: {len(sedes)}")`,
    hints: [
      "Extrae los valores con `sedes.values()`, elimina repetidos con `set(...)` y ordena con `sorted(...)`.",
      "En la segunda línea usa `len(sedes)` dentro de una f-string.",
      "Código:\n```python\nprint(sorted(set(sedes.values())))\nprint(f\"Equipos: {len(sedes)}\")\n```"
    ],
    tests: [
      { label: "Tres equipos en dos comunas", vars: { sedes: { A: "Valparaíso", B: "Viña del Mar", C: "Valparaíso" } }, expectedLines: ["['Valparaíso', 'Viña del Mar']", "Equipos: 3"] },
      { label: "Diccionario vacío {} (borde)", vars: { sedes: {} }, expectedLines: ["[]", "Equipos: 0"] },
      { label: "Todos en la misma comuna", vars: { sedes: { A: "Quilpué", B: "Quilpué" } }, expectedLines: ["['Quilpué']", "Equipos: 2"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Mantén `sedes`." },
      { requireCalls: ["values", "set", "sorted", "len", "print"], message: "Usa `.values()`, `set()`, `sorted()`, `len()` y `print()`." }
    ]
  },

  "ej-6-6": {
    id: "ej-6-6",
    title: "Ejercicio 6-6: Limpiar cuentas de prueba sin RuntimeError",
    level: 3,
    description:
      "Dado el diccionario <code>cuentas</code>, elimina todas las claves que comiencen con <code>\"test_\"</code> iterando sobre una copia en lista <code>list(cuentas.keys())</code> (para evitar <code>RuntimeError</code>). Imprime al final la lista ordenada de claves restantes con <code>sorted(cuentas)</code>.",
    filename: "ejercicio_6_6.py",
    starterCode: `cuentas = {"camila": "ok", "test_1": "borrador", "diego": "ok", "test_2": "borrador"}
# Itera sobre list(cuentas.keys()), borra las que empiezan con "test_" e imprime sorted(cuentas)
`,
    solution: `cuentas = {"camila": "ok", "test_1": "borrador", "diego": "ok", "test_2": "borrador"}
for clave in list(cuentas.keys()):
    if clave.startswith("test_"):
        del cuentas[clave]
print(sorted(cuentas))`,
    hints: [
      "Usa `for clave in list(cuentas.keys()):` para congelar las claves antes de borrar.",
      "Comprueba `if clave.startswith(\"test_\"):` y elimina con `del cuentas[clave]`.",
      "Código:\n```python\nfor clave in list(cuentas.keys()):\n    if clave.startswith(\"test_\"):\n        del cuentas[clave]\nprint(sorted(cuentas))\n```"
    ],
    tests: [
      { label: "Mezcla de cuentas reales y test_", vars: { cuentas: { camila: "ok", test_1: "x", diego: "ok", test_2: "x" } }, expectedLines: ["['camila', 'diego']"] },
      { label: "Solo cuentas de prueba (queda vacío)", vars: { cuentas: { test_a: "x", test_b: "x" } }, expectedLines: ["[]"] },
      { label: "Sin cuentas de prueba", vars: { cuentas: { ana: "ok", luis: "ok" } }, expectedLines: ["['ana', 'luis']"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireIf: true, message: "Filtra con `if`." },
      { forbidTrivialIf: true, message: "No uses condiciones constantes." },
      { requireStatements: ["del"], message: "Usa `del` para eliminar cada clave de prueba." },
      { requireCalls: ["list", "keys", "sorted", "print"], message: "Congela claves con `list(cuentas.keys())` e imprime `sorted(cuentas)`." }
    ]
  },

  "ej-6-7": {
    id: "ej-6-7",
    title: "Ejercicio 6-7: Sumar ventas en una lista de diccionarios",
    level: 1,
    description:
      "Dada la lista de diccionarios <code>puestos</code> (cada uno con <code>\"nombre\"</code> y <code>\"ventas\"</code>), recórrela con <code>for</code> acumulando <code>total</code> e imprime <code>Total feria: $&lt;total&gt;</code>.",
    filename: "ejercicio_6_7.py",
    starterCode: `puestos = [
    {"nombre": "Verdulería", "ventas": 12000},
    {"nombre": "Panadería", "ventas": 8500},
]
total = 0
# Recorre puestos con for, suma puesto["ventas"] e imprime "Total feria: $<total>"
`,
    solution: `puestos = [
    {"nombre": "Verdulería", "ventas": 12000},
    {"nombre": "Panadería", "ventas": 8500},
]
total = 0
for puesto in puestos:
    total += puesto["ventas"]
print(f"Total feria: \${total}")`,
    hints: [
      "En cada vuelta de `for puesto in puestos:`, accede al monto con `puesto[\"ventas\"]`.",
      "Acumula con `total += puesto[\"ventas\"]` e imprime el total fuera del bucle.",
      "Código:\n```python\nfor puesto in puestos:\n    total += puesto[\"ventas\"]\nprint(f\"Total feria: ${total}\")\n```"
    ],
    tests: [
      { label: "Dos puestos ($20500)", vars: { puestos: [{ nombre: "A", ventas: 12000 }, { nombre: "B", ventas: 8500 }] }, expectedLines: ["Total feria: $20500"] },
      { label: "Lista vacía [] (borde $0)", vars: { puestos: [] }, expectedLines: ["Total feria: $0"] },
      { label: "Tres puestos", vars: { puestos: [{ nombre: "A", ventas: 1000 }, { nombre: "B", ventas: 2000 }, { nombre: "C", ventas: 3500 }] }, expectedLines: ["Total feria: $6500"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Recorre `puestos` con un bucle `for`." },
      { requireOps: ["Add"], message: "Acumula `total` con suma." },
      { forbidHardcoded: ["Total feria: $20500"], message: "No hardcodees el total." }
    ]
  },

  "ej-6-8": {
    id: "ej-6-8",
    title: "Ejercicio 6-8: Recorrer un diccionario de listas (pasillos de feria)",
    level: 2,
    description:
      "Dado el diccionario de listas <code>pasillos</code> (<code>{pasillo: [productos]}</code>), recórrelo en orden alfabético por clave usando <code>sorted(pasillos)</code> e imprime cada línea con formato <code>&lt;pasillo&gt;: &lt;cantidad&gt; productos</code>.",
    filename: "ejercicio_6_8.py",
    starterCode: `pasillos = {
    "frutas": ["palta", "uva", "tuna"],
    "pan": ["marraqueta", "hallulla"],
}
# Recorre sorted(pasillos) e imprime "<pasillo>: <len> productos"
`,
    solution: `pasillos = {
    "frutas": ["palta", "uva", "tuna"],
    "pan": ["marraqueta", "hallulla"],
}
for pasillo in sorted(pasillos):
    print(f"{pasillo}: {len(pasillos[pasillo])} productos")`,
    hints: [
      "Usa `for pasillo in sorted(pasillos):` para garantizar orden alfabético.",
      "Mide la lista interna de cada pasillo con `len(pasillos[pasillo])`.",
      "Código:\n```python\nfor pasillo in sorted(pasillos):\n    print(f\"{pasillo}: {len(pasillos[pasillo])} productos\")\n```"
    ],
    tests: [
      { label: "Dos pasillos con listas", vars: { pasillos: { pan: ["marraqueta", "hallulla"], frutas: ["palta", "uva", "tuna"] } }, expectedLines: ["frutas: 3 productos", "pan: 2 productos"] },
      { label: "Pasillo con lista vacía (borde 0)", vars: { pasillos: { lacteos: [] } }, expectedLines: ["lacteos: 0 productos"] },
      { label: "Tres pasillos", vars: { pasillos: { c: ["x"], a: ["x", "y"], b: [] } }, expectedLines: ["a: 2 productos", "b: 0 productos", "c: 1 productos"], hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa un bucle `for`." },
      { requireCalls: ["sorted", "len", "print"], message: "Usa `sorted()`, `len()` y `print()`." }
    ]
  },

  "ej-6-9": {
    id: "ej-6-9",
    title: "Ejercicio 6-9: Lectura segura encadenada en diccionario de diccionarios",
    level: 2,
    description:
      "Dado <code>pasajeros</code> (diccionario de diccionarios) y una clave <code>usuario</code>, usa <code>pasajeros.get(usuario, {}).get(\"comuna\", \"Desconocida\")</code> para imprimir <code>Comuna: &lt;valor&gt;</code> sin lanzar <code>KeyError</code>.",
    filename: "ejercicio_6_9.py",
    starterCode: `pasajeros = {
    "camila": {"comuna": "Valparaíso", "pase": "TNE"},
    "diego": {"pase": "Adulto"},
}
usuario = "camila"
# Usa doble .get() con {} como respaldo intermedio e imprime "Comuna: <valor>"
`,
    solution: `pasajeros = {
    "camila": {"comuna": "Valparaíso", "pase": "TNE"},
    "diego": {"pase": "Adulto"},
}
usuario = "camila"
comuna = pasajeros.get(usuario, {}).get("comuna", "Desconocida")
print(f"Comuna: {comuna}")`,
    hints: [
      "Encadena dos llamadas a `.get()`: la primera devuelve `{}` si falta `usuario`.",
      "La segunda busca `\"comuna\"` con respaldo `\"Desconocida\"`.",
      "Código:\n```python\ncomuna = pasajeros.get(usuario, {}).get(\"comuna\", \"Desconocida\")\nprint(f\"Comuna: {comuna}\")\n```"
    ],
    tests: [
      { label: "Usuario con comuna", vars: { usuario: "camila" }, expectedLines: ["Comuna: Valparaíso"] },
      { label: "Usuario sin clave comuna (borde)", vars: { usuario: "diego" }, expectedLines: ["Comuna: Desconocida"] },
      { label: "Usuario inexistente (borde)", vars: { usuario: "nadie" }, expectedLines: ["Comuna: Desconocida"], hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Usa diccionarios (incluyendo `{}` como respaldo)." },
      { requireCalls: ["get", "print"], message: "Usa `.get()` encadenado y `print()`." }
    ]
  },

  "ej-6-10": {
    id: "ej-6-10",
    title: "Ejercicio 6-10: Agrupar pedidos por comuna con .setdefault()",
    level: 2,
    description:
      "Dada la lista de tuplas <code>entregas</code> con pares <code>(comuna, cliente)</code>, agrupa los clientes en un diccionario <code>por_comuna = {}</code> usando <code>por_comuna.setdefault(comuna, []).append(cliente)</code>. Luego imprime cada comuna ordenada con <code>sorted(por_comuna)</code>: <code>&lt;comuna&gt;: &lt;lista&gt;</code>.",
    filename: "ejercicio_6_10.py",
    starterCode: `entregas = [("Valparaíso", "Ana"), ("Viña", "Luis"), ("Valparaíso", "Sofía")]
por_comuna = {}
# Agrupa usando for comuna, cliente in entregas: y por_comuna.setdefault(...)
`,
    solution: `entregas = [("Valparaíso", "Ana"), ("Viña", "Luis"), ("Valparaíso", "Sofía")]
por_comuna = {}
for comuna, cliente in entregas:
    por_comuna.setdefault(comuna, []).append(cliente)

for comuna in sorted(por_comuna):
    print(f"{comuna}: {por_comuna[comuna]}")`,
    hints: [
      "Desempaqueta `for comuna, cliente in entregas:` y llama a `por_comuna.setdefault(comuna, []).append(cliente)`.",
      "Después recorre `sorted(por_comuna)` e imprime `f\"{comuna}: {por_comuna[comuna]}\"`.",
      "Código:\n```python\nfor comuna, cliente in entregas:\n    por_comuna.setdefault(comuna, []).append(cliente)\n\nfor comuna in sorted(por_comuna):\n    print(f\"{comuna}: {por_comuna[comuna]}\")\n```"
    ],
    tests: [
      { label: "Dos comunas con agrupación", vars: { entregas: [["Valparaíso", "Ana"], ["Viña", "Luis"], ["Valparaíso", "Sofía"]] }, expectedLines: ["Valparaíso: ['Ana', 'Sofía']", "Viña: ['Luis']"] },
      { label: "Un solo envío", vars: { entregas: [["Quilpué", "Diego"]] }, expectedLines: ["Quilpué: ['Diego']"] },
      { label: "Lista vacía [] (sin salida)", vars: { entregas: [] }, expectedOutput: "", hidden: true }
    ],
    astChecks: [
      { requireDicts: true, message: "Inicia `por_comuna = {}`." },
      { requireLoops: ["for"], message: "Usa bucles `for`." },
      { requireCalls: ["setdefault", "append", "sorted", "print"], message: "Usa `.setdefault()`, `.append()`, `sorted()` y `print()`." }
    ]
  },

  "ej-6-11": {
    id: "ej-6-11",
    title: "Ejercicio 6-11: Ranking del campeonato ordenado por puntaje (sin lambda)",
    level: 3,
    description:
      "Dado el diccionario <code>tabla</code> (<code>{equipo: puntos}</code>), construye una lista <code>pares = []</code> con tuplas <code>(puntos, equipo)</code> usando <code>.items()</code> y recórrela ordenada de mayor a menor con <code>sorted(pares, reverse=True)</code> imprimiendo <code>&lt;equipo&gt;: &lt;puntos&gt; pts</code>.",
    filename: "ejercicio_6_11.py",
    starterCode: `tabla = {"Los Cerros": 18, "Playa Ancha": 24, "Reñaca": 21}
pares = []
# Llena pares con (puntos, equipo) y recórrelo con sorted(pares, reverse=True)
`,
    solution: `tabla = {"Los Cerros": 18, "Playa Ancha": 24, "Reñaca": 21}
pares = []
for equipo, puntos in tabla.items():
    pares.append((puntos, equipo))

for puntos, equipo in sorted(pares, reverse=True):
    print(f"{equipo}: {puntos} pts")`,
    hints: [
      "Recorre `tabla.items()` y guarda `(puntos, equipo)` en `pares` para que `sorted()` ordene por puntaje.",
      "Luego desempaqueta `for puntos, equipo in sorted(pares, reverse=True):` e imprime cada línea.",
      "Código:\n```python\nfor equipo, puntos in tabla.items():\n    pares.append((puntos, equipo))\n\nfor puntos, equipo in sorted(pares, reverse=True):\n    print(f\"{equipo}: {puntos} pts\")\n```"
    ],
    tests: [
      { label: "Tres equipos ordenados por puntaje descendente", vars: { tabla: { "Los Cerros": 18, "Playa Ancha": 24, "Reñaca": 21 } }, expectedLines: ["Playa Ancha: 24 pts", "Reñaca: 21 pts", "Los Cerros: 18 pts"] },
      { label: "Dos equipos", vars: { tabla: { A: 5, B: 12 } }, expectedLines: ["B: 12 pts", "A: 5 pts"] },
      { label: "Tabla vacía {} (sin salida)", vars: { tabla: {} }, expectedOutput: "", hidden: true }
    ],
    astChecks: [
      { requireLoops: ["for"], message: "Usa bucles `for`." },
      { requireTuples: true, message: "Usa tuplas `(puntos, equipo)`." },
      { requireCalls: ["items", "append", "sorted", "print"], message: "Usa `.items()`, `.append()`, `sorted()` y `print()`." },
      { requireKeywordCall: true, message: "Pasa `reverse=True` a `sorted()`." }
    ]
  },

  "ej-6-12": {
    id: "ej-6-12",
    title: "Ejercicio 6-12: Copia profunda con deepcopy() y verificación is vs ==",
    level: 3,
    description:
      "Dado el diccionario anidado <code>original</code> con una lista interna bajo <code>\"compras\"</code>, crea <code>clon = copy.deepcopy(original)</code>, agrega <code>\"palta\"</code> a <code>clon[\"compras\"]</code> e imprime exactamente tres líneas:<br>1) <code>Mismo objeto: False</code> (evaluando <code>clon is original</code>)<br>2) <code>Misma lista interna: False</code> (evaluando <code>clon['compras'] is original['compras']</code>)<br>3) <code>Original intacto: &lt;original['compras']&gt;</code>",
    filename: "ejercicio_6_12.py",
    starterCode: `import copy

original = {"cliente": "Camila", "compras": ["pan"]}
# Crea clon = copy.deepcopy(original), agrega "palta" a clon["compras"] e imprime las 3 líneas
`,
    solution: `import copy

original = {"cliente": "Camila", "compras": ["pan"]}
clon = copy.deepcopy(original)
clon["compras"].append("palta")

print(f"Mismo objeto: {clon is original}")
print(f"Misma lista interna: {clon['compras'] is original['compras']}")
print(f"Original intacto: {original['compras']}")`,
    hints: [
      "Si usas `original.copy()` en vez de `copy.deepcopy(original)`, la segunda línea dará `True` y corromperá `original['compras']`.",
      "Agrega `\"palta\"` con `clon[\"compras\"].append(\"palta\")` y evalúa identidad con el operador `is`.",
      "Código:\n```python\nclon = copy.deepcopy(original)\nclon[\"compras\"].append(\"palta\")\nprint(f\"Mismo objeto: {clon is original}\")\nprint(f\"Misma lista interna: {clon['compras'] is original['compras']}\")\nprint(f\"Original intacto: {original['compras']}\")\n```"
    ],
    tests: [
      { label: "Con lista ['pan'] el original queda intacto", vars: { original: { cliente: "Camila", compras: ["pan"] } }, expectedLines: ["Mismo objeto: False", "Misma lista interna: False", "Original intacto: ['pan']"] },
      { label: "Con lista vacía [] (borde)", vars: { original: { cliente: "Diego", compras: [] } }, expectedLines: ["Mismo objeto: False", "Misma lista interna: False", "Original intacto: []"] },
      { label: "Con dos ítems previos", vars: { original: { cliente: "Sofía", compras: ["té", "queso"] } }, expectedLines: ["Mismo objeto: False", "Misma lista interna: False", "Original intacto: ['té', 'queso']"], hidden: true }
    ],
    astChecks: [
      { requireImports: ["copy"], message: "Mantén `import copy`." },
      { requireCalls: ["deepcopy", "append", "print"], message: "Usa `copy.deepcopy()`, `.append()` y `print()`." },
      { requireCmpOps: ["Is"], message: "Verifica identidad con el operador `is`." },
      { forbidHardcoded: ["Mismo objeto: False", "Misma lista interna: False"], message: "No escribas False a mano; evalúa `is`." }
    ]
  },

  "ej-7-1": {
    id: "ej-7-1",
    level: 1,
    title: "Ejercicio 7-1: Pedido de empanada en el kiosco",
    description:
      "Pregunta al cliente qué sabor de empanada desea usando <code>input()</code>, limpia espacios y pasa a minúsculas con <code>.strip().lower()</code>, e imprime exactamente <code>Preparando tu empanada de &lt;sabor&gt;.</code>.",
    filename: "ejercicio_7_1.py",
    starterCode: `# Pide el sabor con input(), límpialo con .strip().lower() e imprime el mensaje
`,
    solution: `sabor = input("¿Qué sabor de empanada deseas? ").strip().lower()
print(f"Preparando tu empanada de {sabor}.")`,
    hints: [
      "Guarda el resultado de `input(...)` en una variable llamada `sabor`.",
      "Encadena `.strip().lower()` sobre `input(...)` para quitar espacios extra y normalizar mayúsculas.",
      "Usa una f-string: `print(f\"Preparando tu empanada de {sabor}.\")`."
    ],
    tests: [
      {
        label: "Sabor típico (pino)",
        inputs: ["pino"],
        regex: "(?:^|[\\r\\n])Preparando\\ tu\\ empanada\\ de\\ pino\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: espacios extra y mayúsculas",
        inputs: ["  Queso  "],
        regex: "(?:^|[\\r\\n])Preparando\\ tu\\ empanada\\ de\\ queso\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto (napolitana)",
        inputs: ["napolitana"],
        regex: "(?:^|[\\r\\n])Preparando\\ tu\\ empanada\\ de\\ napolitana\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireCalls: ["input", "print"], message: "Debes usar `input()` y `print()`." },
      { requireInputUsed: true, message: "Usa realmente el valor devuelto por `input()`." }
    ]
  },

  "ej-7-2": {
    id: "ej-7-2",
    level: 2,
    title: "Ejercicio 7-2: Reserva de mesa en la picada",
    description:
      "Pide cuántas personas vienen a almorzar usando <code>int(input())</code>. Si son <strong>más de 8</strong>, imprime <code>Deberán esperar por una mesa grande.</code>; en caso contrario (8 o menos), imprime <code>Tu mesa está lista.</code>.",
    filename: "ejercicio_7_2.py",
    starterCode: `# Lee la cantidad de personas con int(input()) y usa if-else para > 8
`,
    solution: `personas = int(input("¿Cuántas personas vienen? "))
if personas > 8:
    print("Deberán esperar por una mesa grande.")
else:
    print("Tu mesa está lista.")`,
    hints: [
      "Recuerda convertir la entrada a entero con `int(input(...))` antes de comparar con `8`.",
      "Usa `if personas > 8:` para el caso de espera y `else:` para 8 o menos.",
      "Verifica que el texto impreso coincida letra por letra con el enunciado."
    ],
    tests: [
      {
        label: "Grupo grande (10 personas)",
        inputs: ["10"],
        regex: "(?:^|[\\r\\n])Deber\u00e1n\\ esperar\\ por\\ una\\ mesa\\ grande\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde exacto (8 personas -> mesa lista)",
        inputs: ["8"],
        regex: "(?:^|[\\r\\n])Tu\\ mesa\\ est\u00e1\\ lista\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto (4 personas)",
        inputs: ["4"],
        regex: "(?:^|[\\r\\n])Tu\\ mesa\\ est\u00e1\\ lista\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireCalls: ["input", "int", "print"], message: "Usa `int(input())` y `print()`." },
      { requireInputUsed: true, message: "Usa el valor leído con `input()`." },
      { requireIf: true, message: "Usa `if-else` para decidir el mensaje." },
      { forbidTrivialIf: true, message: "La condición del `if` debe evaluar la variable leída, no una constante." }
    ]
  },

  "ej-7-3": {
    id: "ej-7-3",
    level: 3,
    title: "Ejercicio 7-3: Boleto con cupón cada 10 clientes",
    description:
      "Pide un número de turno entero con <code>int(input())</code> y usa el operador módulo (<code>%</code>) para comprobar si es múltiplo de 10. Imprime <code>&lt;numero&gt; gana cupón</code> si el resto es 0, o <code>&lt;numero&gt; sin cupón</code> en caso contrario.",
    filename: "ejercicio_7_3.py",
    starterCode: `# Lee el número de turno con int(input()) y evalúa numero % 10 == 0
`,
    solution: `numero = int(input("Número de turno: "))
if numero % 10 == 0:
    print(f"{numero} gana cupón")
else:
    print(f"{numero} sin cupón")`,
    hints: [
      "Convierte la entrada con `numero = int(input(...))`.",
      "Un entero es múltiplo de 10 cuando `numero % 10 == 0`.",
      "Imprime `f\"{numero} gana cupón\"` en la rama `if` y `f\"{numero} sin cupón\"` en el `else`."
    ],
    tests: [
      {
        label: "Múltiplo de 10 (30)",
        inputs: ["30"],
        regex: "(?:^|[\\r\\n])30\\ gana\\ cup\u00f3n(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde (0 es múltiplo de 10)",
        inputs: ["0"],
        regex: "(?:^|[\\r\\n])0\\ gana\\ cup\u00f3n(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto (27 no es múltiplo)",
        inputs: ["27"],
        regex: "(?:^|[\\r\\n])27\\ sin\\ cup\u00f3n(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireCalls: ["input", "int", "print"], message: "Usa `int(input())` y `print()`." },
      { requireInputUsed: true, message: "Usa la entrada leída con `input()`." },
      { requireOps: ["Mod"], message: "Usa el operador `%` para comprobar el resto." },
      { requireIf: true, message: "Usa `if-else` para decidir el resultado." },
      { forbidTrivialIf: true, message: "Evita condiciones constantes en el `if`." }
    ]
  },

  "ej-7-4": {
    id: "ej-7-4",
    level: 1,
    title: "Ejercicio 7-4: Comanda de empanadas con centinela",
    description:
      "Usa un bucle <code>while</code> para pedir rellenos de empanada con <code>input().strip().lower()</code> hasta que el usuario escriba <code>'fin'</code>. Por cada relleno válido imprime <code>Agregado: &lt;relleno&gt;</code> y al terminar imprime <code>Comanda cerrada.</code>.",
    filename: "ejercicio_7_4.py",
    starterCode: `# Pide rellenos en un while hasta recibir 'fin'
`,
    solution: `relleno = ""
while relleno != "fin":
    relleno = input("Relleno (o 'fin'): ").strip().lower()
    if relleno != "fin" and relleno != "":
        print(f"Agregado: {relleno}")

print("Comanda cerrada.")`,
    hints: [
      "Inicializa `relleno = \"\"` antes del bucle `while relleno != \"fin\":`.",
      "Dentro del bucle lee `relleno = input(...).strip().lower()` y comprueba `if relleno != \"fin\":` antes de imprimir.",
      "Coloca `print(\"Comanda cerrada.\")` fuera de la sangría del `while`."
    ],
    tests: [
      {
        label: "Dos rellenos y cierre con fin",
        inputs: ["pino", "queso", "fin"],
        regex: "(?:^|[\\r\\n])Agregado:\\ pino[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Agregado:\\ queso[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Comanda\\ cerrada\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: cierre inmediato con fin",
        inputs: ["fin"],
        regex: "(?:^|[\\r\\n])Comanda\\ cerrada\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto con mayúsculas y espacios",
        inputs: ["  Choclo ", "Camarón", "FIN"],
        regex: "(?:^|[\\r\\n])Agregado:\\ choclo[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Agregado:\\ camar\u00f3n[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Comanda\\ cerrada\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Debes usar un bucle `while`." },
      { requireCalls: ["input", "print"], message: "Usa `input()` y `print()`." },
      { requireInputUsed: true, message: "Procesa la entrada leída con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Si usas `while True:`, incluye un `break` alcanzable." }
    ]
  },

  "ej-7-5": {
    id: "ej-7-5",
    level: 2,
    title: "Ejercicio 7-5: Boletería de teatro por edad",
    description:
      "En un bucle <code>while</code>, pide la edad (o <code>'fin'</code> para cerrar). Convierte cada edad con <code>int()</code> e imprime: <code>Gratis ($0)</code> si es menor de 3, <code>Entrada: $3000</code> si está entre 3 y 12 inclusive, o <code>Entrada: $5000</code> si es mayor de 12.",
    filename: "ejercicio_7_5.py",
    starterCode: `# Usa while para leer edades hasta 'fin' e imprimir la tarifa correspondiente
`,
    solution: `while True:
    entrada = input("Edad (o 'fin'): ").strip().lower()
    if entrada == "fin":
        break
    edad = int(entrada)
    if edad < 3:
        print("Gratis ($0)")
    elif edad <= 12:
        print("Entrada: $3000")
    else:
        print("Entrada: $5000")`,
    hints: [
      "Comprueba `if entrada == \"fin\": break` antes de convertir con `int(entrada)`.",
      "Usa `if edad < 3:`, `elif edad <= 12:` y `else:` para cubrir los tres tramos.",
      "Verifica los bordes exactos: 3 y 12 corresponden a `Entrada: $3000`."
    ],
    tests: [
      {
        label: "Edades en los tres tramos (2, 8, 25)",
        inputs: ["2", "8", "25", "fin"],
        regex: "(?:^|[\\r\\n])Gratis\\ \\(\\$0\\)[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Entrada:\\ \\$3000[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Entrada:\\ \\$5000(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: límites exactos 3 y 12",
        inputs: ["3", "12", "fin"],
        regex: "(?:^|[\\r\\n])Entrada:\\ \\$3000[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Entrada:\\ \\$3000(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto (0 y 13)",
        inputs: ["0", "13", "fin"],
        regex: "(?:^|[\\r\\n])Gratis\\ \\(\\$0\\)[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Entrada:\\ \\$5000(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireElif: true, message: "Usa `if-elif-else` para las tres tarifas." },
      { requireCalls: ["input", "int", "print"], message: "Usa `input()`, `int()` y `print()`." },
      { requireInputUsed: true, message: "Usa el valor leído con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Todo `while True:` debe tener una salida con `break`." }
    ]
  },

  "ej-7-6": {
    id: "ej-7-6",
    level: 2,
    title: "Ejercicio 7-6: Validación de clave con break y límite de intentos",
    description:
      "Usa un bucle <code>while</code> con <code>break</code> para pedir una clave con <code>input().strip().lower()</code> (máximo 3 intentos). Si escribe <code>'fin'</code>, imprime <code>Operación cancelada.</code> y sal; si acierta <code>'4321'</code>, imprime <code>Acceso concedido.</code> y sal; si agota los 3 intentos sin acertar, imprime <code>Cuenta bloqueada.</code>.",
    filename: "ejercicio_7_6.py",
    starterCode: `# Controla máximo 3 intentos con while, contador y break
`,
    solution: `intentos = 0
while intentos < 3:
    clave = input("Clave (o 'fin'): ").strip().lower()
    if clave == "fin":
        print("Operación cancelada.")
        break
    intentos += 1
    if clave == "4321":
        print("Acceso concedido.")
        break
else:
    print("Cuenta bloqueada.")`,
    hints: [
      "Lleva un contador `intentos = 0` y repite `while intentos < 3:`.",
      "Si `clave == \"fin\"`, imprime `Operación cancelada.` y ejecuta `break`; si `clave == \"4321\"`, imprime `Acceso concedido.` y ejecuta `break`.",
      "Si se completan 3 intentos sin acertar (con bandera `acceso = False` o `else:` del `while`), imprime `Cuenta bloqueada.`."
    ],
    tests: [
      {
        label: "Acierta en el segundo intento",
        inputs: ["0000", "4321"],
        regex: "(?:^|[\\r\\n])Acceso\\ concedido\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: cancela de inmediato con fin",
        inputs: ["fin"],
        regex: "(?:^|[\\r\\n])Operaci\u00f3n\\ cancelada\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: agota los 3 intentos",
        inputs: ["1111", "2222", "3333"],
        regex: "(?:^|[\\r\\n])Cuenta\\ bloqueada\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireBreak: true, message: "Usa `break` para salir al acertar o cancelar." },
      { requireCalls: ["input", "print"], message: "Usa `input()` y `print()`." },
      { requireInputUsed: true, message: "Usa la clave leída con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Asegura una condición de salida alcanzable." }
    ]
  },

  "ej-7-7": {
    id: "ej-7-7",
    level: 3,
    title: "Ejercicio 7-7: Domar el bucle infinito con tope por teclado",
    description:
      "Lee un entero <code>limite = int(input())</code> y corrige el bucle <code>while</code> para que imprima los números del <code>1</code> hasta <code>limite</code> (uno por línea) sin caer en bucle infinito, y luego imprima <code>Fin</code>. Agrega un comentario <code>#</code> explicando qué pasaría si faltara <code>x += 1</code>.",
    filename: "ejercicio_7_7.py",
    starterCode: `limite = int(input("Contar hasta: "))
x = 1
while x <= limite:
    break  # Reemplaza este break por print(x) y la actualización de x, y agrega tu comentario #
`,
    solution: `# Sin x += 1, x siempre valdría 1 y x <= limite crearía un bucle infinito
limite = int(input("Contar hasta: "))
x = 1
while x <= limite:
    print(x)
    x += 1
print("Fin")`,
    hints: [
      "Quita el `break` del código inicial y escribe `print(x)` seguido de `x += 1`.",
      "Después del bucle (sin sangría), agrega `print(\"Fin\")` para cerrar incluso cuando `limite` es `0`.",
      "Deja un comentario con `#` explicando por qué omitir `x += 1` provoca un bucle infinito."
    ],
    tests: [
      {
        label: "Cuenta de 1 a 3 y cierra con Fin",
        inputs: ["3"],
        regex: "(?:^|[\\r\\n])1[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?2[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?3[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Fin(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: límite 0 (0 vueltas)",
        inputs: ["0"],
        regex: "(?:^|[\\r\\n])Fin(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: límite 5",
        inputs: ["5"],
        regex: "(?:^|[\\r\\n])1[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?2[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?3[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?4[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?5[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Fin(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Mantén el bucle `while`." },
      { requireCalls: ["input", "int", "print"], message: "Usa `int(input())` y `print()`." },
      { requireInputUsed: true, message: "Usa el límite leído con `input()`." },
      { requireComment: true, message: "Explica en un comentario `#` por qué faltaba condición de progreso." },
      { forbidInfiniteWhileTrue: true, message: "No dejes un `while True:` sin salida." }
    ]
  },

  "ej-7-8": {
    id: "ej-7-8",
    level: 1,
    title: "Ejercicio 7-8: Cola de sanguchería con while y pop()",
    description:
      "Recibes una lista <code>pedidos</code>. Usa <code>while pedidos:</code> junto con <code>pedidos.pop()</code> y <code>terminados.append()</code> para preparar cada sándwich imprimiendo <code>Preparado: &lt;pedido&gt;</code> y al final <code>Total preparados: &lt;n&gt;</code>.",
    filename: "ejercicio_7_8.py",
    starterCode: `pedidos = ["churrasco", "barros luco", "lomito"]
terminados = []
# Usa while pedidos:, pop() y append() para vaciar la cola
`,
    solution: `pedidos = ["churrasco", "barros luco", "lomito"]
terminados = []

while pedidos:
    actual = pedidos.pop()
    print(f"Preparado: {actual}")
    terminados.append(actual)

print(f"Total preparados: {len(terminados)}")`,
    hints: [
      "Escribe `while pedidos:` para repetir mientras queden elementos en la cola.",
      "Extrae cada elemento con `actual = pedidos.pop()`, imprímelo y agrégalo con `terminados.append(actual)`.",
      "Fuera del bucle imprime `f\"Total preparados: {len(terminados)}\"`."
    ],
    tests: [
      {
        label: "Cola típica de 3 sándwiches",
        vars: { pedidos: ["churrasco", "barros luco", "lomito"] },
        expectedLines: [
          "Preparado: lomito",
          "Preparado: barros luco",
          "Preparado: churrasco",
          "Total preparados: 3"
        ]
      },
      {
        label: "Caso borde: un solo pedido",
        vars: { pedidos: ["chacarero"] },
        expectedLines: ["Preparado: chacarero", "Total preparados: 1"]
      },
      {
        label: "Caso oculto: 2 pedidos distintos",
        vars: { pedidos: ["ave palta", "mechada"] },
        expectedLines: ["Preparado: mechada", "Preparado: ave palta", "Total preparados: 2"],
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireCalls: ["pop", "append", "print"], message: "Usa `pop()`, `append()` y `print()`." }
    ]
  },

  "ej-7-9": {
    id: "ej-7-9",
    level: 2,
    title: "Ejercicio 7-9: Sin humitas en la picada",
    description:
      "Recibes una lista <code>pedidos</code> que puede contener <code>'humita'</code> varias veces (incluso seguidas). Elimina todas las apariciones usando <code>while 'humita' in pedidos:</code> y <code>pedidos.remove('humita')</code>, e imprime <code>Disponibles: &lt;lista&gt;</code>.",
    filename: "ejercicio_7_9.py",
    starterCode: `pedidos = ["empanada", "humita", "pastel", "humita", "jugo", "humita"]
# Elimina todas las 'humita' con while y remove(), e imprime la lista resultante
`,
    solution: `pedidos = ["empanada", "humita", "pastel", "humita", "jugo", "humita"]

while "humita" in pedidos:
    pedidos.remove("humita")

print("Disponibles:", pedidos)`,
    hints: [
      "Una sola llamada a `.remove()` borra solo la primera coincidencia.",
      "Envuelve la eliminación en `while \"humita\" in pedidos:` para purgarlas todas.",
      "Al salir del bucle, imprime `print(\"Disponibles:\", pedidos)`."
    ],
    tests: [
      {
        label: "Elimina 3 apariciones repartidas",
        vars: { pedidos: ["empanada", "humita", "pastel", "humita", "jugo", "humita"] },
        expectedLines: ["Disponibles: ['empanada', 'pastel', 'jugo']"]
      },
      {
        label: "Caso borde: lista sin humitas",
        vars: { pedidos: ["empanada", "jugo"] },
        expectedLines: ["Disponibles: ['empanada', 'jugo']"]
      },
      {
        label: "Caso oculto: humitas consecutivas",
        vars: { pedidos: ["humita", "humita", "pastel"] },
        expectedLines: ["Disponibles: ['pastel']"],
        hidden: true
      }
    ],
    astChecks: [
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireCalls: ["remove", "print"], message: "Usa `remove()` y `print()`." }
    ]
  },

  "ej-7-10": {
    id: "ej-7-10",
    level: 3,
    title: "Ejercicio 7-10: Encuesta de destinos latinoamericanos",
    description:
      "Crea una encuesta con un diccionario <code>respuestas = {}</code> y un bucle <code>while</code>: en cada vuelta lee <code>nombre</code> y <code>destino</code> con <code>input().strip()</code>, guárdalos en <code>respuestas[nombre] = destino</code> y pregunta si continúa (<code>'si'</code>/<code>'no'</code>). Al finalizar, imprime cada par como <code>&lt;nombre&gt; -&gt; &lt;destino&gt;</code>.",
    filename: "ejercicio_7_10.py",
    starterCode: `respuestas = {}
# Usa while, input() y el diccionario para registrar nombre -> destino
`,
    solution: `respuestas = {}
activo = True

while activo:
    nombre = input("Nombre: ").strip()
    destino = input("Destino: ").strip()
    respuestas[nombre] = destino
    seguir = input("¿Otra persona? (si/no): ").strip().lower()
    if seguir == "no":
        activo = False

for nombre, destino in respuestas.items():
    print(f"{nombre} -> {destino}")`,
    hints: [
      "Usa una bandera `activo = True` y detén el ciclo cuando `seguir.strip().lower() == \"no\"`.",
      "Guarda cada respuesta limpia con `respuestas[nombre] = destino`.",
      "Al salir del `while`, recorre `for nombre, destino in respuestas.items():` e imprime `f\"{nombre} -> {destino}\"`."
    ],
    tests: [
      {
        label: "Registra dos participantes",
        inputs: ["Sofía", "Valdivia", "si", "Mateo", "Cusco", "no"],
        regex: "(?:^|[\\r\\n])Sof\u00eda\\ \\->\\ Valdivia[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Mateo\\ \\->\\ Cusco(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: espacios extra y NO en mayúsculas",
        inputs: ["  Ana  ", "  Bariloche  ", "NO"],
        regex: "(?:^|[\\r\\n])Ana\\ \\->\\ Bariloche(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: nombre repetido actualiza destino",
        inputs: ["Luis", "Lima", "si", "Luis", "Quito", "no"],
        regex: "(?:^|[\\r\\n])Luis\\ \\->\\ Quito(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDicts: true, message: "Usa un diccionario `{}`." },
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireCalls: ["input", "print"], message: "Usa `input()` y `print()`." },
      { requireInputUsed: true, message: "Usa las entradas leídas con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Garantiza una condición de salida alcanzable." }
    ]
  },

  "ej-m6-p2-1": {
    id: "ej-m6-p2-1",
    level: 1,
    title: "Proyecto 2 · Etapa 1: Consulta y cobro de un producto",
    description:
      "Usando el diccionario <code>catalogo</code>, lee un producto con <code>input().strip().lower()</code>. Si está en <code>catalogo</code>, lee la cantidad con <code>int(input())</code> e imprime <code>&lt;cantidad&gt; x &lt;producto&gt; = $&lt;subtotal&gt;</code>; si no existe, imprime <code>No disponible: &lt;producto&gt;</code> sin pedir cantidad.",
    filename: "kiosco_etapa_1.py",
    starterCode: `catalogo = {
    "cafe": 1200,
    "empanada": 1800,
    "jugo": 1500,
    "galleta": 900
}
# Lee producto, valida si está en catalogo, luego lee cantidad y muestra el subtotal
`,
    solution: `catalogo = {
    "cafe": 1200,
    "empanada": 1800,
    "jugo": 1500,
    "galleta": 900
}

producto = input("Producto: ").strip().lower()
if producto in catalogo:
    cantidad = int(input("Cantidad: "))
    subtotal = catalogo[producto] * cantidad
    print(f"{cantidad} x {producto} = \${subtotal}")
else:
    print(f"No disponible: {producto}")`,
    hints: [
      "Normaliza el nombre con `producto = input(\"Producto: \").strip().lower()`.",
      "Comprueba `if producto in catalogo:` antes de llamar a `int(input(\"Cantidad: \"))`.",
      "Multiplica `catalogo[producto] * cantidad` e imprime `f\"{cantidad} x {producto} = \${subtotal}\"`."
    ],
    tests: [
      {
        label: "Producto válido (2 empanadas)",
        inputs: ["empanada", "2"],
        regex: "(?:^|[\\r\\n])2\\ x\\ empanada\\ =\\ \\$3600(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: producto fuera de catálogo",
        inputs: ["helado"],
        regex: "(?:^|[\\r\\n])No\\ disponible:\\ helado(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: mayúsculas y espacios",
        inputs: ["  CAFE  ", "3"],
        regex: "(?:^|[\\r\\n])3\\ x\\ cafe\\ =\\ \\$3600(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDicts: true, message: "Usa el diccionario `catalogo`." },
      { requireIf: true, message: "Valida con `if` si el producto existe en `catalogo`." },
      { requireCalls: ["input", "int", "print"], message: "Usa `input()`, `int()` y `print()`." },
      { requireInputUsed: true, message: "Usa los datos leídos con `input()`." },
      { forbidTrivialIf: true, message: "La condición debe evaluar el producto ingresado." }
    ]
  },

  "ej-m6-p2-2": {
    id: "ej-m6-p2-2",
    level: 2,
    title: "Proyecto 2 · Etapa 2: Carrito con bucle while y centinela",
    description:
      "Envuelve la lectura de productos en un bucle <code>while</code> hasta recibir <code>'fin'</code>. Si un producto no existe en <code>catalogo</code>, imprime <code>No disponible: &lt;producto&gt;</code> y continúa pidiendo; si existe, agrégalo a la lista <code>carrito</code> y suma su precio a <code>subtotal</code>. Al salir imprime <code>Items: &lt;n&gt; | Subtotal: $&lt;subtotal&gt;</code>.",
    filename: "kiosco_etapa_2.py",
    starterCode: `catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = []
subtotal = 0
# Lee productos en un while hasta 'fin', valida con catalogo y acumula en carrito y subtotal
`,
    solution: `catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = []
subtotal = 0

while True:
    producto = input("Producto (o 'fin'): ").strip().lower()
    if producto == "fin":
        break
    if producto not in catalogo:
        print(f"No disponible: {producto}")
        continue
    carrito.append(producto)
    subtotal += catalogo[producto]

print(f"Items: {len(carrito)} | Subtotal: \${subtotal}")`,
    hints: [
      "Comprueba `if producto == \"fin\": break` al principio de cada vuelta del `while`.",
      "Si `producto not in catalogo`, imprime `f\"No disponible: {producto}\"` y usa `continue`.",
      "Agrega los válidos con `carrito.append(producto)` y acumula `subtotal += catalogo[producto]`."
    ],
    tests: [
      {
        label: "Compra típica de 2 productos",
        inputs: ["cafe", "empanada", "fin"],
        regex: "(?:^|[\\r\\n])Items:\\ 2\\ \\|\\ Subtotal:\\ \\$3000(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: carrito vacío (fin inmediato)",
        inputs: ["fin"],
        regex: "(?:^|[\\r\\n])Items:\\ 0\\ \\|\\ Subtotal:\\ \\$0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: mezcla producto inválido y válidos",
        inputs: ["jugo", "te", "galleta", "fin"],
        regex: "(?:^|[\\r\\n])No\\ disponible:\\ te[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Items:\\ 2\\ \\|\\ Subtotal:\\ \\$2400(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDicts: true, message: "Usa el diccionario `catalogo`." },
      { requireLists: true, message: "Usa la lista `carrito`." },
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireCalls: ["input", "append", "print"], message: "Usa `input()`, `append()` y `print()`." },
      { requireInputUsed: true, message: "Procesa los productos ingresados con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Incluye un `break` alcanzable al leer `'fin'`." }
    ]
  },

  "ej-m6-p2-3": {
    id: "ej-m6-p2-3",
    level: 3,
    title: "Proyecto 2 · Etapa 3: Cajero completo con cantidades y descuento",
    description:
      "Construye el cajero completo: en un <code>while</code> lee <code>producto</code> hasta <code>'fin'</code>. Si no existe en <code>catalogo</code>, imprime <code>No disponible: &lt;producto&gt;</code> y continúa; si existe, lee <code>cantidad = int(input())</code>, acumula unidades en el diccionario <code>carrito</code> y suma al <code>subtotal</code>. Al cerrar, aplica 10 % de descuento entero (<code>subtotal * 10 // 100</code>) si <code>subtotal &gt;= 5000</code> e imprime en 4 líneas: <code>Unidades: ...</code>, <code>Subtotal: $...</code>, <code>Descuento: $...</code> y <code>Total: $...</code>.",
    filename: "kiosco_etapa_3.py",
    starterCode: `catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = {}
subtotal = 0
# Implementa el ciclo de caja multi-vuelta, el descuento del 10% desde $5000 y el resumen final
`,
    solution: `catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = {}
subtotal = 0

while True:
    producto = input("Producto (o 'fin'): ").strip().lower()
    if producto == "fin":
        break
    if producto not in catalogo:
        print(f"No disponible: {producto}")
        continue
    cantidad = int(input("Cantidad: "))
    carrito[producto] = carrito.get(producto, 0) + cantidad
    subtotal += catalogo[producto] * cantidad

if subtotal >= 5000:
    descuento = subtotal * 10 // 100
else:
    descuento = 0

total = subtotal - descuento
unidades = sum(carrito.values())
print(f"Unidades: {unidades}")
print(f"Subtotal: \${subtotal}")
print(f"Descuento: \${descuento}")
print(f"Total: \${total}")`,
    hints: [
      "Valida `if producto not in catalogo:` antes de pedir la cantidad con `int(input())`.",
      "Acumula productos repetidos con `carrito[producto] = carrito.get(producto, 0) + cantidad`.",
      "Fuera del bucle calcula `descuento = subtotal * 10 // 100` cuando `subtotal >= 5000` (o `0` en caso contrario) y suma unidades con `sum(carrito.values())`."
    ],
    tests: [
      {
        label: "Compra con descuento (>= $5000)",
        inputs: ["empanada", "2", "cafe", "2", "fin"],
        regex: "(?:^|[\\r\\n])Unidades:\\ 4[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Subtotal:\\ \\$6000[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Descuento:\\ \\$600[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Total:\\ \\$5400(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: producto desconocido y compra sin descuento",
        inputs: ["helado", "galleta", "2", "fin"],
        regex: "(?:^|[\\r\\n])No\\ disponible:\\ helado[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Unidades:\\ 2[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Subtotal:\\ \\$1800[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Descuento:\\ \\$0[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Total:\\ \\$1800(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: mismo producto pedido dos veces",
        inputs: ["empanada", "2", "empanada", "1", "fin"],
        regex: "(?:^|[\\r\\n])Unidades:\\ 3[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Subtotal:\\ \\$5400[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Descuento:\\ \\$540[\\r\\n]+(?:[\\s\\S]*?[\\r\\n]+)?Total:\\ \\$4860(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDicts: true, message: "Usa diccionarios para `catalogo` y `carrito`." },
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireIf: true, message: "Usa `if` para validar productos y calcular el descuento." },
      { requireCalls: ["input", "int", "print"], message: "Usa `input()`, `int()` y `print()`." },
      { requireInputUsed: true, message: "Usa las entradas reales leídas con `input()`." },
      { forbidInfiniteWhileTrue: true, message: "Asegura una salida alcanzable en el `while`." }
    ]
  },

  "ej-8-1": {
    id: "ej-8-1",
    level: 1,
    title: "Ejercicio 8-1: Aviso de feria con función",
    description:
      "Define una función <code>mostrar_mensaje(tema=\"funciones\")</code> con docstring que imprima <code>Hoy practico &lt;tema&gt; en Python.</code> y llámala al menos una vez al final del archivo.",
    filename: "ejercicio_8_1.py",
    starterCode: `# Define mostrar_mensaje(tema="funciones") con docstring y llámala debajo
`,
    solution: `def mostrar_mensaje(tema="funciones"):
    """Imprime el tema que estoy practicando en este módulo."""
    print(f"Hoy practico {tema} en Python.")

mostrar_mensaje()`,
    hints: [
      "Usa `def mostrar_mensaje(tema=\"funciones\"):` y agrega un docstring `\"\"\"...\"\"\"` en la primera línea.",
      "Dentro del cuerpo imprime `f\"Hoy practico {tema} en Python.\"` usando el parámetro `tema`.",
      "Agrega una llamada `mostrar_mensaje()` al final del archivo (fuera del `def`)."
    ],
    tests: [
      {
        label: "Llamada con valor por defecto",
        appendCode: 'print("__T__", end="")\nmostrar_mensaje()',
        regex: "(?:^|[\\r\\n])__T__Hoy practico funciones en Python\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: tema con una sola palabra",
        appendCode: 'print("__T__", end="")\nmostrar_mensaje("listas")',
        regex: "(?:^|[\\r\\n])__T__Hoy practico listas en Python\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: tema compuesto",
        appendCode: 'print("__T__", end="")\nmostrar_mensaje("módulos propios")',
        regex: "(?:^|[\\r\\n])__T__Hoy practico módulos propios en Python\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["mostrar_mensaje"], message: "Debes definir la función `mostrar_mensaje`." },
      { requireDefParams: { mostrar_mensaje: 1 }, message: "`mostrar_mensaje` debe recibir exactamente 1 parámetro (`tema`)." },
      { requireParamsUsed: true, message: "Usa el parámetro `tema` dentro de la función." },
      { requireDefCalled: ["mostrar_mensaje"], message: "Llama a `mostrar_mensaje()` al menos una vez." },
      { requireDocstring: true, message: "Incluye un docstring `\"\"\"...\"\"\"`." }
    ]
  },

  "ej-8-2": {
    id: "ej-8-2",
    level: 2,
    title: "Ejercicio 8-2: Saludo de biblioteca con parámetro",
    description:
      "Escribe una función <code>libro_favorito(titulo)</code> que imprima <code>Recomendación del día: &lt;titulo&gt;.</code> usando el parámetro recibido, y llámala con un título de ejemplo.",
    filename: "ejercicio_8_2.py",
    starterCode: `# Define libro_favorito(titulo) e imprímelo usando el parámetro
`,
    solution: `def libro_favorito(titulo):
    """Imprime una recomendación literaria con el título dado."""
    print(f"Recomendación del día: {titulo}.")

libro_favorito("Pedro Páramo")`,
    hints: [
      "Declara `def libro_favorito(titulo):` con exactamente un parámetro.",
      "Imprime `f\"Recomendación del día: {titulo}.\"` sin escribir el título fijo dentro de la función.",
      "Invoca `libro_favorito(\"Pedro Páramo\")` debajo de la definición."
    ],
    tests: [
      {
        label: "Título típico (Pedro Páramo)",
        appendCode: 'print("__T__", end="")\nlibro_favorito("Pedro Páramo")',
        regex: "(?:^|[\\r\\n])__T__Recomendación del día: Pedro Páramo\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: título corto",
        appendCode: 'print("__T__", end="")\nlibro_favorito("Ficciones")',
        regex: "(?:^|[\\r\\n])__T__Recomendación del día: Ficciones\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: título largo",
        appendCode: 'print("__T__", end="")\nlibro_favorito("La casa de los espíritus")',
        regex: "(?:^|[\\r\\n])__T__Recomendación del día: La casa de los espíritus\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["libro_favorito"], message: "Define la función `libro_favorito`." },
      { requireDefParams: { libro_favorito: 1 }, message: "`libro_favorito` debe tener 1 parámetro (`titulo`)." },
      { requireParamsUsed: true, message: "Usa el parámetro `titulo` dentro del cuerpo." },
      { requireDefCalled: ["libro_favorito"], message: "Llama a `libro_favorito(...)` en tu código." }
    ]
  },

  "ej-8-3": {
    id: "ej-8-3",
    level: 1,
    title: "Ejercicio 8-3: Etiqueta de polera (posicional y keyword)",
    description:
      "Crea <code>hacer_camiseta(talla, mensaje)</code> que imprima <code>Talla &lt;talla&gt;: &lt;mensaje&gt;</code>. Llámala una vez con argumentos posicionales y otra con argumentos con nombre (<code>talla=...</code>, <code>mensaje=...</code>).",
    filename: "ejercicio_8_3.py",
    starterCode: `# Define hacer_camiseta(talla, mensaje) y llámala de ambas formas
`,
    solution: `def hacer_camiseta(talla, mensaje):
    """Imprime la talla y el estampado de una polera."""
    print(f"Talla {talla}: {mensaje}")

hacer_camiseta("M", "Valparaíso")
hacer_camiseta(mensaje="Código limpio", talla="L")`,
    hints: [
      "Define `def hacer_camiseta(talla, mensaje):` y usa ambos parámetros en el `print`.",
      "Haz una primera llamada posicional: `hacer_camiseta(\"M\", \"Valparaíso\")`.",
      "Haz una segunda llamada con nombres explícitos: `hacer_camiseta(mensaje=\"...\", talla=\"L\")`."
    ],
    tests: [
      {
        label: "Llamada posicional",
        appendCode: 'print("__T__", end="")\nhacer_camiseta("S", "Sur")',
        regex: "(?:^|[\\r\\n])__T__Talla S: Sur(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: argumentos con nombre invertidos",
        appendCode: 'print("__T__", end="")\nhacer_camiseta(mensaje="Norte", talla="XL")',
        regex: "(?:^|[\\r\\n])__T__Talla XL: Norte(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("__T__", end="")\nhacer_camiseta("M", "Andes")',
        regex: "(?:^|[\\r\\n])__T__Talla M: Andes(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["hacer_camiseta"], message: "Define `hacer_camiseta`." },
      { requireDefParams: { hacer_camiseta: 2 }, message: "`hacer_camiseta` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa ambos parámetros `talla` y `mensaje`." },
      { requireKeywordCall: true, message: "Incluye al menos una llamada con argumentos con nombre (`talla=...`)." },
      { requireDefCalled: ["hacer_camiseta"], message: "Llama a `hacer_camiseta`." }
    ]
  },

  "ej-8-4": {
    id: "ej-8-4",
    level: 2,
    title: "Ejercicio 8-4: Estampado con valores por defecto",
    description:
      "Define <code>hacer_camiseta(talla=\"L\", mensaje=\"Hecho en Python\")</code> para que imprima <code>Talla &lt;talla&gt; | &lt;mensaje&gt;</code> y llámala al menos una vez aprovechando sus valores por defecto.",
    filename: "ejercicio_8_4.py",
    starterCode: `# Define hacer_camiseta con valores por defecto y pruébala debajo
`,
    solution: `def hacer_camiseta(talla="L", mensaje="Hecho en Python"):
    """Imprime la talla y mensaje usando valores por defecto."""
    print(f"Talla {talla} | {mensaje}")

hacer_camiseta()
hacer_camiseta(talla="M")`,
    hints: [
      "Escribe `def hacer_camiseta(talla=\"L\", mensaje=\"Hecho en Python\"):` sin espacios alrededor de `=`.",
      "Imprime exactamente `f\"Talla {talla} | {mensaje}\"`.",
      "Prueba llamarla sin argumentos `hacer_camiseta()` y cambiando solo `talla=\"M\"`."
    ],
    tests: [
      {
        label: "Sin argumentos usa ambos defaults",
        appendCode: 'print("__T__", end="")\nhacer_camiseta()',
        regex: "(?:^|[\\r\\n])__T__Talla L \\| Hecho en Python(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: cambia solo la talla",
        appendCode: 'print("__T__", end="")\nhacer_camiseta(talla="M")',
        regex: "(?:^|[\\r\\n])__T__Talla M \\| Hecho en Python(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: cambia ambos argumentos",
        appendCode: 'print("__T__", end="")\nhacer_camiseta("S", "Patagonia")',
        regex: "(?:^|[\\r\\n])__T__Talla S \\| Patagonia(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["hacer_camiseta"], message: "Define `hacer_camiseta`." },
      { requireDefParams: { hacer_camiseta: 2 }, message: "`hacer_camiseta` debe tener 2 parámetros." },
      { requireDefaultArgs: true, message: "Define valores por defecto en los parámetros." },
      { requireParamsUsed: true, message: "Usa ambos parámetros dentro del cuerpo." },
      { forbidMutableDefaults: true, message: "No uses valores por defecto mutables." }
    ]
  },

  "ej-8-5": {
    id: "ej-8-5",
    level: 2,
    title: "Ejercicio 8-5: Ruta de ciudades con país por defecto",
    description:
      "Crea <code>describir_ciudad(ciudad, pais=\"Chile\")</code> que imprima <code>&lt;ciudad&gt; está en &lt;pais&gt;.</code> usando los parámetros recibidos, y llámala al menos una vez.",
    filename: "ejercicio_8_5.py",
    starterCode: `# Define describir_ciudad(ciudad, pais="Chile") y llámala debajo
`,
    solution: `def describir_ciudad(ciudad, pais="Chile"):
    """Indica en qué país se ubica una ciudad."""
    print(f"{ciudad} está en {pais}.")

describir_ciudad("Valdivia")
describir_ciudad("Cusco", "Perú")`,
    hints: [
      "Coloca el parámetro obligatorio `ciudad` primero y `pais=\"Chile\"` al final.",
      "Imprime `f\"{ciudad} está en {pais}.\"` respetando la tilde en `está` y el punto final.",
      "Llama a `describir_ciudad` con una ciudad de Chile y otra de otro país."
    ],
    tests: [
      {
        label: "Usa el país por defecto (Chile)",
        appendCode: 'print("__T__", end="")\ndescribir_ciudad("Valdivia")',
        regex: "(?:^|[\\r\\n])__T__Valdivia está en Chile\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: sobrescribe país por nombre",
        appendCode: 'print("__T__", end="")\ndescribir_ciudad(ciudad="Cusco", pais="Perú")',
        regex: "(?:^|[\\r\\n])__T__Cusco está en Perú\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: otra ciudad y país",
        appendCode: 'print("__T__", end="")\ndescribir_ciudad("Mendoza", "Argentina")',
        regex: "(?:^|[\\r\\n])__T__Mendoza está en Argentina\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["describir_ciudad"], message: "Define `describir_ciudad`." },
      { requireDefParams: { describir_ciudad: 2 }, message: "`describir_ciudad` debe recibir 2 parámetros." },
      { requireDefaultArgs: true, message: "Define `pais=\"Chile\"` como valor por defecto." },
      { requireParamsUsed: true, message: "Usa `ciudad` y `pais` en el cuerpo." },
      { requireDefCalled: ["describir_ciudad"], message: "Llama a `describir_ciudad`." }
    ]
  },

  "ej-8-6": {
    id: "ej-8-6",
    level: 1,
    title: "Ejercicio 8-6: Formatear ciudad y país con return",
    description:
      "Escribe una función <code>ciudad_pais(ciudad, pais)</code> que <strong>devuelva</strong> (con <code>return</code>, sin imprimir adentro) la cadena <code>\"&lt;Ciudad&gt;, &lt;Pais&gt;\"</code> aplicando <code>.strip().title()</code> a ambos parámetros.",
    filename: "ejercicio_8_6.py",
    starterCode: `# Define ciudad_pais(ciudad, pais) usando return (no print)
`,
    solution: `def ciudad_pais(ciudad, pais):
    """Devuelve 'Ciudad, País' formateado con iniciales en mayúscula."""
    return f"{ciudad.strip().title()}, {pais.strip().title()}"`,
    hints: [
      "Usa `return`, no `print()`, para que el llamador reciba la cadena formateada.",
      "Limpia espacios y capitaliza con `ciudad.strip().title()` y `pais.strip().title()`.",
      "Une ambos textos con coma y espacio: `return f\"{ciudad.strip().title()}, {pais.strip().title()}\"`."
    ],
    tests: [
      {
        label: "Caso típico en minúsculas",
        appendCode: 'print("RET:", repr(ciudad_pais("santiago", "chile")))',
        regex: "(?:^|[\\r\\n])RET: 'Santiago, Chile'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: espacios sobrantes y mayúsculas mezcladas",
        appendCode: 'print("RET:", repr(ciudad_pais("  buenos aires ", " ARGENTINA ")))',
        regex: "(?:^|[\\r\\n])RET: 'Buenos Aires, Argentina'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(ciudad_pais("montevideo", "uruguay")))',
        regex: "(?:^|[\\r\\n])RET: 'Montevideo, Uruguay'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["ciudad_pais"], message: "Define `ciudad_pais`." },
      { requireDefParams: { ciudad_pais: 2 }, message: "`ciudad_pais` debe recibir 2 parámetros." },
      { requireReturn: true, message: "Debes devolver la cadena con `return`." },
      { forbidConstReturn: true, message: "No devuelvas un texto fijo; construye el retorno con los parámetros." },
      { requireParamsUsed: true, message: "Usa ambos parámetros `ciudad` y `pais`." }
    ]
  },

  "ej-8-7": {
    id: "ej-8-7",
    level: 2,
    title: "Ejercicio 8-7: Calculadora de tarifa de colectivo",
    description:
      "Define <code>calcular_tarifa(tramos, tarifa_base=750, estudiante=False)</code> que <strong>devuelva</strong> el valor entero del pasaje: <code>tramos * tarifa_base</code>, o la mitad entera (<code>// 2</code>) si <code>estudiante</code> es <code>True</code>. Si <code>tramos &lt;= 0</code>, devuelve <code>0</code>.",
    filename: "ejercicio_8_7.py",
    starterCode: `# Define calcular_tarifa(tramos, tarifa_base=750, estudiante=False) usando return
`,
    solution: `def calcular_tarifa(tramos, tarifa_base=750, estudiante=False):
    """Calcula el costo entero del pasaje según tramos y tipo de pasajero."""
    if tramos <= 0:
        return 0
    total = tramos * tarifa_base
    if estudiante:
        return total // 2
    return total`,
    hints: [
      "Valida primero el caso borde con un early return: `if tramos <= 0: return 0`.",
      "Calcula `total = tramos * tarifa_base`.",
      "Si `estudiante` es `True`, devuelve `total // 2`; en caso contrario devuelve `total`."
    ],
    tests: [
      {
        label: "Pasajero general (2 tramos, tarifa por defecto)",
        appendCode: 'print("RET:", repr(calcular_tarifa(2)))',
        regex: "(?:^|[\\r\\n])RET: 1500(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: 0 tramos devuelve 0",
        appendCode: 'print("RET:", repr(calcular_tarifa(0, estudiante=True)))',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: tarifa estudiante con base personalizada",
        appendCode: 'print("RET:", repr(calcular_tarifa(3, tarifa_base=800, estudiante=True)))',
        regex: "(?:^|[\\r\\n])RET: 1200(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["calcular_tarifa"], message: "Define `calcular_tarifa`." },
      { requireDefParams: { calcular_tarifa: 3 }, message: "`calcular_tarifa` debe recibir 3 parámetros." },
      { requireDefaultArgs: true, message: "Define los valores por defecto `tarifa_base=750` y `estudiante=False`." },
      { requireReturn: true, message: "Devuelve el monto con `return`." },
      { forbidConstReturn: true, message: "Calcula el retorno usando los parámetros, no un número fijo." },
      { requireParamsUsed: true, message: "Usa los tres parámetros dentro de la función." }
    ]
  },

  "ej-8-8": {
    id: "ej-8-8",
    level: 3,
    title: "Ejercicio 8-8: Ficha de álbum musical en diccionario",
    description:
      "Crea <code>crear_album(artista, titulo, canciones=None)</code> que <strong>devuelva</strong> un diccionario con claves <code>'artista'</code> y <code>'titulo'</code>. Solo si <code>canciones</code> no es <code>None</code>, agrega también la clave <code>'canciones'</code>.",
    filename: "ejercicio_8_8.py",
    starterCode: `# Define crear_album(artista, titulo, canciones=None) devolviendo un diccionario
`,
    solution: `def crear_album(artista, titulo, canciones=None):
    """Construye un diccionario con datos de un álbum musical."""
    album = {"artista": artista, "titulo": titulo}
    if canciones is not None:
        album["canciones"] = canciones
    return album`,
    hints: [
      "Crea `album = {\"artista\": artista, \"titulo\": titulo}`.",
      "Comprueba `if canciones is not None:` antes de agregar `album[\"canciones\"] = canciones`.",
      "Devuelve el diccionario con `return album`."
    ],
    tests: [
      {
        label: "Sin cantidad de canciones (solo 2 claves)",
        appendCode: 'print("RET:", repr(crear_album("Los Jaivas", "Alturas de Machu Picchu")))',
        regex: "(?:^|[\\r\\n])RET: \\{'artista': 'Los Jaivas', 'titulo': 'Alturas de Machu Picchu'\\}(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: con canciones=10 incluye tercera clave",
        appendCode: 'print("RET:", repr(crear_album("Soda Stereo", "Signos", 8)))',
        regex: "(?:^|[\\r\\n])RET: \\{'artista': 'Soda Stereo', 'titulo': 'Signos', 'canciones': 8\\}(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: canciones=0 es distinto de None y se incluye",
        appendCode: 'print("RET:", repr(crear_album("Demo", "Inédito", 0)))',
        regex: "(?:^|[\\r\\n])RET: \\{'artista': 'Demo', 'titulo': 'Inédito', 'canciones': 0\\}(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["crear_album"], message: "Define `crear_album`." },
      { requireDefParams: { crear_album: 3 }, message: "`crear_album` debe tener 3 parámetros." },
      { requireDicts: true, message: "Construye y devuelve un diccionario `{}`." },
      { requireReturn: true, message: "Usa `return` para devolver el diccionario." },
      { requireParamsUsed: true, message: "Usa `artista`, `titulo` y `canciones`." },
      { forbidMutableDefaults: true, message: "No uses `{}` ni `[]` como valor por defecto." }
    ]
  },

  "ej-8-9": {
    id: "ej-8-9",
    level: 1,
    title: "Ejercicio 8-9: Normalizar lista de nombres (función pura)",
    description:
      "Escribe una función pura <code>normalizar_nombres(nombres)</code> que recorra la lista recibida y <strong>devuelva una lista nueva</strong> con cada nombre limpio con <code>.strip().title()</code>, sin modificar la lista original.",
    filename: "ejercicio_8_9.py",
    starterCode: `# Define normalizar_nombres(nombres) devolviendo una lista nueva sin mutar el original
`,
    solution: `def normalizar_nombres(nombres):
    """Devuelve una lista nueva con los nombres en formato Título."""
    limpios = []
    for n in nombres:
        limpios.append(n.strip().title())
    return limpios`,
    hints: [
      "Inicializa `limpios = []` dentro de la función para no alterar `nombres`.",
      "Recorre `for n in nombres:` y agrega `n.strip().title()` con `.append()`.",
      "Devuelve `limpios` con `return limpios`."
    ],
    tests: [
      {
        label: "Normaliza 2 nombres y deja el original intacto",
        appendCode: 'orig = [" ana ", "PEDRO"]\nres = normalizar_nombres(orig)\nprint("RES:", res, "| ORIG:", orig)',
        regex: "(?:^|[\\r\\n])RES: \\['Ana', 'Pedro'\\] \\| ORIG: \\[' ana ', 'PEDRO'\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía devuelve lista vacía",
        appendCode: 'print("RES:", normalizar_nombres([]))',
        regex: "(?:^|[\\r\\n])RES: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: nombres compuestos",
        appendCode: 'orig = ["maría paz", "  josé luis  "]\nprint("RES:", normalizar_nombres(orig))',
        regex: "(?:^|[\\r\\n])RES: \\['María Paz', 'José Luis'\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["normalizar_nombres"], message: "Define `normalizar_nombres`." },
      { requireDefParams: { normalizar_nombres: 1 }, message: "`normalizar_nombres` debe recibir 1 parámetro." },
      { requireLoops: ["for"], message: "Recorre la lista con un bucle `for`." },
      { requireReturn: true, message: "Devuelve la nueva lista con `return`." },
      { requireParamsUsed: true, message: "Usa el parámetro `nombres`." }
    ]
  },

  "ej-8-10": {
    id: "ej-8-10",
    level: 2,
    title: "Ejercicio 8-10: Despachar cola de pedidos (mutadora)",
    description:
      "Escribe <code>despachar_pedidos(pendientes, despachados)</code> que use <code>while pendientes:</code> y <code>.pop()</code> para mover todos los elementos de <code>pendientes</code> hacia <code>despachados</code>.",
    filename: "ejercicio_8_10.py",
    starterCode: `# Define despachar_pedidos(pendientes, despachados) usando while y pop()
`,
    solution: `def despachar_pedidos(pendientes, despachados):
    """Mueve todos los pedidos pendientes a la lista despachados."""
    while pendientes:
        actual = pendientes.pop()
        despachados.append(actual)`,
    hints: [
      "Usa `while pendientes:` para iterar mientras queden elementos.",
      "Saca cada elemento con `actual = pendientes.pop()` y agrégalo con `despachados.append(actual)`.",
      "No necesitas `return` porque la función actualiza las listas recibidas en su sitio."
    ],
    tests: [
      {
        label: "Vacía pendientes y llena despachados",
        appendCode: 'p = ["pan", "queso"]\nd = []\ndespachar_pedidos(p, d)\nprint("P:", p, "| D:", d)',
        regex: "(?:^|[\\r\\n])P: \\[\\] \\| D: \\['queso', 'pan'\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía no falla",
        appendCode: 'p = []\nd = ["jugo"]\ndespachar_pedidos(p, d)\nprint("P:", p, "| D:", d)',
        regex: "(?:^|[\\r\\n])P: \\[\\] \\| D: \\['jugo'\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 elementos",
        appendCode: 'p = ["a", "b", "c"]\nd = []\ndespachar_pedidos(p, d)\nprint("LEN:", len(p), len(d))',
        regex: "(?:^|[\\r\\n])LEN: 0 3(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["despachar_pedidos"], message: "Define `despachar_pedidos`." },
      { requireDefParams: { despachar_pedidos: 2 }, message: "`despachar_pedidos` debe recibir 2 parámetros." },
      { requireLoops: ["while"], message: "Usa un bucle `while`." },
      { requireCalls: ["pop", "append"], message: "Usa `.pop()` y `.append()`." },
      { requireParamsUsed: true, message: "Usa ambos parámetros `pendientes` y `despachados`." }
    ]
  },

  "ej-8-11": {
    id: "ej-8-11",
    level: 3,
    title: "Ejercicio 8-11: Proteger la lista original con copia",
    description:
      "Escribe <code>simular_despacho(pendientes)</code> que copie la lista recibida con <code>pendientes[:]</code>, vacíe solo la copia con <code>while</code> y <code>.pop()</code> hacia una lista nueva y la <strong>devuelva</strong> con <code>return</code>, manteniendo intacta la lista <code>pendientes</code> del llamador.",
    filename: "ejercicio_8_11.py",
    starterCode: `# Define simular_despacho(pendientes) protegiendo la lista original con [:]
`,
    solution: `def simular_despacho(pendientes):
    """Simula el despacho sobre una copia sin alterar la lista original."""
    copia = pendientes[:]
    despachados = []
    while copia:
        despachados.append(copia.pop())
    return despachados`,
    hints: [
      "Crea una copia independiente al inicio: `copia = pendientes[:]`.",
      "Vacía `copia` con `while copia: despachados.append(copia.pop())`.",
      "Devuelve `despachados` con `return` y comprueba que `pendientes` sigue intacta."
    ],
    tests: [
      {
        label: "Devuelve despachados y deja el original intacto",
        appendCode: 'orig = ["cafe", "empanada"]\nres = simular_despacho(orig)\nprint("ORIG:", orig, "| RES:", res)',
        regex: "(?:^|[\\r\\n])ORIG: \\['cafe', 'empanada'\\] \\| RES: \\['empanada', 'cafe'\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía",
        appendCode: 'orig = []\nprint("RES:", simular_despacho(orig), "| ORIG:", orig)',
        regex: "(?:^|[\\r\\n])RES: \\[\\] \\| ORIG: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 ítems preservando original",
        appendCode: 'orig = ["x", "y", "z"]\nres = simular_despacho(orig)\nprint("LEN:", len(orig), len(res), orig[0])',
        regex: "(?:^|[\\r\\n])LEN: 3 3 x(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["simular_despacho"], message: "Define `simular_despacho`." },
      { requireDefParams: { simular_despacho: 1 }, message: "`simular_despacho` debe recibir 1 parámetro." },
      { requireSlices: true, message: "Usa slicing `[:]` para copiar la lista original." },
      { requireLoops: ["while"], message: "Usa `while` para vaciar la copia." },
      { requireReturn: true, message: "Devuelve la lista resultante con `return`." }
    ]
  },

  "ej-8-12": {
    id: "ej-8-12",
    level: 1,
    title: "Ejercicio 8-12: Sumar compras con *montos (*args)",
    description:
      "Define <code>sumar_boletas(*montos)</code> que acepte cualquier cantidad de montos numéricos y <strong>devuelva</strong> su suma total (<code>0</code> si no se pasa ningún argumento).",
    filename: "ejercicio_8_12.py",
    starterCode: `# Define sumar_boletas(*montos) devolviendo la suma total
`,
    solution: `def sumar_boletas(*montos):
    """Suma cualquier cantidad de montos de boletas."""
    total = 0
    for m in montos:
        total += m
    return total`,
    hints: [
      "Usa `*montos` en la firma: `def sumar_boletas(*montos):`.",
      "Recorre la tupla `montos` con un `for` acumulando en `total` (o devuelve `sum(montos)`).",
      "Si no pasan argumentos, `montos` es `()` y la suma resulta `0`."
    ],
    tests: [
      {
        label: "Suma 3 montos",
        appendCode: 'print("RET:", repr(sumar_boletas(1200, 1800, 500)))',
        regex: "(?:^|[\\r\\n])RET: 3500(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: 0 argumentos devuelve 0",
        appendCode: 'print("RET:", repr(sumar_boletas()))',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 1 solo monto",
        appendCode: 'print("RET:", repr(sumar_boletas(4990)))',
        regex: "(?:^|[\\r\\n])RET: 4990(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["sumar_boletas"], message: "Define `sumar_boletas`." },
      { requireStarArgs: true, message: "Usa `*args` (`*montos`) en la firma." },
      { requireReturn: true, message: "Devuelve el total con `return`." },
      { forbidConstReturn: true, message: "No devuelvas un valor fijo." },
      { requireParamsUsed: true, message: "Usa el parámetro `montos`." }
    ]
  },

  "ej-8-13": {
    id: "ej-8-13",
    level: 2,
    title: "Ejercicio 8-13: Perfil de estudiante (**extras)",
    description:
      "Escribe <code>crear_perfil(nombre, apellido, **extras)</code> que <strong>devuelva</strong> un diccionario con <code>'nombre'</code>, <code>'apellido'</code> y todos los pares clave-valor recibidos en <code>**extras</code>.",
    filename: "ejercicio_8_13.py",
    starterCode: `# Define crear_perfil(nombre, apellido, **extras) devolviendo el diccionario
`,
    solution: `def crear_perfil(nombre, apellido, **extras):
    """Construye un perfil combinando datos fijos y campos opcionales."""
    perfil = {"nombre": nombre, "apellido": apellido}
    perfil.update(extras)
    return perfil`,
    hints: [
      "Crea `perfil = {\"nombre\": nombre, \"apellido\": apellido}`.",
      "Agrega los campos opcionales con `perfil.update(extras)` (o un bucle `for k, v in extras.items():`).",
      "Devuelve `perfil` con `return`."
    ],
    tests: [
      {
        label: "Con campos opcionales",
        appendCode: 'p = crear_perfil("Camila", "Rojas", ciudad="Valparaíso", beca=True)\nprint("RET:", p["nombre"], p["ciudad"], p["beca"])',
        regex: "(?:^|[\\r\\n])RET: Camila Valparaíso True(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: sin campos extra",
        appendCode: 'print("RET:", repr(crear_perfil("Mateo", "Díaz")))',
        regex: "(?:^|[\\r\\n])RET: \\{'nombre': 'Mateo', 'apellido': 'Díaz'\\}(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: campo numérico",
        appendCode: 'p = crear_perfil("Ana", "Soto", semestre=3)\nprint("RET:", p["apellido"], p["semestre"])',
        regex: "(?:^|[\\r\\n])RET: Soto 3(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["crear_perfil"], message: "Define `crear_perfil`." },
      { requireDefParams: { crear_perfil: 2 }, message: "Declara 2 parámetros fijos (`nombre`, `apellido`) más `**extras`." },
      { requireKwArgs: true, message: "Usa `**kwargs` (`**extras`)." },
      { requireReturn: true, message: "Devuelve el diccionario con `return`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros declarados." }
    ]
  },

  "ej-8-14": {
    id: "ej-8-14",
    level: 3,
    title: "Ejercicio 8-14: Ficha de vehículo con *args y **kwargs",
    description:
      "Define <code>registrar_vehiculo(marca, modelo, *accesorios, **detalles)</code> que <strong>devuelva</strong> un diccionario con claves <code>'marca'</code>, <code>'modelo'</code>, <code>'accesorios'</code> (la tupla recibida) y todas las claves de <code>**detalles</code>.",
    filename: "ejercicio_8_14.py",
    starterCode: `# Define registrar_vehiculo(marca, modelo, *accesorios, **detalles) devolviendo el diccionario
`,
    solution: `def registrar_vehiculo(marca, modelo, *accesorios, **detalles):
    """Registra un vehículo con accesorios variables y detalles con nombre."""
    ficha = {
        "marca": marca,
        "modelo": modelo,
        "accesorios": accesorios,
    }
    ficha.update(detalles)
    return ficha`,
    hints: [
      "Respeta el orden de firma: `def registrar_vehiculo(marca, modelo, *accesorios, **detalles):`.",
      "Guarda `\"accesorios\": accesorios` dentro del diccionario base `ficha`.",
      "Incorpora los pares extra con `ficha.update(detalles)` y devuelve `ficha`."
    ],
    tests: [
      {
        label: "Con accesorios y detalles",
        appendCode: 'v = registrar_vehiculo("Toyota", "Yaris", "GPS", "cámara", color="rojo")\nprint("RET:", v["marca"], v["accesorios"], v["color"])',
        regex: "(?:^|[\\r\\n])RET: Toyota \\('GPS', 'cámara'\\) rojo(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: sin accesorios ni detalles",
        appendCode: 'v = registrar_vehiculo("Suzuki", "Swift")\nprint("RET:", v["modelo"], v["accesorios"], len(v))',
        regex: "(?:^|[\\r\\n])RET: Swift \\(\\) 3(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: solo detalles con nombre",
        appendCode: 'v = registrar_vehiculo("Kia", "Rio", anio=2024)\nprint("RET:", v["anio"], v["accesorios"])',
        regex: "(?:^|[\\r\\n])RET: 2024 \\(\\)(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["registrar_vehiculo"], message: "Define `registrar_vehiculo`." },
      { requireStarArgs: true, message: "Incluye `*accesorios`." },
      { requireKwArgs: true, message: "Incluye `**detalles`." },
      { requireReturn: true, message: "Usa `return`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." }
    ]
  },

  "ej-8-15": {
    id: "ej-8-15",
    level: 2,
    title: "Ejercicio 8-15: Importar funciones de cálculo desde módulo propio",
    description:
      "En <code>main.py</code>, importa <code>aplicar_descuento</code> desde <code>precios.py</code> y define una función <code>cobrar(monto, porcentaje)</code> en <code>main.py</code> que llame a <code>aplicar_descuento</code> y devuelva el total final.",
    mainFile: "main.py",
    starterFiles: {
      "precios.py": `def aplicar_descuento(monto, porcentaje):
    """Devuelve el monto con el descuento entero aplicado."""
    return monto - (monto * porcentaje // 100)
`,
      "main.py": `# Importa aplicar_descuento desde precios y define cobrar(monto, porcentaje)
`
    },
    solutionFiles: {
      "precios.py": `def aplicar_descuento(monto, porcentaje):
    """Devuelve el monto con el descuento entero aplicado."""
    return monto - (monto * porcentaje // 100)
`,
      "main.py": `from precios import aplicar_descuento


def cobrar(monto, porcentaje):
    """Delega el cálculo de descuento al módulo precios."""
    return aplicar_descuento(monto, porcentaje)`
    },
    hints: [
      "En la primera línea de `main.py` escribe `from precios import aplicar_descuento`.",
      "Define `def cobrar(monto, porcentaje):` en `main.py`.",
      "Dentro de `cobrar`, devuelve directamente `return aplicar_descuento(monto, porcentaje)`."
    ],
    tests: [
      {
        label: "Descuento del 10% sobre 10000",
        appendCode: 'print("RET:", repr(cobrar(10000, 10)))',
        regex: "(?:^|[\\r\\n])RET: 9000(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: 0% de descuento",
        appendCode: 'print("RET:", repr(cobrar(4500, 0)))',
        regex: "(?:^|[\\r\\n])RET: 4500(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 25% de descuento sobre 8000",
        appendCode: 'print("RET:", repr(cobrar(8000, 25)))',
        regex: "(?:^|[\\r\\n])RET: 6000(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["precios"], message: "Debes importar desde `precios` en `main.py`." },
      { requireDefs: ["cobrar"], message: "Define la función `cobrar` en `main.py`." },
      { requireCalls: ["aplicar_descuento"], message: "Llama a `aplicar_descuento(...)` dentro de `cobrar`." },
      { requireReturn: true, message: "Usa `return` en `cobrar`." }
    ]
  },

  "ej-8-16": {
    id: "ej-8-16",
    level: 2,
    title: "Ejercicio 8-16: Importar con alias desde mimodulo.py",
    description:
      "En <code>main.py</code>, importa <code>formatear_saludo</code> desde <code>mimodulo.py</code> usando un alias (<code>as</code>) y crea una función <code>saludar_persona(nombre)</code> que llame al alias y devuelva el texto resultante.",
    mainFile: "main.py",
    starterFiles: {
      "mimodulo.py": `def formatear_saludo(nombre):
    """Devuelve un saludo cordial desde el módulo."""
    return f"Hola, {nombre.strip().title()}!"
`,
      "main.py": `# Importa formatear_saludo desde mimodulo con alias 'as' y úsalo en saludar_persona(nombre)
`
    },
    solutionFiles: {
      "mimodulo.py": `def formatear_saludo(nombre):
    """Devuelve un saludo cordial desde el módulo."""
    return f"Hola, {nombre.strip().title()}!"
`,
      "main.py": `from mimodulo import formatear_saludo as fs


def saludar_persona(nombre):
    """Usa el alias importado para devolver el saludo."""
    return fs(nombre)`
    },
    hints: [
      "Usa `from mimodulo import formatear_saludo as fs` al inicio de `main.py`.",
      "Define `def saludar_persona(nombre):`.",
      "Devuelve `return fs(nombre)` usando el alias que elegiste."
    ],
    tests: [
      {
        label: "Saluda a Lucía",
        appendCode: 'print("RET:", repr(saludar_persona("lucía")))',
        regex: "(?:^|[\\r\\n])RET: 'Hola, Lucía!'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: espacios extra",
        appendCode: 'print("RET:", repr(saludar_persona("  diego  ")))',
        regex: "(?:^|[\\r\\n])RET: 'Hola, Diego!'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(saludar_persona("sofía")))',
        regex: "(?:^|[\\r\\n])RET: 'Hola, Sofía!'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["mimodulo"], message: "Debes importar `mimodulo` en `main.py`." },
      { requireDefs: ["saludar_persona"], message: "Define `saludar_persona` en `main.py`." },
      { requireReturn: true, message: "Devuelve el resultado con `return`." },
      { requireParamsUsed: true, message: "Pasa `nombre` a la función importada." }
    ]
  },

  "ej-8-17": {
    id: "ej-8-17",
    level: 2,
    title: "Ejercicio 8-17: Refactorizar una función a PEP 8",
    description:
      "Corrige el código inicial para que cumpla PEP 8: renombra la función a <code>mostrar_ciudad(ciudad, pais=\"Chile\")</code> (<code>snake_case</code>), agrega un docstring <code>\"\"\"...\"\"\"</code>, usa 4 espacios de indentación, quita los espacios alrededor de <code>=</code> y devuelve <code>f\"{ciudad} ({pais})\"</code> con <code>return</code>.",
    filename: "ejercicio_8_17.py",
    starterCode: `def MostrarCiudad(ciudad, pais = "Chile"):
  print(f"{ciudad} ({pais})")
`,
    solution: `def mostrar_ciudad(ciudad, pais="Chile"):
    """Devuelve una ciudad acompañada de su país entre paréntesis."""
    return f"{ciudad} ({pais})"`,
    hints: [
      "Renombra `MostrarCiudad` a `mostrar_ciudad` y quita los espacios en `pais=\"Chile\"`.",
      "Agrega un docstring con triples comillas en la primera línea del cuerpo con 4 espacios de sangría.",
      "Cambia `print(...)` por `return f\"{ciudad} ({pais})\"`."
    ],
    tests: [
      {
        label: "Usa el valor por defecto Chile",
        appendCode: 'print("RET:", repr(mostrar_ciudad("Valparaíso")))',
        regex: "(?:^|[\\r\\n])RET: 'Valparaíso \\(Chile\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: país explícito distinto",
        appendCode: 'print("RET:", repr(mostrar_ciudad("Lima", "Perú")))',
        regex: "(?:^|[\\r\\n])RET: 'Lima \\(Perú\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(mostrar_ciudad("Bogotá", pais="Colombia")))',
        regex: "(?:^|[\\r\\n])RET: 'Bogotá \\(Colombia\\)'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["mostrar_ciudad"], message: "Renombra la función a `mostrar_ciudad` en `snake_case`." },
      { requireDefParams: { mostrar_ciudad: 2 }, message: "`mostrar_ciudad` debe recibir 2 parámetros." },
      { requireDocstring: true, message: "Agrega un docstring `\"\"\"...\"\"\"`." },
      { requireDefaultArgs: true, message: "Conserva `pais=\"Chile\"` como valor por defecto." },
      { requireReturn: true, message: "Devuelve el texto con `return` en lugar de imprimir." },
      { forbidConstReturn: true, message: "Usa los parámetros en el valor devuelto." }
    ]
  },

  "ej-m7-7-2": {
    id: "ej-m7-7-2",
    level: 3,
    title: "Ejercicio 7-7b: Responsabilidad única en dos funciones limpias",
    description:
      "Divide el cálculo de un envío en dos funciones PEP 8 con docstring: <code>calcular_iva(monto, tasa=0.19)</code> que devuelva el IVA redondeado con <code>round(monto * tasa)</code>, y <code>total_con_iva(monto, tasa=0.19)</code> que llame a <code>calcular_iva</code> y devuelva <code>monto + iva</code>.",
    filename: "ejercicio_m7_7_2.py",
    starterCode: `# Define calcular_iva(monto, tasa=0.19) y total_con_iva(monto, tasa=0.19) siguiendo PEP 8
`,
    solution: `def calcular_iva(monto, tasa=0.19):
    """Devuelve el monto de IVA redondeado al entero más cercano."""
    return round(monto * tasa)


def total_con_iva(monto, tasa=0.19):
    """Devuelve el total sumando el monto base y su IVA."""
    return monto + calcular_iva(monto, tasa)`,
    hints: [
      "Define primero `calcular_iva(monto, tasa=0.19)` devolviendo `round(monto * tasa)`.",
      "Separa con dos líneas en blanco y define `total_con_iva(monto, tasa=0.19)`.",
      "Dentro de `total_con_iva`, llama a `calcular_iva(monto, tasa)` y suma `monto`."
    ],
    tests: [
      {
        label: "Monto típico con IVA 19%",
        appendCode: 'print("RET:", calcular_iva(10000), total_con_iva(10000))',
        regex: "(?:^|[\\r\\n])RET: 1900 11900(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: monto 0",
        appendCode: 'print("RET:", calcular_iva(0), total_con_iva(0))',
        regex: "(?:^|[\\r\\n])RET: 0 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: tasa personalizada 10%",
        appendCode: 'print("RET:", calcular_iva(5000, 0.10), total_con_iva(5000, 0.10))',
        regex: "(?:^|[\\r\\n])RET: 500 5500(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["calcular_iva", "total_con_iva"], message: "Define ambas funciones: `calcular_iva` y `total_con_iva`." },
      { requireDefCalled: ["calcular_iva"], message: "`total_con_iva` debe llamar a `calcular_iva`." },
      { requireDocstring: true, message: "Incluye docstrings en tus funciones." },
      { requireReturn: true, message: "Usa `return` en ambas funciones." },
      { forbidConstReturn: true, message: "No devuelvas valores fijos." }
    ]
  },

  "ej-9-1": {
    id: "ej-9-1",
    level: 1,
    title: "Ejercicio 9-1: Clase Picada con métodos básicos",
    description:
      "Crea una clase <code>Restaurante</code> con <code>__init__(self, nombre, cocina)</code> que guarde ambos atributos, y dos métodos que <strong>devuelvan</strong> texto con <code>return</code>: <code>describir(self)</code> devolviendo <code>&lt;nombre&gt; sirve cocina &lt;cocina&gt;.</code> y <code>abrir(self)</code> devolviendo <code>&lt;nombre&gt; está abierto.</code>.",
    filename: "ejercicio_9_1.py",
    starterCode: `class Restaurante:
    def __init__(self, nombre, cocina):
        # Guarda self.nombre y self.cocina
        pass
`,
    solution: `class Restaurante:
    """Modela una picada o restaurante local."""

    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina

    def describir(self):
        return f"{self.nombre} sirve cocina {self.cocina}."

    def abrir(self):
        return f"{self.nombre} está abierto."`,
    hints: [
      "Dentro de `__init__` asigna `self.nombre = nombre` y `self.cocina = cocina`.",
      "En `describir(self)` usa `return f\"{self.nombre} sirve cocina {self.cocina}.\"`.",
      "En `abrir(self)` devuelve `f\"{self.nombre} está abierto.\"` respetando la tilde en `está`."
    ],
    tests: [
      {
        label: "Instancia típica (La Picada del Puerto)",
        appendCode: 'r = Restaurante("La Picada", "chilena")\nprint("RET:", r.describir(), "|", r.abrir())',
        regex: "(?:^|[\\r\\n])RET: La Picada sirve cocina chilena\\. \\| La Picada está abierto\\.(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: dos instancias independientes",
        appendCode: 'a = Restaurante("Sol", "peruana")\nb = Restaurante("Luna", "mexicana")\nprint("RET:", a.nombre, b.cocina)',
        regex: "(?:^|[\\r\\n])RET: Sol mexicana(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'r = Restaurante("El Fogón", "patagónica")\nprint("RET:", r.describir())',
        regex: "(?:^|[\\r\\n])RET: El Fogón sirve cocina patagónica\\.(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Restaurante"], message: "Debes definir la clase `Restaurante`." },
      { requireDefs: ["__init__", "describir", "abrir"], message: "Define `__init__`, `describir` y `abrir`." },
      { requireReturn: true, message: "Usa `return` en los métodos." },
      { forbidConstReturn: true, message: "Usa `self.nombre` y `self.cocina` en el retorno, no textos fijos." }
    ]
  },

  "ej-9-2": {
    id: "ej-9-2",
    level: 2,
    title: "Ejercicio 9-2: Múltiples instancias de CuentaKiosco",
    description:
      "Define la clase <code>CuentaKiosco</code> con <code>__init__(self, titular, saldo=0)</code>, un método <code>cargar(self, monto)</code> que sume <code>monto</code> a <code>self.saldo</code> solo si <code>monto &gt; 0</code> y devuelva el saldo, y <code>resumen(self)</code> que devuelva <code>&lt;titular&gt;: $&lt;saldo&gt;</code>.",
    filename: "ejercicio_9_2.py",
    starterCode: `class CuentaKiosco:
    # Implementa __init__, cargar y resumen
    pass
`,
    solution: `class CuentaKiosco:
    """Administra el saldo prepago de un cliente del kiosco."""

    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def cargar(self, monto):
        if monto > 0:
            self.saldo += monto
        return self.saldo

    def resumen(self):
        return f"{self.titular}: \${self.saldo}"`,
    hints: [
      "Asigna `self.titular = titular` y `self.saldo = saldo` en `__init__(self, titular, saldo=0)`.",
      "En `cargar(self, monto)` verifica `if monto > 0: self.saldo += monto` y devuelve `self.saldo`.",
      "En `resumen(self)` devuelve `f\"{self.titular}: ${self.saldo}\"`."
    ],
    tests: [
      {
        label: "Carga positiva y resumen",
        appendCode: 'c = CuentaKiosco("Camila", 1000)\nc.cargar(2500)\nprint("RET:", c.resumen())',
        regex: "(?:^|[\\r\\n])RET: Camila: \\$3500(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: saldo por defecto 0 y carga negativa ignorada",
        appendCode: 'c = CuentaKiosco("Mateo")\nc.cargar(-500)\nprint("RET:", c.resumen())',
        regex: "(?:^|[\\r\\n])RET: Mateo: \\$0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: dos cuentas aisladas",
        appendCode: 'c1 = CuentaKiosco("Ana", 500)\nc2 = CuentaKiosco("Luis", 200)\nc1.cargar(100)\nprint("RET:", c1.saldo, c2.saldo)',
        regex: "(?:^|[\\r\\n])RET: 600 200(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["CuentaKiosco"], message: "Define la clase `CuentaKiosco`." },
      { requireDefs: ["__init__", "cargar", "resumen"], message: "Define `__init__`, `cargar` y `resumen`." },
      { requireIf: true, message: "Valida con `if` que el monto sea positivo." },
      { requireReturn: true, message: "Usa `return` en `cargar` y `resumen`." }
    ]
  },

  "ej-9-3": {
    id: "ej-9-3",
    level: 2,
    title: "Ejercicio 9-3: Clase Usuario de comunidad",
    description:
      "Crea la clase <code>Usuario</code> con <code>__init__(self, nombre, apellido, ciudad)</code> y dos métodos con <code>return</code>: <code>nombre_completo(self)</code> devolviendo <code>&lt;Nombre&gt; &lt;Apellido&gt;</code> (con <code>.title()</code>) y <code>saludar(self)</code> devolviendo <code>Hola, &lt;Nombre&gt; de &lt;Ciudad&gt;!</code>.",
    filename: "ejercicio_9_3.py",
    starterCode: `class Usuario:
    # Define __init__, nombre_completo y saludar
    pass
`,
    solution: `class Usuario:
    """Representa a una persona registrada en la plataforma."""

    def __init__(self, nombre, apellido, ciudad):
        self.nombre = nombre.strip().title()
        self.apellido = apellido.strip().title()
        self.ciudad = ciudad.strip().title()

    def nombre_completo(self):
        return f"{self.nombre} {self.apellido}"

    def saludar(self):
        return f"Hola, {self.nombre} de {self.ciudad}!"`,
    hints: [
      "Limpia y capitaliza los atributos en `__init__` con `.strip().title()`.",
      "`nombre_completo(self)` devuelve `f\"{self.nombre} {self.apellido}\"`.",
      "`saludar(self)` devuelve `f\"Hola, {self.nombre} de {self.ciudad}!\"`."
    ],
    tests: [
      {
        label: "Usuario típico",
        appendCode: 'u = Usuario("sofía", "paredes", "valdivia")\nprint("RET:", u.nombre_completo(), "|", u.saludar())',
        regex: "(?:^|[\\r\\n])RET: Sofía Paredes \\| Hola, Sofía de Valdivia!(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: espacios sobrantes",
        appendCode: 'u = Usuario("  diego ", " rojas ", " lima ")\nprint("RET:", u.nombre_completo())',
        regex: "(?:^|[\\r\\n])RET: Diego Rojas(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'u = Usuario("lucía", "vega", "quito")\nprint("RET:", u.saludar())',
        regex: "(?:^|[\\r\\n])RET: Hola, Lucía de Quito!(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Usuario"], message: "Define la clase `Usuario`." },
      { requireDefs: ["__init__", "nombre_completo", "saludar"], message: "Define `__init__`, `nombre_completo` y `saludar`." },
      { requireReturn: true, message: "Devuelve los textos con `return`." },
      { forbidConstReturn: true, message: "Usa los atributos de `self` en el retorno." }
    ]
  },

  "ej-9-4": {
    id: "ej-9-4",
    level: 2,
    title: "Ejercicio 9-4: Control de comensales atendidos",
    description:
      "Amplía <code>Restaurante</code> con un atributo inicial <code>self.clientes_atendidos = 0</code> en <code>__init__(self, nombre, cocina)</code>, un método <code>fijar_atendidos(self, cantidad)</code> que solo actualice si <code>cantidad &gt;= self.clientes_atendidos</code> y <code>sumar_atendidos(self, nuevos)</code> que sume solo si <code>nuevos &gt; 0</code>.",
    filename: "ejercicio_9_4.py",
    starterCode: `class Restaurante:
    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina
        # Inicializa self.clientes_atendidos = 0 y define fijar_atendidos y sumar_atendidos
`,
    solution: `class Restaurante:
    """Registra el conteo acumulado de clientes atendidos."""

    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina
        self.clientes_atendidos = 0

    def fijar_atendidos(self, cantidad):
        if cantidad >= self.clientes_atendidos:
            self.clientes_atendidos = cantidad
            return True
        return False

    def sumar_atendidos(self, nuevos):
        if nuevos > 0:
            self.clientes_atendidos += nuevos
        return self.clientes_atendidos`,
    hints: [
      "Inicializa `self.clientes_atendidos = 0` dentro de `__init__`.",
      "En `fijar_atendidos`, protege contra retrocesos con `if cantidad >= self.clientes_atendidos:`.",
      "En `sumar_atendidos`, suma `nuevos` solo cuando `nuevos > 0`."
    ],
    tests: [
      {
        label: "Fija y suma clientes atendidos",
        appendCode: 'r = Restaurante("El Rincón", "casera")\nr.fijar_atendidos(15)\nr.sumar_atendidos(5)\nprint("RET:", r.clientes_atendidos)',
        regex: "(?:^|[\\r\\n])RET: 20(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: rechaza retroceso y suma negativa",
        appendCode: 'r = Restaurante("Sol", "marina")\nr.fijar_atendidos(30)\nr.fijar_atendidos(10)\nr.sumar_atendidos(-4)\nprint("RET:", r.clientes_atendidos)',
        regex: "(?:^|[\\r\\n])RET: 30(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: inicia en 0",
        appendCode: 'r = Restaurante("Norte", "norteña")\nprint("RET:", r.clientes_atendidos)',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Restaurante"], message: "Define la clase `Restaurante`." },
      { requireDefs: ["__init__", "fijar_atendidos", "sumar_atendidos"], message: "Define los tres métodos solicitados." },
      { requireIf: true, message: "Valida las actualizaciones con `if`." }
    ]
  },

  "ej-9-5": {
    id: "ej-9-5",
    level: 2,
    title: "Ejercicio 9-5: Contador de intentos de acceso",
    description:
      "Crea la clase <code>CuentaUsuario</code> con <code>__init__(self, alias)</code> que inicialice <code>self.intentos = 0</code>, un método <code>registrar_intento(self)</code> que incremente en 1 y devuelva <code>self.intentos</code>, y <code>reiniciar_intentos(self)</code> que lo deje en <code>0</code>.",
    filename: "ejercicio_9_5.py",
    starterCode: `class CuentaUsuario:
    # Define __init__, registrar_intento y reiniciar_intentos
    pass
`,
    solution: `class CuentaUsuario:
    """Controla intentos fallidos de inicio de sesión."""

    def __init__(self, alias):
        self.alias = alias
        self.intentos = 0

    def registrar_intento(self):
        self.intentos += 1
        return self.intentos

    def reiniciar_intentos(self):
        self.intentos = 0
        return self.intentos`,
    hints: [
      "Inicializa `self.intentos = 0` en `__init__`.",
      "En `registrar_intento(self)` suma `self.intentos += 1` y devuelve `self.intentos`.",
      "En `reiniciar_intentos(self)` asigna `self.intentos = 0`."
    ],
    tests: [
      {
        label: "Tres intentos y luego reinicio",
        appendCode: 'c = CuentaUsuario("camila")\nc.registrar_intento()\nc.registrar_intento()\nc.registrar_intento()\na = c.intentos\nc.reiniciar_intentos()\nprint("RET:", a, c.intentos)',
        regex: "(?:^|[\\r\\n])RET: 3 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: dos cuentas no comparten contador",
        appendCode: 'c1 = CuentaUsuario("a")\nc2 = CuentaUsuario("b")\nc1.registrar_intento()\nprint("RET:", c1.intentos, c2.intentos)',
        regex: "(?:^|[\\r\\n])RET: 1 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: valor devuelto por registrar_intento",
        appendCode: 'c = CuentaUsuario("mateo")\nprint("RET:", c.registrar_intento(), c.registrar_intento())',
        regex: "(?:^|[\\r\\n])RET: 1 2(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["CuentaUsuario"], message: "Define la clase `CuentaUsuario`." },
      { requireDefs: ["__init__", "registrar_intento", "reiniciar_intentos"], message: "Define `__init__`, `registrar_intento` y `reiniciar_intentos`." },
      { requireReturn: true, message: "Devuelve el contador actualizado." }
    ]
  },

  "ej-9-6": {
    id: "ej-9-6",
    level: 1,
    title: "Ejercicio 9-6: Subclase Heladeria heredando de Restaurante",
    description:
      "Crea una clase base <code>Restaurante(nombre, cocina)</code> y una subclase <code>Heladeria(Restaurante)</code> cuyo <code>__init__(self, nombre, sabores=None)</code> llame a <code>super().__init__(nombre, \"heladería\")</code>, guarde una copia de <code>sabores</code> (o <code>[]</code> si es <code>None</code>) y tenga <code>listar_sabores(self)</code> devolviendo los sabores unidos con <code>\", \"</code>.",
    filename: "ejercicio_9_6.py",
    starterCode: `class Restaurante:
    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina

# Define la subclase Heladeria(Restaurante) usando super().__init__
`,
    solution: `class Restaurante:
    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina


class Heladeria(Restaurante):
    """Especialización de Restaurante para heladerías artesanales."""

    def __init__(self, nombre, sabores=None):
        super().__init__(nombre, "heladería")
        self.sabores = list(sabores) if sabores is not None else []

    def listar_sabores(self):
        return ", ".join(self.sabores)`,
    hints: [
      "Declara `class Heladeria(Restaurante):` y llama a `super().__init__(nombre, \"heladería\")`.",
      "Evita el default mutable usando `sabores=None` y `self.sabores = list(sabores) if sabores is not None else []`.",
      "En `listar_sabores(self)` devuelve `\", \".join(self.sabores)`."
    ],
    tests: [
      {
        label: "Herencia y listado de sabores",
        appendCode: 'h = Heladeria("Nieve Sur", ["lúcuma", "frambuesa"])\nprint("RET:", isinstance(h, Restaurante), h.cocina, "|", h.listar_sabores())',
        regex: "(?:^|[\\r\\n])RET: True heladería \\| lúcuma, frambuesa(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: sin sabores iniciales",
        appendCode: 'h = Heladeria("Frío")\nprint("RET:", repr(h.listar_sabores()), h.sabores)',
        regex: "(?:^|[\\r\\n])RET: '' \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 sabores",
        appendCode: 'h = Heladeria("Andes", ["chirimoya", "mango", "cacao"])\nprint("RET:", h.listar_sabores())',
        regex: "(?:^|[\\r\\n])RET: chirimoya, mango, cacao(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Restaurante", "Heladeria"], message: "Define `Restaurante` y `Heladeria`." },
      { requireSubclass: true, message: "`Heladeria` debe heredar de `Restaurante`." },
      { requireSuper: true, message: "Usa `super().__init__(...)` en `Heladeria`." },
      { forbidMutableDefaults: true, message: "Usa `sabores=None`, nunca `sabores=[]`." }
    ]
  },

  "ej-9-7": {
    id: "ej-9-7",
    level: 2,
    title: "Ejercicio 9-7: Subclase Administrador con permisos",
    description:
      "Crea <code>Usuario(nombre)</code> y la subclase <code>Administrador(Usuario)</code> cuyo <code>__init__(self, nombre, permisos=None)</code> llame a <code>super().__init__(nombre)</code> y guarde <code>self.permisos</code>. Agrega <code>tiene_permiso(self, accion)</code> que devuelva <code>True</code> si <code>accion in self.permisos</code>.",
    filename: "ejercicio_9_7.py",
    starterCode: `class Usuario:
    def __init__(self, nombre):
        self.nombre = nombre

# Define Administrador(Usuario) con super().__init__ y tiene_permiso(self, accion)
`,
    solution: `class Usuario:
    def __init__(self, nombre):
        self.nombre = nombre


class Administrador(Usuario):
    """Usuario con lista explícita de permisos administrativos."""

    def __init__(self, nombre, permisos=None):
        super().__init__(nombre)
        self.permisos = list(permisos) if permisos is not None else []

    def tiene_permiso(self, accion):
        return accion in self.permisos`,
    hints: [
      "Hereda con `class Administrador(Usuario):` y llama a `super().__init__(nombre)`.",
      "Inicializa `self.permisos = list(permisos) if permisos is not None else []`.",
      "En `tiene_permiso(self, accion)` devuelve `accion in self.permisos`."
    ],
    tests: [
      {
        label: "Verifica permiso existente y ausente",
        appendCode: 'a = Administrador("Camila", ["borrar", "editar"])\nprint("RET:", a.nombre, a.tiene_permiso("editar"), a.tiene_permiso("facturar"))',
        regex: "(?:^|[\\r\\n])RET: Camila True False(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: administrador sin permisos",
        appendCode: 'a = Administrador("Luis")\nprint("RET:", isinstance(a, Usuario), a.tiene_permiso("borrar"))',
        regex: "(?:^|[\\r\\n])RET: True False(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'a = Administrador("Ana", ["auditar"])\nprint("RET:", a.tiene_permiso("auditar"))',
        regex: "(?:^|[\\r\\n])RET: True(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Usuario", "Administrador"], message: "Define `Usuario` y `Administrador`." },
      { requireSubclass: true, message: "`Administrador` debe heredar de `Usuario`." },
      { requireSuper: true, message: "Usa `super().__init__(nombre)`." },
      { forbidMutableDefaults: true, message: "No uses `permisos=[]` como valor por defecto." }
    ]
  },

  "ej-9-8": {
    id: "ej-9-8",
    level: 2,
    title: "Ejercicio 9-8: Composición con clase Privilegios",
    description:
      "Aplica composición: define <code>Privilegios(lista=None)</code> con método <code>contar(self)</code> que devuelva cuántos privilegios tiene, y <code>Admin(nombre, lista=None)</code> que guarde <code>self.privilegios = Privilegios(lista)</code> como atributo.",
    filename: "ejercicio_9_8.py",
    starterCode: `# Define las clases Privilegios y Admin usando composición (self.privilegios = Privilegios(...))
`,
    solution: `class Privilegios:
    """Encapsula el conjunto de privilegios de una cuenta."""

    def __init__(self, lista=None):
        self.lista = list(lista) if lista is not None else []

    def contar(self):
        return len(self.lista)


class Admin:
    """Administrador compuesto por una instancia de Privilegios."""

    def __init__(self, nombre, lista=None):
        self.nombre = nombre
        self.privilegios = Privilegios(lista)`,
    hints: [
      "En `Privilegios.__init__(self, lista=None)` guarda `self.lista` evitando default mutable.",
      "En `Privilegios.contar(self)` devuelve `len(self.lista)`.",
      "En `Admin.__init__` crea el componente: `self.privilegios = Privilegios(lista)`."
    ],
    tests: [
      {
        label: "Composición con 2 privilegios",
        appendCode: 'ad = Admin("Sofía", ["crear", "bloquear"])\nprint("RET:", isinstance(ad.privilegios, Privilegios), ad.privilegios.contar())',
        regex: "(?:^|[\\r\\n])RET: True 2(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: sin privilegios devuelve 0",
        appendCode: 'ad = Admin("Mateo")\nprint("RET:", ad.privilegios.contar())',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 privilegios",
        appendCode: 'ad = Admin("Ana", ["a", "b", "c"])\nprint("RET:", ad.nombre, ad.privilegios.contar())',
        regex: "(?:^|[\\r\\n])RET: Ana 3(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Privilegios", "Admin"], message: "Define `Privilegios` y `Admin`." },
      { requireCalls: ["Privilegios"], message: "Instancia `Privilegios` dentro de `Admin`." },
      { forbidMutableDefaults: true, message: "No uses listas mutables como valor por defecto." }
    ]
  },

  "ej-9-9": {
    id: "ej-9-9",
    level: 3,
    title: "Ejercicio 9-9: Mejorar batería en BusElectrico (composición)",
    description:
      "Define <code>Bateria(kwh=120)</code> con <code>autonomia(self)</code> devolviendo <code>self.kwh * 2</code> y <code>mejorar(self)</code> que suba <code>self.kwh</code> a <code>250</code> solo si es menor que <code>250</code>. Luego define <code>BusElectrico(marca, kwh=120)</code> que guarde <code>self.bateria = Bateria(kwh)</code>.",
    filename: "ejercicio_9_9.py",
    starterCode: `# Define Bateria y BusElectrico con mejora de batería y cálculo de autonomía
`,
    solution: `class Bateria:
    """Modela la batería de un bus eléctrico."""

    def __init__(self, kwh=120):
        self.kwh = kwh

    def autonomia(self):
        return self.kwh * 2

    def mejorar(self):
        if self.kwh < 250:
            self.kwh = 250
        return self.kwh


class BusElectrico:
    """Bus eléctrico compuesto por una instancia de Bateria."""

    def __init__(self, marca, kwh=120):
        self.marca = marca
        self.bateria = Bateria(kwh)`,
    hints: [
      "En `Bateria`, `autonomia(self)` devuelve `self.kwh * 2`.",
      "En `mejorar(self)` comprueba `if self.kwh < 250: self.kwh = 250` para no degradar baterías más grandes.",
      "En `BusElectrico.__init__` asigna `self.bateria = Bateria(kwh)`."
    ],
    tests: [
      {
        label: "Autonomía inicial y tras mejorar batería",
        appendCode: 'b = BusElectrico("BYD")\na1 = b.bateria.autonomia()\nb.bateria.mejorar()\na2 = b.bateria.autonomia()\nprint("RET:", a1, a2)',
        regex: "(?:^|[\\r\\n])RET: 240 500(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: batería mayor a 250 no se reduce",
        appendCode: 'b = BusElectrico("Yutong", 300)\nb.bateria.mejorar()\nprint("RET:", b.bateria.kwh, b.bateria.autonomia())',
        regex: "(?:^|[\\r\\n])RET: 300 600(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: batería de 180 mejora a 250",
        appendCode: 'b = BusElectrico("KingLong", 180)\nb.bateria.mejorar()\nprint("RET:", b.bateria.autonomia())',
        regex: "(?:^|[\\r\\n])RET: 500(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Bateria", "BusElectrico"], message: "Define `Bateria` y `BusElectrico`." },
      { requireDefs: ["autonomia", "mejorar"], message: "Define `autonomia` y `mejorar` en `Bateria`." },
      { requireIf: true, message: "Usa `if` en `mejorar` para no reducir baterías mayores a 250." },
      { requireCalls: ["Bateria"], message: "Compón `BusElectrico` con `Bateria(kwh)`." }
    ]
  },

  "ej-9-10": {
    id: "ej-9-10",
    level: 1,
    title: "Ejercicio 9-10: Importar clase Restaurante desde módulo",
    description:
      "En <code>main.py</code>, importa <code>Restaurante</code> desde <code>restaurante.py</code> y define una función <code>crear_resumen(nombre, cocina)</code> que instancie <code>Restaurante</code> y devuelva <code>r.describir()</code>.",
    mainFile: "main.py",
    starterFiles: {
      "restaurante.py": `class Restaurante:
    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina

    def describir(self):
        return f"{self.nombre} ({self.cocina})"
`,
      "main.py": `# Importa Restaurante desde restaurante y define crear_resumen(nombre, cocina)
`
    },
    solutionFiles: {
      "restaurante.py": `class Restaurante:
    def __init__(self, nombre, cocina):
        self.nombre = nombre
        self.cocina = cocina

    def describir(self):
        return f"{self.nombre} ({self.cocina})"
`,
      "main.py": `from restaurante import Restaurante


def crear_resumen(nombre, cocina):
    """Crea una instancia de Restaurante y devuelve su descripción."""
    local = Restaurante(nombre, cocina)
    return local.describir()`
    },
    hints: [
      "Importa con `from restaurante import Restaurante` al inicio de `main.py`.",
      "Define `def crear_resumen(nombre, cocina):`.",
      "Crea `local = Restaurante(nombre, cocina)` y devuelve `local.describir()`."
    ],
    tests: [
      {
        label: "Resumen de local chileno",
        appendCode: 'print("RET:", repr(crear_resumen("El Hoyo", "chilena")))',
        regex: "(?:^|[\\r\\n])RET: 'El Hoyo \\(chilena\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: otro tipo de cocina",
        appendCode: 'print("RET:", repr(crear_resumen("Arepas Sur", "venezolana")))',
        regex: "(?:^|[\\r\\n])RET: 'Arepas Sur \\(venezolana\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(crear_resumen("La Mar", "peruana")))',
        regex: "(?:^|[\\r\\n])RET: 'La Mar \\(peruana\\)'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["restaurante"], message: "Importa desde `restaurante` en `main.py`." },
      { requireDefs: ["crear_resumen"], message: "Define `crear_resumen` en `main.py`." },
      { requireCalls: ["Restaurante", "describir"], message: "Instancia `Restaurante` y llama a `.describir()`." },
      { requireReturn: true, message: "Devuelve el texto con `return`." }
    ]
  },

  "ej-9-11": {
    id: "ej-9-11",
    level: 2,
    title: "Ejercicio 9-11: Importar Admin desde módulo usuarios",
    description:
      "En <code>main.py</code>, importa <code>Admin</code> desde <code>usuarios.py</code> y define <code>total_permisos(nombre, lista)</code> que cree una instancia de <code>Admin</code> y devuelva <code>len(admin.permisos)</code>.",
    mainFile: "main.py",
    starterFiles: {
      "usuarios.py": `class Admin:
    def __init__(self, nombre, permisos=None):
        self.nombre = nombre
        self.permisos = list(permisos) if permisos is not None else []
`,
      "main.py": `# Importa Admin desde usuarios y define total_permisos(nombre, lista)
`
    },
    solutionFiles: {
      "usuarios.py": `class Admin:
    def __init__(self, nombre, permisos=None):
        self.nombre = nombre
        self.permisos = list(permisos) if permisos is not None else []
`,
      "main.py": `from usuarios import Admin


def total_permisos(nombre, lista):
    """Instancia Admin y devuelve la cantidad de permisos asignados."""
    cuenta = Admin(nombre, lista)
    return len(cuenta.permisos)`
    },
    hints: [
      "Usa `from usuarios import Admin` en `main.py`.",
      "Crea `cuenta = Admin(nombre, lista)` dentro de `total_permisos`.",
      "Devuelve `len(cuenta.permisos)`."
    ],
    tests: [
      {
        label: "Cuenta 2 permisos",
        appendCode: 'print("RET:", repr(total_permisos("Camila", ["editar", "borrar"])))',
        regex: "(?:^|[\\r\\n])RET: 2(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía devuelve 0",
        appendCode: 'print("RET:", repr(total_permisos("Mateo", [])))',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 permisos",
        appendCode: 'print("RET:", repr(total_permisos("Ana", ["a", "b", "c"])))',
        regex: "(?:^|[\\r\\n])RET: 3(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["usuarios"], message: "Importa desde `usuarios` en `main.py`." },
      { requireDefs: ["total_permisos"], message: "Define `total_permisos`." },
      { requireCalls: ["Admin", "len"], message: "Instancia `Admin` y usa `len(...)`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-9-12": {
    id: "ej-9-12",
    level: 3,
    title: "Ejercicio 9-12: Cadena de dos módulos (base -> subclase -> main)",
    description:
      "En <code>main.py</code>, importa <code>BusElectrico</code> desde <code>electrico.py</code> (que a su vez hereda de <code>vehiculo.py</code>) y define <code>resumen_bus(marca, kwh)</code> devolviendo <code>bus.describir()</code>.",
    mainFile: "main.py",
    starterFiles: {
      "vehiculo.py": `class Vehiculo:
    def __init__(self, marca):
        self.marca = marca
`,
      "electrico.py": `from vehiculo import Vehiculo

class BusElectrico(Vehiculo):
    def __init__(self, marca, kwh):
        super().__init__(marca)
        self.kwh = kwh

    def describir(self):
        return f"{self.marca} ({self.kwh} kWh)"
`,
      "main.py": `# Importa BusElectrico desde electrico y define resumen_bus(marca, kwh)
`
    },
    solutionFiles: {
      "vehiculo.py": `class Vehiculo:
    def __init__(self, marca):
        self.marca = marca
`,
      "electrico.py": `from vehiculo import Vehiculo

class BusElectrico(Vehiculo):
    def __init__(self, marca, kwh):
        super().__init__(marca)
        self.kwh = kwh

    def describir(self):
        return f"{self.marca} ({self.kwh} kWh)"
`,
      "main.py": `from electrico import BusElectrico


def resumen_bus(marca, kwh):
    """Instancia BusElectrico importado en cadena y devuelve su descripción."""
    bus = BusElectrico(marca, kwh)
    return bus.describir()`
    },
    hints: [
      "Importa `from electrico import BusElectrico` en `main.py`.",
      "Crea `bus = BusElectrico(marca, kwh)` dentro de `resumen_bus`.",
      "Devuelve `bus.describir()`."
    ],
    tests: [
      {
        label: "Bus BYD 250 kWh",
        appendCode: 'print("RET:", repr(resumen_bus("BYD", 250)))',
        regex: "(?:^|[\\r\\n])RET: 'BYD \\(250 kWh\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: batería pequeña",
        appendCode: 'print("RET:", repr(resumen_bus("Yutong", 90)))',
        regex: "(?:^|[\\r\\n])RET: 'Yutong \\(90 kWh\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(resumen_bus("Volvo", 320)))',
        regex: "(?:^|[\\r\\n])RET: 'Volvo \\(320 kWh\\)'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["electrico"], message: "Importa desde `electrico` en `main.py`." },
      { requireDefs: ["resumen_bus"], message: "Define `resumen_bus`." },
      { requireCalls: ["BusElectrico", "describir"], message: "Instancia `BusElectrico` y llama a `.describir()`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-9-13": {
    id: "ej-9-13",
    level: 1,
    title: "Ejercicio 9-13: Clase Dado usando random.randint",
    description:
      "Importa <code>random</code> y crea la clase <code>Dado</code> con <code>__init__(self, caras=6)</code> y el método <code>lanzar(self)</code> que devuelva <code>random.randint(1, self.caras)</code>.",
    filename: "ejercicio_9_13.py",
    starterCode: `import random

class Dado:
    # Implementa __init__(self, caras=6) y lanzar(self)
    pass
`,
    solution: `import random


class Dado:
    """Simula un dado de N caras usando random.randint."""

    def __init__(self, caras=6):
        self.caras = caras

    def lanzar(self):
        return random.randint(1, self.caras)`,
    hints: [
      "Guarda `self.caras = caras` en `__init__(self, caras=6)`.",
      "En `lanzar(self)` devuelve `random.randint(1, self.caras)`.",
      "Recuerda que `randint(1, self.caras)` incluye ambos extremos."
    ],
    tests: [
      {
        label: "Dado estándar de 6 caras con semilla fija",
        appendCode: 'random.seed(42)\nd = Dado()\nvals = [d.lanzar() for _ in range(5)]\nprint("RET:", all(1 <= v <= 6 for v in vals), vals)',
        regex: "(?:^|[\\r\\n])RET: True \\[6, 1, 1, 6, 3\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: dado de 1 cara siempre devuelve 1",
        appendCode: 'd = Dado(1)\nprint("RET:", d.lanzar(), d.lanzar())',
        regex: "(?:^|[\\r\\n])RET: 1 1(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: dado de 20 caras con semilla 7",
        appendCode: 'random.seed(7)\nd = Dado(20)\nprint("RET:", d.lanzar())',
        regex: "(?:^|[\\r\\n])RET: 11(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["random"], message: "Importa el módulo estándar `random`." },
      { requireClasses: ["Dado"], message: "Define la clase `Dado`." },
      { requireDefs: ["__init__", "lanzar"], message: "Define `__init__` y `lanzar`." },
      { requireCalls: ["randint"], message: "Usa `random.randint(...)`." },
      { requireReturn: true, message: "Devuelve el número con `return`." }
    ]
  },

  "ej-9-14": {
    id: "ej-9-14",
    level: 2,
    title: "Ejercicio 9-14: Sorteo seguro con random.choice",
    description:
      "Importa <code>random</code> y escribe la función <code>sortear_ganador(participantes)</code>: si la lista está vacía devuelve <code>None</code>; de lo contrario devuelve un elemento elegido con <code>random.choice(participantes)</code>.",
    filename: "ejercicio_9_14.py",
    starterCode: `import random

# Define sortear_ganador(participantes) validando lista vacía antes de random.choice
`,
    solution: `import random


def sortear_ganador(participantes):
    """Elige un ganador al azar o devuelve None si no hay participantes."""
    if not participantes:
        return None
    return random.choice(participantes)`,
    hints: [
      "Valida primero el caso borde: `if not participantes: return None`.",
      "Si hay elementos, devuelve `random.choice(participantes)`.",
      "Evita llamar a `choice([])` para no lanzar `IndexError`."
    ],
    tests: [
      {
        label: "Sorteo reproducible con semilla 42",
        appendCode: 'random.seed(42)\nprint("RET:", repr(sortear_ganador(["Ana", "Bruno", "Camila", "Diego"])))',
        regex: "(?:^|[\\r\\n])RET: 'Ana'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía devuelve None sin IndexError",
        appendCode: 'print("RET:", repr(sortear_ganador([])))',
        regex: "(?:^|[\\r\\n])RET: None(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: un único participante",
        appendCode: 'print("RET:", repr(sortear_ganador(["Sofía"])))',
        regex: "(?:^|[\\r\\n])RET: 'Sofía'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["random"], message: "Importa `random`." },
      { requireDefs: ["sortear_ganador"], message: "Define `sortear_ganador`." },
      { requireIf: true, message: "Valida con `if` el caso de lista vacía." },
      { requireCalls: ["choice"], message: "Usa `random.choice(...)`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-9-15": {
    id: "ej-9-15",
    level: 3,
    title: "Ejercicio 9-15: Ranking de ventas con collections.Counter",
    description:
      "Importa <code>Counter</code> desde <code>collections</code> y define <code>top_productos(ventas, n=2)</code> que devuelva <code>Counter(ventas).most_common(n)</code>.",
    filename: "ejercicio_9_15.py",
    starterCode: `from collections import Counter

# Define top_productos(ventas, n=2) usando Counter y most_common
`,
    solution: `from collections import Counter


def top_productos(ventas, n=2):
    """Devuelve los n productos más frecuentes usando Counter."""
    conteo = Counter(ventas)
    return conteo.most_common(n)`,
    hints: [
      "Crea `conteo = Counter(ventas)` dentro de `top_productos(ventas, n=2)`.",
      "Devuelve `conteo.most_common(n)`.",
      "No escribas ningún bucle manual: `Counter` hace todo el conteo por ti."
    ],
    tests: [
      {
        label: "Top 2 por defecto",
        appendCode: 'print("RET:", repr(top_productos(["café", "pan", "café", "jugo", "café", "pan"])))',
        regex: "(?:^|[\\r\\n])RET: \\[\\('café', 3\\), \\('pan', 2\\)\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía devuelve []",
        appendCode: 'print("RET:", repr(top_productos([])))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: n=1",
        appendCode: 'print("RET:", repr(top_productos(["empanada", "humita", "empanada"], 1)))',
        regex: "(?:^|[\\r\\n])RET: \\[\\('empanada', 2\\)\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["collections"], message: "Importa `Counter` desde `collections`." },
      { requireDefs: ["top_productos"], message: "Define `top_productos`." },
      { requireCalls: ["Counter", "most_common"], message: "Usa `Counter(...)` y `.most_common(...)`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-m8-6-1": {
    id: "ej-m8-6-1",
    level: 2,
    title: "Ejercicio 8-6a: Refactorizar una clase a PEP 8",
    description:
      "Corrige la clase inicial para cumplir PEP 8: renómbrala a <code>LibroBiblioteca</code> (<code>PascalCase</code>), agrega docstring de clase, renombra el método a <code>describir(self)</code> y haz que devuelva <code>f\"{self.titulo} ({self.anio})\"</code>.",
    filename: "ejercicio_m8_6_1.py",
    starterCode: `class libro_biblioteca:
  def __init__(self, titulo, anio = 2024):
    self.titulo = titulo
    self.anio = anio
  def Describir(self):
    print(f"{self.titulo} ({self.anio})")
`,
    solution: `class LibroBiblioteca:
    """Representa un libro del catálogo de la biblioteca."""

    def __init__(self, titulo, anio=2024):
        self.titulo = titulo
        self.anio = anio

    def describir(self):
        """Devuelve el título y el año del libro."""
        return f"{self.titulo} ({self.anio})"`,
    hints: [
      "Renombra la clase a `LibroBiblioteca` y agrega un docstring `\"\"\"...\"\"\"`.",
      "Quita espacios en `anio=2024` y usa 4 espacios de indentación.",
      "Renombra `Describir` a `describir` y cambia `print(...)` por `return f\"{self.titulo} ({self.anio})\"`."
    ],
    tests: [
      {
        label: "Usa el año por defecto 2024",
        appendCode: 'lb = LibroBiblioteca("Papelucho")\nprint("RET:", repr(lb.describir()))',
        regex: "(?:^|[\\r\\n])RET: 'Papelucho \\(2024\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: año explícito",
        appendCode: 'lb = LibroBiblioteca("Sub Terra", 1904)\nprint("RET:", repr(lb.describir()))',
        regex: "(?:^|[\\r\\n])RET: 'Sub Terra \\(1904\\)'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'lb = LibroBiblioteca("Rayuela", 1963)\nprint("RET:", repr(lb.describir()))',
        regex: "(?:^|[\\r\\n])RET: 'Rayuela \\(1963\\)'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["LibroBiblioteca"], message: "Renombra la clase a `LibroBiblioteca` en `PascalCase`." },
      { requireDefs: ["__init__", "describir"], message: "Define `__init__` y `describir` en `snake_case`." },
      { requireDocstring: true, message: "Incluye docstrings en la clase/métodos." },
      { requireReturn: true, message: "Devuelve el texto con `return`." }
    ]
  },

  "ej-m8-6-2": {
    id: "ej-m8-6-2",
    level: 3,
    title: "Ejercicio 8-6b: Dos clases cohesivas con composición y PEP 8",
    description:
      "Crea dos clases con docstring en <code>PascalCase</code> separadas por dos líneas en blanco: <code>Direccion(calle, ciudad)</code> con <code>etiqueta(self)</code> devolviendo <code>&lt;calle&gt;, &lt;ciudad&gt;</code>, y <code>Cliente(nombre, direccion)</code> con <code>ficha(self)</code> devolviendo <code>&lt;nombre&gt; — &lt;etiqueta&gt;</code>.",
    filename: "ejercicio_m8_6_2.py",
    starterCode: `# Define Direccion y Cliente respetando PEP 8 (PascalCase, docstrings y composición)
`,
    solution: `class Direccion:
    """Almacena la dirección postal de despacho."""

    def __init__(self, calle, ciudad):
        self.calle = calle
        self.ciudad = ciudad

    def etiqueta(self):
        return f"{self.calle}, {self.ciudad}"


class Cliente:
    """Representa un cliente junto a su objeto Direccion."""

    def __init__(self, nombre, direccion):
        self.nombre = nombre
        self.direccion = direccion

    def ficha(self):
        return f"{self.nombre} — {self.direccion.etiqueta()}"`,
    hints: [
      "Define `Direccion` con `etiqueta(self)` devolviendo `f\"{self.calle}, {self.ciudad}\"`.",
      "Deja dos líneas en blanco antes de `class Cliente:`.",
      "En `Cliente.ficha(self)` llama a `self.direccion.etiqueta()`."
    ],
    tests: [
      {
        label: "Cliente con dirección en Valparaíso",
        appendCode: 'd = Direccion("Av. Pedro Montt 100", "Valparaíso")\nc = Cliente("Camila", d)\nprint("RET:", repr(c.ficha()))',
        regex: "(?:^|[\\r\\n])RET: 'Camila — Av\\. Pedro Montt 100, Valparaíso'(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: etiqueta directa",
        appendCode: 'd = Direccion("Calle 1", "Cusco")\nprint("RET:", repr(d.etiqueta()))',
        regex: "(?:^|[\\r\\n])RET: 'Calle 1, Cusco'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'c = Cliente("Mateo", Direccion("Colón 50", "Córdoba"))\nprint("RET:", repr(c.ficha()))',
        regex: "(?:^|[\\r\\n])RET: 'Mateo — Colón 50, Córdoba'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["Direccion", "Cliente"], message: "Define `Direccion` y `Cliente`." },
      { requireDefs: ["etiqueta", "ficha"], message: "Define `etiqueta` y `ficha`." },
      { requireDocstring: true, message: "Incluye docstrings en tus clases." },
      { requireReturn: true, message: "Usa `return` en ambos métodos." }
    ]
  },

  "ej-10-1": {
    id: "ej-10-1",
    level: 1,
    title: "Ejercicio 10-1: Contar líneas útiles de una bitácora",
    description:
      "Define <code>contar_lineas_utiles(ruta)</code> que abra <code>ruta</code> con <code>with open(..., encoding='utf-8')</code>, ignore líneas en blanco tras aplicar <code>.strip()</code> y devuelva la tupla <code>(cantidad, texto_unido)</code> uniendo las líneas útiles con <code>' | '</code>.",
    filename: "ejercicio_10_1.py",
    useVfs: true,
    starterCode: `def contar_lineas_utiles(ruta):
    # Abre ruta con with open(..., encoding="utf-8") y cuenta líneas no vacías
    pass
`,
    solution: `def contar_lineas_utiles(ruta):
    utiles = []
    with open(ruta, encoding="utf-8") as f:
        for linea in f:
            limpia = linea.strip()
            if limpia:
                utiles.append(limpia)
    return len(utiles), " | ".join(utiles)`,
    hints: [
      { level: 1, text: "Usa with open(ruta, encoding='utf-8') as f: y recorre línea por línea con for linea in f:." },
      { level: 2, text: "Limpia cada línea con linea.strip(); si el resultado no está vacío, agrégalo a una lista utiles." },
      { level: 3, text: "Devuelve return len(utiles), ' | '.join(utiles) al salir del bloque with." }
    ],
    tests: [
      {
        label: "Caso típico: lee cats.txt desde el VFS",
        inputs: [],
        appendCode: `print(contar_lineas_utiles("cats.txt"))`,
        expectedOutput: "(3, 'Michi | Pelusa | Bigotes')"
      },
      {
        label: "Caso borde: archivo con líneas en blanco intercaladas",
        inputs: [],
        appendCode: `with open("espacios.txt", "w", encoding="utf-8") as f:\n    f.write("  Valdivia  \\n\\n   \\nOsorno\\n")\nprint(contar_lineas_utiles("espacios.txt"))`,
        expectedOutput: "(2, 'Valdivia | Osorno')"
      },
      {
        label: "Caso oculto: archivo vacío",
        inputs: [],
        hidden: true,
        appendCode: `with open("vacio.txt", "w", encoding="utf-8") as f:\n    f.write("   \\n\\n")\nprint(contar_lineas_utiles("vacio.txt"))`,
        expectedOutput: "(0, '')"
      }
    ],
    astChecks: [
      { requireDefs: ["contar_lineas_utiles"], message: "Define la función `contar_lineas_utiles`." },
      { requireDefParams: { contar_lineas_utiles: 1 }, message: "`contar_lineas_utiles` debe recibir 1 parámetro (`ruta`)." },
      { requireParamsUsed: true, message: "Usa el parámetro `ruta` al abrir el archivo." },
      { forbidConstReturn: true, message: "Devuelve el resultado leído del archivo, no una constante." },
      { requireWith: true, message: "Usa `with open(...)` para garantizar el cierre automático." }
    ]
  },

  "ej-10-2": {
    id: "ej-10-2",
    level: 1,
    title: "Ejercicio 10-2: Reemplazar términos en un archivo",
    description:
      "Define <code>reemplazar_en_archivo(ruta, viejo, nuevo)</code> que lea <code>ruta</code> con <code>with open(..., encoding='utf-8')</code> y devuelva una lista con cada línea limpia (<code>.strip()</code>) tras sustituir <code>viejo</code> por <code>nuevo</code>.",
    filename: "ejercicio_10_2.py",
    useVfs: true,
    starterCode: `def reemplazar_en_archivo(ruta, viejo, nuevo):
    # Lee el archivo línea por línea y reemplaza viejo por nuevo
    pass
`,
    solution: `def reemplazar_en_archivo(ruta, viejo, nuevo):
    resultado = []
    with open(ruta, encoding="utf-8") as f:
        for linea in f:
            resultado.append(linea.strip().replace(viejo, nuevo))
    return resultado`,
    hints: [
      { level: 1, text: "Abre ruta con with open(ruta, encoding='utf-8') as f: y recorre cada línea." },
      { level: 2, text: "Aplica linea.strip().replace(viejo, nuevo) y guarda cada resultado en una lista." },
      { level: 3, text: "Devuelve la lista completa al terminar el bloque with." }
    ],
    tests: [
      {
        label: "Caso típico: sustituye Python por Julia en learning_python.txt",
        inputs: [],
        appendCode: `lineas = reemplazar_en_archivo("learning_python.txt", "Python", "Julia")\nprint(len(lineas), lineas[0])`,
        expectedOutput: "3 En Julia puedes guardar datos en listas y diccionarios."
      },
      {
        label: "Caso borde: término ausente deja líneas intactas",
        inputs: [],
        appendCode: `print(reemplazar_en_archivo("cats.txt", "Perro", "Gato"))`,
        expectedOutput: "['Michi', 'Pelusa', 'Bigotes']"
      },
      {
        label: "Caso oculto: archivo en subcarpeta text_files/saludo.txt",
        inputs: [],
        hidden: true,
        appendCode: `print(reemplazar_en_archivo("text_files/saludo.txt", "virtual", "local"))`,
        expectedOutput: "['Hola desde una subcarpeta local.']"
      }
    ],
    astChecks: [
      { requireDefs: ["reemplazar_en_archivo"], message: "Define la función `reemplazar_en_archivo`." },
      { requireDefParams: { reemplazar_en_archivo: 3 }, message: "`reemplazar_en_archivo` debe recibir 3 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta`, `viejo` y `nuevo` dentro de la función." },
      { forbidConstReturn: true, message: "Devuelve las líneas transformadas, no una constante." },
      { requireWith: true, message: "Usa `with open(...)` para leer el archivo." }
    ]
  },

  "ej-10-3": {
    id: "ej-10-3",
    level: 1,
    title: "Ejercicio 10-3: Registrar invitado en archivo",
    description:
      "Define <code>registrar_invitado(ruta, nombre)</code> que escriba <code>f'Invitado: {nombre}\\n'</code> en <code>ruta</code> usando modo <code>'w'</code> con <code>with open</code>, y luego lea el archivo para devolver su texto limpio (<code>.strip()</code>).",
    filename: "ejercicio_10_3.py",
    useVfs: true,
    starterCode: `def registrar_invitado(ruta, nombre):
    # Escribe "Invitado: <nombre>\\n" en modo "w" y devuelve el texto leído
    pass
`,
    solution: `def registrar_invitado(ruta, nombre):
    with open(ruta, "w", encoding="utf-8") as f:
        f.write(f"Invitado: {nombre}\\n")
    with open(ruta, encoding="utf-8") as f:
        return f.read().strip()`,
    hints: [
      { level: 1, text: "Usa un primer bloque with open(ruta, 'w', encoding='utf-8') as f: para escribir el texto." },
      { level: 2, text: "Abre ruta en un segundo bloque with en modo lectura y devuelve f.read().strip()." },
      { level: 3, text: "Asegúrate de incluir el prefijo exacto 'Invitado: ' seguido de nombre y '\\n'." }
    ],
    tests: [
      {
        label: "Caso típico: escribe y verifica en disco a Sofía",
        inputs: [],
        appendCode: `res = registrar_invitado("invitado.txt", "Sofía")\nprint(res)\nwith open("invitado.txt", encoding="utf-8") as f:\n    print(repr(f.read()))`,
        expectedOutput: "Invitado: Sofía\n'Invitado: Sofía\\n'"
      },
      {
        label: "Caso borde: sobrescribe registro anterior con modo 'w'",
        inputs: [],
        appendCode: `registrar_invitado("inv2.txt", "Primero")\nprint(registrar_invitado("inv2.txt", "Segundo"))`,
        expectedOutput: "Invitado: Segundo"
      },
      {
        label: "Caso oculto: nombre con tilde y eñe",
        inputs: [],
        hidden: true,
        appendCode: `print(registrar_invitado("inv3.txt", "Íñigo Peña"))`,
        expectedOutput: "Invitado: Íñigo Peña"
      }
    ],
    astChecks: [
      { requireDefs: ["registrar_invitado"], message: "Define la función `registrar_invitado`." },
      { requireDefParams: { registrar_invitado: 2 }, message: "`registrar_invitado` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta` y `nombre` dentro de la función." },
      { forbidConstReturn: true, message: "Devuelve el contenido leído del archivo, no una constante." },
      { requireWith: true, message: "Usa `with open(...)` para escribir y leer." }
    ]
  },

  "ej-10-4": {
    id: "ej-10-4",
    level: 2,
    title: "Ejercicio 10-4: Libro de visitas acumulativo (Feria de Guadalajara)",
    description:
      "Define <code>agregar_visitas(ruta, nombres)</code> que añada cada nombre de la lista al final de <code>ruta</code> en modo <code>'a'</code> con el formato <code>f'Visita: {nombre}\\n'</code>, y devuelva la cantidad total de líneas acumuladas en el archivo.",
    filename: "ejercicio_10_4.py",
    useVfs: true,
    starterCode: `def agregar_visitas(ruta, nombres):
    # Añade cada nombre en modo "a" y devuelve el total de líneas en ruta
    pass
`,
    solution: `def agregar_visitas(ruta, nombres):
    with open(ruta, "a", encoding="utf-8") as f:
        for nombre in nombres:
            f.write(f"Visita: {nombre}\\n")
    with open(ruta, encoding="utf-8") as f:
        return len(f.readlines())`,
    hints: [
      { level: 1, text: "Abre ruta en modo 'a' (append) para conservar las visitas ya guardadas." },
      { level: 2, text: "Recorre nombres con un for y escribe f'Visita: {nombre}\\n' por cada visitante." },
      { level: 3, text: "Abre el archivo en modo lectura y devuelve len(f.readlines())." }
    ],
    tests: [
      {
        label: "Caso típico: dos tandas consecutivas acumulan sin borrar",
        inputs: [],
        appendCode: `n1 = agregar_visitas("libro.txt", ["Elena", "Tomás"])\nn2 = agregar_visitas("libro.txt", ["Sofía"])\nprint(n1, n2)\nwith open("libro.txt", encoding="utf-8") as f:\n    print(f.read().strip())`,
        expectedOutput: "2 3\nVisita: Elena\nVisita: Tomás\nVisita: Sofía"
      },
      {
        label: "Caso borde: lista vacía no altera el conteo",
        inputs: [],
        appendCode: `print(agregar_visitas("libro_vacio.txt", []))`,
        expectedOutput: "0"
      },
      {
        label: "Caso oculto: conserva visitas previas creadas externamente",
        inputs: [],
        hidden: true,
        appendCode: `with open("previo.txt", "w", encoding="utf-8") as f:\n    f.write("Visita: Ana\\n")\nprint(agregar_visitas("previo.txt", ["Luis", "Mar"]))`,
        expectedOutput: "3"
      }
    ],
    astChecks: [
      { requireDefs: ["agregar_visitas"], message: "Define la función `agregar_visitas`." },
      { requireDefParams: { agregar_visitas: 2 }, message: "`agregar_visitas` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta` y `nombres` dentro de la función." },
      { forbidConstReturn: true, message: "Devuelve el conteo real del archivo, no un número fijo." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireLoops: ["for"], message: "Usa un bucle `for` para escribir cada nombre." }
    ]
  },

  "ej-10-5": {
    id: "ej-10-5",
    level: 2,
    title: "Ejercicio 10-5: Respaldo exclusivo con modo 'x'",
    description:
      "Define <code>crear_respaldo_seguro(ruta, lineas)</code> que intente crear <code>ruta</code> con modo <code>'x'</code> escribiendo cada texto de <code>lineas</code> terminado en <code>\\n</code> y devuelva <code>'CREADO'</code>. Si el archivo ya existe, captura <code>FileExistsError</code> y devuelve <code>'YA_EXISTE'</code> sin sobrescribirlo.",
    filename: "ejercicio_10_5.py",
    useVfs: true,
    starterCode: `def crear_respaldo_seguro(ruta, lineas):
    # Usa try / with open(ruta, "x", ...) y except FileExistsError
    pass
`,
    solution: `def crear_respaldo_seguro(ruta, lineas):
    try:
        with open(ruta, "x", encoding="utf-8") as f:
            for texto in lineas:
                f.write(f"{texto}\\n")
    except FileExistsError:
        return "YA_EXISTE"
    return "CREADO"`,
    hints: [
      { level: 1, text: "Envuelve with open(ruta, 'x', encoding='utf-8') as f: dentro de try / except FileExistsError:." },
      { level: 2, text: "Si el archivo ya existe, entra al except y devuelve 'YA_EXISTE'; si se crea bien, escribe cada línea con '\\n' y devuelve 'CREADO'." },
      { level: 3, text: "Estructura:\ntry:\n    with open(ruta, 'x', encoding='utf-8') as f:\n        for texto in lineas:\n            f.write(f'{texto}\\n')\nexcept FileExistsError:\n    return 'YA_EXISTE'\nreturn 'CREADO'" }
    ],
    tests: [
      {
        label: "Caso típico: primera vez crea y segunda vez protege",
        inputs: [],
        appendCode: `r1 = crear_respaldo_seguro("resp1.txt", ["uno", "dos"])\nr2 = crear_respaldo_seguro("resp1.txt", ["sobrescrito"])\nwith open("resp1.txt", encoding="utf-8") as f:\n    contenido = f.read().strip()\nprint(r1, r2, contenido.replace("\\n", "|"))`,
        expectedOutput: "CREADO YA_EXISTE uno|dos"
      },
      {
        label: "Caso borde: respaldo con lista vacía",
        inputs: [],
        appendCode: `print(crear_respaldo_seguro("resp_vacio.txt", []))`,
        expectedOutput: "CREADO"
      },
      {
        label: "Caso oculto: archivo preexistente del VFS (cats.txt)",
        inputs: [],
        hidden: true,
        appendCode: `print(crear_respaldo_seguro("cats.txt", ["nuevo"]))`,
        expectedOutput: "YA_EXISTE"
      }
    ],
    astChecks: [
      { requireDefs: ["crear_respaldo_seguro"], message: "Define la función `crear_respaldo_seguro`." },
      { requireDefParams: { crear_respaldo_seguro: 2 }, message: "`crear_respaldo_seguro` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta` y `lineas`." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` para proteger la creación exclusiva." },
      { requireExceptTypes: ["FileExistsError"], message: "Captura específicamente `FileExistsError`." }
    ]
  },

  "ej-10-6": {
    id: "ej-10-6",
    level: 1,
    title: "Ejercicio 10-6: Suma segura con try / except / else",
    description:
      "Define <code>sumar_seguro(a, b)</code> que convierta ambos argumentos a <code>int</code> dentro de <code>try</code>. Si ocurre <code>ValueError</code> devuelve <code>'ERROR_VALOR'</code>; en la cláusula <code>else:</code> devuelve la suma entera.",
    filename: "ejercicio_10_6.py",
    starterCode: `def sumar_seguro(a, b):
    # Usa try / except ValueError / else
    pass
`,
    solution: `def sumar_seguro(a, b):
    try:
        x = int(a)
        y = int(b)
    except ValueError:
        return "ERROR_VALOR"
    else:
        return x + y`,
    hints: [
      { level: 1, text: "Convierte a y b con int(a) e int(b) dentro del bloque try." },
      { level: 2, text: "En except ValueError: devuelve 'ERROR_VALOR', y en else: devuelve la suma x + y." },
      { level: 3, text: "Solución:\ndef sumar_seguro(a, b):\n    try:\n        x = int(a)\n        y = int(b)\n    except ValueError:\n        return 'ERROR_VALOR'\n    else:\n        return x + y" }
    ],
    tests: [
      {
        label: "Caso típico: suma dos cadenas numéricas",
        inputs: [],
        appendCode: `print(sumar_seguro("15", "27"))`,
        expectedOutput: "42"
      },
      {
        label: "Caso borde: texto no numérico devuelve ERROR_VALOR",
        inputs: [],
        appendCode: `print(sumar_seguro("doce", "5"))\nprint(sumar_seguro("8", "x"))`,
        expectedOutput: "ERROR_VALOR\nERROR_VALOR"
      },
      {
        label: "Caso oculto: números negativos",
        inputs: [],
        hidden: true,
        appendCode: `print(sumar_seguro("-10", "4"))`,
        expectedOutput: "-6"
      }
    ],
    astChecks: [
      { requireDefs: ["sumar_seguro"], message: "Define la función `sumar_seguro`." },
      { requireDefParams: { sumar_seguro: 2 }, message: "`sumar_seguro` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `a` y `b`." },
      { forbidConstReturn: true, message: "Devuelve el resultado dinámico, no una constante." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireTryElse: true, message: "Incluye la cláusula `else:` para devolver la suma." },
      { requireExceptTypes: ["ValueError"], message: "Captura específicamente `ValueError`." }
    ]
  },

  "ej-10-7": {
    id: "ej-10-7",
    level: 2,
    title: "Ejercicio 10-7: Dividir cuenta de café en Montevideo",
    description:
      "Define <code>dividir_cuenta(total, personas)</code> que convierta <code>total</code> a <code>float</code> y <code>personas</code> a <code>int</code> y calcule <code>total / personas</code>. Captura <code>ValueError</code> devolviendo <code>'DATO_INVALIDO'</code>, <code>ZeroDivisionError</code> devolviendo <code>'SIN_PERSONAS'</code> y en <code>else:</code> devuelve <code>round(cuota, 2)</code>.",
    filename: "ejercicio_10_7.py",
    starterCode: `def dividir_cuenta(total, personas):
    # Captura ValueError y ZeroDivisionError, y usa else para redondear a 2 decimales
    pass
`,
    solution: `def dividir_cuenta(total, personas):
    try:
        cuota = float(total) / int(personas)
    except ValueError:
        return "DATO_INVALIDO"
    except ZeroDivisionError:
        return "SIN_PERSONAS"
    else:
        return round(cuota, 2)`,
    hints: [
      { level: 1, text: "Calcula float(total) / int(personas) dentro de un bloque try." },
      { level: 2, text: "Añade dos cláusulas except: una para ValueError y otra para ZeroDivisionError." },
      { level: 3, text: "En else: devuelve round(cuota, 2)." }
    ],
    tests: [
      {
        label: "Caso típico: divide cuenta entre 3 personas",
        inputs: [],
        appendCode: `print(dividir_cuenta("1000", "3"))`,
        expectedOutput: "333.33"
      },
      {
        label: "Caso borde: cero personas y texto inválido",
        inputs: [],
        appendCode: `print(dividir_cuenta("500", "0"))\nprint(dividir_cuenta("mil", "2"))`,
        expectedOutput: "SIN_PERSONAS\nDATO_INVALIDO"
      },
      {
        label: "Caso oculto: decimales en total",
        inputs: [],
        hidden: true,
        appendCode: `print(dividir_cuenta("125.50", "2"))`,
        expectedOutput: "62.75"
      }
    ],
    astChecks: [
      { requireDefs: ["dividir_cuenta"], message: "Define la función `dividir_cuenta`." },
      { requireDefParams: { dividir_cuenta: 2 }, message: "`dividir_cuenta` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `total` y `personas`." },
      { forbidConstReturn: true, message: "Devuelve la cuota calculada, no una constante." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireTryElse: true, message: "Usa la cláusula `else:`." },
      { requireExceptTypes: ["ValueError", "ZeroDivisionError"], message: "Captura `ValueError` y `ZeroDivisionError`." }
    ]
  },

  "ej-10-8": {
    id: "ej-10-8",
    level: 2,
    title: "Ejercicio 10-8: Leer lote de archivos reportando faltantes",
    description:
      "Define <code>leer_inventario(rutas)</code> que recorra la lista <code>rutas</code> con un <code>for</code>, abra cada archivo con <code>with open</code> dentro de <code>try</code> y añada a una lista resultado las líneas limpias unidas por <code>','</code>. Si un archivo no existe, captura <code>FileNotFoundError</code> y añade <code>f'FALTA:{ruta}'</code> sin detener el bucle.",
    filename: "ejercicio_10_8.py",
    useVfs: true,
    starterCode: `def leer_inventario(rutas):
    # Coloca try / except FileNotFoundError DENTRO del bucle for
    pass
`,
    solution: `def leer_inventario(rutas):
    salida = []
    for ruta in rutas:
        try:
            with open(ruta, encoding="utf-8") as f:
                lineas = [l.strip() for l in f if l.strip()]
        except FileNotFoundError:
            salida.append(f"FALTA:{ruta}")
        else:
            salida.append(",".join(lineas))
    return salida`,
    hints: [
      { level: 1, text: "Coloca el bloque try / except FileNotFoundError dentro del for para no abortar al primer faltante." },
      { level: 2, text: "En except agrega f'FALTA:{ruta}'; si el archivo existe une sus líneas limpias con ','.join(...)." },
      { level: 3, text: "Devuelve la lista salida al terminar de recorrer todas las rutas." }
    ],
    tests: [
      {
        label: "Caso típico: mezcla archivos existentes y uno faltante",
        inputs: [],
        appendCode: `print(leer_inventario(["cats.txt", "peces.txt", "dogs.txt"]))`,
        expectedOutput: "['Michi,Pelusa,Bigotes', 'FALTA:peces.txt', 'Willie,Lucy,Rex']"
      },
      {
        label: "Caso borde: lista vacía de rutas",
        inputs: [],
        appendCode: `print(leer_inventario([]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: todos los archivos faltan",
        inputs: [],
        hidden: true,
        appendCode: `print(leer_inventario(["x.txt", "y.txt"]))`,
        expectedOutput: "['FALTA:x.txt', 'FALTA:y.txt']"
      }
    ],
    astChecks: [
      { requireDefs: ["leer_inventario"], message: "Define la función `leer_inventario`." },
      { requireDefParams: { leer_inventario: 1 }, message: "`leer_inventario` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `rutas`." },
      { forbidConstReturn: true, message: "Devuelve el resultado dinámico, no una constante." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` dentro del bucle." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura específicamente `FileNotFoundError`." },
      { requireLoops: ["for"], message: "Recorre `rutas` con un bucle `for`." }
    ]
  },

  "ej-10-9": {
    id: "ej-10-9",
    level: 2,
    title: "Ejercicio 10-9: Lectura silenciosa con pass",
    description:
      "Define <code>leer_silencioso(rutas)</code> que recorra <code>rutas</code>, acumule en una sola lista todas las líneas limpias (<code>.strip()</code>) de los archivos que sí existen y use <code>pass</code> dentro de <code>except FileNotFoundError:</code> para omitir los archivos ausentes sin error.",
    filename: "ejercicio_10_9.py",
    useVfs: true,
    starterCode: `def leer_silencioso(rutas):
    # Recorre rutas, acumula líneas limpias y usa pass ante FileNotFoundError
    pass
`,
    solution: `def leer_silencioso(rutas):
    elementos = []
    for ruta in rutas:
        try:
            with open(ruta, encoding="utf-8") as f:
                for linea in f:
                    limpia = linea.strip()
                    if limpia:
                        elementos.append(limpia)
        except FileNotFoundError:
            pass
    return elementos`,
    hints: [
      { level: 1, text: "Inicializa elementos = [] antes del bucle for ruta in rutas:." },
      { level: 2, text: "Dentro de try abre cada archivo con with open y agrega cada línea limpia a elementos." },
      { level: 3, text: "En except FileNotFoundError: escribe únicamente pass." }
    ],
    tests: [
      {
        label: "Caso típico: omite peces.txt en silencio",
        inputs: [],
        appendCode: `print(leer_silencioso(["cats.txt", "peces.txt", "dogs.txt"]))`,
        expectedOutput: "['Michi', 'Pelusa', 'Bigotes', 'Willie', 'Lucy', 'Rex']"
      },
      {
        label: "Caso borde: ningún archivo existe",
        inputs: [],
        appendCode: `print(leer_silencioso(["no1.txt", "no2.txt"]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: solo un archivo válido en subcarpeta",
        inputs: [],
        hidden: true,
        appendCode: `print(leer_silencioso(["fantasma.txt", "text_files/saludo.txt"]))`,
        expectedOutput: "['Hola desde una subcarpeta virtual.']"
      }
    ],
    astChecks: [
      { requireDefs: ["leer_silencioso"], message: "Define la función `leer_silencioso`." },
      { requireDefParams: { leer_silencioso: 1 }, message: "`leer_silencioso` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `rutas`." },
      { forbidConstReturn: true, message: "Devuelve las líneas acumuladas, no una constante." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura `FileNotFoundError`." },
      { requirePass: true, message: "Usa `pass` dentro del bloque `except` para fallar en silencio." }
    ]
  },

  "ej-10-10": {
    id: "ej-10-10",
    level: 2,
    title: "Ejercicio 10-10: Contar apariciones de un término en un texto",
    description:
      "Define <code>contar_termino(ruta, palabra)</code> que lea <code>ruta</code> con <code>with open</code> dentro de <code>try / except FileNotFoundError</code>. Si el archivo no existe devuelve <code>-1</code>; si existe, devuelve cuántas veces aparece <code>palabra</code> sin distinguir mayúsculas ni minúsculas.",
    filename: "ejercicio_10_10.py",
    useVfs: true,
    starterCode: `def contar_termino(ruta, palabra):
    # Devuelve -1 si falta el archivo, o el conteo sin distinguir mayúsculas
    pass
`,
    solution: `def contar_termino(ruta, palabra):
    try:
        with open(ruta, encoding="utf-8") as f:
            texto = f.read().lower()
    except FileNotFoundError:
        return -1
    else:
        return texto.count(palabra.lower())`,
    hints: [
      { level: 1, text: "Lee el texto con f.read().lower() dentro de try y devuelve -1 en except FileNotFoundError." },
      { level: 2, text: "Usa texto.count(palabra.lower()) para contar sin distinguir mayúsculas." },
      { level: 3, text: "Coloca el return texto.count(palabra.lower()) en la cláusula else:." }
    ],
    tests: [
      {
        label: "Caso típico: busca 'hermana' en alicia.txt",
        inputs: [],
        appendCode: `print(contar_termino("alicia.txt", "HERMANA"))`,
        expectedOutput: "2"
      },
      {
        label: "Caso borde: archivo inexistente devuelve -1",
        inputs: [],
        appendCode: `print(contar_termino("novela_perdida.txt", "python"))`,
        expectedOutput: "-1"
      },
      {
        label: "Caso oculto: busca 'python' en learning_python.txt",
        inputs: [],
        hidden: true,
        appendCode: `print(contar_termino("learning_python.txt", "Python"))`,
        expectedOutput: "3"
      }
    ],
    astChecks: [
      { requireDefs: ["contar_termino"], message: "Define la función `contar_termino`." },
      { requireDefParams: { contar_termino: 2 }, message: "`contar_termino` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta` y `palabra`." },
      { forbidConstReturn: true, message: "Devuelve el conteo calculado, no una constante." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura `FileNotFoundError`." }
    ]
  },

  "ej-10-11": {
    id: "ej-10-11",
    level: 1,
    title: "Ejercicio 10-11: Guardar y leer un número favorito en JSON",
    description:
      "Importa <code>json</code> y define dos funciones: <code>guardar_numero(numero, ruta)</code> que guarde <code>numero</code> en <code>ruta</code> con <code>json.dump()</code>, y <code>leer_numero(ruta)</code> que lo recupere con <code>json.load()</code> y lo devuelva.",
    filename: "ejercicio_10_11.py",
    useVfs: true,
    starterCode: `import json

def guardar_numero(numero, ruta):
    # Guarda numero en ruta con with open(..., "w") y json.dump()
    pass

def leer_numero(ruta):
    # Lee y devuelve el dato guardado en ruta con json.load()
    pass
`,
    solution: `import json

def guardar_numero(numero, ruta):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(numero, f)

def leer_numero(ruta):
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)`,
    hints: [
      { level: 1, text: "En guardar_numero usa with open(ruta, 'w', encoding='utf-8') as f: json.dump(numero, f)." },
      { level: 2, text: "En leer_numero usa with open(ruta, encoding='utf-8') as f: return json.load(f)." },
      { level: 3, text: "Recuerda usar dump y load (sin 's') porque trabajas directamente con archivos." }
    ],
    tests: [
      {
        label: "Caso típico: guarda y recupera 42",
        inputs: [],
        appendCode: `guardar_numero(42, "fav.json")\nval = leer_numero("fav.json")\nprint(val, type(val).__name__)`,
        expectedOutput: "42 int"
      },
      {
        label: "Caso borde: guarda y recupera 0",
        inputs: [],
        appendCode: `guardar_numero(0, "cero.json")\nprint(leer_numero("cero.json"))`,
        expectedOutput: "0"
      },
      {
        label: "Caso oculto: lee numeros.json preexistente del VFS",
        inputs: [],
        hidden: true,
        appendCode: `print(leer_numero("numeros.json"))`,
        expectedOutput: "[2, 3, 5, 7, 11, 13]"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa el módulo `json`." },
      { requireDefs: ["guardar_numero", "leer_numero"], message: "Define `guardar_numero` y `leer_numero`." },
      { requireDefParams: { guardar_numero: 2, leer_numero: 1 }, message: "Respeta la cantidad de parámetros de cada función." },
      { requireParamsUsed: true, message: "Usa todos los parámetros definidos." },
      { forbidConstReturn: true, message: "Devuelve el valor cargado desde el archivo." },
      { requireWith: true, message: "Usa `with open(...)`." }
    ]
  },

  "ej-10-12": {
    id: "ej-10-12",
    level: 2,
    title: "Ejercicio 10-12: Cargar o inicializar configuración JSON",
    description:
      "Define <code>cargar_o_inicializar(ruta, defecto)</code> que intente leer <code>ruta</code> con <code>json.load()</code>. Si el archivo no existe o está corrupto (<code>FileNotFoundError</code> o <code>json.JSONDecodeError</code>), guarda <code>defecto</code> en <code>ruta</code> con <code>json.dump()</code> y devuelve <code>defecto</code>.",
    filename: "ejercicio_10_12.py",
    useVfs: true,
    starterCode: `import json

def cargar_o_inicializar(ruta, defecto):
    # Intenta cargar con json.load(); si falla, guarda defecto y devuélvelo
    pass
`,
    solution: `import json

def cargar_o_inicializar(ruta, defecto):
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        with open(ruta, "w", encoding="utf-8") as f:
            json.dump(defecto, f, ensure_ascii=False)
        return defecto`,
    hints: [
      { level: 1, text: "Intenta abrir y devolver json.load(f) dentro de try." },
      { level: 2, text: "Captura (FileNotFoundError, json.JSONDecodeError) en una tupla." },
      { level: 3, text: "Dentro del except escribe defecto en ruta con json.dump(defecto, f, ensure_ascii=False) y devuelve defecto." }
    ],
    tests: [
      {
        label: "Caso típico: crea archivo nuevo y luego lo recupera",
        inputs: [],
        appendCode: `v1 = cargar_o_inicializar("cfg.json", {"ciudad": "Bogotá"})\nv2 = cargar_o_inicializar("cfg.json", {"ciudad": "Otra"})\nprint(v1, v2)`,
        expectedOutput: "{'ciudad': 'Bogotá'} {'ciudad': 'Bogotá'}"
      },
      {
        label: "Caso borde: recupera archivo JSON corrupto",
        inputs: [],
        appendCode: `with open("roto.json", "w", encoding="utf-8") as f:\n    f.write("{mal")\nprint(cargar_o_inicializar("roto.json", [1, 2]))`,
        expectedOutput: "[1, 2]"
      },
      {
        label: "Caso oculto: lee archivo JSON válido existente (numeros.json)",
        inputs: [],
        hidden: true,
        appendCode: `print(cargar_o_inicializar("numeros.json", []))`,
        expectedOutput: "[2, 3, 5, 7, 11, 13]"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa el módulo `json`." },
      { requireDefs: ["cargar_o_inicializar"], message: "Define `cargar_o_inicializar`." },
      { requireDefParams: { cargar_o_inicializar: 2 }, message: "`cargar_o_inicializar` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `ruta` y `defecto`." },
      { forbidConstReturn: true, message: "Devuelve el dato cargado o inicializado." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura `FileNotFoundError` (y `json.JSONDecodeError`)." }
    ]
  },

  "ej-10-13": {
    id: "ej-10-13",
    level: 3,
    title: "Ejercicio 10-13: Verificar lector refactorizado en funciones",
    description:
      "Refactoriza el patrón de usuario JSON en tres funciones colaboradoras: <code>obtener_perfil(ruta)</code> (devuelve el diccionario guardado o <code>None</code> si falta/está corrupto), <code>guardar_perfil(ruta, perfil)</code> y <code>verificar_lector(ruta, nombre_actual)</code>. Si el perfil guardado tiene <code>'nombre' == nombre_actual</code> devuelve <code>f'BIENVENIDO:{nombre_actual}'</code>; en caso contrario guarda <code>{'nombre': nombre_actual}</code> y devuelve <code>f'REGISTRADO:{nombre_actual}'</code>.",
    filename: "ejercicio_10_13.py",
    useVfs: true,
    starterCode: `import json

def obtener_perfil(ruta):
    pass

def guardar_perfil(ruta, perfil):
    pass

def verificar_lector(ruta, nombre_actual):
    pass
`,
    solution: `import json

def obtener_perfil(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return None

def guardar_perfil(ruta, perfil):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(perfil, f, ensure_ascii=False)

def verificar_lector(ruta, nombre_actual):
    perfil = obtener_perfil(ruta)
    if isinstance(perfil, dict) and perfil.get("nombre") == nombre_actual:
        return f"BIENVENIDO:{nombre_actual}"
    guardar_perfil(ruta, {"nombre": nombre_actual})
    return f"REGISTRADO:{nombre_actual}"`,
    hints: [
      { level: 1, text: "obtener_perfil(ruta) lee con json.load y devuelve None si captura (FileNotFoundError, json.JSONDecodeError)." },
      { level: 2, text: "verificar_lector llama a obtener_perfil(ruta) y compara perfil.get('nombre') == nombre_actual." },
      { level: 3, text: "Si no coincide o es None, llama a guardar_perfil(ruta, {'nombre': nombre_actual}) y devuelve f'REGISTRADO:{nombre_actual}'." }
    ],
    tests: [
      {
        label: "Caso típico: registra primera vez y da bienvenida la segunda",
        inputs: [],
        appendCode: `r1 = verificar_lector("lector.json", "Valeria")\nr2 = verificar_lector("lector.json", "Valeria")\nprint(r1, r2)`,
        expectedOutput: "REGISTRADO:Valeria BIENVENIDO:Valeria"
      },
      {
        label: "Caso borde: cambio de lector actualiza el archivo",
        inputs: [],
        appendCode: `r1 = verificar_lector("lector2.json", "Ana")\nr2 = verificar_lector("lector2.json", "Diego")\nr3 = verificar_lector("lector2.json", "Diego")\nprint(r1, r2, r3)`,
        expectedOutput: "REGISTRADO:Ana REGISTRADO:Diego BIENVENIDO:Diego"
      },
      {
        label: "Caso oculto: tolera archivo corrupto previo",
        inputs: [],
        hidden: true,
        appendCode: `with open("lector_roto.json", "w", encoding="utf-8") as f:\n    f.write("<<<")\nprint(verificar_lector("lector_roto.json", "Sofía"))`,
        expectedOutput: "REGISTRADO:Sofía"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa `json`." },
      { requireDefs: ["obtener_perfil", "guardar_perfil", "verificar_lector"], message: "Define las 3 funciones colaboradoras." },
      { requireDefParams: { obtener_perfil: 1, guardar_perfil: 2, verificar_lector: 2 }, message: "Respeta los parámetros de cada función." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve resultados dinámicos." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` en `obtener_perfil`." }
    ]
  },

  "ej-m9-p3-1": {
    id: "ej-m9-p3-1",
    level: 1,
    title: "Proyecto 3 · Etapa 1: Capa de persistencia JSON segura",
    description:
      "Implementa <code>guardar_gastos(ruta, gastos)</code> (con <code>json.dump(..., ensure_ascii=False, indent=2)</code>) y <code>cargar_gastos(ruta)</code>, que devuelva la lista guardada o <code>[]</code> si el archivo no existe o contiene JSON corrupto.",
    filename: "proyecto3_etapa1.py",
    useVfs: true,
    starterCode: `import json

def guardar_gastos(ruta, gastos):
    # Completa: abre ruta en modo "w" con encoding="utf-8" y guarda gastos en JSON
    pass

def cargar_gastos(ruta):
    # Completa: lee JSON con try / except (FileNotFoundError, json.JSONDecodeError) -> []
    pass
`,
    solution: `import json

def guardar_gastos(ruta, gastos):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(gastos, f, ensure_ascii=False, indent=2)

def cargar_gastos(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            datos = json.load(f)
            return datos if isinstance(datos, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []`,
    hints: [
      { level: 1, text: "Usa with open(ruta, 'w', encoding='utf-8') as f: en guardar_gastos." },
      { level: 2, text: "En cargar_gastos captura (FileNotFoundError, json.JSONDecodeError) y devuelve []." },
      { level: 3, text: "Comprueba además que el resultado cargado sea una lista (o devuelve [] si el archivo estaba vacío)." }
    ],
    tests: [
      {
        label: "Caso típico: guarda y recupera gastos con tildes",
        inputs: [],
        appendCode: `g = [{"categoria": "alimentación", "monto": 12000, "descripcion": "Almuerzo en Valdivia"}]\nguardar_gastos("p3_1.json", g)\nprint(cargar_gastos("p3_1.json"))`,
        expectedOutput: "[{'categoria': 'alimentación', 'monto': 12000, 'descripcion': 'Almuerzo en Valdivia'}]"
      },
      {
        label: "Caso borde: archivo inexistente devuelve []",
        inputs: [],
        appendCode: `print(cargar_gastos("no_existe_p3.json"))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: archivo JSON corrupto devuelve []",
        inputs: [],
        hidden: true,
        appendCode: `with open("p3_roto.json", "w", encoding="utf-8") as f:\n    f.write("{corrupto")\nprint(cargar_gastos("p3_roto.json"))`,
        expectedOutput: "[]"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa `json`." },
      { requireDefs: ["guardar_gastos", "cargar_gastos"], message: "Define `guardar_gastos` y `cargar_gastos`." },
      { requireDefParams: { guardar_gastos: 2, cargar_gastos: 1 }, message: "Respeta los parámetros de ambas funciones." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve el resultado cargado desde disco." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura `FileNotFoundError` (y `json.JSONDecodeError`)." }
    ]
  },

  "ej-m9-p3-2": {
    id: "ej-m9-p3-2",
    level: 2,
    title: "Proyecto 3 · Etapa 2: Clase BitacoraViaje con persistencia",
    description:
      "Reutiliza <code>cargar_gastos</code> y <code>guardar_gastos</code> dentro de la clase <code>BitacoraViaje(ruta)</code>. Su método <code>registrar(categoria, monto, descripcion)</code> rechaza <code>monto &lt;= 0</code> devolviendo <code>False</code>; si es válido, agrega el diccionario a <code>self.gastos</code>, guarda en disco y devuelve <code>True</code>. El método <code>total_por_categoria()</code> devuelve un diccionario <code>{categoria: suma}</code>.",
    filename: "proyecto3_etapa2.py",
    useVfs: true,
    starterCode: `import json

def guardar_gastos(ruta, gastos):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(gastos, f, ensure_ascii=False, indent=2)

def cargar_gastos(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            datos = json.load(f)
            return datos if isinstance(datos, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []

class BitacoraViaje:
    def __init__(self, ruta):
        pass

    def registrar(self, categoria, monto, descripcion):
        pass

    def total_por_categoria(self):
        pass
`,
    solution: `import json

def guardar_gastos(ruta, gastos):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(gastos, f, ensure_ascii=False, indent=2)

def cargar_gastos(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            datos = json.load(f)
            return datos if isinstance(datos, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []

class BitacoraViaje:
    def __init__(self, ruta):
        self.ruta = ruta
        self.gastos = cargar_gastos(ruta)

    def registrar(self, categoria, monto, descripcion):
        if monto <= 0:
            return False
        self.gastos.append({
            "categoria": categoria,
            "monto": monto,
            "descripcion": descripcion,
        })
        guardar_gastos(self.ruta, self.gastos)
        return True

    def total_por_categoria(self):
        totales = {}
        for g in self.gastos:
            cat = g["categoria"]
            totales[cat] = totales.get(cat, 0) + g["monto"]
        return totales`,
    hints: [
      { level: 1, text: "En __init__ guarda self.ruta = ruta y self.gastos = cargar_gastos(ruta)." },
      { level: 2, text: "En registrar verifica if monto <= 0: return False; si es válido agrega el dict, llama a guardar_gastos y devuelve True." },
      { level: 3, text: "En total_por_categoria acumula con totales[cat] = totales.get(cat, 0) + g['monto']." }
    ],
    tests: [
      {
        label: "Caso típico: registra gastos y persiste entre instancias",
        inputs: [],
        appendCode: `b1 = BitacoraViaje("p3_viaje.json")\nprint(b1.registrar("transporte", 15000, "Bus"), b1.registrar("comida", 8000, "Cena"))\nb2 = BitacoraViaje("p3_viaje.json")\nb2.registrar("transporte", 5000, "Ferry")\nprint(b2.total_por_categoria())`,
        expectedOutput: "True True\n{'transporte': 20000, 'comida': 8000}"
      },
      {
        label: "Caso borde: rechaza montos negativos o cero",
        inputs: [],
        appendCode: `b = BitacoraViaje("p3_borde.json")\nprint(b.registrar("comida", 0, "Gratis"), b.registrar("comida", -500, "Error"), b.total_por_categoria())`,
        expectedOutput: "False False {}"
      },
      {
        label: "Caso oculto: bitácora vacía sobre archivo inexistente",
        inputs: [],
        hidden: true,
        appendCode: `b = BitacoraViaje("p3_inexistente.json")\nprint(len(b.gastos), b.total_por_categoria())`,
        expectedOutput: "0 {}"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa `json`." },
      { requireClasses: ["BitacoraViaje"], message: "Define la clase `BitacoraViaje`." },
      { requireDefs: ["cargar_gastos", "guardar_gastos", "registrar", "total_por_categoria"], message: "Define las funciones de persistencia y los métodos de `BitacoraViaje`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros definidos." },
      { forbidConstReturn: true, message: "Devuelve resultados reales, no constantes." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` en la carga." }
    ]
  },

  "ej-m9-p3-3": {
    id: "ej-m9-p3-3",
    level: 3,
    title: "Proyecto 3 · Etapa 3: Exportador resiliente de resumen (.txt)",
    description:
      "Implementa <code>cargar_gastos(ruta)</code> y <code>exportar_resumen(ruta_json, ruta_txt)</code>. Esta última lee el JSON, descarta registros malformados (sin claves válidas o monto no numérico/no positivo) usando <code>try / except</code> dentro del bucle, escribe en <code>ruta_txt</code> las categorías ordenadas alfabéticamente (<code>f'{cat}: ${subtotal}\\n'</code>) seguidas de <code>f'TOTAL: ${gran_total}\\n'</code>, y devuelve la cantidad de registros válidos procesados.",
    filename: "proyecto3_etapa3.py",
    useVfs: true,
    starterCode: `import json

def cargar_gastos(ruta):
    # Carga segura devolviendo [] ante FileNotFoundError o JSONDecodeError
    pass

def exportar_resumen(ruta_json, ruta_txt):
    # Procesa gastos válidos, escribe el resumen ordenado en ruta_txt y devuelve el conteo válido
    pass
`,
    solution: `import json

def cargar_gastos(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            datos = json.load(f)
            return datos if isinstance(datos, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def exportar_resumen(ruta_json, ruta_txt):
    gastos = cargar_gastos(ruta_json)
    totales = {}
    validos = 0
    for item in gastos:
        try:
            cat = str(item["categoria"]).strip()
            monto = int(item["monto"])
            if not cat or monto <= 0:
                continue
        except (KeyError, TypeError, ValueError):
            continue
        totales[cat] = totales.get(cat, 0) + monto
        validos += 1

    with open(ruta_txt, "w", encoding="utf-8") as f:
        for cat in sorted(totales):
            f.write(f"{cat}: \${totales[cat]}\\n")
        f.write(f"TOTAL: \${sum(totales.values())}\\n")
    return validos`,
    hints: [
      { level: 1, text: "Itera sobre cargar_gastos(ruta_json) colocando try / except (KeyError, TypeError, ValueError): continue dentro del bucle." },
      { level: 2, text: "Verifica que la categoría no esté vacía y que monto > 0; acumula en totales e incrementa validos." },
      { level: 3, text: "Escribe cada categoría en orden sorted(totales) con f'{cat}: ${totales[cat]}\\n', añade 'TOTAL: $...' al final y devuelve validos." }
    ],
    tests: [
      {
        label: "Caso típico: ignora registro corrupto y ordena categorías",
        inputs: [],
        appendCode: `import json\ndatos = [{"categoria": "transporte", "monto": 15000}, {"categoria": "comida", "monto": "mil"}, {"categoria": "comida", "monto": 8500}, {"sin_clave": 1}]\nwith open("p3_e3.json", "w", encoding="utf-8") as f:\n    json.dump(datos, f)\ncant = exportar_resumen("p3_e3.json", "p3_e3.txt")\nwith open("p3_e3.txt", encoding="utf-8") as f:\n    print(cant)\n    print(f.read().strip())`,
        expectedOutput: "2\ncomida: $8500\ntransporte: $15000\nTOTAL: $23500"
      },
      {
        label: "Caso borde: archivo JSON inexistente genera TOTAL: $0",
        inputs: [],
        appendCode: `cant = exportar_resumen("no_hay.json", "p3_vacio.txt")\nwith open("p3_vacio.txt", encoding="utf-8") as f:\n    print(cant, f.read().strip())`,
        expectedOutput: "0 TOTAL: $0"
      },
      {
        label: "Caso oculto: ignora montos negativos y suma múltiples registros de la misma categoría",
        inputs: [],
        hidden: true,
        appendCode: `import json\ndatos = [{"categoria": "alojamiento", "monto": 30000}, {"categoria": "alojamiento", "monto": 25000}, {"categoria": "comida", "monto": -1000}]\nwith open("p3_occ.json", "w", encoding="utf-8") as f:\n    json.dump(datos, f)\ncant = exportar_resumen("p3_occ.json", "p3_occ.txt")\nwith open("p3_occ.txt", encoding="utf-8") as f:\n    print(cant)\n    print(f.read().strip())`,
        expectedOutput: "2\nalojamiento: $55000\nTOTAL: $55000"
      }
    ],
    astChecks: [
      { requireImports: ["json"], message: "Importa `json`." },
      { requireDefs: ["cargar_gastos", "exportar_resumen"], message: "Define `cargar_gastos` y `exportar_resumen`." },
      { requireDefParams: { cargar_gastos: 1, exportar_resumen: 2 }, message: "Respeta los parámetros de ambas funciones." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve el conteo real de registros válidos." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` para tolerar archivos faltantes y registros dañados." }
    ]
  },

  "ej-11-1": {
    id: "ej-11-1",
    level: 1,
    title: "Ejercicio 11-1 (Tipo i): Completar pruebas de ciudad y país",
    description:
      "<strong>Tipo (i) — Completar casos de prueba:</strong> En <code>test_ciudades.py</code>, completa <code>test_ciudad_pais</code> y agrega un segundo método <code>test_con_espacios</code> para verificar que <code>obtener_ciudad_pais(ciudad, pais)</code> limpia espacios y devuelve <code>\"Santiago, Chile\"</code>. Tus pruebas se validarán también contra mutantes con error.",
    mainFile: "test_ciudades.py",
    useUnittest: true,
    starterFiles: {
      "ciudades.py": `def obtener_ciudad_pais(ciudad, pais):
    return f"{ciudad.strip()}, {pais.strip()}".title()
`,
      "test_ciudades.py": `import unittest
from ciudades import obtener_ciudad_pais


class CiudadesTestCase(unittest.TestCase):
    def test_ciudad_pais(self):
        # Completa la aserción con self.assertEqual(...)
        pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "ciudades.py": `def obtener_ciudad_pais(ciudad, pais):
    return f"{ciudad.strip()}, {pais.strip()}".title()
`,
      "test_ciudades.py": `import unittest
from ciudades import obtener_ciudad_pais


class CiudadesTestCase(unittest.TestCase):
    def test_ciudad_pais(self):
        res = obtener_ciudad_pais("santiago", "chile")
        self.assertEqual(res, "Santiago, Chile")

    def test_con_espacios(self):
        res = obtener_ciudad_pais("  lima ", " perú ")
        self.assertEqual(res, "Lima, Perú")


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Reemplaza `pass` en `test_ciudad_pais` por `self.assertEqual(obtener_ciudad_pais(\"santiago\", \"chile\"), \"Santiago, Chile\")`.",
      "Agrega un segundo método `test_con_espacios(self)` que pase una ciudad y país con espacios extra y verifique el formato limpio.",
      "Asegúrate de llamar a `obtener_ciudad_pais` en ambos métodos para que tus pruebas fallen si la función está rota."
    ],
    tests: [
      {
        label: "Pasan >= 2 pruebas contra la implementación correcta (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta función que devuelve texto vacío (debe fallar)",
        inputs: [],
        filesOverride: { "ciudades.py": "def obtener_ciudad_pais(ciudad, pais):\n    return ''\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta función que olvida .strip() (debe fallar)",
        inputs: [],
        filesOverride: { "ciudades.py": "def obtener_ciudad_pais(ciudad, pais):\n    return f'{ciudad}, {pais}'.title()\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "ciudades"], message: "Importa `unittest` y `ciudades` en `test_ciudades.py`." },
      { requireMinTestMethods: 2, message: "Define al menos 2 métodos `test_*`." },
      { requireCalls: ["obtener_ciudad_pais", "assertEqual"], message: "Llama a `obtener_ciudad_pais(...)` y usa `self.assertEqual(...)`." },
      { forbidEmptyTests: true, message: "Ningún método `test_*` puede quedar vacío o sin aserción." },
      { forbidTrivialAsserts: true, message: "Evita aserciones triviales como `assertTrue(True)` o `assertEqual(1, 1)`." },
      { requireDistinctTestCalls: 2, message: "Escribe al menos 2 aserciones distintas entre sí." }
    ]
  },

  "ej-11-2": {
    id: "ej-11-2",
    level: 2,
    title: "Ejercicio 11-2 (Tipo iii): Corregir población opcional y verificar con pruebas",
    description:
      "<strong>Tipo (iii) — Encontrar y corregir el fallo:</strong> En <code>ciudades.py</code>, <code>obtener_ciudad_pais(ciudad, pais, poblacion=None)</code> tiene un bug (ignora <code>poblacion</code> o falla con <code>0</code>). Corrígela para devolver <code>\"&lt;Ciudad&gt;, &lt;Pais&gt; - población &lt;n&gt;\"</code> cuando <code>poblacion is not None</code>, y completa <code>test_ciudad_pais_poblacion</code> en <code>test_ciudades.py</code>.",
    mainFile: "test_ciudades.py",
    useUnittest: true,
    starterFiles: {
      "ciudades.py": `def obtener_ciudad_pais(ciudad, pais, poblacion=None):
    # Bug: ignora el parámetro poblacion
    return f"{ciudad.strip()}, {pais.strip()}".title()
`,
      "test_ciudades.py": `import unittest
from ciudades import obtener_ciudad_pais


class CiudadesTestCase(unittest.TestCase):
    def test_ciudad_pais(self):
        self.assertEqual(obtener_ciudad_pais("santiago", "chile"), "Santiago, Chile")

    def test_ciudad_pais_poblacion(self):
        # Verifica el caso con poblacion=5000000
        pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "ciudades.py": `def obtener_ciudad_pais(ciudad, pais, poblacion=None):
    base = f"{ciudad.strip()}, {pais.strip()}".title()
    if poblacion is not None:
        return f"{base} - población {poblacion}"
    return base
`,
      "test_ciudades.py": `import unittest
from ciudades import obtener_ciudad_pais


class CiudadesTestCase(unittest.TestCase):
    def test_ciudad_pais(self):
        self.assertEqual(obtener_ciudad_pais("santiago", "chile"), "Santiago, Chile")

    def test_ciudad_pais_poblacion(self):
        res = obtener_ciudad_pais("santiago", "chile", poblacion=5000000)
        self.assertEqual(res, "Santiago, Chile - población 5000000")


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "En `ciudades.py` usa `if poblacion is not None:` (no `if poblacion:`) para cubrir también el borde `0`.",
      "Devuelve `f\"{base} - población {poblacion}\"` cuando hay población.",
      "En `test_ciudades.py`, reemplaza `pass` por `self.assertEqual(obtener_ciudad_pais(\"santiago\", \"chile\", poblacion=5000000), \"Santiago, Chile - población 5000000\")`."
    ],
    tests: [
      {
        label: "Pasan >= 2 pruebas unitarias (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Verifica retorno real con poblacion=5000000",
        appendCode: 'print("RET:", repr(obtener_ciudad_pais("valparaíso", "chile", 300000)))',
        regex: "(?:^|[\\r\\n])RET: 'Valparaíso, Chile - población 300000'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto borde: poblacion=0 debe incluirse",
        appendCode: 'print("RET:", repr(obtener_ciudad_pais("puerto williams", "chile", 0)))',
        regex: "(?:^|[\\r\\n])RET: 'Puerto Williams, Chile - población 0'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "ciudades"], message: "Importa `unittest` y `ciudades`." },
      { requireMinTestMethods: 2, message: "Define al menos 2 métodos `test_*`." },
      { requireCalls: ["obtener_ciudad_pais", "assertEqual"], message: "Usa `obtener_ciudad_pais` y `self.assertEqual`." },
      { forbidEmptyTests: true, message: "No dejes métodos `test_*` vacíos." },
      { requireDistinctTestCalls: 2, message: "Incluye al menos 2 aserciones distintas." }
    ]
  },

  "ej-m10-1-3": {
    id: "ej-m10-1-3",
    level: 2,
    title: "Ejercicio 10-1c (Tipo ii): Escribir pruebas contra mutantes de descuento",
    description:
      "<strong>Tipo (ii) — Escribir pruebas (verificación por mutantes):</strong> En <code>test_descuentos.py</code>, escribe al menos 2 métodos <code>test_*</code> para probar <code>aplicar_descuento(monto, pct)</code> de <code>descuentos.py</code>: un caso típico (por ejemplo <code>10000</code> con <code>10%</code> → <code>9000</code>) y un caso borde (<code>0%</code> o <code>100%</code>). Tus pruebas deben pasar con la función correcta y <strong>fallar</strong> frente a 2 mutantes defectuosos escondidos.",
    mainFile: "test_descuentos.py",
    useUnittest: true,
    starterFiles: {
      "descuentos.py": `def aplicar_descuento(monto, pct):
    """Aplica descuento entero en porcentaje (0 a 100)."""
    if pct <= 0:
        return monto
    if pct >= 100:
        return 0
    return monto - (monto * pct // 100)
`,
      "test_descuentos.py": `import unittest
from descuentos import aplicar_descuento


class TestDescuentos(unittest.TestCase):
    # Escribe al menos 2 métodos test_* (caso típico y caso borde)
    pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "descuentos.py": `def aplicar_descuento(monto, pct):
    """Aplica descuento entero en porcentaje (0 a 100)."""
    if pct <= 0:
        return monto
    if pct >= 100:
        return 0
    return monto - (monto * pct // 100)
`,
      "test_descuentos.py": `import unittest
from descuentos import aplicar_descuento


class TestDescuentos(unittest.TestCase):
    def test_descuento_tipico(self):
        self.assertEqual(aplicar_descuento(10000, 10), 9000)

    def test_descuento_borde_cero(self):
        self.assertEqual(aplicar_descuento(5000, 0), 5000)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Define `def test_descuento_tipico(self):` llamando a `aplicar_descuento(10000, 10)` y esperando `9000`.",
      "Define un segundo método `def test_descuento_borde_cero(self):` probando `pct=0` (debe devolver el mismo `monto`).",
      "Asegúrate de usar `self.assertEqual(...)` en ambos métodos sin dejar `pass`."
    ],
    tests: [
      {
        label: "Pasa contra la implementación correcta (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta bug que SUMA el descuento en vez de restar (debe fallar)",
        inputs: [],
        filesOverride: { "descuentos.py": "def aplicar_descuento(monto, pct):\n    return monto + (monto * pct // 100)\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta bug que siempre devuelve 0 (debe fallar)",
        inputs: [],
        filesOverride: { "descuentos.py": "def aplicar_descuento(monto, pct):\n    return 0\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "descuentos"], message: "Importa `unittest` y `descuentos`." },
      { requireMinTestMethods: 2, message: "Define al menos 2 métodos `test_*`." },
      { requireCalls: ["aplicar_descuento", "assertEqual"], message: "Llama a `aplicar_descuento` y usa `self.assertEqual`." },
      { forbidEmptyTests: true, message: "No dejes métodos `test_*` vacíos." },
      { forbidTrivialAsserts: true, message: "No uses aserciones triviales." },
      { requireDistinctTestCalls: 2, message: "Incluye al menos 2 aserciones distintas." }
    ]
  },

  "ej-11-3": {
    id: "ej-11-3",
    level: 2,
    title: "Ejercicio 11-3 (Tipo i/ii): Probar la clase Empleado con setUp()",
    description:
      "<strong>Tipo (i) — Completar clase y pruebas con <code>setUp()</code>:</strong> En <code>empleado.py</code> implementa <code>dar_aumento(self, aumento=5000)</code> sumando <code>aumento</code> a <code>self.salario_anual</code>. En <code>test_empleado.py</code> completa <code>test_dar_aumento_por_defecto</code> y <code>test_dar_aumento_personalizado</code> usando <code>self.emp</code> creado en <code>setUp()</code>.",
    mainFile: "test_empleado.py",
    useUnittest: true,
    starterFiles: {
      "empleado.py": `class Empleado:
    def __init__(self, nombre, apellido, salario_anual):
        self.nombre = nombre
        self.apellido = apellido
        self.salario_anual = salario_anual

    def dar_aumento(self, aumento=5000):
        # Suma el aumento a self.salario_anual
        pass
`,
      "test_empleado.py": `import unittest
from empleado import Empleado


class TestEmpleado(unittest.TestCase):
    def setUp(self):
        self.emp = Empleado("Ana", "López", 40000)

    def test_dar_aumento_por_defecto(self):
        pass

    def test_dar_aumento_personalizado(self):
        pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "empleado.py": `class Empleado:
    def __init__(self, nombre, apellido, salario_anual):
        self.nombre = nombre
        self.apellido = apellido
        self.salario_anual = salario_anual

    def dar_aumento(self, aumento=5000):
        self.salario_anual += aumento
`,
      "test_empleado.py": `import unittest
from empleado import Empleado


class TestEmpleado(unittest.TestCase):
    def setUp(self):
        self.emp = Empleado("Ana", "López", 40000)

    def test_dar_aumento_por_defecto(self):
        self.emp.dar_aumento()
        self.assertEqual(self.emp.salario_anual, 45000)

    def test_dar_aumento_personalizado(self):
        self.emp.dar_aumento(10000)
        self.assertEqual(self.emp.salario_anual, 50000)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "En `empleado.py`, reemplaza `pass` en `dar_aumento` por `self.salario_anual += aumento`.",
      "En `test_dar_aumento_por_defecto`, llama a `self.emp.dar_aumento()` y verifica `self.assertEqual(self.emp.salario_anual, 45000)`.",
      "En `test_dar_aumento_personalizado`, llama a `self.emp.dar_aumento(10000)` y verifica `50000`."
    ],
    tests: [
      {
        label: "Pasan las 2 pruebas con setUp() (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta Empleado.dar_aumento() que no suma nada (debe fallar)",
        inputs: [],
        filesOverride: { "empleado.py": "class Empleado:\n    def __init__(self, n, a, s):\n        self.salario_anual = s\n    def dar_aumento(self, aumento=5000):\n        pass\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta bug que ignora aumento personalizado (debe fallar)",
        inputs: [],
        filesOverride: { "empleado.py": "class Empleado:\n    def __init__(self, n, a, s):\n        self.salario_anual = s\n    def dar_aumento(self, aumento=5000):\n        self.salario_anual += 5000\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "empleado"], message: "Importa `unittest` y `empleado`." },
      { requireSetup: true, message: "Mantén el método `setUp(self)`." },
      { requireMinTestMethods: 2, message: "Define al menos 2 métodos `test_*`." },
      { requireCalls: ["dar_aumento", "assertEqual"], message: "Llama a `dar_aumento()` y usa `self.assertEqual(...)`." },
      { forbidEmptyTests: true, message: "Ningún test puede quedar vacío con `pass`." },
      { forbidTrivialAsserts: true, message: "Evita aserciones triviales." }
    ]
  },

  "ej-m10-2-2": {
    id: "ej-m10-2-2",
    level: 2,
    title: "Ejercicio 10-2b (Tipo ii): Probar TarjetaBip con setUp() y mutantes",
    description:
      "<strong>Tipo (ii) — Escribir pruebas para una clase (mutantes):</strong> En <code>test_tarjeta.py</code>, usa <code>setUp()</code> para crear <code>self.tarjeta = TarjetaBip(\"Camila\", 1000)</code> y escribe al menos 3 métodos <code>test_*</code> verificando: carga válida, pago válido y pago rechazado por saldo insuficiente.",
    mainFile: "test_tarjeta.py",
    useUnittest: true,
    starterFiles: {
      "tarjeta.py": `class TarjetaBip:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def cargar(self, monto):
        if monto > 0:
            self.saldo += monto

    def pagar(self, tarifa):
        if 0 < tarifa <= self.saldo:
            self.saldo -= tarifa
            return True
        return False
`,
      "test_tarjeta.py": `import unittest
from tarjeta import TarjetaBip


class TestTarjetaBip(unittest.TestCase):
    # Define setUp(self) y 3 métodos test_*
    pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "tarjeta.py": `class TarjetaBip:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def cargar(self, monto):
        if monto > 0:
            self.saldo += monto

    def pagar(self, tarifa):
        if 0 < tarifa <= self.saldo:
            self.saldo -= tarifa
            return True
        return False
`,
      "test_tarjeta.py": `import unittest
from tarjeta import TarjetaBip


class TestTarjetaBip(unittest.TestCase):
    def setUp(self):
        self.tarjeta = TarjetaBip("Camila", 1000)

    def test_cargar_saldo(self):
        self.tarjeta.cargar(500)
        self.assertEqual(self.tarjeta.saldo, 1500)

    def test_pagar_con_saldo(self):
        self.assertTrue(self.tarjeta.pagar(750))
        self.assertEqual(self.tarjeta.saldo, 250)

    def test_pagar_sin_saldo_falla(self):
        self.assertFalse(self.tarjeta.pagar(2000))
        self.assertEqual(self.tarjeta.saldo, 1000)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Crea `self.tarjeta = TarjetaBip(\"Camila\", 1000)` dentro de `def setUp(self):`.",
      "Prueba `cargar(500)` verificando `saldo == 1500` y `pagar(750)` verificando retorno `True` y `saldo == 250`.",
      "Prueba `pagar(2000)` verificando retorno `False` y que el saldo permanezca en `1000`."
    ],
    tests: [
      {
        label: "Pasan >= 3 pruebas contra TarjetaBip correcta (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [3-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta pagar() que permite saldo negativo (debe fallar)",
        inputs: [],
        filesOverride: { "tarjeta.py": "class TarjetaBip:\n    def __init__(self, t, s=0):\n        self.titular = t\n        self.saldo = s\n    def cargar(self, m):\n        if m > 0: self.saldo += m\n    def pagar(self, tarifa):\n        self.saldo -= tarifa\n        return True\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta cargar() que no suma saldo (debe fallar)",
        inputs: [],
        filesOverride: { "tarjeta.py": "class TarjetaBip:\n    def __init__(self, t, s=0):\n        self.titular = t\n        self.saldo = s\n    def cargar(self, m):\n        pass\n    def pagar(self, tarifa):\n        if 0 < tarifa <= self.saldo:\n            self.saldo -= tarifa\n            return True\n        return False\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "tarjeta"], message: "Importa `unittest` y `tarjeta`." },
      { requireSetup: true, message: "Usa `setUp(self)` para aislar la instancia." },
      { requireMinTestMethods: 3, message: "Define al menos 3 métodos `test_*`." },
      { requireCalls: ["cargar", "pagar"], message: "Prueba los métodos `cargar()` y `pagar()`." },
      { forbidEmptyTests: true, message: "No dejes métodos `test_*` vacíos." },
      { forbidTrivialAsserts: true, message: "Evita aserciones triviales." },
      { requireDistinctTestCalls: 3, message: "Incluye al menos 3 aserciones distintas." }
    ]
  },

  "ej-m10-2-3": {
    id: "ej-m10-2-3",
    level: 3,
    title: "Ejercicio 10-2c (Tipo iii): Encontrar y corregir el fallo en CarritoFeria",
    description:
      "<strong>Tipo (iii) — Encontrar el fallo:</strong> Las pruebas en <code>test_carrito.py</code> ya están escritas y revelan un bug en <code>carrito.py</code>: <code>total()</code> suma solo los precios unitarios ignorando la cantidad de cada ítem. Corrige <code>carrito.py</code> para que todas las pruebas pasen.",
    mainFile: "test_carrito.py",
    useUnittest: true,
    starterFiles: {
      "carrito.py": `class CarritoFeria:
    def __init__(self):
        self.items = []

    def agregar(self, nombre, precio, cantidad=1):
        if cantidad > 0:
            self.items.append((nombre, precio, cantidad))

    def total(self):
        # BUG: ignora la cantidad de cada ítem
        acum = 0
        for _, precio, _ in self.items:
            acum += precio
        return acum
`,
      "test_carrito.py": `import unittest
from carrito import CarritoFeria


class TestCarritoFeria(unittest.TestCase):
    def setUp(self):
        self.carrito = CarritoFeria()

    def test_carrito_vacio(self):
        self.assertEqual(self.carrito.total(), 0)

    def test_total_con_cantidades(self):
        self.carrito.agregar("empanada", 1800, 3)
        self.carrito.agregar("jugo", 1500, 2)
        self.assertEqual(self.carrito.total(), 8400)


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "carrito.py": `class CarritoFeria:
    def __init__(self):
        self.items = []

    def agregar(self, nombre, precio, cantidad=1):
        if cantidad > 0:
            self.items.append((nombre, precio, cantidad))

    def total(self):
        acum = 0
        for _, precio, cantidad in self.items:
            acum += precio * cantidad
        return acum
`,
      "test_carrito.py": `import unittest
from carrito import CarritoFeria


class TestCarritoFeria(unittest.TestCase):
    def setUp(self):
        self.carrito = CarritoFeria()

    def test_carrito_vacio(self):
        self.assertEqual(self.carrito.total(), 0)

    def test_total_con_cantidades(self):
        self.carrito.agregar("empanada", 1800, 3)
        self.carrito.agregar("jugo", 1500, 2)
        self.assertEqual(self.carrito.total(), 8400)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Ejecuta primero el código inicial para ver el fallo real que reporta `test_total_con_cantidades` (`3300 != 8400`).",
      "Abre la pestaña `carrito.py` y revisa la línea de `return` dentro de `total(self)`.",
      "Multiplica `precio * cantidad` para cada tupla `(nombre, precio, cantidad)` en `self.items`."
    ],
    tests: [
      {
        label: "Suite completa de test_carrito.py pasa (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Caso borde: cantidad 0 no altera el total",
        appendCode: 'c = CarritoFeria()\nc.agregar("pan", 1200, 0)\nprint("RET:", c.total())',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 4 unidades de 2500 -> 10000",
        appendCode: 'c = CarritoFeria()\nc.agregar("queso", 2500, 4)\nprint("RET:", c.total())',
        regex: "(?:^|[\\r\\n])RET: 10000(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "carrito"], message: "Mantén las importaciones en `test_carrito.py`." },
      { requireSetup: true, message: "Conserva `setUp(self)`." },
      { requireMinTestMethods: 2, message: "Conserva los 2 métodos `test_*`." }
    ]
  },

  "ej-m10-3-1": {
    id: "ej-m10-3-1",
    level: 1,
    title: "Ejercicio 10-3a (Tipo i): Corregir aserción y agregar borde en conversor",
    description:
      "<strong>Tipo (i) — Corregir y completar pruebas:</strong> En <code>test_conversion.py</code>, <code>test_ebullicion</code> espera un valor incorrecto (<code>200</code> en vez de <code>212.0</code>) y falta probar el caso borde <code>0 °C → 32.0 °F</code>. Corrige la prueba y añade <code>test_congelacion</code>.",
    mainFile: "test_conversion.py",
    useUnittest: true,
    starterFiles: {
      "conversion.py": `def celsius_a_fahrenheit(c):
    return round(c * 9 / 5 + 32, 2)
`,
      "test_conversion.py": `import unittest
from conversion import celsius_a_fahrenheit


class TestConversion(unittest.TestCase):
    def test_ebullicion(self):
        # Aserción con valor esperado equivocado
        self.assertAlmostEqual(celsius_a_fahrenheit(100), 200.0)


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "conversion.py": `def celsius_a_fahrenheit(c):
    return round(c * 9 / 5 + 32, 2)
`,
      "test_conversion.py": `import unittest
from conversion import celsius_a_fahrenheit


class TestConversion(unittest.TestCase):
    def test_ebullicion(self):
        self.assertAlmostEqual(celsius_a_fahrenheit(100), 212.0)

    def test_congelacion(self):
        self.assertAlmostEqual(celsius_a_fahrenheit(0), 32.0)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "100 °C equivalen a `100 * 9 / 5 + 32 = 212.0` °F.",
      "Agrega un segundo método `test_congelacion(self)` verificando `celsius_a_fahrenheit(0)` contra `32.0`.",
      "Usa `self.assertAlmostEqual(...)` en ambos casos."
    ],
    tests: [
      {
        label: "Pasan >= 2 pruebas de conversión (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [2-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta fórmula sin + 32 (debe fallar)",
        inputs: [],
        filesOverride: { "conversion.py": "def celsius_a_fahrenheit(c):\n    return round(c * 9 / 5, 2)\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta fórmula constante 212.0 (debe fallar)",
        inputs: [],
        filesOverride: { "conversion.py": "def celsius_a_fahrenheit(c):\n    return 212.0\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "conversion"], message: "Importa `unittest` y `conversion`." },
      { requireMinTestMethods: 2, message: "Define al menos 2 métodos `test_*`." },
      { requireCalls: ["celsius_a_fahrenheit"], message: "Llama a `celsius_a_fahrenheit`." },
      { forbidEmptyTests: true, message: "No dejes pruebas vacías." },
      { forbidTrivialAsserts: true, message: "Evita aserciones triviales." },
      { requireDistinctTestCalls: 2, message: "Incluye al menos 2 aserciones distintas." }
    ]
  },

  "ej-m10-3-2": {
    id: "ej-m10-3-2",
    level: 3,
    title: "Ejercicio 10-3b (Tipo ii): Pruebas de validador de patentes contra mutantes",
    description:
      "<strong>Tipo (ii) — Escribir pruebas (mutantes):</strong> En <code>test_patente.py</code>, escribe al menos 3 métodos <code>test_*</code> para <code>es_patente_valida(texto)</code> cubriendo: patente válida con guiones/minúsculas (<code>\"bb-cl-12\"</code> → <code>True</code>), longitud inválida (<code>\"ABC12\"</code> → <code>False</code>) y cadena vacía (<code>\"   \"</code> → <code>False</code>). Se probarán contra 2 mutantes ocultos.",
    mainFile: "test_patente.py",
    useUnittest: true,
    starterFiles: {
      "patente.py": `def es_patente_valida(texto):
    """Valida patente chilena simple: 6 caracteres alfanuméricos tras limpiar."""
    limpia = texto.strip().replace("-", "").replace(" ", "").upper()
    return len(limpia) == 6 and limpia.isalnum()
`,
      "test_patente.py": `import unittest
from patente import es_patente_valida


class TestPatente(unittest.TestCase):
    # Escribe al menos 3 métodos test_* cubriendo válida con guiones, corta y vacía
    pass


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "patente.py": `def es_patente_valida(texto):
    """Valida patente chilena simple: 6 caracteres alfanuméricos tras limpiar."""
    limpia = texto.strip().replace("-", "").replace(" ", "").upper()
    return len(limpia) == 6 and limpia.isalnum()
`,
      "test_patente.py": `import unittest
from patente import es_patente_valida


class TestPatente(unittest.TestCase):
    def test_patente_valida_con_guiones(self):
        self.assertTrue(es_patente_valida("bb-cl-12"))

    def test_patente_corta_invalida(self):
        self.assertFalse(es_patente_valida("ABC12"))

    def test_patente_vacia_invalida(self):
        self.assertFalse(es_patente_valida("   "))


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Usa `self.assertTrue(es_patente_valida(\"bb-cl-12\"))` para comprobar normalización de guiones y minúsculas.",
      "Usa `self.assertFalse(es_patente_valida(\"ABC12\"))` para detectar fallos de longitud.",
      "Agrega `self.assertFalse(es_patente_valida(\"   \"))` para cubrir el caso borde vacío."
    ],
    tests: [
      {
        label: "Pasan >= 3 pruebas contra validador correcto (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [3-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Mutante 1: detecta validador que siempre devuelve True (debe fallar)",
        inputs: [],
        filesOverride: { "patente.py": "def es_patente_valida(texto):\n    return True\n" },
        regex: "\\bFAILED\\b"
      },
      {
        label: "Mutante 2 [oculto]: detecta validador que olvida quitar guiones (debe fallar)",
        inputs: [],
        filesOverride: { "patente.py": "def es_patente_valida(texto):\n    return len(texto.strip()) == 6 and texto.strip().isalnum()\n" },
        regex: "\\bFAILED\\b",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "patente"], message: "Importa `unittest` y `patente`." },
      { requireMinTestMethods: 3, message: "Define al menos 3 métodos `test_*`." },
      { requireCalls: ["es_patente_valida"], message: "Llama a `es_patente_valida(...)`." },
      { forbidEmptyTests: true, message: "No dejes métodos `test_*` vacíos." },
      { forbidTrivialAsserts: true, message: "Evita aserciones triviales." },
      { requireDistinctTestCalls: 3, message: "Escribe al menos 3 aserciones distintas." }
    ]
  },

  "ej-m10-3-3": {
    id: "ej-m10-3-3",
    level: 3,
    title: "Ejercicio 10-3c (Tipo iii): Cazar bug de borde en tarifa de encomienda",
    description:
      "<strong>Tipo (iii) — Encontrar y corregir el fallo:</strong> En <code>tarifas.py</code>, <code>tarifa_encomienda(peso_kg)</code> debe cobrar <code>$3000</code> hasta <code>5 kg</code> inclusive, <code>$5500</code> sobre <code>5 kg</code> y lanzar <code>ValueError</code> si <code>peso_kg &lt;= 0</code>. Las pruebas en <code>test_tarifas.py</code> muestran un error en el borde exacto de <code>5 kg</code> y en <code>0 kg</code>. Corrige <code>tarifas.py</code>.",
    mainFile: "test_tarifas.py",
    useUnittest: true,
    starterFiles: {
      "tarifas.py": `def tarifa_encomienda(peso_kg):
    # Bugs: no lanza ValueError para <= 0 y usa '< 5' en vez de '<= 5'
    if peso_kg < 5:
        return 3000
    return 5500
`,
      "test_tarifas.py": `import unittest
from tarifas import tarifa_encomienda


class TestTarifas(unittest.TestCase):
    def test_tramo_liviano(self):
        self.assertEqual(tarifa_encomienda(2), 3000)

    def test_borde_exacto_cinco_kilos(self):
        self.assertEqual(tarifa_encomienda(5), 3000)

    def test_peso_invalido_lanza_value_error(self):
        with self.assertRaises(ValueError):
            tarifa_encomienda(0)


unittest.main(argv=[""], exit=False)`
    },
    solutionFiles: {
      "tarifas.py": `def tarifa_encomienda(peso_kg):
    if peso_kg <= 0:
        raise ValueError("El peso debe ser positivo")
    if peso_kg <= 5:
        return 3000
    return 5500
`,
      "test_tarifas.py": `import unittest
from tarifas import tarifa_encomienda


class TestTarifas(unittest.TestCase):
    def test_tramo_liviano(self):
        self.assertEqual(tarifa_encomienda(2), 3000)

    def test_borde_exacto_cinco_kilos(self):
        self.assertEqual(tarifa_encomienda(5), 3000)

    def test_peso_invalido_lanza_value_error(self):
        with self.assertRaises(ValueError):
            tarifa_encomienda(0)


unittest.main(argv=[""], exit=False)`
    },
    hints: [
      "Ejecuta primero el starter para observar cómo fallan el borde `5 kg` (`5500 != 3000`) y `0 kg` (no lanza `ValueError`).",
      "En `tarifas.py`, agrega `if peso_kg <= 0: raise ValueError(\"Peso inválido\")` al comienzo.",
      "Cambia `if peso_kg < 5:` por `if peso_kg <= 5:`."
    ],
    tests: [
      {
        label: "Suite completa de test_tarifas.py pasa (OK)",
        inputs: [],
        regex: "(?=[\\s\\S]*Ran [3-9]\\d* test)(?=[\\s\\S]*\\bOK\\b)"
      },
      {
        label: "Caso típico pesado (6 kg -> 5500)",
        appendCode: 'print("RET:", tarifa_encomienda(6))',
        regex: "(?:^|[\\r\\n])RET: 5500(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: peso negativo lanza ValueError",
        appendCode: 'try:\n    tarifa_encomienda(-3)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: VALUE_ERROR_OK")',
        regex: "(?:^|[\\r\\n])RET: VALUE_ERROR_OK(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["unittest", "tarifas"], message: "Mantén las importaciones en `test_tarifas.py`." },
      { requireMinTestMethods: 3, message: "Conserva los 3 métodos `test_*`." }
    ]
  },

  "ej-e11-1": {
    id: "ej-e11-1",
    level: 1,
    title: "Ejercicio 11-1: Podio de la maratón con enumerate y zip",
    description:
      "Define <code>formatear_podio(corredores, tiempos)</code> usando <code>enumerate(..., start=1)</code> y <code>zip(..., strict=True)</code> para devolver una lista de líneas con el formato <code>'1. Camila - 42 min'</code>.",
    filename: "ejercicio_e11_1.py",
    starterCode: `def formatear_podio(corredores, tiempos):
    # Usa enumerate(..., start=1) y zip(..., strict=True)
    pass
`,
    solution: `def formatear_podio(corredores, tiempos):
    podio = []
    for puesto, (nombre, minutos) in enumerate(zip(corredores, tiempos, strict=True), start=1):
        podio.append(f"{puesto}. {nombre} - {minutos} min")
    return podio`,
    hints: [
      { level: 1, text: "Empareja primero corredores y tiempos con zip(corredores, tiempos, strict=True) y envuelve ese iterador en enumerate(..., start=1)." },
      { level: 2, text: "Al desempaquetar en el for, recuerda agrupar el par del zip entre paréntesis: for puesto, (nombre, minutos) in enumerate(...)." },
      { level: 3, text: "Estructura:\ndef formatear_podio(corredores, tiempos):\n    podio = []\n    for puesto, (nombre, minutos) in enumerate(zip(corredores, tiempos, strict=True), start=1):\n        podio.append(f\"{puesto}. {nombre} - {minutos} min\")\n    return podio" }
    ],
    tests: [
      {
        label: "Caso típico: 3 corredores de Buenos Aires",
        inputs: [],
        appendCode: `print(formatear_podio(["Camila", "Mateo", "Valentina"], [42, 44, 45]))`,
        expectedOutput: "['1. Camila - 42 min', '2. Mateo - 44 min', '3. Valentina - 45 min']"
      },
      {
        label: "Caso borde: listas vacías",
        inputs: [],
        appendCode: `print(formatear_podio([], []))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: detecta listas de distinto largo con strict=True",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    formatear_podio(["Ana", "Luis"], [38])\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")`,
        expectedOutput: "VALUE_ERROR"
      }
    ],
    astChecks: [
      { requireDefs: ["formatear_podio"], message: "Define la función `formatear_podio`." },
      { requireDefParams: { formatear_podio: 2 }, message: "`formatear_podio` debe recibir exactamente 2 parámetros." },
      { requireParamsUsed: true, message: "Usa ambos parámetros dentro de la función." },
      { forbidConstReturn: true, message: "Devuelve el resultado calculado, no un valor fijo." },
      { requireCalls: ["enumerate", "zip"], message: "Usa `enumerate()` y `zip()` en lugar de un bucle con índices manuales." }
    ]
  },

  "ej-e11-2": {
    id: "ej-e11-2",
    level: 2,
    title: "Ejercicio 11-2: Ordenar envíos sin mutar la lista",
    description:
      "Define <code>ordenar_envios(envios)</code> que reciba una lista de diccionarios <code>{'destino': ..., 'peso_kg': ...}</code> y devuelva una lista nueva ordenada de <strong>mayor a menor</strong> <code>peso_kg</code> usando <code>sorted(..., key=..., reverse=True)</code> sin alterar la lista original.",
    filename: "ejercicio_e11_2.py",
    starterCode: `def obtener_peso(envio):
    pass

def ordenar_envios(envios):
    # Usa sorted(..., key=obtener_peso, reverse=True) sin mutar envios
    pass
`,
    solution: `def obtener_peso(envio):
    return envio["peso_kg"]

def ordenar_envios(envios):
    return sorted(envios, key=obtener_peso, reverse=True)`,
    hints: [
      { level: 1, text: "Define una función auxiliar obtener_peso(envio) que devuelva envio['peso_kg'] y pásala a sorted() sin paréntesis." },
      { level: 2, text: "Usa sorted(envios, key=obtener_peso, reverse=True) para ordenar de mayor a menor sin mutar envios." },
      { level: 3, text: "Estructura:\ndef obtener_peso(envio):\n    return envio[\"peso_kg\"]\n\ndef ordenar_envios(envios):\n    return sorted(envios, key=obtener_peso, reverse=True)" }
    ],
    tests: [
      {
        label: "Caso típico: ordena de mayor a menor peso",
        inputs: [],
        appendCode: `datos = [{"destino": "Valparaíso", "peso_kg": 4.2}, {"destino": "Mendoza", "peso_kg": 1.8}, {"destino": "Córdoba", "peso_kg": 7.5}]\nres = ordenar_envios(datos)\nprint([e["destino"] for e in res])\nprint(datos[0]["destino"])`,
        expectedOutput: "['Córdoba', 'Valparaíso', 'Mendoza']\nValparaíso"
      },
      {
        label: "Caso borde: lista vacía",
        inputs: [],
        appendCode: `print(ordenar_envios([]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: estabilidad en empates de peso",
        inputs: [],
        hidden: true,
        appendCode: `datos = [{"destino": "Salta", "peso_kg": 3.0}, {"destino": "Tucumán", "peso_kg": 3.0}, {"destino": "Jujuy", "peso_kg": 5.0}]\nprint([e["destino"] for e in ordenar_envios(datos)])`,
        expectedOutput: "['Jujuy', 'Salta', 'Tucumán']"
      }
    ],
    astChecks: [
      { requireDefs: ["ordenar_envios"], message: "Define la función `ordenar_envios`." },
      { requireDefParams: { ordenar_envios: 1 }, message: "`ordenar_envios` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa los parámetros definidos en tus funciones." },
      { forbidConstReturn: true, message: "Devuelve el resultado de `sorted()`, no un valor fijo." },
      { requireCalls: ["sorted"], message: "Usa `sorted()` en lugar de ordenar a mano o mutar con `.sort()`." },
      { requireKeywordCall: true, message: "Pasa argumentos con nombre (`key=` y `reverse=`) a `sorted()`." }
    ]
  },

  "ej-e11-3": {
    id: "ej-e11-3",
    level: 1,
    title: "Ejercicio 11-3: Descuentos de cafetería con comprensión de listas",
    description:
      "Define <code>precios_con_descuento(precios, minimo)</code> usando una <strong>comprensión de listas</strong> para filtrar los precios <code>&gt;= minimo</code> y devolver sus valores con 10 % de descuento (<code>int(p * 0.9)</code>).",
    filename: "ejercicio_e11_3.py",
    starterCode: `def precios_con_descuento(precios, minimo):
    # Devuelve una comprensión de listas con filtro
    pass
`,
    solution: `def precios_con_descuento(precios, minimo):
    return [int(p * 0.9) for p in precios if p >= minimo]`,
    hints: [
      { level: 1, text: "La estructura general es [expresion for p in precios if condicion]." },
      { level: 2, text: "Aplica int(p * 0.9) como expresión y p >= minimo como filtro al final." },
      { level: 3, text: "Solución:\ndef precios_con_descuento(precios, minimo):\n    return [int(p * 0.9) for p in precios if p >= minimo]" }
    ],
    tests: [
      {
        label: "Caso típico: pedidos de cafetería en Bogotá",
        inputs: [],
        appendCode: `print(precios_con_descuento([8500, 12000, 15500, 9000], 10000))`,
        expectedOutput: "[10800, 13950]"
      },
      {
        label: "Caso borde: ningún precio alcanza el mínimo",
        inputs: [],
        appendCode: `print(precios_con_descuento([4000, 5500], 10000))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: precio exactamente igual al mínimo",
        inputs: [],
        hidden: true,
        appendCode: `print(precios_con_descuento([10000, 20000], 10000))`,
        expectedOutput: "[9000, 18000]"
      }
    ],
    astChecks: [
      { requireDefs: ["precios_con_descuento"], message: "Define la función `precios_con_descuento`." },
      { requireDefParams: { precios_con_descuento: 2 }, message: "`precios_con_descuento` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `precios` y `minimo` en tu comprensión." },
      { forbidConstReturn: true, message: "Devuelve la lista calculada, no una constante." },
      { requireListComp: true, message: "Usa una comprensión de listas `[... for ... if ...]` en lugar de un bucle `for` con `.append()`." }
    ]
  },

  "ej-e11-4": {
    id: "ej-e11-4",
    level: 2,
    title: "Ejercicio 11-4: Invertir catálogo con comprensión de diccionarios",
    description:
      "Define <code>invertir_catalogo(catalogo)</code> usando una <strong>comprensión de diccionarios</strong> para intercambiar cada par <code>codigo: producto</code> por <code>producto: codigo</code>.",
    filename: "ejercicio_e11_4.py",
    starterCode: `def invertir_catalogo(catalogo):
    # Usa una comprensión de diccionarios {v: k for ...}
    pass
`,
    solution: `def invertir_catalogo(catalogo):
    return {producto: codigo for codigo, producto in catalogo.items()}`,
    hints: [
      { level: 1, text: "Recorre los pares clave-valor con catalogo.items() dentro de llaves { ... }." },
      { level: 2, text: "Coloca el valor antes de los dos puntos y la clave después: {valor: clave for clave, valor in catalogo.items()}." },
      { level: 3, text: "Solución:\ndef invertir_catalogo(catalogo):\n    return {producto: codigo for codigo, producto in catalogo.items()}" }
    ],
    tests: [
      {
        label: "Caso típico: códigos de productos",
        inputs: [],
        appendCode: `print(invertir_catalogo({"A1": "Mate", "B2": "Café", "C3": "Té"}))`,
        expectedOutput: "{'Mate': 'A1', 'Café': 'B2', 'Té': 'C3'}"
      },
      {
        label: "Caso borde: diccionario vacío",
        inputs: [],
        appendCode: `print(invertir_catalogo({}))`,
        expectedOutput: "{}"
      },
      {
        label: "Caso oculto: claves numéricas",
        inputs: [],
        hidden: true,
        appendCode: `print(invertir_catalogo({101: "Quito", 202: "Lima"}))`,
        expectedOutput: "{'Quito': 101, 'Lima': 202}"
      }
    ],
    astChecks: [
      { requireDefs: ["invertir_catalogo"], message: "Define la función `invertir_catalogo`." },
      { requireDefParams: { invertir_catalogo: 1 }, message: "`invertir_catalogo` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `catalogo`." },
      { forbidConstReturn: true, message: "Devuelve el diccionario invertido, no una constante." },
      { requireDictComp: true, message: "Usa una comprensión de diccionarios `{v: k for ...}` en lugar de un bucle `for` clásico." }
    ]
  },

  "ej-e11-5": {
    id: "ej-e11-5",
    level: 2,
    title: "Ejercicio 11-5: Socios en común y exclusivos con conjuntos",
    description:
      "Define <code>comparar_clubes(norte, sur)</code> que convierta ambas listas en <code>set</code> y devuelva una tupla <code>(comunes, exclusivos)</code> con dos listas ordenadas alfabéticamente usando intersección (<code>&amp;</code>) y diferencia simétrica (<code>^</code>).",
    filename: "ejercicio_e11_5.py",
    starterCode: `def comparar_clubes(norte, sur):
    # Convierte a set y devuelve (sorted(comunes), sorted(exclusivos))
    pass
`,
    solution: `def comparar_clubes(norte, sur):
    cn = set(norte)
    cs = set(sur)
    return sorted(cn & cs), sorted(cn ^ cs)`,
    hints: [
      { level: 1, text: "Convierte cada lista a conjunto con set(norte) y set(sur) para eliminar duplicados y habilitar & y ^." },
      { level: 2, text: "La intersección es cn & cs y la diferencia simétrica es cn ^ cs; envuelve ambas en sorted() para devolver listas ordenadas." },
      { level: 3, text: "Solución:\ndef comparar_clubes(norte, sur):\n    cn = set(norte)\n    cs = set(sur)\n    return sorted(cn & cs), sorted(cn ^ cs)" }
    ],
    tests: [
      {
        label: "Caso típico: clubes de lectura con repetidos",
        inputs: [],
        appendCode: `print(comparar_clubes(["Ana", "Diego", "Sofía", "Ana"], ["Sofía", "Mateo", "Diego"]))`,
        expectedOutput: "(['Diego', 'Sofía'], ['Ana', 'Mateo'])"
      },
      {
        label: "Caso borde: conjuntos disjuntos",
        inputs: [],
        appendCode: `print(comparar_clubes(["Luz"], ["Mar"]))`,
        expectedOutput: "([], ['Luz', 'Mar'])"
      },
      {
        label: "Caso oculto: listas idénticas",
        inputs: [],
        hidden: true,
        appendCode: `print(comparar_clubes(["Paz", "Sol"], ["Sol", "Paz"]))`,
        expectedOutput: "(['Paz', 'Sol'], [])"
      }
    ],
    astChecks: [
      { requireDefs: ["comparar_clubes"], message: "Define la función `comparar_clubes`." },
      { requireDefParams: { comparar_clubes: 2 }, message: "`comparar_clubes` debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa ambos parámetros `norte` y `sur`." },
      { forbidConstReturn: true, message: "Devuelve los resultados calculados, no valores fijos." },
      { requireSet: true, message: "Usa conjuntos (`set`) en lugar de buscar duplicados con bucles anidados." }
    ]
  },

  "ej-e11-6": {
    id: "ej-e11-6",
    level: 2,
    title: "Ejercicio 11-6: Alerta meteorológica con any y all",
    description:
      "Define <code>validar_estacion(lecturas)</code> usando <code>all()</code> y <code>any()</code> con expresiones generadoras. Debe devolver <code>True</code> solo si la lista <strong>no está vacía</strong>, todas las temperaturas están entre <code>-10</code> y <code>50</code> inclusive y al menos una es <code>&gt;= 30</code>.",
    filename: "ejercicio_e11_6.py",
    starterCode: `def validar_estacion(lecturas):
    # Usa all(...) y any(...) con expresiones generadoras y cuida la lista vacía
    pass
`,
    solution: `def validar_estacion(lecturas):
    if not lecturas:
        return False
    en_rango = all(-10 <= t <= 50 for t in lecturas)
    hay_alerta = any(t >= 30 for t in lecturas)
    return en_rango and hay_alerta`,
    hints: [
      { level: 1, text: "Comprueba primero si lecturas está vacía (recuerda que all([]) devuelve True)." },
      { level: 2, text: "Usa all(-10 <= t <= 50 for t in lecturas) y any(t >= 30 for t in lecturas) sin corchetes para aprovechar expresiones generadoras." },
      { level: 3, text: "Solución:\ndef validar_estacion(lecturas):\n    if not lecturas:\n        return False\n    return all(-10 <= t <= 50 for t in lecturas) and any(t >= 30 for t in lecturas)" }
    ],
    tests: [
      {
        label: "Caso típico: lecturas válidas con alerta de calor",
        inputs: [],
        appendCode: `print(validar_estacion([22, 26, 31, 24]))\nprint(validar_estacion([18, 22, 25]))`,
        expectedOutput: "True\nFalse"
      },
      {
        label: "Caso borde: lista vacía devuelve False",
        inputs: [],
        appendCode: `print(validar_estacion([]))`,
        expectedOutput: "False"
      },
      {
        label: "Caso oculto: lectura fuera de rango invalida el lote",
        inputs: [],
        hidden: true,
        appendCode: `print(validar_estacion([32, 55, 25]))\nprint(validar_estacion([-10, 30, 50]))`,
        expectedOutput: "False\nTrue"
      }
    ],
    astChecks: [
      { requireDefs: ["validar_estacion"], message: "Define la función `validar_estacion`." },
      { requireDefParams: { validar_estacion: 1 }, message: "`validar_estacion` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `lecturas`." },
      { forbidConstReturn: true, message: "Devuelve el resultado evaluado, no una constante." },
      { requireCalls: ["any", "all"], message: "Usa `any()` y `all()` en lugar de banderas manuales." },
      { requireGenExp: true, message: "Usa expresiones generadoras dentro de `any()`/`all()` (paréntesis, no listas intermedias)." }
    ]
  },

  "ej-e11-7": {
    id: "ej-e11-7",
    level: 2,
    title: "Ejercicio 11-7: Resumen de lote con desempaquetado con estrella",
    description:
      "Define <code>resumir_lote(registro)</code> que desempaquete <code>cabecera, *mediciones, estado = registro</code> con <code>*</code> y devuelva <code>{'cabecera': cabecera, 'promedio': promedio, 'estado': estado}</code>, con <code>promedio</code> redondeado a 1 decimal (o <code>0.0</code> si no hay mediciones).",
    filename: "ejercicio_e11_7.py",
    starterCode: `def resumir_lote(registro):
    # Desempaqueta cabecera, *mediciones, estado = registro
    pass
`,
    solution: `def resumir_lote(registro):
    cabecera, *mediciones, estado = registro
    promedio = round(sum(mediciones) / len(mediciones), 1) if mediciones else 0.0
    return {"cabecera": cabecera, "promedio": promedio, "estado": estado}`,
    hints: [
      { level: 1, text: "Usa desempaquetado extendido en una línea: cabecera, *mediciones, estado = registro." },
      { level: 2, text: "Si mediciones está vacía (registro de solo 2 elementos), asigna promedio = 0.0 para evitar ZeroDivisionError." },
      { level: 3, text: "Solución:\ndef resumir_lote(registro):\n    cabecera, *mediciones, estado = registro\n    promedio = round(sum(mediciones) / len(mediciones), 1) if mediciones else 0.0\n    return {\"cabecera\": cabecera, \"promedio\": promedio, \"estado\": estado}" }
    ],
    tests: [
      {
        label: "Caso típico: estación con 3 mediciones",
        inputs: [],
        appendCode: `print(resumir_lote(["LIMA", 22, 25, 28, "OK"]))`,
        expectedOutput: "{'cabecera': 'LIMA', 'promedio': 25.0, 'estado': 'OK'}"
      },
      {
        label: "Caso borde: sin mediciones intermedias",
        inputs: [],
        appendCode: `print(resumir_lote(["CUSCO", "SIN_DATOS"]))`,
        expectedOutput: "{'cabecera': 'CUSCO', 'promedio': 0.0, 'estado': 'SIN_DATOS'}"
      },
      {
        label: "Caso oculto: redondeo a 1 decimal",
        inputs: [],
        hidden: true,
        appendCode: `print(resumir_lote(["ARICA", 20, 21, 23, "OK"]))`,
        expectedOutput: "{'cabecera': 'ARICA', 'promedio': 21.3, 'estado': 'OK'}"
      }
    ],
    astChecks: [
      { requireDefs: ["resumir_lote"], message: "Define la función `resumir_lote`." },
      { requireDefParams: { resumir_lote: 1 }, message: "`resumir_lote` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `registro`." },
      { forbidConstReturn: true, message: "Devuelve el diccionario calculado, no un valor fijo." },
      { requireStarred: true, message: "Usa desempaquetado con `*` en lugar de rebanadas manuales `registro[1:-1]`." }
    ]
  },

  "ej-e11-8": {
    id: "ej-e11-8",
    level: 2,
    title: "Ejercicio 11-8: Despachador de terminal con match / case",
    description:
      "Define <code>despachar_terminal(cmd)</code> usando <code>match / case</code> sobre tuplas: <code>('salir',)</code> devuelve <code>'Cierre de turno'</code>; <code>('boleto', destino, cant)</code> con guarda <code>cant &gt; 0</code> devuelve <code>f'{cant} boleto(s) a {destino}'</code>; <code>('ruta', origen, *paradas)</code> devuelve <code>f'{origen} ({len(paradas)} paradas)'</code>; cualquier otro caso devuelve <code>'Comando inválido'</code>.",
    filename: "ejercicio_e11_8.py",
    starterCode: `def despachar_terminal(cmd):
    # Usa match / case con patrones de tupla y guarda if
    pass
`,
    solution: `def despachar_terminal(cmd):
    match cmd:
        case ("salir",):
            return "Cierre de turno"
        case ("boleto", destino, cant) if cant > 0:
            return f"{cant} boleto(s) a {destino}"
        case ("ruta", origen, *paradas):
            return f"{origen} ({len(paradas)} paradas)"
        case _:
            return "Comando inválido"`,
    hints: [
      { level: 1, text: "Abre un bloque match cmd: y escribe un case para cada formato de tupla, dejando case _: al final." },
      { level: 2, text: "Para el boleto añade la guarda if cant > 0 después del patrón; para la ruta usa *paradas." },
      { level: 3, text: "Estructura:\nmatch cmd:\n    case (\"salir\",): return \"Cierre de turno\"\n    case (\"boleto\", destino, cant) if cant > 0: return f\"{cant} boleto(s) a {destino}\"\n    case (\"ruta\", origen, *paradas): return f\"{origen} ({len(paradas)} paradas)\"\n    case _: return \"Comando inválido\"" }
    ],
    tests: [
      {
        label: "Caso típico: boleto y ruta con escalas",
        inputs: [],
        appendCode: `print(despachar_terminal(("boleto", "Valdivia", 2)))\nprint(despachar_terminal(("ruta", "Arica", "Iquique", "Antofagasta")))`,
        expectedOutput: "2 boleto(s) a Valdivia\nArica (2 paradas)"
      },
      {
        label: "Caso borde: cantidad 0 o negativa cae en comando inválido",
        inputs: [],
        appendCode: `print(despachar_terminal(("boleto", "Temuco", 0)))\nprint(despachar_terminal(("salir",)))`,
        expectedOutput: "Comando inválido\nCierre de turno"
      },
      {
        label: "Caso oculto: ruta sin escalas y comando desconocido",
        inputs: [],
        hidden: true,
        appendCode: `print(despachar_terminal(("ruta", "Concepción")))\nprint(despachar_terminal(("otro", 1)))`,
        expectedOutput: "Concepción (0 paradas)\nComando inválido"
      }
    ],
    astChecks: [
      { requireDefs: ["despachar_terminal"], message: "Define la función `despachar_terminal`." },
      { requireDefParams: { despachar_terminal: 1 }, message: "`despachar_terminal` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `cmd`." },
      { forbidConstReturn: true, message: "Devuelve el resultado dinámico de los casos, no una constante." },
      { requireMatch: true, message: "Usa `match / case` en lugar de cadenas `if / elif`." }
    ]
  },

  "ej-m11-4-2": {
    id: "ej-m11-4-2",
    level: 3,
    title: "Ejercicio 11-9: Procesador de eventos con match, guardas y morsa",
    description:
      "Define <code>procesar_movimiento(evento)</code> usando <code>match / case</code> sobre diccionarios y el operador morsa <code>:=</code>: <code>{'tipo': 'pago', 'monto': int(m)}</code> con <code>m &gt; 0</code> devuelve <code>f'APROBADO:{m}'</code>; otro pago devuelve <code>'RECHAZADO'</code>; <code>{'tipo': 'reembolso', 'monto': int(m)}</code> con <code>m &gt; 0</code> devuelve <code>f'REEMBOLSO:{m}'</code>; <code>{'tipo': 'aviso', 'texto': str(t)}</code> si <code>(limpio := t.strip())</code> no está vacío devuelve <code>f'AVISO:{limpio}'</code>; cualquier otro caso devuelve <code>'IGNORADO'</code>.",
    filename: "ejercicio_m11_4_2.py",
    starterCode: `def procesar_movimiento(evento):
    # Usa match / case sobre diccionarios, guardas if y operador morsa :=
    pass
`,
    solution: `def procesar_movimiento(evento):
    match evento:
        case {"tipo": "pago", "monto": int(m)} if m > 0:
            return f"APROBADO:{m}"
        case {"tipo": "pago"}:
            return "RECHAZADO"
        case {"tipo": "reembolso", "monto": int(m)} if m > 0:
            return f"REEMBOLSO:{m}"
        case {"tipo": "aviso", "texto": str(t)} if (limpio := t.strip()):
            return f"AVISO:{limpio}"
        case _:
            return "IGNORADO"`,
    hints: [
      { level: 1, text: "Usa patrones de diccionario con comprobación de tipo como int(m) y str(t) junto a guardas if." },
      { level: 2, text: "En el caso de aviso, combina la guarda con el operador morsa: if (limpio := t.strip()): y devuelve f'AVISO:{limpio}'." },
      { level: 3, text: "Asegúrate de colocar case {'tipo': 'pago'} después del caso con guarda m > 0, y case _: al final para devolver 'IGNORADO'." }
    ],
    tests: [
      {
        label: "Caso típico: pago aprobado con clave extra y aviso con espacios",
        inputs: [],
        appendCode: `print(procesar_movimiento({"tipo": "pago", "monto": 15000, "moneda": "CLP"}))\nprint(procesar_movimiento({"tipo": "aviso", "texto": "  Andén 3  "}))`,
        expectedOutput: "APROBADO:15000\nAVISO:Andén 3"
      },
      {
        label: "Caso borde: pago negativo y aviso vacío",
        inputs: [],
        appendCode: `print(procesar_movimiento({"tipo": "pago", "monto": -100}))\nprint(procesar_movimiento({"tipo": "aviso", "texto": "   "}))`,
        expectedOutput: "RECHAZADO\nIGNORADO"
      },
      {
        label: "Caso oculto: reembolso válido y monto como cadena",
        inputs: [],
        hidden: true,
        appendCode: `print(procesar_movimiento({"tipo": "reembolso", "monto": 4500}))\nprint(procesar_movimiento({"tipo": "pago", "monto": "500"}))`,
        expectedOutput: "REEMBOLSO:4500\nRECHAZADO"
      }
    ],
    astChecks: [
      { requireDefs: ["procesar_movimiento"], message: "Define la función `procesar_movimiento`." },
      { requireDefParams: { procesar_movimiento: 1 }, message: "`procesar_movimiento` debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `evento`." },
      { forbidConstReturn: true, message: "Devuelve el resultado procesado, no una constante." },
      { requireMatch: true, message: "Usa `match / case` sobre diccionarios." },
      { requireWalrus: true, message: "Usa el operador morsa `:=` en la guarda del aviso." }
    ]
  },

  "ej-e12-1": {
    id: "ej-e12-1",
    level: 1,
    title: "Ejercicio 12-1: Tabla de despacho de operaciones de caja",
    description:
      "Crea la función <code>ejecutar_regla(nombre, monto)</code> usando un diccionario de despacho con funciones (sin cadenas <code>if-elif</code>): <code>'iva'</code> devuelve <code>round(monto * 1.19)</code>, <code>'desc10'</code> devuelve <code>monto * 90 // 100</code> y cualquier clave desconocida devuelve <code>None</code>.",
    filename: "ejercicio_e12_1.py",
    starterCode: `# Define funciones de regla, guárdalas en un diccionario y define ejecutar_regla(nombre, monto)
`,
    solution: `def aplicar_iva(monto):
    return round(monto * 1.19)

def aplicar_desc10(monto):
    return monto * 90 // 100

REGLAS = {
    "iva": aplicar_iva,
    "desc10": aplicar_desc10,
}

def ejecutar_regla(nombre, monto):
    fn = REGLAS.get(nombre)
    if fn is None:
        return None
    return fn(monto)`,
    hints: [
      "Define `aplicar_iva(monto)` y `aplicar_desc10(monto)` y guárdalas sin paréntesis en `REGLAS = {\"iva\": aplicar_iva, \"desc10\": aplicar_desc10}`.",
      "En `ejecutar_regla(nombre, monto)`, busca con `fn = REGLAS.get(nombre)`.",
      "Si `fn is None`, devuelve `None`; si no, devuelve `fn(monto)`."
    ],
    tests: [
      {
        label: "Aplica regla 'iva' sobre 10000",
        appendCode: 'print("RET:", repr(ejecutar_regla("iva", 10000)))',
        regex: "(?:^|[\\r\\n])RET: 11900(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: regla inexistente devuelve None",
        appendCode: 'print("RET:", repr(ejecutar_regla("otra", 5000)))',
        regex: "(?:^|[\\r\\n])RET: None(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: regla 'desc10' sobre 8000",
        appendCode: 'print("RET:", repr(ejecutar_regla("desc10", 8000)))',
        regex: "(?:^|[\\r\\n])RET: 7200(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["ejecutar_regla"], message: "Define `ejecutar_regla`." },
      { requireDicts: true, message: "Usa un diccionario como tabla de despacho." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-e12-2": {
    id: "ej-e12-2",
    level: 2,
    title: "Ejercicio 12-2: Ordenar productos por precio con lambda",
    description:
      "Define <code>ordenar_por_precio(productos, descendente=False)</code> que reciba una lista de diccionarios <code>{'nombre': ..., 'precio': ...}</code> y devuelva una nueva lista ordenada usando <code>sorted(..., key=lambda ...)</code>.",
    filename: "ejercicio_e12_2.py",
    starterCode: `# Define ordenar_por_precio(productos, descendente=False) usando sorted y lambda
`,
    solution: `def ordenar_por_precio(productos, descendente=False):
    return sorted(productos, key=lambda p: p["precio"], reverse=descendente)`,
    hints: [
      "Usa `sorted(productos, key=lambda p: p[\"precio\"], reverse=descendente)`.",
      "No modifiques la lista original `productos`.",
      "Devuelve la lista ordenada con `return`."
    ],
    tests: [
      {
        label: "Orden ascendente por precio",
        appendCode: 'items = [{"nombre": "Empanada", "precio": 1800}, {"nombre": "Galleta", "precio": 900}]\nprint("RET:", [p["nombre"] for p in ordenar_por_precio(items)])',
        regex: "(?:^|[\\r\\n])RET: \\['Galleta', 'Empanada'\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía",
        appendCode: 'print("RET:", ordenar_por_precio([]))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: orden descendente",
        appendCode: 'items = [{"nombre": "Café", "precio": 1200}, {"nombre": "Jugo", "precio": 1500}]\nprint("RET:", [p["nombre"] for p in ordenar_por_precio(items, True)])',
        regex: "(?:^|[\\r\\n])RET: \\['Jugo', 'Café'\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["ordenar_por_precio"], message: "Define `ordenar_por_precio`." },
      { requireLambda: true, message: "Usa `lambda` en `key=`." },
      { requireCalls: ["sorted"], message: "Usa `sorted(...)`." },
      { requireReturn: true, message: "Devuelve la lista ordenada con `return`." }
    ]
  },

  "ej-e12-3": {
    id: "ej-e12-3",
    level: 2,
    title: "Ejercicio 12-3: Fábrica de multiplicadores (closure)",
    description:
      "Escribe una fábrica de funciones <code>crear_multiplicador(factor)</code> que devuelva una función interna que multiplica cualquier número <code>x</code> por <code>factor</code>.",
    filename: "ejercicio_e12_3.py",
    starterCode: `# Define crear_multiplicador(factor) devolviendo un closure
`,
    solution: `def crear_multiplicador(factor):
    def multiplicar(x):
        return x * factor
    return multiplicar`,
    hints: [
      "Define una función interna `def multiplicar(x): return x * factor` dentro de `crear_multiplicador`.",
      "Devuelve la referencia `return multiplicar` (sin paréntesis).",
      "Cada llamada a `crear_multiplicador` crea un closure independiente."
    ],
    tests: [
      {
        label: "Doble y triple independientes",
        appendCode: 'doble = crear_multiplicador(2)\ntriple = crear_multiplicador(3)\nprint("RET:", doble(7), triple(7))',
        regex: "(?:^|[\\r\\n])RET: 14 21(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: factor 0",
        appendCode: 'cero = crear_multiplicador(0)\nprint("RET:", cero(99))',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: factor negativo",
        appendCode: 'inv = crear_multiplicador(-1)\nprint("RET:", inv(15))',
        regex: "(?:^|[\\r\\n])RET: -15(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["crear_multiplicador"], message: "Define `crear_multiplicador`." },
      { requireMinDefs: 2, message: "Incluye la función interna (closure)." },
      { requireReturn: true, message: "Devuelve la función interna." }
    ]
  },

  "ej-e12-4": {
    id: "ej-e12-4",
    level: 2,
    title: "Ejercicio 12-4: Contador privado con nonlocal",
    description:
      "Define <code>crear_contador(inicio=0, paso=1)</code> que devuelva una función interna <code>siguiente()</code> usando <code>nonlocal</code> para sumar <code>paso</code> en cada llamada y devolver el nuevo valor.",
    filename: "ejercicio_e12_4.py",
    starterCode: `# Define crear_contador(inicio=0, paso=1) usando nonlocal
`,
    solution: `def crear_contador(inicio=0, paso=1):
    cuenta = inicio
    def siguiente():
        nonlocal cuenta
        cuenta += paso
        return cuenta
    return siguiente`,
    hints: [
      "Guarda `cuenta = inicio` en `crear_contador`.",
      "Dentro de `siguiente()`, declara `nonlocal cuenta` antes de `cuenta += paso`.",
      "Devuelve `siguiente` (sin paréntesis) al final de `crear_contador`."
    ],
    tests: [
      {
        label: "Contador estándar de 1 en 1",
        appendCode: 'c = crear_contador()\nprint("RET:", c(), c(), c())',
        regex: "(?:^|[\\r\\n])RET: 1 2 3(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: dos contadores independientes con distinto paso",
        appendCode: 'a = crear_contador(10, 5)\nb = crear_contador(0, 2)\nprint("RET:", a(), b(), a())',
        regex: "(?:^|[\\r\\n])RET: 15 2 20(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: paso negativo (cuenta regresiva)",
        appendCode: 'c = crear_contador(5, -1)\nprint("RET:", c(), c())',
        regex: "(?:^|[\\r\\n])RET: 4 3(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["crear_contador"], message: "Define `crear_contador`." },
      { requireNonlocal: true, message: "Usa `nonlocal` para actualizar la variable envolvente." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-e12-5": {
    id: "ej-e12-5",
    level: 1,
    title: "Ejercicio 12-5: Decorador que convierte retorno a mayúsculas",
    description:
      "Crea un decorador <code>en_mayusculas(fn)</code> usando <code>@wraps(fn)</code> que envuelva cualquier función que devuelva texto y retorne <code>fn(*args, **kwargs).upper()</code>. Aplícalo con <code>@en_mayusculas</code> sobre <code>saludar(nombre)</code>.",
    filename: "ejercicio_e12_5.py",
    starterCode: `from functools import wraps

# Define el decorador en_mayusculas(fn) y decóralo sobre saludar(nombre)
`,
    solution: `from functools import wraps

def en_mayusculas(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return wrapper

@en_mayusculas
def saludar(nombre):
    return f"hola, {nombre}"`,
    hints: [
      "Usa `@wraps(fn)` sobre `def wrapper(*args, **kwargs):`.",
      "Devuelve `fn(*args, **kwargs).upper()` desde `wrapper`.",
      "Aplica `@en_mayusculas` encima de `def saludar(nombre):`."
    ],
    tests: [
      {
        label: "Convierte el saludo a mayúsculas y conserva __name__",
        appendCode: 'print("RET:", repr(saludar("camila")), saludar.__name__)',
        regex: "(?:^|[\\r\\n])RET: 'HOLA, CAMILA' saludar(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: decora otra función con 2 argumentos",
        appendCode: '@en_mayusculas\ndef unir(a, b):\n    return f"{a}-{b}"\nprint("RET:", repr(unir("cl", "valpo")))',
        regex: "(?:^|[\\r\\n])RET: 'CL-VALPO'(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto",
        appendCode: 'print("RET:", repr(saludar("mateo")))',
        regex: "(?:^|[\\r\\n])RET: 'HOLA, MATEO'(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["functools"], message: "Importa `wraps` desde `functools`." },
      { requireDecorator: true, message: "Aplica el decorador con `@`." },
      { requireDefs: ["en_mayusculas", "saludar"], message: "Define `en_mayusculas` y `saludar`." },
      { requireReturn: true, message: "Devuelve el resultado desde `wrapper`." }
    ]
  },

  "ej-e12-6": {
    id: "ej-e12-6",
    level: 2,
    title: "Ejercicio 12-6: Decorador validador de argumentos positivos",
    description:
      "Escribe un decorador <code>exigir_positivos(fn)</code> con <code>@wraps(fn)</code> que lance <code>ValueError</code> si alguno de los argumentos posicionales numéricos es <code>&lt;= 0</code>, y en caso contrario devuelva <code>fn(*args, **kwargs)</code>.",
    filename: "ejercicio_e12_6.py",
    starterCode: `from functools import wraps

# Define exigir_positivos(fn) y pruébalo decorando area_rectangulo(base, altura)
`,
    solution: `from functools import wraps

def exigir_positivos(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        for a in args:
            if a <= 0:
                raise ValueError("Todos los argumentos deben ser positivos")
        return fn(*args, **kwargs)
    return wrapper

@exigir_positivos
def area_rectangulo(base, altura):
    return base * altura`,
    hints: [
      "Recorre `for a in args:` dentro de `wrapper(*args, **kwargs)`.",
      "Si `a <= 0`, ejecuta `raise ValueError(...)`.",
      "Si todos son válidos, devuelve `fn(*args, **kwargs)`."
    ],
    tests: [
      {
        label: "Argumentos positivos válidos",
        appendCode: 'print("RET:", area_rectangulo(4, 5), area_rectangulo.__name__)',
        regex: "(?:^|[\\r\\n])RET: 20 area_rectangulo(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: argumento 0 lanza ValueError",
        appendCode: 'try:\n    area_rectangulo(0, 5)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: VALUE_ERROR_OK")',
        regex: "(?:^|[\\r\\n])RET: VALUE_ERROR_OK(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: argumento negativo lanza ValueError",
        appendCode: 'try:\n    area_rectangulo(3, -2)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: VALUE_ERROR_OK")',
        regex: "(?:^|[\\r\\n])RET: VALUE_ERROR_OK(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["functools"], message: "Usa `wraps` de `functools`." },
      { requireDecorator: true, message: "Usa sintaxis `@`." },
      { requireRaise: true, message: "Lanza `ValueError` ante valores `<= 0`." },
      { requireDefs: ["exigir_positivos", "area_rectangulo"], message: "Define `exigir_positivos` y `area_rectangulo`." }
    ]
  },

  "ej-e12-7": {
    id: "ej-e12-7",
    level: 3,
    title: "Ejercicio 12-7: Decorador parametrizado @repetir(n)",
    description:
      "Crea un decorador parametrizado <code>repetir(n)</code> que ejecute la función decorada <code>n</code> veces y devuelva una lista con los <code>n</code> resultados. Aplícalo con <code>@repetir(3)</code> sobre <code>codigo(prefijo)</code>.",
    filename: "ejercicio_e12_7.py",
    starterCode: `from functools import wraps

# Define repetir(n) con tres niveles y decóralo sobre codigo(prefijo)
`,
    solution: `from functools import wraps

def repetir(n):
    def decorador(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            return [fn(*args, **kwargs) for _ in range(n)]
        return wrapper
    return decorador

@repetir(3)
def codigo(prefijo):
    return f"{prefijo}-1"`,
    hints: [
      "Estructura en 3 capas: `def repetir(n):` -> `def decorador(fn):` -> `def wrapper(*args, **kwargs):`.",
      "Dentro de `wrapper`, llama a `fn(*args, **kwargs)` `n` veces y devuelve la lista.",
      "Aplica `@wraps(fn)` sobre `wrapper` y `@repetir(3)` sobre `codigo(prefijo)`."
    ],
    tests: [
      {
        label: "@repetir(3) devuelve lista de 3 elementos",
        appendCode: 'print("RET:", codigo("CL"), codigo.__name__)',
        regex: "(?:^|[\\r\\n])RET: \\['CL-1', 'CL-1', 'CL-1'\\] codigo(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: @repetir(0) devuelve lista vacía",
        appendCode: '@repetir(0)\ndef eco(x):\n    return x\nprint("RET:", eco("a"))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: @repetir(2) con función numérica",
        appendCode: '@repetir(2)\ndef doble(x):\n    return x * 2\nprint("RET:", doble(5))',
        regex: "(?:^|[\\r\\n])RET: \\[10, 10\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["functools"], message: "Usa `wraps` de `functools`." },
      { requireDecorator: true, message: "Usa sintaxis `@`." },
      { requireDefs: ["repetir", "codigo"], message: "Define `repetir` y `codigo`." },
      { requireMinDefs: 4, message: "Usa la estructura de 3 niveles para el decorador parametrizado más `codigo`." }
    ]
  },

  "ej-e12-8": {
    id: "ej-e12-8",
    level: 1,
    title: "Ejercicio 12-8: Generador de cuenta regresiva con yield",
    description:
      "Escribe una función generadora <code>cuenta_regresiva(n)</code> que use <code>yield</code> para producir los enteros desde <code>n</code> bajando hasta <code>0</code> inclusive (si <code>n &lt; 0</code> no produce nada).",
    filename: "ejercicio_e12_8.py",
    starterCode: `# Define el generador cuenta_regresiva(n) usando yield
`,
    solution: `def cuenta_regresiva(n):
    actual = n
    while actual >= 0:
        yield actual
        actual -= 1`,
    hints: [
      "Usa `while actual >= 0:` con `yield actual` y luego `actual -= 1`.",
      "No devuelvas una lista con `return`; usar `yield` convierte la función en generador.",
      "Si `n < 0`, la condición `actual >= 0` es falsa desde el inicio y produce 0 elementos."
    ],
    tests: [
      {
        label: "Cuenta desde 3 hasta 0 y verifica que es generador",
        appendCode: 'g = cuenta_regresiva(3)\nprint("RET:", hasattr(g, "__next__"), list(g), list(g))',
        regex: "(?:^|[\\r\\n])RET: True \\[3, 2, 1, 0\\] \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: n=0 produce [0]",
        appendCode: 'print("RET:", list(cuenta_regresiva(0)))',
        regex: "(?:^|[\\r\\n])RET: \\[0\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: n negativo produce []",
        appendCode: 'print("RET:", list(cuenta_regresiva(-2)))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["cuenta_regresiva"], message: "Define `cuenta_regresiva`." },
      { requireYield: true, message: "Usa `yield` para que sea una función generadora." }
    ]
  },

  "ej-e12-9": {
    id: "ej-e12-9",
    level: 2,
    title: "Ejercicio 12-9: Generador de ventas sobre un umbral",
    description:
      "Crea un generador <code>ventas_mayores(montos, minimo)</code> que use <code>yield</code> para entregar únicamente los montos mayores o iguales a <code>minimo</code> sin crear listas intermedias.",
    filename: "ejercicio_e12_9.py",
    starterCode: `# Define ventas_mayores(montos, minimo) usando yield
`,
    solution: `def ventas_mayores(montos, minimo):
    for m in montos:
        if m >= minimo:
            yield m`,
    hints: [
      "Recorre `for m in montos:`.",
      "Si `m >= minimo:`, entrega `yield m`.",
      "Comprueba que el límite exacto (`m == minimo`) sí se incluye."
    ],
    tests: [
      {
        label: "Filtra montos >= 2000 con generador perezoso",
        appendCode: 'g = ventas_mayores([500, 2000, 1500, 4500], 2000)\nprint("RET:", hasattr(g, "__next__"), list(g))',
        regex: "(?:^|[\\r\\n])RET: True \\[2000, 4500\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía produce []",
        appendCode: 'print("RET:", list(ventas_mayores([], 1000)))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: ninguno supera el mínimo",
        appendCode: 'print("RET:", list(ventas_mayores([100, 200], 500)))',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["ventas_mayores"], message: "Define `ventas_mayores`." },
      { requireYield: true, message: "Usa `yield`." },
      { requireIf: true, message: "Filtra con `if`." }
    ]
  },

  "ej-e12-10": {
    id: "ej-e12-10",
    level: 2,
    title: "Ejercicio 12-10: Potencia recursiva con caso base",
    description:
      "Implementa de forma recursiva <code>potencia(base, exp)</code> (para enteros <code>exp &gt;= 0</code>): caso base <code>exp == 0</code> devuelve <code>1</code>; caso recursivo devuelve <code>base * potencia(base, exp - 1)</code>.",
    filename: "ejercicio_e12_10.py",
    starterCode: `# Define potencia(base, exp) recursivamente (sin usar ** ni pow)
`,
    solution: `def potencia(base, exp):
    if exp == 0:
        return 1
    return base * potencia(base, exp - 1)`,
    hints: [
      "Caso base: `if exp == 0: return 1`.",
      "Paso recursivo: `return base * potencia(base, exp - 1)`.",
      "No uses el operador `**` ni `pow()`; la función debe llamarse a sí misma."
    ],
    tests: [
      {
        label: "2 elevado a 5 es 32",
        appendCode: 'print("RET:", potencia(2, 5))',
        regex: "(?:^|[\\r\\n])RET: 32(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: exponente 0 devuelve 1",
        appendCode: 'print("RET:", potencia(7, 0))',
        regex: "(?:^|[\\r\\n])RET: 1(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: 3 elevado a 4 es 81",
        appendCode: 'print("RET:", potencia(3, 4))',
        regex: "(?:^|[\\r\\n])RET: 81(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["potencia"], message: "Define `potencia`." },
      { requireCalls: ["potencia"], message: "`potencia` debe llamarse recursivamente a sí misma." },
      { requireIf: true, message: "Incluye el caso base con `if`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-e12-11": {
    id: "ej-e12-11",
    level: 3,
    title: "Ejercicio 12-11: Suma recursiva de listas anidadas",
    description:
      "Escribe la función recursiva <code>sumar_anidado(datos)</code> que reciba una lista que puede contener enteros y otras listas anidadas a cualquier profundidad, y devuelva la suma total de todos los enteros.",
    filename: "ejercicio_e12_11.py",
    starterCode: `# Define sumar_anidado(datos) recorriendo elementos y llamándose a sí misma si elem es list
`,
    solution: `def sumar_anidado(datos):
    total = 0
    for elem in datos:
        if isinstance(elem, list):
            total += sumar_anidado(elem)
        else:
            total += elem
    return total`,
    hints: [
      "Inicializa `total = 0` y recorre `for elem in datos:`.",
      "Comprueba `if isinstance(elem, list): total += sumar_anidado(elem)`.",
      "En el `else:` suma `total += elem` y devuelve `total`."
    ],
    tests: [
      {
        label: "Lista con 3 niveles de anidación",
        appendCode: 'print("RET:", sumar_anidado([1, [2, [3, 4]], 5]))',
        regex: "(?:^|[\\r\\n])RET: 15(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: lista vacía y sublistas vacías",
        appendCode: 'print("RET:", sumar_anidado([[], [[]]]))',
        regex: "(?:^|[\\r\\n])RET: 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: montos con negativos",
        appendCode: 'print("RET:", sumar_anidado([100, [-40, [60]], 80]))',
        regex: "(?:^|[\\r\\n])RET: 200(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["sumar_anidado"], message: "Define `sumar_anidado`." },
      { requireCalls: ["sumar_anidado", "isinstance"], message: "Usa `isinstance(elem, list)` y recursión con `sumar_anidado`." },
      { requireReturn: true, message: "Usa `return`." }
    ]
  },

  "ej-m12-p4-1": {
    id: "ej-m12-p4-1",
    level: 1,
    title: "Proyecto 4 · Etapa 1: Decorador @exigir_monto_positivo y CuentaBancaria",
    description:
      "Implementa el decorador <code>exigir_monto_positivo(fn)</code> con <code>@wraps(fn)</code> que lance <code>ValueError</code> si <code>monto &lt;= 0</code>, y aplícalo sobre <code>depositar(self, monto)</code> y <code>retirar(self, monto)</code> de <code>CuentaBancaria(titular, saldo=0, moneda=\"CLP\")</code>. En <code>retirar</code>, lanza <code>ValueError</code> también si <code>monto &gt; self.saldo</code>.",
    filename: "mini_banco_1.py",
    starterCode: `from functools import wraps

def exigir_monto_positivo(fn):
    # Completa el wrapper(self, monto) con @wraps(fn)
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda
        self.movimientos = []
`,
    solution: `from functools import wraps

def exigir_monto_positivo(fn):
    @wraps(fn)
    def wrapper(self, monto):
        if monto <= 0:
            raise ValueError("El monto debe ser positivo")
        return fn(self, monto)
    return wrapper


class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda
        self.movimientos = []

    @exigir_monto_positivo
    def depositar(self, monto):
        self.saldo += monto
        self.movimientos.append(monto)
        return self.saldo

    @exigir_monto_positivo
    def retirar(self, monto):
        if monto > self.saldo:
            raise ValueError("Saldo insuficiente")
        self.saldo -= monto
        self.movimientos.append(-monto)
        return self.saldo`,
    hints: [
      "Usa `@wraps(fn)` sobre `def wrapper(self, monto):` validando `if monto <= 0: raise ValueError(...)`.",
      "Aplica `@exigir_monto_positivo` sobre `depositar` y `retirar`.",
      "En `retirar`, verifica `if monto > self.saldo: raise ValueError(...)` antes de descontar y registrar `-monto`."
    ],
    tests: [
      {
        label: "Depósito y retiro válidos registran movimientos y conservan __name__",
        appendCode: 'c = CuentaBancaria("Camila", 10000)\nc.depositar(5000)\nc.retirar(3000)\nprint("RET:", c.saldo, c.movimientos, c.moneda, c.depositar.__name__)',
        regex: "(?:^|[\\r\\n])RET: 12000 \\[5000, -3000\\] CLP depositar(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: monto 0 lanza ValueError",
        appendCode: 'c = CuentaBancaria("Mateo", 5000)\ntry:\n    c.depositar(0)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: VALUE_ERROR_OK")',
        regex: "(?:^|[\\r\\n])RET: VALUE_ERROR_OK(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: retiro mayor al saldo lanza ValueError sin alterar saldo",
        appendCode: 'c = CuentaBancaria("Ana", 1000)\ntry:\n    c.retirar(2000)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: OK", c.saldo)',
        regex: "(?:^|[\\r\\n])RET: OK 1000(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireImports: ["functools"], message: "Importa `wraps` de `functools`." },
      { requireDecorator: true, message: "Aplica `@exigir_monto_positivo` y `@wraps(fn)`." },
      { requireClasses: ["CuentaBancaria"], message: "Define `CuentaBancaria`." },
      { requireRaise: true, message: "Lanza `ValueError` ante montos inválidos." }
    ]
  },

  "ej-m12-p4-2": {
    id: "ej-m12-p4-2",
    level: 2,
    title: "Proyecto 4 · Etapa 2: MiniBanco con transferencias y ranking lambda",
    description:
      "Implementa <code>MiniBanco</code> con <code>abrir_cuenta(self, titular, saldo=0)</code>, <code>transferir(self, origen, destino, monto)</code> (que descuente del origen antes de depositar en destino y lance <code>ValueError</code> si falta saldo o <code>monto &lt;= 0</code>) y <code>ranking_por_saldo(self)</code> devolviendo tuplas <code>(titular, saldo)</code> ordenadas de mayor a menor usando <code>sorted</code> y <code>lambda</code>.",
    filename: "mini_banco_2.py",
    starterCode: `class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self.saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self.saldo:
            raise ValueError("Retiro inválido")
        self.saldo -= monto

class MiniBanco:
    # Implementa __init__, abrir_cuenta, transferir y ranking_por_saldo
    pass
`,
    solution: `class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self.saldo = saldo
        self.moneda = moneda

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self.saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self.saldo:
            raise ValueError("Retiro inválido")
        self.saldo -= monto


class MiniBanco:
    def __init__(self):
        self.cuentas = {}

    def abrir_cuenta(self, titular, saldo=0):
        self.cuentas[titular] = CuentaBancaria(titular, saldo)

    def transferir(self, origen, destino, monto):
        self.cuentas[origen].retirar(monto)
        self.cuentas[destino].depositar(monto)

    def ranking_por_saldo(self):
        ordenadas = sorted(self.cuentas.values(), key=lambda c: c.saldo, reverse=True)
        return [(c.titular, c.saldo) for c in ordenadas]`,
    hints: [
      "Guarda las cuentas en `self.cuentas = {}` indexadas por `titular`.",
      "En `transferir`, llama primero a `self.cuentas[origen].retirar(monto)` y luego a `.depositar(monto)` en `destino`.",
      "En `ranking_por_saldo`, usa `sorted(self.cuentas.values(), key=lambda c: c.saldo, reverse=True)`."
    ],
    tests: [
      {
        label: "Transferencia válida y ranking de mayor a menor",
        appendCode: 'b = MiniBanco()\nb.abrir_cuenta("Ana", 10000)\nb.abrir_cuenta("Mateo", 4000)\nb.transferir("Ana", "Mateo", 7000)\nprint("RET:", b.ranking_por_saldo())',
        regex: "(?:^|[\\r\\n])RET: \\[\\('Mateo', 11000\\), \\('Ana', 3000\\)\\](?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: transferencia sin fondos no altera ningún saldo",
        appendCode: 'b = MiniBanco()\nb.abrir_cuenta("Ana", 1000)\nb.abrir_cuenta("Luis", 500)\ntry:\n    b.transferir("Ana", "Luis", 5000)\n    print("RET: NO_ERR")\nexcept ValueError:\n    print("RET: OK", b.cuentas["Ana"].saldo, b.cuentas["Luis"].saldo)',
        regex: "(?:^|[\\r\\n])RET: OK 1000 500(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: banco vacío devuelve ranking []",
        appendCode: 'b = MiniBanco()\nprint("RET:", b.ranking_por_saldo())',
        regex: "(?:^|[\\r\\n])RET: \\[\\](?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireClasses: ["CuentaBancaria", "MiniBanco"], message: "Define `CuentaBancaria` y `MiniBanco`." },
      { requireDefs: ["abrir_cuenta", "transferir", "ranking_por_saldo"], message: "Define los tres métodos de `MiniBanco`." },
      { requireLambda: true, message: "Usa `lambda` en `ranking_por_saldo`." },
      { requireCalls: ["sorted"], message: "Usa `sorted(...)`." }
    ]
  },

  "ej-m12-p4-3": {
    id: "ej-m12-p4-3",
    level: 3,
    title: "Proyecto 4 · Etapa 3: Generador de auditoría y suma recursiva de lotes",
    description:
      "Implementa dos herramientas de auditoría para el Mini Banco: el generador <code>filtrar_movimientos(movimientos, minimo)</code> usando <code>yield</code> para entregar movimientos con <code>abs(m) &gt;= minimo</code>, y la función recursiva <code>sumar_lotes(datos)</code> para sumar transferencias anidadas en listas de cualquier profundidad.",
    filename: "mini_banco_3.py",
    starterCode: `# Define el generador filtrar_movimientos(movimientos, minimo) con yield y la función recursiva sumar_lotes(datos)
`,
    solution: `def filtrar_movimientos(movimientos, minimo):
    for m in movimientos:
        if abs(m) >= minimo:
            yield m


def sumar_lotes(datos):
    total = 0
    for elem in datos:
        if isinstance(elem, list):
            total += sumar_lotes(elem)
        else:
            total += elem
    return total`,
    hints: [
      "En `filtrar_movimientos`, recorre `movimientos` y haz `yield m` cuando `abs(m) >= minimo`.",
      "En `sumar_lotes`, comprueba `if isinstance(elem, list): total += sumar_lotes(elem)`.",
      "Asegúrate de devolver `total` con `return` en `sumar_lotes` y usar `yield` en `filtrar_movimientos`."
    ],
    tests: [
      {
        label: "Generador filtra positivos y negativos por abs() y lotes suman bien",
        appendCode: 'g = filtrar_movimientos([500, -3000, 2000, -100], 2000)\nprint("RET:", hasattr(g, "__next__"), list(g), sumar_lotes([1000, [2000, [500]], 500]))',
        regex: "(?:^|[\\r\\n])RET: True \\[-3000, 2000\\] 4000(?:$|[\\r\\n])"
      },
      {
        label: "Caso borde: listas vacías",
        appendCode: 'print("RET:", list(filtrar_movimientos([], 1000)), sumar_lotes([]))',
        regex: "(?:^|[\\r\\n])RET: \\[\\] 0(?:$|[\\r\\n])"
      },
      {
        label: "Caso oculto: lotes con 3 niveles y saldo neto con retiros",
        appendCode: 'print("RET:", sumar_lotes([[1000, [-200]], 300]))',
        regex: "(?:^|[\\r\\n])RET: 1100(?:$|[\\r\\n])",
        hidden: true
      }
    ],
    astChecks: [
      { requireDefs: ["filtrar_movimientos", "sumar_lotes"], message: "Define `filtrar_movimientos` y `sumar_lotes`." },
      { requireYield: true, message: "Usa `yield` en `filtrar_movimientos`." },
      { requireCalls: ["abs", "isinstance", "sumar_lotes"], message: "Usa `abs()`, `isinstance()` y recursión con `sumar_lotes`." },
      { requireReturn: true, message: "Usa `return` en `sumar_lotes`." }
    ]
  },

  "ej-e13-1": {
    id: "ej-e13-1",
    level: 2,
    title: "Ejercicio 13-1: Fracción simplificada con dunder",
    description:
      "Crea la clase <code>Fraccion(num, den)</code> que rechace <code>den == 0</code> con <code>ValueError</code>, simplifique automáticamente usando <code>math.gcd</code> (por ejemplo <code>Fraccion(6, 8)</code> guarda <code>3</code> y <code>4</code>) e implemente <code>__str__</code> (<code>'3/4'</code>), <code>__repr__</code>, <code>__eq__</code> (con <code>NotImplemented</code>), <code>__lt__</code> y <code>__add__</code>.",
    filename: "ejercicio_e13_1.py",
    starterCode: `import math

class Fraccion:
    # Simplifica con math.gcd, valida den == 0 e implementa __str__, __repr__, __eq__, __lt__, __add__
    pass
`,
    solution: `import math

class Fraccion:
    def __init__(self, num, den):
        if den == 0:
            raise ValueError("El denominador no puede ser cero")
        if den < 0:
            num, den = -num, -den
        g = math.gcd(abs(num), abs(den))
        self.num = num // g
        self.den = den // g

    def __str__(self):
        return f"{self.num}/{self.den}"

    def __repr__(self):
        return f"Fraccion({self.num}, {self.den})"

    def __eq__(self, otro):
        if not isinstance(otro, Fraccion):
            return NotImplemented
        return self.num == otro.num and self.den == otro.den

    def __lt__(self, otro):
        if not isinstance(otro, Fraccion):
            return NotImplemented
        return self.num * otro.den < otro.num * self.den

    def __add__(self, otro):
        if not isinstance(otro, Fraccion):
            return NotImplemented
        return Fraccion(self.num * otro.den + otro.num * self.den, self.den * otro.den)`,
    hints: [
      { level: 1, text: "Calcula g = math.gcd(abs(num), abs(den)) en __init__ y divide num // g y den // g." },
      { level: 2, text: "En __eq__, __lt__ y __add__ comprueba if not isinstance(otro, Fraccion): return NotImplemented." },
      { level: 3, text: "Para sumar devuelve Fraccion(self.num * otro.den + otro.num * self.den, self.den * otro.den) para que se simplifique sola." }
    ],
    tests: [
      {
        label: "Caso típico: simplifica 6/8 a 3/4 y suma 1/2 + 1/4",
        inputs: [],
        appendCode: `f = Fraccion(6, 8)\nprint(f.num, f.den, str(f))\nsuma = Fraccion(1, 2) + Fraccion(1, 4)\nprint(suma, suma == f)`,
        expectedOutput: "3 4 3/4\n3/4 True"
      },
      {
        label: "Caso borde: denominador 0 lanza ValueError y comparación con tipo distinto",
        inputs: [],
        appendCode: `try:\n    Fraccion(1, 0)\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")\nprint(Fraccion(1, 2) == "1/2")`,
        expectedOutput: "VALUE_ERROR\nFalse"
      },
      {
        label: "Caso oculto: ordenamiento con sorted() y fracciones equivalentes",
        inputs: [],
        hidden: true,
        appendCode: `xs = [Fraccion(3, 4), Fraccion(2, 8), Fraccion(2, 4)]\nprint([str(x) for x in sorted(xs)])`,
        expectedOutput: "['1/4', '1/2', '3/4']"
      }
    ],
    astChecks: [
      { requireClasses: ["Fraccion"], message: "Define la clase `Fraccion`." },
      { requireDefs: ["__init__", "__str__", "__eq__", "__lt__", "__add__"], message: "Implementa `__init__`, `__str__`, `__eq__`, `__lt__` y `__add__`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros en tus métodos." },
      { forbidConstReturn: true, message: "Devuelve resultados calculados, no constantes." },
      { requireRaise: true, message: "Lanza `ValueError` si el denominador es 0." }
    ]
  },

  "ej-m13-1-2": {
    id: "ej-m13-1-2",
    level: 1,
    title: "Ejercicio 13-2: Boletas ordenables de una feria",
    description:
      "Crea la clase <code>Boleta(folio, total)</code> que implemente <code>__repr__</code> (<code>'Boleta(101, 4500)'</code>), <code>__str__</code> (<code>'Boleta #101: $4500'</code>), <code>__eq__</code> (por folio y total) y <code>__lt__</code> (comparando por <code>total</code>, devolviendo <code>NotImplemented</code> ante otros tipos).",
    filename: "ejercicio_m13_1_2.py",
    starterCode: `class Boleta:
    # Implementa __init__, __repr__, __str__, __eq__ y __lt__
    pass
`,
    solution: `class Boleta:
    def __init__(self, folio, total):
        self.folio = folio
        self.total = total

    def __repr__(self):
        return f"Boleta({self.folio}, {self.total})"

    def __str__(self):
        return f"Boleta #{self.folio}: \${self.total}"

    def __eq__(self, otro):
        if not isinstance(otro, Boleta):
            return NotImplemented
        return self.folio == otro.folio and self.total == otro.total

    def __lt__(self, otro):
        if not isinstance(otro, Boleta):
            return NotImplemented
        return self.total < otro.total`,
    hints: [
      { level: 1, text: "Guarda self.folio y self.total en __init__ y formatea __repr__ y __str__ con f-strings." },
      { level: 2, text: "En __eq__ compara folio y total; en __lt__ compara self.total < otro.total." },
      { level: 3, text: "Recuerda devolver NotImplemented si otro no es instancia de Boleta." }
    ],
    tests: [
      {
        label: "Caso típico: formato y ordenamiento con sorted()",
        inputs: [],
        appendCode: `b1 = Boleta(102, 8500)\nb2 = Boleta(101, 3200)\nb3 = Boleta(103, 5000)\nprint(str(b2), repr(b2))\nprint([b.folio for b in sorted([b1, b2, b3])])`,
        expectedOutput: "Boleta #101: $3200 Boleta(101, 3200)\n[101, 103, 102]"
      },
      {
        label: "Caso borde: igualdad de valor y comparación con otro tipo",
        inputs: [],
        appendCode: `print(Boleta(1, 500) == Boleta(1, 500), Boleta(1, 500) == Boleta(2, 500), Boleta(1, 500) == 500)`,
        expectedOutput: "True False False"
      },
      {
        label: "Caso oculto: rechazo de < con entero lanza TypeError",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    _ = Boleta(1, 500) < 1000\n    print("SIN_ERROR")\nexcept TypeError:\n    print("TYPE_ERROR")`,
        expectedOutput: "TYPE_ERROR"
      }
    ],
    astChecks: [
      { requireClasses: ["Boleta"], message: "Define la clase `Boleta`." },
      { requireDefs: ["__repr__", "__str__", "__eq__", "__lt__"], message: "Implementa `__repr__`, `__str__`, `__eq__` y `__lt__`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "No devuelvas constantes fijas en `__eq__` ni `__lt__`." }
    ]
  },

  "ej-e13-2": {
    id: "ej-e13-2",
    level: 1,
    title: "Ejercicio 13-3: Mazo de cartas contenedor",
    description:
      "Crea la clase <code>Mazo(cartas)</code> que copie internamente la lista de cartas e implemente el protocolo contenedor completo: <code>__len__</code>, <code>__getitem__</code> (soportando índices negativos y rebanadas), <code>__iter__</code> y <code>__contains__</code>.",
    filename: "ejercicio_e13_2.py",
    starterCode: `class Mazo:
    # Implementa __init__, __len__, __getitem__, __iter__ y __contains__
    pass
`,
    solution: `class Mazo:
    def __init__(self, cartas):
        self._cartas = list(cartas)

    def __len__(self):
        return len(self._cartas)

    def __getitem__(self, indice):
        return self._cartas[indice]

    def __iter__(self):
        return iter(self._cartas)

    def __contains__(self, carta):
        return carta in self._cartas`,
    hints: [
      { level: 1, text: "Guarda una copia con self._cartas = list(cartas) en __init__." },
      { level: 2, text: "Delega __len__ a len(self._cartas), __getitem__ a self._cartas[indice] y __iter__ a iter(self._cartas)." },
      { level: 3, text: "En __contains__(self, carta) devuelve carta in self._cartas." }
    ],
    tests: [
      {
        label: "Caso típico: len, indexado, rebanada, in e iteración",
        inputs: [],
        appendCode: `m = Mazo(["1E", "1B", "7E", "7O"])\nprint(len(m), m[0], m[-1], m[:2])\nprint("7E" in m, "3C" in m)\nprint(list(m))`,
        expectedOutput: "4 1E 7O ['1E', '1B']\nTrue False\n['1E', '1B', '7E', '7O']"
      },
      {
        label: "Caso borde: mazo vacío se evalúa como False",
        inputs: [],
        appendCode: `m = Mazo([])\nprint(len(m), bool(m))`,
        expectedOutput: "0 False"
      },
      {
        label: "Caso oculto: copia defensiva ante mutación externa",
        inputs: [],
        hidden: true,
        appendCode: `orig = ["As", "Rey"]\nm = Mazo(orig)\norig.append("Sota")\nprint(len(m))`,
        expectedOutput: "2"
      }
    ],
    astChecks: [
      { requireClasses: ["Mazo"], message: "Define la clase `Mazo`." },
      { requireDefs: ["__len__", "__getitem__", "__iter__", "__contains__"], message: "Implementa `__len__`, `__getitem__`, `__iter__` y `__contains__`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve resultados reales, no constantes." }
    ]
  },

  "ej-m13-2-2": {
    id: "ej-m13-2-2",
    level: 2,
    title: "Ejercicio 13-4: Operador suma segura en Dinero",
    description:
      "Crea la clase <code>Dinero(monto, moneda='CLP')</code> con <code>__repr__</code>, <code>__eq__</code> y <code>__add__</code>. Sumar dos <code>Dinero</code> de la misma moneda devuelve una nueva instancia sin mutar los operandos; monedas distintas lanzan <code>ValueError</code>; otro tipo devuelve <code>NotImplemented</code>.",
    filename: "ejercicio_m13_2_2.py",
    starterCode: `class Dinero:
    # Implementa __init__, __repr__, __eq__ y __add__ sin mutar self
    pass
`,
    solution: `class Dinero:
    def __init__(self, monto, moneda="CLP"):
        self.monto = monto
        self.moneda = moneda

    def __repr__(self):
        return f"Dinero({self.monto}, {self.moneda!r})"

    def __eq__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        return self.monto == otro.monto and self.moneda == otro.moneda

    def __add__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        if self.moneda != otro.moneda:
            raise ValueError("No se pueden sumar monedas distintas")
        return Dinero(self.monto + otro.monto, self.moneda)`,
    hints: [
      { level: 1, text: "En __add__ verifica primero isinstance(otro, Dinero); si no lo es, devuelve NotImplemented." },
      { level: 2, text: "Si self.moneda != otro.moneda lanza ValueError." },
      { level: 3, text: "Devuelve una nueva instancia Dinero(self.monto + otro.monto, self.moneda) sin tocar self.monto." }
    ],
    tests: [
      {
        label: "Caso típico: suma sin mutar los operandos",
        inputs: [],
        appendCode: `a = Dinero(12000, "CLP")\nb = Dinero(3500, "CLP")\nc = a + b\nprint(c, a.monto, b.monto, c == Dinero(15500, "CLP"))`,
        expectedOutput: "Dinero(15500, 'CLP') 12000 3500 True"
      },
      {
        label: "Caso borde: monedas distintas lanza ValueError",
        inputs: [],
        appendCode: `try:\n    _ = Dinero(1000, "CLP") + Dinero(5, "USD")\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")`,
        expectedOutput: "VALUE_ERROR"
      },
      {
        label: "Caso oculto: sumar con int lanza TypeError por NotImplemented",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    _ = Dinero(1000) + 500\n    print("SIN_ERROR")\nexcept TypeError:\n    print("TYPE_ERROR")`,
        expectedOutput: "TYPE_ERROR"
      }
    ],
    astChecks: [
      { requireClasses: ["Dinero"], message: "Define la clase `Dinero`." },
      { requireDefs: ["__repr__", "__eq__", "__add__"], message: "Implementa `__repr__`, `__eq__` y `__add__`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve resultados reales, no constantes." },
      { requireRaise: true, message: "Lanza `ValueError` cuando las monedas no coinciden." }
    ]
  },

  "ej-e13-3": {
    id: "ej-e13-3",
    level: 2,
    title: "Ejercicio 13-5: Estación térmica con @property y setter validado",
    description:
      "Crea la clase <code>Temperatura(celsius)</code> usando <code>@property</code> para <code>celsius</code> (con setter que lance <code>ValueError</code> si <code>valor &lt; -273.15</code>) y una propiedad de solo lectura <code>fahrenheit</code> que devuelva <code>round(self._celsius * 9 / 5 + 32, 2)</code>.",
    filename: "ejercicio_e13_3.py",
    starterCode: `class Temperatura:
    # Usa @property para celsius (con @celsius.setter validado) y fahrenheit (solo lectura)
    pass
`,
    solution: `class Temperatura:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, valor):
        if valor < -273.15:
            raise ValueError("Temperatura bajo el cero absoluto")
        self._celsius = valor

    @property
    def fahrenheit(self):
        return round(self._celsius * 9 / 5 + 32, 2)`,
    hints: [
      { level: 1, text: "En __init__ asigna self.celsius = celsius para que pase por el setter desde la creación." },
      { level: 2, text: "Guarda el valor real en self._celsius dentro de @celsius.setter para evitar recursión infinita." },
      { level: 3, text: "Define @property def fahrenheit(self): sin setter para que sea de solo lectura." }
    ],
    tests: [
      {
        label: "Caso típico: convierte 25°C y actualiza por setter",
        inputs: [],
        appendCode: `t = Temperatura(25)\nprint(t.celsius, t.fahrenheit)\nt.celsius = 0\nprint(t.fahrenheit)`,
        expectedOutput: "25 77.0\n32.0"
      },
      {
        label: "Caso borde: rechaza valores menores a -273.15",
        inputs: [],
        appendCode: `try:\n    Temperatura(-300)\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")`,
        expectedOutput: "VALUE_ERROR"
      },
      {
        label: "Caso oculto: fahrenheit es solo lectura (AttributeError)",
        inputs: [],
        hidden: true,
        appendCode: `t = Temperatura(10)\ntry:\n    t.fahrenheit = 100\n    print("SIN_ERROR")\nexcept AttributeError:\n    print("ATTR_ERROR")`,
        expectedOutput: "ATTR_ERROR"
      }
    ],
    astChecks: [
      { requireClasses: ["Temperatura"], message: "Define la clase `Temperatura`." },
      { requireDecorators: ["property"], message: "Usa el decorador `@property`." },
      { requireRaise: true, message: "Valida el cero absoluto lanzando `ValueError` en el setter." },
      { forbidConstReturn: true, message: "Calcula los valores dinámicamente." }
    ]
  },

  "ej-e13-4": {
    id: "ej-e13-4",
    level: 2,
    title: "Ejercicio 13-6: Fecha con @classmethod y @staticmethod",
    description:
      "Crea la clase <code>Fecha(anio, mes, dia)</code> con <code>__str__</code> en formato <code>YYYY-MM-DD</code>, el constructor alternativo <code>@classmethod desde_iso(cls, texto)</code> (que devuelva <code>cls(...)</code> y lance <code>ValueError</code> si la fecha no es válida) y <code>@staticmethod es_valida(anio, mes, dia)</code> (valida <code>anio &gt; 0</code>, <code>1 &lt;= mes &lt;= 12</code> y <code>1 &lt;= dia &lt;= 31</code>).",
    filename: "ejercicio_e13_4.py",
    starterCode: `class Fecha:
    # Implementa __init__, __str__, @classmethod desde_iso y @staticmethod es_valida
    pass
`,
    solution: `class Fecha:
    def __init__(self, anio, mes, dia):
        if not self.es_valida(anio, mes, dia):
            raise ValueError("Fecha inválida")
        self.anio = anio
        self.mes = mes
        self.dia = dia

    def __str__(self):
        return f"{self.anio:04d}-{self.mes:02d}-{self.dia:02d}"

    @staticmethod
    def es_valida(anio, mes, dia):
        return anio > 0 and 1 <= mes <= 12 and 1 <= dia <= 31

    @classmethod
    def desde_iso(cls, texto):
        partes = texto.split("-")
        if len(partes) != 3:
            raise ValueError("Formato ISO inválido")
        anio, mes, dia = int(partes[0]), int(partes[1]), int(partes[2])
        return cls(anio, mes, dia)`,
    hints: [
      { level: 1, text: "Usa @staticmethod para es_valida(anio, mes, dia) sin self ni cls." },
      { level: 2, text: "En @classmethod desde_iso(cls, texto) divide con texto.split('-') y devuelve cls(anio, mes, dia)." },
      { level: 3, text: "Valida con es_valida dentro de __init__ y lanza ValueError si no cumple." }
    ],
    tests: [
      {
        label: "Caso típico: construye desde cadena ISO y formatea",
        inputs: [],
        appendCode: `f = Fecha.desde_iso("2026-05-09")\nprint(str(f), f.anio, f.mes, f.dia)`,
        expectedOutput: "2026-05-09 2026 5 9"
      },
      {
        label: "Caso borde: mes inválido lanza ValueError",
        inputs: [],
        appendCode: `print(Fecha.es_valida(2026, 13, 1))\ntry:\n    Fecha.desde_iso("2026-13-01")\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")`,
        expectedOutput: "False\nVALUE_ERROR"
      },
      {
        label: "Caso oculto: desde_iso respeta subclases usando cls",
        inputs: [],
        hidden: true,
        appendCode: `class FechaFeriado(Fecha):\n    pass\nff = FechaFeriado.desde_iso("2026-09-18")\nprint(type(ff).__name__, str(ff))`,
        expectedOutput: "FechaFeriado 2026-09-18"
      }
    ],
    astChecks: [
      { requireClasses: ["Fecha"], message: "Define la clase `Fecha`." },
      { requireDecorators: ["classmethod", "staticmethod"], message: "Usa `@classmethod` y `@staticmethod`." },
      { requireRaise: true, message: "Lanza `ValueError` ante fechas inválidas." },
      { forbidConstReturn: true, message: "Devuelve resultados calculados." }
    ]
  },

  "ej-e13-5": {
    id: "ej-e13-5",
    level: 1,
    title: "Ejercicio 13-7: Polimorfismo por duck typing",
    description:
      "Define las clases <code>Perro</code> y <code>Gato</code> (cada una con atributo <code>nombre</code> y método <code>hablar()</code> que devuelva <code>f'{self.nombre}: Guau'</code> y <code>f'{self.nombre}: Miau'</code>) y la función polimórfica <code>coro(animales)</code> que recorra cualquier iterable de objetos con <code>hablar()</code> y devuelva la lista de mensajes.",
    filename: "ejercicio_e13_5.py",
    starterCode: `class Perro:
    pass

class Gato:
    pass

def coro(animales):
    pass
`,
    solution: `class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return f"{self.nombre}: Guau"

class Gato:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return f"{self.nombre}: Miau"

def coro(animales):
    voces = []
    for animal in animales:
        voces.append(animal.hablar())
    return voces`,
    hints: [
      { level: 1, text: "Cada clase guarda self.nombre en __init__ y devuelve (no imprime) su cadena desde hablar()." },
      { level: 2, text: "coro(animales) recorre animales con un bucle for llamando a animal.hablar() sin preguntar por isinstance()." },
      { level: 3, text: "Devuelve la lista resultante desde coro(animales)." }
    ],
    tests: [
      {
        label: "Caso típico: coro con Perro y Gato",
        inputs: [],
        appendCode: `print(coro([Perro("Toby"), Gato("Michi")]))`,
        expectedOutput: "['Toby: Guau', 'Michi: Miau']"
      },
      {
        label: "Caso borde: lista vacía",
        inputs: [],
        appendCode: `print(coro([]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: duck typing con clase nueva Pato",
        inputs: [],
        hidden: true,
        appendCode: `class Pato:\n    def hablar(self):\n        return "Lucas: Cuac"\nprint(coro([Perro("Rex"), Pato()]))`,
        expectedOutput: "['Rex: Guau', 'Lucas: Cuac']"
      }
    ],
    astChecks: [
      { requireClasses: ["Perro", "Gato"], message: "Define las clases `Perro` y `Gato`." },
      { requireDefs: ["hablar", "coro"], message: "Define el método `hablar` y la función `coro`." },
      { requireLoops: ["for"], message: "Recorre `animales` con un bucle `for`." },
      { forbidConstReturn: true, message: "Devuelve los resultados calculados (no constantes ni solo `print`)." }
    ]
  },

  "ej-m13-4-2": {
    id: "ej-m13-4-2",
    level: 2,
    title: "Ejercicio 13-8: Mixin de auditoría y MRO con super()",
    description:
      "Crea <code>AuditoriaMixin</code> con <code>registrar_evento(self, mensaje)</code> (inicializando <code>self.auditoria = []</code> si no existe), <code>CajaBase(saldo=0)</code> con <code>depositar(self, monto)</code> y <code>CajaAuditada(AuditoriaMixin, CajaBase)</code> que sobrescriba <code>depositar</code> llamando a <code>super().depositar(monto)</code> y registrando <code>f'DEP:{monto}'</code>.",
    filename: "ejercicio_m13_4_2.py",
    starterCode: `class AuditoriaMixin:
    pass

class CajaBase:
    pass

class CajaAuditada(AuditoriaMixin, CajaBase):
    pass
`,
    solution: `class AuditoriaMixin:
    def registrar_evento(self, mensaje):
        if not hasattr(self, "auditoria"):
            self.auditoria = []
        self.auditoria.append(mensaje)

class CajaBase:
    def __init__(self, saldo=0):
        self.saldo = saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self.saldo += monto

class CajaAuditada(AuditoriaMixin, CajaBase):
    def depositar(self, monto):
        super().depositar(monto)
        self.registrar_evento(f"DEP:{monto}")`,
    hints: [
      { level: 1, text: "Coloca AuditoriaMixin a la izquierda de CajaBase en CajaAuditada(AuditoriaMixin, CajaBase)." },
      { level: 2, text: "En CajaAuditada.depositar llama primero a super().depositar(monto) y luego a self.registrar_evento(f'DEP:{monto}')." },
      { level: 3, text: "En CajaBase.depositar valida monto <= 0 lanzando ValueError." }
    ],
    tests: [
      {
        label: "Caso típico: actualiza saldo y registra auditoría",
        inputs: [],
        appendCode: `c = CajaAuditada(1000)\nc.depositar(2500)\nc.depositar(500)\nprint(c.saldo, c.auditoria)`,
        expectedOutput: "4000 ['DEP:2500', 'DEP:500']"
      },
      {
        label: "Caso borde: verifica orden MRO correcto",
        inputs: [],
        appendCode: `print([cls.__name__ for cls in CajaAuditada.__mro__[:3]])`,
        expectedOutput: "['CajaAuditada', 'AuditoriaMixin', 'CajaBase']"
      },
      {
        label: "Caso oculto: depósito inválido no ensucia la auditoría",
        inputs: [],
        hidden: true,
        appendCode: `c = CajaAuditada(500)\ntry:\n    c.depositar(-10)\nexcept ValueError:\n    pass\nprint(c.saldo, getattr(c, "auditoria", []))`,
        expectedOutput: "500 []"
      }
    ],
    astChecks: [
      { requireClasses: ["AuditoriaMixin", "CajaBase", "CajaAuditada"], message: "Define las 3 clases solicitadas." },
      { requireSubclass: true, message: "`CajaAuditada` debe heredar de `AuditoriaMixin` y `CajaBase`." },
      { requireSuper: true, message: "Usa `super()` en `CajaAuditada.depositar`." },
      { requireDefs: ["registrar_evento", "depositar"], message: "Define `registrar_evento` y `depositar`." }
    ]
  },

  "ej-e13-6": {
    id: "ej-e13-6",
    level: 2,
    title: "Ejercicio 13-9: Contrato geométrico con ABC y @abstractmethod",
    description:
      "Crea la clase abstracta <code>Forma(ABC)</code> con el método abstracto <code>area(self)</code>, y dos subclases concretas: <code>Circulo(radio)</code> (usando <code>math.pi</code>, redondeado a 2 decimales) y <code>Rectangulo(ancho, alto)</code>.",
    filename: "ejercicio_e13_6.py",
    starterCode: `from abc import ABC, abstractmethod
import math

class Forma(ABC):
    # Declara @abstractmethod area(self)
    pass

class Circulo(Forma):
    pass

class Rectangulo(Forma):
    pass
`,
    solution: `from abc import ABC, abstractmethod
import math

class Forma(ABC):
    @abstractmethod
    def area(self):
        pass

class Circulo(Forma):
    def __init__(self, radio):
        self.radio = radio

    def area(self):
        return round(math.pi * (self.radio ** 2), 2)

class Rectangulo(Forma):
    def __init__(self, ancho, alto):
        self.ancho = ancho
        self.alto = alto

    def area(self):
        return round(self.ancho * self.alto, 2)`,
    hints: [
      { level: 1, text: "Decora def area(self): con @abstractmethod dentro de Forma(ABC)." },
      { level: 2, text: "Circulo calcula round(math.pi * self.radio ** 2, 2) y Rectangulo calcula round(self.ancho * self.alto, 2)." },
      { level: 3, text: "Comprueba que intentar Forma() lanza TypeError." }
    ],
    tests: [
      {
        label: "Caso típico: calcula áreas de círculo y rectángulo",
        inputs: [],
        appendCode: `print(Circulo(3).area(), Rectangulo(4, 5).area())`,
        expectedOutput: "28.27 20"
      },
      {
        label: "Caso borde: instanciar Forma() directamente lanza TypeError",
        inputs: [],
        appendCode: `try:\n    Forma()\n    print("SIN_ERROR")\nexcept TypeError:\n    print("TYPE_ERROR")`,
        expectedOutput: "TYPE_ERROR"
      },
      {
        label: "Caso oculto: subclase incompleta también lanza TypeError",
        inputs: [],
        hidden: true,
        appendCode: `class Incompleta(Forma):\n    pass\ntry:\n    Incompleta()\n    print("SIN_ERROR")\nexcept TypeError:\n    print("TYPE_ERROR")`,
        expectedOutput: "TYPE_ERROR"
      }
    ],
    astChecks: [
      { requireImports: ["abc"], message: "Importa `ABC` y `abstractmethod` desde `abc`." },
      { requireClasses: ["Forma", "Circulo", "Rectangulo"], message: "Define `Forma`, `Circulo` y `Rectangulo`." },
      { requireSubclass: true, message: "Hereda de `ABC` y `Forma`." },
      { requireDecorators: ["abstractmethod"], message: "Usa `@abstractmethod`." },
      { forbidConstReturn: true, message: "Calcula las áreas dinámicamente." }
    ]
  },

  "ej-m13-5-2": {
    id: "ej-m13-5-2",
    level: 2,
    title: "Ejercicio 13-10: Interfaz estructural con typing.Protocol",
    description:
      "Define el protocolo <code>@runtime_checkable class Resumible(Protocol)</code> con el método <code>resumen(self) -&gt; str</code>, la clase independiente <code>Recibo(folio, total)</code> (SIN heredar de <code>Resumible</code>) que devuelva <code>f'Recibo #{self.folio}: ${self.total}'</code>, y la función <code>resumir_todos(items)</code>.",
    filename: "ejercicio_m13_5_2.py",
    starterCode: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Resumible(Protocol):
    pass

class Recibo:
    pass

def resumir_todos(items):
    pass
`,
    solution: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Resumible(Protocol):
    def resumen(self) -> str:
        ...

class Recibo:
    def __init__(self, folio, total):
        self.folio = folio
        self.total = total

    def resumen(self) -> str:
        return f"Recibo #{self.folio}: \${self.total}"

def resumir_todos(items):
    return [obj.resumen() for obj in items]`,
    hints: [
      { level: 1, text: "Declara def resumen(self) -> str: ... dentro de Resumible(Protocol)." },
      { level: 2, text: "Recibo NO hereda de Resumible, pero implementa resumen(self)." },
      { level: 3, text: "resumir_todos(items) devuelve [obj.resumen() for obj in items]." }
    ],
    tests: [
      {
        label: "Caso típico: Recibo satisface Resumible sin heredar",
        inputs: [],
        appendCode: `r = Recibo(55, 7200)\nprint(isinstance(r, Resumible), issubclass(Recibo, Resumible), r.resumen())`,
        expectedOutput: "True True Recibo #55: $7200"
      },
      {
        label: "Caso borde: objeto sin resumen() devuelve False en isinstance",
        inputs: [],
        appendCode: `class Vacio:\n    pass\nprint(isinstance(Vacio(), Resumible))`,
        expectedOutput: "False"
      },
      {
        label: "Caso oculto: resumir_todos acepta mezcla de clases compatibles",
        inputs: [],
        hidden: true,
        appendCode: `class Nota:\n    def resumen(self):\n        return "Nota OK"\nprint(resumir_todos([Recibo(1, 100), Nota()]))`,
        expectedOutput: "['Recibo #1: $100', 'Nota OK']"
      }
    ],
    astChecks: [
      { requireImports: ["typing"], message: "Importa `Protocol` y `runtime_checkable` de `typing`." },
      { requireClasses: ["Resumible", "Recibo"], message: "Define `Resumible` y `Recibo`." },
      { requireDecorators: ["runtime_checkable"], message: "Decora `Resumible` con `@runtime_checkable`." },
      { requireDefs: ["resumen", "resumir_todos"], message: "Define `resumen` y `resumir_todos`." },
      { forbidConstReturn: true, message: "Devuelve resúmenes calculados." }
    ]
  },

  "ej-e13-7": {
    id: "ej-e13-7",
    level: 1,
    title: "Ejercicio 13-11: Inventario de feria con @dataclass y default_factory",
    description:
      "Crea <code>@dataclass class ProductoFeria</code> con <code>nombre: str</code>, <code>precio: int</code>, <code>cantidad: int = 1</code> y método <code>subtotal()</code>, más <code>@dataclass class InventarioFeria</code> con <code>productos: list = field(default_factory=list)</code> y método <code>total()</code>.",
    filename: "ejercicio_e13_7.py",
    starterCode: `from dataclasses import dataclass, field

# Define ProductoFeria e InventarioFeria usando @dataclass y field(default_factory=list)
`,
    solution: `from dataclasses import dataclass, field

@dataclass
class ProductoFeria:
    nombre: str
    precio: int
    cantidad: int = 1

    def subtotal(self):
        return self.precio * self.cantidad

@dataclass
class InventarioFeria:
    productos: list = field(default_factory=list)

    def total(self):
        return sum(p.subtotal() for p in self.productos)`,
    hints: [
      { level: 1, text: "Decora ambas clases con @dataclass e importa field desde dataclasses." },
      { level: 2, text: "Usa productos: list = field(default_factory=list) para que cada inventario tenga su propia lista." },
      { level: 3, text: "total() suma p.subtotal() para cada producto en self.productos." }
    ],
    tests: [
      {
        label: "Caso típico: suma subtotales de productos",
        inputs: [],
        appendCode: `inv = InventarioFeria([ProductoFeria("Mate", 3500, 2), ProductoFeria("Pan", 1500)])\nprint(inv.total())`,
        expectedOutput: "8500"
      },
      {
        label: "Caso borde: instancias vacías no comparten lista mutable",
        inputs: [],
        appendCode: `i1 = InventarioFeria()\ni2 = InventarioFeria()\ni1.productos.append(ProductoFeria("Té", 1000))\nprint(i1.total(), i2.total())`,
        expectedOutput: "1000 0"
      },
      {
        label: "Caso oculto: igualdad automática generada por @dataclass",
        inputs: [],
        hidden: true,
        appendCode: `print(ProductoFeria("Café", 2000) == ProductoFeria("Café", 2000, 1))`,
        expectedOutput: "True"
      }
    ],
    astChecks: [
      { requireImports: ["dataclasses"], message: "Importa `dataclass` y `field` desde `dataclasses`." },
      { requireClasses: ["ProductoFeria", "InventarioFeria"], message: "Define `ProductoFeria` e `InventarioFeria`." },
      { requireDecorators: ["dataclass"], message: "Usa el decorador `@dataclass` (no simules la clase a mano)." },
      { requireDefs: ["subtotal", "total"], message: "Define `subtotal` y `total`." },
      { forbidConstReturn: true, message: "Calcula subtotales y totales dinámicamente." }
    ]
  },

  "ej-m13-6-2": {
    id: "ej-m13-6-2",
    level: 2,
    title: "Ejercicio 13-12: Memoria compacta con __slots__ y dataclass frozen",
    description:
      "Crea la clase <code>RegistroCompacto</code> declarando <code>__slots__ = ('codigo', 'valor')</code>, y el dataclass inmutable <code>@dataclass(frozen=True, slots=True) class Comprobante</code> con <code>folio: int</code> y <code>monto: int</code> (validando <code>monto &gt; 0</code> en <code>__post_init__</code>).",
    filename: "ejercicio_m13_6_2.py",
    starterCode: `from dataclasses import dataclass

class RegistroCompacto:
    # Declara __slots__ = ("codigo", "valor") e __init__
    pass

# Define @dataclass(frozen=True, slots=True) class Comprobante
`,
    solution: `from dataclasses import dataclass

class RegistroCompacto:
    __slots__ = ("codigo", "valor")

    def __init__(self, codigo, valor):
        self.codigo = codigo
        self.valor = valor

@dataclass(frozen=True, slots=True)
class Comprobante:
    folio: int
    monto: int

    def __post_init__(self):
        if self.monto <= 0:
            raise ValueError("El monto debe ser positivo")`,
    hints: [
      { level: 1, text: "Declara __slots__ = ('codigo', 'valor') dentro de RegistroCompacto." },
      { level: 2, text: "Decora Comprobante con @dataclass(frozen=True, slots=True) y valida monto <= 0 en __post_init__." },
      { level: 3, text: "Comprueba que ni RegistroCompacto ni Comprobante tienen atributo __dict__." }
    ],
    tests: [
      {
        label: "Caso típico: sin __dict__ y bloqueo de atributo extra en __slots__",
        inputs: [],
        appendCode: `r = RegistroCompacto("A1", 100)\nprint(hasattr(r, "__dict__"), r.codigo, r.valor)\ntry:\n    r.extra = 99\n    print("SIN_ERROR")\nexcept AttributeError:\n    print("ATTR_ERROR")`,
        expectedOutput: "False A1 100\nATTR_ERROR"
      },
      {
        label: "Caso borde: Comprobante inmutable lanza FrozenInstanceError y es hashable",
        inputs: [],
        appendCode: `from dataclasses import FrozenInstanceError\nc = Comprobante(10, 5000)\nprint(len({c, Comprobante(10, 5000)}))\ntry:\n    c.monto = 1\n    print("SIN_ERROR")\nexcept FrozenInstanceError:\n    print("FROZEN_ERROR")`,
        expectedOutput: "1\nFROZEN_ERROR"
      },
      {
        label: "Caso oculto: Comprobante rechaza monto <= 0",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    Comprobante(11, 0)\n    print("SIN_ERROR")\nexcept ValueError:\n    print("VALUE_ERROR")`,
        expectedOutput: "VALUE_ERROR"
      }
    ],
    astChecks: [
      { requireImports: ["dataclasses"], message: "Importa `dataclass` desde `dataclasses`." },
      { requireClasses: ["RegistroCompacto", "Comprobante"], message: "Define `RegistroCompacto` y `Comprobante`." },
      { requireDecorators: ["dataclass"], message: "Usa `@dataclass(frozen=True, slots=True)` en `Comprobante`." },
      { requireVars: ["__slots__"], message: "Declara `__slots__` en `RegistroCompacto`." },
      { requireRaise: true, message: "Valida `monto <= 0` lanzando `ValueError`." }
    ]
  },

  "ej-m13-mb-1": {
    id: "ej-m13-mb-1",
    level: 1,
    title: "Mini Banco v1 · Etapa 1: Dinero y Transaccion inmutables",
    description:
      "Implementa <code>Dinero(monto: int, moneda: str = 'CLP')</code> y <code>Transaccion(tipo: str, monto: int, detalle: str)</code> con <code>@dataclass(frozen=True, slots=True)</code>. <code>Dinero.__add__</code> suma misma moneda (o lanza <code>ValueError</code> si difieren y devuelve <code>NotImplemented</code> ante otros tipos); <code>Transaccion.__post_init__</code> exige <code>monto &gt; 0</code>.",
    filename: "minibanco_etapa1.py",
    starterCode: `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Dinero:
    monto: int
    moneda: str = "CLP"

    def __add__(self, otro):
        # Completa suma segura validando tipo y moneda
        pass

@dataclass(frozen=True, slots=True)
class Transaccion:
    tipo: str
    monto: int
    detalle: str

    def __post_init__(self):
        # Completa validación monto > 0
        pass
`,
    solution: `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Dinero:
    monto: int
    moneda: str = "CLP"

    def __add__(self, otro):
        if not isinstance(otro, Dinero):
            return NotImplemented
        if self.moneda != otro.moneda:
            raise ValueError("Monedas incompatibles")
        return Dinero(self.monto + otro.monto, self.moneda)

@dataclass(frozen=True, slots=True)
class Transaccion:
    tipo: str
    monto: int
    detalle: str

    def __post_init__(self):
        if self.monto <= 0:
            raise ValueError("El monto debe ser positivo")`,
    hints: [
      { level: 1, text: "En Dinero.__add__ comprueba isinstance(otro, Dinero) y luego self.moneda != otro.moneda." },
      { level: 2, text: "En Transaccion.__post_init__ lanza ValueError si self.monto <= 0." },
      { level: 3, text: "Ambos modelos mantienen frozen=True y slots=True para ser inmutables y compactos." }
    ],
    tests: [
      {
        label: "Caso típico: suma de Dinero y creación de Transaccion",
        inputs: [],
        appendCode: `d = Dinero(10000) + Dinero(5000, "CLP")\nt = Transaccion("deposito", 15000, "Sueldo")\nprint(d, t.tipo, t.monto, hasattr(t, "__dict__"))`,
        expectedOutput: "Dinero(monto=15000, moneda='CLP') deposito 15000 False"
      },
      {
        label: "Caso borde: monedas distintas y monto 0 lanzan ValueError",
        inputs: [],
        appendCode: `for fn in [lambda: Dinero(100, "CLP") + Dinero(1, "USD"), lambda: Transaccion("retiro", 0, "X")]:\n    try:\n        fn()\n        print("SIN_ERROR")\n    except ValueError:\n        print("VALUE_ERROR")`,
        expectedOutput: "VALUE_ERROR\nVALUE_ERROR"
      },
      {
        label: "Caso oculto: Transaccion es inmutable (FrozenInstanceError)",
        inputs: [],
        hidden: true,
        appendCode: `from dataclasses import FrozenInstanceError\nt = Transaccion("deposito", 1000, "Ok")\ntry:\n    t.monto = 9999\n    print("SIN_ERROR")\nexcept FrozenInstanceError:\n    print("FROZEN")`,
        expectedOutput: "FROZEN"
      }
    ],
    astChecks: [
      { requireImports: ["dataclasses"], message: "Importa `dataclass` de `dataclasses`." },
      { requireClasses: ["Dinero", "Transaccion"], message: "Define `Dinero` y `Transaccion`." },
      { requireDecorators: ["dataclass"], message: "Usa `@dataclass(frozen=True, slots=True)`." },
      { requireDefs: ["__add__", "__post_init__"], message: "Implementa `__add__` y `__post_init__`." },
      { requireRaise: true, message: "Valida invariantes lanzando `ValueError`." }
    ]
  },

  "ej-m13-mb-2": {
    id: "ej-m13-mb-2",
    level: 2,
    title: "Mini Banco v1 · Etapa 2: CuentaBase(ABC), AuditoriaMixin y CuentaBancaria",
    description:
      "Implementa <code>CuentaBase(ABC)</code> (con <code>@property @abstractmethod saldo</code>, <code>depositar</code> y <code>retirar</code>), <code>AuditoriaMixin</code> y <code>CuentaBancaria(AuditoriaMixin, CuentaBase)</code> con <code>titular</code>, <code>saldo=0</code>, <code>moneda='CLP'</code>, <code>__len__</code>, <code>__iter__</code> y <code>@classmethod desde_diccionario(cls, datos)</code>.",
    filename: "minibanco_etapa2.py",
    starterCode: `from abc import ABC, abstractmethod
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Transaccion:
    tipo: str
    monto: int
    detalle: str

class AuditoriaMixin:
    pass

class CuentaBase(ABC):
    pass

class CuentaBancaria(AuditoriaMixin, CuentaBase):
    pass
`,
    solution: `from abc import ABC, abstractmethod
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Transaccion:
    tipo: str
    monto: int
    detalle: str

class AuditoriaMixin:
    def registrar_evento(self, mensaje):
        if not hasattr(self, "auditoria"):
            self.auditoria = []
        self.auditoria.append(mensaje)

class CuentaBase(ABC):
    @property
    @abstractmethod
    def saldo(self):
        pass

    @abstractmethod
    def depositar(self, monto):
        pass

    @abstractmethod
    def retirar(self, monto):
        pass

class CuentaBancaria(AuditoriaMixin, CuentaBase):
    def __init__(self, titular, saldo=0, moneda="CLP"):
        if saldo < 0:
            raise ValueError("Saldo inicial negativo")
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda
        self.movimientos = []
        self.auditoria = []

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self._saldo += monto
        self.movimientos.append(Transaccion("deposito", monto, "Depósito"))
        self.registrar_evento(f"+{monto}")

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise ValueError("Fondos insuficientes o monto inválido")
        self._saldo -= monto
        self.movimientos.append(Transaccion("retiro", monto, "Retiro"))
        self.registrar_evento(f"-{monto}")

    def __len__(self):
        return len(self.movimientos)

    def __iter__(self):
        return iter(self.movimientos)

    @classmethod
    def desde_diccionario(cls, datos):
        return cls(datos["titular"], datos.get("saldo", 0), datos.get("moneda", "CLP"))`,
    hints: [
      { level: 1, text: "Declara @property encima de @abstractmethod en CuentaBase.saldo." },
      { level: 2, text: "CuentaBancaria guarda self._saldo, self.movimientos y llama a self.registrar_evento() en depositar y retirar." },
      { level: 3, text: "Implementa __len__, __iter__ y @classmethod desde_diccionario(cls, datos)." }
    ],
    tests: [
      {
        label: "Caso típico: depósitos, retiros, len(), iteración y auditoría",
        inputs: [],
        appendCode: `c = CuentaBancaria.desde_diccionario({"titular": "Camila", "saldo": 10000})\nc.depositar(5000)\nc.retirar(3000)\nprint(c.saldo, len(c), [t.tipo for t in c], c.auditoria)`,
        expectedOutput: "12000 2 ['deposito', 'retiro'] ['+5000', '-3000']"
      },
      {
        label: "Caso borde: saldo solo lectura y CuentaBase no instanciable",
        inputs: [],
        appendCode: `c = CuentaBancaria("Ana", 1000)\ntry:\n    c.saldo = 9999\nexcept AttributeError:\n    print("READONLY")\ntry:\n    CuentaBase()\nexcept TypeError:\n    print("ABSTRACT")`,
        expectedOutput: "READONLY\nABSTRACT"
      },
      {
        label: "Caso oculto: retiro superior al saldo lanza ValueError",
        inputs: [],
        hidden: true,
        appendCode: `c = CuentaBancaria("Luis", 2000)\ntry:\n    c.retirar(2500)\nexcept ValueError:\n    print("INSUFICIENTE", c.saldo)`,
        expectedOutput: "INSUFICIENTE 2000"
      }
    ],
    astChecks: [
      { requireImports: ["abc", "dataclasses"], message: "Importa `abc` y `dataclasses`." },
      { requireClasses: ["AuditoriaMixin", "CuentaBase", "CuentaBancaria"], message: "Define `AuditoriaMixin`, `CuentaBase` y `CuentaBancaria`." },
      { requireSubclass: true, message: "Hereda de `ABC`, `AuditoriaMixin` y `CuentaBase`." },
      { requireDecorators: ["abstractmethod", "property", "classmethod"], message: "Usa `@abstractmethod`, `@property` y `@classmethod`." },
      { requireDefs: ["depositar", "retirar", "__len__", "__iter__", "desde_diccionario"], message: "Implementa todos los métodos requeridos." }
    ]
  },

  "ej-m13-mb-3": {
    id: "ej-m13-mb-3",
    level: 3,
    title: "Mini Banco v1 · Etapa 3: CuentaCorriente y contenedor MiniBanco",
    description:
      "Extiende <code>CuentaBancaria</code> con <code>CuentaCorriente(titular, saldo=0, limite_sobregiro=0)</code> (permite retirar hasta <code>saldo + limite_sobregiro</code>) e implementa <code>MiniBanco</code> con <code>abrir_cuenta(cuenta)</code>, <code>transferir(origen, destino, monto)</code> atómica, <code>__len__</code>, <code>__contains__</code> y <code>__getitem__</code>.",
    filename: "minibanco_etapa3.py",
    starterCode: `class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise ValueError("Fondos insuficientes")
        self._saldo -= monto

class CuentaCorriente(CuentaBancaria):
    pass

class MiniBanco:
    pass
`,
    solution: `class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise ValueError("Fondos insuficientes")
        self._saldo -= monto

class CuentaCorriente(CuentaBancaria):
    def __init__(self, titular, saldo=0, limite_sobregiro=0, moneda="CLP"):
        super().__init__(titular, saldo, moneda)
        if limite_sobregiro < 0:
            raise ValueError("Sobregiro inválido")
        self.limite_sobregiro = limite_sobregiro

    def retirar(self, monto):
        if monto <= 0 or self._saldo - monto < -self.limite_sobregiro:
            raise ValueError("Excede límite de sobregiro")
        self._saldo -= monto

class MiniBanco:
    def __init__(self):
        self._cuentas = {}

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def __len__(self):
        return len(self._cuentas)

    def __contains__(self, titular):
        return titular in self._cuentas

    def __getitem__(self, titular):
        return self._cuentas[titular]

    def transferir(self, origen, destino, monto):
        c_origen = self._cuentas[origen]
        c_destino = self._cuentas[destino]
        c_origen.retirar(monto)
        c_destino.depositar(monto)`,
    hints: [
      { level: 1, text: "En CuentaCorriente.__init__ llama a super().__init__(titular, saldo, moneda) y guarda self.limite_sobregiro." },
      { level: 2, text: "En CuentaCorriente.retirar valida self._saldo - monto < -self.limite_sobregiro." },
      { level: 3, text: "En MiniBanco.transferir debita primero con c_origen.retirar(monto) y solo después llama a c_destino.depositar(monto)." }
    ],
    tests: [
      {
        label: "Caso típico: sobregiro permitido y transferencia exitosa",
        inputs: [],
        appendCode: `banco = MiniBanco()\nbanco.abrir_cuenta(CuentaCorriente("Ana", 10000, limite_sobregiro=5000))\nbanco.abrir_cuenta(CuentaBancaria("Luis", 2000))\nbanco.transferir("Ana", "Luis", 13000)\nprint(len(banco), "Ana" in banco, banco["Ana"].saldo, banco["Luis"].saldo)`,
        expectedOutput: "2 True -3000 15000"
      },
      {
        label: "Caso borde: transferencia que excede sobregiro deja ambos saldos intactos",
        inputs: [],
        appendCode: `banco = MiniBanco()\nbanco.abrir_cuenta(CuentaCorriente("Ana", 1000, limite_sobregiro=500))\nbanco.abrir_cuenta(CuentaBancaria("Luis", 2000))\ntry:\n    banco.transferir("Ana", "Luis", 1600)\nexcept ValueError:\n    print("RECHAZADA", banco["Ana"].saldo, banco["Luis"].saldo)`,
        expectedOutput: "RECHAZADA 1000 2000"
      },
      {
        label: "Caso oculto: cuenta inexistente lanza KeyError",
        inputs: [],
        hidden: true,
        appendCode: `banco = MiniBanco()\ntry:\n    _ = banco["Fantasma"]\nexcept KeyError:\n    print("KEY_ERROR")`,
        expectedOutput: "KEY_ERROR"
      }
    ],
    astChecks: [
      { requireClasses: ["CuentaBancaria", "CuentaCorriente", "MiniBanco"], message: "Define `CuentaBancaria`, `CuentaCorriente` y `MiniBanco`." },
      { requireSubclass: true, message: "`CuentaCorriente` debe heredar de `CuentaBancaria`." },
      { requireSuper: true, message: "Usa `super()` en `CuentaCorriente.__init__`." },
      { requireDefs: ["abrir_cuenta", "transferir", "__len__", "__contains__", "__getitem__"], message: "Implementa los métodos de `MiniBanco`." },
      { requireRaise: true, message: "Valida sobregiro y montos con `ValueError`." }
    ]
  },

  "ej-m14-1-1": {
    id: "ej-m14-1-1",
    level: 1,
    title: "Ejercicio 14-1: Cuota segura con try / except / else / finally",
    description:
      "Define <code>convertir_cuota(total_txt, cuotas_txt, traza)</code> que calcule <code>round(int(total_txt) / int(cuotas_txt), 2)</code> usando <code>try / except / else / finally</code>. Captura <code>ValueError</code> devolviendo <code>'VALOR'</code> y <code>ZeroDivisionError</code> devolviendo <code>'CERO'</code>; en <code>else:</code> devuelve la cuota; y en <code>finally:</code> añade <code>'FIN'</code> a la lista <code>traza</code> sin poner <code>return</code> en <code>finally</code>.",
    filename: "ejercicio_m14_1_1.py",
    starterCode: `def convertir_cuota(total_txt, cuotas_txt, traza):
    # Usa try / except ValueError / except ZeroDivisionError / else / finally
    pass
`,
    solution: `def convertir_cuota(total_txt, cuotas_txt, traza):
    try:
        res = int(total_txt) / int(cuotas_txt)
    except ValueError:
        return "VALOR"
    except ZeroDivisionError:
        return "CERO"
    else:
        return round(res, 2)
    finally:
        traza.append("FIN")`,
    hints: [
      { level: 1, text: "Calcula int(total_txt) / int(cuotas_txt) dentro de try y maneja ValueError y ZeroDivisionError en dos except separados." },
      { level: 2, text: "Devuelve round(res, 2) dentro de else: y añade 'FIN' a traza dentro de finally:." },
      { level: 3, text: "Nunca pongas return dentro de finally o sobrescribirás el resultado." }
    ],
    tests: [
      {
        label: "Caso típico: división válida registra FIN en traza",
        inputs: [],
        appendCode: `t = []\nprint(convertir_cuota("10000", "4", t), t)`,
        expectedOutput: "2500.0 ['FIN']"
      },
      {
        label: "Caso borde: división por cero y texto inválido ejecutan finally",
        inputs: [],
        appendCode: `t = []\nprint(convertir_cuota("1000", "0", t), convertir_cuota("mil", "2", t), t)`,
        expectedOutput: "CERO VALOR ['FIN', 'FIN']"
      },
      {
        label: "Caso oculto: redondeo a 2 decimales",
        inputs: [],
        hidden: true,
        appendCode: `t = []\nprint(convertir_cuota("100", "3", t), len(t))`,
        expectedOutput: "33.33 1"
      }
    ],
    astChecks: [
      { requireDefs: ["convertir_cuota"], message: "Define `convertir_cuota`." },
      { requireDefParams: { convertir_cuota: 3 }, message: "Debe recibir 3 parámetros." },
      { requireParamsUsed: true, message: "Usa los 3 parámetros." },
      { forbidConstReturn: true, message: "Devuelve el resultado dinámico." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireTryElse: true, message: "Incluye `else:`." },
      { requireFinally: true, message: "Incluye `finally:` para registrar `'FIN'`." },
      { requireExceptTypes: ["ValueError", "ZeroDivisionError"], message: "Captura específicamente `ValueError` y `ZeroDivisionError`." }
    ]
  },

  "ej-m14-1-2": {
    id: "ej-m14-1-2",
    level: 2,
    title: "Ejercicio 14-2: Procesar lote de pagos sin abortar",
    description:
      "Define <code>procesar_lote_pagos(entradas)</code> que recorra una lista de cadenas, convierta cada una a <code>int</code> dentro de <code>try / except ValueError</code> y devuelva la tupla <code>(validos, errores)</code> donde <code>validos</code> es la lista de enteros mayores a <code>0</code> y <code>errores</code> la cantidad de elementos no numéricos o <code>&lt;= 0</code>.",
    filename: "ejercicio_m14_1_2.py",
    starterCode: `def procesar_lote_pagos(entradas):
    # Recorre entradas capturando ValueError por elemento y cuenta inválidos
    pass
`,
    solution: `def procesar_lote_pagos(entradas):
    validos = []
    errores = 0
    for item in entradas:
        try:
            monto = int(item)
        except ValueError:
            errores += 1
        else:
            if monto > 0:
                validos.append(monto)
            else:
                errores += 1
    return validos, errores`,
    hints: [
      { level: 1, text: "Coloca try / except ValueError dentro del bucle for item in entradas:." },
      { level: 2, text: "En else: comprueba if monto > 0 para agregar a validos o incrementar errores." },
      { level: 3, text: "Devuelve validos, errores al finalizar el recorrido." }
    ],
    tests: [
      {
        label: "Caso típico: mezcla montos válidos, texto y negativos",
        inputs: [],
        appendCode: `print(procesar_lote_pagos(["1500", "abc", "-200", "3000", "0"]))`,
        expectedOutput: "([1500, 3000], 3)"
      },
      {
        label: "Caso borde: lista vacía",
        inputs: [],
        appendCode: `print(procesar_lote_pagos([]))`,
        expectedOutput: "([], 0)"
      },
      {
        label: "Caso oculto: todos los valores son inválidos",
        inputs: [],
        hidden: true,
        appendCode: `print(procesar_lote_pagos(["x", "y", "-5"]))`,
        expectedOutput: "([], 3)"
      }
    ],
    astChecks: [
      { requireDefs: ["procesar_lote_pagos"], message: "Define `procesar_lote_pagos`." },
      { requireDefParams: { procesar_lote_pagos: 1 }, message: "Debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa `entradas`." },
      { forbidConstReturn: true, message: "Devuelve resultados reales." },
      { requireLoops: ["for"], message: "Recorre `entradas` con `for`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireExceptTypes: ["ValueError"], message: "Captura específicamente `ValueError` (no `except:` desnudo)." }
    ]
  },

  "ej-e14-1": {
    id: "ej-e14-1",
    level: 2,
    title: "Ejercicio 14-3: Retiro seguro con jerarquía ErrorBanco / SaldoInsuficiente",
    description:
      "Crea la jerarquía <code>ErrorBanco(Exception)</code> y <code>SaldoInsuficiente(ErrorBanco, ValueError)</code> guardando <code>self.saldo</code>, <code>self.monto</code> y <code>self.faltante = monto - saldo</code>. Define <code>retirar_fondos(saldo, monto)</code> que lance <code>ValueError</code> si <code>monto &lt;= 0</code>, <code>SaldoInsuficiente(saldo, monto)</code> si <code>monto &gt; saldo</code>, o devuelva <code>saldo - monto</code>.",
    filename: "ejercicio_e14_1.py",
    starterCode: `class ErrorBanco(Exception):
    pass

class SaldoInsuficiente(ErrorBanco, ValueError):
    pass

def retirar_fondos(saldo, monto):
    pass
`,
    solution: `class ErrorBanco(Exception):
    pass

class SaldoInsuficiente(ErrorBanco, ValueError):
    def __init__(self, saldo, monto):
        self.saldo = saldo
        self.monto = monto
        self.faltante = monto - saldo
        super().__init__(f"Saldo {saldo} insuficiente para retirar {monto}")

def retirar_fondos(saldo, monto):
    if monto <= 0:
        raise ValueError("El monto debe ser positivo")
    if monto > saldo:
        raise SaldoInsuficiente(saldo, monto)
    return saldo - monto`,
    hints: [
      { level: 1, text: "En SaldoInsuficiente.__init__ guarda saldo, monto, faltante = monto - saldo y llama a super().__init__(...)." },
      { level: 2, text: "En retirar_fondos valida primero monto <= 0 (ValueError) y luego monto > saldo (SaldoInsuficiente)." },
      { level: 3, text: "Si el retiro es válido devuelve saldo - monto." }
    ],
    tests: [
      {
        label: "Caso típico: retiro válido y captura de SaldoInsuficiente con atributos",
        inputs: [],
        appendCode: `print(retirar_fondos(10000, 3500))\ntry:\n    retirar_fondos(4000, 6500)\nexcept SaldoInsuficiente as err:\n    print(type(err).__name__, err.faltante, isinstance(err, ErrorBanco), isinstance(err, ValueError))`,
        expectedOutput: "6500\nSaldoInsuficiente 2500 True True"
      },
      {
        label: "Caso borde: retiro exacto del saldo completo",
        inputs: [],
        appendCode: `print(retirar_fondos(5000, 5000))`,
        expectedOutput: "0"
      },
      {
        label: "Caso oculto: monto negativo lanza ValueError (no SaldoInsuficiente)",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    retirar_fondos(5000, -100)\nexcept ValueError as err:\n    print(type(err).__name__)`,
        expectedOutput: "ValueError"
      }
    ],
    astChecks: [
      { requireClasses: ["ErrorBanco", "SaldoInsuficiente"], message: "Define `ErrorBanco` y `SaldoInsuficiente`." },
      { requireSubclass: true, message: "`SaldoInsuficiente` debe heredar de `ErrorBanco` y `ValueError`." },
      { requireDefs: ["retirar_fondos"], message: "Define `retirar_fondos`." },
      { requireRaise: true, message: "Usa `raise` para lanzar las excepciones." },
      { forbidConstReturn: true, message: "Devuelve el nuevo saldo calculado." }
    ]
  },

  "ej-e14-2": {
    id: "ej-e14-2",
    level: 2,
    title: "Ejercicio 14-4: Validador de edad con raise ... from",
    description:
      "Crea <code>EdadInvalidaError(ValueError)</code> y la función <code>parsear_edad(texto)</code> que convierta <code>texto</code> con <code>int()</code> dentro de <code>try</code>: si falla con <code>ValueError as err</code>, encadena con <code>raise EdadInvalidaError(...) from err</code>. Si el entero es <code>&lt; 0</code> o <code>&gt; 120</code> lanza <code>EdadInvalidaError</code>; de lo contrario devuelve la edad.",
    filename: "ejercicio_e14_2.py",
    starterCode: `class EdadInvalidaError(ValueError):
    pass

def parsear_edad(texto):
    # Convierte con int(), encadena con raise EdadInvalidaError(...) from err y valida 0..120
    pass
`,
    solution: `class EdadInvalidaError(ValueError):
    pass

def parsear_edad(texto):
    try:
        edad = int(texto)
    except ValueError as err:
        raise EdadInvalidaError(f"Edad no numérica: {texto!r}") from err
    if edad < 0 or edad > 120:
        raise EdadInvalidaError(f"Edad fuera de rango: {edad}")
    return edad`,
    hints: [
      { level: 1, text: "Envuelve edad = int(texto) en try / except ValueError as err:." },
      { level: 2, text: "Dentro del except escribe raise EdadInvalidaError(...) from err para conservar __cause__." },
      { level: 3, text: "Valida if edad < 0 or edad > 120: raise EdadInvalidaError(...) y devuelve edad." }
    ],
    tests: [
      {
        label: "Caso típico: edad válida y encadenamiento __cause__ ante texto",
        inputs: [],
        appendCode: `print(parsear_edad("28"))\ntry:\n    parsear_edad("veinte")\nexcept EdadInvalidaError as err:\n    print(type(err).__name__, type(err.__cause__).__name__)`,
        expectedOutput: "28\nEdadInvalidaError ValueError"
      },
      {
        label: "Caso borde: extremos 0 y 120 permitidos, -1 y 121 rechazados",
        inputs: [],
        appendCode: `print(parsear_edad("0"), parsear_edad("120"))\nfor v in ["-1", "121"]:\n    try:\n        parsear_edad(v)\n    except EdadInvalidaError:\n        print("RANGO_ERR")`,
        expectedOutput: "0 120\nRANGO_ERR\nRANGO_ERR"
      },
      {
        label: "Caso oculto: cadena vacía encadena ValueError en __cause__",
        inputs: [],
        hidden: true,
        appendCode: `try:\n    parsear_edad("")\nexcept EdadInvalidaError as err:\n    print(isinstance(err.__cause__, ValueError))`,
        expectedOutput: "True"
      }
    ],
    astChecks: [
      { requireClasses: ["EdadInvalidaError"], message: "Define `EdadInvalidaError`." },
      { requireSubclass: true, message: "`EdadInvalidaError` debe heredar de `ValueError` o `Exception`." },
      { requireDefs: ["parsear_edad"], message: "Define `parsear_edad`." },
      { requireTryExcept: true, message: "Usa `try / except ValueError`." },
      { requireExceptTypes: ["ValueError"], message: "Captura `ValueError`." },
      { requireRaise: true, message: "Usa `raise EdadInvalidaError(...) from err`." }
    ]
  },

  "ej-e14-3": {
    id: "ej-e14-3",
    level: 2,
    title: "Ejercicio 14-5: Gestor de sesión con @contextmanager",
    description:
      "Usa <code>@contextlib.contextmanager</code> para crear <code>sesion_auditoria(registro, nombre)</code> que añada <code>f'INICIO:{nombre}'</code> a la lista <code>registro</code>, entregue <code>nombre.upper()</code> con <code>yield</code> y garantice añadir <code>f'FIN:{nombre}'</code> dentro de <code>try / finally</code> incluso si ocurre una excepción dentro del bloque <code>with</code>.",
    filename: "ejercicio_e14_3.py",
    starterCode: `from contextlib import contextmanager

@contextmanager
def sesion_auditoria(registro, nombre):
    # Añade INICIO, haz yield dentro de try y añade FIN en finally
    pass
`,
    solution: `from contextlib import contextmanager

@contextmanager
def sesion_auditoria(registro, nombre):
    registro.append(f"INICIO:{nombre}")
    try:
        yield nombre.upper()
    finally:
        registro.append(f"FIN:{nombre}")`,
    hints: [
      { level: 1, text: "Decora la función con @contextmanager e importa contextmanager de contextlib." },
      { level: 2, text: "Envuelve yield nombre.upper() dentro de try: ... finally: registro.append(f'FIN:{nombre}')." },
      { level: 3, text: "No captures la excepción dentro del gestor; deja que se propague tras ejecutar finally." }
    ],
    tests: [
      {
        label: "Caso típico: registra INICIO, valor entregado y FIN",
        inputs: [],
        appendCode: `log = []\nwith sesion_auditoria(log, "cierre") as tag:\n    log.append(f"TAG:{tag}")\nprint(log)`,
        expectedOutput: "['INICIO:cierre', 'TAG:CIERRE', 'FIN:cierre']"
      },
      {
        label: "Caso borde: ejecuta FIN incluso cuando ocurre un error dentro del with",
        inputs: [],
        appendCode: `log = []\ntry:\n    with sesion_auditoria(log, "pago"):\n        raise RuntimeError("fallo")\nexcept RuntimeError:\n    pass\nprint(log)`,
        expectedOutput: "['INICIO:pago', 'FIN:pago']"
      },
      {
        label: "Caso oculto: sesiones anidadas mantienen orden LIFO",
        inputs: [],
        hidden: true,
        appendCode: `log = []\nwith sesion_auditoria(log, "a"):\n    with sesion_auditoria(log, "b"):\n        pass\nprint(log)`,
        expectedOutput: "['INICIO:a', 'INICIO:b', 'FIN:b', 'FIN:a']"
      }
    ],
    astChecks: [
      { requireImports: ["contextlib"], message: "Importa `contextmanager` desde `contextlib`." },
      { requireDecorators: ["contextmanager"], message: "Usa `@contextmanager`." },
      { requireYield: true, message: "Usa `yield` para entregar el recurso." },
      { requireFinally: true, message: "Protege la limpieza con `finally` alrededor del `yield`." }
    ]
  },

  "ej-e14-4": {
    id: "ej-e14-4",
    level: 2,
    title: "Ejercicio 14-6: Transacción con rollback (__enter__ y __exit__)",
    description:
      "Crea la clase gestora de contexto <code>TransaccionSegura(cuenta)</code> (donde <code>cuenta</code> es un diccionario con clave <code>'saldo'</code>). Al entrar guarda un respaldo de <code>cuenta['saldo']</code> y devuelve <code>cuenta</code>; si al salir ocurrió una excepción (<code>tipo is not None</code>), restaura el saldo original y devuelve <code>False</code> para no suprimir el error.",
    filename: "ejercicio_e14_4.py",
    starterCode: `class TransaccionSegura:
    # Implementa __init__, __enter__ y __exit__ con rollback ante error
    pass
`,
    solution: `class TransaccionSegura:
    def __init__(self, cuenta):
        self.cuenta = cuenta

    def __enter__(self):
        self._respaldo = self.cuenta["saldo"]
        return self.cuenta

    def __exit__(self, tipo, valor, tb):
        if tipo is not None:
            self.cuenta["saldo"] = self._respaldo
        return False`,
    hints: [
      { level: 1, text: "En __enter__ guarda self._respaldo = self.cuenta['saldo'] y devuelve self.cuenta." },
      { level: 2, text: "En __exit__(self, tipo, valor, tb) verifica if tipo is not None: y restaura el saldo." },
      { level: 3, text: "Devuelve False en __exit__ para que la excepción siga propagándose." }
    ],
    tests: [
      {
        label: "Caso típico: sin error conserva el nuevo saldo",
        inputs: [],
        appendCode: `c = {"saldo": 10000}\nwith TransaccionSegura(c) as cuenta:\n    cuenta["saldo"] -= 3000\nprint(c["saldo"])`,
        expectedOutput: "7000"
      },
      {
        label: "Caso borde: ante excepción revierte el saldo y propaga el error",
        inputs: [],
        appendCode: `c = {"saldo": 10000}\ntry:\n    with TransaccionSegura(c) as cuenta:\n        cuenta["saldo"] -= 8000\n        raise ValueError("corte")\nexcept ValueError:\n    print("PROPAGADO", c["saldo"])`,
        expectedOutput: "PROPAGADO 10000"
      },
      {
        label: "Caso oculto: rollback funciona también con aumento de saldo",
        inputs: [],
        hidden: true,
        appendCode: `c = {"saldo": 500}\ntry:\n    with TransaccionSegura(c) as cuenta:\n        cuenta["saldo"] += 9999\n        raise RuntimeError("boom")\nexcept RuntimeError:\n    print(c["saldo"])`,
        expectedOutput: "500"
      }
    ],
    astChecks: [
      { requireClasses: ["TransaccionSegura"], message: "Define la clase `TransaccionSegura`." },
      { requireDefs: ["__init__", "__enter__", "__exit__"], message: "Implementa `__init__`, `__enter__` y `__exit__`." },
      { forbidConstReturn: true, message: "Devuelve `self.cuenta` en `__enter__`." }
    ]
  },

  "ej-e14-5": {
    id: "ej-e14-5",
    level: 2,
    title: "Ejercicio 14-7: Bitácora determinista con logging",
    description:
      "Importa <code>logging</code> y <code>io</code> y define <code>auditar_montos(montos)</code> que configure un logger nombrado <code>'cooperativa'</code> con nivel <code>INFO</code> escribiendo en un <code>io.StringIO</code> mediante <code>StreamHandler</code> y formato <code>'%(levelname)s:%(message)s'</code> (sin <code>asctime</code>). Emite <code>INFO</code> con <code>f'OK:{m}'</code> para cada monto <code>&gt; 0</code> y <code>WARNING</code> con <code>f'INVALIDO:{m}'</code> para cada monto <code>&lt;= 0</code>, devolviendo las líneas emitidas como lista.",
    filename: "ejercicio_e14_5.py",
    starterCode: `import io
import logging

def auditar_montos(montos):
    # Configura logger "cooperativa" con StreamHandler(buffer), emite INFO/WARNING y devuelve líneas
    pass
`,
    solution: `import io
import logging

def auditar_montos(montos):
    buf = io.StringIO()
    logger = logging.getLogger("cooperativa")
    logger.handlers.clear()
    logger.propagate = False
    logger.setLevel(logging.INFO)
    handler = logging.StreamHandler(buf)
    handler.setFormatter(logging.Formatter("%(levelname)s:%(message)s"))
    logger.addHandler(handler)
    for m in montos:
        if m > 0:
            logger.info("OK:%s", m)
        else:
            logger.warning("INVALIDO:%s", m)
    texto = buf.getvalue().strip()
    return texto.splitlines() if texto else []`,
    hints: [
      { level: 1, text: "Limpia handlers previos con logger.handlers.clear() y desactiva logger.propagate = False para evitar duplicados." },
      { level: 2, text: "Usa logging.StreamHandler(buf) con logging.Formatter('%(levelname)s:%(message)s') y nivel logging.INFO." },
      { level: 3, text: "Llama a logger.info('OK:%s', m) y logger.warning('INVALIDO:%s', m) y devuelve buf.getvalue().strip().splitlines()." }
    ],
    tests: [
      {
        label: "Caso típico: emite INFO y WARNING con nivel y mensaje exactos",
        inputs: [],
        appendCode: `print(auditar_montos([1500, -200, 0, 800]))`,
        expectedOutput: "['INFO:OK:1500', 'WARNING:INVALIDO:-200', 'WARNING:INVALIDO:0', 'INFO:OK:800']"
      },
      {
        label: "Caso borde: lista vacía devuelve []",
        inputs: [],
        appendCode: `print(auditar_montos([]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: dos llamadas consecutivas no duplican handlers",
        inputs: [],
        hidden: true,
        appendCode: `_ = auditar_montos([10])\nprint(auditar_montos([20]))`,
        expectedOutput: "['INFO:OK:20']"
      }
    ],
    astChecks: [
      { requireImports: ["logging"], message: "Importa el módulo `logging` (no uses `print()` para simular logs)." },
      { requireDefs: ["auditar_montos"], message: "Define `auditar_montos`." },
      { requireParamsUsed: true, message: "Usa el parámetro `montos`." },
      { forbidConstReturn: true, message: "Devuelve los registros capturados del handler." },
      { requireLoops: ["for"], message: "Recorre `montos` con `for`." }
    ]
  },

  "ej-m14-4-2": {
    id: "ej-m14-4-2",
    level: 2,
    title: "Ejercicio 14-8: Registrar transferencias sobre un logger inyectado",
    description:
      "Define <code>registrar_transferencia(logger, origen, destino, monto)</code> que emita <code>logger.info('TX %s-&gt;%s:%d', origen, destino, monto)</code> y devuelva <code>True</code> si <code>monto &gt; 0</code>; si <code>monto &lt;= 0</code>, emite <code>logger.warning('RECHAZO %s:%d', origen, monto)</code> y devuelve <code>False</code>.",
    filename: "ejercicio_m14_4_2.py",
    starterCode: `def registrar_transferencia(logger, origen, destino, monto):
    # Usa logger.info / logger.warning con formateo perezoso (%s / %d)
    pass
`,
    solution: `def registrar_transferencia(logger, origen, destino, monto):
    if monto > 0:
        logger.info("TX %s->%s:%d", origen, destino, monto)
        return True
    logger.warning("RECHAZO %s:%d", origen, monto)
    return False`,
    hints: [
      { level: 1, text: "Comprueba if monto > 0: para decidir entre logger.info(...) y logger.warning(...)." },
      { level: 2, text: "Usa los especificadores %s y %d pasando los argumentos separados al logger." },
      { level: 3, text: "Devuelve True si el monto es válido y False en caso contrario." }
    ],
    tests: [
      {
        label: "Caso típico: registra transferencia aprobada en INFO",
        inputs: [],
        appendCode: `import io, logging\nbuf = io.StringIO()\nlg = logging.getLogger("t_tx")\nlg.handlers.clear(); lg.propagate = False; lg.setLevel(logging.INFO)\nh = logging.StreamHandler(buf); h.setFormatter(logging.Formatter("%(levelname)s|%(message)s")); lg.addHandler(h)\nprint(registrar_transferencia(lg, "Ana", "Luis", 4500))\nprint(buf.getvalue().strip())`,
        expectedOutput: "True\nINFO|TX Ana->Luis:4500"
      },
      {
        label: "Caso borde: monto 0 emite WARNING y devuelve False",
        inputs: [],
        appendCode: `import io, logging\nbuf = io.StringIO()\nlg = logging.getLogger("t_tx2")\nlg.handlers.clear(); lg.propagate = False; lg.setLevel(logging.INFO)\nh = logging.StreamHandler(buf); h.setFormatter(logging.Formatter("%(levelname)s|%(message)s")); lg.addHandler(h)\nprint(registrar_transferencia(lg, "Ana", "Luis", 0))\nprint(buf.getvalue().strip())`,
        expectedOutput: "False\nWARNING|RECHAZO Ana:0"
      },
      {
        label: "Caso oculto: con umbral WARNING solo se registra el rechazo",
        inputs: [],
        hidden: true,
        appendCode: `import io, logging\nbuf = io.StringIO()\nlg = logging.getLogger("t_tx3")\nlg.handlers.clear(); lg.propagate = False; lg.setLevel(logging.WARNING)\nh = logging.StreamHandler(buf); h.setFormatter(logging.Formatter("%(levelname)s|%(message)s")); lg.addHandler(h)\nregistrar_transferencia(lg, "Ana", "Luis", 1000)\nregistrar_transferencia(lg, "Ana", "Luis", -50)\nprint(buf.getvalue().strip())`,
        expectedOutput: "WARNING|RECHAZO Ana:-50"
      }
    ],
    astChecks: [
      { requireDefs: ["registrar_transferencia"], message: "Define `registrar_transferencia`." },
      { requireDefParams: { registrar_transferencia: 4 }, message: "Debe recibir 4 parámetros." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { requireIf: true, message: "Valida `monto > 0` con `if`." }
    ]
  },

  "ej-e14-6": {
    id: "ej-e14-6",
    level: 2,
    title: "Ejercicio 14-9: Ventas de feria en CSV con DictWriter y DictReader",
    description:
      "Importa <code>csv</code> y define <code>guardar_ventas_csv(ruta, ventas)</code> (escribiendo encabezados <code>['producto', 'monto']</code> con <code>DictWriter</code> y <code>newline=''</code>) y <code>total_ventas_csv(ruta)</code> que sume <code>int(fila['monto'])</code> con <code>DictReader</code> devolviendo <code>0</code> si el archivo no existe (<code>FileNotFoundError</code>).",
    filename: "ejercicio_e14_6.py",
    useVfs: true,
    starterCode: `import csv

def guardar_ventas_csv(ruta, ventas):
    pass

def total_ventas_csv(ruta):
    pass
`,
    solution: `import csv

def guardar_ventas_csv(ruta, ventas):
    with open(ruta, "w", encoding="utf-8", newline="") as f:
        escritor = csv.DictWriter(f, fieldnames=["producto", "monto"])
        escritor.writeheader()
        escritor.writerows(ventas)

def total_ventas_csv(ruta):
    try:
        with open(ruta, encoding="utf-8", newline="") as f:
            return sum(int(fila["monto"]) for fila in csv.DictReader(f))
    except FileNotFoundError:
        return 0`,
    hints: [
      { level: 1, text: "Usa with open(ruta, 'w', encoding='utf-8', newline='') as f: con csv.DictWriter(f, fieldnames=['producto', 'monto'])." },
      { level: 2, text: "No olvides llamar a escritor.writeheader() antes de escritor.writerows(ventas)." },
      { level: 3, text: "En total_ventas_csv captura FileNotFoundError devolviendo 0 y convierte cada fila['monto'] con int()." }
    ],
    tests: [
      {
        label: "Caso típico: maneja producto con coma interna y suma montos",
        inputs: [],
        appendCode: `guardar_ventas_csv("feria.csv", [{"producto": "Miel, ulmo", "monto": 6500}, {"producto": "Queso", "monto": 4500}])\nprint(total_ventas_csv("feria.csv"))`,
        expectedOutput: "11000"
      },
      {
        label: "Caso borde: archivo inexistente devuelve 0",
        inputs: [],
        appendCode: `print(total_ventas_csv("no_existe.csv"))`,
        expectedOutput: "0"
      },
      {
        label: "Caso oculto: CSV vacío (solo encabezado) devuelve 0",
        inputs: [],
        hidden: true,
        appendCode: `guardar_ventas_csv("vacio.csv", [])\nprint(total_ventas_csv("vacio.csv"))`,
        expectedOutput: "0"
      }
    ],
    astChecks: [
      { requireImports: ["csv"], message: "Importa el módulo `csv`." },
      { requireDefs: ["guardar_ventas_csv", "total_ventas_csv"], message: "Define `guardar_ventas_csv` y `total_ventas_csv`." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except FileNotFoundError`." },
      { requireExceptTypes: ["FileNotFoundError"], message: "Captura `FileNotFoundError`." }
    ]
  },

  "ej-m14-5-2": {
    id: "ej-m14-5-2",
    level: 1,
    title: "Ejercicio 14-10: Inventario de archivos con pathlib.Path",
    description:
      "Importa <code>Path</code> desde <code>pathlib</code> y define <code>listar_stems(carpeta, extension)</code> que devuelva la lista ordenada alfabéticamente de los nombres sin extensión (<code>.stem</code>) de todos los archivos dentro de <code>carpeta</code> que coincidan con <code>f'*{extension}'</code> (o <code>[]</code> si la carpeta no existe).",
    filename: "ejercicio_m14_5_2.py",
    useVfs: true,
    starterCode: `from pathlib import Path

def listar_stems(carpeta, extension):
    # Usa Path(carpeta), exists(), glob(f"*{extension}") y .stem
    pass
`,
    solution: `from pathlib import Path

def listar_stems(carpeta, extension):
    base = Path(carpeta)
    if not base.exists():
        return []
    return sorted(p.stem for p in base.glob(f"*{extension}") if p.is_file())`,
    hints: [
      { level: 1, text: "Convierte carpeta a base = Path(carpeta) y devuelve [] si not base.exists()." },
      { level: 2, text: "Usa base.glob(f'*{extension}') filtrando con p.is_file()." },
      { level: 3, text: "Devuelve sorted(p.stem for p in ...)." }
    ],
    tests: [
      {
        label: "Caso típico: lista archivos .csv creados en subcarpeta VFS",
        inputs: [],
        appendCode: `from pathlib import Path\nd = Path("lote_talca"); d.mkdir(exist_ok=True)\n(d / "feb.csv").write_text("a"); (d / "ene.csv").write_text("b"); (d / "nota.txt").write_text("c")\nprint(listar_stems("lote_talca", ".csv"))`,
        expectedOutput: "['ene', 'feb']"
      },
      {
        label: "Caso borde: carpeta inexistente devuelve []",
        inputs: [],
        appendCode: `print(listar_stems("no_existe_dir", ".csv"))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: lee archivo .txt en text_files del VFS",
        inputs: [],
        hidden: true,
        appendCode: `print(listar_stems("text_files", ".txt"))`,
        expectedOutput: "['saludo']"
      }
    ],
    astChecks: [
      { requireImports: ["pathlib"], message: "Importa `Path` desde `pathlib`." },
      { requireDefs: ["listar_stems"], message: "Define `listar_stems`." },
      { requireParamsUsed: true, message: "Usa `carpeta` y `extension`." },
      { forbidConstReturn: true, message: "Devuelve la lista calculada." }
    ]
  },

  "ej-e14-7": {
    id: "ej-e14-7",
    level: 1,
    title: "Ejercicio 14-11: Calculadora de días y vencimiento con datetime",
    description:
      "Importa <code>date</code> y <code>timedelta</code> desde <code>datetime</code> y define <code>dias_y_vencimiento(inicio_iso, fin_iso, plazo_dias)</code>. Calcula los días exactos entre <code>inicio_iso</code> y <code>fin_iso</code> y la fecha ISO resultante de sumar <code>plazo_dias</code> a <code>fin_iso</code>, devolviendo <code>(dias, vencimiento_iso)</code>.",
    filename: "ejercicio_e14_7.py",
    starterCode: `from datetime import date, timedelta

def dias_y_vencimiento(inicio_iso, fin_iso, plazo_dias):
    # Usa date.fromisoformat y timedelta(days=plazo_dias)
    pass
`,
    solution: `from datetime import date, timedelta

def dias_y_vencimiento(inicio_iso, fin_iso, plazo_dias):
    inicio = date.fromisoformat(inicio_iso)
    fin = date.fromisoformat(fin_iso)
    dias = (fin - inicio).days
    vencimiento = (fin + timedelta(days=plazo_dias)).isoformat()
    return dias, vencimiento`,
    hints: [
      { level: 1, text: "Parsea ambas cadenas con date.fromisoformat(...)." },
      { level: 2, text: "Calcula dias = (fin - inicio).days y vencimiento = (fin + timedelta(days=plazo_dias)).isoformat()." },
      { level: 3, text: "Devuelve la tupla (dias, vencimiento)." }
    ],
    tests: [
      {
        label: "Caso típico: 33 días y vencimiento a 10 días",
        inputs: [],
        appendCode: `print(dias_y_vencimiento("2026-10-15", "2026-11-17", 10))`,
        expectedOutput: "(33, '2026-11-27')"
      },
      {
        label: "Caso borde: salto de año en diciembre",
        inputs: [],
        appendCode: `print(dias_y_vencimiento("2026-12-30", "2026-12-31", 5))`,
        expectedOutput: "(1, '2027-01-05')"
      },
      {
        label: "Caso oculto: año bisiesto (febrero 2024)",
        inputs: [],
        hidden: true,
        appendCode: `print(dias_y_vencimiento("2024-02-28", "2024-03-01", 0))`,
        expectedOutput: "(2, '2024-03-01')"
      }
    ],
    astChecks: [
      { requireImports: ["datetime"], message: "Importa `date` y `timedelta` desde `datetime` (no hardcodees fechas)." },
      { requireDefs: ["dias_y_vencimiento"], message: "Define `dias_y_vencimiento`." },
      { requireDefParams: { dias_y_vencimiento: 3 }, message: "Debe recibir 3 parámetros." },
      { requireParamsUsed: true, message: "Usa los 3 parámetros." },
      { forbidConstReturn: true, message: "Devuelve los valores calculados." }
    ]
  },

  "ej-m14-6-2": {
    id: "ej-m14-6-2",
    level: 2,
    title: "Ejercicio 14-12: Serializador JSON propio para datetime",
    description:
      "Define <code>serializar_evento(obj)</code> que devuelva <code>obj.isoformat()</code> si <code>obj</code> es instancia de <code>(datetime, date)</code> y lance <code>TypeError</code> para cualquier otro tipo, y <code>exportar_evento_json(evento)</code> usando <code>json.dumps(evento, default=serializar_evento, ensure_ascii=False)</code>.",
    filename: "ejercicio_m14_6_2.py",
    starterCode: `import json
from datetime import date, datetime

def serializar_evento(obj):
    pass

def exportar_evento_json(evento):
    pass
`,
    solution: `import json
from datetime import date, datetime

def serializar_evento(obj):
    if isinstance(obj, (datetime, date)):
        return obj.isoformat()
    raise TypeError(f"Tipo no serializable: {type(obj).__name__}")

def exportar_evento_json(evento):
    return json.dumps(evento, default=serializar_evento, ensure_ascii=False)`,
    hints: [
      { level: 1, text: "En serializar_evento comprueba isinstance(obj, (datetime, date)) y devuelve obj.isoformat()." },
      { level: 2, text: "Para cualquier otro tipo lanza raise TypeError(...) (no uses default=str)." },
      { level: 3, text: "En exportar_evento_json devuelve json.dumps(evento, default=serializar_evento, ensure_ascii=False)." }
    ],
    tests: [
      {
        label: "Caso típico: serializa datetime a ISO 8601",
        inputs: [],
        appendCode: `import json\nfrom datetime import datetime\ns = exportar_evento_json({"tipo": "pago", "fecha": datetime(2026, 11, 30, 14, 0)})\nd = json.loads(s)\nprint(d["tipo"], d["fecha"])`,
        expectedOutput: "pago 2026-11-30T14:00:00"
      },
      {
        label: "Caso borde: rechaza objetos no autorizados con TypeError",
        inputs: [],
        appendCode: `try:\n    exportar_evento_json({"x": {1, 2}})\n    print("SIN_ERROR")\nexcept TypeError:\n    print("TYPE_ERROR")`,
        expectedOutput: "TYPE_ERROR"
      },
      {
        label: "Caso oculto: serializa también objetos date simples",
        inputs: [],
        hidden: true,
        appendCode: `import json\nfrom datetime import date\nd = json.loads(exportar_evento_json({"dia": date(2026, 9, 18)}))\nprint(d["dia"])`,
        expectedOutput: "2026-09-18"
      }
    ],
    astChecks: [
      { requireImports: ["json", "datetime"], message: "Importa `json` y `datetime`." },
      { requireDefs: ["serializar_evento", "exportar_evento_json"], message: "Define `serializar_evento` y `exportar_evento_json`." },
      { requireRaise: true, message: "Lanza `TypeError` ante tipos no permitidos." },
      { forbidConstReturn: true, message: "Usa `json.dumps()` en lugar de construir JSON a mano." }
    ]
  },

  "ej-m14-mb-1": {
    id: "ej-m14-mb-1",
    level: 1,
    title: "Mini Banco v2 · Etapa 1: Excepciones propias sobre CuentaBancaria de M13",
    description:
      "Crea <code>ErrorBanco(Exception)</code>, <code>MontoInvalidoError(ErrorBanco, ValueError)</code> y <code>SaldoInsuficienteError(ErrorBanco, ValueError)</code> y evoluciona <code>CuentaBancaria(titular, saldo=0, moneda='CLP')</code> de M13 para lanzar estas excepciones en <code>depositar</code> y <code>retirar</code> manteniendo <code>@property saldo</code>.",
    filename: "minibanco_v2_etapa1.py",
    starterCode: `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        if saldo < 0:
            raise MontoInvalidoError("Saldo inicial negativo")
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        # Valida monto > 0 con MontoInvalidoError
        pass

    def retirar(self, monto):
        # Valida monto > 0 (MontoInvalidoError) y fondos (SaldoInsuficienteError)
        pass
`,
    solution: `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        if saldo < 0:
            raise MontoInvalidoError("Saldo inicial negativo")
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise MontoInvalidoError("El monto debe ser positivo")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0:
            raise MontoInvalidoError("El monto debe ser positivo")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Fondos insuficientes")
        self._saldo -= monto`,
    hints: [
      { level: 1, text: "En depositar lanza MontoInvalidoError si monto <= 0." },
      { level: 2, text: "En retirar valida primero monto <= 0 (MontoInvalidoError) y luego monto > self._saldo (SaldoInsuficienteError)." },
      { level: 3, text: "Conserva @property saldo sin setter para mantener la interfaz de M13." }
    ],
    tests: [
      {
        label: "Caso típico: operaciones válidas y errores específicos de dominio",
        inputs: [],
        appendCode: `c = CuentaBancaria("Camila", 5000)\nc.depositar(2000)\nc.retirar(3000)\nprint(c.saldo, c.moneda)\ntry:\n    c.retirar(9000)\nexcept SaldoInsuficienteError as e:\n    print(type(e).__name__, isinstance(e, ValueError))`,
        expectedOutput: "4000 CLP\nSaldoInsuficienteError True"
      },
      {
        label: "Caso borde: monto 0 en depositar y retirar lanza MontoInvalidoError",
        inputs: [],
        appendCode: `c = CuentaBancaria("Ana", 1000)\nfor op in [lambda: c.depositar(0), lambda: c.retirar(-5)]:\n    try:\n        op()\n    except MontoInvalidoError:\n        print("MONTO_ERR")`,
        expectedOutput: "MONTO_ERR\nMONTO_ERR"
      },
      {
        label: "Caso oculto: saldo sigue siendo solo lectura (compatibilidad M13)",
        inputs: [],
        hidden: true,
        appendCode: `c = CuentaBancaria("Luis", 500)\ntry:\n    c.saldo = 999\nexcept AttributeError:\n    print("READONLY")`,
        expectedOutput: "READONLY"
      }
    ],
    astChecks: [
      { requireClasses: ["ErrorBanco", "MontoInvalidoError", "SaldoInsuficienteError", "CuentaBancaria"], message: "Define la jerarquía de excepciones y `CuentaBancaria`." },
      { requireSubclass: true, message: "Hereda las excepciones correctamente." },
      { requireDecorators: ["property"], message: "Conserva `@property saldo` de M13." },
      { requireRaise: true, message: "Lanza las excepciones de dominio." }
    ]
  },

  "ej-m14-mb-2": {
    id: "ej-m14-mb-2",
    level: 2,
    title: "Mini Banco v2 · Etapa 2: Logging y transferencia atómica",
    description:
      "Implementa <code>@contextmanager def transaccion_atomica(cuenta)</code> (restaura <code>cuenta._saldo</code> si falla el bloque <code>with</code>) y amplía <code>MiniBanco.transferir(origen, destino, monto)</code> usando <code>logging.getLogger('minibanco')</code> para emitir <code>INFO</code> en transferencias válidas y <code>WARNING</code> antes de relanzar <code>ErrorBanco</code>.",
    filename: "minibanco_v2_etapa2.py",
    starterCode: `from contextlib import contextmanager
import logging

class ErrorBanco(Exception):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ErrorBanco("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

@contextmanager
def transaccion_atomica(cuenta):
    pass

class MiniBanco:
    def __init__(self):
        self._cuentas = {}
        self.logger = logging.getLogger("minibanco")

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def transferir(self, origen, destino, monto):
        pass
`,
    solution: `from contextlib import contextmanager
import logging

class ErrorBanco(Exception):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ErrorBanco("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0 or monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

@contextmanager
def transaccion_atomica(cuenta):
    respaldo = cuenta._saldo
    try:
        yield cuenta
    except Exception:
        cuenta._saldo = respaldo
        raise

class MiniBanco:
    def __init__(self):
        self._cuentas = {}
        self.logger = logging.getLogger("minibanco")

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def transferir(self, origen, destino, monto):
        c_o = self._cuentas[origen]
        c_d = self._cuentas[destino]
        try:
            with transaccion_atomica(c_o):
                c_o.retirar(monto)
                c_d.depositar(monto)
        except ErrorBanco:
            self.logger.warning("RECHAZO %s->%s:%d", origen, destino, monto)
            raise
        else:
            self.logger.info("OK %s->%s:%d", origen, destino, monto)`,
    hints: [
      { level: 1, text: "En transaccion_atomica guarda respaldo = cuenta._saldo, haz yield cuenta y en except Exception restaura cuenta._saldo y relanza con raise." },
      { level: 2, text: "En transferir captura ErrorBanco para emitir self.logger.warning(...) y relanza con raise." },
      { level: 3, text: "En else: emite self.logger.info('OK %s->%s:%d', origen, destino, monto)." }
    ],
    tests: [
      {
        label: "Caso típico: transferencia válida emite INFO y actualiza saldos",
        inputs: [],
        appendCode: `import io, logging\nbuf = io.StringIO()\nlg = logging.getLogger("minibanco")\nlg.handlers.clear(); lg.propagate = False; lg.setLevel(logging.INFO)\nh = logging.StreamHandler(buf); h.setFormatter(logging.Formatter("%(levelname)s:%(message)s")); lg.addHandler(h)\nb = MiniBanco()\nb.abrir_cuenta(CuentaBancaria("Ana", 10000)); b.abrir_cuenta(CuentaBancaria("Luis", 2000))\nb.transferir("Ana", "Luis", 3000)\nprint(b._cuentas["Ana"].saldo, b._cuentas["Luis"].saldo, buf.getvalue().strip())`,
        expectedOutput: "7000 5000 INFO:OK Ana->Luis:3000"
      },
      {
        label: "Caso borde: transferencia rechazada emite WARNING y relanza SaldoInsuficienteError",
        inputs: [],
        appendCode: `import io, logging\nbuf = io.StringIO()\nlg = logging.getLogger("minibanco")\nlg.handlers.clear(); lg.propagate = False; lg.setLevel(logging.INFO)\nh = logging.StreamHandler(buf); h.setFormatter(logging.Formatter("%(levelname)s:%(message)s")); lg.addHandler(h)\nb = MiniBanco()\nb.abrir_cuenta(CuentaBancaria("Ana", 1000)); b.abrir_cuenta(CuentaBancaria("Luis", 2000))\ntry:\n    b.transferir("Ana", "Luis", 5000)\nexcept SaldoInsuficienteError:\n    print("ERR", b._cuentas["Ana"].saldo, buf.getvalue().strip())`,
        expectedOutput: "ERR 1000 WARNING:RECHAZO Ana->Luis:5000"
      },
      {
        label: "Caso oculto: transaccion_atomica restaura saldo ante error interno",
        inputs: [],
        hidden: true,
        appendCode: `c = CuentaBancaria("Sol", 4000)\ntry:\n    with transaccion_atomica(c):\n        c.retirar(1500)\n        raise RuntimeError("fallo")\nexcept RuntimeError:\n    print(c.saldo)`,
        expectedOutput: "4000"
      }
    ],
    astChecks: [
      { requireImports: ["contextlib", "logging"], message: "Importa `contextlib` y `logging`." },
      { requireDecorators: ["contextmanager"], message: "Usa `@contextmanager` en `transaccion_atomica`." },
      { requireYield: true, message: "Usa `yield` en `transaccion_atomica`." },
      { requireWith: true, message: "Usa `with transaccion_atomica(...)` en `transferir`." },
      { requireTryExcept: true, message: "Usa `try / except`." },
      { requireRaise: true, message: "Relanza la excepción tras registrar el `WARNING`." }
    ]
  },

  "ej-m14-mb-3": {
    id: "ej-m14-mb-3",
    level: 3,
    title: "Mini Banco v2 · Etapa 3: Persistencia JSON con default= propio y archivo corrupto",
    description:
      "Implementa <code>PersistenciaBancoError(ErrorBanco)</code>, <code>serializar_banco(obj)</code> (convirtiendo <code>datetime</code> a ISO 8601 y lanzando <code>TypeError</code> ante otros tipos), <code>MiniBanco.guardar_json(ruta, fecha)</code> y <code>@classmethod MiniBanco.cargar_json(cls, ruta)</code>. Si el archivo falta, está corrupto (<code>json.JSONDecodeError</code>) o falta la clave <code>'cuentas'</code> (<code>KeyError</code>), lanza <code>PersistenciaBancoError(...) from err</code>.",
    filename: "minibanco_v2_etapa3.py",
    useVfs: true,
    starterCode: `import json
from datetime import datetime

class ErrorBanco(Exception):
    pass

class PersistenciaBancoError(ErrorBanco):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    @classmethod
    def desde_diccionario(cls, datos):
        return cls(datos["titular"], datos.get("saldo", 0), datos.get("moneda", "CLP"))

def serializar_banco(obj):
    pass

class MiniBanco:
    def __init__(self):
        self._cuentas = {}

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def guardar_json(self, ruta, fecha):
        pass

    @classmethod
    def cargar_json(cls, ruta):
        pass
`,
    solution: `import json
from datetime import datetime

class ErrorBanco(Exception):
    pass

class PersistenciaBancoError(ErrorBanco):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    @classmethod
    def desde_diccionario(cls, datos):
        return cls(datos["titular"], datos.get("saldo", 0), datos.get("moneda", "CLP"))

def serializar_banco(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    raise TypeError(f"Tipo no serializable: {type(obj).__name__}")

class MiniBanco:
    def __init__(self):
        self._cuentas = {}

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def guardar_json(self, ruta, fecha):
        payload = {
            "actualizado": fecha,
            "cuentas": [
                {"titular": c.titular, "saldo": c.saldo, "moneda": c.moneda}
                for c in self._cuentas.values()
            ],
        }
        with open(ruta, "w", encoding="utf-8") as f:
            json.dump(payload, f, default=serializar_banco, ensure_ascii=False, indent=2)

    @classmethod
    def cargar_json(cls, ruta):
        try:
            with open(ruta, encoding="utf-8") as f:
                data = json.load(f)
            cuentas_raw = data["cuentas"]
        except (FileNotFoundError, json.JSONDecodeError, KeyError, TypeError) as err:
            raise PersistenciaBancoError(f"No se pudo cargar {ruta}") from err
        banco = cls()
        for item in cuentas_raw:
            banco.abrir_cuenta(CuentaBancaria.desde_diccionario(item))
        return banco`,
    hints: [
      { level: 1, text: "En serializar_banco convierte datetime con obj.isoformat() y lanza TypeError para el resto." },
      { level: 2, text: "En guardar_json usa json.dump(payload, f, default=serializar_banco, ensure_ascii=False, indent=2)." },
      { level: 3, text: "En cargar_json captura (FileNotFoundError, json.JSONDecodeError, KeyError, TypeError) as err y lanza raise PersistenciaBancoError(...) from err." }
    ],
    tests: [
      {
        label: "Caso típico: guarda y recarga el banco con fecha ISO 8601",
        inputs: [],
        appendCode: `import json\nfrom datetime import datetime\nb = MiniBanco()\nb.abrir_cuenta(CuentaBancaria("Camila", 18000))\nb.abrir_cuenta(CuentaBancaria("Mateo", 7500))\nb.guardar_json("mb2.json", datetime(2026, 11, 30, 15, 0))\nraw = json.load(open("mb2.json", encoding="utf-8"))\nb2 = MiniBanco.cargar_json("mb2.json")\nprint(raw["actualizado"], b2._cuentas["Camila"].saldo, b2._cuentas["Mateo"].saldo)`,
        expectedOutput: "2026-11-30T15:00:00 18000 7500"
      },
      {
        label: "Caso borde: archivo JSON corrupto lanza PersistenciaBancoError encadenado",
        inputs: [],
        appendCode: `with open("mb2_roto.json", "w", encoding="utf-8") as f:\n    f.write("{roto")\ntry:\n    MiniBanco.cargar_json("mb2_roto.json")\nexcept PersistenciaBancoError as err:\n    print(type(err).__name__, type(err.__cause__).__name__)`,
        expectedOutput: "PersistenciaBancoError JSONDecodeError"
      },
      {
        label: "Caso oculto: JSON válido sin clave 'cuentas' encadena KeyError",
        inputs: [],
        hidden: true,
        appendCode: `with open("mb2_sin_clave.json", "w", encoding="utf-8") as f:\n    f.write('{"actualizado": "2026-11-30"}')\ntry:\n    MiniBanco.cargar_json("mb2_sin_clave.json")\nexcept PersistenciaBancoError as err:\n    print(type(err).__name__, type(err.__cause__).__name__)`,
        expectedOutput: "PersistenciaBancoError KeyError"
      }
    ],
    astChecks: [
      { requireImports: ["json", "datetime"], message: "Importa `json` y `datetime`." },
      { requireClasses: ["PersistenciaBancoError", "MiniBanco"], message: "Define `PersistenciaBancoError` y `MiniBanco`." },
      { requireDecorators: ["classmethod"], message: "Define `cargar_json` como `@classmethod`." },
      { requireWith: true, message: "Usa `with open(...)`." },
      { requireTryExcept: true, message: "Usa `try / except` al cargar JSON." },
      { requireRaise: true, message: "Lanza `PersistenciaBancoError(...) from err`." }
    ]
  },

  "ej-e15-1": {
    id: "ej-e15-1",
    level: 1,
    title: "Ejercicio 15-1: Validador de secuencia de entorno virtual",
    description:
      "Define <code>validar_flujo_venv(pasos)</code> que verifique si una lista de pasos contiene <code>'crear'</code>, <code>'activar'</code>, <code>'instalar'</code> y <code>'congelar'</code> exactamente en ese orden relativo (devuelve <code>True</code> si cumple y <code>False</code> si falta alguno o está desordenado).",
    filename: "ejercicio_e15_1.py",
    starterCode: `def validar_flujo_venv(pasos):
    # Verifica que crear < activar < instalar < congelar estén presentes y en orden
    pass
`,
    solution: `def validar_flujo_venv(pasos):
    requeridos = ["crear", "activar", "instalar", "congelar"]
    if not all(p in pasos for p in requeridos):
        return False
    indices = [pasos.index(p) for p in requeridos]
    return indices == sorted(indices)`,
    hints: [
      { level: 1, text: "Comprueba primero que los 4 pasos requeridos existan dentro de la lista pasos." },
      { level: 2, text: "Obtén el índice de cada paso con pasos.index(p) y verifica que los índices estén en orden estrictamente creciente." },
      { level: 3, text: "Compara indices == sorted(indices) tras validar que todos estén presentes." }
    ],
    tests: [
      {
        label: "Caso típico: secuencia estándar correcta",
        inputs: [],
        appendCode: `print(validar_flujo_venv(["crear", "activar", "instalar", "congelar"]))`,
        expectedOutput: "True"
      },
      {
        label: "Caso borde: instalar antes de activar devuelve False",
        inputs: [],
        appendCode: `print(validar_flujo_venv(["crear", "instalar", "activar", "congelar"]))`,
        expectedOutput: "False"
      },
      {
        label: "Caso oculto: falta un paso o incluye pasos intermedios válidos",
        inputs: [],
        hidden: true,
        appendCode: `print(validar_flujo_venv(["crear", "activar", "instalar"]))\nprint(validar_flujo_venv(["crear", "activar", "probar", "instalar", "congelar"]))`,
        expectedOutput: "False\nTrue"
      }
    ],
    astChecks: [
      { requireDefs: ["validar_flujo_venv"], message: "Define `validar_flujo_venv`." },
      { requireDefParams: { validar_flujo_venv: 1 }, message: "Debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa el parámetro `pasos`." },
      { forbidConstReturn: true, message: "Evalúa el orden dinámicamente." }
    ]
  },

  "ej-e15-2": {
    id: "ej-e15-2",
    level: 2,
    title: "Ejercicio 15-2: Analizador de requirements.txt",
    description:
      "Define <code>parsear_dependencias(texto)</code> que recorra un archivo <code>requirements.txt</code> ignorando líneas vacías y comentarios (<code>#</code>), separe cada línea por <code>'=='</code>, <code>'&gt;='</code> o <code>'~='</code> y devuelva un diccionario <code>{paquete: especificador}</code> (por ejemplo <code>{'requests': '==2.32.3'}</code>).",
    filename: "ejercicio_e15_2.py",
    starterCode: `def parsear_dependencias(texto):
    # Ignora comentarios y líneas vacías, devuelve {nombre: especificador}
    pass
`,
    solution: `def parsear_dependencias(texto):
    resultado = {}
    for linea in texto.splitlines():
        limpia = linea.strip()
        if not limpia or limpia.startswith("#"):
            continue
        for op in ("==", ">=", "~="):
            if op in limpia:
                nombre, version = limpia.split(op, 1)
                resultado[nombre.strip()] = f"{op}{version.strip()}"
                break
    return resultado`,
    hints: [
      { level: 1, text: "Itera por texto.splitlines(), limpia con .strip() y salta líneas vacías o que empiecen por '#'." },
      { level: 2, text: "Busca cuál operador ('==', '>=', '~=') aparece en la línea y divide con .split(op, 1)." },
      { level: 3, text: "Guarda resultado[nombre.strip()] = f'{op}{version.strip()}'." }
    ],
    tests: [
      {
        label: "Caso típico: ignora comentarios y extrae 3 operadores",
        inputs: [],
        appendCode: `txt = "# deps\\nrequests==2.32.3\\n\\npytest~=8.3.0\\nmypy>=1.10\\n"\nprint(parsear_dependencias(txt))`,
        expectedOutput: "{'requests': '==2.32.3', 'pytest': '~=8.3.0', 'mypy': '>=1.10'}"
      },
      {
        label: "Caso borde: solo comentarios y espacios",
        inputs: [],
        appendCode: `print(parsear_dependencias("# nada\\n   \\n"))`,
        expectedOutput: "{}"
      },
      {
        label: "Caso oculto: múltiples restricciones tras >=",
        inputs: [],
        hidden: true,
        appendCode: `print(parsear_dependencias("pydantic>=2.7.0,<3.0"))`,
        expectedOutput: "{'pydantic': '>=2.7.0,<3.0'}"
      }
    ],
    astChecks: [
      { requireDefs: ["parsear_dependencias"], message: "Define `parsear_dependencias`." },
      { requireDefParams: { parsear_dependencias: 1 }, message: "Debe recibir 1 parámetro." },
      { requireParamsUsed: true, message: "Usa `texto`." },
      { requireLoops: ["for"], message: "Recorre las líneas con `for`." },
      { forbidConstReturn: true, message: "Devuelve el diccionario parseado." }
    ]
  },

  "ej-m15-2-1": {
    id: "ej-m15-2-1",
    level: 1,
    title: "Ejercicio 15-3: Validar pyproject.toml con tomllib",
    description:
      "Importa <code>tomllib</code> y define <code>leer_metadatos_pyproject(toml_texto)</code> que use <code>tomllib.loads(toml_texto)</code> y devuelva <code>{'name': ..., 'version': ..., 'dev': [...]}</code> (lista de <code>optional-dependencies.dev</code> o <code>[]</code> si no existe). Si faltan <code>name</code> o <code>version</code> en <code>[project]</code>, lanza <code>ValueError</code>.",
    filename: "ejercicio_m15_2_1.py",
    starterCode: `import tomllib

def leer_metadatos_pyproject(toml_texto):
    # Usa tomllib.loads() y valida [project].name y [project].version
    pass
`,
    solution: `import tomllib

def leer_metadatos_pyproject(toml_texto):
    datos = tomllib.loads(toml_texto)
    proyecto = datos.get("project", {})
    if "name" not in proyecto or "version" not in proyecto:
        raise ValueError("Faltan name o version en [project]")
    dev = proyecto.get("optional-dependencies", {}).get("dev", [])
    return {"name": proyecto["name"], "version": proyecto["version"], "dev": list(dev)}`,
    hints: [
      { level: 1, text: "Parsea el texto con datos = tomllib.loads(toml_texto)." },
      { level: 2, text: "Verifica que 'name' y 'version' existan en datos.get('project', {}); si faltan, lanza ValueError." },
      { level: 3, text: "Obtén las dependencias dev con proyecto.get('optional-dependencies', {}).get('dev', [])." }
    ],
    tests: [
      {
        label: "Caso típico: extrae metadatos completos",
        inputs: [],
        appendCode: `t = '[project]\\nname = "feria"\\nversion = "1.2.0"\\n[project.optional-dependencies]\\ndev = ["pytest>=8.0"]\\n'\nprint(leer_metadatos_pyproject(t))`,
        expectedOutput: "{'name': 'feria', 'version': '1.2.0', 'dev': ['pytest>=8.0']}"
      },
      {
        label: "Caso borde: TOML roto propaga TOMLDecodeError",
        inputs: [],
        appendCode: `import tomllib\ntry:\n    leer_metadatos_pyproject('[project]\\nname = "sin_cerrar')\nexcept tomllib.TOMLDecodeError:\n    print("TOML_ERR")`,
        expectedOutput: "TOML_ERR"
      },
      {
        label: "Caso oculto: sin optional-dependencies y faltando version",
        inputs: [],
        hidden: true,
        appendCode: `print(leer_metadatos_pyproject('[project]\\nname = "app"\\nversion = "0.1"'))\ntry:\n    leer_metadatos_pyproject('[project]\\nname = "app"')\nexcept ValueError:\n    print("VAL_ERR")`,
        expectedOutput: "{'name': 'app', 'version': '0.1', 'dev': []}\nVAL_ERR"
      }
    ],
    astChecks: [
      { requireImports: ["tomllib"], message: "Importa `tomllib` (no parsees TOML a mano)." },
      { requireDefs: ["leer_metadatos_pyproject"], message: "Define `leer_metadatos_pyproject`." },
      { requireParamsUsed: true, message: "Usa `toml_texto`." },
      { requireRaise: true, message: "Lanza `ValueError` si faltan claves obligatorias." },
      { forbidConstReturn: true, message: "Devuelve los datos reales leídos con `tomllib`." }
    ]
  },

  "ej-m15-2-2": {
    id: "ej-m15-2-2",
    level: 2,
    title: "Ejercicio 15-4: Crear estructura de paquete con pathlib",
    description:
      "Importa <code>Path</code> de <code>pathlib</code> y define <code>crear_paquete(carpeta, nombre_mod, contenido_mod)</code> que cree la carpeta, escriba <code>f'{nombre_mod}.py'</code> con <code>contenido_mod</code> y cree <code>__init__.py</code> importando ese módulo (<code>f'from . import {nombre_mod}\\n'</code>), devolviendo la lista ordenada de nombres de archivo creados.",
    filename: "ejercicio_m15_2_2.py",
    useVfs: true,
    starterCode: `from pathlib import Path

def crear_paquete(carpeta, nombre_mod, contenido_mod):
    # Crea la carpeta, <nombre_mod>.py y __init__.py con Path
    pass
`,
    solution: `from pathlib import Path

def crear_paquete(carpeta, nombre_mod, contenido_mod):
    base = Path(carpeta)
    base.mkdir(parents=True, exist_ok=True)
    (base / f"{nombre_mod}.py").write_text(contenido_mod, encoding="utf-8")
    (base / "__init__.py").write_text(f"from . import {nombre_mod}\\n", encoding="utf-8")
    return sorted(p.name for p in base.glob("*.py"))`,
    hints: [
      { level: 1, text: "Usa base = Path(carpeta) y base.mkdir(parents=True, exist_ok=True)." },
      { level: 2, text: "Escribe ambos archivos con .write_text(..., encoding='utf-8')." },
      { level: 3, text: "Devuelve sorted(p.name for p in base.glob('*.py'))." }
    ],
    tests: [
      {
        label: "Caso típico: crea paquete y verifica __init__.py",
        inputs: [],
        appendCode: `from pathlib import Path\nprint(crear_paquete("pkg_demo", "util", "VALOR = 42\\n"))\nprint((Path("pkg_demo") / "__init__.py").read_text(encoding="utf-8").strip())`,
        expectedOutput: "['__init__.py', 'util.py']\nfrom . import util"
      },
      {
        label: "Caso borde: paquete en subcarpeta anidada",
        inputs: [],
        appendCode: `print(crear_paquete("src/coop", "cuentas", "X = 1\\n"))`,
        expectedOutput: "['__init__.py', 'cuentas.py']"
      },
      {
        label: "Caso oculto: re-ejecución idempotente sin FileExistsError",
        inputs: [],
        hidden: true,
        appendCode: `crear_paquete("pkg_idemp", "a", "A=1\\n")\nprint(crear_paquete("pkg_idemp", "a", "A=2\\n"))`,
        expectedOutput: "['__init__.py', 'a.py']"
      }
    ],
    astChecks: [
      { requireImports: ["pathlib"], message: "Importa `Path` de `pathlib`." },
      { requireDefs: ["crear_paquete"], message: "Define `crear_paquete`." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Devuelve los archivos reales del paquete." }
    ]
  },

  "ej-e15-3": {
    id: "ej-e15-3",
    level: 2,
    title: "Ejercicio 15-5: Caza los 3 bugs lógicos de la boleta",
    description:
      "La función <code>resumen_boleta(precios, descuento_pct)</code> tiene 3 bugs lógicos: (1) falla con lista vacía en vez de devolver <code>(0, 0.0)</code>; (2) aplica el descuento sumando en vez de restando; (3) calcula el promedio dividiendo por <code>len(precios) + 1</code>. Corrígelos todos manteniendo un <code>assert</code> interno de invariante.",
    filename: "ejercicio_e15_3.py",
    starterCode: `def resumen_boleta(precios, descuento_pct):
    # Corrige los 3 bugs lógicos
    total = sum(precios)
    final = round(total * (1 + descuento_pct / 100))
    promedio = round(final / (len(precios) + 1), 2)
    return final, promedio
`,
    solution: `def resumen_boleta(precios, descuento_pct):
    if not precios:
        return 0, 0.0
    total = sum(precios)
    final = round(total * (1 - descuento_pct / 100))
    assert final <= total or descuento_pct < 0, "Descuento inválido"
    promedio = round(final / len(precios), 2)
    return final, promedio`,
    hints: [
      { level: 1, text: "Maneja primero if not precios: return 0, 0.0." },
      { level: 2, text: "El descuento resta: total * (1 - descuento_pct / 100), y el promedio divide por len(precios)." },
      { level: 3, text: "Incluye un assert interno comprobando que final <= total cuando descuento_pct >= 0." }
    ],
    tests: [
      {
        label: "Caso típico: 10% de descuento sobre 2 productos",
        inputs: [],
        appendCode: `print(resumen_boleta([4000, 6000], 10))`,
        expectedOutput: "(9000, 4500.0)"
      },
      {
        label: "Caso borde: lista vacía devuelve (0, 0.0)",
        inputs: [],
        appendCode: `print(resumen_boleta([], 15))`,
        expectedOutput: "(0, 0.0)"
      },
      {
        label: "Caso oculto: 0% descuento y 3 elementos",
        inputs: [],
        hidden: true,
        appendCode: `print(resumen_boleta([1000, 2000, 3000], 0))`,
        expectedOutput: "(6000, 2000.0)"
      }
    ],
    astChecks: [
      { requireDefs: ["resumen_boleta"], message: "Define `resumen_boleta`." },
      { requireDefParams: { resumen_boleta: 2 }, message: "Debe recibir 2 parámetros." },
      { requireParamsUsed: true, message: "Usa `precios` y `descuento_pct`." },
      { requireIf: true, message: "Valida el caso borde de lista vacía con `if`." },
      { forbidConstReturn: true, message: "Devuelve los valores calculados." }
    ]
  },

  "ej-e15-4": {
    id: "ej-e15-4",
    level: 2,
    title: "Ejercicio 15-6: Trazar llamadas con sys.settrace",
    description:
      "Importa <code>sys</code> y define <code>contar_llamadas(fn, argumentos)</code> que instale un trazador con <code>sys.settrace</code> para contar cuántos eventos <code>'call'</code> ocurren en <code>fn.__name__</code> al ejecutar <code>fn(arg)</code> para cada elemento de <code>argumentos</code>, desactive el trazador en <code>finally</code> y devuelva <code>(resultados, total_llamadas)</code>.",
    filename: "ejercicio_e15_4.py",
    starterCode: `import sys

def contar_llamadas(fn, argumentos):
    # Usa sys.settrace en try / finally (sin print) para contar llamadas a fn.__name__
    pass
`,
    solution: `import sys

def contar_llamadas(fn, argumentos):
    llamadas = 0
    objetivo = fn.__name__

    def trazador(frame, evento, arg):
        nonlocal llamadas
        if evento == "call" and frame.f_code.co_name == objetivo:
            llamadas += 1
        return trazador

    resultados = []
    sys.settrace(trazador)
    try:
        for a in argumentos:
            resultados.append(fn(a))
    finally:
        sys.settrace(None)
    return resultados, llamadas`,
    hints: [
      { level: 1, text: "Define una función interna trazador(frame, evento, arg) que incremente llamadas (con nonlocal) cuando evento == 'call' y frame.f_code.co_name == fn.__name__." },
      { level: 2, text: "Activa sys.settrace(trazador) antes del bucle y desactívalo siempre con sys.settrace(None) dentro de finally:." },
      { level: 3, text: "Devuelve resultados, llamadas." }
    ],
    tests: [
      {
        label: "Caso típico: cuenta llamadas simples sobre 3 argumentos",
        inputs: [],
        appendCode: `def doble(x):\n    return x * 2\nprint(contar_llamadas(doble, [1, 2, 3]))`,
        expectedOutput: "([2, 4, 6], 3)"
      },
      {
        label: "Caso borde: función recursiva cuenta todas las invocaciones",
        inputs: [],
        appendCode: `def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nprint(contar_llamadas(fact, [4]))`,
        expectedOutput: "([24], 4)"
      },
      {
        label: "Caso oculto: lista vacía devuelve ([], 0) y restaura settrace a None",
        inputs: [],
        hidden: true,
        appendCode: `import sys\ndef f(x):\n    return x\nprint(contar_llamadas(f, []), sys.gettrace() is None)`,
        expectedOutput: "([], 0) True"
      }
    ],
    astChecks: [
      { requireImports: ["sys"], message: "Importa `sys` para usar `sys.settrace`." },
      { requireDefs: ["contar_llamadas"], message: "Define `contar_llamadas`." },
      { requireFinally: true, message: "Desactiva `sys.settrace(None)` en `finally`." },
      { requireNonlocal: true, message: "Usa `nonlocal` en el trazador." },
      { forbidConstReturn: true, message: "Devuelve resultados y conteo reales." }
    ]
  },

  "ej-e15-5": {
    id: "ej-e15-5",
    level: 1,
    title: "Ejercicio 15-7: Anota este código con type hints modernos",
    description:
      "Añade <em>type hints</em> modernos de Python 3.10+ (sin usar <code>Any</code>) a las cuatro funciones: <code>saludar(nombre: str) -&gt; str</code>, <code>sumar(a: int, b: int) -&gt; int</code>, <code>promedio(nums: list[float]) -&gt; float</code> y <code>buscar(datos: dict[str, int], clave: str) -&gt; int | None</code>.",
    filename: "ejercicio_e15_5.py",
    starterCode: `def saludar(nombre):
    return f"Hola {nombre}"

def sumar(a, b):
    return a + b

def promedio(nums):
    return sum(nums) / len(nums)

def buscar(datos, clave):
    return datos.get(clave)
`,
    solution: `def saludar(nombre: str) -> str:
    return f"Hola {nombre}"

def sumar(a: int, b: int) -> int:
    return a + b

def promedio(nums: list[float]) -> float:
    return sum(nums) / len(nums)

def buscar(datos: dict[str, int], clave: str) -> int | None:
    return datos.get(clave)`,
    hints: [
      { level: 1, text: "Anota tanto los parámetros como el retorno (-> tipo) en las 4 funciones." },
      { level: 2, text: "Usa genéricos nativos list[float] y dict[str, int], y el operador unión int | None en buscar." },
      { level: 3, text: "Las firmas exactas son: saludar(nombre: str) -> str, sumar(a: int, b: int) -> int, promedio(nums: list[float]) -> float, buscar(datos: dict[str, int], clave: str) -> int | None." }
    ],
    tests: [
      {
        label: "Caso típico: verifica anotaciones reales con typing.get_type_hints()",
        inputs: [],
        appendCode: `from typing import get_type_hints\nprint(get_type_hints(saludar) == {"nombre": str, "return": str})\nprint(get_type_hints(sumar) == {"a": int, "b": int, "return": int})`,
        expectedOutput: "True\nTrue"
      },
      {
        label: "Caso borde: verifica genéricos list[float], dict[str, int] y unión int | None",
        inputs: [],
        appendCode: `from typing import get_type_hints\nprint(get_type_hints(promedio) == {"nums": list[float], "return": float})\nprint(get_type_hints(buscar) == {"datos": dict[str, int], "clave": str, "return": int | None})`,
        expectedOutput: "True\nTrue"
      },
      {
        label: "Caso oculto: las 4 funciones mantienen su comportamiento en ejecución",
        inputs: [],
        hidden: true,
        appendCode: `print(saludar("Ada"), sumar(2, 3), promedio([2.0, 4.0]), buscar({"a": 1}, "b"))`,
        expectedOutput: "Hola Ada 5 3.0 None"
      }
    ],
    astChecks: [
      { requireDefs: ["saludar", "sumar", "promedio", "buscar"], message: "Define las 4 funciones." },
      { requireParamsUsed: true, message: "Usa todos los parámetros." },
      { forbidConstReturn: true, message: "Mantén la lógica real de las funciones." }
    ]
  },

  "ej-e15-6": {
    id: "ej-e15-6",
    level: 2,
    title: "Ejercicio 15-8: Auditor de anotaciones sin Any",
    description:
      "Importa <code>inspect</code> y <code>Any, get_type_hints</code> desde <code>typing</code> y define <code>esta_bien_tipada(fn)</code>: devuelve <code>True</code> solo si todos los parámetros de <code>fn</code> y su retorno <code>'return'</code> están presentes en <code>get_type_hints(fn)</code> y ninguno es <code>Any</code>.",
    filename: "ejercicio_e15_6.py",
    starterCode: `import inspect
from typing import Any, get_type_hints

def esta_bien_tipada(fn):
    # Comprueba que todos los parámetros y 'return' estén anotados y ninguno sea Any
    pass
`,
    solution: `import inspect
from typing import Any, get_type_hints

def esta_bien_tipada(fn):
    firma = inspect.signature(fn)
    hints = get_type_hints(fn)
    claves_req = list(firma.parameters.keys()) + ["return"]
    if not all(k in hints for k in claves_req):
        return False
    return all(hints[k] is not Any for k in claves_req)`,
    hints: [
      { level: 1, text: "Obtén los nombres de parámetros con inspect.signature(fn).parameters.keys() y las anotaciones con get_type_hints(fn)." },
      { level: 2, text: "Verifica que cada parámetro y 'return' existan en hints." },
      { level: 3, text: "Comprueba además que ningún valor hints[k] sea Any (hints[k] is not Any)." }
    ],
    tests: [
      {
        label: "Caso típico: aprueba función completa y rechaza función sin retorno",
        inputs: [],
        appendCode: `def ok(x: int) -> int:\n    return x\ndef sin_ret(x: int):\n    return x\nprint(esta_bien_tipada(ok), esta_bien_tipada(sin_ret))`,
        expectedOutput: "True False"
      },
      {
        label: "Caso borde: rechaza funciones que usan Any",
        inputs: [],
        appendCode: `from typing import Any\ndef laxa(x: Any) -> int:\n    return 1\nprint(esta_bien_tipada(laxa))`,
        expectedOutput: "False"
      },
      {
        label: "Caso oculto: función sin parámetros con retorno -> None",
        inputs: [],
        hidden: true,
        appendCode: `def vacia() -> None:\n    pass\nprint(esta_bien_tipada(vacia))`,
        expectedOutput: "True"
      }
    ],
    astChecks: [
      { requireImports: ["inspect", "typing"], message: "Importa `inspect` y `typing`." },
      { requireDefs: ["esta_bien_tipada"], message: "Define `esta_bien_tipada`." },
      { requireParamsUsed: true, message: "Usa `fn`." },
      { forbidConstReturn: true, message: "Evalúa dinámicamente la firma de `fn`." }
    ]
  },

  "ej-e15-7": {
    id: "ej-e15-7",
    level: 2,
    title: "Ejercicio 15-9: Pruebas estilo pytest con mutantes",
    description:
      "En <code>test_descuentos.py</code>, escribe al menos 3 funciones <code>test_*</code> estilo <code>pytest</code> usando <code>assert</code> nativos (sin <code>unittest.TestCase</code>) para probar <code>aplicar_descuento(precio, pct)</code> de <code>descuentos.py</code>: caso normal, borde <code>0%</code> y rechazo con <code>ValueError</code> cuando <code>pct &lt; 0</code> o <code>pct &gt; 100</code>. El juez correrá tus pruebas contra la implementación correcta y contra 2 mutantes.",
    mainFile: "test_descuentos.py",
    starterFiles: {
      "descuentos.py": `def aplicar_descuento(precio: int, pct: int) -> int:
    if pct < 0 or pct > 100:
        raise ValueError("Porcentaje inválido")
    return round(precio * (100 - pct) / 100)
`,
      "test_descuentos.py": `from descuentos import aplicar_descuento

def test_descuento_normal():
    # Escribe assert sobre aplicar_descuento(10000, 10)
    pass

def test_descuento_cero():
    pass

def test_descuento_invalido():
    # Comprueba que pct negativo o >100 lance ValueError
    pass
`
    },
    solutionFiles: {
      "descuentos.py": `def aplicar_descuento(precio: int, pct: int) -> int:
    if pct < 0 or pct > 100:
        raise ValueError("Porcentaje inválido")
    return round(precio * (100 - pct) / 100)
`,
      "test_descuentos.py": `from descuentos import aplicar_descuento

def test_descuento_normal():
    assert aplicar_descuento(10000, 10) == 9000

def test_descuento_cero():
    assert aplicar_descuento(5000, 0) == 5000

def test_descuento_invalido():
    for pct in (-5, 120):
        lanzo = False
        try:
            aplicar_descuento(1000, pct)
        except ValueError:
            lanzo = True
        assert lanzo, f"Debió lanzar ValueError para {pct}"
`
    },
    hints: [
      { level: 1, text: "Usa assert aplicar_descuento(10000, 10) == 9000 y assert aplicar_descuento(5000, 0) == 5000." },
      { level: 2, text: "Para probar ValueError sin pytest instalado, usa try / except ValueError y verifica con assert que la excepción sí ocurrió." },
      { level: 3, text: "Asegúrate de probar tanto porcentaje negativo (-5) como mayor a 100 (120)." }
    ],
    tests: [
      {
        label: "Implementación sana: todas las funciones test_* pasan",
        inputs: [],
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nassert len(fns) >= 3\nfor f in fns:\n    f()\nprint("OK", len(fns))`,
        expectedOutput: "OK 3"
      },
      {
        label: "Mutante 1 (oculta): fórmula suma el descuento en vez de restar -> debe fallar",
        inputs: [],
        hidden: true,
        filesOverride: {
          "descuentos.py": `def aplicar_descuento(precio: int, pct: int) -> int:\n    if pct < 0 or pct > 100:\n        raise ValueError("Porcentaje inválido")\n    return round(precio * (100 + pct) / 100)\n`
        },
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nfallo = False\nfor f in fns:\n    try:\n        f()\n    except AssertionError:\n        fallo = True\nprint("MUTANTE_ATRAPADO" if fallo else "MUTANTE_ESCAPO")`,
        expectedOutput: "MUTANTE_ATRAPADO"
      },
      {
        label: "Mutante 2 (oculta): omite validación de porcentaje > 100 -> debe fallar",
        inputs: [],
        hidden: true,
        filesOverride: {
          "descuentos.py": `def aplicar_descuento(precio: int, pct: int) -> int:\n    return round(precio * (100 - pct) / 100)\n`
        },
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nfallo = False\nfor f in fns:\n    try:\n        f()\n    except AssertionError:\n        fallo = True\nprint("MUTANTE_ATRAPADO" if fallo else "MUTANTE_ESCAPO")`,
        expectedOutput: "MUTANTE_ATRAPADO"
      }
    ],
    astChecks: [
      { requireMinTestMethods: 3, message: "Define al menos 3 funciones `test_*`." },
      { forbidEmptyTests: true, message: "Ninguna función `test_*` puede quedar vacía o con `pass`." },
      { forbidTrivialAsserts: true, message: "No uses aserciones triviales como `assert True`." },
      { requireCalls: ["aplicar_descuento"], message: "Tus pruebas deben llamar a `aplicar_descuento`." }
    ]
  },

  "ej-e15-8": {
    id: "ej-e15-8",
    level: 2,
    title: "Ejercicio 15-10: Mini-ejecutor parametrizado estilo pytest",
    description:
      "Define <code>ejecutar_parametrizado(fn, casos)</code> donde cada elemento de <code>casos</code> es una tupla <code>(entrada, esperado)</code>. Ejecuta <code>assert fn(entrada) == esperado</code> por cada caso dentro de <code>try / except AssertionError</code> y devuelve <code>(pasados, fallados)</code>.",
    filename: "ejercicio_e15_8.py",
    starterCode: `def ejecutar_parametrizado(fn, casos):
    # Recorre casos, verifica con assert y cuenta pasados vs fallados
    pass
`,
    solution: `def ejecutar_parametrizado(fn, casos):
    pasados = 0
    fallados = 0
    for entrada, esperado in casos:
        try:
            assert fn(entrada) == esperado
        except AssertionError:
            fallados += 1
        else:
            pasados += 1
    return pasados, fallados`,
    hints: [
      { level: 1, text: "Desempaqueta for entrada, esperado in casos:." },
      { level: 2, text: "Usa try: assert fn(entrada) == esperado; except AssertionError: fallados += 1; else: pasados += 1." },
      { level: 3, text: "Devuelve pasados, fallados." }
    ],
    tests: [
      {
        label: "Caso típico: 2 pasan y 1 falla",
        inputs: [],
        appendCode: `print(ejecutar_parametrizado(lambda x: x * 2, [(2, 4), (3, 6), (5, 9)]))`,
        expectedOutput: "(2, 1)"
      },
      {
        label: "Caso borde: lista vacía de casos",
        inputs: [],
        appendCode: `print(ejecutar_parametrizado(abs, []))`,
        expectedOutput: "(0, 0)"
      },
      {
        label: "Caso oculto: todos pasan con función real",
        inputs: [],
        hidden: true,
        appendCode: `print(ejecutar_parametrizado(str.upper, [("a", "A"), ("sol", "SOL")]))`,
        expectedOutput: "(2, 0)"
      }
    ],
    astChecks: [
      { requireDefs: ["ejecutar_parametrizado"], message: "Define `ejecutar_parametrizado`." },
      { requireLoops: ["for"], message: "Itera sobre `casos` con `for`." },
      { requireTryExcept: true, message: "Captura `AssertionError`." },
      { requireExceptTypes: ["AssertionError"], message: "Captura específicamente `AssertionError`." },
      { requireTryElse: true, message: "Usa `else:` para contar los casos que pasaron." }
    ]
  },

  "ej-e15-9": {
    id: "ej-e15-9",
    level: 2,
    title: "Ejercicio 15-11: Patrón de fixture fresca y aislamiento",
    description:
      "Crea la clase <code>PuestoFeria</code> (con <code>self.items = []</code> y método <code>agregar(producto)</code>), la función fábrica <code>fixture_puesto()</code> que devuelva una instancia nueva pre-cargada con <code>['Mate']</code>, y dos pruebas <code>test_agregar()</code> y <code>test_aislado()</code> que invoquen <code>fixture_puesto()</code> para demostrar aislamiento total.",
    filename: "ejercicio_e15_9.py",
    starterCode: `class PuestoFeria:
    pass

def fixture_puesto():
    pass

def test_agregar():
    pass

def test_aislado():
    pass
`,
    solution: `class PuestoFeria:
    def __init__(self, items=None):
        self.items = list(items) if items else []

    def agregar(self, producto):
        self.items.append(producto)

def fixture_puesto():
    return PuestoFeria(["Mate"])

def test_agregar():
    p = fixture_puesto()
    p.agregar("Café")
    assert p.items == ["Mate", "Café"]

def test_aislado():
    p = fixture_puesto()
    assert p.items == ["Mate"]`,
    hints: [
      { level: 1, text: "fixture_puesto() debe construir y devolver una nueva instancia de PuestoFeria(['Mate']) en cada llamada." },
      { level: 2, text: "test_agregar() modifica su propia instancia añadiendo 'Café' y verifica con assert." },
      { level: 3, text: "test_aislado() pide una instancia nueva a fixture_puesto() y verifica que sigue teniendo solo ['Mate']." }
    ],
    tests: [
      {
        label: "Caso típico: ambas pruebas pasan en cualquier orden",
        inputs: [],
        appendCode: `test_agregar()\ntest_aislado()\ntest_agregar()\nprint("AISLADO_OK")`,
        expectedOutput: "AISLADO_OK"
      },
      {
        label: "Caso borde: dos llamadas a fixture_puesto devuelven objetos distintos",
        inputs: [],
        appendCode: `a = fixture_puesto()\nb = fixture_puesto()\na.agregar("Té")\nprint(a is not b, b.items)`,
        expectedOutput: "True ['Mate']"
      },
      {
        label: "Caso oculto: PuestoFeria sin argumentos empieza vacío",
        inputs: [],
        hidden: true,
        appendCode: `p = PuestoFeria()\nprint(p.items)`,
        expectedOutput: "[]"
      }
    ],
    astChecks: [
      { requireClasses: ["PuestoFeria"], message: "Define `PuestoFeria`." },
      { requireDefs: ["fixture_puesto", "test_agregar", "test_aislado"], message: "Define la fixture y las dos funciones `test_*`." },
      { forbidEmptyTests: true, message: "Las pruebas no pueden quedar vacías." },
      { forbidTrivialAsserts: true, message: "No uses `assert True`." }
    ]
  },

  "ej-e15-10": {
    id: "ej-e15-10",
    level: 1,
    title: "Ejercicio 15-12: Modelo de las tres áreas de Git",
    description:
      "Define <code>simular_git(acciones)</code> que procese una lista de tuplas: <code>('edit', archivo, contenido)</code> actualiza <code>working</code>; <code>('add', archivo)</code> copia desde <code>working</code> a <code>staging</code>; <code>('commit', mensaje)</code> crea un commit <code>{'mensaje': mensaje, 'archivos': dict(staging)}</code> solo si <code>staging</code> no está vacío y luego limpia <code>staging</code>. Devuelve la lista de commits.",
    filename: "ejercicio_e15_10.py",
    starterCode: `def simular_git(acciones):
    # Modela working, staging y commits
    pass
`,
    solution: `def simular_git(acciones):
    working = {}
    staging = {}
    commits = []
    for accion in acciones:
        op = accion[0]
        if op == "edit":
            working[accion[1]] = accion[2]
        elif op == "add" and accion[1] in working:
            staging[accion[1]] = working[accion[1]]
        elif op == "commit" and staging:
            commits.append({"mensaje": accion[1], "archivos": dict(staging)})
            staging.clear()
    return commits`,
    hints: [
      { level: 1, text: "Mantén tres estructuras: working = {}, staging = {}, commits = []." },
      { level: 2, text: "Solo crea un commit si staging no está vacío; recuerda copiar dict(staging) antes de hacer staging.clear()." },
      { level: 3, text: "Un commit sin add previo no debe añadir ningún elemento a commits." }
    ],
    tests: [
      {
        label: "Caso típico: edit + add + commit guarda solo el archivo en staging",
        inputs: [],
        appendCode: `res = simular_git([("edit", "a.py", "v1"), ("edit", "b.py", "wip"), ("add", "a.py"), ("commit", "init")])\nprint(res)`,
        expectedOutput: "[{'mensaje': 'init', 'archivos': {'a.py': 'v1'}}]"
      },
      {
        label: "Caso borde: commit sin add previo no crea commit vacío",
        inputs: [],
        appendCode: `print(simular_git([("edit", "a.py", "v1"), ("commit", "vacio")]))`,
        expectedOutput: "[]"
      },
      {
        label: "Caso oculto: dos commits consecutivos preservan copias independientes",
        inputs: [],
        hidden: true,
        appendCode: `res = simular_git([("edit", "a.py", "1"), ("add", "a.py"), ("commit", "c1"), ("edit", "a.py", "2"), ("add", "a.py"), ("commit", "c2")])\nprint(len(res), res[0]["archivos"]["a.py"], res[1]["archivos"]["a.py"])`,
        expectedOutput: "2 1 2"
      }
    ],
    astChecks: [
      { requireDefs: ["simular_git"], message: "Define `simular_git`." },
      { requireLoops: ["for"], message: "Recorre `acciones` con `for`." },
      { requireIf: true, message: "Evalúa cada tipo de acción." },
      { forbidConstReturn: true, message: "Devuelve los commits construidos." }
    ]
  },

  "ej-e15-11": {
    id: "ej-e15-11",
    level: 1,
    title: "Ejercicio 15-13: Evaluador de reglas .gitignore con fnmatch",
    description:
      "Importa <code>fnmatch</code> desde <code>fnmatch</code> y define <code>filtrar_gitignore(rutas, patrones)</code> que devuelva <code>(incluidos, ignorados)</code>. Una ruta se ignora si ella completa o su nombre base (último segmento tras <code>'/'</code>) coincide con algún patrón.",
    filename: "ejercicio_e15_11.py",
    starterCode: `from fnmatch import fnmatch

def filtrar_gitignore(rutas, patrones):
    # Devuelve (incluidos, ignorados) usando fnmatch
    pass
`,
    solution: `from fnmatch import fnmatch

def filtrar_gitignore(rutas, patrones):
    incluidos = []
    ignorados = []
    for ruta in rutas:
        nombre = ruta.split("/")[-1]
        if any(fnmatch(ruta, p) or fnmatch(nombre, p) for p in patrones):
            ignorados.append(ruta)
        else:
            incluidos.append(ruta)
    return incluidos, ignorados`,
    hints: [
      { level: 1, text: "Para cada ruta extrae nombre = ruta.split('/')[-1]." },
      { level: 2, text: "Usa any(fnmatch(ruta, p) or fnmatch(nombre, p) for p in patrones)." },
      { level: 3, text: "Separa en incluidos e ignorados y devuelve ambas listas en tupla." }
    ],
    tests: [
      {
        label: "Caso típico: excluye .venv, .pyc y .env",
        inputs: [],
        appendCode: `print(filtrar_gitignore(["app.py", ".venv/bin/py", "a.pyc", ".env"], [".venv/*", "*.pyc", ".env"]))`,
        expectedOutput: "(['app.py'], ['.venv/bin/py', 'a.pyc', '.env'])"
      },
      {
        label: "Caso borde: sin patrones incluye todo",
        inputs: [],
        appendCode: `print(filtrar_gitignore(["a.py", "b.py"], []))`,
        expectedOutput: "(['a.py', 'b.py'], [])"
      },
      {
        label: "Caso oculto: coincide por nombre base en subcarpeta",
        inputs: [],
        hidden: true,
        appendCode: `print(filtrar_gitignore(["src/cache.pyc", "src/main.py"], ["*.pyc"]))`,
        expectedOutput: "(['src/main.py'], ['src/cache.pyc'])"
      }
    ],
    astChecks: [
      { requireImports: ["fnmatch"], message: "Importa `fnmatch`." },
      { requireDefs: ["filtrar_gitignore"], message: "Define `filtrar_gitignore`." },
      { requireParamsUsed: true, message: "Usa `rutas` y `patrones`." },
      { forbidConstReturn: true, message: "Devuelve listas calculadas." }
    ]
  },

  "ej-e15-12": {
    id: "ej-e15-12",
    level: 2,
    title: "Ejercicio 15-14: Resolutor de marcadores de conflicto Git",
    description:
      "Define <code>resolver_conflicto(texto, elegir)</code> donde <code>elegir</code> es <code>'head'</code> o <code>'entrante'</code>. Conserva las líneas fuera del conflicto y, dentro de un bloque <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> / <code>=======</code> / <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>, conserva solo la sección elegida eliminando todos los marcadores. Si <code>elegir</code> no es válido, lanza <code>ValueError</code>.",
    filename: "ejercicio_e15_12.py",
    starterCode: `def resolver_conflicto(texto, elegir):
    # Elimina marcadores <<<<<<<, =======, >>>>>>> conservando la rama elegida
    pass
`,
    solution: `def resolver_conflicto(texto, elegir):
    if elegir not in ("head", "entrante"):
        raise ValueError("Opción inválida")
    salida = []
    estado = "normal"
    for linea in texto.splitlines():
        if linea.startswith("<<<<<<<"):
            estado = "head"
        elif linea.startswith("======="):
            estado = "entrante"
        elif linea.startswith(">>>>>>>"):
            estado = "normal"
        elif estado == "normal" or estado == elegir:
            salida.append(linea)
    return "\\n".join(salida)`,
    hints: [
      { level: 1, text: "Valida primero if elegir not in ('head', 'entrante'): raise ValueError(...)." },
      { level: 2, text: "Lleva una variable estado ('normal', 'head', 'entrante') que cambia al ver '<<<<<<<', '=======' y '>>>>>>>'." },
      { level: 3, text: "Agrega la línea a salida solo si estado == 'normal' or estado == elegir." }
    ],
    tests: [
      {
        label: "Caso típico: resuelve eligiendo entrante o head",
        inputs: [],
        appendCode: `c = "MONEDA = 'CLP'\\n<<<<<<< HEAD\\nTASA = 1\\n=======\\nTASA = 2\\n>>>>>>> feat\\nFIN = True"\nprint(resolver_conflicto(c, "entrante"))\nprint("---")\nprint(resolver_conflicto(c, "head"))`,
        expectedOutput: "MONEDA = 'CLP'\nTASA = 2\nFIN = True\n---\nMONEDA = 'CLP'\nTASA = 1\nFIN = True"
      },
      {
        label: "Caso borde: opción inválida lanza ValueError",
        inputs: [],
        appendCode: `try:\n    resolver_conflicto("x", "otra")\nexcept ValueError:\n    print("VAL_ERR")`,
        expectedOutput: "VAL_ERR"
      },
      {
        label: "Caso oculto: texto sin conflictos se devuelve intacto",
        inputs: [],
        hidden: true,
        appendCode: `print(resolver_conflicto("a = 1\\nb = 2", "head"))`,
        expectedOutput: "a = 1\nb = 2"
      }
    ],
    astChecks: [
      { requireDefs: ["resolver_conflicto"], message: "Define `resolver_conflicto`." },
      { requireLoops: ["for"], message: "Recorre las líneas con `for`." },
      { requireRaise: true, message: "Lanza `ValueError` si `elegir` es inválido." },
      { forbidConstReturn: true, message: "Devuelve el texto resuelto." }
    ]
  },

  "ej-m15-mb-1": {
    id: "ej-m15-mb-1",
    level: 1,
    title: "Mini Banco v3 · Etapa 1: Validador de pyproject.toml del paquete",
    description:
      "Importa <code>tomllib</code> y define <code>validar_pyproject_minibanco(toml_texto)</code> que parsee el TOML y devuelva <code>True</code> solo si <code>project.name == 'minibanco'</code>, existe <code>project.version</code>, existe <code>project.requires-python</code> y alguna dependencia en <code>project.optional-dependencies.dev</code> comienza por <code>'pytest'</code>.",
    filename: "minibanco_v3_etapa1.py",
    starterCode: `import tomllib

def validar_pyproject_minibanco(toml_texto):
    # Usa tomllib.loads() para validar el manifiesto de minibanco
    pass
`,
    solution: `import tomllib

def validar_pyproject_minibanco(toml_texto):
    datos = tomllib.loads(toml_texto)
    proj = datos.get("project", {})
    if proj.get("name") != "minibanco":
        return False
    if not proj.get("version") or not proj.get("requires-python"):
        return False
    dev = proj.get("optional-dependencies", {}).get("dev", [])
    return any(str(d).startswith("pytest") for d in dev)`,
    hints: [
      { level: 1, text: "Usa datos = tomllib.loads(toml_texto) y extrae proj = datos.get('project', {})." },
      { level: 2, text: "Valida name == 'minibanco', version no vacía y requires-python no vacía." },
      { level: 3, text: "Comprueba con any(str(d).startswith('pytest') for d in dev)." }
    ],
    tests: [
      {
        label: "Caso típico: manifiesto válido de Mini Banco v3",
        inputs: [],
        appendCode: `ok = '[project]\\nname = "minibanco"\\nversion = "3.0.0"\\nrequires-python = ">=3.12"\\n[project.optional-dependencies]\\ndev = ["pytest>=8.0", "mypy>=1.10"]\\n'\nprint(validar_pyproject_minibanco(ok))`,
        expectedOutput: "True"
      },
      {
        label: "Caso borde: falta pytest en dev devuelve False",
        inputs: [],
        appendCode: `mal = '[project]\\nname = "minibanco"\\nversion = "3.0.0"\\nrequires-python = ">=3.12"\\n[project.optional-dependencies]\\ndev = ["mypy>=1.10"]\\n'\nprint(validar_pyproject_minibanco(mal))`,
        expectedOutput: "False"
      },
      {
        label: "Caso oculto: nombre distinto o TOML inválido",
        inputs: [],
        hidden: true,
        appendCode: `import tomllib\nprint(validar_pyproject_minibanco('[project]\\nname = "otro"\\nversion = "1.0"\\nrequires-python = ">=3.12"'))\ntry:\n    validar_pyproject_minibanco('[project')\nexcept tomllib.TOMLDecodeError:\n    print("TOML_ERR")`,
        expectedOutput: "False\nTOML_ERR"
      }
    ],
    astChecks: [
      { requireImports: ["tomllib"], message: "Importa `tomllib`." },
      { requireDefs: ["validar_pyproject_minibanco"], message: "Define `validar_pyproject_minibanco`." },
      { requireParamsUsed: true, message: "Usa `toml_texto`." },
      { forbidConstReturn: true, message: "Evalúa dinámicamente el TOML." }
    ]
  },

  "ej-m15-mb-2": {
    id: "ej-m15-mb-2",
    level: 2,
    title: "Mini Banco v3 · Etapa 2: API pública de Mini Banco anotada con tipos",
    description:
      "Anota completamente con <em>type hints</em> modernos (sin <code>Any</code>) la API pública de <code>CuentaBancaria</code> (<code>__init__</code>, <code>depositar</code>, <code>retirar</code>) y <code>MiniBanco</code> (<code>abrir_cuenta</code>, <code>obtener_saldo</code>, <code>transferir</code>) partiendo del código de M14.",
    filename: "minibanco_v3_etapa2.py",
    starterCode: `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular, saldo=0, moneda="CLP"):
        self.titular = titular
        self._saldo = saldo
        self.moneda = moneda

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto):
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

class MiniBanco:
    def __init__(self):
        self._cuentas = {}

    def abrir_cuenta(self, cuenta):
        self._cuentas[cuenta.titular] = cuenta

    def obtener_saldo(self, titular):
        cuenta = self._cuentas.get(titular)
        return cuenta.saldo if cuenta else None

    def transferir(self, origen, destino, monto):
        self._cuentas[origen].retirar(monto)
        self._cuentas[destino].depositar(monto)
`,
    solution: `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular: str, saldo: int = 0, moneda: str = "CLP") -> None:
        self.titular: str = titular
        self._saldo: int = saldo
        self.moneda: str = moneda

    @property
    def saldo(self) -> int:
        return self._saldo

    def depositar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

class MiniBanco:
    def __init__(self) -> None:
        self._cuentas: dict[str, CuentaBancaria] = {}

    def abrir_cuenta(self, cuenta: CuentaBancaria) -> None:
        self._cuentas[cuenta.titular] = cuenta

    def obtener_saldo(self, titular: str) -> int | None:
        cuenta = self._cuentas.get(titular)
        return cuenta.saldo if cuenta else None

    def transferir(self, origen: str, destino: str, monto: int) -> None:
        self._cuentas[origen].retirar(monto)
        self._cuentas[destino].depositar(monto)`,
    hints: [
      { level: 1, text: "Anota -> None en __init__, depositar, retirar, abrir_cuenta y transferir." },
      { level: 2, text: "En obtener_saldo usa (self, titular: str) -> int | None y en abrir_cuenta usa (self, cuenta: CuentaBancaria) -> None." },
      { level: 3, text: "En CuentaBancaria.__init__ anota (self, titular: str, saldo: int = 0, moneda: str = 'CLP') -> None." }
    ],
    tests: [
      {
        label: "Caso típico: verifica anotaciones de CuentaBancaria con get_type_hints",
        inputs: [],
        appendCode: `from typing import get_type_hints\nprint(get_type_hints(CuentaBancaria.depositar) == {"monto": int, "return": type(None)})\nprint(get_type_hints(CuentaBancaria.retirar) == {"monto": int, "return": type(None)})`,
        expectedOutput: "True\nTrue"
      },
      {
        label: "Caso borde: verifica anotaciones de MiniBanco (incluye int | None)",
        inputs: [],
        appendCode: `from typing import get_type_hints\nprint(get_type_hints(MiniBanco.abrir_cuenta) == {"cuenta": CuentaBancaria, "return": type(None)})\nprint(get_type_hints(MiniBanco.obtener_saldo) == {"titular": str, "return": int | None})\nprint(get_type_hints(MiniBanco.transferir) == {"origen": str, "destino": str, "monto": int, "return": type(None)})`,
        expectedOutput: "True\nTrue\nTrue"
      },
      {
        label: "Caso oculto: el comportamiento de M14 sigue intacto",
        inputs: [],
        hidden: true,
        appendCode: `b = MiniBanco()\nb.abrir_cuenta(CuentaBancaria("Ana", 5000))\nb.abrir_cuenta(CuentaBancaria("Luis", 1000))\nb.transferir("Ana", "Luis", 2000)\nprint(b.obtener_saldo("Ana"), b.obtener_saldo("Luis"), b.obtener_saldo("Otro"))`,
        expectedOutput: "3000 3000 None"
      }
    ],
    astChecks: [
      { requireClasses: ["CuentaBancaria", "MiniBanco", "ErrorBanco", "MontoInvalidoError", "SaldoInsuficienteError"], message: "Conserva todas las clases de Mini Banco v2." },
      { requireDecorators: ["property"], message: "Conserva `@property saldo`." },
      { requireRaise: true, message: "Conserva las validaciones con excepciones propias." }
    ]
  },

  "ej-m15-mb-3": {
    id: "ej-m15-mb-3",
    level: 3,
    title: "Mini Banco v3 · Etapa 3: Suite estilo pytest contra mutantes",
    description:
      "En <code>test_minibanco.py</code>, escribe una suite estilo <code>pytest</code> con al menos 3 funciones <code>test_*</code> y una función fábrica <code>crear_banco()</code> que pruebe: (1) transferencia exitosa actualizando <strong>ambos</strong> saldos; (2) rechazo con <code>SaldoInsuficienteError</code>; (3) rechazo con <code>MontoInvalidoError</code>. El juez probará tu suite contra la implementación correcta y contra 2 mutantes.",
    mainFile: "test_minibanco.py",
    starterFiles: {
      "minibanco_core.py": `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular: str, saldo: int = 0) -> None:
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self) -> int:
        return self._saldo

    def depositar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

class MiniBanco:
    def __init__(self) -> None:
        self._cuentas: dict[str, CuentaBancaria] = {}

    def abrir_cuenta(self, cuenta: CuentaBancaria) -> None:
        self._cuentas[cuenta.titular] = cuenta

    def saldo(self, titular: str) -> int:
        return self._cuentas[titular].saldo

    def transferir(self, origen: str, destino: str, monto: int) -> None:
        self._cuentas[origen].retirar(monto)
        self._cuentas[destino].depositar(monto)
`,
      "test_minibanco.py": `from minibanco_core import CuentaBancaria, MiniBanco, MontoInvalidoError, SaldoInsuficienteError

def crear_banco():
    b = MiniBanco()
    b.abrir_cuenta(CuentaBancaria("Ana", 10000))
    b.abrir_cuenta(CuentaBancaria("Luis", 2000))
    return b

def test_transferencia_ok():
    pass

def test_saldo_insuficiente():
    pass

def test_monto_invalido():
    pass
`
    },
    solutionFiles: {
      "minibanco_core.py": `class ErrorBanco(Exception):
    pass

class MontoInvalidoError(ErrorBanco, ValueError):
    pass

class SaldoInsuficienteError(ErrorBanco, ValueError):
    pass

class CuentaBancaria:
    def __init__(self, titular: str, saldo: int = 0) -> None:
        self.titular = titular
        self._saldo = saldo

    @property
    def saldo(self) -> int:
        return self._saldo

    def depositar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        self._saldo += monto

    def retirar(self, monto: int) -> None:
        if monto <= 0:
            raise MontoInvalidoError("Monto inválido")
        if monto > self._saldo:
            raise SaldoInsuficienteError("Sin fondos")
        self._saldo -= monto

class MiniBanco:
    def __init__(self) -> None:
        self._cuentas: dict[str, CuentaBancaria] = {}

    def abrir_cuenta(self, cuenta: CuentaBancaria) -> None:
        self._cuentas[cuenta.titular] = cuenta

    def saldo(self, titular: str) -> int:
        return self._cuentas[titular].saldo

    def transferir(self, origen: str, destino: str, monto: int) -> None:
        self._cuentas[origen].retirar(monto)
        self._cuentas[destino].depositar(monto)
`,
      "test_minibanco.py": `from minibanco_core import CuentaBancaria, MiniBanco, MontoInvalidoError, SaldoInsuficienteError

def crear_banco():
    b = MiniBanco()
    b.abrir_cuenta(CuentaBancaria("Ana", 10000))
    b.abrir_cuenta(CuentaBancaria("Luis", 2000))
    return b

def test_transferencia_ok():
    b = crear_banco()
    b.transferir("Ana", "Luis", 3000)
    assert b.saldo("Ana") == 7000
    assert b.saldo("Luis") == 5000

def test_saldo_insuficiente():
    b = crear_banco()
    lanzo = False
    try:
        b.transferir("Ana", "Luis", 50000)
    except SaldoInsuficienteError:
        lanzo = True
    assert lanzo
    assert b.saldo("Ana") == 10000
    assert b.saldo("Luis") == 2000

def test_monto_invalido():
    b = crear_banco()
    lanzo = False
    try:
        b.transferir("Ana", "Luis", -100)
    except MontoInvalidoError:
        lanzo = True
    assert lanzo
`
    },
    hints: [
      { level: 1, text: "En test_transferencia_ok comprueba tanto b.saldo('Ana') == 7000 como b.saldo('Luis') == 5000." },
      { level: 2, text: "En test_saldo_insuficiente comprueba que se lance SaldoInsuficienteError y que los saldos queden intactos." },
      { level: 3, text: "En test_monto_invalido prueba un monto <= 0 verificando que se lance MontoInvalidoError." }
    ],
    tests: [
      {
        label: "Implementación sana de Mini Banco: todas las pruebas pasan",
        inputs: [],
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nassert len(fns) >= 3\nfor f in fns:\n    f()\nprint("OK", len(fns))`,
        expectedOutput: "OK 3"
      },
      {
        label: "Mutante 1 (oculta): transferir acredita destino sin debitar origen -> debe fallar",
        inputs: [],
        hidden: true,
        filesOverride: {
          "minibanco_core.py": `class ErrorBanco(Exception): pass\nclass MontoInvalidoError(ErrorBanco, ValueError): pass\nclass SaldoInsuficienteError(ErrorBanco, ValueError): pass\nclass CuentaBancaria:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular; self._saldo = saldo\n    @property\n    def saldo(self): return self._saldo\n    def depositar(self, m):\n        if m <= 0: raise MontoInvalidoError()\n        self._saldo += m\n    def retirar(self, m):\n        if m <= 0: raise MontoInvalidoError()\n        if m > self._saldo: raise SaldoInsuficienteError()\n        self._saldo -= m\nclass MiniBanco:\n    def __init__(self): self._cuentas = {}\n    def abrir_cuenta(self, c): self._cuentas[c.titular] = c\n    def saldo(self, t): return self._cuentas[t].saldo\n    def transferir(self, o, d, m): self._cuentas[d].depositar(m)\n`
        },
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nfallo = False\nfor f in fns:\n    try:\n        f()\n    except AssertionError:\n        fallo = True\nprint("MUTANTE_ATRAPADO" if fallo else "MUTANTE_ESCAPO")`,
        expectedOutput: "MUTANTE_ATRAPADO"
      },
      {
        label: "Mutante 2 (oculta): retirar permite saldo negativo sin SaldoInsuficienteError -> debe fallar",
        inputs: [],
        hidden: true,
        filesOverride: {
          "minibanco_core.py": `class ErrorBanco(Exception): pass\nclass MontoInvalidoError(ErrorBanco, ValueError): pass\nclass SaldoInsuficienteError(ErrorBanco, ValueError): pass\nclass CuentaBancaria:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular; self._saldo = saldo\n    @property\n    def saldo(self): return self._saldo\n    def depositar(self, m):\n        if m <= 0: raise MontoInvalidoError()\n        self._saldo += m\n    def retirar(self, m):\n        if m <= 0: raise MontoInvalidoError()\n        self._saldo -= m\nclass MiniBanco:\n    def __init__(self): self._cuentas = {}\n    def abrir_cuenta(self, c): self._cuentas[c.titular] = c\n    def saldo(self, t): return self._cuentas[t].saldo\n    def transferir(self, o, d, m): self._cuentas[o].retirar(m); self._cuentas[d].depositar(m)\n`
        },
        appendCode: `fns = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]\nfallo = False\nfor f in fns:\n    try:\n        f()\n    except AssertionError:\n        fallo = True\nprint("MUTANTE_ATRAPADO" if fallo else "MUTANTE_ESCAPO")`,
        expectedOutput: "MUTANTE_ATRAPADO"
      }
    ],
    astChecks: [
      { requireMinTestMethods: 3, message: "Define al menos 3 funciones `test_*`." },
      { forbidEmptyTests: true, message: "Ninguna función `test_*` puede estar vacía." },
      { forbidTrivialAsserts: true, message: "No uses `assert True`." },
      { requireCalls: ["crear_banco"], message: "Usa la función fábrica `crear_banco()` para aislar cada prueba." }
    ]
  },

  "ej-e16-1": {
    id: "ej-e16-1",
    level: 1,
    title: "Ejercicio E16.1 (Nivel 1): Contar comparaciones O(n) vs O(n²)",
    description: "Implementa dos funciones deterministas sobre listas de códigos de boleta: <code>contar_busqueda_lineal(datos, objetivo)</code> devuelve <code>(encontrado, comparaciones)</code> contando cuántas comparaciones <code>elemento == objetivo</code> ejecuta hasta encontrarlo o terminar; y <code>contar_pares_duplicados(datos)</code> cuenta cuántos pares <code>(i, j)</code> con <code>i &lt; j</code> tienen el mismo valor, devolviendo <code>(duplicados, comparaciones)</code>.",    filename: "ej_e16_1.py",
    starterCode: `def contar_busqueda_lineal(datos, objetivo):
    # Recorre datos y cuenta cada comparacion elemento == objetivo
    pass


def contar_pares_duplicados(datos):
    # Recorre pares (i, j) con i < j y devuelve (duplicados, comparaciones)
    pass
`,
    solution: `def contar_busqueda_lineal(datos, objetivo):
    comparaciones = 0
    for valor in datos:
        comparaciones += 1
        if valor == objetivo:
            return (True, comparaciones)
    return (False, comparaciones)


def contar_pares_duplicados(datos):
    comparaciones = 0
    duplicados = 0
    n = len(datos)
    for i in range(n):
        for j in range(i + 1, n):
            comparaciones += 1
            if datos[i] == datos[j]:
                duplicados += 1
    return (duplicados, comparaciones)
`,
    hints: [{"level": 1, "text": "En `contar_busqueda_lineal`, incrementa `comparaciones += 1` antes del `if valor == objetivo` y retorna `(True, comparaciones)` apenas lo encuentres."}, {"level": 2, "text": "En `contar_pares_duplicados`, usa dos bucles anidados: `for i in range(len(datos)):` y `for j in range(i + 1, len(datos)):`."}, {"level": 3, "text": "Para `n` elementos, el doble bucle ejecuta exactamente `n * (n - 1) // 2` comparaciones (crecimiento O(n²))."}],
    tests: [
      { label: "Caso típico: búsqueda encontrada y pares con duplicados", inputs: [], appendCode: `print(contar_busqueda_lineal([101, 205, 309, 412], 309))
print(contar_pares_duplicados([10, 20, 10, 30, 20]))`, expectedOutput: "(True, 3)\n(2, 10)" },
      { label: "Caso borde: lista vacía y objetivo ausente", inputs: [], appendCode: `print(contar_busqueda_lineal([], 5))
print(contar_busqueda_lineal([1, 2, 3], 9))
print(contar_pares_duplicados([]))`, expectedOutput: "(False, 0)\n(False, 3)\n(0, 0)" },
      { label: "Crecimiento cuadrático n=20 (oculto)", inputs: [], hidden: true, appendCode: `dup, ops = contar_pares_duplicados(list(range(20)))
print(dup, ops)
print(contar_busqueda_lineal(list(range(50)), 49))`, expectedOutput: "0 190\n(True, 50)" },
    ],
    astChecks: [{"requireDefs": ["contar_busqueda_lineal", "contar_pares_duplicados"], "message": "Define ambas funciones solicitadas"}, {"requireLoops": ["for"], "message": "Usa bucles for para recorrer los datos"}, {"forbidConstReturn": true, "message": "Calcula el resultado dinámicamente"}],
  },
  "ej-e16-2": {
    id: "ej-e16-2",
    level: 2,
    title: "Ejercicio E16.2 (Nivel 2): Clasificar razón de crecimiento Big-O",
    description: "Implementa <code>clasificar_crecimiento(ops_n, ops_2n)</code> que recibe el conteo de operaciones para tamaño <code>n</code> y para tamaño <code>2n</code> (<code>ops_n &gt; 0</code>). Devuelve <code>'O(1)'</code> si <code>razon &lt;= 1.25</code>, <code>'O(log n)'</code> si <code>ops_2n - ops_n &lt;= 2</code> y <code>razon &lt;= 1.6</code>, <code>'O(n)'</code> si <code>razon &lt;= 2.3</code>, <code>'O(n log n)'</code> si <code>razon &lt;= 3.0</code>, <code>'O(n^2)'</code> si <code>razon &lt;= 5.0</code>, y <code>'O(2^n)'</code> en caso contrario. Si <code>ops_n &lt;= 0</code> o <code>ops_2n &lt; 0</code>, lanza <code>ValueError</code>.",    filename: "ej_e16_2.py",
    starterCode: `def clasificar_crecimiento(ops_n, ops_2n):
    # Valida ops_n > 0 y ops_2n >= 0, calcula razon = ops_2n / ops_n y clasifica
    pass
`,
    solution: `def clasificar_crecimiento(ops_n, ops_2n):
    if ops_n <= 0 or ops_2n < 0:
        raise ValueError("Los conteos de operaciones deben ser validos")
    razon = ops_2n / ops_n
    if ops_2n > ops_n and (ops_2n - ops_n) <= 2 and razon <= 1.6:
        return "O(log n)"
    if razon <= 1.25:
        return "O(1)"
    if razon <= 2.3:
        return "O(n)"
    if razon <= 3.0:
        return "O(n log n)"
    if razon <= 5.0:
        return "O(n^2)"
    return "O(2^n)"
`,
    hints: [{"level": 1, "text": "Primero valida `if ops_n <= 0 or ops_2n < 0: raise ValueError(...)`."}, {"level": 2, "text": "Calcula `razon = ops_2n / ops_n` y evalúa los umbrales en orden ascendente: O(1), O(log n), O(n), O(n log n), O(n^2) y O(2^n)."}, {"level": 3, "text": "Para O(log n) verifica `(ops_2n - ops_n) <= 2 and razon <= 1.6` antes de O(n)."}],
    tests: [
      { label: "Casos típicos de cada clase Big-O", inputs: [], appendCode: `print(clasificar_crecimiento(10, 10))
print(clasificar_crecimiento(100, 200))
print(clasificar_crecimiento(100, 400))
print(clasificar_crecimiento(100, 1000))`, expectedOutput: "O(1)\nO(n)\nO(n^2)\nO(2^n)" },
      { label: "Casos borde: O(log n), O(n log n) y ValueError", inputs: [], appendCode: `print(clasificar_crecimiento(4, 5))
print(clasificar_crecimiento(100, 250))
try:
    clasificar_crecimiento(0, 10)
    print('NO_ERR')
except ValueError:
    print('VALUE_ERROR')`, expectedOutput: "O(log n)\nO(n log n)\nVALUE_ERROR" },
      { label: "Verificación de fronteras y negativos (oculto)", inputs: [], hidden: true, appendCode: `print(clasificar_crecimiento(100, 125))
print(clasificar_crecimiento(100, 230))
try:
    clasificar_crecimiento(10, -1)
except ValueError:
    print('NEG_OK')`, expectedOutput: "O(1)\nO(n)\nNEG_OK" },
    ],
    astChecks: [{"requireDefs": ["clasificar_crecimiento"], "message": "Define clasificar_crecimiento(ops_n, ops_2n)"}, {"requireRaise": true, "message": "Lanza ValueError para conteos inválidos"}, {"requireIf": true, "message": "Usa condicionales para clasificar la razón"}],
  },
  "ej-e16-3": {
    id: "ej-e16-3",
    level: 1,
    title: "Ejercicio E16.3 (Nivel 1): Paréntesis balanceados con pila",
    description: "Implementa <code>esta_balanceado(expresion)</code> usando una pila (lista con <code>append</code> y <code>pop</code>) que verifique si los delimitadores <code>()</code>, <code>[]</code> y <code>{}</code> están correctamente balanceados y anidados, ignorando cualquier otro carácter (letras, números, operadores).",    filename: "ej_e16_3.py",
    starterCode: `def esta_balanceado(expresion):
    # Usa una pila para validar (), [] y {} ignorando otros caracteres
    pass
`,
    solution: `def esta_balanceado(expresion):
    pares = {")": "(", "]": "[", "}": "{"}
    aperturas = set(pares.values())
    pila = []
    for ch in expresion:
        if ch in aperturas:
            pila.append(ch)
        elif ch in pares:
            if not pila or pila.pop() != pares[ch]:
                return False
    return len(pila) == 0
`,
    hints: [{"level": 1, "text": "Crea un diccionario `pares = {')': '(', ']': '[', '}': '{'}` y una lista `pila = []`."}, {"level": 2, "text": "Cuando veas un símbolo de apertura, haz `pila.append(ch)`. Cuando veas uno de cierre, comprueba que la pila no esté vacía y que `pila.pop() == pares[ch]`."}, {"level": 3, "text": "Al terminar el recorrido, la expresión solo está balanceada si `len(pila) == 0`."}],
    tests: [
      { label: "Expresiones válidas e inválidas típicas", inputs: [], appendCode: `print(esta_balanceado('({[1 + 2] * 3})'))
print(esta_balanceado('([)]'))
print(esta_balanceado('((()'))`, expectedOutput: "True\nFalse\nFalse" },
      { label: "Casos borde: cadena vacía y cierre sin apertura", inputs: [], appendCode: `print(esta_balanceado(''))
print(esta_balanceado(']'))
print(esta_balanceado('solo texto 123'))`, expectedOutput: "True\nFalse\nTrue" },
      { label: "Anidamiento profundo y cruces (oculto)", inputs: [], hidden: true, appendCode: `print(esta_balanceado('{' * 20 + '}' * 20))
print(esta_balanceado('{[()]}([])'))
print(esta_balanceado('(()))'))`, expectedOutput: "True\nTrue\nFalse" },
    ],
    astChecks: [{"requireDefs": ["esta_balanceado"], "message": "Define esta_balanceado(expresion)"}, {"requireLoops": ["for"], "message": "Recorre la expresión con un bucle for"}, {"requireCalls": ["append", "pop"], "message": "Usa operaciones de pila append y pop"}, {"forbidConstReturn": true, "message": "No devuelvas un valor constante"}],
  },
  "ej-e16-4": {
    id: "ej-e16-4",
    level: 2,
    title: "Ejercicio E16.4 (Nivel 2): Cola FIFO manual en O(1) sin deque",
    description: "Implementa una clase <code>NodoCola</code> (<code>valor</code>, <code>siguiente=None</code>) y una clase <code>ColaAtencion</code> desde cero (sin importar <code>collections</code> ni usar <code>deque</code> ni <code>pop(0)</code>). Debe ofrecer <code>encolar(valor)</code> en O(1), <code>desencolar()</code> en O(1) (lanzando <code>IndexError</code> si está vacía), <code>frente()</code> (lanzando <code>IndexError</code> si está vacía), <code>esta_vacia()</code> y <code>__len__()</code>.",    filename: "ej_e16_4.py",
    starterCode: `class NodoCola:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class ColaAtencion:
    def __init__(self):
        # Mantener cabeza, cola y tamano para O(1)
        pass

    def encolar(self, valor):
        pass

    def desencolar(self):
        pass

    def frente(self):
        pass

    def esta_vacia(self):
        pass

    def __len__(self):
        pass
`,
    solution: `class NodoCola:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class ColaAtencion:
    def __init__(self):
        self._cabeza = None
        self._cola = None
        self._tamano = 0

    def encolar(self, valor):
        nuevo = NodoCola(valor)
        if self._cola is None:
            self._cabeza = nuevo
            self._cola = nuevo
        else:
            self._cola.siguiente = nuevo
            self._cola = nuevo
        self._tamano += 1

    def desencolar(self):
        if self._cabeza is None:
            raise IndexError("Cola vacia")
        valor = self._cabeza.valor
        self._cabeza = self._cabeza.siguiente
        if self._cabeza is None:
            self._cola = None
        self._tamano -= 1
        return valor

    def frente(self):
        if self._cabeza is None:
            raise IndexError("Cola vacia")
        return self._cabeza.valor

    def esta_vacia(self):
        return self._tamano == 0

    def __len__(self):
        return self._tamano
`,
    hints: [{"level": 1, "text": "Guarda `self._cabeza`, `self._cola` y `self._tamano = 0` en `__init__`."}, {"level": 2, "text": "Al encolar cuando `self._cola is None`, ambos punteros (`_cabeza` y `_cola`) apuntan al nuevo nodo."}, {"level": 3, "text": "Al desencolar el último nodo (`self._cabeza` pasa a `None`), no olvides asignar `self._cola = None` también."}],
    tests: [
      { label: "Orden FIFO en ventanilla y longitud", inputs: [], appendCode: `c = ColaAtencion()
c.encolar('T-01')
c.encolar('T-02')
c.encolar('T-03')
print(len(c), c.frente(), c.desencolar(), c.desencolar(), len(c))`, expectedOutput: "3 T-01 T-01 T-02 1" },
      { label: "Vaciado completo, re-encolado e IndexError", inputs: [], appendCode: `c = ColaAtencion()
try:
    c.desencolar()
    print('NO_ERR')
except IndexError:
    print('INDEX_ERR')
c.encolar('A')
print(c.desencolar(), c.esta_vacia())
c.encolar('B')
print(c.frente(), len(c))`, expectedOutput: "INDEX_ERR\nA True\nB 1" },
      { label: "Cola grande de 2000 turnos (oculto)", inputs: [], hidden: true, appendCode: `c = ColaAtencion()
for i in range(2000):
    c.encolar(i)
salida = [c.desencolar() for _ in range(2000)]
print(salida[0], salida[-1], c.esta_vacia(), len(c))`, expectedOutput: "0 1999 True 0" },
    ],
    astChecks: [{"requireClasses": ["NodoCola", "ColaAtencion"], "message": "Define NodoCola y ColaAtencion"}, {"forbidImports": ["collections"], "message": "Implementa la cola manualmente sin importar collections"}, {"forbidCalls": ["deque"], "message": "No uses deque; implementa la cola con nodos"}, {"requireRaise": true, "message": "Lanza IndexError al desencolar o consultar una cola vacía"}],
  },
  "ej-e16-5": {
    id: "ej-e16-5",
    level: 2,
    title: "Ejercicio E16.5 (Nivel 2): Lista enlazada simple completa",
    description: "Implementa <code>Nodo</code> (<code>valor</code>, <code>siguiente=None</code>) y <code>ListaEnlazada</code> con <code>agregar_inicio(valor)</code>, <code>agregar_final(valor)</code>, <code>buscar(valor)</code> (devuelve <code>True</code>/<code>False</code>), <code>eliminar(valor)</code> (elimina la primera aparición y devuelve <code>True</code> si la borró o <code>False</code> si no existía) y <code>a_lista()</code> (devuelve una lista Python con los valores en orden).",    filename: "ej_e16_5.py",
    starterCode: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class ListaEnlazada:
    def __init__(self):
        self.cabeza = None

    def agregar_inicio(self, valor):
        pass

    def agregar_final(self, valor):
        pass

    def buscar(self, valor):
        pass

    def eliminar(self, valor):
        pass

    def a_lista(self):
        pass
`,
    solution: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class ListaEnlazada:
    def __init__(self):
        self.cabeza = None

    def agregar_inicio(self, valor):
        self.cabeza = Nodo(valor, self.cabeza)

    def agregar_final(self, valor):
        nuevo = Nodo(valor)
        if self.cabeza is None:
            self.cabeza = nuevo
            return
        actual = self.cabeza
        while actual.siguiente is not None:
            actual = actual.siguiente
        actual.siguiente = nuevo

    def buscar(self, valor):
        actual = self.cabeza
        while actual is not None:
            if actual.valor == valor:
                return True
            actual = actual.siguiente
        return False

    def eliminar(self, valor):
        if self.cabeza is None:
            return False
        if self.cabeza.valor == valor:
            self.cabeza = self.cabeza.siguiente
            return True
        actual = self.cabeza
        while actual.siguiente is not None:
            if actual.siguiente.valor == valor:
                actual.siguiente = actual.siguiente.siguiente
                return True
            actual = actual.siguiente
        return False

    def a_lista(self):
        res = []
        actual = self.cabeza
        while actual is not None:
            res.append(actual.valor)
            actual = actual.siguiente
        return res
`,
    hints: [{"level": 1, "text": "En `agregar_inicio(valor)`, basta una línea: `self.cabeza = Nodo(valor, self.cabeza)`."}, {"level": 2, "text": "En `eliminar(valor)`, trata primero los casos `self.cabeza is None` y `self.cabeza.valor == valor` antes del bucle `while actual.siguiente is not None`."}, {"level": 3, "text": "En `a_lista()`, recorre con `actual = self.cabeza` mientras `actual is not None` acumulando `actual.valor`."}],
    tests: [
      { label: "Inserciones al inicio y final, búsqueda y eliminación", inputs: [], appendCode: `le = ListaEnlazada()
le.agregar_final(20)
le.agregar_inicio(10)
le.agregar_final(30)
print(le.a_lista(), le.buscar(20), le.buscar(99))
print(le.eliminar(20), le.a_lista())`, expectedOutput: "[10, 20, 30] True False\nTrue [10, 30]" },
      { label: "Casos borde: eliminar cabeza, último y lista vacía", inputs: [], appendCode: `le = ListaEnlazada()
print(le.eliminar(1), le.a_lista())
le.agregar_final(5)
print(le.eliminar(5), le.a_lista())
le.agregar_final(7)
le.agregar_final(8)
print(le.eliminar(99), le.eliminar(8), le.a_lista())`, expectedOutput: "False []\nTrue []\nFalse True [7]" },
      { label: "Eliminar solo primera ocurrencia en duplicados (oculto)", inputs: [], hidden: true, appendCode: `le = ListaEnlazada()
for v in [4, 5, 4, 6]:
    le.agregar_final(v)
print(le.eliminar(4), le.a_lista())
print(le.eliminar(4), le.a_lista())`, expectedOutput: "True [5, 4, 6]\nTrue [5, 6]" },
    ],
    astChecks: [{"requireClasses": ["Nodo", "ListaEnlazada"], "message": "Define las clases Nodo y ListaEnlazada"}, {"requireLoops": ["while"], "message": "Recorre los nodos con bucles while"}, {"forbidConstReturn": true, "message": "Implementa la lógica real sobre los nodos"}],
  },
  "ej-e16-6": {
    id: "ej-e16-6",
    level: 1,
    title: "Ejercicio E16.6 (Nivel 1): Frecuencia de palabras con tabla hash",
    description: "Implementa <code>top_palabras(texto, k)</code> usando una tabla hash (<code>dict</code>) para contar palabras (convertidas a minúsculas y separadas por espacios, limpiando signos <code>.,;:!?</code>) y devolver una lista de las <code>k</code> tuplas <code>(palabra, frecuencia)</code> más frecuentes, desempatando alfabéticamente por palabra. Si <code>k &lt;= 0</code> o el texto está vacío, devuelve <code>[]</code>.",    filename: "ej_e16_6.py",
    starterCode: `def top_palabras(texto, k):
    # Cuenta frecuencias en un diccionario y devuelve las k mas frecuentes
    pass
`,
    solution: `def top_palabras(texto, k):
    if k <= 0 or not texto.strip():
        return []
    conteo = {}
    for bruto in texto.lower().split():
        palabra = bruto.strip(".,;:!?")
        if palabra:
            conteo[palabra] = conteo.get(palabra, 0) + 1
    ordenado = sorted(conteo.items(), key=lambda par: (-par[1], par[0]))
    return ordenado[:k]
`,
    hints: [{"level": 1, "text": "Normaliza con `texto.lower().split()` y limpia cada palabra con `.strip('.,;:!?')`."}, {"level": 2, "text": "Acumula frecuencias en un diccionario `conteo[p] = conteo.get(p, 0) + 1` en O(n)."}, {"level": 3, "text": "Ordena `conteo.items()` con `key=lambda par: (-par[1], par[0])` y retorna `[:k]`."}],
    tests: [
      { label: "Conteo con desempate alfabético", inputs: [], appendCode: `print(top_palabras('Sol, luna, sol! mar luna sol.', 2))`, expectedOutput: "[('sol', 3), ('luna', 2)]" },
      { label: "Casos borde: texto vacío, k=0 y k mayor que vocabulario", inputs: [], appendCode: `print(top_palabras('', 3))
print(top_palabras('uno dos', 0))
print(top_palabras('cafe te cafe', 10))`, expectedOutput: "[]\n[]\n[('cafe', 2), ('te', 1)]" },
      { label: "Empate exacto de frecuencias (oculto)", inputs: [], hidden: true, appendCode: `print(top_palabras('lima bogota quito lima bogota quito', 2))`, expectedOutput: "[('bogota', 2), ('lima', 2)]" },
    ],
    astChecks: [{"requireDefs": ["top_palabras"], "message": "Define top_palabras(texto, k)"}, {"requireDicts": true, "message": "Usa un diccionario (tabla hash) para contar frecuencias"}, {"requireLoops": ["for"], "message": "Recorre las palabras con un bucle for"}],
  },
  "ej-m16-3-2": {
    id: "ej-m16-3-2",
    level: 2,
    title: "Ejercicio M16.3.2 (Nivel 2): Tabla hash propia con encadenamiento y Top-K con heap",
    description: "Implementa <code>TablaHashSimple(capacidad=8)</code> con <code>poner(clave, valor)</code> (actualiza si la clave existe o agrega al cubeta <code>hash(clave) % capacidad</code>), <code>obtener(clave)</code> (lanza <code>KeyError</code> si no existe) y <code>cantidad()</code>. Además implementa <code>k_mayores_heap(numeros, k)</code> usando <code>heapq</code> para devolver los <code>k</code> números mayores en orden descendente (devuelve <code>[]</code> si <code>k &lt;= 0</code>).",    filename: "ej_m16_3_2.py",
    starterCode: `import heapq


class TablaHashSimple:
    def __init__(self, capacidad=8):
        self._capacidad = capacidad
        self._cubetas = [[] for _ in range(capacidad)]
        self._total = 0

    def poner(self, clave, valor):
        pass

    def obtener(self, clave):
        pass

    def cantidad(self):
        pass


def k_mayores_heap(numeros, k):
    # Usa un min-heap de tamano k con heapq
    pass
`,
    solution: `import heapq


class TablaHashSimple:
    def __init__(self, capacidad=8):
        self._capacidad = capacidad
        self._cubetas = [[] for _ in range(capacidad)]
        self._total = 0

    def _indice(self, clave):
        return hash(clave) % self._capacidad

    def poner(self, clave, valor):
        cubeta = self._cubetas[self._indice(clave)]
        for i, (k, _) in enumerate(cubeta):
            if k == clave:
                cubeta[i] = (clave, valor)
                return
        cubeta.append((clave, valor))
        self._total += 1

    def obtener(self, clave):
        cubeta = self._cubetas[self._indice(clave)]
        for k, v in cubeta:
            if k == clave:
                return v
        raise KeyError(clave)

    def cantidad(self):
        return self._total


def k_mayores_heap(numeros, k):
    if k <= 0:
        return []
    heap = []
    for num in numeros:
        if len(heap) < k:
            heapq.heappush(heap, num)
        elif num > heap[0]:
            heapq.heapreplace(heap, num)
    return sorted(heap, reverse=True)
`,
    hints: [{"level": 1, "text": "En `TablaHashSimple`, calcula el cubeta con `idx = hash(clave) % self._capacidad` y recorre `self._cubetas[idx]` buscando `(k, v)`."}, {"level": 2, "text": "Si la clave ya existía en el cubeta, reemplaza el valor sin incrementar `self._total`."}, {"level": 3, "text": "Para `k_mayores_heap`, mantén un min-heap de a lo sumo `k` elementos con `heapq.heappush` y `heapq.heapreplace`, y devuelve `sorted(heap, reverse=True)`."}],
    tests: [
      { label: "Inserción, actualización, colisiones y KeyError", inputs: [], appendCode: `th = TablaHashSimple(2)
th.poner('CL-1', 100)
th.poner('CL-2', 200)
th.poner('CL-3', 300)
th.poner('CL-1', 150)
print(th.obtener('CL-1'), th.obtener('CL-3'), th.cantidad())
try:
    th.obtener('NO')
except KeyError:
    print('KEY_ERR')`, expectedOutput: "150 300 3\nKEY_ERR" },
      { label: "Top-K con heap en casos típicos y borde", inputs: [], appendCode: `print(k_mayores_heap([15, 3, 90, 42, 90, 7], 3))
print(k_mayores_heap([5, 1], 0))
print(k_mayores_heap([], 4))`, expectedOutput: "[90, 90, 42]\n[]\n[]" },
      { label: "Flujo grande en heap y colisiones en capacidad 1 (oculto)", inputs: [], hidden: true, appendCode: `th = TablaHashSimple(1)
for i in range(15):
    th.poner(f'k{i}', i * 10)
print(th.obtener('k14'), th.cantidad())
print(k_mayores_heap(list(range(500)), 4))`, expectedOutput: "140 15\n[499, 498, 497, 496]" },
    ],
    astChecks: [{"requireClasses": ["TablaHashSimple"], "message": "Define la clase TablaHashSimple"}, {"requireDefs": ["k_mayores_heap"], "message": "Define k_mayores_heap(numeros, k)"}, {"requireImports": ["heapq"], "message": "Importa heapq para resolver k_mayores_heap"}, {"requireRaise": true, "message": "Lanza KeyError cuando la clave no existe"}],
  },
  "ej-e16-7": {
    id: "ej-e16-7",
    level: 1,
    title: "Ejercicio E16.7 (Nivel 1): Búsqueda binaria O(log n) sin bisect",
    description: "Implementa <code>busqueda_binaria(lista, objetivo)</code> de forma iterativa sin usar el módulo <code>bisect</code>. Debe devolver el índice donde aparece <code>objetivo</code> en la lista ordenada <code>lista</code>, o <code>-1</code> si no existe. El juez verifica mediante una lista instrumentada que el número de accesos sea O(log n).",    filename: "ej_e16_7.py",
    starterCode: `def busqueda_binaria(lista, objetivo):
    # Implementa busqueda binaria iterativa sin usar bisect
    pass
`,
    solution: `def busqueda_binaria(lista, objetivo):
    izq = 0
    der = len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        valor = lista[medio]
        if valor == objetivo:
            return medio
        if valor < objetivo:
            izq = medio + 1
        else:
            der = medio - 1
    return -1
`,
    hints: [{"level": 1, "text": "Inicializa `izq = 0` y `der = len(lista) - 1`, y usa el bucle `while izq <= der:`."}, {"level": 2, "text": "Calcula `medio = (izq + der) // 2` y guarda `valor = lista[medio]` en una variable para leer la posición solo una vez por iteración."}, {"level": 3, "text": "Actualiza `izq = medio + 1` si `valor < objetivo`, o `der = medio - 1` si `valor > objetivo`."}],
    tests: [
      { label: "Búsqueda en inicio, medio, fin y ausente", inputs: [], appendCode: `arr = [5, 12, 23, 34, 45, 56, 67]
print(busqueda_binaria(arr, 5), busqueda_binaria(arr, 34), busqueda_binaria(arr, 67), busqueda_binaria(arr, 40))`, expectedOutput: "0 3 6 -1" },
      { label: "Casos borde: lista vacía y un solo elemento", inputs: [], appendCode: `print(busqueda_binaria([], 10))
print(busqueda_binaria([42], 42))
print(busqueda_binaria([42], 7))`, expectedOutput: "-1\n0\n-1" },
      { label: "Verificación determinista O(log n) con ListaContada (oculto)", inputs: [], hidden: true, appendCode: `class ListaContada:
    def __init__(self, datos):
        self._d = datos
        self.accesos = 0
    def __len__(self):
        return len(self._d)
    def __getitem__(self, i):
        self.accesos += 1
        return self._d[i]

lc = ListaContada(list(range(0, 20000, 2)))
idx = busqueda_binaria(lc, 19998)
print(idx, lc.accesos <= 35)
lc2 = ListaContada(list(range(0, 20000, 2)))
idx2 = busqueda_binaria(lc2, 19999)
print(idx2, lc2.accesos <= 35)`, expectedOutput: "9999 True\n-1 True" },
    ],
    astChecks: [{"requireDefs": ["busqueda_binaria"], "message": "Define busqueda_binaria(lista, objetivo)"}, {"requireLoops": ["while"], "message": "Usa un bucle while para dividir el intervalo"}, {"forbidImports": ["bisect"], "message": "Implementa la búsqueda binaria manualmente sin bisect"}, {"forbidConstReturn": true, "message": "Calcula el índice dinámicamente"}],
  },
  "ej-e16-8": {
    id: "ej-e16-8",
    level: 2,
    title: "Ejercicio E16.8 (Nivel 2): Ordenamiento por inserción manual",
    description: "Implementa <code>ordenar_insercion(lista)</code> devolviendo una **nueva** lista ordenada ascendentemente mediante Insertion Sort, sin modificar la lista original y sin usar <code>sorted()</code> ni <code>.sort()</code>.",    filename: "ej_e16_8.py",
    starterCode: `def ordenar_insercion(lista):
    # Devuelve una nueva lista ordenada usando Insertion Sort (sin sorted ni .sort)
    pass
`,
    solution: `def ordenar_insercion(lista):
    copia = list(lista)
    for i in range(1, len(copia)):
        clave = copia[i]
        j = i - 1
        while j >= 0 and copia[j] > clave:
            copia[j + 1] = copia[j]
            j -= 1
        copia[j + 1] = clave
    return copia
`,
    hints: [{"level": 1, "text": "Comienza copiando la entrada con `copia = list(lista)` para no mutar el argumento original."}, {"level": 2, "text": "Para cada índice `i` desde `1` hasta `len(copia) - 1`, guarda `clave = copia[i]` y desplaza a la derecha los elementos mayores mientras `j >= 0 and copia[j] > clave`."}, {"level": 3, "text": "Inserta `clave` en `copia[j + 1]` y devuelve `copia` al final."}],
    tests: [
      { label: "Ordenamiento típico sin mutar la entrada", inputs: [], appendCode: `orig = [34, 8, 64, 51, 32, 21]
print(ordenar_insercion(orig))
print(orig)`, expectedOutput: "[8, 21, 32, 34, 51, 64]\n[34, 8, 64, 51, 32, 21]" },
      { label: "Casos borde: vacía, un elemento y duplicados negativos", inputs: [], appendCode: `print(ordenar_insercion([]))
print(ordenar_insercion([7]))
print(ordenar_insercion([3, -1, 3, 0, -1]))`, expectedOutput: "[]\n[7]\n[-1, -1, 0, 3, 3]" },
      { label: "Lista invertida (oculto)", inputs: [], hidden: true, appendCode: `print(ordenar_insercion(list(range(15, 0, -1))))`, expectedOutput: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]" },
    ],
    astChecks: [{"requireDefs": ["ordenar_insercion"], "message": "Define ordenar_insercion(lista)"}, {"requireLoops": ["for", "while"], "message": "Usa bucles for y while para Insertion Sort"}, {"forbidCalls": ["sorted", "sort"], "message": "Implementa el ordenamiento manualmente sin sorted() ni .sort()"}],
  },
  "ej-e16-9": {
    id: "ej-e16-9",
    level: 2,
    title: "Ejercicio E16.9 (Nivel 2): Merge Sort recursivo O(n log n)",
    description: "Implementa <code>merge_sort(lista)</code> devolviendo una nueva lista ordenada ascendentemente mediante dividir y conquistar (Merge Sort), sin usar <code>sorted()</code> ni <code>.sort()</code>.",    filename: "ej_e16_9.py",
    starterCode: `def merge_sort(lista):
    # Divide en dos mitades, ordena recursivamente y mezcla en O(n log n)
    pass
`,
    solution: `def merge_sort(lista):
    if len(lista) <= 1:
        return list(lista)
    medio = len(lista) // 2
    izq = merge_sort(lista[:medio])
    der = merge_sort(lista[medio:])
    mezcla = []
    i = 0
    j = 0
    while i < len(izq) and j < len(der):
        if izq[i] <= der[j]:
            mezcla.append(izq[i])
            i += 1
        else:
            mezcla.append(der[j])
            j += 1
    mezcla.extend(izq[i:])
    mezcla.extend(der[j:])
    return mezcla
`,
    hints: [{"level": 1, "text": "Caso base: si `len(lista) <= 1`, devuelve `list(lista)`."}, {"level": 2, "text": "Divide en `medio = len(lista) // 2`, ordena recursivamente `lista[:medio]` y `lista[medio:]`."}, {"level": 3, "text": "Mezcla ambas mitades con dos índices `i` y `j`, usando `<=` para mantener estabilidad, y agrega el remanente con `.extend(...)`."}],
    tests: [
      { label: "Ordenamiento típico con duplicados", inputs: [], appendCode: `print(merge_sort([38, 27, 43, 3, 9, 82, 10, 27]))`, expectedOutput: "[3, 9, 10, 27, 27, 38, 43, 82]" },
      { label: "Casos borde: vacía, un elemento y ya ordenada", inputs: [], appendCode: `print(merge_sort([]))
print(merge_sort([99]))
print(merge_sort([1, 2, 3, 4]))`, expectedOutput: "[]\n[99]\n[1, 2, 3, 4]" },
      { label: "Lista grande invertida de 200 elementos (oculto)", inputs: [], hidden: true, appendCode: `res = merge_sort(list(range(200, 0, -1)))
print(res[0], res[99], res[-1], len(res))`, expectedOutput: "1 100 200 200" },
    ],
    astChecks: [{"requireDefs": ["merge_sort"], "message": "Define merge_sort(lista)"}, {"requireDefCalled": ["merge_sort"], "message": "Llama recursivamente a merge_sort"}, {"forbidCalls": ["sorted", "sort"], "message": "Implementa Merge Sort manualmente sin sorted() ni .sort()"}],
  },
  "ej-e16-10": {
    id: "ej-e16-10",
    level: 2,
    title: "Ejercicio E16.10 (Nivel 2): Ordenamiento multicriterio estable (Timsort)",
    description: "Implementa <code>ordenar_movimientos(movimientos)</code> que recibe una lista de diccionarios con llaves <code>'fecha'</code> (ISO <code>'YYYY-MM-DD'</code>), <code>'monto'</code> (entero) y <code>'id'</code> (texto). Devuelve una nueva lista ordenada por <code>'fecha'</code> descendente (más reciente primero), luego <code>'monto'</code> descendente, y finalmente <code>'id'</code> ascendente, sin mutar la lista original.",    filename: "ej_e16_10.py",
    starterCode: `def ordenar_movimientos(movimientos):
    # Ordena por fecha desc, monto desc e id asc sin mutar la lista original
    pass
`,
    solution: `def ordenar_movimientos(movimientos):
    por_id = sorted(movimientos, key=lambda m: m["id"])
    por_monto = sorted(por_id, key=lambda m: m["monto"], reverse=True)
    return sorted(por_monto, key=lambda m: m["fecha"], reverse=True)
`,
    hints: [{"level": 1, "text": "Aprovecha la estabilidad de `sorted()` en Python (Timsort): ordena desde el criterio menos prioritario (`id` ascendente) hasta el más prioritario (`fecha` descendente)."}, {"level": 2, "text": "Primero `sorted(movimientos, key=lambda m: m['id'])`, luego por `monto` con `reverse=True`, y al final por `fecha` con `reverse=True`."}, {"level": 3, "text": "Como `sorted()` crea una lista nueva en cada paso, la lista original nunca se muta."}],
    tests: [
      { label: "Ordenamiento por fecha desc, monto desc e id asc", inputs: [], appendCode: `movs = [
    {"id": "M3", "fecha": "2026-05-10", "monto": 500},
    {"id": "M1", "fecha": "2026-05-10", "monto": 500},
    {"id": "M2", "fecha": "2026-05-10", "monto": 900},
    {"id": "M4", "fecha": "2026-05-12", "monto": 100},
]
print([m["id"] for m in ordenar_movimientos(movs)])
print([m["id"] for m in movs])`, expectedOutput: "['M4', 'M2', 'M1', 'M3']\n['M3', 'M1', 'M2', 'M4']" },
      { label: "Casos borde: lista vacía y un movimiento", inputs: [], appendCode: `print(ordenar_movimientos([]))
print(ordenar_movimientos([{'id': 'A', 'fecha': '2026-01-01', 'monto': 10}]))`, expectedOutput: "[]\n[{'id': 'A', 'fecha': '2026-01-01', 'monto': 10}]" },
      { label: "Empate total de fecha y monto (oculto)", inputs: [], hidden: true, appendCode: `movs = [
    {"id": "Z", "fecha": "2026-06-01", "monto": 250},
    {"id": "A", "fecha": "2026-06-01", "monto": 250},
    {"id": "M", "fecha": "2026-06-01", "monto": 250},
]
print([m["id"] for m in ordenar_movimientos(movs)])`, expectedOutput: "['A', 'M', 'Z']" },
    ],
    astChecks: [{"requireDefs": ["ordenar_movimientos"], "message": "Define ordenar_movimientos(movimientos)"}, {"requireCalls": ["sorted"], "message": "Usa sorted() para aprovechar la estabilidad de Timsort"}, {"requireLambda": true, "message": "Usa una función clave lambda para el criterio"}],
  },
  "ej-e16-11": {
    id: "ej-e16-11",
    level: 1,
    title: "Ejercicio E16.11 (Nivel 1): Insertar, buscar y recorrer in-order un BST",
    description: "Implementa <code>NodoBST</code> (<code>valor</code>, <code>izq=None</code>, <code>der=None</code>) y <code>ArbolBST</code> con <code>insertar(valor)</code> (ignora duplicados), <code>buscar(valor)</code> (<code>True</code>/<code>False</code>) e <code>inorden()</code> que devuelve una lista con los valores en orden ascendente.",    filename: "ej_e16_11.py",
    starterCode: `class NodoBST:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


class ArbolBST:
    def __init__(self):
        self.raiz = None

    def insertar(self, valor):
        pass

    def buscar(self, valor):
        pass

    def inorden(self):
        pass
`,
    solution: `class NodoBST:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


class ArbolBST:
    def __init__(self):
        self.raiz = None

    def insertar(self, valor):
        if self.raiz is None:
            self.raiz = NodoBST(valor)
            return
        actual = self.raiz
        while True:
            if valor == actual.valor:
                return
            if valor < actual.valor:
                if actual.izq is None:
                    actual.izq = NodoBST(valor)
                    return
                actual = actual.izq
            else:
                if actual.der is None:
                    actual.der = NodoBST(valor)
                    return
                actual = actual.der

    def buscar(self, valor):
        actual = self.raiz
        while actual is not None:
            if valor == actual.valor:
                return True
            actual = actual.izq if valor < actual.valor else actual.der
        return False

    def inorden(self):
        resultado = []
        def _visitar(nodo):
            if nodo is None:
                return
            _visitar(nodo.izq)
            resultado.append(nodo.valor)
            _visitar(nodo.der)
        _visitar(self.raiz)
        return resultado
`,
    hints: [{"level": 1, "text": "Si `self.raiz is None`, `insertar(valor)` crea `self.raiz = NodoBST(valor)`."}, {"level": 2, "text": "Para `buscar(valor)`, baja a `actual.izq` si `valor < actual.valor` y a `actual.der` si es mayor."}, {"level": 3, "text": "Para `inorden()`, define una función auxiliar recursiva que visite `nodo.izq`, agregue `nodo.valor` y luego visite `nodo.der`."}],
    tests: [
      { label: "Inserción, duplicados, búsqueda e inorden", inputs: [], appendCode: `a = ArbolBST()
for v in [50, 30, 70, 20, 40, 30, 80]:
    a.insertar(v)
print(a.inorden(), a.buscar(40), a.buscar(99))`, expectedOutput: "[20, 30, 40, 50, 70, 80] True False" },
      { label: "Casos borde: árbol vacío y un solo nodo", inputs: [], appendCode: `a = ArbolBST()
print(a.inorden(), a.buscar(10))
a.insertar(10)
print(a.inorden(), a.buscar(10))`, expectedOutput: "[] False\n[10] True" },
      { label: "Árbol sesgado a la derecha (oculto)", inputs: [], hidden: true, appendCode: `a = ArbolBST()
for v in [1, 2, 3, 4, 5]:
    a.insertar(v)
print(a.inorden(), a.buscar(5), a.buscar(0))`, expectedOutput: "[1, 2, 3, 4, 5] True False" },
    ],
    astChecks: [{"requireClasses": ["NodoBST", "ArbolBST"], "message": "Define NodoBST y ArbolBST"}, {"forbidCalls": ["sorted", "sort"], "message": "El recorrido inorden no debe usar sorted() ni .sort()"}],
  },
  "ej-e16-12": {
    id: "ej-e16-12",
    level: 2,
    title: "Ejercicio E16.12 (Nivel 2): Altura de un árbol binario",
    description: "Implementa <code>NodoArbol(valor, izq=None, der=None)</code> y la función recursiva <code>altura_arbol(nodo)</code> que devuelve la altura del árbol medida en número de niveles: <code>0</code> si <code>nodo is None</code>, <code>1</code> para una hoja, y <code>1 + max(altura_arbol(nodo.izq), altura_arbol(nodo.der))</code> en general.",    filename: "ej_e16_12.py",
    starterCode: `class NodoArbol:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def altura_arbol(nodo):
    # Calcula la altura recursivamente (0 si nodo es None)
    pass
`,
    solution: `class NodoArbol:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def altura_arbol(nodo):
    if nodo is None:
        return 0
    return 1 + max(altura_arbol(nodo.izq), altura_arbol(nodo.der))
`,
    hints: [{"level": 1, "text": "Caso base indispensable: `if nodo is None: return 0`."}, {"level": 2, "text": "Para cualquier otro nodo, calcula recursivamente la altura de `nodo.izq` y `nodo.der`."}, {"level": 3, "text": "Devuelve `1 + max(altura_arbol(nodo.izq), altura_arbol(nodo.der))`."}],
    tests: [
      { label: "Árbol asimétrico de altura 3", inputs: [], appendCode: `r = NodoArbol(10, NodoArbol(5, NodoArbol(2)), NodoArbol(15))
print(altura_arbol(r))`, expectedOutput: "3" },
      { label: "Casos borde: None y hoja única", inputs: [], appendCode: `print(altura_arbol(None), altura_arbol(NodoArbol(1)))`, expectedOutput: "0 1" },
      { label: "Cadena degenerada de 6 nodos (oculto)", inputs: [], hidden: true, appendCode: `n = None
for v in range(6):
    n = NodoArbol(v, None, n)
print(altura_arbol(n))`, expectedOutput: "6" },
    ],
    astChecks: [{"requireClasses": ["NodoArbol"], "message": "Define la clase NodoArbol"}, {"requireDefs": ["altura_arbol"], "message": "Define la función altura_arbol(nodo)"}, {"requireDefCalled": ["altura_arbol"], "message": "Llama recursivamente a altura_arbol"}],
  },
  "ej-e16-13": {
    id: "ej-e16-13",
    level: 2,
    title: "Ejercicio E16.13 (Nivel 2): Recorrido por niveles (BFS) en árbol",
    description: "Implementa <code>NodoNivel(valor, izq=None, der=None)</code> y <code>recorrido_por_niveles(raiz)</code> que devuelve una lista de listas, donde cada sublista contiene los valores de un nivel de izquierda a derecha. Si <code>raiz is None</code>, devuelve <code>[]</code>.",    filename: "ej_e16_13.py",
    starterCode: `from collections import deque


class NodoNivel:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def recorrido_por_niveles(raiz):
    # Recorre nivel por nivel con una cola y devuelve lista de listas
    pass
`,
    solution: `from collections import deque


class NodoNivel:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def recorrido_por_niveles(raiz):
    if raiz is None:
        return []
    niveles = []
    cola = deque([raiz])
    while cola:
        tam = len(cola)
        nivel = []
        for _ in range(tam):
            actual = cola.popleft()
            nivel.append(actual.valor)
            if actual.izq is not None:
                cola.append(actual.izq)
            if actual.der is not None:
                cola.append(actual.der)
        niveles.append(nivel)
    return niveles
`,
    hints: [{"level": 1, "text": "Si `raiz is None`, devuelve `[]` de inmediato."}, {"level": 2, "text": "En cada iteración del `while cola:`, guarda `tam = len(cola)` y procesa exactamente `tam` nodos para formar la sublista del nivel actual."}, {"level": 3, "text": "Agrega `actual.izq` y `actual.der` a `cola` solo si no son `None`."}],
    tests: [
      { label: "Árbol completo y parcial de 3 niveles", inputs: [], appendCode: `r = NodoNivel(10, NodoNivel(5, NodoNivel(2), NodoNivel(7)), NodoNivel(20, None, NodoNivel(30)))
print(recorrido_por_niveles(r))`, expectedOutput: "[[10], [5, 20], [2, 7, 30]]" },
      { label: "Casos borde: raíz None y un solo nodo", inputs: [], appendCode: `print(recorrido_por_niveles(None))
print(recorrido_por_niveles(NodoNivel(99)))`, expectedOutput: "[]\n[[99]]" },
      { label: "Árbol sesgado a la izquierda (oculto)", inputs: [], hidden: true, appendCode: `r = NodoNivel(1, NodoNivel(2, NodoNivel(3)))
print(recorrido_por_niveles(r))`, expectedOutput: "[[1], [2], [3]]" },
    ],
    astChecks: [{"requireClasses": ["NodoNivel"], "message": "Define la clase NodoNivel"}, {"requireDefs": ["recorrido_por_niveles"], "message": "Define recorrido_por_niveles(raiz)"}, {"requireLoops": ["while"], "message": "Usa un bucle while para BFS por niveles"}],
  },
  "ej-e16-14": {
    id: "ej-e16-14",
    level: 1,
    title: "Ejercicio E16.14 (Nivel 1): Construir lista de adyacencia",
    description: "Implementa <code>construir_grafo(aristas, dirigido=False)</code> que recibe una lista de tuplas <code>(u, v)</code> y devuelve un diccionario de adyacencia donde cada vértice mapea a la lista ordenada y sin duplicados de sus vecinos. Si <code>dirigido=False</code>, cada arista agrega conexión en ambos sentidos.",    filename: "ej_e16_14.py",
    starterCode: `def construir_grafo(aristas, dirigido=False):
    # Construye un diccionario {nodo: [vecinos ordenados sin duplicados]}
    pass
`,
    solution: `def construir_grafo(aristas, dirigido=False):
    adj = {}
    for u, v in aristas:
        adj.setdefault(u, set()).add(v)
        adj.setdefault(v, set())
        if not dirigido:
            adj[v].add(u)
    return {nodo: sorted(vecinos) for nodo, vecinos in adj.items()}
`,
    hints: [{"level": 1, "text": "Usa un conjunto temporal `set()` por nodo para evitar vecinos duplicados."}, {"level": 2, "text": "Asegúrate de registrar también el vértice destino `v` como clave en el diccionario (aunque en un grafo dirigido no tenga aristas salientes)."}, {"level": 3, "text": "Al final, convierte cada conjunto en una lista ordenada con `sorted(vecinos)`."}],
    tests: [
      { label: "Grafo no dirigido y dirigido", inputs: [], appendCode: `print(construir_grafo([('SCL', 'LIM'), ('SCL', 'BOG'), ('SCL', 'LIM')]))
print(construir_grafo([('A', 'B'), ('A', 'C')], dirigido=True))`, expectedOutput: "{'SCL': ['BOG', 'LIM'], 'LIM': ['SCL'], 'BOG': ['SCL']}\n{'A': ['B', 'C'], 'B': [], 'C': []}" },
      { label: "Caso borde: lista de aristas vacía", inputs: [], appendCode: `print(construir_grafo([]))`, expectedOutput: "{}" },
      { label: "Grafo dirigido con ciclo (oculto)", inputs: [], hidden: true, appendCode: `g = construir_grafo([('C1', 'C2'), ('C2', 'C3'), ('C3', 'C1')], dirigido=True)
print(g['C1'], g['C2'], g['C3'])`, expectedOutput: "['C2'] ['C3'] ['C1']" },
    ],
    astChecks: [{"requireDefs": ["construir_grafo"], "message": "Define construir_grafo(aristas, dirigido=False)"}, {"requireLoops": ["for"], "message": "Recorre las aristas con un bucle for"}, {"requireDicts": true, "message": "Usa un diccionario para la lista de adyacencia"}],
  },
  "ej-e16-15": {
    id: "ej-e16-15",
    level: 2,
    title: "Ejercicio E16.15 (Nivel 2): Camino más corto en saltos con BFS",
    description: "Implementa <code>camino_mas_corto(grafo, inicio, destino)</code> usando BFS sobre un diccionario de adyacencia <code>grafo</code>. Devuelve la lista de nodos del camino más corto desde <code>inicio</code> hasta <code>destino</code> (inclusive), o <code>None</code> si no existe camino o falta alguno de los nodos en el grafo.",    filename: "ej_e16_15.py",
    starterCode: `from collections import deque


def camino_mas_corto(grafo, inicio, destino):
    # Usa BFS con cola y conjunto de visitados para devolver el camino minimo o None
    pass
`,
    solution: `from collections import deque


def camino_mas_corto(grafo, inicio, destino):
    if inicio not in grafo or destino not in grafo:
        return None
    if inicio == destino:
        return [inicio]
    visitados = {inicio}
    cola = deque([(inicio, [inicio])])
    while cola:
        actual, camino = cola.popleft()
        for vecino in grafo.get(actual, []):
            if vecino == destino:
                return camino + [vecino]
            if vecino not in visitados:
                visitados.add(vecino)
                cola.append((vecino, camino + [vecino]))
    return None
`,
    hints: [{"level": 1, "text": "Verifica primero si `inicio not in grafo or destino not in grafo` (devuelve `None`) y si `inicio == destino` (devuelve `[inicio]`)."}, {"level": 2, "text": "Marca cada `vecino` en `visitados` en el momento exacto en que lo encolas para evitar ciclos y duplicados en la cola."}, {"level": 3, "text": "Guarda `(nodo, camino)` en la cola `deque` o un diccionario `padres` para reconstruir el camino."}],
    tests: [
      { label: "Ruta mínima con atajo en red de estaciones", inputs: [], appendCode: `g = {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D', 'E'], 'D': ['B', 'C', 'E'], 'E': ['C', 'D']}
print(camino_mas_corto(g, 'A', 'E'))`, expectedOutput: "['A', 'C', 'E']" },
      { label: "Casos borde: mismo nodo, desconectado y nodo ausente", inputs: [], appendCode: `g = {'A': ['B'], 'B': ['A'], 'Z': []}
print(camino_mas_corto(g, 'A', 'A'))
print(camino_mas_corto(g, 'A', 'Z'))
print(camino_mas_corto(g, 'A', 'X'))`, expectedOutput: "['A']\nNone\nNone" },
      { label: "Grafo con ciclos sin bucle infinito (oculto)", inputs: [], hidden: true, appendCode: `g = {'1': ['2'], '2': ['3', '1'], '3': ['1', '4'], '4': []}
print(camino_mas_corto(g, '1', '4'))
print(camino_mas_corto(g, '4', '1'))`, expectedOutput: "['1', '2', '3', '4']\nNone" },
    ],
    astChecks: [{"requireDefs": ["camino_mas_corto"], "message": "Define camino_mas_corto(grafo, inicio, destino)"}, {"requireLoops": ["while", "for"], "message": "Usa while y for para recorrer el grafo con BFS"}, {"requireSet": true, "message": "Usa un conjunto de visitados para evitar ciclos"}],
  },
  "ej-e16-16": {
    id: "ej-e16-16",
    level: 3,
    title: "Ejercicio E16.16 (Nivel 3): Contar islas en cuadrícula con DFS",
    description: "Implementa <code>contar_islas(mapa)</code> que recibe una matriz (lista de listas) de <code>'1'</code> (tierra) y <code>'0'</code> (agua) y devuelve la cantidad de islas conexas en 4 direcciones (arriba, abajo, izquierda, derecha), sin mutar la matriz original.",    filename: "ej_e16_16.py",
    starterCode: `def contar_islas(mapa):
    # Cuenta componentes conexas de '1' en 4 direcciones sin mutar mapa
    pass
`,
    solution: `def contar_islas(mapa):
    if not mapa or not mapa[0]:
        return 0
    filas = len(mapa)
    cols = len(mapa[0])
    visitados = set()
    islas = 0
    for f in range(filas):
        for c in range(cols):
            if mapa[f][c] == "1" and (f, c) not in visitados:
                islas += 1
                pila = [(f, c)]
                visitados.add((f, c))
                while pila:
                    rf, rc = pila.pop()
                    for df, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                        nf, nc = rf + df, rc + dc
                        if 0 <= nf < filas and 0 <= nc < cols and mapa[nf][nc] == "1" and (nf, nc) not in visitados:
                            visitados.add((nf, nc))
                            pila.append((nf, nc))
    return islas
`,
    hints: [{"level": 1, "text": "Usa un conjunto `visitados = set()` con tuplas `(fila, col)` para no modificar `mapa`."}, {"level": 2, "text": "Cuando encuentres `'1'` no visitado, incrementa `islas += 1` y lanza una DFS iterativa con una pila `[(f, c)]`."}, {"level": 3, "text": "Explora los 4 vecinos `(-1, 0), (1, 0), (0, -1), (0, 1)` verificando límites `0 <= nf < filas` y `0 <= nc < cols`."}],
    tests: [
      { label: "Mapa con 3 islas sin mutar entrada", inputs: [], appendCode: `m = [
    ["1", "1", "0", "0"],
    ["1", "0", "0", "1"],
    ["0", "0", "1", "0"],
]
print(contar_islas(m), m[0][0])`, expectedOutput: "3 1" },
      { label: "Casos borde: mapa vacío, solo agua y todo tierra", inputs: [], appendCode: `print(contar_islas([]))
print(contar_islas([['0', '0'], ['0', '0']]))
print(contar_islas([['1', '1'], ['1', '1']]))`, expectedOutput: "0\n0\n1" },
      { label: "Diagonales no conectan islas (oculto)", inputs: [], hidden: true, appendCode: `m = [['1', '0', '1'], ['0', '1', '0'], ['1', '0', '1']]
print(contar_islas(m))`, expectedOutput: "5" },
    ],
    astChecks: [{"requireDefs": ["contar_islas"], "message": "Define contar_islas(mapa)"}, {"requireLoops": ["for"], "message": "Recorre la cuadrícula con bucles for"}, {"requireSet": true, "message": "Usa un conjunto visitados para no mutar la matriz"}],
  },
  "ej-e16-20": {
    id: "ej-e16-20",
    level: 2,
    title: "Ejercicio E16.20 (Nivel 2): Escalera de n peldaños con DP manual",
    description: "Implementa <code>formas_escalera(n)</code> que calcula de cuántas formas distintas se puede subir una escalera de <code>n</code> peldaños dando pasos de <code>1</code> o <code>2</code> peldaños, usando Programación Dinámica manual (tabulación iterativa o diccionario <code>memo</code>), sin usar <code>functools.lru_cache</code> ni <code>cache</code>. Para <code>n = 0</code> devuelve <code>1</code>; si <code>n &lt; 0</code> lanza <code>ValueError</code>.",    filename: "ej_e16_20.py",
    starterCode: `def formas_escalera(n):
    # Calcula las formas de subir n peldanos (pasos 1 o 2) con DP manual
    pass
`,
    solution: `def formas_escalera(n):
    if n < 0:
        raise ValueError("n debe ser >= 0")
    if n <= 1:
        return 1
    anterior2 = 1
    anterior1 = 1
    for _ in range(2, n + 1):
        actual = anterior1 + anterior2
        anterior2 = anterior1
        anterior1 = actual
    return anterior1
`,
    hints: [{"level": 1, "text": "Valida `if n < 0: raise ValueError(...)` y trata el caso base `if n <= 1: return 1`."}, {"level": 2, "text": "Usa tabulación bottom-up con dos variables `anterior2, anterior1 = 1, 1` actualizadas en un bucle `for _ in range(2, n + 1)`."}, {"level": 3, "text": "Con DP iterativa, `formas_escalera(45)` se calcula en 44 sumas (O(n)) sin riesgo de explosión exponencial ni `RecursionError`."}],
    tests: [
      { label: "Casos pequeños verificables a mano", inputs: [], appendCode: `print([formas_escalera(i) for i in range(7)])`, expectedOutput: "[1, 1, 2, 3, 5, 8, 13]" },
      { label: "Caso borde negativo (ValueError)", inputs: [], appendCode: `try:
    formas_escalera(-2)
    print('NO_ERR')
except ValueError:
    print('VALUE_ERROR')`, expectedOutput: "VALUE_ERROR" },
      { label: "Entrada grande n=45 que rechaza recursión ingenua (oculto)", inputs: [], hidden: true, appendCode: `print(formas_escalera(45))`, expectedOutput: "1836311903" },
    ],
    astChecks: [{"requireDefs": ["formas_escalera"], "message": "Define formas_escalera(n)"}, {"forbidImports": ["functools"], "message": "Implementa DP manualmente sin functools"}, {"forbidDecorators": ["lru_cache", "cache"], "message": "No uses lru_cache ni cache; implementa tu propia DP"}, {"requireRaise": true, "message": "Lanza ValueError si n < 0"}],
  },
  "ej-m16-7-2": {
    id: "ej-m16-7-2",
    level: 3,
    title: "Ejercicio M16.7.2 (Nivel 3): Cambio mínimo de monedas (DP tabulación)",
    description: "Implementa <code>cambio_minimo(monedas, monto)</code> usando Programación Dinámica (tabulación bottom-up, sin <code>functools</code>). Devuelve el número mínimo de monedas necesarias para formar exactamente <code>monto</code>, o <code>-1</code> si es imposible. Para <code>monto == 0</code> devuelve <code>0</code>.",    filename: "ej_m16_7_2.py",
    starterCode: `def cambio_minimo(monedas, monto):
    # Calcula el minimo numero de monedas para formar monto o -1 si no es posible
    pass
`,
    solution: `def cambio_minimo(monedas, monto):
    if monto == 0:
        return 0
    if monto < 0 or not monedas:
        return -1
    infinito = monto + 1
    dp = [infinito] * (monto + 1)
    dp[0] = 0
    for m in range(1, monto + 1):
        for moneda in monedas:
            if moneda > 0 and moneda <= m:
                candidato = dp[m - moneda] + 1
                if candidato < dp[m]:
                    dp[m] = candidato
    return dp[monto] if dp[monto] != infinito else -1
`,
    hints: [{"level": 1, "text": "Crea una tabla `dp = [monto + 1] * (monto + 1)` con `dp[0] = 0`, donde `monto + 1` representa infinito."}, {"level": 2, "text": "Para cada submonto `m` de `1` a `monto`, prueba cada `moneda <= m` y actualiza `dp[m] = min(dp[m], dp[m - moneda] + 1)`."}, {"level": 3, "text": "Al final, devuelve `dp[monto]` si es menor que `monto + 1`; de lo contrario devuelve `-1`."}],
    tests: [
      { label: "Caso donde el enfoque voraz falla ([1, 3, 4] para 6 -> 2)", inputs: [], appendCode: `print(cambio_minimo([1, 3, 4], 6))
print(cambio_minimo([10, 50, 100], 170))`, expectedOutput: "2\n4" },
      { label: "Casos borde: monto 0, imposible y sin monedas", inputs: [], appendCode: `print(cambio_minimo([2, 5], 0))
print(cambio_minimo([2, 4], 7))
print(cambio_minimo([], 5))`, expectedOutput: "0\n-1\n-1" },
      { label: "Subproblema más grande sin explosión exponencial (oculto)", inputs: [], hidden: true, appendCode: `print(cambio_minimo([1, 5, 10, 25], 63))
print(cambio_minimo([7, 11], 29))`, expectedOutput: "6\n3" },
    ],
    astChecks: [{"requireDefs": ["cambio_minimo"], "message": "Define cambio_minimo(monedas, monto)"}, {"requireLoops": ["for"], "message": "Usa bucles for para llenar la tabla DP"}, {"forbidImports": ["functools"], "message": "Implementa DP manualmente sin functools"}, {"forbidDecorators": ["lru_cache", "cache"], "message": "Implementa la tabulación manualmente"}],
  },
  "ej-e16-17": {
    id: "ej-e16-17",
    level: 1,
    title: "Ejercicio E16.17 (Nivel 1): Suma de dos números en O(n) (Two Sum)",
    description: "Implementa <code>dos_suman(numeros, objetivo)</code> en tiempo O(n) usando un diccionario para guardar complementos vistos. Devuelve una tupla <code>(i, j)</code> con <code>i &lt; j</code> tal que <code>numeros[i] + numeros[j] == objetivo</code>, o <code>None</code> si no existe tal par.",    filename: "ej_e16_17.py",
    starterCode: `def dos_suman(numeros, objetivo):
    # Usa un diccionario {valor: indice} para resolver en O(n)
    pass
`,
    solution: `def dos_suman(numeros, objetivo):
    vistos = {}
    for i, valor in enumerate(numeros):
        complemento = objetivo - valor
        if complemento in vistos:
            return (vistos[complemento], i)
        if valor not in vistos:
            vistos[valor] = i
    return None
`,
    hints: [{"level": 1, "text": "Crea un diccionario vacío `vistos = {}` que mapeará cada número ya visto a su índice."}, {"level": 2, "text": "Para cada `(i, valor)`, calcula `complemento = objetivo - valor`; si `complemento in vistos`, devuelve `(vistos[complemento], i)`."}, {"level": 3, "text": "Guarda `vistos[valor] = i` después de comprobar el complemento para no usar el mismo elemento dos veces."}],
    tests: [
      { label: "Pares típicos y valores duplicados", inputs: [], appendCode: `print(dos_suman([2, 7, 11, 15], 9))
print(dos_suman([3, 3], 6))
print(dos_suman([1, 2, 3], 10))`, expectedOutput: "(0, 1)\n(0, 1)\nNone" },
      { label: "Casos borde: vacía, un elemento y negativos", inputs: [], appendCode: `print(dos_suman([], 5))
print(dos_suman([5], 10))
print(dos_suman([-4, 1, 9, -2], -6))`, expectedOutput: "None\nNone\n(0, 3)" },
      { label: "Prueba lineal sobre 20.000 elementos (oculto)", inputs: [], hidden: true, timeoutMs: 4000, appendCode: `arr = list(range(20000))
print(dos_suman(arr, 39997))`, expectedOutput: "(19998, 19999)" },
    ],
    astChecks: [{"requireDefs": ["dos_suman"], "message": "Define dos_suman(numeros, objetivo)"}, {"requireDicts": true, "message": "Usa un diccionario para lograr O(n)"}, {"requireLoops": ["for"], "message": "Recorre la lista una sola vez con for"}],
  },
  "ej-e16-18": {
    id: "ej-e16-18",
    level: 2,
    title: "Ejercicio E16.18 (Nivel 2): Detección de anagramas en O(n)",
    description: "Implementa <code>son_anagramas(a, b)</code> en tiempo O(n) usando un diccionario de frecuencias (sin usar <code>sorted()</code>), ignorando espacios y diferencias entre mayúsculas y minúsculas.",    filename: "ej_e16_18.py",
    starterCode: `def son_anagramas(a, b):
    # Compara frecuencias de caracteres en O(n) ignorando espacios y mayusculas
    pass
`,
    solution: `def son_anagramas(a, b):
    limpia_a = a.replace(" ", "").lower()
    limpia_b = b.replace(" ", "").lower()
    if len(limpia_a) != len(limpia_b):
        return False
    conteo = {}
    for ch in limpia_a:
        conteo[ch] = conteo.get(ch, 0) + 1
    for ch in limpia_b:
        if ch not in conteo:
            return False
        conteo[ch] -= 1
        if conteo[ch] < 0:
            return False
    return True
`,
    hints: [{"level": 1, "text": "Elimina espacios con `.replace(' ', '').lower()` en ambas cadenas; si sus longitudes difieren, retorna `False`."}, {"level": 2, "text": "Suma +1 por cada carácter de la primera cadena en un diccionario `conteo` y resta -1 por cada carácter de la segunda."}, {"level": 3, "text": "Si algún carácter falta o su conteo cae por debajo de 0, retorna `False`."}],
    tests: [
      { label: "Anagramas con espacios y mayúsculas", inputs: [], appendCode: `print(son_anagramas('Amor', 'Roma'))
print(son_anagramas('La cara', 'Aclar a'))
print(son_anagramas('python', 'typhoon'))`, expectedOutput: "True\nTrue\nFalse" },
      { label: "Casos borde: cadenas vacías y misma longitud distinta frecuencia", inputs: [], appendCode: `print(son_anagramas('', '   '))
print(son_anagramas('aabb', 'abbb'))`, expectedOutput: "True\nFalse" },
      { label: "Cadenas largas O(n) (oculto)", inputs: [], hidden: true, timeoutMs: 4000, appendCode: `s1 = 'abcde' * 2000
s2 = 'edcba' * 2000
print(son_anagramas(s1, s2), son_anagramas(s1, s2[:-1] + 'x'))`, expectedOutput: "True False" },
    ],
    astChecks: [{"requireDefs": ["son_anagramas"], "message": "Define son_anagramas(a, b)"}, {"requireDicts": true, "message": "Usa un diccionario de frecuencias para O(n)"}, {"forbidCalls": ["sorted", "sort"], "message": "Resuélvelo en O(n) con conteo, sin sorted()"}],
  },
  "ej-e16-19": {
    id: "ej-e16-19",
    level: 3,
    title: "Ejercicio E16.19 (Nivel 3): Máximo subarreglo contiguo (Kadane O(n))",
    description: "Implementa <code>maximo_subarreglo(numeros)</code> usando el algoritmo de Kadane en O(n) tiempo y O(1) memoria auxiliar. Devuelve la suma máxima de un subarreglo contiguo no vacío. Si <code>numeros</code> está vacía, lanza <code>ValueError</code>.",    filename: "ej_e16_19.py",
    starterCode: `def maximo_subarreglo(numeros):
    # Algoritmo de Kadane en O(n); lanza ValueError si la lista esta vacia
    pass
`,
    solution: `def maximo_subarreglo(numeros):
    if not numeros:
        raise ValueError("La lista no puede estar vacia")
    actual = numeros[0]
    mejor = numeros[0]
    for x in numeros[1:]:
        actual = x if x > actual + x else actual + x
        if actual > mejor:
            mejor = actual
    return mejor
`,
    hints: [{"level": 1, "text": "Si `not numeros`, lanza `ValueError`."}, {"level": 2, "text": "Inicializa `actual = mejor = numeros[0]` (nunca en `0`, para soportar listas donde todos los números son negativos)."}, {"level": 3, "text": "Para cada `x` en `numeros[1:]`, decide `actual = max(x, actual + x)` y actualiza `mejor = max(mejor, actual)`."}],
    tests: [
      { label: "Subarreglo típico con positivos y negativos", inputs: [], appendCode: `print(maximo_subarreglo([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`, expectedOutput: "6" },
      { label: "Casos borde: todos negativos, un elemento y lista vacía", inputs: [], appendCode: `print(maximo_subarreglo([-8, -3, -6, -2, -5]))
print(maximo_subarreglo([7]))
try:
    maximo_subarreglo([])
except ValueError:
    print('VALUE_ERROR')`, expectedOutput: "-2\n7\nVALUE_ERROR" },
      { label: "Serie larga de 30.000 elementos (oculto)", inputs: [], hidden: true, timeoutMs: 4000, appendCode: `datos = [-1] * 10000 + [5] * 10000 + [-2] * 10000
print(maximo_subarreglo(datos))`, expectedOutput: "50000" },
    ],
    astChecks: [{"requireDefs": ["maximo_subarreglo"], "message": "Define maximo_subarreglo(numeros)"}, {"requireLoops": ["for"], "message": "Recorre la lista una sola vez con for"}, {"requireRaise": true, "message": "Lanza ValueError cuando la lista está vacía"}],
  },
  "ej-m16-mb-1": {
    id: "ej-m16-mb-1",
    level: 1,
    title: "Mini Banco v4 · Etapa 1: Índice hash de cuentas y búsqueda binaria de cartola",
    description: "Implementa <code>IndiceCuentas</code> (respaldado por un <code>dict</code> O(1)) con <code>registrar(cuenta_id, titular, saldo)</code> (lanza <code>ValueError</code> si <code>saldo &lt; 0</code> o <code>cuenta_id</code> ya existe) y <code>obtener(cuenta_id)</code> (lanza <code>KeyError</code> si no existe). Además implementa <code>buscar_movimiento_binario(cartola, marca_tiempo)</code> sin usar <code>bisect</code>: recibe una secuencia ordenada ascendentemente de tuplas <code>(marca_tiempo, monto, glosa)</code> y devuelve el índice de la coincidencia o <code>-1</code>.",    filename: "ej_m16_mb_1.py",
    starterCode: `class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        pass

    def obtener(self, cuenta_id):
        pass


def buscar_movimiento_binario(cartola, marca_tiempo):
    # Busqueda binaria O(log n) sobre tuplas (marca_tiempo, monto, glosa) sin bisect
    pass
`,
    solution: `class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo inicial no puede ser negativo")
        if cuenta_id in self._cuentas:
            raise ValueError("Cuenta duplicada")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]


def buscar_movimiento_binario(cartola, marca_tiempo):
    izq = 0
    der = len(cartola) - 1
    while izq <= der:
        medio = (izq + der) // 2
        ts = cartola[medio][0]
        if ts == marca_tiempo:
            return medio
        if ts < marca_tiempo:
            izq = medio + 1
        else:
            der = medio - 1
    return -1
`,
    hints: [{"level": 1, "text": "En `IndiceCuentas.registrar`, valida `saldo < 0` y duplicados lanzando `ValueError` antes de guardar en `self._cuentas`."}, {"level": 2, "text": "En `buscar_movimiento_binario`, compara `cartola[medio][0]` contra `marca_tiempo`."}, {"level": 3, "text": "Guarda `ts = cartola[medio][0]` en una variable local para hacer solo un acceso a `cartola` por iteración."}],
    tests: [
      { label: "Registro, consulta O(1) y búsqueda en cartola", inputs: [], appendCode: `idx = IndiceCuentas()
idx.registrar('CL-01', 'Camila', 50000)
print(idx.obtener('CL-01')['titular'], idx.obtener('CL-01')['saldo'])
cartola = [(100, 5000, 'Abono'), (200, -1200, 'Cafe'), (350, 8000, 'Pago')]
print(buscar_movimiento_binario(cartola, 200), buscar_movimiento_binario(cartola, 999))`, expectedOutput: "Camila 50000\n1 -1" },
      { label: "Invariantes de negocio: saldo negativo, duplicado y KeyError", inputs: [], appendCode: `idx = IndiceCuentas()
idx.registrar('CL-01', 'Ana', 0)
errores = []
for fn in (lambda: idx.registrar('CL-02', 'Luis', -1), lambda: idx.registrar('CL-01', 'Ana', 10)):
    try:
        fn()
    except ValueError:
        errores.append('VAL')
try:
    idx.obtener('NO')
except KeyError:
    errores.append('KEY')
print(errores, buscar_movimiento_binario([], 10))`, expectedOutput: "['VAL', 'VAL', 'KEY'] -1" },
      { label: "Verificación O(log n) con ListaContada sobre 10.000 movimientos (oculto)", inputs: [], hidden: true, appendCode: `class ListaContada:
    def __init__(self, datos):
        self._d = datos
        self.accesos = 0
    def __len__(self):
        return len(self._d)
    def __getitem__(self, i):
        self.accesos += 1
        return self._d[i]

lc = ListaContada([(i * 10, i, 'M') for i in range(10000)])
pos = buscar_movimiento_binario(lc, 99980)
print(pos, lc.accesos <= 35)`, expectedOutput: "9998 True" },
    ],
    astChecks: [{"requireClasses": ["IndiceCuentas"], "message": "Define la clase IndiceCuentas"}, {"requireDefs": ["buscar_movimiento_binario"], "message": "Define buscar_movimiento_binario"}, {"forbidImports": ["bisect"], "message": "Implementa la búsqueda binaria sin bisect"}, {"requireRaise": true, "message": "Lanza ValueError y KeyError según las invariantes"}],
  },
  "ej-m16-mb-2": {
    id: "ej-m16-mb-2",
    level: 2,
    title: "Mini Banco v4 · Etapa 2: Cola FIFO manual de transferencias y Top-K con heap",
    description: "Implementa <code>ColaTransferencias</code> usando nodos enlazados (sin <code>collections</code>/<code>deque</code>) con <code>encolar(transferencia)</code>, <code>procesar_siguiente()</code> (lanza <code>IndexError</code> si está vacía) y <code>__len__()</code>. Además implementa <code>top_k_transferencias(transferencias, k)</code> usando <code>heapq</code> que recibe tuplas <code>(monto, tx_id)</code> y devuelve las <code>k</code> tuplas de mayor monto ordenadas de mayor a menor (desempatando por <code>tx_id</code> ascendente).",    filename: "ej_m16_mb_2.py",
    starterCode: `import heapq


class _NodoTx:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente


class ColaTransferencias:
    def __init__(self):
        self._cabeza = None
        self._cola = None
        self._n = 0

    def encolar(self, transferencia):
        pass

    def procesar_siguiente(self):
        pass

    def __len__(self):
        pass


def top_k_transferencias(transferencias, k):
    # Usa heapq para devolver las k tuplas (monto, tx_id) de mayor monto
    pass
`,
    solution: `import heapq


class _NodoTx:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente


class ColaTransferencias:
    def __init__(self):
        self._cabeza = None
        self._cola = None
        self._n = 0

    def encolar(self, transferencia):
        nuevo = _NodoTx(transferencia)
        if self._cola is None:
            self._cabeza = nuevo
            self._cola = nuevo
        else:
            self._cola.siguiente = nuevo
            self._cola = nuevo
        self._n += 1

    def procesar_siguiente(self):
        if self._cabeza is None:
            raise IndexError("Sin transferencias pendientes")
        dato = self._cabeza.dato
        self._cabeza = self._cabeza.siguiente
        if self._cabeza is None:
            self._cola = None
        self._n -= 1
        return dato

    def __len__(self):
        return self._n


def top_k_transferencias(transferencias, k):
    if k <= 0 or not transferencias:
        return []
    heap = [(-monto, tx_id) for monto, tx_id in transferencias]
    heapq.heapify(heap)
    resultado = []
    for _ in range(min(k, len(heap))):
        neg_monto, tx_id = heapq.heappop(heap)
        resultado.append((-neg_monto, tx_id))
    return resultado
`,
    hints: [{"level": 1, "text": "En `ColaTransferencias`, actualiza tanto `self._cabeza` como `self._cola` al encolar el primero y al vaciar el último."}, {"level": 2, "text": "Para `top_k_transferencias`, niega el monto `(-monto, tx_id)` al construir el heap con `heapq.heapify(heap)`: así `heappop` saca primero el mayor monto y, en empate, el `tx_id` menor alfabéticamente."}, {"level": 3, "text": "Recuerda volver a negar `-neg_monto` al armar la lista de salida."}],
    tests: [
      { label: "Despacho FIFO y ranking Top-K con desempate", inputs: [], appendCode: `q = ColaTransferencias()
q.encolar('TX-1')
q.encolar('TX-2')
print(len(q), q.procesar_siguiente(), q.procesar_siguiente(), len(q))
txs = [(500, 'T3'), (900, 'T1'), (900, 'T0'), (200, 'T4')]
print(top_k_transferencias(txs, 3))`, expectedOutput: "2 TX-1 TX-2 0\n[(900, 'T0'), (900, 'T1'), (500, 'T3')]" },
      { label: "Casos borde: cola vacía, k=0 y k mayor que n", inputs: [], appendCode: `q = ColaTransferencias()
try:
    q.procesar_siguiente()
except IndexError:
    print('INDEX_ERR')
print(top_k_transferencias([(100, 'A')], 0))
print(top_k_transferencias([(100, 'A')], 5))`, expectedOutput: "INDEX_ERR\n[]\n[(100, 'A')]" },
      { label: "Lote de 1.000 transferencias (oculto)", inputs: [], hidden: true, appendCode: `q = ColaTransferencias()
for i in range(1000):
    q.encolar(i)
res = [q.procesar_siguiente() for _ in range(1000)]
print(res[0], res[-1], len(q))
print(top_k_transferencias([(i, f'T{i:04d}') for i in range(500)], 2))`, expectedOutput: "0 999 0\n[(499, 'T0499'), (498, 'T0498')]" },
    ],
    astChecks: [{"requireClasses": ["ColaTransferencias"], "message": "Define la clase ColaTransferencias"}, {"requireDefs": ["top_k_transferencias"], "message": "Define top_k_transferencias"}, {"forbidImports": ["collections"], "message": "Implementa la cola manualmente sin collections"}, {"forbidCalls": ["deque"], "message": "No uses deque en ColaTransferencias"}, {"requireImports": ["heapq"], "message": "Usa heapq en top_k_transferencias"}],
  },
  "ej-m16-mb-3": {
    id: "ej-m16-mb-3",
    level: 3,
    title: "Mini Banco v4 · Etapa 3: Grafo de transferencias (BFS y detección de ciclos DFS)",
    description: "Implementa dos funciones antifraude sobre una lista de transferencias dirigidas <code>(origen, destino)</code>: <code>saltos_minimos(transferencias, origen, destino)</code> devuelve el número mínimo de saltos con BFS (<code>0</code> si <code>origen == destino</code> y existe, o <code>-1</code> si no hay ruta); y <code>tiene_ciclo_triangulacion(transferencias)</code> devuelve <code>True</code> si el grafo dirigido contiene al menos un ciclo (detectado con DFS de 3 estados: 0=no visitado, 1=en ruta actual, 2=cerrado) o <code>False</code> en caso contrario.",    filename: "ej_m16_mb_3.py",
    starterCode: `from collections import deque


def saltos_minimos(transferencias, origen, destino):
    # Devuelve cantidad minima de saltos en grafo dirigido o -1 si no hay ruta
    pass


def tiene_ciclo_triangulacion(transferencias):
    # Detecta ciclos en grafo dirigido con DFS (estados 0, 1, 2)
    pass
`,
    solution: `from collections import deque


def _construir_dirigido(transferencias):
    grafo = {}
    for u, v in transferencias:
        grafo.setdefault(u, []).append(v)
        grafo.setdefault(v, [])
    return grafo


def saltos_minimos(transferencias, origen, destino):
    grafo = _construir_dirigido(transferencias)
    if origen not in grafo or destino not in grafo:
        return -1
    if origen == destino:
        return 0
    visitados = {origen}
    cola = deque([(origen, 0)])
    while cola:
        actual, dist = cola.popleft()
        for vecino in grafo[actual]:
            if vecino == destino:
                return dist + 1
            if vecino not in visitados:
                visitados.add(vecino)
                cola.append((vecino, dist + 1))
    return -1


def tiene_ciclo_triangulacion(transferencias):
    grafo = _construir_dirigido(transferencias)
    estado = {nodo: 0 for nodo in grafo}

    def _dfs(u):
        estado[u] = 1
        for v in grafo[u]:
            if estado[v] == 1:
                return True
            if estado[v] == 0 and _dfs(v):
                return True
        estado[u] = 2
        return False

    for nodo in grafo:
        if estado[nodo] == 0 and _dfs(nodo):
            return True
    return False
`,
    hints: [{"level": 1, "text": "Construye primero un grafo dirigido `{u: [v, ...]}` asegurándote de incluir también los nodos que solo aparecen como destino."}, {"level": 2, "text": "Para `saltos_minimos`, usa BFS guardando `(nodo, dist)` en la cola y devuelve `dist + 1` apenas encuentres `destino`."}, {"level": 3, "text": "Para `tiene_ciclo_triangulacion`, marca un nodo con `estado = 1` al entrar a la recursión y `estado = 2` al salir; si ves un vecino con `estado == 1`, encontraste un ciclo dirigido."}],
    tests: [
      { label: "Saltos mínimos y triangulación C1 -> C2 -> C3 -> C1", inputs: [], appendCode: `tx = [('C1', 'C2'), ('C2', 'C3'), ('C3', 'C4'), ('C1', 'C4')]
print(saltos_minimos(tx, 'C1', 'C4'), tiene_ciclo_triangulacion(tx))
tx_ciclo = [('C1', 'C2'), ('C2', 'C3'), ('C3', 'C1')]
print(saltos_minimos(tx_ciclo, 'C1', 'C3'), tiene_ciclo_triangulacion(tx_ciclo))`, expectedOutput: "1 False\n2 True" },
      { label: "Casos borde: DAG diamante (sin ciclo), vacío y sin ruta", inputs: [], appendCode: `dag = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D')]
print(tiene_ciclo_triangulacion(dag), saltos_minimos(dag, 'D', 'A'))
print(tiene_ciclo_triangulacion([]), saltos_minimos([], 'A', 'B'))`, expectedOutput: "False -1\nFalse -1" },
      { label: "Auto-transferencia (ciclo de longitud 1) y componente desconectado (oculto)", inputs: [], hidden: true, appendCode: `tx = [('A', 'B'), ('X', 'X')]
print(tiene_ciclo_triangulacion(tx), saltos_minimos(tx, 'A', 'A'), saltos_minimos(tx, 'A', 'X'))`, expectedOutput: "True 0 -1" },
    ],
    astChecks: [{"requireDefs": ["saltos_minimos", "tiene_ciclo_triangulacion"], "message": "Define ambas funciones de grafo"}, {"requireLoops": ["while", "for"], "message": "Usa BFS (while) y recorridos for sobre el grafo"}, {"requireSet": true, "message": "Usa un conjunto visitados en BFS"}],
  },
  "ej-e17-2": {
    id: "ej-e17-2",
    level: 1,
    title: "Ejercicio E17.2 (Nivel 1): Quitar tildes y normalizar texto con unicodedata",
    description: "Define <code>normalizar_sin_tildes(texto)</code> usando <code>unicodedata.normalize('NFD', texto)</code> para eliminar todas las marcas diacríticas (categoría <code>'Mn'</code>, preservando las letras base) y devolver el resultado en minúsculas con <code>.casefold()</code> y espacios extremos recortados.",
    filename: "ej_e17_2.py",
    starterCode: `import unicodedata


def normalizar_sin_tildes(texto):
    # Descompone en NFD, filtra categoria 'Mn' y aplica casefold()
    pass
`,
    solution: `import unicodedata


def normalizar_sin_tildes(texto):
    descompuesto = unicodedata.normalize("NFD", texto.strip())
    sin_marcas = "".join(ch for ch in descompuesto if unicodedata.category(ch) != "Mn")
    return sin_marcas.casefold()
`,
    hints: [{"level": 1, "text": "Aplica primero `unicodedata.normalize('NFD', texto.strip())` para separar cada tilde de su letra base."}, {"level": 2, "text": "Conserva solo los caracteres cuya `unicodedata.category(ch) != 'Mn'` usando `''.join(...)`."}, {"level": 3, "text": "Al final aplica `.casefold()` para normalizar mayúsculas y casos internacionales."}],
    tests: [
      { label: "Caso típico: palabras en español con tildes y eñe", inputs: [], appendCode: `print(normalizar_sin_tildes('  Valparaíso, Ñuñoa y Concepción  '))`, expectedOutput: "valparaiso, nunoa y concepcion" },
      { label: "Caso borde: NFC vs NFD producen la misma clave y cadena vacía", inputs: [], appendCode: `print(normalizar_sin_tildes('caf\\u00e9') == normalizar_sin_tildes('cafe\\u0301'))
print(repr(normalizar_sin_tildes('   ')))`, expectedOutput: "True\n''" },
      { label: "Caso oculto: diéresis y casefold en alemán", inputs: [], hidden: true, appendCode: `print(normalizar_sin_tildes('PINGÜINO'))
print(normalizar_sin_tildes('Straße'))`, expectedOutput: "pinguino\nstrasse" },
    ],
    astChecks: [{"requireDefs": ["normalizar_sin_tildes"], "message": "Define normalizar_sin_tildes(texto)."}, {"requireImports": ["unicodedata"], "message": "Importa unicodedata para normalizar."}, {"requireCalls": ["normalize", "category", "casefold"], "message": "Usa normalize, category y casefold."}, {"forbidConstReturn": true, "message": "Procesa el texto dinámicamente."}],
  },
  "ej-m17-1-2": {
    id: "ej-m17-1-2",
    level: 2,
    title: "Ejercicio M17.1.2 (Nivel 2): Decodificador seguro UTF-8 con respaldo Latin-1",
    description: "Define <code>decodificar_texto(datos)</code> que reciba un objeto <code>bytes</code>, intente decodificarlo como <code>'utf-8'</code> y, si lanza <code>UnicodeDecodeError</code>, lo decodifique como <code>'latin-1'</code>. En ambos casos devuelve la cadena normalizada a <code>'NFC'</code> usando <code>unicodedata.normalize</code>.",
    filename: "ej_m17_1_2.py",
    starterCode: `import unicodedata


def decodificar_texto(datos):
    # Intenta UTF-8; si falla con UnicodeDecodeError, usa latin-1 y normaliza a NFC
    pass
`,
    solution: `import unicodedata


def decodificar_texto(datos):
    try:
        texto = datos.decode("utf-8")
    except UnicodeDecodeError:
        texto = datos.decode("latin-1")
    return unicodedata.normalize("NFC", texto)
`,
    hints: [{"level": 1, "text": "Usa un bloque `try ... except UnicodeDecodeError:` alrededor de `datos.decode('utf-8')`."}, {"level": 2, "text": "En el bloque `except`, decodifica con `datos.decode('latin-1')`."}, {"level": 3, "text": "Devuelve siempre `unicodedata.normalize('NFC', texto)`."}],
    tests: [
      { label: "Caso típico: bytes UTF-8 y bytes Latin-1", inputs: [], appendCode: `print(decodificar_texto('Valparaíso'.encode('utf-8')))
print(decodificar_texto('Concepción'.encode('latin-1')))`, expectedOutput: "Valparaíso\nConcepción" },
      { label: "Caso borde: bytes vacíos y entrada NFD en UTF-8", inputs: [], appendCode: `print(repr(decodificar_texto(b'')))
res = decodificar_texto('cafe\\u0301'.encode('utf-8'))
print(res, len(res))`, expectedOutput: "''\ncafé 4" },
      { label: "Caso oculto: eñe en Latin-1 (0xf1)", inputs: [], hidden: true, appendCode: `print(decodificar_texto(b'a\\xf1o 2026'))`, expectedOutput: "año 2026" },
    ],
    astChecks: [{"requireDefs": ["decodificar_texto"], "message": "Define decodificar_texto(datos)."}, {"requireImports": ["unicodedata"], "message": "Importa unicodedata."}, {"requireTryExcept": true, "message": "Captura UnicodeDecodeError con try/except."}, {"requireExceptTypes": ["UnicodeDecodeError"], "message": "Captura explícitamente UnicodeDecodeError."}, {"requireCalls": ["decode", "normalize"], "message": "Usa decode y normalize."}],
  },
  "ej-e17-2": {
    id: "ej-e17-2",
    level: 1,
    title: "Ejercicio E17.2 (Nivel 1): Quitar tildes y normalizar texto con unicodedata",
    description: "Define <code>normalizar_sin_tildes(texto)</code> usando <code>unicodedata.normalize('NFD', texto)</code> para eliminar todas las marcas diacríticas (categoría <code>'Mn'</code>, preservando las letras base) y devolver el resultado en minúsculas con <code>.casefold()</code> y espacios extremos recortados.",
    filename: "ej_e17_2.py",
    starterCode: `import unicodedata


def normalizar_sin_tildes(texto):
    # Descompone en NFD, filtra categoria 'Mn' y aplica casefold()
    pass
`,
    solution: `import unicodedata


def normalizar_sin_tildes(texto):
    descompuesto = unicodedata.normalize("NFD", texto.strip())
    sin_marcas = "".join(ch for ch in descompuesto if unicodedata.category(ch) != "Mn")
    return sin_marcas.casefold()
`,
    hints: [{"level": 1, "text": "Aplica primero `unicodedata.normalize('NFD', texto.strip())` para separar cada tilde de su letra base."}, {"level": 2, "text": "Conserva solo los caracteres cuya `unicodedata.category(ch) != 'Mn'` usando `''.join(...)`."}, {"level": 3, "text": "Al final aplica `.casefold()` para normalizar mayúsculas y casos internacionales."}],
    tests: [
      { label: "Caso típico: palabras en español con tildes y eñe", inputs: [], appendCode: `print(normalizar_sin_tildes('  Valparaíso, Ñuñoa y Concepción  '))`, expectedOutput: "valparaiso, nunoa y concepcion" },
      { label: "Caso borde: NFC vs NFD producen la misma clave y cadena vacía", inputs: [], appendCode: `print(normalizar_sin_tildes('caf\\u00e9') == normalizar_sin_tildes('cafe\\u0301'))
print(repr(normalizar_sin_tildes('   ')))`, expectedOutput: "True\n''" },
      { label: "Caso oculto: diéresis y casefold en alemán", inputs: [], hidden: true, appendCode: `print(normalizar_sin_tildes('PINGÜINO'))
print(normalizar_sin_tildes('Straße'))`, expectedOutput: "pinguino\nstrasse" },
    ],
    astChecks: [{"requireDefs": ["normalizar_sin_tildes"], "message": "Define normalizar_sin_tildes(texto)."}, {"requireImports": ["unicodedata"], "message": "Importa unicodedata para normalizar."}, {"requireCalls": ["normalize", "category", "casefold"], "message": "Usa normalize, category y casefold."}, {"forbidConstReturn": true, "message": "Procesa el texto dinámicamente."}],
  },
  "ej-m17-1-2": {
    id: "ej-m17-1-2",
    level: 2,
    title: "Ejercicio M17.1.2 (Nivel 2): Decodificador seguro UTF-8 con respaldo Latin-1",
    description: "Define <code>decodificar_texto(datos)</code> que reciba un objeto <code>bytes</code>, intente decodificarlo como <code>'utf-8'</code> y, si lanza <code>UnicodeDecodeError</code>, lo decodifique como <code>'latin-1'</code>. En ambos casos devuelve la cadena normalizada a <code>'NFC'</code> usando <code>unicodedata.normalize</code>.",
    filename: "ej_m17_1_2.py",
    starterCode: `import unicodedata


def decodificar_texto(datos):
    # Intenta UTF-8; si falla con UnicodeDecodeError, usa latin-1 y normaliza a NFC
    pass
`,
    solution: `import unicodedata


def decodificar_texto(datos):
    try:
        texto = datos.decode("utf-8")
    except UnicodeDecodeError:
        texto = datos.decode("latin-1")
    return unicodedata.normalize("NFC", texto)
`,
    hints: [{"level": 1, "text": "Usa un bloque `try ... except UnicodeDecodeError:` alrededor de `datos.decode('utf-8')`."}, {"level": 2, "text": "En el bloque `except`, decodifica con `datos.decode('latin-1')`."}, {"level": 3, "text": "Devuelve siempre `unicodedata.normalize('NFC', texto)`."}],
    tests: [
      { label: "Caso típico: bytes UTF-8 y bytes Latin-1", inputs: [], appendCode: `print(decodificar_texto('Valparaíso'.encode('utf-8')))
print(decodificar_texto('Concepción'.encode('latin-1')))`, expectedOutput: "Valparaíso\nConcepción" },
      { label: "Caso borde: bytes vacíos y entrada NFD en UTF-8", inputs: [], appendCode: `print(repr(decodificar_texto(b'')))
res = decodificar_texto('cafe\\u0301'.encode('utf-8'))
print(res, len(res))`, expectedOutput: "''\ncafé 4" },
      { label: "Caso oculto: eñe en Latin-1 (0xf1)", inputs: [], hidden: true, appendCode: `print(decodificar_texto(b'a\\xf1o 2026'))`, expectedOutput: "año 2026" },
    ],
    astChecks: [{"requireDefs": ["decodificar_texto"], "message": "Define decodificar_texto(datos)."}, {"requireImports": ["unicodedata"], "message": "Importa unicodedata."}, {"requireTryExcept": true, "message": "Captura UnicodeDecodeError con try/except."}, {"requireExceptTypes": ["UnicodeDecodeError"], "message": "Captura explícitamente UnicodeDecodeError."}, {"requireCalls": ["decode", "normalize"], "message": "Usa decode y normalize."}],
  },
  "ej-e17-1": {
    id: "ej-e17-1",
    level: 1,
    title: "Ejercicio E17.1 (Nivel 1): Ticket de almacén alineado con f-strings",
    description: "Define <code>formatear_ticket(items)</code> que reciba una lista de tuplas <code>(producto, cantidad, precio_unit)</code> y devuelva una cadena multilínea: cada ítem en formato <code>f'{producto:&lt;16} {cantidad:&gt;2d} {subtotal:&gt;9,d}'</code> y una línea final <code>f'TOTAL{total:&gt;24,d}'</code>. Si <code>items</code> está vacía, devuelve solo la línea del total en 0.",
    filename: "ej_e17_1.py",
    starterCode: `def formatear_ticket(items):
    # Formatea cada fila y la linea TOTAL usando f-strings alineados
    pass
`,
    solution: `def formatear_ticket(items):
    lineas = []
    total = 0
    for producto, cantidad, precio_unit in items:
        subtotal = cantidad * precio_unit
        total += subtotal
        lineas.append(f"{producto:<16} {cantidad:>2d} {subtotal:>9,d}")
    lineas.append(f"TOTAL{total:>24,d}")
    return "\\n".join(lineas)
`,
    hints: [{"level": 1, "text": "Recorre `for producto, cantidad, precio_unit in items:` acumulando `subtotal = cantidad * precio_unit` en `total`."}, {"level": 2, "text": "Usa exactamente `f'{producto:<16} {cantidad:>2d} {subtotal:>9,d}'` para cada ítem."}, {"level": 3, "text": "Agrega `f'TOTAL{total:>24,d}'` al final y une todo con `'\\n'.join(lineas)`."}],
    tests: [
      { label: "Caso típico: dos productos de almacén", inputs: [], appendCode: `print(formatear_ticket([('Cafe', 2, 3500), ('Pan', 3, 800)]))`, expectedOutput: "Cafe              2     7,000\nPan               3     2,400\nTOTAL                   9,400" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(formatear_ticket([]))`, expectedOutput: "TOTAL                       0" },
      { label: "Caso oculto: cifras superiores al millón", inputs: [], hidden: true, appendCode: `print(formatear_ticket([('Notebook', 1, 1250000)]))`, expectedOutput: "Notebook          1 1,250,000\nTOTAL               1,250,000" },
    ],
    astChecks: [{"requireDefs": ["formatear_ticket"], "message": "Define formatear_ticket(items)."}, {"requireFString": true, "message": "Usa f-strings para alinear el ticket."}, {"requireLoops": ["for"], "message": "Recorre los ítems con un bucle for."}, {"forbidConstReturn": true, "message": "Construye el ticket dinámicamente."}],
  },
  "ej-m17-2-2": {
    id: "ej-m17-2-2",
    level: 2,
    title: "Ejercicio M17.2.2 (Nivel 2): Resumen con textwrap y sugerencias con difflib",
    description: "Define <code>acortar_glosa(texto, ancho=24)</code> usando <code>textwrap.shorten(texto, width=ancho, placeholder='...')</code>, y <code>sugerir_comuna(consulta, catalogo)</code> usando <code>difflib.get_close_matches(consulta, catalogo, n=2, cutoff=0.6)</code>.",
    filename: "ej_m17_2_2.py",
    starterCode: `import difflib
import textwrap


def acortar_glosa(texto, ancho=24):
    # Usa textwrap.shorten con placeholder '...'
    pass


def sugerir_comuna(consulta, catalogo):
    # Usa difflib.get_close_matches con n=2 y cutoff=0.6
    pass
`,
    solution: `import difflib
import textwrap


def acortar_glosa(texto, ancho=24):
    return textwrap.shorten(texto, width=ancho, placeholder="...")


def sugerir_comuna(consulta, catalogo):
    return difflib.get_close_matches(consulta, catalogo, n=2, cutoff=0.6)
`,
    hints: [{"level": 1, "text": "En `acortar_glosa`, retorna `textwrap.shorten(texto, width=ancho, placeholder='...')`."}, {"level": 2, "text": "En `sugerir_comuna`, retorna `difflib.get_close_matches(consulta, catalogo, n=2, cutoff=0.6)`."}, {"level": 3, "text": "Comprueba que ambas funciones conserven los nombres exactos de los parámetros."}],
    tests: [
      { label: "Caso típico: glosa larga y sugerencia con error tipográfico", inputs: [], appendCode: `print(acortar_glosa('Transferencia cooperativa regional sur', 24))
print(sugerir_comuna('Valparaso', ['Valparaíso', 'Concepción', 'Temuco']))`, expectedOutput: "Transferencia...\n['Valparaíso']" },
      { label: "Caso borde: glosa corta, vacía y sin coincidencias", inputs: [], appendCode: `print(acortar_glosa('Pago luz', 24))
print(repr(acortar_glosa('', 24)))
print(sugerir_comuna('zzzz', ['Valparaíso', 'Temuco']))`, expectedOutput: "Pago luz\n''\n[]" },
      { label: "Caso oculto: espacios repetidos y múltiples sugerencias", inputs: [], hidden: true, appendCode: `print(acortar_glosa('  Pago   cuota   marzo  ', 20))
print(sugerir_comuna('Santiag', ['Santiago', 'Santigo', 'Arica']))`, expectedOutput: "Pago cuota marzo\n['Santiago', 'Santigo']" },
    ],
    astChecks: [{"requireDefs": ["acortar_glosa", "sugerir_comuna"], "message": "Define ambas funciones."}, {"requireImports": ["textwrap", "difflib"], "message": "Importa textwrap y difflib."}, {"requireCalls": ["shorten", "get_close_matches"], "message": "Usa textwrap.shorten y difflib.get_close_matches."}],
  },
  "ej-e17-3": {
    id: "ej-e17-3",
    level: 1,
    title: "Ejercicio E17.3 (Nivel 1): Extraer correos válidos de una feria",
    description: "Define <code>extraer_correos(texto)</code> usando <code>re.findall</code> con un patrón raw string para extraer correos electrónicos válidos (usuario con letras, dígitos, <code>.</code>, <code>_</code>, <code>+</code>, <code>-</code>; arroba; dominio con al menos un punto y extensión de 2 o más letras). No debe capturar cadenas inválidas como <code>@dominio.cl</code> ni <code>usuario@sinpunto</code>.",
    filename: "ej_e17_3.py",
    starterCode: `import re


def extraer_correos(texto):
    # Extrae correos validos con re.findall y patron raw string
    pass
`,
    solution: `import re


def extraer_correos(texto):
    patron = r"\\b[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)*\\.[A-Za-z]{2,}\\b"
    return re.findall(patron, texto)
`,
    hints: [{"level": 1, "text": "Usa `re.findall(patron, texto)` con un patrón raw string `r\"...\"`."}, {"level": 2, "text": "Asegúrate de exigir al menos un carácter válido antes de `@`, un dominio y un punto seguido de `[A-Za-z]{2,}`."}, {"level": 3, "text": "Usa un grupo de no captura `(?:\\.[A-Za-z0-9-]+)*` para subdominios, así `findall` devuelve correos completos y no tuplas."}],
    tests: [
      { label: "Caso típico: mezcla de correos válidos e inválidos", inputs: [], appendCode: `t = 'Escribe a ana.perez@feria.cl, ventas@coop.edu.pe, mal@sinpunto y @vacio.cl'
print(extraer_correos(t))`, expectedOutput: "['ana.perez@feria.cl', 'ventas@coop.edu.pe']" },
      { label: "Caso borde: texto vacío y texto sin correos", inputs: [], appendCode: `print(extraer_correos(''))
print(extraer_correos('Sin correos aquí: solo @ y puntos.'))`, expectedOutput: "[]\n[]" },
      { label: "Caso oculto: correos con + y guiones, rechazando extensión de 1 letra", inputs: [], hidden: true, appendCode: `print(extraer_correos('luis+info@mi-feria.org corto@dom.a ok_1@sub.cl'))`, expectedOutput: "['luis+info@mi-feria.org', 'ok_1@sub.cl']" },
    ],
    astChecks: [{"requireDefs": ["extraer_correos"], "message": "Define extraer_correos(texto)."}, {"requireImports": ["re"], "message": "Usa el módulo re."}, {"requireCalls": ["findall"], "message": "Usa re.findall."}, {"forbidConstReturn": true, "message": "Extrae los correos dinámicamente."}],
  },
  "ej-e17-4": {
    id: "ej-e17-4",
    level: 2,
    title: "Ejercicio E17.4 (Nivel 2): Validar teléfonos chilenos con re.fullmatch",
    description: "Define <code>es_telefono_valido(texto)</code> usando <code>re.fullmatch</code> que devuelva <code>True</code> solo para teléfonos móviles chilenos con formato <code>+56 9 XXXX XXXX</code> o <code>+569XXXXXXXX</code> (aceptando espacio o guion opcional entre bloques, y 8 dígitos después del 9). Debe devolver <code>False</code> si faltan dígitos, sobran caracteres o el prefijo no es <code>+56</code>.",
    filename: "ej_e17_4.py",
    starterCode: `import re


def es_telefono_valido(texto):
    # Valida la cadena completa con re.fullmatch
    pass
`,
    solution: `import re


def es_telefono_valido(texto):
    patron = r"\\+56[\\s-]?9[\\s-]?\\d{4}[\\s-]?\\d{4}"
    return bool(re.fullmatch(patron, texto.strip()))
`,
    hints: [{"level": 1, "text": "Recuerda escapar el signo más como `\\+` porque `+` sin barra es un cuantificador."}, {"level": 2, "text": "Usa `[\\s-]?` para permitir espacio o guion opcional entre `+56`, `9` y los dos bloques de 4 dígitos `\\d{4}`."}, {"level": 3, "text": "Evalúa con `bool(re.fullmatch(patron, texto.strip()))` para rechazar caracteres extra al inicio o final."}],
    tests: [
      { label: "Positivos y negativos típicos", inputs: [], appendCode: `for s in ['+56 9 8765 4321', '+56987654321', '+56-9-1234-5678', '+56 2 2345 6789', '+56 9 1234 567']:
    print(es_telefono_valido(s))`, expectedOutput: "True\nTrue\nTrue\nFalse\nFalse" },
      { label: "Caso borde: cadena vacía y basura al final", inputs: [], appendCode: `print(es_telefono_valido(''))
print(es_telefono_valido('+56 9 8765 4321 ext 2'))`, expectedOutput: "False\nFalse" },
      { label: "Caso oculto: prefijo extranjero y letras", inputs: [], hidden: true, appendCode: `print(es_telefono_valido('+51 9 8765 4321'))
print(es_telefono_valido('+56 9 8765 ABCD'))`, expectedOutput: "False\nFalse" },
    ],
    astChecks: [{"requireDefs": ["es_telefono_valido"], "message": "Define es_telefono_valido(texto)."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["fullmatch"], "message": "Usa re.fullmatch para validar toda la cadena."}, {"forbidConstReturn": true, "message": "Evalúa con regex dinámicamente."}],
  },
  "ej-m17-3-3": {
    id: "ej-m17-3-3",
    level: 2,
    title: "Ejercicio M17.3.3 (Nivel 2): Localizar montos de boletas con re.finditer",
    description: "Define <code>ubicar_montos(texto)</code> usando <code>re.finditer</code> para encontrar todos los montos positivos escritos como <code>$</code> seguido de dígitos (sin aceptar <code>$0</code> ni letras pegadas después) y devolver una lista de tuplas <code>(valor_int, inicio, fin)</code> con sus posiciones exactas en el texto.",
    filename: "ej_m17_3_3.py",
    starterCode: `import re


def ubicar_montos(texto):
    # Usa re.finditer y devuelve [(int(monto), m.start(), m.end()), ...]
    pass
`,
    solution: `import re


def ubicar_montos(texto):
    patron = r"\\$([1-9]\\d*)(?!\\w)"
    return [(int(m.group(1)), m.start(), m.end()) for m in re.finditer(patron, texto)]
`,
    hints: [{"level": 1, "text": "Escapa el signo peso como `\\$` y captura el número positivo con `([1-9]\\d*)`."}, {"level": 2, "text": "Agrega `(?!\\w)` o `\\b` al final para no capturar `$100` dentro de `$100abc`."}, {"level": 3, "text": "Recorre `re.finditer(patron, texto)` y construye `(int(m.group(1)), m.start(), m.end())`."}],
    tests: [
      { label: "Caso típico: boleta con varios montos y $0 rechazado", inputs: [], appendCode: `print(ubicar_montos('Pan $1200, gratis $0, cafe $3500.'))`, expectedOutput: "[(1200, 4, 9), (3500, 27, 32)]" },
      { label: "Caso borde: vacío y código alfanumérico $50x rechazado", inputs: [], appendCode: `print(ubicar_montos(''))
print(ubicar_montos('Codigo $50x y saldo $00'))`, expectedOutput: "[]\n[]" },
      { label: "Caso oculto: monto al inicio y al final", inputs: [], hidden: true, appendCode: `print(ubicar_montos('$990 y $15000'))`, expectedOutput: "[(990, 0, 4), (15000, 7, 13)]" },
    ],
    astChecks: [{"requireDefs": ["ubicar_montos"], "message": "Define ubicar_montos(texto)."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["finditer"], "message": "Usa re.finditer para obtener posiciones exactas."}],
  },
  "ej-e17-5": {
    id: "ej-e17-5",
    level: 1,
    title: "Ejercicio E17.5 (Nivel 1): Convertir fechas dd/mm/aaaa a ISO con grupos",
    description: "Define <code>fechas_a_iso(texto)</code> usando <code>re.sub</code> con grupos de captura para transformar todas las fechas con formato <code>dd/mm/aaaa</code> (día <code>01–31</code>, mes <code>01–12</code>, año de 4 dígitos) a formato ISO <code>aaaa-mm-dd</code>, sin alterar fechas mal formadas como <code>99/99/2026</code> ni años de 2 dígitos.",    filename: "ej_e17_5.py",
    starterCode: `import re


def fechas_a_iso(texto):
    # Convierte dd/mm/aaaa validas a aaaa-mm-dd usando re.sub
    pass
`,
    solution: `import re


def fechas_a_iso(texto):
    patron = r"\\b(0[1-9]|[12]\\d|3[01])/(0[1-9]|1[0-2])/(\\d{4})\\b"
    return re.sub(patron, r"\\3-\\2-\\1", texto)
`,
    hints: [{"level": 1, "text": "Restringe el día a `(0[1-9]|[12]\\d|3[01])` y el mes a `(0[1-9]|1[0-2])`."}, {"level": 2, "text": "Usa bordes de palabra `\\b` para no tocar fragmentos parciales de cadenas más largas."}, {"level": 3, "text": "En `re.sub`, reemplaza con `r\"\\3-\\2-\\1\"`."}],
    tests: [
      { label: "Caso típico: fechas válidas e inválidas mezcladas", inputs: [], appendCode: `print(fechas_a_iso('Inicio 05/03/2026, cierre 31/12/2026, mala 45/13/2026'))`, expectedOutput: "Inicio 2026-03-05, cierre 2026-12-31, mala 45/13/2026" },
      { label: "Caso borde: vacío y año de 2 dígitos sin modificar", inputs: [], appendCode: `print(repr(fechas_a_iso('')))
print(fechas_a_iso('Corta 01/02/26'))`, expectedOutput: "''\nCorta 01/02/26" },
      { label: "Caso oculto: mes 00 rechazado y mes 10 convertido", inputs: [], hidden: true, appendCode: `print(fechas_a_iso('Mal 10/00/2026 y bien 29/10/2026'))`, expectedOutput: "Mal 10/00/2026 y bien 2026-10-29" },
    ],
    astChecks: [{"requireDefs": ["fechas_a_iso"], "message": "Define fechas_a_iso(texto)."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["sub"], "message": "Usa re.sub para transformar las fechas."}],
  },
  "ej-e17-6": {
    id: "ej-e17-6",
    level: 2,
    title: "Ejercicio E17.6 (Nivel 2): Validar contraseña segura con lookaheads",
    description: "Define <code>es_clave_segura(clave)</code> usando <code>re.fullmatch</code> con lookaheads <code>(?=...)</code>: debe exigir al menos 8 caracteres, al menos 1 mayúscula, 1 minúscula, 1 dígito y sin espacios.",
    filename: "ej_e17_6.py",
    starterCode: `import re


def es_clave_segura(clave):
    # Usa re.fullmatch con lookaheads (?=...)
    pass
`,
    solution: `import re


def es_clave_segura(clave):
    patron = r"(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)\\S{8,}"
    return bool(re.fullmatch(patron, clave))
`,
    hints: [{"level": 1, "text": "Combina tres lookaheads: `(?=.*[A-Z])`, `(?=.*[a-z])` y `(?=.*\\d)`."}, {"level": 2, "text": "Exige al menos 8 caracteres sin espacios con `\\S{8,}`."}, {"level": 3, "text": "Valida la cadena completa con `bool(re.fullmatch(patron, clave))`."}],
    tests: [
      { label: "Positivos y negativos por regla faltante", inputs: [], appendCode: `for c in ['Clave2026', 'clave2026', 'CLAVE2026', 'ClaveSeg', 'Cla1', 'Clave 2026']:
    print(es_clave_segura(c))`, expectedOutput: "True\nFalse\nFalse\nFalse\nFalse\nFalse" },
      { label: "Caso borde: cadena vacía y exactamente 8 caracteres", inputs: [], appendCode: `print(es_clave_segura(''))
print(es_clave_segura('Abcdef12'))`, expectedOutput: "False\nTrue" },
      { label: "Caso oculto: símbolos permitidos y tabulación rechazada", inputs: [], hidden: true, appendCode: `print(es_clave_segura('Py#2026!'))
print(es_clave_segura('Py\\t2026abc'))`, expectedOutput: "True\nFalse" },
    ],
    astChecks: [{"requireDefs": ["es_clave_segura"], "message": "Define es_clave_segura(clave)."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["fullmatch"], "message": "Usa re.fullmatch."}, {"forbidConstReturn": true, "message": "Evalúa dinámicamente."}],
  },
  "ej-e17-7": {
    id: "ej-e17-7",
    level: 2,
    title: "Ejercicio E17.7 (Nivel 2): Parsear logs con grupos con nombre",
    description: "Define <code>parsear_log(linea)</code> usando <code>re.fullmatch</code> con grupos con nombre <code>(?P&lt;fecha&gt;...)</code>, <code>(?P&lt;nivel&gt;...)</code> y <code>(?P&lt;mensaje&gt;...)</code> (y un grupo opcional <code>(?P&lt;codigo&gt;...)</code> tras <code>#</code>) para líneas con formato <code>YYYY-MM-DD [NIVEL] mensaje</code> (o <code>... #COD</code>). Devuelve <code>m.groupdict()</code> si coincide o <code>None</code> si no cumple.",
    filename: "ej_e17_7.py",
    starterCode: `import re


def parsear_log(linea):
    # Usa grupos con nombre (?P<fecha>...), (?P<nivel>...), (?P<mensaje>...), (?P<codigo>...)
    pass
`,
    solution: `import re

PATRON_LOG = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s+\\[(?P<nivel>INFO|WARN|ERROR)\\]\\s+(?P<mensaje>.+?)(?:\\s+#(?P<codigo>\\w+))?$"
)


def parsear_log(linea):
    m = PATRON_LOG.fullmatch(linea.strip())
    return m.groupdict() if m else None
`,
    hints: [{"level": 1, "text": "Usa cuantificador perezoso `(?P<mensaje>.+?)` para que no se coma el sufijo opcional `#codigo`."}, {"level": 2, "text": "Haz opcional el sufijo con un grupo de no captura `(?:\\s+#(?P<codigo>\\w+))?`."}, {"level": 3, "text": "Devuelve `m.groupdict()` si coincide o `None` en caso contrario."}],
    tests: [
      { label: "Caso típico: con código opcional y sin código (None)", inputs: [], appendCode: `print(parsear_log('2026-11-30 [ERROR] Fallo red #E504'))
print(parsear_log('2026-11-30 [INFO] Inicio ok'))`, expectedOutput: "{'fecha': '2026-11-30', 'nivel': 'ERROR', 'mensaje': 'Fallo red', 'codigo': 'E504'}\n{'fecha': '2026-11-30', 'nivel': 'INFO', 'mensaje': 'Inicio ok', 'codigo': None}" },
      { label: "Caso borde: nivel inválido y línea vacía", inputs: [], appendCode: `print(parsear_log('2026-11-30 [DEBUG] No permitido'))
print(parsear_log(''))`, expectedOutput: "None\nNone" },
      { label: "Caso oculto: WARN con espacios múltiples", inputs: [], hidden: true, appendCode: `print(parsear_log('2026-01-05 [WARN]  Disco al 90%  #DISK'))`, expectedOutput: "{'fecha': '2026-01-05', 'nivel': 'WARN', 'mensaje': 'Disco al 90%', 'codigo': 'DISK'}" },
    ],
    astChecks: [{"requireDefs": ["parsear_log"], "message": "Define parsear_log(linea)."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["groupdict"], "message": "Usa m.groupdict() con grupos con nombre (?P<...>)."}],
  },
  "ej-m17-4-4": {
    id: "ej-m17-4-4",
    level: 3,
    title: "Ejercicio M17.4.4 (Nivel 3): Ajustar precios en texto con re.sub y función",
    description: "Define <code>aplicar_reajuste(texto, porcentaje)</code> usando <code>re.sub</code> con una <strong>función</strong> de reemplazo: busca cada monto positivo <code>$N</code> en <code>texto</code> y lo reemplaza por <code>$nuevo</code> redondeado al entero más cercano (<code>round(n * (1 + porcentaje / 100))</code>), dejando intacto el resto del texto.",    filename: "ej_m17_4_4.py",
    starterCode: `import re


def aplicar_reajuste(texto, porcentaje):
    # Usa re.sub con una funcion para reajustar cada monto $N
    pass
`,
    solution: `import re


def aplicar_reajuste(texto, porcentaje):
    def _reemplazar(m):
        valor = int(m.group(1))
        nuevo = round(valor * (1 + porcentaje / 100))
        return f"\${nuevo}"

    return re.sub(r"\\$([1-9]\\d*)\\b", _reemplazar, texto)
`,
    hints: [{"level": 1, "text": "Define una función interna `_reemplazar(m)` que convierta `int(m.group(1))` y calcule `round(valor * (1 + porcentaje / 100))`."}, {"level": 2, "text": "Devuelve `f'${nuevo}'` desde la función interna."}, {"level": 3, "text": "Pasa esa función como segundo argumento a `re.sub(r'\\$([1-9]\\d*)\\b', _reemplazar, texto)`."}],
    tests: [
      { label: "Caso típico: reajuste +10% en varios precios", inputs: [], appendCode: `print(aplicar_reajuste('Cafe $1000, pan $500, envio $0', 10))`, expectedOutput: "Cafe $1100, pan $550, envio $0" },
      { label: "Caso borde: descuento -20% y texto sin precios", inputs: [], appendCode: `print(aplicar_reajuste('Entrada $2500', -20))
print(aplicar_reajuste('Sin montos', 15))`, expectedOutput: "Entrada $2000\nSin montos" },
      { label: "Caso oculto: reajuste 0% y cadena vacía", inputs: [], hidden: true, appendCode: `print(aplicar_reajuste('Libro $8990', 0))
print(repr(aplicar_reajuste('', 10)))`, expectedOutput: "Libro $8990\n''" },
    ],
    astChecks: [{"requireDefs": ["aplicar_reajuste"], "message": "Define aplicar_reajuste(texto, porcentaje)."}, {"requireMinDefs": 2, "message": "Define una función auxiliar de reemplazo para re.sub."}, {"requireImports": ["re"], "message": "Importa re."}, {"requireCalls": ["sub"], "message": "Usa re.sub con función."}],
  },
  "ej-e17-8": {
    id: "ej-e17-8",
    level: 2,
    title: "Ejercicio E17.8 (Nivel 2): Analizador de texto completo y determinista",
    description: "Define <code>analizar_texto(texto, top_n=3)</code> que normalice <code>texto</code> a <code>NFC</code>, extraiga palabras de letras (incluyendo tildes y ñ) en minúsculas con <code>casefold()</code> y devuelva un diccionario con: <code>'total_palabras'</code>, <code>'vocabulario'</code> (cantidad de únicas), <code>'longitud_media'</code> (redondeada a 2 decimales, <code>0.0</code> si está vacío) y <code>'top'</code> (lista de las <code>top_n</code> tuplas <code>(palabra, freq)</code> ordenadas por <code>(-freq, palabra)</code>).",    filename: "ej_e17_8.py",
    starterCode: `import re
import unicodedata


def analizar_texto(texto, top_n=3):
    # Normaliza a NFC, extrae palabras con regex y calcula metricas deterministas
    pass
`,
    solution: `import re
import unicodedata


def analizar_texto(texto, top_n=3):
    nfc = unicodedata.normalize("NFC", texto)
    palabras = [p.casefold() for p in re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+", nfc)]
    conteo = {}
    for p in palabras:
        conteo[p] = conteo.get(p, 0) + 1
    promedio = round(sum(len(p) for p in palabras) / len(palabras), 2) if palabras else 0.0
    top = sorted(conteo.items(), key=lambda par: (-par[1], par[0]))[:max(0, top_n)]
    return {
        "total_palabras": len(palabras),
        "vocabulario": len(conteo),
        "longitud_media": promedio,
        "top": top,
    }
`,
    hints: [{"level": 1, "text": "Normaliza primero con `unicodedata.normalize('NFC', texto)` antes de usar `re.findall(r'[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+', nfc)`."}, {"level": 2, "text": "Protege `longitud_media` cuando `palabras` está vacía devolviendo `0.0`."}, {"level": 3, "text": "Ordena `conteo.items()` con `key=lambda par: (-par[1], par[0])` y recorta a `[:max(0, top_n)]`."}],
    tests: [
      { label: "Caso típico: crónica con puntuación y mayúsculas", inputs: [], appendCode: `res = analizar_texto('Valparaíso, Valparaíso! Café y café en el cerro.', 2)
print(res['total_palabras'], res['vocabulario'], res['longitud_media'], res['top'])`, expectedOutput: "8 6 4.75 [('café', 2), ('valparaíso', 2)]" },
      { label: "Caso borde: vacío, solo símbolos y NFD mezclado", inputs: [], appendCode: `print(analizar_texto(''))
print(analizar_texto('123 !!!'))
print(analizar_texto('cafe\\u0301 café')['top'])`, expectedOutput: "{'total_palabras': 0, 'vocabulario': 0, 'longitud_media': 0.0, 'top': []}\n{'total_palabras': 0, 'vocabulario': 0, 'longitud_media': 0.0, 'top': []}\n[('café', 2)]" },
      { label: "Caso oculto: empate exacto con desempate alfabético", inputs: [], hidden: true, appendCode: `print(analizar_texto('sol mar luz sol mar luz', 2)['top'])`, expectedOutput: "[('luz', 2), ('mar', 2)]" },
    ],
    astChecks: [{"requireDefs": ["analizar_texto"], "message": "Define analizar_texto(texto, top_n=3)."}, {"requireImports": ["re", "unicodedata"], "message": "Importa re y unicodedata."}, {"requireCalls": ["normalize", "findall"], "message": "Usa unicodedata.normalize y re.findall."}],
  },
  "ej-m17-5-2": {
    id: "ej-m17-5-2",
    level: 3,
    title: "Ejercicio M17.5.2 (Nivel 3): Extractor de fichas de eventos desde crónica",
    description: "Define <code>extraer_agenda(texto)</code> que reciba una crónica con líneas y extraiga, usando regex con grupos con nombre, todos los bloques con formato <code>HH:MM - Título ($MONTO)</code> (el monto puede ser 0 o positivo), devolviendo una lista de diccionarios <code>{'hora': ..., 'titulo': ..., 'monto': int(...)}</code> con los títulos normalizados a <code>NFC</code> y sin espacios sobrantes.",
    filename: "ej_m17_5_2.py",
    starterCode: `import re
import unicodedata


def extraer_agenda(texto):
    # Extrae bloques HH:MM - Titulo ($MONTO) con grupos con nombre
    pass
`,
    solution: `import re
import unicodedata

PATRON_EVENTO = re.compile(
    r"(?P<hora>(?:[01]\\d|2[0-3]):[0-5]\\d)\\s*-\\s*(?P<titulo>[^\\n$()]+?)\\s*\\(\\$(?P<monto>\\d+)\\)"
)


def extraer_agenda(texto):
    nfc = unicodedata.normalize("NFC", texto)
    eventos = []
    for m in PATRON_EVENTO.finditer(nfc):
        d = m.groupdict()
        eventos.append({
            "hora": d["hora"],
            "titulo": " ".join(d["titulo"].split()),
            "monto": int(d["monto"]),
        })
    return eventos
`,
    hints: [{"level": 1, "text": "Valida horas reales `00:00–23:59` con `(?:[01]\\d|2[0-3]):[0-5]\\d`."}, {"level": 2, "text": "Usa cuantificador perezoso en `(?P<titulo>[^\\n$()]+?)` para no comerte el monto entre paréntesis."}, {"level": 3, "text": "Normaliza el texto a `NFC` y limpia espacios internos del título con `' '.join(d['titulo'].split())`."}],
    tests: [
      { label: "Caso típico: crónica con dos eventos válidos y una hora inválida", inputs: [], appendCode: `t = '10:30 - Taller de Python ($0)\\n25:99 - Hora mala ($500)\\n16:45 - Charla de Redes ($3500)'
print(extraer_agenda(t))`, expectedOutput: "[{'hora': '10:30', 'titulo': 'Taller de Python', 'monto': 0}, {'hora': '16:45', 'titulo': 'Charla de Redes', 'monto': 3500}]" },
      { label: "Caso borde: vacío y título en NFD con espacios extra", inputs: [], appendCode: `print(extraer_agenda(''))
print(extraer_agenda('09:00 -  Poesi\\u0301a   andina  ($1200)'))`, expectedOutput: "[]\n[{'hora': '09:00', 'titulo': 'Poesía andina', 'monto': 1200}]" },
      { label: "Caso oculto: múltiples eventos en el mismo texto", inputs: [], hidden: true, appendCode: `print(len(extraer_agenda('00:00 - A ($1) y 23:59 - B ($99) y 24:00 - C ($5)')))`, expectedOutput: "2" },
    ],
    astChecks: [{"requireDefs": ["extraer_agenda"], "message": "Define extraer_agenda(texto)."}, {"requireImports": ["re", "unicodedata"], "message": "Importa re y unicodedata."}, {"requireCalls": ["finditer", "groupdict", "normalize"], "message": "Usa finditer, groupdict y normalize."}],
  },
  "ej-m17-mb-1": {
    id: "ej-m17-mb-1",
    level: 1,
    title: "Mini Banco v5 · Etapa 1: Parser de extracto bancario tolerante a errores",
    description: "Define <code>parsear_extracto(texto)</code> usando regex con grupos con nombre (<code>fecha</code>, <code>tipo</code>, <code>cuenta</code>, <code>monto</code>, <code>glosa</code>) para líneas <code>YYYY-MM-DD | ABONO/CARGO | XX-NN | MONTO_POS | GLOSA</code>. Normaliza cada línea a <code>NFC</code>, colapsa espacios extra en la glosa, ignora líneas vacías y devuelve <code>(movimientos_validos, errores)</code> donde <code>errores</code> contiene tuplas <code>(num_linea, linea_limpia)</code> de las filas mal formadas sin detener el lote.",
    filename: "ej_m17_mb_1.py",
    starterCode: `import re
import unicodedata


def parsear_extracto(texto):
    # Devuelve (movimientos_validos, errores) sin abortar ante lineas mal formadas
    pass
`,
    solution: `import re
import unicodedata

PATRON_MOV = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*"
    r"(?P<tipo>ABONO|CARGO)\\s*\\|\\s*"
    r"(?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*"
    r"(?P<monto>[1-9]\\d*)\\s*\\|\\s*"
    r"(?P<glosa>.+)$"
)


def parsear_extracto(texto):
    validos = []
    errores = []
    for num, bruto in enumerate(texto.splitlines(), 1):
        limpia = unicodedata.normalize("NFC", bruto).strip()
        if not limpia:
            continue
        m = PATRON_MOV.fullmatch(limpia)
        if not m:
            errores.append((num, limpia))
            continue
        d = m.groupdict()
        d["monto"] = int(d["monto"])
        d["glosa"] = " ".join(d["glosa"].split())
        validos.append(d)
    return (validos, errores)
`,
    hints: [{"level": 1, "text": "Recorre `enumerate(texto.splitlines(), 1)` y salta líneas vacías con `if not limpia: continue`."}, {"level": 2, "text": "Usa `[1-9]\\d*` para rechazar montos en 0 o negativos directamente en la regex."}, {"level": 3, "text": "Si `fullmatch` devuelve `None`, agrega `(num, limpia)` a `errores` y sigue con la siguiente línea."}],
    tests: [
      { label: "Caso típico: lote con 2 válidas y 1 corrupta en medio", inputs: [], appendCode: `ext = '2026-11-28 | ABONO | CL-01 | 5000 | Depo\\u0301sito   inicial\\nBASURA\\n2026-11-29 | CARGO | CL-01 | 1200 | Cafe'
v, e = parsear_extracto(ext)
print(len(v), v[0]['glosa'], v[0]['monto'], e)`, expectedOutput: "2 Depósito inicial 5000 [(2, 'BASURA')]" },
      { label: "Caso borde: vacío, monto 0 y tipo inválido", inputs: [], appendCode: `print(parsear_extracto('   \\n  '))
v, e = parsear_extracto('2026-11-30 | ABONO | CL-01 | 0 | Cero\\n2026-11-30 | RETIRO | CL-01 | 500 | Mal')
print(len(v), len(e))`, expectedOutput: "([], [])\n0 2" },
      { label: "Caso oculto: cuentas de 4 dígitos y líneas en blanco intercaladas", inputs: [], hidden: true, appendCode: `v, e = parsear_extracto('\\n2026-11-30 | ABONO | PE-1024 | 9900 | Pago\\n\\nMAL')
print(v[0]['cuenta'], e[0][0])`, expectedOutput: "PE-1024 4" },
    ],
    astChecks: [{"requireDefs": ["parsear_extracto"], "message": "Define parsear_extracto(texto)."}, {"requireImports": ["re", "unicodedata"], "message": "Importa re y unicodedata."}, {"requireCalls": ["fullmatch", "groupdict", "normalize"], "message": "Usa fullmatch, groupdict y normalize."}],
  },
  "ej-m17-mb-2": {
    id: "ej-m17-mb-2",
    level: 2,
    title: "Mini Banco v5 · Etapa 2: Ingesta sobre IndiceCuentas de M16 manteniendo invariantes",
    description: "Partiendo de <code>IndiceCuentas</code> de Mini Banco v4 (M16), define <code>importar_extracto(banco, texto)</code> que parsee el extracto con regex, aplique cada <code>ABONO</code> y <code>CARGO</code> válido sobre <code>banco.obtener(cuenta)</code> y rechace sin abortar tanto las líneas mal formadas como los errores de negocio (cuenta inexistente o cargo mayor que saldo disponible). Devuelve <code>{'aplicados': int, 'errores_formato': int, 'errores_negocio': int}</code>.",
    filename: "ej_m17_mb_2.py",
    starterCode: `import re
import unicodedata


class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo inicial no puede ser negativo")
        if cuenta_id in self._cuentas:
            raise ValueError("Cuenta duplicada")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]


def importar_extracto(banco, texto):
    # Aplica movimientos validos sobre banco (IndiceCuentas) respetando invariantes
    pass
`,
    solution: `import re
import unicodedata


class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo inicial no puede ser negativo")
        if cuenta_id in self._cuentas:
            raise ValueError("Cuenta duplicada")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]


PATRON_V5 = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*"
    r"(?P<tipo>ABONO|CARGO)\\s*\\|\\s*"
    r"(?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*"
    r"(?P<monto>[1-9]\\d*)\\s*\\|\\s*"
    r"(?P<glosa>.+)$"
)


def importar_extracto(banco, texto):
    aplicados = 0
    errores_formato = 0
    errores_negocio = 0
    for bruto in texto.splitlines():
        limpia = unicodedata.normalize("NFC", bruto).strip()
        if not limpia:
            continue
        m = PATRON_V5.fullmatch(limpia)
        if not m:
            errores_formato += 1
            continue
        d = m.groupdict()
        monto = int(d["monto"])
        try:
            cta = banco.obtener(d["cuenta"])
        except KeyError:
            errores_negocio += 1
            continue
        if d["tipo"] == "ABONO":
            cta["saldo"] += monto
            aplicados += 1
        elif cta["saldo"] >= monto:
            cta["saldo"] -= monto
            aplicados += 1
        else:
            errores_negocio += 1
    return {
        "aplicados": aplicados,
        "errores_formato": errores_formato,
        "errores_negocio": errores_negocio,
    }
`,
    hints: [{"level": 1, "text": "Reutiliza `banco.obtener(cuenta)` dentro de `try ... except KeyError:` para contabilizar cuentas inexistentes en `errores_negocio`."}, {"level": 2, "text": "Antes de aplicar un `CARGO`, comprueba `cta['saldo'] >= monto`; si no alcanza, incrementa `errores_negocio` sin tocar el saldo."}, {"level": 3, "text": "Devuelve exactamente las llaves `'aplicados'`, `'errores_formato'` y `'errores_negocio'`."}],
    tests: [
      { label: "Caso típico: abono, cargo válido, sobregiro, cuenta ausente y formato roto", inputs: [], appendCode: `b = IndiceCuentas()
b.registrar('CL-01', 'Ana', 10000)
ext = """2026-11-28 | ABONO | CL-01 | 5000 | Sueldo
2026-11-28 | CARGO | CL-01 | 3000 | Luz
2026-11-28 | CARGO | CL-01 | 99999 | Sobregiro
2026-11-28 | ABONO | CL-99 | 1000 | No existe
LINEA ROTA"""
print(importar_extracto(b, ext), b.obtener('CL-01')['saldo'])`, expectedOutput: "{'aplicados': 2, 'errores_formato': 1, 'errores_negocio': 2} 12000" },
      { label: "Caso borde: extracto vacío no altera saldo", inputs: [], appendCode: `b = IndiceCuentas()
b.registrar('CL-01', 'Ana', 500)
print(importar_extracto(b, ''), b.obtener('CL-01')['saldo'])`, expectedOutput: "{'aplicados': 0, 'errores_formato': 0, 'errores_negocio': 0} 500" },
      { label: "Caso oculto: cargo exacto deja saldo en 0", inputs: [], hidden: true, appendCode: `b = IndiceCuentas()
b.registrar('CL-01', 'Ana', 2000)
print(importar_extracto(b, '2026-11-30 | CARGO | CL-01 | 2000 | Exacto'), b.obtener('CL-01')['saldo'])`, expectedOutput: "{'aplicados': 1, 'errores_formato': 0, 'errores_negocio': 0} 0" },
    ],
    astChecks: [{"requireClasses": ["IndiceCuentas"], "message": "Mantiene IndiceCuentas de Mini Banco v4."}, {"requireDefs": ["importar_extracto"], "message": "Define importar_extracto(banco, texto)."}, {"requireImports": ["re", "unicodedata"], "message": "Importa re y unicodedata."}, {"requireTryExcept": true, "message": "Captura KeyError de IndiceCuentas.obtener."}, {"requireExceptTypes": ["KeyError"], "message": "Captura explícitamente KeyError."}],
  },
  "ej-m17-mb-3": {
    id: "ej-m17-mb-3",
    level: 3,
    title: "Mini Banco v5 · Etapa 3: Generador de cartola formateada con textwrap",
    description: "Define <code>generar_reporte_cartola(cuenta_id, saldo, movimientos)</code> que normalice cada glosa a <code>NFC</code>, la recorte a máximo 20 caracteres con <code>textwrap.shorten(glosa, width=20, placeholder='...')</code> y devuelva una cadena con cabecera <code>f'CARTOLA {cuenta_id} | SALDO: {saldo:,d}'</code>, línea de 46 guiones, cada fila <code>f'{fecha} | {tipo:&lt;5} | {monto:&gt;8,d} | {glosa_corta}'</code> (o <code>'(Sin movimientos)'</code> si la lista está vacía).",
    filename: "ej_m17_mb_3.py",
    starterCode: `import textwrap
import unicodedata


def generar_reporte_cartola(cuenta_id, saldo, movimientos):
    # Formatea la cartola con f-strings, unicodedata.normalize y textwrap.shorten
    pass
`,
    solution: `import textwrap
import unicodedata


def generar_reporte_cartola(cuenta_id, saldo, movimientos):
    lineas = [
        f"CARTOLA {cuenta_id} | SALDO: {saldo:,d}",
        "-" * 46,
    ]
    if not movimientos:
        lineas.append("(Sin movimientos)")
        return "\\n".join(lineas)
    for m in movimientos:
        glosa_nfc = unicodedata.normalize("NFC", m["glosa"])
        glosa_corta = textwrap.shorten(glosa_nfc, width=20, placeholder="...")
        lineas.append(f"{m['fecha']} | {m['tipo']:<5} | {m['monto']:>8,d} | {glosa_corta}")
    return "\\n".join(lineas)
`,
    hints: [{"level": 1, "text": "Empieza con `[f'CARTOLA {cuenta_id} | SALDO: {saldo:,d}', '-' * 46]`."}, {"level": 2, "text": "Si `not movimientos`, añade `'(Sin movimientos)'` y retorna `'\\n'.join(lineas)`."}, {"level": 3, "text": "Para cada movimiento normaliza `m['glosa']` a `NFC`, acórtala con `textwrap.shorten(..., width=20, placeholder='...')` y alinea con f-strings."}],
    tests: [
      { label: "Caso típico: dos movimientos con glosa larga en NFD", inputs: [], appendCode: `movs = [
    {"fecha": "2026-11-28", "tipo": "ABONO", "monto": 45000, "glosa": "Depo\\u0301sito sueldo mensual oficina"},
    {"fecha": "2026-11-29", "tipo": "CARGO", "monto": 1200, "glosa": "Café"},
]
print(generar_reporte_cartola("CL-01", 43800, movs))`, expectedOutput: "CARTOLA CL-01 | SALDO: 43,800\n----------------------------------------------\n2026-11-28 | ABONO |   45,000 | Depósito sueldo...\n2026-11-29 | CARGO |    1,200 | Café" },
      { label: "Caso borde: cuenta sin movimientos", inputs: [], appendCode: `print(generar_reporte_cartola('CL-09', 0, []))`, expectedOutput: "CARTOLA CL-09 | SALDO: 0\n----------------------------------------------\n(Sin movimientos)" },
      { label: "Caso oculto: saldo millonario y glosa exacta de 20 caracteres", inputs: [], hidden: true, appendCode: `print(generar_reporte_cartola('CO-12', 1200000, [{'fecha': '2026-11-30', 'tipo': 'ABONO', 'monto': 1200000, 'glosa': 'Transferencia exacta'}]))`, expectedOutput: "CARTOLA CO-12 | SALDO: 1,200,000\n----------------------------------------------\n2026-11-30 | ABONO | 1,200,000 | Transferencia exacta" },
    ],
    astChecks: [{"requireDefs": ["generar_reporte_cartola"], "message": "Define generar_reporte_cartola."}, {"requireImports": ["textwrap", "unicodedata"], "message": "Importa textwrap y unicodedata."}, {"requireCalls": ["shorten", "normalize"], "message": "Usa textwrap.shorten y unicodedata.normalize."}, {"requireFString": true, "message": "Usa f-strings para formatear la cartola."}],
  },
  "ej-m18-1-1": {
    id: "ej-m18-1-1",
    level: 1,
    title: "Ejercicio M18.1.1 (Nivel 1): Clasificador de estrategia de concurrencia",
    description: "Define <code>elegir_estrategia(tipo_carga, cantidad)</code> que reciba <code>tipo_carga</code> (<code>'cpu'</code> o <code>'io'</code>) y un entero <code>cantidad &gt;= 0</code>. Devuelve <code>'secuencial'</code> si <code>cantidad &lt;= 1</code>; si es <code>'cpu'</code> devuelve <code>'multiprocessing'</code>; si es <code>'io'</code> devuelve <code>'asyncio'</code> si <code>cantidad &gt;= 20</code> o <code>'threading'</code> si <code>2 &lt;= cantidad &lt; 20</code>. Para cualquier otro <code>tipo_carga</code> o <code>cantidad &lt; 0</code> lanza <code>ValueError</code>.",
    filename: "ej_m18_1_1.py",
    starterCode: `def elegir_estrategia(tipo_carga, cantidad):
    # Valida entradas y devuelve 'secuencial', 'multiprocessing', 'threading' o 'asyncio'
    pass
`,
    solution: `def elegir_estrategia(tipo_carga, cantidad):
    if tipo_carga not in ("cpu", "io") or cantidad < 0:
        raise ValueError("Parametros invalidos")
    if cantidad <= 1:
        return "secuencial"
    if tipo_carga == "cpu":
        return "multiprocessing"
    return "asyncio" if cantidad >= 20 else "threading"
`,
    hints: [{"level": 1, "text": "Primero valida `tipo_carga not in ('cpu', 'io') or cantidad < 0` lanzando `ValueError`."}, {"level": 2, "text": "Si `cantidad <= 1`, devuelve `'secuencial'` sin importar el tipo de carga."}, {"level": 3, "text": "Para `'cpu'` con `cantidad >= 2` devuelve `'multiprocessing'`; para `'io'` distingue `cantidad >= 20` (`'asyncio'`) vs `< 20` (`'threading'`)."}],
    tests: [
      { label: "Casos típicos de cada estrategia", inputs: [], appendCode: `print(elegir_estrategia('cpu', 4), elegir_estrategia('io', 5), elegir_estrategia('io', 25))`, expectedOutput: "multiprocessing threading asyncio" },
      { label: "Casos borde: cantidad 0, 1, frontera 20 y ValueError", inputs: [], appendCode: `print(elegir_estrategia('cpu', 0), elegir_estrategia('io', 1), elegir_estrategia('io', 20))
try:
    elegir_estrategia('red', 5)
except ValueError:
    print('VAL_ERR')`, expectedOutput: "secuencial secuencial asyncio\nVAL_ERR" },
      { label: "Caso oculto: cantidad negativa y frontera 19", inputs: [], hidden: true, appendCode: `print(elegir_estrategia('io', 19))
try:
    elegir_estrategia('cpu', -1)
except ValueError:
    print('NEG_ERR')`, expectedOutput: "threading\nNEG_ERR" },
    ],
    astChecks: [{"requireDefs": ["elegir_estrategia"], "message": "Define elegir_estrategia(tipo_carga, cantidad)."}, {"requireRaise": true, "message": "Lanza ValueError para entradas inválidas."}, {"requireIf": true, "message": "Usa condicionales para elegir la estrategia."}],
  },
  "ej-m18-1-2": {
    id: "ej-m18-1-2",
    level: 2,
    title: "Ejercicio M18.1.2 (Nivel 2): Simulación determinista del GIL vs multiproceso",
    description: "Define <code>comparar_gil_vs_procesos(cargas, nucleos)</code> que reciba una lista de enteros positivos <code>cargas</code> (unidades de CPU por tarea) y un entero <code>nucleos &gt;= 1</code>. Devuelve una tupla <code>(turnos_gil, turnos_paralelo)</code> donde <code>turnos_gil</code> es la suma total de <code>cargas</code> (serializado por el GIL) y <code>turnos_paralelo</code> es el máximo de cargas asignadas greedy (ordenando de mayor a menor y asignando siempre al núcleo menos cargado). Si <code>cargas</code> está vacía devuelve <code>(0, 0)</code>; si <code>nucleos &lt; 1</code> lanza <code>ValueError</code>.",
    filename: "ej_m18_1_2.py",
    starterCode: `def comparar_gil_vs_procesos(cargas, nucleos):
    # Calcula (turnos_gil, turnos_paralelo) de forma determinista
    pass
`,
    solution: `def comparar_gil_vs_procesos(cargas, nucleos):
    if nucleos < 1:
        raise ValueError("nucleos debe ser >= 1")
    if not cargas:
        return (0, 0)
    turnos_gil = sum(cargas)
    cubetas = [0] * nucleos
    for c in sorted(cargas, reverse=True):
        idx = cubetas.index(min(cubetas))
        cubetas[idx] += c
    return (turnos_gil, max(cubetas))
`,
    hints: [{"level": 1, "text": "Valida `if nucleos < 1: raise ValueError(...)` y `if not cargas: return (0, 0)`."}, {"level": 2, "text": "Inicializa `cubetas = [0] * nucleos` y recorre `sorted(cargas, reverse=True)`."}, {"level": 3, "text": "En cada iteración suma `c` al índice del mínimo de `cubetas` y devuelve `(sum(cargas), max(cubetas))`."}],
    tests: [
      { label: "Caso típico: 4 cargas en 2 núcleos", inputs: [], appendCode: `print(comparar_gil_vs_procesos([40, 40, 20, 20], 2))`, expectedOutput: "(120, 60)" },
      { label: "Casos borde: vacío, 1 núcleo y nucleos=0", inputs: [], appendCode: `print(comparar_gil_vs_procesos([], 4))
print(comparar_gil_vs_procesos([10, 20], 1))
try:
    comparar_gil_vs_procesos([10], 0)
except ValueError:
    print('VAL_ERR')`, expectedOutput: "(0, 0)\n(30, 30)\nVAL_ERR" },
      { label: "Caso oculto: más núcleos que tareas", inputs: [], hidden: true, appendCode: `print(comparar_gil_vs_procesos([15, 50, 10], 8))`, expectedOutput: "(75, 50)" },
    ],
    astChecks: [{"requireDefs": ["comparar_gil_vs_procesos"], "message": "Define comparar_gil_vs_procesos."}, {"requireLoops": ["for"], "message": "Usa un bucle for para repartir las cargas."}, {"requireRaise": true, "message": "Lanza ValueError si nucleos < 1."}],
  },
  "ej-e18-1": {
    id: "ej-e18-1",
    level: 1,
    title: "Ejercicio E18.1 (Nivel 1): Proteger cuenta compartida con threading.Lock",
    description: "Define <code>CuentaProtegida(saldo_inicial=0)</code> usando un <code>threading.Lock()</code> interno. Debe ofrecer <code>depositar(monto)</code> (lanza <code>ValueError</code> si <code>monto &lt;= 0</code>), <code>retirar(monto)</code> (lanza <code>ValueError</code> si <code>monto &lt;= 0</code> o si excede el saldo) y <code>saldo()</code>, ejecutando cada lectura/actualización dentro de <code>with self._lock:</code>.",
    filename: "ej_e18_1.py",
    starterCode: `import threading


class CuentaProtegida:
    def __init__(self, saldo_inicial=0):
        # Inicializa saldo y threading.Lock()
        pass

    def depositar(self, monto):
        pass

    def retirar(self, monto):
        pass

    def saldo(self):
        pass
`,
    solution: `import threading


class CuentaProtegida:
    def __init__(self, saldo_inicial=0):
        if saldo_inicial < 0:
            raise ValueError("Saldo inicial invalido")
        self._saldo = saldo_inicial
        self._lock = threading.Lock()

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto debe ser positivo")
        with self._lock:
            self._saldo += monto

    def retirar(self, monto):
        if monto <= 0:
            raise ValueError("Monto debe ser positivo")
        with self._lock:
            if monto > self._saldo:
                raise ValueError("Saldo insuficiente")
            self._saldo -= monto

    def saldo(self):
        with self._lock:
            return self._saldo
`,
    hints: [{"level": 1, "text": "Crea `self._lock = threading.Lock()` en `__init__` y valida `saldo_inicial < 0`."}, {"level": 2, "text": "Usa `with self._lock:` en `depositar`, `retirar` y `saldo` para garantizar exclusión mutua."}, {"level": 3, "text": "En `retirar`, verifica `monto > self._saldo` dentro del `with self._lock:` antes de descontar."}],
    tests: [
      { label: "Caso típico: depósitos y retiros protegidos", inputs: [], appendCode: `c = CuentaProtegida(1000)
c.depositar(500)
c.retirar(300)
print(c.saldo())`, expectedOutput: "1200" },
      { label: "Casos borde: sobregiro y monto <= 0 lanzan ValueError", inputs: [], appendCode: `c = CuentaProtegida(100)
errs = []
for fn in (lambda: c.retirar(200), lambda: c.depositar(0), lambda: c.retirar(-5)):
    try:
        fn()
    except ValueError:
        errs.append('V')
print(errs, c.saldo())`, expectedOutput: "['V', 'V', 'V'] 100" },
      { label: "Caso oculto: saldo inicial negativo y retiro exacto a 0", inputs: [], hidden: true, appendCode: `try:
    CuentaProtegida(-1)
except ValueError:
    print('NEG_OK')
c = CuentaProtegida(50)
c.retirar(50)
print(c.saldo())`, expectedOutput: "NEG_OK\n0" },
    ],
    astChecks: [{"requireClasses": ["CuentaProtegida"], "message": "Define la clase CuentaProtegida."}, {"requireImports": ["threading"], "message": "Importa threading."}, {"requireCalls": ["Lock"], "message": "Crea un threading.Lock()."}, {"requireWith": true, "message": "Usa with self._lock: para proteger la sección crítica."}, {"requireRaise": true, "message": "Lanza ValueError ante montos inválidos o sobregiros."}],
  },
  "ej-m18-2-2": {
    id: "ej-m18-2-2",
    level: 2,
    title: "Ejercicio M18.2.2 (Nivel 2): Cola de atención de caja con queue.Queue y Lock",
    description: "Define <code>procesar_cola_caja(pedidos)</code> usando <code>queue.Queue()</code> y <code>threading.Lock()</code>: inserta cada tupla <code>(cliente, monto)</code> con <code>put()</code>, luego extrae en orden FIFO con <code>get()</code> + <code>task_done()</code> acumulando el total por cliente en un diccionario dentro de <code>with lock:</code> (ignorando montos <code>&lt;= 0</code>) y devuelve el diccionario.",
    filename: "ej_m18_2_2.py",
    starterCode: `import queue
import threading


def procesar_cola_caja(pedidos):
    # Encola en queue.Queue, procesa en FIFO y acumula protegido con threading.Lock
    pass
`,
    solution: `import queue
import threading


def procesar_cola_caja(pedidos):
    cola = queue.Queue()
    candado = threading.Lock()
    totales = {}
    for item in pedidos:
        cola.put(item)
    while not cola.empty():
        cliente, monto = cola.get()
        if monto > 0:
            with candado:
                totales[cliente] = totales.get(cliente, 0) + monto
        cola.task_done()
    return totales
`,
    hints: [{"level": 1, "text": "Crea `cola = queue.Queue()` y `candado = threading.Lock()`."}, {"level": 2, "text": "Encola cada tupla con `cola.put(item)` y luego procesa con `while not cola.empty():`."}, {"level": 3, "text": "Llama `cola.task_done()` por cada elemento extraído y acumula dentro de `with candado:`."}],
    tests: [
      { label: "Caso típico: varios clientes con múltiples compras", inputs: [], appendCode: `print(procesar_cola_caja([('Ana', 1000), ('Luis', 500), ('Ana', 250)]))`, expectedOutput: "{'Ana': 1250, 'Luis': 500}" },
      { label: "Caso borde: lista vacía y montos <= 0 ignorados", inputs: [], appendCode: `print(procesar_cola_caja([]))
print(procesar_cola_caja([('Ana', 0), ('Luis', -10), ('Ana', 300)]))`, expectedOutput: "{}\n{'Ana': 300}" },
      { label: "Caso oculto: solo montos inválidos", inputs: [], hidden: true, appendCode: `print(procesar_cola_caja([('X', 0), ('Y', -5)]))`, expectedOutput: "{}" },
    ],
    astChecks: [{"requireDefs": ["procesar_cola_caja"], "message": "Define procesar_cola_caja(pedidos)."}, {"requireImports": ["queue", "threading"], "message": "Importa queue y threading."}, {"requireCalls": ["Queue", "Lock", "put", "get", "task_done"], "message": "Usa Queue, Lock, put, get y task_done."}, {"requireWith": true, "message": "Usa with candado: para actualizar totales."}],
  },
  "ej-e18-2": {
    id: "ej-e18-2",
    level: 1,
    title: "Ejercicio E18.2 (Nivel 1): Particionador de lotes CPU-bound",
    description: "Define <code>repartir_lotes(datos, trabajadores)</code> que divida la lista <code>datos</code> en lotes contiguos equilibrados (máximo <code>trabajadores</code> lotes no vacíos, de tamaño <code>ceil(len(datos) / trabajadores)</code>). Si <code>datos</code> está vacía devuelve <code>[]</code>; si <code>trabajadores &lt; 1</code> lanza <code>ValueError</code>.",
    filename: "ej_e18_2.py",
    starterCode: `def repartir_lotes(datos, trabajadores):
    # Divide datos en lotes contiguos para repartir en un pool de procesos
    pass
`,
    solution: `def repartir_lotes(datos, trabajadores):
    if trabajadores < 1:
        raise ValueError("trabajadores debe ser >= 1")
    if not datos:
        return []
    tam = (len(datos) + trabajadores - 1) // trabajadores
    return [datos[i:i + tam] for i in range(0, len(datos), tam)]
`,
    hints: [{"level": 1, "text": "Valida `trabajadores < 1` lanzando `ValueError` y devuelve `[]` si `datos` está vacía."}, {"level": 2, "text": "Calcula el tamaño de lote techo con `(len(datos) + trabajadores - 1) // trabajadores`."}, {"level": 3, "text": "Usa rebanado `[datos[i:i + tam] for i in range(0, len(datos), tam)]`."}],
    tests: [
      { label: "Caso típico: 10 elementos en 3 trabajadores", inputs: [], appendCode: `print(repartir_lotes(list(range(1, 11)), 3))`, expectedOutput: "[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10]]" },
      { label: "Casos borde: lista vacía, más trabajadores que datos y trabajadores=0", inputs: [], appendCode: `print(repartir_lotes([], 4))
print(repartir_lotes([7, 8], 5))
try:
    repartir_lotes([1], 0)
except ValueError:
    print('VAL_ERR')`, expectedOutput: "[]\n[[7], [8]]\nVAL_ERR" },
      { label: "Caso oculto: división exacta en 2 lotes", inputs: [], hidden: true, appendCode: `print(repartir_lotes([10, 20, 30, 40], 2))`, expectedOutput: "[[10, 20], [30, 40]]" },
    ],
    astChecks: [{"requireDefs": ["repartir_lotes"], "message": "Define repartir_lotes(datos, trabajadores)."}, {"requireSlices": true, "message": "Usa rebanado de listas para crear los lotes."}, {"requireRaise": true, "message": "Lanza ValueError si trabajadores < 1."}],
  },
  "ej-m18-3-2": {
    id: "ej-m18-3-2",
    level: 2,
    title: "Ejercicio M18.3.2 (Nivel 2): Verificador de serialización pickle para pools",
    description: "Define <code>es_serializable(objeto)</code> usando <code>pickle.dumps(objeto)</code> que devuelva <code>True</code> si el objeto puede enviarse a un proceso trabajador de <code>multiprocessing</code> y <code>False</code> si lanza cualquier excepción al serializarse.",
    filename: "ej_m18_3_2.py",
    starterCode: `import pickle


def es_serializable(objeto):
    # Intenta pickle.dumps(objeto) y devuelve True/False
    pass
`,
    solution: `import pickle


def es_serializable(objeto):
    try:
        pickle.dumps(objeto)
        return True
    except Exception:
        return False
`,
    hints: [{"level": 1, "text": "Envuelve `pickle.dumps(objeto)` dentro de un bloque `try ... except Exception:`."}, {"level": 2, "text": "Si `pickle.dumps` termina sin error, retorna `True`."}, {"level": 3, "text": "Si falla (como ocurre con una `lambda` o función local), retorna `False`."}],
    tests: [
      { label: "Caso típico: función top-level y datos vs lambda", inputs: [], appendCode: `print(es_serializable([1, {'a': 2}]), es_serializable(es_serializable), es_serializable(lambda x: x + 1))`, expectedOutput: "True True False" },
      { label: "Caso borde: None y función anidada local", inputs: [], appendCode: `def externa():
    def interna(): return 1
    return interna
print(es_serializable(None), es_serializable(externa()))`, expectedOutput: "True False" },
      { label: "Caso oculto: tupla con enteros y texto Unicode", inputs: [], hidden: true, appendCode: `print(es_serializable(('Valparaíso', 2026, True)))`, expectedOutput: "True" },
    ],
    astChecks: [{"requireDefs": ["es_serializable"], "message": "Define es_serializable(objeto)."}, {"requireImports": ["pickle"], "message": "Importa pickle."}, {"requireCalls": ["dumps"], "message": "Usa pickle.dumps."}, {"requireTryExcept": true, "message": "Captura errores de serialización con try/except."}],
  },
  "ej-e18-3": {
    id: "ej-e18-3",
    level: 1,
    title: "Ejercicio E18.3 (Nivel 1): Consultas simultáneas a sucursales con asyncio.gather",
    description: "Define la corrutina <code>consultar_sucursales(sucursales)</code> usando <code>asyncio.gather</code> (y una corrutina auxiliar que haga <code>await asyncio.sleep(0)</code>, sin usar <code>time.sleep</code>) para devolver la lista <code>[f'OK:{nombre}' for nombre in sucursales]</code> preservando el orden original. Si la lista está vacía devuelve <code>[]</code>.",
    filename: "ej_e18_3.py",
    starterCode: `import asyncio


async def consultar_sucursales(sucursales):
    # Usa asyncio.gather y await asyncio.sleep(0) sin time.sleep
    pass
`,
    solution: `import asyncio


async def _consultar_una(nombre):
    await asyncio.sleep(0)
    return f"OK:{nombre}"


async def consultar_sucursales(sucursales):
    if not sucursales:
        return []
    return list(await asyncio.gather(*(_consultar_una(s) for s in sucursales)))
`,
    hints: [{"level": 1, "text": "Define una corrutina auxiliar `async def _consultar_una(nombre):` que ejecute `await asyncio.sleep(0)` y retorne `f'OK:{nombre}'`."}, {"level": 2, "text": "Usa `await asyncio.gather(*(_consultar_una(s) for s in sucursales))` para lanzarlas concurrentemente."}, {"level": 3, "text": "No importes ni llames `time.sleep`."}],
    tests: [
      { label: "Caso típico: 3 sucursales en orden preservado", inputs: [], appendCode: `import asyncio
print(asyncio.run(consultar_sucursales(['Valparaiso', 'Lima', 'Bogota'])))`, expectedOutput: "['OK:Valparaiso', 'OK:Lima', 'OK:Bogota']" },
      { label: "Caso borde: lista vacía y 1 sola sucursal", inputs: [], appendCode: `import asyncio
print(asyncio.run(consultar_sucursales([])))
print(asyncio.run(consultar_sucursales(['Quito'])))`, expectedOutput: "[]\n['OK:Quito']" },
      { label: "Caso oculto: 5 sucursales", inputs: [], hidden: true, appendCode: `import asyncio
print(len(asyncio.run(consultar_sucursales(['A','B','C','D','E']))))`, expectedOutput: "5" },
    ],
    astChecks: [{"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"forbidImports": ["time"], "message": "No uses time.sleep en código asíncrono."}, {"requireCalls": ["gather", "sleep"], "message": "Usa asyncio.gather y asyncio.sleep."}],
  },
  "ej-m18-4-2": {
    id: "ej-m18-4-2",
    level: 2,
    title: "Ejercicio M18.4.2 (Nivel 2): Verificador de intercalado cooperativo",
    description: "Define la función síncrona <code>traza_cooperativa(nombres)</code> que ejecute internamente <code>asyncio.run(...)</code> con <code>asyncio.gather</code> sobre corrutinas que registren <code>f'ini:{n}'</code>, cedan el turno con <code>await asyncio.sleep(0)</code> y luego registren <code>f'fin:{n}'</code>. Devuelve la lista de eventos en orden de ejecución.",
    filename: "ej_m18_4_2.py",
    starterCode: `import asyncio


def traza_cooperativa(nombres):
    # Ejecuta asyncio.run() + asyncio.gather() y devuelve la traza ['ini:...', ..., 'fin:...']
    pass
`,
    solution: `import asyncio


def traza_cooperativa(nombres):
    traza = []

    async def _tarea(nombre):
        traza.append(f"ini:{nombre}")
        await asyncio.sleep(0)
        traza.append(f"fin:{nombre}")

    async def _main():
        await asyncio.gather(*(_tarea(n) for n in nombres))

    asyncio.run(_main())
    return traza
`,
    hints: [{"level": 1, "text": "Crea `traza = []` y define dentro una corrutina `_tarea(nombre)` que haga `append('ini:...')`, `await asyncio.sleep(0)` y `append('fin:...')`."}, {"level": 2, "text": "Lanza todas las tareas con `await asyncio.gather(*(_tarea(n) for n in nombres))` dentro de `_main()`."}, {"level": 3, "text": "Ejecuta `asyncio.run(_main())` y devuelve `traza`."}],
    tests: [
      { label: "Caso típico: todos inician antes de que cualquiera termine", inputs: [], appendCode: `print(traza_cooperativa(['A', 'B', 'C']))`, expectedOutput: "['ini:A', 'ini:B', 'ini:C', 'fin:A', 'fin:B', 'fin:C']" },
      { label: "Caso borde: lista vacía y un solo elemento", inputs: [], appendCode: `print(traza_cooperativa([]))
print(traza_cooperativa(['X']))`, expectedOutput: "[]\n['ini:X', 'fin:X']" },
      { label: "Caso oculto: 2 tareas intercaladas", inputs: [], hidden: true, appendCode: `print(traza_cooperativa(['CL', 'PE']))`, expectedOutput: "['ini:CL', 'ini:PE', 'fin:CL', 'fin:PE']" },
    ],
    astChecks: [{"requireDefs": ["traza_cooperativa"], "message": "Define traza_cooperativa(nombres)."}, {"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"forbidImports": ["time"], "message": "Usa asyncio.sleep(0), nunca time.sleep."}, {"requireCalls": ["run", "gather", "sleep"], "message": "Usa asyncio.run, asyncio.gather y asyncio.sleep."}],
  },
  "ej-e18-4": {
    id: "ej-e18-4",
    level: 2,
    title: "Ejercicio E18.4 (Nivel 2): Límite de concurrencia con asyncio.Semaphore",
    description: "Define la corrutina <code>descargar_con_limite(items, limite)</code> usando <code>asyncio.Semaphore(limite)</code> y <code>asyncio.gather</code>. Debe validar <code>limite &gt;= 1</code> (si no, lanza <code>ValueError</code>), procesar cada ítem dentro de <code>async with sem:</code> haciendo <code>await asyncio.sleep(0)</code> y devolver <code>(resultados, pico_maximo)</code> donde <code>resultados</code> es <code>[f'descargado:{x}' for x in items]</code> y <code>pico_maximo &lt;= limite</code>.",
    filename: "ej_e18_4.py",
    starterCode: `import asyncio


async def descargar_con_limite(items, limite):
    # Usa asyncio.Semaphore(limite) y devuelve (resultados, pico_maximo)
    pass
`,
    solution: `import asyncio


async def descargar_con_limite(items, limite):
    if limite < 1:
        raise ValueError("limite debe ser >= 1")
    if not items:
        return ([], 0)
    sem = asyncio.Semaphore(limite)
    activas = 0
    pico = 0

    async def _bajar(item):
        nonlocal activas, pico
        async with sem:
            activas += 1
            if activas > pico:
                pico = activas
            await asyncio.sleep(0)
            activas -= 1
        return f"descargado:{item}"

    resultados = list(await asyncio.gather(*(_bajar(x) for x in items)))
    return (resultados, pico)
`,
    hints: [{"level": 1, "text": "Valida `if limite < 1: raise ValueError(...)` y `if not items: return ([], 0)`."}, {"level": 2, "text": "Usa `nonlocal activas, pico` dentro de `_bajar(item)` y actualiza `activas` dentro de `async with sem:` antes y después de `await asyncio.sleep(0)`."}, {"level": 3, "text": "Devuelve `(resultados, pico)` tras `await asyncio.gather(...)`."}],
    tests: [
      { label: "Caso típico: 5 ítems con límite 2", inputs: [], appendCode: `import asyncio
res, pico = asyncio.run(descargar_con_limite(['a','b','c','d','e'], 2))
print(res, pico)`, expectedOutput: "['descargado:a', 'descargado:b', 'descargado:c', 'descargado:d', 'descargado:e'] 2" },
      { label: "Casos borde: lista vacía y limite=0", inputs: [], appendCode: `import asyncio
print(asyncio.run(descargar_con_limite([], 3)))
try:
    asyncio.run(descargar_con_limite(['x'], 0))
except ValueError:
    print('VAL_ERR')`, expectedOutput: "([], 0)\nVAL_ERR" },
      { label: "Caso oculto: límite mayor que cantidad de ítems", inputs: [], hidden: true, appendCode: `import asyncio
res, pico = asyncio.run(descargar_con_limite([1, 2], 5))
print(len(res), pico)`, expectedOutput: "2 2" },
    ],
    astChecks: [{"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"requireCalls": ["Semaphore", "gather", "sleep"], "message": "Usa Semaphore, gather y sleep."}, {"requireRaise": true, "message": "Lanza ValueError si limite < 1."}],
  },
  "ej-e18-5": {
    id: "ej-e18-5",
    level: 2,
    title: "Ejercicio E18.5 (Nivel 2): Productor y consumidor con asyncio.Queue",
    description: "Define la corrutina <code>procesar_cola_async(tareas)</code> usando <code>asyncio.Queue()</code>: un productor inserta cada tarea con <code>await cola.put(t)</code> y luego envía el centinela <code>None</code>; un consumidor lee con <code>await cola.get()</code>, transforma cada texto a <code>t.upper()</code> tras <code>await asyncio.sleep(0)</code>, llama <code>cola.task_done()</code> y se detiene al recibir <code>None</code>. Devuelve la lista de resultados.",
    filename: "ej_e18_5.py",
    starterCode: `import asyncio


async def procesar_cola_async(tareas):
    # Implementa productor y consumidor con asyncio.Queue y centinela None
    pass
`,
    solution: `import asyncio


async def procesar_cola_async(tareas):
    cola = asyncio.Queue()
    salida = []

    async def productor():
        for t in tareas:
            await cola.put(t)
        await cola.put(None)

    async def consumidor():
        while True:
            item = await cola.get()
            if item is None:
                cola.task_done()
                break
            await asyncio.sleep(0)
            salida.append(item.upper())
            cola.task_done()

    await asyncio.gather(productor(), consumidor())
    return salida
`,
    hints: [{"level": 1, "text": "Crea `cola = asyncio.Queue()` y dos corrutinas internas `productor()` y `consumidor()`."}, {"level": 2, "text": "El productor inserta todos los elementos y al final hace `await cola.put(None)`."}, {"level": 3, "text": "El consumidor hace `break` cuando `item is None` (llamando antes a `cola.task_done()`)."}],
    tests: [
      { label: "Caso típico: 3 tareas en orden FIFO", inputs: [], appendCode: `import asyncio
print(asyncio.run(procesar_cola_async(['boleta', 'pago', 'cierre'])))`, expectedOutput: "['BOLETA', 'PAGO', 'CIERRE']" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `import asyncio
print(asyncio.run(procesar_cola_async([])))`, expectedOutput: "[]" },
      { label: "Caso oculto: tildes en español", inputs: [], hidden: true, appendCode: `import asyncio
print(asyncio.run(procesar_cola_async(['depósito', 'ñuñoa'])))`, expectedOutput: "['DEPÓSITO', 'ÑUÑOA']" },
    ],
    astChecks: [{"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"requireCalls": ["Queue", "put", "get", "task_done", "gather"], "message": "Usa asyncio.Queue con put, get, task_done y gather."}],
  },
  "ej-e18-6": {
    id: "ej-e18-6",
    level: 3,
    title: "Ejercicio E18.6 (Nivel 3): Control de tiempo de espera con asyncio.wait_for",
    description: "Define la corrutina <code>ejecutar_con_timeout(coro, limite_seg, respaldo='TIMEOUT')</code> usando <code>asyncio.wait_for(coro, timeout=limite_seg)</code>: si la corrutina termina a tiempo devuelve su resultado; si lanza <code>TimeoutError</code> devuelve <code>respaldo</code> sin propagar la excepción.",
    filename: "ej_e18_6.py",
    starterCode: `import asyncio


async def ejecutar_con_timeout(coro, limite_seg, respaldo="TIMEOUT"):
    # Usa asyncio.wait_for y captura TimeoutError devolviendo respaldo
    pass
`,
    solution: `import asyncio


async def ejecutar_con_timeout(coro, limite_seg, respaldo="TIMEOUT"):
    try:
        return await asyncio.wait_for(coro, timeout=limite_seg)
    except TimeoutError:
        return respaldo
`,
    hints: [{"level": 1, "text": "Envuelve `return await asyncio.wait_for(coro, timeout=limite_seg)` en un bloque `try`."}, {"level": 2, "text": "Captura `except TimeoutError:` y devuelve `respaldo`."}, {"level": 3, "text": "En Python 3.12, `TimeoutError` captura directamente los timeouts de `asyncio.wait_for`."}],
    tests: [
      { label: "Caso típico: corrutina rápida pasa y lenta devuelve respaldo", inputs: [], appendCode: `import asyncio
async def rapida():
    await asyncio.sleep(0)
    return 'OK'
async def lenta():
    await asyncio.sleep(5)
    return 'TARDE'
async def main():
    print(await ejecutar_con_timeout(rapida(), 1.0))
    print(await ejecutar_con_timeout(lenta(), 0.01, 'CAIDO'))
asyncio.run(main())`, expectedOutput: "OK\nCAIDO" },
      { label: "Caso borde: respaldo por defecto", inputs: [], appendCode: `import asyncio
async def lenta():
    await asyncio.sleep(5)
print(asyncio.run(ejecutar_con_timeout(lenta(), 0.01)))`, expectedOutput: "TIMEOUT" },
      { label: "Caso oculto: corrutina rápida que devuelve None", inputs: [], hidden: true, appendCode: `import asyncio
async def nada():
    await asyncio.sleep(0)
    return None
print(asyncio.run(ejecutar_con_timeout(nada(), 1.0, 'ERR')))`, expectedOutput: "None" },
    ],
    astChecks: [{"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"requireCalls": ["wait_for"], "message": "Usa asyncio.wait_for."}, {"requireTryExcept": true, "message": "Captura TimeoutError con try/except."}, {"requireExceptTypes": ["TimeoutError"], "message": "Captura explícitamente TimeoutError."}],
  },
  "ej-e18-7": {
    id: "ej-e18-7",
    level: 2,
    title: "Ejercicio E18.7 (Nivel 2): Detectar el cuello de botella en un reporte de perfilado",
    description: "Define <code>detectar_cuello_botella(perfiles)</code> que reciba una lista de tuplas <code>(nombre_funcion, llamadas, costo_total)</code> y devuelva un diccionario con <code>'funcion'</code> (la de mayor <code>costo_total</code>, desempatando alfabéticamente), <code>'porcentaje'</code> (porcentaje del costo total del sistema redondeado a 1 decimal) y <code>'costo_unitario'</code> (<code>costo_total / llamadas</code> redondeado a 2 decimales, <code>0.0</code> si <code>llamadas == 0</code>). Si <code>perfiles</code> está vacía o el costo total global es 0 devuelve <code>None</code>.",    filename: "ej_e18_7.py",
    starterCode: `def detectar_cuello_botella(perfiles):
    # Encuentra la funcion con mayor costo_total y calcula porcentaje y costo unitario
    pass
`,
    solution: `def detectar_cuello_botella(perfiles):
    if not perfiles:
        return None
    total_global = sum(costo for _, _, costo in perfiles)
    if total_global <= 0:
        return None
    nombre, llamadas, costo = min(perfiles, key=lambda item: (-item[2], item[0]))
    porcentaje = round((costo / total_global) * 100, 1)
    unitario = round(costo / llamadas, 2) if llamadas > 0 else 0.0
    return {"funcion": nombre, "porcentaje": porcentaje, "costo_unitario": unitario}
`,
    hints: [{"level": 1, "text": "Suma primero `total_global = sum(costo for _, _, costo in perfiles)` y devuelve `None` si es `<= 0`."}, {"level": 2, "text": "Selecciona el mayor costo desempatando alfabéticamente con `min(perfiles, key=lambda item: (-item[2], item[0]))`."}, {"level": 3, "text": "Protege `costo / llamadas` cuando `llamadas == 0`."}],
    tests: [
      { label: "Caso típico: función dominante al 80 %", inputs: [], appendCode: `print(detectar_cuello_botella([('leer', 10, 150), ('buscar', 400, 800), ('formatear', 10, 50)]))`, expectedOutput: "{'funcion': 'buscar', 'porcentaje': 80.0, 'costo_unitario': 2.0}" },
      { label: "Casos borde: lista vacía, costos 0 y llamadas=0", inputs: [], appendCode: `print(detectar_cuello_botella([]))
print(detectar_cuello_botella([('a', 5, 0)]))
print(detectar_cuello_botella([('a', 0, 100)]))`, expectedOutput: "None\nNone\n{'funcion': 'a', 'porcentaje': 100.0, 'costo_unitario': 0.0}" },
      { label: "Caso oculto: empate exacto de costo (desempate alfabético)", inputs: [], hidden: true, appendCode: `print(detectar_cuello_botella([('zeta', 2, 50), ('alfa', 4, 50)]))`, expectedOutput: "{'funcion': 'alfa', 'porcentaje': 50.0, 'costo_unitario': 12.5}" },
    ],
    astChecks: [{"requireDefs": ["detectar_cuello_botella"], "message": "Define detectar_cuello_botella(perfiles)."}, {"forbidConstReturn": true, "message": "Calcula las métricas dinámicamente."}],
  },
  "ej-e18-8": {
    id: "ej-e18-8",
    level: 3,
    title: "Ejercicio E18.8 (Nivel 3): Optimizar cruce de cuentas de O(n²) a O(n) con set",
    description: "Define <code>filtrar_cuentas_bloqueadas(cuentas, bloqueadas)</code> en tiempo O(n + m) usando un conjunto (<code>set</code>) para devolver la lista de cuentas que aparecen en <code>bloqueadas</code>, preservando el orden original de <code>cuentas</code> y sin duplicados en la salida.",
    filename: "ej_e18_8.py",
    starterCode: `def filtrar_cuentas_bloqueadas(cuentas, bloqueadas):
    # Convierte bloqueadas a set y filtra en O(n + m) sin duplicados
    pass
`,
    solution: `def filtrar_cuentas_bloqueadas(cuentas, bloqueadas):
    bloqueadas_set = set(bloqueadas)
    vistas = set()
    resultado = []
    for c in cuentas:
        if c in bloqueadas_set and c not in vistas:
            vistas.add(c)
            resultado.append(c)
    return resultado
`,
    hints: [{"level": 1, "text": "Convierte `bloqueadas` en `set(bloqueadas)` una sola vez antes del bucle para lograr consultas O(1)."}, {"level": 2, "text": "Usa un segundo conjunto `vistas = set()` para evitar duplicados preservando el orden original de `cuentas`."}, {"level": 3, "text": "Recorre `cuentas` en un solo bucle `for`."}],
    tests: [
      { label: "Caso típico: cruce con orden preservado y duplicados filtrados", inputs: [], appendCode: `print(filtrar_cuentas_bloqueadas(['C3', 'C1', 'C2', 'C1'], ['C1', 'C3', 'C9']))`, expectedOutput: "['C3', 'C1']" },
      { label: "Caso borde: listas vacías y sin intersección", inputs: [], appendCode: `print(filtrar_cuentas_bloqueadas([], ['C1']))
print(filtrar_cuentas_bloqueadas(['C1'], ['C2']))`, expectedOutput: "[]\n[]" },
      { label: "Caso oculto: 15.000 cuentas x 15.000 bloqueadas en O(n + m)", inputs: [], hidden: true, appendCode: `c = [f'CL-{i}' for i in range(15000)]
b = [f'CL-{i}' for i in range(14995, 30000)]
print(filtrar_cuentas_bloqueadas(c, b))`, expectedOutput: "['CL-14995', 'CL-14996', 'CL-14997', 'CL-14998', 'CL-14999']" },
    ],
    astChecks: [{"requireDefs": ["filtrar_cuentas_bloqueadas"], "message": "Define filtrar_cuentas_bloqueadas."}, {"requireSet": true, "message": "Usa set() para optimizar las búsquedas a O(1)."}, {"requireLoops": ["for"], "message": "Recorre cuentas con un solo bucle for."}],
  },
  "ej-m18-mb-1": {
    id: "ej-m18-mb-1",
    level: 1,
    title: "Mini Banco v6 · Etapa 1: Demostrar carrera y proteger saldo con threading.Lock",
    description: "Define <code>simular_carrera_y_lock(saldo_inicial, abonos)</code> usando <code>threading.Lock()</code>: devuelve una tupla <code>(saldo_sin_lock, saldo_con_lock)</code> donde <code>saldo_sin_lock</code> simula el peor intercalado (todas las tareas leen <code>saldo_inicial</code> antes de escribir, de modo que solo sobrevive el último abono si hay abonos) y <code>saldo_con_lock</code> aplica todos los abonos secuencialmente dentro de <code>with lock:</code>. Si <code>abonos</code> está vacía, ambos son <code>saldo_inicial</code>.",
    filename: "ej_m18_mb_1.py",
    starterCode: `import threading


def simular_carrera_y_lock(saldo_inicial, abonos):
    # Devuelve (saldo_sin_lock, saldo_con_lock) usando threading.Lock en la version protegida
    pass
`,
    solution: `import threading


def simular_carrera_y_lock(saldo_inicial, abonos):
    if not abonos:
        return (saldo_inicial, saldo_inicial)
    # Peor intercalado determinista sin Lock: todos leen saldo_inicial antes de escribir
    lecturas = [saldo_inicial for _ in abonos]
    saldo_sin_lock = saldo_inicial
    for leido, monto in zip(lecturas, abonos):
        saldo_sin_lock = leido + monto

    # Version protegida con threading.Lock
    candado = threading.Lock()
    saldo_con_lock = saldo_inicial
    for monto in abonos:
        with candado:
            saldo_con_lock += monto
    return (saldo_sin_lock, saldo_con_lock)
`,
    hints: [{"level": 1, "text": "Si `not abonos`, devuelve `(saldo_inicial, saldo_inicial)`."}, {"level": 2, "text": "Para `saldo_sin_lock`, todos los trabajadores leen `saldo_inicial` y escriben `leido + monto`, por lo que al final solo queda `saldo_inicial + abonos[-1]`."}, {"level": 3, "text": "Para `saldo_con_lock`, usa `candado = threading.Lock()` y acumula cada abono dentro de `with candado:`."}],
    tests: [
      { label: "Caso típico: 3 abonos muestran pérdida sin Lock vs total real con Lock", inputs: [], appendCode: `print(simular_carrera_y_lock(1000, [500, 300, 200]))`, expectedOutput: "(1200, 2000)" },
      { label: "Caso borde: lista vacía y 1 solo abono", inputs: [], appendCode: `print(simular_carrera_y_lock(500, []))
print(simular_carrera_y_lock(500, [100]))`, expectedOutput: "(500, 500)\n(600, 600)" },
      { label: "Caso oculto: saldo inicial 0 con 4 abonos", inputs: [], hidden: true, appendCode: `print(simular_carrera_y_lock(0, [100, 200, 300, 400]))`, expectedOutput: "(400, 1000)" },
    ],
    astChecks: [{"requireDefs": ["simular_carrera_y_lock"], "message": "Define simular_carrera_y_lock."}, {"requireImports": ["threading"], "message": "Importa threading."}, {"requireCalls": ["Lock"], "message": "Usa threading.Lock()."}, {"requireWith": true, "message": "Usa with candado: para la versión protegida."}],
  },
  "ej-m18-mb-2": {
    id: "ej-m18-mb-2",
    level: 2,
    title: "Mini Banco v6 · Etapa 2: Consolidación concurrente de sucursales con Semaphore",
    description: "Define la corrutina <code>consolidar_sucursales(lotes_por_sucursal, limite=2)</code> usando <code>asyncio.Semaphore(limite)</code> y <code>asyncio.gather</code>. Recibe un diccionario <code>{sucursal: [montos_int]}</code> (en cualquier orden) y devuelve una lista de tuplas <code>(sucursal, suma_positivos)</code> ordenada alfabéticamente por <code>sucursal</code>, ignorando montos <code>&lt;= 0</code>.",
    filename: "ej_m18_mb_2.py",
    starterCode: `import asyncio


async def consolidar_sucursales(lotes_por_sucursal, limite=2):
    # Procesa cada sucursal con asyncio.Semaphore(limite) y asyncio.gather
    pass
`,
    solution: `import asyncio


async def consolidar_sucursales(lotes_por_sucursal, limite=2):
    if limite < 1:
        raise ValueError("limite debe ser >= 1")
    sem = asyncio.Semaphore(limite)

    async def _procesar(sucursal, montos):
        async with sem:
            await asyncio.sleep(0)
            total = sum(m for m in montos if m > 0)
            return (sucursal, total)

    claves = sorted(lotes_por_sucursal.keys())
    return list(await asyncio.gather(*(_procesar(k, lotes_por_sucursal[k]) for k in claves)))
`,
    hints: [{"level": 1, "text": "Ordena primero `claves = sorted(lotes_por_sucursal.keys())` para que la salida sea 100 % determinista."}, {"level": 2, "text": "Dentro de `_procesar`, usa `async with sem:` y `await asyncio.sleep(0)` y suma solo `m > 0`."}, {"level": 3, "text": "Lanza todas las sucursales con `await asyncio.gather(...)`."}],
    tests: [
      { label: "Caso típico: 3 sucursales con orden alfabético garantizado", inputs: [], appendCode: `import asyncio
print(asyncio.run(consolidar_sucursales({'VAL': [1000, -50, 2000], 'BOG': [500], 'LIM': [0, 700]}, 2)))`, expectedOutput: "[('BOG', 500), ('LIM', 700), ('VAL', 3000)]" },
      { label: "Caso borde: diccionario vacío y límite inválido", inputs: [], appendCode: `import asyncio
print(asyncio.run(consolidar_sucursales({}, 2)))
try:
    asyncio.run(consolidar_sucursales({'A': [1]}, 0))
except ValueError:
    print('VAL_ERR')`, expectedOutput: "[]\nVAL_ERR" },
      { label: "Caso oculto: sucursal sin montos positivos", inputs: [], hidden: true, appendCode: `import asyncio
print(asyncio.run(consolidar_sucursales({'QUI': [-10, 0]}, 1)))`, expectedOutput: "[('QUI', 0)]" },
    ],
    astChecks: [{"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"requireCalls": ["Semaphore", "gather", "sleep"], "message": "Usa Semaphore, gather y sleep."}, {"requireRaise": true, "message": "Lanza ValueError si limite < 1."}],
  },
  "ej-m18-mb-3": {
    id: "ej-m18-mb-3",
    level: 3,
    title: "Mini Banco v6 · Etapa 3: Pipeline final M13 → M18 (IndiceCuentas + regex v5 + asyncio.Lock)",
    description: "Partiendo de <code>IndiceCuentas</code> (M16) y el formato de extracto de M17 (<code>YYYY-MM-DD | ABONO/CARGO | XX-NN | MONTO_POS | GLOSA</code>), define la corrutina <code>procesar_lotes_minibanco_v6(banco, lotes_texto, limite=2)</code> usando <code>asyncio.Lock</code>, <code>asyncio.Semaphore</code> y <code>asyncio.gather</code>. Normaliza a <code>NFC</code>, valida con regex de grupos con nombre, aplica abonos y cargos (rechazando líneas corruptas, cuentas inexistentes y sobregiros sin abortar) y devuelve <code>{'aplicados': int, 'rechazados': int}</code>.",
    filename: "ej_m18_mb_3.py",
    starterCode: `import asyncio
import re
import unicodedata


class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0 or cuenta_id in self._cuentas:
            raise ValueError("Cuenta invalida")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]


async def procesar_lotes_minibanco_v6(banco, lotes_texto, limite=2):
    # Integra regex v5 + IndiceCuentas v4 + asyncio.Lock + asyncio.Semaphore + asyncio.gather
    pass
`,
    solution: `import asyncio
import re
import unicodedata


class IndiceCuentas:
    def __init__(self):
        self._cuentas = {}

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0 or cuenta_id in self._cuentas:
            raise ValueError("Cuenta invalida")
        self._cuentas[cuenta_id] = {"id": cuenta_id, "titular": titular, "saldo": saldo}

    def obtener(self, cuenta_id):
        if cuenta_id not in self._cuentas:
            raise KeyError(cuenta_id)
        return self._cuentas[cuenta_id]


PATRON_V6 = re.compile(
    r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*"
    r"(?P<tipo>ABONO|CARGO)\\s*\\|\\s*"
    r"(?P<cuenta>[A-Z]{2}-\\d{2,4})\\s*\\|\\s*"
    r"(?P<monto>[1-9]\\d*)\\s*\\|\\s*"
    r"(?P<glosa>.+)$"
)


async def procesar_lotes_minibanco_v6(banco, lotes_texto, limite=2):
    lock = asyncio.Lock()
    sem = asyncio.Semaphore(limite)

    async def _procesar_lote(texto):
        ap = 0
        rech = 0
        async with sem:
            for bruto in texto.splitlines():
                limpia = unicodedata.normalize("NFC", bruto).strip()
                if not limpia:
                    continue
                m = PATRON_V6.fullmatch(limpia)
                if not m:
                    rech += 1
                    continue
                d = m.groupdict()
                monto = int(d["monto"])
                await asyncio.sleep(0)
                async with lock:
                    try:
                        cta = banco.obtener(d["cuenta"])
                    except KeyError:
                        rech += 1
                        continue
                    if d["tipo"] == "ABONO":
                        cta["saldo"] += monto
                        ap += 1
                    elif cta["saldo"] >= monto:
                        cta["saldo"] -= monto
                        ap += 1
                    else:
                        rech += 1
        return (ap, rech)

    resultados = await asyncio.gather(*(_procesar_lote(t) for t in lotes_texto))
    return {
        "aplicados": sum(a for a, _ in resultados),
        "rechazados": sum(r for _, r in resultados),
    }
`,
    hints: [{"level": 1, "text": "Crea un único `lock = asyncio.Lock()` compartido entre todos los lotes y un `sem = asyncio.Semaphore(limite)`."}, {"level": 2, "text": "Coloca `async with lock:` únicamente alrededor de la lectura de `banco.obtener(...)` y actualización de `cta['saldo']`."}, {"level": 3, "text": "Suma los contadores `(ap, rech)` devueltos por `await asyncio.gather(...)`."}],
    tests: [
      { label: "Caso típico: 2 sucursales compiten por un cargo de 7000 sobre saldo 10000", inputs: [], appendCode: `import asyncio
b = IndiceCuentas()
b.registrar("CL-01", "Camila", 10000)
lotes = [
    "2026-11-30 | CARGO | CL-01 | 7000 | Sucursal A\\nLINEA ROTA",
    "2026-11-30 | CARGO | CL-01 | 7000 | Sucursal B\\n2026-11-30 | ABONO | CL-01 | 2000 | Depo\\u0301sito",
]
res = asyncio.run(procesar_lotes_minibanco_v6(b, lotes, 2))
print(res, b.obtener("CL-01")["saldo"])`, expectedOutput: "{'aplicados': 2, 'rechazados': 2} 5000" },
      { label: "Caso borde: lotes vacíos y cuenta inexistente", inputs: [], appendCode: `import asyncio
b = IndiceCuentas()
b.registrar('CL-01', 'Ana', 500)
print(asyncio.run(procesar_lotes_minibanco_v6(b, ['', '2026-11-30 | ABONO | CL-99 | 100 | X'], 2)), b.obtener('CL-01')['saldo'])`, expectedOutput: "{'aplicados': 0, 'rechazados': 1} 500" },
      { label: "Caso oculto: 3 lotes concurrentes con monto 0 rechazado", inputs: [], hidden: true, appendCode: `import asyncio
b = IndiceCuentas()
b.registrar('CL-01', 'Ana', 0)
lotes = ['2026-11-30 | ABONO | CL-01 | 1000 | A', '2026-11-30 | ABONO | CL-01 | 2000 | B', '2026-11-30 | ABONO | CL-01 | 0 | Cero']
print(asyncio.run(procesar_lotes_minibanco_v6(b, lotes, 3)), b.obtener('CL-01')['saldo'])`, expectedOutput: "{'aplicados': 2, 'rechazados': 1} 3000" },
    ],
    astChecks: [{"requireClasses": ["IndiceCuentas"], "message": "Mantiene IndiceCuentas de M16."}, {"requireImports": ["asyncio", "re", "unicodedata"], "message": "Importa asyncio, re y unicodedata."}, {"requireCalls": ["Lock", "Semaphore", "gather", "fullmatch", "normalize"], "message": "Integra Lock, Semaphore, gather, fullmatch y normalize."}],
  },
  "ej-mdb-1-1": {
    id: "ej-mdb-1-1",
    level: 1,
    title: "Ejercicio MDB.1.1 (Nivel 1): Crear tabla inventario e insertar filas",
    description: "Define <code>crear_inventario(productos)</code> usando <code>sqlite3.connect(':memory:')</code> que cree la tabla <code>productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, precio INTEGER NOT NULL, stock INTEGER NOT NULL)</code>, inserte cada tupla <code>(id, nombre, precio, stock)</code> de <code>productos</code> con <code>executemany</code> y <code>commit()</code>, y devuelva la conexión abierta.",
    filename: "ej_mdb_1_1.py",
    starterCode: `import sqlite3


def crear_inventario(productos):
    # Crea la tabla productos, inserta con executemany y devuelve la conexion
    pass
`,
    solution: `import sqlite3


def crear_inventario(productos):
    con = sqlite3.connect(":memory:")
    con.execute("""
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY,
            nombre TEXT NOT NULL,
            precio INTEGER NOT NULL,
            stock INTEGER NOT NULL
        )
    """)
    if productos:
        con.executemany(
            "INSERT INTO productos (id, nombre, precio, stock) VALUES (?, ?, ?, ?)",
            productos,
        )
    con.commit()
    return con
`,
    hints: [{"level": 1, "text": "Abre `con = sqlite3.connect(':memory:')` y crea la tabla con `CREATE TABLE IF NOT EXISTS productos (...)`."}, {"level": 2, "text": "Usa `con.executemany('INSERT INTO productos (id, nombre, precio, stock) VALUES (?, ?, ?, ?)', productos)`."}, {"level": 3, "text": "Llama a `con.commit()` y devuelve `con` (no la cierres antes de devolverla)."}],
    tests: [
      { label: "Caso típico: verifica el estado real de la tabla en SQLite", inputs: [], appendCode: `c = crear_inventario([(1, 'Cafe', 6500, 10), (2, 'Miel', 4800, 5)])
print(c.execute('SELECT id, nombre, precio, stock FROM productos ORDER BY id').fetchall())
c.close()`, expectedOutput: "[(1, 'Cafe', 6500, 10), (2, 'Miel', 4800, 5)]" },
      { label: "Caso borde: lista vacía y error por clave primaria duplicada", inputs: [], appendCode: `c = crear_inventario([])
print(c.execute('SELECT COUNT(*) FROM productos').fetchone()[0])
c.close()
try:
    crear_inventario([(1, 'A', 100, 1), (1, 'B', 200, 2)])
except Exception as e:
    print(type(e).__name__)`, expectedOutput: "0\nIntegrityError" },
      { label: "Caso oculto: 3 productos en distinto orden", inputs: [], hidden: true, appendCode: `c = crear_inventario([(3, 'Te', 3000, 2), (1, 'Pan', 1000, 8)])
print([r[0] for r in c.execute('SELECT id FROM productos ORDER BY id')])
c.close()`, expectedOutput: "[1, 3]" },
    ],
    astChecks: [{"requireDefs": ["crear_inventario"], "message": "Define crear_inventario(productos)."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireCalls": ["connect", "execute", "executemany", "commit"], "message": "Usa connect, execute, executemany y commit."}],
  },
  "ej-mdb-1-2": {
    id: "ej-mdb-1-2",
    level: 2,
    title: "Ejercicio MDB.1.2 (Nivel 2): Consultar filas como diccionarios con row_factory",
    description: "Define <code>listar_socios_dict(con)</code> que configure <code>con.row_factory = sqlite3.Row</code> y devuelva una lista de diccionarios (<code>dict(fila)</code>) con las columnas <code>codigo</code>, <code>nombre</code> y <code>comuna</code> de la tabla <code>socios</code> ordenada por <code>codigo ASC</code>.",
    filename: "ej_mdb_1_2.py",
    starterCode: `import sqlite3


def listar_socios_dict(con):
    # Configura sqlite3.Row y devuelve [dict(fila), ...] ordenada por codigo
    pass
`,
    solution: `import sqlite3


def listar_socios_dict(con):
    con.row_factory = sqlite3.Row
    filas = con.execute("SELECT codigo, nombre, comuna FROM socios ORDER BY codigo ASC").fetchall()
    return [dict(f) for f in filas]
`,
    hints: [{"level": 1, "text": "Asigna `con.row_factory = sqlite3.Row` antes de ejecutar la consulta."}, {"level": 2, "text": "Selecciona explícitamente `codigo, nombre, comuna` con `ORDER BY codigo ASC`."}, {"level": 3, "text": "Convierte cada fila con `[dict(f) for f in filas]`."}],
    tests: [
      { label: "Caso típico: 2 socios devueltos como dicts ordenados", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, comuna TEXT)')
con.executemany('INSERT INTO socios VALUES (?, ?, ?)', [('S-02', 'Diego', 'Temuco'), ('S-01', 'Camila', 'Valparaíso')])
print(listar_socios_dict(con))
con.close()`, expectedOutput: "[{'codigo': 'S-01', 'nombre': 'Camila', 'comuna': 'Valparaíso'}, {'codigo': 'S-02', 'nombre': 'Diego', 'comuna': 'Temuco'}]" },
      { label: "Caso borde: tabla vacía", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, comuna TEXT)')
print(listar_socios_dict(con))
con.close()`, expectedOutput: "[]" },
      { label: "Caso oculto: verifica que sea dict real con .get()", inputs: [], hidden: true, appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, comuna TEXT)')
con.execute("INSERT INTO socios VALUES ('S-05', 'Ana', 'Lima')")
res = listar_socios_dict(con)
print(type(res[0]).__name__, res[0].get('comuna'))
con.close()`, expectedOutput: "dict Lima" },
    ],
    astChecks: [{"requireDefs": ["listar_socios_dict"], "message": "Define listar_socios_dict(con)."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireCalls": ["execute", "fetchall", "dict"], "message": "Usa execute, fetchall y dict."}],
  },
  "ej-mdb-2-1": {
    id: "ej-mdb-2-1",
    level: 1,
    title: "Ejercicio MDB.2.1 (Nivel 1): Filtrar y ordenar inventario en SQL (sin WHERE en Python)",
    description: "Define <code>top_disponibles(con, precio_max, limite)</code> usando una consulta SQL explícita (sin <code>SELECT *</code> ni bucles <code>for</code> en Python para filtrar u ordenar) sobre <code>productos (id, nombre, precio, stock)</code>. Devuelve una lista de tuplas <code>(nombre, precio)</code> para los productos con <code>stock &gt; 0 AND precio &lt;= ?</code> ordenados por <code>precio ASC, nombre ASC</code> con <code>LIMIT ?</code>.",
    filename: "ej_mdb_2_1.py",
    starterCode: `def top_disponibles(con, precio_max, limite):
    # Filtra con WHERE y ordena con ORDER BY ... LIMIT en SQL (sin SELECT * ni sorted en Python)
    pass
`,
    solution: `def top_disponibles(con, precio_max, limite):
    sql = """
        SELECT nombre, precio
        FROM productos
        WHERE stock > 0 AND precio <= ?
        ORDER BY precio ASC, nombre ASC
        LIMIT ?
    """
    return con.execute(sql, (precio_max, limite)).fetchall()
`,
    hints: [{"level": 1, "text": "Proyecta exactamente `SELECT nombre, precio FROM productos` (no uses `SELECT *`)."}, {"level": 2, "text": "Filtra en SQL con `WHERE stock > 0 AND precio <= ?` y ordena con `ORDER BY precio ASC, nombre ASC LIMIT ?`."}, {"level": 3, "text": "Pasa `(precio_max, limite)` como parámetros `?` y retorna `.fetchall()` directamente."}],
    tests: [
      { label: "Caso típico: excluye agotados y respeta desempate alfabético", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER, stock INTEGER)')
con.executemany('INSERT INTO productos VALUES (?, ?, ?, ?)', [(1,'Cafe',6500,5),(2,'Te',4500,0),(3,'Miel',4500,3),(4,'Cacao',4500,2)])
print(top_disponibles(con, 5000, 2))
con.close()`, expectedOutput: "[('Cacao', 4500), ('Miel', 4500)]" },
      { label: "Caso borde: tabla vacía y límite 0", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER, stock INTEGER)')
print(top_disponibles(con, 5000, 3))
con.execute("INSERT INTO productos VALUES (1,'Pan',1000,5)")
print(top_disponibles(con, 5000, 0))
con.close()`, expectedOutput: "[]\n[]" },
      { label: "Caso oculto: ninguno bajo precio_max", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER, stock INTEGER)')
con.execute("INSERT INTO productos VALUES (1,'Cafe',8000,5)")
print(top_disponibles(con, 2000, 5))
con.close()`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireDefs": ["top_disponibles"], "message": "Define top_disponibles(con, precio_max, limite)."}, {"forbidCalls": ["sorted", "sort"], "message": "Ordena en SQL con ORDER BY, no en Python con sorted()."}, {"requireCalls": ["execute", "fetchall"], "message": "Ejecuta la consulta SQL con execute y fetchall."}],
  },
  "ej-mdb-2-2": {
    id: "ej-mdb-2-2",
    level: 2,
    title: "Ejercicio MDB.2.2 (Nivel 2): Resumen por categoría con GROUP BY y HAVING",
    description: "Define <code>resumen_categorias(con, minimo_total)</code> sobre <code>ventas (id, categoria, monto)</code> usando SQL con <code>GROUP BY categoria</code> y <code>HAVING SUM(monto) &gt;= ?</code>. Devuelve tuplas <code>(categoria, cantidad, total)</code> ordenadas por <code>total DESC, categoria ASC</code>.",
    filename: "ej_mdb_2_2.py",
    starterCode: `def resumen_categorias(con, minimo_total):
    # Usa GROUP BY, HAVING y ORDER BY en SQL
    pass
`,
    solution: `def resumen_categorias(con, minimo_total):
    sql = """
        SELECT categoria, COUNT(*) AS cantidad, SUM(monto) AS total
        FROM ventas
        GROUP BY categoria
        HAVING SUM(monto) >= ?
        ORDER BY total DESC, categoria ASC
    """
    return con.execute(sql, (minimo_total,)).fetchall()
`,
    hints: [{"level": 1, "text": "Selecciona `categoria, COUNT(*) AS cantidad, SUM(monto) AS total`."}, {"level": 2, "text": "Agrupa con `GROUP BY categoria` y filtra los grupos con `HAVING SUM(monto) >= ?`."}, {"level": 3, "text": "Ordena con `ORDER BY total DESC, categoria ASC`."}],
    tests: [
      { label: "Caso típico: agrupa y filtra con HAVING", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, categoria TEXT, monto INTEGER)')
con.executemany('INSERT INTO ventas VALUES (?, ?, ?)', [(1,'Cafe',4000),(2,'Cafe',6000),(3,'Miel',3000),(4,'Pan',10000)])
print(resumen_categorias(con, 5000))
con.close()`, expectedOutput: "[('Cafe', 2, 10000), ('Pan', 1, 10000)]" },
      { label: "Caso borde: tabla vacía y umbral muy alto", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, categoria TEXT, monto INTEGER)')
print(resumen_categorias(con, 1))
con.execute("INSERT INTO ventas VALUES (1,'A',500)")
print(resumen_categorias(con, 9999))
con.close()`, expectedOutput: "[]\n[]" },
      { label: "Caso oculto: frontera exacta de HAVING", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, categoria TEXT, monto INTEGER)')
con.execute("INSERT INTO ventas VALUES (1,'Te',5000)")
print(resumen_categorias(con, 5000))
con.close()`, expectedOutput: "[('Te', 1, 5000)]" },
    ],
    astChecks: [{"requireDefs": ["resumen_categorias"], "message": "Define resumen_categorias."}, {"forbidCalls": ["sorted", "sort"], "message": "Ordena con ORDER BY en SQL."}, {"requireCalls": ["execute", "fetchall"], "message": "Usa execute y fetchall."}],
  },
  "ej-mdb-2-3": {
    id: "ej-mdb-2-3",
    level: 2,
    title: "Ejercicio MDB.2.3 (Nivel 2): Total seguro con COALESCE ante conjuntos vacíos",
    description: "Define <code>total_por_socio(con, socio_codigo)</code> sobre <code>aportes (id, socio_codigo, monto)</code> que devuelva siempre un <code>int</code> (<code>0</code> si el socio no existe o no tiene aportes) usando <code>COALESCE(SUM(monto), 0)</code>.",
    filename: "ej_mdb_2_3.py",
    starterCode: `def total_por_socio(con, socio_codigo):
    # Devuelve int usando COALESCE(SUM(monto), 0) y parametro ?
    pass
`,
    solution: `def total_por_socio(con, socio_codigo):
    sql = "SELECT COALESCE(SUM(monto), 0) FROM aportes WHERE socio_codigo = ?"
    return int(con.execute(sql, (socio_codigo,)).fetchone()[0])
`,
    hints: [{"level": 1, "text": "Usa `SELECT COALESCE(SUM(monto), 0) FROM aportes WHERE socio_codigo = ?`."}, {"level": 2, "text": "Recuerda pasar `(socio_codigo,)` con coma final como tupla de 1 elemento."}, {"level": 3, "text": "Extrae `.fetchone()[0]`."}],
    tests: [
      { label: "Caso típico: suma existente y socio ausente devuelve 0 (no None)", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_codigo TEXT, monto INTEGER)')
con.executemany('INSERT INTO aportes VALUES (?, ?, ?)', [(1,'S1',2500),(2,'S1',1500)])
print(total_por_socio(con, 'S1'), total_por_socio(con, 'NO-EXISTE'))
con.close()`, expectedOutput: "4000 0" },
      { label: "Caso borde: tabla vacía", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_codigo TEXT, monto INTEGER)')
print(type(total_por_socio(con, 'S1')).__name__, total_por_socio(con, 'S1'))
con.close()`, expectedOutput: "int 0" },
      { label: "Caso oculto: intento de inyección en socio_codigo", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_codigo TEXT, monto INTEGER)')
con.execute("INSERT INTO aportes VALUES (1,'S1',9000)")
print(total_por_socio(con, "S1' OR '1'='1"))
con.close()`, expectedOutput: "0" },
    ],
    astChecks: [{"requireDefs": ["total_por_socio"], "message": "Define total_por_socio."}, {"requireCalls": ["execute", "fetchone"], "message": "Usa execute y fetchone."}, {"forbidConstReturn": true, "message": "Consulta la base dinámicamente."}],
  },
  "ej-mdb-3-1": {
    id: "ej-mdb-3-1",
    level: 1,
    title: "Ejercicio MDB.3.1 (Nivel 1): Búsqueda segura resistente a inyección SQL",
    description: "Define <code>buscar_socio_seguro(con, codigo)</code> sobre <code>socios (codigo, nombre, saldo)</code> usando parámetros <code>?</code> (nunca f-strings). Devuelve <code>(codigo, nombre, saldo)</code> si existe o <code>None</code> si no existe, resistiendo cadenas maliciosas como <code>\"' OR '1'='1\"</code>.",
    filename: "ej_mdb_3_1.py",
    starterCode: `def buscar_socio_seguro(con, codigo):
    # Consulta parametrizada con ? resistente a inyeccion SQL
    pass
`,
    solution: `def buscar_socio_seguro(con, codigo):
    sql = "SELECT codigo, nombre, saldo FROM socios WHERE codigo = ?"
    return con.execute(sql, (codigo,)).fetchone()
`,
    hints: [{"level": 1, "text": "Usa exactamente `con.execute('SELECT codigo, nombre, saldo FROM socios WHERE codigo = ?', (codigo,)).fetchone()`."}, {"level": 2, "text": "No olvides la coma final en `(codigo,)`."}, {"level": 3, "text": "Jamás interpoles `codigo` dentro de un f-string."}],
    tests: [
      { label: "Caso típico: socio existente y ataque OR 1=1 bloqueado", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, saldo INTEGER)')
con.execute("INSERT INTO socios VALUES ('S-01', 'Ana', 5000)")
print(buscar_socio_seguro(con, 'S-01'))
print(buscar_socio_seguro(con, "X' OR '1'='1"))
con.close()`, expectedOutput: "('S-01', 'Ana', 5000)\nNone" },
      { label: "Caso borde: cadena vacía y tabla vacía", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, saldo INTEGER)')
print(buscar_socio_seguro(con, ''))
con.close()`, expectedOutput: "None" },
      { label: "Caso oculto: comillas simples legítimas como valor", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT, saldo INTEGER)')
con.execute("INSERT INTO socios VALUES (?, 'O_Higgins', 100)", ("O'H",))
print(buscar_socio_seguro(con, "O'H"))
con.close()`, expectedOutput: "(\"O'H\", 'O_Higgins', 100)" },
    ],
    astChecks: [{"requireDefs": ["buscar_socio_seguro"], "message": "Define buscar_socio_seguro."}, {"requireCalls": ["execute", "fetchone"], "message": "Usa execute y fetchone."}],
  },
  "ej-mdb-3-2": {
    id: "ej-mdb-3-2",
    level: 2,
    title: "Ejercicio MDB.3.2 (Nivel 2): Actualizar precio y eliminar ítem verificando estado",
    description: "Define <code>actualizar_precio(con, prod_id, nuevo_precio)</code> (valida <code>nuevo_precio &gt; 0</code> o lanza <code>ValueError</code>; ejecuta <code>UPDATE</code> parametrizado con <code>WHERE id = ?</code>, hace <code>commit()</code> y devuelve <code>cur.rowcount == 1</code>) y <code>eliminar_producto(con, prod_id)</code> (ejecuta <code>DELETE ... WHERE id = ?</code>, hace <code>commit()</code> y devuelve <code>cur.rowcount == 1</code>).",
    filename: "ej_mdb_3_2.py",
    starterCode: `def actualizar_precio(con, prod_id, nuevo_precio):
    # Valida nuevo_precio > 0, ejecuta UPDATE con WHERE id = ?, commit() y devuelve bool
    pass


def eliminar_producto(con, prod_id):
    # Ejecuta DELETE con WHERE id = ?, commit() y devuelve bool
    pass
`,
    solution: `def actualizar_precio(con, prod_id, nuevo_precio):
    if nuevo_precio <= 0:
        raise ValueError("El precio debe ser positivo")
    cur = con.execute("UPDATE productos SET precio = ? WHERE id = ?", (nuevo_precio, prod_id))
    con.commit()
    return cur.rowcount == 1


def eliminar_producto(con, prod_id):
    cur = con.execute("DELETE FROM productos WHERE id = ?", (prod_id,))
    con.commit()
    return cur.rowcount == 1
`,
    hints: [{"level": 1, "text": "En `actualizar_precio`, valida `if nuevo_precio <= 0: raise ValueError(...)` antes de tocar la base."}, {"level": 2, "text": "Usa `cur = con.execute(...)`, llama `con.commit()` y retorna `cur.rowcount == 1`."}, {"level": 3, "text": "En `eliminar_producto`, pasa `(prod_id,)` con coma final."}],
    tests: [
      { label: "Caso típico: verifica estado de la tabla tras UPDATE y DELETE", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER)')
con.executemany('INSERT INTO productos VALUES (?, ?, ?)', [(1,'Cafe',5000),(2,'Te',3000)])
print(actualizar_precio(con, 1, 5500), eliminar_producto(con, 2))
print(con.execute('SELECT id, precio FROM productos ORDER BY id').fetchall())
con.close()`, expectedOutput: "True True\n[(1, 5500)]" },
      { label: "Casos borde: ID inexistente y precio <= 0", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER)')
print(actualizar_precio(con, 99, 1000), eliminar_producto(con, 99))
try:
    actualizar_precio(con, 1, 0)
except ValueError:
    print('VAL_ERR')
con.close()`, expectedOutput: "False False\nVAL_ERR" },
      { label: "Caso oculto: otros productos no se ven afectados", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio INTEGER)')
con.executemany('INSERT INTO productos VALUES (?, ?, ?)', [(1,'A',100),(2,'B',200)])
actualizar_precio(con, 1, 150)
print(con.execute('SELECT precio FROM productos WHERE id = 2').fetchone()[0])
con.close()`, expectedOutput: "200" },
    ],
    astChecks: [{"requireDefs": ["actualizar_precio", "eliminar_producto"], "message": "Define ambas funciones."}, {"requireCalls": ["execute", "commit"], "message": "Usa execute y commit."}, {"requireRaise": true, "message": "Lanza ValueError si nuevo_precio <= 0."}],
  },
  "ej-mdb-3-3": {
    id: "ej-mdb-3-3",
    level: 2,
    title: "Ejercicio MDB.3.3 (Nivel 2): Carga masiva segura omitiendo duplicados",
    description: "Define <code>cargar_socios_lote(con, lista_socios)</code> que inserte tuplas <code>(codigo, nombre)</code> en <code>socios (codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL)</code> usando parámetros <code>?</code>, capturando <code>sqlite3.IntegrityError</code> por código duplicado para continuar con el resto y devolviendo <code>(insertados, duplicados)</code> tras <code>commit()</code>.",
    filename: "ej_mdb_3_3.py",
    starterCode: `import sqlite3


def cargar_socios_lote(con, lista_socios):
    # Inserta con ? capturando sqlite3.IntegrityError por duplicados y hace commit()
    pass
`,
    solution: `import sqlite3


def cargar_socios_lote(con, lista_socios):
    insertados = 0
    duplicados = 0
    for codigo, nombre in lista_socios:
        try:
            con.execute("INSERT INTO socios (codigo, nombre) VALUES (?, ?)", (codigo, nombre))
            insertados += 1
        except sqlite3.IntegrityError:
            duplicados += 1
    con.commit()
    return (insertados, duplicados)
`,
    hints: [{"level": 1, "text": "Recorre `for codigo, nombre in lista_socios:` ejecutando el `INSERT` con `(codigo, nombre)`."}, {"level": 2, "text": "Captura `except sqlite3.IntegrityError:` incrementando `duplicados += 1`."}, {"level": 3, "text": "Confirma con `con.commit()` al final y devuelve `(insertados, duplicados)`."}],
    tests: [
      { label: "Caso típico: lote con duplicado intermedio y verificación de BD", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL)')
print(cargar_socios_lote(con, [('S1','Ana'),('S1','Otro'),('S2','Luis')]))
print(con.execute('SELECT codigo, nombre FROM socios ORDER BY codigo').fetchall())
con.close()`, expectedOutput: "(2, 1)\n[('S1', 'Ana'), ('S2', 'Luis')]" },
      { label: "Caso borde: lote vacío", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL)')
print(cargar_socios_lote(con, []))
con.close()`, expectedOutput: "(0, 0)" },
      { label: "Caso oculto: duplicado contra registro previo en BD", inputs: [], hidden: true, appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL)')
con.execute("INSERT INTO socios VALUES ('S1','Previa')")
print(cargar_socios_lote(con, [('S1','Dup'),('S3','Nueva')]))
con.close()`, expectedOutput: "(1, 1)" },
    ],
    astChecks: [{"requireDefs": ["cargar_socios_lote"], "message": "Define cargar_socios_lote."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireTryExcept": true, "message": "Captura sqlite3.IntegrityError."}, {"requireCalls": ["execute", "commit"], "message": "Usa execute y commit."}],
  },
  "ej-mdb-4-1": {
    id: "ej-mdb-4-1",
    level: 1,
    title: "Ejercicio MDB.4.1 (Nivel 1): Esquema relacional con PRAGMA foreign_keys=ON y CHECK",
    description: "Define <code>crear_esquema_cooperativa()</code> que abra <code>sqlite3.connect(':memory:')</code>, active <code>PRAGMA foreign_keys = ON</code> y cree las tablas <code>socios (id INTEGER PRIMARY KEY, rut TEXT UNIQUE NOT NULL, nombre TEXT NOT NULL)</code> y <code>aportes (id INTEGER PRIMARY KEY, socio_id INTEGER NOT NULL REFERENCES socios(id), monto INTEGER NOT NULL CHECK (monto &gt; 0))</code>, devolviendo la conexión.",
    filename: "ej_mdb_4_1.py",
    starterCode: `import sqlite3


def crear_esquema_cooperativa():
    # Activa PRAGMA foreign_keys = ON y crea socios + aportes con UNIQUE y CHECK
    pass
`,
    solution: `import sqlite3


def crear_esquema_cooperativa():
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    con.execute("""
        CREATE TABLE socios (
            id INTEGER PRIMARY KEY,
            rut TEXT UNIQUE NOT NULL,
            nombre TEXT NOT NULL
        )
    """)
    con.execute("""
        CREATE TABLE aportes (
            id INTEGER PRIMARY KEY,
            socio_id INTEGER NOT NULL REFERENCES socios(id),
            monto INTEGER NOT NULL CHECK (monto > 0)
        )
    """)
    con.commit()
    return con
`,
    hints: [{"level": 1, "text": "Ejecuta `con.execute('PRAGMA foreign_keys = ON')` apenas abras la conexión."}, {"level": 2, "text": "Incluye `UNIQUE NOT NULL` en `rut` y `REFERENCES socios(id)` + `CHECK (monto > 0)` en `aportes`."}, {"level": 3, "text": "Confirma con `con.commit()` y retorna `con`."}],
    tests: [
      { label: "Caso típico: inserción válida y rechazo de FK + CHECK + UNIQUE", inputs: [], appendCode: `con = crear_esquema_cooperativa()
con.execute("INSERT INTO socios VALUES (1, '11-1', 'Ana')")
con.execute('INSERT INTO aportes VALUES (1, 1, 5000)')
errs = []
for sql in ("INSERT INTO aportes VALUES (2, 99, 1000)", "INSERT INTO aportes VALUES (3, 1, 0)", "INSERT INTO socios VALUES (2, '11-1', 'Dup')"):
    try:
        con.execute(sql)
    except Exception as e:
        errs.append(type(e).__name__)
print(errs)
con.close()`, expectedOutput: "['IntegrityError', 'IntegrityError', 'IntegrityError']" },
      { label: "Caso borde: PRAGMA foreign_keys activo (1)", inputs: [], appendCode: `con = crear_esquema_cooperativa()
print(con.execute('PRAGMA foreign_keys').fetchone()[0])
con.close()`, expectedOutput: "1" },
      { label: "Caso oculto: nombre NOT NULL rechazado si es None", inputs: [], hidden: true, appendCode: `con = crear_esquema_cooperativa()
try:
    con.execute('INSERT INTO socios VALUES (1, ?, ?)', ('22-2', None))
except Exception as e:
    print(type(e).__name__)
con.close()`, expectedOutput: "IntegrityError" },
    ],
    astChecks: [{"requireDefs": ["crear_esquema_cooperativa"], "message": "Define crear_esquema_cooperativa."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireCalls": ["connect", "execute", "commit"], "message": "Usa connect, execute y commit."}],
  },
  "ej-mdb-4-2": {
    id: "ej-mdb-4-2",
    level: 2,
    title: "Ejercicio MDB.4.2 (Nivel 2): Reporte de socios sin aportes incluidos (LEFT JOIN)",
    description: "Define <code>reporte_aportes_socios(con)</code> sobre <code>socios (id, nombre)</code> y <code>aportes (id, socio_id, monto)</code> usando <code>LEFT JOIN</code>, <code>COUNT(a.id)</code> y <code>COALESCE(SUM(a.monto), 0)</code> para devolver tuplas <code>(nombre, cantidad_aportes, total_monto)</code> ordenadas por <code>total_monto DESC, nombre ASC</code>.",
    filename: "ej_mdb_4_2.py",
    starterCode: `def reporte_aportes_socios(con):
    # Usa LEFT JOIN, COUNT(a.id) y COALESCE(SUM(a.monto), 0) en SQL
    pass
`,
    solution: `def reporte_aportes_socios(con):
    sql = """
        SELECT s.nombre, COUNT(a.id) AS cant, COALESCE(SUM(a.monto), 0) AS total
        FROM socios s
        LEFT JOIN aportes a ON a.socio_id = s.id
        GROUP BY s.id, s.nombre
        ORDER BY total DESC, s.nombre ASC
    """
    return con.execute(sql).fetchall()
`,
    hints: [{"level": 1, "text": "Usa `LEFT JOIN aportes a ON a.socio_id = s.id` para no perder a los socios con 0 aportes."}, {"level": 2, "text": "Usa `COUNT(a.id)` (nunca `COUNT(*)`) y `COALESCE(SUM(a.monto), 0)`."}, {"level": 3, "text": "Agrupa por `s.id, s.nombre` y ordena por `total DESC, s.nombre ASC`."}],
    tests: [
      { label: "Caso típico: socio con aportes y socio con 0 aportes", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_id INTEGER, monto INTEGER)')
con.executemany('INSERT INTO socios VALUES (?, ?)', [(1,'Ana'),(2,'Luis'),(3,'Beatriz')])
con.executemany('INSERT INTO aportes VALUES (?, ?, ?)', [(1,1,4000),(2,1,2000)])
print(reporte_aportes_socios(con))
con.close()`, expectedOutput: "[('Ana', 2, 6000), ('Beatriz', 0, 0), ('Luis', 0, 0)]" },
      { label: "Caso borde: sin socios", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_id INTEGER, monto INTEGER)')
print(reporte_aportes_socios(con))
con.close()`, expectedOutput: "[]" },
      { label: "Caso oculto: desempate alfabético con montos iguales", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE aportes (id INTEGER PRIMARY KEY, socio_id INTEGER, monto INTEGER)')
con.executemany('INSERT INTO socios VALUES (?, ?)', [(1,'Zoe'),(2,'Alba')])
con.executemany('INSERT INTO aportes VALUES (?, ?, ?)', [(1,1,5000),(2,2,5000)])
print(reporte_aportes_socios(con))
con.close()`, expectedOutput: "[('Alba', 1, 5000), ('Zoe', 1, 5000)]" },
    ],
    astChecks: [{"requireDefs": ["reporte_aportes_socios"], "message": "Define reporte_aportes_socios(con)."}, {"forbidCalls": ["sorted", "sort"], "message": "Ordena con ORDER BY en SQL."}, {"requireCalls": ["execute", "fetchall"], "message": "Usa execute y fetchall."}],
  },
  "ej-mdb-5-1": {
    id: "ej-mdb-5-1",
    level: 2,
    title: "Ejercicio MDB.5.1 (Nivel 2): Venta atómica con rollback ante stock insuficiente",
    description: "Define <code>registrar_venta_atomica(con, prod_id, cantidad)</code> usando <code>with con:</code> sobre <code>productos (id, stock CHECK (stock &gt;= 0))</code> y <code>ventas (id, prod_id, cantidad)</code>. Valida <code>cantidad &gt; 0</code>, descuenta el stock y registra la venta; si falla por stock insuficiente o producto inexistente, la transacción debe revertirse dejando stock y ventas intactos y devolviendo <code>False</code> (o <code>True</code> si se completó).",
    filename: "ej_mdb_5_1.py",
    starterCode: `import sqlite3


def registrar_venta_atomica(con, prod_id, cantidad):
    # Usa with con: para descontar stock e insertar venta atomica (True/False)
    pass
`,
    solution: `import sqlite3


def registrar_venta_atomica(con, prod_id, cantidad):
    if cantidad <= 0:
        raise ValueError("Cantidad debe ser positiva")
    try:
        with con:
            cur = con.execute("UPDATE productos SET stock = stock - ? WHERE id = ?", (cantidad, prod_id))
            if cur.rowcount == 0:
                return False
            con.execute("INSERT INTO ventas (prod_id, cantidad) VALUES (?, ?)", (prod_id, cantidad))
        return True
    except sqlite3.IntegrityError:
        return False
`,
    hints: [{"level": 1, "text": "Usa `with con:` para agrupar `UPDATE productos` e `INSERT INTO ventas` en una única transacción."}, {"level": 2, "text": "Si `cur.rowcount == 0` (producto no existe), retorna `False`."}, {"level": 3, "text": "Captura `sqlite3.IntegrityError` (por `CHECK (stock >= 0)`) devolviendo `False` tras el rollback automático de `with con:`."}],
    tests: [
      { label: "Caso típico: venta válida y venta rechazada dejan estado consistente", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, stock INTEGER CHECK (stock >= 0))')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY AUTOINCREMENT, prod_id INTEGER, cantidad INTEGER)')
con.execute('INSERT INTO productos VALUES (1, 5)')
con.commit()
print(registrar_venta_atomica(con, 1, 2), registrar_venta_atomica(con, 1, 10))
print(con.execute('SELECT stock FROM productos WHERE id=1').fetchone()[0], con.execute('SELECT COUNT(*) FROM ventas').fetchone()[0])
con.close()`, expectedOutput: "True False\n3 1" },
      { label: "Casos borde: producto inexistente y cantidad <= 0", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, stock INTEGER CHECK (stock >= 0))')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY AUTOINCREMENT, prod_id INTEGER, cantidad INTEGER)')
print(registrar_venta_atomica(con, 99, 1))
try:
    registrar_venta_atomica(con, 1, 0)
except ValueError:
    print('VAL_ERR')
con.close()`, expectedOutput: "False\nVAL_ERR" },
      { label: "Caso oculto: agotar stock exacto a 0", inputs: [], hidden: true, appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, stock INTEGER CHECK (stock >= 0))')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY AUTOINCREMENT, prod_id INTEGER, cantidad INTEGER)')
con.execute('INSERT INTO productos VALUES (1, 4)')
con.commit()
print(registrar_venta_atomica(con, 1, 4), con.execute('SELECT stock FROM productos WHERE id=1').fetchone()[0])
con.close()`, expectedOutput: "True 0" },
    ],
    astChecks: [{"requireDefs": ["registrar_venta_atomica"], "message": "Define registrar_venta_atomica."}, {"requireWith": true, "message": "Usa with con: para manejar la transacción atómica."}, {"requireTryExcept": true, "message": "Captura sqlite3.IntegrityError."}, {"requireRaise": true, "message": "Lanza ValueError si cantidad <= 0."}],
  },
  "ej-mdb-5-2": {
    id: "ej-mdb-5-2",
    level: 2,
    title: "Ejercicio MDB.5.2 (Nivel 2): Crear índice y verificar EXPLAIN QUERY PLAN",
    description: "Define <code>indexar_y_verificar(con)</code> sobre la tabla <code>movimientos (id, cuenta, monto)</code> que cree el índice <code>idx_mov_cuenta</code> sobre <code>movimientos(cuenta)</code> y devuelva la descripción textual (última columna de <code>EXPLAIN QUERY PLAN SELECT id, monto FROM movimientos WHERE cuenta = 'CL-01'</code>) confirmando que contiene <code>'USING INDEX'</code>.",
    filename: "ej_mdb_5_2.py",
    starterCode: `def indexar_y_verificar(con):
    # Crea CREATE INDEX IF NOT EXISTS idx_mov_cuenta ON movimientos(cuenta) y consulta EXPLAIN QUERY PLAN
    pass
`,
    solution: `def indexar_y_verificar(con):
    con.execute("CREATE INDEX IF NOT EXISTS idx_mov_cuenta ON movimientos(cuenta)")
    con.commit()
    fila = con.execute(
        "EXPLAIN QUERY PLAN SELECT id, monto FROM movimientos WHERE cuenta = 'CL-01'"
    ).fetchone()
    return str(fila[-1])
`,
    hints: [{"level": 1, "text": "Crea el índice con `CREATE INDEX IF NOT EXISTS idx_mov_cuenta ON movimientos(cuenta)`."}, {"level": 2, "text": "Ejecuta `EXPLAIN QUERY PLAN SELECT id, monto FROM movimientos WHERE cuenta = 'CL-01'`."}, {"level": 3, "text": "Devuelve `str(fila[-1])`."}],
    tests: [
      { label: "Caso típico: el plan usa USING INDEX idx_mov_cuenta", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE movimientos (id INTEGER PRIMARY KEY, cuenta TEXT, monto INTEGER)')
plan = indexar_y_verificar(con)
print('USING INDEX' in plan and 'idx_mov_cuenta' in plan)
con.close()`, expectedOutput: "True" },
      { label: "Caso borde: idempotencia al llamar dos veces", inputs: [], appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE movimientos (id INTEGER PRIMARY KEY, cuenta TEXT, monto INTEGER)')
p1 = indexar_y_verificar(con)
p2 = indexar_y_verificar(con)
print(p1 == p2 and 'USING INDEX' in p2)
con.close()`, expectedOutput: "True" },
      { label: "Caso oculto: con filas reales mantiene SEARCH USING INDEX", inputs: [], hidden: true, appendCode: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE movimientos (id INTEGER PRIMARY KEY, cuenta TEXT, monto INTEGER)')
con.executemany('INSERT INTO movimientos (cuenta, monto) VALUES (?, ?)', [(f'CL-{i}', i) for i in range(50)])
print('SEARCH' in indexar_y_verificar(con))
con.close()`, expectedOutput: "True" },
    ],
    astChecks: [{"requireDefs": ["indexar_y_verificar"], "message": "Define indexar_y_verificar(con)."}, {"requireCalls": ["execute", "fetchone", "commit"], "message": "Usa execute, commit y fetchone."}],
  },
  "ej-mdb-5-3": {
    id: "ej-mdb-5-3",
    level: 3,
    title: "Ejercicio MDB.5.3 (Nivel 3): Reporte de feria cruzando 3 tablas con SQL",
    description: "Define <code>top_productos_feria(con, limite)</code> sobre <code>categorias (id, nombre)</code>, <code>productos (id, cat_id, nombre)</code> y <code>ventas (id, prod_id, cantidad, total)</code>. Devuelve una lista de diccionarios (<code>{'producto': ..., 'categoria': ..., 'unidades': ..., 'recaudado': ...}</code>) ordenados por <code>recaudado DESC, producto ASC</code> con <code>LIMIT ?</code>, incluyendo solo productos con al menos 1 unidad vendida.",
    filename: "ej_mdb_5_3.py",
    starterCode: `import sqlite3


def top_productos_feria(con, limite):
    # Une ventas, productos y categorias en SQL y devuelve lista de diccionarios
    pass
`,
    solution: `import sqlite3


def top_productos_feria(con, limite):
    con.row_factory = sqlite3.Row
    sql = """
        SELECT
            p.nombre AS producto,
            c.nombre AS categoria,
            SUM(v.cantidad) AS unidades,
            SUM(v.total) AS recaudado
        FROM ventas v
        INNER JOIN productos p ON p.id = v.prod_id
        INNER JOIN categorias c ON c.id = p.cat_id
        GROUP BY p.id, p.nombre, c.nombre
        ORDER BY recaudado DESC, producto ASC
        LIMIT ?
    """
    return [dict(r) for r in con.execute(sql, (limite,)).fetchall()]
`,
    hints: [{"level": 1, "text": "Configura `con.row_factory = sqlite3.Row` y haz dos `INNER JOIN` desde `ventas` hacia `productos` y `categorias`."}, {"level": 2, "text": "Agrupa por `p.id, p.nombre, c.nombre` calculando `SUM(v.cantidad) AS unidades` y `SUM(v.total) AS recaudado`."}, {"level": 3, "text": "Ordena con `ORDER BY recaudado DESC, producto ASC LIMIT ?` y convierte con `[dict(r) for r in ...]`."}],
    tests: [
      { label: "Caso típico: ranking con 3 tablas", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, cat_id INTEGER, nombre TEXT)')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, prod_id INTEGER, cantidad INTEGER, total INTEGER)')
con.executemany('INSERT INTO categorias VALUES (?, ?)', [(1,'Bebida'),(2,'Despensa')])
con.executemany('INSERT INTO productos VALUES (?, ?, ?)', [(1,1,'Cafe'),(2,2,'Miel'),(3,1,'Te')])
con.executemany('INSERT INTO ventas VALUES (?, ?, ?, ?)', [(1,1,2,10000),(2,2,3,12000),(3,1,1,5000)])
print(top_productos_feria(con, 2))
con.close()`, expectedOutput: "[{'producto': 'Cafe', 'categoria': 'Bebida', 'unidades': 3, 'recaudado': 15000}, {'producto': 'Miel', 'categoria': 'Despensa', 'unidades': 3, 'recaudado': 12000}]" },
      { label: "Caso borde: sin ventas", inputs: [], appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, cat_id INTEGER, nombre TEXT)')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, prod_id INTEGER, cantidad INTEGER, total INTEGER)')
print(top_productos_feria(con, 5))
con.close()`, expectedOutput: "[]" },
      { label: "Caso oculto: desempate alfabético", inputs: [], hidden: true, appendCode: `con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT)')
con.execute('CREATE TABLE productos (id INTEGER PRIMARY KEY, cat_id INTEGER, nombre TEXT)')
con.execute('CREATE TABLE ventas (id INTEGER PRIMARY KEY, prod_id INTEGER, cantidad INTEGER, total INTEGER)')
con.execute("INSERT INTO categorias VALUES (1,'A')")
con.executemany('INSERT INTO productos VALUES (?, 1, ?)', [(1,'Zanahoria'),(2,'Arroz')])
con.executemany('INSERT INTO ventas VALUES (?, ?, 1, 5000)', [(1,1),(2,2)])
print([r['producto'] for r in top_productos_feria(con, 2)])
con.close()`, expectedOutput: "['Arroz', 'Zanahoria']" },
    ],
    astChecks: [{"requireDefs": ["top_productos_feria"], "message": "Define top_productos_feria(con, limite)."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"forbidCalls": ["sorted", "sort"], "message": "Ordena en SQL con ORDER BY."}],
  },
  "ej-mdb-mb-1": {
    id: "ej-mdb-mb-1",
    level: 1,
    title: "Mini Banco v7 · Etapa 1: Esquema SQLite con restricciones e índice",
    description: "Define <code>inicializar_bd_banco(ruta=':memory:')</code> que cree una conexión con <code>PRAGMA foreign_keys = ON</code>, <code>row_factory = sqlite3.Row</code> y las tablas <code>cuentas (id TEXT PRIMARY KEY, titular TEXT NOT NULL, saldo INTEGER NOT NULL CHECK (saldo &gt;= 0))</code> y <code>transacciones (id INTEGER PRIMARY KEY AUTOINCREMENT, origen_id TEXT NOT NULL REFERENCES cuentas(id), destino_id TEXT NOT NULL REFERENCES cuentas(id), monto INTEGER NOT NULL CHECK (monto &gt; 0), glosa TEXT NOT NULL)</code>, además del índice <code>idx_tx_origen</code> sobre <code>transacciones(origen_id)</code>.",
    filename: "ej_mdb_mb_1.py",
    starterCode: `import sqlite3


def inicializar_bd_banco(ruta=":memory:"):
    # Configura foreign_keys, row_factory, tablas cuentas/transacciones e indice
    pass
`,
    solution: `import sqlite3


def inicializar_bd_banco(ruta=":memory:"):
    con = sqlite3.connect(ruta)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    with con:
        con.execute("""
            CREATE TABLE IF NOT EXISTS cuentas (
                id TEXT PRIMARY KEY,
                titular TEXT NOT NULL,
                saldo INTEGER NOT NULL CHECK (saldo >= 0)
            )
        """)
        con.execute("""
            CREATE TABLE IF NOT EXISTS transacciones (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                origen_id TEXT NOT NULL REFERENCES cuentas(id),
                destino_id TEXT NOT NULL REFERENCES cuentas(id),
                monto INTEGER NOT NULL CHECK (monto > 0),
                glosa TEXT NOT NULL
            )
        """)
        con.execute("CREATE INDEX IF NOT EXISTS idx_tx_origen ON transacciones(origen_id)")
    return con
`,
    hints: [{"level": 1, "text": "Activa `con.row_factory = sqlite3.Row` y `con.execute('PRAGMA foreign_keys = ON')`."}, {"level": 2, "text": "Crea `cuentas` (`CHECK (saldo >= 0)`) y `transacciones` (`REFERENCES cuentas(id)` y `CHECK (monto > 0)`)."}, {"level": 3, "text": "Crea `CREATE INDEX IF NOT EXISTS idx_tx_origen ON transacciones(origen_id)` dentro de `with con:`."}],
    tests: [
      { label: "Caso típico: foreign_keys=1, tablas e índice creados", inputs: [], appendCode: `con = inicializar_bd_banco()
print(con.execute('PRAGMA foreign_keys').fetchone()[0])
plan = str(con.execute("EXPLAIN QUERY PLAN SELECT * FROM transacciones WHERE origen_id='A'").fetchone()[-1])
print('USING INDEX' in plan)
con.close()`, expectedOutput: "1\nTrue" },
      { label: "Caso borde: rechaza saldo < 0, monto <= 0 y FK inválida", inputs: [], appendCode: `con = inicializar_bd_banco()
con.execute("INSERT INTO cuentas VALUES ('A','Ana',100)")
errs = []
for sql in ("INSERT INTO cuentas VALUES ('B','Luis',-1)", "INSERT INTO transacciones (origen_id,destino_id,monto,glosa) VALUES ('A','NO',10,'x')", "INSERT INTO transacciones (origen_id,destino_id,monto,glosa) VALUES ('A','A',0,'x')"):
    try:
        con.execute(sql)
    except sqlite3.IntegrityError:
        errs.append('INT')
print(errs)
con.close()`, expectedOutput: "['INT', 'INT', 'INT']" },
      { label: "Caso oculto: idempotente si se ejecuta sobre la misma BD", inputs: [], hidden: true, appendCode: `con = inicializar_bd_banco()
con.execute("INSERT INTO cuentas VALUES ('C1','Eva',500)")
print(dict(con.execute("SELECT id, saldo FROM cuentas WHERE id='C1'").fetchone()))
con.close()`, expectedOutput: "{'id': 'C1', 'saldo': 500}" },
    ],
    astChecks: [{"requireDefs": ["inicializar_bd_banco"], "message": "Define inicializar_bd_banco."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireWith": true, "message": "Usa with con: para confirmar el DDL."}],
  },
  "ej-mdb-mb-2": {
    id: "ej-mdb-mb-2",
    level: 2,
    title: "Mini Banco v7 · Etapa 2: RepositorioSQLite compatible con contrato Memoria/JSON",
    description: "Implementa <code>RepositorioSQLite(ruta=':memory:')</code> manteniendo los nombres públicos de M16–M18: <code>registrar(cuenta_id, titular, saldo)</code> (lanza <code>ValueError</code> si <code>saldo &lt; 0</code> o si la cuenta ya existe), <code>obtener(cuenta_id)</code> (devuelve un <code>dict</code> o lanza <code>KeyError</code> si no existe) y <code>listar_ordenadas()</code> (devuelve <code>[dict, ...]</code> ordenada por <code>id ASC</code>).",
    filename: "ej_mdb_mb_2.py",
    starterCode: `import sqlite3


class RepositorioSQLite:
    def __init__(self, ruta=":memory:"):
        pass

    def registrar(self, cuenta_id, titular, saldo):
        pass

    def obtener(self, cuenta_id):
        pass

    def listar_ordenadas(self):
        pass
`,
    solution: `import sqlite3


class RepositorioSQLite:
    def __init__(self, ruta=":memory:"):
        self.con = sqlite3.connect(ruta)
        self.con.row_factory = sqlite3.Row
        self.con.execute("PRAGMA foreign_keys = ON")
        with self.con:
            self.con.execute("""
                CREATE TABLE IF NOT EXISTS cuentas (
                    id TEXT PRIMARY KEY,
                    titular TEXT NOT NULL,
                    saldo INTEGER NOT NULL CHECK (saldo >= 0)
                )
            """)

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo negativo")
        try:
            with self.con:
                self.con.execute(
                    "INSERT INTO cuentas (id, titular, saldo) VALUES (?, ?, ?)",
                    (cuenta_id, titular, saldo),
                )
        except sqlite3.IntegrityError as err:
            raise ValueError("Cuenta duplicada o invalida") from err

    def obtener(self, cuenta_id):
        fila = self.con.execute(
            "SELECT id, titular, saldo FROM cuentas WHERE id = ?",
            (cuenta_id,),
        ).fetchone()
        if fila is None:
            raise KeyError(cuenta_id)
        return dict(fila)

    def listar_ordenadas(self):
        filas = self.con.execute("SELECT id, titular, saldo FROM cuentas ORDER BY id ASC").fetchall()
        return [dict(f) for f in filas]
`,
    hints: [{"level": 1, "text": "En `registrar`, captura `sqlite3.IntegrityError` por clave primaria duplicada y relánzalo como `ValueError` para respetar el contrato de `IndiceCuentas` de M16."}, {"level": 2, "text": "En `obtener`, devuelve `dict(fila)` o lanza `KeyError(cuenta_id)` si `fila is None`."}, {"level": 3, "text": "Usa marcadores `?` en todas las sentencias."}],
    tests: [
      { label: "Caso típico: interfaz idéntica a IndiceCuentas de M16", inputs: [], appendCode: `r = RepositorioSQLite()
r.registrar('CL-02', 'Diego', 3000)
r.registrar('CL-01', 'Camila', 5000)
print(r.obtener('CL-01')['saldo'], [c['id'] for c in r.listar_ordenadas()])
r.con.close()`, expectedOutput: "5000 ['CL-01', 'CL-02']" },
      { label: "Casos borde: duplicado (ValueError), saldo negativo y KeyError", inputs: [], appendCode: `r = RepositorioSQLite()
r.registrar('CL-01', 'Ana', 0)
errs = []
for fn in (lambda: r.registrar('CL-01', 'Ana', 10), lambda: r.registrar('CL-02', 'B', -1)):
    try:
        fn()
    except ValueError:
        errs.append('VAL')
try:
    r.obtener('NO')
except KeyError:
    errs.append('KEY')
print(errs)
r.con.close()`, expectedOutput: "['VAL', 'VAL', 'KEY']" },
      { label: "Caso oculto: lista vacía en repositorio nuevo", inputs: [], hidden: true, appendCode: `r = RepositorioSQLite()
print(r.listar_ordenadas())
r.con.close()`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireClasses": ["RepositorioSQLite"], "message": "Define la clase RepositorioSQLite."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireTryExcept": true, "message": "Captura sqlite3.IntegrityError en registrar."}, {"requireRaise": true, "message": "Lanza ValueError y KeyError según contrato."}],
  },
  "ej-mdb-mb-3": {
    id: "ej-mdb-mb-3",
    level: 3,
    title: "Mini Banco v7 · Etapa 3: Transferencia atómica SQLite ante fallo intermedio",
    description: "Implementa <code>BancoSQLite(ruta=':memory:')</code> (con <code>registrar(cuenta_id, titular, saldo)</code>, <code>obtener(cuenta_id)</code> y <code>transferir(origen_id, destino_id, monto, glosa='Transferencia')</code>) usando transacciones <code>with self.con:</code>. Valida <code>monto &gt; 0</code> y <code>origen_id != destino_id</code>; dentro de la transacción descuenta en origen, acredita en destino e inserta en <code>transacciones</code>. Si falla a la mitad (por saldo insuficiente o cuenta destino inexistente), <strong>ambos saldos y la tabla transacciones deben quedar intactos</strong> y debe propagar <code>ValueError</code> o <code>KeyError</code> (o <code>sqlite3.IntegrityError</code>).",
    filename: "ej_mdb_mb_3.py",
    starterCode: `import sqlite3


class BancoSQLite:
    def __init__(self, ruta=":memory:"):
        pass

    def registrar(self, cuenta_id, titular, saldo):
        pass

    def obtener(self, cuenta_id):
        pass

    def transferir(self, origen_id, destino_id, monto, glosa="Transferencia"):
        pass
`,
    solution: `import sqlite3


class BancoSQLite:
    def __init__(self, ruta=":memory:"):
        self.con = sqlite3.connect(ruta)
        self.con.row_factory = sqlite3.Row
        self.con.execute("PRAGMA foreign_keys = ON")
        with self.con:
            self.con.execute("""
                CREATE TABLE IF NOT EXISTS cuentas (
                    id TEXT PRIMARY KEY,
                    titular TEXT NOT NULL,
                    saldo INTEGER NOT NULL CHECK (saldo >= 0)
                )
            """)
            self.con.execute("""
                CREATE TABLE IF NOT EXISTS transacciones (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    origen_id TEXT NOT NULL REFERENCES cuentas(id),
                    destino_id TEXT NOT NULL REFERENCES cuentas(id),
                    monto INTEGER NOT NULL CHECK (monto > 0),
                    glosa TEXT NOT NULL
                )
            """)

    def registrar(self, cuenta_id, titular, saldo):
        if saldo < 0:
            raise ValueError("Saldo negativo")
        try:
            with self.con:
                self.con.execute("INSERT INTO cuentas (id, titular, saldo) VALUES (?, ?, ?)", (cuenta_id, titular, saldo))
        except sqlite3.IntegrityError as err:
            raise ValueError("Cuenta duplicada") from err

    def obtener(self, cuenta_id):
        fila = self.con.execute("SELECT id, titular, saldo FROM cuentas WHERE id = ?", (cuenta_id,)).fetchone()
        if fila is None:
            raise KeyError(cuenta_id)
        return dict(fila)

    def transferir(self, origen_id, destino_id, monto, glosa="Transferencia"):
        if monto <= 0 or origen_id == destino_id:
            raise ValueError("Parametros de transferencia invalidos")
        with self.con:
            self.obtener(origen_id)
            self.obtener(destino_id)
            self.con.execute("UPDATE cuentas SET saldo = saldo - ? WHERE id = ?", (monto, origen_id))
            self.con.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", (monto, destino_id))
            self.con.execute(
                "INSERT INTO transacciones (origen_id, destino_id, monto, glosa) VALUES (?, ?, ?, ?)",
                (origen_id, destino_id, monto, glosa),
            )
`,
    hints: [{"level": 1, "text": "Envuelve el descuento en origen, el abono en destino y el `INSERT INTO transacciones` dentro de un único `with self.con:`."}, {"level": 2, "text": "No hagas `commit()` intermedios dentro de `transferir`."}, {"level": 3, "text": "Si falla cualquier `UPDATE` (por ejemplo `CHECK (saldo >= 0)`) o `obtener()` (lanza `KeyError`), `with self.con:` hace `rollback()` automático."}],
    tests: [
      { label: "Caso típico: transferencia válida + fallo por sobregiro deja saldos intactos", inputs: [], appendCode: `b = BancoSQLite()
b.registrar('A','Ana',10000)
b.registrar('B','Luis',2000)
b.transferir('A','B',3500,'Pago')
try:
    b.transferir('A','B',9000,'Falla')
except sqlite3.IntegrityError:
    print('ROLLBACK_OK')
print(b.obtener('A')['saldo'], b.obtener('B')['saldo'], b.con.execute('SELECT COUNT(*) FROM transacciones').fetchone()[0])
b.con.close()`, expectedOutput: "ROLLBACK_OK\n6500 5500 1" },
      { label: "Caso borde: cuenta destino inexistente revierte descuento", inputs: [], appendCode: `b = BancoSQLite()
b.registrar('A','Ana',5000)
try:
    b.transferir('A','NO-EXISTE',1000)
except KeyError:
    print('KEY_ROLLBACK')
print(b.obtener('A')['saldo'], b.con.execute('SELECT COUNT(*) FROM transacciones').fetchone()[0])
b.con.close()`, expectedOutput: "KEY_ROLLBACK\n5000 0" },
      { label: "Caso oculto: transferencia a sí mismo y monto 0 rechazados", inputs: [], hidden: true, appendCode: `b = BancoSQLite()
b.registrar('A','Ana',500)
for fn in (lambda: b.transferir('A','A',100), lambda: b.transferir('A','A',0)):
    try:
        fn()
    except ValueError:
        print('VAL_ERR')
b.con.close()`, expectedOutput: "VAL_ERR\nVAL_ERR" },
    ],
    astChecks: [{"requireClasses": ["BancoSQLite"], "message": "Define la clase BancoSQLite."}, {"requireImports": ["sqlite3"], "message": "Importa sqlite3."}, {"requireWith": true, "message": "Usa with self.con: para garantizar atomicidad."}, {"requireRaise": true, "message": "Lanza ValueError y KeyError según reglas."}],
  },

  "ej-mauto-1-1": {
    id: "ej-mauto-1-1",
    chapterId: "mauto-leccion-1",
    title: "1.1 Punto de entrada main(argv=None)",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>main(argv=None)</code> que use <code>sys.argv[1:]</code> cuando <code>argv is None</code>. Si recibe al menos un argumento, imprime <code>OK: &lt;primer_arg&gt;</code> y retorna <code>0</code>; si está vacío, imprime un mensaje en <code>sys.stderr</code> y retorna <code>1</code>.",
    starterCode: `import sys

def main(argv=None):
    args = sys.argv[1:] if argv is None else argv
    # Completa aquí
`,
    solution: `import sys

def main(argv=None):
    args = sys.argv[1:] if argv is None else argv
    if not args:
        print("Error: falta argumento", file=sys.stderr)
        return 1
    print(f"OK: {args[0]}")
    return 0`,
    hints: [
      "Comprueba if not args: antes de acceder a args[0].",
      "Usa print(..., file=sys.stderr) y return 1 cuando falten argumentos.",
      "Imprime f'OK: {args[0]}' y retorna 0 cuando haya al menos un argumento."
    ],
    tests: [
      { label: "Con argumento explícito", inputs: [], appendCode: `print("RET", main(["Valdivia"]))`, expectedOutput: "OK: Valdivia\nRET 0" },
      { label: "Con args inyectados en sys.argv", inputs: [], args: ["Quito"], appendCode: `print("RET", main())`, expectedOutput: "OK: Quito\nRET 0" },
      { label: "Caso oculto: sin argumentos retorna 1", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    code = main([])
print("RET", code, bool(err.getvalue().strip()))`, expectedOutput: "RET 1 True" },
    ],
    astChecks: [{"requireFunctions": ["main"], "message": "Define la función main(argv=None)."}, {"requireImports": ["sys"], "message": "Importa sys para leer sys.argv y escribir en sys.stderr."}],
  },
  "ej-mauto-1-2": {
    id: "ej-mauto-1-2",
    chapterId: "mauto-leccion-1",
    title: "1.2 Configuración con os.environ y código de salida",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>leer_modo(env)</code> que lea <code>env.get('MODO', 'seguro')</code>. Si el valor está en <code>('seguro', 'produccion')</code> lo retorna; si no, escribe un aviso en <code>sys.stderr</code> y llama a <code>sys.exit(2)</code>.",
    starterCode: `import sys

def leer_modo(env):
    pass
`,
    solution: `import sys

def leer_modo(env):
    modo = env.get("MODO", "seguro")
    if modo not in ("seguro", "produccion"):
        print(f"Modo invalido: {modo}", file=sys.stderr)
        sys.exit(2)
    return modo`,
    hints: [
      "Usa env.get('MODO', 'seguro') para obtener el valor por defecto.",
      "Valida con if modo not in ('seguro', 'produccion'):",
      "Imprime el error en sys.stderr y ejecuta sys.exit(2)."
    ],
    tests: [
      { label: "Valor por defecto y modo producción", inputs: [], appendCode: `print(leer_modo({}), leer_modo({"MODO": "produccion"}))`, expectedOutput: "seguro produccion" },
      { label: "Modo inválido lanza SystemExit(2)", inputs: [], appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    try:
        leer_modo({"MODO": "test"})
    except SystemExit as e:
        print("CODE", e.code, bool(err.getvalue().strip()))`, expectedOutput: "CODE 2 True" },
      { label: "Caso oculto: modo seguro explícito", inputs: [], hidden: true, appendCode: `print(leer_modo({"MODO": "seguro"}))`, expectedOutput: "seguro" },
    ],
    astChecks: [{"requireFunctions": ["leer_modo"], "message": "Define la función leer_modo(env)."}, {"requireImports": ["sys"], "message": "Importa sys para sys.stderr y sys.exit."}],
  },
  "ej-mauto-2-1": {
    id: "ej-mauto-2-1",
    chapterId: "mauto-leccion-2",
    title: "2.1 Parser básico con argparse y prog",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>construir_parser()</code> que devuelva un <code>argparse.ArgumentParser(prog='feria.py')</code> con el posicional <code>archivo</code>, <code>--limite</code> (<code>type=int, default=10</code>), <code>--formato</code> (<code>choices=['csv', 'json'], default='csv'</code>) y la bandera <code>--dry-run</code> (<code>action='store_true'</code>).",
    starterCode: `import argparse

def construir_parser():
    pass
`,
    solution: `import argparse

def construir_parser():
    p = argparse.ArgumentParser(prog="feria.py")
    p.add_argument("archivo")
    p.add_argument("--limite", type=int, default=10)
    p.add_argument("--formato", choices=["csv", "json"], default="csv")
    p.add_argument("--dry-run", action="store_true")
    return p`,
    hints: [
      "Crea el parser con argparse.ArgumentParser(prog='feria.py').",
      "Usa choices=['csv', 'json'] en --formato y action='store_true' en --dry-run.",
      "Devuelve el objeto parser al final."
    ],
    tests: [
      { label: "Valores por defecto y prog", inputs: [], appendCode: `p = construir_parser()
ns = p.parse_args(["ventas.csv"])
print(p.prog, ns.archivo, ns.limite, ns.formato, ns.dry_run)`, expectedOutput: "feria.py ventas.csv 10 csv False" },
      { label: "Con args inyectados vía sys.argv", inputs: [], args: ["datos.json", "--limite", "4", "--formato", "json", "--dry-run"], appendCode: `ns = construir_parser().parse_args()
print(ns.archivo, ns.limite, ns.formato, ns.dry_run)`, expectedOutput: "datos.json 4 json True" },
      { label: "Caso oculto: formato inválido lanza SystemExit(2)", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    try:
        construir_parser().parse_args(["a.csv", "--formato", "xml"])
    except SystemExit as e:
        print("EXIT", e.code)`, expectedOutput: "EXIT 2" },
    ],
    astChecks: [{"requireFunctions": ["construir_parser"], "message": "Define construir_parser()."}, {"requireImports": ["argparse"], "message": "Usa el módulo argparse."}, {"requireCalls": ["add_argument"], "message": "Configura los argumentos con add_argument()."}],
  },
  "ej-mauto-2-2": {
    id: "ej-mauto-2-2",
    chapterId: "mauto-leccion-2",
    title: "2.2 CLI de inventario con captura de SystemExit",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>ejecutar_cli(argv=None)</code> usando <code>argparse.ArgumentParser(prog='inventario.py')</code> con <code>--producto</code> (requerido), <code>--cantidad</code> (<code>type=int</code>, requerido) y <code>--urgente</code> (<code>action='store_true'</code>). Si el parseo falla, retorna <code>err.code</code> (<code>2</code>); si tiene éxito, imprime <code>&lt;producto&gt;:&lt;cantidad&gt;:&lt;urgente&gt;</code> y retorna <code>0</code>.",
    starterCode: `import argparse

def ejecutar_cli(argv=None):
    pass
`,
    solution: `import argparse

def ejecutar_cli(argv=None):
    p = argparse.ArgumentParser(prog="inventario.py")
    p.add_argument("--producto", required=True)
    p.add_argument("--cantidad", type=int, required=True)
    p.add_argument("--urgente", action="store_true")
    try:
        ns = p.parse_args(argv)
    except SystemExit as err:
        return err.code if isinstance(err.code, int) else 2
    print(f"{ns.producto}:{ns.cantidad}:{ns.urgente}")
    return 0`,
    hints: [
      "Pasa argv directamente a p.parse_args(argv).",
      "Envuelve p.parse_args(argv) en try ... except SystemExit as err: return err.code.",
      "Imprime f'{ns.producto}:{ns.cantidad}:{ns.urgente}' y retorna 0."
    ],
    tests: [
      { label: "Argumentos válidos con lista explícita", inputs: [], appendCode: `print("RET", ejecutar_cli(["--producto", "Cafe", "--cantidad", "5", "--urgente"]))`, expectedOutput: "Cafe:5:True\nRET 0" },
      { label: "Con args inyectados en sys.argv", inputs: [], args: ["--producto", "Miel", "--cantidad", "3"], appendCode: `print("RET", ejecutar_cli())`, expectedOutput: "Miel:3:False\nRET 0" },
      { label: "Caso oculto: tipo inválido retorna código 2", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    print("RET", ejecutar_cli(["--producto", "Te", "--cantidad", "abc"]))`, expectedOutput: "RET 2" },
    ],
    astChecks: [{"requireFunctions": ["ejecutar_cli"], "message": "Define ejecutar_cli(argv=None)."}, {"requireImports": ["argparse"], "message": "Importa argparse."}, {"requireTryExcept": true, "message": "Captura SystemExit con try/except para devolver el código de salida."}],
  },
  "ej-mauto-2-3": {
    id: "ej-mauto-2-3",
    chapterId: "mauto-leccion-2",
    title: "2.3 Subcomandos con add_subparsers",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>parsear_banco(argv=None)</code> con <code>ArgumentParser(prog='cooperativa.py')</code> y <code>add_subparsers(dest='cmd', required=True)</code> para los subcomandos <code>depositar</code> (<code>--cuenta</code> y <code>--monto</code> int requeridos) y <code>saldo</code> (<code>--cuenta</code> requerido), retornando una tupla con los valores parseados o el código de salida si falla.",
    starterCode: `import argparse

def parsear_banco(argv=None):
    pass
`,
    solution: `import argparse

def parsear_banco(argv=None):
    p = argparse.ArgumentParser(prog="cooperativa.py")
    sub = p.add_subparsers(dest="cmd", required=True)
    pd = sub.add_parser("depositar")
    pd.add_argument("--cuenta", required=True)
    pd.add_argument("--monto", type=int, required=True)
    ps = sub.add_parser("saldo")
    ps.add_argument("--cuenta", required=True)
    try:
        ns = p.parse_args(argv)
    except SystemExit as err:
        return err.code if isinstance(err.code, int) else 2
    if ns.cmd == "depositar":
        return ("depositar", ns.cuenta, ns.monto)
    return ("saldo", ns.cuenta)`,
    hints: [
      "Usa p.add_subparsers(dest='cmd', required=True).",
      "Crea ambos subparsers con sub.add_parser('depositar') y sub.add_parser('saldo').",
      "Captura SystemExit para retornar err.code si falta el subcomando."
    ],
    tests: [
      { label: "Subcomando depositar", inputs: [], appendCode: `print(parsear_banco(["depositar", "--cuenta", "CL-01", "--monto", "5000"]))`, expectedOutput: "('depositar', 'CL-01', 5000)" },
      { label: "Subcomando saldo vía args inyectados", inputs: [], args: ["saldo", "--cuenta", "CL-02"], appendCode: `print(parsear_banco())`, expectedOutput: "('saldo', 'CL-02')" },
      { label: "Caso oculto: sin subcomando retorna 2", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    print(parsear_banco([]))`, expectedOutput: "2" },
    ],
    astChecks: [{"requireFunctions": ["parsear_banco"], "message": "Define parsear_banco(argv=None)."}, {"requireImports": ["argparse"], "message": "Usa argparse."}, {"requireCalls": ["add_subparsers"], "message": "Usa add_subparsers para definir los subcomandos."}],
  },
  "ej-mauto-3-1": {
    id: "ej-mauto-3-1",
    chapterId: "mauto-leccion-3",
    title: "3.1 Recorrido determinista con pathlib y sorted",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>listar_por_extension(carpeta, ext)</code> usando <code>pathlib.Path</code> para buscar recursivamente archivos cuya extensión coincida con <code>ext</code> (ej. <code>'.jpg'</code> o <code>'jpg'</code>, sin importar mayúsculas) y devolver una lista ordenada con sus rutas relativas en formato POSIX.",
    starterCode: `from pathlib import Path

def listar_por_extension(carpeta, ext):
    pass
`,
    solution: `from pathlib import Path

def listar_por_extension(carpeta, ext):
    base = Path(carpeta)
    objetivo = "." + ext.lstrip(".").lower()
    rutas = [
        p.relative_to(base).as_posix()
        for p in base.rglob("*")
        if p.is_file() and p.suffix.lower() == objetivo
    ]
    return sorted(rutas)`,
    hints: [
      "Normaliza la extensión con '.' + ext.lstrip('.').lower().",
      "Usa base.rglob('*') y comprueba p.is_file() and p.suffix.lower() == objetivo.",
      "Devuelve sorted(rutas) con p.relative_to(base).as_posix()."
    ],
    tests: [
      { label: "Recorrido recursivo ordenado", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "sub").mkdir()
    for r in ["z.jpg", "a.JPG", "b.csv", "sub/c.jpg"]:
        (b / r).write_text("x", encoding="utf-8")
    print(listar_por_extension(b, "jpg"))`, expectedOutput: "['a.JPG', 'sub/c.jpg', 'z.jpg']" },
      { label: "Carpeta sin coincidencias", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    (Path(tmp) / "nota.txt").write_text("x", encoding="utf-8")
    print(listar_por_extension(tmp, ".pdf"))`, expectedOutput: "[]" },
      { label: "Caso oculto: ignora directorios con punto en el nombre", inputs: [], hidden: true, appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "carpeta.jpg").mkdir()
    (b / "real.jpg").write_text("1", encoding="utf-8")
    print(listar_por_extension(b, "jpg"))`, expectedOutput: "['real.jpg']" },
    ],
    astChecks: [{"requireFunctions": ["listar_por_extension"], "message": "Define listar_por_extension(carpeta, ext)."}, {"requireImports": ["pathlib"], "message": "Usa pathlib."}, {"requireCalls": ["sorted"], "message": "Ordena las rutas explícitamente con sorted()."}],
  },
  "ej-mauto-3-2": {
    id: "ej-mauto-3-2",
    chapterId: "mauto-leccion-3",
    title: "3.2 Organizar por extensión con --dry-run",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>organizar_archivos(carpeta, dry_run=False)</code> que recorra en orden los archivos de primer nivel de <code>carpeta</code>, planifique mover cada uno a <code>&lt;ext&gt;/&lt;nombre&gt;</code> (<code>'sin_ext'</code> si no tiene extensión) y devuelva la lista de tuplas <code>(nombre, destino_relativo)</code>. Si <code>dry_run=True</code>, NO debe crear carpetas ni mover archivos.",
    starterCode: `from pathlib import Path
import shutil

def organizar_archivos(carpeta, dry_run=False):
    pass
`,
    solution: `from pathlib import Path
import shutil

def organizar_archivos(carpeta, dry_run=False):
    base = Path(carpeta)
    acciones = []
    for item in sorted(base.iterdir(), key=lambda p: p.name):
        if not item.is_file():
            continue
        ext = item.suffix.lstrip(".").lower() or "sin_ext"
        destino = base / ext / item.name
        acciones.append((item.name, f"{ext}/{item.name}"))
        if not dry_run:
            destino.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(item), str(destino))
    return acciones`,
    hints: [
      "Ordena base.iterdir() por p.name y filtra con item.is_file().",
      "Calcula ext = item.suffix.lstrip('.').lower() or 'sin_ext'.",
      "Ejecuta mkdir y shutil.move solo cuando not dry_run."
    ],
    tests: [
      { label: "dry_run=True no modifica el VFS", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "boleta.pdf").write_text("p", encoding="utf-8")
    (b / "README").write_text("r", encoding="utf-8")
    act = organizar_archivos(b, dry_run=True)
    print("PLAN", act)
    print("RAIZ", sorted(x.name for x in b.iterdir()))`, expectedOutput: "PLAN [('README', 'sin_ext/README'), ('boleta.pdf', 'pdf/boleta.pdf')]\nRAIZ ['README', 'boleta.pdf']" },
      { label: "dry_run=False mueve los archivos a subcarpetas", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "foto.JPG").write_text("f", encoding="utf-8")
    (b / "datos.csv").write_text("c", encoding="utf-8")
    organizar_archivos(b, dry_run=False)
    print(sorted(x.relative_to(b).as_posix() for x in b.rglob("*") if x.is_file()))`, expectedOutput: "['csv/datos.csv', 'jpg/foto.JPG']" },
      { label: "Caso oculto: carpeta vacía retorna lista vacía", inputs: [], hidden: true, appendCode: `import tempfile
with tempfile.TemporaryDirectory() as tmp:
    print(organizar_archivos(tmp, dry_run=False))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireFunctions": ["organizar_archivos"], "message": "Define organizar_archivos(carpeta, dry_run=False)."}, {"requireImports": ["pathlib", "shutil"], "message": "Usa pathlib y shutil."}, {"requireCalls": ["sorted"], "message": "Ordena con sorted()."}],
  },
  "ej-mauto-3-3": {
    id: "ej-mauto-3-3",
    chapterId: "mauto-leccion-3",
    title: "3.3 Copia segura sin sobrescribir",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>copiar_seguro(origen, destino)</code> usando <code>pathlib.Path</code> y <code>shutil.copy2</code>. Si <code>origen</code> no existe, lanza <code>FileNotFoundError</code>; si <code>destino</code> ya existe, lanza <code>FileExistsError</code>; en caso contrario crea las carpetas padre de <code>destino</code> y copia el archivo.",
    starterCode: `from pathlib import Path
import shutil

def copiar_seguro(origen, destino):
    pass
`,
    solution: `from pathlib import Path
import shutil

def copiar_seguro(origen, destino):
    src = Path(origen)
    dst = Path(destino)
    if not src.exists():
        raise FileNotFoundError(str(src))
    if dst.exists():
        raise FileExistsError(str(dst))
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(str(src), str(dst))`,
    hints: [
      "Verifica primero if not src.exists(): raise FileNotFoundError(...).",
      "Verifica luego if dst.exists(): raise FileExistsError(...).",
      "Crea dst.parent.mkdir(parents=True, exist_ok=True) antes de llamar a shutil.copy2."
    ],
    tests: [
      { label: "Copia creando carpeta padre", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "a.txt").write_text("hola", encoding="utf-8")
    copiar_seguro(b / "a.txt", b / "respaldo" / "b.txt")
    print((b / "respaldo" / "b.txt").read_text(encoding="utf-8"))`, expectedOutput: "hola" },
      { label: "Error si origen falta o destino existe", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "a.txt").write_text("1", encoding="utf-8")
    (b / "b.txt").write_text("2", encoding="utf-8")
    try:
        copiar_seguro(b / "no.txt", b / "c.txt")
    except FileNotFoundError:
        print("FNF")
    try:
        copiar_seguro(b / "a.txt", b / "b.txt")
    except FileExistsError:
        print("FEX")
    print((b / "b.txt").read_text(encoding="utf-8"))`, expectedOutput: "FNF\nFEX\n2" },
      { label: "Caso oculto: destino en raíz existente funciona", inputs: [], hidden: true, appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "x.txt").write_text("ok", encoding="utf-8")
    copiar_seguro(b / "x.txt", b / "y.txt")
    print((b / "y.txt").read_text(encoding="utf-8"))`, expectedOutput: "ok" },
    ],
    astChecks: [{"requireFunctions": ["copiar_seguro"], "message": "Define copiar_seguro(origen, destino)."}, {"requireImports": ["pathlib", "shutil"], "message": "Usa pathlib y shutil."}, {"requireRaise": true, "message": "Lanza FileNotFoundError y FileExistsError según corresponda."}],
  },
  "ej-mauto-4-1": {
    id: "ej-mauto-4-1",
    chapterId: "mauto-leccion-4",
    title: "4.1 Separar stdout JSON de stderr",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>filtrar_flujo(flujo_in, flujo_out, flujo_err)</code> que lea líneas <code>item:valor</code> desde <code>flujo_in</code>. Las válidas (con <code>:</code> y entero válido) se acumulan como diccionarios <code>{'item': ..., 'valor': ...}</code> y se escriben en <code>flujo_out</code> como JSON. Las inválidas se reportan en <code>flujo_err</code>. Retorna <code>0</code> si no hubo errores de línea y <code>1</code> si hubo al menos uno.",
    starterCode: `import json

def filtrar_flujo(flujo_in, flujo_out, flujo_err):
    pass
`,
    solution: `import json

def filtrar_flujo(flujo_in, flujo_out, flujo_err):
    validos = []
    hubo_error = False
    for num, linea in enumerate(flujo_in, 1):
        txt = linea.strip()
        if not txt:
            continue
        if ":" not in txt:
            print(f"Linea {num} invalida", file=flujo_err)
            hubo_error = True
            continue
        k, v = txt.split(":", 1)
        try:
            validos.append({"item": k.strip(), "valor": int(v.strip())})
        except ValueError:
            print(f"Linea {num} valor no entero", file=flujo_err)
            hubo_error = True
    flujo_out.write(json.dumps(validos, ensure_ascii=False))
    return 1 if hubo_error else 0`,
    hints: [
      "Ignora líneas vacías después de .strip().",
      "Usa print(..., file=flujo_err) para reportar líneas sin ':' o con valor no entero.",
      "Escribe json.dumps(validos, ensure_ascii=False) en flujo_out."
    ],
    tests: [
      { label: "Flujo mixto produce JSON válido en stdout y aviso en stderr", inputs: [], appendCode: `import io, json
inp = io.StringIO("cafe: 6500\\nlinea_mala\\nmiel: 4800\\n")
out, err = io.StringIO(), io.StringIO()
code = filtrar_flujo(inp, out, err)
print("CODE", code)
print("JSON", json.loads(out.getvalue()))
print("ERR", bool(err.getvalue().strip()))`, expectedOutput: "CODE 1\nJSON [{'item': 'cafe', 'valor': 6500}, {'item': 'miel', 'valor': 4800}]\nERR True" },
      { label: "Flujo limpio retorna 0 y stderr vacío", inputs: [], appendCode: `import io, json
inp = io.StringIO("pan: 1200\\n")
out, err = io.StringIO(), io.StringIO()
code = filtrar_flujo(inp, out, err)
print(code, json.loads(out.getvalue()), err.getvalue())`, expectedOutput: "0 [{'item': 'pan', 'valor': 1200}] " },
      { label: "Caso oculto: valor no entero reporta error", inputs: [], hidden: true, appendCode: `import io, json
inp = io.StringIO("pan: abc\\n")
out, err = io.StringIO(), io.StringIO()
print(filtrar_flujo(inp, out, err), json.loads(out.getvalue()), bool(err.getvalue().strip()))`, expectedOutput: "1 [] True" },
    ],
    astChecks: [{"requireFunctions": ["filtrar_flujo"], "message": "Define filtrar_flujo."}, {"requireImports": ["json"], "message": "Usa el módulo json."}],
  },
  "ej-mauto-4-2": {
    id: "ej-mauto-4-2",
    chapterId: "mauto-leccion-4",
    title: "4.2 Exportar CSV y registrar con logging a archivo",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>exportar_y_registrar(registros, csv_path, log_path)</code> que guarde <code>registros</code> (lista de dicts con claves <code>id</code>, <code>nombre</code>, <code>monto</code>) en <code>csv_path</code> usando <code>csv.DictWriter</code> con <code>newline=''</code> y UTF-8, y registre un mensaje <code>INFO</code> con la cantidad exportada en <code>log_path</code> mediante <code>logging.FileHandler</code> (cerrando y removiendo el handler al terminar).",
    starterCode: `import csv
import logging
from pathlib import Path

def exportar_y_registrar(registros, csv_path, log_path):
    pass
`,
    solution: `import csv
import logging
from pathlib import Path

def exportar_y_registrar(registros, csv_path, log_path):
    cp = Path(csv_path)
    lp = Path(log_path)
    cp.parent.mkdir(parents=True, exist_ok=True)
    lp.parent.mkdir(parents=True, exist_ok=True)
    with cp.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["id", "nombre", "monto"])
        w.writeheader()
        w.writerows(registros)
    logger = logging.getLogger("exportador_auto")
    logger.setLevel(logging.INFO)
    logger.propagate = False
    logger.handlers.clear()
    h = logging.FileHandler(lp, encoding="utf-8")
    h.setFormatter(logging.Formatter("%(levelname)s:%(message)s"))
    logger.addHandler(h)
    logger.info(f"Exportados {len(registros)} registros")
    h.close()
    logger.removeHandler(h)`,
    hints: [
      "Abre cp.open('w', encoding='utf-8', newline='') para evitar filas en blanco.",
      "Configura logger.propagate = False para no ensuciar stdout.",
      "Llama a h.close() y logger.removeHandler(h) al finalizar."
    ],
    tests: [
      { label: "Escribe CSV y log en VFS", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    datos = [{"id": 1, "nombre": "Ñandú", "monto": 3000}]
    exportar_y_registrar(datos, b / "out.csv", b / "app.log")
    print("CSV:", "|".join((b / "out.csv").read_text(encoding="utf-8").strip().splitlines()))
    print("LOG:", (b / "app.log").read_text(encoding="utf-8").strip())`, expectedOutput: "CSV: id,nombre,monto|1,Ñandú,3000\nLOG: INFO:Exportados 1 registros" },
      { label: "Lista vacía exporta cabecera y log 0", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    exportar_y_registrar([], b / "out.csv", b / "app.log")
    print((b / "out.csv").read_text(encoding="utf-8").strip())
    print("0 registros" in (b / "app.log").read_text(encoding="utf-8"))`, expectedOutput: "id,nombre,monto\nTrue" },
      { label: "Caso oculto: llamadas sucesivas no duplican líneas de log", inputs: [], hidden: true, appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    exportar_y_registrar([{"id": 1, "nombre": "A", "monto": 10}], b / "1.csv", b / "l.log")
    exportar_y_registrar([{"id": 2, "nombre": "B", "monto": 20}], b / "2.csv", b / "l.log")
    print(len((b / "l.log").read_text(encoding="utf-8").strip().splitlines()))`, expectedOutput: "2" },
    ],
    astChecks: [{"requireFunctions": ["exportar_y_registrar"], "message": "Define exportar_y_registrar."}, {"requireImports": ["csv", "logging"], "message": "Importa csv y logging."}],
  },
  "ej-mauto-5-1": {
    id: "ej-mauto-5-1",
    chapterId: "mauto-leccion-5",
    title: "5.1 Validación temprana e idempotencia",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>validar_y_ejecutar(carpeta, dry_run=False, err_stream=None)</code>. Si <code>carpeta</code> no existe o no es un directorio, escribe el error en <code>err_stream</code> (o <code>sys.stderr</code>) y retorna <code>(1, [])</code>. Si existe, organiza los archivos del primer nivel en subcarpetas por extensión de forma <strong>idempotente</strong> (sin re-procesar subcarpetas ni sobrescribir si ya existe en destino) y retorna <code>(0, movidos)</code>.",
    starterCode: `from pathlib import Path
import shutil
import sys

def validar_y_ejecutar(carpeta, dry_run=False, err_stream=None):
    pass
`,
    solution: `from pathlib import Path
import shutil
import sys

def validar_y_ejecutar(carpeta, dry_run=False, err_stream=None):
    err = err_stream or sys.stderr
    raiz = Path(carpeta)
    if not raiz.exists() or not raiz.is_dir():
        print(f"Error: directorio invalido {raiz.name}", file=err)
        return 1, []
    movidos = []
    for item in sorted(raiz.iterdir(), key=lambda p: p.name):
        if not item.is_file():
            continue
        ext = item.suffix.lstrip(".").lower() or "otros"
        dest = raiz / ext / item.name
        if dest.exists():
            continue
        movidos.append((item.name, f"{ext}/{item.name}"))
        if not dry_run:
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(item), str(dest))
    return 0, movidos`,
    hints: [
      "Valida primero if not raiz.exists() or not raiz.is_dir(): return 1, [].",
      "Usa raiz.iterdir() (no rglob) para no entrar a subcarpetas ya organizadas.",
      "Si dest.exists() es True, sáltalo con continue."
    ],
    tests: [
      { label: "Dos corridas seguidas muestran idempotencia", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "a.txt").write_text("1", encoding="utf-8")
    print("R1", validar_y_ejecutar(b))
    print("R2", validar_y_ejecutar(b))`, expectedOutput: "R1 (0, [('a.txt', 'txt/a.txt')])\nR2 (0, [])" },
      { label: "Directorio inexistente retorna código 1 y escribe en stderr", inputs: [], appendCode: `import io
from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    err = io.StringIO()
    print(validar_y_ejecutar(Path(tmp) / "fantasma", err_stream=err), bool(err.getvalue().strip()))`, expectedOutput: "(1, []) True" },
      { label: "Caso oculto: archivo en destino no se sobrescribe", inputs: [], hidden: true, appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "txt").mkdir()
    (b / "txt" / "a.txt").write_text("viejo", encoding="utf-8")
    (b / "a.txt").write_text("nuevo", encoding="utf-8")
    print(validar_y_ejecutar(b), (b / "txt" / "a.txt").read_text(encoding="utf-8"))`, expectedOutput: "(0, []) viejo" },
    ],
    astChecks: [{"requireFunctions": ["validar_y_ejecutar"], "message": "Define validar_y_ejecutar."}, {"requireImports": ["pathlib", "shutil", "sys"], "message": "Importa pathlib, shutil y sys."}, {"requireCalls": ["sorted"], "message": "Ordena los archivos con sorted()."}],
  },
  "ej-mauto-5-2": {
    id: "ej-mauto-5-2",
    chapterId: "mauto-leccion-5",
    title: "5.2 Organizador CLI completo",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>main(argv=None)</code> con <code>argparse.ArgumentParser(prog='organizar.py')</code> que acepte <code>carpeta</code> (posicional) y <code>--dry-run</code>. Captura <code>SystemExit</code> retornando <code>err.code</code>, retorna <code>1</code> si la carpeta no existe (con mensaje en <code>sys.stderr</code>), organiza por extensión de forma idempotente y retorna <code>0</code>.",
    starterCode: `import argparse
from pathlib import Path
import shutil
import sys

def main(argv=None):
    pass
`,
    solution: `import argparse
from pathlib import Path
import shutil
import sys

def main(argv=None):
    p = argparse.ArgumentParser(prog="organizar.py")
    p.add_argument("carpeta")
    p.add_argument("--dry-run", action="store_true")
    try:
        ns = p.parse_args(argv)
    except SystemExit as err:
        return err.code if isinstance(err.code, int) else 2
    raiz = Path(ns.carpeta)
    if not raiz.exists() or not raiz.is_dir():
        print("Error: carpeta inexistente", file=sys.stderr)
        return 1
    conteo = 0
    for item in sorted(raiz.iterdir(), key=lambda x: x.name):
        if not item.is_file():
            continue
        ext = item.suffix.lstrip(".").lower() or "otros"
        dest = raiz / ext / item.name
        if not dest.exists():
            conteo += 1
            if not ns.dry_run:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(item), str(dest))
    print(f"Procesados: {conteo}")
    return 0`,
    hints: [
      "Usa p.parse_args(argv) dentro de try/except SystemExit.",
      "Imprime en sys.stderr y retorna 1 si raiz no es un directorio existente.",
      "Imprime f'Procesados: {conteo}' y retorna 0."
    ],
    tests: [
      { label: "Dry-run, ejecución real e idempotencia", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "boleta.pdf").write_text("pdf", encoding="utf-8")
    print("DRY", main([str(b), "--dry-run"]), (b / "boleta.pdf").exists())
    print("REAL", main([str(b)]), (b / "pdf" / "boleta.pdf").exists())
    print("IDEM", main([str(b)]))`, expectedOutput: "Procesados: 1\nDRY 0 True\nProcesados: 1\nREAL 0 True\nProcesados: 0\nIDEM 0" },
      { label: "Con args inyectados inválidos (sin carpeta)", inputs: [], args: [], appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    print("EXIT", main())`, expectedOutput: "EXIT 2" },
      { label: "Caso oculto: carpeta inexistente retorna 1", inputs: [], hidden: true, appendCode: `import io, contextlib
from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    err = io.StringIO()
    with contextlib.redirect_stderr(err):
        print("RET", main([str(Path(tmp) / "ausente")]), bool(err.getvalue().strip()))`, expectedOutput: "RET 1 True" },
    ],
    astChecks: [{"requireFunctions": ["main"], "message": "Define main(argv=None)."}, {"requireImports": ["argparse", "pathlib", "shutil"], "message": "Importa argparse, pathlib y shutil."}, {"requireTryExcept": true, "message": "Captura SystemExit en try/except."}],
  },
  "ej-mauto-5-3": {
    id: "ej-mauto-5-3",
    chapterId: "mauto-leccion-5",
    title: "5.3 CLI de resumen CSV a JSON con --dry-run",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>reporte_cli(argv=None, err_stream=None)</code> con <code>prog='reporte.py'</code> y opciones <code>--entrada</code> (requerida), <code>--salida</code> (requerida) y <code>--dry-run</code>. Si <code>--entrada</code> no existe, escribe en <code>err_stream</code> (o <code>sys.stderr</code>) y retorna <code>1</code>. Lee el CSV de entrada, calcula <code>{'filas': n}</code> y, salvo que <code>--dry-run</code> esté activo, escribe el JSON en <code>--salida</code>. Retorna <code>0</code>.",
    starterCode: `import argparse
import csv
import json
from pathlib import Path
import sys

def reporte_cli(argv=None, err_stream=None):
    pass
`,
    solution: `import argparse
import csv
import json
from pathlib import Path
import sys

def reporte_cli(argv=None, err_stream=None):
    err = err_stream or sys.stderr
    p = argparse.ArgumentParser(prog="reporte.py")
    p.add_argument("--entrada", required=True)
    p.add_argument("--salida", required=True)
    p.add_argument("--dry-run", action="store_true")
    try:
        ns = p.parse_args(argv)
    except SystemExit as e:
        return e.code if isinstance(e.code, int) else 2
    src = Path(ns.entrada)
    if not src.exists():
        print(f"Error: no existe {src.name}", file=err)
        return 1
    with src.open("r", encoding="utf-8", newline="") as f:
        filas = list(csv.DictReader(f))
    resumen = {"filas": len(filas)}
    if not ns.dry_run:
        dst = Path(ns.salida)
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_text(json.dumps(resumen, ensure_ascii=False), encoding="utf-8")
    return 0`,
    hints: [
      "Valida src.exists() antes de abrir el archivo.",
      "Usa csv.DictReader para contar filas de datos sin contar la cabecera.",
      "Solo escribe dst si not ns.dry_run."
    ],
    tests: [
      { label: "Dry-run no crea salida; ejecución real sí", inputs: [], appendCode: `import json
from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    b = Path(tmp)
    (b / "v.csv").write_text("item,monto\\ncafe,1000\\nmiel,2000\\n", encoding="utf-8")
    out = b / "sub" / "res.json"
    c1 = reporte_cli(["--entrada", str(b / "v.csv"), "--salida", str(out), "--dry-run"])
    print("DRY", c1, out.exists())
    c2 = reporte_cli(["--entrada", str(b / "v.csv"), "--salida", str(out)])
    print("REAL", c2, json.loads(out.read_text(encoding="utf-8")))`, expectedOutput: "DRY 0 False\nREAL 0 {'filas': 2}" },
      { label: "Entrada inexistente retorna 1", inputs: [], appendCode: `import io
from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    err = io.StringIO()
    c = reporte_cli(["--entrada", str(Path(tmp) / "x.csv"), "--salida", str(Path(tmp) / "o.json")], err_stream=err)
    print(c, bool(err.getvalue().strip()))`, expectedOutput: "1 True" },
      { label: "Caso oculto: falta --salida retorna 2", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    print(reporte_cli(["--entrada", "x.csv"], err_stream=err))`, expectedOutput: "2" },
    ],
    astChecks: [{"requireFunctions": ["reporte_cli"], "message": "Define reporte_cli."}, {"requireImports": ["argparse", "csv", "json", "pathlib"], "message": "Usa argparse, csv, json y pathlib."}],
  },
  "ej-mauto-mb-1": {
    id: "ej-mauto-mb-1",
    chapterId: "mauto-proyecto-minibanco-v8",
    title: "Mini Banco v8 — Etapa 1: Parser CLI con 4 subcomandos",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>crear_parser_minibanco()</code> que devuelva un <code>argparse.ArgumentParser(prog='minibanco')</code> con <code>add_subparsers(dest='cmd', required=True)</code> y los cuatro subcomandos: <code>depositar</code> (<code>--cuenta</code>, <code>--monto</code> int), <code>retirar</code> (<code>--cuenta</code>, <code>--monto</code> int), <code>saldo</code> (<code>--cuenta</code>) y <code>exportar</code> (<code>--salida</code>).",
    starterCode: `import argparse

def crear_parser_minibanco():
    pass
`,
    solution: `import argparse

def crear_parser_minibanco():
    p = argparse.ArgumentParser(prog="minibanco")
    sub = p.add_subparsers(dest="cmd", required=True)
    for nombre in ("depositar", "retirar"):
        sp = sub.add_parser(nombre)
        sp.add_argument("--cuenta", required=True)
        sp.add_argument("--monto", type=int, required=True)
    ps = sub.add_parser("saldo")
    ps.add_argument("--cuenta", required=True)
    pe = sub.add_parser("exportar")
    pe.add_argument("--salida", required=True)
    return p`,
    hints: [
      "Fija prog='minibanco' en ArgumentParser.",
      "Usa add_subparsers(dest='cmd', required=True).",
      "Recuerda type=int y required=True en --monto para depositar y retirar."
    ],
    tests: [
      { label: "Parsea los 4 subcomandos y prog", inputs: [], appendCode: `p = crear_parser_minibanco()
a1 = p.parse_args(["depositar", "--cuenta", "CL-01", "--monto", "5000"])
a2 = p.parse_args(["retirar", "--cuenta", "CL-01", "--monto", "1000"])
a3 = p.parse_args(["saldo", "--cuenta", "CL-01"])
a4 = p.parse_args(["exportar", "--salida", "rep.csv"])
print(p.prog, a1.cmd, a1.monto, a2.cmd, a3.cmd, a4.cmd, a4.salida)`, expectedOutput: "minibanco depositar 5000 retirar saldo exportar rep.csv" },
      { label: "Subcomando faltante falla con código 2", inputs: [], appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    try:
        crear_parser_minibanco().parse_args([])
    except SystemExit as e:
        print("EXIT", e.code)`, expectedOutput: "EXIT 2" },
      { label: "Caso oculto: monto no entero en depositar falla con código 2", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    try:
        crear_parser_minibanco().parse_args(["depositar", "--cuenta", "A", "--monto", "xyz"])
    except SystemExit as e:
        print("EXIT", e.code)`, expectedOutput: "EXIT 2" },
    ],
    astChecks: [{"requireFunctions": ["crear_parser_minibanco"], "message": "Define crear_parser_minibanco()."}, {"requireImports": ["argparse"], "message": "Usa argparse."}, {"requireCalls": ["add_subparsers"], "message": "Usa add_subparsers."}],
  },
  "ej-mauto-mb-2": {
    id: "ej-mauto-mb-2",
    chapterId: "mauto-proyecto-minibanco-v8",
    title: "Mini Banco v8 — Etapa 2: Operaciones y errores de dominio",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>main(argv=None, repo=None, err_stream=None)</code> para los subcomandos <code>depositar</code>, <code>retirar</code> y <code>saldo</code> sobre cualquier <code>repo</code> con métodos <code>depositar</code>, <code>retirar</code> y <code>obtener</code>. Retorna <code>0</code> en éxito (imprimiendo <code>OK saldo=&lt;n&gt;</code> en depositar/retirar o <code>&lt;n&gt;</code> en saldo), <code>1</code> ante <code>KeyError</code>, <code>ValueError</code> o <code>sqlite3.IntegrityError</code> (escribiendo en <code>err_stream</code>/<code>stderr</code>), y <code>err.code</code> ante <code>SystemExit</code>.",
    starterCode: `import argparse
import sqlite3
import sys

def main(argv=None, repo=None, err_stream=None):
    pass
`,
    solution: `import argparse
import sqlite3
import sys

def main(argv=None, repo=None, err_stream=None):
    err_out = err_stream or sys.stderr
    p = argparse.ArgumentParser(prog="minibanco")
    sub = p.add_subparsers(dest="cmd", required=True)
    for nombre in ("depositar", "retirar"):
        sp = sub.add_parser(nombre)
        sp.add_argument("--cuenta", required=True)
        sp.add_argument("--monto", type=int, required=True)
    ps = sub.add_parser("saldo")
    ps.add_argument("--cuenta", required=True)
    try:
        ns = p.parse_args(argv)
    except SystemExit as e:
        return e.code if isinstance(e.code, int) else 2
    try:
        if ns.cmd == "depositar":
            repo.depositar(ns.cuenta, ns.monto)
            print(f"OK saldo={repo.obtener(ns.cuenta)['saldo']}")
        elif ns.cmd == "retirar":
            repo.retirar(ns.cuenta, ns.monto)
            print(f"OK saldo={repo.obtener(ns.cuenta)['saldo']}")
        elif ns.cmd == "saldo":
            print(repo.obtener(ns.cuenta)["saldo"])
        return 0
    except (KeyError, ValueError, sqlite3.IntegrityError) as err:
        print(f"Error: {err}", file=err_out)
        return 1`,
    hints: [
      "Captura SystemExit al parsear argv para retornar 2 ante sintaxis inválida.",
      "Captura (KeyError, ValueError, sqlite3.IntegrityError) al invocar repo.",
      "Imprime el error en err_out (por defecto sys.stderr) y retorna 1."
    ],
    tests: [
      { label: "Depósito, retiro válido, sobregiro y saldo", inputs: [], appendCode: `import io
class R:
    def __init__(self): self.c = {"A": {"id": "A", "titular": "Ana", "saldo": 1000}}
    def obtener(self, i):
        if i not in self.c: raise KeyError(i)
        return self.c[i]
    def depositar(self, i, m):
        if m <= 0: raise ValueError("monto")
        self.obtener(i)["saldo"] += m
    def retirar(self, i, m):
        if self.obtener(i)["saldo"] < m: raise ValueError("saldo")
        self.c[i]["saldo"] -= m
r, err = R(), io.StringIO()
print("D", main(["depositar", "--cuenta", "A", "--monto", "500"], r, err))
print("R", main(["retirar", "--cuenta", "A", "--monto", "9999"], r, err), bool(err.getvalue().strip()))
print("S", main(["saldo", "--cuenta", "A"], r, err))`, expectedOutput: "OK saldo=1500\nD 0\nR 1 True\n1500\nS 0" },
      { label: "Cuenta inexistente retorna 1", inputs: [], appendCode: `import io
class R:
    def obtener(self, i): raise KeyError(i)
err = io.StringIO()
print(main(["saldo", "--cuenta", "NO"], R(), err), bool(err.getvalue().strip()))`, expectedOutput: "1 True" },
      { label: "Caso oculto: subcomando inválido retorna 2", inputs: [], hidden: true, appendCode: `import io, contextlib
err = io.StringIO()
with contextlib.redirect_stderr(err):
    print(main(["invalido"], None, err))`, expectedOutput: "2" },
    ],
    astChecks: [{"requireFunctions": ["main"], "message": "Define main(argv=None, repo=None, err_stream=None)."}, {"requireImports": ["argparse", "sqlite3"], "message": "Importa argparse y sqlite3."}, {"requireTryExcept": true, "message": "Maneja errores con try/except."}],
  },
  "ej-mauto-mb-3": {
    id: "ej-mauto-mb-3",
    chapterId: "mauto-proyecto-minibanco-v8",
    title: "Mini Banco v8 — Etapa 3: CLI completa (JSON/Memoria + SQLite)",
    difficulty: "reto",
    level: 3,
    description: "Completa <code>main(argv=None, repo=None, err_stream=None)</code> agregando el subcomando <code>exportar --salida &lt;ruta&gt;</code>, que exporte las cuentas obtenidas con <code>repo.listar_ordenadas()</code> (o ordenadas por <code>id</code>) a un CSV con cabeceras <code>id,titular,saldo</code>, <code>newline=''</code> y UTF-8 de forma idempotente, devolviendo <code>0</code>.",
    starterCode: `import argparse
import csv
from pathlib import Path
import sqlite3
import sys

def main(argv=None, repo=None, err_stream=None):
    pass
`,
    solution: `import argparse
import csv
from pathlib import Path
import sqlite3
import sys

def main(argv=None, repo=None, err_stream=None):
    err_out = err_stream or sys.stderr
    p = argparse.ArgumentParser(prog="minibanco")
    sub = p.add_subparsers(dest="cmd", required=True)
    for nombre in ("depositar", "retirar"):
        sp = sub.add_parser(nombre)
        sp.add_argument("--cuenta", required=True)
        sp.add_argument("--monto", type=int, required=True)
    ps = sub.add_parser("saldo")
    ps.add_argument("--cuenta", required=True)
    pe = sub.add_parser("exportar")
    pe.add_argument("--salida", required=True)
    try:
        ns = p.parse_args(argv)
    except SystemExit as e:
        return e.code if isinstance(e.code, int) else 2
    try:
        if ns.cmd == "depositar":
            repo.depositar(ns.cuenta, ns.monto)
            print(f"OK saldo={repo.obtener(ns.cuenta)['saldo']}")
        elif ns.cmd == "retirar":
            repo.retirar(ns.cuenta, ns.monto)
            print(f"OK saldo={repo.obtener(ns.cuenta)['saldo']}")
        elif ns.cmd == "saldo":
            print(repo.obtener(ns.cuenta)["saldo"])
        elif ns.cmd == "exportar":
            out = Path(ns.salida)
            out.parent.mkdir(parents=True, exist_ok=True)
            filas = sorted(repo.listar_ordenadas(), key=lambda c: c["id"])
            with out.open("w", encoding="utf-8", newline="") as f:
                w = csv.DictWriter(f, fieldnames=["id", "titular", "saldo"])
                w.writeheader()
                w.writerows(filas)
            print(f"Exportadas {len(filas)}")
        return 0
    except (KeyError, ValueError, sqlite3.IntegrityError) as err:
        print(f"Error: {err}", file=err_out)
        return 1`,
    hints: [
      "Crea los directorios padre con out.parent.mkdir(parents=True, exist_ok=True).",
      "Ordena siempre con sorted(repo.listar_ordenadas(), key=lambda c: c['id']).",
      "Usa csv.DictWriter con fieldnames=['id', 'titular', 'saldo'] y newline=''."
    ],
    tests: [
      { label: "Idéntico comportamiento en RepoMemoria y RepoSQLite + exportación idempotente", inputs: [], appendCode: `import io, sqlite3, tempfile
from pathlib import Path

class RepoMem:
    def __init__(self): self.c = {"CL-02": {"id": "CL-02", "titular": "Diego", "saldo": 3000}, "CL-01": {"id": "CL-01", "titular": "Camila", "saldo": 10000}}
    def obtener(self, i): return self.c[i]
    def depositar(self, i, m): self.c[i]["saldo"] += m
    def retirar(self, i, m):
        if self.c[i]["saldo"] < m: raise ValueError("saldo")
        self.c[i]["saldo"] -= m
    def listar_ordenadas(self): return list(self.c.values())

class RepoSQL:
    def __init__(self):
        self.con = sqlite3.connect(":memory:")
        self.con.row_factory = sqlite3.Row
        self.con.execute("CREATE TABLE c(id TEXT PRIMARY KEY, titular TEXT, saldo INTEGER CHECK(saldo>=0))")
        self.con.executemany("INSERT INTO c VALUES (?,?,?)", [("CL-02","Diego",3000),("CL-01","Camila",10000)])
    def obtener(self, i):
        r = self.con.execute("SELECT * FROM c WHERE id=?", (i,)).fetchone()
        if not r: raise KeyError(i)
        return dict(r)
    def depositar(self, i, m): self.con.execute("UPDATE c SET saldo=saldo+? WHERE id=?", (m, i))
    def retirar(self, i, m): self.con.execute("UPDATE c SET saldo=saldo-? WHERE id=?", (m, i))
    def listar_ordenadas(self): return [dict(r) for r in self.con.execute("SELECT * FROM c ORDER BY id")]

with tempfile.TemporaryDirectory() as tmp:
    rm, rs = RepoMem(), RepoSQL()
    err = io.StringIO()
    for r in (rm, rs):
        main(["depositar", "--cuenta", "CL-01", "--monto", "5000"], r, err)
        main(["retirar", "--cuenta", "CL-01", "--monto", "99999"], r, err)
    p1, p2 = Path(tmp) / "m.csv", Path(tmp) / "s.csv"
    c1 = main(["exportar", "--salida", str(p1)], rm, err)
    c2 = main(["exportar", "--salida", str(p2)], rs, err)
    c3 = main(["exportar", "--salida", str(p2)], rs, err)
    print(c1, c2, c3, p1.read_text(encoding="utf-8") == p2.read_text(encoding="utf-8"))
    rs.con.close()`, expectedOutput: "OK saldo=15000\nOK saldo=15000\nExportadas 2\nExportadas 2\nExportadas 2\n0 0 0 True" },
      { label: "Lista vacía exporta cabecera", inputs: [], appendCode: `import tempfile
from pathlib import Path
class R:
    def listar_ordenadas(self): return []
with tempfile.TemporaryDirectory() as tmp:
    out = Path(tmp) / "vacio.csv"
    print(main(["exportar", "--salida", str(out)], R()), out.read_text(encoding="utf-8").strip())`, expectedOutput: "Exportadas 0\n0 id,titular,saldo" },
      { label: "Caso oculto: exporta en subcarpeta nueva", inputs: [], hidden: true, appendCode: `import tempfile
from pathlib import Path
class R:
    def listar_ordenadas(self): return [{"id": "X-1", "titular": "Sol", "saldo": 500}]
with tempfile.TemporaryDirectory() as tmp:
    out = Path(tmp) / "a" / "b" / "rep.csv"
    print(main(["exportar", "--salida", str(out)], R()), out.exists())`, expectedOutput: "Exportadas 1\n0 True" },
    ],
    astChecks: [{"requireFunctions": ["main"], "message": "Define main."}, {"requireImports": ["argparse", "csv", "pathlib", "sqlite3"], "message": "Importa argparse, csv, pathlib y sqlite3."}, {"requireCalls": ["sorted"], "message": "Ordena por id con sorted()."}],
  },

  "ej-mweb-1-1": {
    id: "ej-mweb-1-1",
    chapterId: "mweb-leccion-1",
    title: "1.1 Construir URLs seguras con urlencode",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>construir_url_busqueda(base, termino, categoria)</code> usando <code>urllib.parse.urlencode</code> para devolver <code>&lt;base&gt;?&lt;consulta&gt;</code> con los parámetros <code>q</code> y <code>cat</code> correctamente codificados (incluyendo espacios, tildes y <code>&amp;</code>).",
    starterCode: `from urllib.parse import urlencode

def construir_url_busqueda(base, termino, categoria):
    pass
`,
    solution: `from urllib.parse import urlencode

def construir_url_busqueda(base, termino, categoria):
    q = urlencode({"q": termino, "cat": categoria})
    return f"{base.rstrip('/')}?{q}"`,
    hints: [
      "Importa urlencode desde urllib.parse.",
      "Pasa un diccionario {'q': termino, 'cat': categoria} a urlencode.",
      "Une la base con '?' y el resultado de urlencode."
    ],
    tests: [
      { label: "Codifica espacios, tildes y &", inputs: [], appendCode: `from urllib.parse import parse_qs, urlparse
u = construir_url_busqueda("https://feria.cl/buscar", "café & té", "bebidas")
print(parse_qs(urlparse(u).query))`, expectedOutput: "{'q': ['café & té'], 'cat': ['bebidas']}" },
      { label: "Caso borde: base con barra final", inputs: [], appendCode: `print(construir_url_busqueda("https://feria.cl/api/", "miel pura", "dulces"))`, expectedOutput: "https://feria.cl/api?q=miel+pura&cat=dulces" },
      { label: "Caso oculto: caracteres especiales en categoría", inputs: [], hidden: true, appendCode: `from urllib.parse import parse_qs, urlparse
u = construir_url_busqueda("https://x.cl/s", "ñandú", "a=1&b=2")
print(parse_qs(urlparse(u).query))`, expectedOutput: "{'q': ['ñandú'], 'cat': ['a=1&b=2']}" },
    ],
    astChecks: [{"requireFunctions": ["construir_url_busqueda"], "message": "Define construir_url_busqueda."}, {"requireImports": ["urllib"], "message": "Importa urllib.parse."}, {"requireCalls": ["urlencode"], "message": "Usa urlencode() en vez de concatenar parámetros a mano."}],
  },
  "ej-mweb-1-2": {
    id: "ej-mweb-1-2",
    chapterId: "mweb-leccion-1",
    title: "1.2 Inspeccionar petición y clasificar estado HTTP",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>resumir_respuesta(estado, cabeceras)</code> usando <code>http.HTTPStatus</code> para devolver una tupla <code>(frase, es_exito, tipo_contenido)</code> donde <code>frase</code> es la frase oficial de <code>HTTPStatus(estado).phrase</code>, <code>es_exito</code> es <code>True</code> si <code>200 &lt;= estado &lt; 300</code>, y <code>tipo_contenido</code> es el valor de <code>Content-Type</code> (sin distinguir mayúsculas) o <code>'desconocido'</code>.",
    starterCode: `from http import HTTPStatus

def resumir_respuesta(estado, cabeceras):
    pass
`,
    solution: `from http import HTTPStatus

def resumir_respuesta(estado, cabeceras):
    st = HTTPStatus(estado)
    cabs = {k.lower(): v for k, v in cabeceras.items()}
    return (st.phrase, 200 <= st.value < 300, cabs.get("content-type", "desconocido"))`,
    hints: [
      "Convierte estado en HTTPStatus(estado) para acceder a .phrase y .value.",
      "Normaliza las claves de cabeceras con k.lower().",
      "Devuelve la tupla (st.phrase, 200 <= st.value < 300, tipo)."
    ],
    tests: [
      { label: "201 Created con Content-Type en minúsculas", inputs: [], appendCode: `print(resumir_respuesta(201, {"content-type": "application/json"}))`, expectedOutput: "('Created', True, 'application/json')" },
      { label: "Caso borde: 404 sin cabecera Content-Type", inputs: [], appendCode: `print(resumir_respuesta(404, {}))`, expectedOutput: "('Not Found', False, 'desconocido')" },
      { label: "Caso oculto: 409 con cabecera mixta", inputs: [], hidden: true, appendCode: `print(resumir_respuesta(409, {"Content-Type": "text/plain"}))`, expectedOutput: "('Conflict', False, 'text/plain')" },
    ],
    astChecks: [{"requireFunctions": ["resumir_respuesta"], "message": "Define resumir_respuesta."}, {"requireImports": ["http"], "message": "Usa http.HTTPStatus."}, {"requireCalls": ["HTTPStatus"], "message": "Consulta HTTPStatus(estado)."}],
  },
  "ej-mweb-2-1": {
    id: "ej-mweb-2-1",
    chapterId: "mweb-leccion-2",
    title: "2.1 Construir respuesta JSON determinista",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>respuesta_json(estado, datos)</code> que devuelva un diccionario con <code>'estado'</code>, <code>'cabeceras'</code> (incluyendo <code>'Content-Type': 'application/json; charset=utf-8'</code>) y <code>'cuerpo'</code> serializado con <code>json.dumps(..., ensure_ascii=False, sort_keys=True)</code>.",
    starterCode: `import json

def respuesta_json(estado, datos):
    pass
`,
    solution: `import json

def respuesta_json(estado, datos):
    return {
        "estado": estado,
        "cabeceras": {"Content-Type": "application/json; charset=utf-8"},
        "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True),
    }`,
    hints: [
      "Importa json y usa json.dumps.",
      "Pasa ensure_ascii=False y sort_keys=True a json.dumps.",
      "Incluye 'Content-Type': 'application/json; charset=utf-8' en 'cabeceras'."
    ],
    tests: [
      { label: "Serialización ordenada con tildes", inputs: [], appendCode: `r = respuesta_json(200, {"z": 1, "nombre": "Ñuñoa"})
print(r["estado"], r["cabeceras"]["Content-Type"], r["cuerpo"])`, expectedOutput: '200 application/json; charset=utf-8 {"nombre": "Ñuñoa", "z": 1}' },
      { label: "Caso borde: diccionario vacío", inputs: [], appendCode: `print(respuesta_json(204, {})["cuerpo"])`, expectedOutput: "{}" },
      { label: "Caso oculto: lista anidada", inputs: [], hidden: true, appendCode: `print(respuesta_json(201, {"b": [2, 1], "a": True})["cuerpo"])`, expectedOutput: '{"a": true, "b": [2, 1]}' },
    ],
    astChecks: [{"requireFunctions": ["respuesta_json"], "message": "Define respuesta_json."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireCalls": ["dumps"], "message": "Usa json.dumps en lugar de armar JSON con cadenas."}],
  },
  "ej-mweb-2-2": {
    id: "ej-mweb-2-2",
    chapterId: "mweb-leccion-2",
    title: "2.2 Validar reserva de consultorio (400 vs 409 vs 422)",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>procesar_reserva(cuerpo_raw, ocupadas)</code> que parsee <code>cuerpo_raw</code> como JSON (<code>400</code> si falla), verifique que sea dict con <code>'paciente'</code> (str no vacío) y <code>'hora'</code> (str no vacío) (<code>422</code> si falla), y compruebe si <code>hora</code> está en <code>ocupadas</code> (<code>409</code> si ya existe). Si todo es válido, agrega la hora a <code>ocupadas</code> y retorna <code>(201, {'estado': 'confirmada', 'hora': hora})</code>.",
    starterCode: `import json

def procesar_reserva(cuerpo_raw, ocupadas):
    pass
`,
    solution: `import json

def procesar_reserva(cuerpo_raw, ocupadas):
    try:
        datos = json.loads(cuerpo_raw)
    except json.decoder.JSONDecodeError:
        return 400, {"error": "JSON invalido"}
    if not isinstance(datos, dict):
        return 422, {"error": "Se esperaba objeto JSON"}
    pac = datos.get("paciente")
    hora = datos.get("hora")
    if not isinstance(pac, str) or not pac.strip() or not isinstance(hora, str) or not hora.strip():
        return 422, {"error": "Campos invalidos"}
    if hora in ocupadas:
        return 409, {"error": "Hora ocupada"}
    ocupadas.add(hora)
    return 201, {"estado": "confirmada", "hora": hora}`,
    hints: [
      "Captura json.decoder.JSONDecodeError para retornar 400.",
      "Valida isinstance(datos, dict) y cadenas no vacías antes de consultar ocupadas.",
      "Si hora in ocupadas retorna 409 sin modificar ocupadas."
    ],
    tests: [
      { label: "JSON roto -> 400 y reserva válida -> 201", inputs: [], appendCode: `oc = {"09:00"}
print(procesar_reserva("{mal", oc)[0], procesar_reserva('{"paciente":"Sol","hora":"10:00"}', oc), sorted(oc))`, expectedOutput: "400 (201, {'estado': 'confirmada', 'hora': '10:00'}) ['09:00', '10:00']" },
      { label: "Caso borde: horario ya ocupado -> 409 sin mutar", inputs: [], appendCode: `oc = {"09:00"}
print(procesar_reserva('{"paciente":"Leo","hora":"09:00"}', oc)[0], sorted(oc))`, expectedOutput: "409 ['09:00']" },
      { label: "Caso oculto: campo vacío o lista JSON -> 422", inputs: [], hidden: true, appendCode: `oc = set()
print(procesar_reserva('[]', oc)[0], procesar_reserva('{"paciente":"","hora":"11:00"}', oc)[0], len(oc))`, expectedOutput: "422 422 0" },
    ],
    astChecks: [{"requireFunctions": ["procesar_reserva"], "message": "Define procesar_reserva."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireTryExcept": true, "message": "Captura JSONDecodeError con try/except."}],
  },
  "ej-mweb-2-3": {
    id: "ej-mweb-2-3",
    chapterId: "mweb-leccion-2",
    title: "2.3 Validar ítem de feria agrícola",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>validar_producto_feria(cuerpo_raw)</code> que devuelva <code>400</code> ante JSON inválido, <code>422</code> si falta <code>'nombre'</code> (str no vacío) o <code>'precio'</code> (entero positivo, rechazando booleanos), y <code>200</code> con <code>{'nombre': nombre.strip(), 'precio': precio}</code> si es válido.",
    starterCode: `import json

def validar_producto_feria(cuerpo_raw):
    pass
`,
    solution: `import json

def validar_producto_feria(cuerpo_raw):
    try:
        d = json.loads(cuerpo_raw)
    except json.decoder.JSONDecodeError:
        return 400, {"error": "JSON roto"}
    if not isinstance(d, dict):
        return 422, {"error": "Objeto requerido"}
    nombre = d.get("nombre")
    precio = d.get("precio")
    if not isinstance(nombre, str) or not nombre.strip():
        return 422, {"error": "Nombre invalido"}
    if not isinstance(precio, int) or isinstance(precio, bool) or precio <= 0:
        return 422, {"error": "Precio invalido"}
    return 200, {"nombre": nombre.strip(), "precio": precio}`,
    hints: [
      "Recuerda que isinstance(True, int) es True: exige not isinstance(precio, bool).",
      "Exige precio > 0 y nombre como str no vacío tras .strip().",
      "Captura JSONDecodeError para retornar 400."
    ],
    tests: [
      { label: "Producto válido con espacios alrededor", inputs: [], appendCode: `print(validar_producto_feria('{"nombre": " Miel ", "precio": 4500}'))`, expectedOutput: "(200, {'nombre': 'Miel', 'precio': 4500})" },
      { label: "Caso borde: booleano true como precio rechazado con 422", inputs: [], appendCode: `print(validar_producto_feria('{"nombre": "Pan", "precio": true}')[0], validar_producto_feria('{"nombre": "Pan", "precio": 0}')[0])`, expectedOutput: "422 422" },
      { label: "Caso oculto: JSON mal formado retorna 400", inputs: [], hidden: true, appendCode: `print(validar_producto_feria("{")[0])`, expectedOutput: "400" },
    ],
    astChecks: [{"requireFunctions": ["validar_producto_feria"], "message": "Define validar_producto_feria."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireTryExcept": true, "message": "Captura JSONDecodeError."}],
  },
  "ej-mweb-3-1": {
    id: "ej-mweb-3-1",
    chapterId: "mweb-leccion-3",
    title: "3.1 Cliente de tarifas con transporte inyectable",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>obtener_tarifa(ruta_id, transporte)</code> que llame a <code>transporte('GET', f'/tarifas/{ruta_id}')</code>. Si el estado es <code>200</code>, parsea el JSON y devuelve <code>{'ok': True, 'valor': datos['valor']}</code>; si el estado no es <code>200</code>, devuelve <code>{'ok': False, 'error': f'http_{estado}'}</code>; si el JSON está roto o falta <code>'valor'</code>, devuelve <code>{'ok': False, 'error': 'invalido'}</code>; ante <code>TimeoutError</code> devuelve <code>{'ok': False, 'error': 'timeout'}</code>.",
    starterCode: `import json

def obtener_tarifa(ruta_id, transporte):
    pass
`,
    solution: `import json

def obtener_tarifa(ruta_id, transporte):
    try:
        resp = transporte("GET", f"/tarifas/{ruta_id}")
    except TimeoutError:
        return {"ok": False, "error": "timeout"}
    if resp["estado"] != 200:
        return {"ok": False, "error": f"http_{resp['estado']}"}
    try:
        datos = json.loads(resp["cuerpo"])
        return {"ok": True, "valor": datos["valor"]}
    except (json.decoder.JSONDecodeError, KeyError):
        return {"ok": False, "error": "invalido"}`,
    hints: [
      "Envuelve la llamada a transporte(...) en try/except TimeoutError.",
      "Verifica resp['estado'] != 200 antes de llamar a json.loads.",
      "Captura (json.decoder.JSONDecodeError, KeyError) al extraer datos['valor']."
    ],
    tests: [
      { label: "Éxito 200 y error 404 con transporte inyectable", inputs: [], appendCode: `print(obtener_tarifa("T1", lambda m, u: {"estado": 200, "cuerpo": '{"valor": 1200}'}))
print(obtener_tarifa("T9", lambda m, u: {"estado": 404, "cuerpo": "{}"}))`, expectedOutput: "{'ok': True, 'valor': 1200}\n{'ok': False, 'error': 'http_404'}" },
      { label: "Caso borde: JSON roto o campo ausente", inputs: [], appendCode: `print(obtener_tarifa("T1", lambda m, u: {"estado": 200, "cuerpo": "{malo"}))
print(obtener_tarifa("T1", lambda m, u: {"estado": 200, "cuerpo": "{}"}))`, expectedOutput: "{'ok': False, 'error': 'invalido'}\n{'ok': False, 'error': 'invalido'}" },
      { label: "Caso oculto: TimeoutError simulado y 500", inputs: [], hidden: true, appendCode: `def t_to(m, u): raise TimeoutError()
print(obtener_tarifa("T1", t_to), obtener_tarifa("T1", lambda m, u: {"estado": 500, "cuerpo": ""}))`, expectedOutput: "{'ok': False, 'error': 'timeout'} {'ok': False, 'error': 'http_500'}" },
    ],
    astChecks: [{"requireFunctions": ["obtener_tarifa"], "message": "Define obtener_tarifa."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireTryExcept": true, "message": "Maneja TimeoutError, JSONDecodeError y KeyError."}],
  },
  "ej-mweb-3-2": {
    id: "ej-mweb-3-2",
    chapterId: "mweb-leccion-3",
    title: "3.2 Reintentos solo ante fallos transitorios",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>consultar_con_reintentos(url, transporte, max_intentos=3)</code> que llame a <code>transporte('GET', url)</code>. Reintenta únicamente ante <code>TimeoutError</code> o códigos <code>5xx</code> (<code>estado >= 500</code>). Ante <code>200</code> retorna <code>(True, intento, json.loads(cuerpo))</code>; ante <code>4xx</code> se detiene inmediatamente y retorna <code>(False, intento, estado)</code>; si agota intentos retorna <code>(False, max_intentos, 'agotado')</code>.",
    starterCode: `import json

def consultar_con_reintentos(url, transporte, max_intentos=3):
    pass
`,
    solution: `import json

def consultar_con_reintentos(url, transporte, max_intentos=3):
    for i in range(1, max_intentos + 1):
        try:
            r = transporte("GET", url)
        except TimeoutError:
            if i == max_intentos:
                return (False, i, "agotado")
            continue
        if r["estado"] == 200:
            return (True, i, json.loads(r["cuerpo"]))
        if 400 <= r["estado"] < 500:
            return (False, i, r["estado"])
        if i == max_intentos:
            return (False, i, "agotado")`,
    hints: [
      "Usa for i in range(1, max_intentos + 1): para contar los intentos.",
      "Si 400 <= r['estado'] < 500 retorna de inmediato sin reintentar.",
      "Si r['estado'] >= 500 o TimeoutError, continúa hasta i == max_intentos."
    ],
    tests: [
      { label: "503 seguido de 200 recupera en intento 2", inputs: [], appendCode: `it = iter([{"estado": 503, "cuerpo": ""}, {"estado": 200, "cuerpo": '{"ok": 1}'}])
print(consultar_con_reintentos("/u", lambda m, u: next(it)))`, expectedOutput: "(True, 2, {'ok': 1})" },
      { label: "Caso borde: 404 se detiene en intento 1", inputs: [], appendCode: `llamadas = 0
def tr(m, u):
    global llamadas
    llamadas += 1
    return {"estado": 404, "cuerpo": ""}
print(consultar_con_reintentos("/u", tr), llamadas)`, expectedOutput: "(False, 1, 404) 1" },
      { label: "Caso oculto: 3 timeouts seguidos agotan intentos", inputs: [], hidden: true, appendCode: `def tr(m, u): raise TimeoutError()
print(consultar_con_reintentos("/u", tr, max_intentos=3))`, expectedOutput: "(False, 3, 'agotado')" },
    ],
    astChecks: [{"requireFunctions": ["consultar_con_reintentos"], "message": "Define consultar_con_reintentos."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireTryExcept": true, "message": "Maneja TimeoutError con try/except."}],
  },
  "ej-mweb-3-3": {
    id: "ej-mweb-3-3",
    chapterId: "mweb-leccion-3",
    title: "3.3 Paginar catálogo de feria sin red",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>recopilar_catalogo(transporte)</code> que solicite <code>GET /productos?pagina=1</code>, <code>pagina=2</code>, etc. (armando la URL con <code>urlencode</code>) hasta que la lista <code>'items'</code> venga vacía o cualquier respuesta tenga estado distinto de <code>200</code> (en cuyo caso retorna <code>None</code>), devolviendo la lista total de nombres.",
    starterCode: `import json
from urllib.parse import urlencode

def recopilar_catalogo(transporte):
    pass
`,
    solution: `import json
from urllib.parse import urlencode

def recopilar_catalogo(transporte):
    pagina = 1
    nombres = []
    while True:
        url = "/productos?" + urlencode({"pagina": pagina})
        resp = transporte("GET", url)
        if resp["estado"] != 200:
            return None
        datos = json.loads(resp["cuerpo"])
        items = datos.get("items", [])
        if not items:
            return nombres
        nombres.extend(items)
        pagina += 1`,
    hints: [
      "Usa urlencode({'pagina': pagina}) en cada iteración.",
      "Si resp['estado'] != 200 retorna None.",
      "Detén el bucle cuando items esté vacío."
    ],
    tests: [
      { label: "Recorre 2 páginas y detiene en página 3 vacía", inputs: [], appendCode: `pags = {"/productos?pagina=1": ["Papa", "Ajo"], "/productos?pagina=2": ["Miel"], "/productos?pagina=3": []}
print(recopilar_catalogo(lambda m, u: {"estado": 200, "cuerpo": f'{{"items": {str(pags[u]).replace(chr(39), chr(34))}}}'}))`, expectedOutput: "['Papa', 'Ajo', 'Miel']" },
      { label: "Caso borde: fallo 500 en página 2 retorna None", inputs: [], appendCode: `def tr(m, u):
    return {"estado": 200, "cuerpo": '{"items": ["A"]}'} if "pagina=1" in u else {"estado": 500, "cuerpo": ""}
print(recopilar_catalogo(tr))`, expectedOutput: "None" },
      { label: "Caso oculto: página 1 vacía retorna []", inputs: [], hidden: true, appendCode: `print(recopilar_catalogo(lambda m, u: {"estado": 200, "cuerpo": '{"items": []}'}))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireFunctions": ["recopilar_catalogo"], "message": "Define recopilar_catalogo."}, {"requireImports": ["json", "urllib"], "message": "Importa json y urllib.parse."}, {"requireCalls": ["urlencode"], "message": "Construye la consulta con urlencode()."}],
  },
  "ej-mweb-4-1": {
    id: "ej-mweb-4-1",
    chapterId: "mweb-leccion-4",
    title: "4.1 Enrutador con parámetros dinámicos",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>enrutar(metodo, ruta)</code> analizando los segmentos de <code>ruta</code> (usando <code>strip('/').split('/')</code>) para reconocer: <code>GET /productos</code> → <code>('listar', None)</code>, <code>GET /productos/{id}</code> → <code>('detalle', id)</code>, <code>POST /productos/{id}/stock</code> → <code>('sumar_stock', id)</code> y cualquier otra combinación → <code>(None, None)</code>.",
    starterCode: `def enrutar(metodo, ruta):
    pass
`,
    solution: `def enrutar(metodo, ruta):
    m = metodo.upper()
    partes = [p for p in ruta.strip("/").split("/") if p]
    if m == "GET" and partes == ["productos"]:
        return ("listar", None)
    if m == "GET" and len(partes) == 2 and partes[0] == "productos":
        return ("detalle", partes[1])
    if m == "POST" and len(partes) == 3 and partes[0] == "productos" and partes[2] == "stock":
        return ("sumar_stock", partes[1])
    return (None, None)`,
    hints: [
      "Divide la ruta con ruta.strip('/').split('/') filtrando segmentos vacíos.",
      "Comprueba len(partes) == 2 y len(partes) == 3 para extraer partes[1].",
      "Devuelve (None, None) si no coincide ninguna regla."
    ],
    tests: [
      { label: "Rutas GET y POST con parámetros", inputs: [], appendCode: `print(enrutar("GET", "/productos"))
print(enrutar("GET", "/productos/P-42"))
print(enrutar("POST", "/productos/P-42/stock"))`, expectedOutput: "('listar', None)\n('detalle', 'P-42')\n('sumar_stock', 'P-42')" },
      { label: "Caso borde: método incorrecto o ruta desconocida", inputs: [], appendCode: `print(enrutar("DELETE", "/productos/P-42"), enrutar("GET", "/clientes"))`, expectedOutput: "(None, None) (None, None)" },
      { label: "Caso oculto: barras extra al inicio o final", inputs: [], hidden: true, appendCode: `print(enrutar("get", "//productos/X-9/"))`, expectedOutput: "('detalle', 'X-9')" },
    ],
    astChecks: [{"requireFunctions": ["enrutar"], "message": "Define enrutar(metodo, ruta)."}, {"requireCalls": ["split"], "message": "Analiza los segmentos de ruta dinámicamente con split()."}],
  },
  "ej-mweb-4-2": {
    id: "ej-mweb-4-2",
    chapterId: "mweb-leccion-4",
    title: "4.2 Servidor puro con validación antes de mutar",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>manejar_stock(solicitud, inventario)</code> donde <code>inventario</code> es un dict <code>{id: cantidad}</code>. Soporta <code>GET /items/{id}</code> (<code>200</code> o <code>404</code>) y <code>POST /items/{id}/retiros</code> con cuerpo JSON <code>{'cantidad': int &gt; 0}</code> (<code>400</code> si JSON roto, <code>422</code> si cantidad inválida/bool, <code>404</code> si no existe el id, <code>409</code> si cantidad &gt; stock sin mutar, <code>200</code> si descuenta).",
    starterCode: `import json

def manejar_stock(solicitud, inventario):
    pass
`,
    solution: `import json

def manejar_stock(solicitud, inventario):
    m = solicitud.get("metodo", "GET").upper()
    partes = [p for p in solicitud.get("ruta", "").strip("/").split("/") if p]
    if m == "GET" and len(partes) == 2 and partes[0] == "items":
        iid = partes[1]
        if iid not in inventario:
            return {"estado": 404, "cuerpo": json.dumps({"error": "No existe"}, sort_keys=True)}
        return {"estado": 200, "cuerpo": json.dumps({"id": iid, "stock": inventario[iid]}, sort_keys=True)}
    if m == "POST" and len(partes) == 3 and partes[0] == "items" and partes[2] == "retiros":
        iid = partes[1]
        try:
            datos = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return {"estado": 400, "cuerpo": json.dumps({"error": "JSON roto"}, sort_keys=True)}
        cant = datos.get("cantidad") if isinstance(datos, dict) else None
        if not isinstance(cant, int) or isinstance(cant, bool) or cant <= 0:
            return {"estado": 422, "cuerpo": json.dumps({"error": "Cantidad invalida"}, sort_keys=True)}
        if iid not in inventario:
            return {"estado": 404, "cuerpo": json.dumps({"error": "No existe"}, sort_keys=True)}
        if inventario[iid] < cant:
            return {"estado": 409, "cuerpo": json.dumps({"error": "Stock insuficiente"}, sort_keys=True)}
        inventario[iid] -= cant
        return {"estado": 200, "cuerpo": json.dumps({"id": iid, "stock": inventario[iid]}, sort_keys=True)}
    return {"estado": 404, "cuerpo": json.dumps({"error": "Ruta invalida"}, sort_keys=True)}`,
    hints: [
      "Valida JSON (400) y cantidad entera positiva no booleana (422) antes de descontar.",
      "Si inventario[iid] < cant devuelve 409 sin tocar inventario[iid].",
      "Usa json.dumps(..., sort_keys=True)."
    ],
    tests: [
      { label: "GET 200 y POST 200 actualizan inventario", inputs: [], appendCode: `inv = {"A": 10}
print(manejar_stock({"metodo": "POST", "ruta": "/items/A/retiros", "cuerpo": '{"cantidad": 3}'}, inv))
print(manejar_stock({"metodo": "GET", "ruta": "/items/A"}, inv)["cuerpo"])`, expectedOutput: '{\'estado\': 200, \'cuerpo\': \'{"id": "A", "stock": 7}\'}\n{"id": "A", "stock": 7}' },
      { label: "Caso borde: 409 y 422 no modifican inventario", inputs: [], appendCode: `inv = {"A": 5}
r1 = manejar_stock({"metodo": "POST", "ruta": "/items/A/retiros", "cuerpo": '{"cantidad": 9}'}, inv)
r2 = manejar_stock({"metodo": "POST", "ruta": "/items/A/retiros", "cuerpo": '{"cantidad": true}'}, inv)
print(r1["estado"], r2["estado"], inv["A"])`, expectedOutput: "409 422 5" },
      { label: "Caso oculto: 400 JSON roto y 404 ítem ausente", inputs: [], hidden: true, appendCode: `inv = {"A": 5}
print(manejar_stock({"metodo": "POST", "ruta": "/items/A/retiros", "cuerpo": "{"}, inv)["estado"], manejar_stock({"metodo": "GET", "ruta": "/items/Z"}, inv)["estado"])`, expectedOutput: "400 404" },
    ],
    astChecks: [{"requireFunctions": ["manejar_stock"], "message": "Define manejar_stock."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireTryExcept": true, "message": "Captura JSONDecodeError."}],
  },
  "ej-mweb-4-3": {
    id: "ej-mweb-4-3",
    chapterId: "mweb-leccion-4",
    title: "4.3 Aplicación WSGI como función pura",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>app_wsgi(environ, start_response)</code> compatible con WSGI: ante <code>GET /ping</code> llama a <code>start_response('200 OK', [('Content-Type', 'application/json; charset=utf-8')])</code> y devuelve <code>[b'{\"pong\": true}']</code> (serializado con <code>json.dumps(..., sort_keys=True).encode('utf-8')</code>); ante otra ruta responde <code>404 Not Found</code> con <code>{\"error\": \"no_encontrado\"}</code>.",
    starterCode: `import json

def app_wsgi(environ, start_response):
    pass
`,
    solution: `import json

def app_wsgi(environ, start_response):
    metodo = environ.get("REQUEST_METHOD", "GET").upper()
    ruta = environ.get("PATH_INFO", "/")
    hdrs = [("Content-Type", "application/json; charset=utf-8")]
    if metodo == "GET" and ruta == "/ping":
        start_response("200 OK", hdrs)
        return [json.dumps({"pong": True}, sort_keys=True).encode("utf-8")]
    start_response("404 Not Found", hdrs)
    return [json.dumps({"error": "no_encontrado"}, sort_keys=True).encode("utf-8")]`,
    hints: [
      "Lee REQUEST_METHOD y PATH_INFO desde environ.",
      "Llama a start_response(estado_str, [('Content-Type', 'application/json; charset=utf-8')]).",
      "Devuelve una lista con el cuerpo codificado en bytes (.encode('utf-8'))."
    ],
    tests: [
      { label: "GET /ping con wsgiref.util", inputs: [], appendCode: `import wsgiref.util
env = {}; wsgiref.util.setup_testing_defaults(env)
env["REQUEST_METHOD"], env["PATH_INFO"] = "GET", "/ping"
cap = {}
def sr(st, h): cap["st"], cap["h"] = st, dict(h)
body = b"".join(app_wsgi(env, sr))
print(cap["st"], cap["h"]["Content-Type"], body.decode("utf-8"))`, expectedOutput: '200 OK application/json; charset=utf-8 {"pong": true}' },
      { label: "Caso borde: ruta inexistente responde 404 Not Found", inputs: [], appendCode: `import wsgiref.util
env = {}; wsgiref.util.setup_testing_defaults(env)
env["REQUEST_METHOD"], env["PATH_INFO"] = "GET", "/otro"
cap = {}
body = b"".join(app_wsgi(env, lambda st, h: cap.update(st=st)))
print(cap["st"], body.decode("utf-8"))`, expectedOutput: '404 Not Found {"error": "no_encontrado"}' },
      { label: "Caso oculto: POST /ping responde 404 y retorna bytes", inputs: [], hidden: true, appendCode: `cap = {}
res = app_wsgi({"REQUEST_METHOD": "POST", "PATH_INFO": "/ping"}, lambda st, h: cap.update(st=st))
print(cap["st"], isinstance(res[0], bytes))`, expectedOutput: "404 Not Found True" },
    ],
    astChecks: [{"requireFunctions": ["app_wsgi"], "message": "Define app_wsgi(environ, start_response)."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireCalls": ["encode"], "message": "Codifica la respuesta WSGI a bytes con .encode('utf-8')."}],
  },
  "ej-mweb-5-1": {
    id: "ej-mweb-5-1",
    chapterId: "mweb-leccion-5",
    title: "5.1 Guardia de token Bearer y límite de tamaño",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>validar_seguridad(solicitud, token_esperado, max_bytes=1024)</code>. Primero verifica que la cabecera <code>Authorization</code> (sin importar mayúsculas de la clave) coincida con <code>f'Bearer {token_esperado}'</code> usando <code>hmac.compare_digest</code> (<code>401</code> si falla). Luego verifica que <code>cuerpo</code> codificado en UTF-8 no supere <code>max_bytes</code> (<code>413</code> si excede). Si pasa ambos filtros, retorna <code>200</code>.",
    starterCode: `import hmac

def validar_seguridad(solicitud, token_esperado, max_bytes=1024):
    pass
`,
    solution: `import hmac

def validar_seguridad(solicitud, token_esperado, max_bytes=1024):
    cabs = {k.lower(): v for k, v in solicitud.get("cabeceras", {}).items()}
    auth = cabs.get("authorization", "")
    if not hmac.compare_digest(auth, f"Bearer {token_esperado}"):
        return 401
    cuerpo = solicitud.get("cuerpo", "")
    if len(cuerpo.encode("utf-8")) > max_bytes:
        return 413
    return 200`,
    hints: [
      "Normaliza las claves de cabeceras a minúsculas antes de buscar 'authorization'.",
      "Usa hmac.compare_digest(auth, f'Bearer {token_esperado}').",
      "Mide len(cuerpo.encode('utf-8')) > max_bytes para devolver 413."
    ],
    tests: [
      { label: "Token válido y tamaño permitido -> 200", inputs: [], appendCode: `print(validar_seguridad({"cabeceras": {"authorization": "Bearer tok-demo"}, "cuerpo": "{}"}, "tok-demo", 100))`, expectedOutput: "200" },
      { label: "Caso borde: cuerpo excede límite -> 413", inputs: [], appendCode: `print(validar_seguridad({"cabeceras": {"Authorization": "Bearer tok-demo"}, "cuerpo": "x" * 20}, "tok-demo", 10))`, expectedOutput: "413" },
      { label: "Caso oculto: token ausente o erróneo -> 401", inputs: [], hidden: true, appendCode: `print(validar_seguridad({"cabeceras": {}, "cuerpo": "x" * 50}, "tok-demo", 10), validar_seguridad({"cabeceras": {"Authorization": "Bearer malo"}, "cuerpo": "{}"}, "tok-demo"))`, expectedOutput: "401 401" },
    ],
    astChecks: [{"requireFunctions": ["validar_seguridad"], "message": "Define validar_seguridad."}, {"requireImports": ["hmac"], "message": "Usa hmac.compare_digest."}, {"requireCalls": ["compare_digest"], "message": "Compara el token con hmac.compare_digest()."}],
  },
  "ej-mweb-5-2": {
    id: "ej-mweb-5-2",
    chapterId: "mweb-leccion-5",
    title: "5.2 Parseo seguro contra eval e inyección de rutas",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>procesar_entrada_segura(identificador, cuerpo_raw)</code> que valide que <code>identificador</code> cumpla el patrón alfanumérico seguro <code>^[A-Za-z0-9_-]{2,20}$</code> (retornando <code>(400, 'id_invalido')</code> si falla) y parsee <code>cuerpo_raw</code> exclusivamente con <code>json.loads</code> (retornando <code>(400, 'json_invalido')</code> si falla o si no es dict; nunca uses <code>eval</code> ni <code>exec</code>). Si todo es válido retorna <code>(200, datos)</code>.",
    starterCode: `import json
import re

def procesar_entrada_segura(identificador, cuerpo_raw):
    pass
`,
    solution: `import json
import re

PATRON = re.compile(r"^[A-Za-z0-9_-]{2,20}$")

def procesar_entrada_segura(identificador, cuerpo_raw):
    if not isinstance(identificador, str) or not PATRON.match(identificador):
        return (400, "id_invalido")
    try:
        datos = json.loads(cuerpo_raw)
    except json.decoder.JSONDecodeError:
        return (400, "json_invalido")
    if not isinstance(datos, dict):
        return (400, "json_invalido")
    return (200, datos)`,
    hints: [
      "Valida primero el identificador con re.compile(r'^[A-Za-z0-9_-]{2,20}$').",
      "Usa json.loads() dentro de try/except JSONDecodeError.",
      "Verifica isinstance(datos, dict) antes de retornar 200."
    ],
    tests: [
      { label: "Identificador y JSON válidos", inputs: [], appendCode: `print(procesar_entrada_segura("CL-01", '{"monto": 100}'))`, expectedOutput: "(200, {'monto': 100})" },
      { label: "Caso borde: intento de path traversal o SQL en id", inputs: [], appendCode: `print(procesar_entrada_segura("../etc/passwd", "{}"), procesar_entrada_segura("A; DROP", "{}"))`, expectedOutput: "(400, 'id_invalido') (400, 'id_invalido')" },
      { label: "Caso oculto: código Python en cuerpo rechazado sin eval", inputs: [], hidden: true, appendCode: `print(procesar_entrada_segura("CL-01", "__import__('os').listdir('.')"), procesar_entrada_segura("CL-01", "[1,2]"))`, expectedOutput: "(400, 'json_invalido') (400, 'json_invalido')" },
    ],
    astChecks: [{"requireFunctions": ["procesar_entrada_segura"], "message": "Define procesar_entrada_segura."}, {"requireImports": ["json", "re"], "message": "Importa json y re."}, {"forbidCalls": ["eval", "exec"], "message": "Nunca uses eval() ni exec() sobre entradas externas."}],
  },
  "ej-mweb-mb-1": {
    id: "ej-mweb-mb-1",
    chapterId: "mweb-proyecto-minibanco-v9",
    title: "Mini Banco v9 — Etapa 1: GET /cuentas/{id} y POST /cuentas/{id}/depositos",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>manejar_basico(solicitud, repo, token_esperado='tok-demo-seguro')</code> con autenticación Bearer (<code>401</code>), <code>GET /cuentas/{id}</code> (<code>200</code> o <code>404</code>) y <code>POST /cuentas/{id}/depositos</code> (<code>400</code> JSON roto, <code>422</code> si <code>monto</code> no es entero positivo o es bool, <code>404</code> si la cuenta no existe, <code>201</code> con la cuenta actualizada). Serializa cuerpos con <code>sort_keys=True</code>.",
    starterCode: `import hmac
import json

def manejar_basico(solicitud, repo, token_esperado="tok-demo-seguro"):
    pass
`,
    solution: `import hmac
import json

def _resp(estado, datos):
    return {"estado": estado, "cabeceras": {"Content-Type": "application/json; charset=utf-8"}, "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True)}

def manejar_basico(solicitud, repo, token_esperado="tok-demo-seguro"):
    cabs = {k.lower(): v for k, v in solicitud.get("cabeceras", {}).items()}
    if not hmac.compare_digest(cabs.get("authorization", ""), f"Bearer {token_esperado}"):
        return _resp(401, {"error": "No autorizado"})
    m = solicitud.get("metodo", "GET").upper()
    p = [s for s in solicitud.get("ruta", "").strip("/").split("/") if s]
    if m == "GET" and len(p) == 2 and p[0] == "cuentas":
        try:
            return _resp(200, repo.obtener(p[1]))
        except KeyError:
            return _resp(404, {"error": "No existe"})
    if m == "POST" and len(p) == 3 and p[0] == "cuentas" and p[2] == "depositos":
        try:
            d = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return _resp(400, {"error": "JSON invalido"})
        monto = d.get("monto") if isinstance(d, dict) else None
        if not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            return _resp(422, {"error": "Monto invalido"})
        try:
            repo.depositar(p[1], monto)
            return _resp(201, repo.obtener(p[1]))
        except KeyError:
            return _resp(404, {"error": "No existe"})
    return _resp(404, {"error": "Ruta no encontrada"})`,
    hints: [
      "Valida primero el token Bearer con hmac.compare_digest devolviendo 401.",
      "Separa JSONDecodeError (400), validación de monto entero > 0 no bool (422) y KeyError (404).",
      "Usa sort_keys=True y Content-Type: application/json; charset=utf-8."
    ],
    tests: [
      { label: "GET 200 y POST deposito 201", inputs: [], appendCode: `class R:
    def __init__(self): self.c = {"A": {"id": "A", "titular": "Ana", "saldo": 1000}}
    def obtener(self, i):
        if i not in self.c: raise KeyError(i)
        return dict(self.c[i])
    def depositar(self, i, m):
        self.obtener(i); self.c[i]["saldo"] += m
r = R(); h = {"Authorization": "Bearer tok-demo-seguro"}
r1 = manejar_basico({"metodo": "POST", "ruta": "/cuentas/A/depositos", "cabeceras": h, "cuerpo": '{"monto": 500}'}, r)
r2 = manejar_basico({"metodo": "GET", "ruta": "/cuentas/A", "cabeceras": h}, r)
print(r1["estado"], r2["estado"], r2["cuerpo"])`, expectedOutput: '201 200 {"id": "A", "saldo": 1500, "titular": "Ana"}' },
      { label: "Caso borde: 401 sin token y 422 con monto bool", inputs: [], appendCode: `class R: pass
h = {"Authorization": "Bearer tok-demo-seguro"}
print(manejar_basico({"metodo": "GET", "ruta": "/cuentas/A", "cabeceras": {}}, R())["estado"], manejar_basico({"metodo": "POST", "ruta": "/cuentas/A/depositos", "cabeceras": h, "cuerpo": '{"monto": true}'}, R())["estado"])`, expectedOutput: "401 422" },
      { label: "Caso oculto: 400 JSON roto y 404 cuenta ausente", inputs: [], hidden: true, appendCode: `class R:
    def obtener(self, i): raise KeyError(i)
h = {"Authorization": "Bearer tok-demo-seguro"}
print(manejar_basico({"metodo": "POST", "ruta": "/cuentas/A/depositos", "cabeceras": h, "cuerpo": "{"}, R())["estado"], manejar_basico({"metodo": "GET", "ruta": "/cuentas/NO", "cabeceras": h}, R())["estado"])`, expectedOutput: "400 404" },
    ],
    astChecks: [{"requireFunctions": ["manejar_basico"], "message": "Define manejar_basico."}, {"requireImports": ["hmac", "json"], "message": "Importa hmac y json."}, {"forbidCalls": ["eval", "exec"], "message": "No uses eval ni exec."}],
  },
  "ej-mweb-mb-2": {
    id: "ej-mweb-mb-2",
    chapterId: "mweb-proyecto-minibanco-v9",
    title: "Mini Banco v9 — Etapa 2: POST /transferencias con 409 y 422",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>manejar_transferencia(cuerpo_raw, repo)</code> para <code>POST /transferencias</code>: devuelve <code>400</code> si el JSON es inválido; <code>422</code> si faltan <code>origen</code>/<code>destino</code>, son iguales, o <code>monto</code> no es entero positivo (rechazando bool); <code>404</code> si alguna cuenta no existe (<code>KeyError</code>); <code>409</code> si hay saldo insuficiente (<code>ValueError</code> o <code>sqlite3.IntegrityError</code>) sin alterar saldos; y <code>201</code> con el resultado si tiene éxito.",
    starterCode: `import json
import sqlite3

def manejar_transferencia(cuerpo_raw, repo):
    pass
`,
    solution: `import json
import sqlite3

def _r(estado, datos):
    return {"estado": estado, "cabeceras": {"Content-Type": "application/json; charset=utf-8"}, "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True)}

def manejar_transferencia(cuerpo_raw, repo):
    try:
        d = json.loads(cuerpo_raw)
    except json.decoder.JSONDecodeError:
        return _r(400, {"error": "JSON invalido"})
    if not isinstance(d, dict):
        return _r(422, {"error": "Objeto requerido"})
    o, dst, m = d.get("origen"), d.get("destino"), d.get("monto")
    if not isinstance(o, str) or not o or not isinstance(dst, str) or not dst or o == dst:
        return _r(422, {"error": "Cuentas invalidas"})
    if not isinstance(m, int) or isinstance(m, bool) or m <= 0:
        return _r(422, {"error": "Monto invalido"})
    try:
        repo.transferir(o, dst, m)
        return _r(201, {"origen": o, "destino": dst, "monto": m})
    except KeyError:
        return _r(404, {"error": "Cuenta no encontrada"})
    except (ValueError, sqlite3.IntegrityError):
        return _r(409, {"error": "Saldo insuficiente"})`,
    hints: [
      "Valida o != dst y que monto sea int positivo no bool antes de llamar a repo.transferir.",
      "Captura KeyError -> 404 y (ValueError, sqlite3.IntegrityError) -> 409.",
      "Devuelve 201 con JSON ordenado por claves."
    ],
    tests: [
      { label: "Transferencia válida 201 y saldo insuficiente 409 sin mutar", inputs: [], appendCode: `class R:
    def __init__(self): self.c = {"A": 5000, "B": 1000}
    def transferir(self, o, d, m):
        if o not in self.c or d not in self.c: raise KeyError()
        if self.c[o] < m: raise ValueError("saldo")
        self.c[o] -= m; self.c[d] += m
r = R()
print(manejar_transferencia('{"origen":"A","destino":"B","monto":2000}', r)["estado"], r.c)
print(manejar_transferencia('{"origen":"A","destino":"B","monto":9000}', r)["estado"], r.c)`, expectedOutput: "201 {'A': 3000, 'B': 3000}\n409 {'A': 3000, 'B': 3000}" },
      { label: "Caso borde: entrada mal formada -> 422 y JSON roto -> 400", inputs: [], appendCode: `class R: pass
print(manejar_transferencia('{"origen":"A","destino":"A","monto":100}', R())["estado"], manejar_transferencia('{"origen":"A","destino":"B","monto":-5}', R())["estado"], manejar_transferencia('{', R())["estado"])`, expectedOutput: "422 422 400" },
      { label: "Caso oculto: cuenta inexistente -> 404", inputs: [], hidden: true, appendCode: `class R:
    def transferir(self, o, d, m): raise KeyError()
print(manejar_transferencia('{"origen":"A","destino":"Z","monto":100}', R())["estado"])`, expectedOutput: "404" },
    ],
    astChecks: [{"requireFunctions": ["manejar_transferencia"], "message": "Define manejar_transferencia."}, {"requireImports": ["json", "sqlite3"], "message": "Importa json y sqlite3."}, {"requireTryExcept": true, "message": "Captura errores de JSON y de repositorio."}],
  },
  "ej-mweb-mb-3": {
    id: "ej-mweb-mb-3",
    chapterId: "mweb-proyecto-minibanco-v9",
    title: "Mini Banco v9 — Etapa 3: API completa intercambiable (JSON y SQLite)",
    difficulty: "reto",
    level: 3,
    description: "Implementa la función completa <code>manejar(solicitud, repo, token_esperado='tok-demo-seguro')</code> integrando autenticación <code>401</code>, <code>GET /cuentas/{id}</code>, <code>POST /cuentas/{id}/depositos</code> y <code>POST /transferencias</code> con códigos <code>200/201/400/401/404/409/422</code> y respuestas idénticas tanto con repositorio JSON/Memoria como con SQLite.",
    starterCode: `import hmac
import json
import sqlite3

def manejar(solicitud, repo, token_esperado="tok-demo-seguro"):
    pass
`,
    solution: `import hmac
import json
import sqlite3

def _resp(estado, datos):
    return {
        "estado": estado,
        "cabeceras": {"Content-Type": "application/json; charset=utf-8"},
        "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True),
    }

def manejar(solicitud, repo, token_esperado="tok-demo-seguro"):
    cabs = {k.lower(): v for k, v in solicitud.get("cabeceras", {}).items()}
    if not hmac.compare_digest(cabs.get("authorization", ""), f"Bearer {token_esperado}"):
        return _resp(401, {"error": "No autorizado"})
    m = solicitud.get("metodo", "GET").upper()
    p = [s for s in solicitud.get("ruta", "").strip("/").split("/") if s]

    if m == "GET" and len(p) == 2 and p[0] == "cuentas":
        try:
            return _resp(200, repo.obtener(p[1]))
        except KeyError:
            return _resp(404, {"error": "No existe"})

    if m == "POST" and len(p) == 3 and p[0] == "cuentas" and p[2] == "depositos":
        try:
            d = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return _resp(400, {"error": "JSON invalido"})
        monto = d.get("monto") if isinstance(d, dict) else None
        if not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            return _resp(422, {"error": "Monto invalido"})
        try:
            repo.depositar(p[1], monto)
            return _resp(201, repo.obtener(p[1]))
        except KeyError:
            return _resp(404, {"error": "No existe"})

    if m == "POST" and p == ["transferencias"]:
        try:
            d = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return _resp(400, {"error": "JSON invalido"})
        if not isinstance(d, dict):
            return _resp(422, {"error": "Objeto requerido"})
        o, dst, monto = d.get("origen"), d.get("destino"), d.get("monto")
        if not isinstance(o, str) or not o or not isinstance(dst, str) or not dst or o == dst:
            return _resp(422, {"error": "Cuentas invalidas"})
        if not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            return _resp(422, {"error": "Monto invalido"})
        try:
            repo.transferir(o, dst, monto)
            return _resp(201, {"origen": o, "destino": dst, "monto": monto})
        except KeyError:
            return _resp(404, {"error": "No existe"})
        except (ValueError, sqlite3.IntegrityError):
            return _resp(409, {"error": "Saldo insuficiente"})

    return _resp(404, {"error": "Ruta no encontrada"})`,
    hints: [
      "Integra las 3 rutas sobre el mismo despachador de segmentos.",
      "Asegura el mismo formato de respuesta JSON con sort_keys=True y Content-Type.",
      "Captura KeyError (404) y (ValueError, sqlite3.IntegrityError) (409)."
    ],
    tests: [
      { label: "Misma secuencia produce idénticas respuestas en JSON/Memoria y SQLite", inputs: [], appendCode: `import sqlite3
class RepoMem:
    def __init__(self): self.c = {"A": {"id": "A", "titular": "Ana", "saldo": 5000}, "B": {"id": "B", "titular": "Beto", "saldo": 1000}}
    def obtener(self, i):
        if i not in self.c: raise KeyError(i)
        return dict(self.c[i])
    def depositar(self, i, m): self.obtener(i); self.c[i]["saldo"] += m
    def transferir(self, o, d, m):
        if o not in self.c or d not in self.c: raise KeyError()
        if self.c[o]["saldo"] < m: raise ValueError("saldo")
        self.c[o]["saldo"] -= m; self.c[d]["saldo"] += m

class RepoSQL:
    def __init__(self):
        self.con = sqlite3.connect(":memory:"); self.con.row_factory = sqlite3.Row
        self.con.execute("CREATE TABLE c(id TEXT PRIMARY KEY, titular TEXT, saldo INTEGER CHECK(saldo>=0))")
        self.con.executemany("INSERT INTO c VALUES (?,?,?)", [("A","Ana",5000),("B","Beto",1000)])
    def obtener(self, i):
        r = self.con.execute("SELECT * FROM c WHERE id=?", (i,)).fetchone()
        if not r: raise KeyError(i)
        return dict(r)
    def depositar(self, i, m):
        self.obtener(i)
        with self.con: self.con.execute("UPDATE c SET saldo=saldo+? WHERE id=?", (m, i))
    def transferir(self, o, d, m):
        self.obtener(o); self.obtener(d)
        with self.con:
            self.con.execute("UPDATE c SET saldo=saldo-? WHERE id=?", (m, o))
            self.con.execute("UPDATE c SET saldo=saldo+? WHERE id=?", (m, d))

h = {"Authorization": "Bearer tok-demo-seguro"}
reqs = [
    {"metodo": "POST", "ruta": "/cuentas/A/depositos", "cabeceras": h, "cuerpo": '{"monto": 1000}'},
    {"metodo": "POST", "ruta": "/transferencias", "cabeceras": h, "cuerpo": '{"origen":"A","destino":"B","monto":99999}'},
    {"metodo": "POST", "ruta": "/transferencias", "cabeceras": h, "cuerpo": '{"origen":"A","destino":"B","monto":2000}'},
    {"metodo": "GET", "ruta": "/cuentas/A", "cabeceras": h},
    {"metodo": "GET", "ruta": "/cuentas/B", "cabeceras": h},
]
rm, rs = RepoMem(), RepoSQL()
res_m = [manejar(q, rm) for q in reqs]
res_s = [manejar(q, rs) for q in reqs]
rs.con.close()
print(res_m == res_s, [r["estado"] for r in res_m])`, expectedOutput: "True [201, 409, 201, 200, 200]" },
      { label: "Caso borde: 422 entrada mal formada y 401 token inválido", inputs: [], appendCode: `class R: pass
h = {"Authorization": "Bearer tok-demo-seguro"}
print(manejar({"metodo": "POST", "ruta": "/transferencias", "cabeceras": h, "cuerpo": '{"origen":"A","destino":"B","monto":"x"}'}, R())["estado"], manejar({"metodo": "GET", "ruta": "/cuentas/A", "cabeceras": {"Authorization": "Bearer mal"}}, R())["estado"])`, expectedOutput: "422 401" },
      { label: "Caso oculto: ruta desconocida retorna 404", inputs: [], hidden: true, appendCode: `class R: pass
print(manejar({"metodo": "GET", "ruta": "/otra", "cabeceras": {"Authorization": "Bearer tok-demo-seguro"}}, R())["estado"])`, expectedOutput: "404" },
    ],
    astChecks: [{"requireFunctions": ["manejar"], "message": "Define manejar."}, {"requireImports": ["hmac", "json", "sqlite3"], "message": "Importa hmac, json y sqlite3."}, {"forbidCalls": ["eval", "exec"], "message": "No uses eval ni exec."}],
  },

  "ej-mdatos-1-1": {
    id: "ej-mdatos-1-1",
    chapterId: "mdatos-leccion-1",
    title: "1.1 Sumar montos CSV con comas y Decimal",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>sumar_ventas_csv(texto_csv)</code> que lea un CSV con columnas <code>producto,monto</code> usando <code>csv.DictReader</code> e <code>io.StringIO</code>, sume los montos válidos con <code>Decimal</code> (ignorando filas con <code>monto</code> vacío) y devuelva el total como <code>Decimal</code>.",
    starterCode: `import csv
from decimal import Decimal
import io

def sumar_ventas_csv(texto_csv):
    pass
`,
    solution: `import csv
from decimal import Decimal
import io

def sumar_ventas_csv(texto_csv):
    total = Decimal("0")
    for fila in csv.DictReader(io.StringIO(texto_csv)):
        raw = fila["monto"].strip()
        if raw:
            total += Decimal(raw)
    return total`,
    hints: [
      "Usa csv.DictReader(io.StringIO(texto_csv)) para respetar comillas.",
      "Comprueba if fila['monto'].strip(): antes de convertir a Decimal.",
      "Inicializa total = Decimal('0')."
    ],
    tests: [
      { label: "CSV con comillas, comas y fila vacía", inputs: [], appendCode: `c = 'producto,monto\\n"Aceite, oliva",3200.10\\nPan,800.20\\nSal,\\n'
print(sumar_ventas_csv(c))`, expectedOutput: "4000.30" },
      { label: "Caso borde: archivo solo con cabecera", inputs: [], appendCode: `print(sumar_ventas_csv("producto,monto\\n"))`, expectedOutput: "0" },
      { label: "Caso oculto: suma exacta 0.1 + 0.2", inputs: [], hidden: true, appendCode: `c = 'producto,monto\\n"A, 1",0.1\\n"B, 2",0.2\\n'
print(sumar_ventas_csv(c))`, expectedOutput: "0.3" },
    ],
    astChecks: [{"requireFunctions": ["sumar_ventas_csv"], "message": "Define sumar_ventas_csv."}, {"requireImports": ["csv", "decimal", "io"], "message": "Importa csv, decimal e io."}, {"forbidCalls": ["split"], "message": "Usa csv.DictReader en vez de split()."}],
  },
  "ej-mdatos-1-2": {
    id: "ej-mdatos-1-2",
    chapterId: "mdatos-leccion-1",
    title: "1.2 Parsear fechas y precios desde CSV",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>cargar_registros(texto_csv)</code> que lea un CSV con columnas <code>fecha,item,precio</code> usando <code>csv.DictReader</code>, convierta <code>fecha</code> con <code>datetime.date.fromisoformat</code> y <code>precio</code> a <code>Decimal</code> (si falta precio déjalo en <code>None</code>), devolviendo la lista de tuplas <code>(mes_YYYY_MM, item, precio)</code>.",
    starterCode: `import csv
import datetime
from decimal import Decimal
import io

def cargar_registros(texto_csv):
    pass
`,
    solution: `import csv
import datetime
from decimal import Decimal
import io

def cargar_registros(texto_csv):
    res = []
    for f in csv.DictReader(io.StringIO(texto_csv)):
        mes = datetime.date.fromisoformat(f["fecha"].strip()).strftime("%Y-%m")
        p = Decimal(f["precio"].strip()) if f["precio"].strip() else None
        res.append((mes, f["item"].strip(), p))
    return res`,
    hints: [
      "Usa datetime.date.fromisoformat(...).strftime('%Y-%m').",
      "Usa Decimal(...) solo cuando f['precio'].strip() no esté vacío.",
      "Devuelve una lista de tuplas (mes, item, precio)."
    ],
    tests: [
      { label: "Registros con comas y faltantes", inputs: [], appendCode: `c = 'fecha,item,precio\\n2026-09-14,"Harina, 1kg",1450.50\\n2026-10-01,Sal,\\n'
print(cargar_registros(c))`, expectedOutput: "[('2026-09', 'Harina, 1kg', Decimal('1450.50')), ('2026-10', 'Sal', None)]" },
      { label: "Caso borde: una sola fila", inputs: [], appendCode: `print(cargar_registros("fecha,item,precio\\n2026-01-05,Te,900\\n"))`, expectedOutput: "[('2026-01', 'Te', Decimal('900'))]" },
      { label: "Caso oculto: CSV vacío", inputs: [], hidden: true, appendCode: `print(cargar_registros("fecha,item,precio\\n"))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireFunctions": ["cargar_registros"], "message": "Define cargar_registros."}, {"requireImports": ["csv", "datetime", "decimal"], "message": "Importa csv, datetime y decimal."}],
  },
  "ej-mdatos-2-1": {
    id: "ej-mdatos-2-1",
    chapterId: "mdatos-leccion-2",
    title: "2.1 Limpiar y contar descartes en CSV",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>limpiar_consumos(texto_csv)</code> que lea filas <code>id,valor</code> con <code>csv.DictReader</code>, descarte filas con <code>valor</code> no numérico (capturando <code>InvalidOperation</code>) o &lt;= <code>0</code>, y devuelva <code>(valores_decimal, descartados)</code>.",
    starterCode: `import csv
from decimal import Decimal, InvalidOperation
import io

def limpiar_consumos(texto_csv):
    pass
`,
    solution: `import csv
from decimal import Decimal, InvalidOperation
import io

def limpiar_consumos(texto_csv):
    validos, desc = [], 0
    for f in csv.DictReader(io.StringIO(texto_csv)):
        try:
            v = Decimal(f["valor"].strip())
            if v <= 0:
                desc += 1
            else:
                validos.append(v)
        except InvalidOperation:
            desc += 1
    return validos, desc`,
    hints: [
      "Captura InvalidOperation al convertir f['valor'].strip() con Decimal.",
      "Incrementa desc también cuando v <= 0.",
      "Devuelve la tupla (validos, desc)."
    ],
    tests: [
      { label: "Filtra N/A, vacío y negativos contando descartes", inputs: [], appendCode: `c = "id,valor\\n1,12.5\\n2,N/A\\n3,-4\\n4,\\n5,8.0\\n"
print(limpiar_consumos(c))`, expectedOutput: "([Decimal('12.5'), Decimal('8.0')], 3)" },
      { label: "Caso borde: todas inválidas", inputs: [], appendCode: `print(limpiar_consumos("id,valor\\n1,x\\n2,0\\n"))`, expectedOutput: "([], 2)" },
      { label: "Caso oculto: archivo vacío", inputs: [], hidden: true, appendCode: `print(limpiar_consumos("id,valor\\n"))`, expectedOutput: "([], 0)" },
    ],
    astChecks: [{"requireFunctions": ["limpiar_consumos"], "message": "Define limpiar_consumos."}, {"requireImports": ["csv", "decimal"], "message": "Importa csv y decimal."}, {"requireTryExcept": true, "message": "Captura InvalidOperation con try/except."}],
  },
  "ej-mdatos-2-2": {
    id: "ej-mdatos-2-2",
    chapterId: "mdatos-leccion-2",
    title: "2.2 Deduplicar preservando orden y normalizando texto",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>deduplicar_categorias(lista_pares)</code> donde cada par es <code>(id_reg, categoria)</code>. Normaliza <code>categoria</code> eliminando tildes con <code>unicodedata.normalize('NFD', ...)</code>, quitando marcas <code>'Mn'</code>, colapsando espacios y aplicando <code>.casefold()</code>. Elimina duplicados por <code>(id_reg, cat_normalizada)</code> preservando el orden original y devuelve <code>(limpios, descartados)</code>.",
    starterCode: `import unicodedata

def deduplicar_categorias(lista_pares):
    pass
`,
    solution: `import unicodedata

def _norm(txt):
    t = " ".join(txt.strip().split())
    return "".join(c for c in unicodedata.normalize("NFD", t) if unicodedata.category(c) != "Mn").casefold()

def deduplicar_categorias(lista_pares):
    vistos = set()
    limpios, desc = [], 0
    for rid, cat in lista_pares:
        nc = _norm(cat)
        clave = (rid.strip(), nc)
        if clave in vistos:
            desc += 1
        else:
            vistos.add(clave)
            limpios.append((rid.strip(), nc))
    return limpios, desc`,
    hints: [
      "Usa unicodedata.normalize('NFD', ...) y filtra unicodedata.category(c) != 'Mn'.",
      "Usa un set vistos solo para detectar repetidos, agregando a una lista.",
      "Devuelve (limpios, desc)."
    ],
    tests: [
      { label: "Unifica tildes, espacios y detecta duplicado", inputs: [], appendCode: `d = [("R1", " Panadería "), ("R2", "Lácteos"), ("R1", "panaderia")]
print(deduplicar_categorias(d))`, expectedOutput: "([('R1', 'panaderia'), ('R2', 'lacteos')], 1)" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(deduplicar_categorias([]))`, expectedOutput: "([], 0)" },
      { label: "Caso oculto: todos iguales con distinto caso", inputs: [], hidden: true, appendCode: `print(deduplicar_categorias([("X", "Café"), ("X", "CAFE"), ("X", "café  ")]))`, expectedOutput: "([('X', 'cafe')], 2)" },
    ],
    astChecks: [{"requireFunctions": ["deduplicar_categorias"], "message": "Define deduplicar_categorias."}, {"requireImports": ["unicodedata"], "message": "Usa unicodedata para normalizar tildes."}, {"requireCalls": ["normalize"], "message": "Usa unicodedata.normalize."}],
  },
  "ej-mdatos-2-3": {
    id: "ej-mdatos-2-3",
    chapterId: "mdatos-leccion-2",
    title: "2.3 Imputar faltantes con mediana explícita",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>imputar_con_mediana(valores)</code> que reciba una lista de números o <code>None</code>. Calcula la mediana de los valores no nulos con <code>statistics.median</code> (si no hay ningún valor no nulo, devuelve <code>([], 0)</code>), reemplaza cada <code>None</code> con esa mediana y devuelve <code>(lista_completa, cantidad_imputada)</code>.",
    starterCode: `import statistics

def imputar_con_mediana(valores):
    pass
`,
    solution: `import statistics

def imputar_con_mediana(valores):
    validos = [v for v in valores if v is not None]
    if not validos:
        return [], 0
    med = statistics.median(validos)
    salida = []
    imp = 0
    for v in valores:
        if v is None:
            salida.append(med)
            imp += 1
        else:
            salida.append(v)
    return salida, imp`,
    hints: [
      "Filtra primero validos = [v for v in valores if v is not None].",
      "Si validos está vacío, retorna ([], 0) antes de llamar a statistics.median.",
      "Reemplaza cada None con med y cuenta cuántos reemplazaste."
    ],
    tests: [
      { label: "Imputa None con mediana real", inputs: [], appendCode: `print(imputar_con_mediana([10, None, 20, 100]))`, expectedOutput: "([10, 20, 20, 100], 1)" },
      { label: "Caso borde: todos None retorna ([], 0)", inputs: [], appendCode: `print(imputar_con_mediana([None, None]))`, expectedOutput: "([], 0)" },
      { label: "Caso oculto: sin faltantes", inputs: [], hidden: true, appendCode: `print(imputar_con_mediana([5, 5, 5]))`, expectedOutput: "([5, 5, 5], 0)" },
    ],
    astChecks: [{"requireFunctions": ["imputar_con_mediana"], "message": "Define imputar_con_mediana."}, {"requireImports": ["statistics"], "message": "Importa statistics."}, {"requireCalls": ["median"], "message": "Calcula la mediana con statistics.median()."}],
  },
  "ej-mdatos-3-1": {
    id: "ej-mdatos-3-1",
    chapterId: "mdatos-leccion-3",
    title: "3.1 Resumen seguro con media, mediana y stdev",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>resumir_serie(valores)</code> usando <code>statistics</code>. Si <code>valores</code> está vacío, retorna <code>None</code>. Si tiene 1 elemento, retorna <code>{'n': 1, 'media': round(x, 2), 'mediana': round(x, 2), 'stdev': 0.0}</code>. Con 2 o más elementos, usa <code>mean</code>, <code>median</code> y <code>stdev</code> redondeados a 2 decimales.",
    starterCode: `import statistics

def resumir_serie(valores):
    pass
`,
    solution: `import statistics

def resumir_serie(valores):
    if not valores:
        return None
    if len(valores) == 1:
        v = round(float(valores[0]), 2)
        return {"n": 1, "media": v, "mediana": v, "stdev": 0.0}
    return {
        "n": len(valores),
        "media": round(statistics.mean(valores), 2),
        "mediana": round(statistics.median(valores), 2),
        "stdev": round(statistics.stdev(valores), 2),
    }`,
    hints: [
      "Protege primero if not valores: return None.",
      "Para len(valores) == 1, stdev debe ser 0.0 sin llamar a statistics.stdev.",
      "Redondea cada métrica con round(..., 2)."
    ],
    tests: [
      { label: "Serie con valor atípico", inputs: [], appendCode: `print(resumir_serie([10, 12, 14, 16, 200]))`, expectedOutput: "{'n': 5, 'media': 50.4, 'mediana': 14, 'stdev': 83.66}" },
      { label: "Caso borde: una sola observación y lista vacía", inputs: [], appendCode: `print(resumir_serie([42]), resumir_serie([]))`, expectedOutput: "{'n': 1, 'media': 42.0, 'mediana': 42.0, 'stdev': 0.0} None" },
      { label: "Caso oculto: todos los valores iguales (stdev 0)", inputs: [], hidden: true, appendCode: `print(resumir_serie([7, 7, 7, 7]))`, expectedOutput: "{'n': 4, 'media': 7, 'mediana': 7.0, 'stdev': 0.0}" },
    ],
    astChecks: [{"requireFunctions": ["resumir_serie"], "message": "Define resumir_serie."}, {"requireImports": ["statistics"], "message": "Importa statistics."}, {"requireCalls": ["mean", "median", "stdev"], "message": "Usa statistics.mean, median y stdev."}],
  },
  "ej-mdatos-3-2": {
    id: "ej-mdatos-3-2",
    chapterId: "mdatos-leccion-3",
    title: "3.2 Detectar valores atípicos por mediana",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>detectar_atipicos(valores, factor=2)</code> usando <code>statistics.median</code>. Si <code>valores</code> está vacío devuelve <code>[]</code>. Devuelve los valores estrictamente mayores a <code>factor * mediana</code>, ordenados de menor a mayor.",
    starterCode: `import statistics

def detectar_atipicos(valores, factor=2):
    pass
`,
    solution: `import statistics

def detectar_atipicos(valores, factor=2):
    if not valores:
        return []
    med = statistics.median(valores)
    umbral = factor * med
    return sorted(v for v in valores if v > umbral)`,
    hints: [
      "Si not valores, devuelve [].",
      "Calcula med = statistics.median(valores).",
      "Devuelve sorted(v for v in valores if v > factor * med)."
    ],
    tests: [
      { label: "Detecta atípicos ordenados", inputs: [], appendCode: `print(detectar_atipicos([500, 10, 12, 11, 200, 9]))`, expectedOutput: "[200, 500]" },
      { label: "Caso borde: todos iguales y vacía", inputs: [], appendCode: `print(detectar_atipicos([10, 10, 10]), detectar_atipicos([]))`, expectedOutput: "[] []" },
      { label: "Caso oculto: umbral exacto no cuenta como atípico", inputs: [], hidden: true, appendCode: `print(detectar_atipicos([10, 10, 20], factor=2))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireFunctions": ["detectar_atipicos"], "message": "Define detectar_atipicos."}, {"requireImports": ["statistics"], "message": "Importa statistics."}, {"requireCalls": ["median", "sorted"], "message": "Usa statistics.median y sorted()."}],
  },
  "ej-mdatos-3-3": {
    id: "ej-mdatos-3-3",
    chapterId: "mdatos-leccion-3",
    title: "3.3 Moda determinista con empates",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>modas_ordenadas(elementos)</code> que devuelva la lista ordenada alfabéticamente de todas las modas (usando <code>statistics.multimode</code> o <code>Counter</code>, evitando que un empate dependa del orden de aparición), o <code>[]</code> si la entrada está vacía.",
    starterCode: `import statistics

def modas_ordenadas(elementos):
    pass
`,
    solution: `import statistics

def modas_ordenadas(elementos):
    if not elementos:
        return []
    return sorted(statistics.multimode(elementos))`,
    hints: [
      "statistics.multimode(elementos) devuelve todas las modas empatadas.",
      "Envuelve el resultado en sorted(...) para que sea determinista.",
      "Si elementos está vacío devuelve []."
    ],
    tests: [
      { label: "Empate en la moda ordenado", inputs: [], appendCode: `print(modas_ordenadas(["b", "a", "b", "a", "c"]))`, expectedOutput: "['a', 'b']" },
      { label: "Caso borde: moda única y vacía", inputs: [], appendCode: `print(modas_ordenadas(["x", "y", "x"]), modas_ordenadas([]))`, expectedOutput: "['x'] []" },
      { label: "Caso oculto: todos distintos", inputs: [], hidden: true, appendCode: `print(modas_ordenadas(["z", "m", "a"]))`, expectedOutput: "['a', 'm', 'z']" },
    ],
    astChecks: [{"requireFunctions": ["modas_ordenadas"], "message": "Define modas_ordenadas."}, {"requireImports": ["statistics"], "message": "Importa statistics."}, {"requireCalls": ["sorted"], "message": "Ordena con sorted()."}],
  },
  "ej-mdatos-4-1": {
    id: "ej-mdatos-4-1",
    chapterId: "mdatos-leccion-4",
    title: "4.1 Agrupar con itertools.groupby ordenando primero",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>sumar_por_categoria(filas)</code> donde cada fila es <code>(categoria, monto_decimal)</code>. Ordena primero por <code>operator.itemgetter(0)</code>, agrupa con <code>itertools.groupby</code> y devuelve una lista de tuplas <code>(categoria, subtotal_decimal)</code> ordenada por categoría.",
    starterCode: `from decimal import Decimal
import itertools
import operator

def sumar_por_categoria(filas):
    pass
`,
    solution: `from decimal import Decimal
import itertools
import operator

def sumar_por_categoria(filas):
    clave = operator.itemgetter(0)
    res = []
    for cat, grupo in itertools.groupby(sorted(filas, key=clave), key=clave):
        sub = sum((m for _, m in grupo), Decimal("0"))
        res.append((cat, sub))
    return res`,
    hints: [
      "Ordena con sorted(filas, key=operator.itemgetter(0)) antes de llamar a groupby.",
      "Usa sum((m for _, m in grupo), Decimal('0')).",
      "Devuelve la lista de (cat, sub)."
    ],
    tests: [
      { label: "Agrupa categorías intercaladas correctamente", inputs: [], appendCode: `from decimal import Decimal
f = [("Pan", Decimal("100")), ("Miel", Decimal("500")), ("Pan", Decimal("250"))]
print(sumar_por_categoria(f))`, expectedOutput: "[('Miel', Decimal('500')), ('Pan', Decimal('350'))]" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(sumar_por_categoria([]))`, expectedOutput: "[]" },
      { label: "Caso oculto: una sola categoría repetida", inputs: [], hidden: true, appendCode: `from decimal import Decimal
print(sumar_por_categoria([("Agua", Decimal("1.5")), ("Agua", Decimal("2.5"))]))`, expectedOutput: "[('Agua', Decimal('4.0'))]" },
    ],
    astChecks: [{"requireFunctions": ["sumar_por_categoria"], "message": "Define sumar_por_categoria."}, {"requireImports": ["itertools", "operator"], "message": "Importa itertools y operator."}, {"requireCalls": ["groupby", "sorted"], "message": "Ordena con sorted() antes de llamar a itertools.groupby()."}],
  },
  "ej-mdatos-4-2": {
    id: "ej-mdatos-4-2",
    chapterId: "mdatos-leccion-4",
    title: "4.2 Top N determinista con Counter",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>top_productos(ventas, n)</code> usando <code>collections.Counter</code> para devolver los <code>n</code> productos más vendidos ordenados por frecuencia descendente y, ante empate, alfabéticamente ascendente (<code>sorted(..., key=lambda p: (-p[1], p[0]))</code>).",
    starterCode: `from collections import Counter

def top_productos(ventas, n):
    pass
`,
    solution: `from collections import Counter

def top_productos(ventas, n):
    c = Counter(ventas)
    ordenados = sorted(c.items(), key=lambda p: (-p[1], p[0]))
    return ordenados[:n]`,
    hints: [
      "Cuenta frecuencias con Counter(ventas).",
      "Ordena c.items() con key=lambda p: (-p[1], p[0]).",
      "Devuelve los primeros n con [:n]."
    ],
    tests: [
      { label: "Ranking con desempate alfabético", inputs: [], appendCode: `print(top_productos(["te", "cafe", "te", "cafe", "miel"], 2))`, expectedOutput: "[('cafe', 2), ('te', 2)]" },
      { label: "Caso borde: n mayor que elementos o lista vacía", inputs: [], appendCode: `print(top_productos(["pan"], 5), top_productos([], 3))`, expectedOutput: "[('pan', 1)] []" },
      { label: "Caso oculto: n=0 devuelve vacío", inputs: [], hidden: true, appendCode: `print(top_productos(["a", "b"], 0))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireFunctions": ["top_productos"], "message": "Define top_productos."}, {"requireImports": ["collections"], "message": "Importa collections.Counter."}, {"requireCalls": ["Counter", "sorted"], "message": "Usa Counter y sorted()."}],
  },
  "ej-mdatos-4-3": {
    id: "ej-mdatos-4-3",
    chapterId: "mdatos-leccion-4",
    title: "4.3 Tabla cruzada mes × categoría",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>tabla_cruzada(movs)</code> donde cada elemento es <code>(mes, categoria, monto_decimal)</code>. Devuelve un diccionario ordenado por mes donde cada mes mapea a un diccionario ordenado por categoría con la suma <code>Decimal</code> (<code>{mes: {cat: Decimal(...)}}</code>).",
    starterCode: `from collections import defaultdict
from decimal import Decimal

def tabla_cruzada(movs):
    pass
`,
    solution: `from collections import defaultdict
from decimal import Decimal

def tabla_cruzada(movs):
    acc = defaultdict(lambda: defaultdict(lambda: Decimal("0")))
    for mes, cat, monto in movs:
        acc[mes][cat] += monto
    return {m: {c: acc[m][c] for c in sorted(acc[m])} for m in sorted(acc)}`,
    hints: [
      "Usa defaultdict(lambda: defaultdict(lambda: Decimal('0'))).",
      "Acumula acc[mes][cat] += monto.",
      "Reconstruye el diccionario final usando sorted(acc) y sorted(acc[m])."
    ],
    tests: [
      { label: "Tabla cruzada de dos meses y dos categorías", inputs: [], appendCode: `from decimal import Decimal
m = [("2026-11", "Luz", Decimal("10")), ("2026-10", "Agua", Decimal("5")), ("2026-11", "Luz", Decimal("15"))]
print(tabla_cruzada(m))`, expectedOutput: "{'2026-10': {'Agua': Decimal('5')}, '2026-11': {'Luz': Decimal('25')}}" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(tabla_cruzada([]))`, expectedOutput: "{}" },
      { label: "Caso oculto: suma exacta 0.1 + 0.2", inputs: [], hidden: true, appendCode: `from decimal import Decimal
print(tabla_cruzada([("2026-01", "A", Decimal("0.1")), ("2026-01", "A", Decimal("0.2"))]))`, expectedOutput: "{'2026-01': {'A': Decimal('0.3')}}" },
    ],
    astChecks: [{"requireFunctions": ["tabla_cruzada"], "message": "Define tabla_cruzada."}, {"requireImports": ["collections", "decimal"], "message": "Importa collections y decimal."}, {"requireCalls": ["sorted"], "message": "Ordena meses y categorías con sorted()."}],
  },
  "ej-mdatos-5-1": {
    id: "ej-mdatos-5-1",
    chapterId: "mdatos-leccion-5",
    title: "5.1 Gráfico de barras en texto alineado",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>dibujar_barras(pares, ancho=10)</code> donde <code>pares</code> es una lista de <code>(etiqueta, valor_int)</code>. Ordena por etiqueta con <code>sorted()</code>, alinea etiquetas a la izquierda con <code>ljust</code> al ancho máximo, dibuja <code>round((v / max_v) * ancho)</code> símbolos <code>'#'</code> (<code>0</code> si <code>max_v == 0</code>) alineados a la izquierda a <code>ancho</code> y el valor al final (<code>f'{lbl.ljust(w)} | {bar.ljust(ancho)} | {v}'</code>).",
    starterCode: `def dibujar_barras(pares, ancho=10):
    pass
`,
    solution: `def dibujar_barras(pares, ancho=10):
    if not pares:
        return ""
    max_v = max(v for _, v in pares)
    w = max(len(k) for k, _ in pares)
    lineas = []
    for k, v in sorted(pares):
        n = round((v / max_v) * ancho) if max_v > 0 else 0
        lineas.append(f"{k.ljust(w)} | {('#' * n).ljust(ancho)} | {v}")
    return "\\n".join(lineas)`,
    hints: [
      "Si not pares retorna ''.",
      "Protege la división con if max_v > 0 else 0.",
      "Usa k.ljust(w) y ('#' * n).ljust(ancho)."
    ],
    tests: [
      { label: "Barras alineadas ordenadas", inputs: [], appendCode: `print(dibujar_barras([("Sol", 10), ("Luz", 5)], 10))`, expectedOutput: "Luz | #####      | 5\nSol | ########## | 10" },
      { label: "Caso borde: todos cero y lista vacía", inputs: [], appendCode: `print(repr(dibujar_barras([("A", 0)], 4)), repr(dibujar_barras([], 4)))`, expectedOutput: "'A |      | 0' ''" },
      { label: "Caso oculto: etiquetas de distinto largo", inputs: [], hidden: true, appendCode: `print(dibujar_barras([("Agua", 4), ("Gas", 2)], 4))`, expectedOutput: "Agua | #### | 4\nGas  | ##   | 2" },
    ],
    astChecks: [{"requireFunctions": ["dibujar_barras"], "message": "Define dibujar_barras."}, {"requireCalls": ["ljust", "sorted"], "message": "Usa ljust() y sorted()."}],
  },
  "ej-mdatos-5-2": {
    id: "ej-mdatos-5-2",
    chapterId: "mdatos-leccion-5",
    title: "5.2 Generador de SVG accesible y determinista",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>generar_svg(pares, titulo)</code> que devuelva una cadena SVG válida con <code>&lt;svg ...&gt;</code>, <code>&lt;title&gt;</code> escapado con <code>html.escape</code>, <code>&lt;desc&gt;</code> y un <code>&lt;rect ... width='...' /&gt;</code> más <code>&lt;text&gt;</code> escapado por cada par ordenado por etiqueta (con ancho máximo <code>100</code> y protegido contra <code>max_v == 0</code>).",
    starterCode: `import html

def generar_svg(pares, titulo):
    pass
`,
    solution: `import html

def generar_svg(pares, titulo):
    max_v = max((v for _, v in pares), default=0)
    lineas = [
        f'<svg xmlns="http://www.w3.org/2000/svg" role="img">',
        f'  <title>{html.escape(titulo)}</title>',
        f'  <desc>{len(pares)} barras</desc>',
    ]
    for i, (k, v) in enumerate(sorted(pares)):
        w = round((v / max_v) * 100) if max_v > 0 else 0
        lineas.append(f'  <rect x="0" y="{i*20}" width="{w}" height="15" /><text>{html.escape(k)}: {v}</text>')
    lineas.append("</svg>")
    return "\\n".join(lineas)`,
    hints: [
      "Usa html.escape() tanto en titulo como en cada etiqueta k.",
      "Incluye <title> y <desc> dentro de <svg>.",
      "Protege (v / max_v) con if max_v > 0 else 0."
    ],
    tests: [
      { label: "Escapa & y < en título y etiquetas", inputs: [], appendCode: `s = generar_svg([("A & B", 10), ("C", 5)], "T <1>")
print("<title>T &lt;1&gt;</title>" in s, "A &amp; B: 10" in s, 'width="100"' in s, 'width="50"' in s)`, expectedOutput: "True True True True" },
      { label: "Caso borde: todos en cero y lista vacía", inputs: [], appendCode: `s1 = generar_svg([("X", 0)], "Cero"); s2 = generar_svg([], "Vacio")
print('width="0"' in s1, "<svg" in s2 and "</svg>" in s2)`, expectedOutput: "True True" },
      { label: "Caso oculto: determinismo entre dos llamadas", inputs: [], hidden: true, appendCode: `d = [("B", 2), ("A", 4)]
print(generar_svg(d, "Demo") == generar_svg(d, "Demo"))`, expectedOutput: "True" },
    ],
    astChecks: [{"requireFunctions": ["generar_svg"], "message": "Define generar_svg."}, {"requireImports": ["html"], "message": "Importa html."}, {"requireCalls": ["escape", "sorted"], "message": "Usa html.escape() y sorted()."}],
  },
  "ej-mdatos-mb-1": {
    id: "ej-mdatos-mb-1",
    chapterId: "mdatos-proyecto-minibanco-v10",
    title: "Mini Banco v10 — Etapa 1: Ingesta CSV con Decimal y conteo de descartes",
    difficulty: "guiado",
    level: 1,
    description: "Implementa <code>ingestar_movimientos(texto_csv)</code> que lea un CSV con columnas <code>id_tx,fecha,categoria,monto</code> usando <code>csv.DictReader</code>. Descarta duplicados por <code>id_tx</code> y filas cuyo <code>monto</code> no sea <code>Decimal</code> válido &gt; 0. Devuelve <code>(validos, desc_formato, desc_duplicados)</code> donde cada elemento válido es un dict con <code>id_tx</code>, <code>mes</code> (<code>YYYY-MM</code>), <code>categoria</code> y <code>monto</code> (<code>Decimal</code>).",
    starterCode: `import csv
from decimal import Decimal, InvalidOperation
import io

def ingestar_movimientos(texto_csv):
    pass
`,
    solution: `import csv
from decimal import Decimal, InvalidOperation
import io

def ingestar_movimientos(texto_csv):
    vistos = set()
    validos, desc_fmt, desc_dup = [], 0, 0
    for f in csv.DictReader(io.StringIO(texto_csv)):
        tid = f["id_tx"].strip()
        if tid in vistos:
            desc_dup += 1
            continue
        try:
            m = Decimal(f["monto"].strip())
            if m <= 0:
                raise InvalidOperation()
        except InvalidOperation:
            desc_fmt += 1
            continue
        vistos.add(tid)
        validos.append({"id_tx": tid, "mes": f["fecha"].strip()[:7], "categoria": f["categoria"].strip(), "monto": m})
    return validos, desc_fmt, desc_dup`,
    hints: [
      "Comprueba tid in vistos antes o después de validar monto de manera consistente.",
      "Usa Decimal(f['monto'].strip()) dentro de try/except InvalidOperation.",
      "Extrae mes con f['fecha'].strip()[:7]."
    ],
    tests: [
      { label: "Descarta duplicado y formato inválido", inputs: [], appendCode: `c = "id_tx,fecha,categoria,monto\\nT1,2026-10-01,Comida,1200.50\\nT1,2026-10-01,Comida,1200.50\\nT2,2026-10-02,Luz,\\nT3,2026-10-03,Luz,-10\\n"
v, df, dd = ingestar_movimientos(c)
print(len(v), v[0]["mes"], v[0]["monto"], df, dd)`, expectedOutput: "1 2026-10 1200.50 2 1" },
      { label: "Caso borde: CSV vacío", inputs: [], appendCode: `print(ingestar_movimientos("id_tx,fecha,categoria,monto\\n"))`, expectedOutput: "([], 0, 0)" },
      { label: "Caso oculto: suma Decimal exacta", inputs: [], hidden: true, appendCode: `c = "id_tx,fecha,categoria,monto\\nA,2026-01-01,X,0.1\\nB,2026-01-02,X,0.2\\n"
v, _, _ = ingestar_movimientos(c)
print(sum((x["monto"] for x in v)))`, expectedOutput: "0.3" },
    ],
    astChecks: [{"requireFunctions": ["ingestar_movimientos"], "message": "Define ingestar_movimientos."}, {"requireImports": ["csv", "decimal"], "message": "Importa csv y decimal."}, {"forbidCalls": ["split"], "message": "Usa csv.DictReader en lugar de split()."}],
  },
  "ej-mdatos-mb-2": {
    id: "ej-mdatos-mb-2",
    chapterId: "mdatos-proyecto-minibanco-v10",
    title: "Mini Banco v10 — Etapa 2: Totales por categoría, mes y atípicos",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>analizar_movimientos(movs)</code> sobre la lista limpia de dicts de la Etapa 1. Devuelve un dict con <code>por_categoria</code> (ordenado), <code>por_mes</code> (ordenado), <code>media</code> (<code>Decimal</code> redondeada a 2 dec o <code>Decimal('0.00')</code> si vacío), <code>mediana</code> (<code>Decimal</code>) y <code>atipicos</code> (lista ordenada de <code>id_tx</code> con <code>monto &gt; 2 * mediana</code>).",
    starterCode: `from collections import defaultdict
from decimal import Decimal
import statistics

def analizar_movimientos(movs):
    pass
`,
    solution: `from collections import defaultdict
from decimal import Decimal
import statistics

def analizar_movimientos(movs):
    if not movs:
        return {"por_categoria": {}, "por_mes": {}, "media": Decimal("0.00"), "mediana": Decimal("0.00"), "atipicos": []}
    por_cat = defaultdict(lambda: Decimal("0"))
    por_mes = defaultdict(lambda: Decimal("0"))
    for tx in movs:
        por_cat[tx["categoria"]] += tx["monto"]
        por_mes[tx["mes"]] += tx["monto"]
    montos = [tx["monto"] for tx in movs]
    med = statistics.median(montos)
    media = statistics.mean(montos).quantize(Decimal("0.01"))
    atip = sorted(tx["id_tx"] for tx in movs if tx["monto"] > 2 * med)
    return {
        "por_categoria": {k: por_cat[k] for k in sorted(por_cat)},
        "por_mes": {k: por_mes[k] for k in sorted(por_mes)},
        "media": media,
        "mediana": med,
        "atipicos": atip,
    }`,
    hints: [
      "Protege if not movs: antes de llamar a statistics.",
      "Usa defaultdict(lambda: Decimal('0')) para por_cat y por_mes.",
      "Ordena atipicos con sorted(...)."
    ],
    tests: [
      { label: "Agrupa por categoría/mes y detecta atípico", inputs: [], appendCode: `from decimal import Decimal
m = [
    {"id_tx": "T1", "mes": "2026-10", "categoria": "Comida", "monto": Decimal("1000")},
    {"id_tx": "T2", "mes": "2026-10", "categoria": "Comida", "monto": Decimal("1200")},
    {"id_tx": "T3", "mes": "2026-11", "categoria": "Viaje", "monto": Decimal("9000")},
]
r = analizar_movimientos(m)
print(r["por_categoria"], r["por_mes"], r["media"], r["mediana"], r["atipicos"])`, expectedOutput: "{'Comida': Decimal('2200'), 'Viaje': Decimal('9000')} {'2026-10': Decimal('2200'), '2026-11': Decimal('9000')} 3733.33 1200 ['T3']" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(analizar_movimientos([]))`, expectedOutput: "{'por_categoria': {}, 'por_mes': {}, 'media': Decimal('0.00'), 'mediana': Decimal('0.00'), 'atipicos': []}" },
      { label: "Caso oculto: todos iguales sin atípicos", inputs: [], hidden: true, appendCode: `from decimal import Decimal
m = [{"id_tx": "A", "mes": "2026-01", "categoria": "X", "monto": Decimal("500")}, {"id_tx": "B", "mes": "2026-01", "categoria": "X", "monto": Decimal("500")}]
r = analizar_movimientos(m)
print(r["mediana"], r["atipicos"])`, expectedOutput: "500 []" },
    ],
    astChecks: [{"requireFunctions": ["analizar_movimientos"], "message": "Define analizar_movimientos."}, {"requireImports": ["collections", "decimal", "statistics"], "message": "Importa collections, decimal y statistics."}, {"requireCalls": ["median", "sorted"], "message": "Usa statistics.median y sorted()."}],
  },
  "ej-mdatos-mb-3": {
    id: "ej-mdatos-mb-3",
    chapterId: "mdatos-proyecto-minibanco-v10",
    title: "Mini Banco v10 — Etapa 3: Reporte integral, histograma y exportación CSV",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>generar_reporte_minibanco(texto_csv, csv_salida_path)</code> que integre ingesta (descartando inválidas y duplicadas y reportando cuántas se descartaron), resumen estadístico, histograma de texto por categoría (ancho <code>10</code>) y exportación del resumen por categoría (<code>categoria,total</code>) a <code>csv_salida_path</code> con <code>csv.DictWriter</code> (<code>newline=''</code>, UTF-8), devolviendo el diccionario resumen completo.",
    starterCode: `from collections import defaultdict
import csv
from decimal import Decimal, InvalidOperation
import io
from pathlib import Path
import statistics

def generar_reporte_minibanco(texto_csv, csv_salida_path):
    pass
`,
    solution: `from collections import defaultdict
import csv
from decimal import Decimal, InvalidOperation
import io
from pathlib import Path
import statistics

def generar_reporte_minibanco(texto_csv, csv_salida_path):
    vistos = set()
    validas, desc_fmt, desc_dup = [], 0, 0
    for f in csv.DictReader(io.StringIO(texto_csv)):
        tid = f["id_tx"].strip()
        if tid in vistos:
            desc_dup += 1
            continue
        try:
            m = Decimal(f["monto"].strip())
            if m <= 0:
                raise InvalidOperation()
        except InvalidOperation:
            desc_fmt += 1
            continue
        vistos.add(tid)
        validas.append({"id_tx": tid, "mes": f["fecha"].strip()[:7], "cat": f["categoria"].strip(), "monto": m})

    por_cat = defaultdict(lambda: Decimal("0"))
    for tx in validas:
        por_cat[tx["cat"]] += tx["monto"]

    montos = [tx["monto"] for tx in validas]
    med = statistics.median(montos) if montos else Decimal("0.00")
    media = statistics.mean(montos).quantize(Decimal("0.01")) if montos else Decimal("0.00")

    max_v = max(por_cat.values(), default=Decimal("0"))
    w = max((len(k) for k in por_cat), default=1)
    barras = []
    for k in sorted(por_cat):
        n = round(float(por_cat[k] / max_v) * 10) if max_v > 0 else 0
        barras.append(f"{k.ljust(w)} | {('#' * n).ljust(10)} | {por_cat[k]:.2f}")

    out = Path(csv_salida_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open("w", encoding="utf-8", newline="") as fp:
        writer = csv.DictWriter(fp, fieldnames=["categoria", "total"], lineterminator="\\n")
        writer.writeheader()
        for k in sorted(por_cat):
            writer.writerow({"categoria": k, "total": f"{por_cat[k]:.2f}"})

    return {
        "validas": len(validas),
        "descartadas_formato": desc_fmt,
        "descartadas_duplicadas": desc_dup,
        "media": media,
        "mediana": med,
        "histograma": "\\n".join(barras),
    }`,
    hints: [
      "Reutiliza la ingesta con conteo de descartes por formato y duplicados.",
      "Protege statistics.median/mean y max_v cuando no haya filas válidas.",
      "Exporta las categorías ordenadas con csv.DictWriter(..., newline='')."
    ],
    tests: [
      { label: "Reporte integral con inválidas, duplicadas, histograma y CSV", inputs: [], appendCode: `from pathlib import Path
import tempfile
c = "id_tx,fecha,categoria,monto\\nT1,2026-10-01,Comida,1000.00\\nT1,2026-10-01,Comida,1000.00\\nT2,2026-10-02,Luz,500.00\\nT3,2026-10-03,Luz,mal\\n"
with tempfile.TemporaryDirectory() as tmp:
    out = Path(tmp) / "rep.csv"
    rep = generar_reporte_minibanco(c, out)
    print(rep["validas"], rep["descartadas_formato"], rep["descartadas_duplicadas"], rep["media"], rep["mediana"])
    print(rep["histograma"])
    print(out.read_text(encoding="utf-8").strip())`, expectedOutput: "2 1 1 750.00 750.00\nComida | ########## | 1000.00\nLuz    | #####      | 500.00\ncategoria,total\nComida,1000.00\nLuz,500.00" },
      { label: "Caso borde: todas inválidas exporta solo cabecera", inputs: [], appendCode: `from pathlib import Path
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    out = Path(tmp) / "vacio.csv"
    rep = generar_reporte_minibanco("id_tx,fecha,categoria,monto\\nT1,2026-01-01,X,\\n", out)
    print(rep["validas"], rep["descartadas_formato"], out.read_text(encoding="utf-8").strip())`, expectedOutput: "0 1 categoria,total" },
      { label: "Caso oculto: continuidad desde datos exportados en v9", inputs: [], hidden: true, appendCode: `from pathlib import Path
import tempfile
c = "id_tx,fecha,categoria,monto\\nV9-1,2026-11-01,Deposito,0.10\\nV9-2,2026-11-02,Deposito,0.20\\n"
with tempfile.TemporaryDirectory() as tmp:
    out = Path(tmp) / "v9.csv"
    rep = generar_reporte_minibanco(c, out)
    print("Deposito,0.30" in out.read_text(encoding="utf-8"), rep["validas"])`, expectedOutput: "True 2" },
    ],
    astChecks: [{"requireFunctions": ["generar_reporte_minibanco"], "message": "Define generar_reporte_minibanco."}, {"requireImports": ["csv", "decimal", "statistics"], "message": "Importa csv, decimal y statistics."}, {"requireCalls": ["DictReader", "DictWriter", "sorted"], "message": "Usa DictReader, DictWriter y sorted()."}],
  },

  "ej-mportafolio-1": {
    id: "ej-mportafolio-1",
    chapterId: "mportafolio-guia",
    title: "Portafolio Etapa 1: Ingesta CSV de feria con conteo de descartes",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>cargar_catalogo_feria(texto_csv)</code> usando <code>csv.DictReader</code> e <code>io.StringIO</code>. Columnas: <code>id,nombre,categoria,precio,stock</code>. Descarta duplicados por <code>id</code> y filas donde <code>precio</code> no sea <code>Decimal &gt; 0</code> o <code>stock</code> no sea entero &gt;= 0. Retorna <code>(catalogo_dict, descartados_formato, descartados_duplicados)</code>.",
    starterCode: `import csv
from decimal import Decimal, InvalidOperation
import io

def cargar_catalogo_feria(texto_csv):
    pass
`,
    solution: `import csv
from decimal import Decimal, InvalidOperation
import io

def cargar_catalogo_feria(texto_csv):
    cat = {}
    desc_fmt, desc_dup = 0, 0
    for f in csv.DictReader(io.StringIO(texto_csv)):
        pid = f["id"].strip()
        if pid in cat:
            desc_dup += 1
            continue
        try:
            precio = Decimal(f["precio"].strip())
            stock = int(f["stock"].strip())
            if precio <= 0 or stock < 0:
                raise ValueError()
        except (InvalidOperation, ValueError):
            desc_fmt += 1
            continue
        cat[pid] = {"id": pid, "nombre": f["nombre"].strip(), "categoria": f["categoria"].strip(), "precio": precio, "stock": stock}
    return cat, desc_fmt, desc_dup`,
    hints: [
      "Usa csv.DictReader(io.StringIO(texto_csv)) para respetar comillas y comas internas.",
      "Valida precio con Decimal (> 0) y stock con int (>= 0) capturando (InvalidOperation, ValueError).",
      "Detecta duplicados si pid ya está en cat."
    ],
    tests: [
      { label: "Catálogo con coma interna, duplicado y fila inválida", inputs: [], appendCode: `c = 'id,nombre,categoria,precio,stock\\nP1,"Miel, 500g",Dulces,4800.50,5\\nP1,Miel,Dulces,4800.50,5\\nP2,Pan,Panaderia,mal,3\\n'
cat, df, dd = cargar_catalogo_feria(c)
print(len(cat), cat["P1"]["precio"], df, dd)`, expectedOutput: "1 4800.50 1 1" },
      { label: "Caso borde: CSV vacío", inputs: [], appendCode: `print(cargar_catalogo_feria("id,nombre,categoria,precio,stock\\n"))`, expectedOutput: "({}, 0, 0)" },
      { label: "Caso oculto: stock negativo descartado como formato", inputs: [], hidden: true, appendCode: `c = "id,nombre,categoria,precio,stock\\nP1,Te,Bebidas,100,-2\\n"
print(cargar_catalogo_feria(c))`, expectedOutput: "({}, 1, 0)" },
    ],
    astChecks: [{"requireFunctions": ["cargar_catalogo_feria"], "message": "Define cargar_catalogo_feria."}, {"requireImports": ["csv", "decimal"], "message": "Importa csv y decimal."}, {"forbidCalls": ["split"], "message": "Usa csv.DictReader en vez de split()."}],
  },
  "ej-mportafolio-2": {
    id: "ej-mportafolio-2",
    chapterId: "mportafolio-guia",
    title: "Portafolio Etapa 2: Reporte estadístico con Decimal e histograma",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>resumen_ventas_feria(ventas)</code> donde cada venta es un dict <code>{'categoria': str, 'total': Decimal}</code>. Devuelve un dict con <code>por_categoria</code> (ordenado), <code>media</code> (<code>Decimal</code> a 2 dec o <code>0.00</code> si vacío), <code>mediana</code> (<code>Decimal</code>) y <code>histograma</code> (barras de texto ancho 10 ordenadas por categoría).",
    starterCode: `from collections import defaultdict
from decimal import Decimal
import statistics

def resumen_ventas_feria(ventas):
    pass
`,
    solution: `from collections import defaultdict
from decimal import Decimal
import statistics

def resumen_ventas_feria(ventas):
    if not ventas:
        return {"por_categoria": {}, "media": Decimal("0.00"), "mediana": Decimal("0.00"), "histograma": ""}
    por_cat = defaultdict(lambda: Decimal("0"))
    for v in ventas:
        por_cat[v["categoria"]] += v["total"]
    montos = [v["total"] for v in ventas]
    med = statistics.median(montos)
    media = statistics.mean(montos).quantize(Decimal("0.01"))
    max_v = max(por_cat.values())
    w = max(len(k) for k in por_cat)
    barras = []
    for k in sorted(por_cat):
        n = round(float(por_cat[k] / max_v) * 10) if max_v > 0 else 0
        barras.append(f"{k.ljust(w)} | {('#' * n).ljust(10)} | {por_cat[k]:.2f}")
    return {"por_categoria": {k: por_cat[k] for k in sorted(por_cat)}, "media": media, "mediana": med, "histograma": "\\n".join(barras)}`,
    hints: [
      "Protege if not ventas: antes de llamar a statistics.",
      "Acumula con defaultdict(lambda: Decimal('0')).",
      "Ordena categorías con sorted(por_cat) y alinea etiquetas con ljust."
    ],
    tests: [
      { label: "Resumen con dos categorías y barras", inputs: [], appendCode: `from decimal import Decimal
v = [{"categoria": "Pan", "total": Decimal("1000.00")}, {"categoria": "Miel", "total": Decimal("500.00")}, {"categoria": "Pan", "total": Decimal("500.00")}]
r = resumen_ventas_feria(v)
print(r["por_categoria"], r["media"], r["mediana"])
print(r["histograma"])`, expectedOutput: "{'Miel': Decimal('500.00'), 'Pan': Decimal('1500.00')} 666.67 500.00\nMiel | ###        | 500.00\nPan  | ########## | 1500.00" },
      { label: "Caso borde: ventas vacías", inputs: [], appendCode: `print(resumen_ventas_feria([]))`, expectedOutput: "{'por_categoria': {}, 'media': Decimal('0.00'), 'mediana': Decimal('0.00'), 'histograma': ''}" },
      { label: "Caso oculto: exactitud 0.1 + 0.2", inputs: [], hidden: true, appendCode: `from decimal import Decimal
r = resumen_ventas_feria([{"categoria": "A", "total": Decimal("0.1")}, {"categoria": "A", "total": Decimal("0.2")}])
print(r["por_categoria"]["A"])`, expectedOutput: "0.3" },
    ],
    astChecks: [{"requireFunctions": ["resumen_ventas_feria"], "message": "Define resumen_ventas_feria."}, {"requireImports": ["collections", "decimal", "statistics"], "message": "Importa collections, decimal y statistics."}, {"requireCalls": ["median", "sorted"], "message": "Usa statistics.median y sorted()."}],
  },
  "ej-mportafolio-3": {
    id: "ej-mportafolio-3",
    chapterId: "mportafolio-guia",
    title: "Portafolio Etapa 3 (Arnés Oficial): API completa del Gestor de Feria",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>manejar_feria(solicitud, estado)</code> sobre <code>estado = {'productos': {id: {'id','nombre','categoria','precio':Decimal,'stock':int}}, 'ventas': []}</code>. Soporta: <code>GET /productos/{id}</code> (<code>200</code>/<code>404</code>), <code>POST /ventas</code> con cuerpo JSON <code>{'id': str, 'cantidad': int &gt; 0}</code> (<code>400</code> JSON roto, <code>422</code> esquema/cantidad bool/negativa, <code>404</code> producto inexistente, <code>409</code> stock insuficiente sin mutar, <code>201</code> descontando stock y registrando venta <code>{'categoria', 'total'}</code>) y <code>GET /reporte</code> (<code>200</code> con totales por categoría como str, media y mediana). Serializa respuestas con <code>sort_keys=True</code>.",
    starterCode: `from collections import defaultdict
from decimal import Decimal
import json
import statistics

def manejar_feria(solicitud, estado):
    pass
`,
    solution: `from collections import defaultdict
from decimal import Decimal
import json
import statistics

def _r(est, datos):
    return {"estado": est, "cabeceras": {"Content-Type": "application/json; charset=utf-8"}, "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True)}

def manejar_feria(solicitud, estado):
    m = solicitud.get("metodo", "GET").upper()
    p = [s for s in solicitud.get("ruta", "").strip("/").split("/") if s]
    prods = estado["productos"]
    ventas = estado["ventas"]

    if m == "GET" and len(p) == 2 and p[0] == "productos":
        pid = p[1]
        if pid not in prods:
            return _r(404, {"error": "Producto no encontrado"})
        item = dict(prods[pid])
        item["precio"] = f"{item['precio']:.2f}"
        return _r(200, item)

    if m == "POST" and p == ["ventas"]:
        try:
            d = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return _r(400, {"error": "JSON invalido"})
        if not isinstance(d, dict):
            return _r(422, {"error": "Objeto requerido"})
        pid, cant = d.get("id"), d.get("cantidad")
        if not isinstance(pid, str) or not pid or not isinstance(cant, int) or isinstance(cant, bool) or cant <= 0:
            return _r(422, {"error": "Datos de venta invalidos"})
        if pid not in prods:
            return _r(404, {"error": "Producto no encontrado"})
        if prods[pid]["stock"] < cant:
            return _r(409, {"error": "Stock insuficiente"})
        prods[pid]["stock"] -= cant
        total = prods[pid]["precio"] * cant
        ventas.append({"id": pid, "categoria": prods[pid]["categoria"], "cantidad": cant, "total": total})
        return _r(201, {"id": pid, "stock_restante": prods[pid]["stock"], "total": f"{total:.2f}"})

    if m == "GET" and p == ["reporte"]:
        if not ventas:
            return _r(200, {"media": "0.00", "mediana": "0.00", "por_categoria": {}})
        por_cat = defaultdict(lambda: Decimal("0"))
        for v in ventas:
            por_cat[v["categoria"]] += v["total"]
        montos = [v["total"] for v in ventas]
        return _r(200, {
            "media": f"{statistics.mean(montos):.2f}",
            "mediana": f"{statistics.median(montos):.2f}",
            "por_categoria": {k: f"{por_cat[k]:.2f}" for k in sorted(por_cat)},
        })

    return _r(404, {"error": "Ruta no encontrada"})`,
    hints: [
      "Valida primero JSON (400), luego tipos y cantidad int > 0 no bool (422), existencia (404) y stock (409).",
      "En POST /ventas exitoso descuenta prods[pid]['stock'] y agrega {'categoria', 'total'} a ventas.",
      "En GET /reporte formatea Decimal como string ':.2f' para serializar con json.dumps."
    ],
    tests: [
      { label: "Aceptación 1: GET producto existente (200) y ausente (404)", inputs: [], appendCode: `from decimal import Decimal
est = {"productos": {"P1": {"id": "P1", "nombre": "Miel", "categoria": "Dulces", "precio": Decimal("4500.00"), "stock": 5}}, "ventas": []}
print(manejar_feria({"metodo": "GET", "ruta": "/productos/P1"}, est)["estado"], manejar_feria({"metodo": "GET", "ruta": "/productos/X"}, est)["estado"])`, expectedOutput: "200 404" },
      { label: "Aceptación 2: POST /ventas válido (201) y GET /reporte (200)", inputs: [], appendCode: `from decimal import Decimal
import json
est = {"productos": {"P1": {"id": "P1", "nombre": "Miel", "categoria": "Dulces", "precio": Decimal("1000.00"), "stock": 5}}, "ventas": []}
r1 = manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id": "P1", "cantidad": 2}'}, est)
r2 = manejar_feria({"metodo": "GET", "ruta": "/reporte"}, est)
print(r1["estado"], est["productos"]["P1"]["stock"], json.loads(r2["cuerpo"]))`, expectedOutput: "201 3 {'media': '2000.00', 'mediana': '2000.00', 'por_categoria': {'Dulces': '2000.00'}}" },
      { label: "Aceptación 3 (borde): stock insuficiente (409) no modifica stock ni ventas", inputs: [], appendCode: `from decimal import Decimal
est = {"productos": {"P1": {"id": "P1", "nombre": "Miel", "categoria": "Dulces", "precio": Decimal("1000.00"), "stock": 2}}, "ventas": []}
r = manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id": "P1", "cantidad": 5}'}, est)
print(r["estado"], est["productos"]["P1"]["stock"], len(est["ventas"]))`, expectedOutput: "409 2 0" },
      { label: "Aceptación 4: JSON roto (400) y cantidad bool/negativa (422)", inputs: [], appendCode: `from decimal import Decimal
est = {"productos": {"P1": {"id": "P1", "nombre": "Miel", "categoria": "Dulces", "precio": Decimal("1000.00"), "stock": 2}}, "ventas": []}
print(manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": "{"}, est)["estado"], manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id":"P1","cantidad":true}'}, est)["estado"])`, expectedOutput: "400 422" },
      { label: "Aceptación 5 (oculta): reporte vacío y producto inexistente en venta (404)", inputs: [], hidden: true, appendCode: `from decimal import Decimal
est = {"productos": {}, "ventas": []}
print(manejar_feria({"metodo": "GET", "ruta": "/reporte"}, est)["estado"], manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id":"NO","cantidad":1}'}, est)["estado"])`, expectedOutput: "200 404" },
      { label: "Aceptación 6 (oculta): determinismo en dos corridas y exactitud Decimal", inputs: [], hidden: true, appendCode: `from decimal import Decimal
def correr():
    e = {"productos": {"A": {"id": "A", "nombre": "Te", "categoria": "Beb", "precio": Decimal("0.10"), "stock": 5}}, "ventas": []}
    manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id":"A","cantidad":1}'}, e)
    manejar_feria({"metodo": "POST", "ruta": "/ventas", "cuerpo": '{"id":"A","cantidad":2}'}, e)
    return manejar_feria({"metodo": "GET", "ruta": "/reporte"}, e)["cuerpo"]
print(correr() == correr(), correr())`, expectedOutput: 'True {"media": "0.15", "mediana": "0.15", "por_categoria": {"Beb": "0.30"}}' },
    ],
    astChecks: [{"requireFunctions": ["manejar_feria"], "message": "Define manejar_feria."}, {"requireImports": ["decimal", "json", "statistics"], "message": "Importa decimal, json y statistics."}, {"forbidCalls": ["eval", "exec"], "message": "No uses eval ni exec."}],
  },

  "ej-mexam-fundamentos-1": {
    id: "ej-mexam-fundamentos-1",
    chapterId: "mexam-fundamentos",
    title: "Examen Fundamentos 1: Liquidación de pasajes",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>liquidar_pasajes(tramos, tarifa_base)</code> donde <code>tramos</code> es una lista de enteros (km por viaje). Cada viaje cuesta <code>tarifa_base + km * 10</code>, pero si <code>km &gt; 20</code> se aplica un 10 % de descuento entero (<code>* 9 // 10</code>) sobre ese viaje. Devuelve el total acumulado.",
    starterCode: `def liquidar_pasajes(tramos, tarifa_base):
    pass
`,
    solution: `def liquidar_pasajes(tramos, tarifa_base):
    total = 0
    for km in tramos:
        costo = tarifa_base + km * 10
        if km > 20:
            costo = (costo * 9) // 10
        total += costo
    return total`,
    hints: [
      "Recorre tramos con un bucle for.",
      "Calcula costo = tarifa_base + km * 10.",
      "Si km > 20 aplica (costo * 9) // 10."
    ],
    tests: [
      { label: "Mezcla viajes cortos y largos", inputs: [], appendCode: `print(liquidar_pasajes([10, 30], 500))`, expectedOutput: "1320" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(liquidar_pasajes([], 500))`, expectedOutput: "0" },
      { label: "Caso oculto: exactamente 20 km sin descuento", inputs: [], hidden: true, appendCode: `print(liquidar_pasajes([20, 21], 100))`, expectedOutput: "579" },
    ],
    astChecks: [{"requireFunctions": ["liquidar_pasajes"], "message": "Define liquidar_pasajes."}, {"requireLoops": ["for"], "message": "Usa un bucle for."}],
  },
  "ej-mexam-fundamentos-2": {
    id: "ej-mexam-fundamentos-2",
    chapterId: "mexam-fundamentos",
    title: "Examen Fundamentos 2: Inventario agrupado por rubro",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>agrupar_stock(lotes)</code> que reciba una lista de tuplas <code>(rubro, unidades)</code> (ignorando unidades &lt;= 0) y devuelva un diccionario <code>{rubro: total_unidades}</code>.",
    starterCode: `def agrupar_stock(lotes):
    pass
`,
    solution: `def agrupar_stock(lotes):
    res = {}
    for rubro, u in lotes:
        if u > 0:
            res[rubro] = res.get(rubro, 0) + u
    return res`,
    hints: [
      "Inicializa un diccionario vacío res = {}.",
      "Filtra con if u > 0:.",
      "Acumula con res.get(rubro, 0) + u."
    ],
    tests: [
      { label: "Suma rubros repetidos e ignora negativos", inputs: [], appendCode: `print(sorted(agrupar_stock([("Pan", 5), ("Te", -2), ("Pan", 3)]).items()))`, expectedOutput: "[('Pan', 8)]" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `print(agrupar_stock([]))`, expectedOutput: "{}" },
      { label: "Caso oculto: múltiples rubros", inputs: [], hidden: true, appendCode: `print(sorted(agrupar_stock([("A", 1), ("B", 2), ("A", 4)]).items()))`, expectedOutput: "[('A', 5), ('B', 2)]" },
    ],
    astChecks: [{"requireFunctions": ["agrupar_stock"], "message": "Define agrupar_stock."}, {"requireLoops": ["for"], "message": "Recorre lotes con for."}],
  },
  "ej-mexam-programador-1": {
    id: "ej-mexam-programador-1",
    chapterId: "mexam-programador",
    title: "Examen Programador 1: CajaRegistradora con serialización JSON",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa la clase <code>CajaRegistradora</code> con <code>__init__(self, nombre)</code>, <code>cobrar(self, monto)</code> (lanza <code>ValueError</code> si <code>monto &lt;= 0</code>) y <code>exportar_json(self)</code> que devuelva una cadena JSON con <code>nombre</code> y <code>total</code> usando <code>json.dumps(..., sort_keys=True)</code>.",
    starterCode: `import json

class CajaRegistradora:
    pass
`,
    solution: `import json

class CajaRegistradora:
    def __init__(self, nombre):
        self.nombre = nombre
        self.total = 0

    def cobrar(self, monto):
        if monto <= 0:
            raise ValueError("Monto debe ser positivo")
        self.total += monto

    def exportar_json(self):
        return json.dumps({"nombre": self.nombre, "total": self.total}, sort_keys=True)`,
    hints: [
      "Inicializa self.total = 0 en __init__.",
      "Lanza ValueError si monto <= 0 en cobrar.",
      "Usa json.dumps(..., sort_keys=True) en exportar_json."
    ],
    tests: [
      { label: "Cobros válidos y exportación JSON", inputs: [], appendCode: `c = CajaRegistradora("Sur"); c.cobrar(1500); c.cobrar(500); print(c.exportar_json())`, expectedOutput: '{"nombre": "Sur", "total": 2000}' },
      { label: "Caso borde: monto <= 0 lanza ValueError", inputs: [], appendCode: `c = CajaRegistradora("Sur")
try:
    c.cobrar(0)
except ValueError:
    print("ERR_OK")`, expectedOutput: "ERR_OK" },
      { label: "Caso oculto: sin cobros total es 0", inputs: [], hidden: true, appendCode: `print(CajaRegistradora("Norte").exportar_json())`, expectedOutput: '{"nombre": "Norte", "total": 0}' },
    ],
    astChecks: [{"requireClasses": ["CajaRegistradora"], "message": "Define la clase CajaRegistradora."}, {"requireImports": ["json"], "message": "Importa json."}, {"requireRaise": true, "message": "Lanza ValueError ante montos inválidos."}],
  },
  "ej-mexam-programador-2": {
    id: "ej-mexam-programador-2",
    chapterId: "mexam-programador",
    title: "Examen Programador 2: Generador filtrado y comprensión",
    difficulty: "reto",
    level: 3,
    description: "Implementa el generador <code>pares_positivos(nums)</code> usando <code>yield</code> que emita únicamente los enteros pares estrictamente mayores que cero, y <code>cuadrados_unicos(nums)</code> que devuelva una lista ordenada con los cuadrados únicos de esos pares.",
    starterCode: `def pares_positivos(nums):
    pass

def cuadrados_unicos(nums):
    pass
`,
    solution: `def pares_positivos(nums):
    for n in nums:
        if n > 0 and n % 2 == 0:
            yield n

def cuadrados_unicos(nums):
    return sorted({x * x for x in pares_positivos(nums)})`,
    hints: [
      "Usa yield n dentro de pares_positivos.",
      "Comprueba n > 0 and n % 2 == 0.",
      "Usa comprensión de conjunto {x * x for x in pares_positivos(nums)} y sorted()."
    ],
    tests: [
      { label: "Generador y cuadrados únicos ordenados", inputs: [], appendCode: `g = pares_positivos([-2, 0, 4, 3, 2, 4])
print(list(g), cuadrados_unicos([-2, 0, 4, 3, 2, 4]))`, expectedOutput: "[4, 2, 4] [4, 16]" },
      { label: "Caso borde: sin pares positivos", inputs: [], appendCode: `print(cuadrados_unicos([-4, 0, 1, 3]))`, expectedOutput: "[]" },
      { label: "Caso oculto: verifica que pares_positivos sea generador", inputs: [], hidden: true, appendCode: `import inspect
print(inspect.isgeneratorfunction(pares_positivos))`, expectedOutput: "True" },
    ],
    astChecks: [{"requireFunctions": ["pares_positivos", "cuadrados_unicos"], "message": "Define ambas funciones."}, {"requireYield": true, "message": "Usa yield en pares_positivos."}],
  },
  "ej-mexam-profesional-1": {
    id: "ej-mexam-profesional-1",
    chapterId: "mexam-profesional",
    title: "Examen Profesional 1: Dataclass ordenada y validación",
    difficulty: "aplicado",
    level: 2,
    description: "Define un <code>@dataclass(order=True, frozen=True)</code> llamado <code>Tarea</code> con campos <code>prioridad: int</code> y <code>nombre: str</code>, y una función <code>ordenar_tareas(lista)</code> que las devuelva ordenadas de menor a mayor prioridad.",
    starterCode: `from dataclasses import dataclass

def ordenar_tareas(lista):
    pass
`,
    solution: `from dataclasses import dataclass

@dataclass(order=True, frozen=True)
class Tarea:
    prioridad: int
    nombre: str

def ordenar_tareas(lista):
    return sorted(lista)`,
    hints: [
      "Decora class Tarea con @dataclass(order=True, frozen=True).",
      "Declara prioridad: int antes que nombre: str para ordenar por prioridad.",
      "Retorna sorted(lista)."
    ],
    tests: [
      { label: "Ordena por prioridad e inmutabilidad", inputs: [], appendCode: `t1, t2 = Tarea(2, "B"), Tarea(1, "A")
print([t.nombre for t in ordenar_tareas([t1, t2])])`, expectedOutput: "['A', 'B']" },
      { label: "Caso borde: frozen impide mutación", inputs: [], appendCode: `t = Tarea(1, "X")
try:
    t.prioridad = 5
except Exception as e:
    print(type(e).__name__)`, expectedOutput: "FrozenInstanceError" },
      { label: "Caso oculto: lista vacía", inputs: [], hidden: true, appendCode: `print(ordenar_tareas([]))`, expectedOutput: "[]" },
    ],
    astChecks: [{"requireClasses": ["Tarea"], "message": "Define la clase Tarea."}, {"requireImports": ["dataclasses"], "message": "Importa dataclass."}, {"requireCalls": ["sorted"], "message": "Ordena con sorted()."}],
  },
  "ej-mexam-profesional-2": {
    id: "ej-mexam-profesional-2",
    chapterId: "mexam-profesional",
    title: "Examen Profesional 2: Parseo de pyproject.toml con tomllib",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>leer_version_proyecto(toml_txt)</code> usando <code>tomllib.loads</code> que devuelva una tupla <code>(nombre, version)</code> desde la sección <code>[project]</code>, o <code>None</code> si falta la sección o alguna clave.",
    starterCode: `import tomllib

def leer_version_proyecto(toml_txt):
    pass
`,
    solution: `import tomllib

def leer_version_proyecto(toml_txt):
    try:
        d = tomllib.loads(toml_txt)
        proj = d["project"]
        return (proj["name"], proj["version"])
    except (tomllib.TOMLDecodeError, KeyError):
        return None`,
    hints: [
      "Usa tomllib.loads(toml_txt).",
      "Extrae d['project']['name'] y d['project']['version'].",
      "Captura (tomllib.TOMLDecodeError, KeyError) para retornar None."
    ],
    tests: [
      { label: "TOML válido con [project]", inputs: [], appendCode: `print(leer_version_proyecto('[project]\\nname = "app"\\nversion = "1.2.0"\\n'))`, expectedOutput: "('app', '1.2.0')" },
      { label: "Caso borde: falta version o TOML roto", inputs: [], appendCode: `print(leer_version_proyecto('[project]\\nname = "app"\\n'), leer_version_proyecto("= roto"))`, expectedOutput: "None None" },
      { label: "Caso oculto: TOML vacío", inputs: [], hidden: true, appendCode: `print(leer_version_proyecto(""))`, expectedOutput: "None" },
    ],
    astChecks: [{"requireFunctions": ["leer_version_proyecto"], "message": "Define leer_version_proyecto."}, {"requireImports": ["tomllib"], "message": "Importa tomllib."}, {"requireTryExcept": true, "message": "Maneja errores con try/except."}],
  },
  "ej-mexam-algoritmico-1": {
    id: "ej-mexam-algoritmico-1",
    chapterId: "mexam-algoritmico",
    title: "Examen Algorítmico 1: Búsqueda binaria manual",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>buscar_binaria(ordenados, objetivo)</code> sin usar <code>bisect</code> ni búsqueda lineal, devolviendo el índice donde aparece <code>objetivo</code> o <code>-1</code> si no está.",
    starterCode: `def buscar_binaria(ordenados, objetivo):
    pass
`,
    solution: `def buscar_binaria(ordenados, objetivo):
    izq, der = 0, len(ordenados) - 1
    while izq <= der:
        mid = (izq + der) // 2
        if ordenados[mid] == objetivo:
            return mid
        if ordenados[mid] < objetivo:
            izq = mid + 1
        else:
            der = mid - 1
    return -1`,
    hints: [
      "Mantén dos índices izq = 0 y der = len(ordenados) - 1.",
      "Calcula mid = (izq + der) // 2 en cada paso.",
      "Ajusta izq = mid + 1 o der = mid - 1 hasta izq <= der."
    ],
    tests: [
      { label: "Encuentra extremos y centro", inputs: [], appendCode: `a = [2, 5, 8, 12, 16]
print(buscar_binaria(a, 2), buscar_binaria(a, 16), buscar_binaria(a, 8))`, expectedOutput: "0 4 2" },
      { label: "Caso borde: ausente y lista vacía", inputs: [], appendCode: `print(buscar_binaria([1, 3, 5], 4), buscar_binaria([], 1))`, expectedOutput: "-1 -1" },
      { label: "Caso oculto: lista grande O(log n)", inputs: [], hidden: true, appendCode: `a = list(range(0, 20000, 2))
print(buscar_binaria(a, 14000), buscar_binaria(a, 14001))`, expectedOutput: "7000 -1" },
    ],
    astChecks: [{"requireLoops": ["while"], "message": "Usa un bucle while para la búsqueda binaria."}, {"forbidCalls": ["index"], "message": "No uses .index() (búsqueda lineal); implementa búsqueda binaria."}],
  },
  "ej-mexam-algoritmico-2": {
    id: "ej-mexam-algoritmico-2",
    chapterId: "mexam-algoritmico",
    title: "Examen Algorítmico 2: Distancia mínima BFS en grafo",
    difficulty: "reto",
    level: 3,
    description: "Implementa <code>distancia_bfs(grafo, inicio, fin)</code> usando <code>collections.deque</code> para devolver el número mínimo de aristas entre <code>inicio</code> y <code>fin</code>, o <code>-1</code> si no son alcanzables.",
    starterCode: `from collections import deque

def distancia_bfs(grafo, inicio, fin):
    pass
`,
    solution: `from collections import deque

def distancia_bfs(grafo, inicio, fin):
    if inicio == fin:
        return 0
    visitados = {inicio}
    cola = deque([(inicio, 0)])
    while cola:
        nodo, dist = cola.popleft()
        for vec in grafo.get(nodo, []):
            if vec == fin:
                return dist + 1
            if vec not in visitados:
                visitados.add(vec)
                cola.append((vec, dist + 1))
    return -1`,
    hints: [
      "Usa deque([(inicio, 0)]) y popleft() para O(1).",
      "Registra nodos en un conjunto visitados para evitar ciclos.",
      "Si inicio == fin devuelve 0."
    ],
    tests: [
      { label: "Camino mínimo en grafo con ciclo", inputs: [], appendCode: `g = {"A": ["B", "C"], "B": ["A", "D"], "C": ["D"], "D": ["E"], "E": []}
print(distancia_bfs(g, "A", "E"))`, expectedOutput: "3" },
      { label: "Caso borde: inicio == fin y nodo inalcanzable", inputs: [], appendCode: `g = {"A": ["B"], "B": [], "Z": []}
print(distancia_bfs(g, "A", "A"), distancia_bfs(g, "A", "Z"))`, expectedOutput: "0 -1" },
      { label: "Caso oculto: grafo vacío", inputs: [], hidden: true, appendCode: `print(distancia_bfs({}, "A", "B"))`, expectedOutput: "-1" },
    ],
    astChecks: [{"requireFunctions": ["distancia_bfs"], "message": "Define distancia_bfs."}, {"requireImports": ["collections"], "message": "Importa deque desde collections."}, {"requireCalls": ["deque", "popleft"], "message": "Usa deque y popleft()."}],
  },
  "ej-mexam-experto-1": {
    id: "ej-mexam-experto-1",
    chapterId: "mexam-experto",
    title: "Examen Experto 1: Extractor Unicode con regex nombrada",
    difficulty: "aplicado",
    level: 2,
    description: "Implementa <code>extraer_folios(linea)</code> normalizando a <code>NFC</code> y usando <code>re.finditer</code> con grupos con nombre <code>(?P&lt;codigo&gt;[A-Z]{2}-\\d{3})</code> para devolver la lista de códigos encontrados.",
    starterCode: `import re
import unicodedata

def extraer_folios(linea):
    pass
`,
    solution: `import re
import unicodedata

PAT = re.compile(r"(?P<codigo>[A-Z]{2}-\\d{3})")

def extraer_folios(linea):
    limpia = unicodedata.normalize("NFC", linea)
    return [m.groupdict()["codigo"] for m in PAT.finditer(limpia)]`,
    hints: [
      "Normaliza con unicodedata.normalize('NFC', linea).",
      "Compila r'(?P<codigo>[A-Z]{2}-\\d{3})'.",
      "Usa PAT.finditer(limpia) y extrae m.groupdict()['codigo']."
    ],
    tests: [
      { label: "Extrae múltiples códigos ignorando ruido", inputs: [], appendCode: `print(extraer_folios("Folios AB-102 y XY-999, invalido A-1"))`, expectedOutput: "['AB-102', 'XY-999']" },
      { label: "Caso borde: sin coincidencias", inputs: [], appendCode: `print(extraer_folios("sin codigos"))`, expectedOutput: "[]" },
      { label: "Caso oculto: Unicode descompuesto previo", inputs: [], hidden: true, appendCode: `print(extraer_folios("Cafe\\u0301 ZX-007"))`, expectedOutput: "['ZX-007']" },
    ],
    astChecks: [{"requireFunctions": ["extraer_folios"], "message": "Define extraer_folios."}, {"requireImports": ["re", "unicodedata"], "message": "Importa re y unicodedata."}, {"requireCalls": ["normalize"], "message": "Normaliza Unicode con unicodedata.normalize."}],
  },
  "ej-mexam-experto-2": {
    id: "ej-mexam-experto-2",
    chapterId: "mexam-experto",
    title: "Examen Experto 2: Lote asyncio seguro con Lock",
    difficulty: "reto",
    level: 3,
    description: "Implementa la corrutina <code>sumar_seguro(deltas)</code> que ejecute tareas concurrentes con <code>asyncio.gather</code> protegiendo la actualización del acumulador compartido con <code>asyncio.Lock()</code> (sin <code>time.sleep</code>) y devuelva el total entero.",
    starterCode: `import asyncio

async def sumar_seguro(deltas):
    pass
`,
    solution: `import asyncio

async def sumar_seguro(deltas):
    total = 0
    lock = asyncio.Lock()

    async def aplicar(d):
        nonlocal total
        async with lock:
            prev = total
            await asyncio.sleep(0)
            total = prev + d

    await asyncio.gather(*(aplicar(x) for x in deltas))
    return total`,
    hints: [
      "Crea lock = asyncio.Lock() y usa async with lock:.",
      "Usa await asyncio.sleep(0) dentro si quieres ceder turno sin time.sleep.",
      "Lanza todas las tareas con await asyncio.gather(...)."
    ],
    tests: [
      { label: "Suma concurrente sin pérdida de actualizaciones", inputs: [], appendCode: `import asyncio
print(asyncio.run(sumar_seguro([10, 20, -5, 15])))`, expectedOutput: "40" },
      { label: "Caso borde: lista vacía", inputs: [], appendCode: `import asyncio
print(asyncio.run(sumar_seguro([])))`, expectedOutput: "0" },
      { label: "Caso oculto: 50 deltas iguales", inputs: [], hidden: true, appendCode: `import asyncio
print(asyncio.run(sumar_seguro([2] * 50)))`, expectedOutput: "100" },
    ],
    astChecks: [{"requireFunctions": ["sumar_seguro"], "message": "Define sumar_seguro."}, {"requireImports": ["asyncio"], "message": "Importa asyncio."}, {"requireCalls": ["Lock", "gather"], "message": "Usa asyncio.Lock y asyncio.gather."}],
  },

};
