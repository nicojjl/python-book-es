# Ficha Pública · Optimización (INF30625)

<!-- Generado por tools/build-optimizacion-docs.mjs -->

- **Código y créditos** · `INF30625` · 5 SCT-Chile · 17 semanas.
- **Ruta principal** · `#optimizacion-bienvenida`
- **Prerrequisitos** · INF129 (Introducción a la Programación) y MAT061 (Álgebra Lineal). El módulo O0 incluye un diagnóstico formativo.
- **Evaluación** · Controles 50% y proyectos 50%. Promedios mínimos de 50 en controles y 50 en proyectos. Nota final mínima de 55.
- **Herramienta computacional** · O11-1 ofrece un panel que ejecuta linprog y milp con HiGHS en el Web Worker de Pyodide. SciPy se carga bajo demanda. Los casos ilustrativos de la lección se identifican como tales.

## Temario y recorrido semanal

| Módulo | Semanas | Clases |
| --- | --- | --- |
| **O0 · Nivelación: Álgebra Lineal y Estructuras en Python** | 1 | `#opt-o0-1` Sistemas lineales, matrices y pivoteo gaussiano; `#opt-o0-2` Semiplanos, convexidad básica y grafos en Python |
| **O1 · Fundamentos de Modelamiento Matemático** | 2 | `#opt-o1-1` Del encargo al modelo; `#opt-o1-2` Problemas CSP vs. problemas COP; `#opt-o1-3` Factibilidad, óptimo local y óptimo global |
| **O2 · Programación lineal y método gráfico** | 3 | `#opt-o2-1` Construir la región factible y hallar el óptimo; `#opt-o2-2` Distinguir los cuatro regímenes geométricos; `#opt-o2-3` Comparar dos objetivos sobre una región no acotada |
| **O3 · Método simplex** | 4 | `#opt-o3-1` Relacionar pivotes simplex con vértices; `#opt-o3-2` Resolver un modelo de tres variables e interpretar la parada |
| **O4 · Programación lineal entera y binaria** | 5, 6 | `#opt-o4-1` Graficar puntos enteros y evaluar el redondeo; `#opt-o4-2` Formular decisiones binarias y reglas lógicas; `#opt-o4-3` Verificar restricciones de selección y turnos |
| **O5 · Ramificación y acotamiento** | 7 | `#opt-o5-1` Construir un árbol y justificar las podas; `#opt-o5-2` Certificar la optimalidad con cotas e incumbente |
| **O6 · Programación con restricciones** | 8 | `#opt-o6-1` Propagar dominios y aplicar retroceso; `#opt-o6-2` Pasar de satisfacción a optimización con restricciones |
| **O7 · Transporte** | 9, 10 | `#opt-o7-1` Formular y verificar una tabla de envíos; `#opt-o7-2` Analizar desbalance, capacidades y métodos de transporte |
| **O8 · Transbordo** | 11 | `#opt-o8-1` Verificar la conservación de flujo por nodo; `#opt-o8-2` Modelar transbordo en una red telemática |
| **O9 · Asignación** | 12, 13 | `#opt-o9-1` Modelar la asignación uno a uno; `#opt-o9-2` Comparar la asignación óptima con una heurística |
| **O10 · Vendedor viajero** | 14 | `#opt-o10-1` Detectar y eliminar subciclos; `#opt-o10-2` Distinguir factibilidad de optimalidad de una ruta |
| **O11 · Implementación computacional** | 15 | `#opt-o11-1` Interpretar casos ilustrativos de un solucionador; `#opt-o11-2` Verificar independientemente una solución de redes |
| **O12 · Integración y defensa técnica** | 16, 17 | `#opt-o12-1` Comparar políticas y analizar cambios en los datos; `#opt-o12-2` Justificar el modelo y sus límites en una revisión |

## Calendario de evaluaciones y práctica

Se adelanta una mini práctica de linprog de 25 minutos a O2-3 (semana 3), integrándola al método gráfico para descargar la semana 7 de P1. El MILP se practica en O11-1 (semana 15), antes de P3. En semanas compartidas, las evaluaciones van después de las clases indicadas.

- **Controles acumulativos** · `C1` (Semana 3, `#opt-c1`), `C2` (Semana 5, `#opt-c2`), `C3` (Semana 7, `#opt-c3`), `C4` (Semana 10, `#opt-c4`), `C5` (Semana 11, `#opt-c5`), `C6` (Semana 13, `#opt-c6`), `C7` (Semana 17, `#opt-c7`)
- **Proyectos** · `P1` (Semana 7, `#opt-p1`), `P2` (Semana 11, `#opt-p2`), `P3` (Semana 17, `#opt-p3`)
- **Simulacro** · 90 minutos · `#opt-certamen-final`. Práctica integradora del curso (simulacro no calificatorio para la nota oficial INF30625).

## Procedencia y licencias

Los textos, bancos, pautas y conjuntos de datos se redactaron para este curso. Las visualizaciones usan HTML, SVG y JavaScript. Los ejemplos computacionales usan Python y SciPy con HiGHS como referencia.

[Mapa de cobertura](MATRIZ_COBERTURA_OPTIMIZACION.md) · [Dossier de revisión](OPTIMIZACION_DOSSIER_REVISION.md)
