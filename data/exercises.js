/**
 * Definición de ejercicios autocorregibles (casos de prueba + reglas AST anti-trampa).
 */
window.BOOK_EXERCISES = {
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

  "ej-suma-input": {
    id: "ej-suma-input",
    title: "Ejercicio 2-9b: Suma interactiva con validación anti-trampa",
    description:
      "Lee dos números enteros usando <code>input()</code>, conviértelos con <code>int()</code>, súmalos con <code>+</code> e imprime únicamente el resultado.",
    filename: "ejercicio_suma.py",
    starterCode: `# Lee dos números enteros con int(input())
# Súmalos con + e imprime únicamente el resultado
`,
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

  "ej-2-8": {
    id: "ej-2-8",
    title: "Ejercicio 2-8: El número ocho (Operaciones aritméticas)",
    description:
      "Escribe 4 llamadas a <code>print()</code> que produzcan el número <code>8</code> en cuatro líneas usando una suma (<code>+</code>), una resta (<code>-</code>), una multiplicación (<code>*</code>) y una división (<code>/</code> o <code>//</code>).",
    filename: "ejercicio_2_8.py",
    starterCode: `# Imprime cuatro operaciones (+, -, *, / o //) que den 8
`,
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
  }
};
