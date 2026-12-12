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
  ]
};
