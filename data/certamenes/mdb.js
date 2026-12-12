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
  ]
};
