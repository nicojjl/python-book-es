export default {
  "moduleId": "m14",
  "titulo": "Certamen 14 · Errores, recursos y datos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Errores, recursos y datos. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué considera csv.reader una fila?",
          "respuesta": "Una secuencia de campos que interpreta separadores y comillas."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué representa timedelta?",
          "respuesta": "Una diferencia temporal."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué considera csv.reader una fila?",
          "respuesta": "Una secuencia de campos que interpreta separadores y comillas."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: dividir por comas a mano siempre interpreta los campos entre comillas.",
          "respuesta": "Falso."
        },
        {
          "pregunta": "¿Qué representa timedelta?",
          "respuesta": "Una diferencia temporal."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa csv.reader para obtener la segunda columna de la fila 'verde,8' e imprímela.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "8"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Conciliar lotes de un archivo JSON",
      "enunciado_html_seguro": "<p>Cada lote de movimientos debe aplicarse entero. Informa el primer error y revierte el lote afectado sin modificar los lotes previos.</p><h3>Contrato</h3><ol><li>Primera línea: saldo entero no negativo. Después N y N líneas JSON. Guarda el saldo confirmado en saldo.json después de cada lote exitoso.</li><li>Cada línea debe ser una lista de enteros (los booleanos no cuentan). Si falla el JSON o la estructura, imprime FORMATO.</li><li>Aplica en orden las variaciones. Si el saldo se volvería negativo en algún punto, imprime SALDO índice (desde 1) y conserva el saldo previo al lote. Si termina bien, imprime OK saldo.</li><li>Al final, vuelve a leer saldo.json e imprime FINAL seguido del saldo confirmado.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\n4\n[4,-2]\n[-4,-5,6]\n[true]\n[-7]</pre><p><strong>Salida</strong></p><pre>OK 7\nSALDO 2\nFORMATO\nOK 0\nFINAL 0</pre>",
      "entradaEjemplo": [
        "5",
        "4",
        "[4,-2]",
        "[-4,-5,6]",
        "[true]",
        "[-7]"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import json\n\ndef guardar(saldo):\n    with open(\"saldo.json\", \"w\", encoding=\"utf8\") as archivo:\n        json.dump(saldo, archivo)\n\nsaldo = int(input())\nguardar(saldo)\nfor _ in range(int(input())):\n    try:\n        lote = json.loads(input())\n        if not isinstance(lote, list) or any(type(n) is not int for n in lote):\n            raise ValueError()\n    except ValueError:\n        print(\"FORMATO\")\n        continue\n    candidato = saldo\n    for indice, variacion in enumerate(lote, 1):\n        candidato += variacion\n        if candidato < 0:\n            print(\"SALDO\", indice)\n            break\n    else:\n        guardar(candidato)\n        saldo = candidato\n        print(\"OK\", saldo)\nwith open(\"saldo.json\", encoding=\"utf8\") as archivo:\n    print(\"FINAL\", json.load(archivo))\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5",
            "4",
            "[4,-2]",
            "[-4,-5,6]",
            "[true]",
            "[-7]"
          ],
          "expectedOutput": "OK 7\nSALDO 2\nFORMATO\nOK 0\nFINAL 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "0",
            "2",
            "[3,-3]",
            "{"
          ],
          "expectedOutput": "OK 0\nFORMATO\nFINAL 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "8",
            "1",
            "[]"
          ],
          "expectedOutput": "OK 8\nFINAL 8"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": "FINAL 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "2",
            "[0,-5,10]",
            "[1,2.0]"
          ],
          "expectedOutput": "SALDO 2\nFORMATO\nFINAL 4"
        },
        {
          "tipo": "borde",
          "inputs": [
            "9",
            "2",
            "null",
            "[-9,0]"
          ],
          "expectedOutput": "FORMATO\nOK 0\nFINAL 0"
        }
      ]
    },
    {
      "titulo": "Diagnóstico de un lote CSV de mediciones",
      "enunciado_html_seguro": "<p>El mismo equipo puede reportar más de una vez. Un informe debe preservar los datos correctos y contar por separado error de formato y dato fuera de rango.</p><h3>Contrato</h3><ol><li>Lee N y N líneas CSV con dos campos por fila: identificador y entero entre -20 y 50 inclusive. Usa el módulo csv, pues el identificador puede contener comas entre comillas.</li><li>Las filas con cantidad de campos distinta de dos, identificador vacío tras quitar espacios o entero inválido cuentan como FORMATO. Un entero fuera de rango cuenta como RANGO.</li><li>Solo una fila válida puede sustituir una lectura previa. Imprime identificador:lectura en orden alfabético y en la última línea los contadores FORMATO n RANGO m.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\nB,4\n\"A, norte\",20\nB,51\nB,2\nX,no</pre><p><strong>Salida</strong></p><pre>A, norte:20\nB:2\nFORMATO 1 RANGO 1</pre>",
      "entradaEjemplo": [
        "5",
        "B,4",
        "\"A, norte\",20",
        "B,51",
        "B,2",
        "X,no"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import csv\n\nfilas = [input() for _ in range(int(input()))]\nlecturas = {}\nformato = rango = 0\nfor linea in filas:\n    try:\n        nombre, valor = next(csv.reader([linea], strict=True))\n        nombre = nombre.strip()\n        lectura = int(valor)\n        if not nombre:\n            raise ValueError()\n    except (ValueError, csv.Error):\n        formato += 1\n        continue\n    if not -20 <= lectura <= 50:\n        rango += 1\n    else:\n        lecturas[nombre] = lectura\nfor nombre in sorted(lecturas):\n    print(f\"{nombre}:{lecturas[nombre]}\")\nprint(\"FORMATO\", formato, \"RANGO\", rango)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5",
            "B,4",
            "\"A, norte\",20",
            "B,51",
            "B,2",
            "X,no"
          ],
          "expectedOutput": "A, norte:20\nB:2\nFORMATO 1 RANGO 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "S,-20",
            "T,50",
            "S,-21"
          ],
          "expectedOutput": "S:-20\nT:50\nFORMATO 0 RANGO 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A,7",
            "A,"
          ],
          "expectedOutput": "A:7\nFORMATO 1 RANGO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "FORMATO 0 RANGO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "\"R,2",
            ",100"
          ],
          "expectedOutput": "FORMATO 2 RANGO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3",
            "Y,1,2",
            "\"A\",7",
            "A,50"
          ],
          "expectedOutput": "A:50\nFORMATO 1 RANGO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "\"   \",5",
            "R,8"
          ],
          "expectedOutput": "R:8\nFORMATO 1 RANGO 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Punto de corte",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una fecha ISO AAAA-MM-DD y una cantidad entera de días que puede ser negativa.</li><li>Usa datetime.date y timedelta para calcular la fecha de llegada. Imprime la fecha ISO o INVALIDA si la fecha inicial no existe.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2024-01-25\n12</pre><p><strong>Salida esperada</strong></p><pre>2024-02-06</pre>",
        "entradaEjemplo": [
          "2024-01-25",
          "12"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom datetime import date, timedelta\n\ntexto = input()\ndias = int(input())\ntry:\n    origen = date.fromisoformat(texto)\nexcept ValueError:\n    print('INVALIDA')\nelse:\n    print((origen + timedelta(days=dias)).isoformat())",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2024-01-25",
              "12"
            ],
            "expectedOutput": "2024-02-06"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2023-12-30",
              "3"
            ],
            "expectedOutput": "2024-01-02"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2025-04-02",
              "-5"
            ],
            "expectedOutput": "2025-03-28"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2024-02-28",
              "1"
            ],
            "expectedOutput": "2024-02-29"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2023-02-29",
              "3"
            ],
            "expectedOutput": "INVALIDA"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2025-02-03",
              "0"
            ],
            "expectedOutput": "2025-02-03"
          }
        ]
      },
      {
        "titulo": "Parte de recepción CSV",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y luego n líneas CSV sin encabezado.</li><li>Cada fila contiene nombre y cantidad entera.</li><li>El nombre puede contener comas entrecomilladas según CSV.</li><li>Usa csv.reader, suma por nombre e imprime en orden alfabético con formato nombre:total.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\nroca,2\nagua,3\nroca,4</pre><p><strong>Salida esperada</strong></p><pre>agua:3\nroca:6</pre>",
        "entradaEjemplo": [
          "3",
          "roca,2",
          "agua,3",
          "roca,4"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\n\nlineas = [input() for _ in range(int(input()))]\ntotales = {}\nfor nombre, cantidad in csv.reader(lineas):\n    totales[nombre] = totales.get(nombre, 0) + int(cantidad)\nfor nombre in sorted(totales):\n    print(f'{nombre}:{totales[nombre]}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "roca,2",
              "agua,3",
              "roca,4"
            ],
            "expectedOutput": "agua:3\nroca:6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "roca,2",
              "agua,3"
            ],
            "expectedOutput": "agua:3\nroca:2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "luz,0",
              "luz,7"
            ],
            "expectedOutput": "luz:7"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "\"azul, claro\",5"
            ],
            "expectedOutput": "azul, claro:5"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "a,3",
              "a,-3"
            ],
            "expectedOutput": "a:0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Conciliar lotes de un archivo JSON",
        "enunciado_html_seguro": "<p>Cada lote de movimientos debe aplicarse entero. Informa el primer error y revierte el lote afectado sin modificar los lotes previos.</p><h3>Contrato</h3><ol><li>Primera línea: saldo entero no negativo. Después N y N líneas JSON. Guarda el saldo confirmado en saldo.json después de cada lote exitoso.</li><li>Cada línea debe ser una lista de enteros (los booleanos no cuentan). Si falla el JSON o la estructura, imprime FORMATO.</li><li>Aplica en orden las variaciones. Si el saldo se volvería negativo en algún punto, imprime SALDO índice (desde 1) y conserva el saldo previo al lote. Si termina bien, imprime OK saldo.</li><li>Al final, vuelve a leer saldo.json e imprime FINAL seguido del saldo confirmado.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\n4\n[4,-2]\n[-4,-5,6]\n[true]\n[-7]</pre><p><strong>Salida</strong></p><pre>OK 7\nSALDO 2\nFORMATO\nOK 0\nFINAL 0</pre>",
        "entradaEjemplo": [
          "5",
          "4",
          "[4,-2]",
          "[-4,-5,6]",
          "[true]",
          "[-7]"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import json\n\ndef guardar(saldo):\n    with open(\"saldo.json\", \"w\", encoding=\"utf8\") as archivo:\n        json.dump(saldo, archivo)\n\nsaldo = int(input())\nguardar(saldo)\nfor _ in range(int(input())):\n    try:\n        lote = json.loads(input())\n        if not isinstance(lote, list) or any(type(n) is not int for n in lote):\n            raise ValueError()\n    except ValueError:\n        print(\"FORMATO\")\n        continue\n    candidato = saldo\n    for indice, variacion in enumerate(lote, 1):\n        candidato += variacion\n        if candidato < 0:\n            print(\"SALDO\", indice)\n            break\n    else:\n        guardar(candidato)\n        saldo = candidato\n        print(\"OK\", saldo)\nwith open(\"saldo.json\", encoding=\"utf8\") as archivo:\n    print(\"FINAL\", json.load(archivo))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5",
              "4",
              "[4,-2]",
              "[-4,-5,6]",
              "[true]",
              "[-7]"
            ],
            "expectedOutput": "OK 7\nSALDO 2\nFORMATO\nOK 0\nFINAL 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "0",
              "2",
              "[3,-3]",
              "{"
            ],
            "expectedOutput": "OK 0\nFORMATO\nFINAL 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "8",
              "1",
              "[]"
            ],
            "expectedOutput": "OK 8\nFINAL 8"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": "FINAL 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "2",
              "[0,-5,10]",
              "[1,2.0]"
            ],
            "expectedOutput": "SALDO 2\nFORMATO\nFINAL 4"
          },
          {
            "tipo": "borde",
            "inputs": [
              "9",
              "2",
              "null",
              "[-9,0]"
            ],
            "expectedOutput": "FORMATO\nOK 0\nFINAL 0"
          }
        ]
      },
      {
        "titulo": "Diagnóstico de un lote CSV de mediciones",
        "enunciado_html_seguro": "<p>El mismo equipo puede reportar más de una vez. Un informe debe preservar los datos correctos y contar por separado error de formato y dato fuera de rango.</p><h3>Contrato</h3><ol><li>Lee N y N líneas CSV con dos campos por fila: identificador y entero entre -20 y 50 inclusive. Usa el módulo csv, pues el identificador puede contener comas entre comillas.</li><li>Las filas con cantidad de campos distinta de dos, identificador vacío tras quitar espacios o entero inválido cuentan como FORMATO. Un entero fuera de rango cuenta como RANGO.</li><li>Solo una fila válida puede sustituir una lectura previa. Imprime identificador:lectura en orden alfabético y en la última línea los contadores FORMATO n RANGO m.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5\nB,4\n\"A, norte\",20\nB,51\nB,2\nX,no</pre><p><strong>Salida</strong></p><pre>A, norte:20\nB:2\nFORMATO 1 RANGO 1</pre>",
        "entradaEjemplo": [
          "5",
          "B,4",
          "\"A, norte\",20",
          "B,51",
          "B,2",
          "X,no"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import csv\n\nfilas = [input() for _ in range(int(input()))]\nlecturas = {}\nformato = rango = 0\nfor linea in filas:\n    try:\n        nombre, valor = next(csv.reader([linea], strict=True))\n        nombre = nombre.strip()\n        lectura = int(valor)\n        if not nombre:\n            raise ValueError()\n    except (ValueError, csv.Error):\n        formato += 1\n        continue\n    if not -20 <= lectura <= 50:\n        rango += 1\n    else:\n        lecturas[nombre] = lectura\nfor nombre in sorted(lecturas):\n    print(f\"{nombre}:{lecturas[nombre]}\")\nprint(\"FORMATO\", formato, \"RANGO\", rango)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5",
              "B,4",
              "\"A, norte\",20",
              "B,51",
              "B,2",
              "X,no"
            ],
            "expectedOutput": "A, norte:20\nB:2\nFORMATO 1 RANGO 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "S,-20",
              "T,50",
              "S,-21"
            ],
            "expectedOutput": "S:-20\nT:50\nFORMATO 0 RANGO 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A,7",
              "A,"
            ],
            "expectedOutput": "A:7\nFORMATO 1 RANGO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "FORMATO 0 RANGO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "\"R,2",
              ",100"
            ],
            "expectedOutput": "FORMATO 2 RANGO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3",
              "Y,1,2",
              "\"A\",7",
              "A,50"
            ],
            "expectedOutput": "A:50\nFORMATO 1 RANGO 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
