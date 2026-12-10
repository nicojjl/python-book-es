# Proyecto de Portafolio Final (`python-book-es`)

## 1. Objetivo

El proyecto de portafolio cierra el recorrido del libro integrando fundamentos (M1–M7), programación estructurada y orientada a objetos (M8–M12), prácticas profesionales (M13–M15), análisis algorítmico (M16), texto y concurrencia (M17–M18) y al menos una ruta opcional (`mdb`, `mauto`, `mweb` o `mdatos`). Este portafolio evalúa capacidad técnica observable sobre un problema completo; **no constituye una certificación laboral ni garantiza empleabilidad**.

---

## 2. Opciones de proyecto

### Opción A (Oficial con arnés automático parcial): Gestor de Feria Agrícola con API pura y Reporte Estadístico
*Integra:* M1–M18 + `mweb` + `mdatos`.
*Por qué es la opción oficial:* se ejecuta al 100 % en memoria dentro de Pyodide sin depender de puertos TCP ni red real, permitiendo verificar automáticamente su comportamiento de API y análisis de datos en el navegador.

- **Requisitos funcionales:**
  1. Cargar catálogo y ventas desde CSV con `csv.DictReader` y `Decimal`, descartando filas inválidas o duplicadas y reportando conteo de descartes.
  2. Exponer una función `manejar_feria(solicitud, repo)` con `GET /productos/{id}`, `POST /ventas` (validando `400`, `404`, `409` por stock insuficiente, `422` por esquema/monto inválido) y `GET /reporte`.
  3. Generar resumen estadístico (total por categoría en `Decimal`, media, mediana, productos más vendidos con desempate determinista) e histograma en texto.
- **Restricciones:** solo biblioteca estándar de Python 3.12; sin `eval`/`exec`; `Decimal` para dinero; salidas deterministas con `sorted()`.
- **Criterios de aceptación verificables:**
  1. Ante CSV con fila corrupta y duplicada, reporta exactamente los descartes sin abortar.
  2. `POST /ventas` con stock insuficiente responde `409` sin descontar stock.
  3. `POST /ventas` con JSON roto responde `400` y con monto booleano/negativo responde `422`.
  4. `GET /reporte` calcula totales exactos con `Decimal` y mediana correcta.
  5. Misma secuencia de operaciones produce idéntico resultado en dos ejecuciones.

### Opción B: Gestor de Cooperativa de Ahorro con CLI (`argparse`) y SQLite
*Integra:* M1–M18 + `mauto` + `mdb`.

- **Requisitos funcionales:**
  1. Esquema SQLite (`cuentas`, `movimientos`) con `PRAGMA foreign_keys = ON` y `CHECK (saldo >= 0)`.
  2. Interfaz CLI `main(argv=None, repo=None)` con subcomandos `registrar`, `depositar`, `retirar`, `transferir` y `exportar --salida ...`.
  3. Transacciones atómicas (`with con:`) y exportación idempotente en CSV/JSON.
- **Restricciones:** consultas SQL parametrizadas con `?` (cero f-strings en SQL); código de salida `0` en éxito y distinto de `0` con mensaje en `stderr` ante error.
- **Criterios de aceptación verificables:**
  1. Transferencia con saldo insuficiente revierte débito y crédito dejando ambos saldos intactos.
  2. CLI retorna `2` ante sintaxis inválida y `1` ante error de negocio.
  3. Dos exportaciones consecutivas generan exactamente el mismo archivo.

### Opción C: Analizador de Extractos Bancarios con Regex Unicode y Reporte Estadístico
*Integra:* M1–M18 (especialmente M17 y M18) + `mdatos`.

- **Requisitos funcionales:**
  1. Normalizar glosas Unicode (`NFC` / `NFD` + `casefold`) y extraer campos mediante regex con grupos con nombre (`(?P<...>)`).
  2. Procesar múltiples sucursales de forma concurrente segura (`asyncio.gather` + `asyncio.Lock` o `Semaphore`).
  3. Emitir reporte de totales por categoría con `Decimal`, atípicos (`> 2 * mediana`) y gráfico SVG accesible.
- **Restricciones:** sin `re.sub` destructivo ni `time.sleep` en corrutinas; líneas mal formadas se registran sin abortar el lote.
- **Criterios de aceptación verificables:**
  1. Extracto mixto con líneas válidas e inválidas procesa todas las válidas y reporta el número de línea de cada error.
  2. Concurrencia sobre 10 sucursales no pierde ninguna actualización de saldo.
  3. El SVG generado escapa etiquetas con `html.escape` e incluye `<title>` y `<desc>`.

---

## 3. Qué verifica el navegador y qué queda para autoevaluación

- **Verificable automáticamente en el juez (`ej-mportafolio-3`):** correctitud funcional de la Opción A frente a ≥ 6 pruebas de aceptación (incluyendo 2 ocultas), integridad del estado ante errores (`400`/`409`/`422`) y cumplimiento estructural AST (sin `eval`, sin `split()` sobre CSV, sin `except: pass`).
- **NO verificable en el navegador (autoevaluación con la rúbrica):** estilo de código, claridad de nombres, calidad de la documentación (`README.md`), cobertura de tu propia suite `pytest`/`unittest` local y justificación de decisiones de diseño.

---

## 4. Rúbrica de evaluación (8 criterios × 4 niveles observables)

| Criterio | 1. Inicial | 2. En desarrollo | 3. Competente | 4. Destacado |
|---|---|---|---|---|
| **1. Correctitud** | Falla en casos básicos o muta estado ante entradas inválidas. | Cumple el flujo principal, pero falla en casos borde (vacíos, `409`/`422`). | Pasa todos los casos principales y borde sin corromper estado. | Pasa todas las pruebas de aceptación y mantiene invariantes bajo entradas adversas. |
| **2. Pruebas** | Sin pruebas automatizadas o con aserciones vacías. | Prueba solo el camino feliz en 1 o 2 casos. | Incluye pruebas unitarias de éxito, error y casos borde con datos distintos. | Suite modular reproducible con cobertura de integración, bordes y regresiones. |
| **3. Estructura** | Todo en un único bloque o script monolítico acoplado. | Separa algunas funciones, pero mezcla E/S con lógica de negocio. | Separa claramente dominio, persistencia/transporte e interfaz en módulos. | Arquitectura limpia por capas con interfaces intercambiables y bajo acoplamiento. |
| **4. Manejo de errores** | Usa `except: pass` o deja caer excepciones sin capturar. | Captura excepciones genéricas devolviendo mensajes ambiguos. | Captura excepciones específicas e informa códigos/mensajes claros sin mutar estado. | Valida entradas temprano (*fail-fast*), registra errores y preserva atomicidad. |
| **5. Legibilidad** | Nombres crípticos (`x`, `aux1`) y funciones muy largas. | Nombres comprensibles en su mayoría, con repetición de código. | Código claro, funciones cortas, identificadores en español consistentes. | Lectura fluida sin comentarios redundantes; cada función tiene una responsabilidad única. |
| **6. Biblioteca estándar** | Reimplementa CSV/URL/JSON con `split` o concatenación manual. | Usa módulos estándar básicos, pero con `float` para dinero o `groupby` sin ordenar. | Elige adecuadamente `csv`, `Decimal`, `argparse`, `sqlite3` o `statistics`. | Aprovecha idioma estándar de forma precisa y determinista (`sort_keys`, `sorted`, `hmac`). |
| **7. Documentación** | Sin `README` ni explicación de uso o instalación. | `README` mínimo sin ejemplos de ejecución ni estructura. | `README` claro con estructura del repo, comandos de prueba y contrato público. | Documentación completa con ejemplos reproducibles, límites conocidos y guía de pruebas. |
| **8. Decisiones justificadas** | No explica por qué eligió estructuras o formatos. | Menciona decisiones sin comparar alternativas. | Justifica al menos 2 decisiones clave (p. ej. `Decimal`, transporte inyectable). | Analiza compromisos (*trade-offs*) de diseño, complejidad y seguridad con claridad. |

---

## 5. Revisión, 2 pruebas propias y depuración (D9)

Cada hito de la cadena Mini Banco (`M13` a `v10`) y el proyecto final incorporan una sección interactiva previa al cierre con cuatro pasos:

1. **Rúbrica de autoevaluación (4 criterios):** Funciona, Legible, Probado y Manejo de errores.
2. **Lista de *code review* (5 preguntas):** revisión estructurada de invariantes, tipos y edge cases antes de entregar.
3. **2 pruebas propias previas:** redacción de 2 `assert` propios antes de someter el código al juez oficial.
4. **Bug sutil planificado:** fragmento con un fallo realista (aliasing, mutable default, `bool` como `int`, `groupby` sin ordenar, etc.) para diagnosticar con el depurador paso a paso (`🔍 Paso a paso`).
