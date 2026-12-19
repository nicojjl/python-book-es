# Línea de base de plantillas y pilotos (Prompt 01)

Base revisada: `f381e15` (`opt: renderizar derivadas y fórmulas en los repasos`).

## Inventario de plantillas

| Curso | Fuente / Plantillas | Conteo verificado |
|---|---|---|
| **Optimización** | `optimizacion/curriculum.json` (renderizado con `js/optimizacion-*.js`) | 13 unidades · 29 clases · 24 con `lessonPilot` |
| **Python 3** | `lecciones/*.html` + `content/` | 188 HTML (109 lecciones, 22 resúmenes, 23 certámenes, 14 proyectos, 20 otros) · 27 carpetas en `content/` |
| **Inglés (A1–C2)** | `ingles/{a1..c2}/*.html`, `ingles/listening/`, `ingles/speaking/` | 217 lectura · 62 listening · 62 speaking · `diagnostico.html` · `index.html` |

## Tres pilotos seleccionados y línea de base comparable

| Curso | Ruta del piloto | Primera acción | Texto previo (palabras / chars) | Qué demuestra la tarea |
|---|---|---|---|---|
| **Optimización** | `optimizacion/curriculum.json#O0-2` | Resolver `sequence.full.prompt` (sustituir `(3,4)` en `2x_1+x_2≤10` y sumar costos con tarifas 5 y 2) | **39 / 243** (`lessonPilot.recap` + `sequence.full.statement`; **10 / 54** solo `statement`) | Factibilidad en un semiplano y detección de enlace con falla mediante holgura negativa (`ej-opt-o0-2`, `O0-FOR-01`) |
| **Python 3** | `lecciones/m2-leccion-1.html` | Editar/ejecutar `.code-playground` (lista `pedidos`) | **360 / 2.155** dentro de `<main>` | Manipulación y observación de una lista directamente en el playground interactivo |
| **Inglés (A1–C2)** | `ingles/a1/u1-l2.html` | Escribir predicción en `textarea#pre-read-input` | **185 / 1.048** dentro de `<main>` | Activación de vocabulario de números y etiquetas antes de leer los 3 microtextos emparejados |

## Notas de medición y casos límite

- **Normal:** en los tres pilotos se midió el texto visible previo al primer control/bloque interactivo (excluyendo `<script>` y `<style>`), conservando rutas, IDs, progreso y criterios de evaluación sin modificar código fuente ni plantillas compartidas.
- **Límite verificado:** `ingles/a1-u1-l2.html` (635 B) es un *stub* con redirección (`meta`/`location`) sin control interactivo; la medición válida corresponde a `ingles/a1/u1-l2.html`. En Python, el `<main>` incluye el aviso superior de lectura sin JavaScript dentro del conteo bruto.
- **Uso en siguientes prompts:** esta tabla sirve como línea de base comparable para medir reducción de texto previo y claridad de la primera acción al rediseñar `O0-2`, listas en Python y lectura A1 en Inglés.
