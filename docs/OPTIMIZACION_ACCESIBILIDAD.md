# Accesibilidad de Optimización

Las pruebas de Chromium recorren la predicción y la tabla simplex con teclado.
Comprueban que la tabla identifica filas y columnas, que la celda de pivote
tiene un indicador textual, que el anuncio conserva su región viva y que los
botones recuperan el foco al redibujar la tabla.

También se revisan matrices MathML, la observación textual, la devolución de
un ejercicio, el diseño móvil, zoom al 200 % y movimiento reducido. Los
recorridos guardan capturas del árbol de accesibilidad para las matrices y el
tableau. La lectura hablada con un lector de pantalla real queda pendiente.

## Notación, controles y simulacro

El recorrido de las 29 clases comprueba que las fórmulas declaradas se renderizan
como MathML con contenido. Una regresión específica comprueba que las
desigualdades alineadas mantienen el operador y los subíndices. En O1-1 las
restricciones de los ejercicios usan MathML y los selectores explicitan el
sentido de los operadores. En O0-1 el campo numérico tiene un nombre accesible
que identifica la incógnita.

El simulacro conserva el foco al cambiar modalidad o forma, lo lleva al reloj
al iniciar y al título al entregar. El reloj se puede consultar sin provocar
un anuncio cada segundo. Los avisos de cinco y un minuto usan la región viva
del libro. Las pruebas confirman el foco, el aviso y la transición de entrega
en Chromium.

Se abrió Narrador de Windows y se comprobó en Resumen de voz que anunció
la apertura de O0-1 y el botón «Comprobar pivoteo» en Chrome. La inspección de
la lección también mostró que el conversor convertía el prefijo O0 del título
en una expresión matemática. Los identificadores O0–O12 se conservan como
texto y el recorrido de las 29 clases verifica sus encabezados.

La captura de sonido no estuvo disponible en esta sesión. Quedan pendientes
la pronunciación de fórmulas y matrices, las celdas del tableau y la
confirmación hablada de los avisos al cambiar de paso y vencer el tiempo.
