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
"titulo": "Proteger una transferencia con una sección crítica",
"enunciado_html_seguro": "<h3>Contrato</h3><ol><li>Implementa transferir(ledger, lock, origen, destino, unidades). ledger se comporta como un diccionario y lock como un administrador de contexto. El arnés verifica que TODA lectura y escritura ocurra dentro de un único bloque protegido.</li><li>Si origen y destino coinciden, falta una cuenta o el saldo del origen es insuficiente, devuelve False sin escribir. Si es válida, descuenta del origen y acredita al destino antes de liberar el bloqueo. Devuelve True.</li><li>Protege dentro del mismo bloque la comprobación y la actualización. Así otro trabajador no puede gastar el saldo comprobado entre ambos pasos. El arnés simula el entrelazado mediante un registro que rechaza accesos fuera del bloqueo.</li><li>Para Ejecutar, introduce N, N líneas cuenta saldo, M y M órdenes origen destino unidades. El arnés imprime OK o RECHAZO por orden y luego los saldos por nombre. No leas input() ni imprimas dentro de transferir.</li></ol><p><strong>Entrada</strong></p><pre>2\nA 7\nB 2\n3\nA B 5\nA B 3\nB A 4</pre><p><strong>Salida</strong></p><pre>OK\nRECHAZO\nOK\nA 6\nB 3</pre>",
"entradaEjemplo": ["2","A 7","B 2","3","A B 5","A B 3","B A 4"],
"codigoInicial": "# Escribe tu solución aquí.\n",
"solucionReferencia": "def transferir(ledger, lock, origen, destino, unidades):\n    with lock:\n        if origen == destino or origen not in ledger or destino not in ledger:\n            return False\n        saldo = ledger[origen]\n        if saldo < unidades:\n            return False\n        ledger[origen] = saldo - unidades\n        ledger[destino] = ledger[destino] + unidades\n        return True\n",
"verificador": "class _Bloqueo:\n    activo = False\n    entradas = 0\n\n    def __enter__(self):\n        if self.activo or self.entradas:\n            raise RuntimeError(\"Usa una sola sección crítica\")\n        self.activo = True\n        self.entradas += 1\n\n    def __exit__(self, *error):\n        self.activo = False\n\nclass _Libro:\n    def __init__(self, saldos, lock):\n        self._saldos = saldos\n        self._lock = lock\n        self.escrituras = 0\n\n    def asegurar(self):\n        if not self._lock.activo:\n            raise RuntimeError(\"Acceso sin bloqueo\")\n\n    def __contains__(self, cuenta):\n        self.asegurar()\n        return cuenta in self._saldos\n\n    def __getitem__(self, cuenta):\n        self.asegurar()\n        return self._saldos[cuenta]\n\n    def __setitem__(self, cuenta, saldo):\n        self.asegurar()\n        self.escrituras += 1\n        self._saldos[cuenta] = saldo\n\nsaldos = {}\nfor _ in range(int(input())):\n    cuenta, saldo = input().split()\n    saldos[cuenta] = int(saldo)\nfor _ in range(int(input())):\n    origen, destino, unidades = input().split()\n    lock = _Bloqueo()\n    libro = _Libro(saldos, lock)\n    ok = transferir(libro, lock, origen, destino, int(unidades))\n    if type(ok) is not bool or lock.activo or libro.escrituras != (2 if ok else 0):\n        raise RuntimeError(\"Verifica el resultado y las escrituras de la transferencia\")\n    print(\"OK\" if ok else \"RECHAZO\")\nfor cuenta in sorted(saldos):\n    print(cuenta, saldos[cuenta])\n",
"testsOcultos": [
{"tipo":"normal","inputs":["2","A 7","B 2","3","A B 5","A B 3","B A 4"],"expectedOutput":"OK\nRECHAZO\nOK\nA 6\nB 3"},
{"tipo":"normal","inputs":["2","A 0","B 3","2","B A 3","B A 1"],"expectedOutput":"OK\nRECHAZO\nA 3\nB 0"},
{"tipo":"normal","inputs":["2","B 5","A 2","2","A X 1","X B 1"],"expectedOutput":"RECHAZO\nRECHAZO\nA 2\nB 5"},
{"tipo":"borde","inputs":["1","A 10","2","A A 1","A A 10"],"expectedOutput":"RECHAZO\nRECHAZO\nA 10"},
{"tipo":"borde","inputs":["0","1","X Y 1"],"expectedOutput":"RECHAZO"},
{"tipo":"borde","inputs":["1","Z 12","0"],"expectedOutput":"Z 12"}
]
},
{
"titulo": "Coste de una caché con invalidaciones",
"enunciado_html_seguro": "<p>Un servicio carga resultados costosos desde disco. Compara el costo de consultas y reconstrucciones después de invalidar una clave.</p><h3>Contrato</h3><ol><li>Lee capacidad K, N y N operaciones. LEER clave consulta la caché, BORRAR clave quita esa clave sin costo aunque no exista.</li><li>Un acierto cuesta 1 y mueve la clave a la posición más reciente. Un fallo cuesta 5 e inserta al final si hay capacidad. Si ya estaba llena, expulsa la menos reciente. Con K=0 todo LEER falla sin expulsar.</li><li>Imprime aciertos, fallos, expulsiones y costo. Luego imprime las claves de menos a más reciente separadas por espacio, o -.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2 7\nLEER a\nLEER b\nLEER a\nLEER c\nBORRAR a\nLEER b\nLEER c</pre><p><strong>Salida</strong></p><pre>2 4 1 22\nb c</pre>",
"entradaEjemplo": ["2 7","LEER a","LEER b","LEER a","LEER c","BORRAR a","LEER b","LEER c"],
"codigoInicial": "# Escribe tu solución aquí.\n",
"solucionReferencia": "from collections import OrderedDict\n\nk, n = map(int, input().split())\ncache = OrderedDict()\naciertos = fallos = expulsiones = 0\nfor _ in range(n):\n    tipo, clave = input().split()\n    if tipo == \"BORRAR\":\n        cache.pop(clave, None)\n    elif clave in cache:\n        aciertos += 1\n        cache.move_to_end(clave)\n    else:\n        fallos += 1\n        if k:\n            if len(cache) == k:\n                cache.popitem(last=False)\n                expulsiones += 1\n            cache[clave] = True\nprint(aciertos, fallos, expulsiones, aciertos + 5 * fallos)\nprint(\" \".join(cache) or \"-\")\n",
"testsOcultos": [
{"tipo":"normal","inputs":["2 7","LEER a","LEER b","LEER a","LEER c","BORRAR a","LEER b","LEER c"],"expectedOutput":"2 4 1 22\nb c"},
{"tipo":"normal","inputs":["2 4","LEER a","LEER b","LEER a","LEER c"],"expectedOutput":"1 3 1 16\na c"},
{"tipo":"normal","inputs":["1 3","LEER a","BORRAR a","LEER a"],"expectedOutput":"0 2 0 10\na"},
{"tipo":"borde","inputs":["0 3","LEER a","LEER a","BORRAR a"],"expectedOutput":"0 2 0 10\n-"},
{"tipo":"borde","inputs":["5 0"],"expectedOutput":"0 0 0 0\n-"},
{"tipo":"borde","inputs":["1 4","BORRAR a","LEER b","LEER c","BORRAR b"],"expectedOutput":"0 2 1 10\nc"}
]
}
],
"revision": 3,
"revisiones": {
"1":[
{
"titulo":"Planificador de turnos",
"enunciado_html_seguro":"<p>Una simulación tiene una tarea por cada entero positivo de duración recibido en una línea. Sus IDs empiezan en uno y siguen el orden de llegada.</p><ol><li>Mete las tareas en una cola. En cada turno, retira la primera y descuenta una unidad de duración.</li><li>Si la tarea aún tiene trabajo, envíala al final de la cola. Si termina, registra su ID.</li><li>Imprime los IDs en orden de término separados por espacios. Con entrada vacía, deja la salida vacía.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>3 1 2</pre><p><strong>Salida esperada</strong></p><pre>2 3 1</pre>",
"entradaEjemplo":["3 1 2"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"from collections import deque\n\n# Modela turnos cooperativos sin depender del reloj.\ncola = deque((i, int(dato)) for i, dato in enumerate(input().split(), 1))\nterminadas = []\nwhile cola:\n    tarea, turnos = cola.popleft()\n    if turnos == 1:\n        terminadas.append(tarea)\n    else:\n        cola.append((tarea, turnos - 1))\nprint(*terminadas)",
"testsOcultos":[
{"tipo":"normal","inputs":["3 1 2"],"expectedOutput":"2 3 1"},
{"tipo":"normal","inputs":["1 4 2 1"],"expectedOutput":"1 4 3 2"},
{"tipo":"normal","inputs":["2 2 2"],"expectedOutput":"1 2 3"},
{"tipo":"borde","inputs":[""],"expectedOutput":""},
{"tipo":"borde","inputs":["9"],"expectedOutput":"1"},
{"tipo":"borde","inputs":["1 1"],"expectedOutput":"1 2"}
]},
{
"titulo":"Caché acotada de mediciones",
"enunciado_html_seguro":"<p>Un informe transforma lecturas repetidas con la fórmula n al cuadrado más uno. Mantener resultados evita repetir cálculos, pero solo caben dos.</p><ol><li>Define una función que calcule la fórmula y aplica lru_cache con capacidad dos.</li><li>Lee enteros separados por espacios y llama a la función en el mismo orden.</li><li>Imprime una línea con los resultados separados por espacios. Luego imprime aciertos y fallos de la caché separados por un espacio. Si no hay lecturas, la primera línea queda vacía.</li></ol><p><strong>Entrada de ejemplo</strong></p><pre>2 2 3 2</pre><p><strong>Salida esperada</strong></p><pre>5 5 10 5\n2 2</pre>",
"entradaEjemplo":["2 2 3 2"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"from functools import lru_cache\n\n# Limitamos el almacenamiento a las dos lecturas más recientes.\n@lru_cache(maxsize=2)\ndef calcular(valor):\n    return valor ** 2 + 1\n\nprint(*(calcular(int(dato)) for dato in input().split()))\nresumen = calcular.cache_info()\nprint(resumen.hits, resumen.misses)",
"testsOcultos":[
{"tipo":"normal","inputs":["2 2 3 2"],"expectedOutput":"5 5 10 5\n2 2"},
{"tipo":"normal","inputs":["4 5 6 4"],"expectedOutput":"17 26 37 17\n0 4"},
{"tipo":"normal","inputs":["2 3 2 4 3"],"expectedOutput":"5 10 5 17 10\n1 4"},
{"tipo":"borde","inputs":[""],"expectedOutput":"\n0 0"},
{"tipo":"borde","inputs":["0"],"expectedOutput":"1\n0 1"},
{"tipo":"borde","inputs":["-1 -1 1 -1"],"expectedOutput":"2 2 2 2\n2 2"}
]}
],
"2":[
{
"titulo":"Planificar un procesador cooperativo",
"enunciado_html_seguro":"<p>Simula un procesador que alterna entre tareas usando turnos de duración limitada. Calcula el momento de término y la espera de cada tarea.</p><h3>Contrato</h3><ol><li>Lee quantum positivo y N, después N líneas id llegada duración. Identificadores únicos, llegadas no negativas y duraciones positivas.</li><li>Ordena llegadas por instante y, en empate, por orden de entrada. Atiende la cola FIFO durante el menor entre quantum y duración restante. Encola las llegadas hasta el fin del turno antes de devolver una tarea incompleta al final de la cola.</li><li>Si no hay tareas listas, salta al instante de la próxima llegada. Imprime cada tarea al terminar con id, instante de término y espera total (término − llegada − duración). Imprime FIN y el último instante.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2 3\nA 0 5\nB 2 2\nC 3 1</pre><p><strong>Salida</strong></p><pre>B 4 0\nC 7 3\nA 8 3\nFIN 8</pre>",
"entradaEjemplo":["2 3","A 0 5","B 2 2","C 3 1"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"from collections import deque\n\nquantum, n = map(int, input().split())\nentradas = []\nfor _ in range(n):\n    nombre, llegada, duracion = input().split()\n    entradas.append((int(llegada), nombre, int(duracion)))\nentradas.sort(key=lambda tarea: tarea[0])\ncola = deque()\ni = reloj = 0\nwhile i < n or cola:\n    if not cola:\n        reloj = max(reloj, entradas[i][0])\n    while i < n and entradas[i][0] <= reloj:\n        llegada, nombre, duracion = entradas[i]\n        cola.append((llegada, nombre, duracion, duracion))\n        i += 1\n    llegada, nombre, duracion, quedan = cola.popleft()\n    turno = min(quantum, quedan)\n    reloj += turno\n    quedan -= turno\n    while i < n and entradas[i][0] <= reloj:\n        nueva_llegada, nuevo_nombre, nueva_duracion = entradas[i]\n        cola.append((nueva_llegada, nuevo_nombre, nueva_duracion, nueva_duracion))\n        i += 1\n    if quedan:\n        cola.append((llegada, nombre, duracion, quedan))\n    else:\n        print(nombre, reloj, reloj - llegada - duracion)\nprint(\"FIN\", reloj)\n",
"testsOcultos":[
{"tipo":"normal","inputs":["2 3","A 0 5","B 2 2","C 3 1"],"expectedOutput":"B 4 0\nC 7 3\nA 8 3\nFIN 8"},
{"tipo":"normal","inputs":["4 2","B 5 1","A 0 1"],"expectedOutput":"A 1 0\nB 6 0\nFIN 6"},
{"tipo":"normal","inputs":["1 2","B 0 2","A 0 1"],"expectedOutput":"A 2 1\nB 3 1\nFIN 3"},
{"tipo":"borde","inputs":["2 0"],"expectedOutput":"FIN 0"},
{"tipo":"borde","inputs":["2 2","A 0 2","B 2 1"],"expectedOutput":"A 2 0\nB 3 0\nFIN 3"},
{"tipo":"borde","inputs":["3 1","X 5 10"],"expectedOutput":"X 15 0\nFIN 15"}
]},
{
"titulo":"Coste de una caché con invalidaciones",
"enunciado_html_seguro":"<p>Un servicio carga resultados costosos desde disco. Compara el costo de consultas y reconstrucciones después de invalidar una clave.</p><h3>Contrato</h3><ol><li>Lee capacidad K, N y N operaciones. LEER clave consulta la caché, BORRAR clave quita esa clave sin costo aunque no exista.</li><li>Un acierto cuesta 1 y mueve la clave a la posición más reciente. Un fallo cuesta 5 e inserta al final si hay capacidad. Si ya estaba llena, expulsa la menos reciente. Con K=0 todo LEER falla sin expulsar.</li><li>Imprime aciertos, fallos, expulsiones y costo. Luego imprime las claves de menos a más reciente separadas por espacio, o -.</li></ol><p>Lee la entrada sin mostrar mensajes adicionales. Verifica con tus propios ejemplos los límites especificados.</p><p><strong>Entrada</strong></p><pre>2 7\nLEER a\nLEER b\nLEER a\nLEER c\nBORRAR a\nLEER b\nLEER c</pre><p><strong>Salida</strong></p><pre>2 4 1 22\nb c</pre>",
"entradaEjemplo":["2 7","LEER a","LEER b","LEER a","LEER c","BORRAR a","LEER b","LEER c"],
"codigoInicial":"# Escribe tu solución aquí.\n",
"solucionReferencia":"from collections import OrderedDict\n\nk, n = map(int, input().split())\ncache = OrderedDict()\naciertos = fallos = expulsiones = 0\nfor _ in range(n):\n    tipo, clave = input().split()\n    if tipo == \"BORRAR\":\n        cache.pop(clave, None)\n    elif clave in cache:\n        aciertos += 1\n        cache.move_to_end(clave)\n    else:\n        fallos += 1\n        if k:\n            if len(cache) == k:\n                cache.popitem(last=False)\n                expulsiones += 1\n            cache[clave] = True\nprint(aciertos, fallos, expulsiones, aciertos + 5 * fallos)\nprint(\" \".join(cache) or \"-\")\n",
"testsOcultos":[
{"tipo":"normal","inputs":["2 7","LEER a","LEER b","LEER a","LEER c","BORRAR a","LEER b","LEER c"],"expectedOutput":"2 4 1 22\nb c"},
{"tipo":"normal","inputs":["2 4","LEER a","LEER b","LEER a","LEER c"],"expectedOutput":"1 3 1 16\na c"},
{"tipo":"normal","inputs":["1 3","LEER a","BORRAR a","LEER a"],"expectedOutput":"0 2 0 10\na"},
{"tipo":"borde","inputs":["0 3","LEER a","LEER a","BORRAR a"],"expectedOutput":"0 2 0 10\n-"},
{"tipo":"borde","inputs":["5 0"],"expectedOutput":"0 0 0 0\n-"},
{"tipo":"borde","inputs":["1 4","BORRAR a","LEER b","LEER c","BORRAR b"],"expectedOutput":"0 2 1 10\nc"}
]}
]
}
};
