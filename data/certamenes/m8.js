export default {
  "moduleId": "m8",
  "titulo": "Certamen 8 · Clases",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Clases. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo se inicializan los atributos de una instancia?",
          "respuesta": "Habitualmente en __init__, al construir la instancia."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿A qué se refiere self?",
          "respuesta": "A la instancia que recibe la llamada."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo se inicializan los atributos de una instancia?",
          "respuesta": "Habitualmente en __init__, al construir la instancia."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: dos objetos siempre comparten los atributos asignados mediante self.",
          "respuesta": "Falso. Cada instancia tiene sus valores."
        },
        {
          "pregunta": "¿A qué se refiere self?",
          "respuesta": "A la instancia que recibe la llamada."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Define una clase Medidor que parta en 0 y tenga un método añadir. Añade 5 y 2 a un objeto e imprime su valor.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "7"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Asignación de salas compartidas",
      "enunciado_html_seguro": "<p>Dos salas prestan equipos. Modela cada sala como objeto con su propio stock, historial de préstamos y saldo reservado.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad de A y B. Procesa después órdenes hasta FIN.</li><li>PRESTA sala unidades descuenta si hay stock, registra el préstamo más reciente y aumenta el total prestado. Si no alcanza, rechaza sin modificar el estado.</li><li>DEVUELVE sala devuelve todas las unidades del último préstamo activo de esa sala. Si no hay préstamos, rechaza.</li><li>Cada rechazo suma uno al contador global. Imprime el stock de A y B, el número de rechazos y la mayor reserva simultánea conjunta, separados por espacios.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5 4\nPRESTA A 3\nPRESTA B 4\nDEVUELVE A\nPRESTA B 1\nFIN</pre><p><strong>Salida</strong></p><pre>5 0 1 7</pre>",
      "entradaEjemplo": [
        "5 4",
        "PRESTA A 3",
        "PRESTA B 4",
        "DEVUELVE A",
        "PRESTA B 1",
        "FIN"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "class Sala:\n    def __init__(self, capacidad):\n        self.stock = capacidad\n        self.prestamos = []\n        self.reserva = 0\n\n    def presta(self, unidades):\n        if unidades > self.stock:\n            return False\n        self.stock -= unidades\n        self.reserva += unidades\n        self.prestamos.append(unidades)\n        return True\n\n    def devuelve(self):\n        if not self.prestamos:\n            return False\n        unidades = self.prestamos.pop()\n        self.stock += unidades\n        self.reserva -= unidades\n        return True\n\na, b = map(int, input().split())\nsalas = {\"A\": Sala(a), \"B\": Sala(b)}\nrechazos = pico = 0\nwhile True:\n    orden = input().split()\n    if orden[0] == \"FIN\":\n        break\n    sala = salas[orden[1]]\n    ok = sala.presta(int(orden[2])) if orden[0] == \"PRESTA\" else sala.devuelve()\n    if not ok:\n        rechazos += 1\n    pico = max(pico, salas[\"A\"].reserva + salas[\"B\"].reserva)\nprint(salas[\"A\"].stock, salas[\"B\"].stock, rechazos, pico)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "5 4",
            "PRESTA A 3",
            "PRESTA B 4",
            "DEVUELVE A",
            "PRESTA B 1",
            "FIN"
          ],
          "expectedOutput": "5 0 1 7"
        },
        {
          "tipo": "normal",
          "inputs": [
            "6 6",
            "PRESTA A 1",
            "PRESTA A 3",
            "DEVUELVE A",
            "FIN"
          ],
          "expectedOutput": "5 6 0 4"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3 2",
            "DEVUELVE B",
            "PRESTA B 1",
            "FIN"
          ],
          "expectedOutput": "3 1 1 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0",
            "PRESTA A 1",
            "FIN"
          ],
          "expectedOutput": "0 0 1 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1 2",
            "FIN"
          ],
          "expectedOutput": "1 2 0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2 2",
            "PRESTA A 2",
            "DEVUELVE B",
            "DEVUELVE A",
            "PRESTA B 2",
            "FIN"
          ],
          "expectedOutput": "2 0 1 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "5 4",
            "PRESTA A 2",
            "PRESTA B 1",
            "PRESTA A 3",
            "PRESTA B 4",
            "DEVUELVE A",
            "DEVUELVE B",
            "FIN"
          ],
          "expectedOutput": "3 4 1 6"
        }
      ]
    },
    {
      "titulo": "Baterías para sensores remotos",
      "enunciado_html_seguro": "<p>Cada sensor tiene su propio límite y contador de fallos. Una orden de traslado mueve energía entre ellos sin crear ni perder carga.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad y carga de X seguidas de capacidad y carga de Y. Las cargas están dentro de sus límites.</li><li>USA sensor unidades consume la cantidad indicada o registra un fallo en ese sensor si la carga no alcanza.</li><li>MUEVE origen destino unidades, con sensores distintos, transfiere solo si ambas condiciones se cumplen: hay carga de origen y espacio en destino. Si no se cumplen, suma un fallo al origen y deja ambas cargas intactas.</li><li>Lee hasta FIN. Imprime una línea por sensor en orden X, Y con nombre, carga y fallos. En la última línea imprime cuántos traslados se completaron.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>8 6 5 2\nMUEVE X Y 3\nMUEVE X Y 1\nUSA Y 2\nMUEVE Y X 2\nFIN</pre><p><strong>Salida</strong></p><pre>X 5 1\nY 1 0\n2</pre>",
      "entradaEjemplo": [
        "8 6 5 2",
        "MUEVE X Y 3",
        "MUEVE X Y 1",
        "USA Y 2",
        "MUEVE Y X 2",
        "FIN"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "class Sensor:\n    def __init__(self, capacidad, carga):\n        self.capacidad = capacidad\n        self.carga = carga\n        self.fallos = 0\n\n    def usa(self, cantidad):\n        if cantidad > self.carga:\n            self.fallos += 1\n        else:\n            self.carga -= cantidad\n\n    def mueve(self, destino, cantidad):\n        if cantidad > self.carga or destino.carga + cantidad > destino.capacidad:\n            self.fallos += 1\n            return False\n        self.carga -= cantidad\n        destino.carga += cantidad\n        return True\n\ncx, x, cy, y = map(int, input().split())\nsensores = {\"X\": Sensor(cx, x), \"Y\": Sensor(cy, y)}\ntraslados = 0\nwhile True:\n    orden = input().split()\n    if orden[0] == \"FIN\":\n        break\n    origen = sensores[orden[1]]\n    if orden[0] == \"USA\":\n        origen.usa(int(orden[2]))\n    elif origen.mueve(sensores[orden[2]], int(orden[3])):\n        traslados += 1\nfor nombre in (\"X\", \"Y\"):\n    sensor = sensores[nombre]\n    print(nombre, sensor.carga, sensor.fallos)\nprint(traslados)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "8 6 5 2",
            "MUEVE X Y 3",
            "MUEVE X Y 1",
            "USA Y 2",
            "MUEVE Y X 2",
            "FIN"
          ],
          "expectedOutput": "X 5 1\nY 1 0\n2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "6 6 4 0",
            "MUEVE Y X 1",
            "USA X 6",
            "FIN"
          ],
          "expectedOutput": "X 0 0\nY 0 1\n0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3 1 3 1",
            "MUEVE X Y 1",
            "MUEVE Y X 2",
            "FIN"
          ],
          "expectedOutput": "X 2 0\nY 0 0\n2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0 0 0",
            "USA X 1",
            "FIN"
          ],
          "expectedOutput": "X 0 1\nY 0 0\n0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2 2 2 2",
            "FIN"
          ],
          "expectedOutput": "X 2 0\nY 2 0\n0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "5 0 5 5",
            "MUEVE Y X 5",
            "USA X 6",
            "FIN"
          ],
          "expectedOutput": "X 5 1\nY 0 0\n1"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Contador de visitas",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Crea una clase Contador con un atributo total inicializado a cero y un método sumar(cantidad).</li><li>Lee una línea de enteros separados por espacios y llama al método por cada cantidad.</li><li>Imprime el total final.</li><li>Si la línea está vacía, imprime 0.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>4 7</pre><p><strong>Salida esperada</strong></p><pre>11</pre>",
        "entradaEjemplo": [
          "4 7"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nclass Contador:\n    def __init__(self):\n        self.total = 0\n\n    def sumar(self, cantidad):\n        self.total += cantidad\n\nvisitas = Contador()\nfor dato in input().split():\n    visitas.sumar(int(dato))\nprint(visitas.total)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "4 7"
            ],
            "expectedOutput": "11"
          },
          {
            "tipo": "normal",
            "inputs": [
              "5 -3"
            ],
            "expectedOutput": "2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "-2 -8"
            ],
            "expectedOutput": "-10"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": "0"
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
              "1"
            ],
            "expectedOutput": "1"
          }
        ]
      },
      {
        "titulo": "Dos trayectos independientes",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Crea una clase Trayecto que acumule sus minutos y registre la cantidad de tramos que recibe.</li><li>Construye dos objetos.</li><li>Lee n y luego n líneas con ruta A o B seguida de los minutos no negativos.</li><li>Imprime A:minutos,tramos y B:minutos,tramos, en ese orden.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\nA 1\nB 6\nA 2</pre><p><strong>Salida esperada</strong></p><pre>A:3,2\nB:6,1</pre>",
        "entradaEjemplo": [
          "3",
          "A 1",
          "B 6",
          "A 2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nclass Trayecto:\n    def __init__(self):\n        self.minutos = 0\n        self.tramos = 0\n\n    def agregar(self, minutos):\n        self.minutos += minutos\n        self.tramos += 1\n\nrutas = {'A': Trayecto(), 'B': Trayecto()}\nfor _ in range(int(input())):\n    codigo, minutos = input().split()\n    rutas[codigo].agregar(int(minutos))\nfor codigo in ('A', 'B'):\n    ruta = rutas[codigo]\n    print(f'{codigo}:{ruta.minutos},{ruta.tramos}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "A 1",
              "B 6",
              "A 2"
            ],
            "expectedOutput": "A:3,2\nB:6,1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B 3",
              "B 4"
            ],
            "expectedOutput": "A:0,0\nB:7,2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "A 10",
              "B 12"
            ],
            "expectedOutput": "A:10,1\nB:12,1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "A:0,0\nB:0,0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "A 0"
            ],
            "expectedOutput": "A:0,1\nB:0,0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "B 0"
            ],
            "expectedOutput": "A:0,0\nB:0,1"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Asignación de salas compartidas",
        "enunciado_html_seguro": "<p>Dos salas prestan equipos. Modela cada sala como objeto con su propio stock, historial de préstamos y saldo reservado.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad de A y B. Procesa después órdenes hasta FIN.</li><li>PRESTA sala unidades descuenta si hay stock, registra el préstamo más reciente y aumenta el total prestado. Si no alcanza, rechaza sin modificar el estado.</li><li>DEVUELVE sala devuelve todas las unidades del último préstamo activo de esa sala. Si no hay préstamos, rechaza.</li><li>Cada rechazo suma uno al contador global. Imprime el stock de A y B, el número de rechazos y la mayor reserva simultánea conjunta, separados por espacios.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>5 4\nPRESTA A 3\nPRESTA B 4\nDEVUELVE A\nPRESTA B 1\nFIN</pre><p><strong>Salida</strong></p><pre>5 0 1 7</pre>",
        "entradaEjemplo": [
          "5 4",
          "PRESTA A 3",
          "PRESTA B 4",
          "DEVUELVE A",
          "PRESTA B 1",
          "FIN"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "class Sala:\n    def __init__(self, capacidad):\n        self.stock = capacidad\n        self.prestamos = []\n        self.reserva = 0\n\n    def presta(self, unidades):\n        if unidades > self.stock:\n            return False\n        self.stock -= unidades\n        self.reserva += unidades\n        self.prestamos.append(unidades)\n        return True\n\n    def devuelve(self):\n        if not self.prestamos:\n            return False\n        unidades = self.prestamos.pop()\n        self.stock += unidades\n        self.reserva -= unidades\n        return True\n\na, b = map(int, input().split())\nsalas = {\"A\": Sala(a), \"B\": Sala(b)}\nrechazos = pico = 0\nwhile True:\n    orden = input().split()\n    if orden[0] == \"FIN\":\n        break\n    sala = salas[orden[1]]\n    ok = sala.presta(int(orden[2])) if orden[0] == \"PRESTA\" else sala.devuelve()\n    if not ok:\n        rechazos += 1\n    pico = max(pico, salas[\"A\"].reserva + salas[\"B\"].reserva)\nprint(salas[\"A\"].stock, salas[\"B\"].stock, rechazos, pico)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "5 4",
              "PRESTA A 3",
              "PRESTA B 4",
              "DEVUELVE A",
              "PRESTA B 1",
              "FIN"
            ],
            "expectedOutput": "5 0 1 7"
          },
          {
            "tipo": "normal",
            "inputs": [
              "6 6",
              "PRESTA A 1",
              "PRESTA A 3",
              "DEVUELVE A",
              "FIN"
            ],
            "expectedOutput": "5 6 0 4"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 2",
              "DEVUELVE B",
              "PRESTA B 1",
              "FIN"
            ],
            "expectedOutput": "3 1 1 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0",
              "PRESTA A 1",
              "FIN"
            ],
            "expectedOutput": "0 0 1 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1 2",
              "FIN"
            ],
            "expectedOutput": "1 2 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2 2",
              "PRESTA A 2",
              "DEVUELVE B",
              "DEVUELVE A",
              "PRESTA B 2",
              "FIN"
            ],
            "expectedOutput": "2 0 1 2"
          }
        ]
      },
      {
        "titulo": "Baterías para sensores remotos",
        "enunciado_html_seguro": "<p>Cada sensor tiene su propio límite y contador de fallos. Una orden de traslado mueve energía entre ellos sin crear ni perder carga.</p><h3>Contrato</h3><ol><li>Primera línea: capacidad y carga de X seguidas de capacidad y carga de Y. Las cargas están dentro de sus límites.</li><li>USA sensor unidades consume la cantidad indicada o registra un fallo en ese sensor si la carga no alcanza.</li><li>MUEVE origen destino unidades, con sensores distintos, transfiere solo si ambas condiciones se cumplen: hay carga de origen y espacio en destino. Si no se cumplen, suma un fallo al origen y deja ambas cargas intactas.</li><li>Lee hasta FIN. Imprime una línea por sensor en orden X, Y con nombre, carga y fallos. En la última línea imprime cuántos traslados se completaron.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>8 6 5 2\nMUEVE X Y 3\nMUEVE X Y 1\nUSA Y 2\nMUEVE Y X 2\nFIN</pre><p><strong>Salida</strong></p><pre>X 5 1\nY 1 0\n2</pre>",
        "entradaEjemplo": [
          "8 6 5 2",
          "MUEVE X Y 3",
          "MUEVE X Y 1",
          "USA Y 2",
          "MUEVE Y X 2",
          "FIN"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "class Sensor:\n    def __init__(self, capacidad, carga):\n        self.capacidad = capacidad\n        self.carga = carga\n        self.fallos = 0\n\n    def usa(self, cantidad):\n        if cantidad > self.carga:\n            self.fallos += 1\n        else:\n            self.carga -= cantidad\n\n    def mueve(self, destino, cantidad):\n        if cantidad > self.carga or destino.carga + cantidad > destino.capacidad:\n            self.fallos += 1\n            return False\n        self.carga -= cantidad\n        destino.carga += cantidad\n        return True\n\ncx, x, cy, y = map(int, input().split())\nsensores = {\"X\": Sensor(cx, x), \"Y\": Sensor(cy, y)}\ntraslados = 0\nwhile True:\n    orden = input().split()\n    if orden[0] == \"FIN\":\n        break\n    origen = sensores[orden[1]]\n    if orden[0] == \"USA\":\n        origen.usa(int(orden[2]))\n    elif origen.mueve(sensores[orden[2]], int(orden[3])):\n        traslados += 1\nfor nombre in (\"X\", \"Y\"):\n    sensor = sensores[nombre]\n    print(nombre, sensor.carga, sensor.fallos)\nprint(traslados)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "8 6 5 2",
              "MUEVE X Y 3",
              "MUEVE X Y 1",
              "USA Y 2",
              "MUEVE Y X 2",
              "FIN"
            ],
            "expectedOutput": "X 5 1\nY 1 0\n2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "6 6 4 0",
              "MUEVE Y X 1",
              "USA X 6",
              "FIN"
            ],
            "expectedOutput": "X 0 0\nY 0 1\n0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 1 3 1",
              "MUEVE X Y 1",
              "MUEVE Y X 2",
              "FIN"
            ],
            "expectedOutput": "X 2 0\nY 0 0\n2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0 0 0",
              "USA X 1",
              "FIN"
            ],
            "expectedOutput": "X 0 1\nY 0 0\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2 2 2 2",
              "FIN"
            ],
            "expectedOutput": "X 2 0\nY 2 0\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5 0 5 5",
              "MUEVE Y X 5",
              "USA X 6",
              "FIN"
            ],
            "expectedOutput": "X 5 1\nY 0 0\n1"
          }
        ]
      }
    ]
  },
  "revision": 3
};
