export default {
  "moduleId": "m15",
  "titulo": "Certamen 15 · Herramientas del desarrollador",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Herramientas del desarrollador. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué expresa una extensión de Path?",
          "respuesta": "El sufijo del nombre, como .txt."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué tipo obtenemos al leer la lista TOML [1, 2]?",
          "respuesta": "Una lista Python con dos enteros."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué expresa una extensión de Path?",
          "respuesta": "El sufijo del nombre, como .txt."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: una configuración TOML debe mezclarse con el algoritmo para poder leerse.",
          "respuesta": "Falso."
        },
        {
          "pregunta": "¿Qué tipo obtenemos al leer la lista TOML [1, 2]?",
          "respuesta": "Una lista Python con dos enteros."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Lee el texto TOML turno = 5 con tomllib.loads e imprime el valor de turno.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "5"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Inventario de rutas",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee nombres de archivo separados por espacios.</li><li>Usa pathlib.Path para obtener la extensión. Imprime en orden alfabético solo los nombres con extensión .txt exacta.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>c.txt nota.csv a.txt</pre><p><strong>Salida esperada</strong></p><pre>a.txt\nc.txt</pre>",
      "entradaEjemplo": [
        "c.txt nota.csv a.txt"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom pathlib import Path\n\nfor nombre in sorted(input().split()):\n    if Path(nombre).suffix == '.txt':\n        print(nombre)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "c.txt nota.csv a.txt"
          ],
          "expectedOutput": "a.txt\nc.txt"
        },
        {
          "tipo": "normal",
          "inputs": [
            "registro.csv b.txt"
          ],
          "expectedOutput": "b.txt"
        },
        {
          "tipo": "normal",
          "inputs": [
            "t.txt b.json"
          ],
          "expectedOutput": "t.txt"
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
            "x.txt"
          ],
          "expectedOutput": "x.txt"
        },
        {
          "tipo": "borde",
          "inputs": [
            "a.TXT .txt"
          ],
          "expectedOutput": ""
        }
      ]
    },
    {
      "titulo": "Configuración de relevos",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y luego n líneas TOML con claves puesto y turnos.</li><li>Lee el documento con tomllib y presenta puesto y suma de turnos separados por dos puntos.</li><li>La lista turnos puede estar vacía.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\npuesto = \"sur\"\nturnos = [2,4]</pre><p><strong>Salida esperada</strong></p><pre>sur:6</pre>",
      "entradaEjemplo": [
        "2",
        "puesto = \"sur\"",
        "turnos = [2,4]"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport tomllib\n\ntexto = '\\n'.join(input() for _ in range(int(input())))\nconfig = tomllib.loads(texto)\nprint(f\"{config['puesto']}:{sum(config['turnos'])}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "puesto = \"sur\"",
            "turnos = [2,4]"
          ],
          "expectedOutput": "sur:6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "turnos = [1,8,3]",
            "puesto = \"norte\""
          ],
          "expectedOutput": "norte:12"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "puesto = \"oeste\"",
            "turnos = [1]"
          ],
          "expectedOutput": "oeste:1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "puesto = \"este\"",
            "turnos = []"
          ],
          "expectedOutput": "este:0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "puesto = \"r1\"",
            "turnos = [0]"
          ],
          "expectedOutput": "r1:0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3",
            "# recibido",
            "puesto = \"r2\"",
            "turnos = [2, 2]"
          ],
          "expectedOutput": "r2:4"
        }
      ]
    }
  ]
};
