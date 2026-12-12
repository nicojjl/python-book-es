export default {
  "moduleId": "m12",
  "titulo": "Certamen 12 · Funciones avanzadas",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Funciones avanzadas. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace yield?",
          "respuesta": "Produce un valor y deja la función suspendida hasta la siguiente iteración."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué retiene una clausura?",
          "respuesta": "Las referencias a variables externas que usa la función interna."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace yield?",
          "respuesta": "Produce un valor y deja la función suspendida hasta la siguiente iteración."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: un generador agotado vuelve al inicio al iterarlo otra vez.",
          "respuesta": "Falso."
        },
        {
          "pregunta": "¿Qué retiene una clausura?",
          "respuesta": "Las referencias a variables externas que usa la función interna."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Define un generador que produzca los múltiplos de 3 menores a 10, partiendo en 3, y muestra los valores separados por espacios.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "3 6 9"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Flujo de ocupación de bicicleteros",
      "enunciado_html_seguro": "<p>Construye un generador que produzca los avisos de un flujo de ocupaciones, y un consumidor que corte al obtener suficientes avisos.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad umbral límite, con 0 ≤ umbral ≤ capacidad. Después N y N variaciones enteras de ocupación. Parte de cero.</li><li>Cada variación se aplica si el resultado cae entre cero y capacidad; si se rechaza, se conserva la ocupación y se emite RECHAZO índice ocupación.</li><li>Emite UMBRAL índice ocupación solo cuando se cruza de un valor inferior al umbral a uno igual o superior. Los índices parten en 1.</li><li>Imprime hasta límite avisos (si es cero, ninguno), luego FIN y el número de avisos impresos. Las variaciones posteriores al último aviso impreso no afectan la salida.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>8 4 3\n6\n2\n2\n6\n-2\n2\n-10</pre><p><strong>Salida</strong></p><pre>UMBRAL 2 4\nRECHAZO 3 4\nUMBRAL 5 4\nFIN 3</pre>",
      "entradaEjemplo": [
        "8 4 3",
        "6",
        "2",
        "2",
        "6",
        "-2",
        "2",
        "-10"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from itertools import islice\n\ndef avisos(cambios, capacidad, umbral):\n    ocupacion = 0\n    for i, cambio in enumerate(cambios, 1):\n        nueva = ocupacion + cambio\n        if not 0 <= nueva <= capacidad:\n            yield f\"RECHAZO {i} {ocupacion}\"\n            continue\n        cruza = ocupacion < umbral <= nueva\n        ocupacion = nueva\n        if cruza:\n            yield f\"UMBRAL {i} {ocupacion}\"\n\ncapacidad, umbral, limite = map(int, input().split())\ncambios = (int(input()) for _ in range(int(input())))\ncantidad = 0\nfor aviso in islice(avisos(cambios, capacidad, umbral), limite):\n    print(aviso)\n    cantidad += 1\nprint(\"FIN\", cantidad)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "8 4 3",
            "6",
            "2",
            "2",
            "6",
            "-2",
            "2",
            "-10"
          ],
          "expectedOutput": "UMBRAL 2 4\nRECHAZO 3 4\nUMBRAL 5 4\nFIN 3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "5 4 1",
            "3",
            "-1",
            "5",
            "1"
          ],
          "expectedOutput": "RECHAZO 1 0\nFIN 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "5 2 4",
            "4",
            "3",
            "1",
            "-4",
            "5"
          ],
          "expectedOutput": "UMBRAL 1 3\nUMBRAL 4 5\nFIN 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3 1 0",
            "1",
            "2"
          ],
          "expectedOutput": "FIN 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3 0 4",
            "2",
            "3",
            "-3"
          ],
          "expectedOutput": "FIN 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0 1",
            "1",
            "1"
          ],
          "expectedOutput": "RECHAZO 1 0\nFIN 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "8 4 9",
            "7",
            "4",
            "1",
            "4",
            "-2",
            "1",
            "4",
            "-1"
          ],
          "expectedOutput": "UMBRAL 1 4\nRECHAZO 3 5\nUMBRAL 5 4\nFIN 3"
        }
      ]
    },
    {
      "titulo": "Presupuesto de auditoría por operación",
      "enunciado_html_seguro": "<p>Diseña un decorador que mida una cuota determinista mediante el costo de cada solicitud y conserve una caché por tipo de cálculo.</p><h3>Contrato</h3><ol><li>Lee el presupuesto inicial y luego N seguido de N solicitudes tipo valor. S calcula el cuadrado y D el doble. El argumento es entero no negativo.</li><li>Una solicitud nueva cuesta valor + 1 para S, y 2 para D. Si queda presupuesto suficiente, descuenta, calcula y guarda el resultado. Si no, imprime SIN CUPO y no guarda nada.</li><li>Repetir una solicitud ya calculada cuesta cero. Cada solicitud válida imprime su resultado. Al final imprime SALDO y el presupuesto restante.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\n5\nS 3\nS 3\nD 3\nS 0\nD 3</pre><p><strong>Salida</strong></p><pre>9\n9\n6\nSIN CUPO\n6\nSALDO 0</pre>",
      "entradaEjemplo": [
        "6",
        "5",
        "S 3",
        "S 3",
        "D 3",
        "S 0",
        "D 3"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "def limitar(costo):\n    def decorar(funcion):\n        cache = {}\n\n        def ejecutar(valor):\n            global saldo\n            if valor in cache:\n                return cache[valor]\n            precio = costo(valor)\n            if precio > saldo:\n                return \"SIN CUPO\"\n            saldo -= precio\n            cache[valor] = funcion(valor)\n            return cache[valor]\n\n        return ejecutar\n    return decorar\n\n@limitar(lambda valor: valor + 1)\ndef cuadrado(valor):\n    return valor ** 2\n\n@limitar(lambda valor: 2)\ndef doble(valor):\n    return 2 * valor\n\nsaldo = int(input())\nfunciones = {\"S\": cuadrado, \"D\": doble}\nfor _ in range(int(input())):\n    tipo, valor = input().split()\n    print(funciones[tipo](int(valor)))\nprint(\"SALDO\", saldo)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "6",
            "5",
            "S 3",
            "S 3",
            "D 3",
            "S 0",
            "D 3"
          ],
          "expectedOutput": "9\n9\n6\nSIN CUPO\n6\nSALDO 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "3",
            "S 2",
            "S 1",
            "S 2"
          ],
          "expectedOutput": "SIN CUPO\n1\nSIN CUPO\nSALDO 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "2",
            "S 1",
            "D 1"
          ],
          "expectedOutput": "1\n2\nSALDO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "1",
            "S 0"
          ],
          "expectedOutput": "SIN CUPO\nSALDO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "7",
            "0"
          ],
          "expectedOutput": "SALDO 7"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "3",
            "S 0",
            "S 0",
            "D 0"
          ],
          "expectedOutput": "0\n0\nSIN CUPO\nSALDO 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Ventanas de riego",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define la función generadora intervalos(inicio, fin, salto) para producir los enteros del intervalo con fin excluido y paso positivo.</li><li>Lee los tres enteros e imprime los resultados en una línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3 13 4</pre><p><strong>Salida esperada</strong></p><pre>3 7 11</pre>",
        "entradaEjemplo": [
          "3 13 4"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef intervalos(inicio, fin, salto):\n    for instante in range(inicio, fin, salto):\n        yield instante\n\ninicio, fin, salto = [int(x) for x in input().split()]\nprint(' '.join(str(x) for x in intervalos(inicio, fin, salto)))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3 13 4"
            ],
            "expectedOutput": "3 7 11"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2 10 3"
            ],
            "expectedOutput": "2 5 8"
          },
          {
            "tipo": "normal",
            "inputs": [
              "-4 5 3"
            ],
            "expectedOutput": "-4 -1 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4 4 1"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "4 1 2"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 1 6"
            ],
            "expectedOutput": "0"
          }
        ]
      },
      {
        "titulo": "Lotes de tara",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Implementa una clausura ajustador(tara) que devuelva una función para restar la tara a un peso.</li><li>Lee dos taras enteras, una línea de pesos por lote y genera dos líneas de resultados.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 4\n5 7\n6 9</pre><p><strong>Salida esperada</strong></p><pre>3 5\n2 5</pre>",
        "entradaEjemplo": [
          "2 4",
          "5 7",
          "6 9"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef ajustador(tara):\n    def ajustar(peso):\n        return peso - tara\n    return ajustar\n\nprimera, segunda = [int(x) for x in input().split()]\nfor tara in (primera, segunda):\n    ajustar = ajustador(tara)\n    print(' '.join(str(ajustar(int(x))) for x in input().split()))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2 4",
              "5 7",
              "6 9"
            ],
            "expectedOutput": "3 5\n2 5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 1",
              "6",
              "2 4"
            ],
            "expectedOutput": "3\n1 3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 4",
              "8",
              "9"
            ],
            "expectedOutput": "4\n5"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0",
              "",
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "7 8",
              "7",
              "8"
            ],
            "expectedOutput": "0\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "8 2",
              "4",
              "1"
            ],
            "expectedOutput": "-4\n-1"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Flujo de ocupación de bicicleteros",
        "enunciado_html_seguro": "<p>Construye un generador que produzca los avisos de un flujo de ocupaciones, y un consumidor que corte al obtener suficientes avisos.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad umbral límite, con 0 ≤ umbral ≤ capacidad. Después N y N variaciones enteras de ocupación. Parte de cero.</li><li>Cada variación se aplica si el resultado cae entre cero y capacidad; si se rechaza, se conserva la ocupación y se emite RECHAZO índice ocupación.</li><li>Emite UMBRAL índice ocupación solo cuando se cruza de un valor inferior al umbral a uno igual o superior. Los índices parten en 1.</li><li>Imprime hasta límite avisos (si es cero, ninguno), luego FIN y el número de avisos impresos. Las variaciones posteriores al último aviso impreso no afectan la salida.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>8 4 3\n6\n2\n2\n6\n-2\n2\n-10</pre><p><strong>Salida</strong></p><pre>UMBRAL 2 4\nRECHAZO 3 4\nUMBRAL 5 4\nFIN 3</pre>",
        "entradaEjemplo": [
          "8 4 3",
          "6",
          "2",
          "2",
          "6",
          "-2",
          "2",
          "-10"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "from itertools import islice\n\ndef avisos(cambios, capacidad, umbral):\n    ocupacion = 0\n    for i, cambio in enumerate(cambios, 1):\n        nueva = ocupacion + cambio\n        if not 0 <= nueva <= capacidad:\n            yield f\"RECHAZO {i} {ocupacion}\"\n            continue\n        cruza = ocupacion < umbral <= nueva\n        ocupacion = nueva\n        if cruza:\n            yield f\"UMBRAL {i} {ocupacion}\"\n\ncapacidad, umbral, limite = map(int, input().split())\ncambios = (int(input()) for _ in range(int(input())))\ncantidad = 0\nfor aviso in islice(avisos(cambios, capacidad, umbral), limite):\n    print(aviso)\n    cantidad += 1\nprint(\"FIN\", cantidad)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "8 4 3",
              "6",
              "2",
              "2",
              "6",
              "-2",
              "2",
              "-10"
            ],
            "expectedOutput": "UMBRAL 2 4\nRECHAZO 3 4\nUMBRAL 5 4\nFIN 3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "5 4 1",
              "3",
              "-1",
              "5",
              "1"
            ],
            "expectedOutput": "RECHAZO 1 0\nFIN 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "5 2 4",
              "4",
              "3",
              "1",
              "-4",
              "5"
            ],
            "expectedOutput": "UMBRAL 1 3\nUMBRAL 4 5\nFIN 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3 1 0",
              "1",
              "2"
            ],
            "expectedOutput": "FIN 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3 0 4",
              "2",
              "3",
              "-3"
            ],
            "expectedOutput": "FIN 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0 1",
              "1",
              "1"
            ],
            "expectedOutput": "RECHAZO 1 0\nFIN 1"
          }
        ]
      },
      {
        "titulo": "Presupuesto de auditoría por operación",
        "enunciado_html_seguro": "<p>Diseña un decorador que mida una cuota determinista mediante el costo de cada solicitud y conserve una caché por tipo de cálculo.</p><h3>Contrato</h3><ol><li>Lee el presupuesto inicial y luego N seguido de N solicitudes tipo valor. S calcula el cuadrado y D el doble. El argumento es entero no negativo.</li><li>Una solicitud nueva cuesta valor + 1 para S, y 2 para D. Si queda presupuesto suficiente, descuenta, calcula y guarda el resultado. Si no, imprime SIN CUPO y no guarda nada.</li><li>Repetir una solicitud ya calculada cuesta cero. Cada solicitud válida imprime su resultado. Al final imprime SALDO y el presupuesto restante.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6\n5\nS 3\nS 3\nD 3\nS 0\nD 3</pre><p><strong>Salida</strong></p><pre>9\n9\n6\nSIN CUPO\n6\nSALDO 0</pre>",
        "entradaEjemplo": [
          "6",
          "5",
          "S 3",
          "S 3",
          "D 3",
          "S 0",
          "D 3"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "def limitar(costo):\n    def decorar(funcion):\n        cache = {}\n\n        def ejecutar(valor):\n            global saldo\n            if valor in cache:\n                return cache[valor]\n            precio = costo(valor)\n            if precio > saldo:\n                return \"SIN CUPO\"\n            saldo -= precio\n            cache[valor] = funcion(valor)\n            return cache[valor]\n\n        return ejecutar\n    return decorar\n\n@limitar(lambda valor: valor + 1)\ndef cuadrado(valor):\n    return valor ** 2\n\n@limitar(lambda valor: 2)\ndef doble(valor):\n    return 2 * valor\n\nsaldo = int(input())\nfunciones = {\"S\": cuadrado, \"D\": doble}\nfor _ in range(int(input())):\n    tipo, valor = input().split()\n    print(funciones[tipo](int(valor)))\nprint(\"SALDO\", saldo)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "5",
              "S 3",
              "S 3",
              "D 3",
              "S 0",
              "D 3"
            ],
            "expectedOutput": "9\n9\n6\nSIN CUPO\n6\nSALDO 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "3",
              "S 2",
              "S 1",
              "S 2"
            ],
            "expectedOutput": "SIN CUPO\n1\nSIN CUPO\nSALDO 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "2",
              "S 1",
              "D 1"
            ],
            "expectedOutput": "1\n2\nSALDO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "1",
              "S 0"
            ],
            "expectedOutput": "SIN CUPO\nSALDO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "7",
              "0"
            ],
            "expectedOutput": "SALDO 7"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "3",
              "S 0",
              "S 0",
              "D 0"
            ],
            "expectedOutput": "0\n0\nSIN CUPO\nSALDO 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
