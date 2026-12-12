export default {
  "moduleId": "m1",
  "titulo": "Certamen 1 · Variables y fundamentos",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Comprueba conversiones, operadores y el formato de salida.",
      "preguntas": [
        {
          "pregunta": "¿Qué tipo tiene el valor «24» cuando aparece entre comillas?",
          "respuesta": "Es una cadena. int() permite convertirla a un entero."
        },
        {
          "pregunta": "¿Qué devuelve 19 % 6?",
          "respuesta": "1, el resto de dividir 19 por 6."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice dos salidas antes de comprobarlas.",
      "preguntas": [
        {
          "pregunta": "¿Qué imprime print('  LIBRO '.strip().lower())?",
          "respuesta": "libro"
        },
        {
          "pregunta": "¿Qué imprime print(18 // 7, 18 % 7)?",
          "respuesta": "2 4"
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Recupera de memoria estas ideas después de una pausa.",
      "preguntas": [
        {
          "pregunta": "¿Qué diferencia hay entre = y ==?",
          "respuesta": "= asigna un valor. == comprueba si dos valores son iguales."
        },
        {
          "pregunta": "¿Por qué usar una f-string al imprimir variables?",
          "respuesta": "Evita separar o concatenar a mano las partes y permite indicar el formato."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Responde antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: strip() elimina los espacios interiores de una cadena.",
          "respuesta": "Falso. Elimina los caracteres indicados únicamente en los extremos."
        },
        {
          "pregunta": "Verdadero o falso: 4 // 7 da 0.",
          "respuesta": "Verdadero. No cabe ningún grupo completo de 7."
        },
        {
          "pregunta": "¿Qué imprime f'{9 / 4:.2f}': 2, 2.2 o 2.25?",
          "respuesta": "2.25. El formato exige dos cifras decimales."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Hay 47 afiches para distribuir en sobres de 8. Imprime la cantidad de sobres completos y los afiches sobrantes, un número por línea.",
      "practica": {
        "codigoInicial": "# Calcula ambos valores antes de imprimir.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "5\n7"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Reserva de bandejas",
      "enunciado_html_seguro": "<p>Un vivero prepara plantines para un traslado. Las variables <code>filas</code>, <code>por_fila</code> y <code>capacidad</code> llegan como cadenas de dígitos. Las dos primeras representan enteros no negativos. La capacidad es un entero positivo. El producto de las dos primeras cantidades es el total de plantines.</p><ol><li>Calcula el total de plantines.</li><li>Calcula cuántas bandejas se llenan y cuántos plantines quedan sin bandeja.</li><li>Imprime tres líneas con las etiquetas Plantines, Bandejas completas y Sobrantes, seguidas de dos puntos, espacio y el entero correspondiente.</li></ol><p><strong>Ejemplo de entrada</strong></p><pre>filas = \"7\"\npor_fila = \"13\"\ncapacidad = \"8\"</pre><p><strong>Ejemplo de salida</strong></p><pre>Plantines: 91\nBandejas completas: 11\nSobrantes: 3</pre>",
      "variables": [
        "filas",
        "por_fila",
        "capacidad"
      ],
      "entradaEjemplo": [
        "7",
        "13",
        "8"
      ],
      "codigoInicial": "# Escribe tu solución aquí\n",
      "solucionReferencia": "# Convierte los datos de entrada antes de operar.\nplantines = int(filas) * int(por_fila)\ncupo = int(capacidad)\n# El cociente cuenta bandejas completas y el resto queda suelto.\nprint(f\"Plantines: {plantines}\")\nprint(f\"Bandejas completas: {plantines // cupo}\")\nprint(f\"Sobrantes: {plantines % cupo}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "7",
            "13",
            "8"
          ],
          "expectedOutput": "Plantines: 91\nBandejas completas: 11\nSobrantes: 3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "5",
            "4"
          ],
          "expectedOutput": "Plantines: 15\nBandejas completas: 3\nSobrantes: 3"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "9",
            "5"
          ],
          "expectedOutput": "Plantines: 18\nBandejas completas: 3\nSobrantes: 3"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "9",
            "5"
          ],
          "expectedOutput": "Plantines: 0\nBandejas completas: 0\nSobrantes: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "4",
            "8"
          ],
          "expectedOutput": "Plantines: 8\nBandejas completas: 1\nSobrantes: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "2",
            "8"
          ],
          "expectedOutput": "Plantines: 2\nBandejas completas: 0\nSobrantes: 2"
        }
      ]
    },
    {
      "titulo": "Identificador de muestras",
      "enunciado_html_seguro": "<p>Un laboratorio imprime etiquetas para tubos. Las variables <code>zona</code> y <code>muestra</code> contienen nombres en letras ASCII con al menos una letra y posibles espacios en los extremos. <code>serie</code> contiene cuatro cifras, incluidos posibles ceros iniciales.</p><ol><li>Quita los espacios de los extremos de los nombres y pásalos a mayúsculas.</li><li>Construye un identificador con hasta las tres primeras letras de cada nombre y las dos últimas cifras de la serie. Separa las tres partes con guiones. Si un nombre es más corto, úsalo completo.</li><li>Imprime el identificador, la zona normalizada y la muestra normalizada en tres líneas, con las etiquetas del ejemplo.</li></ol><p><strong>Ejemplo de entrada</strong></p><pre>zona = \"  norte  \"\nmuestra = \" suelo \"\nserie = \"0047\"</pre><p><strong>Ejemplo de salida</strong></p><pre>NOR-SUE-47\nZona: NORTE\nMuestra: SUELO</pre>",
      "variables": [
        "zona",
        "muestra",
        "serie"
      ],
      "entradaEjemplo": [
        "  norte  ",
        " suelo ",
        "0047"
      ],
      "codigoInicial": "# Escribe tu solución aquí\n",
      "solucionReferencia": "# Normaliza los nombres una sola vez.\nzona_limpia = zona.strip().upper()\nmuestra_limpia = muestra.strip().upper()\n# Conserva el formato de la serie mediante un recorte de texto.\nprint(f\"{zona_limpia[:3]}-{muestra_limpia[:3]}-{serie[-2:]}\")\nprint(f\"Zona: {zona_limpia}\")\nprint(f\"Muestra: {muestra_limpia}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "  norte  ",
            " suelo ",
            "0047"
          ],
          "expectedOutput": "NOR-SUE-47\nZona: NORTE\nMuestra: SUELO"
        },
        {
          "tipo": "normal",
          "inputs": [
            "este",
            " AGUa",
            "1234"
          ],
          "expectedOutput": "EST-AGU-34\nZona: ESTE\nMuestra: AGUA"
        },
        {
          "tipo": "normal",
          "inputs": [
            "costa ",
            "  arena",
            "7091"
          ],
          "expectedOutput": "COS-ARE-91\nZona: COSTA\nMuestra: ARENA"
        },
        {
          "tipo": "borde",
          "inputs": [
            " a ",
            " b ",
            "0000"
          ],
          "expectedOutput": "A-B-00\nZona: A\nMuestra: B"
        },
        {
          "tipo": "borde",
          "inputs": [
            " sur ",
            "x",
            "2010"
          ],
          "expectedOutput": "SUR-X-10\nZona: SUR\nMuestra: X"
        },
        {
          "tipo": "borde",
          "inputs": [
            " O ",
            " cal ",
            "1007"
          ],
          "expectedOutput": "O-CAL-07\nZona: O\nMuestra: CAL"
        }
      ]
    }
  ]
};
