# Ficha Pública · Optimización (INF30625)

- **Código y créditos**: `INF30625` · 5 SCT-Chile · 17 semanas.
- **Ruta principal**: `#optimizacion-bienvenida`
- **Requisitos de entrada**: Álgebra lineal elemental, sistemas de ecuaciones lineales, desigualdades en $\mathbb{R}^2$ y programación básica en Python (nivelados en el diagnóstico sin nota `#opt-o0-diagnostico` y el módulo `O0`).
- **Herramienta computacional (`DEC-01`)**: `Python 3` + `scipy.optimize` (`linprog` y `milp` con backend HiGHS) para modelamiento indexado y verificación independiente.
- **Evaluación del programa y práctica**: `50%` Controles acumulativos (`C1`–`C7`, con promedio `Con >= 50`) + `50%` Proyectos aplicados (`P1`–`P3`, con promedio `Pro >= 50`), nota mínima de aprobación `55`. El curso elige siete controles y tres proyectos dentro de los rangos del programa. Incluye además un **Simulacro Final Integrador de 90 minutos** (`#opt-certamen-final`) como práctica no calificatoria.

Para estudiar, intenta cada ejercicio antes de abrir la guía. Después explica qué decidiste, cómo comprobaste la factibilidad y por qué tu solución es óptima. Anota qué paso debes volver a practicar antes del control.

## Temario y recorrido semanal (O0–O12)

| Módulo | Semanas | Clases y preparación | Capacidad al finalizar el módulo |
| :--- | :--- | :--- | :--- |
| **O0 · Nivelación: Álgebra Lineal y Estructuras en Python** | S1 | `O0-1`, `O0-2`, `O0-Prep` | Graficar semiplanos lineales, identificar conjuntos convexos y calcular gradientes locales. |
| **O1 · Fundamentos de Modelamiento Matemático** | S2 | `O1-1`, `O1-2`, `O1-3`, `O1-Prep` | Traducir enunciados de ingeniería a conjuntos, parámetros, variables, objetivo y restricciones (CSP vs. COP y balances multiperíodo). |
| **O2 · Modelos Clásicos de Operaciones y Sistemas Multiperíodo** | S3 | `O2-1`, `O2-2`, `O2-3`, `O2-Prep` | Resolver PL en 2 variables por método gráfico, evaluar vértices e identificar óptimos múltiples, infactibilidad y regiones no acotadas. |
| **O3 · Programación Lineal: Método Gráfico** | S4 | `O3-1`, `O3-2`, `O3-Prep` | Llevar modelos a forma estándar, ejecutar pivoteo Simplex, leer holguras y justificar criterios de parada e inicialización (Fase I). |
| **O4 · Programación Lineal: Método Simplex** | S5–S6 | `O4-1`, `O4-2`, `O4-3`, `O4-Prep` | Modelar decisiones discretas con variables enteras y binarias (selección, exclusión, implicación, activación Big-M) y evitar errores de redondeo. |
| **O5 · Dualidad y Análisis de Sensibilidad en PL** | S7 | `O5-1`, `O5-2`, `O5-Prep` | Construir árboles de Branch & Bound, actualizar incumbentes y justificar los tres motivos de poda. |
| **O6 · Programación Lineal Entera: Modelado y Método Gráfico** | S8 | `O6-1`, `O6-2`, `O6-Prep` | Modelar variables discretas con restricciones globales (AllDifferent, NoOverlap), propagar dominios y resolver con backtracking. |
| **O7 · Programación Lineal Entera: Ramificación y Acotamiento (Branch & Bound)** | S9–S10 | `O7-1`, `O7-2`, `O7-Prep` | Formular problemas de transporte balanceados y desbalanceados con rutas prohibidas y capacidades de arco. |
| **O8 · Programación con Restricciones (Constraint Programming)** | S11 | `O8-1`, `O8-2`, `O8-Prep` | Modelar redes de transbordo con conservación de flujo nodo por nodo y evaluar conveniencia de hubs intermedios. |
| **O9 · Problemas Especiales: Transporte y Transbordo** | S12–S13 | `O9-1`, `O9-2`, `O9-Prep` | Formular asignación 1 a 1 (cuadrada y rectangular) con incompatibilidades y contrastar heurísticas miopes frente al óptimo global. |
| **O10 · Asignación y Problema del Vendedor Viajero (TSP)** | S14 | `O10-1`, `O10-2`, `O10-Prep` | Formular el Vendedor Viajero (TSP), detectar subciclos bajo restricciones de grado y aplicar eliminación de subciclos (DFJ/MTZ). |
| **O11 · Implementación Computacional y Algoritmos Específicos** | S15 | `O11-1`, `O11-2`, `O11-Prep` | Implementar modelos indexados en Python (`scipy.optimize`), interpretar los 4 estados del solver y verificar soluciones independientemente. |
| **O12 · Extensiones: Optimización No Lineal y Metaheurísticas** | S16–S17 | `O12-1`, `O12-2`, `O12-Prep` | Filtrar información irrelevante, comparar políticas alternativas (PL vs. MILP), analizar sensibilidad y defender modelos en 4 pilares. |

## Calendario de evaluaciones y práctica

- **Controles acumulativos**: `C1` (Semana 3, `#opt-c1`), `C2` (Semana 5, `#opt-c2`), `C3` (Semana 7, `#opt-c3`), `C4` (Semana 10, `#opt-c4`), `C5` (Semana 11, `#opt-c5`), `C6` (Semana 13, `#opt-c6`), `C7` (Semana 17, `#opt-c7`)
- **Proyectos laborales**: `P1` (Semana 7, `#opt-p1`), `P2` (Semana 11, `#opt-p2`), `P3` (Semana 17, `#opt-p3`)
- **Simulacro final integrador (90 min, práctica)**: `#opt-certamen-final`

## Procedencia y licencias de recursos

- **Textos, enunciados, rúbricas y datasets (`.json`/`.csv`)**: Obra original redactada en español para el curso `INF30625` dentro de `nicojjl/python-book-es`.
- **Visualizaciones interactivas (SVG/HTML/JS)**: Implementadas nativamente en Vanilla JS/SVG (`js/optimizacion-*.js`) sin imágenes de terceros ni activos con restricciones de redistribución.
- **Ecosistema de referencia computacional**: Ejemplos de código alineados a `Python 3` (PSF License) y `SciPy` (`scipy.optimize.linprog` / `milp` con motor `HiGHS`, BSD-3-Clause / MIT).
