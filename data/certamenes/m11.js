export default {
  "moduleId": "m11",
  "titulo": "Certamen 11 · Python pythónico",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Python pythónico. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué combina zip?",
          "respuesta": "Los elementos que ocupan la misma posición en dos o más iterables."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Cómo haces que enumerate empiece en uno?",
          "respuesta": "Pasando 1 como segundo argumento."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué combina zip?",
          "respuesta": "Los elementos que ocupan la misma posición en dos o más iterables."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: zip rellena automáticamente las entradas faltantes.",
          "respuesta": "Falso. Normalmente se detiene al agotar el iterable más corto."
        },
        {
          "pregunta": "¿Cómo haces que enumerate empiece en uno?",
          "respuesta": "Pasando 1 como segundo argumento."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Con una comprensión toma los valores positivos de [-1, 4, 0, 9] e imprime los resultados en una línea separados por espacios.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "4 9"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Corregir lecturas meteorológicas",
      "enunciado_html_seguro": "<p>Varias estaciones publican lecturas y revisiones. Produce un ranking reproducible a partir de datos con días descartados.</p><h3>Contrato</h3><ol><li>Lee N seguido de N líneas estación día lectura. En cada par estación/día gana la última lectura, incluso si es NA (dato descartado).</li><li>Por estación, calcula la suma y el número de lecturas válidas; excluye las estaciones sin datos válidos.</li><li>Ordena por promedio descendente, luego cantidad descendente y luego nombre ascendente. Imprime nombre suma cantidad por estación. Si no hay ninguna, imprime SIN DATOS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nB d1 4\nB d2 8\nA d1 6\nA d2 NA\nB d1 4\nC d1 9</pre><p><strong>Salida</strong></p><pre>C 9 1\nB 12 2\nA 6 1</pre>",
      "entradaEjemplo": [
        "6",
        "B d1 4",
        "B d2 8",
        "A d1 6",
        "A d2 NA",
        "B d1 4",
        "C d1 9"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "ultimas = {}\nfor _ in range(int(input())):\n    estacion, dia, lectura = input().split()\n    ultimas[estacion, dia] = lectura\nnombres = {nombre for nombre, _ in ultimas}\nresumen = []\nfor nombre in nombres:\n    valores = [int(v) for (e, _), v in ultimas.items() if e == nombre and v != \"NA\"]\n    if valores:\n        resumen.append((nombre, sum(valores), len(valores)))\nfor nombre, total, n in sorted(resumen, key=lambda r: (-r[1] / r[2], -r[2], r[0])):\n    print(nombre, total, n)\nif not resumen:\n    print(\"SIN DATOS\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "6",
            "B d1 4",
            "B d2 8",
            "A d1 6",
            "A d2 NA",
            "B d1 4",
            "C d1 9"
          ],
          "expectedOutput": "C 9 1\nB 12 2\nA 6 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "B d1 2",
            "A d1 2",
            "C d1 3"
          ],
          "expectedOutput": "C 3 1\nA 2 1\nB 2 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "A d1 10",
            "A d1 NA",
            "B d1 -2"
          ],
          "expectedOutput": "B -2 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "SIN DATOS"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "A d1 5",
            "A d1 NA"
          ],
          "expectedOutput": "SIN DATOS"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "A d1 -1",
            "A d2 -2",
            "B d1 -1",
            "C d1 0"
          ],
          "expectedOutput": "C 0 1\nB -1 1\nA -3 2"
        }
      ]
    },
    {
      "titulo": "Cruce de órdenes y comprobantes",
      "enunciado_html_seguro": "<p>Cruza dos extractos. Solo la última corrección vigente de cada pedido cuenta, y un pago marcado ANULADO elimina un comprobante anterior.</p><h3>Contrato</h3><ol><li>Lee N y las N órdenes código cliente importe. La última orden de un código sustituye al cliente y al importe anteriores.</li><li>Lee M y M comprobantes código valor, entero o ANULADO. La última anotación gana. Los códigos sin orden se contabilizan aparte si su comprobante sigue vigente.</li><li>Para cada cliente suma importes esperados de sus órdenes y pagos vigentes asociados (0 si falta). Emite solo clientes con diferencia, ordenados por magnitud de la diferencia descendente y después por nombre ascendente.</li><li>Por cliente imprime nombre esperado pagado. Al final imprime HUERFANOS seguido por la cantidad de comprobantes vigentes que no tienen una orden.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\np Ana 10\nq Ana 30\np Leo 20\n4\np 20\nq 10\nx 8\nq ANULADO</pre><p><strong>Salida</strong></p><pre>Ana 30 0\nHUERFANOS 1</pre>",
      "entradaEjemplo": [
        "3",
        "p Ana 10",
        "q Ana 30",
        "p Leo 20",
        "4",
        "p 20",
        "q 10",
        "x 8",
        "q ANULADO"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "ordenes = {}\nfor _ in range(int(input())):\n    codigo, cliente, importe = input().split()\n    ordenes[codigo] = (cliente, int(importe))\ncomprobantes = {}\nfor _ in range(int(input())):\n    codigo, valor = input().split()\n    comprobantes[codigo] = valor\npagos = {c: int(v) for c, v in comprobantes.items() if v != \"ANULADO\"}\nclientes = {}\nfor codigo, (cliente, importe) in ordenes.items():\n    esperado, pagado = clientes.get(cliente, (0, 0))\n    clientes[cliente] = esperado + importe, pagado + pagos.get(codigo, 0)\nfor nombre, (esperado, pagado) in sorted(clientes.items(), key=lambda par: (-abs(par[1][0] - par[1][1]), par[0])):\n    if esperado != pagado:\n        print(nombre, esperado, pagado)\nprint(\"HUERFANOS\", len(pagos.keys() - ordenes.keys()))\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "p Ana 10",
            "q Ana 30",
            "p Leo 20",
            "4",
            "p 20",
            "q 10",
            "x 8",
            "q ANULADO"
          ],
          "expectedOutput": "Ana 30 0\nHUERFANOS 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "p Zoe 5",
            "q Ana 5",
            "0"
          ],
          "expectedOutput": "Ana 5 0\nZoe 5 0\nHUERFANOS 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "p Ana 5",
            "2",
            "p 4",
            "p 5"
          ],
          "expectedOutput": "HUERFANOS 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "2",
            "x 8",
            "y 4"
          ],
          "expectedOutput": "HUERFANOS 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "p Ana 9",
            "3",
            "x 1",
            "x ANULADO",
            "y 7"
          ],
          "expectedOutput": "Ana 9 0\nHUERFANOS 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "p Ana 12",
            "q Ana 8",
            "r Leo 10",
            "s Vera 8",
            "7",
            "p 5",
            "q 15",
            "r 30",
            "s 3",
            "x 9",
            "y 8",
            "z 7"
          ],
          "expectedOutput": "Leo 10 30\nVera 8 3\nHUERFANOS 3"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "p Ana 10",
            "q Leo 10",
            "2",
            "p 30",
            "q 5"
          ],
          "expectedOutput": "Ana 10 30\nLeo 10 5\nHUERFANOS 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Pares con unidades",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee enteros separados por espacios.</li><li>Con una comprensión conserva los pares y conviértelos a centímetros multiplicando por 100.</li><li>Imprime los valores separados por espacios.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3 2 1 8</pre><p><strong>Salida esperada</strong></p><pre>200 800</pre>",
        "entradaEjemplo": [
          "3 2 1 8"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nenteros = [int(x) for x in input().split()]\npares_cm = [str(n * 100) for n in enteros if n % 2 == 0]\nprint(' '.join(pares_cm))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3 2 1 8"
            ],
            "expectedOutput": "200 800"
          },
          {
            "tipo": "normal",
            "inputs": [
              "14 9 6"
            ],
            "expectedOutput": "1400 600"
          },
          {
            "tipo": "normal",
            "inputs": [
              "-2 -3 4"
            ],
            "expectedOutput": "-200 400"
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
              "0"
            ],
            "expectedOutput": "0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3"
            ],
            "expectedOutput": ""
          }
        ]
      },
      {
        "titulo": "Informe de grupos alineados",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea con nombres y otra con cantidades enteras.</li><li>Ambas contienen la misma cantidad de campos.</li><li>Usa zip y enumera las filas desde uno.</li><li>Omite cantidad cero sin cambiar la numeración.</li><li>Imprime número:nombre=cantidad.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>ana teo eli\n2 0 5</pre><p><strong>Salida esperada</strong></p><pre>1:ana=2\n3:eli=5</pre>",
        "entradaEjemplo": [
          "ana teo eli",
          "2 0 5"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nnombres = input().split()\nunidades = [int(x) for x in input().split()]\nfor i, (nombre, unidad) in enumerate(zip(nombres, unidades), 1):\n    if unidad != 0:\n        print(f'{i}:{nombre}={unidad}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "ana teo eli",
              "2 0 5"
            ],
            "expectedOutput": "1:ana=2\n3:eli=5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a b",
              "-1 7"
            ],
            "expectedOutput": "1:a=-1\n2:b=7"
          },
          {
            "tipo": "normal",
            "inputs": [
              "x y z",
              "1 2 3"
            ],
            "expectedOutput": "1:x=1\n2:y=2\n3:z=3"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "d e",
              "0 0"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "z",
              "0"
            ],
            "expectedOutput": ""
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Corregir lecturas meteorológicas",
        "enunciado_html_seguro": "<p>Varias estaciones publican lecturas y revisiones. Produce un ranking reproducible a partir de datos con días descartados.</p><h3>Contrato</h3><ol><li>Lee N seguido de N líneas estación día lectura. En cada par estación/día gana la última lectura, incluso si es NA (dato descartado).</li><li>Por estación, calcula la suma y el número de lecturas válidas; excluye las estaciones sin datos válidos.</li><li>Ordena por promedio descendente, luego cantidad descendente y luego nombre ascendente. Imprime nombre suma cantidad por estación. Si no hay ninguna, imprime SIN DATOS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nB d1 4\nB d2 8\nA d1 6\nA d2 NA\nB d1 4\nC d1 9</pre><p><strong>Salida</strong></p><pre>C 9 1\nB 12 2\nA 6 1</pre>",
        "entradaEjemplo": [
          "6",
          "B d1 4",
          "B d2 8",
          "A d1 6",
          "A d2 NA",
          "B d1 4",
          "C d1 9"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "ultimas = {}\nfor _ in range(int(input())):\n    estacion, dia, lectura = input().split()\n    ultimas[estacion, dia] = lectura\nnombres = {nombre for nombre, _ in ultimas}\nresumen = []\nfor nombre in nombres:\n    valores = [int(v) for (e, _), v in ultimas.items() if e == nombre and v != \"NA\"]\n    if valores:\n        resumen.append((nombre, sum(valores), len(valores)))\nfor nombre, total, n in sorted(resumen, key=lambda r: (-r[1] / r[2], -r[2], r[0])):\n    print(nombre, total, n)\nif not resumen:\n    print(\"SIN DATOS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "B d1 4",
              "B d2 8",
              "A d1 6",
              "A d2 NA",
              "B d1 4",
              "C d1 9"
            ],
            "expectedOutput": "C 9 1\nB 12 2\nA 6 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "B d1 2",
              "A d1 2",
              "C d1 3"
            ],
            "expectedOutput": "C 3 1\nA 2 1\nB 2 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A d1 10",
              "A d1 NA",
              "B d1 -2"
            ],
            "expectedOutput": "B -2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 5",
              "A d1 NA"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "A d1 -1",
              "A d2 -2",
              "B d1 -1",
              "C d1 0"
            ],
            "expectedOutput": "C 0 1\nB -1 1\nA -3 2"
          }
        ]
      },
      {
        "titulo": "Cruce de órdenes y comprobantes",
        "enunciado_html_seguro": "<p>Cruza dos extractos. Solo la última corrección vigente de cada pedido cuenta, y un pago marcado ANULADO elimina un comprobante anterior.</p><h3>Contrato</h3><ol><li>Lee N y las N órdenes código cliente importe. La última orden de un código sustituye al cliente y al importe anteriores.</li><li>Lee M y M comprobantes código valor, entero o ANULADO. La última anotación gana. Los códigos sin orden se contabilizan aparte si su comprobante sigue vigente.</li><li>Para cada cliente suma importes esperados de sus órdenes y pagos vigentes asociados (0 si falta). Emite solo clientes con diferencia, ordenados por magnitud de la diferencia descendente y después por nombre ascendente.</li><li>Por cliente imprime nombre esperado pagado. Al final imprime HUERFANOS seguido por la cantidad de comprobantes vigentes que no tienen una orden.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\np Ana 10\nq Ana 30\np Leo 20\n4\np 20\nq 10\nx 8\nq ANULADO</pre><p><strong>Salida</strong></p><pre>Ana 30 0\nHUERFANOS 1</pre>",
        "entradaEjemplo": [
          "3",
          "p Ana 10",
          "q Ana 30",
          "p Leo 20",
          "4",
          "p 20",
          "q 10",
          "x 8",
          "q ANULADO"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "ordenes = {}\nfor _ in range(int(input())):\n    codigo, cliente, importe = input().split()\n    ordenes[codigo] = (cliente, int(importe))\ncomprobantes = {}\nfor _ in range(int(input())):\n    codigo, valor = input().split()\n    comprobantes[codigo] = valor\npagos = {c: int(v) for c, v in comprobantes.items() if v != \"ANULADO\"}\nclientes = {}\nfor codigo, (cliente, importe) in ordenes.items():\n    esperado, pagado = clientes.get(cliente, (0, 0))\n    clientes[cliente] = esperado + importe, pagado + pagos.get(codigo, 0)\nfor nombre, (esperado, pagado) in sorted(clientes.items(), key=lambda par: (-abs(par[1][0] - par[1][1]), par[0])):\n    if esperado != pagado:\n        print(nombre, esperado, pagado)\nprint(\"HUERFANOS\", len(pagos.keys() - ordenes.keys()))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "p Ana 10",
              "q Ana 30",
              "p Leo 20",
              "4",
              "p 20",
              "q 10",
              "x 8",
              "q ANULADO"
            ],
            "expectedOutput": "Ana 30 0\nHUERFANOS 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "p Zoe 5",
              "q Ana 5",
              "0"
            ],
            "expectedOutput": "Ana 5 0\nZoe 5 0\nHUERFANOS 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "p Ana 5",
              "2",
              "p 4",
              "p 5"
            ],
            "expectedOutput": "HUERFANOS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": "HUERFANOS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "2",
              "x 1",
              "x ANULADO"
            ],
            "expectedOutput": "HUERFANOS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "p Ana 12",
              "q Ana 8",
              "2",
              "p 5",
              "q 15"
            ],
            "expectedOutput": "HUERFANOS 0"
          }
        ]
      }
    ],
    "3": [
      {
        "titulo": "Corregir lecturas meteorológicas",
        "enunciado_html_seguro": "<p>Varias estaciones publican lecturas y revisiones. Produce un ranking reproducible a partir de datos con días descartados.</p><h3>Contrato</h3><ol><li>Lee N seguido de N líneas estación día lectura. En cada par estación/día gana la última lectura, incluso si es NA (dato descartado).</li><li>Por estación, calcula la suma y el número de lecturas válidas; excluye las estaciones sin datos válidos.</li><li>Ordena por promedio descendente, luego cantidad descendente y luego nombre ascendente. Imprime nombre suma cantidad por estación. Si no hay ninguna, imprime SIN DATOS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nB d1 4\nB d2 8\nA d1 6\nA d2 NA\nB d1 4\nC d1 9</pre><p><strong>Salida</strong></p><pre>C 9 1\nB 12 2\nA 6 1</pre>",
        "entradaEjemplo": [
          "6",
          "B d1 4",
          "B d2 8",
          "A d1 6",
          "A d2 NA",
          "B d1 4",
          "C d1 9"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "ultimas = {}\nfor _ in range(int(input())):\n    estacion, dia, lectura = input().split()\n    ultimas[estacion, dia] = lectura\nnombres = {nombre for nombre, _ in ultimas}\nresumen = []\nfor nombre in nombres:\n    valores = [int(v) for (e, _), v in ultimas.items() if e == nombre and v != \"NA\"]\n    if valores:\n        resumen.append((nombre, sum(valores), len(valores)))\nfor nombre, total, n in sorted(resumen, key=lambda r: (-r[1] / r[2], -r[2], r[0])):\n    print(nombre, total, n)\nif not resumen:\n    print(\"SIN DATOS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "B d1 4",
              "B d2 8",
              "A d1 6",
              "A d2 NA",
              "B d1 4",
              "C d1 9"
            ],
            "expectedOutput": "C 9 1\nB 12 2\nA 6 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "B d1 2",
              "A d1 2",
              "C d1 3"
            ],
            "expectedOutput": "C 3 1\nA 2 1\nB 2 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A d1 10",
              "A d1 NA",
              "B d1 -2"
            ],
            "expectedOutput": "B -2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 5",
              "A d1 NA"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "A d1 -1",
              "A d2 -2",
              "B d1 -1",
              "C d1 0"
            ],
            "expectedOutput": "C 0 1\nB -1 1\nA -3 2"
          }
        ]
      },
      {
        "titulo": "Cruce de órdenes y comprobantes",
        "enunciado_html_seguro": "<p>Cruza dos extractos. Solo la última corrección vigente de cada pedido cuenta, y un pago marcado ANULADO elimina un comprobante anterior.</p><h3>Contrato</h3><ol><li>Lee N y las N órdenes código cliente importe. La última orden de un código sustituye al cliente y al importe anteriores.</li><li>Lee M y M comprobantes código valor, entero o ANULADO. La última anotación gana. Los códigos sin orden se contabilizan aparte si su comprobante sigue vigente.</li><li>Para cada cliente suma importes esperados de sus órdenes y pagos vigentes asociados (0 si falta). Emite solo clientes con diferencia, ordenados por magnitud de la diferencia descendente y después por nombre ascendente.</li><li>Por cliente imprime nombre esperado pagado. Al final imprime HUERFANOS seguido por la cantidad de comprobantes vigentes que no tienen una orden.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\np Ana 10\nq Ana 30\np Leo 20\n4\np 20\nq 10\nx 8\nq ANULADO</pre><p><strong>Salida</strong></p><pre>Ana 30 0\nHUERFANOS 1</pre>",
        "entradaEjemplo": [
          "3",
          "p Ana 10",
          "q Ana 30",
          "p Leo 20",
          "4",
          "p 20",
          "q 10",
          "x 8",
          "q ANULADO"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "ordenes = {}\nfor _ in range(int(input())):\n    codigo, cliente, importe = input().split()\n    ordenes[codigo] = (cliente, int(importe))\ncomprobantes = {}\nfor _ in range(int(input())):\n    codigo, valor = input().split()\n    comprobantes[codigo] = valor\npagos = {c: int(v) for c, v in comprobantes.items() if v != \"ANULADO\"}\nclientes = {}\nfor codigo, (cliente, importe) in ordenes.items():\n    esperado, pagado = clientes.get(cliente, (0, 0))\n    clientes[cliente] = esperado + importe, pagado + pagos.get(codigo, 0)\nfor nombre, (esperado, pagado) in sorted(clientes.items(), key=lambda par: (-abs(par[1][0] - par[1][1]), par[0])):\n    if esperado != pagado:\n        print(nombre, esperado, pagado)\nprint(\"HUERFANOS\", len(pagos.keys() - ordenes.keys()))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "p Ana 10",
              "q Ana 30",
              "p Leo 20",
              "4",
              "p 20",
              "q 10",
              "x 8",
              "q ANULADO"
            ],
            "expectedOutput": "Ana 30 0\nHUERFANOS 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "p Zoe 5",
              "q Ana 5",
              "0"
            ],
            "expectedOutput": "Ana 5 0\nZoe 5 0\nHUERFANOS 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "p Ana 5",
              "2",
              "p 4",
              "p 5"
            ],
            "expectedOutput": "HUERFANOS 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "2",
              "x 8",
              "y 4"
            ],
            "expectedOutput": "HUERFANOS 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "p Ana 9",
              "3",
              "x 1",
              "x ANULADO",
              "y 7"
            ],
            "expectedOutput": "Ana 9 0\nHUERFANOS 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "p Ana 12",
              "q Ana 8",
              "r Leo 10",
              "s Vera 8",
              "7",
              "p 5",
              "q 15",
              "r 30",
              "s 3",
              "x 9",
              "y 8",
              "z 7"
            ],
            "expectedOutput": "Leo 10 30\nVera 8 3\nHUERFANOS 3"
          }
        ]
      }
    ]
  },
  "revision": 4
};
