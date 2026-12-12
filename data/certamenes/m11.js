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
  ]
};
