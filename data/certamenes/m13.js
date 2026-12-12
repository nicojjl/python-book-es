export default {
  "moduleId": "m13",
  "titulo": "Certamen 13 · POO avanzada",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en POO avanzada. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué método responde a a + b?",
          "respuesta": "Normalmente __add__ del operando izquierdo."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué aporta @dataclass?",
          "respuesta": "Puede generar métodos a partir de los campos declarados."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué método responde a a + b?",
          "respuesta": "Normalmente __add__ del operando izquierdo."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: dos instancias tienen que ser el mismo objeto para poder compararse como iguales.",
          "respuesta": "Falso. Depende del contrato de igualdad."
        },
        {
          "pregunta": "¿Qué aporta @dataclass?",
          "respuesta": "Puede generar métodos a partir de los campos declarados."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Crea una dataclass Punto con campos x e y. Construye Punto(3, 5) e imprime la suma de sus campos.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "8"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Despacho con políticas intercambiables",
      "enunciado_html_seguro": "<p>Modela dos clases de pedido con una interfaz común para saber cuánto cuestan y qué cupo consumen. Una operación rechazada no consume recursos. Define el contrato común de cálculo mediante una clase abstracta.</p><h3>Contrato</h3><ol><li>Lee cupo y presupuesto iniciales, luego N y N pedidos con formato tipo peso, peso entero positivo.</li><li>Un pedido LOCAL consume peso unidades de cupo y cuesta 2 × peso. Uno FRIO consume peso + 2 y cuesta 3 × peso + 5.</li><li>Si ambos recursos alcanzan, despacha y descuéntalos. Si el cupo no alcanza, informa CUPO. Si el cupo alcanza pero falta presupuesto, informa COSTO. Si despachas, imprime OK y el costo.</li><li>Luego de los N resultados imprime el cupo, el presupuesto y el número de pedidos despachados.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>10 25\n4\nFRIO 2\nLOCAL 3\nFRIO 2\nLOCAL 2</pre><p><strong>Salida</strong></p><pre>OK 11\nOK 6\nCUPO\nOK 4\n1 4 3</pre>",
      "entradaEjemplo": [
        "10 25",
        "4",
        "FRIO 2",
        "LOCAL 3",
        "FRIO 2",
        "LOCAL 2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from abc import ABC, abstractmethod\n\nclass Pedido(ABC):\n    @abstractmethod\n    def consumo(self):\n        pass\n\nclass Local(Pedido):\n    def __init__(self, peso):\n        self.peso = peso\n\n    def consumo(self):\n        return self.peso, 2 * self.peso\n\nclass Frio(Local):\n    def consumo(self):\n        return self.peso + 2, 3 * self.peso + 5\n\ntipos = {\"LOCAL\": Local, \"FRIO\": Frio}\ncupo, presupuesto = map(int, input().split())\ndespachos = 0\nfor _ in range(int(input())):\n    tipo, peso = input().split()\n    espacio, costo = tipos[tipo](int(peso)).consumo()\n    if espacio > cupo:\n        print(\"CUPO\")\n    elif costo > presupuesto:\n        print(\"COSTO\")\n    else:\n        cupo -= espacio\n        presupuesto -= costo\n        despachos += 1\n        print(\"OK\", costo)\nprint(cupo, presupuesto, despachos)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "10 25",
            "4",
            "FRIO 2",
            "LOCAL 3",
            "FRIO 2",
            "LOCAL 2"
          ],
          "expectedOutput": "OK 11\nOK 6\nCUPO\nOK 4\n1 4 3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 8",
            "2",
            "FRIO 2",
            "LOCAL 4"
          ],
          "expectedOutput": "COSTO\nOK 8\n0 0 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3 30",
            "2",
            "FRIO 1",
            "LOCAL 1"
          ],
          "expectedOutput": "OK 8\nCUPO\n0 22 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0",
            "1",
            "LOCAL 1"
          ],
          "expectedOutput": "CUPO\n0 0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "6 9",
            "0"
          ],
          "expectedOutput": "6 9 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "10 7",
            "3",
            "FRIO 1",
            "LOCAL 2",
            "LOCAL 1"
          ],
          "expectedOutput": "COSTO\nOK 4\nOK 2\n7 1 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "3 30",
            "2",
            "FRIO 2",
            "LOCAL 3"
          ],
          "expectedOutput": "CUPO\nOK 6\n0 24 1"
        }
      ]
    },
    {
      "titulo": "Historial reversible de un depósito",
      "enunciado_html_seguro": "<p>Modela movimientos mediante objetos con una operación y su inversa. Al deshacer, restaura exactamente el último movimiento exitoso. Define un contrato abstracto para que agregar otro movimiento no obligue a modificar el historial.</p><h3>Contrato</h3><ol><li>Lee existencias iniciales de A y B, luego N órdenes. CARGA lugar cantidad suma existencias. MUEVE origen destino cantidad transfiere si alcanza, con lugares distintos. Las cantidades son enteros positivos.</li><li>Registra los movimientos exitosos para DESHACER, que revierte solo el último movimiento disponible. Si no hay movimiento o falla la transferencia, cuenta un rechazo sin tocar el historial.</li><li>Luego de cada orden imprime existencias A y B. Al final imprime movimientos activos y rechazos.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3 1\n4\nCARGA A 2\nMUEVE A B 4\nMUEVE A B 2\nDESHACER</pre><p><strong>Salida</strong></p><pre>5 1\n1 5\n1 5\n5 1\n1 1</pre>",
      "entradaEjemplo": [
        "3 1",
        "4",
        "CARGA A 2",
        "MUEVE A B 4",
        "MUEVE A B 2",
        "DESHACER"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from abc import ABC, abstractmethod\n\nclass Movimiento(ABC):\n    @abstractmethod\n    def aplicar(self, saldo):\n        pass\n\n    @abstractmethod\n    def revertir(self, saldo):\n        pass\n\nclass Carga(Movimiento):\n    def __init__(self, lugar, cantidad):\n        self.lugar = lugar\n        self.cantidad = cantidad\n\n    def aplicar(self, saldo):\n        saldo[self.lugar] += self.cantidad\n        return True\n\n    def revertir(self, saldo):\n        saldo[self.lugar] -= self.cantidad\n\nclass Traslado(Carga):\n    def __init__(self, origen, destino, cantidad):\n        super().__init__(destino, cantidad)\n        self.origen = origen\n\n    def aplicar(self, saldo):\n        if saldo[self.origen] < self.cantidad:\n            return False\n        saldo[self.origen] -= self.cantidad\n        return super().aplicar(saldo)\n\n    def revertir(self, saldo):\n        super().revertir(saldo)\n        saldo[self.origen] += self.cantidad\n\nsaldo = dict(zip(\"AB\", map(int, input().split())))\nhistorial = []\nrechazos = 0\nfor _ in range(int(input())):\n    tipo, *args = input().split()\n    if tipo == \"DESHACER\":\n        if historial:\n            historial.pop().revertir(saldo)\n        else:\n            rechazos += 1\n    else:\n        clase = Carga if tipo == \"CARGA\" else Traslado\n        movimiento = clase(*args[:-1], int(args[-1]))\n        if movimiento.aplicar(saldo):\n            historial.append(movimiento)\n        else:\n            rechazos += 1\n    print(saldo[\"A\"], saldo[\"B\"])\nprint(len(historial), rechazos)\n",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3 1",
            "4",
            "CARGA A 2",
            "MUEVE A B 4",
            "MUEVE A B 2",
            "DESHACER"
          ],
          "expectedOutput": "5 1\n1 5\n1 5\n5 1\n1 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "0 0",
            "2",
            "DESHACER",
            "CARGA B 3"
          ],
          "expectedOutput": "0 0\n0 3\n1 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2 1",
            "3",
            "MUEVE A B 2",
            "DESHACER",
            "MUEVE A B 2"
          ],
          "expectedOutput": "0 3\n2 1\n0 3\n1 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1 2",
            "0"
          ],
          "expectedOutput": "0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0",
            "1",
            "MUEVE A B 1"
          ],
          "expectedOutput": "0 0\n0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0",
            "4",
            "CARGA A 5",
            "MUEVE A B 5",
            "DESHACER",
            "DESHACER"
          ],
          "expectedOutput": "5 0\n0 5\n5 0\n0 0\n0 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Catálogo de luminarias",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define una dataclass Luminaria con campos codigo y watts.</li><li>Lee n y n filas de código y watts enteros.</li><li>Crea un objeto por fila.</li><li>Imprime los códigos ordenados y la suma de watts en una segunda línea.</li><li>Los códigos pueden repetirse.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\nM 4\nA 2</pre><p><strong>Salida esperada</strong></p><pre>A M\n6</pre>",
        "entradaEjemplo": [
          "2",
          "M 4",
          "A 2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom dataclasses import dataclass\n\n@dataclass\nclass Luminaria:\n    codigo: str\n    watts: int\n\nobjetos = []\nfor _ in range(int(input())):\n    codigo, watts = input().split()\n    objetos.append(Luminaria(codigo, int(watts)))\nprint(' '.join(sorted(obj.codigo for obj in objetos)))\nprint(sum(obj.watts for obj in objetos))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "M 4",
              "A 2"
            ],
            "expectedOutput": "A M\n6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "B 1",
              "C 2"
            ],
            "expectedOutput": "B C\n3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "C 9",
              "A 2",
              "B 6"
            ],
            "expectedOutput": "A B C\n17"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "Q 0"
            ],
            "expectedOutput": "Q\n0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "A 2",
              "A 2"
            ],
            "expectedOutput": "A A\n4"
          }
        ]
      },
      {
        "titulo": "Suma de volúmenes",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Crea una clase Volumen que almacene mililitros enteros y permita sumar dos objetos con + mediante __add__.</li><li>Lee dos mililitros no negativos.</li><li>Imprime litros enteros y mililitros restantes.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>600 700</pre><p><strong>Salida esperada</strong></p><pre>1 300</pre>",
        "entradaEjemplo": [
          "600 700"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nclass Volumen:\n    def __init__(self, ml):\n        self.ml = ml\n\n    def __add__(self, other):\n        return Volumen(self.ml + other.ml)\n\nizq, der = [Volumen(int(x)) for x in input().split()]\ntotal = izq + der\nprint(total.ml // 1000, total.ml % 1000)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "600 700"
            ],
            "expectedOutput": "1 300"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1200 2035"
            ],
            "expectedOutput": "3 235"
          },
          {
            "tipo": "normal",
            "inputs": [
              "80 70"
            ],
            "expectedOutput": "0 150"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0"
            ],
            "expectedOutput": "0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "999 1"
            ],
            "expectedOutput": "1 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1000 0"
            ],
            "expectedOutput": "1 0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Despacho con políticas intercambiables",
        "enunciado_html_seguro": "<p>Modela dos clases de pedido con una interfaz común para saber cuánto cuestan y qué cupo consumen. Una operación rechazada no consume recursos. Define el contrato común de cálculo mediante una clase abstracta.</p><h3>Contrato</h3><ol><li>Lee cupo y presupuesto iniciales, luego N y N pedidos con formato tipo peso, peso entero positivo.</li><li>Un pedido LOCAL consume peso unidades de cupo y cuesta 2 × peso. Uno FRIO consume peso + 2 y cuesta 3 × peso + 5.</li><li>Si ambos recursos alcanzan, despacha y descuéntalos. Si ambos fallan, informa CUPO; si solo falla presupuesto, informa COSTO. Si despachas, imprime OK y el costo.</li><li>Luego de los N resultados imprime el cupo, el presupuesto y el número de pedidos despachados.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>10 25\n4\nFRIO 2\nLOCAL 3\nFRIO 2\nLOCAL 2</pre><p><strong>Salida</strong></p><pre>OK 11\nOK 6\nCUPO\nOK 4\n1 4 3</pre>",
        "entradaEjemplo": [
          "10 25",
          "4",
          "FRIO 2",
          "LOCAL 3",
          "FRIO 2",
          "LOCAL 2"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "from abc import ABC, abstractmethod\n\nclass Pedido(ABC):\n    @abstractmethod\n    def consumo(self):\n        pass\n\nclass Local(Pedido):\n    def __init__(self, peso):\n        self.peso = peso\n\n    def consumo(self):\n        return self.peso, 2 * self.peso\n\nclass Frio(Local):\n    def consumo(self):\n        return self.peso + 2, 3 * self.peso + 5\n\ntipos = {\"LOCAL\": Local, \"FRIO\": Frio}\ncupo, presupuesto = map(int, input().split())\ndespachos = 0\nfor _ in range(int(input())):\n    tipo, peso = input().split()\n    espacio, costo = tipos[tipo](int(peso)).consumo()\n    if espacio > cupo:\n        print(\"CUPO\")\n    elif costo > presupuesto:\n        print(\"COSTO\")\n    else:\n        cupo -= espacio\n        presupuesto -= costo\n        despachos += 1\n        print(\"OK\", costo)\nprint(cupo, presupuesto, despachos)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "10 25",
              "4",
              "FRIO 2",
              "LOCAL 3",
              "FRIO 2",
              "LOCAL 2"
            ],
            "expectedOutput": "OK 11\nOK 6\nCUPO\nOK 4\n1 4 3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 8",
              "2",
              "FRIO 2",
              "LOCAL 4"
            ],
            "expectedOutput": "COSTO\nOK 8\n0 0 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 30",
              "2",
              "FRIO 1",
              "LOCAL 1"
            ],
            "expectedOutput": "OK 8\nCUPO\n0 22 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0",
              "1",
              "LOCAL 1"
            ],
            "expectedOutput": "CUPO\n0 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "6 9",
              "0"
            ],
            "expectedOutput": "6 9 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "10 7",
              "3",
              "FRIO 1",
              "LOCAL 2",
              "LOCAL 1"
            ],
            "expectedOutput": "COSTO\nOK 4\nOK 2\n7 1 2"
          }
        ]
      },
      {
        "titulo": "Historial reversible de un depósito",
        "enunciado_html_seguro": "<p>Modela movimientos mediante objetos con una operación y su inversa. Al deshacer, restaura exactamente el último movimiento exitoso. Define un contrato abstracto para que agregar otro movimiento no obligue a modificar el historial.</p><h3>Contrato</h3><ol><li>Lee existencias iniciales de A y B, luego N órdenes. CARGA lugar cantidad suma existencias. MUEVE origen destino cantidad transfiere si alcanza, con lugares distintos. Las cantidades son enteros positivos.</li><li>Registra los movimientos exitosos para DESHACER, que revierte solo el último movimiento disponible. Si no hay movimiento o falla la transferencia, cuenta un rechazo sin tocar el historial.</li><li>Luego de cada orden imprime existencias A y B. Al final imprime movimientos activos y rechazos.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3 1\n4\nCARGA A 2\nMUEVE A B 4\nMUEVE A B 2\nDESHACER</pre><p><strong>Salida</strong></p><pre>5 1\n1 5\n1 5\n5 1\n1 1</pre>",
        "entradaEjemplo": [
          "3 1",
          "4",
          "CARGA A 2",
          "MUEVE A B 4",
          "MUEVE A B 2",
          "DESHACER"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "from abc import ABC, abstractmethod\n\nclass Movimiento(ABC):\n    @abstractmethod\n    def aplicar(self, saldo):\n        pass\n\n    @abstractmethod\n    def revertir(self, saldo):\n        pass\n\nclass Carga(Movimiento):\n    def __init__(self, lugar, cantidad):\n        self.lugar = lugar\n        self.cantidad = cantidad\n\n    def aplicar(self, saldo):\n        saldo[self.lugar] += self.cantidad\n        return True\n\n    def revertir(self, saldo):\n        saldo[self.lugar] -= self.cantidad\n\nclass Traslado(Carga):\n    def __init__(self, origen, destino, cantidad):\n        super().__init__(destino, cantidad)\n        self.origen = origen\n\n    def aplicar(self, saldo):\n        if saldo[self.origen] < self.cantidad:\n            return False\n        saldo[self.origen] -= self.cantidad\n        return super().aplicar(saldo)\n\n    def revertir(self, saldo):\n        super().revertir(saldo)\n        saldo[self.origen] += self.cantidad\n\nsaldo = dict(zip(\"AB\", map(int, input().split())))\nhistorial = []\nrechazos = 0\nfor _ in range(int(input())):\n    tipo, *args = input().split()\n    if tipo == \"DESHACER\":\n        if historial:\n            historial.pop().revertir(saldo)\n        else:\n            rechazos += 1\n    else:\n        clase = Carga if tipo == \"CARGA\" else Traslado\n        movimiento = clase(*args[:-1], int(args[-1]))\n        if movimiento.aplicar(saldo):\n            historial.append(movimiento)\n        else:\n            rechazos += 1\n    print(saldo[\"A\"], saldo[\"B\"])\nprint(len(historial), rechazos)\n",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "3 1",
              "4",
              "CARGA A 2",
              "MUEVE A B 4",
              "MUEVE A B 2",
              "DESHACER"
            ],
            "expectedOutput": "5 1\n1 5\n1 5\n5 1\n1 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "0 0",
              "2",
              "DESHACER",
              "CARGA B 3"
            ],
            "expectedOutput": "0 0\n0 3\n1 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2 1",
              "3",
              "MUEVE A B 2",
              "DESHACER",
              "MUEVE A B 2"
            ],
            "expectedOutput": "0 3\n2 1\n0 3\n1 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1 2",
              "0"
            ],
            "expectedOutput": "0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0",
              "1",
              "MUEVE A B 1"
            ],
            "expectedOutput": "0 0\n0 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0",
              "4",
              "CARGA A 5",
              "MUEVE A B 5",
              "DESHACER",
              "DESHACER"
            ],
            "expectedOutput": "5 0\n0 5\n5 0\n0 0\n0 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
