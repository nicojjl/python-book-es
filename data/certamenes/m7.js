export default {
  "moduleId": "m7",
  "titulo": "Certamen 7 · Funciones",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Funciones. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace return?",
          "respuesta": "Termina la función y entrega un valor al llamador."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué diferencia hay entre un parámetro y un argumento?",
          "respuesta": "El parámetro se declara en la función. El argumento es el valor que se pasa al invocarla."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué hace return?",
          "respuesta": "Termina la función y entrega un valor al llamador."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: print y return son intercambiables.",
          "respuesta": "Falso. Imprimir no devuelve el valor."
        },
        {
          "pregunta": "¿Qué diferencia hay entre un parámetro y un argumento?",
          "respuesta": "El parámetro se declara en la función. El argumento es el valor que se pasa al invocarla."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Define segundos(minutos) e imprime el resultado de invocarla con 7.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "420"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Tarificador de impresiones",
      "enunciado_html_seguro": "<p>Una imprenta aplica tarifas por tramos y aplica descuentos por orden, evitando mezclar importes entre clientes.</p><h3>Contrato</h3><ol><li>Define cobrar(paginas, color) y úsala para cada orden. Una orden tiene páginas no negativas y color C o B. Las primeras diez cuestan 8 cada una en C y 3 en B. Las adicionales cuestan 5 cada una en C y 2 en B.</li><li>Si el total supera 100, descuenta la parte entera de una décima del total. El descuento se aplica por orden.</li><li>Lee un entero n y n pares separados por espacios. Imprime el importe por orden y luego TOTAL con la suma de importes.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\n12 C\n20 B</pre><p><strong>Salida</strong></p><pre>90\n50\nTOTAL: 140</pre>",
      "entradaEjemplo": [
        "2",
        "12 C",
        "20 B"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "def cobrar(paginas, color):\n    primeras=min(10,paginas)\n    adicionales=paginas-primeras\n    if color=='C':\n        subtotal=primeras*8+adicionales*5\n    else:\n        subtotal=primeras*3+adicionales*2\n    if subtotal>100:\n        subtotal-=subtotal//10\n    return subtotal\n\ntotal=0\nfor _ in range(int(input())):\n    paginas,color=input().split()\n    importe=cobrar(int(paginas),color)\n    print(importe)\n    total+=importe\nprint(f'TOTAL: {total}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "12 C",
            "20 B"
          ],
          "expectedOutput": "90\n50\nTOTAL: 140"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "16 C",
            "5 B"
          ],
          "expectedOutput": "99\n15\nTOTAL: 114"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1",
            "50 B"
          ],
          "expectedOutput": "99\nTOTAL: 99"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "TOTAL: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "14 C"
          ],
          "expectedOutput": "100\nTOTAL: 100"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "0 B"
          ],
          "expectedOutput": "0\nTOTAL: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "15 C"
          ],
          "expectedOutput": "95\nTOTAL: 95"
        }
      ]
    },
    {
      "titulo": "Agenda de recursos compartidos",
      "enunciado_html_seguro": "<p>Un taller compara solicitudes contra una reserva y prepara un informe de conflictos sin alterar la agenda original.</p><h3>Contrato</h3><ol><li>Define solapamiento(inicio_a, fin_a, inicio_b, fin_b). Los intervalos tienen fin excluido y cada inicio es menor o igual al fin.</li><li>Lee la reserva como dos enteros en la primera línea, luego n y después n solicitudes (dos enteros por línea). Para cada una imprime LIBRE si la intersección tiene duración 0, o CONFLICTO y su duración de otro modo.</li><li>Al final imprime SOLAPADO y la suma de duraciones. Cuenta por solicitud, incluso si dos solicitudes se solapan entre ellas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>9 17\n3\n8 11\n17 22\n12 16</pre><p><strong>Salida</strong></p><pre>CONFLICTO 2\nLIBRE\nCONFLICTO 4\nSOLAPADO 6</pre>",
      "entradaEjemplo": [
        "9 17",
        "3",
        "8 11",
        "17 22",
        "12 16"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "def solapamiento(inicio_a, fin_a, inicio_b, fin_b):\n    inicio=max(inicio_a,inicio_b)\n    fin=min(fin_a,fin_b)\n    return max(0,fin-inicio)\n\na,b=input().split()\ntotal=0\nfor _ in range(int(input())):\n    i,f=input().split()\n    duracion=solapamiento(int(a),int(b),int(i),int(f))\n    if duracion:\n        print('CONFLICTO',duracion)\n    else:\n        print('LIBRE')\n    total+=duracion\nprint('SOLAPADO',total)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "9 17",
            "3",
            "8 11",
            "17 22",
            "12 16"
          ],
          "expectedOutput": "CONFLICTO 2\nLIBRE\nCONFLICTO 4\nSOLAPADO 6"
        },
        {
          "tipo": "normal",
          "inputs": [
            "10 14",
            "2",
            "11 13",
            "11 13"
          ],
          "expectedOutput": "CONFLICTO 2\nCONFLICTO 2\nSOLAPADO 4"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 8",
            "2",
            "2 5",
            "7 11"
          ],
          "expectedOutput": "CONFLICTO 1\nCONFLICTO 1\nSOLAPADO 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4 8",
            "0"
          ],
          "expectedOutput": "SOLAPADO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4 4",
            "1",
            "1 8"
          ],
          "expectedOutput": "LIBRE\nSOLAPADO 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "4 8",
            "1",
            "4 4"
          ],
          "expectedOutput": "LIBRE\nSOLAPADO 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Conversión repetible",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define una función llamada minutos_totales(horas, minutos) que devuelva el total en minutos.</li><li>Lee horas y minutos enteros no negativos en dos líneas y muestra el resultado con una única llamada a print.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\n10</pre><p><strong>Salida esperada</strong></p><pre>130</pre>",
        "entradaEjemplo": [
          "2",
          "10"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef minutos_totales(horas, minutos):\n    return horas * 60 + minutos\n\nhoras = int(input())\nminutos = int(input())\nprint(minutos_totales(horas, minutos))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "10"
            ],
            "expectedOutput": "130"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4",
              "30"
            ],
            "expectedOutput": "270"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "59"
            ],
            "expectedOutput": "119"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "0"
            ],
            "expectedOutput": "0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "59"
            ],
            "expectedOutput": "59"
          },
          {
            "tipo": "borde",
            "inputs": [
              "12",
              "0"
            ],
            "expectedOutput": "720"
          }
        ]
      },
      {
        "titulo": "Tarifa de bodega",
        "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define tarifa(peso, distancia) y úsala para cada ruta.</li><li>Lee primero un entero n y luego n líneas con peso entero no negativo y distancia entera no negativa.</li><li>La tarifa es 25 más 2 por unidad de peso.</li><li>Agrega 15 cuando la distancia es mayor a 30.</li><li>Imprime la tarifa de cada ruta en su propia línea.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2\n9 31\n5 25</pre><p><strong>Salida esperada</strong></p><pre>58\n35</pre>",
        "entradaEjemplo": [
          "2",
          "9 31",
          "5 25"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\ndef tarifa(peso, distancia):\n    total = 25 + 2 * peso\n    if distancia > 30:\n        total += 15\n    return total\n\nfor _ in range(int(input())):\n    peso, distancia = input().split()\n    print(tarifa(int(peso), int(distancia)))",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "9 31",
              "5 25"
            ],
            "expectedOutput": "58\n35"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "12 88"
            ],
            "expectedOutput": "64"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "3 8",
              "4 90"
            ],
            "expectedOutput": "31\n48"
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
              "0 30"
            ],
            "expectedOutput": "25"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "0 31"
            ],
            "expectedOutput": "40"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Tarificador de impresiones",
        "enunciado_html_seguro": "<p>Una imprenta aplica tarifas por tramos y aplica descuentos por orden, evitando mezclar importes entre clientes.</p><h3>Contrato</h3><ol><li>Define cobrar(paginas, color) y úsala para cada orden. Una orden tiene páginas no negativas y color C o B. Las primeras diez cuestan 8 cada una en C y 3 en B. Las adicionales cuestan 5 cada una en C y 2 en B.</li><li>Si el total supera 100, descuenta la parte entera de una décima del total. El descuento se aplica por orden.</li><li>Lee un entero n y n pares separados por espacios. Imprime el importe por orden y luego TOTAL con la suma de importes.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2\n12 C\n20 B</pre><p><strong>Salida</strong></p><pre>90\n50\nTOTAL: 140</pre>",
        "entradaEjemplo": [
          "2",
          "12 C",
          "20 B"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "def cobrar(paginas, color):\n    primeras=min(10,paginas)\n    adicionales=paginas-primeras\n    if color=='C':\n        subtotal=primeras*8+adicionales*5\n    else:\n        subtotal=primeras*3+adicionales*2\n    if subtotal>100:\n        subtotal-=subtotal//10\n    return subtotal\n\ntotal=0\nfor _ in range(int(input())):\n    paginas,color=input().split()\n    importe=cobrar(int(paginas),color)\n    print(importe)\n    total+=importe\nprint(f'TOTAL: {total}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "12 C",
              "20 B"
            ],
            "expectedOutput": "90\n50\nTOTAL: 140"
          },
          {
            "tipo": "normal",
            "inputs": [
              "2",
              "16 C",
              "5 B"
            ],
            "expectedOutput": "99\n15\nTOTAL: 114"
          },
          {
            "tipo": "normal",
            "inputs": [
              "1",
              "50 B"
            ],
            "expectedOutput": "99\nTOTAL: 99"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0"
            ],
            "expectedOutput": "TOTAL: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "14 C"
            ],
            "expectedOutput": "100\nTOTAL: 100"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "0 B"
            ],
            "expectedOutput": "0\nTOTAL: 0"
          }
        ]
      },
      {
        "titulo": "Agenda de recursos compartidos",
        "enunciado_html_seguro": "<p>Un taller compara solicitudes contra una reserva y prepara un informe de conflictos sin alterar la agenda original.</p><h3>Contrato</h3><ol><li>Define solapamiento(inicio_a, fin_a, inicio_b, fin_b). Los intervalos tienen fin excluido y cada inicio es menor o igual al fin.</li><li>Lee la reserva como dos enteros en la primera línea, luego n y después n solicitudes (dos enteros por línea). Para cada una imprime LIBRE si la intersección tiene duración 0, o CONFLICTO y su duración de otro modo.</li><li>Al final imprime SOLAPADO y la suma de duraciones. Cuenta por solicitud, incluso si dos solicitudes se solapan entre ellas.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>9 17\n3\n8 11\n17 22\n12 16</pre><p><strong>Salida</strong></p><pre>CONFLICTO 2\nLIBRE\nCONFLICTO 4\nSOLAPADO 6</pre>",
        "entradaEjemplo": [
          "9 17",
          "3",
          "8 11",
          "17 22",
          "12 16"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "def solapamiento(inicio_a, fin_a, inicio_b, fin_b):\n    inicio=max(inicio_a,inicio_b)\n    fin=min(fin_a,fin_b)\n    return max(0,fin-inicio)\n\na,b=input().split()\ntotal=0\nfor _ in range(int(input())):\n    i,f=input().split()\n    duracion=solapamiento(int(a),int(b),int(i),int(f))\n    if duracion:\n        print('CONFLICTO',duracion)\n    else:\n        print('LIBRE')\n    total+=duracion\nprint('SOLAPADO',total)",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "9 17",
              "3",
              "8 11",
              "17 22",
              "12 16"
            ],
            "expectedOutput": "CONFLICTO 2\nLIBRE\nCONFLICTO 4\nSOLAPADO 6"
          },
          {
            "tipo": "normal",
            "inputs": [
              "10 14",
              "2",
              "11 13",
              "11 13"
            ],
            "expectedOutput": "CONFLICTO 2\nCONFLICTO 2\nSOLAPADO 4"
          },
          {
            "tipo": "normal",
            "inputs": [
              "4 8",
              "2",
              "2 5",
              "7 11"
            ],
            "expectedOutput": "CONFLICTO 1\nCONFLICTO 1\nSOLAPADO 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4 8",
              "0"
            ],
            "expectedOutput": "SOLAPADO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4 4",
              "1",
              "1 8"
            ],
            "expectedOutput": "LIBRE\nSOLAPADO 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "4 8",
              "1",
              "4 4"
            ],
            "expectedOutput": "LIBRE\nSOLAPADO 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
