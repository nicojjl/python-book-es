export default {
"moduleId": "m10",
"titulo": "Certamen 10 · Pruebas de código",
"duracion": 90,
"preparacion": [
{
"titulo": "Repaso rápido de verificación",
"enunciado": "Activa lo aprendido en Pruebas de código. Intenta responder antes de abrir la corrección.",
"preguntas": [
{
"pregunta": "¿Por qué probar un límite exacto?",
"respuesta": "Porque distingue errores de comparación como < frente a <=."
}
]
},
{
"titulo": "Ejercicio breve",
"enunciado": "Predice o describe el resultado y comprueba tu razonamiento.",
"preguntas": [
{
"pregunta": "¿Qué ocurre si una condición de assert es falsa?",
"respuesta": "Se produce un AssertionError."
}
]
},
{
"titulo": "Repaso frecuente",
"enunciado": "Después de una pausa, reconstruye esta idea sin consultar tus apuntes.",
"preguntas": [
{
"pregunta": "¿Por qué probar un límite exacto?",
"respuesta": "Porque distingue errores de comparación como < frente a <=."
}
]
},
{
"titulo": "Cuestionario de práctica",
"enunciado": "Justifica tus respuestas antes de revisarlas.",
"preguntas": [
{
"pregunta": "Verdadero o falso: una sola prueba feliz cubre todos los bordes.",
"respuesta": "Falso."
},
{
"pregunta": "¿Qué ocurre si una condición de assert es falsa?",
"respuesta": "Se produce un AssertionError."
}
]
},
{
"titulo": "Ejercicio práctico para el certamen",
"enunciado": "Define una función doble, verifica con assert los casos 0 y 4, y luego imprime LISTO.",
"practica": {
"codigoInicial": "# Escribe tu práctica aquí.\n",
"entradaEjemplo": [],
"salidaEjemplo": "LISTO"
}
}
],
"problemas": [
{
"titulo": "Detectar errores en la tarifa de una biblioteca",
"enunciado_html_seguro": "<p>Una biblioteca quiere saber qué pruebas detectan tres implementaciones defectuosas de sus recargos, y si dos pruebas bastan para cubrirlas.</p><h3>Contrato</h3><ol><li>Lee N, seguido de N líneas días tipo. Tipo es N (normal) o E (exento); días es un entero no negativo.</li><li>La tarifa correcta cobra 0 si es E o hasta 2 días. Si no, cobra 3 por día después del segundo, con tope 12.</li><li>Mutante A aplica la tarifa aun para E. B conserva la gracia hasta dos días, pero al superarla cobra por todos los días desde el primero. C elimina el tope. B conserva exención, pero tampoco aplica tope; C conserva exención y gracia.</li><li>Por cada prueba imprime la tarifa correcta y las letras en orden ABC de los mutantes detectados (o -). Imprime luego SI si uno o dos casos cubren los tres, NO en otro caso.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\n4 E\n3 N\n7 N</pre><p><strong>Salida</strong></p><pre>0 A\n3 B\n12 BC\nSI</pre>",
"entradaEjemplo": ["3","4 E","3 N","7 N"],
"codigoInicial": "# Escribe tu solución aquí.\n",
"solucionReferencia": "def tarifa(dias, tipo, mutante=\"\"):\n    if (tipo == \"E\" and mutante != \"A\") or dias <= 2:\n        return 0\n    base = dias if mutante == \"B\" else dias - 2\n    monto = 3 * base\n    return monto if mutante in (\"B\", \"C\") else min(12, monto)\n\nvistos = []\nfor _ in range(int(input())):\n    texto, tipo = input().split()\n    dias = int(texto)\n    esperado = tarifa(dias, tipo)\n    detectados = {letra for letra in \"ABC\" if tarifa(dias, tipo, letra) != esperado}\n    vistos.append(detectados)\n    print(esperado, \"\".join(sorted(detectados)) or \"-\")\ntodos = set(\"ABC\")\nprint(\"SI\" if any(a | b == todos for a in vistos for b in vistos) else \"NO\")\n",
"testsOcultos": [
{"tipo":"normal","inputs":["3","4 E","3 N","7 N"],"expectedOutput":"0 A\n3 B\n12 BC\nSI"},
{"tipo":"normal","inputs":["2","5 N","3 E"],"expectedOutput":"9 B\n0 A\nNO"},
{"tipo":"normal","inputs":["1","10 N"],"expectedOutput":"12 BC\nNO"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"NO"},
{"tipo":"borde","inputs":["2","2 E","6 N"],"expectedOutput":"0 -\n12 B\nNO"},
{"tipo":"borde","inputs":["3","3 N","7 E","7 N"],"expectedOutput":"3 B\n0 A\n12 BC\nSI"}
]
},
{
"titulo": "Pruebas que distinguen implementaciones defectuosas",
"enunciado_html_seguro": "<h3>Contrato</h3><ol><li>Escribe una función verificar(convertir). El juez le pasa una función desconocida que recibe texto y devuelve un entero o None. Usa llamadas y assert para comprobar su contrato.</li><li>El conversor elimina espacios externos y acepta uno a tres dígitos ASCII, incluidos ceros iniciales. Devuelve None ante cualquier otro formato. Por ejemplo, ' 007 ' produce 7, '0000' produce None y '１' produce None.</li><li>Tu función debe terminar sin excepción para la implementación correcta y lanzar AssertionError para las defectuosas. Incluye pruebas para espacios, ceros iniciales, longitud, signos y caracteres Unicode. No leas la entrada ni imprimas desde tu función.</li><li>Al ejecutar, introduce una etiqueta de ensayo en una línea. El arnés imprime la etiqueta y ACEPTA o RECHAZA. Para CORRECTA se espera CORRECTA ACEPTA.</li></ol><p><strong>Entrada</strong></p><pre>CORRECTA</pre><p><strong>Salida</strong></p><pre>CORRECTA ACEPTA</pre>",
"entradaEjemplo": ["CORRECTA"],
"codigoInicial": "# Escribe tu solución aquí.\n",
"solucionReferencia": "def verificar(convertir):\n    assert convertir(\" 007 \") == 7\n    assert convertir(\"000\") == 0\n    assert convertir(\"0000\") is None\n    assert convertir(\"+8\") is None\n    assert convertir(\"１\") is None\n    assert convertir(\"\") is None\n    assert convertir(\"999\") == 999\n",
"verificador": "def _evaluar_certamen():\n    etiqueta = input().strip()\n\n    def convertir(texto):\n        if etiqueta != \"ESPACIOS\":\n            texto = texto.strip()\n        if etiqueta == \"SIGNO\" and texto.startswith(\"+\"):\n            texto = texto[1:]\n        if not texto or (etiqueta != \"LARGO\" and len(texto) > 3):\n            return None\n        if etiqueta == \"UNICODE\":\n            if not texto.isdecimal():\n                return None\n        elif any(c not in \"0123456789\" for c in texto):\n            return None\n        if etiqueta == \"CEROS\" and len(texto) > 1 and texto.startswith(\"0\"):\n            return None\n        return int(texto)\n\n    try:\n        verificar(convertir)\n    except AssertionError:\n        print(etiqueta, \"RECHAZA\")\n    else:\n        print(etiqueta, \"ACEPTA\")\n\n_evaluar_certamen()\n",
"testsOcultos": [
{"tipo":"normal","inputs":["CORRECTA"],"expectedOutput":"CORRECTA ACEPTA","obligatorio":true},
{"tipo":"normal","inputs":["ESPACIOS"],"expectedOutput":"ESPACIOS RECHAZA"},
{"tipo":"normal","inputs":["LARGO"],"expectedOutput":"LARGO RECHAZA"},
{"tipo":"borde","inputs":["SIGNO"],"expectedOutput":"SIGNO RECHAZA"},
{"tipo":"borde","inputs":["UNICODE"],"expectedOutput":"UNICODE RECHAZA"},
{"tipo":"borde","inputs":["CEROS"],"expectedOutput":"CEROS RECHAZA"}
]
}
],
"revision": 3,
"revisiones": {
"1":[
{
"titulo":"Aserciones para el turno",
"enunciado_html_seguro":"<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Define cobro(minutos), que devuelve 20 más 3 por minuto.</li><li>Escribe aserciones para un turno de cero y uno positivo.</li><li>Lee minutos enteros no negativos e imprime el cobro.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2</pre><p><strong>Salida esperada</strong></p><pre>26</pre>",
"entradaEjemplo":["2"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"# Resuelve el caso con los datos de entrada de esta ejecución.\ndef cobro(minutos):\n    return 20 + 3 * minutos\n\nassert cobro(0) == 20\nassert cobro(3) == 29\nprint(cobro(int(input())))",
"testsOcultos":[
{"tipo":"normal","inputs":["2"],"expectedOutput":"26"},
{"tipo":"normal","inputs":["9"],"expectedOutput":"47"},
{"tipo":"normal","inputs":["12"],"expectedOutput":"56"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"20"},
{"tipo":"borde","inputs":["1"],"expectedOutput":"23"},
{"tipo":"borde","inputs":["999"],"expectedOutput":"3017"}
]},
{
"titulo":"Especificar una frontera",
"enunciado_html_seguro":"<p>Lee los datos desde la entrada del programa, sin imprimir indicaciones de entrada.</p><ol><li>Escribe un conjunto de pruebas con assert para estado(nivel) con los niveles 39, 40, 79 y 80.</li><li>El contrato es BAJO hasta 39, MEDIO de 40 a 79 y ALTO desde 80.</li><li>Lee niveles enteros en una línea e imprime un estado por nivel.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>20 51 98</pre><p><strong>Salida esperada</strong></p><pre>BAJO\nMEDIO\nALTO</pre>",
"entradaEjemplo":["20 51 98"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"# Resuelve el caso con los datos de entrada de esta ejecución.\ndef estado(nivel):\n    if nivel < 40:\n        return 'BAJO'\n    if nivel < 80:\n        return 'MEDIO'\n    return 'ALTO'\n\nassert estado(39) == 'BAJO'\nassert estado(40) == 'MEDIO'\nassert estado(79) == 'MEDIO'\nassert estado(80) == 'ALTO'\nfor x in input().split():\n    print(estado(int(x)))",
"testsOcultos":[
{"tipo":"normal","inputs":["20 51 98"],"expectedOutput":"BAJO\nMEDIO\nALTO"},
{"tipo":"normal","inputs":["62 25"],"expectedOutput":"MEDIO\nBAJO"},
{"tipo":"normal","inputs":["1 88"],"expectedOutput":"BAJO\nALTO"},
{"tipo":"borde","inputs":["39 40 79 80"],"expectedOutput":"BAJO\nMEDIO\nMEDIO\nALTO"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"BAJO"},
{"tipo":"borde","inputs":[""],"expectedOutput":""}
]}
],
"2":[
{
"titulo":"Detectar errores en la tarifa de una biblioteca",
"enunciado_html_seguro":"<p>Una biblioteca quiere saber qué pruebas detectan tres implementaciones defectuosas de sus recargos, y si dos pruebas bastan para cubrirlas.</p><h3>Contrato</h3><ol><li>Lee N, seguido de N líneas días tipo. Tipo es N (normal) o E (exento); días es un entero no negativo.</li><li>La tarifa correcta cobra 0 si es E o hasta 2 días. Si no, cobra 3 por día después del segundo, con tope 12.</li><li>Mutante A aplica la tarifa aun para E. B conserva la gracia hasta dos días, pero al superarla cobra por todos los días desde el primero. C elimina el tope. B conserva exención, pero tampoco aplica tope; C conserva exención y gracia.</li><li>Por cada prueba imprime la tarifa correcta y las letras en orden ABC de los mutantes detectados (o -). Imprime luego SI si uno o dos casos cubren los tres, NO en otro caso.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>3\n4 E\n3 N\n7 N</pre><p><strong>Salida</strong></p><pre>0 A\n3 B\n12 BC\nSI</pre>",
"entradaEjemplo":["3","4 E","3 N","7 N"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"def tarifa(dias, tipo, mutante=\"\"):\n    if (tipo == \"E\" and mutante != \"A\") or dias <= 2:\n        return 0\n    base = dias if mutante == \"B\" else dias - 2\n    monto = 3 * base\n    return monto if mutante in (\"B\", \"C\") else min(12, monto)\n\nvistos = []\nfor _ in range(int(input())):\n    texto, tipo = input().split()\n    dias = int(texto)\n    esperado = tarifa(dias, tipo)\n    detectados = {letra for letra in \"ABC\" if tarifa(dias, tipo, letra) != esperado}\n    vistos.append(detectados)\n    print(esperado, \"\".join(sorted(detectados)) or \"-\")\ntodos = set(\"ABC\")\nprint(\"SI\" if any(a | b == todos for a in vistos for b in vistos) else \"NO\")\n",
"testsOcultos":[
{"tipo":"normal","inputs":["3","4 E","3 N","7 N"],"expectedOutput":"0 A\n3 B\n12 BC\nSI"},
{"tipo":"normal","inputs":["2","5 N","3 E"],"expectedOutput":"9 B\n0 A\nNO"},
{"tipo":"normal","inputs":["1","10 N"],"expectedOutput":"12 BC\nNO"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"NO"},
{"tipo":"borde","inputs":["2","2 E","6 N"],"expectedOutput":"0 -\n12 B\nNO"},
{"tipo":"borde","inputs":["3","3 N","7 E","7 N"],"expectedOutput":"3 B\n0 A\n12 BC\nSI"}
]},
{
"titulo":"Elegir pruebas para un parser de inventario",
"enunciado_html_seguro":"<p>El parser oficial rechaza cantidades inválidas. Tres versiones candidatas corrigen un defecto a la vez y el equipo necesita los primeros contraejemplos.</p><h3>Contrato</h3><ol><li>Lee N y luego N líneas, que pueden estar vacías. El resultado válido es un entero decimal de 0 a 999 tras quitar espacios; la cadena debe contener solo dígitos ASCII. Imprime X cuando no es válida.</li><li>A omite quitar espacios. B acepta un signo + inicial, además de los formatos válidos. C omite el límite superior.</li><li>Muestra el resultado de referencia para cada línea. Al final imprime tres índices desde 1, separados por espacios: primer caso que distingue a A, B y C (0 si no existe).</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>4\n 004\n+12\n1000\n12</pre><p><strong>Salida</strong></p><pre>4\nX\nX\n12\n1 2 3</pre>",
"entradaEjemplo":["4"," 004","+12","1000","12"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"def interpretar(texto, modo=\"\"):\n    if modo != \"A\":\n        texto = texto.strip()\n    if modo == \"B\" and texto.startswith(\"+\"):\n        texto = texto[1:]\n    if not texto or any(c not in \"0123456789\" for c in texto):\n        return \"X\"\n    numero = int(texto)\n    return str(numero) if numero <= 999 or modo == \"C\" else \"X\"\n\nprimeros = dict.fromkeys(\"ABC\", 0)\nfor i in range(1, int(input()) + 1):\n    linea = input()\n    esperado = interpretar(linea)\n    print(esperado)\n    for modo in primeros:\n        if not primeros[modo] and interpretar(linea, modo) != esperado:\n            primeros[modo] = i\nprint(*primeros.values())\n",
"testsOcultos":[
{"tipo":"normal","inputs":["4"," 004","+12","1000","12"],"expectedOutput":"4\nX\nX\n12\n1 2 3"},
{"tipo":"normal","inputs":["2","-1","999"],"expectedOutput":"X\n999\n0 0 0"},
{"tipo":"normal","inputs":["3"," +0 "," 0 ","9999"],"expectedOutput":"X\n0\nX\n2 1 3"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"0 0 0"},
{"tipo":"borde","inputs":["2","","١"],"expectedOutput":"X\nX\n0 0 0"},
{"tipo":"borde","inputs":["3","+1000","+999"," 0000"],"expectedOutput":"X\nX\n0\n3 2 0"}
]}
]
}
};
