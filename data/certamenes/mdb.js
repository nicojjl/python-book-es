export default {
  "moduleId": "mdb",
  "titulo": "Certamen · Bases de datos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Bases de datos. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Para qué sirven los parámetros en una sentencia SQL?",
          "respuesta": "Para proporcionar los valores aparte del texto de la consulta."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace LEFT JOIN con filas sin coincidencia?",
          "respuesta": "Conserva la fila izquierda y deja columnas derechas en NULL."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Para qué sirven los parámetros en una sentencia SQL?",
          "respuesta": "Para proporcionar los valores aparte del texto de la consulta."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: GROUP BY agrupa registros antes de calcular un agregado como SUM.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué hace LEFT JOIN con filas sin coincidencia?",
          "respuesta": "Conserva la fila izquierda y deja columnas derechas en NULL."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Crea en SQLite en memoria una tabla de enteros, inserta 3 y 6 con parámetros e imprime su suma.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "9"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Balance de becas por facultad",
      "enunciado_html_seguro": "<p>Una oficina consolida un padrón y pagos usando SQLite. Usa parámetros para insertar registros y una consulta que mantenga a facultades que todavía no pagan.</p><h3>Contrato</h3><ol><li>Lee N y N filas separadas por |: id único, facultad, beca autorizada (entero no negativo). Después M y M filas id|monto, que pueden incluir abonos repetidos y pagos sin becario.</li><li>Para cada facultad, totaliza autorización una vez por becario y todos los pagos que correspondan. Los pagos huérfanos se ignoran, incluso si la facultad tiene otros usuarios sin pagos.</li><li>Imprime facultad|autorizado|pagado ordenando por saldo (autorizado menos pagado) descendente y, en empate, facultad ascendente. Sin becarios imprime SIN REGISTROS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\n1|Artes|100\n2|Artes|50\n3|Letras|70\n4\n1|20\n1|30\n3|5\nX|90</pre><p><strong>Salida</strong></p><pre>Artes|150|50\nLetras|70|5</pre>",
      "entradaEjemplo": [
        "3",
        "1|Artes|100",
        "2|Artes|50",
        "3|Letras|70",
        "4",
        "1|20",
        "1|30",
        "3|5",
        "X|90"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE becas(id TEXT PRIMARY KEY, facultad TEXT, autorizado INT); CREATE TABLE pagos(id TEXT, monto INT);\")\n    for _ in range(int(input())):\n        ident, facultad, importe = input().split(\"|\")\n        db.execute(\"INSERT INTO becas VALUES (?, ?, ?)\", (ident, facultad, int(importe)))\n    for _ in range(int(input())):\n        ident, monto = input().split(\"|\")\n        db.execute(\"INSERT INTO pagos VALUES (?, ?)\", (ident, int(monto)))\n    filas = db.execute(\"\"\"\n        WITH abonos AS (SELECT id, SUM(monto) AS total FROM pagos GROUP BY id)\n        SELECT facultad, SUM(autorizado), SUM(COALESCE(total, 0))\n        FROM becas LEFT JOIN abonos USING(id)\n        GROUP BY facultad\n        ORDER BY SUM(autorizado - COALESCE(total, 0)) DESC, facultad\n    \"\"\").fetchall()\nfor fila in filas:\n    print(*fila, sep=\"|\")\nif not filas:\n    print(\"SIN REGISTROS\")\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "1|Artes|100",
            "2|Artes|50",
            "3|Letras|70",
            "4",
            "1|20",
            "1|30",
            "3|5",
            "X|90"
          ],
          "expectedOutput": "Artes|150|50\nLetras|70|5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "L|Zeta|0",
            "1|Alfa|20",
            "1",
            "1|20"
          ],
          "expectedOutput": "Alfa|20|20\nZeta|0|0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "1|A|40",
            "2|B|20",
            "1",
            "1|70"
          ],
          "expectedOutput": "B|20|0\nA|40|70"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "1",
            "x|50"
          ],
          "expectedOutput": "SIN REGISTROS"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1|Arte y diseño|100",
            "0"
          ],
          "expectedOutput": "Arte y diseño|100|0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1|O'Hara|15",
            "1",
            "1|2"
          ],
          "expectedOutput": "O'Hara|15|2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "1|B|30",
            "2|A|20",
            "3|B|20",
            "4|C|10",
            "4",
            "1|20",
            "1|12",
            "2|2",
            "X|900"
          ],
          "expectedOutput": "A|20|2\nB|50|32\nC|10|0"
        }
      ]
    },
    {
      "titulo": "Traslados con registro persistente",
      "enunciado_html_seguro": "<p>Un traslado en SQLite debe actualizar dos saldos y registrar la orden. El identificador repetido de una orden aceptada debe ignorarse incluso si llegan otros datos.</p><h3>Contrato</h3><ol><li>Lee N y N filas cuenta saldo, luego M y M órdenes id origen destino monto, con monto entero positivo.</li><li>Primero comprueba si id ya fue aceptado: imprime DUPLICADA sin hacer cambios. Si no, rechaza con INVALIDA si falta una cuenta o si origen y destino son iguales. Rechaza con FONDOS si la cuenta no alcanza. Los rechazos no reservan el id.</li><li>Para una orden válida actualiza ambos saldos e inserta el id dentro de la misma transacción, e imprime OK. Finalmente imprime cada cuenta y saldo en orden alfabético.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nB 2\nA 5\n4\nx A B 5\nx B A 2\ny A B 1\ny B A 6</pre><p><strong>Salida</strong></p><pre>OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1</pre>",
      "entradaEjemplo": [
        "2",
        "B 2",
        "A 5",
        "4",
        "x A B 5",
        "x B A 2",
        "y A B 1",
        "y B A 6"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE cuentas(nombre TEXT PRIMARY KEY, saldo INT); CREATE TABLE movimientos(id TEXT PRIMARY KEY);\")\n    for _ in range(int(input())):\n        nombre, saldo = input().split()\n        db.execute(\"INSERT INTO cuentas VALUES (?, ?)\", (nombre, int(saldo)))\n    db.commit()\n    for _ in range(int(input())):\n        ident, origen, destino, monto = input().split()\n        monto = int(monto)\n        if db.execute(\"SELECT 1 FROM movimientos WHERE id = ?\", (ident,)).fetchone():\n            print(\"DUPLICADA\")\n            continue\n        saldo = db.execute(\"SELECT saldo FROM cuentas WHERE nombre = ?\", (origen,)).fetchone()\n        existe = db.execute(\"SELECT 1 FROM cuentas WHERE nombre = ?\", (destino,)).fetchone()\n        if origen == destino or saldo is None or existe is None:\n            print(\"INVALIDA\")\n        elif saldo[0] < monto:\n            print(\"FONDOS\")\n        else:\n            with db:\n                db.executemany(\"UPDATE cuentas SET saldo = saldo + ? WHERE nombre = ?\", [(-monto, origen), (monto, destino)])\n                db.execute(\"INSERT INTO movimientos VALUES (?)\", (ident,))\n            print(\"OK\")\n    for fila in db.execute(\"SELECT nombre, saldo FROM cuentas ORDER BY nombre\"):\n        print(*fila)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "B 2",
            "A 5",
            "4",
            "x A B 5",
            "x B A 2",
            "y A B 1",
            "y B A 6"
          ],
          "expectedOutput": "OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "A 0",
            "2",
            "x X A 1",
            "x A A 1"
          ],
          "expectedOutput": "INVALIDA\nINVALIDA\nA 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "A 1",
            "B 0",
            "2",
            "x A C 1",
            "x A B 1"
          ],
          "expectedOutput": "INVALIDA\nOK\nA 0\nB 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": ""
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "A 0",
            "B 0",
            "0"
          ],
          "expectedOutput": "A 0\nB 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "A 4",
            "B 0",
            "3",
            "x A B 2",
            "y B A 2",
            "x A X 5"
          ],
          "expectedOutput": "OK\nOK\nDUPLICADA\nA 4\nB 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Mediciones por zona",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n filas con zona y medición entera.</li><li>Inserta los registros en SQLite en memoria mediante parámetros.</li><li>Usa GROUP BY para sumar por zona y ORDER BY para ordenar por zona.</li><li>Imprime zona:total por resultado.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\nb 2\na 3\nb 4</pre><p><strong>Salida esperada</strong></p><pre>a:3\nb:6</pre>",
        "entradaEjemplo": [
          "3",
          "b 2",
          "a 3",
          "b 4"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport sqlite3\n\ncon = sqlite3.connect(':memory:')\ncon.execute('CREATE TABLE diario (zona TEXT, valor INTEGER)')\nfor _ in range(int(input())):\n    zona, valor = input().split()\n    con.execute('INSERT INTO diario VALUES (?, ?)', (zona, int(valor)))\nfor zona, total in con.execute('SELECT zona, SUM(valor) FROM diario GROUP BY zona ORDER BY zona'):\n    print(f'{zona}:{total}')\ncon.close()",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "b 2",
              "a 3",
              "b 4"
            ],
            "expectedOutput": "a:3\nb:6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "a 5",
              "c 1"
            ],
            "expectedOutput": "a:5\nc:1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "s 1",
              "s 2",
              "s 3"
            ],
            "expectedOutput": "s:6"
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
              "z 0"
            ],
            "expectedOutput": "z:0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "z 5",
              "z -5"
            ],
            "expectedOutput": "z:0"
          }
        ]
      },
      {
        "titulo": "Cruce de tarifas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n filas de servicio y precio entero tras un primer n.</li><li>Después lee q y q filas de servicio y unidades enteras.</li><li>Usa dos tablas SQLite en memoria y un LEFT JOIN desde tarifas.</li><li>Imprime servicio:ingreso por servicio en orden alfabético, con cero para servicios sin pedidos.</li><li>Ignora pedidos de servicios no registrados.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\nb 4\na 7\n3\na 2\nb 3\na 1</pre><p><strong>Salida esperada</strong></p><pre>a:21\nb:12</pre>",
        "entradaEjemplo": [
          "2",
          "b 4",
          "a 7",
          "3",
          "a 2",
          "b 3",
          "a 1"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport sqlite3\n\ncon = sqlite3.connect(':memory:')\ncon.execute('CREATE TABLE tarifas (servicio TEXT, precio INTEGER)')\ncon.execute('CREATE TABLE pedidos (servicio TEXT, unidades INTEGER)')\nfor _ in range(int(input())):\n    servicio, precio = input().split()\n    con.execute('INSERT INTO tarifas VALUES (?, ?)', (servicio, int(precio)))\nfor _ in range(int(input())):\n    servicio, unidades = input().split()\n    con.execute('INSERT INTO pedidos VALUES (?, ?)', (servicio, int(unidades)))\nconsulta = '''SELECT t.servicio, COALESCE(SUM(t.precio * p.unidades), 0)\nFROM tarifas t LEFT JOIN pedidos p ON t.servicio = p.servicio\nGROUP BY t.servicio ORDER BY t.servicio'''\nfor servicio, importe in con.execute(consulta):\n    print(f'{servicio}:{importe}')\ncon.close()",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "b 4",
              "a 7",
              "3",
              "a 2",
              "b 3",
              "a 1"
            ],
            "expectedOutput": "a:21\nb:12"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "z 20",
              "1",
              "z 3"
            ],
            "expectedOutput": "z:60"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "s 5",
              "n 3",
              "1",
              "n 2"
            ],
            "expectedOutput": "n:6\ns:0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "a 10",
              "0"
            ],
            "expectedOutput": "a:0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "1",
              "z 3"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "x 10",
              "2",
              "q 2",
              "x 0"
            ],
            "expectedOutput": "x:0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Balance de becas por facultad",
        "enunciado_html_seguro": "<p>Una oficina consolida un padrón y pagos usando SQLite. Usa parámetros para insertar registros y una consulta que mantenga a facultades que todavía no pagan.</p><h3>Contrato</h3><ol><li>Lee N y N filas separadas por </li><li>: id único, facultad, beca autorizada (entero no negativo). Después M y M filas id</li><li>monto, que pueden incluir abonos repetidos y pagos sin becario.</li><li>Para cada facultad, totaliza autorización una vez por becario y todos los pagos que correspondan. Los pagos huérfanos se ignoran, incluso si la facultad tiene otros usuarios sin pagos.</li><li>Imprime facultad</li><li>autorizado</li><li>pagado ordenando por saldo (autorizado menos pagado) descendente y, en empate, facultad ascendente. Sin becarios imprime SIN REGISTROS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\n1|Artes|100\n2|Artes|50\n3|Letras|70\n4\n1|20\n1|30\n3|5\nX|90</pre><p><strong>Salida</strong></p><pre>Artes|150|50\nLetras|70|5</pre>",
        "entradaEjemplo": [
          "3",
          "1|Artes|100",
          "2|Artes|50",
          "3|Letras|70",
          "4",
          "1|20",
          "1|30",
          "3|5",
          "X|90"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE becas(id TEXT PRIMARY KEY, facultad TEXT, autorizado INT); CREATE TABLE pagos(id TEXT, monto INT);\")\n    for _ in range(int(input())):\n        ident, facultad, importe = input().split(\"|\")\n        db.execute(\"INSERT INTO becas VALUES (?, ?, ?)\", (ident, facultad, int(importe)))\n    for _ in range(int(input())):\n        ident, monto = input().split(\"|\")\n        db.execute(\"INSERT INTO pagos VALUES (?, ?)\", (ident, int(monto)))\n    filas = db.execute(\"\"\"\n        WITH abonos AS (SELECT id, SUM(monto) AS total FROM pagos GROUP BY id)\n        SELECT facultad, SUM(autorizado), SUM(COALESCE(total, 0))\n        FROM becas LEFT JOIN abonos USING(id)\n        GROUP BY facultad\n        ORDER BY SUM(autorizado - COALESCE(total, 0)) DESC, facultad\n    \"\"\").fetchall()\nfor fila in filas:\n    print(*fila, sep=\"|\")\nif not filas:\n    print(\"SIN REGISTROS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "1|Artes|100",
              "2|Artes|50",
              "3|Letras|70",
              "4",
              "1|20",
              "1|30",
              "3|5",
              "X|90"
            ],
            "expectedOutput": "Artes|150|50\nLetras|70|5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "L|Zeta|0",
              "1|Alfa|20",
              "1",
              "1|20"
            ],
            "expectedOutput": "Alfa|20|20\nZeta|0|0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "1|A|40",
              "2|B|20",
              "1",
              "1|70"
            ],
            "expectedOutput": "B|20|0\nA|40|70"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "1",
              "x|50"
            ],
            "expectedOutput": "SIN REGISTROS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1|Arte y diseño|100",
              "0"
            ],
            "expectedOutput": "Arte y diseño|100|0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1|O'Hara|15",
              "1",
              "1|2"
            ],
            "expectedOutput": "O'Hara|15|2"
          }
        ]
      },
      {
        "titulo": "Traslados con registro persistente",
        "enunciado_html_seguro": "<p>Un traslado en SQLite debe actualizar dos saldos y registrar la orden. El identificador repetido de una orden aceptada debe ignorarse incluso si llegan otros datos.</p><h3>Contrato</h3><ol><li>Lee N y N filas cuenta saldo, luego M y M órdenes id origen destino monto, con monto entero positivo.</li><li>Primero comprueba si id ya fue aceptado: imprime DUPLICADA sin hacer cambios. Si no, rechaza con INVALIDA si falta una cuenta o si origen y destino son iguales. Rechaza con FONDOS si la cuenta no alcanza. Los rechazos no reservan el id.</li><li>Para una orden válida actualiza ambos saldos e inserta el id dentro de la misma transacción, e imprime OK. Finalmente imprime cada cuenta y saldo en orden alfabético.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nB 2\nA 5\n4\nx A B 5\nx B A 2\ny A B 1\ny B A 6</pre><p><strong>Salida</strong></p><pre>OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1</pre>",
        "entradaEjemplo": [
          "2",
          "B 2",
          "A 5",
          "4",
          "x A B 5",
          "x B A 2",
          "y A B 1",
          "y B A 6"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE cuentas(nombre TEXT PRIMARY KEY, saldo INT); CREATE TABLE movimientos(id TEXT PRIMARY KEY);\")\n    for _ in range(int(input())):\n        nombre, saldo = input().split()\n        db.execute(\"INSERT INTO cuentas VALUES (?, ?)\", (nombre, int(saldo)))\n    db.commit()\n    for _ in range(int(input())):\n        ident, origen, destino, monto = input().split()\n        monto = int(monto)\n        if db.execute(\"SELECT 1 FROM movimientos WHERE id = ?\", (ident,)).fetchone():\n            print(\"DUPLICADA\")\n            continue\n        saldo = db.execute(\"SELECT saldo FROM cuentas WHERE nombre = ?\", (origen,)).fetchone()\n        existe = db.execute(\"SELECT 1 FROM cuentas WHERE nombre = ?\", (destino,)).fetchone()\n        if origen == destino or saldo is None or existe is None:\n            print(\"INVALIDA\")\n        elif saldo[0] < monto:\n            print(\"FONDOS\")\n        else:\n            with db:\n                db.executemany(\"UPDATE cuentas SET saldo = saldo + ? WHERE nombre = ?\", [(-monto, origen), (monto, destino)])\n                db.execute(\"INSERT INTO movimientos VALUES (?)\", (ident,))\n            print(\"OK\")\n    for fila in db.execute(\"SELECT nombre, saldo FROM cuentas ORDER BY nombre\"):\n        print(*fila)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B 2",
              "A 5",
              "4",
              "x A B 5",
              "x B A 2",
              "y A B 1",
              "y B A 6"
            ],
            "expectedOutput": "OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A 0",
              "2",
              "x X A 1",
              "x A A 1"
            ],
            "expectedOutput": "INVALIDA\nINVALIDA\nA 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A 1",
              "B 0",
              "2",
              "x A C 1",
              "x A B 1"
            ],
            "expectedOutput": "INVALIDA\nOK\nA 0\nB 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A 0",
              "B 0",
              "0"
            ],
            "expectedOutput": "A 0\nB 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A 4",
              "B 0",
              "3",
              "x A B 2",
              "y B A 2",
              "x A X 5"
            ],
            "expectedOutput": "OK\nOK\nDUPLICADA\nA 4\nB 0"
          }
        ]
      }
    ],
    "3": [
      {
        "titulo": "Balance de becas por facultad",
        "enunciado_html_seguro": "<p>Una oficina consolida un padrón y pagos usando SQLite. Usa parámetros para insertar registros y una consulta que mantenga a facultades que todavía no pagan.</p><h3>Contrato</h3><ol><li>Lee N y N filas separadas por |: id único, facultad, beca autorizada (entero no negativo). Después M y M filas id|monto, que pueden incluir abonos repetidos y pagos sin becario.</li><li>Para cada facultad, totaliza autorización una vez por becario y todos los pagos que correspondan. Los pagos huérfanos se ignoran, incluso si la facultad tiene otros usuarios sin pagos.</li><li>Imprime facultad|autorizado|pagado ordenando por saldo (autorizado menos pagado) descendente y, en empate, facultad ascendente. Sin becarios imprime SIN REGISTROS.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\n1|Artes|100\n2|Artes|50\n3|Letras|70\n4\n1|20\n1|30\n3|5\nX|90</pre><p><strong>Salida</strong></p><pre>Artes|150|50\nLetras|70|5</pre>",
        "entradaEjemplo": [
          "3",
          "1|Artes|100",
          "2|Artes|50",
          "3|Letras|70",
          "4",
          "1|20",
          "1|30",
          "3|5",
          "X|90"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE becas(id TEXT PRIMARY KEY, facultad TEXT, autorizado INT); CREATE TABLE pagos(id TEXT, monto INT);\")\n    for _ in range(int(input())):\n        ident, facultad, importe = input().split(\"|\")\n        db.execute(\"INSERT INTO becas VALUES (?, ?, ?)\", (ident, facultad, int(importe)))\n    for _ in range(int(input())):\n        ident, monto = input().split(\"|\")\n        db.execute(\"INSERT INTO pagos VALUES (?, ?)\", (ident, int(monto)))\n    filas = db.execute(\"\"\"\n        WITH abonos AS (SELECT id, SUM(monto) AS total FROM pagos GROUP BY id)\n        SELECT facultad, SUM(autorizado), SUM(COALESCE(total, 0))\n        FROM becas LEFT JOIN abonos USING(id)\n        GROUP BY facultad\n        ORDER BY SUM(autorizado - COALESCE(total, 0)) DESC, facultad\n    \"\"\").fetchall()\nfor fila in filas:\n    print(*fila, sep=\"|\")\nif not filas:\n    print(\"SIN REGISTROS\")\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "1|Artes|100",
              "2|Artes|50",
              "3|Letras|70",
              "4",
              "1|20",
              "1|30",
              "3|5",
              "X|90"
            ],
            "expectedOutput": "Artes|150|50\nLetras|70|5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "L|Zeta|0",
              "1|Alfa|20",
              "1",
              "1|20"
            ],
            "expectedOutput": "Alfa|20|20\nZeta|0|0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "1|A|40",
              "2|B|20",
              "1",
              "1|70"
            ],
            "expectedOutput": "B|20|0\nA|40|70"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "1",
              "x|50"
            ],
            "expectedOutput": "SIN REGISTROS"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1|Arte y diseño|100",
              "0"
            ],
            "expectedOutput": "Arte y diseño|100|0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1|O'Hara|15",
              "1",
              "1|2"
            ],
            "expectedOutput": "O'Hara|15|2"
          }
        ]
      },
      {
        "titulo": "Traslados con registro persistente",
        "enunciado_html_seguro": "<p>Un traslado en SQLite debe actualizar dos saldos y registrar la orden. El identificador repetido de una orden aceptada debe ignorarse incluso si llegan otros datos.</p><h3>Contrato</h3><ol><li>Lee N y N filas cuenta saldo, luego M y M órdenes id origen destino monto, con monto entero positivo.</li><li>Primero comprueba si id ya fue aceptado: imprime DUPLICADA sin hacer cambios. Si no, rechaza con INVALIDA si falta una cuenta o si origen y destino son iguales. Rechaza con FONDOS si la cuenta no alcanza. Los rechazos no reservan el id.</li><li>Para una orden válida actualiza ambos saldos e inserta el id dentro de la misma transacción, e imprime OK. Finalmente imprime cada cuenta y saldo en orden alfabético.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\nB 2\nA 5\n4\nx A B 5\nx B A 2\ny A B 1\ny B A 6</pre><p><strong>Salida</strong></p><pre>OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1</pre>",
        "entradaEjemplo": [
          "2",
          "B 2",
          "A 5",
          "4",
          "x A B 5",
          "x B A 2",
          "y A B 1",
          "y B A 6"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as db:\n    db.executescript(\"CREATE TABLE cuentas(nombre TEXT PRIMARY KEY, saldo INT); CREATE TABLE movimientos(id TEXT PRIMARY KEY);\")\n    for _ in range(int(input())):\n        nombre, saldo = input().split()\n        db.execute(\"INSERT INTO cuentas VALUES (?, ?)\", (nombre, int(saldo)))\n    db.commit()\n    for _ in range(int(input())):\n        ident, origen, destino, monto = input().split()\n        monto = int(monto)\n        if db.execute(\"SELECT 1 FROM movimientos WHERE id = ?\", (ident,)).fetchone():\n            print(\"DUPLICADA\")\n            continue\n        saldo = db.execute(\"SELECT saldo FROM cuentas WHERE nombre = ?\", (origen,)).fetchone()\n        existe = db.execute(\"SELECT 1 FROM cuentas WHERE nombre = ?\", (destino,)).fetchone()\n        if origen == destino or saldo is None or existe is None:\n            print(\"INVALIDA\")\n        elif saldo[0] < monto:\n            print(\"FONDOS\")\n        else:\n            with db:\n                db.executemany(\"UPDATE cuentas SET saldo = saldo + ? WHERE nombre = ?\", [(-monto, origen), (monto, destino)])\n                db.execute(\"INSERT INTO movimientos VALUES (?)\", (ident,))\n            print(\"OK\")\n    for fila in db.execute(\"SELECT nombre, saldo FROM cuentas ORDER BY nombre\"):\n        print(*fila)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B 2",
              "A 5",
              "4",
              "x A B 5",
              "x B A 2",
              "y A B 1",
              "y B A 6"
            ],
            "expectedOutput": "OK\nDUPLICADA\nFONDOS\nOK\nA 6\nB 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "A 0",
              "2",
              "x X A 1",
              "x A A 1"
            ],
            "expectedOutput": "INVALIDA\nINVALIDA\nA 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A 1",
              "B 0",
              "2",
              "x A C 1",
              "x A B 1"
            ],
            "expectedOutput": "INVALIDA\nOK\nA 0\nB 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A 0",
              "B 0",
              "0"
            ],
            "expectedOutput": "A 0\nB 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A 4",
              "B 0",
              "3",
              "x A B 2",
              "y B A 2",
              "x A X 5"
            ],
            "expectedOutput": "OK\nOK\nDUPLICADA\nA 4\nB 0"
          }
        ]
      }
    ]
  },
  "revision": 4
};
