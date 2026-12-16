# Simulación y señales locales de los controles

`node tools/simulate-estudiantes.mjs` calcula resultados esperados en cada forma de la práctica de alternativas. La calificación aplica el mismo crédito parcial y redondeo del libro. Se simulan 2.048 semillas para la A visible. La opción más larga recibe el mejor crédito en cada empate. El modelo de 70 % de dominio acierta el 70 % de los ítems y selecciona uniformemente entre distractores en el 30 % restante.

| Estrategia | Rango esperado entre las 14 formas |
| --- | ---: |
| Siempre A visible | 37,24–38,18 % |
| Opción más larga, con empate a su favor | 0–35 % |
| Elección aleatoria | 37,75–38 % |
| 70 % de dominio nominal | 75,10–75,20 % |

La suite falla si A, longitud o azar superan 45 % esperado en una sola forma. Los resultados por intento varían, en especial si acumulan crédito parcial. El modelo de dominio es una hipótesis de simulación.

Cada navegador registra puntajes por ítem de prácticas de alternativas completadas, deduplica la misma semilla y conserva hasta 200 intentos por forma. La dificultad se muestra como fracción de puntos obtenidos y la discriminación como correlación entre el puntaje del ítem y el resto de la forma. Con al menos ocho observaciones se marcan proporciones inferiores a 0,20 o superiores a 0,90 y correlaciones inferiores a 0,15. Las señales locales sirven para detectar patrones en ese navegador. Una calibración psicométrica entre personas necesita otro diseño de medición y una muestra independiente.
