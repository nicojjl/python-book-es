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
      "titulo": "Previsualizar una reorganización sin colisiones",
      "enunciado_html_seguro": "<p>Un lote automatizado cambia nombres de archivos. Genera un plan de movimientos compatible con los archivos que quedarían intactos.</p><h3>Contrato</h3><ol><li>Lee N y N nombres únicos sin espacios, luego M y M líneas origen destino. Cada origen aparece como máximo una vez; las órdenes se evalúan en el orden recibido.</li><li>Acepta un cambio solo si su origen existe y el destino está libre en ese instante. Si origen y destino son iguales y el origen existe, imprime IGUAL. Si falta origen, imprime FALTA. Si destino está ocupado por otro archivo, imprime CHOQUE.</li><li>Por un cambio exitoso imprime MOVER origen destino y actualiza la ocupación simulada. Finalmente imprime los nombres ordenados, o - si no hay archivos.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\na.csv\nb.csv\ninforme.txt\n4\na.csv b.csv\nb.csv b-final.csv\ninforme.txt informe.txt\nx.csv nuevo.csv</pre><p><strong>Salida</strong></p><pre>CHOQUE b.csv\nMOVER b.csv b-final.csv\nIGUAL informe.txt\nFALTA x.csv\na.csv b-final.csv informe.txt</pre>",
      "entradaEjemplo": [
        "3",
        "a.csv",
        "b.csv",
        "informe.txt",
        "4",
        "a.csv b.csv",
        "b.csv b-final.csv",
        "informe.txt informe.txt",
        "x.csv nuevo.csv"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "archivos = {input() for _ in range(int(input()))}\nfor _ in range(int(input())):\n    origen, destino = input().split()\n    if origen not in archivos:\n        print(\"FALTA\", origen)\n    elif origen == destino:\n        print(\"IGUAL\", origen)\n    elif destino in archivos:\n        print(\"CHOQUE\", destino)\n    else:\n        archivos.remove(origen)\n        archivos.add(destino)\n        print(\"MOVER\", origen, destino)\nprint(\" \".join(sorted(archivos)) or \"-\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "a.csv",
            "b.csv",
            "informe.txt",
            "4",
            "a.csv b.csv",
            "b.csv b-final.csv",
            "informe.txt informe.txt",
            "x.csv nuevo.csv"
          ],
          "expectedOutput": "CHOQUE b.csv\nMOVER b.csv b-final.csv\nIGUAL informe.txt\nFALTA x.csv\na.csv b-final.csv informe.txt"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A",
            "B",
            "2",
            "B C",
            "A B"
          ],
          "expectedOutput": "MOVER B C\nMOVER A B\nB C"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A",
            "B",
            "2",
            "A B",
            "B A"
          ],
          "expectedOutput": "CHOQUE B\nCHOQUE A\nA B"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": "-"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "1",
            "X X"
          ],
          "expectedOutput": "FALTA X\n-"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "A",
            "3",
            "A B",
            "B C",
            "C D"
          ],
          "expectedOutput": "MOVER A B\nMOVER B C\nMOVER C D\nD"
        }
      ]
    },
    {
      "titulo": "Rotación de lotes de respaldo",
      "enunciado_html_seguro": "<p>Un registro de respaldos contiene reintentos y entregas defectuosas. Propón qué copias conservar y cuáles descartar sin borrar datos reales.</p><h3>Contrato</h3><ol><li>Lee retención K, luego N y N líneas servicio fecha estado etiqueta. La fecha es AAAA-MM-DD válida. Estado es OK o ERROR, etiqueta es única y no contiene espacios.</li><li>Para un servicio y fecha, la última entrada OK es la copia vigente. Los ERROR no sustituyen una copia OK y no aparecen en la salida.</li><li>Por servicio conserva hasta K copias vigentes de fechas más recientes. Todas las otras copias OK se descartan, incluidas las reemplazadas el mismo día.</li><li>Imprime CONSERVAR y las etiquetas ordenadas alfabéticamente o -. Después imprime DESCARTAR con el mismo formato.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>1\n5\nA 2025-01-01 OK a\nA 2025-01-02 OK b\nA 2025-01-02 ERROR c\nA 2025-01-02 OK d\nB 2025-01-01 OK e</pre><p><strong>Salida</strong></p><pre>CONSERVAR d e\nDESCARTAR a b</pre>",
      "entradaEjemplo": [
        "1",
        "5",
        "A 2025-01-01 OK a",
        "A 2025-01-02 OK b",
        "A 2025-01-02 ERROR c",
        "A 2025-01-02 OK d",
        "B 2025-01-01 OK e"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "k = int(input())\nvigentes = {}\ncopias_ok = set()\nfor _ in range(int(input())):\n    servicio, fecha, estado, etiqueta = input().split()\n    if estado == \"OK\":\n        vigentes.setdefault(servicio, {})[fecha] = etiqueta\n        copias_ok.add(etiqueta)\nconservar = set()\nfor fechas in vigentes.values():\n    conservar.update(fechas[fecha] for fecha in sorted(fechas, reverse=True)[:k])\nprint(\"CONSERVAR\", \" \".join(sorted(conservar)) or \"-\")\nprint(\"DESCARTAR\", \" \".join(sorted(copias_ok - conservar)) or \"-\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "5",
            "A 2025-01-01 OK a",
            "A 2025-01-02 OK b",
            "A 2025-01-02 ERROR c",
            "A 2025-01-02 OK d",
            "B 2025-01-01 OK e"
          ],
          "expectedOutput": "CONSERVAR d e\nDESCARTAR a b"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "3",
            "B 2025-03-01 OK z",
            "B 2025-01-01 OK a",
            "B 2025-02-01 OK m"
          ],
          "expectedOutput": "CONSERVAR m z\nDESCARTAR a"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "2",
            "A 2025-01-01 OK x",
            "A 2025-01-01 ERROR y"
          ],
          "expectedOutput": "CONSERVAR x\nDESCARTAR -"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "1",
            "A 2025-01-01 OK x"
          ],
          "expectedOutput": "CONSERVAR -\nDESCARTAR x"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "0"
          ],
          "expectedOutput": "CONSERVAR -\nDESCARTAR -"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1",
            "A 2025-01-01 ERROR z"
          ],
          "expectedOutput": "CONSERVAR -\nDESCARTAR -"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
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
  },
  "revision": 2
};
