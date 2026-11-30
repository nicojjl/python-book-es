# Guion de Prueba Piloto con Personas (M1-L1)

Este documento guía una prueba presencial o por videollamada con **3 a 5 personas sin experiencia previa en programación** para validar la lección piloto **Módulo 1 · Lección 1** antes de migrar el resto del libro. No utiliza telemetría ni rastreo automático.

## 1. Preparación (~5 min)

- **Perfil de participantes:** personas hispanohablantes que nunca hayan programado en Python ni en otro lenguaje.
- **Entorno:** navegador moderno abierto directamente en la portada o en `#m1-leccion-1` con `localStorage` limpio (ventana de incógnito).
- **Regla de oro del facilitador:** pide a la persona que **piense en voz alta** (*think-aloud*) diciendo qué espera que pase, qué le confunde y qué intenta hacer. No corrijas ni des pistas verbales salvo que lleve **> 3 minutos completamente bloqueada** (en ese caso, anota el bloqueo como ayuda externa).

## 2. Guion de sesión (~30 min)

1. **Encuadre (2 min):** explica que estás probando el libro, **no** a la persona. Si algo confunde, el fallo es del material.
2. **Lectura y exploración guiada (12 min):**
   - Pide que lea la lección desde arriba, complete los bloques **Predice** antes de ejecutar cada playground y pruebe al menos una modificación en **Investiga y modifica**.
   - Observa si interactúa con el diagrama paso a paso (`#m1-flow-diagram`) y si abre o ignora el bloque opcional *Mira bajo el capó*.
3. **Mini-quiz "Comprueba lo aprendido" (4 min):**
   - Pide que responda las 3 preguntas y pulse **Comprobar respuestas**.
   - Observa si lee la retroalimentación de las opciones incorrectas.
4. **Ejercicios prácticos (10 min):**
   - **Tarea A (★ Guiado — `ej-m1-1-1`):** completar el aviso de turno de farmacia.
   - **Tarea B (★★ Aplicado — `ej-m1-1-2`):** corregir y completar el ticket de compra.
   - **Tarea C (★★★ Reto — `ej-m1-1-3`):** construir la ficha de viaje usando `print()` y operaciones simples.
   - Observa cómo usa **Pedir pista** y si comprende el desbloqueo de la solución oficial.
5. **Pregunta de cierre oral (2 min):** sin mirar la pantalla, pídele que responda:
   - *"Si un amigo te pregunta qué es un intérprete de Python, ¿cómo se lo explicarías con tus propias palabras?"*
   - *"¿Qué fue lo más claro y qué fue lo más confuso de la lección?"*

## 3. Métricas a registrar manualmente

| Participante | Tiempo al 1.er ejercicio resuelto (★) | Pistas usadas (★ / ★★ / ★★★) | ¿Resuelve ★ sin ayuda externa? | ¿Resuelve ★★ sin ayuda externa? | ¿Resuelve ★★★? | Puntos de atasco observados | ¿Explica bien qué es un intérprete? (Sí/Parcial/No) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| P1 | min | _ / _ / _ | Sí / No | Sí / No | Sí / No | | |
| P2 | min | _ / _ / _ | Sí / No | Sí / No | Sí / No | | |
| P3 | min | _ / _ / _ | Sí / No | Sí / No | Sí / No | | |
| P4 | min | _ / _ / _ | Sí / No | Sí / No | Sí / No | | |
| P5 | min | _ / _ / _ | Sí / No | Sí / No | Sí / No | | |

## 4. Criterios de aprobación para pasar a Fase 2

La plantilla v2 y la lección piloto se consideran **aprobadas** si se cumplen todos los umbrales siguientes:

1. **≥ 80 %** de los participantes resuelve el ejercicio ★ (`ej-m1-1-1`) sin ayuda externa del facilitador.
2. **≥ 60 %** resuelve el ejercicio ★★ (`ej-m1-1-2`) usando únicamente la lección y las pistas integradas.
3. **≥ 80 %** explica correctamente (o parcialmente con la idea central correcta) qué hace el intérprete de Python al final de la sesión.
4. **Tiempo mediano** para completar toda la lección ≤ 30 minutos.
5. **Cero bloqueos críticos de interfaz:** nadie confunde el botón **Ejecutar** con **Comprobar**, ni queda sin entender cómo revelar pistas o leer el mensaje de error.

Si algún criterio falla, ajusta primero la redacción, pistas o UI en M1-L1 y repite la prueba con 2 personas nuevas antes de migrar M1-L2 en adelante.

---

# Guion de Prueba Piloto con Personas — Módulo 0 (`m0-leccion-1` a `m0-diagnostico`)

Este protocolo evalúa el **Módulo 0 ("Antes de empezar a programar")** con **3 a 5 personas sin experiencia previa** en sesiones individuales de **~30 minutos** usando pensamiento en voz alta (*think-aloud*) y sin ningún tipo de telemetría.

## 1. Enfoque de la sesión (~30 min)

Para no fatigar en una sola sesión, recorre las partes de mayor fricción cognitiva del módulo:

1. **Encuadre (2 min):** recuerda que se evalúa el material, no a la persona. Pide que verbalice dudas antes de hacer clic.
2. **M0-L1 y M0-L2 (10 min):**
   - Leer el gancho y completar el bloque **Predice** de M0-L1 + resolver `ej-m0-1-1` (★).
   - En M0-L2, usar el widget **Ordena el algoritmo** (`#m0-algo-sorter`) intentando mover pasos con clic o teclado y comprobar el orden.
3. **M0-L3 y M0-L4 (6 min):**
   - Revisar el ciclo PRIMM (M0-L3) y verificar si la guía opcional de instalación local (`<details>`) en M0-L4 distrae o si queda claro que es opcional.
4. **M0-L5 y Diagnóstico (10 min):**
   - Ejecutar al menos 2 playgrounds de errores reales (`SyntaxError` y `TypeError`) y resolver `ej-m0-5-1` (★) y `ej-m0-5-2` (★★) usando pistas solo si se atasca.
   - Responder la **Evaluación diagnóstica** (`m0-diagnostico`) y verificar si la recomendación final resulta clara y útil.
5. **Preguntas de cierre oral (2 min):**
   - *"¿Cómo le explicarías a alguien con tus propias palabras qué es un algoritmo?"*
   - *"Cuando Python te muestra un error (*traceback*), ¿por dónde empiezas a leerlo?"*

## 2. Plantilla de registro manual (Módulo 0)

| Participante | Tiempo total (min) | Pistas usadas (L1 / L5) | ¿Ordena `#m0-algo-sorter` sin ayuda? | ¿Resuelve `ej-m0-1-1` y `ej-m0-5-1`? | Puntaje diagnóstico (/8) | Puntos de atasco | ¿Explica algoritmo y traceback? (Sí/Parcial/No) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| P1 | | _ / _ | Sí / No | Sí / No | /8 | | |
| P2 | | _ / _ | Sí / No | Sí / No | /8 | | |
| P3 | | _ / _ | Sí / No | Sí / No | /8 | | |
| P4 | | _ / _ | Sí / No | Sí / No | /8 | | |
| P5 | | _ / _ | Sí / No | Sí / No | /8 | | |

## 3. Criterios de aprobación del Módulo 0

1. **≥ 80 %** completa el widget de ordenamiento de pasos (`#m0-algo-sorter`) sin ayuda del facilitador.
2. **≥ 80 %** resuelve los ejercicios ★ de M0-L1 y M0-L5 sin intervención externa.
3. **≥ 80 %** logra explicar con sus palabras qué es un algoritmo y por qué conviene leer primero la última línea de un *traceback*.
4. **0 personas** quedan bloqueadas creyendo que deben instalar Python localmente en M0-L4 para continuar el libro.
5. La recomendación de `m0-diagnostico` coincide con la percepción de preparación del aprendiz.
