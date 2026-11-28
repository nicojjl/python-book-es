/**
 * Definición de ejercicios autocorregibles (casos de prueba + reglas AST anti-trampa).
 */
window.BOOK_EXERCISES = {
  "ej-2-1": {
    id: "ej-2-1",
    title: "Ejercicio 2-1: Mensaje simple",
    description:
      "Asigna un mensaje a una variable llamada <code>message</code> y luego muéstralo en pantalla con <code>print()</code>.",
    filename: "ejercicio_2_1.py",
    starterCode: `# Asigna un texto a la variable message e imprímelo
`,
    solution: `message = "¡Hola, mundo de Python!"
print(message)`,
    tests: [
      {
        label: "Imprime al menos 1 línea no vacía",
        inputs: [],
        regex: "^.+$"
      }
    ],
    astChecks: [
      {
        requireVars: ["message"],
        message: "Debes definir la variable `message`."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar el mensaje."
      }
    ]
  },

  "ej-2-2": {
    id: "ej-2-2",
    title: "Ejercicio 2-2: Mensajes simples (Variables)",
    description:
      "Asigna un texto a la variable <code>message</code> e imprímelo. Luego reasigna <code>message</code> con un texto diferente y vuelve a imprimirlo.",
    filename: "ejercicio_2_2.py",
    starterCode: `message = "Hola desde Python"
print(message)

# Reasigna la variable message y vuelve a imprimirla
`,
    solution: `message = "Primer mensaje desde Python"
print(message)

message = "Segundo mensaje actualizado"
print(message)`,
    tests: [
      {
        label: "Imprime 2 líneas distintas al reasignar message",
        inputs: [],
        regex: "^.+\\n.+$",
        requireDistinctLines: true
      }
    ],
    astChecks: [
      {
        requireVars: ["message"],
        message: "Debes definir la variable `message`."
      },
      {
        requireReassignVars: ["message"],
        message: "Debes reasignar la variable `message` al menos una segunda vez."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar los mensajes."
      }
    ]
  },

  "ej-2-3": {
    id: "ej-2-3",
    title: "Ejercicio 2-3: Mensaje personal",
    description:
      "Guarda el nombre de una persona en una variable e imprime un mensaje personalizado usando una <strong>f-string</strong>.",
    filename: "ejercicio_2_3.py",
    starterCode: `nombre = "Eric"
# Construye e imprime un saludo personalizado usando una f-string
`,
    solution: `nombre = "Eric"
print(f"Hola {nombre}, ¿te gustaría aprender algo de Python hoy?")`,
    tests: [
      {
        label: "Imprime un saludo en 1 línea no vacía",
        inputs: [],
        regex: "^.+$"
      }
    ],
    astChecks: [
      {
        requireFString: true,
        message: "Debes construir el saludo usando una f-string (ej. `f\"Hola {nombre}...\"`)."
      },
      {
        requireCalls: ["print"],
        message: "Debes mostrar el mensaje con `print()`."
      }
    ]
  },

  "ej-2-4": {
    id: "ej-2-4",
    title: "Ejercicio 2-4: Mayúsculas y minúsculas en nombres",
    description:
      "Guarda el nombre de una persona en una variable y muéstralo en 3 líneas distintas usando <code>lower()</code>, <code>upper()</code> y <code>title()</code>.",
    filename: "ejercicio_2_4.py",
    starterCode: `nombre = "ada lovelace"
# Imprime el nombre usando .lower(), .upper() y .title()
`,
    solution: `nombre = "ada lovelace"
print(nombre.lower())
print(nombre.upper())
print(nombre.title())`,
    tests: [
      {
        label: "Imprime 3 líneas distintas (minúsculas, mayúsculas y título)",
        inputs: [],
        regex: "^.+\\n.+\\n.+$",
        requireDistinctLines: true
      }
    ],
    astChecks: [
      {
        requireCalls: ["lower", "upper", "title", "print"],
        message: "Debes usar los métodos `lower()`, `upper()`, `title()` y `print()`."
      }
    ]
  },

  "ej-2-5": {
    id: "ej-2-5",
    title: "Ejercicio 2-5: Cita famosa",
    description:
      "Encuentra una cita de una persona que admires e imprímela en una línea incluyendo las comillas alrededor de la cita en la salida.",
    filename: "ejercicio_2_5.py",
    starterCode: `# Imprime una cita famosa incluyendo comillas alrededor de la frase
`,
    solution: `print('Albert Einstein once said, "A person who never made a mistake never tried anything new."')`,
    tests: [
      {
        label: "Imprime 1 línea con comillas alrededor de la cita",
        inputs: [],
        regex: '.*["\u201c\u201d].+["\u201c\u201d].*'
      }
    ],
    astChecks: [
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar la cita."
      }
    ]
  },

  "ej-2-6": {
    id: "ej-2-6",
    title: "Ejercicio 2-6: Cita famosa 2 (Strings y f-strings)",
    description:
      "Guarda el nombre <code>Albert Einstein</code> en la variable <code>famous_person</code>, construye la cita completa en <code>message</code> usando una <strong>f-string</strong> e imprímela: <code>Albert Einstein once said, \"A person who never made a mistake never tried anything new.\"</code>",
    filename: "ejercicio_2_6.py",
    starterCode: `famous_person = "Albert Einstein"
quote = "A person who never made a mistake never tried anything new."
# Construye message usando una f-string e imprímela
`,
    solution: `famous_person = "Albert Einstein"
quote = "A person who never made a mistake never tried anything new."
message = f'{famous_person} once said, "{quote}"'
print(message)`,
    tests: [
      {
        label: "Formato exacto de la cita",
        inputs: [],
        expectedOutput:
          'Albert Einstein once said, "A person who never made a mistake never tried anything new."'
      }
    ],
    astChecks: [
      {
        requireVars: ["famous_person", "message"],
        message: "Debes asignar las variables `famous_person` y `message`."
      },
      {
        requireFString: true,
        message: "Debes construir el mensaje usando una f-string (ej. `f\"...\"`)."
      },
      {
        requireCalls: ["print"],
        message: "Debes mostrar el resultado usando `print()`."
      }
    ]
  },

  "ej-2-7": {
    id: "ej-2-7",
    title: "Ejercicio 2-7: Eliminar espacios en nombres",
    description:
      "Guarda un nombre incluyendo espacios, tabulaciones (<code>\\t</code>) y saltos de línea (<code>\\n</code>) al inicio y al final. Imprímelo tal cual y luego muestra el resultado tras aplicar <code>lstrip()</code>, <code>rstrip()</code> y <code>strip()</code> (al menos 4 líneas).",
    filename: "ejercicio_2_7.py",
    starterCode: `nombre = "\\t\\n  Ada Lovelace  \\n\\t"
# Imprime el valor original y luego aplicando .lstrip(), .rstrip() y .strip()
`,
    solution: `nombre = "\\t\\n  Ada Lovelace  \\n\\t"
print("Original:", repr(nombre))
print("lstrip:", repr(nombre.lstrip()))
print("rstrip:", repr(nombre.rstrip()))
print("strip:", repr(nombre.strip()))`,
    tests: [
      {
        label: "Imprime al menos 4 líneas (original, lstrip, rstrip y strip)",
        inputs: [],
        regex: "^(?:.+\\n){3,}.+$"
      }
    ],
    astChecks: [
      {
        requireCalls: ["lstrip", "rstrip", "strip", "print"],
        message: "Debes aplicar `lstrip()`, `rstrip()`, `strip()` e imprimir los resultados con `print()`."
      }
    ]
  },

  "ej-2-8": {
    id: "ej-2-8",
    title: "Ejercicio 2-8: El número ocho (Operaciones aritméticas)",
    description:
      "Escribe 4 llamadas a <code>print()</code> que produzcan el número <code>8</code> en cuatro líneas usando una suma (<code>+</code>), una resta (<code>-</code>), una multiplicación (<code>*</code>) y una división (<code>/</code> o <code>//</code>).",
    filename: "ejercicio_2_8.py",
    starterCode: `# Imprime cuatro operaciones (+, -, *, / o //) que den 8
`,
    solution: `print(5 + 3)
print(10 - 2)
print(4 * 2)
print(16 // 2)`,
    tests: [
      {
        label: "Cuatro líneas con el valor 8 (acepta 8 o 8.0)",
        inputs: [],
        expectedNumericLines: [8, 8, 8, 8]
      }
    ],
    astChecks: [
      {
        requireOps: ["Add"],
        message: "Debes incluir al menos una suma (`+`)."
      },
      {
        requireOps: ["Sub"],
        message: "Debes incluir al menos una resta (`-`)."
      },
      {
        requireOps: ["Mult"],
        message: "Debes incluir al menos una multiplicación (`*`)."
      },
      {
        requireOps: ["Div", "FloorDiv"],
        message: "Debes incluir al menos una división (`/` o `//`)."
      },
      {
        forbidHardcoded: [8, "8"],
        message: "No hagas trampa con `print(8)` o `print(\"8\")`; usa operaciones aritméticas."
      }
    ]
  },

  "ej-2-9": {
    id: "ej-2-9",
    title: "Ejercicio 2-9: Número favorito",
    description:
      "Guarda tu número favorito en una variable. Luego, usando una <strong>f-string</strong>, crea un mensaje que revele cuál es tu número favorito e imprímelo.",
    filename: "ejercicio_2_9.py",
    starterCode: `# Guarda tu número favorito en una variable e imprímelo con una f-string
`,
    solution: `favorite_number = 7
print(f"Mi número favorito es el {favorite_number}.")`,
    tests: [
      {
        label: "Imprime un mensaje con al menos un dígito",
        inputs: [],
        regex: ".*\\d+.*"
      }
    ],
    astChecks: [
      {
        requireMinVars: 1,
        message: "Debes guardar tu número favorito en al menos una variable."
      },
      {
        requireFString: true,
        message: "Debes mostrar el mensaje usando una f-string."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar el mensaje."
      }
    ]
  },

  "ej-suma-input": {
    id: "ej-suma-input",
    title: "Ejercicio 2-9b: Suma interactiva con validación anti-trampa",
    description:
      "Lee dos números enteros usando <code>input()</code>, conviértelos con <code>int()</code>, súmalos con <code>+</code> e imprime únicamente el resultado.",
    filename: "ejercicio_suma.py",
    starterCode: `# Lee dos números enteros con int(input())
# Súmalos con + e imprime únicamente el resultado
`,
    solution: `a = int(input())
b = int(input())
print(a + b)`,
    tests: [
      {
        label: "Caso 1: 5 + 6 = 11",
        inputs: ["5", "6"],
        expectedOutput: "11"
      },
      {
        label: "Caso 2: 10 + 25 = 35",
        inputs: ["10", "25"],
        expectedOutput: "35"
      }
    ],
    astChecks: [
      {
        requireCalls: ["input", "print"],
        message: "Debes leer los datos con `input()` y mostrar el resultado con `print()`."
      },
      {
        requireOps: ["Add"],
        message: "Debes calcular la suma usando el operador `+` con variables/entradas."
      },
      {
        forbidHardcoded: [11, "11", 35, "35"],
        message: "No imprimas resultados fijos como `print(11)` o `print(\"11\")`; calcula la suma dinámicamente."
      }
    ]
  },

  "ej-2-10": {
    id: "ej-2-10",
    title: "Ejercicio 2-10: Agregar comentarios a mis programas",
    description:
      "Escribe un pequeño programa que imprima un resultado e incluya al menos un comentario <code>#</code> útil explicando qué hace o por qué.",
    filename: "ejercicio_2_10.py",
    starterCode: `# Escribe tu comentario aquí y luego imprime un resultado
`,
    solution: `# Calcula el precio final aplicando 19% de IVA
subtotal = 1000
total = subtotal * 1.19
print(f"Total con IVA: {total}")`,
    tests: [
      {
        label: "Imprime al menos 1 línea no vacía",
        inputs: [],
        regex: "^.+$"
      }
    ],
    astChecks: [
      {
        requireComment: true,
        message: "Debes incluir al menos un comentario `#` real en tu código."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar una salida."
      }
    ]
  },

  "ej-2-11": {
    id: "ej-2-11",
    title: "Ejercicio 2-11: El Zen de Python",
    description:
      "Ejecuta <code>import this</code> para ver los 19 principios completos y deja un comentario <code>#</code> con los 2 o 3 principios que más te gusten.",
    filename: "ejercicio_2_11.py",
    starterCode: `# Importa el módulo this y escribe abajo tus principios favoritos
`,
    solution: `import this

# Principios favoritos:
# 1. "La legibilidad cuenta." porque el código se lee más veces de las que se escribe.
# 2. "Simple es mejor que complejo." porque facilita mantener los programas.`,
    tests: [
      {
        label: "Imprime el texto oficial de El Zen de Python",
        inputs: [],
        regex: "The Zen of Python"
      }
    ],
    astChecks: [
      {
        requireImports: ["this"],
        message: "Debes importar el módulo `this` (`import this`)."
      },
      {
        requireComment: true,
        message: "Debes dejar al menos un comentario `#` con tus principios favoritos."
      }
    ]
  },

  "ej-3-1": {
    id: "ej-3-1",
    title: "Ejercicio 3-1: Nombres",
    description:
      "Guarda los nombres de al menos 3 amigos en una lista llamada <code>names</code> e imprime cada nombre accediendo a cada elemento por su índice.",
    filename: "ejercicio_3_1.py",
    starterCode: `# Crea la lista names con 3 nombres e imprime cada uno por índice
`,
    solution: `names = ["Lucía", "Mateo", "Sofía"]
print(names[0])
print(names[1])
print(names[2])`,
    tests: [
      {
        label: "Imprime al menos 3 líneas no vacías",
        inputs: [],
        regex: "^(?:.+\\n){2,}.+$"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes crear una lista con corchetes `[]`."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar cada nombre."
      }
    ]
  },

  "ej-3-2": {
    id: "ej-3-2",
    title: "Ejercicio 3-2: Saludos",
    description:
      "Partiendo de la lista <code>names</code>, imprime un saludo personalizado para cada amigo usando una <strong>f-string</strong>.",
    filename: "ejercicio_3_2.py",
    starterCode: `names = ["Lucía", "Mateo", "Sofía"]
# Imprime un saludo personalizado con f-string para cada persona
`,
    solution: `names = ["Lucía", "Mateo", "Sofía"]
print(f"¡Hola, {names[0]}! Qué gusto verte.")
print(f"¡Hola, {names[1]}! Qué gusto verte.")
print(f"¡Hola, {names[2]}! Qué gusto verte.")`,
    tests: [
      {
        label: "Imprime al menos 3 saludos distintos",
        inputs: [],
        regex: "^(?:.+\\n){2,}.+$",
        requireDistinctLines: true
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes usar una lista `[]` con los nombres."
      },
      {
        requireFString: true,
        message: "Debes construir los saludos usando f-strings."
      },
      {
        requireCalls: ["print"],
        message: "Debes mostrar los saludos con `print()`."
      }
    ]
  },

  "ej-3-3": {
    id: "ej-3-3",
    title: "Ejercicio 3-3: Tu propia lista",
    description:
      "Crea una lista con al menos 3 medios de transporte favoritos e imprime una frase para cada uno usando f-strings (por ejemplo: <em>\"Me gustaría tener una moto Honda\"</em>).",
    filename: "ejercicio_3_3.py",
    starterCode: `# Crea tu lista de transportes favoritos e imprime una frase para cada uno
`,
    solution: `transportes = ["moto Honda", "bicicleta de ruta", "tren bala"]
print(f"Me gustaría tener una {transportes[0]}.")
print(f"Disfruto viajar en {transportes[1]}.")
print(f"Algún día quiero subir a un {transportes[2]}.")`,
    tests: [
      {
        label: "Imprime al menos 3 frases distintas",
        inputs: [],
        regex: "^(?:.+\\n){2,}.+$",
        requireDistinctLines: true
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes definir una lista con corchetes `[]`."
      },
      {
        requireFString: true,
        message: "Debes usar f-strings para construir cada mensaje."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar los mensajes."
      }
    ]
  },

  "ej-3-4": {
    id: "ej-3-4",
    title: "Ejercicio 3-4: Lista de invitados",
    description:
      "Crea una lista con al menos 3 personas a las que te gustaría invitar a cenar e imprime una invitación para cada una.",
    filename: "ejercicio_3_4.py",
    starterCode: `# Crea la lista invitados con 3 nombres e imprime una invitación para cada uno
`,
    solution: `invitados = ["Ada Lovelace", "Alan Turing", "Grace Hopper"]
print(f"Hola {invitados[0]}, te invito a cenar esta noche.")
print(f"Hola {invitados[1]}, te invito a cenar esta noche.")
print(f"Hola {invitados[2]}, te invito a cenar esta noche.")`,
    tests: [
      {
        label: "Imprime al menos 3 invitaciones",
        inputs: [],
        regex: "^(?:.+\\n){2,}.+$"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes crear una lista con tus invitados."
      },
      {
        requireCalls: ["print"],
        message: "Debes imprimir las invitaciones con `print()`."
      }
    ]
  },

  "ej-3-5": {
    id: "ej-3-5",
    title: "Ejercicio 3-5: Cambiar la lista de invitados",
    description:
      "Uno de tus invitados no puede asistir. Imprime su nombre explicando que no irá, reemplázalo modificando la lista por índice (<code>invitados[i] = ...</code>) y vuelve a imprimir las 3 invitaciones.",
    filename: "ejercicio_3_5.py",
    starterCode: `invitados = ["Ada Lovelace", "Alan Turing", "Grace Hopper"]
# Indica quién no puede asistir, reemplázalo por índice e imprime las nuevas invitaciones
`,
    solution: `invitados = ["Ada Lovelace", "Alan Turing", "Grace Hopper"]
print(f"{invitados[1]} no podrá asistir a la cena.")
invitados[1] = "Margaret Hamilton"
print(f"Hola {invitados[0]}, sigues invitado a cenar.")
print(f"Hola {invitados[1]}, te invito a cenar.")
print(f"Hola {invitados[2]}, sigues invitado a cenar.")`,
    tests: [
      {
        label: "Imprime el aviso y las 3 nuevas invitaciones (mínimo 4 líneas)",
        inputs: [],
        regex: "^(?:.+\\n){3,}.+$"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes partir de una lista `[]`."
      },
      {
        requireSubscriptAssign: true,
        message: "Debes reemplazar al invitado modificando un índice (`lista[i] = nuevo_valor`)."
      },
      {
        requireCalls: ["print"],
        message: "Debes usar `print()` para mostrar el aviso y las invitaciones."
      }
    ]
  },

  "ej-3-6": {
    id: "ej-3-6",
    title: "Ejercicio 3-6: Más invitados",
    description:
      "Encontraste una mesa más grande. Partiendo de 3 invitados, usa <code>insert()</code> (al inicio y en medio) y <code>append()</code> (al final) para añadir 3 personas más, e imprime las 6 invitaciones.",
    filename: "ejercicio_3_6.py",
    starterCode: `invitados = ["Ada Lovelace", "Margaret Hamilton", "Grace Hopper"]
# Usa insert() dos veces y append() una vez, luego imprime las 6 invitaciones
`,
    solution: `invitados = ["Ada Lovelace", "Margaret Hamilton", "Grace Hopper"]
invitados.insert(0, "Tim Berners-Lee")
invitados.insert(2, "Katherine Johnson")
invitados.append("Guido van Rossum")

for persona in invitados:
    print(f"Hola {persona}, tenemos mesa más grande para cenar.")`,
    tests: [
      {
        label: "Imprime al menos 6 líneas con las invitaciones",
        inputs: [],
        regex: "^(?:.+\\n){5,}.+$"
      }
    ],
    astChecks: [
      {
        requireCalls: ["insert", "append", "print"],
        message: "Debes usar `insert()`, `append()` y `print()`."
      }
    ]
  },

  "ej-3-7": {
    id: "ej-3-7",
    title: "Ejercicio 3-7: Reducir la lista de invitados",
    description:
      "Solo caben 2 personas en la mesa. Usa <code>pop()</code> para quitar invitados uno a uno disculpándote con cada excluido hasta dejar 2, y al final usa <code>del</code> para vaciar la lista e imprimir <code>[]</code>.",
    filename: "ejercicio_3_7.py",
    starterCode: `invitados = ["Tim Berners-Lee", "Ada Lovelace", "Katherine Johnson", "Margaret Hamilton"]
# Usa pop() para disculparte hasta dejar 2 invitados
# Luego vacía la lista con del e imprime invitados
`,
    solution: `invitados = ["Tim Berners-Lee", "Ada Lovelace", "Katherine Johnson", "Margaret Hamilton"]
print(f"Lo siento {invitados.pop()}, no queda espacio en la mesa.")
print(f"Lo siento {invitados.pop()}, no queda espacio en la mesa.")
print(f"{invitados[0]}, sigues invitado.")
print(f"{invitados[1]}, sigues invitado.")
del invitados[0]
del invitados[0]
print(invitados)`,
    tests: [
      {
        label: "Disculpas, confirmaciones y lista final vacía []",
        inputs: [],
        regex: "(?:.+\\n){3,}\\[\\]$"
      }
    ],
    astChecks: [
      {
        requireCalls: ["pop", "print"],
        message: "Debes usar `pop()` para retirar invitados y `print()`."
      },
      {
        requireStatements: ["del"],
        message: "Debes usar la sentencia `del` para vaciar los elementos restantes de la lista."
      }
    ]
  },

  "ej-3-8": {
    id: "ej-3-8",
    title: "Ejercicio 3-8: Conocer el mundo",
    description:
      "Crea una lista con 5 lugares que quieras visitar. Muestra su orden original, temporal con <code>sorted()</code>, confirma que no cambió, usa <code>reverse()</code> dos veces para volver al original y ordena con <code>sort()</code>.",
    filename: "ejercicio_3_8.py",
    starterCode: `lugares = ["Kioto", "Islandia", "Patagonia", "Noruega", "Roma"]
# Usa sorted(), reverse() y sort() imprimiendo la lista después de cada paso
`,
    solution: `lugares = ["Kioto", "Islandia", "Patagonia", "Noruega", "Roma"]
print("Original:", lugares)
print("Temporal sorted:", sorted(lugares))
print("Sigue igual:", lugares)
lugares.reverse()
print("Invertida:", lugares)
lugares.reverse()
print("Vuelve al original:", lugares)
lugares.sort()
print("Orden permanente:", lugares)`,
    tests: [
      {
        label: "Imprime al menos 6 pasos mostrando la lista",
        inputs: [],
        regex: "^(?:.+\\n){5,}.+$"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes definir una lista con 5 lugares."
      },
      {
        requireCalls: ["sorted", "reverse", "sort", "print"],
        message: "Debes usar `sorted()`, `reverse()`, `sort()` y `print()`."
      }
    ]
  },

  "ej-3-9": {
    id: "ej-3-9",
    title: "Ejercicio 3-9: Invitados a cenar",
    description:
      "Usa <code>len()</code> sobre una lista de invitados para imprimir un mensaje indicando cuántas personas estás invitando.",
    filename: "ejercicio_3_9.py",
    starterCode: `invitados = ["Ada Lovelace", "Alan Turing", "Grace Hopper"]
# Usa len(invitados) en un mensaje con print()
`,
    solution: `invitados = ["Ada Lovelace", "Alan Turing", "Grace Hopper"]
print(f"Estoy invitando a {len(invitados)} personas a cenar.")`,
    tests: [
      {
        label: "Imprime la cantidad de invitados",
        inputs: [],
        regex: ".*\\d+.*"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes usar una lista `[]`."
      },
      {
        requireCalls: ["len", "print"],
        message: "Debes usar `len()` y `print()`."
      }
    ]
  },

  "ej-3-10": {
    id: "ej-3-10",
    title: "Ejercicio 3-10: Cada función",
    description:
      "Crea una lista (por ejemplo de idiomas, países o montañas) y practica TODAS las operaciones vistas: <code>append</code>, <code>insert</code>, <code>del</code>, <code>pop</code>, <code>remove</code>, <code>sort</code>, <code>sorted</code>, <code>reverse</code> y <code>len</code>.",
    filename: "ejercicio_3_10.py",
    starterCode: `elementos = ["Python", "Rust", "C++", "JavaScript"]
# Practica append, insert, del, pop, remove, sort, sorted, reverse y len
`,
    solution: `elementos = ["Python", "Rust", "C++", "JavaScript"]
elementos.append("Go")
elementos.insert(0, "TypeScript")
del elementos[2]
quitado = elementos.pop()
elementos.remove("C++")
print("Temporal:", sorted(elementos))
elementos.sort()
elementos.reverse()
print("Final:", elementos)
print("Total:", len(elementos), "| Pop:", quitado)`,
    tests: [
      {
        label: "Imprime al menos 3 líneas con los resultados",
        inputs: [],
        regex: "^(?:.+\\n){2,}.+$"
      }
    ],
    astChecks: [
      {
        requireCalls: ["append", "insert", "pop", "remove", "sort", "sorted", "reverse", "len", "print"],
        message: "Debes usar todas las funciones/métodos: append, insert, pop, remove, sort, sorted, reverse, len y print."
      },
      {
        requireStatements: ["del"],
        message: "Debes incluir también la sentencia `del`."
      }
    ]
  },

  "ej-3-11": {
    id: "ej-3-11",
    title: "Ejercicio 3-11: Error intencional",
    description:
      "El código inicial tiene un <code>IndexError</code> intencional. Ejecútalo para leer el traceback, y luego corrígelo usando un índice válido (por ejemplo <code>-1</code>) para imprimir el último elemento.",
    filename: "ejercicio_3_11.py",
    starterCode: `colores = ["rojo", "verde", "azul"]
# Índice 3 provoca IndexError; ejecútalo para verlo y luego corrígelo
print(colores[3])`,
    solution: `colores = ["rojo", "verde", "azul"]
# El índice -1 siempre accede al último elemento si la lista no está vacía
print(colores[-1])`,
    tests: [
      {
        label: "Se ejecuta sin IndexError e imprime un elemento",
        inputs: [],
        regex: "^.+$"
      }
    ],
    astChecks: [
      {
        requireLists: true,
        message: "Debes mantener la lista `colores`."
      },
      {
        requireCalls: ["print"],
        message: "Debes imprimir el elemento corregido con `print()`."
      }
    ]
  }
};
