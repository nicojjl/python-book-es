export default {
  "moduleId": "m7",
  "titulo": "Certamen 7 · Funciones",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Funciones. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace return?",
          "respuesta": "Termina la función y entrega un valor al llamador."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué diferencia hay entre un parámetro y un argumento?",
          "respuesta": "El parámetro se declara en la función. El argumento es el valor que se pasa al invocarla."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace return?",
          "respuesta": "Termina la función y entrega un valor al llamador."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: print y return son intercambiables.",
          "respuesta": "Falso. Imprimir no devuelve el valor."
        },
        {
          "pregunta": "¿Qué diferencia hay entre un parámetro y un argumento?",
          "respuesta": "El parámetro se declara en la función. El argumento es el valor que se pasa al invocarla."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Define segundos(minutos) e imprime el resultado de invocarla con 7.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "420"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Conversión repetible",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define una función llamada minutos_totales(horas, minutos) que devuelva el total en minutos.</li><li>Lee horas y minutos enteros no negativos en dos líneas y muestra el resultado con una única llamada a print.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\n10</pre><p><strong>Salida esperada</strong></p><pre>130</pre>",
      "entradaEjemplo": [
        "2",
        "10"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef minutos_totales(horas, minutos):\n    return horas * 60 + minutos\n\nhoras = int(input())\nminutos = int(input())\nprint(minutos_totales(horas, minutos))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "10"
          ],
          "expectedOutput": "130"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "30"
          ],
          "expectedOutput": "270"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "59"
          ],
          "expectedOutput": "119"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": "0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "59"
          ],
          "expectedOutput": "59"
        },
        {
          "tipo": "borde",
          "inputs": [
            "12",
            "0"
          ],
          "expectedOutput": "720"
        }
      ]
    },
    {
      "titulo": "Tarifa de bodega",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define tarifa(peso, distancia) y úsala para cada ruta.</li><li>Lee primero un entero n y luego n líneas con peso entero no negativo y distancia entera no negativa.</li><li>La tarifa es 25 más 2 por unidad de peso.</li><li>Agrega 15 cuando la distancia es mayor a 30.</li><li>Imprime la tarifa de cada ruta en su propia línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\n9 31\n5 25</pre><p><strong>Salida esperada</strong></p><pre>58\n35</pre>",
      "entradaEjemplo": [
        "2",
        "9 31",
        "5 25"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef tarifa(peso, distancia):\n    total = 25 + 2 * peso\n    if distancia > 30:\n        total += 15\n    return total\n\nfor _ in range(int(input())):\n    peso, distancia = input().split()\n    print(tarifa(int(peso), int(distancia)))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "9 31",
            "5 25"
          ],
          "expectedOutput": "58\n35"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "12 88"
          ],
          "expectedOutput": "64"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "3 8",
            "4 90"
          ],
          "expectedOutput": "31\n48"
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
            "0 30"
          ],
          "expectedOutput": "25"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "0 31"
          ],
          "expectedOutput": "40"
        }
      ]
    }
  ]
};
