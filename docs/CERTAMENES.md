# Certámenes de módulo de Python

Cada módulo de M1 a M18 y las rutas `mauto`, `mdatos`, `mdb`, `mweb` y `mportafolio` tendrán un certamen al final: dos problemas originales en 90 minutos, tres oportunidades y aprobación con más de 55 de 100 puntos. Se conservan los exámenes acumulativos de `mexam`, su historial y sus claves de almacenamiento.

## Recorrido de evaluación en Python

- **M0.** Su única actividad de evaluación es el diagnóstico inicial, ubicado dentro del propio módulo. M0 no incorpora ejercicios de preparación ni certamen.
- **M1–M18 y rutas opcionales.** Tras la última lección aparece «Preparación del certamen». El orden es repaso rápido de verificación, ejercicio breve, repaso frecuente, cuestionario de práctica con preguntas de verdadero o falso y otros formatos del examen, y un ejercicio práctico de Python. A continuación aparece «Certamen del módulo».
- **Cierre del módulo.** Terminar la última lección deja visible el tramo de preparación. El módulo figura como completado al aprobar su certamen con más de 55 puntos. El progreso de las lecciones y el estado del certamen se muestran por separado.
- **Menú.** En C6 se retira la carpeta «Evaluación, Diagnóstico y Repaso» del índice de Python. El diagnóstico queda en M0 y el repaso espaciado conserva su acceso independiente. Se preservan las rutas de los exámenes acumulativos y su historial.

## Diseño aprobado

La pantalla en curso sigue el boceto aprobado. Usa una columna central, fondo en tono papel, títulos serif, código monoespaciado y el acento del tema para el problema seleccionado y las acciones principales. La cabecera reúne «Guardado», «Tiempo restante» y «Entregar», con el reloj arriba a la derecha. En pantallas estrechas, los controles se reordenan sin perder su orden de lectura y el editor y la terminal conservan un ancho útil.

Debajo de «Certamen 1 · Variables», las pestañas «Problema 1» y «Problema 2» permiten alternar por teclado y mantener el código de ambos. Cada problema presenta un título, contexto, requisitos numerados y un ejemplo de entrada y salida en dos columnas. Sigue el editor Python con «Ejecutar» y, debajo, la terminal. Un diagrama SVG local solo se añade si aclara el enunciado. El ejercicio de consumo de agua del boceto ilustra la disposición. Los dos ejercicios del piloto se redactan en C7.

## Flujo

1. **Preparación.** «¿Estás listo?» lista cada lección y ejercicio con su estado en texto y una marca visual. Los pendientes enlazan al contenido correspondiente. La elegibilidad usa el progreso real de Python y los IDs de lección y ejercicio del manifiesto. El propio certamen queda fuera de ese conjunto. `CERTAMEN_REQUISITOS` exige por defecto todas las lecciones completadas y todos los ejercicios resueltos. Un texto visible explica por qué «Rendir certamen» está deshabilitado.
2. **Inicio.** Al cumplir los requisitos, se ven las tres oportunidades, el contador de intentos usados y la nota y fecha de los anteriores. «Rendir certamen» abre «Solo tienes 3 oportunidades. ¿Seguro?» y luego «Última confirmación: ¿estás seguro?». Ambos diálogos retienen el foco, cancelan con Escape y devuelven el foco al control de origen. El intento se registra tras la segunda confirmación. La transición a pantalla completa dura aproximadamente dos segundos y se omite con `prefers-reduced-motion`.
3. **Resolución.** Cada problema sugiere 45 minutos. El alumno puede alternar entre ambos durante los 90 minutos. «Ejecutar» reutiliza el editor y `PyBook.runPythonCode` para mostrar salida, errores y tiempo de ejecución. El contador emplea `role="timer"` y una región viva separada anuncia solo los umbrales de 30, 10, 5 y 1 minutos. En esta pantalla quedan fuera pistas, soluciones, pruebas y veredictos.
4. **Entrega.** «Entregar» pide confirmación. A las 00:00 se entrega automáticamente aunque el diálogo esté abierto. Ambos caminos usan la misma operación por ID de intento y el mismo código congelado. La calificación guarda el resultado y muestra el puntaje por problema, nota total, condición de aprobación y las soluciones comentadas. En el historial quedan la fecha y la nota.
5. **Reanudación.** Si existe un intento en curso para el módulo, se retoma con sus borradores y su hora de término original. Si venció, se entrega al volver, con el último código guardado. Si se usaron las tres oportunidades, queda disponible el historial.

## Datos y persistencia

| Dato | Contrato |
| --- | --- |
| Contenido | `data/certamenes/<moduleId>.js`, una fuente editable por módulo que usa `export default` con un objeto JSON: `{moduleId, titulo, duracion: 90, problemas}`. Cada problema incluye `titulo`, `enunciado_html_seguro`, `imagenSvg` opcional, `codigoInicial`, `testsOcultos` y `solucionReferencia`. Cada caso declara `tipo` (`normal` o `borde`), `inputs` como lista de textos y `expectedOutput` como texto. |
| Registro | `CERTAMEN_ATTEMPTS` en `js/storage.js`, clave `pybook_certamen_v1`, grupo `progress`, exportable. El valor es un objeto con listas de intentos indexadas por `moduleId`. |
| Intento | `{id, inicio, fin_absoluto, estado, codigos, puntajes, total, entrega_iniciada?}`. Las fechas son milisegundos desde Unix epoch y los arreglos siguen el orden de los problemas. Con `estado: "en_curso"`, `puntajes` y `total` son `null`. Con `estado: "entregado"`, `puntajes` contiene dos números de 0 a 50 y `total` es su suma. Cada módulo puede tener hasta tres intentos y uno en curso. |
| Migración y respaldo | La versión de esquema pasa de 1 a 2 al registrar la clave. Los respaldos anteriores siguen siendo válidos. La validación rechaza un registro de certámenes corrupto y lo avisa, sin reemplazarlo en silencio. |

El tiempo restante se calcula desde `fin_absoluto` al montar la pantalla, al recuperar el foco y en cada actualización del reloj. Los borradores se guardan cada pocos segundos, al cambiar de problema y antes de una entrega manual válida. La interfaz indica si falla el guardado.

En una sesión activa, la confirmación, el reloj y la reanudación comparten una guarda por ID para evitar entregas concurrentes. Antes de ejecutar una sola batería por problema, la entrega guarda el código congelado en `codigos` junto con una marca persistente de entrega iniciada. Si se interrumpe la calificación, al volver se reanuda con ese código sin habilitar los editores ni consumir otro intento. El registro pasa a `entregado` al guardar el resultado. Un fallo de infraestructura queda distinguido de una respuesta incorrecta. Si el navegador se cierra entre la ejecución y el guardado de resultados, la siguiente sesión puede necesitar repetir la calificación del mismo intento congelado. C4–C5 deben comprobar ese caso y la apertura simultánea en dos pestañas.

## Contenido y calificación

### Problemas largos y realistas

Cada sesión tiene dos problemas originales. Como hipótesis de calibración, se destinan 35 minutos al primero, 45 al segundo y 10 a revisar bordes y formato. Los tiempos deben contrastarse con estudiantes que ya completaron los módulos pertinentes.

1. Vincular cada problema a una destreza del módulo y explicitar qué recursos anteriores requiere.
2. Plantear una sola situación con requisitos que interactúan. El estudiante debe decidir qué conservar, cómo transformar los datos y cómo verificar el resultado.
3. Especificar tipos, límites, orden, duplicados, empates y formato exacto cuando sean relevantes. Incluir un ejemplo trabajado y al menos un borde que el alumno pueda reproducir.
4. Probar la solución de referencia y también variantes incorrectas verosímiles. Un caso debe detectar un error de razonamiento, una regla omitida o un límite incorrecto.

La separación de requisitos, ejemplos y pruebas toma como referencia los [problem sets de CS50P](https://cs50.harvard.edu/python/psets/) y su [práctica de probar implementaciones deliberadamente incorrectas](https://cs50.harvard.edu/python/psets/5/test_fuel/). El contenido de estos certámenes es original.

Al reemplazar problemas, el archivo guarda el número de `revision` y los problemas anteriores bajo `revisiones`. Los intentos iniciados sin número retoman la revisión 1. La calificación y las soluciones de referencia se resuelven con la misma revisión que el alumno rindió.

- El primer problema combina varias reglas del módulo. El segundo añade estados, restricciones o una etapa de consolidación. La revisión editorial contrasta los requisitos con las lecciones del módulo y sus prerrequisitos. El validador comprueba el esquema y las pruebas en Python comprueban las soluciones de referencia.
- Cada problema incluye al menos cinco casos ocultos, con casos normales y de borde. Los normales aportan el 70 % del puntaje del problema, y los de borde el 30 %. Cada grupo reparte su peso entre sus casos. El estilo no puntúa.
- La propuesta distribuye el total por igual entre ambos problemas. Se conserva la precisión al calcular si se superaron 55 puntos. De 50 a 55, inclusive, el resultado es «Repechaje» y el alumno puede volver a rendir si le quedan intentos. Desde 95 se distingue «Excelente» y a los 100 se muestra «Puntaje perfecto».

## Seguridad y funcionamiento sin conexión

Los textos dinámicos se asignan con `textContent`. El HTML del enunciado y el SVG opcional son contenido local controlado, validados antes de publicarse y renderizados mediante elementos permitidos. El código, el respaldo importado y la salida de Python se manejan como datos. La ejecución usa el Worker de Pyodide y sus límites de tiempo. Se conserva la CSP y se prueban teclado, foco, anuncios y movimiento reducido.

En un sitio estático y sin servidor, una persona con acceso a DevTools puede inspeccionar recursos, cambiar el almacenamiento o ajustar el reloj de su dispositivo. «Oculto» significa que la interfaz reserva las pruebas y soluciones hasta la entrega. El resultado sirve como evaluación autónoma y carece de garantías de supervisión institucional.

El Service Worker incluye el motor y el contenido local. Las pruebas offline comprueban que el entorno Pyodide ya preparado, junto con sus recursos requeridos, permite comenzar, reanudar y calificar sin red. Una primera visita sin conexión requiere que la instalación previa haya terminado. C6 comprueba también navegación, búsqueda, sitemap y respaldo.

## Fases

| Fase | Entrega |
| --- | --- |
| C1 | Diseño, flujo, datos y límites descritos en este documento. |
| C2 | Clave, migración, esquema y validador integrado en `npm test`. |
| C3 | Checklist, intentos y doble confirmación, con pruebas de la lógica de acceso. |
| C4 | Transición, reloj absoluto, guardado, reanudación y vencimiento. |
| C5 | Calificación, soluciones e historial. |
| C6 | Integración, accesibilidad, funcionamiento offline y recorrido completo con Playwright. |
| C7 | Piloto de M1 con dos problemas. Revisión del usuario antes de ampliar. |
| C8+ | Módulos restantes, uno por commit tras aprobar el piloto. |

Cada fase se valida con `npm run build && npm test` y se publica con un commit `certamen-Cn: descripción` en `mejoras-ia`.

## Controles de Optimización

C1–C7 mantienen los 45 minutos previstos y dos formas con los mismos puntajes,
tipos de respuesta y niveles de dificultad. Cada forma incluye un ítem de
comprensión, un encargo de creación con rúbrica y al menos dos ítems avanzados
de cuatro. Los encargos piden formular una variante, por ejemplo agregar una
reserva, admitir déficit penalizado o justificar una comprobación de
conectividad diferente. La respuesta escrita se contrasta con la pauta.

La precisión numérica se comprueba con tolerancia. Cuando se solicita análisis
complementario, el sistema conserva la explicación para revisión y el puntaje
automático corresponde al resultado numérico. La equivalencia A/B se revisa
por estructura, con calibración empírica pendiente.

En las formas rápidas, un resultado numérico incorrecto obtiene cero. El
crédito parcial se mantiene para evidencias concretas, como conservar el
objetivo, las cotas correctas o los términos de balance. Cada alternativa que
conserva ese crédito enlaza un criterio de la pauta. El banco sigue evaluando
las cuatro alternativas como correctas o incorrectas.

El modo de desarrollo genera una instancia numérica nueva por semilla en cada
control, incluido C7. La verificación reproduce al menos cuatro semillas por
control y comprueba los resultados con HiGHS. Las dos formas rápidas siguen
teniendo sus preguntas de referencia. Se vigilan las medias de primera
alternativa, alternativa más larga y azar en cuatro familias de semillas.

Para la revisión del simulacro, cada apartado tiene anclas de 0 %, 50 % y
100 %. Antes de marcar dos evidencias binarias, el estudiante confirma que
comparó su texto con las tres respuestas ancla. El informe conserva los
criterios elegidos. Esta autoevaluación orienta el repaso y requiere
corrección independiente si se usa para acreditar dominio.
