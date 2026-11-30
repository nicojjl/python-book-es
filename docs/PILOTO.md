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
