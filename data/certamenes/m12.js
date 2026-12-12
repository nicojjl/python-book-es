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
  ]
};
