export default {
  "moduleId": "mportafolio",
  "titulo": "Certamen · Proyecto final",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Proyecto final. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué ordena sort_keys=True al convertir a JSON?",
          "respuesta": "Las claves de los objetos."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué conviene devolver desde una función de procesamiento?",
          "respuesta": "Datos que el llamador pueda reutilizar o presentar."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué ordena sort_keys=True al convertir a JSON?",
          "respuesta": "Las claves de los objetos."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: separar el cálculo de la impresión facilita probarlo.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué conviene devolver desde una función de procesamiento?",
          "respuesta": "Datos que el llamador pueda reutilizar o presentar."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Escribe una función que cuente las apariciones de la letra 'a' en 'ala' y muestra el resultado.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "2"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Conciliación de pedidos desde un catálogo JSON",
      "enunciado_html_seguro": "<p>Entrega un componente que resuelve revisiones de pedidos, valida contra stock y presupuesto y deja un reporte reproducible en JSON. Trabaja íntegramente con entradas locales.</p><h3>Contrato</h3><ol><li>Lee JSON con stock por producto y presupuesto no negativo. Después N y N objetos JSON con id, producto, unidades y costo unitario. Unidades son positivas, costo no negativo. Los ids de texto repetidos sustituyen datos pero conservan su primera posición.</li><li>Procesa pedidos por primera aparición de id. Rechaza en orden de prioridad por PRODUCTO, STOCK o PRESUPUESTO. Confirma solo si ambas capacidades alcanzan y descuenta stock y costo total en conjunto.</li><li>Por cada pedido imprime id y código (OK o motivo). Al final imprime un objeto JSON con las claves saldo, stock, aceptados, en ese orden. Ordena las claves internas de stock por nombre; aceptados tiene ids en orden de procesamiento. Usa el separador estándar de json.dumps.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}\n3\n{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}\n{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}\n{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}</pre><p><strong>Salida</strong></p><pre>x OK\ny STOCK\n{\"saldo\": 4, \"stock\": {\"A\": 1, \"B\": 2}, \"aceptados\": [\"x\"]}</pre>",
      "entradaEjemplo": [
        "{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}",
        "3",
        "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}",
        "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}",
        "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import json\n\nconfig = json.loads(input())\nstock = config[\"stock\"]\nsaldo = config[\"presupuesto\"]\npedidos = {}\nfor _ in range(int(input())):\n    pedido = json.loads(input())\n    pedidos[pedido[\"id\"]] = pedido\naceptados = []\nfor ident, pedido in pedidos.items():\n    producto, n = pedido[\"producto\"], pedido[\"unidades\"]\n    gasto = n * pedido[\"costo\"]\n    if producto not in stock:\n        estado = \"PRODUCTO\"\n    elif n > stock[producto]:\n        estado = \"STOCK\"\n    elif gasto > saldo:\n        estado = \"PRESUPUESTO\"\n    else:\n        saldo -= gasto\n        stock[producto] -= n\n        aceptados.append(ident)\n        estado = \"OK\"\n    print(ident, estado)\nprint(json.dumps({\"saldo\": saldo, \"stock\": dict(sorted(stock.items())), \"aceptados\": aceptados}))\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}",
            "3",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}",
            "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}"
          ],
          "expectedOutput": "x OK\ny STOCK\n{\"saldo\": 4, \"stock\": {\"A\": 1, \"B\": 2}, \"aceptados\": [\"x\"]}"
        },
        {
          "tipo": "normal",
          "inputs": [
            "{\"stock\":{\"A\":3},\"presupuesto\":1}",
            "2",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":2,\"costo\":1}",
            "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":1,\"costo\":1}"
          ],
          "expectedOutput": "x PRESUPUESTO\ny OK\n{\"saldo\": 0, \"stock\": {\"A\": 2}, \"aceptados\": [\"y\"]}"
        },
        {
          "tipo": "normal",
          "inputs": [
            "{\"stock\":{},\"presupuesto\":4}",
            "1",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":0}"
          ],
          "expectedOutput": "x PRODUCTO\n{\"saldo\": 4, \"stock\": {}, \"aceptados\": []}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "{\"stock\":{},\"presupuesto\":0}",
            "0"
          ],
          "expectedOutput": "{\"saldo\": 0, \"stock\": {}, \"aceptados\": []}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "{\"stock\":{\"A\":1},\"presupuesto\":0}",
            "1",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":0}"
          ],
          "expectedOutput": "x OK\n{\"saldo\": 0, \"stock\": {\"A\": 0}, \"aceptados\": [\"x\"]}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "{\"stock\":{\"A\":0},\"presupuesto\":0}",
            "1",
            "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":2}"
          ],
          "expectedOutput": "x STOCK\n{\"saldo\": 0, \"stock\": {\"A\": 0}, \"aceptados\": []}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "{\"stock\":{\"A\":3,\"B\":2},\"presupuesto\":3}",
            "4",
            "{\"id\":\"r\",\"producto\":\"A\",\"unidades\":1,\"costo\":1}",
            "{\"id\":\"s\",\"producto\":\"B\",\"unidades\":2,\"costo\":2}",
            "{\"id\":\"r\",\"producto\":\"B\",\"unidades\":1,\"costo\":3}",
            "{\"id\":\"t\",\"producto\":\"A\",\"unidades\":1,\"costo\":0}"
          ],
          "expectedOutput": "r OK\ns STOCK\nt OK\n{\"saldo\": 0, \"stock\": {\"A\": 2, \"B\": 1}, \"aceptados\": [\"r\", \"t\"]}"
        }
      ]
    },
    {
      "titulo": "Registro de incidentes exportable",
      "enunciado_html_seguro": "<p>Implementa una bitácora de incidentes con transiciones válidas, resumen por equipo y preservación del historial ante entradas inválidas.</p><h3>Contrato</h3><ol><li>Lee N y N líneas: equipo id separados por espacio. Los ids iniciales son únicos y todos parten ABIERTOS. Lee M y M órdenes CERRAR id, REABRIR id o MOVER id equipo.</li><li>Rechaza con FALTA si el id no existe. CERRAR abierto lo cierra y REABRIR cerrado lo abre. Repetir su estado o mover a su mismo equipo imprime SIN CAMBIO. Mover a un equipo distinto cambia solo el equipo. Cada cambio imprime OK y aumenta la cantidad de cambios del incidente.</li><li>Al final imprime equipo y cantidad de abiertos, solo para equipos con abiertos, ordenados por mayor cantidad y luego nombre. Después imprime TOTAL y número de cambios válidos. Incluye en este total los cambios de incidentes ya cerrados.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nA x\nB y\n5\nCERRAR x\nMOVER x B\nREABRIR x\nMOVER y B\nCERRAR z</pre><p><strong>Salida</strong></p><pre>OK\nOK\nOK\nSIN CAMBIO\nFALTA\nB 2\nTOTAL 3</pre>",
      "entradaEjemplo": [
        "2",
        "A x",
        "B y",
        "5",
        "CERRAR x",
        "MOVER x B",
        "REABRIR x",
        "MOVER y B",
        "CERRAR z"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "incidentes = {}\nfor _ in range(int(input())):\n    equipo, ident = input().split()\n    incidentes[ident] = {\"equipo\": equipo, \"abierto\": True, \"cambios\": 0}\nfor _ in range(int(input())):\n    accion, ident, *args = input().split()\n    if ident not in incidentes:\n        print(\"FALTA\")\n        continue\n    incidente = incidentes[ident]\n    campo, valor = (\"equipo\", args[0]) if accion == \"MOVER\" else (\"abierto\", accion == \"REABRIR\")\n    if incidente[campo] == valor:\n        print(\"SIN CAMBIO\")\n    else:\n        incidente[campo] = valor\n        incidente[\"cambios\"] += 1\n        print(\"OK\")\nabiertos = {}\nfor incidente in incidentes.values():\n    if incidente[\"abierto\"]:\n        equipo = incidente[\"equipo\"]\n        abiertos[equipo] = abiertos.get(equipo, 0) + 1\nfor equipo, n in sorted(abiertos.items(), key=lambda item: (-item[1], item[0])):\n    print(equipo, n)\nprint(\"TOTAL\", sum(incidente[\"cambios\"] for incidente in incidentes.values()))\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A x",
            "B y",
            "5",
            "CERRAR x",
            "MOVER x B",
            "REABRIR x",
            "MOVER y B",
            "CERRAR z"
          ],
          "expectedOutput": "OK\nOK\nOK\nSIN CAMBIO\nFALTA\nB 2\nTOTAL 3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "B x",
            "A y",
            "0"
          ],
          "expectedOutput": "A 1\nB 1\nTOTAL 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "A x",
            "2",
            "CERRAR x",
            "CERRAR x"
          ],
          "expectedOutput": "OK\nSIN CAMBIO\nTOTAL 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": "TOTAL 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "A z",
            "1",
            "REABRIR z"
          ],
          "expectedOutput": "SIN CAMBIO\nA 1\nTOTAL 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3",
            "A x",
            "B y",
            "C z",
            "2",
            "MOVER x C",
            "CERRAR y"
          ],
          "expectedOutput": "OK\nOK\nC 2\nTOTAL 2"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Validación de entregas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n líneas JSON.</li><li>Cada JSON válido posee id textual y minutos entero no negativo.</li><li>Cuenta líneas con JSON inválido y agrega los minutos por id.</li><li>Imprime el conteo de inválidos en la primera línea y luego id:minutos en orden alfabético.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\n{\"id\":\"b\",\"minutos\":2}\n{\"id\":\"a\",\"minutos\":1}\nno</pre><p><strong>Salida esperada</strong></p><pre>1\na:1\nb:2</pre>",
        "entradaEjemplo": [
          "3",
          "{\"id\":\"b\",\"minutos\":2}",
          "{\"id\":\"a\",\"minutos\":1}",
          "no"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\ndef resumen(lineas):\n    errores = 0\n    minutos = {}\n    for linea in lineas:\n        try:\n            dato = json.loads(linea)\n        except json.JSONDecodeError:\n            errores += 1\n            continue\n        clave = dato['id']\n        minutos[clave] = minutos.get(clave, 0) + dato['minutos']\n    return errores, minutos\n\nerrores, minutos = resumen(input() for _ in range(int(input())))\nprint(errores)\nfor clave in sorted(minutos):\n    print(f'{clave}:{minutos[clave]}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "{\"id\":\"b\",\"minutos\":2}",
              "{\"id\":\"a\",\"minutos\":1}",
              "no"
            ],
            "expectedOutput": "1\na:1\nb:2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "{\"id\":\"a\",\"minutos\":10}",
              "{\"id\":\"a\",\"minutos\":2}"
            ],
            "expectedOutput": "0\na:12"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "{\"id\":\"s\",\"minutos\":4}",
              "{\"id\":\"b\",\"minutos\":1}"
            ],
            "expectedOutput": "0\nb:1\ns:4"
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
              "1",
              "{"
            ],
            "expectedOutput": "1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "{\"id\":\"b\",\"minutos\":0}"
            ],
            "expectedOutput": "0\nb:0"
          }
        ]
      },
      {
        "titulo": "Informe reproducible",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n filas CSV con componente, estado (ok o fallo) y duración entera.</li><li>Refactoriza el cálculo en una función que devuelva por componente cantidad total, cantidad de fallos y duración máxima.</li><li>Escribe un informe JSON en una sola línea con sort_keys=True y separadores compactos.</li><li>Cada componente tiene un arreglo [total,fallos,máximo].</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\na,ok,3\nb,fallo,5\na,fallo,1</pre><p><strong>Salida esperada</strong></p><pre>{\"a\":[2,1,3],\"b\":[1,1,5]}</pre>",
        "entradaEjemplo": [
          "3",
          "a,ok,3",
          "b,fallo,5",
          "a,fallo,1"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\nimport json\n\ndef informe(filas):\n    resultados = {}\n    for componente, estado, duracion in filas:\n        fila = resultados.setdefault(componente, [0, 0, 0])\n        fila[0] += 1\n        fila[1] += estado == 'fallo'\n        fila[2] = max(fila[2], int(duracion))\n    return resultados\n\nlineas = [input() for _ in range(int(input()))]\nprint(json.dumps(informe(csv.reader(lineas)), sort_keys=True, separators=(',', ':')))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "a,ok,3",
              "b,fallo,5",
              "a,fallo,1"
            ],
            "expectedOutput": "{\"a\":[2,1,3],\"b\":[1,1,5]}"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "x,ok,25",
              "x,ok,35"
            ],
            "expectedOutput": "{\"x\":[2,0,35]}"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "y,fallo,1",
              "x,ok,2"
            ],
            "expectedOutput": "{\"x\":[1,0,2],\"y\":[1,1,1]}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "{}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "z,ok,0"
            ],
            "expectedOutput": "{\"z\":[1,0,0]}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "v,fallo,0",
              "v,fallo,0"
            ],
            "expectedOutput": "{\"v\":[2,2,0]}"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Conciliación de pedidos desde un catálogo JSON",
        "enunciado_html_seguro": "<p>Entrega un componente que resuelve revisiones de pedidos, valida contra stock y presupuesto y deja un reporte reproducible en JSON. Trabaja íntegramente con entradas locales.</p><h3>Contrato</h3><ol><li>Lee JSON con stock por producto y presupuesto no negativo. Después N y N objetos JSON con id, producto, unidades y costo unitario. Unidades son positivas, costo no negativo. Los ids de texto repetidos sustituyen datos pero conservan su primera posición.</li><li>Procesa pedidos por primera aparición de id. Rechaza en orden de prioridad por PRODUCTO, STOCK o PRESUPUESTO. Confirma solo si ambas capacidades alcanzan y descuenta stock y costo total en conjunto.</li><li>Por cada pedido imprime id y código (OK o motivo). Al final imprime un objeto JSON con las claves saldo, stock, aceptados, en ese orden. Ordena las claves internas de stock por nombre; aceptados tiene ids en orden de procesamiento. Usa el separador estándar de json.dumps.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}\n3\n{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}\n{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}\n{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}</pre><p><strong>Salida</strong></p><pre>x OK\ny STOCK\n{\"saldo\": 4, \"stock\": {\"A\": 1, \"B\": 2}, \"aceptados\": [\"x\"]}</pre>",
        "entradaEjemplo": [
          "{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}",
          "3",
          "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}",
          "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}",
          "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import json\n\nconfig = json.loads(input())\nstock = config[\"stock\"]\nsaldo = config[\"presupuesto\"]\npedidos = {}\nfor _ in range(int(input())):\n    pedido = json.loads(input())\n    pedidos[pedido[\"id\"]] = pedido\naceptados = []\nfor ident, pedido in pedidos.items():\n    producto, n = pedido[\"producto\"], pedido[\"unidades\"]\n    gasto = n * pedido[\"costo\"]\n    if producto not in stock:\n        estado = \"PRODUCTO\"\n    elif n > stock[producto]:\n        estado = \"STOCK\"\n    elif gasto > saldo:\n        estado = \"PRESUPUESTO\"\n    else:\n        saldo -= gasto\n        stock[producto] -= n\n        aceptados.append(ident)\n        estado = \"OK\"\n    print(ident, estado)\nprint(json.dumps({\"saldo\": saldo, \"stock\": dict(sorted(stock.items())), \"aceptados\": aceptados}))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "{\"stock\":{\"B\":2,\"A\":4},\"presupuesto\":10}",
              "3",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":4}",
              "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":2,\"costo\":2}",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":3,\"costo\":2}"
            ],
            "expectedOutput": "x OK\ny STOCK\n{\"saldo\": 4, \"stock\": {\"A\": 1, \"B\": 2}, \"aceptados\": [\"x\"]}"
          },
          {
            "tipo": "normal",
            "inputs": [
              "{\"stock\":{\"A\":3},\"presupuesto\":1}",
              "2",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":2,\"costo\":1}",
              "{\"id\":\"y\",\"producto\":\"A\",\"unidades\":1,\"costo\":1}"
            ],
            "expectedOutput": "x PRESUPUESTO\ny OK\n{\"saldo\": 0, \"stock\": {\"A\": 2}, \"aceptados\": [\"y\"]}"
          },
          {
            "tipo": "normal",
            "inputs": [
              "{\"stock\":{},\"presupuesto\":4}",
              "1",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":0}"
            ],
            "expectedOutput": "x PRODUCTO\n{\"saldo\": 4, \"stock\": {}, \"aceptados\": []}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "{\"stock\":{},\"presupuesto\":0}",
              "0"
            ],
            "expectedOutput": "{\"saldo\": 0, \"stock\": {}, \"aceptados\": []}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "{\"stock\":{\"A\":1},\"presupuesto\":0}",
              "1",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":0}"
            ],
            "expectedOutput": "x OK\n{\"saldo\": 0, \"stock\": {\"A\": 0}, \"aceptados\": [\"x\"]}"
          },
          {
            "tipo": "borde",
            "inputs": [
              "{\"stock\":{\"A\":0},\"presupuesto\":0}",
              "1",
              "{\"id\":\"x\",\"producto\":\"A\",\"unidades\":1,\"costo\":2}"
            ],
            "expectedOutput": "x STOCK\n{\"saldo\": 0, \"stock\": {\"A\": 0}, \"aceptados\": []}"
          }
        ]
      },
      {
        "titulo": "Registro de incidentes exportable",
        "enunciado_html_seguro": "<p>Implementa una bitácora de incidentes con transiciones válidas, resumen por equipo y preservación del historial ante entradas inválidas.</p><h3>Contrato</h3><ol><li>Lee N y N líneas: equipo id separados por espacio. Los ids iniciales son únicos y todos parten ABIERTOS. Lee M y M órdenes CERRAR id, REABRIR id o MOVER id equipo.</li><li>Rechaza con FALTA si el id no existe. CERRAR abierto lo cierra y REABRIR cerrado lo abre. Repetir su estado o mover a su mismo equipo imprime SIN CAMBIO. Mover a un equipo distinto cambia solo el equipo. Cada cambio imprime OK y aumenta la cantidad de cambios del incidente.</li><li>Al final imprime equipo y cantidad de abiertos, solo para equipos con abiertos, ordenados por mayor cantidad y luego nombre. Después imprime TOTAL y número de cambios válidos. Incluye en este total los cambios de incidentes ya cerrados.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nA x\nB y\n5\nCERRAR x\nMOVER x B\nREABRIR x\nMOVER y B\nCERRAR z</pre><p><strong>Salida</strong></p><pre>OK\nOK\nOK\nSIN CAMBIO\nFALTA\nB 2\nTOTAL 3</pre>",
        "entradaEjemplo": [
          "2",
          "A x",
          "B y",
          "5",
          "CERRAR x",
          "MOVER x B",
          "REABRIR x",
          "MOVER y B",
          "CERRAR z"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "incidentes = {}\nfor _ in range(int(input())):\n    equipo, ident = input().split()\n    incidentes[ident] = {\"equipo\": equipo, \"abierto\": True, \"cambios\": 0}\nfor _ in range(int(input())):\n    accion, ident, *args = input().split()\n    if ident not in incidentes:\n        print(\"FALTA\")\n        continue\n    incidente = incidentes[ident]\n    campo, valor = (\"equipo\", args[0]) if accion == \"MOVER\" else (\"abierto\", accion == \"REABRIR\")\n    if incidente[campo] == valor:\n        print(\"SIN CAMBIO\")\n    else:\n        incidente[campo] = valor\n        incidente[\"cambios\"] += 1\n        print(\"OK\")\nabiertos = {}\nfor incidente in incidentes.values():\n    if incidente[\"abierto\"]:\n        equipo = incidente[\"equipo\"]\n        abiertos[equipo] = abiertos.get(equipo, 0) + 1\nfor equipo, n in sorted(abiertos.items(), key=lambda item: (-item[1], item[0])):\n    print(equipo, n)\nprint(\"TOTAL\", sum(incidente[\"cambios\"] for incidente in incidentes.values()))\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A x",
              "B y",
              "5",
              "CERRAR x",
              "MOVER x B",
              "REABRIR x",
              "MOVER y B",
              "CERRAR z"
            ],
            "expectedOutput": "OK\nOK\nOK\nSIN CAMBIO\nFALTA\nB 2\nTOTAL 3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B x",
              "A y",
              "0"
            ],
            "expectedOutput": "A 1\nB 1\nTOTAL 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A x",
              "2",
              "CERRAR x",
              "CERRAR x"
            ],
            "expectedOutput": "OK\nSIN CAMBIO\nTOTAL 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": "TOTAL 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "A z",
              "1",
              "REABRIR z"
            ],
            "expectedOutput": "SIN CAMBIO\nA 1\nTOTAL 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3",
              "A x",
              "B y",
              "C z",
              "2",
              "MOVER x C",
              "CERRAR y"
            ],
            "expectedOutput": "OK\nOK\nC 2\nTOTAL 2"
          }
        ]
      }
    ]
  },
  "revision": 3
};
