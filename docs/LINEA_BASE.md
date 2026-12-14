# Línea base de verificación

| Comprobación | Comando | Resultado |
| --- | --- | --- |
| Sellado | `node tools/test-stamp.mjs` | 14 referencias y 150 hashes verificados |
| Service Worker | `node tools/test-sw.mjs` | Shell y listas opcionales verificados |
| Inventario HTML | `node tools/test-html-sinks.mjs` | 172 escrituras HTML verificadas |
| Pistas | `node tools/test-hints.mjs && node tools/test-judge-dom.mjs` | Normalización y renderizado con formato permitido verificados |
| Certámenes de inglés | `node ingles/tools/test-exam-workspace.mjs` | Intentos antiguos y nuevos verificados |
| Texto de referencia | `node tools/snapshot-visible.mjs` | 513 páginas verificadas |

Chromium headless local conservó el enunciado y la opción marcada al abrir un borrador de C2 de la revisión 1. La suite completa de navegador y la comparación de capturas tienen su propio resultado en GitHub. La [ejecución histórica de referencia](https://github.com/nicojjl/python-book-es/actions/runs/49163646645) registró 118 pruebas aprobadas y 48 diferencias visuales en CI.
