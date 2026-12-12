export default {
  "moduleId": "m9",
  "titulo": "Certamen 9 · Archivos y excepciones",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Archivos y excepciones. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo conviene un bloque with al abrir un archivo?",
          "respuesta": "Cuando queremos que el recurso se cierre al salir del bloque."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué error lanza int('x')?",
          "respuesta": "ValueError."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo conviene un bloque with al abrir un archivo?",
          "respuesta": "Cuando queremos que el recurso se cierre al salir del bloque."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: json.load recibe un archivo ya abierto.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué error lanza int('x')?",
          "respuesta": "ValueError."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa try y except ValueError para intentar convertir 'n/d' a entero. Imprime SIN MEDIDA cuando falle.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "SIN MEDIDA"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Reconstruir un registro de pesaje",
      "enunciado_html_seguro": "<p>Un sistema guarda varias lecturas de un lote y algunas líneas dañadas. Conserva la última lectura válida de cada lote y reconstruye un archivo limpio.</p><h3>Contrato</h3><ol><li>Lee el número N de líneas y luego las N líneas completas. Guárdalas en lecturas.txt y lee ese archivo para procesarlas.</li><li>Una línea válida tiene exactamente dos campos separados por coma: identificador no vacío y peso entero positivo. Quita espacios de los extremos de ambos campos. Cuenta las líneas inválidas y sigue procesando.</li><li>La primera aparición válida determina la posición del lote. Cada lectura válida posterior del mismo lote reemplaza su peso.</li><li>Escribe limpio.txt, una línea lote,peso por lote. Imprime el contenido del archivo y, al final, una línea con la cantidad de líneas inválidas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\nuno,4\ndos,7\nuno,9\ndos,error\n,tres</pre><p><strong>Salida</strong></p><pre>uno,9\ndos,7\n2</pre>",
      "entradaEjemplo": [
        "5",
        "uno,4",
        "dos,7",
        "uno,9",
        "dos,error",
        ",tres"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "n = int(input())\nwith open(\"lecturas.txt\", \"w\", encoding=\"utf-8\") as archivo:\n    for _ in range(n):\n        archivo.write(input() + \"\\n\")\nlotes = {}\nerrores = 0\nwith open(\"lecturas.txt\", encoding=\"utf-8\") as archivo:\n    for linea in archivo:\n        try:\n            nombre, texto = linea.strip().split(\",\")\n            nombre = nombre.strip()\n            peso = int(texto)\n            if not nombre or peso <= 0:\n                raise ValueError()\n        except ValueError:\n            errores += 1\n            continue\n        lotes[nombre] = peso\nwith open(\"limpio.txt\", \"w\", encoding=\"utf-8\") as archivo:\n    for nombre, peso in lotes.items():\n        archivo.write(f\"{nombre},{peso}\\n\")\nwith open(\"limpio.txt\", encoding=\"utf-8\") as archivo:\n    print(archivo.read(), end=\"\")\nprint(errores)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5",
            "uno,4",
            "dos,7",
            "uno,9",
            "dos,error",
            ",tres"
          ],
          "expectedOutput": "uno,9\ndos,7\n2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "B,2",
            "A,1",
            "B,-1"
          ],
          "expectedOutput": "B,2\nA,1\n1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            " A ,4",
            "A,5",
            " C , 1 "
          ],
          "expectedOutput": "A,5\nC,1\n0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "",
            "X,0"
          ],
          "expectedOutput": "2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "Z,3,4",
            "Z,2",
            "Q,1",
            "Z,8"
          ],
          "expectedOutput": "Z,8\nQ,1\n1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "6",
            "B,0",
            "A,4",
            "B,3",
            "A,-7",
            "B,7",
            " C ,8"
          ],
          "expectedOutput": "A,4\nB,7\nC,8\n2"
        }
      ],
      "verificador": "from pathlib import Path\n\nfor _archivo in (\"lecturas.txt\", \"limpio.txt\"):\n    if not Path(_archivo).is_file():\n        raise AssertionError(\"Falta generar \" + _archivo)\n"
    },
    {
      "titulo": "Consolidar actas con un archivo opcional",
      "enunciado_html_seguro": "<p>El archivo de actas está siempre presente, pero el archivo de correcciones puede faltar. Integra las correcciones sobre actas válidas.</p><h3>Contrato</h3><ol><li>Lee N y las N líneas nombre,puntos del archivo actas.txt. Nombres únicos, puntos enteros 0 a 100. Crea el archivo y léelo.</li><li>Lee M. Si M es -1, correcciones.txt no existe. Si M es 0 o mayor, escribe las M líneas siguientes en ese archivo. Intenta abrirlo y maneja su ausencia.</li><li>Cada corrección tiene formato nombre,incremento entero con signo. Rechaza líneas con formato incorrecto, nombre desconocido o que dejarían el puntaje fuera de 0 a 100. Conserva el puntaje anterior en un rechazo.</li><li>Aplica en orden. Imprime las actas en su orden original con nombre,puntos y luego tres datos: PRESENTE o AUSENTE, correcciones aceptadas, correcciones rechazadas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nEva,90\nPaz,40\n4\nEva,15\nEva,-5\nPaz,20\nNoa,2</pre><p><strong>Salida</strong></p><pre>Eva,85\nPaz,60\nPRESENTE 2 2</pre>",
      "entradaEjemplo": [
        "2",
        "Eva,90",
        "Paz,40",
        "4",
        "Eva,15",
        "Eva,-5",
        "Paz,20",
        "Noa,2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "def crear(ruta, cantidad):\n    with open(ruta, \"w\", encoding=\"utf-8\") as archivo:\n        for _ in range(cantidad):\n            archivo.write(input() + \"\\n\")\n\ncrear(\"actas.txt\", int(input()))\nnotas = {}\nwith open(\"actas.txt\", encoding=\"utf-8\") as archivo:\n    for linea in archivo:\n        nombre, puntos = linea.strip().split(\",\")\n        notas[nombre] = int(puntos)\nm = int(input())\nif m >= 0:\n    crear(\"correcciones.txt\", m)\na = r = 0\nestado = \"PRESENTE\"\ntry:\n    with open(\"correcciones.txt\", encoding=\"utf-8\") as archivo:\n        for linea in archivo:\n            try:\n                nombre, delta = linea.strip().split(\",\")\n                nueva = notas[nombre] + int(delta)\n                if not 0 <= nueva <= 100:\n                    raise ValueError()\n            except (ValueError, KeyError):\n                r += 1\n            else:\n                notas[nombre] = nueva\n                a += 1\nexcept FileNotFoundError:\n    estado = \"AUSENTE\"\nfor nombre, puntos in notas.items():\n    print(f\"{nombre},{puntos}\")\nprint(estado, a, r)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "Eva,90",
            "Paz,40",
            "4",
            "Eva,15",
            "Eva,-5",
            "Paz,20",
            "Noa,2"
          ],
          "expectedOutput": "Eva,85\nPaz,60\nPRESENTE 2 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "A,20",
            "-1"
          ],
          "expectedOutput": "A,20\nAUSENTE 0 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "A,20",
            "0"
          ],
          "expectedOutput": "A,20\nPRESENTE 0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "A,100",
            "3",
            "A,-100",
            "A,0",
            "A,-1"
          ],
          "expectedOutput": "A,0\nPRESENTE 2 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "1",
            "A,1"
          ],
          "expectedOutput": "PRESENTE 0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "B,70",
            "A,0",
            "4",
            "B,X",
            "B,30",
            "A,,2",
            "A,100"
          ],
          "expectedOutput": "B,100\nA,100\nPRESENTE 2 2"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Inventario recuperable",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y luego n líneas.</li><li>Algunas representan enteros y otras no.</li><li>Intenta convertirlas con int(), cuenta los ValueError y suma solo las válidas.</li><li>Imprime suma y cantidad de errores separadas por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>4\n3\nx\n12\n8</pre><p><strong>Salida esperada</strong></p><pre>23 1</pre>",
        "entradaEjemplo": [
          "4",
          "3",
          "x",
          "12",
          "8"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ntotal = errores = 0\nfor _ in range(int(input())):\n    try:\n        total += int(input())\n    except ValueError:\n        errores += 1\nprint(total, errores)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "3",
              "x",
              "12",
              "8"
            ],
            "expectedOutput": "23 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "5",
              "NA"
            ],
            "expectedOutput": "5 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "-4",
              "+6",
              "x"
            ],
            "expectedOutput": "2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              ""
            ],
            "expectedOutput": "0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "0"
            ],
            "expectedOutput": "0 0"
          }
        ]
      },
      {
        "titulo": "Acta de conteo",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea JSON.</li><li>Guarda ese texto en acta.json y vuelve a leerlo con with. Si el JSON es inválido, imprime INVALIDO. En una entrada válida el JSON es una lista de enteros. Imprime la cantidad de elementos y su suma, separados por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>[3,4]</pre><p><strong>Salida esperada</strong></p><pre>2 7</pre>",
        "entradaEjemplo": [
          "[3,4]"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\nwith open('acta.json', 'w', encoding='utf-8') as archivo:\n    archivo.write(input())\ntry:\n    with open('acta.json', encoding='utf-8') as archivo:\n        datos = json.load(archivo)\n    print(len(datos), sum(datos))\nexcept json.JSONDecodeError:\n    print('INVALIDO')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "[3,4]"
            ],
            "expectedOutput": "2 7"
          },
          {
            "tipo": "normal",
            "inputs": [
              "[-3,6,10]"
            ],
            "expectedOutput": "3 13"
          },
          {
            "tipo": "normal",
            "inputs": [
              "[11, 7, 1]"
            ],
            "expectedOutput": "3 19"
          },
          {
            "tipo": "borde",
            "inputs": [
              "[]"
            ],
            "expectedOutput": "0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "["
            ],
            "expectedOutput": "INVALIDO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "[0]"
            ],
            "expectedOutput": "1 0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Reconstruir un registro de pesaje",
        "enunciado_html_seguro": "<p>Un sistema guarda varias lecturas de un lote y algunas líneas dañadas. Conserva la última lectura válida de cada lote y reconstruye un archivo limpio.</p><h3>Contrato</h3><ol><li>Lee el número N de líneas y luego las N líneas completas. Guárdalas en lecturas.txt y lee ese archivo para procesarlas.</li><li>Una línea válida tiene exactamente dos campos separados por coma: identificador no vacío y peso entero positivo. Quita espacios de los extremos de ambos campos. Cuenta las líneas inválidas y sigue procesando.</li><li>La primera aparición válida determina la posición del lote. Cada lectura válida posterior del mismo lote reemplaza su peso.</li><li>Escribe limpio.txt, una línea lote,peso por lote. Imprime el contenido del archivo y, al final, una línea con la cantidad de líneas inválidas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\nuno,4\ndos,7\nuno,9\ndos,error\n,tres</pre><p><strong>Salida</strong></p><pre>uno,9\ndos,7\n2</pre>",
        "entradaEjemplo": [
          "5",
          "uno,4",
          "dos,7",
          "uno,9",
          "dos,error",
          ",tres"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "n = int(input())\nwith open(\"lecturas.txt\", \"w\", encoding=\"utf-8\") as archivo:\n    for _ in range(n):\n        archivo.write(input() + \"\\n\")\nlotes = {}\nerrores = 0\nwith open(\"lecturas.txt\", encoding=\"utf-8\") as archivo:\n    for linea in archivo:\n        try:\n            nombre, texto = linea.strip().split(\",\")\n            nombre = nombre.strip()\n            peso = int(texto)\n            if not nombre or peso <= 0:\n                raise ValueError()\n        except ValueError:\n            errores += 1\n            continue\n        lotes[nombre] = peso\nwith open(\"limpio.txt\", \"w\", encoding=\"utf-8\") as archivo:\n    for nombre, peso in lotes.items():\n        archivo.write(f\"{nombre},{peso}\\n\")\nwith open(\"limpio.txt\", encoding=\"utf-8\") as archivo:\n    print(archivo.read(), end=\"\")\nprint(errores)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5",
              "uno,4",
              "dos,7",
              "uno,9",
              "dos,error",
              ",tres"
            ],
            "expectedOutput": "uno,9\ndos,7\n2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "B,2",
              "A,1",
              "B,-1"
            ],
            "expectedOutput": "B,2\nA,1\n1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              " A ,4",
              "A,5",
              " C , 1 "
            ],
            "expectedOutput": "A,5\nC,1\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "",
              "X,0"
            ],
            "expectedOutput": "2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "Z,3,4",
              "Z,2",
              "Q,1",
              "Z,8"
            ],
            "expectedOutput": "Z,8\nQ,1\n1"
          }
        ]
      },
      {
        "titulo": "Consolidar actas con un archivo opcional",
        "enunciado_html_seguro": "<p>El archivo de actas está siempre presente, pero el archivo de correcciones puede faltar. Integra las correcciones sobre actas válidas.</p><h3>Contrato</h3><ol><li>Lee N y las N líneas nombre,puntos del archivo actas.txt. Nombres únicos, puntos enteros 0 a 100. Crea el archivo y léelo.</li><li>Lee M. Si M es -1, correcciones.txt no existe. Si M es 0 o mayor, escribe las M líneas siguientes en ese archivo. Intenta abrirlo y maneja su ausencia.</li><li>Cada corrección tiene formato nombre,incremento entero con signo. Rechaza líneas con formato incorrecto, nombre desconocido o que dejarían el puntaje fuera de 0 a 100. Conserva el puntaje anterior en un rechazo.</li><li>Aplica en orden. Imprime las actas en su orden original con nombre,puntos y luego tres datos: PRESENTE o AUSENTE, correcciones aceptadas, correcciones rechazadas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nEva,90\nPaz,40\n4\nEva,15\nEva,-5\nPaz,20\nNoa,2</pre><p><strong>Salida</strong></p><pre>Eva,85\nPaz,60\nPRESENTE 2 2</pre>",
        "entradaEjemplo": [
          "2",
          "Eva,90",
          "Paz,40",
          "4",
          "Eva,15",
          "Eva,-5",
          "Paz,20",
          "Noa,2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "def crear(ruta, cantidad):\n    with open(ruta, \"w\", encoding=\"utf-8\") as archivo:\n        for _ in range(cantidad):\n            archivo.write(input() + \"\\n\")\n\ncrear(\"actas.txt\", int(input()))\nnotas = {}\nwith open(\"actas.txt\", encoding=\"utf-8\") as archivo:\n    for linea in archivo:\n        nombre, puntos = linea.strip().split(\",\")\n        notas[nombre] = int(puntos)\nm = int(input())\nif m >= 0:\n    crear(\"correcciones.txt\", m)\na = r = 0\nestado = \"PRESENTE\"\ntry:\n    with open(\"correcciones.txt\", encoding=\"utf-8\") as archivo:\n        for linea in archivo:\n            try:\n                nombre, delta = linea.strip().split(\",\")\n                nueva = notas[nombre] + int(delta)\n                if not 0 <= nueva <= 100:\n                    raise ValueError()\n            except (ValueError, KeyError):\n                r += 1\n            else:\n                notas[nombre] = nueva\n                a += 1\nexcept FileNotFoundError:\n    estado = \"AUSENTE\"\nfor nombre, puntos in notas.items():\n    print(f\"{nombre},{puntos}\")\nprint(estado, a, r)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "Eva,90",
              "Paz,40",
              "4",
              "Eva,15",
              "Eva,-5",
              "Paz,20",
              "Noa,2"
            ],
            "expectedOutput": "Eva,85\nPaz,60\nPRESENTE 2 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A,20",
              "-1"
            ],
            "expectedOutput": "A,20\nAUSENTE 0 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A,20",
              "0"
            ],
            "expectedOutput": "A,20\nPRESENTE 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "A,100",
              "3",
              "A,-100",
              "A,0",
              "A,-1"
            ],
            "expectedOutput": "A,0\nPRESENTE 2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "1",
              "A,1"
            ],
            "expectedOutput": "PRESENTE 0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "B,70",
              "A,0",
              "4",
              "B,X",
              "B,30",
              "A,,2",
              "A,100"
            ],
            "expectedOutput": "B,100\nA,100\nPRESENTE 2 2"
          }
        ]
      }
    ]
  },
  "revision": 3
};
