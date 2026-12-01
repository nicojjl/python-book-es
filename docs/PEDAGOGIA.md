# Contrato Pedagógico (`python-book-es`)

Este documento fija las reglas operativas para diseñar, escribir y revisar lecciones de **python-book-es**. No es teoría general: cada principio tiene una regla verificable.

## 1. Aprendiz objetivo y resultados esperados

- **Perfil:** persona hispanohablante con **cero conocimientos previos de programación**, que aprende directamente en el navegador sin instalar software (Pyodide v0.26.4 / Python 3.12).
- **Resultados esperados por nivel:**
  - **Fundamentos (M1–M7):** es capaz de escribir scripts cortos de consola que leen datos, toman decisiones con `if`, repiten tareas con `for`/`while`, organizan información en listas y diccionarios y encapsulan lógica en funciones limpias.
  - **Programador (M8–M12):** es capaz de modelar problemas con clases, leer y escribir archivos (texto/JSON), manejar excepciones, escribir pruebas unitarias con `unittest` y usar herramientas pythónicas (comprensiones, generadores, decoradores, `match/case`).
  - **Profesional (M13–M15):** es capaz de diseñar jerarquías orientadas a objetos con protocolos y `@dataclass`, registrar eventos con `logging`, estructurar proyectos con tipado estático (*type hints*), `pytest` y control de versiones con Git.
  - **Algorítmico (M16):** es capaz de analizar complejidad temporal y espacial (*Big-O*), elegir estructuras de datos adecuadas (pilas, colas, árboles, grafos) y aplicar patrones clásicos de resolución.
  - **Experto (M17–M18):** es capaz de procesar texto complejo con Unicode y expresiones regulares (*regex*), distinguir cuellos de botella de entrada/salida frente a CPU y escribir programas concurrentes con `asyncio`, hilos o procesos.

## 2. Principios operativos

1. **Carga cognitiva controlada**
   - *Regla:* introduce **un solo concepto nuevo** por sección `<h2>`. Todo ejemplo introductorio nuevo debe tener **≤ 7 líneas** de código ejecutable.
   - *Ejemplo:* al enseñar `print()`, muestra primero una sola línea con un saludo antes de introducir múltiples argumentos o saltos de línea.
2. **Andamiaje progresivo (*fading*: resuelto → completar → resolver)**
   - *Regla:* cada lección pasa por tres etapas en orden: ejemplo completo en playground, ejercicio guiado (★) con código base parcial, y ejercicios de aplicación/reto (★★ y ★★★) cada vez más abiertos.
   - *Ejemplo:* primero observas `print("Hola")`, luego completas un comprobante de compra casi listo (★) y al final diseñas un resumen desde cero (★★★).
3. **Ciclo PRIMM (Predecir, Ejecutar, Investigar, Modificar, Crear)**
   - *Regla:* antes de al menos un playground por lección, incluye un bloque **Predice** donde el aprendiz anota qué espera ver; después del playground, propón una mini-tarea de **Investiga / Modifica**.
   - *Ejemplo:* "¿Qué se imprimirá primero si hay tres `print()` seguidos?" → ejecuta → cambia el orden de dos líneas y comprueba el efecto.
4. **Práctica de recuperación y repaso intercalado**
   - *Regla:* cada lección incluye un mini-quiz de 3 preguntas ("Comprueba lo aprendido") donde al menos 1 pregunta retoma un concepto de una lección anterior (en M1-L1, retoma nociones de la introducción/hoja de ruta) y 1 pide aplicar lo aprendido a un caso nuevo.
   - *Ejemplo:* preguntar por qué un error en la línea 3 impide que se imprima la línea 1.
5. **Errores reales como material de enseñanza**
   - *Regla:* cada lección incluye **≥ 2 trampas comunes** en `.callout` mostrando el **mensaje de error real de Python** (por ejemplo, `SyntaxError: unterminated string literal`) y cómo leer la línea y el puntero `^`.
   - *Ejemplo:* mostrar qué ocurre al olvidar cerrar una comilla antes de que el aprendiz lo sufra solo.
6. **Retroalimentación inmediata y específica**
   - *Regla:* cada opción incorrecta del mini-quiz explica *por qué* es incorrecta; los tests del juez incluyen etiquetas descriptivas y casos borde claros.
   - *Ejemplo:* si elige "Python ejecuta línea 1 y falla en línea 2", el feedback aclara que Python revisa la sintaxis completa antes de ejecutar.
7. **Modelo mental antes que sintaxis**
   - *Regla:* explica qué ocurre "por dentro" con una analogía cotidiana antes de presentar la sintaxis formal. Los detalles de bajo nivel (como *bytecode* o PVM en M1-L1) van en un bloque plegable opcional (`<details>`).
   - *Ejemplo:* analogía de la receta y el cocinero traductor antes de mostrar `dis.dis()`.

## 3. Voz, estilo y glosario

- **Tono:** español neutro, trato de **"tú"**, frases cortas (idealmente ≤ 25 palabras) y tono de colega paciente, sin condescendencia ni tecnicismos sin explicar.
- **Contextos:** situaciones cotidianas latinoamericanas (boletas de almacén, pasajes de micro/bus, recetas de cocina, horarios de clases, envíos locales).
- **Identificadores de código:** en español, en `snake_case`, **sin tildes ni `ñ`** (`precio_pan`, `anio`, `mensaje_bienvenida`). Los textos dentro de comillas sí llevan ortografía española correcta.
- **Términos técnicos nuevos:** primero en español y la primera vez entre paréntesis el término en inglés. Glosario base:
  - código fuente (*source code*), intérprete (*interpreter*), consola o terminal (*shell/terminal*), modo interactivo (*REPL*), salida estándar (*stdout*), error de sintaxis (*SyntaxError*), traza de error (*traceback*), cadena de texto (*string*), variable (*variable*), función (*function*), prueba unitaria (*unit test*), pista (*hint*).

## 4. Reglas de código

- Cumplir **PEP 8** (4 espacios de indentación, nombres claros, espacios alrededor de operadores).
- **Salida determinista:** ningún playground ni test debe depender de la hora actual, red externa o aleatoriedad sin semilla fija.
- **Sin dependencias externas:** solo biblioteca estándar de Python 3.12 compatible con Pyodide v0.26.4.

## 5. Política de pistas y soluciones

- Todo ejercicio v2 incluye **3 pistas progresivas** (`hints: [h1, h2, h3]`):
  1. **Pista 1 (conceptual):** orienta qué idea o herramienta usar sin dar sintaxis exacta.
  2. **Pista 2 (estructural):** indica la forma general del código o qué parte revisar.
  3. **Pista 3 (casi completa):** muestra el esquema concreto dejando al aprendiz ensamblar el detalle final.
- Las pistas se revelan de una en una con **Pedir pista** y su contador persiste en `localStorage` (`pybook_hints_used_v1`).
- La **solución oficial** permanece bloqueada hasta que el aprendiz cumpla al menos una de estas condiciones: **≥ 3 intentos fallidos** o **haber visto todas las pistas**. Al desbloquearse, solicita confirmación explícita y muestra un mensaje breve de ánimo.

## 6. Definición de terminado (Checklist de lección v2)

| # | Criterio verificable | Validación |
| :---: | :--- | :--- |
| 1 | `<h1>` coincide con `title` del índice (salvo prefijo `Módulo N · Lección K`) | Automática (`validate.mjs`) |
| 2 | Bloque `.lesson-meta` con 3–5 objetivos medibles, prerrequisitos con enlace y tiempo estimado | Automática (`validate.mjs`) |
| 3 | Gancho inicial concreto (problema o pregunta) en ≤ 120 palabras | Revisión editorial |
| 4 | 2–4 secciones `<h2>` numeradas con 1 concepto nuevo por sección | Automática (`≥ 2 h2`) + editorial |
| 5 | Ejemplos introductorios ≤ 7 líneas, PEP 8 y deterministas | Revisión + ejecución automática |
| 6 | Al menos 1 bloque **Predice** (`.predict-box`) antes de un playground | Automática (`validate.mjs`) |
| 7 | 3–445 playgrounds ejecutables sin errores en Python 3.12 / Pyodide | Automática (`validate.mjs`) |
| 8 | ≥ 2 trampas comunes (`.callout.callout-trap`) con mensaje de error real | Automática (`validate.mjs`) |
| 9 | Widget presente solo si aclara un modelo mental, nunca decorativo | Revisión editorial |
| 10 | Mini-quiz "Comprueba lo aprendido" con exactamente 3 preguntas y feedback por opción | Automática (`validate.mjs`) |
| 11 | 2–376 ejercicios originales en niveles ★/★★/★★★, con ≥ 3 pistas, ≥ 3 tests (≥ 1 borde, ≥ 1 oculto) y `astChecks` | Automática (`validate.mjs`) |
| 12 | Rango de prosa pura: 900–1.300 palabras (sin código ni etiquetas HTML) | Automática (`validate.mjs`) |
| 13 | Cero `$...$` literales, cero IDs HTML duplicados y todos los `id` de widgets válidos | Automática (`validate.mjs`) |
| 14 | Resumen de cierre en 5 líneas + bloque "Qué sigue" con enlace a la siguiente lección | Revisión editorial |
## Cierre de Fase 4 (2026-11-30)

- **Cifras finales verificadas:** 26 módulos (M0–M18), 165 capítulos, 376 ejercicios autocorregibles, 445 playgrounds, 6 versiones evolutivas de Mini Banco (M13–M18) y Proyecto Final del Libro (`docs/PROYECTO_FINAL.md`).
- **Cobertura v2:** 100 % en lecciones y proyectos de M0–M18; `0` ejercicios legacy en M1–M18 (`npm run audit`).
- **Prueba con personas (`docs/PILOTO.md`):** guion documentado; sesiones presenciales/remotas pendientes de ejecución (riesgo abierto registrado en `docs/ESTADO_FASE4.md`).
