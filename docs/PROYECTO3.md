# Proyecto Integrador 3: Bitácora Persistente de Gastos de Viaje (Módulos 0–9)

## 1. Contexto real y justificación

Un grupo de estudiantes universitarios organiza un viaje académico y cultural por la Patagonia (Valdivia, Bariloche y Puerto Natales). Cada integrante registra gastos compartidos (transporte, alojamiento, alimentación) en un archivo local `gastos_viaje.json`. A diferencia de los proyectos anteriores (donde los datos desaparecían al cerrar el programa), aquí la información debe **sobrevivir entre ejecuciones**, resistir archivos faltantes o dañados sin colgar el programa y generar un reporte legible en texto plano para rendir cuentas al final del viaje.

Este tema integra de forma natural el corazón del Módulo 9 (**archivos de texto, `with open`, `pathlib`, manejo de excepciones y persistencia JSON**) junto con funciones colaboradoras (M7) y clases con estado (M8), sin adelantar ningún concepto de M10–M18.

## 2. Objetivos medibles

Al completar las tres etapas del proyecto el estudiante será capaz de:
1. Leer y escribir listas de diccionarios en formato JSON con `with open(..., encoding="utf-8")`, `json.load()` y `json.dump()`.
2. Proteger la carga de datos frente a `FileNotFoundError` y `json.JSONDecodeError` devolviendo un estado inicial limpio (`[]`).
3. Coordinar funciones auxiliares y una clase (`BitacoraViaje`) que valide entradas, persista cada cambio en disco y calcule agregados por categoría.
4. Generar un archivo de reporte `.txt` tolerante a registros malformados sin interrumpir el procesamiento del lote completo.

## 3. Conceptos reutilizados y lección de origen

| Concepto | Módulo / Lección de origen | Uso en el proyecto |
| :--- | :--- | :--- |
| Variables, tipos numéricos y f-strings | M1 (`#m1-leccion-1`, `#m1-leccion-3`) | Formato de líneas del reporte y cálculos de montos |
| Listas y diccionarios | M2 (`#m2-leccion-1`), M5 (`#m5-leccion-1`) | Estructura de registros `{"categoria": ..., "monto": ..., "descripcion": ...}` y totales por categoría |
| Bucles `for` y condicionales `if` | M3 (`#m3-leccion-1`), M4 (`#m4-leccion-1`) | Recorrido de gastos, validación `monto > 0` y acumulación |
| Funciones con parámetros y `return` | M7 (`#m7-leccion-1`, `#m7-leccion-3`) | `cargar_gastos`, `guardar_gastos`, `exportar_resumen` |
| Clases, atributos y métodos | M8 (`#m8-leccion-1`, `#m8-leccion-2`) | Clase `BitacoraViaje` con métodos `registrar()` y `total_por_categoria()` |
| Lectura y escritura con `with open()` | M9 (`#m9-leccion-1`, `#m9-leccion-2`) | Escritura del reporte `.txt` y manejo seguro de archivos |
| Excepciones `try / except` | M9 (`#m9-leccion-3`) | Recuperación ante `FileNotFoundError`, `json.JSONDecodeError` y registros inválidos |
| Persistencia JSON | M9 (`#m9-leccion-4`) | Serialización con `json.dump(..., ensure_ascii=False)` y lectura con `json.load()` |

## 4. Arquitectura en 3 etapas y criterios de aceptación

1. **Etapa 1 — Persistencia segura (`ej-m9-p3-1`, guiada, nivel 1):**
   - Implementar `cargar_gastos(ruta)` y `guardar_gastos(ruta, gastos)`.
   - Criterios: guarda y recupera listas con tildes en JSON válido; si el archivo no existe o contiene JSON corrupto, `cargar_gastos` devuelve `[]` sin lanzar excepción.
2. **Etapa 2 — Gestor orientado a objetos (`ej-m9-p3-2`, aplicada, nivel 2):**
   - Implementar la clase `BitacoraViaje(ruta)` reutilizando `cargar_gastos` y `guardar_gastos`.
   - Métodos: `registrar(categoria, monto, descripcion)` (rechaza `monto <= 0` devolviendo `False`; si es válido agrega el registro, guarda en disco y devuelve `True`) y `total_por_categoria()` (devuelve `{categoria: suma}`).
   - Criterios: una nueva instancia de `BitacoraViaje(ruta)` sobre el mismo archivo recupera los registros guardados previamente.
3. **Etapa 3 — Reporte resiliente en texto plano (`ej-m9-p3-3`, reto, nivel 3):**
   - Implementar `exportar_resumen(ruta_json, ruta_txt)` que lee el JSON, salta registros corruptos (faltan claves o monto no numérico/no positivo) usando `try / except`, escribe líneas ordenadas alfabéticamente `categoria: $total` más una línea final `TOTAL: $gran_total` en `ruta_txt`, y devuelve la cantidad de registros válidos procesados.

## 5. Rúbrica de autoevaluación (5 ítems)

1. **Cierre automático de archivos:** Todas las lecturas y escrituras usan `with open(..., encoding="utf-8")` sin llamadas manuales a `.close()`.
2. **Manejo específico de excepciones:** Solo se capturan excepciones concretas (`FileNotFoundError`, `json.JSONDecodeError`, `KeyError`, `TypeError`, `ValueError`), nunca `except:` desnudo.
3. **Separación de responsabilidades:** La persistencia (`cargar_gastos` / `guardar_gastos`), la lógica de negocio (`BitacoraViaje`) y la exportación (`exportar_resumen`) viven en funciones/métodos claros que colaboran entre sí.
4. **Persistencia real verificada:** Crear una segunda instancia apuntando a la misma ruta recupera los gastos registrados por la primera.
5. **Tolerancia a datos sucios:** Un archivo inexistente, vacío, con JSON roto o con registros incompletos nunca detiene el programa con un traceback sin controlar.
