export default {
  "moduleId": "m16",
  "titulo": "Certamen 16 · Algoritmos y estructuras",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Algoritmos y estructuras. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué operación retira por el extremo izquierdo de deque?",
          "respuesta": "popleft()."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué orden necesita bisect_left?",
          "respuesta": "Orden ascendente de los elementos."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué operación retira por el extremo izquierdo de deque?",
          "respuesta": "popleft()."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: bisect_left devuelve el índice posterior a todos los duplicados.",
          "respuesta": "Falso. Devuelve el punto anterior al primer duplicado."
        },
        {
          "pregunta": "¿Qué orden necesita bisect_left?",
          "respuesta": "Orden ascendente de los elementos."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Con deque agrega 4, 2 y 9. Retira dos por el frente, e imprime el valor que queda.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "9"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Ruta de inspección con enlaces bloqueados",
      "enunciado_html_seguro": "<p>Una cuadrilla recorre una red no dirigida. Calcula la distancia y cantidad de rutas mínimas entre dos nodos tras deshabilitar algunos enlaces.</p><h3>Contrato</h3><ol><li>Lee n m b, después m pares de nodos que describen enlaces distintos, b pares que se bloquean y origen destino. Nodos numerados de 0 a n−1. Un par bloqueado puede venir invertido o no existir.</li><li>Cada tramo cuesta un paso. Calcula la longitud mínima y el número de rutas distintas de esa longitud (las rutas se distinguen por su secuencia de nodos).</li><li>Imprime -1 0 si no hay conexión. Si origen y destino coinciden imprime 0 1.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5 6 1\n0 1\n0 2\n1 3\n2 3\n3 4\n0 4\n4 0\n0 4</pre><p><strong>Salida</strong></p><pre>3 2</pre>",
      "entradaEjemplo": [
        "5 6 1",
        "0 1",
        "0 2",
        "1 3",
        "2 3",
        "3 4",
        "0 4",
        "4 0",
        "0 4"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from collections import deque\n\nn, m, b = map(int, input().split())\nred = [set() for _ in range(n)]\nfor _ in range(m):\n    a, c = map(int, input().split())\n    red[a].add(c)\n    red[c].add(a)\nfor _ in range(b):\n    a, c = map(int, input().split())\n    red[a].discard(c)\n    red[c].discard(a)\norigen, destino = map(int, input().split())\ndistancia = [-1] * n\nrutas = [0] * n\ndistancia[origen], rutas[origen] = 0, 1\ncola = deque([origen])\nwhile cola:\n    actual = cola.popleft()\n    for vecino in red[actual]:\n        if distancia[vecino] < 0:\n            distancia[vecino] = distancia[actual] + 1\n            cola.append(vecino)\n        if distancia[vecino] == distancia[actual] + 1:\n            rutas[vecino] += rutas[actual]\nprint(distancia[destino], rutas[destino])\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5 6 1",
            "0 1",
            "0 2",
            "1 3",
            "2 3",
            "3 4",
            "0 4",
            "4 0",
            "0 4"
          ],
          "expectedOutput": "3 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 4 0",
            "0 1",
            "0 2",
            "1 3",
            "2 3",
            "0 3"
          ],
          "expectedOutput": "2 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 2 1",
            "0 1",
            "1 2",
            "3 2",
            "0 2"
          ],
          "expectedOutput": "2 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1 0 0",
            "0 0"
          ],
          "expectedOutput": "0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2 1 1",
            "0 1",
            "1 0",
            "0 1"
          ],
          "expectedOutput": "-1 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "5 5 0",
            "0 1",
            "0 2",
            "0 3",
            "1 4",
            "3 4",
            "0 2"
          ],
          "expectedOutput": "1 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "7 8 0",
            "0 1",
            "0 2",
            "1 3",
            "1 4",
            "2 3",
            "2 4",
            "3 6",
            "4 6",
            "0 6"
          ],
          "expectedOutput": "3 4"
        }
      ]
    },
    {
      "titulo": "Días de máxima demanda",
      "enunciado_html_seguro": "<p>Calcula el número máximo de reservas simultáneas y por cuánto tiempo se sostiene. Los días pueden estar muy separados: trabaja con eventos, sin recorrer cada día.</p><h3>Contrato</h3><ol><li>Lee N y N intervalos inicio fin de días enteros, con inicio &lt; fin, inicio incluido y fin excluido. Cada fila es una reserva aunque se repita.</li><li>Imprime máximo simultáneo, primer día con ese máximo y cantidad total de días con ese máximo (incluye tramos separados, si los hay).</li><li>Un fin y un inicio el mismo día se aplican juntos. Con N igual a cero imprime 0 0 0.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\n0 8\n1 3\n5 7\n3 5</pre><p><strong>Salida</strong></p><pre>2 1 6</pre>",
      "entradaEjemplo": [
        "4",
        "0 8",
        "1 3",
        "5 7",
        "3 5"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "cambios = {}\nfor _ in range(int(input())):\n    inicio, fin = map(int, input().split())\n    cambios[inicio] = cambios.get(inicio, 0) + 1\n    cambios[fin] = cambios.get(fin, 0) - 1\nfechas = sorted(cambios)\nactivas = pico = primero = duracion = 0\nfor dia, siguiente in zip(fechas, fechas[1:]):\n    activas += cambios[dia]\n    if activas > pico:\n        pico, primero, duracion = activas, dia, 0\n    if activas == pico:\n        duracion += siguiente - dia\nprint(pico, primero, duracion)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "0 8",
            "1 3",
            "5 7",
            "3 5"
          ],
          "expectedOutput": "2 1 6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "-2 0",
            "4 8"
          ],
          "expectedOutput": "1 -2 6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "0 5",
            "0 5",
            "4 6"
          ],
          "expectedOutput": "3 4 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "0 0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1 1000000001"
          ],
          "expectedOutput": "1 1 1000000000"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "0 2",
            "1 2",
            "2 4",
            "3 4"
          ],
          "expectedOutput": "2 1 2"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Inserción de marcas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea de enteros ya ordenados y luego un entero objetivo.</li><li>Usa bisect_left para obtener el índice antes de cualquier duplicado.</li><li>Imprime índice y después la lista con el objetivo insertado, separado por espacios.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 4 7\n6</pre><p><strong>Salida esperada</strong></p><pre>2\n2 4 6 7</pre>",
        "entradaEjemplo": [
          "2 4 7",
          "6"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom bisect import bisect_left\n\nvalores = [int(x) for x in input().split()]\nobjetivo = int(input())\npos = bisect_left(valores, objetivo)\nvalores.insert(pos, objetivo)\nprint(pos)\nprint(*valores)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2 4 7",
              "6"
            ],
            "expectedOutput": "2\n2 4 6 7"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1 2 2 9",
              "2"
            ],
            "expectedOutput": "1\n1 2 2 2 9"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 5",
              "9"
            ],
            "expectedOutput": "2\n3 5 9"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "5"
            ],
            "expectedOutput": "0\n5"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5",
              "0"
            ],
            "expectedOutput": "0\n0 5"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5",
              "5"
            ],
            "expectedOutput": "0\n5 5"
          }
        ]
      },
      {
        "titulo": "Bandeja FIFO",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea de operaciones separadas por espacios.</li><li>Cada +n agrega el identificador n a la cola.</li><li>Cada signo - intenta retirar el elemento más antiguo, e imprime VACIA si no hay ninguno.</li><li>Usa deque.</li><li>Al final imprime RESTAN y la cantidad pendiente.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>+1 +2 - +3 - -</pre><p><strong>Salida esperada</strong></p><pre>1\n2\n3\nRESTAN 0</pre>",
        "entradaEjemplo": [
          "+1 +2 - +3 - -"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom collections import deque\n\ncola = deque()\nfor op in input().split():\n    if op == '-':\n        print(cola.popleft() if cola else 'VACIA')\n    else:\n        cola.append(int(op[1:]))\nprint('RESTAN', len(cola))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "+1 +2 - +3 - -"
            ],
            "expectedOutput": "1\n2\n3\nRESTAN 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "+8 +9 -"
            ],
            "expectedOutput": "8\nRESTAN 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "+4 - +5 -"
            ],
            "expectedOutput": "4\n5\nRESTAN 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "-"
            ],
            "expectedOutput": "VACIA\nRESTAN 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": "RESTAN 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "- +0 - -"
            ],
            "expectedOutput": "VACIA\n0\nVACIA\nRESTAN 0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Ruta de inspección con enlaces bloqueados",
        "enunciado_html_seguro": "<p>Una cuadrilla recorre una red no dirigida. Calcula la distancia y cantidad de rutas mínimas entre dos nodos tras deshabilitar algunos enlaces.</p><h3>Contrato</h3><ol><li>Lee n m b, después m pares de nodos que describen enlaces distintos, b pares que se bloquean y origen destino. Nodos numerados de 0 a n−1. Un par bloqueado puede venir invertido o no existir.</li><li>Cada tramo cuesta un paso. Calcula la longitud mínima y el número de rutas distintas de esa longitud (las rutas se distinguen por su secuencia de nodos).</li><li>Imprime -1 0 si no hay conexión. Si origen y destino coinciden imprime 0 1.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5 6 1\n0 1\n0 2\n1 3\n2 3\n3 4\n0 4\n4 0\n0 4</pre><p><strong>Salida</strong></p><pre>3 2</pre>",
        "entradaEjemplo": [
          "5 6 1",
          "0 1",
          "0 2",
          "1 3",
          "2 3",
          "3 4",
          "0 4",
          "4 0",
          "0 4"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "from collections import deque\n\nn, m, b = map(int, input().split())\nred = [set() for _ in range(n)]\nfor _ in range(m):\n    a, c = map(int, input().split())\n    red[a].add(c)\n    red[c].add(a)\nfor _ in range(b):\n    a, c = map(int, input().split())\n    red[a].discard(c)\n    red[c].discard(a)\norigen, destino = map(int, input().split())\ndistancia = [-1] * n\nrutas = [0] * n\ndistancia[origen], rutas[origen] = 0, 1\ncola = deque([origen])\nwhile cola:\n    actual = cola.popleft()\n    for vecino in red[actual]:\n        if distancia[vecino] < 0:\n            distancia[vecino] = distancia[actual] + 1\n            cola.append(vecino)\n        if distancia[vecino] == distancia[actual] + 1:\n            rutas[vecino] += rutas[actual]\nprint(distancia[destino], rutas[destino])\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5 6 1",
              "0 1",
              "0 2",
              "1 3",
              "2 3",
              "3 4",
              "0 4",
              "4 0",
              "0 4"
            ],
            "expectedOutput": "3 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 4 0",
              "0 1",
              "0 2",
              "1 3",
              "2 3",
              "0 3"
            ],
            "expectedOutput": "2 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 2 1",
              "0 1",
              "1 2",
              "3 2",
              "0 2"
            ],
            "expectedOutput": "2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1 0 0",
              "0 0"
            ],
            "expectedOutput": "0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2 1 1",
              "0 1",
              "1 0",
              "0 1"
            ],
            "expectedOutput": "-1 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5 5 0",
              "0 1",
              "0 2",
              "0 3",
              "1 4",
              "3 4",
              "0 2"
            ],
            "expectedOutput": "1 1"
          }
        ]
      },
      {
        "titulo": "Días de máxima demanda",
        "enunciado_html_seguro": "<p>Calcula el número máximo de reservas simultáneas y por cuánto tiempo se sostiene. Los días pueden estar muy separados: trabaja con eventos, sin recorrer cada día.</p><h3>Contrato</h3><ol><li>Lee N y N intervalos inicio fin de días enteros, con inicio &lt; fin, inicio incluido y fin excluido. Cada fila es una reserva aunque se repita.</li><li>Imprime máximo simultáneo, primer día con ese máximo y cantidad total de días con ese máximo (incluye tramos separados, si los hay).</li><li>Un fin y un inicio el mismo día se aplican juntos. Con N igual a cero imprime 0 0 0.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\n0 8\n1 3\n5 7\n3 5</pre><p><strong>Salida</strong></p><pre>2 1 6</pre>",
        "entradaEjemplo": [
          "4",
          "0 8",
          "1 3",
          "5 7",
          "3 5"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "cambios = {}\nfor _ in range(int(input())):\n    inicio, fin = map(int, input().split())\n    cambios[inicio] = cambios.get(inicio, 0) + 1\n    cambios[fin] = cambios.get(fin, 0) - 1\nfechas = sorted(cambios)\nactivas = pico = primero = duracion = 0\nfor dia, siguiente in zip(fechas, fechas[1:]):\n    activas += cambios[dia]\n    if activas > pico:\n        pico, primero, duracion = activas, dia, 0\n    if activas == pico:\n        duracion += siguiente - dia\nprint(pico, primero, duracion)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "0 8",
              "1 3",
              "5 7",
              "3 5"
            ],
            "expectedOutput": "2 1 6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "-2 0",
              "4 8"
            ],
            "expectedOutput": "1 -2 6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "0 5",
              "0 5",
              "4 6"
            ],
            "expectedOutput": "3 4 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "0 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1 1000000001"
            ],
            "expectedOutput": "1 1 1000000000"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "0 2",
              "1 2",
              "2 4",
              "3 4"
            ],
            "expectedOutput": "2 1 2"
          }
        ]
      }
    ]
  },
  "revision": 3
};
