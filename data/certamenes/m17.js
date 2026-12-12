export default {
  "moduleId": "m17",
  "titulo": "Certamen 17 · Regex y procesamiento de texto",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Regex y procesamiento de texto. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué exige re.fullmatch?",
          "respuesta": "Que el patrón cubra toda la cadena."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué entrega findall con dos grupos de captura?",
          "respuesta": "Una lista de tuplas con los valores capturados."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué exige re.fullmatch?",
          "respuesta": "Que el patrón cubra toda la cadena."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: [0-9] selecciona únicamente dígitos ASCII.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué entrega findall con dos grupos de captura?",
          "respuesta": "Una lista de tuplas con los valores capturados."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa una regex para extraer de 'q19, v30, listo' los números y escríbelos separados por espacios.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "19 30"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Etiquetas válidas",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee códigos separados por espacios.</li><li>Selecciona con re.fullmatch los que tienen exactamente dos mayúsculas ASCII, un guion y tres dígitos ASCII. Mantén el orden y muestra una coincidencia por línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>AB-123 xyz AB-2 TT-999</pre><p><strong>Salida esperada</strong></p><pre>AB-123\nTT-999</pre>",
      "entradaEjemplo": [
        "AB-123 xyz AB-2 TT-999"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport re\n\nfor codigo in input().split():\n    if re.fullmatch(r'[A-Z]{2}-[0-9]{3}', codigo):\n        print(codigo)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "AB-123 xyz AB-2 TT-999"
          ],
          "expectedOutput": "AB-123\nTT-999"
        },
        {
          "tipo": "normal",
          "inputs": [
            "CR-599 CR-60 aB-101"
          ],
          "expectedOutput": "CR-599"
        },
        {
          "tipo": "normal",
          "inputs": [
            "AA-009 BB-888"
          ],
          "expectedOutput": "AA-009\nBB-888"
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
            "AB-٠١٢"
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "Z-111 XYZ-123"
          ],
          "expectedOutput": ""
        }
      ]
    },
    {
      "titulo": "Recuento de señales anotadas",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>En una sola línea, extrae anotaciones del tipo [código:valor], donde el código tiene una o más letras ASCII minúsculas y el valor es un entero ASCII con signo menos opcional.</li><li>Ignora anotaciones inválidas.</li><li>Suma por código y muestra código=total en orden alfabético.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>[a:1] nota [b:2] [a:3]</pre><p><strong>Salida esperada</strong></p><pre>a=4\nb=2</pre>",
      "entradaEjemplo": [
        "[a:1] nota [b:2] [a:3]"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport re\n\ntotales = {}\nfor codigo, valor in re.findall(r'\\[([a-z]+):(-?[0-9]+)\\]', input()):\n    totales[codigo] = totales.get(codigo, 0) + int(valor)\nfor codigo in sorted(totales):\n    print(f'{codigo}={totales[codigo]}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "[a:1] nota [b:2] [a:3]"
          ],
          "expectedOutput": "a=4\nb=2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "[o:-5] [o:9] [x:1]"
          ],
          "expectedOutput": "o=4\nx=1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "[t:03][z:1]"
          ],
          "expectedOutput": "t=3\nz=1"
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
            "[q:-2][q:2]"
          ],
          "expectedOutput": "q=0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "[BAD:4] [x:٤] [y:0]"
          ],
          "expectedOutput": "y=0"
        }
      ]
    }
  ]
};
