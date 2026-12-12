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
  ]
};
