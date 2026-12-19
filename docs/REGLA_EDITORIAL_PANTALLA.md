# Regla editorial por pantalla (Prompt 05)

## Regla mínima (4 criterios obligatorios)

Cada pantalla o bloque interactivo de LibroInteractivo debe cumplir estos cuatro puntos antes de pedir avanzar:

1. **Título con propósito:** nombra la idea o decisión concreta de la pantalla (evita rótulos genéricos como *Introducción* o *Parte 1*).
2. **Una decisión:** pide una única acción principal (predecir, elegir, calcular o justificar), nunca dos tareas desconectadas en el mismo paso.
3. **Datos suficientes:** muestra en la misma vista las cifras, el texto o la representación necesaria para resolver la decisión sin adivinar ni desplazarse a otra sección.
4. **Devolución:** tras responder, entrega retroalimentación específica y accesible (`aria-live="polite"`) que explique *por qué* se cumple o falla el criterio.

## Auditoría de los tres pilotos

| Piloto | Título con propósito | Una decisión | Datos suficientes | Devolución | Estado |
|---|---|---|---|---|---|
| **Optimización** (`optimizacion/curriculum.json#O0-2`) | **Parcial:** el título de clase (*Semiplanos, convexidad básica y grafos en Python*) agrupa tres temas; en el demo `lecciones/patron-pasos-demo.html` ya se divide en títulos con propósito. | **Parcial:** `sequence.full.prompt` pide *dos* cálculos juntos (sustituir `(3,4)` **y** sumar costos unitarios). | **Cumple:** `2x_1+x_2≤10`, tarifas `5` y `2`, y punto `(3,4)` están visibles juntos (`verificacion` reproducible). | **Cumple:** entrega `answer` (*diez unidades y se pagan 23*) + `explanation` de holguras + `contrast`. | Pendiente separar `full.prompt` en 2 microdecisiones al migrar `O0-2`. |
| **Python 3** (`lecciones/m2-leccion-1.html`, post P03–P04) | **Parcial:** `1. Qué es una lista y cómo la guarda Python` es descriptivo; el bloque `#m2l1-interaccion` se titula como *Acción rápida*. | **Cumple:** una sola pregunta radio (`pedidos[2]`) antes del playground `pedidos_cafeteria.py`. | **Cumple:** diagrama SVG `#m2l1-explicacion` muestra casillas `[0]–[3]` y sus strings; derivación completa accesible en `<details id="m2l1-lectura">`. | **Cumple:** `#m2l1-qc-fb` (`aria-live="polite"`) explica el índice base 0 tanto en acierto como en error. | Cumple en la sección 1; sin cambios requeridos aquí. |
| **Inglés A1** (`ingles/a1/u1-l2.html`) | **Cumple:** `Predice antes de leer`, `Directorio, escritorio y aviso del portal` y `Comprueba lo que leíste` expresan su propósito. | **Cumple:** `#pre-read-input` pide una predicción abierta antes de la lectura. | **Excepción justificada:** la consigna adelanta el contexto mínimo (directorio, tarjeta y aviso) sin mostrar los 3 microtextos para no anular la predicción. | **Parcial:** ofrece el botón *Ver pistas de pre-lectura* (`9` regiones `aria-live` en la página), pero falta devolución automática sobre la predicción abierta antes de pasar a lectura. | Revisar contraste entre predicción y evidencia al cierre de lectura. |

## Excepciones justificadas

- **Enunciados con más contexto (`O0-2` — contraste entre modelos):** `sequence.contrast` requiere comparar el mismo reparto `(3,4)` con dos restricciones distintas (`cupo 10` y segundo enlace agregado `15 > 12`). Mantener ambos datos en la misma pantalla evita que la persona pierda la comparación.
- **Pre-lectura en Inglés (`ingles/a1/u1-l2.html`):** ocultar temporalmente los 3 microtextos hasta completar o saltar `#pre-read-input` es intencional; mostrarlos antes elimina la tarea de anticipación.
- **Derivación extensa en Python (`lecciones/m2-leccion-1.html#m2l1-lectura`):** la analogía de la cafetería, `snake_case`, `arreglo dinámico de referencias` y `O(1)` superan la brevedad de una pantalla inicial, por lo que permanecen íntegras dentro de `<details>` en la misma página.
