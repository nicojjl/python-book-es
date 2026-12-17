# Protocolo de piloto de Optimización

## Participantes y sesiones

Recluta de seis a nueve personas. Forma tres grupos de dos o tres según una
breve tarea inicial. El grupo principiante ha estudiado álgebra elemental y
aún no ha formulado un problema de optimización. El grupo de reconocimiento
resuelve un ejemplo conocido y explica con dificultad qué cambia ante una
condición nueva. El grupo avanzado formula y comprueba un problema nuevo.
Usa estos perfiles para comparar necesidades de estudio, sin presentar la
clasificación a los participantes como un diagnóstico personal.

Distribuye las personas entre A y B dentro de cada perfil. Toma notas con
códigos anónimos como P01. Explica qué observarás, pide permiso para
registrar las respuestas y permite interrumpir la sesión. Registra únicamente
tiempo y respuestas bajo el código, sin nombres, correos ni grabaciones.

| Sesión | Recorrido | Qué se registra |
| --- | --- | --- |
| Diagnóstico | O0 y un problema que pide explicar una restricción. | Punto de partida, errores y ayudas. |
| Semana 11 | Lectura O8-2, caso de capacidad del hub, preparación de C5 y control cronometrado. | Tiempo por actividad y por control, modelo por nodo, bloqueo antes de calcular. |
| Semana 15 | O11-1 y O11-2, reconstrucción de un residuo, inicio de P3. | Tiempo de lectura y práctica separados, decisión ante un dato no válido. |
| Semana 16 | O12-1 y un cambio de capacidad en el caso telemático. | Costo marginal, supuesto que limita la recomendación y ayudas. |
| Semana 17 | O12-2, C7 y contraste con anclas del simulacro. | Calidad de defensa, tiempo de control y desacuerdo entre evaluadores. |

Mide la lectura desde que se abre la clase hasta que la persona indica que
puede comenzar el problema. Separa el tiempo de práctica y el tiempo del
control. Si se agotan los 45 minutos, registra 45 y anota que se agotó el
tiempo. En el simulacro puedes medir el bloque completo de 90 minutos o
medir un solo problema y registrar esa decisión.

## Guion para la persona moderadora

1. «Resuelve como estudiarías por tu cuenta. Di en voz alta qué estás intentando comprobar y por qué. Puedes pensar en silencio cuando lo necesites».
2. Si hay un silencio prolongado, pregunta «¿Qué estás mirando ahora?». Esa pregunta neutral no cuenta como ayuda.
3. Ante un bloqueo persistente anota dónde se detuvo. Si pide ayuda, ofrece primero reencuadre, luego siguiente paso, y registra cada intervención. No muestres la solución durante la fase cronometrada.
4. Tras entregar, pregunta «¿Qué cambió con la segunda condición?» y «¿Qué verificarías antes de usar el resultado?». Pide comparar con las anclas después de que dos evaluadores hayan puntuado de forma independiente una muestra de respuestas.
5. Cierra con una pregunta de reflexión y registra qué elemento del curso ayudó o estorbó. Distingue el comentario de la observación.

## Escalas y hoja de registro

- **Autonomía.** Número de ayudas por actividad y proporción de actividades terminadas con cero ayudas. Una incidencia permite registrar «abandono», «tiempo excedido» o «bloqueo».
- **Explicación.** 0 si no justifica. 1 si nombra una regla. 2 si aplica la regla con datos del caso. 3 si además distingue supuestos y verifica la consecuencia.
- **Tiempo.** Minutos observados por clase, tarea y control. Usa una fila para lectura y otra para práctica. Reporta mediana y muestra para cada actividad y perfil.
- **Ítems.** Dificultad como media de puntos sobre el máximo. Discriminación como correlación de Pearson entre la puntuación del ítem y el promedio del resto, calculada solo para personas que completaron esa forma. Con menos de seis personas por forma la discriminación se deja sin estimar. Las celdas sin observar deben quedar sin fila y no equivalen a cero.
- **Consistencia de corrección.** Compara la nota de los dos evaluadores sin revelar quién escribió la respuesta. Registra discrepancias y ejemplos que justifiquen ajustes de pauta.

Copia las [hojas de sesiones](../optimizacion/piloto/sesiones.csv) y
[respuestas](../optimizacion/piloto/respuestas.csv) para recoger datos. Usa
una forma identificable como C5-A o CF-B para evitar mezclar evaluaciones.
Ejecuta `python tools/analizar-piloto-optimizacion.py sesiones.csv respuestas.csv`.
El script emite JSON y deja sin estimar correlaciones cuando falta muestra
o una de las puntuaciones carece de variación.
