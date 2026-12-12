export default {
  "moduleId": "m17",
  "titulo": "Certamen 17 · Regex y procesamiento de texto",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Regex y procesamiento de texto. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué exige re.fullmatch?",
          "respuesta": "Que el patrón cubra toda la cadena."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué entrega findall con dos grupos de captura?",
          "respuesta": "Una lista de tuplas con los valores capturados."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué exige re.fullmatch?",
          "respuesta": "Que el patrón cubra toda la cadena."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: [0-9] selecciona únicamente dígitos ASCII.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué entrega findall con dos grupos de captura?",
          "respuesta": "Una lista de tuplas con los valores capturados."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa una regex para extraer de 'q19, v30, listo' los números y escríbelos separados por espacios.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "19 30"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Auditar referencias a versiones",
      "enunciado_html_seguro": "<p>El equipo quiere agrupar referencias a versiones extraídas de mensajes técnicos, evitando coincidencias dentro de identificadores o paquetes que se parezcan.</p><h3>Contrato</h3><ol><li>Lee N y luego N líneas. Una referencia tiene clave de 2 a 5 letras A–Z seguida por guion, número de 1 a 999 sin ceros a la izquierda, arroba y versión mayor.menor. Cada componente de versión tiene 1 a 3 dígitos sin ceros a la izquierda, salvo el cero solo.</li><li>No aceptes coincidencias si inmediatamente antes o después hay una letra ASCII, un dígito, guion bajo, punto, guion o arroba. El resto es separador.</li><li>Agrupa por clave completa sin la versión. En orden alfabético de clave imprime clave, mayor versión por comparación numérica y cantidad de versiones distintas. Imprime VACIO si no hay referencias.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\n(AB-1@1.10) AB-1@1.2 AB-1@1.2\nIO-99@0.0;AB-1@10.0</pre><p><strong>Salida</strong></p><pre>AB-1 10.0 3\nIO-99 0.0 1</pre>",
      "entradaEjemplo": [
        "2",
        "(AB-1@1.10) AB-1@1.2 AB-1@1.2",
        "IO-99@0.0;AB-1@10.0"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import re\n\npatron = re.compile(r\"(?<![a-zA-Z0-9_.@-])([A-Z]{2,5}-[1-9][0-9]{0,2})@(0|[1-9][0-9]{0,2})\\.(0|[1-9][0-9]{0,2})(?![a-zA-Z0-9_.@-])\")\ngrupos = {}\nfor _ in range(int(input())):\n    for clave, mayor, menor in patron.findall(input()):\n        grupos.setdefault(clave, set()).add((int(mayor), int(menor)))\nfor clave, versiones in sorted(grupos.items()):\n    mayor, menor = max(versiones)\n    print(clave, f\"{mayor}.{menor}\", len(versiones))\nif not grupos:\n    print(\"VACIO\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "(AB-1@1.10) AB-1@1.2 AB-1@1.2",
            "IO-99@0.0;AB-1@10.0"
          ],
          "expectedOutput": "AB-1 10.0 3\nIO-99 0.0 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "AB-1@1.11 AB-1@1.9"
          ],
          "expectedOutput": "AB-1 1.11 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "_AB-1@2.0 AB-1@2.0.1 AB-01@0.0 (AB-1@0.1)"
          ],
          "expectedOutput": "AB-1 0.1 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "VACIO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "ABCDEF-1@0.0 AB-1000@0.0 AB-1@01.0"
          ],
          "expectedOutput": "VACIO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "ABC-1@999.999,AB-2@0.0"
          ],
          "expectedOutput": "AB-2 0.0 1\nABC-1 999.999 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "x.AB-1@1.0 bad-AB-1@1.0 @AB-1@1.0",
            "UX-8@2.0"
          ],
          "expectedOutput": "UX-8 2.0 1"
        }
      ]
    },
    {
      "titulo": "Reconstrucción de alertas cronológicas",
      "enunciado_html_seguro": "<p>Un archivo de texto contiene alertas mezcladas con ruido y revisiones de severidad. Extrae solo líneas completas y consolida por fecha y origen.</p><h3>Contrato</h3><ol><li>Lee N y N líneas. Una alerta válida tiene formato exacto AAAA-MM-DD ORIGEN NIVEL y puede terminar con un comentario precedido por espacio y #. El origen tiene tres letras ASCII mayúsculas, el nivel es INFO, WARN o ERROR.</li><li>Valida fechas reales con datetime. Por par fecha/origen, conserva la última alerta válida. Una línea inválida no borra un dato anterior.</li><li>Imprime solo orígenes con al menos un ERROR vigente: origen, cantidad de errores y su primera fecha de error. Ordena por cantidad descendente y luego nombre ascendente. Finalmente imprime INVALIDAS y su total.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\n2024-02-29 ABC ERROR # valida\n2024-02-28 ABC ERROR\n2024-02-28 ABC WARN\n2023-02-29 ABC ERROR\n2024-03-01 XYZ ERROR</pre><p><strong>Salida</strong></p><pre>ABC 1 2024-02-29\nXYZ 1 2024-03-01\nINVALIDAS 1</pre>",
      "entradaEjemplo": [
        "5",
        "2024-02-29 ABC ERROR # valida",
        "2024-02-28 ABC ERROR",
        "2024-02-28 ABC WARN",
        "2023-02-29 ABC ERROR",
        "2024-03-01 XYZ ERROR"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import re\nfrom datetime import date\n\npatron = re.compile(r\"([0-9]{4}-[0-9]{2}-[0-9]{2}) ([A-Z]{3}) (INFO|WARN|ERROR)(?: #.*)?\")\nalertas = {}\ninvalidas = 0\nfor _ in range(int(input())):\n    match = patron.fullmatch(input())\n    if not match:\n        invalidas += 1\n        continue\n    fecha, origen, nivel = match.groups()\n    try:\n        date.fromisoformat(fecha)\n    except ValueError:\n        invalidas += 1\n        continue\n    alertas[fecha, origen] = nivel\nerrores = {}\nfor (fecha, origen), nivel in alertas.items():\n    if nivel == \"ERROR\":\n        errores.setdefault(origen, []).append(fecha)\nfor origen, fechas in sorted(errores.items(), key=lambda item: (-len(item[1]), item[0])):\n    print(origen, len(fechas), min(fechas))\nprint(\"INVALIDAS\", invalidas)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5",
            "2024-02-29 ABC ERROR # valida",
            "2024-02-28 ABC ERROR",
            "2024-02-28 ABC WARN",
            "2023-02-29 ABC ERROR",
            "2024-03-01 XYZ ERROR"
          ],
          "expectedOutput": "ABC 1 2024-02-29\nXYZ 1 2024-03-01\nINVALIDAS 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "2020-01-03 XYZ ERROR",
            "2020-01-05 XYZ ERROR",
            "2020-01-01 ABC ERROR"
          ],
          "expectedOutput": "XYZ 2 2020-01-03\nABC 1 2020-01-01\nINVALIDAS 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "2024-01-01 ABC ERROR",
            "2024-01-01 ABC INFO"
          ],
          "expectedOutput": "INVALIDAS 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "INVALIDAS 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "2024-1-01 ABC ERROR",
            "2024-01-01 ABC ERROR extra"
          ],
          "expectedOutput": "INVALIDAS 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "2024-01-01 ABC ERROR#no",
            "2024-01-01 ABC WARN #revision"
          ],
          "expectedOutput": "INVALIDAS 1"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Etiquetas válidas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee códigos separados por espacios.</li><li>Selecciona con re.fullmatch los que tienen exactamente dos mayúsculas ASCII, un guion y tres dígitos ASCII. Mantén el orden y muestra una coincidencia por línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>AB-123 xyz AB-2 TT-999</pre><p><strong>Salida esperada</strong></p><pre>AB-123\nTT-999</pre>",
        "entradaEjemplo": [
          "AB-123 xyz AB-2 TT-999"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport re\n\nfor codigo in input().split():\n    if re.fullmatch(r'[A-Z]{2}-[0-9]{3}', codigo):\n        print(codigo)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "AB-123 xyz AB-2 TT-999"
            ],
            "expectedOutput": "AB-123\nTT-999"
          },
          {
            "tipo": "normal",
            "inputs": [
              "CR-599 CR-60 aB-101"
            ],
            "expectedOutput": "CR-599"
          },
          {
            "tipo": "normal",
            "inputs": [
              "AA-009 BB-888"
            ],
            "expectedOutput": "AA-009\nBB-888"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "AB-٠١٢"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "Z-111 XYZ-123"
            ],
            "expectedOutput": ""
          }
        ]
      },
      {
        "titulo": "Recuento de señales anotadas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>En una sola línea, extrae anotaciones del tipo [código:valor], donde el código tiene una o más letras ASCII minúsculas y el valor es un entero ASCII con signo menos opcional.</li><li>Ignora anotaciones inválidas.</li><li>Suma por código y muestra código=total en orden alfabético.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>[a:1] nota [b:2] [a:3]</pre><p><strong>Salida esperada</strong></p><pre>a=4\nb=2</pre>",
        "entradaEjemplo": [
          "[a:1] nota [b:2] [a:3]"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport re\n\ntotales = {}\nfor codigo, valor in re.findall(r'\\[([a-z]+):(-?[0-9]+)\\]', input()):\n    totales[codigo] = totales.get(codigo, 0) + int(valor)\nfor codigo in sorted(totales):\n    print(f'{codigo}={totales[codigo]}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "[a:1] nota [b:2] [a:3]"
            ],
            "expectedOutput": "a=4\nb=2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "[o:-5] [o:9] [x:1]"
            ],
            "expectedOutput": "o=4\nx=1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "[t:03][z:1]"
            ],
            "expectedOutput": "t=3\nz=1"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "[q:-2][q:2]"
            ],
            "expectedOutput": "q=0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "[BAD:4] [x:٤] [y:0]"
            ],
            "expectedOutput": "y=0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Auditar referencias a versiones",
        "enunciado_html_seguro": "<p>El equipo quiere agrupar referencias a versiones extraídas de mensajes técnicos, evitando coincidencias dentro de identificadores o paquetes que se parezcan.</p><h3>Contrato</h3><ol><li>Lee N y luego N líneas. Una referencia tiene clave de 2 a 5 letras A–Z seguida por guion, número de 1 a 999 sin ceros a la izquierda, arroba y versión mayor.menor. Cada componente de versión tiene 1 a 3 dígitos sin ceros a la izquierda, salvo el cero solo.</li><li>No aceptes coincidencias si inmediatamente antes o después hay una letra ASCII, un dígito, guion bajo, punto, guion o arroba. El resto es separador.</li><li>Agrupa por clave completa sin la versión. En orden alfabético de clave imprime clave, mayor versión por comparación numérica y cantidad de versiones distintas. Imprime VACIO si no hay referencias.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\n(AB-1@1.10) AB-1@1.2 AB-1@1.2\nIO-99@0.0;AB-1@10.0</pre><p><strong>Salida</strong></p><pre>AB-1 10.0 3\nIO-99 0.0 1</pre>",
        "entradaEjemplo": [
          "2",
          "(AB-1@1.10) AB-1@1.2 AB-1@1.2",
          "IO-99@0.0;AB-1@10.0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import re\n\npatron = re.compile(r\"(?<![a-zA-Z0-9_.@-])([A-Z]{2,5}-[1-9][0-9]{0,2})@(0|[1-9][0-9]{0,2})\\.(0|[1-9][0-9]{0,2})(?![a-zA-Z0-9_.@-])\")\ngrupos = {}\nfor _ in range(int(input())):\n    for clave, mayor, menor in patron.findall(input()):\n        grupos.setdefault(clave, set()).add((int(mayor), int(menor)))\nfor clave, versiones in sorted(grupos.items()):\n    mayor, menor = max(versiones)\n    print(clave, f\"{mayor}.{menor}\", len(versiones))\nif not grupos:\n    print(\"VACIO\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "(AB-1@1.10) AB-1@1.2 AB-1@1.2",
              "IO-99@0.0;AB-1@10.0"
            ],
            "expectedOutput": "AB-1 10.0 3\nIO-99 0.0 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "AB-1@1.11 AB-1@1.9"
            ],
            "expectedOutput": "AB-1 1.11 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "_AB-1@2.0 AB-1@2.0.1 AB-01@0.0 (AB-1@0.1)"
            ],
            "expectedOutput": "AB-1 0.1 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "VACIO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "ABCDEF-1@0.0 AB-1000@0.0 AB-1@01.0"
            ],
            "expectedOutput": "VACIO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "ABC-1@999.999,AB-2@0.0"
            ],
            "expectedOutput": "AB-2 0.0 1\nABC-1 999.999 1"
          }
        ]
      },
      {
        "titulo": "Reconstrucción de alertas cronológicas",
        "enunciado_html_seguro": "<p>Un archivo de texto contiene alertas mezcladas con ruido y revisiones de severidad. Extrae solo líneas completas y consolida por fecha y origen.</p><h3>Contrato</h3><ol><li>Lee N y N líneas. Una alerta válida tiene formato exacto AAAA-MM-DD ORIGEN NIVEL y puede terminar con un comentario precedido por espacio y #. El origen tiene tres letras ASCII mayúsculas, el nivel es INFO, WARN o ERROR.</li><li>Valida fechas reales con datetime. Por par fecha/origen, conserva la última alerta válida. Una línea inválida no borra un dato anterior.</li><li>Imprime solo orígenes con al menos un ERROR vigente: origen, cantidad de errores y su primera fecha de error. Ordena por cantidad descendente y luego nombre ascendente. Finalmente imprime INVALIDAS y su total.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\n2024-02-29 ABC ERROR # valida\n2024-02-28 ABC ERROR\n2024-02-28 ABC WARN\n2023-02-29 ABC ERROR\n2024-03-01 XYZ ERROR</pre><p><strong>Salida</strong></p><pre>ABC 1 2024-02-29\nXYZ 1 2024-03-01\nINVALIDAS 1</pre>",
        "entradaEjemplo": [
          "5",
          "2024-02-29 ABC ERROR # valida",
          "2024-02-28 ABC ERROR",
          "2024-02-28 ABC WARN",
          "2023-02-29 ABC ERROR",
          "2024-03-01 XYZ ERROR"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import re\nfrom datetime import date\n\npatron = re.compile(r\"([0-9]{4}-[0-9]{2}-[0-9]{2}) ([A-Z]{3}) (INFO|WARN|ERROR)(?: #.*)?\")\nalertas = {}\ninvalidas = 0\nfor _ in range(int(input())):\n    match = patron.fullmatch(input())\n    if not match:\n        invalidas += 1\n        continue\n    fecha, origen, nivel = match.groups()\n    try:\n        date.fromisoformat(fecha)\n    except ValueError:\n        invalidas += 1\n        continue\n    alertas[fecha, origen] = nivel\nerrores = {}\nfor (fecha, origen), nivel in alertas.items():\n    if nivel == \"ERROR\":\n        errores.setdefault(origen, []).append(fecha)\nfor origen, fechas in sorted(errores.items(), key=lambda item: (-len(item[1]), item[0])):\n    print(origen, len(fechas), min(fechas))\nprint(\"INVALIDAS\", invalidas)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5",
              "2024-02-29 ABC ERROR # valida",
              "2024-02-28 ABC ERROR",
              "2024-02-28 ABC WARN",
              "2023-02-29 ABC ERROR",
              "2024-03-01 XYZ ERROR"
            ],
            "expectedOutput": "ABC 1 2024-02-29\nXYZ 1 2024-03-01\nINVALIDAS 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "2020-01-03 XYZ ERROR",
              "2020-01-05 XYZ ERROR",
              "2020-01-01 ABC ERROR"
            ],
            "expectedOutput": "XYZ 2 2020-01-03\nABC 1 2020-01-01\nINVALIDAS 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "2024-01-01 ABC ERROR",
              "2024-01-01 ABC INFO"
            ],
            "expectedOutput": "INVALIDAS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "INVALIDAS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "2024-1-01 ABC ERROR",
              "2024-01-01 ABC ERROR extra"
            ],
            "expectedOutput": "INVALIDAS 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "2024-01-01 ABC ERROR#no",
              "2024-01-01 ABC WARN #revision"
            ],
            "expectedOutput": "INVALIDAS 1"
          }
        ]
      }
    ]
  },
  "revision": 3
};
