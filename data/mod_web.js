window.MOD_WEB_DATA = [
  {
    id: "mweb-leccion-1",
    title: "Lección 1. Cómo conversa la web: cliente, servidor, URL y HTTP",
    isSub: false,
    v: 2,
    html: `<h1>Lección 1. Cómo conversa la web: cliente, servidor, URL y HTTP</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m7-leccion-1">Funciones (M7)</a> y <a href="#m14-leccion-4">JSON y logging (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Entender el modelo petición–respuesta entre cliente y servidor usando la metáfora de carta, sobre y sello.</li>
      <li>Desarmar y construir URLs de forma segura con <code>urllib.parse</code> (<code>urlparse</code>, <code>quote</code>, <code>urlencode</code>).</li>
      <li>Distinguir métodos HTTP (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>DELETE</code>), cabeceras y códigos de estado con <code>http.HTTPStatus</code>.</li>
    </ul>
  </div>
</section>
<p>Imagina que necesitas consultar el pronóstico del tiempo en Valparaíso desde un programa Python, o publicar en línea el inventario diario de una feria agrícola en Temuco para que una aplicación móvil lo muestre. Cada vez que una aplicación pide o envía información por internet, ocurre una conversación estructurada bajo un protocolo común: <strong>HTTP</strong>. Antes de tocar cualquier red real, puedes modelar y verificar cada pieza de esa conversación usando solo datos y la biblioteca estándar de Python.</p>
<h2>1. Modelo mental: la carta, el sobre, la ventanilla y el sello</h2>
<p>Piensa en una <strong>petición HTTP</strong> como enviar una carta certificada a una ventanilla con reglas estrictas. La <strong>URL</strong> es la dirección completa del destinatario (protocolo, servidor, ruta y parámetros de consulta). El <strong>método HTTP</strong> indica qué trámite quieres hacer en esa ventanilla: <code>GET</code> pide información sin modificar nada, <code>POST</code> entrega datos para crear algo nuevo, <code>PUT</code> reemplaza un recurso y <code>DELETE</code> lo elimina. Las <strong>cabeceras</strong> son las anotaciones escritas en el sobre (por ejemplo, <code>Content-Type: application/json</code> avisa qué idioma o formato va adentro), y el <strong>cuerpo</strong> es la hoja dentro del sobre.</p>
<p>Cuando la ventanilla procesa tu carta, devuelve una <strong>respuesta HTTP</strong> con su propio <strong>código de estado</strong> —como un sello oficial estampado en el recibo—: los códigos <code>2xx</code> (<code>200 OK</code>, <code>201 Created</code>) indican éxito; los <code>4xx</code> (<code>400 Bad Request</code>, <code>404 Not Found</code>, <code>422 Unprocessable Entity</code>) señalan un error en tu solicitud; y los <code>5xx</code> (<code>500 Internal Server Error</code>) indican que falló el servidor. Separar la dirección, el sobre, el contenido y el sello te permite depurar cualquier intercambio web sin adivinar qué ocurrió.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si construyes una URL con <code>urllib.parse.urlencode({'ciudad': 'Valparaíso', 'dias': 3})</code>, ¿por qué desaparece la letra <code>í</code> y aparece <code>%C3%AD</code>?</p>
</details>
<div class="code-playground" data-filename="url_parse_y_construccion.py">
  <textarea class="code-editor" spellcheck="false">from urllib.parse import urlparse, parse_qs, urlencode, quote

url = "https://clima.ejemplo.cl/v1/pronostico?ciudad=Valpara%C3%ADso&dias=3"
partes = urlparse(url)
print("Esquema:", partes.scheme)
print("Host:   ", partes.netloc)
print("Ruta:   ", partes.path)
print("Params: ", parse_qs(partes.query))

consulta = urlencode({"ciudad": "Valparaíso", "dias": 3})
print("Codificada:", f"https://clima.ejemplo.cl/v1/pronostico?{consulta}")
print("Segmento con quote:", quote("café & té"))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Todo sin red en el navegador:</strong> <code>urllib.parse</code>, <code>http.HTTPStatus</code> y <code>email.message.Message</code> funcionan al 100 % en memoria sin abrir conexiones externas.
</div>
<h2>2. Cabeceras y códigos de estado con <code>http.HTTPStatus</code></h2>
<p>En vez de memorizar números sueltos en tu código, Python ofrece la enumeración <code>http.HTTPStatus</code>, donde <code>HTTPStatus.OK.value</code> vale <code>200</code> y <code>HTTPStatus.NOT_FOUND.phrase</code> vale <code>"Not Found"</code>. Para leer o armar cabeceras respetando que sus nombres no distinguen mayúsculas de minúsculas (<code>content-type</code> equivale a <code>Content-Type</code>), puedes usar <code>email.message.Message</code> de la biblioteca estándar.</p>
<p>Además, recuerda que HTTP separa claramente los metadatos del sobre (cabeceras) del contenido útil (cuerpo). Si un servidor devuelve texto JSON, lo correcto es incluir <code>Content-Type: application/json; charset=utf-8</code> para que el cliente sepa exactamente cómo decodificar los bytes recibidos sin adivinar la codificación ni perder tildes o eñes. Asimismo, en peticiones <code>GET</code> el cuerpo suele ir vacío y los filtros viajan en la cadena de consulta después del signo <code>?</code>, mientras que en <code>POST</code> los datos complejos viajan serializados dentro del cuerpo.</p>
<div class="code-playground" data-filename="cabeceras_y_httpstatus.py">
  <textarea class="code-editor" spellcheck="false">from email.message import Message
from http import HTTPStatus
import json

for st in (HTTPStatus.OK, HTTPStatus.CREATED, HTTPStatus.BAD_REQUEST, HTTPStatus.NOT_FOUND, HTTPStatus.UNPROCESSABLE_ENTITY):
    print(f"{st.value} -> {st.phrase}")

cab = Message()
cab["Content-Type"] = "application/json; charset=utf-8"
print("Tipo MIME:", cab.get_content_type(), "| Charset:", cab.get_content_charset())

# Respuesta simulada en memoria
respuesta = {"estado": HTTPStatus.OK.value, "cuerpo": json.dumps({"ciudad": "Valparaíso", "temp_c": 18}, sort_keys=True)}
print("Respuesta simulada:", respuesta)</textarea>
</div>
<h2>3. Trampas reales al armar URLs y omitir cabeceras</h2>
<p>Muchos errores silenciosos en integraciones web nacen antes de enviar la petición: un espacio sin codificar o un carácter <code>&amp;</code> dentro del nombre de un producto altera los parámetros que recibe el servidor, y omitir el encabezado <code>Content-Type</code> hace que el receptor trate tu JSON como texto plano sin estructura.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Concatenar cadenas a mano en lugar de usar <code>quote</code> o <code>urlencode</code>:</strong> si armas <code>"/buscar?q=" + "café & té"</code> a mano, el carácter <code>&amp;</code> parte el parámetro en dos (<code>q="café "</code> y un parámetro vacío <code>" té"</code>), y los espacios o tildes rompen la URL. Usa siempre <code>urlencode</code> o <code>quote</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Olvidar <code>Content-Type: application/json</code> al enviar JSON:</strong> muchos servidores rechazan la petición con <code>415 Unsupported Media Type</code> o no parsean el cuerpo si envías un diccionario serializado sin declarar el encabezado <code>Content-Type</code>.
</div>
<div class="code-playground" data-filename="trampa_url_sin_quote.py">
  <textarea class="code-editor" spellcheck="false">from urllib.parse import parse_qs, urlparse, urlencode

termino = "café & té"
url_rota = f"https://feria.ejemplo.cl/productos?q={termino}&orden=precio"
url_sana = "https://feria.ejemplo.cl/productos?" + urlencode({"q": termino, "orden": "precio"})

print("URL rota parseada:", parse_qs(urlparse(url_rota).query))
print("URL sana parseada:", parse_qs(urlparse(url_sana).query))</textarea>
</div>
<p>Fíjate en la diferencia práctica de la demostración anterior: en la URL rota, el símbolo <code>&amp;</code> rompió el término de búsqueda y dejó la palabra <code>té</code> fuera del parámetro <code>q</code>; en la URL sana, <code>urlencode</code> lo transformó en <code>%26</code> y el servidor reconstruyó exactamente <code>café &amp; té</code> sin perder ni un carácter. Acostumbrarte a delegar siempre la codificación de rutas y consultas en <code>urllib.parse</code> elimina una clase entera de errores difíciles de detectar.</p>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (Python 3.12.3, Linux/macOS/Windows, 2026-11-30):</strong> para levantar un servidor estático rápido de prueba en una carpeta local, ejecuta <code>python3 -m http.server 8000</code> en tu terminal; verás <code>Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...</code>. En el navegador (Pyodide), abrir puertos TCP o conectar a servidores locales está restringido por el sandbox.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 1.</strong> Partiendo de la CLI de <a href="#mauto-proyecto-minibanco-v8">Mini Banco v8</a> y el repositorio de <a href="#mdb-proyecto-minibanco-v7">v7</a>, en Mini Banco v9 representaremos cada solicitud como un diccionario <code>{"metodo", "ruta", "cabeceras", "cuerpo"}</code> y cada respuesta con su código HTTP, cabeceras JSON y cuerpo serializado.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué herramienta de la biblioteca estándar debes usar para codificar parámetros de consulta con espacios, tildes o el símbolo <code>&amp;</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Escapa caracteres especiales de forma segura según el estándar de URLs."><input type="radio" name="mwebl1q1" value="a" /> <code>urllib.parse.urlencode</code> o <code>quote</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el símbolo &amp; y los espacios corrompen la consulta."><input type="radio" name="mwebl1q1" value="b" /> Concatenación directa con <code>+</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: json.loads decodifica texto JSON, no codifica URLs."><input type="radio" name="mwebl1q1" value="c" /> <code>json.loads</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿por qué conviene incluir <code>charset=utf-8</code> junto a <code>Content-Type: application/json</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita errores de codificación entre clientes y servidores."><input type="radio" name="mwebl1q2" value="a" /> Para garantizar que tildes y eñes en español se decodifiquen correctamente sin ambigüedad.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo declara el formato y la codificación del texto."><input type="radio" name="mwebl1q2" value="b" /> Para comprimir el archivo en ZIP.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el método va en la línea de petición, no en el charset."><input type="radio" name="mwebl1q2" value="c" /> Para cambiar el método de <code>GET</code> a <code>POST</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. En la metáfora de HTTP, ¿qué representa el código de estado (<code>200</code>, <code>404</code>, <code>500</code>)?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Permite decidir rápidamente cómo reaccionar sin adivinar."><input type="radio" name="mwebl1q3" value="a" /> El sello oficial en la respuesta que resume si la gestión tuvo éxito, tuvo un error del cliente o falló en el servidor.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es el resultado resumido de la respuesta HTTP."><input type="radio" name="mwebl1q3" value="b" /> La dirección IP física del usuario.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso se controla aparte en la validación del servidor."><input type="radio" name="mwebl1q3" value="c" /> El tamaño máximo de un archivo.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) HTTP organiza la web en peticiones (URL, método, cabeceras, cuerpo) y respuestas (estado, cabeceras, cuerpo). (2) Nunca concatenes parámetros a mano: usa <code>urllib.parse.urlencode</code> y <code>quote</code>. (3) <code>http.HTTPStatus</code> evita números mágicos en tu código. (4) Declara siempre <code>Content-Type: application/json; charset=utf-8</code> al intercambiar JSON. (5) En el navegador modelamos peticiones y respuestas como datos puros sin red.<br>
  <strong>Qué sigue:</strong> en la Lección 2 diseñarás recursos JSON, rutas REST limpias y elegirás códigos de estado coherentes.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-1-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-1-2"></div>
`
  },
  {
    id: "mweb-leccion-2",
    title: "Lección 2. JSON y el diseño de una API: recursos, rutas y códigos",
    isSub: false,
    v: 2,
    html: `<h1>Lección 2. JSON y el diseño de una API: recursos, rutas y códigos</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mweb-leccion-1">Cómo conversa la web (WEB-L1)</a> y <a href="#m14-leccion-4">JSON (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Modelar recursos y colecciones con rutas en plural (<code>/productos</code>, <code>/productos/{id}</code>) y verbos HTTP apropiados.</li>
      <li>Serializar y validar JSON de forma determinista con <code>sort_keys=True</code> y <code>ensure_ascii=False</code>.</li>
      <li>Distinguir claramente entre <code>400 Bad Request</code>, <code>404 Not Found</code>, <code>409 Conflict</code> y <code>422 Unprocessable Entity</code>.</li>
    </ul>
  </div>
</section>
<p>Cuando dos programas distintos —por ejemplo, una aplicación móvil de reservas de un consultorio en Concepción y un servidor en Python— necesitan entenderse sin ambigüedad, acuerdan un contrato llamado <strong>API</strong>. El formato universal de mensajes para ese contrato es <strong>JSON</strong>, y su diseño gira en torno a <em>recursos</em> (sustantivos en la URL) y <em>acciones</em> (verbos HTTP). Un contrato bien diseñado hace obvio qué ruta llamar y cómo interpretar cada respuesta.</p>
<h2>1. Recursos, rutas y verbos HTTP</h2>
<p>Un buen diseño de API evita meter verbos en la URL como <code>/crearProducto</code> o <code>/borrarReserva</code>. En su lugar, la ruta nombra el recurso en plural (<code>/reservas</code> para la colección y <code>/reservas/R-12</code> para un elemento puntual) y el verbo HTTP indica la operación: <code>GET</code> lee sin efectos secundarios, <code>POST</code> crea un recurso nuevo devolviendo <code>201 Created</code>, <code>PUT</code> o <code>PATCH</code> actualiza y <code>DELETE</code> elimina.</p>
<p>Al serializar respuestas JSON en Python, usar <code>json.dumps(datos, ensure_ascii=False, sort_keys=True)</code> conserva tildes y eñes legibles y garantiza que el orden de las claves sea siempre idéntico entre ejecuciones, facilitando tanto la depuración como las pruebas automatizadas. Además, devolver un diccionario uniforme como <code>{"error": "..."}</code> en fallos permite que cualquier cliente sepa exactamente dónde buscar el motivo del rechazo.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si envías <code>POST /reservas</code> con JSON sintácticamente válido (<code>{"paciente": "Ana", "hora": ""}</code>), pero el campo <code>hora</code> viene vacío, ¿corresponde responder <code>400</code>, <code>404</code> o <code>422</code>?</p>
</details>
<div class="code-playground" data-filename="diseno_api_recursos_json.py">
  <textarea class="code-editor" spellcheck="false">import json
from http import HTTPStatus

def responder_json(estado, datos):
    return {
        "estado": estado,
        "cabeceras": {"Content-Type": "application/json; charset=utf-8"},
        "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True),
    }

producto = {"id": "P-01", "nombre": "Miel de ulmo", "precio": 4800, "stock": 12}
print("GET 200 ->", responder_json(HTTPStatus.OK.value, producto))
print("POST 201 ->", responder_json(HTTPStatus.CREATED.value, {"creado": "P-01"}))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Regla de oro para serializar en pruebas:</strong> pasa siempre <code>sort_keys=True</code> a <code>json.dumps</code> para obtener salidas 100 % deterministas al comparar cadenas JSON.
</div>
<h2>2. Códigos de estado coherentes: 400 vs 404 vs 409 vs 422</h2>
<p>Elegir bien el código de error ahorra horas de depuración a quien consume tu API. Usa <strong><code>400 Bad Request</code></strong> cuando el mensaje ni siquiera puede leerse (por ejemplo, JSON roto con llaves sin cerrar). Usa <strong><code>404 Not Found</code></strong> cuando el formato es válido pero el recurso solicitado (como <code>/cuentas/CL-99</code>) no existe. Usa <strong><code>422 Unprocessable Entity</code></strong> cuando el JSON se pudo leer, pero sus datos violan las reglas de esquema o validación (falta un campo obligatorio, un precio es negativo o un monto no es entero). Y reserva <strong><code>409 Conflict</code></strong> para conflictos de estado del negocio, como intentar retirar más saldo del disponible o reservar un horario ya ocupado.</p>
<p>Fíjate en la secuencia lógica de validación: primero se intenta decodificar el texto JSON (<code>400</code> si falla); segundo se comprueba que sea un objeto con los campos y tipos correctos (<code>422</code> si falla); y tercero se consulta el estado actual del repositorio para detectar recursos ausentes (<code>404</code>) o conflictos de negocio (<code>409</code>). Seguir este orden evita falsos positivos y mantiene el código limpio.</p>
<div class="code-playground" data-filename="codigos_error_api.py">
  <textarea class="code-editor" spellcheck="false">import json

def validar_reserva(cuerpo_raw, ocupadas):
    try:
        datos = json.loads(cuerpo_raw)
    except json.decoder.JSONDecodeError:
        return 400, {"error": "JSON mal formado"}
    if not isinstance(datos, dict) or not datos.get("paciente") or not datos.get("hora"):
        return 422, {"error": "Faltan campos obligatorios: paciente y hora"}
    if datos["hora"] in ocupadas:
        return 409, {"error": f"Horario {datos['hora']} ya ocupado"}
    return 201, {"estado": "confirmada", "hora": datos["hora"]}

ocupadas = {"10:00"}
for raw in ('{roto', '{"paciente": "Sol"}', '{"paciente": "Sol", "hora": "10:00"}', '{"paciente": "Sol", "hora": "11:00"}'):
    print(raw, "->", validar_reserva(raw, ocupadas))</textarea>
</div>
<h2>3. Trampas reales con JSON y códigos HTTP</h2>
<p>Al trabajar con respuestas JSON provenientes de terceros o de clientes externos, nunca asumas que la cadena siempre será válida ni que todas las claves estarán presentes. Proteger el parseo con manejo de excepciones evita caídas inesperadas y respuestas confusas.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Dejar sin capturar <code>json.decoder.JSONDecodeError</code>:</strong> en Python 3.12, pasar <code>"{malo"</code> a <code>json.loads()</code> lanza <code>JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)</code> y tumba el manejador con un error <code>500</code> en vez de devolver <code>400 Bad Request</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Confundir <code>404</code> con <code>400</code> o devolver siempre <code>200</code> con <code>{"ok": false}</code>:</strong> si una cuenta no existe y respondes <code>200 OK</code> con un mensaje de error adentro, cualquier cliente que solo revise el código de estado creerá que la operación fue exitosa.
</div>
<div class="code-playground" data-filename="trampa_jsondecode_y_keyerror.py">
  <textarea class="code-editor" spellcheck="false">import json

for texto in ('{malo', '{"nombre": "Café"}'):
    try:
        obj = json.loads(texto)
        print("Precio:", obj["precio"])
    except json.decoder.JSONDecodeError as err:
        print("Error real JSONDecodeError:", type(err).__name__, "->", err)
    except KeyError as err:
        print("Error real KeyError por campo ausente:", type(err).__name__, "->", err)</textarea>
</div>
<p>Observa también el segundo caso del ejemplo anterior: cuando el texto sí es JSON válido (<code>{"nombre": "Café"}</code>), pero falta la clave <code>"precio"</code>, acceder directo con <code>obj["precio"]</code> dispara <code>KeyError</code>. Por eso una API bien diseñada comprueba explícitamente cada campo obligatorio antes de operar y devuelve <code>422 Unprocessable Entity</code> con un mensaje claro indicando qué campo faltó o qué regla de tipo fue incumplida, evitando que el servidor caiga con un error interno <code>500</code>.</p>
<p>Además, documentar desde el principio qué estructura JSON espera cada ruta (por ejemplo <code>{"paciente": str, "hora": str}</code>) permite que tanto quien programa el cliente móvil como quien mantiene el servidor trabajen en paralelo con la certeza de que ambos hablan exactamente el mismo contrato de datos, reduciendo errores de integración y facilitando el mantenimiento a largo plazo y evitando ambigüedades cuando nuevos desarrolladores se integran al equipo del proyecto y deben entender rápidamente cómo responde cada <span lang="en">endpoint</span> ante entradas válidas o inválidas.</p>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (Python 3.12.3, Linux/macOS/Windows, 2026-11-30):</strong> puedes validar cualquier archivo JSON desde la terminal con <code>python3 -m json.tool datos.json</code>; si el JSON es inválido imprime el mismo mensaje de <code>JSONDecodeError</code> con línea y columna.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 2.</strong> Ya tenemos el mapa exacto de códigos de <strong>Mini Banco v9</strong>: <code>200</code> al consultar cuenta existente, <code>201</code> al crear depósito o transferencia, <code>400</code> ante JSON inválido, <code>404</code> si la cuenta no existe, <code>409</code> ante saldo insuficiente y <code>422</code> ante montos negativos o campos faltantes.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Qué código HTTP describe mejor un JSON sintácticamente válido pero con <code>monto: -500</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! El JSON se pudo leer, pero incumple la regla de validación de datos."><input type="radio" name="mwebl2q1" value="a" /> <code>422 Unprocessable Entity</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: 404 significa que la ruta o recurso no existe."><input type="radio" name="mwebl2q1" value="b" /> <code>404 Not Found</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: 201 indica creación exitosa."><input type="radio" name="mwebl2q1" value="c" /> <code>201 Created</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ¿qué excepción lanza <code>json.loads</code> cuando recibe un texto que no es JSON válido?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Capturarla te permite devolver 400 Bad Request de forma controlada."><input type="radio" name="mwebl2q2" value="a" /> <code>json.decoder.JSONDecodeError</code> (subclase de <code>ValueError</code>).</label>
  <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre al acceder a una clave faltante en un diccionario."><input type="radio" name="mwebl2q2" value="b" /> <code>KeyError</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: no tiene relación con JSON."><input type="radio" name="mwebl2q2" value="c" /> <code>ZeroDivisionError</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Por qué conviene usar <code>sort_keys=True</code> en <code>json.dumps</code> dentro de una API didáctica y pruebas?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Evita falsos fallos al comparar respuestas JSON."><input type="radio" name="mwebl2q3" value="a" /> Garantiza que la cadena JSON resultante tenga siempre el mismo orden determinista de claves.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo ordena las claves alfabéticamente."><input type="radio" name="mwebl2q3" value="b" /> Cifra el contenido con contraseña.</label>
  <label class="quiz-option" data-feedback="Incorrecto: conserva exactamente la estructura JSON."><input type="radio" name="mwebl2q3" value="c" /> Convierte listas en tuplas.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Diseña URLs con sustantivos en plural y verbos HTTP estándar. (2) Usa <code>json.dumps(..., ensure_ascii=False, sort_keys=True)</code> para salidas limpias y deterministas. (3) Responde <code>400</code> por JSON roto, <code>404</code> por recurso inexistente, <code>422</code> por datos inválidos y <code>409</code> por conflicto de estado. (4) Nunca devuelvas <code>200</code> ocultando un error dentro del JSON. (5) Captura siempre <code>JSONDecodeError</code> y <code>KeyError</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 3 construirás clientes HTTP robustos probados sin red mediante transporte inyectable.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-2-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-2-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-2-3"></div>
`
  },
  {
    id: "mweb-leccion-3",
    title: "Lección 3. Consumir una API: URLs, errores y transporte inyectable",
    isSub: false,
    v: 2,
    html: `<h1>Lección 3. Consumir una API: URLs, errores y transporte inyectable</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mweb-leccion-2">JSON y diseño de API (WEB-L2)</a> y <a href="#m14-leccion-1">Excepciones (M14)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Desacoplar la lógica de un cliente HTTP de la red real usando una función de <strong>transporte inyectable</strong>.</li>
      <li>Manejar respuestas <code>200</code>, <code>404</code>, <code>500</code>, JSON corrupto y tiempos de espera simulados (<code>TimeoutError</code>).</li>
      <li>Aplicar reintentos controlados solo ante fallos transitorios sin duplicar efectos ni colgar el programa.</li>
    </ul>
  </div>
</section>
<p>Si escribes una función que consulta tarifas de un colectivo rural o el catálogo de una feria agrícola llamando directamente a internet en cada línea, tus pruebas unitarias fallarán cada vez que se corte el Wi-Fi o cambie el servidor externo. La solución profesional consiste en recibir el <strong>transporte</strong> como parámetro: una función que simula el envío HTTP y permite probar éxito, errores <code>404</code>, caídas <code>500</code>, JSON roto y <em>timeouts</em> de manera 100 % determinista.</p>
<h2>1. El patrón de transporte inyectable</h2>
<p>Imagina que tu cliente llama a <code>transporte(metodo, url, cabeceras, cuerpo, timeout=2.0)</code> y espera recibir un diccionario <code>{"estado": int, "cuerpo": str}</code> (o una excepción como <code>TimeoutError</code> o <code>OSError</code>). Al separar el <em>qué pedir y cómo interpretar</em> del <em>cómo viajar por la red</em>, el mismo código funciona tanto con respuestas simuladas en el navegador como conectado a <code>urllib.request</code> en tu computador.</p>
<p>Cuando diseñes funciones cliente, devuelve siempre una estructura predecible (por ejemplo un diccionario con clave booleana <code>"ok"</code>) en lugar de propagar excepciones crudas de red hacia la interfaz de usuario. Así quien llama a tu cliente puede mostrar un aviso amigable ante un corte temporal sin cerrar el programa.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si el transporte devuelve <code>{'estado': 200, 'cuerpo': '{roto'}</code>, ¿tu cliente debe lanzar <code>JSONDecodeError</code> sin control o devolver un error estructurado claro?</p>
</details>
<div class="code-playground" data-filename="cliente_transporte_inyectable.py">
  <textarea class="code-editor" spellcheck="false">import json
from urllib.parse import urlencode

def consultar_tarifa(origen, destino, transporte):
    url = "https://tarifas.ejemplo.cl/v1/ruta?" + urlencode({"origen": origen, "destino": destino})
    try:
        resp = transporte("GET", url, {"Accept": "application/json"}, None, timeout=2.0)
    except TimeoutError:
        return {"ok": False, "error": "timeout"}
    if resp["estado"] != 200:
        return {"ok": False, "error": f"http_{resp['estado']}"}
    try:
        datos = json.loads(resp["cuerpo"])
        return {"ok": True, "tarifa": datos["tarifa"]}
    except (json.decoder.JSONDecodeError, KeyError):
        return {"ok": False, "error": "respuesta_invalida"}

# Respuestas simuladas (sin red)
def sim_ok(m, u, h, b, timeout=2.0):
    return {"estado": 200, "cuerpo": '{"tarifa": 1800}'}
def sim_timeout(m, u, h, b, timeout=2.0):
    raise TimeoutError("tiempo agotado")

print("Respuesta simulada OK:", consultar_tarifa("Viña", "Valparaíso", sim_ok))
print("Respuesta simulada Timeout:", consultar_tarifa("Viña", "Valparaíso", sim_timeout))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Fija siempre un <code>timeout</code>:</strong> en Python local, <code>urlopen(url)</code> sin <code>timeout</code> puede quedarse colgado indefinidamente si el servidor remoto nunca responde.
</div>
<h2>2. Reintentos controlados solo ante fallos transitorios</h2>
<p>Cuando un servidor responde <code>404 Not Found</code> o <code>400 Bad Request</code>, reintentar tres veces seguidas es inútil: el recurso seguirá sin existir y solo desperdiciarás tiempo. En cambio, un fallo transitorio como <code>503 Service Unavailable</code>, <code>500</code> o un <code>TimeoutError</code> en una petición de lectura (<code>GET</code>) sí amerita un número acotado de reintentos (por ejemplo, <code>max_intentos=3</code>) antes de rendirse con un mensaje claro.</p>
<p>Recuerda no usar <code>time.sleep()</code> largo dentro de pruebas unitarias ni en código didáctico del navegador: pasa una lista o contador en el transporte simulado para verificar que el bucle reintenta exactamente las veces esperadas y se detiene apenas obtiene una respuesta <code>200</code> o un error definitivo <code>4xx</code>.</p>
<div class="code-playground" data-filename="cliente_con_reintentos.py">
  <textarea class="code-editor" spellcheck="false">import json

def pedir_con_reintentos(url, transporte, max_intentos=3):
    for intento in range(1, max_intentos + 1):
        try:
            resp = transporte("GET", url)
        except TimeoutError:
            if intento == max_intentos:
                return {"ok": False, "intentos": intento, "error": "timeout"}
            continue
        if resp["estado"] == 200:
            return {"ok": True, "intentos": intento, "datos": json.loads(resp["cuerpo"])}
        if 400 <= resp["estado"] < 500:
            return {"ok": False, "intentos": intento, "error": f"cliente_{resp['estado']}"}
        if intento == max_intentos:
            return {"ok": False, "intentos": intento, "error": f"servidor_{resp['estado']}"}

estados = iter([{"estado": 503, "cuerpo": ""}, {"estado": 200, "cuerpo": '{"ok": true}'}])
print("Reintento 503->200:", pedir_con_reintentos("/api", lambda m, u: next(estados)))
print("Error 404 sin reintentar:", pedir_con_reintentos("/api", lambda m, u: {"estado": 404, "cuerpo": ""}))</textarea>
</div>
<h2>3. Trampas reales de clientes HTTP en Python</h2>
<p>Consumir APIs en el mundo real exige desconfiar incluso de respuestas con estado <code>200</code>: el servidor remoto puede cambiar el nombre de un campo o devolver HTML de mantenimiento en lugar de JSON.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Ignorar <code>urllib.error.URLError</code> o <code>HTTPError</code> sin red:</strong> en Python local, intentar abrir una dirección sin servidor escuchando lanza <code>URLError: [Errno 111] Connection refused</code> (y en el navegador Pyodide está bloqueado por CORS/red). Además, <code>requests</code> no viene en la biblioteca estándar y no está disponible aquí.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Reintentar un <code>POST</code> ciegamente tras un timeout:</strong> si enviaste una transferencia bancaria y la respuesta tardó mucho, reintentar sin una clave de idempotencia puede cobrar dos veces al cliente.
</div>
<div class="code-playground" data-filename="trampa_keyerror_y_respuestas.py">
  <textarea class="code-editor" spellcheck="false">import json

# Ejemplo de respuesta simulada con campo ausente
resp_simulada = {"estado": 200, "cuerpo": json.dumps({"ciudad": "Valparaíso"})}
try:
    datos = json.loads(resp_simulada["cuerpo"])
    print(datos["temperatura"])
except KeyError as err:
    print("Error real KeyError por campo ausente en API:", type(err).__name__, "->", err)</textarea>
</div>
<p>Fíjate en lo limpio que resulta probar un cliente diseñado con transporte inyectable: en menos de un milisegundo puedes simular cinco escenarios distintos —respuesta <code>200</code> con datos completos, <code>200</code> con JSON truncado, <code>404</code> definitivo, caída temporal <code>503</code> seguida de recuperación y <code>TimeoutError</code>— sin levantar ningún servidor externo ni esperar segundos reales en la red.</p>
<p>Cuando lleves este mismo código a producción en tu computador, solo tendrás que escribir una pequeña función adaptadora de cinco líneas que envuelva <code>urllib.request.urlopen</code> con <code>timeout</code> y traduzca <code>HTTPError</code> o <code>URLError</code> al mismo formato de diccionario o excepción esperada por tu cliente, manteniendo intacta toda tu lógica de validación, manejo de errores y reintentos sin duplicar código en absoluto. Además, esta separación facilita probar cada escenario límite desde cualquier suite automática sin depender de servidores externos ni conexiones lentas, y te permite automatizar la validación completa de tu cliente dentro de cualquier sistema de integración continua con resultados reproducibles en cada ejecución sin depender de la disponibilidad de servidores externos.</p>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (Python 3.12.3, Linux/macOS/Windows, 2026-11-30):</strong> en un Python local con acceso a red puedes usar la biblioteca estándar así:<br>
  <code>python3 -c "import urllib.request; print(urllib.request.urlopen('https://httpbin.org/get', timeout=5).status)"</code> → imprime <code>200</code> (nota: la disponibilidad y datos de cualquier servicio externo pueden cambiar con el tiempo).
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 3.</strong> Gracias a este patrón, más adelante podrás escribir un cliente o batería de pruebas para <strong>Mini Banco v9</strong> que llame directamente a <code>manejar(solicitud, repo)</code> como transporte en memoria sin levantar ningún puerto TCP.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué inyectar una función <code>transporte</code> en un cliente HTTP mejora la calidad de las pruebas?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Desacopla tu lógica de negocio de la red física."><input type="radio" name="mwebl3q1" value="a" /> Permite probar éxito, 404, 500, JSON corrupto y timeouts de forma determinista sin depender de internet.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es una técnica de diseño de software."><input type="radio" name="mwebl3q1" value="b" /> Aumenta la velocidad del Wi-Fi.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el cliente sigue parseando y validando el JSON."><input type="radio" name="mwebl3q1" value="c" /> Elimina la necesidad de usar <code>json.loads</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M14: ante un error <code>404 Not Found</code> en un cliente <code>GET</code>, ¿qué debe hacer la lógica de reintentos?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Solo se reintentan fallos transitorios (5xx o timeouts en lecturas)."><input type="radio" name="mwebl3q2" value="a" /> Detenerse de inmediato sin reintentar, porque es un error definitivo del recurso solicitado.</label>
  <label class="quiz-option" data-feedback="Incorrecto: desperdicia recursos y no cambiará el 404."><input type="radio" name="mwebl3q2" value="b" /> Reintentar 10 veces seguidas.</label>
  <label class="quiz-option" data-feedback="Incorrecto: silenciar errores oculta el problema."><input type="radio" name="mwebl3q2" value="c" /> Capturar el error con <code>except: pass</code> y devolver <code>None</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Cuál librería HTTP viene incluida en la biblioteca estándar de Python 3.12 (a diferencia de <code>requests</code>)?</p>
  <label class="quiz-option" data-feedback="¡Exacto! requests es una librería externa de terceros."><input type="radio" name="mwebl3q3" value="a" /> <code>urllib.request</code> y <code>urllib.parse</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: Flask es un framework externo de servidor."><input type="radio" name="mwebl3q3" value="b" /> <code>flask</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: FastAPI también es externo."><input type="radio" name="mwebl3q3" value="c" /> <code>fastapi</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Recibe una función <code>transporte</code> inyectable para probar clientes sin red. (2) Valida el código de estado antes de parsear JSON y captura <code>JSONDecodeError</code> y <code>KeyError</code>. (3) Reintenta solo fallos transitorios (<code>5xx</code>, <code>TimeoutError</code> en <code>GET</code>) con límite máximo. (4) No reintentes errores <code>4xx</code> ni operaciones de escritura no idempotentes. (5) En Python local usa <code>urllib.request.urlopen(..., timeout=...)</code>.<br>
  <strong>Qué sigue:</strong> en la Lección 4 pasarás al otro lado del mostrador para construir tu propio enrutador y una aplicación WSGI como función pura.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-3-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-3-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-3-3"></div>
`
  },
  {
    id: "mweb-leccion-4",
    title: "Lección 4. Construir una API: enrutador mínimo y WSGI como función pura",
    isSub: false,
    v: 2,
    html: `<h1>Lección 4. Construir una API: enrutador mínimo y WSGI como función pura</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mweb-leccion-3">Consumir una API (WEB-L3)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Implementar un enrutador limpio que extraiga parámetros de ruta como <code>/cuentas/{id}</code> sin depender de cadenas fijas.</li>
      <li>Validar entradas y cuerpos JSON devolviendo <code>400</code>, <code>404</code> y <code>422</code> sin modificar el estado ante errores.</li>
      <li>Comprender la interfaz estándar <strong>WSGI</strong> (<code>app(environ, start_response)</code>) probándola con <code>wsgiref.util</code> en memoria.</li>
    </ul>
  </div>
</section>
<p>Del lado del servidor, una aplicación web no es magia: es una función que recibe una solicitud, decide qué manejador corresponde según el método y la ruta, valida los datos de entrada, consulta o actualiza un repositorio y construye una respuesta JSON. En Python existe además un estándar oficial llamado <strong>WSGI</strong> (<em>Web Server Gateway Interface</em>) que permite probar aplicaciones web reales llamándolas con un simple diccionario <code>environ</code>.</p>
<h2>1. Enrutador con parámetros de ruta y validación</h2>
<p>Si escribes <code>if ruta == "/cuentas/CL-01":</code>, tu API solo servirá para una única cuenta escrita a mano. En lugar de eso, divide la ruta por barras (<code>segmentos = ruta.strip("/").split("/")</code>) o usa patrones con <code>re</code> para extraer el parámetro dinámico <code>id</code> en <code>/cuentas/{id}</code> y <code>/cuentas/{id}/depositos</code>. Luego, valida el cuerpo JSON antes de tocar el repositorio: si falta un campo o el monto es inválido, responde <code>422</code> dejando el repositorio intacto.</p>
<p>Trabajar con segmentos limpios también te permite distinguir fácilmente entre una ruta que no existe (<code>404</code>) y una ruta válida cuyo método HTTP no corresponde o cuyo cuerpo trae datos erróneos. Mantener esa separación clara desde el primer borrador evita enredos cuando tu API crece de dos rutas a veinte.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si llega <code>POST /feria/P-01/stock</code> con cuerpo <code>{"cantidad": -5}</code>, ¿debe cambiar el stock guardado antes o después de validar que <code>cantidad &gt; 0</code>?</p>
</details>
<div class="code-playground" data-filename="enrutador_minimo_puro.py">
  <textarea class="code-editor" spellcheck="false">import json

def manejar_feria(solicitud, catalogo):
    metodo = solicitud.get("metodo", "GET").upper()
    partes = [p for p in solicitud.get("ruta", "").strip("/").split("/") if p]

    if metodo == "GET" and len(partes) == 2 and partes[0] == "productos":
        pid = partes[1]
        if pid not in catalogo:
            return {"estado": 404, "cuerpo": json.dumps({"error": "No existe"}, sort_keys=True)}
        return {"estado": 200, "cuerpo": json.dumps(catalogo[pid], ensure_ascii=False, sort_keys=True)}

    return {"estado": 404, "cuerpo": json.dumps({"error": "Ruta no encontrada"}, sort_keys=True)}

cat = {"P-01": {"id": "P-01", "nombre": "Palta Hass", "precio": 3500}}
print(manejar_feria({"metodo": "GET", "ruta": "/productos/P-01"}, cat))
print(manejar_feria({"metodo": "GET", "ruta": "/productos/P-99"}, cat))</textarea>
</div>
<h2>2. La interfaz WSGI como función pura</h2>
<p>El estándar <strong>WSGI</strong> de Python define cualquier aplicación web como una función <code>aplicacion(environ, start_response)</code>: <code>environ</code> es un diccionario con <code>REQUEST_METHOD</code> y <code>PATH_INFO</code> (que puedes inicializar fácilmente con <code>wsgiref.util.setup_testing_defaults(environ)</code>), y <code>start_response(estado_str, lista_cabeceras)</code> registra el código y las cabeceras mientras la función retorna una lista de bytes UTF-8.</p>
<div class="code-playground" data-filename="wsgi_funcion_pura.py">
  <textarea class="code-editor" spellcheck="false">import json
import wsgiref.util

def app_wsgi(environ, start_response):
    metodo = environ.get("REQUEST_METHOD", "GET")
    ruta = environ.get("PATH_INFO", "/")
    if metodo == "GET" and ruta == "/salud":
        cuerpo = json.dumps({"estado": "ok"}, sort_keys=True).encode("utf-8")
        start_response("200 OK", [("Content-Type", "application/json; charset=utf-8")])
        return [cuerpo]
    cuerpo = json.dumps({"error": "No encontrado"}, sort_keys=True).encode("utf-8")
    start_response("404 Not Found", [("Content-Type", "application/json; charset=utf-8")])
    return [cuerpo]

env = {}
wsgiref.util.setup_testing_defaults(env)
env["REQUEST_METHOD"] = "GET"
env["PATH_INFO"] = "/salud"
captura = {}
def start_resp(st, headers):
    captura["estado"], captura["headers"] = st, headers

salida = b"".join(app_wsgi(env, start_resp)).decode("utf-8")
print("WSGI estado:", captura["estado"], "| cuerpo:", salida)</textarea>
</div>
<div class="callout callout-info">
  <strong>Solo lectura — Cómo se ve esto en frameworks reales (Flask / FastAPI):</strong> no se ejecuta aquí; para probarlo instala <code>flask</code> o <code>fastapi</code> en tu computador local. En la práctica, los frameworks automatizan el enrutamiento y la validación que acabas de construir a mano:<br>
  <code># Flask: @app.get("/cuentas/&lt;cid&gt;") def ver_cuenta(cid): ...</code><br>
  <code># FastAPI: @app.get("/cuentas/{cid}") def ver_cuenta(cid: str): ...</code>
</div>
<h2>3. Trampas reales al construir APIs</h2>
<p>Dos fallos frecuentes al programar servidores desde cero son modificar datos antes de completar todas las comprobaciones y olvidar la codificación binaria que exige WSGI al responder.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Mutar el repositorio antes de validar todo el cuerpo:</strong> si descuentas stock o saldo y luego descubres que faltaba otro campo o que el destino no existía, dejas los datos corruptos a mitad de camino. Valida primero todas las entradas y usa transacciones atómicas como viste en <a href="#mdb-proyecto-minibanco-v7">Mini Banco v7</a>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Retornar <code>str</code> en WSGI en lugar de <code>bytes</code>:</strong> el estándar WSGI exige que el cuerpo devuelto sea un iterable de <code>bytes</code> (usando <code>.encode("utf-8")</code>), no un <code>str</code> plano.
</div>
<div class="code-playground" data-filename="trampa_mutacion_antes_validar.py">
  <textarea class="code-editor" spellcheck="false"># Comparación: validar primero vs mutar antes
saldo = 5000
def retirar_seguro(s, monto):
    if not isinstance(monto, int) or monto <= 0:
        return 422, s
    if monto > s:
        return 409, s
    return 201, s - monto

print("Entrada -100 ->", retirar_seguro(saldo, -100))
print("Sobregiro 9000 ->", retirar_seguro(saldo, 9000))</textarea>
</div>
<p>Observa cómo la función <code>retirar_seguro</code> del ejemplo anterior aplica el principio de validación temprana: rechaza montos negativos o no enteros con <code>422</code> y saldos insuficientes con <code>409</code>, devolviendo en ambos casos el saldo original sin alterarlo. Esta disciplina de no mutar el estado hasta haber superado todas las comprobaciones es la base de la confiabilidad en cualquier <span lang="en">backend</span>.</p>
<p>Por otra parte, comprender WSGI te quita el misterio de encima: cuando más adelante instales Flask o Django en tu computador, verás que por debajo siguen recibiendo un diccionario de entorno similar y devolviendo un estado, cabeceras y cuerpo en bytes UTF-8. Haber construido un enrutador puro y una app WSGI mínima te da criterio técnico para entender qué ocurre realmente detrás de cada decorador y cómo depurar cabeceras, rutas o códigos HTTP en cualquier proyecto web futuro. Recuerda además documentar qué códigos devuelve cada ruta y mantener tus funciones pequeñas y fáciles de leer para que cualquier miembro del equipo pueda extenderlas con nuevas rutas o reglas de validación sin romper las existentes ni introducir efectos secundarios inesperados en el repositorio compartido ni romper los contratos acordados con los clientes de tu API en producción.</p>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (Python 3.12.3, Linux/macOS/Windows, 2026-11-30):</strong> con <code>wsgiref.simple_server.make_server("127.0.0.1", 8000, app_wsgi).serve_forever()</code> puedes servir la misma función WSGI anterior en el puerto 8000 de tu máquina sin instalar nada externo.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 4.</strong> El núcleo de <strong>Mini Banco v9</strong> usará exactamente este enrutador de segmentos para despachar <code>GET /cuentas/{id}</code>, <code>POST /cuentas/{id}/depositos</code> y <code>POST /transferencias</code>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué un enrutador debe extraer parámetros de ruta (como <code>/cuentas/{id}</code>) en lugar de comparar cadenas fijas?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Escala a miles de cuentas sin duplicar condicionales."><input type="radio" name="mwebl4q1" value="a" /> Porque permite atender cualquier identificador de recurso con una única regla limpia.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es por diseño general del enrutamiento."><input type="radio" name="mwebl4q1" value="b" /> Porque Python prohíbe usar <code>==</code> con strings.</label>
  <label class="quiz-option" data-feedback="Incorrecto: solo afecta cómo se identifican rutas y parámetros."><input type="radio" name="mwebl4q1" value="c" /> Para acelerar <code>json.dumps</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso MDB: ¿qué debes garantizar antes de modificar el estado del repositorio en un <code>POST</code>?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita estados inconsistentes ante peticiones erróneas."><input type="radio" name="mwebl4q2" value="a" /> Validar que el JSON sea válido y cumpla todas las reglas de negocio; si falla, el repositorio no debe cambiar nada.</label>
  <label class="quiz-option" data-feedback="Incorrecto: corrompería los datos si la validación falla."><input type="radio" name="mwebl4q2" value="b" /> Guardar primero y validar después.</label>
  <label class="quiz-option" data-feedback="Incorrecto: los errores de validación deben devolver 400, 409 o 422."><input type="radio" name="mwebl4q2" value="c" /> Devolver siempre <code>200 OK</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. En el estándar WSGI de Python, ¿qué tipo de dato debe entregar la función aplicación al servidor?</p>
  <label class="quiz-option" data-feedback="¡Exacto! WSGI trabaja con bytes codificados."><input type="radio" name="mwebl4q3" value="a" /> Un iterable de objetos <code>bytes</code> (por ejemplo <code>[texto.encode('utf-8')]</code>).</label>
  <label class="quiz-option" data-feedback="Incorrecto: debe serializarse y codificarse en bytes."><input type="radio" name="mwebl4q3" value="b" /> Un diccionario de Python sin serializar.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el estado y cabeceras se pasan a start_response."><input type="radio" name="mwebl4q3" value="c" /> Un entero con el código HTTP únicamente.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Extrae parámetros de ruta por segmentos o expresiones regulares en vez de cadenas fijas. (2) Valida JSON y reglas de negocio antes de mutar el repositorio. (3) Responde <code>400</code>, <code>404</code>, <code>409</code> o <code>422</code> con precisión. (4) WSGI (<code>wsgiref.util</code>) permite probar aplicaciones web puras con diccionarios en memoria. (5) Frameworks como Flask o FastAPI automatizan estas mismas piezas.<br>
  <strong>Qué sigue:</strong> en la Lección 5 aplicarás reglas esenciales de seguridad para APIs: tokens, secretos, límites y prevención de inyecciones.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-4-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-4-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-4-3"></div>
`
  },
  {
    id: "mweb-leccion-5",
    title: "Lección 5. Seguridad básica en APIs: tokens, secretos y validación",
    isSub: false,
    v: 2,
    html: `<h1>Lección 5. Seguridad básica en APIs: tokens, secretos y validación</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mweb-leccion-4">Construir una API (WEB-L4)</a> y <a href="#mauto-leccion-1">Variables de entorno (AUTO-L1)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Mantener secretos y tokens fuera del código fuente usando variables de entorno y valores claramente ficticios en ejemplos.</li>
      <li>Implementar autenticación conceptual por cabecera <code>Authorization: Bearer ...</code> devolviendo <code>401 Unauthorized</code> cuando falla.</li>
      <li>Prevenir ejecución de código (nunca usar <code>eval</code>/<code>exec</code>), inyección en rutas/parámetros y ataques por cuerpos gigantes.</li>
    </ul>
  </div>
</section>
<p>Publicar una API sin reglas básicas de seguridad es como dejar la caja registradora de una tienda abierta en la vereda. Cualquier dato que llega en una petición HTTP —la ruta, los parámetros de consulta, las cabeceras o el cuerpo JSON— proviene del exterior y <strong>nunca debe recibir confianza ciega</strong>. En esta lección aprenderás las defensas mínimas obligatorias para cualquier API.</p>
<h2>1. Nunca confiar en la entrada y secretos fuera del código</h2>
<p>Primera regla: jamás escribas contraseñas o tokens reales dentro de tu código fuente ni los subas a Git; léelos desde <code>os.environ</code> como viste en <a href="#mauto-leccion-1">Automatización L1</a>, y en pruebas usa tokens ficticios explícitos como <code>"tok-demo-seguro"</code>. Segunda regla: valida el tamaño máximo del cuerpo (<code>len(cuerpo_raw) &gt; max_bytes</code> → <code>413 Payload Too Large</code>) antes de llamar a <code>json.loads</code>, para evitar que un cliente envíe gigabytes de basura para agotar la memoria.</p>
<p>Tercera regla: jamás uses <code>eval()</code> ni <code>exec()</code> para interpretar un cuerpo JSON o parámetros de ruta, ya que permitiría a un atacante ejecutar código Python arbitrario en tu servidor. Usa siempre <code>json.loads()</code> y comparaciones estrictas de tipos. Asimismo, al leer cabeceras como <code>Authorization</code>, normaliza los nombres a minúsculas porque HTTP trata los nombres de cabecera sin distinguir mayúsculas.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si un cliente envía <code>Authorization: Bearer clave-mala</code> en lugar del token esperado <code>tok-demo-seguro</code>, ¿qué código HTTP corresponde devolver antes de ejecutar la operación?</p>
</details>
<div class="code-playground" data-filename="seguridad_token_y_tamano.py">
  <textarea class="code-editor" spellcheck="false">import hmac
import json

def verificar_peticion(solicitud, token_esperado="tok-demo-seguro", max_bytes=4096):
    cabs = {k.lower(): v for k, v in solicitud.get("cabeceras", {}).items()}
    auth = cabs.get("authorization", "")
    esperado = f"Bearer {token_esperado}"
    if not hmac.compare_digest(auth, esperado):
        return 401, {"error": "No autorizado"}

    raw = solicitud.get("cuerpo", "")
    if len(raw.encode("utf-8")) > max_bytes:
        return 413, {"error": "Cuerpo demasiado grande"}

    try:
        datos = json.loads(raw) if raw else {}
    except json.decoder.JSONDecodeError:
        return 400, {"error": "JSON invalido"}
    return 200, {"ok": True, "datos": datos}

print("Sin token:", verificar_peticion({"cabeceras": {}, "cuerpo": "{}"}))
print("Token OK: ", verificar_peticion({"cabeceras": {"Authorization": "Bearer tok-demo-seguro"}, "cuerpo": '{"x": 1}'}))
print("Gigante:  ", verificar_peticion({"cabeceras": {"Authorization": "Bearer tok-demo-seguro"}, "cuerpo": "a" * 5000}))</textarea>
</div>
<div class="callout callout-tip">
  <strong>Usa <code>hmac.compare_digest</code> para tokens:</strong> compara cadenas en tiempo constante y evita filtraciones por tiempo de respuesta.
</div>
<h2>2. Inyección en rutas y parámetros de archivo</h2>
<p>¿Qué pasa si un parámetro de ruta viene como <code>"../../etc/passwd"</code> o <code>"CL-01; DROP TABLE"</code>? Si concatenas ese parámetro directamente a una ruta de archivo o a una consulta SQL, abres la puerta a ataques de <em>path traversal</em> o inyección SQL. Valida siempre los identificadores contra un patrón seguro (por ejemplo solo letras, números y guiones) y usa consultas SQL parametrizadas con <code>?</code> como aprendiste en <a href="#mdb-leccion-3">Bases de datos L3</a>.</p>
<div class="code-playground" data-filename="validacion_identificador_ruta.py">
  <textarea class="code-editor" spellcheck="false">import re

PATRON_ID = re.compile(r"^[A-Za-z0-9_-]{2,20}$")

def es_id_seguro(valor):
    return bool(PATRON_ID.match(valor))

for cand in ("CL-01", "P_204", "../secreto", "CL-01; DROP TABLE"):
    print(f"{cand!r:22} -> seguro={es_id_seguro(cand)}")</textarea>
</div>
<h2>3. Trampas reales de seguridad en APIs</h2>
<p>Incluso una API pequeña puede sufrir vulnerabilidades graves si confía en funciones dinámicas o expone detalles internos en sus respuestas de error.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Usar <code>eval()</code> sobre el cuerpo recibido:</strong> en Python 3.12, si un cliente envía <code>"__import__('os').listdir('.')"</code> y llamas a <code>eval(cuerpo)</code>, el servidor ejecuta código arbitrario; usa exclusivamente <code>json.loads()</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Devolver el detalle interno de la excepción o el token esperado en el error <code>401</code>:</strong> nunca incluyas trazas completas (<em>tracebacks</em>) ni el secreto esperado en la respuesta JSON al cliente; devuelve un mensaje genérico como <code>{"error": "No autorizado"}</code>.
</div>
<div class="code-playground" data-filename="trampa_eval_vs_jsonloads.py">
  <textarea class="code-editor" spellcheck="false">import json

entrada_peligrosa = "__import__('math').sqrt(16)"
try:
    json.loads(entrada_peligrosa)
except json.decoder.JSONDecodeError as err:
    print("json.loads rechaza codigo Python:", type(err).__name__)</textarea>
</div>
<p>En el ejemplo anterior queda claro por qué <code>json.loads()</code> es una barrera de seguridad indispensable: mientras <code>eval()</code> ejecutaría cualquier expresión Python oculta dentro de la cadena recibida, <code>json.loads()</code> únicamente reconoce tipos pasivos de datos (objetos, listas, cadenas, números, booleanos y <code>null</code>) y rechaza de inmediato cualquier código ejecutable lanzando <code>JSONDecodeError</code>.</p>
<p>Combina siempre esa defensa con cuatro hábitos constantes en tus proyectos web: autentica antes de enrutar, limita el tamaño máximo del cuerpo entrante para evitar consumo excesivo de memoria, valida todo identificador de ruta contra una lista blanca de caracteres permitidos y nunca devuelvas detalles internos de excepciones ni tokens esperados en las respuestas de error. Con estas prácticas simples, tu API protege la integridad de los datos incluso frente a clientes maliciosos o peticiones defectuosas enviadas por error desde aplicaciones externas. Nunca olvides que la validación de entrada, el uso exclusivo de <code>json.loads()</code> y el resguardo de secretos en variables de entorno son obligatorios desde el primer día de desarrollo, no un adorno opcional para el final del proyecto. Al aplicar estas cuatro barreras de forma sistemática, reduces drásticamente la superficie de ataque de cualquier servicio web que publiques, manteniendo a salvo los datos de tus usuarios frente a entradas malintencionadas o descuidos frecuentes al construir formularios y peticiones HTTP desde clientes externos.</p>
<div class="callout callout-info">
  <strong>Ejecútalo en tu computador (Python 3.12.3, Linux/macOS/Windows, 2026-11-30):</strong> en producción real, define el token en la terminal con <code>export API_TOKEN="mi-secreto-largo"</code> (Linux/macOS) o <code>$env:API_TOKEN="mi-secreto-largo"</code> (PowerShell) y léelo con <code>os.environ["API_TOKEN"]</code>.
</div>
<div class="callout callout-info">
  <strong>Mini banco: paso 5.</strong> Con verificación de token Bearer conceptual (<code>401</code>), límites de tamaño, validación de identificadores y cero <code>eval()</code>, ya tienes todas las piezas para construir la API completa de <strong>Mini Banco v9</strong>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué nunca debes usar <code>eval()</code> para convertir el cuerpo de una petición HTTP en diccionario?</p>
  <label class="quiz-option" data-feedback="¡Exacto! json.loads() solo parsea datos JSON sin ejecutar código."><input type="radio" name="mwebl5q1" value="a" /> Porque ejecuta código Python arbitrario enviado por el atacante; debes usar <code>json.loads()</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el problema crítico es la ejecución remota de código."><input type="radio" name="mwebl5q1" value="b" /> Porque <code>eval()</code> no acepta números enteros.</label>
  <label class="quiz-option" data-feedback="Incorrecto: corre localmente y es muy peligroso sobre entradas externas."><input type="radio" name="mwebl5q1" value="c" /> Porque <code>eval()</code> requiere conexión a internet.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso AUTO-L1: ¿dónde deben almacenarse los tokens o contraseñas reales de una API?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Evita filtrar credenciales al compartir o subir el código."><input type="radio" name="mwebl5q2" value="a" /> En variables de entorno (<code>os.environ</code>) o gestores de secretos, nunca escritos en el código fuente.</label>
  <label class="quiz-option" data-feedback="Incorrecto: quedaría expuesta en el repositorio."><input type="radio" name="mwebl5q2" value="b" /> En una variable global al inicio de <code>app.py</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: jamás se deben exponer secretos en respuestas."><input type="radio" name="mwebl5q2" value="c" /> Dentro de los mensajes de error <code>401</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué código HTTP corresponde devolver cuando falta o es inválido el token en <code>Authorization: Bearer ...</code>?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Indica que la petición carece de credenciales válidas."><input type="radio" name="mwebl5q3" value="a" /> <code>401 Unauthorized</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: permitiría o fingiría acceso exitoso."><input type="radio" name="mwebl5q3" value="b" /> <code>200 OK</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: 404 oculta el problema de autenticación."><input type="radio" name="mwebl5q3" value="c" /> <code>404 Not Found</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Nunca confíes en entradas externas: valida tipos, rangos y formatos. (2) Mantén los secretos fuera del código fuente usando <code>os.environ</code>. (3) Valida el token Bearer devolviendo <code>401</code> ante fallo sin filtrar pistas. (4) Limita el tamaño del cuerpo (<code>413</code>) y valida identificadores contra inyección. (5) Usa siempre <code>json.loads()</code> y jamás <code>eval()</code> o <code>exec()</code>.<br>
  <strong>Qué sigue:</strong> revisa la tabla maestra en el <strong>Resumen de la Ruta Web y APIs</strong> y construye la API completa de <strong>Mini Banco v9</strong>.
</div>
<h2>Práctica</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-5-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-5-2"></div>
`
  },
  {
    id: "mweb-resumen",
    title: "Resumen de la Ruta: Web y APIs",
    isSub: false,
    html: `<h1>Resumen de la Ruta: Web y APIs en Python</h1>
<p>En esta ruta opcional aprendiste cómo funciona HTTP por dentro, cómo diseñar contratos JSON limpios y cómo probar tanto clientes como servidores en memoria sin depender de la red real ni de librerías externas.</p>
<h2>Tabla maestra: situación en la API → código de estado HTTP</h2>
<table class="summary-table">
  <thead><tr><th scope="col">Situación</th><th scope="col">Código HTTP</th><th scope="col">Qué debe hacer tu API o cliente</th></tr></thead>
  <tbody>
    <tr><td>Consulta exitosa (<code>GET</code>)</td><td><code>200 OK</code></td><td>Devolver el JSON del recurso con <code>Content-Type: application/json; charset=utf-8</code>.</td></tr>
    <tr><td>Recurso creado (<code>POST</code> válido)</td><td><code>201 Created</code></td><td>Confirmar la creación o movimiento con el nuevo estado serializado.</td></tr>
    <tr><td>JSON sintácticamente roto</td><td><code>400 Bad Request</code></td><td>Capturar <code>JSONDecodeError</code> sin tocar el repositorio.</td></tr>
    <tr><td>Token ausente o inválido</td><td><code>401 Unauthorized</code></td><td>Rechazar antes de ejecutar lógica usando <code>hmac.compare_digest</code>.</td></tr>
    <tr><td>Ruta o recurso inexistente</td><td><code>404 Not Found</code></td><td>Informar que el identificador o ruta no existe sin crear nada.</td></tr>
    <tr><td>Conflicto de negocio (ej. sobregiro o cupo ocupado)</td><td><code>409 Conflict</code></td><td>Revertir o abortar la operación dejando intacto el saldo o estado previo.</td></tr>
    <tr><td>Cuerpo excede límite permitido</td><td><code>413 Payload Too Large</code></td><td>Rechazar antes de parsear el JSON para proteger la memoria.</td></tr>
    <tr><td>JSON válido pero campos faltantes o tipos/valores inválidos</td><td><code>422 Unprocessable Entity</code></td><td>Validar esquema y reglas antes de escribir en el repositorio.</td></tr>
    <tr><td>Error interno inesperado o caída remota</td><td><code>500</code> / <code>503</code></td><td>El cliente puede reintentar solo peticiones <code>GET</code> de forma acotada.</td></tr>
  </tbody>
</table>
<h2>Principios de arquitectura para pruebas deterministas sin red</h2>
<p>Para probar clientes HTTP sin depender de internet ni exponer credenciales, inyecta siempre una función de transporte que devuelva respuestas predefinidas (<code>200</code>, <code>404</code>, <code>500</code>, JSON roto o <code>TimeoutError</code>) y construye tus URLs exclusivamente con <code>urllib.parse.urlencode</code> y <code>quote</code>.</p>
<p>Del lado del servidor, modela tu API como una función pura <code>manejar(solicitud, repo)</code> o una función WSGI compatible con <code>wsgiref.util</code>. Valida primero la autenticación, el tamaño del cuerpo, el formato JSON y las reglas de dominio antes de mutar el repositorio, y serializa las respuestas con <code>sort_keys=True</code> para garantizar determinismo total.</p>
<h2>Lista de verificación antes de pasar a Mini Banco v9</h2>
<ul>
  <li>Ningún módulo o prueba usa <code>eval()</code>, <code>exec()</code> ni concatena parámetros de URL a mano.</li>
  <li>Toda petición de escritura inválida (<code>400</code>, <code>401</code>, <code>409</code>, <code>422</code>) deja el estado del repositorio exactamente igual que antes.</li>
  <li>Cualquier ejemplo de servidor con puerto (<code>http.server</code>, Flask, FastAPI) o llamada a red real está claramente separado como referencia de ejecución local en tu computador con Python 3.12.</li>
</ul>
<p>Al dominar estos principios puedes diseñar, probar y mantener APIs limpias y seguras en cualquier <span lang="en">framework</span> moderno, conservando siempre una separación clara entre la capa HTTP, la validación de entradas y el repositorio de persistencia.</p>
<p>Recuerda además que probar tus clientes con transporte inyectable y tus <span lang="en">endpoints</span> con funciones puras te permite verificar cada código de estado (<code>200</code>, <code>201</code>, <code>400</code>, <code>401</code>, <code>404</code>, <code>409</code>, <code>413</code>, <code>422</code>) en milisegundos sin depender de redes externas ni exponer secretos reales en tu repositorio.</p>
`
  },
  {
    id: "mweb-proyecto-minibanco-v9",
    title: "Proyecto: Mini Banco v9 — API HTTP conceptual sobre JSON y SQLite",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto: Mini Banco v9 — API HTTP conceptual sobre JSON y SQLite</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 50 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#mauto-proyecto-minibanco-v8">Mini Banco v8 (AUTO)</a>, <a href="#mdb-proyecto-minibanco-v7">Mini Banco v7 (MDB)</a> y <a href="#mweb-leccion-5">Seguridad en APIs (WEB-L5)</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Exponer el núcleo de Mini Banco v7/v8 mediante una función pura <code>manejar(solicitud, repo, token_esperado=...)</code> sin red real.</li>
      <li>Enrutar <code>GET /cuentas/{id}</code>, <code>POST /cuentas/{id}/depositos</code> y <code>POST /transferencias</code> devolviendo <code>200</code>, <code>201</code>, <code>400</code>, <code>401</code>, <code>404</code>, <code>409</code> y <code>422</code>.</li>
      <li>Verificar comportamiento idéntico tanto con repositorio en memoria/JSON como con <code>RepositorioSQLite</code> de v7.</li>
    </ul>
  </div>
</section>
<p>En <a href="#mdb-proyecto-minibanco-v7">Mini Banco v7</a> dotaste a tu banco de persistencia relacional con SQLite y en <a href="#mauto-proyecto-minibanco-v8">Mini Banco v8</a> lo operaste desde la terminal con <code>argparse</code>. En <strong>Mini Banco v9</strong> darás el último paso de arquitectura: exponer ese mismo repositorio intercambiable como una <strong>API HTTP JSON</strong> pura, probada en memoria sin servidores reales ni librerías externas.</p>
<h2>1. Contrato de rutas, códigos HTTP y compatibilidad v7/v8 → v9</h2>
<p>Nuestra función principal <code>manejar(solicitud, repo, token_esperado="tok-demo-seguro")</code> recibe un diccionario <code>{"metodo", "ruta", "cabeceras", "cuerpo"}</code> y nunca toca los nombres públicos ni las reglas de negocio de v7/v8. Primero valida la cabecera <code>Authorization: Bearer &lt;token&gt;</code> (<code>401</code> si falla); luego enruta por segmentos de ruta y valida JSON y esquema antes de invocar al repositorio:</p>
<ul>
  <li><strong>Etapa 1 (Guiada):</strong> construir el despachador de <code>GET /cuentas/{id}</code> y <code>POST /cuentas/{id}/depositos</code> con autenticación conceptual <code>401</code>, <code>404</code>, <code>400</code> y <code>422</code>.</li>
  <li><strong>Etapa 2 (Aplicada):</strong> implementar <code>POST /transferencias</code> validando <code>origen</code>, <code>destino</code> y <code>monto</code>, devolviendo <code>201</code> en éxito, <code>409</code> ante saldo insuficiente sin alterar saldos, y <code>422</code> ante entrada mal formada.</li>
  <li><strong>Etapa 3 (Reto):</strong> integrar la API completa de Mini Banco v9 y comprobar resultados idénticos con repositorio JSON/Memoria y con <code>RepositorioSQLite</code>.</li>
</ul>
<p>Esta arquitectura por capas demuestra el valor real del desacoplamiento: tanto la CLI de v8 como la API de v9 reutilizan exactamente los mismos métodos del repositorio sin duplicar consultas SQL ni reglas contables.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si envías <code>POST /transferencias</code> con <code>monto: 99999</code> cuando la cuenta origen solo tiene <code>5000</code>, ¿qué código HTTP devuelve la API y qué ocurre con ambos saldos?</p>
</details>
<h2>2. Demostración integrada sobre repositorio en memoria y SQLite</h2>
<div class="code-playground" data-filename="minibanco_v9_api_demo.py">
  <textarea class="code-editor" spellcheck="false">import hmac
import json
import sqlite3

class RepoMem:
    def __init__(self):
        self.c = {}
    def registrar(self, cid, titular, saldo):
        self.c[cid] = {"id": cid, "titular": titular, "saldo": saldo}
    def obtener(self, cid):
        if cid not in self.c:
            raise KeyError(cid)
        return dict(self.c[cid])
    def depositar(self, cid, monto):
        if not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            raise ValueError("Monto invalido")
        if cid not in self.c:
            raise KeyError(cid)
        self.c[cid]["saldo"] += monto
    def transferir(self, orig, dest, monto):
        if orig == dest or not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            raise ValueError("Transferencia invalida")
        if orig not in self.c or dest not in self.c:
            raise KeyError("Cuenta inexistente")
        if self.c[orig]["saldo"] < monto:
            raise RuntimeError("Saldo insuficiente")
        self.c[orig]["saldo"] -= monto
        self.c[dest]["saldo"] += monto

def resp_json(estado, datos):
    return {
        "estado": estado,
        "cabeceras": {"Content-Type": "application/json; charset=utf-8"},
        "cuerpo": json.dumps(datos, ensure_ascii=False, sort_keys=True),
    }

def manejar(solicitud, repo, token_esperado="tok-demo-seguro"):
    cabs = {k.lower(): v for k, v in solicitud.get("cabeceras", {}).items()}
    if not hmac.compare_digest(cabs.get("authorization", ""), f"Bearer {token_esperado}"):
        return resp_json(401, {"error": "No autorizado"})

    metodo = solicitud.get("metodo", "GET").upper()
    partes = [p for p in solicitud.get("ruta", "").strip("/").split("/") if p]

    if metodo == "GET" and len(partes) == 2 and partes[0] == "cuentas":
        try:
            return resp_json(200, repo.obtener(partes[1]))
        except KeyError:
            return resp_json(404, {"error": "Cuenta no encontrada"})

    if metodo == "POST" and len(partes) == 3 and partes[0] == "cuentas" and partes[2] == "depositos":
        try:
            datos = json.loads(solicitud.get("cuerpo", ""))
        except json.decoder.JSONDecodeError:
            return resp_json(400, {"error": "JSON mal formado"})
        monto = datos.get("monto") if isinstance(datos, dict) else None
        if not isinstance(monto, int) or isinstance(monto, bool) or monto <= 0:
            return resp_json(422, {"error": "Monto debe ser entero positivo"})
        try:
            repo.depositar(partes[1], monto)
            return resp_json(201, repo.obtener(partes[1]))
        except KeyError:
            return resp_json(404, {"error": "Cuenta no encontrada"})

    return resp_json(404, {"error": "Ruta no encontrada"})

repo = RepoMem()
repo.registrar("CL-01", "Camila", 10000)
hdrs = {"Authorization": "Bearer tok-demo-seguro"}
print("GET 200 ->", manejar({"metodo": "GET", "ruta": "/cuentas/CL-01", "cabeceras": hdrs}, repo))
print("POST 201 ->", manejar({"metodo": "POST", "ruta": "/cuentas/CL-01/depositos", "cabeceras": hdrs, "cuerpo": '{"monto": 2500}'}, repo))
print("401 ->", manejar({"metodo": "GET", "ruta": "/cuentas/CL-01", "cabeceras": {}}, repo)["estado"])</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 1 — Aceptar booleanos como si fueran enteros en JSON (<code>isinstance(True, int)</code>):</strong> en Python, <code>True</code> y <code>False</code> heredan de <code>int</code>; si un cliente envía <code>{"monto": true}</code>, <code>isinstance(monto, int)</code> devuelve <code>True</code> a menos que compruebes también <code>not isinstance(monto, bool)</code>.
</div>
<h2>3. Atomicidad en transferencias y respuesta 409 vs 422</h2>
<p>Cuando implementes <code>POST /transferencias</code>, separa estrictamente dos tipos de fallo: si el JSON viene mal formado devuelve <code>400</code>; si falta <code>origen</code>, <code>destino</code> o <code>monto</code>, si <code>origen == destino</code> o si <code>monto &lt;= 0</code>, devuelve <code>422</code>; si alguna de las cuentas no existe, devuelve <code>404</code>; y si todo el formato es válido pero el saldo de origen no alcanza, devuelve <code>409 Conflict</code> asegurando que ni origen ni destino cambien su saldo.</p>
<div class="code-playground" data-filename="minibanco_v9_409_vs_422.py">
  <textarea class="code-editor" spellcheck="false">import json

def validar_transferencia_basica(raw):
    try:
        d = json.loads(raw)
    except json.decoder.JSONDecodeError:
        return 400
    if not isinstance(d, dict):
        return 422
    m = d.get("monto")
    if not d.get("origen") or not d.get("destino") or d["origen"] == d["destino"]:
        return 422
    if not isinstance(m, int) or isinstance(m, bool) or m <= 0:
        return 422
    return 200

for caso in ('{mal', '{"origen": "A", "destino": "A", "monto": 100}', '{"origen": "A", "destino": "B", "monto": true}', '{"origen": "A", "destino": "B", "monto": 500}'):
    print(caso, "->", validar_transferencia_basica(caso))</textarea>
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Responder <code>409</code> o <code>422</code> después de descontar el saldo en origen:</strong> si primero restas en la cuenta origen y luego falla el crédito o la validación, el dinero desaparece. Ejecuta siempre la transferencia dentro de una transacción atómica (<code>with con:</code> en SQLite).
</div>
<div class="code-playground" data-filename="minibanco_v9_sqlite_paridad.py">
  <textarea class="code-editor" spellcheck="false">import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE c (id TEXT PRIMARY KEY, saldo INTEGER NOT NULL CHECK(saldo >= 0))")
con.executemany("INSERT INTO c VALUES (?, ?)", [("A", 5000), ("B", 2000)])
con.commit()
try:
    with con:
        con.execute("UPDATE c SET saldo = saldo - 9000 WHERE id = 'A'")
except sqlite3.IntegrityError:
    print("Rollback SQLite OK -> A sigue con:", con.execute("SELECT saldo FROM c WHERE id='A'").fetchone()[0])
con.close()</textarea>
</div>
<p>En el fragmento de arriba puedes ver cómo SQLite garantiza la atomicidad en una sola línea: cuando la actualización intenta dejar un saldo negativo y viola la restricción <code>CHECK(saldo &gt;= 0)</code>, la excepción <code>sqlite3.IntegrityError</code> activa el rollback automático del bloque <code>with con:</code>. Al capturar ese fallo en <code>manejar()</code>, nuestra API responde limpiamente <code>409 Conflict</code> con la certeza de que la base de datos quedó intacta.</p>
<p>De igual modo, en las tres etapas siguientes irás construyendo la API paso a paso: primero el despachador de cuentas y depósitos con autenticación conceptual <code>401</code>; luego el endpoint de transferencias con validación estricta de tipos y manejo de conflictos <code>409</code> frente a errores de esquema <code>422</code>; y finalmente la verificación cruzada demostrando que tanto el repositorio en memoria/JSON como el repositorio SQLite producen exactamente las mismas respuestas JSON y códigos de estado HTTP. De este modo cierras el recorrido completo de Mini Banco desde variables y listas hasta persistencia SQL, CLI profesional y API web verificable sin dependencias externas. Cuando decidas llevar este sistema a un servidor real en tu computador, solo tendrás que conectar la función <code>manejar</code> a un servidor WSGI o traducir sus tres rutas a un framework como Flask o FastAPI, conservando intactas todas tus pruebas y reglas de negocio. Así compruebas en la práctica cómo una arquitectura limpia separa claramente la capa de transporte HTTP, la validación de contratos JSON y el motor de persistencia intercambiable entre memoria y SQLite, logrando un código fácil de mantener, auditar y evolucionar en equipo sin sacrificar claridad ni cobertura de pruebas automatizadas sobre ambos motores de almacenamiento disponibles en todo el libro con una sola interfaz limpia y verificable.</p>
<h2>Etapas del proyecto Mini Banco v9</h2>
<div class="exercise-mount" data-exercise-id="ej-mweb-mb-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-mb-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mweb-mb-3"></div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué debemos comprobar <code>not isinstance(monto, bool)</code> al validar montos JSON en Python?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Evita que un booleano sea aceptado como monto válido."><input type="radio" name="mwebmbq1" value="a" /> Porque en Python <code>bool</code> es subclase de <code>int</code> y <code>true</code> pasaría como <code>1</code> si no se excluye.</label>
  <label class="quiz-option" data-feedback="Incorrecto: json.loads distingue 1 de true."><input type="radio" name="mwebmbq1" value="b" /> Porque <code>json.loads</code> convierte todos los enteros en booleanos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es una validación previa en Python."><input type="radio" name="mwebmbq1" value="c" /> Para que SQLite ignore la cláusula <code>CHECK</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso MDB: ¿qué garantiza que un fallo <code>409 Conflict</code> en <code>POST /transferencias</code> sobre SQLite deje ambos saldos intactos?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Preserva la atomicidad de v7 en la API v9."><input type="radio" name="mwebmbq2" value="a" /> Ejecutar débito y crédito dentro de una transacción <code>with con:</code> que hace rollback automático ante excepción.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el rollback depende del manejo transaccional."><input type="radio" name="mwebmbq2" value="b" /> Imprimir el error por <code>stdout</code>.</label>
  <label class="quiz-option" data-feedback="Incorrecto: las restricciones protegen la integridad."><input type="radio" name="mwebmbq2" value="c" /> Desactivar las claves primarias.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué cambiaría al llevar Mini Banco v9 a un servidor real con un framework como FastAPI o Flask en tu computador?</p>
  <label class="quiz-option" data-feedback="¡Exacto! La lógica de negocio y el repositorio permanecen desacoplados."><input type="radio" name="mwebmbq3" value="a" /> El framework recibiría las conexiones TCP reales, enrutaría automáticamente y validaría esquemas, manteniendo intacto el repositorio de v7/v8.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el repositorio SQLite se reutiliza tal cual."><input type="radio" name="mwebmbq3" value="b" /> Tendrías que reescribir todas las tablas SQLite.</label>
  <label class="quiz-option" data-feedback="Incorrecto: HTTP sigue usando los mismos códigos de estado."><input type="radio" name="mwebmbq3" value="c" /> Desaparecerían los códigos <code>404</code> y <code>409</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Checklist de autoevaluación (Mini Banco v9):</strong><br>
  ☐ Valida <code>Authorization: Bearer ...</code> devolviendo <code>401</code> antes de procesar rutas.<br>
  ☐ Despacha <code>GET /cuentas/{id}</code>, <code>POST /cuentas/{id}/depositos</code> y <code>POST /transferencias</code> con <code>200</code>/<code>201</code>.<br>
  ☐ Distingue <code>400</code> (JSON roto), <code>404</code> (cuenta inexistente), <code>409</code> (saldo insuficiente sin mutar) y <code>422</code> (esquema o monto inválido).<br>
  ☐ Funciona de manera idéntica sobre repositorio Memoria/JSON y <code>RepositorioSQLite</code>.<br>
  <strong>Qué sigue:</strong> en tu computador (Python 3.12), puedes envolver esta misma función <code>manejar</code> dentro de un servidor WSGI local o migrar los endpoints a un framework real como Flask o FastAPI leyendo el token secreto desde variables de entorno y usando HTTPS en producción.
</div>
`
  },
];
