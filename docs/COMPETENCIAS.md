# Rúbrica de Competencias por Nivel (`python-book-es`)

Esta rúbrica describe **conductas técnicas observables** verificadas dentro del libro. No declara tiempos de estudio en horas ni promesas de empleabilidad: cada competencia enlaza a la lección que la enseña y al ejercicio o examen que la evidencia.

## 1. Nivel Fundamentos (M1–M7)
- **Variables, entrada/salida y aritmética:** lee datos y formatea salidas numéricas sin concatenar resultados precalculados ([M1-L1](#m1-leccion-1), `ej-m1-1-2`).
- **Control de flujo y bucles:** escribe condicionales `if/elif/else` y bucles `for`/`while` sin condiciones triviales ni bucles infinitos ([M4-L1](#m4-leccion-1), `ej-m4-1-1`, [M6-L1](#m6-leccion-1), `ej-7-1`).
- **Estructuras de datos básicas:** manipula listas y diccionarios sin aliasing accidental ([M3-L1](#m3-leccion-1), `ej-m3-1-1`, [M5-L1](#m5-leccion-1), `ej-6-12`).
- **Funciones puras y composición:** encapsula lógica en funciones con `return` explícito y sin argumentos mutables por defecto ([M7-L1](#m7-leccion-1), `ej-8-1`, examen `ej-mexam-fundamentos-1`).

## 2. Nivel Programador (M8–M12)
- **Programación orientada a objetos:** define clases, métodos, herencia con `super()` y encapsulación ([M8-L1](#m8-leccion-1), `ej-9-1`, `ej-m8-6-1`).
- **Archivos, JSON y excepciones:** lee/escribe archivos con `with` y captura excepciones específicas ([M9-L1](#m9-leccion-1), `ej-10-1`, `ej-m9-p3-1`).
- **Pruebas unitarias y estilo pythónico:** escribe pruebas `unittest`, comprensiones, `enumerate`/`zip` y funciones avanzadas con `lambda`, decoradores y generadores ([M10-L1](#m10-leccion-1), [M11-L1](#m11-leccion-1), [M12-L1](#m12-leccion-1), examen `ej-mexam-programador-1`).

## 3. Nivel Profesional (M13–M15)
- **POO avanzada:** implementa métodos especiales (`__eq__`, `__lt__`), `@property`, `@dataclass` y `__slots__` ([M13-L1](#m13-leccion-1), `ej-m13-mb-1`).
- **Ingeniería y calidad:** maneja contexto, `logging`, CSV/JSON, `datetime`, `tomllib`, tipado estático y pruebas limpias ([M14-L1](#m14-leccion-1), [M15-L1](#m15-leccion-1), examen `ej-mexam-profesional-1`).

## 4. Nivel Algorítmico (M16)
- **Complejidad y estructuras clásicas:** implementa ordenamiento, búsqueda binaria, pilas/colas, grafos y programación dinámica sin atajos prohibidos ([M16-L1](#m16-leccion-1), `ej-m16-mb-1`, examen `ej-mexam-algoritmico-1`).

## 5. Nivel Experto (M17–M18)
- **Texto Unicode y regex:** normaliza Unicode (`NFD`/`NFC`) y extrae patrones con grupos con nombre (`(?P<...>)`) ([M17-L1](#m17-leccion-1), `ej-m17-mb-1`).
- **Concurrencia segura:** coordina tareas asíncronas con `asyncio.gather`, `Lock` y `wait_for` ([M18-L1](#m18-leccion-1), `ej-m18-mb-1`, examen `ej-mexam-experto-1`).
