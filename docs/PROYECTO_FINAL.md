# Proyecto Final del Libro — Monitor y Analizador Concurrente de Sucursales

Este proyecto cierra el recorrido completo de **Módulo 1 a Módulo 18** de *python-book-es* y se presenta en **Módulo 18 · Lección 6** (`m18-leccion-5`). Está diseñado para ejecutarse de forma 100 % determinista tanto en el navegador (Pyodide 0.26.4) como en Python 3.12 local, sin dependencias externas ni telemetría.

## 1. Enunciado

Construye un pequeño motor de monitoreo para una red de sucursales cooperativas latinoamericanas (Valparaíso, Santiago, Lima, Bogotá) que:

1. **Ingesta y limpieza (M1–M4, M14, M17):** normaliza textos Unicode (`NFC` + `casefold`), valida registros mediante expresiones regulares con grupos con nombre (`(?P<...>)`) y descarta líneas corruptas sin detener el lote.
2. **Modelado y estructuras (M5–M13, M16):** organiza cuentas y eventos en clases/diccionarios O(1), ordena rankings con criterio determinista `(-monto, codigo)` y evita búsquedas cuadráticas O(n²) al cruzar datos.
3. **Concurrencia y rendimiento (M18):** consulta varias sucursales de forma concurrente con `asyncio.gather` y `asyncio.Semaphore`, protege el estado compartido con un `Lock` (`threading.Lock` o `asyncio.Lock`), mide la mejora de operaciones (sin depender de tiempos de reloj) y maneja tiempos de espera con `asyncio.wait_for`.
4. **Calidad y pruebas (M10, M15):** separa funciones puras de presentación tabular (`f-strings` + `textwrap`) y verifica casos típicos, bordes (lotes vacíos, sobregiros, líneas corruptas) y determinismo entre corridas.

## 2. Objetivos de aprendizaje

- Integrar programación estructurada, POO, manejo de errores, algoritmos O(n)/O(log n), procesamiento de texto/regex y concurrencia en un solo flujo verificable.
- Diagnosticar un cuello de botella real (por ejemplo, membresía repetida en lista O(n²) vs conjunto O(1), o corrutinas lanzadas en serie vs `asyncio.gather`) y demostrar la optimización con conteo determinista de operaciones.
- Producir salidas reproducibles que no dependan de tiempos de reloj ni del orden aleatorio de finalización.

## 3. Criterios de aceptación

- **Portabilidad total:** corre sin errores en Pyodide 0.26.4, `npm run validate` y Python 3.12 local usando únicamente la biblioteca estándar.
- **Resiliencia:** líneas mal formadas, cuentas inexistentes o tareas que exceden `wait_for` se capturan y reportan sin abortar el resto del lote.
- **Integridad de datos:** ninguna actualización concurrente pierde operaciones ni deja saldos negativos.
- **Determinismo:** dos ejecuciones consecutivas producen exactamente la misma salida carácter por carácter.

## 4. Rúbrica de autoevaluación (5 ítems)

| # | Criterio | Evidencia de cumplimiento |
| :--- | :--- | :--- |
| 1 | **Separación y contratos claros (M7, M13, M15)** | Funciones pequeñas con nombres en español sin tildes, tipos coherentes y sin estado global oculto. |
| 2 | **Manejo de texto y errores (M14, M17)** | Normalización `NFC`, regex con grupos con nombre y captura explícita de errores por línea o negocio. |
| 3 | **Eficiencia algorítmica (M16, M18)** | Uso de `dict`/`set` en O(1) en lugar de búsquedas lineales anidadas; mejora verificable por conteo de pasos. |
| 4 | **Concurrencia segura (M18)** | `asyncio.gather` + `Semaphore`/`Lock` y `wait_for` sin condiciones de carrera ni corrutinas sin esperar. |
| 5 | **Verificación y reporte limpio (M10, M17)** | Pruebas de casos típicos y bordes pasando en verde y salida tabular alineada con f-strings. |
