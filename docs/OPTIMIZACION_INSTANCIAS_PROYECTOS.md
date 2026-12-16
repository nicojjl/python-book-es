# Instancias y rúbricas de proyectos de Optimización

Cada proyecto conserva su encargo base y añade un archivo JSON con tres instancias reproducibles y un caso de datos que requiere una decisión. Resuelve primero la pequeña y verifica el plan a mano. Ejecuta después el mismo código en las otras dos escalas. Usa el campo `pauta` para cotejar los totales después de resolver.

| Proyecto | Pequeña | Mediana | Grande | Dato que requiere validación |
| --- | --- | --- | --- | --- |
| P1 · Producción | 2 productos × 2 semanas | 6 × 10 | 16 × 24 | Demanda semanal ausente |
| P2 · Transbordo | 2 orígenes, 2 hubs y 2 destinos | 8 de cada tipo | 32 de cada tipo | Capacidad negativa en un arco |
| P3 · Servicios | 3 cuadrillas, 3 órdenes y 4 nodos | 11 cuadrillas, 9 órdenes y 10 nodos | 27 cuadrillas, 23 órdenes y 24 nodos | Distancia de un tramo ausente |

En P3 reporta por separado el costo mínimo de asignación en dólares y la distancia mínima del tour en kilómetros. El verificador reconstruye el recorrido desde la base y comprueba que no hay subciclos.

La rúbrica valora formulación, código reproducible, verificación independiente, interpretación gerencial y calidad de datos. Cada criterio distingue avance observable en cuatro niveles. El caso sucio exige justificar una decisión antes de optimizar.

El comando `python tools/generate-optimizacion-instancias.py --check` genera y resuelve las nueve instancias válidas con SciPy/HiGHS, revisa los resultados y compara los archivos versionados.
