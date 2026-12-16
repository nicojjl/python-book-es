# Ficha Pública · Optimización (INF30625)

- **Código y créditos**: `INF30625` · 5 SCT-Chile · 17 semanas.
- **Ruta principal**: `#optimizacion-bienvenida`
- **Requisitos de entrada**: Álgebra lineal elemental, sistemas de ecuaciones lineales, desigualdades en $\mathbb{R}^2$ y programación básica en Python (nivelados en el diagnóstico sin nota `#opt-o0-diagnostico` y el módulo `O0`).
- **Herramienta computacional (`DEC-01`)**: `Python 3` + `scipy.optimize` (`linprog` y `milp` con backend HiGHS) para modelamiento indexado y verificación independiente.
- **Evaluación del programa y práctica**: `50%` Controles acumulativos (`C1`–`C7`, con promedio `Con >= 50`) + `50%` Proyectos aplicados (`P1`–`P3`, con promedio `Pro >= 50`), nota mínima de aprobación `55`. El curso elige siete controles y tres proyectos dentro de los rangos del programa. Incluye además un **Simulacro Final Integrador de 90 minutos** (`#opt-certamen-final`) como práctica no calificatoria.

Para estudiar, intenta cada ejercicio antes de abrir la guía. Después explica qué decidiste, cómo comprobaste la factibilidad y por qué tu solución es óptima. Anota qué paso debes volver a practicar antes del control.

## Temario y recorrido semanal (O0–O12)

| Módulo | Qué practicar |
| --- | --- |
| **O0 · Nivelación: Álgebra Lineal y Estructuras en Python** | Sistemas lineales, matrices y pivoteo gaussiano, Semiplanos, convexidad básica y grafos en Python |
| **O1 · Fundamentos de Modelamiento Matemático** | Del encargo al modelo, Problemas CSP vs. problemas COP, Factibilidad, óptimo local y óptimo global |
| **O2 · Programación lineal y método gráfico** | Construir la región factible y hallar el óptimo, Distinguir los cuatro regímenes geométricos, Comparar dos objetivos sobre una región no acotada |
| **O3 · Método simplex** | Relacionar pivotes simplex con vértices, Resolver un modelo de tres variables e interpretar la parada |
| **O4 · Programación lineal entera y binaria** | Graficar puntos enteros y evaluar el redondeo, Formular decisiones binarias y reglas lógicas, Verificar restricciones de selección y turnos |
| **O5 · Ramificación y acotamiento** | Construir un árbol y justificar las podas, Certificar la optimalidad con cotas e incumbente |
| **O6 · Programación con restricciones** | Propagar dominios y aplicar retroceso, Pasar de satisfacción a optimización con restricciones |
| **O7 · Transporte** | Formular y verificar una tabla de envíos, Analizar desbalance, capacidades y métodos de transporte |
| **O8 · Transbordo** | Verificar la conservación de flujo por nodo, Modelar transbordo en una red telemática |
| **O9 · Asignación** | Modelar la asignación uno a uno, Comparar la asignación óptima con una heurística |
| **O10 · Vendedor viajero** | Detectar y eliminar subciclos, Distinguir factibilidad de optimalidad de una ruta |
| **O11 · Implementación computacional** | Interpretar casos ilustrativos de un solucionador, Verificar independientemente una solución de redes |
| **O12 · Integración y defensa técnica** | Comparar políticas y analizar cambios en los datos, Justificar el modelo y sus límites en una revisión |

## Calendario de evaluaciones y práctica

- **Controles acumulativos**: `C1` (Semana 3, `#opt-c1`), `C2` (Semana 5, `#opt-c2`), `C3` (Semana 7, `#opt-c3`), `C4` (Semana 10, `#opt-c4`), `C5` (Semana 11, `#opt-c5`), `C6` (Semana 13, `#opt-c6`), `C7` (Semana 17, `#opt-c7`)
- **Proyectos laborales**: `P1` (Semana 7, `#opt-p1`), `P2` (Semana 11, `#opt-p2`), `P3` (Semana 17, `#opt-p3`)
- **Simulacro final integrador (90 min, práctica)**: `#opt-certamen-final`

## Procedencia y licencias de recursos

- **Textos, enunciados, rúbricas y datasets (`.json`/`.csv`)**: Obra original redactada en español para el curso `INF30625` dentro de `nicojjl/python-book-es`.
- **Visualizaciones interactivas (SVG/HTML/JS)**: Implementadas nativamente en Vanilla JS/SVG (`js/optimizacion-*.js`) sin imágenes de terceros ni activos con restricciones de redistribución.
- **Ecosistema de referencia computacional**: Ejemplos de código alineados a `Python 3` (PSF License) y `SciPy` (`scipy.optimize.linprog` / `milp` con motor `HiGHS`, BSD-3-Clause / MIT).
