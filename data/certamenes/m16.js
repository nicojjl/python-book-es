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
  ]
};
