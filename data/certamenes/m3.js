export default {
  "moduleId": "m3",
  "titulo": "Certamen 3 · Bucles, rangos y tuplas",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Bucles, rangos y tuplas. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué significa que el límite superior de range sea excluido?",
          "respuesta": "Ese límite no se genera."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué imprime list(range(2, 8, 3))?",
          "respuesta": "[2, 5]."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué significa que el límite superior de range sea excluido?",
          "respuesta": "Ese límite no se genera."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: un for conserva el orden de recorrido de una lista.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué imprime list(range(2, 8, 3))?",
          "respuesta": "[2, 5]."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Recorre los números del 1 al 4 con range y muestra en una línea la suma de sus dobles.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "20"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Auditoría de tramos de una línea de producción",
      "enunciado_html_seguro": "<p>El equipo recibe una línea de lecturas de velocidad en orden cronológico y debe reconstruir cómo cambió la máquina durante la inspección.</p><h3>Contrato</h3><ol><li>Las lecturas son enteros firmados separados por espacios. Pueden faltar todas. ancho es un entero positivo que define grupos consecutivos sin superposición. Conserva el último grupo aunque quede incompleto.</li><li>Para cada grupo imprime su número desde 1, cantidad de lecturas, suma y diferencia entre última y primera. Usa el formato del ejemplo. No se emite una fila para un grupo vacío.</li><li>Al final imprime CAMBIOS con la suma de los cambios absolutos entre todas las lecturas consecutivas. Incluye los cambios que cruzan el límite entre dos grupos. Una secuencia vacía o de un dato tiene cambio cero.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>lecturas = \"7 -2 8 9 3\"\nancho = \"2\"</pre><p><strong>Salida</strong></p><pre>1: 2 5 -9\n2: 2 17 1\n3: 1 3 0\nCAMBIOS: 26</pre>",
      "variables": [
        "lecturas",
        "ancho"
      ],
      "entradaEjemplo": [
        "7 -2 8 9 3",
        "2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "datos = []\nfor texto in lecturas.split():\n    datos.append(int(texto))\ntam = int(ancho)\nfor inicio in range(0, len(datos), tam):\n    grupo = datos[inicio:inicio + tam]\n    total = 0\n    for valor in grupo:\n        total += valor\n    print(f\"{inicio // tam + 1}: {len(grupo)} {total} {grupo[-1] - grupo[0]}\")\ncambios = 0\nfor i in range(1, len(datos)):\n    cambios += abs(datos[i] - datos[i - 1])\nprint(f\"CAMBIOS: {cambios}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "7 -2 8 9 3",
            "2"
          ],
          "expectedOutput": "1: 2 5 -9\n2: 2 17 1\n3: 1 3 0\nCAMBIOS: 26"
        },
        {
          "tipo": "normal",
          "inputs": [
            "10 0 10 0",
            "3"
          ],
          "expectedOutput": "1: 3 20 0\n2: 1 0 0\nCAMBIOS: 30"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 3 2 1",
            "2"
          ],
          "expectedOutput": "1: 2 7 -1\n2: 2 3 -1\nCAMBIOS: 3"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "2"
          ],
          "expectedOutput": "CAMBIOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "-5",
            "6"
          ],
          "expectedOutput": "1: 1 -5 0\nCAMBIOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 9",
            "1"
          ],
          "expectedOutput": "1: 1 0 0\n2: 1 9 0\nCAMBIOS: 9"
        },
        {
          "tipo": "borde",
          "inputs": [
            "100 100 -100 -100 99",
            "2"
          ],
          "expectedOutput": "1: 2 200 0\n2: 2 -200 0\n3: 1 99 0\nCAMBIOS: 399"
        }
      ]
    },
    {
      "titulo": "Desplazamientos en una cuadrícula",
      "enunciado_html_seguro": "<p>Un robot repite un recorrido rectangular de auditoría. La bitácora debe permitir reconstruir su posición, incluida la que resulta de repetir la ruta.</p><h3>Contrato</h3><ol><li>origen tiene dos enteros separados por espacios. movimientos contiene pares dx,dy separados por espacios, cada componente es un entero firmado. Interpretar cada par como desplazamiento respecto de la posición actual. La lista puede estar vacía.</li><li>Ejecuta el recorrido completo tantas veces como indique repeticiones, que puede ser cero. Cada vuelta comienza desde la posición donde terminó la anterior.</li><li>Al terminar cada vuelta imprime VUELTA, su número desde 1 y las coordenadas alcanzadas. Por cada desplazamiento, acumula la distancia recorrida como |dx| + |dy|.</li><li>Imprime finalmente un renglón FINAL con la posición final y otro DISTANCIA con el total acumulado. Si no hay vueltas, conserva el origen.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>movimientos = \"2,-1 -1,4\"\nrepeticiones = \"2\"\norigen = \"5 0\"</pre><p><strong>Salida</strong></p><pre>VUELTA 1: 6 3\nVUELTA 2: 7 6\nFINAL: 7 6\nDISTANCIA: 16</pre>",
      "variables": [
        "movimientos",
        "repeticiones",
        "origen"
      ],
      "entradaEjemplo": [
        "2,-1 -1,4",
        "2",
        "5 0"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "x_ini, y_ini = origen.split()\nx, y = int(x_ini), int(y_ini)\nrecorrido = []\nfor dato in movimientos.split():\n    a, b = dato.split(\",\")\n    recorrido.append((int(a), int(b)))\ndistancia = 0\nfor vuelta in range(1, int(repeticiones) + 1):\n    for dx, dy in recorrido:\n        x += dx\n        y += dy\n        distancia += abs(dx) + abs(dy)\n    print(f\"VUELTA {vuelta}: {x} {y}\")\nprint(f\"FINAL: {x} {y}\")\nprint(f\"DISTANCIA: {distancia}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2,-1 -1,4",
            "2",
            "5 0"
          ],
          "expectedOutput": "VUELTA 1: 6 3\nVUELTA 2: 7 6\nFINAL: 7 6\nDISTANCIA: 16"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3,0 -3,0",
            "2",
            "-4 6"
          ],
          "expectedOutput": "VUELTA 1: -4 6\nVUELTA 2: -4 6\nFINAL: -4 6\nDISTANCIA: 12"
        },
        {
          "tipo": "normal",
          "inputs": [
            "-2,-3 1,0",
            "1",
            "0 0"
          ],
          "expectedOutput": "VUELTA 1: -1 -3\nFINAL: -1 -3\nDISTANCIA: 6"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2,2",
            "0",
            "4 -5"
          ],
          "expectedOutput": "FINAL: 4 -5\nDISTANCIA: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "2",
            "1 9"
          ],
          "expectedOutput": "VUELTA 1: 1 9\nVUELTA 2: 1 9\nFINAL: 1 9\nDISTANCIA: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0,0",
            "1",
            "0 0"
          ],
          "expectedOutput": "VUELTA 1: 0 0\nFINAL: 0 0\nDISTANCIA: 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Control de señales",
        "enunciado_html_seguro": "<p>La variable <code>lecturas</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>Un sensor entrega lecturas enteras separadas por espacios.</li><li>Calcula la suma y la suma de los cuadrados recorriendo las lecturas con un bucle.</li><li>Imprime ambos resultados en líneas distintas.</li><li>Para la secuencia vacía imprime dos ceros.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>lecturas = \"2 -1 3\"</pre><p><strong>Salida esperada</strong></p><pre>4\n14</pre>",
        "variables": [
          "lecturas"
        ],
        "entradaEjemplo": [
          "2 -1 3"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nsuma = 0\nenergia = 0\nfor dato in lecturas.split():\n    valor = int(dato)\n    suma += valor\n    energia += valor ** 2\nprint(suma)\nprint(energia)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2 -1 3"
            ],
            "expectedOutput": "4\n14"
          },
          {
            "tipo": "normal",
            "inputs": [
              "10 2"
            ],
            "expectedOutput": "12\n104"
          },
          {
            "tipo": "normal",
            "inputs": [
              "-4 -2"
            ],
            "expectedOutput": "-6\n20"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "0\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": "0\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "7"
            ],
            "expectedOutput": "7\n49"
          }
        ]
      },
      {
        "titulo": "Cambios de vértice",
        "enunciado_html_seguro": "<p>La variable <code>alturas</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>La traza de un robot contiene alturas enteras separadas por espacios.</li><li>Para cada par consecutivo, imprime su diferencia firmada (siguiente menos anterior), una por línea.</li><li>Si hay menos de dos alturas, no imprimas ninguna línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>alturas = \"3 7 6 11\"</pre><p><strong>Salida esperada</strong></p><pre>4\n-1\n5</pre>",
        "variables": [
          "alturas"
        ],
        "entradaEjemplo": [
          "3 7 6 11"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\npuntos = alturas.split()\nfor i in range(1, len(puntos)):\n    print(int(puntos[i]) - int(puntos[i - 1]))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3 7 6 11"
            ],
            "expectedOutput": "4\n-1\n5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 0 -3"
            ],
            "expectedOutput": "-4\n-3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "0 0 2"
            ],
            "expectedOutput": "0\n2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3"
            ],
            "expectedOutput": ""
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
              "6 2"
            ],
            "expectedOutput": "-4"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Auditoría de tramos de una línea de producción",
        "enunciado_html_seguro": "<p>El equipo recibe una línea de lecturas de velocidad en orden cronológico y debe reconstruir cómo cambió la máquina durante la inspección.</p><h3>Contrato</h3><ol><li>Las lecturas son enteros firmados separados por espacios. Pueden faltar todas. ancho es un entero positivo que define grupos consecutivos sin superposición. Conserva el último grupo aunque quede incompleto.</li><li>Para cada grupo imprime su número desde 1, cantidad de lecturas, suma y diferencia entre última y primera. Usa el formato del ejemplo. No se emite una fila para un grupo vacío.</li><li>Al final imprime CAMBIOS con la suma de los cambios absolutos entre todas las lecturas consecutivas. Incluye los cambios que cruzan el límite entre dos grupos. Una secuencia vacía o de un dato tiene cambio cero.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>lecturas = \"7 -2 8 9 3\"\nancho = \"2\"</pre><p><strong>Salida</strong></p><pre>1: 2 5 -9\n2: 2 17 1\n3: 1 3 0\nCAMBIOS: 26</pre>",
        "variables": [
          "lecturas",
          "ancho"
        ],
        "entradaEjemplo": [
          "7 -2 8 9 3",
          "2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "datos = []\nfor texto in lecturas.split():\n    datos.append(int(texto))\ntam = int(ancho)\nfor inicio in range(0, len(datos), tam):\n    grupo = datos[inicio:inicio + tam]\n    total = 0\n    for valor in grupo:\n        total += valor\n    print(f\"{inicio // tam + 1}: {len(grupo)} {total} {grupo[-1] - grupo[0]}\")\ncambios = 0\nfor i in range(1, len(datos)):\n    cambios += abs(datos[i] - datos[i - 1])\nprint(f\"CAMBIOS: {cambios}\")",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "7 -2 8 9 3",
              "2"
            ],
            "expectedOutput": "1: 2 5 -9\n2: 2 17 1\n3: 1 3 0\nCAMBIOS: 26"
          },
          {
            "tipo": "normal",
            "inputs": [
              "10 0 10 0",
              "3"
            ],
            "expectedOutput": "1: 3 20 0\n2: 1 0 0\nCAMBIOS: 30"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 3 2 1",
              "2"
            ],
            "expectedOutput": "1: 2 7 -1\n2: 2 3 -1\nCAMBIOS: 3"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "2"
            ],
            "expectedOutput": "CAMBIOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "-5",
              "6"
            ],
            "expectedOutput": "1: 1 -5 0\nCAMBIOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 9",
              "1"
            ],
            "expectedOutput": "1: 1 0 0\n2: 1 9 0\nCAMBIOS: 9"
          }
        ]
      },
      {
        "titulo": "Desplazamientos en una cuadrícula",
        "enunciado_html_seguro": "<p>Un robot repite un recorrido rectangular de auditoría. La bitácora debe permitir reconstruir su posición, incluida la que resulta de repetir la ruta.</p><h3>Contrato</h3><ol><li>origen tiene dos enteros separados por espacios. movimientos contiene pares dx,dy separados por espacios, cada componente es un entero firmado. Interpretar cada par como desplazamiento respecto de la posición actual. La lista puede estar vacía.</li><li>Ejecuta el recorrido completo tantas veces como indique repeticiones, que puede ser cero. Cada vuelta comienza desde la posición donde terminó la anterior.</li><li>Al terminar cada vuelta imprime VUELTA, su número desde 1 y las coordenadas alcanzadas. Por cada desplazamiento, acumula la distancia recorrida como |dx| + |dy|.</li><li>Imprime finalmente un renglón FINAL con la posición final y otro DISTANCIA con el total acumulado. Si no hay vueltas, conserva el origen.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>movimientos = \"2,-1 -1,4\"\nrepeticiones = \"2\"\norigen = \"5 0\"</pre><p><strong>Salida</strong></p><pre>VUELTA 1: 6 3\nVUELTA 2: 7 6\nFINAL: 7 6\nDISTANCIA: 16</pre>",
        "variables": [
          "movimientos",
          "repeticiones",
          "origen"
        ],
        "entradaEjemplo": [
          "2,-1 -1,4",
          "2",
          "5 0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "x_ini, y_ini = origen.split()\nx, y = int(x_ini), int(y_ini)\nrecorrido = []\nfor dato in movimientos.split():\n    a, b = dato.split(\",\")\n    recorrido.append((int(a), int(b)))\ndistancia = 0\nfor vuelta in range(1, int(repeticiones) + 1):\n    for dx, dy in recorrido:\n        x += dx\n        y += dy\n        distancia += abs(dx) + abs(dy)\n    print(f\"VUELTA {vuelta}: {x} {y}\")\nprint(f\"FINAL: {x} {y}\")\nprint(f\"DISTANCIA: {distancia}\")",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2,-1 -1,4",
              "2",
              "5 0"
            ],
            "expectedOutput": "VUELTA 1: 6 3\nVUELTA 2: 7 6\nFINAL: 7 6\nDISTANCIA: 16"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3,0 -3,0",
              "2",
              "-4 6"
            ],
            "expectedOutput": "VUELTA 1: -4 6\nVUELTA 2: -4 6\nFINAL: -4 6\nDISTANCIA: 12"
          },
          {
            "tipo": "normal",
            "inputs": [
              "-2,-3 1,0",
              "1",
              "0 0"
            ],
            "expectedOutput": "VUELTA 1: -1 -3\nFINAL: -1 -3\nDISTANCIA: 6"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2,2",
              "0",
              "4 -5"
            ],
            "expectedOutput": "FINAL: 4 -5\nDISTANCIA: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "2",
              "1 9"
            ],
            "expectedOutput": "VUELTA 1: 1 9\nVUELTA 2: 1 9\nFINAL: 1 9\nDISTANCIA: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0,0",
              "1",
              "0 0"
            ],
            "expectedOutput": "VUELTA 1: 0 0\nFINAL: 0 0\nDISTANCIA: 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
