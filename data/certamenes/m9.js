export default {
  "moduleId": "m9",
  "titulo": "Certamen 9 · Archivos y excepciones",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Archivos y excepciones. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo conviene un bloque with al abrir un archivo?",
          "respuesta": "Cuando queremos que el recurso se cierre al salir del bloque."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué error lanza int('x')?",
          "respuesta": "ValueError."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo conviene un bloque with al abrir un archivo?",
          "respuesta": "Cuando queremos que el recurso se cierre al salir del bloque."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: json.load recibe un archivo ya abierto.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué error lanza int('x')?",
          "respuesta": "ValueError."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Usa try y except ValueError para intentar convertir 'n/d' a entero. Imprime SIN MEDIDA cuando falle.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "SIN MEDIDA"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Inventario recuperable",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y luego n líneas.</li><li>Algunas representan enteros y otras no.</li><li>Intenta convertirlas con int(), cuenta los ValueError y suma solo las válidas.</li><li>Imprime suma y cantidad de errores separadas por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>4\n3\nx\n12\n8</pre><p><strong>Salida esperada</strong></p><pre>23 1</pre>",
      "entradaEjemplo": [
        "4",
        "3",
        "x",
        "12",
        "8"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ntotal = errores = 0\nfor _ in range(int(input())):\n    try:\n        total += int(input())\n    except ValueError:\n        errores += 1\nprint(total, errores)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "3",
            "x",
            "12",
            "8"
          ],
          "expectedOutput": "23 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "5",
            "NA"
          ],
          "expectedOutput": "5 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "-4",
            "+6",
            "x"
          ],
          "expectedOutput": "2 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            ""
          ],
          "expectedOutput": "0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "0"
          ],
          "expectedOutput": "0 0"
        }
      ]
    },
    {
      "titulo": "Acta de conteo",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea JSON.</li><li>Guarda ese texto en acta.json y vuelve a leerlo con with. Si el JSON es inválido, imprime INVALIDO. En una entrada válida el JSON es una lista de enteros. Imprime la cantidad de elementos y su suma, separados por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>[3,4]</pre><p><strong>Salida esperada</strong></p><pre>2 7</pre>",
      "entradaEjemplo": [
        "[3,4]"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\nwith open('acta.json', 'w', encoding='utf-8') as archivo:\n    archivo.write(input())\ntry:\n    with open('acta.json', encoding='utf-8') as archivo:\n        datos = json.load(archivo)\n    print(len(datos), sum(datos))\nexcept json.JSONDecodeError:\n    print('INVALIDO')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "[3,4]"
          ],
          "expectedOutput": "2 7"
        },
        {
          "tipo": "normal",
          "inputs": [
            "[-3,6,10]"
          ],
          "expectedOutput": "3 13"
        },
        {
          "tipo": "normal",
          "inputs": [
            "[11, 7, 1]"
          ],
          "expectedOutput": "3 19"
        },
        {
          "tipo": "borde",
          "inputs": [
            "[]"
          ],
          "expectedOutput": "0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "["
          ],
          "expectedOutput": "INVALIDO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "[0]"
          ],
          "expectedOutput": "1 0"
        }
      ]
    }
  ]
};
