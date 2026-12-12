export default {
  "moduleId": "mweb",
  "titulo": "Certamen · Web y APIs",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Web y APIs. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué ventaja ofrece urlencode?",
          "respuesta": "Codifica caracteres reservados de nombres y valores de parámetros."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué serie de códigos HTTP representa respuestas exitosas?",
          "respuesta": "200 a 299."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué ventaja ofrece urlencode?",
          "respuesta": "Codifica caracteres reservados de nombres y valores de parámetros."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: si el cuerpo esperado es JSON, conviene tratar aparte un cuerpo que no se puede interpretar.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué serie de códigos HTTP representa respuestas exitosas?",
          "respuesta": "200 a 299."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa urlencode para codificar un único parámetro q con el valor 'agua fria'. Imprime solo la consulta.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "q=agua+fria"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Consumir páginas de una API sin repetir cursores",
      "enunciado_html_seguro": "<p>Los resultados de una API están dados como respuestas JSON locales. El cliente debe recorrer el encadenamiento, respetar revisiones y detectar un bucle de paginación.</p><h3>Contrato</h3><ol><li>Lee N seguido de N líneas cursor y objeto JSON separados por un espacio. Los cursores son únicos. Cada objeto tiene items (lista de objetos con id e importe) y next (cursor o null). Después lee cursor inicial.</li><li>Sigue next y procesa cada página una sola vez. Si un cursor falta, termina con FALTA cursor. Si se repite, termina con CICLO cursor. Con null termina con FIN. Nunca uses red.</li><li>Una aparición posterior del mismo id revisa su importe. Imprime los ítems por id ascendente (ids de texto), cada id y su importe, y en la última línea el motivo de término.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nb {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}\na {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}\na</pre><p><strong>Salida</strong></p><pre>a 4\nz 5\nFIN</pre>",
      "entradaEjemplo": [
        "2",
        "b {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}",
        "a {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}",
        "a"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import json\n\npaginas = {}\nfor _ in range(int(input())):\n    cursor, contenido = input().split(\" \", 1)\n    paginas[cursor] = json.loads(contenido)\ncursor = input()\nvistos = set()\nitems = {}\nestado = \"FIN\"\nwhile cursor is not None:\n    if cursor in vistos:\n        estado = f\"CICLO {cursor}\"\n        break\n    if cursor not in paginas:\n        estado = f\"FALTA {cursor}\"\n        break\n    vistos.add(cursor)\n    pagina = paginas[cursor]\n    for item in pagina[\"items\"]:\n        items[item[\"id\"]] = item[\"importe\"]\n    cursor = pagina[\"next\"]\nfor ident, importe in sorted(items.items()):\n    print(ident, importe)\nprint(estado)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "b {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}",
            "a {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}",
            "a"
          ],
          "expectedOutput": "a 4\nz 5\nFIN"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "a {\"items\":[],\"next\":\"x\"}",
            "a"
          ],
          "expectedOutput": "FALTA x"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "a {\"items\":[],\"next\":\"b\"}",
            "b {\"items\":[{\"id\":\"x\",\"importe\":2}],\"next\":\"a\"}",
            "a"
          ],
          "expectedOutput": "x 2\nCICLO a"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "inicio"
          ],
          "expectedOutput": "FALTA inicio"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "a {\"items\":[],\"next\":\"a\"}",
            "a"
          ],
          "expectedOutput": "CICLO a"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "a {\"items\":[{\"id\":\"x\",\"importe\":0},{\"id\":\"x\",\"importe\":-1}],\"next\":null}",
            "a"
          ],
          "expectedOutput": "x -1\nFIN"
        }
      ]
    },
    {
      "titulo": "Rutas de una API de disponibilidad",
      "enunciado_html_seguro": "<p>Implementa un enrutador local y devuelve respuestas HTTP simuladas. Las solicitudes inválidas no deben confundirse con recursos ausentes.</p><h3>Contrato</h3><ol><li>Lee N y N líneas id stock, luego M y M solicitudes método URL. IDs alfanuméricos ASCII; stock y cantidades son enteros no negativos.</li><li>Solo coincide la ruta exacta /stock/ID, con ID alfanumérico ASCII. Si la ruta no coincide, responde 404. Para una ruta válida, un método distinto de GET responde 405 antes de buscar el ID.</li><li>La única consulta permitida es cantidad. Si aparece, debe tener exactamente un valor de dígitos ASCII (acepta codificación URL); si falta la clave usa 1. Argumentos extra, duplicados o vacíos reciben 400, antes de comprobar existencia.</li><li>Si el ID no existe responde 404. En otros casos responde 200 seguido de stock y SI o NO dependiendo de si alcanza la cantidad.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>1\nA 3\n5\nGET /stock/A\nGET /stock/A?cantidad=4\nPOST /stock/X\nGET /stock/X?cantidad=\nGET /stock/X</pre><p><strong>Salida</strong></p><pre>200 3 SI\n200 3 NO\n405\n400\n404</pre>",
      "entradaEjemplo": [
        "1",
        "A 3",
        "5",
        "GET /stock/A",
        "GET /stock/A?cantidad=4",
        "POST /stock/X",
        "GET /stock/X?cantidad=",
        "GET /stock/X"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import re\nfrom urllib.parse import urlsplit, parse_qs\n\ninventario = {}\nfor _ in range(int(input())):\n    ident, stock = input().split()\n    inventario[ident] = int(stock)\nfor _ in range(int(input())):\n    metodo, url = input().split()\n    partes = urlsplit(url)\n    match = re.fullmatch(r\"/stock/([A-Za-z0-9]+)\", partes.path)\n    if not match:\n        print(404)\n        continue\n    if metodo != \"GET\":\n        print(405)\n        continue\n    consulta = parse_qs(partes.query, keep_blank_values=True)\n    valores = consulta.get(\"cantidad\", [\"1\"])\n    if consulta.keys() - {\"cantidad\"} or len(valores) != 1 or not re.fullmatch(r\"[0-9]+\", valores[0]):\n        print(400)\n    elif match[1] not in inventario:\n        print(404)\n    else:\n        stock = inventario[match[1]]\n        print(200, stock, \"SI\" if stock >= int(valores[0]) else \"NO\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "A 3",
            "5",
            "GET /stock/A",
            "GET /stock/A?cantidad=4",
            "POST /stock/X",
            "GET /stock/X?cantidad=",
            "GET /stock/X"
          ],
          "expectedOutput": "200 3 SI\n200 3 NO\n405\n400\n404"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "b 0",
            "2",
            "GET /stock/b?cantidad=%30",
            "GET /stock/b"
          ],
          "expectedOutput": "200 0 SI\n200 0 NO"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "X 8",
            "2",
            "GET /stock/X?cantidad=1&cantidad=2",
            "GET /stock/X?otra=2"
          ],
          "expectedOutput": "400\n400"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "2",
            "POST /stock/x/y",
            "GET /stock/"
          ],
          "expectedOutput": "404\n404"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "Z 2",
            "2",
            "GET /stock/Z?cantidad=2",
            "GET /stock/Z?cantidad=-1"
          ],
          "expectedOutput": "200 2 SI\n400"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "X 9",
            "2",
            "GET /stock/X?cantidad=%D9%A1",
            "GET /stock/X?cantidad=9"
          ],
          "expectedOutput": "400\n200 9 SI"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Enlace de consulta",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un texto y un número entero positivo de página en líneas separadas.</li><li>Construye la consulta con urllib.parse.urlencode, en orden q, page. Imprime la ruta /buscar? seguida de la consulta.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>luz azul\n2</pre><p><strong>Salida esperada</strong></p><pre>/buscar?q=luz+azul&amp;page=2</pre>",
        "entradaEjemplo": [
          "luz azul",
          "2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom urllib.parse import urlencode\n\nconsulta = input()\npagina = int(input())\nprint('/buscar?' + urlencode({'q': consulta, 'page': pagina}))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "luz azul",
              "2"
            ],
            "expectedOutput": "/buscar?q=luz+azul&page=2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a&b",
              "5"
            ],
            "expectedOutput": "/buscar?q=a%26b&page=5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "uno/dos",
              "10"
            ],
            "expectedOutput": "/buscar?q=uno%2Fdos&page=10"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "1"
            ],
            "expectedOutput": "/buscar?q=&page=1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "café",
              "1"
            ],
            "expectedOutput": "/buscar?q=caf%C3%A9&page=1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "+",
              "3"
            ],
            "expectedOutput": "/buscar?q=%2B&page=3"
          }
        ]
      },
      {
        "titulo": "Resumen de respuesta HTTP",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee el código entero de estado y el cuerpo en JSON, uno por línea.</li><li>Para estados entre 200 y 299 lee el campo items, una lista, e imprime OK y su largo separados por un espacio.</li><li>Para otros estados imprime ERROR y el código.</li><li>Si el estado es exitoso pero el cuerpo no es JSON válido, imprime INVALIDO.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>200\n{\"items\":[1,2]}</pre><p><strong>Salida esperada</strong></p><pre>OK 2</pre>",
        "entradaEjemplo": [
          "200",
          "{\"items\":[1,2]}"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\nestado = int(input())\ncuerpo = input()\nif not 200 <= estado <= 299:\n    print('ERROR', estado)\nelse:\n    try:\n        datos = json.loads(cuerpo)\n        print('OK', len(datos['items']))\n    except json.JSONDecodeError:\n        print('INVALIDO')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "200",
              "{\"items\":[1,2]}"
            ],
            "expectedOutput": "OK 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "404",
              "{}"
            ],
            "expectedOutput": "ERROR 404"
          },
          {
            "tipo": "normal",
            "inputs": [
              "201",
              "{\"items\":[\"x\"]}"
            ],
            "expectedOutput": "OK 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "299",
              "{\"items\":[]}"
            ],
            "expectedOutput": "OK 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "300",
              "{"
            ],
            "expectedOutput": "ERROR 300"
          },
          {
            "tipo": "borde",
            "inputs": [
              "200",
              "{"
            ],
            "expectedOutput": "INVALIDO"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Consumir páginas de una API sin repetir cursores",
        "enunciado_html_seguro": "<p>Los resultados de una API están dados como respuestas JSON locales. El cliente debe recorrer el encadenamiento, respetar revisiones y detectar un bucle de paginación.</p><h3>Contrato</h3><ol><li>Lee N seguido de N líneas cursor y objeto JSON separados por un espacio. Los cursores son únicos. Cada objeto tiene items (lista de objetos con id e importe) y next (cursor o null). Después lee cursor inicial.</li><li>Sigue next y procesa cada página una sola vez. Si un cursor falta, termina con FALTA cursor. Si se repite, termina con CICLO cursor. Con null termina con FIN. Nunca uses red.</li><li>Una aparición posterior del mismo id revisa su importe. Imprime los ítems por id ascendente (ids de texto), cada id y su importe, y en la última línea el motivo de término.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nb {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}\na {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}\na</pre><p><strong>Salida</strong></p><pre>a 4\nz 5\nFIN</pre>",
        "entradaEjemplo": [
          "2",
          "b {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}",
          "a {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}",
          "a"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import json\n\npaginas = {}\nfor _ in range(int(input())):\n    cursor, contenido = input().split(\" \", 1)\n    paginas[cursor] = json.loads(contenido)\ncursor = input()\nvistos = set()\nitems = {}\nestado = \"FIN\"\nwhile cursor is not None:\n    if cursor in vistos:\n        estado = f\"CICLO {cursor}\"\n        break\n    if cursor not in paginas:\n        estado = f\"FALTA {cursor}\"\n        break\n    vistos.add(cursor)\n    pagina = paginas[cursor]\n    for item in pagina[\"items\"]:\n        items[item[\"id\"]] = item[\"importe\"]\n    cursor = pagina[\"next\"]\nfor ident, importe in sorted(items.items()):\n    print(ident, importe)\nprint(estado)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "b {\"items\":[{\"id\":\"z\",\"importe\":5},{\"id\":\"a\",\"importe\":4}],\"next\":null}",
              "a {\"items\":[{\"id\":\"a\",\"importe\":1}],\"next\":\"b\"}",
              "a"
            ],
            "expectedOutput": "a 4\nz 5\nFIN"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "a {\"items\":[],\"next\":\"x\"}",
              "a"
            ],
            "expectedOutput": "FALTA x"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "a {\"items\":[],\"next\":\"b\"}",
              "b {\"items\":[{\"id\":\"x\",\"importe\":2}],\"next\":\"a\"}",
              "a"
            ],
            "expectedOutput": "x 2\nCICLO a"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "inicio"
            ],
            "expectedOutput": "FALTA inicio"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "a {\"items\":[],\"next\":\"a\"}",
              "a"
            ],
            "expectedOutput": "CICLO a"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "a {\"items\":[{\"id\":\"x\",\"importe\":0},{\"id\":\"x\",\"importe\":-1}],\"next\":null}",
              "a"
            ],
            "expectedOutput": "x -1\nFIN"
          }
        ]
      },
      {
        "titulo": "Rutas de una API de disponibilidad",
        "enunciado_html_seguro": "<p>Implementa un enrutador local y devuelve respuestas HTTP simuladas. Las solicitudes inválidas no deben confundirse con recursos ausentes.</p><h3>Contrato</h3><ol><li>Lee N y N líneas id stock, luego M y M solicitudes método URL. IDs alfanuméricos ASCII; stock y cantidades son enteros no negativos.</li><li>Solo coincide la ruta exacta /stock/ID, con ID alfanumérico ASCII. Si la ruta no coincide, responde 404. Para una ruta válida, un método distinto de GET responde 405 antes de buscar el ID.</li><li>La única consulta permitida es cantidad. Si aparece, debe tener exactamente un valor de dígitos ASCII (acepta codificación URL); si falta la clave usa 1. Argumentos extra, duplicados o vacíos reciben 400, antes de comprobar existencia.</li><li>Si el ID no existe responde 404. En otros casos responde 200 seguido de stock y SI o NO dependiendo de si alcanza la cantidad.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>1\nA 3\n5\nGET /stock/A\nGET /stock/A?cantidad=4\nPOST /stock/X\nGET /stock/X?cantidad=\nGET /stock/X</pre><p><strong>Salida</strong></p><pre>200 3 SI\n200 3 NO\n405\n400\n404</pre>",
        "entradaEjemplo": [
          "1",
          "A 3",
          "5",
          "GET /stock/A",
          "GET /stock/A?cantidad=4",
          "POST /stock/X",
          "GET /stock/X?cantidad=",
          "GET /stock/X"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import re\nfrom urllib.parse import urlsplit, parse_qs\n\ninventario = {}\nfor _ in range(int(input())):\n    ident, stock = input().split()\n    inventario[ident] = int(stock)\nfor _ in range(int(input())):\n    metodo, url = input().split()\n    partes = urlsplit(url)\n    match = re.fullmatch(r\"/stock/([A-Za-z0-9]+)\", partes.path)\n    if not match:\n        print(404)\n        continue\n    if metodo != \"GET\":\n        print(405)\n        continue\n    consulta = parse_qs(partes.query, keep_blank_values=True)\n    valores = consulta.get(\"cantidad\", [\"1\"])\n    if consulta.keys() - {\"cantidad\"} or len(valores) != 1 or not re.fullmatch(r\"[0-9]+\", valores[0]):\n        print(400)\n    elif match[1] not in inventario:\n        print(404)\n    else:\n        stock = inventario[match[1]]\n        print(200, stock, \"SI\" if stock >= int(valores[0]) else \"NO\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A 3",
              "5",
              "GET /stock/A",
              "GET /stock/A?cantidad=4",
              "POST /stock/X",
              "GET /stock/X?cantidad=",
              "GET /stock/X"
            ],
            "expectedOutput": "200 3 SI\n200 3 NO\n405\n400\n404"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "b 0",
              "2",
              "GET /stock/b?cantidad=%30",
              "GET /stock/b"
            ],
            "expectedOutput": "200 0 SI\n200 0 NO"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "X 8",
              "2",
              "GET /stock/X?cantidad=1&cantidad=2",
              "GET /stock/X?otra=2"
            ],
            "expectedOutput": "400\n400"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "2",
              "POST /stock/x/y",
              "GET /stock/"
            ],
            "expectedOutput": "404\n404"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "Z 2",
              "2",
              "GET /stock/Z?cantidad=2",
              "GET /stock/Z?cantidad=-1"
            ],
            "expectedOutput": "200 2 SI\n400"
          }
        ]
      }
    ]
  },
  "revision": 3
};
