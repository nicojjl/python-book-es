export default {
  "moduleId": "m18",
  "titulo": "Certamen 18 · Concurrencia y rendimiento",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Concurrencia y rendimiento. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué orden conserva gather en sus resultados?",
          "respuesta": "El orden de los argumentos, con independencia del orden de término."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué protege Lock?",
          "respuesta": "Una sección que solo puede ejecutar una tarea a la vez."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué orden conserva gather en sus resultados?",
          "respuesta": "El orden de los argumentos, con independencia del orden de término."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: await puede ceder el control a otra tarea.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué protege Lock?",
          "respuesta": "Una sección que solo puede ejecutar una tarea a la vez."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Aplica lru_cache a una función que duplique un número. Llámala dos veces con el 3 y muestra el número de aciertos en la caché.",
      "practica": {
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "1"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Planificador de turnos",
      "enunciado_html_seguro": "<p>Una simulación tiene una tarea por cada entero positivo de duración recibido en una línea. Sus IDs empiezan en uno y siguen el orden de llegada.</p><ol><li>Mete las tareas en una cola. En cada turno, retira la primera y descuenta una unidad de duración.</li><li>Si la tarea aún tiene trabajo, envíala al final de la cola. Si termina, registra su ID.</li><li>Imprime los IDs en orden de término separados por espacios. Con entrada vacía, deja la salida vacía.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3 1 2</pre><p><strong>Salida esperada</strong></p><pre>2 3 1</pre>",
      "entradaEjemplo": [
        "3 1 2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from collections import deque\n\n# Modela turnos cooperativos sin depender del reloj.\ncola = deque((i, int(dato)) for i, dato in enumerate(input().split(), 1))\nterminadas = []\nwhile cola:\n    tarea, turnos = cola.popleft()\n    if turnos == 1:\n        terminadas.append(tarea)\n    else:\n        cola.append((tarea, turnos - 1))\nprint(*terminadas)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3 1 2"
          ],
          "expectedOutput": "2 3 1"
        },
        {
          "tipo": "normal",
          "inputs": [
            "1 4 2 1"
          ],
          "expectedOutput": "1 4 3 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2 2 2"
          ],
          "expectedOutput": "1 2 3"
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
            "9"
          ],
          "expectedOutput": "1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1 1"
          ],
          "expectedOutput": "1 2"
        }
      ]
    },
    {
      "titulo": "Caché acotada de mediciones",
      "enunciado_html_seguro": "<p>Un informe transforma lecturas repetidas con la fórmula n al cuadrado más uno. Mantener resultados evita repetir cálculos, pero solo caben dos.</p><ol><li>Define una función que calcule la fórmula y aplica lru_cache con capacidad dos.</li><li>Lee enteros separados por espacios y llama a la función en el mismo orden.</li><li>Imprime una línea con los resultados separados por espacios. Luego imprime aciertos y fallos de la caché separados por un espacio. Si no hay lecturas, la primera línea queda vacía.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 2 3 2</pre><p><strong>Salida esperada</strong></p><pre>5 5 10 5\n2 2</pre>",
      "entradaEjemplo": [
        "2 2 3 2"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "from functools import lru_cache\n\n# Limitamos el almacenamiento a las dos lecturas más recientes.\n@lru_cache(maxsize=2)\ndef calcular(valor):\n    return valor ** 2 + 1\n\nprint(*(calcular(int(dato)) for dato in input().split()))\nresumen = calcular.cache_info()\nprint(resumen.hits, resumen.misses)",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "2 2 3 2"
          ],
          "expectedOutput": "5 5 10 5\n2 2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "4 5 6 4"
          ],
          "expectedOutput": "17 26 37 17\n0 4"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2 3 2 4 3"
          ],
          "expectedOutput": "5 10 5 17 10\n1 4"
        },
        {
          "tipo": "borde",
          "inputs": [
            ""
          ],
          "expectedOutput": "\n0 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "1\n0 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "-1 -1 1 -1"
          ],
          "expectedOutput": "2 2 2 2\n2 2"
        }
      ]
    }
  ]
};
