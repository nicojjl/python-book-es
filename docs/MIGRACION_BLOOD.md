# Migración a Blood · misiones

Blood 0.0.22 (pre-alpha, compilador bf91a928). La migración se centra en componentes internos y requiere medir el costo completo, incluidos carga, preparación y transferencia de memoria. Las pruebas de comportamiento existente se conservan.

| Misión | Objetivo | Estado |
| --- | --- | --- |
| B01 | Compilador, primera biblioteca WASM, prueba diferencial y medición inicial | ✅ |
| B02 | Evaluar distancia de edición y alineación de Speaking | Pendiente |
| B03 | Evaluar búsqueda e índices con texto real del libro | Pendiente |
| B04 | Verificar productos, pivoteo y algoritmos de optimización | Parcial: productos comprobados |
| B05 | Evaluar grafos, transporte y asignación | Pendiente |
| B06 | Comparar con HiGHS y verificar certificados | Pendiente |
| B07 | Evaluar validación de certámenes y datos | Pendiente |
| B08 | Evaluar cálculo de repaso de Anki | Pendiente |
| B09 | Integrar los componentes que mejoren el rendimiento con pruebas de paridad y recuperación | Pendiente |
| B10 | Verificar CSP, operación offline, móvil y suite completa | Pendiente |

## B01 · evidencia reproducible

- Compilador oficial de Windows v0.0.22, SHA-256 del ZIP: 52292dd17861f8f33edab7b8f395e52487d184c5da01c6e2392d2cb2132cfbff.
- `npm run build:blood`: compila con Blood 0.0.22 para wasm32-unknown. Define `BLOOD_COMPILER` si el ejecutable no está en PATH.
- `npm run test:blood`: prueba 1.000 matrices y valida que el módulo no requiera importaciones del host. Se ejecuta en la suite principal sin instalar el compilador en CI.
- `npm run bench:blood`: cinco mediciones, mediana de 10.000 productos para 100 filas y 20 variables. Windows/Node local: JavaScript 20,46 ms; Blood 74,00 ms, incluyendo copia de datos; módulo 3.195 bytes. El núcleo funciona, pero el producto matricial actual tiene mejor rendimiento en JavaScript para esta carga.
- El compilador nativo de Windows requiere bibliotecas del SDK/MSVC que no están disponibles en esta máquina. El compilador cruzado WASM funciona con LLVM instalado. La prueba diferencial ejecuta el binario compilado directamente en Node.
- La biblioteca se conserva como experimento reproducible y aún no se carga desde la página. Las siguientes misiones deben identificar una mejora real antes de cambiar una ruta activa.
