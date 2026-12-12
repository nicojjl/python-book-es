export default {
  "moduleId": "mportafolio",
  "titulo": "Certamen · Proyecto final",
  "duracion": 90,
  "preparacion": [
    {
      "titulo": "Repaso rápido de verificación",
      "enunciado": "Activa lo aprendido en Proyecto final. Intenta responder antes de abrir la corrección.",
      "preguntas": [
        {
          "pregunta": "¿Qué ordena sort_keys=True al convertir a JSON?",
          "respuesta": "Las claves de los objetos."
        }
      ]
    },
    {
      "titulo": "Ejercicio breve",
      "enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
      "preguntas": [
        {
          "pregunta": "¿Qué conviene devolver desde una función de procesamiento?",
          "respuesta": "Datos que el llamador pueda reutilizar o presentar."
        }
      ]
    },
    {
      "titulo": "Repaso frecuente",
      "enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
      "preguntas": [
        {
          "pregunta": "¿Qué ordena sort_keys=True al convertir a JSON?",
          "respuesta": "Las claves de los objetos."
        }
      ]
    },
    {
      "titulo": "Cuestionario de práctica",
      "enunciado": "Justifica tus respuestas antes de revisarlas.",
      "preguntas": [
        {
          "pregunta": "Verdadero o falso: separar el cálculo de la impresión facilita probarlo.",
          "respuesta": "Verdadero."
        },
        {
          "pregunta": "¿Qué conviene devolver desde una función de procesamiento?",
          "respuesta": "Datos que el llamador pueda reutilizar o presentar."
        }
      ]
    },
    {
      "titulo": "Ejercicio práctico para el certamen",
      "enunciado": "Escribe una función que cuente las apariciones de la letra 'a' en 'ala' y muestra el resultado.",
      "practica": {
        "codigoInicial": "# Escribe tu práctica aquí.\n",
        "entradaEjemplo": [],
        "salidaEjemplo": "2"
      }
    }
  ],
  "problemas": [
    {
      "titulo": "Validación de entregas",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n líneas JSON.</li><li>Cada JSON válido posee id textual y minutos entero no negativo.</li><li>Cuenta líneas con JSON inválido y agrega los minutos por id.</li><li>Imprime el conteo de inválidos en la primera línea y luego id:minutos en orden alfabético.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\n{\"id\":\"b\",\"minutos\":2}\n{\"id\":\"a\",\"minutos\":1}\nno</pre><p><strong>Salida esperada</strong></p><pre>1\na:1\nb:2</pre>",
      "entradaEjemplo": [
        "3",
        "{\"id\":\"b\",\"minutos\":2}",
        "{\"id\":\"a\",\"minutos\":1}",
        "no"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport json\n\ndef resumen(lineas):\n    errores = 0\n    minutos = {}\n    for linea in lineas:\n        try:\n            dato = json.loads(linea)\n        except json.JSONDecodeError:\n            errores += 1\n            continue\n        clave = dato['id']\n        minutos[clave] = minutos.get(clave, 0) + dato['minutos']\n    return errores, minutos\n\nerrores, minutos = resumen(input() for _ in range(int(input())))\nprint(errores)\nfor clave in sorted(minutos):\n    print(f'{clave}:{minutos[clave]}')",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "{\"id\":\"b\",\"minutos\":2}",
            "{\"id\":\"a\",\"minutos\":1}",
            "no"
          ],
          "expectedOutput": "1\na:1\nb:2"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "{\"id\":\"a\",\"minutos\":10}",
            "{\"id\":\"a\",\"minutos\":2}"
          ],
          "expectedOutput": "0\na:12"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "{\"id\":\"s\",\"minutos\":4}",
            "{\"id\":\"b\",\"minutos\":1}"
          ],
          "expectedOutput": "0\nb:1\ns:4"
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
            "1",
            "{"
          ],
          "expectedOutput": "1"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "{\"id\":\"b\",\"minutos\":0}"
          ],
          "expectedOutput": "0\nb:0"
        }
      ]
    },
    {
      "titulo": "Informe reproducible",
      "enunciado_html_seguro": "<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Lee n y n filas CSV con componente, estado (ok o fallo) y duración entera.</li><li>Refactoriza el cálculo en una función que devuelva por componente cantidad total, cantidad de fallos y duración máxima.</li><li>Escribe un informe JSON en una sola línea con sort_keys=True y separadores compactos.</li><li>Cada componente tiene un arreglo [total,fallos,máximo].</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3\na,ok,3\nb,fallo,5\na,fallo,1</pre><p><strong>Salida esperada</strong></p><pre>{\"a\":[2,1,3],\"b\":[1,1,5]}</pre>",
      "entradaEjemplo": [
        "3",
        "a,ok,3",
        "b,fallo,5",
        "a,fallo,1"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "# Resuelve el caso con los datos de entrada de esta ejecución.\nimport csv\nimport json\n\ndef informe(filas):\n    resultados = {}\n    for componente, estado, duracion in filas:\n        fila = resultados.setdefault(componente, [0, 0, 0])\n        fila[0] += 1\n        fila[1] += estado == 'fallo'\n        fila[2] = max(fila[2], int(duracion))\n    return resultados\n\nlineas = [input() for _ in range(int(input()))]\nprint(json.dumps(informe(csv.reader(lineas)), sort_keys=True, separators=(',', ':')))",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "3",
            "a,ok,3",
            "b,fallo,5",
            "a,fallo,1"
          ],
          "expectedOutput": "{\"a\":[2,1,3],\"b\":[1,1,5]}"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "x,ok,25",
            "x,ok,35"
          ],
          "expectedOutput": "{\"x\":[2,0,35]}"
        },
        {
          "tipo": "normal",
          "inputs": [
            "2",
            "y,fallo,1",
            "x,ok,2"
          ],
          "expectedOutput": "{\"x\":[1,0,2],\"y\":[1,1,1]}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0"
          ],
          "expectedOutput": "{}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "z,ok,0"
          ],
          "expectedOutput": "{\"z\":[1,0,0]}"
        },
        {
          "tipo": "borde",
          "inputs": [
            "2",
            "v,fallo,0",
            "v,fallo,0"
          ],
          "expectedOutput": "{\"v\":[2,2,0]}"
        }
      ]
    }
  ]
};
