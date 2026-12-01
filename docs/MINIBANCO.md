# Mini Banco — Arquitectura del Proyecto Hilo Conductor (Módulos 13 a 18)

> **Regla de oro:** Mini Banco **crece, no se reescribe**. Cada módulo de la Fase 4 (M13–M18) amplía las mismas entidades y contratos públicos que nacieron en el Proyecto Integrador 4 del Módulo 12 (`CuentaBancaria(titular, saldo=0, moneda="CLP")` y `MiniBanco`).

## 1. Punto de partida heredado del Módulo 12 (`m12-proyecto-4`)

Al cerrar el Módulo 12 (`docs/PROYECTO4.md`), el lector construyó:
- `CuentaBancaria(titular, saldo=0, moneda="CLP")` con `depositar(monto)`, `retirar(monto)`, `resumen()` y `self.movimientos`.
- `MiniBanco` con `abrir_cuenta(titular, saldo=0)`, `transferir(origen, destino, monto)` y `ranking_por_saldo()`.
- Validación básica de montos positivos mediante `ValueError`.

## 2. Entidades y API pública de Mini Banco v1 (Módulo 13)

En el Módulo 13 elevamos ese diseño con herramientas de POO avanzada manteniendo total compatibilidad con los nombres anteriores:

1. **`Dinero(monto: int, moneda: str = "CLP")`** (`@dataclass(frozen=True, slots=True)`):
   - Inmutable y comparable (`__eq__`, `__lt__`, `__add__`).
   - Impide sumar o comparar monedas distintas lanzando `ValueError`.
2. **`Transaccion(tipo: str, monto: int, detalle: str)`** (`@dataclass(frozen=True, slots=True)`):
   - Registro inmutable y compacto en memoria de cada depósito, retiro o transferencia.
3. **`AuditoriaMixin`**:
   - Mixin reutilizable que registra eventos con `registrar_evento(mensaje)` y expone `self.auditoria`.
4. **`CuentaBase(ABC)`** (contrato formal con `@abstractmethod`):
   - Define la interfaz mínima obligatoria: propiedad `saldo`, `depositar(monto)` y `retirar(monto)`.
5. **`CuentaBancaria(AuditoriaMixin, CuentaBase)`**:
   - Encapsula `_saldo` mediante `@property saldo` (solo lectura externa; cambios únicamente vía `depositar`/`retirar`).
   - Implementa protocolo contenedor sobre sus movimientos (`__len__`, `__getitem__`, `__iter__`, `__contains__`).
   - Método de fábrica `@classmethod desde_diccionario(cls, datos)`.
6. **`CuentaCorriente(CuentaBancaria)`**:
   - Extiende `CuentaBancaria` admitiendo `limite_sobregiro >= 0`.
7. **`MiniBanco`**:
   - Contenedor de cuentas por titular (`__len__`, `__contains__`, `__getitem__`, `__iter__`), `abrir_cuenta(...)` y `transferir(origen, destino, monto)`.

## 2B. Evolución a Mini Banco v2 (Módulo 14 — Errores, Recursos y Datos)

Partiendo de exactamente las mismas clases públicas de M13 (`Dinero`, `Transaccion`, `CuentaBase`, `CuentaBancaria`, `CuentaCorriente`, `MiniBanco`), el Módulo 14 añade tres capas de robustez sin romper compatibilidad:

1. **Jerarquía propia de excepciones de dominio** (reemplaza los `ValueError` genéricos marcados en `#m13-proyecto-minibanco` manteniendo herencia múltiple con `ValueError` para no romper código existente):
   - `ErrorBanco(Exception)`: raíz de todos los errores del dominio bancario.
   - `MontoInvalidoError(ErrorBanco, ValueError)`: montos `<= 0` o monedas incompatibles.
   - `SaldoInsuficienteError(ErrorBanco, ValueError)`: retiros o transferencias que superan `saldo + limite_sobregiro`.
   - `PersistenciaBancoError(ErrorBanco)`: fallos al leer o decodificar el archivo JSON de respaldo, siempre encadenados con `raise PersistenciaBancoError(...) from err`.
2. **Trazabilidad estructurada con `logging`:**
   - Logger nombrado `logging.getLogger("minibanco")` con formato determinista `%(levelname)s:%(name)s:%(message)s` (sin `%(asctime)s` en pruebas automatizadas) emitiendo `INFO` en operaciones válidas y `WARNING`/`ERROR` en rechazos o archivos corruptos.
3. **Persistencia JSON con serializador `default=` propio y fechas `datetime`:**
   - Serializador explícito `serializar_banco(obj)` que convierte `datetime`/`date` a ISO 8601 (`obj.isoformat()`), `Dinero`/`Transaccion` vía `asdict()` y lanza `TypeError` ante tipos no soportados (en lugar de recurrir a `default=str`).
   - `guardar_estado(ruta)` y `cargar_estado(ruta)` ejecutados sobre VFS, manejando archivos faltantes y archivos JSON corruptos (`json.JSONDecodeError` encadenado con `raise ... from`).

## 2C. Evolución a Mini Banco v3 (Módulo 15 — Herramientas Profesionales)

Sin reescribir las clases ni cambiar la API pública de M13/M14, el Módulo 15 profesionaliza el empaquetado, el tipado y las pruebas de Mini Banco:

1. **Estructura de paquete y `pyproject.toml`:**
   - Paquete `minibanco/` (`__init__.py`, `excepciones.py`, `modelos.py`, `cuentas.py`, `banco.py`) + `tests/` + `pyproject.toml` validable con `tomllib.loads()`.
2. **Anotaciones de tipos (`type hints`) en toda la API pública:**
   - Firmas anotadas en `CuentaBancaria`, `MiniBanco` y `serializar_banco` verificables en ejecución mediante `typing.get_type_hints()` (sin `Any` innecesario).
3. **Suite de pruebas estilo `pytest` verificada con mutantes:**
   - Funciones `test_*` independientes con `assert` simples (y un mini-ejecutor estándar compatible con Pyodide que descubre `test_*` y verifica excepciones), probadas contra la implementación sana (`OK`) y contra ≥ 2 mutantes defectuosos (`FAILED`).

## 2D. Evolución a Mini Banco v4 (Módulo 16 — Algoritmos y Estructuras de Datos)

Sobre la misma API pública de `CuentaBancaria` y `MiniBanco` heredada de M13–M15, el Módulo 16 optimiza las operaciones sobre grandes historiales de transacciones:

1. **Índice por tabla hash con encadenamiento (`IndiceHashCuentas`):**
   - Implementación didáctica propia con cubetas (`buckets`) y búsqueda promedio `O(1)` para localizar cuentas por titular sin depender de barridos lineales `O(n)`.
2. **Ordenamiento `O(n log n)` propio (`merge_sort_transacciones`):**
   - Ordena listas de transacciones por `monto` o `fecha` implementando Merge Sort estable desde cero (sin usar `sorted()` ni `.sort()`).
3. **Búsqueda binaria `O(log n)` sobre historial ordenado (`buscar_monto_binaria`):**
   - Localiza un monto exacto en un historial ordenado devolviendo `(indice, comparaciones)` y garantizando `comparaciones <= ceil(log2(n)) + 2`.

## 3. Invariantes del dominio

- **Montos estrictamente positivos:** todo depósito, retiro o transferencia exige `monto > 0`; en caso contrario se lanza `ValueError` (en M14 se especializará con `MontoInvalidoError(ValueError)`).
- **Saldo protegido:** `CuentaBancaria` nunca permite `saldo < 0` (`ValueError` por fondos insuficientes); `CuentaCorriente` exige `saldo >= -limite_sobregiro`.
- **Coherencia monetaria:** operar dos objetos `Dinero` con monedas distintas lanza `ValueError`.
- **Inmutabilidad de registros:** toda `Transaccion` ya emitida es inmutable (`frozen=True`).

## 4. Hoja de ruta evolutiva (M13 → M18)

| Módulo | Qué añade a Mini Banco (sin reescribir lo anterior) |
| :---: | :--- |
| **M13** | **Mini Banco v1 (POO avanzada):** `Dinero`, `Transaccion`, `CuentaBase(ABC)`, `@property`, `AuditoriaMixin`, protocolo contenedor en `CuentaBancaria`/`MiniBanco`, `@dataclass` y `__slots__`. |
| **M14** | **Robustez y persistencia:** jerarquía propia de excepciones (`ErrorBanco`, `SaldoInsuficienteError`, `MontoInvalidoError`), `logging` estructurado, gestores de contexto (`with`) y respaldo/carga en JSON. |
| **M15** | **Calidad y empaquetado:** estructura de paquete, suite automatizada con `pytest` y fixtures, tipado estático y herramientas de linting. |
| **M16** | **Algoritmos sobre movimientos:** búsqueda binaria por fecha/monto, ordenamiento eficiente y análisis de complejidad sobre historiales grandes. |
| **M17** | **Texto y comprobantes:** validación de RUT/cuentas y extracción de transferencias desde cartolas de texto con expresiones regulares (`re`). |
| **M18** | **Concurrencia y rendimiento:** procesamiento concurrente de lotes de transferencias, perfilado y comparación de hilos/procesos/async. |
## 2E. Evolución a Mini Banco v5 (Módulo 17 — Texto, Unicode y Regex)

Mini Banco v5 extiende directamente los módulos de **v4 (Módulo 16)** (`IndiceCuentas`, invariantes de saldo no negativo, montos positivos y bitácora ordenada) sin reescribir ni renombrar sus interfaces públicas. Incorpora una capa de **ingesta de extractos de texto plano y generación de reportes formateados**:

- **Normalización Unicode y limpieza de glosas:** cada descripción/glosa importada se normaliza a `NFC`, colapsa espacios repetidos y permite comparaciones insensibles a mayúsculas/tildes mediante `unicodedata.normalize("NFD", ...)` + `.casefold()`.
- **Validación e ingesta con expresiones regulares con grupos con nombre (`(?P<...>)`):** analiza líneas de extracto con formato `YYYY-MM-DD | TIPO | CUENTA | MONTO | GLOSA` (donde `TIPO` ∈ `{ABONO, CARGO}` y `MONTO` es entero positivo). Las líneas mal formadas o con campos inválidos se rechazan y se registran en una lista de errores con su número de línea **sin abortar ni corromper el resto del lote**.
- **Aplicación sobre Mini Banco v4:** cada movimiento válido actualiza el saldo en `IndiceCuentas` respetando las invariantes de v1–v4 (un `CARGO` que excede el saldo disponible se rechaza como error de negocio sin alterar el estado).
- **Reporte de cartola formateado:** genera un resumen tabular alineado con f-strings avanzados (`:<`, `:>`, `:,.0f`) y ajuste de glosas largas con `textwrap.shorten`.
## 2F. Evolución a Mini Banco v6 (Módulo 18 — Concurrencia y Cierre)

Mini Banco v6 cierra la evolución del proyecto integrador partiendo directamente de **v4 (`IndiceCuentas`, M16)** y **v5 (`parsear_extracto`, M17)** sin reescribir ni renombrar sus interfaces públicas. Añade procesamiento concurrente seguro sobre lotes de transferencias:

- **Condición de carrera demostrada y protegida:** reproduce de forma determinista el intercalado leer-esperar-escribir sin protección (pérdida de actualizaciones sobre el saldo) y corrige la sección crítica envolviendo la lectura-validación-escritura con `threading.Lock` (o `asyncio.Lock` en el flujo asíncrono).
- **Lotes concurrentes con límite de concurrencia:** procesa múltiples extractos de sucursales en paralelo cooperativo con `asyncio.gather` y `asyncio.Semaphore(limite)`, garantizando resultados ordenados e independientes del orden de finalización.
- **Pipeline completo M13 → M18:** normaliza e ingesta extractos de texto (v5), aplica movimientos concurrentemente con `asyncio.Lock` sobre `IndiceCuentas` (v4), preserva todas las invariantes de v1–v5 (saldos no negativos, montos positivos, rechazo sin abortar) y entrega el reporte formateado final.
## 2G. Evolución a Mini Banco v7 (Ruta Bases de Datos — `sqlite3`)

Mini Banco v7 extiende la arquitectura de **v6 (Módulo 18)** añadiendo persistencia relacional con `sqlite3` sin romper ni reescribir los nombres públicos ni las invariantes de negocio:

- **Interfaz de repositorio intercambiable (JSON / SQLite):** define los métodos comunes `registrar_cuenta(cuenta_id, titular, saldo)`, `obtener_cuenta(cuenta_id)` y `transferir(origen_id, destino_id, monto)` para que tanto el repositorio en memoria/JSON como `RepositorioSQLite(ruta_o_memoria)` compartan exactamente el mismo contrato y puedan intercambiarse sin tocar la lógica de negocio.
- **Esquema relacional con restricciones:** tablas `cuentas (id TEXT PRIMARY KEY, titular TEXT NOT NULL, saldo INTEGER NOT NULL CHECK (saldo >= 0))` y `transacciones (id INTEGER PRIMARY KEY AUTOINCREMENT, origen_id TEXT REFERENCES cuentas(id), destino_id TEXT REFERENCES cuentas(id), monto INTEGER NOT NULL CHECK (monto > 0), glosa TEXT NOT NULL)` con `PRAGMA foreign_keys = ON`.
- **Transferencia atómica (todo o nada):** ejecuta el débito en origen, el crédito en destino y el registro en `transacciones` dentro de una única transacción (`with con:` / `commit()` / `rollback()`). Si cualquier paso falla (por saldo insuficiente o cuenta inexistente), toda la transferencia se revierte dejando ambos saldos intactos.
## 2H. Evolución a Mini Banco v8 (Ruta Automatización — CLI con `argparse`)

Mini Banco v8 añade una interfaz de línea de comandos (`CLI`) sobre el contrato de repositorio común de **v7 (SQLite / Memoria-JSON)** sin reescribir ni cambiar los nombres públicos previos:

- **Punto de entrada verificable `main(argv=None, repo=None)`:** recibe una lista de argumentos explícita (o usa `sys.argv[1:]` si `argv is None`) y un repositorio cualquiera compatible con el contrato de v7 (`registrar`, `obtener`, `transferir` / `depositar` / `retirar`).
- **Subcomandos con `argparse` (`prog="minibanco"`):**
  - `depositar --cuenta ID --monto N`: abona `N > 0` y devuelve código de salida `0`.
  - `retirar --cuenta ID --monto N`: descuenta `N > 0` si hay saldo suficiente; ante error de dominio (`KeyError`, `ValueError` o sobregiro) escribe en `stderr` y devuelve código distinto de `0` (por ejemplo `1`).
  - `saldo --cuenta ID`: imprime el saldo actual y devuelve `0` (o `1` si la cuenta no existe).
  - `exportar --salida RUTA`: exporta las cuentas ordenadas por `id` en formato CSV o JSON hacia el archivo indicado en el VFS/disco.
- **Intercambiabilidad verificada:** ejecutar exactamente la misma secuencia de subcomandos CLI produce idéntica salida y códigos de retorno tanto con `RepositorioMemoria` como con `RepositorioSQLite` de v7.

## 2I. Evolución a Mini Banco v9 (Ruta Web y APIs — API HTTP conceptual)

Mini Banco v9 expone el núcleo y los repositorios intercambiables de **v7/v8** (Memoria/JSON y `RepositorioSQLite`) como una API HTTP pura sin servidor real ni dependencias externas, manteniendo intactos los nombres públicos anteriores:

- **Contrato `manejar(solicitud, repo, token_esperado="tok-demo-seguro")`:** recibe un diccionario `{"metodo": ..., "ruta": ..., "cabeceras": {...}, "cuerpo": ...}` y devuelve `{"estado": int, "cabeceras": {"Content-Type": "application/json; charset=utf-8"}, "cuerpo": str}` con JSON serializado mediante `sort_keys=True`.
- **Rutas y códigos de estado:**
  - `GET /cuentas/{id}` → `200` con la ficha JSON de la cuenta, o `404` si no existe.
  - `POST /cuentas/{id}/depositos` → `201` con el nuevo saldo si el JSON trae `monto > 0` entero; `400` si el JSON está mal formado; `422` si faltan campos o `monto <= 0`; `404` si la cuenta no existe.
  - `POST /transferencias` → `201` si transfiere atómicamente entre cuentas válidas; `409` si hay saldo insuficiente (sin modificar ningún saldo); `400` si el JSON es inválido; `422` si la entrada viola reglas de esquema (por ejemplo monto no entero o negativo, o cuenta origen igual a destino); `404` si alguna cuenta no existe.
- **Autenticación conceptual:** valida cabecera `Authorization: Bearer <token>` contra un token de prueba fijo explícito (`401` si falta o no coincide), explicando que en producción los secretos jamás viven en el código fuente.
- **Intercambiabilidad verificada:** exactamente la misma batería de solicitudes HTTP simuladas devuelve idénticos códigos, cabeceras, cuerpos JSON y estados finales tanto sobre `RepositorioMemoria` (JSON) como sobre `RepositorioSQLite`.

## 2J. Evolución a Mini Banco v10 (Ruta de Datos — Reporte estadístico con `Decimal`)

Mini Banco v10 parte directamente de las transacciones y cuentas de **v7/v8/v9** sin reescribir ni alterar sus nombres públicos, agregando un módulo de análisis estadístico y exportación usando exclusivamente la biblioteca estándar:

- **Montos exactos con `decimal.Decimal`:** convierte montos de texto o enteros a `Decimal` para sumar totales por categoría y por mes (`YYYY-MM`) sin errores binarios de punto flotante (`0.1 + 0.2`).
- **Ingesta tolerante y auditable:** al leer un CSV de movimientos con posibles filas mal formadas (monto vacío o no numérico) o duplicadas (mismo `id_tx`), descarta las inválidas/duplicadas y reporta el conteo exacto de descartes y su motivo sin abortar el análisis.
- **Resumen estadístico e histograma:** calcula media, mediana (`statistics.mean`, `statistics.median`), detecta transacciones atípicas (por ejemplo `monto > 2 * mediana`), dibuja un histograma de texto alineado por categoría y exporta el resumen agregado a CSV con `csv.DictWriter(..., newline="")`.
