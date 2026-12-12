export default {
  "moduleId": "mauto",
  "titulo": "Certamen · Automatización",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Automatización. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué devuelve Path.name?",
          "respuesta": "El nombre del último componente de la ruta."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué conserva with_name al cambiar el nombre?",
          "respuesta": "La carpeta de la ruta."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué devuelve Path.name?",
          "respuesta": "El nombre del último componente de la ruta."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: la carpeta debe existir para calcular una ruta con pathlib.",
          "respuesta": "Falso. Una operación léxica no necesita acceder al disco."
        },
        {
          "pregunta": "¿Qué conserva with_name al cambiar el nombre?",
          "respuesta": "La carpeta de la ruta."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Construye con pathlib la ruta simulada reportes/hoy.txt e imprime solo el nombre de archivo.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "hoy.txt"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Nombres de exportación",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee rutas relativas de estilo POSIX separadas por espacios.</li><li>Usa pathlib para mostrar solo el nombre final de cada ruta que termina en .csv, manteniendo el orden. La extensión distingue mayúsculas.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>a/r.csv x.txt b/t.csv</pre><p><strong>Salida esperada</strong></p><pre>r.csv\nt.csv</pre>",
      "entradaEjemplo": [
        "a/r.csv x.txt b/t.csv"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom pathlib import Path\n\nfor entrada in input().split():\n    ruta = Path(entrada)\n    if ruta.suffix == '.csv':\n        print(ruta.name)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "a/r.csv x.txt b/t.csv"
          ],
          "expectedOutput": "r.csv\nt.csv"
        },
        {
          "tipo": "normal",
          "inputs": [
            "x.csv base/x.csv"
          ],
          "expectedOutput": "x.csv\nx.csv"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a/p.csv b/z.txt"
          ],
          "expectedOutput": "p.csv"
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
            "a/z.CSV"
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "z.csv"
          ],
          "expectedOutput": "z.csv"
        }
      ]
    },
    {
      "titulo": "Vista previa de renombrado",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un prefijo sin espacios y luego rutas POSIX separadas por espacios.</li><li>Para cada ruta .txt, imprime la ruta original y la nueva en formato original -&gt; nueva. Conserva la carpeta y antepone el prefijo al nombre completo, separado por un guion. Usa pathlib y mantén el orden.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>b\na/z.txt c/q.txt</pre><p><strong>Salida esperada</strong></p><pre>a/z.txt -&gt; a/b-z.txt\nc/q.txt -&gt; c/b-q.txt</pre>",
      "entradaEjemplo": [
        "b",
        "a/z.txt c/q.txt"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom pathlib import Path\n\nprefijo = input()\nfor original in input().split():\n    ruta = Path(original)\n    if ruta.suffix == '.txt':\n        nueva = ruta.with_name(f'{prefijo}-{ruta.name}')\n        print(f'{original} -> {nueva.as_posix()}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "b",
            "a/z.txt c/q.txt"
          ],
          "expectedOutput": "a/z.txt -> a/b-z.txt\nc/q.txt -> c/b-q.txt"
        },
        {
          "tipo": "normal",
          "inputs": [
            "r",
            "x.txt y.json"
          ],
          "expectedOutput": "x.txt -> r-x.txt"
        },
        {
          "tipo": "normal",
          "inputs": [
            "c",
            "x/y/a.txt z.txt"
          ],
          "expectedOutput": "x/y/a.txt -> x/y/c-a.txt\nz.txt -> c-z.txt"
        },
        {
          "tipo": "borde",
          "inputs": [
            "p",
            ""
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "x",
            "a/A.TXT"
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "v",
            "a.txt"
          ],
          "expectedOutput": "a.txt -> v-a.txt"
        }
      ]
    }
  ]
};
