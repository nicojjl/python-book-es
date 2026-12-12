export default {
  "moduleId": "mdatos",
  "titulo": "Certamen · Procesamiento de datos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Procesamiento de datos. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Cómo se calcula la mediana si hay dos valores centrales?",
          "respuesta": "Con el promedio de esos dos valores."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Por qué construir Decimal desde el texto original?",
          "respuesta": "Así se conserva el valor decimal introducido sin conversión previa a float."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Cómo se calcula la mediana si hay dos valores centrales?",
          "respuesta": "Con el promedio de esos dos valores."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: 0.10 y 0.20 se pueden sumar exactamente como objetos Decimal.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Por qué construir Decimal desde el texto original?",
          "respuesta": "Así se conserva el valor decimal introducido sin conversión previa a float."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Suma Decimal('0.05') y Decimal('0.19'), y muestra el resultado con dos decimales.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "0.24"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Mediana de aforo",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee una línea de aforos enteros separados por espacios.</li><li>Calcula la mediana con statistics.</li><li>Imprime una cifra decimal o SIN DATOS si no hay valores.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 5 9</pre><p><strong>Salida esperada</strong></p><pre>5.0</pre>",
      "entradaEjemplo": [
        "2 5 9"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nfrom statistics import median\n\nvalores = [int(x) for x in input().split()]\nprint(f'{median(valores):.1f}' if valores else 'SIN DATOS')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2 5 9"
          ],
          "expectedOutput": "5.0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "8 1 2 5"
          ],
          "expectedOutput": "3.5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 2 2"
          ],
          "expectedOutput": "2.0"
        },
        {
          "tipo": "borde",
          "inputs": [
            ""
          ],
          "expectedOutput": "SIN DATOS"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "0.0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2 3"
          ],
          "expectedOutput": "2.5"
        }
      ]
    },
    {
      "titulo": "Balance monetario por rubro",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n líneas CSV con rubro e importe decimal firmado.</li><li>Usa csv y Decimal.</li><li>Suma por rubro e imprime rubro:saldo en orden alfabético, con dos decimales.</li><li>Si el saldo es cero muestra 0.00.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\npapel,0.10\ntinta,2.32\npapel,0.20</pre><p><strong>Salida esperada</strong></p><pre>papel:0.30\ntinta:2.32</pre>",
      "entradaEjemplo": [
        "3",
        "papel,0.10",
        "tinta,2.32",
        "papel,0.20"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\nfrom decimal import Decimal\n\nlineas = [input() for _ in range(int(input()))]\nbalance = {}\nfor rubro, importe in csv.reader(lineas):\n    balance[rubro] = balance.get(rubro, Decimal(0)) + Decimal(importe)\nfor rubro in sorted(balance):\n    saldo = balance[rubro] or Decimal(0)\n    print(f'{rubro}:{saldo:.2f}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "papel,0.10",
            "tinta,2.32",
            "papel,0.20"
          ],
          "expectedOutput": "papel:0.30\ntinta:2.32"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "a,0.99",
            "a,1.01"
          ],
          "expectedOutput": "a:2.00"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "x,-4.25",
            "x,1.75"
          ],
          "expectedOutput": "x:-2.50"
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
            "a,-0.00"
          ],
          "expectedOutput": "a:0.00"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "a,1.20",
            "a,-1.20"
          ],
          "expectedOutput": "a:0.00"
        }
      ]
    }
  ]
};
