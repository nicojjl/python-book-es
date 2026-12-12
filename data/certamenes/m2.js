export default {
  "moduleId": "m2",
  "titulo": "Certamen 2 · Listas",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Repasa índices, cortes y cambios en una lista.",
      "preguntas": [
        {
          "pregunta": "¿Cuál es el primer índice válido?",
          "respuesta": "0."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice el resultado antes de comprobarlo.",
      "preguntas": [
        {
          "pregunta": "¿Qué produce ['luz', 'red', 'voz'][:2]?",
          "respuesta": "['luz', 'red']."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Recupera la diferencia entre ordenar una lista y crear otra.",
      "preguntas": [
        {
          "pregunta": "¿Qué se conserva al usar sorted(lista)?",
          "respuesta": "La lista original y su orden."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica cada respuesta.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: una lista vacía admite el índice -1.",
          "respuesta": "Falso. Carece de elementos."
        },
        {
          "pregunta": "Verdadero o falso: un corte [:4] es válido con dos elementos.",
          "respuesta": "Verdadero. Devuelve los elementos disponibles."
        },
        {
          "pregunta": "¿Qué devuelve pop(0)?",
          "respuesta": "El elemento que retira del primer lugar."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Ordena los nombres de «luz mar ana», separados por espacios, e imprime solo los dos primeros separados por un espacio.",
      "practica": {
        "codigoInicial": "# Escribe tu código.\n",
        "variables": [
          "nombres"
        ],
        "entradaEjemplo": [
          "luz mar ana"
        ],
        "salidaEjemplo": "ana luz"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Pizarras de la feria",
      "enunciado_html_seguro": "<p>Una feria recibe en <code>puestos</code> los nombres de sus puestos, en letras minúsculas separados por espacios. Puede haber nombres repetidos y la entrada puede estar vacía. <code>nuevo</code> contiene un solo nombre.</p><ol><li>Reúne los nombres de puestos en una lista y agrega el nuevo nombre al final.</li><li>Ordena una copia de la lista antes de armar la vista previa.</li><li>Imprime los tres primeros nombres de esa copia separados por un espacio, o todos si hay menos de tres. En otra línea imprime la lista en el orden de llegada, con el mismo separador.</li></ol><p><strong>Entrada</strong></p><pre>puestos = \"pan fruta libros\"\nnuevo = \"agua\"</pre><p><strong>Salida</strong></p><pre>agua fruta libros\npan fruta libros agua</pre>",
      "variables": [
        "puestos",
        "nuevo"
      ],
      "entradaEjemplo": [
        "pan fruta libros",
        "agua"
      ],
      "codigoInicial": "# Escribe tu código aquí.\n",
      "solucionReferencia": "# Conserva la lista de llegada y ordena una copia.\nlista = puestos.split()\nlista.append(nuevo)\npizarra = sorted(lista)\nprint(' '.join(pizarra[:3]))\nprint(' '.join(lista))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "pan fruta libros",
            "agua"
          ],
          "expectedOutput": "agua fruta libros\npan fruta libros agua"
        },
        {
          "tipo": "normal",
          "inputs": [
            "sur norte centro",
            "costa"
          ],
          "expectedOutput": "centro costa norte\nsur norte centro costa"
        },
        {
          "tipo": "normal",
          "inputs": [
            "tela papel hilo",
            "lana"
          ],
          "expectedOutput": "hilo lana papel\ntela papel hilo lana"
        },
        {
          "tipo": "borde",
          "inputs": [
            "",
            "agua"
          ],
          "expectedOutput": "agua\nagua"
        },
        {
          "tipo": "borde",
          "inputs": [
            "pan pan",
            "pan"
          ],
          "expectedOutput": "pan pan pan\npan pan pan"
        },
        {
          "tipo": "borde",
          "inputs": [
            "sol",
            "mar"
          ],
          "expectedOutput": "mar sol\nsol mar"
        }
      ]
    },
    {
      "titulo": "Reordenar una cola de proyección",
      "enunciado_html_seguro": "<p>Una sala recibe una cola de títulos en <code>cola</code>, separados por espacios. La cola contiene al menos un título. <code>posicion</code> es un índice válido escrito como texto y <code>estreno</code> es un título nuevo de una sola palabra.</p><ol><li>Retira el título del índice indicado y guarda el título retirado.</li><li>Inserta el estreno al inicio de la cola. A continuación, invierte solo los títulos que quedaron después del estreno.</li><li>Imprime el título retirado, luego los dos primeros títulos resultantes separados por un espacio y finalmente la cantidad de títulos restantes en la cola. Usa una línea para cada salida.</li></ol><p><strong>Entrada</strong></p><pre>cola = \"mar isla valle cerro\"\nposicion = \"1\"\nestreno = \"luna\"</pre><p><strong>Salida</strong></p><pre>isla\nluna cerro\n4</pre>",
      "variables": [
        "cola",
        "posicion",
        "estreno"
      ],
      "entradaEjemplo": [
        "mar isla valle cerro",
        "1",
        "luna"
      ],
      "codigoInicial": "# Escribe tu código aquí.\n",
      "solucionReferencia": "# pop retira por posición sin perder el título retirado.\nlista = cola.split()\nretirado = lista.pop(int(posicion))\nlista.reverse()\nlista.insert(0, estreno)\nprint(retirado)\nprint(' '.join(lista[:2]))\nprint(len(lista))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "mar isla valle cerro",
            "1",
            "luna"
          ],
          "expectedOutput": "isla\nluna cerro\n4"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a b c d e",
            "2",
            "z"
          ],
          "expectedOutput": "c\nz e\n5"
        },
        {
          "tipo": "normal",
          "inputs": [
            "uno dos tres",
            "0",
            "cero"
          ],
          "expectedOutput": "uno\ncero tres\n3"
        },
        {
          "tipo": "borde",
          "inputs": [
            "solo",
            "0",
            "otro"
          ],
          "expectedOutput": "solo\notro\n1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "uno uno",
            "1",
            "dos"
          ],
          "expectedOutput": "uno\ndos uno\n2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "a b c",
            "2",
            "a"
          ],
          "expectedOutput": "c\na b\n3"
        }
      ]
    }
  ]
};
