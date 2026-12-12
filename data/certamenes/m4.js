export default {
  "moduleId": "m4",
  "titulo": "Certamen 4 · Sentencias condicionales",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Sentencias condicionales. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo ejecuta Python un elif?",
          "respuesta": "Si las condiciones previas fueron falsas y la de ese elif es verdadera."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué intervalo representa 10 <= x <= 25?",
          "respuesta": "De 10 a 25, incluyendo ambos límites."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cuándo ejecuta Python un elif?",
          "respuesta": "Si las condiciones previas fueron falsas y la de ese elif es verdadera."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: un else examina otra condición.",
          "respuesta": "Falso. Es la rama restante."
        },
        {
          "pregunta": "¿Qué intervalo representa 10 <= x <= 25?",
          "respuesta": "De 10 a 25, incluyendo ambos límites."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Clasifica 17 como B si está entre 10 y 20 inclusive, y como A en otro caso.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "B"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Despacho con prioridades",
      "enunciado_html_seguro": "<p>Un centro de recepción asigna camiones a una bahía con prioridad para ciertas cargas.</p><h3>Contrato</h3><ol><li>Las tres variables vienen como texto. El peso es un entero no negativo y los dos indicadores son S o N.</li><li>Si supera 1000 kg, imprime RECHAZADO y TARIFA: 0 en la segunda línea.</li><li>Para el resto, asigna FRIO si es refrigerado, RAPIDO si es urgente y no refrigerado, y GENERAL de otro modo.</li><li>Cobra 300 más 2 por kg. Agrega 150 si es refrigerado y aplica un recargo de 75 si es urgente. La segunda línea es TARIFA: importe.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>peso = \"120\"\nrefrigerado = \"S\"\nurgente = \"S\"</pre><p><strong>Salida</strong></p><pre>FRIO\nTARIFA: 765</pre>",
      "variables": [
        "peso",
        "refrigerado",
        "urgente"
      ],
      "entradaEjemplo": [
        "120",
        "S",
        "S"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "kg=int(peso)\nif kg>1000:\n    bahia, total='RECHAZADO',0\nelse:\n    total=300+2*kg\n    if refrigerado=='S':\n        bahia='FRIO'\n        total+=150\n    elif urgente=='S':\n        bahia='RAPIDO'\n    else:\n        bahia='GENERAL'\n    if urgente=='S':\n        total+=75\nprint(bahia)\nprint(f'TARIFA: {total}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "120",
            "S",
            "S"
          ],
          "expectedOutput": "FRIO\nTARIFA: 765"
        },
        {
          "tipo": "normal",
          "inputs": [
            "25",
            "N",
            "S"
          ],
          "expectedOutput": "RAPIDO\nTARIFA: 425"
        },
        {
          "tipo": "normal",
          "inputs": [
            "40",
            "N",
            "N"
          ],
          "expectedOutput": "GENERAL\nTARIFA: 380"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1000",
            "S",
            "N"
          ],
          "expectedOutput": "FRIO\nTARIFA: 2450"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1001",
            "S",
            "S"
          ],
          "expectedOutput": "RECHAZADO\nTARIFA: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "N",
            "N"
          ],
          "expectedOutput": "GENERAL\nTARIFA: 300"
        }
      ]
    },
    {
      "titulo": "Liquidación de bodega",
      "enunciado_html_seguro": "<p>Una bodega liquida en orden registros de ventas y anulaciones. El informe distingue errores y mantiene el inventario.</p><h3>Contrato</h3><ol><li>stock es un entero no negativo. movimientos es una secuencia de enteros separados por espacios: positivo solicita una salida, negativo devuelve unidades y cero es una anotación que se ignora.</li><li>Si una salida supera las existencias del momento, recházala completa y súmala al contador de rechazos. Las devoluciones y las salidas aceptadas se contabilizan por separado en unidades.</li><li>Al final, el estado es CRITICO si el inventario es cero, BAJO si hay entre 1 y 4, y NORMAL desde 5. Imprime SALDO: unidades estado y una segunda línea con ACEPTADAS, DEVUELTAS y RECHAZOS como en el ejemplo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>stock = \"6\"\nmovimientos = \"4 3 -2 4\"</pre><p><strong>Salida</strong></p><pre>SALDO: 0 CRITICO\nACEPTADAS: 8 DEVUELTAS: 2 RECHAZOS: 1</pre>",
      "variables": [
        "stock",
        "movimientos"
      ],
      "entradaEjemplo": [
        "6",
        "4 3 -2 4"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "saldo=int(stock)\naceptadas=devueltas=rechazos=0\nfor dato in movimientos.split():\n    mov=int(dato)\n    if mov<0:\n        saldo-=mov\n        devueltas-=mov\n    elif mov>saldo:\n        rechazos+=1\n    elif mov>0:\n        saldo-=mov\n        aceptadas+=mov\nif saldo==0:\n    estado='CRITICO'\nelif saldo<5:\n    estado='BAJO'\nelse:\n    estado='NORMAL'\nprint(f'SALDO: {saldo} {estado}')\nprint(f'ACEPTADAS: {aceptadas} DEVUELTAS: {devueltas} RECHAZOS: {rechazos}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "6",
            "4 3 -2 4"
          ],
          "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 8 DEVUELTAS: 2 RECHAZOS: 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "3 -9 2"
          ],
          "expectedOutput": "SALDO: 9 NORMAL\nACEPTADAS: 2 DEVUELTAS: 9 RECHAZOS: 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "8",
            "-3 2 8"
          ],
          "expectedOutput": "SALDO: 1 BAJO\nACEPTADAS: 10 DEVUELTAS: 3 RECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "0"
          ],
          "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "5",
            ""
          ],
          "expectedOutput": "SALDO: 5 NORMAL\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            "4"
          ],
          "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 4 DEVUELTAS: 0 RECHAZOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4",
            ""
          ],
          "expectedOutput": "SALDO: 4 BAJO\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Semáforo de reserva",
        "enunciado_html_seguro": "<p>La variable <code>carga</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>Una estación informa el porcentaje de carga como texto entero entre 0 y 100.</li><li>Imprime CRITICO para 0 a 15, RESERVA para 16 a 35 y OPERATIVO para 36 a 100.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>carga = \"8\"</pre><p><strong>Salida esperada</strong></p><pre>CRITICO</pre>",
        "variables": [
          "carga"
        ],
        "entradaEjemplo": [
          "8"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nnivel = int(carga)\nif nivel <= 15:\n    print('CRITICO')\nelif nivel <= 35:\n    print('RESERVA')\nelse:\n    print('OPERATIVO')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "8"
            ],
            "expectedOutput": "CRITICO"
          },
          {
            "tipo": "normal",
            "inputs": [
              "24"
            ],
            "expectedOutput": "RESERVA"
          },
          {
            "tipo": "normal",
            "inputs": [
              "88"
            ],
            "expectedOutput": "OPERATIVO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "15"
            ],
            "expectedOutput": "CRITICO"
          },
          {
            "tipo": "borde",
            "inputs": [
              "16"
            ],
            "expectedOutput": "RESERVA"
          },
          {
            "tipo": "borde",
            "inputs": [
              "35"
            ],
            "expectedOutput": "RESERVA"
          },
          {
            "tipo": "borde",
            "inputs": [
              "36"
            ],
            "expectedOutput": "OPERATIVO"
          }
        ]
      },
      {
        "titulo": "Inspección de cajas",
        "enunciado_html_seguro": "<p>La variable <code>pesos</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>El registro trae pesos enteros separados por espacios.</li><li>Cuenta como ligera cada caja de menos de 10, normal de 10 a 25 inclusive y pesada de más de 25.</li><li>Imprime los tres conteos separados por espacios en ese orden.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>pesos = \"2 16 42\"</pre><p><strong>Salida esperada</strong></p><pre>1 1 1</pre>",
        "variables": [
          "pesos"
        ],
        "entradaEjemplo": [
          "2 16 42"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nligeras = normales = pesadas = 0\nfor dato in pesos.split():\n    peso = int(dato)\n    if peso < 10:\n        ligeras += 1\n    elif peso <= 25:\n        normales += 1\n    else:\n        pesadas += 1\nprint(ligeras, normales, pesadas)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2 16 42"
            ],
            "expectedOutput": "1 1 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "32 40 4 18"
            ],
            "expectedOutput": "1 1 2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "12 13 15"
            ],
            "expectedOutput": "0 3 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "9 10 25 26"
            ],
            "expectedOutput": "1 2 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": "0 0 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "1 0 0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Despacho con prioridades",
        "enunciado_html_seguro": "<p>Un centro de recepción asigna camiones a una bahía con prioridad para ciertas cargas.</p><h3>Contrato</h3><ol><li>Las tres variables vienen como texto. El peso es un entero no negativo y los dos indicadores son S o N.</li><li>Si supera 1000 kg, imprime RECHAZADO y TARIFA: 0 en la segunda línea.</li><li>Para el resto, asigna FRIO si es refrigerado, RAPIDO si es urgente y no refrigerado, y GENERAL de otro modo.</li><li>Cobra 300 más 2 por kg. Agrega 150 si es refrigerado y aplica un recargo de 75 si es urgente. La segunda línea es TARIFA: importe.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>peso = \"120\"\nrefrigerado = \"S\"\nurgente = \"S\"</pre><p><strong>Salida</strong></p><pre>FRIO\nTARIFA: 765</pre>",
        "variables": [
          "peso",
          "refrigerado",
          "urgente"
        ],
        "entradaEjemplo": [
          "120",
          "S",
          "S"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "kg=int(peso)\nif kg>1000:\n    bahia, total='RECHAZADO',0\nelse:\n    total=300+2*kg\n    if refrigerado=='S':\n        bahia='FRIO'\n        total+=150\n    elif urgente=='S':\n        bahia='RAPIDO'\n    else:\n        bahia='GENERAL'\n    if urgente=='S':\n        total+=75\nprint(bahia)\nprint(f'TARIFA: {total}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "120",
              "S",
              "S"
            ],
            "expectedOutput": "FRIO\nTARIFA: 765"
          },
          {
            "tipo": "normal",
            "inputs": [
              "25",
              "N",
              "S"
            ],
            "expectedOutput": "RAPIDO\nTARIFA: 425"
          },
          {
            "tipo": "normal",
            "inputs": [
              "40",
              "N",
              "N"
            ],
            "expectedOutput": "GENERAL\nTARIFA: 380"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1000",
              "S",
              "N"
            ],
            "expectedOutput": "FRIO\nTARIFA: 2450"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1001",
              "S",
              "S"
            ],
            "expectedOutput": "RECHAZADO\nTARIFA: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "N",
              "N"
            ],
            "expectedOutput": "GENERAL\nTARIFA: 300"
          }
        ]
      },
      {
        "titulo": "Liquidación de bodega",
        "enunciado_html_seguro": "<p>Una bodega liquida en orden registros de ventas y anulaciones. El informe distingue errores y mantiene el inventario.</p><h3>Contrato</h3><ol><li>stock es un entero no negativo. movimientos es una secuencia de enteros separados por espacios: positivo solicita una salida, negativo devuelve unidades y cero es una anotación que se ignora.</li><li>Si una salida supera las existencias del momento, recházala completa y súmala al contador de rechazos. Las devoluciones y las salidas aceptadas se contabilizan por separado en unidades.</li><li>Al final, el estado es CRITICO si el inventario es cero, BAJO si hay entre 1 y 4, y NORMAL desde 5. Imprime SALDO: unidades estado y una segunda línea con ACEPTADAS, DEVUELTAS y RECHAZOS como en el ejemplo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>stock = \"6\"\nmovimientos = \"4 3 -2 4\"</pre><p><strong>Salida</strong></p><pre>SALDO: 0 CRITICO\nACEPTADAS: 8 DEVUELTAS: 2 RECHAZOS: 1</pre>",
        "variables": [
          "stock",
          "movimientos"
        ],
        "entradaEjemplo": [
          "6",
          "4 3 -2 4"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "saldo=int(stock)\naceptadas=devueltas=rechazos=0\nfor dato in movimientos.split():\n    mov=int(dato)\n    if mov<0:\n        saldo-=mov\n        devueltas-=mov\n    elif mov>saldo:\n        rechazos+=1\n    elif mov>0:\n        saldo-=mov\n        aceptadas+=mov\nif saldo==0:\n    estado='CRITICO'\nelif saldo<5:\n    estado='BAJO'\nelse:\n    estado='NORMAL'\nprint(f'SALDO: {saldo} {estado}')\nprint(f'ACEPTADAS: {aceptadas} DEVUELTAS: {devueltas} RECHAZOS: {rechazos}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "6",
              "4 3 -2 4"
            ],
            "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 8 DEVUELTAS: 2 RECHAZOS: 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "3 -9 2"
            ],
            "expectedOutput": "SALDO: 9 NORMAL\nACEPTADAS: 2 DEVUELTAS: 9 RECHAZOS: 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "8",
              "-3 2 8"
            ],
            "expectedOutput": "SALDO: 1 BAJO\nACEPTADAS: 10 DEVUELTAS: 3 RECHAZOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "5",
              ""
            ],
            "expectedOutput": "SALDO: 5 NORMAL\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4",
              "4"
            ],
            "expectedOutput": "SALDO: 0 CRITICO\nACEPTADAS: 4 DEVUELTAS: 0 RECHAZOS: 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
