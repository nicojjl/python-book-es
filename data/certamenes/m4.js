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
  ]
};
