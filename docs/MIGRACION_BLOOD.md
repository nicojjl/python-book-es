# Migración a Blood · misiones

Blood 0.0.22 (pre-alpha, compilador bf91a928). La migración se centra en componentes internos y requiere medir el costo completo, incluidos carga, preparación y transferencia de memoria. Las pruebas de comportamiento existente se conservan.

| Misión | Objetivo | Estado |
| --- | --- | --- |
| B01 | Compilador, primera biblioteca WASM, prueba diferencial y medición inicial | ✅ |
| B02 | Acelerar distancia de edición de Speaking y verificar alineación | ✅ |
| B03 | Evaluar búsqueda e índices con texto real del libro | ✅ |
| B04 | Verificar productos, pivoteo y algoritmos de optimización | ✅ Evaluación y PL/PLE bidimensional |
| B05 | Verificación exacta de asignación, tours y transporte | ✅ |
| B06 | Comparar el PL bidimensional con HiGHS y verificar certificados | ✅ |
| B07 | Verificación independiente de ponderaciones y categorías de certámenes | ✅ |
| B08 | Acelerar selección de tarjetas de Anki conservando FSRS | ✅ |
| B09 | Integrar los componentes que mejoren el rendimiento con pruebas de paridad y recuperación | ✅ Speaking, PL2/PLE2 y Anki activos |
| B10 | Verificar CSP, operación offline, móvil y suite completa | ⚠️ 36 referencias visuales anteriores pendientes |

## B01 · evidencia reproducible

- Compilador oficial de Windows v0.0.22, SHA-256 del ZIP: 52292dd17861f8f33edab7b8f395e52487d184c5da01c6e2392d2cb2132cfbff.
- `npm run build:blood`: compila con Blood 0.0.22 para wasm32-unknown. Define `BLOOD_COMPILER` si el ejecutable no está en PATH.
- `npm run test:blood`: prueba 1.000 matrices y valida que el módulo no requiera importaciones del host. Se ejecuta en la suite principal sin instalar el compilador en CI.
- `npm run bench:blood`: cinco mediciones, mediana de 10.000 productos para 100 filas y 20 variables. Windows/Node local: JavaScript 20,46 ms; Blood 74,00 ms, incluyendo copia de datos; módulo 3.195 bytes. El núcleo funciona, pero el producto matricial actual tiene mejor rendimiento en JavaScript para esta carga.
- El compilador nativo de Windows requiere bibliotecas del SDK/MSVC que no están disponibles en esta máquina. El compilador cruzado WASM funciona con LLVM instalado. La prueba diferencial ejecuta el binario compilado directamente en Node.
- La biblioteca se conserva como experimento reproducible y aún no se carga desde la página. Las siguientes misiones deben identificar una mejora real antes de cambiar una ruta activa.


## B02 · Speaking

- Núcleo de distancia de edición UTF-16, con memoria reutilizada y límite de 256 unidades por entrada.
- En el libro, la puntuación usa Blood después de cargarlo en segundo plano. Entradas fuera del límite, fallo de carga o excepción usan el cálculo anterior. Páginas independientes conservan la política actual de seguridad.
- Bench local Node de 64.000 comparaciones (mediana de cinco): JavaScript 152,15 ms, Blood 15,54 ms. Incluye copias de cadenas. Aceleración del núcleo ≈9,8×, sin medición equivalente de latencia total de reconocimiento de voz.
- Módulo 3.332 bytes; se incluye con su adaptador en la lista de recursos offline de Inglés.
- 2.064 pares diferenciales, puntuación completa de ejemplo, entrada larga y recuperación. Suite Speaking (64 pruebas unitarias más simulaciones A1–C2) y dos pruebas Chromium de carga y fallo, aprobadas.


## B03 · Buscador

- Se implementó ranking de título, encabezado y contenido en Blood con búsqueda de subcadenas UTF-16 y tabla de saltos.
- Paridad con JavaScript en 113 consultas al índice real, de 531 entradas. El binario no requiere importaciones del host.
- Mediana por consulta (ranking, sin construir fragmentos): JavaScript 1,188 ms y Blood 1,540 ms. Preparación Blood 8,17 ms y 4.869 bytes de binario, más una copia del índice de aproximadamente 5,7 MB en memoria.
- No se activa esta alternativa en el worker: aumentaría tanto la latencia como la memoria medida. Se documenta el resultado para futuras versiones del compilador.


## B04/B06 · PL exacto de dos variables

- La ruta oficial O11 resuelve con Blood los modelos lineales de dos variables, coeficientes enteros acotados, restricciones no negativas y región acotada. Calcula un vértice y un par de restricciones que certifican la optimalidad. El anfitrión verifica factibilidad y la igualdad primal-dual usando BigInt antes de publicar el resultado.
- Los problemas fuera del dominio, enteros, no acotados e infactibles van a HiGHS. El mismo fallback se utiliza si falta WASM o no se obtiene un certificado válido.
- Evidencia: 1.000 PL comparados con enumeración independiente en JavaScript y 250 comparados con SciPy 1.15.3/HiGHS. Pruebas de Optimización, service worker y tres recorridos Chromium aprobados. La ruta de ejemplo produce −560 sin pedir el runtime Python; la suite original continúa probando SciPy y operación offline.
- Los tableaux didácticos usan pasos precalculados. HiGHS sigue resolviendo los modelos generales de pivoteo y ramificación.

## B04 · PLE bidimensional

- Extensión de la ruta O11 a variables ambas enteras con las mismas restricciones de tamaño y acotación. Blood enumera una variable y calcula el extremo factible de la segunda. JavaScript comprueba la factibilidad y la cota de todas las alternativas de la primera variable. Los modelos mixtos o fuera del dominio usan HiGHS.
- 500 instancias contrastadas con búsqueda exhaustiva y 150 con SciPy/HiGHS MILP; los cuatro recorridos de Chromium pasaron. El ejemplo entero del laboratorio obtiene −11 con Blood.


## B08 · Anki

- La selección de tarjeta compara vencimientos y prioridad de aprendizaje, repaso y nuevas en una pasada en Blood. Mantiene el orden original en empates, límites diarios, estado almacenado y el algoritmo FSRS existente. Cuando el módulo no está disponible o un dato requiere el comportamiento anterior, se usa JavaScript.
- 500 mazos simulados contrastados con el planificador previo. Suite Anki y cuatro recorridos Chromium aprobados.
- Mediana de cinco rondas de 1.000 selecciones, incluyendo preparación de estados: con 100 tarjetas, JavaScript 5,42 ms y Blood 1,96 ms; con 850, 52,93 ms y 16,77 ms. Son tiempos del selector, sin incluir almacenamiento ni audio.


## B05 · Grafos y transporte

- Blood calcula una asignación rectangular o cuadrada pequeña, admite arcos prohibidos y comprueba conectividad de tours mediante sucesores. El transporte 2×2 se verifica con ofertas máximas, demanda exacta y capacidades de arco.
- 250 asignaciones simuladas y cuatro matrices de banco/controles, tres casos de tour, 250 transportes simulados y seis modelos de banco/controles contrastados con métodos exhaustivos independientes.
- Las visualizaciones actuales operan sobre ejemplos pequeños y no necesitan descargar otro motor. Estas funciones refuerzan la verificación reproducible; HiGHS sigue resolviendo las instancias generales.

## B07 · Certámenes

- Oráculo Blood de ponderaciones normal/borde, fallo obligatorio y categorías de aprobación. `test:blood` ejecuta el juez JavaScript real con 1.936 combinaciones y contrasta 10.001 puntajes, incluyendo los cortes 50, 55, 95 y 100.
- El runtime Python domina el costo de entrega. La ponderación es aritmética constante, por lo que este módulo aporta una comprobación independiente en CI y conserva el flujo de calificación existente.

## B10 · Validación final

- Diez recorridos Chromium específicos de Speaking, Anki, Optimización y las clases piloto aprobados.
- La ejecución completa inicial de Chromium obtuvo 175 aprobados y 37 fallos. Un fallo funcional de O1-1 se corrigió comprobando ambos textos alternativos; su recorrido dirigido ya pasa.
- Los otros 36 fallos son referencias visuales que tienen exactamente los mismos nombres de fallos en el commit anterior a Blood (fd7d0a9). No se modificaron las capturas de referencia ni sus tolerancias.
- Se actualizaron el índice de búsqueda, los enlaces internos de M2-L1, los encabezados accesibles de tablas y la referencia de contenido de M2-L1.