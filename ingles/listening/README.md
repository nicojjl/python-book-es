# Plantilla de lección de Listening

Usa [En la estación](a1/u1-l1.html) como plantilla. Registra la página en `../data/listening.json`. El `lessonId` del catálogo debe coincidir con `data-listening-lesson`. Usa identificadores únicos para los controles y sus paneles dentro del artículo.

1. Abre con el nivel CEFR, una situación cotidiana, los acentos y un objetivo auditivo en español de hasta 40 palabras.
2. Incluye `[data-listening-player]` con al menos dos hablantes. Puedes usar `.turn-item` dentro de un contenedor `hidden` o el atributo `data-turns` con JSON. Indica hablante, acento, tono, velocidad base y texto en cada turno.
3. Coloca el botón de resumen debajo del reproductor. Vincula `aria-controls` al `id` del panel `[data-listening-summary]`, que empieza con `hidden`. Añade el resumen en español y las expresiones con traducción. Para ofrecer la transcripción, incluye un `<details data-listening-transcript>` cerrado con un `<ol>` vacío.
4. Añade un formulario `[data-listening-quiz]` con dos preguntas de cuatro opciones, dos de Verdadero/Falso, y una de respuesta corta. Desde B1, cada pregunta de Verdadero/Falso incluye una tercera opción **No mencionado / Not Given**. Usa un `fieldset[data-listening-question]` por pregunta, respuestas correctas en `data-answer` y retroalimentación por opción en `data-feedback`. Para admitir variantes en una respuesta corta, sepáralas con `|` y usa `data-correct-feedback` y `data-incorrect-feedback`. Conserva `[data-listening-feedback]`, `[data-listening-result]` y `[data-listening-completion]`.
5. En la página independiente, añade `data-listening-standalone` al `body`, carga `listening.css` junto con `themes.css` y `base.css`, y carga `storage.js` y `tts-voices.js` antes de `listening-player.js`. La SPA monta la misma lección desde `article.lesson-article`.

El formulario guarda la lección como completada al acertar todas las preguntas. El respaldo general de la plataforma incluye el progreso de Listening.
