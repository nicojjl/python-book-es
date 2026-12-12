export default {
  "moduleId": "mweb",
  "titulo": "Certamen · Web y APIs",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Web y APIs. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué ventaja ofrece urlencode?",
          "respuesta": "Codifica caracteres reservados de nombres y valores de parámetros."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué serie de códigos HTTP representa respuestas exitosas?",
          "respuesta": "200 a 299."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué ventaja ofrece urlencode?",
          "respuesta": "Codifica caracteres reservados de nombres y valores de parámetros."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: si el cuerpo esperado es JSON, conviene tratar aparte un cuerpo que no se puede interpretar.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué serie de códigos HTTP representa respuestas exitosas?",
          "respuesta": "200 a 299."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa urlencode para codificar un único parámetro q con el valor 'agua fria'. Imprime solo la consulta.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "q=agua+fria"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Enlace de consulta",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un texto y un número entero positivo de página en líneas separadas.</li><li>Construye la consulta con urllib.parse.urlencode, en orden q, page. Imprime la ruta /buscar? seguida de la consulta.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>luz azul\n2</pre><p><strong>Salida esperada</strong></p><pre>/buscar?q=luz+azul&amp;page=2</pre>",
      "entradaEjemplo": [
        "luz azul",
        "2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom urllib.parse import urlencode\n\nconsulta = input()\npagina = int(input())\nprint('/buscar?' + urlencode({'q': consulta, 'page': pagina}))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "luz azul",
            "2"
          ],
          "expectedOutput": "/buscar?q=luz+azul&page=2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a&b",
            "5"
          ],
          "expectedOutput": "/buscar?q=a%26b&page=5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "uno/dos",
            "10"
          ],
          "expectedOutput": "/buscar?q=uno%2Fdos&page=10"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "1"
          ],
          "expectedOutput": "/buscar?q=&page=1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "café",
            "1"
          ],
          "expectedOutput": "/buscar?q=caf%C3%A9&page=1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "+",
            "3"
          ],
          "expectedOutput": "/buscar?q=%2B&page=3"
        }
      ]
    },
    {
      "titulo": "Resumen de respuesta HTTP",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee el código entero de estado y el cuerpo en JSON, uno por línea.</li><li>Para estados entre 200 y 299 lee el campo items, una lista, e imprime OK y su largo separados por un espacio.</li><li>Para otros estados imprime ERROR y el código.</li><li>Si el estado es exitoso pero el cuerpo no es JSON válido, imprime INVALIDO.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>200\n{\"items\":[1,2]}</pre><p><strong>Salida esperada</strong></p><pre>OK 2</pre>",
      "entradaEjemplo": [
        "200",
        "{\"items\":[1,2]}"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\nestado = int(input())\ncuerpo = input()\nif not 200 <= estado <= 299:\n    print('ERROR', estado)\nelse:\n    try:\n        datos = json.loads(cuerpo)\n        print('OK', len(datos['items']))\n    except json.JSONDecodeError:\n        print('INVALIDO')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "200",
            "{\"items\":[1,2]}"
          ],
          "expectedOutput": "OK 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "404",
            "{}"
          ],
          "expectedOutput": "ERROR 404"
        },
        {
          "tipo": "normal",
          "inputs": [
            "201",
            "{\"items\":[\"x\"]}"
          ],
          "expectedOutput": "OK 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "299",
            "{\"items\":[]}"
          ],
          "expectedOutput": "OK 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "300",
            "{"
          ],
          "expectedOutput": "ERROR 300"
        },
        {
          "tipo": "borde",
          "inputs": [
            "200",
            "{"
          ],
          "expectedOutput": "INVALIDO"
        }
      ]
    }
  ]
};
