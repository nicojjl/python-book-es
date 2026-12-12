export default {
  "moduleId": "m6",
  "titulo": "Certamen 6 · Entrada y bucles while",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Entrada y bucles while. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué es un centinela?",
          "respuesta": "Un valor de entrada que señala el término de la lectura."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué tipo devuelve input()?",
          "respuesta": "str, aun cuando se escriban dígitos."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué es un centinela?",
          "respuesta": "Un valor de entrada que señala el término de la lectura."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: un while puede ejecutarse cero veces.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué tipo devuelve input()?",
          "respuesta": "str, aun cuando se escriban dígitos."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Inicia un contador en 1. Haz que while sume 2 por vuelta hasta llegar a 7. Imprime solo el valor final.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "7"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Marcador de despacho",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un entero por línea.</li><li>Suma los números hasta que llegue el 0 que cierra cada caso.</li><li>El 0 no se suma.</li><li>Imprime la suma en una sola línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>9\n2\n0</pre><p><strong>Salida esperada</strong></p><pre>11</pre>",
      "entradaEjemplo": [
        "9",
        "2",
        "0"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ntotal = 0\nnumero = int(input())\nwhile numero != 0:\n    total += numero\n    numero = int(input())\nprint(total)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "9",
            "2",
            "0"
          ],
          "expectedOutput": "11"
        },
        {
          "tipo": "normal",
          "inputs": [
            "5",
            "-2",
            "0"
          ],
          "expectedOutput": "3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "4",
            "2",
            "0"
          ],
          "expectedOutput": "7"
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
            "-3",
            "0"
          ],
          "expectedOutput": "-3"
        },
        {
          "tipo": "borde",
          "inputs": [
            "-1",
            "1",
            "0"
          ],
          "expectedOutput": "0"
        }
      ]
    },
    {
      "titulo": "Rondas de abastecimiento",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un objetivo entero positivo y luego aportes enteros positivos, uno por línea.</li><li>Habrá suficientes aportes.</li><li>Deja de leer al alcanzar o superar el objetivo.</li><li>Imprime la cantidad de aportes consumidos y cuánto excedieron el objetivo, separados por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>12\n4\n5\n8</pre><p><strong>Salida esperada</strong></p><pre>3 5</pre>",
      "entradaEjemplo": [
        "12",
        "4",
        "5",
        "8"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nobjetivo = int(input())\ntotal = pasos = 0\nwhile total < objetivo:\n    total += int(input())\n    pasos += 1\nprint(pasos, total - objetivo)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "12",
            "4",
            "5",
            "8"
          ],
          "expectedOutput": "3 5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "10",
            "3",
            "4",
            "3"
          ],
          "expectedOutput": "3 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "23",
            "10",
            "10",
            "8"
          ],
          "expectedOutput": "3 5"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3",
            "3"
          ],
          "expectedOutput": "1 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "9"
          ],
          "expectedOutput": "1 7"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1"
          ],
          "expectedOutput": "1 0"
        }
      ]
    }
  ]
};
