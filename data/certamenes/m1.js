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
      "titulo": "Empaque para dos destinos",
      "enunciado_html_seguro": "<p>Una cooperativa prepara un despacho con dos destinos. Antes de cerrar el manifiesto debe repartir unidades, calcular embalajes completos y dejar identificados los excedentes de cada destino.</p><h3>Contrato</h3><ol><li>total y tam representan enteros: total puede ser cero y tam es positivo. Las cuotas son enteros positivos que forman una proporción cuota_a:cuota_b. Por redondeo, asigna a A la parte entera de total × cuota_a dividida por la suma de las cuotas. B recibe todas las unidades restantes.</li><li>Calcula cajas completas y unidades sueltas por destino sin mezclar los destinos. No cuentes una caja adicional para los sobrantes.</li><li>El costo del despacho es base más tarifa por cada caja completa, contando ambos destinos. Ambas tarifas son montos enteros en pesos.</li><li>Imprime tres líneas exactamente como el ejemplo. Conserva la igualdad A + B = total incluso cuando la división no es exacta.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>total = \"27\"\ncuota_a = \"2\"\ncuota_b = \"3\"\ntam = \"4\"\ntarifa = \"150\"\nbase = \"500\"</pre><p><strong>Salida</strong></p><pre>A: 10 | cajas=2 | sueltas=2\nB: 17 | cajas=4 | sueltas=1\nCOSTO: 1400</pre>",
      "variables": [
        "total",
        "cuota_a",
        "cuota_b",
        "tam",
        "tarifa",
        "base"
      ],
      "entradaEjemplo": [
        "27",
        "2",
        "3",
        "4",
        "150",
        "500"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "n = int(total)\nq_a, q_b = int(cuota_a), int(cuota_b)\ncupo = int(tam)\n# B recibe lo que queda, incluida la fracción que no puede asignarse a A.\na = n * q_a // (q_a + q_b)\nb = n - a\ncajas_a, cajas_b = a // cupo, b // cupo\ncosto = int(base) + int(tarifa) * (cajas_a + cajas_b)\nprint(f\"A: {a} | cajas={cajas_a} | sueltas={a % cupo}\")\nprint(f\"B: {b} | cajas={cajas_b} | sueltas={b % cupo}\")\nprint(f\"COSTO: {costo}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "27",
            "2",
            "3",
            "4",
            "150",
            "500"
          ],
          "expectedOutput": "A: 10 | cajas=2 | sueltas=2\nB: 17 | cajas=4 | sueltas=1\nCOSTO: 1400"
        },
        {
          "tipo": "normal",
          "inputs": [
            "38",
            "3",
            "1",
            "6",
            "25",
            "40"
          ],
          "expectedOutput": "A: 28 | cajas=4 | sueltas=4\nB: 10 | cajas=1 | sueltas=4\nCOSTO: 165"
        },
        {
          "tipo": "normal",
          "inputs": [
            "21",
            "1",
            "2",
            "3",
            "0",
            "75"
          ],
          "expectedOutput": "A: 7 | cajas=2 | sueltas=1\nB: 14 | cajas=4 | sueltas=2\nCOSTO: 75"
        },
        {
          "tipo": "borde",
          "inputs": [
            "0",
            "9",
            "2",
            "5",
            "17",
            "8"
          ],
          "expectedOutput": "A: 0 | cajas=0 | sueltas=0\nB: 0 | cajas=0 | sueltas=0\nCOSTO: 8"
        },
        {
          "tipo": "borde",
          "inputs": [
            "1",
            "1",
            "9",
            "1",
            "7",
            "0"
          ],
          "expectedOutput": "A: 0 | cajas=0 | sueltas=0\nB: 1 | cajas=1 | sueltas=0\nCOSTO: 7"
        },
        {
          "tipo": "borde",
          "inputs": [
            "12",
            "1",
            "1",
            "6",
            "5",
            "100"
          ],
          "expectedOutput": "A: 6 | cajas=1 | sueltas=0\nB: 6 | cajas=1 | sueltas=0\nCOSTO: 110"
        },
        {
          "tipo": "borde",
          "inputs": [
            "49",
            "1",
            "48",
            "5",
            "100",
            "10"
          ],
          "expectedOutput": "A: 1 | cajas=0 | sueltas=1\nB: 48 | cajas=9 | sueltas=3\nCOSTO: 910"
        }
      ]
    },
    {
      "titulo": "Registro de muestras y código de comprobación",
      "enunciado_html_seguro": "<p>Un laboratorio importa registros antiguos. La etiqueta impresa debe combinar texto normalizado y cantidades, conservando los ceros iniciales que identifican a la muestra.</p><h3>Contrato</h3><ol><li>sede y sector son nombres de al menos una letra ASCII; pueden incluir guiones y espacios al inicio y al final. Quita los espacios externos y pasa ambos nombres a mayúsculas. Sus guiones internos deben conservarse en las dos líneas descriptivas.</li><li>Construye el ID con las primeras tres letras de sede y las últimas dos de sector, después de quitar los guiones al construir el ID. Si quedan menos letras, úsalas todas. Agrega los últimos cuatro caracteres del folio, un texto de al menos cuatro dígitos. Separa las tres partes por guiones.</li><li>gramos es la masa entera total, cero o positiva. cajas es un entero positivo. Muestra cuántos gramos puede recibir cada caja si todas se llenan por igual y cuántos quedan sin repartir.</li><li>El dígito de comprobación es el último dígito de la suma de gramos, cajas y cada una de las dos últimas cifras del folio, interpretadas como dígitos separados. Añade el dígito separado por un guion al ID. Imprime las cuatro líneas como en el ejemplo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>sede = \"  sur-este  \"\nsector = \" a-bc \"\nfolio = \"820047\"\ngramos = \"103\"\ncajas = \"8\"</pre><p><strong>Salida</strong></p><pre>ID: SUR-BC-0047-2\nSEDE: SUR-ESTE\nSECTOR: A-BC\nGRAMOS: 12 | RESTO: 7</pre>",
      "variables": [
        "sede",
        "sector",
        "folio",
        "gramos",
        "cajas"
      ],
      "entradaEjemplo": [
        "  sur-este  ",
        " a-bc ",
        "820047",
        "103",
        "8"
      ],
      "codigoInicial": "# Escribe tu solución aquí.\n",
      "solucionReferencia": "sede_limpia = sede.strip().upper()\nsector_limpio = sector.strip().upper()\nprefijo = sede_limpia.replace(\"-\", \"\")[:3]\nsufijo = sector_limpio.replace(\"-\", \"\")[-2:]\nmasa, unidades = int(gramos), int(cajas)\ncontrol = (masa + unidades + int(folio[-2]) + int(folio[-1])) % 10\n# El folio se corta como texto para conservar ceros iniciales.\nprint(f\"ID: {prefijo}-{sufijo}-{folio[-4:]}-{control}\")\nprint(f\"SEDE: {sede_limpia}\")\nprint(f\"SECTOR: {sector_limpio}\")\nprint(f\"GRAMOS: {masa // unidades} | RESTO: {masa % unidades}\")",
      "testsOcultos": [
        {
          "tipo": "normal",
          "inputs": [
            "  sur-este  ",
            " a-bc ",
            "820047",
            "103",
            "8"
          ],
          "expectedOutput": "ID: SUR-BC-0047-2\nSEDE: SUR-ESTE\nSECTOR: A-BC\nGRAMOS: 12 | RESTO: 7"
        },
        {
          "tipo": "normal",
          "inputs": [
            " isla ",
            " norte ",
            "126789",
            "90",
            "6"
          ],
          "expectedOutput": "ID: ISL-TE-6789-3\nSEDE: ISLA\nSECTOR: NORTE\nGRAMOS: 15 | RESTO: 0"
        },
        {
          "tipo": "normal",
          "inputs": [
            "a-b-c",
            "x-y-z",
            "123456",
            "26",
            "5"
          ],
          "expectedOutput": "ID: ABC-YZ-3456-2\nSEDE: A-B-C\nSECTOR: X-Y-Z\nGRAMOS: 5 | RESTO: 1"
        },
        {
          "tipo": "borde",
          "inputs": [
            " a ",
            " z ",
            "0000",
            "0",
            "1"
          ],
          "expectedOutput": "ID: A-Z-0000-1\nSEDE: A\nSECTOR: Z\nGRAMOS: 0 | RESTO: 0"
        },
        {
          "tipo": "borde",
          "inputs": [
            "e-o",
            "q",
            "1001",
            "2",
            "7"
          ],
          "expectedOutput": "ID: EO-Q-1001-0\nSEDE: E-O\nSECTOR: Q\nGRAMOS: 0 | RESTO: 2"
        },
        {
          "tipo": "borde",
          "inputs": [
            "norte",
            "rr",
            "0011",
            "1",
            "1"
          ],
          "expectedOutput": "ID: NOR-RR-0011-4\nSEDE: NORTE\nSECTOR: RR\nGRAMOS: 1 | RESTO: 0"
        }
      ]
    }
  ],
  "revisiones": {
    "1": [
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
    ],
    "2": [
      {
        "titulo": "Empaque para dos destinos",
        "enunciado_html_seguro": "<p>Una cooperativa prepara un despacho con dos destinos. Antes de cerrar el manifiesto debe repartir unidades, calcular embalajes completos y dejar identificados los excedentes de cada destino.</p><h3>Contrato</h3><ol><li>total y tam representan enteros: total puede ser cero y tam es positivo. Las cuotas son enteros positivos que forman una proporción cuota_a:cuota_b. Por redondeo, asigna a A la parte entera de total × cuota_a dividida por la suma de las cuotas. B recibe todas las unidades restantes.</li><li>Calcula cajas completas y unidades sueltas por destino sin mezclar los destinos. No cuentes una caja adicional para los sobrantes.</li><li>El costo del despacho es base más tarifa por cada caja completa, contando ambos destinos. Ambas tarifas son montos enteros en pesos.</li><li>Imprime tres líneas exactamente como el ejemplo. Conserva la igualdad A + B = total incluso cuando la división no es exacta.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>total = \"27\"\ncuota_a = \"2\"\ncuota_b = \"3\"\ntam = \"4\"\ntarifa = \"150\"\nbase = \"500\"</pre><p><strong>Salida</strong></p><pre>A: 10 | cajas=2 | sueltas=2\nB: 17 | cajas=4 | sueltas=1\nCOSTO: 1400</pre>",
        "variables": [
          "total",
          "cuota_a",
          "cuota_b",
          "tam",
          "tarifa",
          "base"
        ],
        "entradaEjemplo": [
          "27",
          "2",
          "3",
          "4",
          "150",
          "500"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "n = int(total)\nq_a, q_b = int(cuota_a), int(cuota_b)\ncupo = int(tam)\n# B recibe lo que queda, incluida la fracción que no puede asignarse a A.\na = n * q_a // (q_a + q_b)\nb = n - a\ncajas_a, cajas_b = a // cupo, b // cupo\ncosto = int(base) + int(tarifa) * (cajas_a + cajas_b)\nprint(f\"A: {a} | cajas={cajas_a} | sueltas={a % cupo}\")\nprint(f\"B: {b} | cajas={cajas_b} | sueltas={b % cupo}\")\nprint(f\"COSTO: {costo}\")",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "27",
              "2",
              "3",
              "4",
              "150",
              "500"
            ],
            "expectedOutput": "A: 10 | cajas=2 | sueltas=2\nB: 17 | cajas=4 | sueltas=1\nCOSTO: 1400"
          },
          {
            "tipo": "normal",
            "inputs": [
              "38",
              "3",
              "1",
              "6",
              "25",
              "40"
            ],
            "expectedOutput": "A: 28 | cajas=4 | sueltas=4\nB: 10 | cajas=1 | sueltas=4\nCOSTO: 165"
          },
          {
            "tipo": "normal",
            "inputs": [
              "21",
              "1",
              "2",
              "3",
              "0",
              "75"
            ],
            "expectedOutput": "A: 7 | cajas=2 | sueltas=1\nB: 14 | cajas=4 | sueltas=2\nCOSTO: 75"
          },
          {
            "tipo": "borde",
            "inputs": [
              "0",
              "9",
              "2",
              "5",
              "17",
              "8"
            ],
            "expectedOutput": "A: 0 | cajas=0 | sueltas=0\nB: 0 | cajas=0 | sueltas=0\nCOSTO: 8"
          },
          {
            "tipo": "borde",
            "inputs": [
              "1",
              "1",
              "9",
              "1",
              "7",
              "0"
            ],
            "expectedOutput": "A: 0 | cajas=0 | sueltas=0\nB: 1 | cajas=1 | sueltas=0\nCOSTO: 7"
          },
          {
            "tipo": "borde",
            "inputs": [
              "12",
              "1",
              "1",
              "6",
              "5",
              "100"
            ],
            "expectedOutput": "A: 6 | cajas=1 | sueltas=0\nB: 6 | cajas=1 | sueltas=0\nCOSTO: 110"
          }
        ]
      },
      {
        "titulo": "Registro de muestras y código de comprobación",
        "enunciado_html_seguro": "<p>Un laboratorio importa registros antiguos. La etiqueta impresa debe combinar texto normalizado y cantidades, conservando los ceros iniciales que identifican a la muestra.</p><h3>Contrato</h3><ol><li>sede y sector son nombres de al menos una letra ASCII; pueden incluir guiones y espacios al inicio y al final. Quita los espacios externos y pasa ambos nombres a mayúsculas. Sus guiones internos deben conservarse en las dos líneas descriptivas.</li><li>Construye el ID con las primeras tres letras de sede y las últimas dos de sector, después de quitar los guiones al construir el ID. Si quedan menos letras, úsalas todas. Agrega los últimos cuatro caracteres del folio, un texto de al menos cuatro dígitos. Separa las tres partes por guiones.</li><li>gramos es la masa entera total, cero o positiva. cajas es un entero positivo. Muestra cuántos gramos puede recibir cada caja si todas se llenan por igual y cuántos quedan sin repartir.</li><li>El dígito de comprobación es el último dígito de la suma de gramos, cajas y el valor entero de las últimas dos cifras del folio. Añade el dígito separado por un guion al ID. Imprime las cuatro líneas como en el ejemplo.</li></ol><p>Las variables de prueba se entregan como texto. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>sede = \"  sur-este  \"\nsector = \" a-bc \"\nfolio = \"820047\"\ngramos = \"103\"\ncajas = \"8\"</pre><p><strong>Salida</strong></p><pre>ID: SUR-BC-0047-8\nSEDE: SUR-ESTE\nSECTOR: A-BC\nGRAMOS: 12 | RESTO: 7</pre>",
        "variables": [
          "sede",
          "sector",
          "folio",
          "gramos",
          "cajas"
        ],
        "entradaEjemplo": [
          "  sur-este  ",
          " a-bc ",
          "820047",
          "103",
          "8"
        ],
        "codigoInicial": "# Escribe tu solución aquí.\n",
        "solucionReferencia": "sede_limpia = sede.strip().upper()\nsector_limpio = sector.strip().upper()\nprefijo = sede_limpia.replace(\"-\", \"\")[:3]\nsufijo = sector_limpio.replace(\"-\", \"\")[-2:]\nmasa, unidades = int(gramos), int(cajas)\ncontrol = (masa + unidades + int(folio[-2:])) % 10\n# El folio se corta como texto para conservar ceros iniciales.\nprint(f\"ID: {prefijo}-{sufijo}-{folio[-4:]}-{control}\")\nprint(f\"SEDE: {sede_limpia}\")\nprint(f\"SECTOR: {sector_limpio}\")\nprint(f\"GRAMOS: {masa // unidades} | RESTO: {masa % unidades}\")",
        "testsOcultos": [
          {
            "tipo": "normal",
            "inputs": [
              "  sur-este  ",
              " a-bc ",
              "820047",
              "103",
              "8"
            ],
            "expectedOutput": "ID: SUR-BC-0047-8\nSEDE: SUR-ESTE\nSECTOR: A-BC\nGRAMOS: 12 | RESTO: 7"
          },
          {
            "tipo": "normal",
            "inputs": [
              " isla ",
              " norte ",
              "126789",
              "90",
              "6"
            ],
            "expectedOutput": "ID: ISL-TE-6789-5\nSEDE: ISLA\nSECTOR: NORTE\nGRAMOS: 15 | RESTO: 0"
          },
          {
            "tipo": "normal",
            "inputs": [
              "a-b-c",
              "x-y-z",
              "123456",
              "26",
              "5"
            ],
            "expectedOutput": "ID: ABC-YZ-3456-7\nSEDE: A-B-C\nSECTOR: X-Y-Z\nGRAMOS: 5 | RESTO: 1"
          },
          {
            "tipo": "borde",
            "inputs": [
              " a ",
              " z ",
              "0000",
              "0",
              "1"
            ],
            "expectedOutput": "ID: A-Z-0000-1\nSEDE: A\nSECTOR: Z\nGRAMOS: 0 | RESTO: 0"
          },
          {
            "tipo": "borde",
            "inputs": [
              "e-o",
              "q",
              "1001",
              "2",
              "7"
            ],
            "expectedOutput": "ID: EO-Q-1001-0\nSEDE: E-O\nSECTOR: Q\nGRAMOS: 0 | RESTO: 2"
          },
          {
            "tipo": "borde",
            "inputs": [
              "norte",
              "rr",
              "0011",
              "1",
              "1"
            ],
            "expectedOutput": "ID: NOR-RR-0011-3\nSEDE: NORTE\nSECTOR: RR\nGRAMOS: 1 | RESTO: 0"
          }
        ]
      }
    ]
  },
  "revision": 3
};
