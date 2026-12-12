export default {
  "moduleId": "m14",
  "titulo": "Certamen 14 · Errores, recursos y datos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Errores, recursos y datos. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué considera csv.reader una fila?",
          "respuesta": "Una secuencia de campos que interpreta separadores y comillas."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué representa timedelta?",
          "respuesta": "Una diferencia temporal."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué considera csv.reader una fila?",
          "respuesta": "Una secuencia de campos que interpreta separadores y comillas."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: dividir por comas a mano siempre interpreta los campos entre comillas.",
          "respuesta": "Falso."
        },
        {
          "pregunta": "¿Qué representa timedelta?",
          "respuesta": "Una diferencia temporal."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa csv.reader para obtener la segunda columna de la fila 'verde,8' e imprímela.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "8"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Punto de corte",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una fecha ISO AAAA-MM-DD y una cantidad entera de días que puede ser negativa.</li><li>Usa datetime.date y timedelta para calcular la fecha de llegada. Imprime la fecha ISO o INVALIDA si la fecha inicial no existe.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2024-01-25\n12</pre><p><strong>Salida esperada</strong></p><pre>2024-02-06</pre>",
      "entradaEjemplo": [
        "2024-01-25",
        "12"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom datetime import date, timedelta\n\ntexto = input()\ndias = int(input())\ntry:\n    origen = date.fromisoformat(texto)\nexcept ValueError:\n    print('INVALIDA')\nelse:\n    print((origen + timedelta(days=dias)).isoformat())",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2024-01-25",
            "12"
          ],
          "expectedOutput": "2024-02-06"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2023-12-30",
            "3"
          ],
          "expectedOutput": "2024-01-02"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2025-04-02",
            "-5"
          ],
          "expectedOutput": "2025-03-28"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2024-02-28",
            "1"
          ],
          "expectedOutput": "2024-02-29"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2023-02-29",
            "3"
          ],
          "expectedOutput": "INVALIDA"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2025-02-03",
            "0"
          ],
          "expectedOutput": "2025-02-03"
        }
      ]
    },
    {
      "titulo": "Parte de recepción CSV",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y luego n líneas CSV sin encabezado.</li><li>Cada fila contiene nombre y cantidad entera.</li><li>El nombre puede contener comas entrecomilladas según CSV.</li><li>Usa csv.reader, suma por nombre e imprime en orden alfabético con formato nombre:total.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\nroca,2\nagua,3\nroca,4</pre><p><strong>Salida esperada</strong></p><pre>agua:3\nroca:6</pre>",
      "entradaEjemplo": [
        "3",
        "roca,2",
        "agua,3",
        "roca,4"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\n\nlineas = [input() for _ in range(int(input()))]\ntotales = {}\nfor nombre, cantidad in csv.reader(lineas):\n    totales[nombre] = totales.get(nombre, 0) + int(cantidad)\nfor nombre in sorted(totales):\n    print(f'{nombre}:{totales[nombre]}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "roca,2",
            "agua,3",
            "roca,4"
          ],
          "expectedOutput": "agua:3\nroca:6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "roca,2",
            "agua,3"
          ],
          "expectedOutput": "agua:3\nroca:2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "luz,0",
            "luz,7"
          ],
          "expectedOutput": "luz:7"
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
            "\"azul, claro\",5"
          ],
          "expectedOutput": "azul, claro:5"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "a,3",
            "a,-3"
          ],
          "expectedOutput": "a:0"
        }
      ]
    }
  ]
};
