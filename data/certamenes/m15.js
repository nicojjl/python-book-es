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
      "titulo": "Simulador reproducible de una CLI de despliegue",
      "enunciado_html_seguro": "<p>Una herramienta de despliegue lee argumentos, verifica la versión y protege producción. Separa el análisis de los argumentos de las reglas del despliegue en funciones con tipos anotados.</p><h3>Contrato</h3><ol><li>Lee N y luego N líneas separadas por espacios. Los comandos posibles son publicar y verificar. Opciones: --entorno (prueba o produccion, por defecto prueba), --version (entero del 1 al 100, obligatorio) y --confirmar (bandera).</li><li>Cada opción con valor consume el siguiente argumento. Opciones desconocidas, valores incorrectos, ausencia de versión y ayuda cuentan como USO. Si repites una opción con valor, gana la última aparición. Un valor inválido produce USO aunque la misma opción aparezca después con un valor válido.</li><li>Verificar imprime OK más entorno y versión. Publicar en producción sin confirmar imprime BLOQUEADO. Los demás publicar imprimen PUBLICADO más entorno y versión.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\npublicar --version 9\npublicar --version 10 --entorno produccion\nverificar --version 1 --entorno produccion\npublicar --entorno produccion --confirmar --version 2</pre><p><strong>Salida</strong></p><pre>PUBLICADO prueba 9\nBLOQUEADO\nOK produccion 1\nPUBLICADO produccion 2</pre>",
      "entradaEjemplo": [
        "4",
        "publicar --version 9",
        "publicar --version 10 --entorno produccion",
        "verificar --version 1 --entorno produccion",
        "publicar --entorno produccion --confirmar --version 2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "def analizar(tokens: list[str]) -> tuple[str, str, int, bool]:\n    if not tokens or tokens[0] not in (\"publicar\", \"verificar\"):\n        raise ValueError()\n    entorno, version, confirmar = \"prueba\", None, False\n    opciones = iter(tokens[1:])\n    for opcion in opciones:\n        if opcion == \"--confirmar\":\n            confirmar = True\n            continue\n        valor = next(opciones, None)\n        if opcion == \"--version\" and valor is not None:\n            version = int(valor)\n            if not 1 <= version <= 100:\n                raise ValueError()\n        elif opcion == \"--entorno\" and valor in (\"prueba\", \"produccion\"):\n            entorno = valor\n        else:\n            raise ValueError()\n    if version is None:\n        raise ValueError()\n    return tokens[0], entorno, version, confirmar\n\ndef decidir(accion: str, entorno: str, version: int, confirmar: bool) -> str:\n    if accion == \"verificar\":\n        return f\"OK {entorno} {version}\"\n    if entorno == \"produccion\" and not confirmar:\n        return \"BLOQUEADO\"\n    return f\"PUBLICADO {entorno} {version}\"\n\nfor _ in range(int(input())):\n    try:\n        print(decidir(*analizar(input().split())))\n    except ValueError:\n        print(\"USO\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "publicar --version 9",
            "publicar --version 10 --entorno produccion",
            "verificar --version 1 --entorno produccion",
            "publicar --entorno produccion --confirmar --version 2"
          ],
          "expectedOutput": "PUBLICADO prueba 9\nBLOQUEADO\nOK produccion 1\nPUBLICADO produccion 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "verificar",
            "verificar --version 101",
            "verificar --vers 1"
          ],
          "expectedOutput": "USO\nUSO\nUSO"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "verificar --version 1 --version 100"
          ],
          "expectedOutput": "OK prueba 100"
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
            "2",
            "",
            "verificar --help"
          ],
          "expectedOutput": "USO\nUSO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "borrar --version 1",
            "verificar --version 0"
          ],
          "expectedOutput": "USO\nUSO"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "verificar --version 999 --version 5",
            "verificar --version 3 --version 5"
          ],
          "expectedOutput": "USO\nOK prueba 5"
        }
      ]
    },
    {
      "titulo": "Plan de tareas con dependencias verificables",
      "enunciado_html_seguro": "<p>Una compilación debe ejecutar un conjunto de tareas en orden reproducible. Rechaza referencias inexistentes y reporta los ciclos al final del plan parcial.</p><h3>Contrato</h3><ol><li>Lee N y N líneas tarea dependencias. Tarea es única y dependencias es - o nombres separados por coma. Una referencia repetida cuenta una sola vez.</li><li>Si alguna dependencia es desconocida, imprime DESCONOCIDA y el primer nombre desconocido en orden alfabético. No imprimas un plan parcial.</li><li>En otro caso, selecciona en cada paso la primera tarea disponible por orden alfabético (dependencias ya completadas). Imprime las seleccionadas en una línea separadas por espacios, o - si ninguna.</li><li>Si quedaron tareas, imprime CICLO y todos los nombres pendientes ordenados; pueden incluir tareas bloqueadas por un ciclo. Si no, imprime OK.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\nlint -\nbuild lint\ncheck lint\nrelease build,check</pre><p><strong>Salida</strong></p><pre>lint build check release\nOK</pre>",
      "entradaEjemplo": [
        "4",
        "lint -",
        "build lint",
        "check lint",
        "release build,check"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "pendientes = {}\nfor _ in range(int(input())):\n    nombre, deps = input().split()\n    pendientes[nombre] = set() if deps == \"-\" else set(deps.split(\",\"))\ndesconocidas = {d for deps in pendientes.values() for d in deps if d not in pendientes}\nif desconocidas:\n    print(\"DESCONOCIDA\", min(desconocidas))\nelse:\n    completadas = set()\n    plan = []\n    while pendientes:\n        listas = [tarea for tarea, deps in pendientes.items() if deps <= completadas]\n        if not listas:\n            break\n        tarea = min(listas)\n        completadas.add(tarea)\n        plan.append(tarea)\n        del pendientes[tarea]\n    print(\" \".join(plan) or \"-\")\n    if pendientes:\n        print(\"CICLO\", *sorted(pendientes))\n    else:\n        print(\"OK\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "4",
            "lint -",
            "build lint",
            "check lint",
            "release build,check"
          ],
          "expectedOutput": "lint build check release\nOK"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "A B",
            "B A",
            "C -"
          ],
          "expectedOutput": "C\nCICLO A B"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "A U,Z",
            "B R",
            "C -"
          ],
          "expectedOutput": "DESCONOCIDA R"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "-\nOK"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "A A"
          ],
          "expectedOutput": "-\nCICLO A"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3",
            "D -",
            "C D,D",
            "Z -"
          ],
          "expectedOutput": "D C Z\nOK"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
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
    ],
    "2": [
      {
        "titulo": "Simulador reproducible de una CLI de despliegue",
        "enunciado_html_seguro": "<p>Una herramienta de despliegue lee argumentos, verifica la versión y protege producción. Separa el análisis de los argumentos de las reglas del despliegue en funciones con tipos anotados.</p><h3>Contrato</h3><ol><li>Lee N y luego N líneas separadas por espacios. Los comandos posibles son publicar y verificar. Opciones: --entorno (prueba o produccion, por defecto prueba), --version (entero del 1 al 100, obligatorio) y --confirmar (bandera).</li><li>Cada opción con valor consume el siguiente argumento. Opciones desconocidas, valores incorrectos, ausencia de versión y ayuda cuentan como USO. Las opciones pueden repetirse: gana el último valor válido.</li><li>Verificar imprime OK más entorno y versión. Publicar en producción sin confirmar imprime BLOQUEADO. Los demás publicar imprimen PUBLICADO más entorno y versión.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\npublicar --version 9\npublicar --version 10 --entorno produccion\nverificar --version 1 --entorno produccion\npublicar --entorno produccion --confirmar --version 2</pre><p><strong>Salida</strong></p><pre>PUBLICADO prueba 9\nBLOQUEADO\nOK produccion 1\nPUBLICADO produccion 2</pre>",
        "entradaEjemplo": [
          "4",
          "publicar --version 9",
          "publicar --version 10 --entorno produccion",
          "verificar --version 1 --entorno produccion",
          "publicar --entorno produccion --confirmar --version 2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "def analizar(tokens: list[str]) -> tuple[str, str, int, bool]:\n    if not tokens or tokens[0] not in (\"publicar\", \"verificar\"):\n        raise ValueError()\n    entorno, version, confirmar = \"prueba\", None, False\n    opciones = iter(tokens[1:])\n    for opcion in opciones:\n        if opcion == \"--confirmar\":\n            confirmar = True\n            continue\n        valor = next(opciones, None)\n        if opcion == \"--version\" and valor is not None:\n            version = int(valor)\n            if not 1 <= version <= 100:\n                raise ValueError()\n        elif opcion == \"--entorno\" and valor in (\"prueba\", \"produccion\"):\n            entorno = valor\n        else:\n            raise ValueError()\n    if version is None:\n        raise ValueError()\n    return tokens[0], entorno, version, confirmar\n\ndef decidir(accion: str, entorno: str, version: int, confirmar: bool) -> str:\n    if accion == \"verificar\":\n        return f\"OK {entorno} {version}\"\n    if entorno == \"produccion\" and not confirmar:\n        return \"BLOQUEADO\"\n    return f\"PUBLICADO {entorno} {version}\"\n\nfor _ in range(int(input())):\n    try:\n        print(decidir(*analizar(input().split())))\n    except ValueError:\n        print(\"USO\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "publicar --version 9",
              "publicar --version 10 --entorno produccion",
              "verificar --version 1 --entorno produccion",
              "publicar --entorno produccion --confirmar --version 2"
            ],
            "expectedOutput": "PUBLICADO prueba 9\nBLOQUEADO\nOK produccion 1\nPUBLICADO produccion 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "verificar",
              "verificar --version 101",
              "verificar --vers 1"
            ],
            "expectedOutput": "USO\nUSO\nUSO"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "verificar --version 1 --version 100"
            ],
            "expectedOutput": "OK prueba 100"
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
              "2",
              "",
              "verificar --help"
            ],
            "expectedOutput": "USO\nUSO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "borrar --version 1",
              "verificar --version 0"
            ],
            "expectedOutput": "USO\nUSO"
          }
        ]
      },
      {
        "titulo": "Plan de tareas con dependencias verificables",
        "enunciado_html_seguro": "<p>Una compilación debe ejecutar un conjunto de tareas en orden reproducible. Rechaza referencias inexistentes y reporta los ciclos al final del plan parcial.</p><h3>Contrato</h3><ol><li>Lee N y N líneas tarea dependencias. Tarea es única y dependencias es - o nombres separados por coma. Una referencia repetida cuenta una sola vez.</li><li>Si alguna dependencia es desconocida, imprime DESCONOCIDA y el primer nombre desconocido en orden alfabético. No imprimas un plan parcial.</li><li>En otro caso, selecciona en cada paso la primera tarea disponible por orden alfabético (dependencias ya completadas). Imprime las seleccionadas en una línea separadas por espacios, o - si ninguna.</li><li>Si quedaron tareas, imprime CICLO y todos los nombres pendientes ordenados; pueden incluir tareas bloqueadas por un ciclo. Si no, imprime OK.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\nlint -\nbuild lint\ncheck lint\nrelease build,check</pre><p><strong>Salida</strong></p><pre>lint build check release\nOK</pre>",
        "entradaEjemplo": [
          "4",
          "lint -",
          "build lint",
          "check lint",
          "release build,check"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "pendientes = {}\nfor _ in range(int(input())):\n    nombre, deps = input().split()\n    pendientes[nombre] = set() if deps == \"-\" else set(deps.split(\",\"))\ndesconocidas = {d for deps in pendientes.values() for d in deps if d not in pendientes}\nif desconocidas:\n    print(\"DESCONOCIDA\", min(desconocidas))\nelse:\n    completadas = set()\n    plan = []\n    while pendientes:\n        listas = [tarea for tarea, deps in pendientes.items() if deps <= completadas]\n        if not listas:\n            break\n        tarea = min(listas)\n        completadas.add(tarea)\n        plan.append(tarea)\n        del pendientes[tarea]\n    print(\" \".join(plan) or \"-\")\n    if pendientes:\n        print(\"CICLO\", *sorted(pendientes))\n    else:\n        print(\"OK\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "lint -",
              "build lint",
              "check lint",
              "release build,check"
            ],
            "expectedOutput": "lint build check release\nOK"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A B",
              "B A",
              "C -"
            ],
            "expectedOutput": "C\nCICLO A B"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A U,Z",
              "B R",
              "C -"
            ],
            "expectedOutput": "DESCONOCIDA R"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "-\nOK"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "A A"
            ],
            "expectedOutput": "-\nCICLO A"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3",
              "D -",
              "C D,D",
              "Z -"
            ],
            "expectedOutput": "D C Z\nOK"
          }
        ]
      }
    ]
  },
  "revision": 3
};
