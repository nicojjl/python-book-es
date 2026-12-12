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
  ]
};
