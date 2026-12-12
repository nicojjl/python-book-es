export default {
  "moduleId": "m5",
  "titulo": "Certamen 5 · Diccionarios y anidamiento",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Diccionarios y anidamiento. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué entrega get(clave, 0) para una clave nueva?",
          "respuesta": "Entrega 0 y no agrega la clave."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Cómo accedes a una clave dentro de otro diccionario?",
          "respuesta": "Encadenando dos accesos por clave."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué entrega get(clave, 0) para una clave nueva?",
          "respuesta": "Entrega 0 y no agrega la clave."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: una misma clave puede ocupar dos entradas de un diccionario.",
          "respuesta": "Falso. La segunda asignación cambia el valor de la primera."
        },
        {
          "pregunta": "¿Cómo accedes a una clave dentro de otro diccionario?",
          "respuesta": "Encadenando dos accesos por clave."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Cuenta las letras de la lista ['x', 'y', 'x'] con un diccionario. Imprime el conteo de x.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "2"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Inventario por estación",
      "enunciado_html_seguro": "<p>Una red de estaciones debe distinguir materiales declarados de materiales efectivamente registrados.</p><h3>Contrato</h3><ol><li>catalogo contiene códigos únicos separados por espacios. registros contiene pares código,cantidad separados por espacios, con cantidades enteras firmadas.</li><li>Acumula cantidades solo para códigos del catálogo. Cuenta cuántos registros, no cuántas unidades, correspondieron a códigos desconocidos.</li><li>Imprime todos los códigos declarados ordenados, incluidos los que terminaron en cero. Al final imprime AJENOS y el conteo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>catalogo = \"b a c\"\nregistros = \"a,2 x,7 a,-4 b,6\"</pre><p><strong>Salida</strong></p><pre>a: -2\nb: 6\nc: 0\nAJENOS: 1</pre>",
      "variables": [
        "catalogo",
        "registros"
      ],
      "entradaEjemplo": [
        "b a c",
        "a,2 x,7 a,-4 b,6"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "totales={}\nfor codigo in catalogo.split():\n    totales[codigo]=0\najenos=0\nfor registro in registros.split():\n    codigo,unidades=registro.split(',')\n    if codigo in totales:\n        totales[codigo]+=int(unidades)\n    else:\n        ajenos+=1\nfor codigo in sorted(totales):\n    print(f'{codigo}: {totales[codigo]}')\nprint(f'AJENOS: {ajenos}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "b a c",
            "a,2 x,7 a,-4 b,6"
          ],
          "expectedOutput": "a: -2\nb: 6\nc: 0\nAJENOS: 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "x q",
            "x,8 q,-2 x,-5"
          ],
          "expectedOutput": "q: -2\nx: 3\nAJENOS: 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "s",
            "s,2 a,2 a,1"
          ],
          "expectedOutput": "s: 2\nAJENOS: 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "a,1"
          ],
          "expectedOutput": "AJENOS: 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "z",
            ""
          ],
          "expectedOutput": "z: 0\nAJENOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "z",
            "z,3 z,-3"
          ],
          "expectedOutput": "z: 0\nAJENOS: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "b c a",
            "z,0 z,-5 b,7 b,-7 c,-1"
          ],
          "expectedOutput": "a: 0\nb: 0\nc: -1\nAJENOS: 2"
        }
      ]
    },
    {
      "titulo": "Conciliación entre depósitos",
      "enunciado_html_seguro": "<p>Una red de bodegas importa un catálogo y un libro cronológico de transferencias. El equipo necesita conciliar lo que pasó y detectar solicitudes inviables.</p><h3>Contrato</h3><ol><li>apertura contiene registros depósito,material,cantidad inicial separados por espacios. Cada par es único y el saldo no es negativo. Esos pares definen qué materiales acepta cada depósito.</li><li>transferencias contiene origen,destino,material,cantidad. La cantidad es positiva. Si falta el par en alguno de los depósitos, si origen y destino coinciden o si el origen no tiene saldo suficiente, rechaza la transferencia entera.</li><li>Procesa en el orden de llegada. Resta del origen y suma al destino solo si se acepta. Imprime todos los saldos, ordenados por depósito y material, incluso si valen cero. Termina con RECHAZOS.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>apertura = \"b,papel,3 a,papel,2 a,vidrio,4\"\ntransferencias = \"a,b,papel,2 b,a,papel,4 a,b,vidrio,1\"</pre><p><strong>Salida</strong></p><pre>a/papel: 4\na/vidrio: 4\nb/papel: 1\nRECHAZOS: 1</pre>",
      "variables": [
        "apertura",
        "transferencias"
      ],
      "entradaEjemplo": [
        "b,papel,3 a,papel,2 a,vidrio,4",
        "a,b,papel,2 b,a,papel,4 a,b,vidrio,1"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "saldos={}\nfor dato in apertura.split():\n    deposito,material,cantidad=dato.split(',')\n    saldos.setdefault(deposito,{})[material]=int(cantidad)\nrechazos=0\nfor dato in transferencias.split():\n    a,b,material,cantidad=dato.split(',')\n    n=int(cantidad)\n    if a==b or material not in saldos.get(a,{}) or material not in saldos.get(b,{}) or saldos[a][material]<n:\n        rechazos+=1\n    else:\n        saldos[a][material]-=n\n        saldos[b][material]+=n\nfor deposito in sorted(saldos):\n    for material in sorted(saldos[deposito]):\n        print(f'{deposito}/{material}: {saldos[deposito][material]}')\nprint(f'RECHAZOS: {rechazos}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "b,papel,3 a,papel,2 a,vidrio,4",
            "a,b,papel,2 b,a,papel,4 a,b,vidrio,1"
          ],
          "expectedOutput": "a/papel: 4\na/vidrio: 4\nb/papel: 1\nRECHAZOS: 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a,x,5 b,x,0",
            "a,b,x,3 b,a,x,1"
          ],
          "expectedOutput": "a/x: 3\nb/x: 2\nRECHAZOS: 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a,m,2 b,m,1",
            "a,b,m,3 b,a,m,1 a,b,m,3"
          ],
          "expectedOutput": "a/m: 0\nb/m: 3\nRECHAZOS: 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "a,b,g,2"
          ],
          "expectedOutput": "RECHAZOS: 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "a,x,1",
            "a,a,x,1"
          ],
          "expectedOutput": "a/x: 1\nRECHAZOS: 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "a,x,1 b,x,0",
            "a,b,x,1"
          ],
          "expectedOutput": "a/x: 0\nb/x: 1\nRECHAZOS: 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
      {
        "titulo": "Registro de piezas",
        "enunciado_html_seguro": "<p>La variable <code>codigos</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>El registro contiene códigos separados por espacios.</li><li>Emplea un diccionario para contar sus apariciones.</li><li>Imprime una línea por código, en orden alfabético y con el formato código:total.</li><li>La entrada vacía no produce salida.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>codigos = \"c b c a\"</pre><p><strong>Salida esperada</strong></p><pre>a:1\nb:1\nc:2</pre>",
        "variables": [
          "codigos"
        ],
        "entradaEjemplo": [
          "c b c a"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nconteo = {}\nfor codigo in codigos.split():\n    conteo[codigo] = conteo.get(codigo, 0) + 1\nfor codigo in sorted(conteo):\n    print(f'{codigo}:{conteo[codigo]}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "c b c a"
            ],
            "expectedOutput": "a:1\nb:1\nc:2"
          },
          {
            "tipo": "normal",
            "inputs": [
              "z x x y"
            ],
            "expectedOutput": "x:2\ny:1\nz:1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a a a"
            ],
            "expectedOutput": "a:3"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "p"
            ],
            "expectedOutput": "p:1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "b a b"
            ],
            "expectedOutput": "a:1\nb:2"
          }
        ]
      },
      {
        "titulo": "Saldo por depósito",
        "enunciado_html_seguro": "<p>La variable <code>movimientos</code> está disponible como texto. Usa su valor para resolver el problema.</p><ol><li>Cada movimiento sin espacios internos tiene el formato depósito,material,unidades, con unidades enteras firmadas.</li><li>Agrupa por depósito y material con diccionarios anidados y suma los movimientos.</li><li>Imprime incluso saldos en cero, por depósito y material en orden alfabético: depósito/material=saldo.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>movimientos = \"b,vidrio,2 a,papel,4 b,vidrio,3\"</pre><p><strong>Salida esperada</strong></p><pre>a/papel=4\nb/vidrio=5</pre>",
        "variables": [
          "movimientos"
        ],
        "entradaEjemplo": [
          "b,vidrio,2 a,papel,4 b,vidrio,3"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nsaldos = {}\nfor item in movimientos.split():\n    deposito, material, unidades = item.split(',')\n    grupo = saldos.setdefault(deposito, {})\n    grupo[material] = grupo.get(material, 0) + int(unidades)\nfor deposito in sorted(saldos):\n    for material in sorted(saldos[deposito]):\n        print(f'{deposito}/{material}={saldos[deposito][material]}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "b,vidrio,2 a,papel,4 b,vidrio,3"
            ],
            "expectedOutput": "a/papel=4\nb/vidrio=5"
          },
          {
            "tipo": "normal",
            "inputs": [
              "s,lata,5 s,vidrio,1"
            ],
            "expectedOutput": "s/lata=5\ns/vidrio=1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "x,a,-3 y,a,2 x,a,1"
            ],
            "expectedOutput": "x/a=-2\ny/a=2"
          },
          {
            "tipo": "borde",
            "inputs": [
              ""
            ],
            "expectedOutput": ""
          },
          {
            "tipo": "borde",
            "inputs": [
              "a,b,5 a,b,-5"
            ],
            "expectedOutput": "a/b=0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "b,v,0"
            ],
            "expectedOutput": "b/v=0"
          }
        ]
      }
    ],
    "2": [
      {
        "titulo": "Inventario por estación",
        "enunciado_html_seguro": "<p>Una red de estaciones debe distinguir materiales declarados de materiales efectivamente registrados.</p><h3>Contrato</h3><ol><li>catalogo contiene códigos únicos separados por espacios. registros contiene pares código,cantidad separados por espacios, con cantidades enteras firmadas.</li><li>Acumula cantidades solo para códigos del catálogo. Cuenta cuántos registros, no cuántas unidades, correspondieron a códigos desconocidos.</li><li>Imprime todos los códigos declarados ordenados, incluidos los que terminaron en cero. Al final imprime AJENOS y el conteo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>catalogo = \"b a c\"\nregistros = \"a,2 x,7 a,-4 b,6\"</pre><p><strong>Salida</strong></p><pre>a: -2\nb: 6\nc: 0\nAJENOS: 1</pre>",
        "variables": [
          "catalogo",
          "registros"
        ],
        "entradaEjemplo": [
          "b a c",
          "a,2 x,7 a,-4 b,6"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "totales={}\nfor codigo in catalogo.split():\n    totales[codigo]=0\najenos=0\nfor registro in registros.split():\n    codigo,unidades=registro.split(',')\n    if codigo in totales:\n        totales[codigo]+=int(unidades)\n    else:\n        ajenos+=1\nfor codigo in sorted(totales):\n    print(f'{codigo}: {totales[codigo]}')\nprint(f'AJENOS: {ajenos}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "b a c",
              "a,2 x,7 a,-4 b,6"
            ],
            "expectedOutput": "a: -2\nb: 6\nc: 0\nAJENOS: 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "x q",
              "x,8 q,-2 x,-5"
            ],
            "expectedOutput": "q: -2\nx: 3\nAJENOS: 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "s",
              "s,2 a,2 a,1"
            ],
            "expectedOutput": "s: 2\nAJENOS: 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "a,1"
            ],
            "expectedOutput": "AJENOS: 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "z",
              ""
            ],
            "expectedOutput": "z: 0\nAJENOS: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "z",
              "z,3 z,-3"
            ],
            "expectedOutput": "z: 0\nAJENOS: 0"
          }
        ]
      },
      {
        "titulo": "Conciliación entre depósitos",
        "enunciado_html_seguro": "<p>Una red de bodegas importa un catálogo y un libro cronológico de transferencias. El equipo necesita conciliar lo que pasó y detectar solicitudes inviables.</p><h3>Contrato</h3><ol><li>apertura contiene registros depósito,material,cantidad inicial separados por espacios. Cada par es único y el saldo no es negativo. Esos pares definen qué materiales acepta cada depósito.</li><li>transferencias contiene origen,destino,material,cantidad. La cantidad es positiva. Si falta el par en alguno de los depósitos, si origen y destino coinciden o si el origen no tiene saldo suficiente, rechaza la transferencia entera.</li><li>Procesa en el orden de llegada. Resta del origen y suma al destino solo si se acepta. Imprime todos los saldos, ordenados por depósito y material, incluso si valen cero. Termina con RECHAZOS.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>apertura = \"b,papel,3 a,papel,2 a,vidrio,4\"\ntransferencias = \"a,b,papel,2 b,a,papel,4 a,b,vidrio,1\"</pre><p><strong>Salida</strong></p><pre>a/papel: 4\na/vidrio: 4\nb/papel: 1\nRECHAZOS: 1</pre>",
        "variables": [
          "apertura",
          "transferencias"
        ],
        "entradaEjemplo": [
          "b,papel,3 a,papel,2 a,vidrio,4",
          "a,b,papel,2 b,a,papel,4 a,b,vidrio,1"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "saldos={}\nfor dato in apertura.split():\n    deposito,material,cantidad=dato.split(',')\n    saldos.setdefault(deposito,{})[material]=int(cantidad)\nrechazos=0\nfor dato in transferencias.split():\n    a,b,material,cantidad=dato.split(',')\n    n=int(cantidad)\n    if a==b or material not in saldos.get(a,{}) or material not in saldos.get(b,{}) or saldos[a][material]<n:\n        rechazos+=1\n    else:\n        saldos[a][material]-=n\n        saldos[b][material]+=n\nfor deposito in sorted(saldos):\n    for material in sorted(saldos[deposito]):\n        print(f'{deposito}/{material}: {saldos[deposito][material]}')\nprint(f'RECHAZOS: {rechazos}')",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "b,papel,3 a,papel,2 a,vidrio,4",
              "a,b,papel,2 b,a,papel,4 a,b,vidrio,1"
            ],
            "expectedOutput": "a/papel: 4\na/vidrio: 4\nb/papel: 1\nRECHAZOS: 1"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a,x,5 b,x,0",
              "a,b,x,3 b,a,x,1"
            ],
            "expectedOutput": "a/x: 3\nb/x: 2\nRECHAZOS: 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a,m,2 b,m,1",
              "a,b,m,3 b,a,m,1 a,b,m,3"
            ],
            "expectedOutput": "a/m: 0\nb/m: 3\nRECHAZOS: 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "",
              "a,b,g,2"
            ],
            "expectedOutput": "RECHAZOS: 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "a,x,1",
              "a,a,x,1"
            ],
            "expectedOutput": "a/x: 1\nRECHAZOS: 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              "a,x,1 b,x,0",
              "a,b,x,1"
            ],
            "expectedOutput": "a/x: 0\nb/x: 1\nRECHAZOS: 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
