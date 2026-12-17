# Auditoría adversarial de Optimización

**Estado de cierre: pendiente de validación.** La auditoría automatizada
cubre **29 clases × 12 criterios**. El [resultado por clase](optimizacion-auditoria-por-clase.json)
contiene los puntajes y evidencia reproducible. Un valor `null` indica
que falta evidencia específica. Los testigos aritméticos comprueban propiedades
de los modelos; el juicio sobre una respuesta abierta sigue siendo humano.

Ejecuta `node tools/audit-optimizacion.mjs --check`,
`python tools/verify-optimizacion.py` y el conjunto de Chromium de Optimización
para reproducir las comprobaciones. Los resultados de aprendizajes reales
requieren [el piloto con participantes](OPTIMIZACION_PILOTO.md).

## Recorrido por perfil

| Semanas | Principiante | Estudiante que memoriza patrones | Estudiante avanzado |
| --- | --- | --- | --- |
| 1–3 | Empieza con el diagnóstico sin nota y la explicación matricial. La transición de verificar un punto a construir una región factible en O2 requiere práctica autónoma. | Se enfrenta a cambios de orden por intento y debe formular en C1. Puede ensayar el formato rápido después de repasar el banco. | Puede comparar vértices con HiGHS y explicar por qué aparecen óptimos alternativos. Queda por ampliar la interpretación de certificados. |
| 4–7 | Debe seguir un pivote en O3 y trabajar P1 antes de su entrega. La carga aumenta al combinar un control y el proyecto. | Puede memorizar el procedimiento de simplex y aun equivocarse ante degeneración o pérdidas de factibilidad por redondeo. Las variantes ayudan a detectar esa diferencia. | Puede comparar relajación y solución entera, justificar poda y medir el efecto del escenario modificado en P1. |
| 8–11 | Practica propagación y luego pasa de transporte de dos etapas a balances en hubs. La semana 11 concentra el cierre de P2. Parte de la preparación se adelantó a la semana 10. | Una respuesta que conserva totales globales puede ocultar un desbalance por nodo. P2 pide comprobar los balances y cambiar el escenario. | Puede probar las instancias escaladas y las entradas inconsistentes de P2. Falta una pauta de rendimiento y sensibilidad a escala intermedia. |
| 12–14 | La asignación sirve de puente para distinguir costo mínimo de conectividad en el viajante. Dispón de una práctica espaciada entre C6 y O10. | La regla de grado uno produce soluciones que parecen correctas. El contraejemplo con dos subciclos obliga a probar conectividad. | Puede formular la eliminación de subciclos y comparar modelos. El curso no mide el costo computacional de esas formulaciones. |
| 15–17 | El salto a MILP, auditoría y defensa escrita es el más exigente para quien nunca programó. Las introducciones a SciPy y el laboratorio ayudan, pero falta medir cuánta guía necesita. | Puede marcar evidencias que su texto no contiene. Las anclas y la comparación previa mejoran la pauta, pero la revisión independiente sigue siendo necesaria para acreditar dominio. | Puede resolver el MILP, comprobar la solución y defender supuestos. Falta contrastar su defensa con una segunda corrección independiente. |

## Puntajes

Escala de 0 a 5. El 4 requiere evidencia reproducible suficiente para estudiar con autonomía en esa dimensión. El 5 requiere además validación representativa con personas o revisión independiente.

| Dimensión | Puntaje | Evidencia y límite |
| --- | ---: | --- |
| Precedencia | 4 | El catálogo enlaza prerrequisitos y evaluaciones. La secuencia semanal valida hitos de proyectos y ubica los temas requeridos antes de C6 y C7. |
| Objetivos medibles | 4 | Las 29 clases declaran condición, acción y criterio, asociados con las prácticas de la matriz curricular. |
| Ejemplos resueltos | 4 | El verificador comprueba los 87 casos de las 29 secuencias. |
| Retroalimentación diagnóstica | 4 | Hay 480 vínculos de error en alternativas del banco y controles. Cinco clases del piloto conservan la explicación de error local en lugar del enlace en ese bloque. |
| Práctica espaciada | 3 | El repaso genera variantes para los 29 objetivos y programa controles a 7 y 21 días. Falta observar retención con personas. |
| Autenticidad de la evaluación | 3 | Los tres proyectos, siete controles y el simulacro exigen desarrollo o validación. En las 14 formas rápidas, las mejores medias de los bots quedan bajo 40. El simulacro contrasta texto con anclas y dos criterios binarios por apartado. La autoevaluación aún depende de quien responde. |
| Solidez matemática | 4 | El verificador cubre numéricamente 149 de 169 ítems. Los 20 cualitativos tienen testigos exactos y aceptan variantes justificadas de la argumentación. Las variantes y los conjuntos escalados tienen verificaciones dedicadas. |
| Herramienta computacional | 4 | HiGHS se ejecuta en el navegador. El laboratorio incluye validación estructural, y el flujo sin conexión está cubierto por una prueba con los recursos previamente instalados. |
| Accesibilidad | 3 | Hay contrastes automatizados en cuatro temas, navegación por teclado, versión textual de las visualizaciones y revisión móvil. Falta una revisión completa de lectura de MathML, formularios y devoluciones con tecnologías de asistencia. |
| Consistencia editorial | 4 | El linter cubre 104 ítems, 56 preguntas y 6 problemas. La notación comparte render matemático y todas las clases enlazan el glosario. |

## Pendientes para cerrar

1. **Alta.** Calificar el mismo conjunto de respuestas de desarrollo con dos correctores, incluyendo entregas vacías, irrelevantes y respuestas correctas alternativas. Si una nota se usa para acreditar dominio, exigir una revisión independiente.
2. **Alta.** Hacer un piloto con principiantes, estudiantes que practican por reconocimiento y estudiantes avanzados. Medir autonomía, calidad de explicaciones y tiempo, en particular en semanas 11 y 15–17.
3. **Intermedia.** Completar la prueba con lectores de pantalla en teclado, móviles y zoom alto, con foco en matrices, controles cronometrados y resultados.
4. **Intermedia.** Extender el repaso a los objetivos menos cubiertos y medir recuperación a 7 y 21 días mediante problemas equivalentes.
5. **Intermedia.** Contrastar con un segundo corrector las producciones abiertas de esos 20 ítems usando los testigos exactos y las soluciones alternativas.
6. **Baja.** Añadir una extensión de certificados, sensibilidad y comparación de formulaciones para el perfil avanzado.

El cierre exige todas las dimensiones en 4 o más y las pruebas aprobadas. Las prioridades se refieren a ese criterio de cierre.

## Evidencia reproducible

- El recorrido de Chromium visita el diagnóstico, las 29 clases, sus bancos enlazados, la preparación de los siete controles, los tres proyectos y el simulacro siguiendo el calendario.
- El simulador de respuestas rápidas, con 2048 semillas por forma, obtiene máximos de 31,44 % para la primera opción, 30 % para la más larga y 31,50 % para azar uniforme. Son puntuaciones medias por forma, no máximos de un intento individual.
- El verificador reproduce 288 respuestas paramétricas, 87 ejemplos y 30 casos en mini-labs. El comprobador de proyectos resuelve nueve instancias con HiGHS y detecta tres entradas inválidas.
- La auditoría encontró que en O0-2 la observación textual empleaba una cota distinta de la animación. Ahora usa el mismo límite y ejemplos de un punto interior, un punto exterior y un punto en la frontera.
- El recorrido también reprodujo una carga tardía que podía tapar la clase siguiente. La navegación descarta el render de preparaciones, controles, proyectos y simulacros cuando el usuario ya abrió otra página.
