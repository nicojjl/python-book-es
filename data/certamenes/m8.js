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
  ]
};
