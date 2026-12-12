export default {
  "moduleId": "m10",
  "titulo": "Certamen 10 · Pruebas de código",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Pruebas de código. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Por qué probar un límite exacto?",
          "respuesta": "Porque distingue errores de comparación como < frente a <=."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué ocurre si una condición de assert es falsa?",
          "respuesta": "Se produce un AssertionError."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Por qué probar un límite exacto?",
          "respuesta": "Porque distingue errores de comparación como < frente a <=."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: una sola prueba feliz cubre todos los bordes.",
          "respuesta": "Falso."
        },
        {
          "pregunta": "¿Qué ocurre si una condición de assert es falsa?",
          "respuesta": "Se produce un AssertionError."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Define una función doble, verifica con assert los casos 0 y 4, y luego imprime LISTO.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "LISTO"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Aserciones para el turno",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define cobro(minutos), que devuelve 20 más 3 por minuto.</li><li>Escribe aserciones para un turno de cero y uno positivo.</li><li>Lee minutos enteros no negativos e imprime el cobro.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2</pre><p><strong>Salida esperada</strong></p><pre>26</pre>",
      "entradaEjemplo": [
        "2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef cobro(minutos):\n    return 20 + 3 * minutos\n\nassert cobro(0) == 20\nassert cobro(3) == 29\nprint(cobro(int(input())))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2"
          ],
          "expectedOutput": "26"
        },
        {
          "tipo": "normal",
          "inputs": [
            "9"
          ],
          "expectedOutput": "47"
        },
        {
          "tipo": "normal",
          "inputs": [
            "12"
          ],
          "expectedOutput": "56"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "20"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1"
          ],
          "expectedOutput": "23"
        },
        {
          "tipo": "borde",
          "inputs": [
            "999"
          ],
          "expectedOutput": "3017"
        }
      ]
    },
    {
      "titulo": "Especificar una frontera",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Escribe un conjunto de pruebas con assert para estado(nivel) con los niveles 39, 40, 79 y 80.</li><li>El contrato es BAJO hasta 39, MEDIO de 40 a 79 y ALTO desde 80.</li><li>Lee niveles enteros en una línea e imprime un estado por nivel.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>20 51 98</pre><p><strong>Salida esperada</strong></p><pre>BAJO\nMEDIO\nALTO</pre>",
      "entradaEjemplo": [
        "20 51 98"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef estado(nivel):\n    if nivel < 40:\n        return 'BAJO'\n    if nivel < 80:\n        return 'MEDIO'\n    return 'ALTO'\n\nassert estado(39) == 'BAJO'\nassert estado(40) == 'MEDIO'\nassert estado(79) == 'MEDIO'\nassert estado(80) == 'ALTO'\nfor x in input().split():\n    print(estado(int(x)))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "20 51 98"
          ],
          "expectedOutput": "BAJO\nMEDIO\nALTO"
        },
        {
          "tipo": "normal",
          "inputs": [
            "62 25"
          ],
          "expectedOutput": "MEDIO\nBAJO"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1 88"
          ],
          "expectedOutput": "BAJO\nALTO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "39 40 79 80"
          ],
          "expectedOutput": "BAJO\nMEDIO\nMEDIO\nALTO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "BAJO"
        },
        {
          "tipo": "borde",
          "inputs": [
            ""
          ],
          "expectedOutput": ""
        }
      ]
    }
  ]
};
