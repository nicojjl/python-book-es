export default {
  "moduleId": "mdatos",
  "titulo": "Certamen · Procesamiento de datos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Procesamiento de datos. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cómo se calcula la mediana si hay dos valores centrales?",
          "respuesta": "Con el promedio de esos dos valores."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Por qué construir Decimal desde el texto original?",
          "respuesta": "Así se conserva el valor decimal introducido sin conversión previa a float."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cómo se calcula la mediana si hay dos valores centrales?",
          "respuesta": "Con el promedio de esos dos valores."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: 0.10 y 0.20 se pueden sumar exactamente como objetos Decimal.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Por qué construir Decimal desde el texto original?",
          "respuesta": "Así se conserva el valor decimal introducido sin conversión previa a float."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Suma Decimal('0.05') y Decimal('0.19'), y muestra el resultado con dos decimales.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "0.24"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Comparar series incompletas de consumo",
      "enunciado_html_seguro": "<p>Depura lecturas repetidas y compara estaciones solo sobre los días que ambas midieron. Así una falta de datos nunca equivale a cero.</p><h3>Contrato</h3><ol><li>Lee N y N líneas estación día consumo. Estación es A o B; consumo es un entero o NA. Para cada estación y día gana el último valor, incluso NA.</li><li>Calcula días con lecturas válidas de A y B y los días comunes. Si no hay días comunes, imprime SIN CRUCE seguido de los dos conteos.</li><li>Si hay días comunes imprime los dos conteos, cantidad de días comunes y suma de diferencias A menos B. En una segunda línea imprime el día con mayor diferencia absoluta, desempata por orden lexicográfico del identificador del día (por ejemplo, d10 antes de d2).</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>7\nA d1 5\nB d1 3\nA d2 0\nB d2 7\nB d3 8\nA d3 2\nA d3 NA</pre><p><strong>Salida</strong></p><pre>2 3 2 -5\nd2</pre>",
      "entradaEjemplo": [
        "7",
        "A d1 5",
        "B d1 3",
        "A d2 0",
        "B d2 7",
        "B d3 8",
        "A d3 2",
        "A d3 NA"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "series = {\"A\": {}, \"B\": {}}\nfor _ in range(int(input())):\n    estacion, dia, valor = input().split()\n    series[estacion][dia] = None if valor == \"NA\" else int(valor)\na, b = ({dia: valor for dia, valor in series[e].items() if valor is not None} for e in \"AB\")\ndias = a.keys() & b.keys()\nif not dias:\n    print(\"SIN CRUCE\", len(a), len(b))\nelse:\n    brechas = {dia: a[dia] - b[dia] for dia in dias}\n    print(len(a), len(b), len(dias), sum(brechas.values()))\n    print(min(dias, key=lambda dia: (-abs(brechas[dia]), dia)))\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "7",
            "A d1 5",
            "B d1 3",
            "A d2 0",
            "B d2 7",
            "B d3 8",
            "A d3 2",
            "A d3 NA"
          ],
          "expectedOutput": "2 3 2 -5\nd2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "A d1 1",
            "B d1 0",
            "A d2 0",
            "B d2 1"
          ],
          "expectedOutput": "2 2 2 0\nd1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "A d1 9",
            "A d1 NA",
            "B d1 8"
          ],
          "expectedOutput": "SIN CRUCE 0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "SIN CRUCE 0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "A d1 0",
            "B d1 0"
          ],
          "expectedOutput": "1 1 1 0\nd1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "A d1 5",
            "B d2 10"
          ],
          "expectedOutput": "SIN CRUCE 1 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "A d2 3",
            "A d10 0",
            "B d2 0",
            "B d10 3"
          ],
          "expectedOutput": "2 2 2 0\nd10"
        }
      ]
    },
    {
      "titulo": "Comparar calidad de lotes por línea de producción",
      "enunciado_html_seguro": "<p>Arma un reporte por línea de producción a partir de registros CSV. Excluye lotes anulados y distingue cantidad de fallos de tasa de fallos.</p><h3>Contrato</h3><ol><li>Lee N y N líneas CSV con línea,lote,revisadas,fallidas. La línea y el lote son texto sin |. Usa csv para admitir comas entre comillas. La última fila de línea y lote gana.</li><li>Un lote con 0 revisadas y 0 fallidas se anula. En otros lotes, 0 ≤ fallidas ≤ revisadas. Excluye líneas que quedan sin revisadas.</li><li>Suma revisadas y fallidas por línea. Ordena por tasa fallidas/revisadas descendente, luego revisadas descendente, luego nombre ascendente. Imprime línea|revisadas|fallidas, o SIN DATOS si no quedan líneas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nA,x,10,1\nA,y,10,8\nB,x,4,2\nA,y,10,4\nC,x,3,3\nC,x,0,0</pre><p><strong>Salida</strong></p><pre>B|4|2\nA|20|5</pre>",
      "entradaEjemplo": [
        "6",
        "A,x,10,1",
        "A,y,10,8",
        "B,x,4,2",
        "A,y,10,4",
        "C,x,3,3",
        "C,x,0,0"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import csv\nfrom fractions import Fraction\n\nultimos = {}\nfor _ in range(int(input())):\n    linea, lote, n, f = next(csv.reader([input()]))\n    ultimos[linea, lote] = int(n), int(f)\nresumen = {}\nfor (linea, _), (n, f) in ultimos.items():\n    if n:\n        anteriores, fallos = resumen.get(linea, (0, 0))\n        resumen[linea] = anteriores + n, fallos + f\norden = sorted(resumen.items(), key=lambda item: (-Fraction(item[1][1], item[1][0]), -item[1][0], item[0]))\nfor linea, (n, f) in orden:\n    print(linea, n, f, sep=\"|\")\nif not orden:\n    print(\"SIN DATOS\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "6",
            "A,x,10,1",
            "A,y,10,8",
            "B,x,4,2",
            "A,y,10,4",
            "C,x,3,3",
            "C,x,0,0"
          ],
          "expectedOutput": "B|4|2\nA|20|5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A,x,10,2",
            "B,x,15,3"
          ],
          "expectedOutput": "B|15|3\nA|10|2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "B,x,1,1",
            "A,x,1,1"
          ],
          "expectedOutput": "A|1|1\nB|1|1"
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
            "A,x,10,6",
            "A,x,0,0"
          ],
          "expectedOutput": "SIN DATOS"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "\"A, sur\",x,4,0",
            "A,x,2,0"
          ],
          "expectedOutput": "A, sur|4|0\nA|2|0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Mediana de aforo",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea de aforos enteros separados por espacios.</li><li>Calcula la mediana con statistics.</li><li>Imprime una cifra decimal o SIN DATOS si no hay valores.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 5 9</pre><p><strong>Salida esperada</strong></p><pre>5.0</pre>",
        "entradaEjemplo": [
          "2 5 9"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom statistics import median\n\nvalores = [int(x) for x in input().split()]\nprint(f'{median(valores):.1f}' if valores else 'SIN DATOS')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2 5 9"
            ],
            "expectedOutput": "5.0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "8 1 2 5"
            ],
            "expectedOutput": "3.5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 2 2"
            ],
            "expectedOutput": "2.0"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "0.0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2 3"
            ],
            "expectedOutput": "2.5"
          }
        ]
      },
      {
        "titulo": "Balance monetario por rubro",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n líneas CSV con rubro e importe decimal firmado.</li><li>Usa csv y Decimal.</li><li>Suma por rubro e imprime rubro:saldo en orden alfabético, con dos decimales.</li><li>Si el saldo es cero muestra 0.00.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\npapel,0.10\ntinta,2.32\npapel,0.20</pre><p><strong>Salida esperada</strong></p><pre>papel:0.30\ntinta:2.32</pre>",
        "entradaEjemplo": [
          "3",
          "papel,0.10",
          "tinta,2.32",
          "papel,0.20"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\nfrom decimal import Decimal\n\nlineas = [input() for _ in range(int(input()))]\nbalance = {}\nfor rubro, importe in csv.reader(lineas):\n    balance[rubro] = balance.get(rubro, Decimal(0)) + Decimal(importe)\nfor rubro in sorted(balance):\n    saldo = balance[rubro] or Decimal(0)\n    print(f'{rubro}:{saldo:.2f}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "papel,0.10",
              "tinta,2.32",
              "papel,0.20"
            ],
            "expectedOutput": "papel:0.30\ntinta:2.32"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "a,0.99",
              "a,1.01"
            ],
            "expectedOutput": "a:2.00"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "x,-4.25",
              "x,1.75"
            ],
            "expectedOutput": "x:-2.50"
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
              "a,-0.00"
            ],
            "expectedOutput": "a:0.00"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "a,1.20",
              "a,-1.20"
            ],
            "expectedOutput": "a:0.00"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Comparar series incompletas de consumo",
        "enunciado_html_seguro": "<p>Depura lecturas repetidas y compara estaciones solo sobre los días que ambas midieron. Así una falta de datos nunca equivale a cero.</p><h3>Contrato</h3><ol><li>Lee N y N líneas estación día consumo. Estación es A o B; consumo es un entero o NA. Para cada estación y día gana el último valor, incluso NA.</li><li>Calcula días con lecturas válidas de A y B y los días comunes. Si no hay días comunes, imprime SIN CRUCE seguido de los dos conteos.</li><li>Si hay días comunes imprime los dos conteos, cantidad de días comunes y suma de diferencias A menos B. En una segunda línea imprime el día con mayor diferencia absoluta, desempata por día ascendente.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>7\nA d1 5\nB d1 3\nA d2 0\nB d2 7\nB d3 8\nA d3 2\nA d3 NA</pre><p><strong>Salida</strong></p><pre>2 3 2 -5\nd2</pre>",
        "entradaEjemplo": [
          "7",
          "A d1 5",
          "B d1 3",
          "A d2 0",
          "B d2 7",
          "B d3 8",
          "A d3 2",
          "A d3 NA"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "series = {\"A\": {}, \"B\": {}}\nfor _ in range(int(input())):\n    estacion, dia, valor = input().split()\n    series[estacion][dia] = None if valor == \"NA\" else int(valor)\na, b = ({dia: valor for dia, valor in series[e].items() if valor is not None} for e in \"AB\")\ndias = a.keys() & b.keys()\nif not dias:\n    print(\"SIN CRUCE\", len(a), len(b))\nelse:\n    brechas = {dia: a[dia] - b[dia] for dia in dias}\n    print(len(a), len(b), len(dias), sum(brechas.values()))\n    print(min(dias, key=lambda dia: (-abs(brechas[dia]), dia)))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "7",
              "A d1 5",
              "B d1 3",
              "A d2 0",
              "B d2 7",
              "B d3 8",
              "A d3 2",
              "A d3 NA"
            ],
            "expectedOutput": "2 3 2 -5\nd2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "A d1 1",
              "B d1 0",
              "A d2 0",
              "B d2 1"
            ],
            "expectedOutput": "2 2 2 0\nd1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A d1 9",
              "A d1 NA",
              "B d1 8"
            ],
            "expectedOutput": "SIN CRUCE 0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "SIN CRUCE 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 0",
              "B d1 0"
            ],
            "expectedOutput": "1 1 1 0\nd1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 5",
              "B d2 10"
            ],
            "expectedOutput": "SIN CRUCE 1 1"
          }
        ]
      },
      {
        "titulo": "Comparar calidad de lotes por línea de producción",
        "enunciado_html_seguro": "<p>Arma un reporte por línea de producción a partir de registros CSV. Excluye lotes anulados y distingue cantidad de fallos de tasa de fallos.</p><h3>Contrato</h3><ol><li>Lee N y N líneas CSV con línea,lote,revisadas,fallidas. La línea y el lote son texto sin </li><li>. Usa csv para admitir comas entre comillas. La última fila de línea y lote gana.</li><li>Un lote con 0 revisadas y 0 fallidas se anula. En otros lotes, 0 ≤ fallidas ≤ revisadas. Excluye líneas que quedan sin revisadas.</li><li>Suma revisadas y fallidas por línea. Ordena por tasa fallidas/revisadas descendente, luego revisadas descendente, luego nombre ascendente. Imprime línea</li><li>revisadas</li><li>fallidas, o SIN DATOS si no quedan líneas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nA,x,10,1\nA,y,10,8\nB,x,4,2\nA,y,10,4\nC,x,3,3\nC,x,0,0</pre><p><strong>Salida</strong></p><pre>B|4|2\nA|20|5</pre>",
        "entradaEjemplo": [
          "6",
          "A,x,10,1",
          "A,y,10,8",
          "B,x,4,2",
          "A,y,10,4",
          "C,x,3,3",
          "C,x,0,0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import csv\nfrom fractions import Fraction\n\nultimos = {}\nfor _ in range(int(input())):\n    linea, lote, n, f = next(csv.reader([input()]))\n    ultimos[linea, lote] = int(n), int(f)\nresumen = {}\nfor (linea, _), (n, f) in ultimos.items():\n    if n:\n        anteriores, fallos = resumen.get(linea, (0, 0))\n        resumen[linea] = anteriores + n, fallos + f\norden = sorted(resumen.items(), key=lambda item: (-Fraction(item[1][1], item[1][0]), -item[1][0], item[0]))\nfor linea, (n, f) in orden:\n    print(linea, n, f, sep=\"|\")\nif not orden:\n    print(\"SIN DATOS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "A,x,10,1",
              "A,y,10,8",
              "B,x,4,2",
              "A,y,10,4",
              "C,x,3,3",
              "C,x,0,0"
            ],
            "expectedOutput": "B|4|2\nA|20|5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A,x,10,2",
              "B,x,15,3"
            ],
            "expectedOutput": "B|15|3\nA|10|2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B,x,1,1",
              "A,x,1,1"
            ],
            "expectedOutput": "A|1|1\nB|1|1"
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
              "A,x,10,6",
              "A,x,0,0"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "\"A, sur\",x,4,0",
              "A,x,2,0"
            ],
            "expectedOutput": "A, sur|4|0\nA|2|0"
          }
        ]
      }
    ],
    "3": [
      {
        "titulo": "Comparar series incompletas de consumo",
        "enunciado_html_seguro": "<p>Depura lecturas repetidas y compara estaciones solo sobre los días que ambas midieron. Así una falta de datos nunca equivale a cero.</p><h3>Contrato</h3><ol><li>Lee N y N líneas estación día consumo. Estación es A o B; consumo es un entero o NA. Para cada estación y día gana el último valor, incluso NA.</li><li>Calcula días con lecturas válidas de A y B y los días comunes. Si no hay días comunes, imprime SIN CRUCE seguido de los dos conteos.</li><li>Si hay días comunes imprime los dos conteos, cantidad de días comunes y suma de diferencias A menos B. En una segunda línea imprime el día con mayor diferencia absoluta, desempata por día ascendente.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>7\nA d1 5\nB d1 3\nA d2 0\nB d2 7\nB d3 8\nA d3 2\nA d3 NA</pre><p><strong>Salida</strong></p><pre>2 3 2 -5\nd2</pre>",
        "entradaEjemplo": [
          "7",
          "A d1 5",
          "B d1 3",
          "A d2 0",
          "B d2 7",
          "B d3 8",
          "A d3 2",
          "A d3 NA"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "series = {\"A\": {}, \"B\": {}}\nfor _ in range(int(input())):\n    estacion, dia, valor = input().split()\n    series[estacion][dia] = None if valor == \"NA\" else int(valor)\na, b = ({dia: valor for dia, valor in series[e].items() if valor is not None} for e in \"AB\")\ndias = a.keys() & b.keys()\nif not dias:\n    print(\"SIN CRUCE\", len(a), len(b))\nelse:\n    brechas = {dia: a[dia] - b[dia] for dia in dias}\n    print(len(a), len(b), len(dias), sum(brechas.values()))\n    print(min(dias, key=lambda dia: (-abs(brechas[dia]), dia)))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "7",
              "A d1 5",
              "B d1 3",
              "A d2 0",
              "B d2 7",
              "B d3 8",
              "A d3 2",
              "A d3 NA"
            ],
            "expectedOutput": "2 3 2 -5\nd2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "A d1 1",
              "B d1 0",
              "A d2 0",
              "B d2 1"
            ],
            "expectedOutput": "2 2 2 0\nd1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A d1 9",
              "A d1 NA",
              "B d1 8"
            ],
            "expectedOutput": "SIN CRUCE 0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "SIN CRUCE 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 0",
              "B d1 0"
            ],
            "expectedOutput": "1 1 1 0\nd1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A d1 5",
              "B d2 10"
            ],
            "expectedOutput": "SIN CRUCE 1 1"
          }
        ]
      },
      {
        "titulo": "Comparar calidad de lotes por línea de producción",
        "enunciado_html_seguro": "<p>Arma un reporte por línea de producción a partir de registros CSV. Excluye lotes anulados y distingue cantidad de fallos de tasa de fallos.</p><h3>Contrato</h3><ol><li>Lee N y N líneas CSV con línea,lote,revisadas,fallidas. La línea y el lote son texto sin |. Usa csv para admitir comas entre comillas. La última fila de línea y lote gana.</li><li>Un lote con 0 revisadas y 0 fallidas se anula. En otros lotes, 0 ≤ fallidas ≤ revisadas. Excluye líneas que quedan sin revisadas.</li><li>Suma revisadas y fallidas por línea. Ordena por tasa fallidas/revisadas descendente, luego revisadas descendente, luego nombre ascendente. Imprime línea|revisadas|fallidas, o SIN DATOS si no quedan líneas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\nA,x,10,1\nA,y,10,8\nB,x,4,2\nA,y,10,4\nC,x,3,3\nC,x,0,0</pre><p><strong>Salida</strong></p><pre>B|4|2\nA|20|5</pre>",
        "entradaEjemplo": [
          "6",
          "A,x,10,1",
          "A,y,10,8",
          "B,x,4,2",
          "A,y,10,4",
          "C,x,3,3",
          "C,x,0,0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import csv\nfrom fractions import Fraction\n\nultimos = {}\nfor _ in range(int(input())):\n    linea, lote, n, f = next(csv.reader([input()]))\n    ultimos[linea, lote] = int(n), int(f)\nresumen = {}\nfor (linea, _), (n, f) in ultimos.items():\n    if n:\n        anteriores, fallos = resumen.get(linea, (0, 0))\n        resumen[linea] = anteriores + n, fallos + f\norden = sorted(resumen.items(), key=lambda item: (-Fraction(item[1][1], item[1][0]), -item[1][0], item[0]))\nfor linea, (n, f) in orden:\n    print(linea, n, f, sep=\"|\")\nif not orden:\n    print(\"SIN DATOS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "A,x,10,1",
              "A,y,10,8",
              "B,x,4,2",
              "A,y,10,4",
              "C,x,3,3",
              "C,x,0,0"
            ],
            "expectedOutput": "B|4|2\nA|20|5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A,x,10,2",
              "B,x,15,3"
            ],
            "expectedOutput": "B|15|3\nA|10|2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B,x,1,1",
              "A,x,1,1"
            ],
            "expectedOutput": "A|1|1\nB|1|1"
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
              "A,x,10,6",
              "A,x,0,0"
            ],
            "expectedOutput": "SIN DATOS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "\"A, sur\",x,4,0",
              "A,x,2,0"
            ],
            "expectedOutput": "A, sur|4|0\nA|2|0"
          }
        ]
      }
    ]
  },
  "revision": 4
};
