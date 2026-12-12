export default {
  "moduleId": "m6",
  "titulo": "Certamen 6 · Entrada y bucles while",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Entrada y bucles while. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué es un centinela?",
          "respuesta": "Un valor de entrada que señala el término de la lectura."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué tipo devuelve input()?",
          "respuesta": "str, aun cuando se escriban dígitos."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué es un centinela?",
          "respuesta": "Un valor de entrada que señala el término de la lectura."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: un while puede ejecutarse cero veces.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué tipo devuelve input()?",
          "respuesta": "str, aun cuando se escriban dígitos."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Inicia un contador en 1. Haz que while sume 2 por vuelta hasta llegar a 7. Imprime solo el valor final.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "7"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Turnos de carga con tarifa variable",
      "enunciado_html_seguro": "<p>Un operador recibe sesiones hasta el cierre del turno. La tarifa depende de cuántas unidades ya se procesaron en esa sesión.</p><h3>Contrato</h3><ol><li>Lee capacidad y luego pedidos enteros no negativos, uno por línea, hasta el primer 0. Capacidad es positiva.</li><li>Acepta un pedido solo si cabe entero en la capacidad disponible. Un pedido rechazado no descuenta espacio. No finalices hasta el centinela, incluso si queda cero espacio.</li><li>Las primeras cinco unidades aceptadas cuestan 2 cada una y las restantes cuestan 3. Un pedido puede cruzar ese límite. Imprime ACEPTADAS, RECHAZOS y COBRO en tres líneas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>10\n4\n7\n3\n0</pre><p><strong>Salida</strong></p><pre>ACEPTADAS: 7\nRECHAZOS: 1\nCOBRO: 16</pre>",
      "entradaEjemplo": [
        "10",
        "4",
        "7",
        "3",
        "0"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "cap=int(input())\naceptadas=rechazos=0\npedido=int(input())\nwhile pedido!=0:\n    if aceptadas+pedido<=cap:\n        aceptadas+=pedido\n    else:\n        rechazos+=1\n    pedido=int(input())\nbaratas=min(5,aceptadas)\nprint(f'ACEPTADAS: {aceptadas}')\nprint(f'RECHAZOS: {rechazos}')\nprint(f'COBRO: {2*baratas+3*(aceptadas-baratas)}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "10",
            "4",
            "7",
            "3",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 7\nRECHAZOS: 1\nCOBRO: 16"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "4",
            "1",
            "2",
            "1",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 3\nRECHAZOS: 2\nCOBRO: 6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "9",
            "9",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 9\nRECHAZOS: 0\nCOBRO: 22"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 0\nRECHAZOS: 0\nCOBRO: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "5",
            "5",
            "1",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 5\nRECHAZOS: 1\nCOBRO: 10"
        },
        {
          "tipo": "borde",
          "inputs": [
            "6",
            "5",
            "1",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 6\nRECHAZOS: 0\nCOBRO: 13"
        },
        {
          "tipo": "borde",
          "inputs": [
            "6",
            "5",
            "3",
            "1",
            "7",
            "2",
            "0"
          ],
          "expectedOutput": "ACEPTADAS: 6\nRECHAZOS: 3\nCOBRO: 13"
        }
      ]
    },
    {
      "titulo": "Escalamiento de depósitos",
      "enunciado_html_seguro": "<p>Un depósito opera bajo dos umbrales: mínimo operativo y capacidad física. Debe registrar alertas por episodios, no por cantidad de movimientos.</p><h3>Contrato</h3><ol><li>Lee primero saldo inicial, mínimo y capacidad en una línea. Se garantiza 0 ≤ saldo ≤ capacidad y 0 ≤ mínimo ≤ capacidad.</li><li>Luego lee un movimiento por línea hasta el texto FIN. Son enteros firmados; aplica un movimiento solo si el saldo resultante queda entre cero y capacidad. Cuenta los rechazados.</li><li>Cuenta un episodio de alerta al cruzar desde un saldo igual o mayor al mínimo a uno estrictamente menor. Si el saldo inicial ya es menor, cuenta ese episodio al inicio. Un rechazo no cambia el estado.</li><li>Imprime SALDO, ALERTAS y RECHAZOS, cada uno en su línea.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6 4 10\n-3\n-2\n5\n-5\n9\nFIN</pre><p><strong>Salida</strong></p><pre>SALDO: 10\nALERTAS: 2\nRECHAZOS: 0</pre>",
      "entradaEjemplo": [
        "6 4 10",
        "-3",
        "-2",
        "5",
        "-5",
        "9",
        "FIN"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "s,m,c=input().split()\nsaldo,minimo,capacidad=int(s),int(m),int(c)\nalertas=0\nrechazos=0\nif saldo<minimo:\n    alertas=1\ntexto=input()\nwhile texto!='FIN':\n    nuevo=saldo+int(texto)\n    if nuevo<0 or nuevo>capacidad:\n        rechazos+=1\n    else:\n        if saldo>=minimo and nuevo<minimo:\n            alertas+=1\n        saldo=nuevo\n    texto=input()\nprint(f'SALDO: {saldo}')\nprint(f'ALERTAS: {alertas}')\nprint(f'RECHAZOS: {rechazos}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "6 4 10",
            "-3",
            "-2",
            "5",
            "-5",
            "9",
            "FIN"
          ],
          "expectedOutput": "SALDO: 10\nALERTAS: 2\nRECHAZOS: 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3 4 8",
            "2",
            "-3",
            "4",
            "FIN"
          ],
          "expectedOutput": "SALDO: 6\nALERTAS: 2\nRECHAZOS: 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 4 9",
            "-5",
            "-1",
            "7",
            "FIN"
          ],
          "expectedOutput": "SALDO: 3\nALERTAS: 1\nRECHAZOS: 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0 0 0",
            "FIN"
          ],
          "expectedOutput": "SALDO: 0\nALERTAS: 0\nRECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1 2 3",
            "FIN"
          ],
          "expectedOutput": "SALDO: 1\nALERTAS: 1\nRECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2 2 3",
            "0",
            "FIN"
          ],
          "expectedOutput": "SALDO: 2\nALERTAS: 0\nRECHAZOS: 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Marcador de despacho",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un entero por línea.</li><li>Suma los números hasta que llegue el 0 que cierra cada caso.</li><li>El 0 no se suma.</li><li>Imprime la suma en una sola línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>9\n2\n0</pre><p><strong>Salida esperada</strong></p><pre>11</pre>",
        "entradaEjemplo": [
          "9",
          "2",
          "0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ntotal = 0\nnumero = int(input())\nwhile numero != 0:\n    total += numero\n    numero = int(input())\nprint(total)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "9",
              "2",
              "0"
            ],
            "expectedOutput": "11"
          },
          {
            "tipo": "normal",
            "inputs": [
              "5",
              "-2",
              "0"
            ],
            "expectedOutput": "3"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "4",
              "2",
              "0"
            ],
            "expectedOutput": "7"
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
              "-3",
              "0"
            ],
            "expectedOutput": "-3"
          },
          {
            "tipo": "borde",
            "inputs": [
              "-1",
              "1",
              "0"
            ],
            "expectedOutput": "0"
          }
        ]
      },
      {
        "titulo": "Rondas de abastecimiento",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee un objetivo entero positivo y luego aportes enteros positivos, uno por línea.</li><li>Habrá suficientes aportes.</li><li>Deja de leer al alcanzar o superar el objetivo.</li><li>Imprime la cantidad de aportes consumidos y cuánto excedieron el objetivo, separados por un espacio.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>12\n4\n5\n8</pre><p><strong>Salida esperada</strong></p><pre>3 5</pre>",
        "entradaEjemplo": [
          "12",
          "4",
          "5",
          "8"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nobjetivo = int(input())\ntotal = pasos = 0\nwhile total < objetivo:\n    total += int(input())\n    pasos += 1\nprint(pasos, total - objetivo)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "12",
              "4",
              "5",
              "8"
            ],
            "expectedOutput": "3 5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "10",
              "3",
              "4",
              "3"
            ],
            "expectedOutput": "3 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "23",
              "10",
              "10",
              "8"
            ],
            "expectedOutput": "3 5"
          },
          {
            "tipo": "borde",
            "inputs": [
              "3",
              "3"
            ],
            "expectedOutput": "1 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "9"
            ],
            "expectedOutput": "1 7"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1"
            ],
            "expectedOutput": "1 0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Turnos de carga con tarifa variable",
        "enunciado_html_seguro": "<p>Un operador recibe sesiones hasta el cierre del turno. La tarifa depende de cuántas unidades ya se procesaron en esa sesión.</p><h3>Contrato</h3><ol><li>Lee capacidad y luego pedidos enteros no negativos, uno por línea, hasta el primer 0. Capacidad es positiva.</li><li>Acepta un pedido solo si cabe entero en la capacidad disponible. Un pedido rechazado no descuenta espacio. No finalices hasta el centinela, incluso si queda cero espacio.</li><li>Las primeras cinco unidades aceptadas cuestan 2 cada una y las restantes cuestan 3. Un pedido puede cruzar ese límite. Imprime ACEPTADAS, RECHAZOS y COBRO en tres líneas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>10\n4\n7\n3\n0</pre><p><strong>Salida</strong></p><pre>ACEPTADAS: 7\nRECHAZOS: 1\nCOBRO: 16</pre>",
        "entradaEjemplo": [
          "10",
          "4",
          "7",
          "3",
          "0"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "cap=int(input())\naceptadas=rechazos=0\npedido=int(input())\nwhile pedido!=0:\n    if aceptadas+pedido<=cap:\n        aceptadas+=pedido\n    else:\n        rechazos+=1\n    pedido=int(input())\nbaratas=min(5,aceptadas)\nprint(f'ACEPTADAS: {aceptadas}')\nprint(f'RECHAZOS: {rechazos}')\nprint(f'COBRO: {2*baratas+3*(aceptadas-baratas)}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "10",
              "4",
              "7",
              "3",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 7\nRECHAZOS: 1\nCOBRO: 16"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3",
              "4",
              "1",
              "2",
              "1",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 3\nRECHAZOS: 2\nCOBRO: 6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "9",
              "9",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 9\nRECHAZOS: 0\nCOBRO: 22"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 0\nRECHAZOS: 0\nCOBRO: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5",
              "5",
              "1",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 5\nRECHAZOS: 1\nCOBRO: 10"
          },
          {
            "tipo": "borde",
            "inputs": [
              "6",
              "5",
              "1",
              "0"
            ],
            "expectedOutput": "ACEPTADAS: 6\nRECHAZOS: 0\nCOBRO: 13"
          }
        ]
      },
      {
        "titulo": "Escalamiento de depósitos",
        "enunciado_html_seguro": "<p>Un depósito opera bajo dos umbrales: mínimo operativo y capacidad física. Debe registrar alertas por episodios, no por cantidad de movimientos.</p><h3>Contrato</h3><ol><li>Lee primero saldo inicial, mínimo y capacidad en una línea. Se garantiza 0 ≤ saldo ≤ capacidad y 0 ≤ mínimo ≤ capacidad.</li><li>Luego lee un movimiento por línea hasta el texto FIN. Son enteros firmados; aplica un movimiento solo si el saldo resultante queda entre cero y capacidad. Cuenta los rechazados.</li><li>Cuenta un episodio de alerta al cruzar desde un saldo igual o mayor al mínimo a uno estrictamente menor. Si el saldo inicial ya es menor, cuenta ese episodio al inicio. Un rechazo no cambia el estado.</li><li>Imprime SALDO, ALERTAS y RECHAZOS, cada uno en su línea.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>6 4 10\n-3\n-2\n5\n-5\n9\nFIN</pre><p><strong>Salida</strong></p><pre>SALDO: 10\nALERTAS: 2\nRECHAZOS: 0</pre>",
        "entradaEjemplo": [
          "6 4 10",
          "-3",
          "-2",
          "5",
          "-5",
          "9",
          "FIN"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "s,m,c=input().split()\nsaldo,minimo,capacidad=int(s),int(m),int(c)\nalertas=0\nrechazos=0\nif saldo<minimo:\n    alertas=1\ntexto=input()\nwhile texto!='FIN':\n    nuevo=saldo+int(texto)\n    if nuevo<0 or nuevo>capacidad:\n        rechazos+=1\n    else:\n        if saldo>=minimo and nuevo<minimo:\n            alertas+=1\n        saldo=nuevo\n    texto=input()\nprint(f'SALDO: {saldo}')\nprint(f'ALERTAS: {alertas}')\nprint(f'RECHAZOS: {rechazos}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6 4 10",
              "-3",
              "-2",
              "5",
              "-5",
              "9",
              "FIN"
            ],
            "expectedOutput": "SALDO: 10\nALERTAS: 2\nRECHAZOS: 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "3 4 8",
              "2",
              "-3",
              "4",
              "FIN"
            ],
            "expectedOutput": "SALDO: 6\nALERTAS: 2\nRECHAZOS: 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 4 9",
              "-5",
              "-1",
              "7",
              "FIN"
            ],
            "expectedOutput": "SALDO: 3\nALERTAS: 1\nRECHAZOS: 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0 0 0",
              "FIN"
            ],
            "expectedOutput": "SALDO: 0\nALERTAS: 0\nRECHAZOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1 2 3",
              "FIN"
            ],
            "expectedOutput": "SALDO: 1\nALERTAS: 1\nRECHAZOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "2 2 3",
              "0",
              "FIN"
            ],
            "expectedOutput": "SALDO: 2\nALERTAS: 0\nRECHAZOS: 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
