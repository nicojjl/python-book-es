# El Lenguaje de Programación Python (Libro Interactivo)

Libro web en español para aprender **Python 3** paso a paso, con tipografía estilo LaTeX, ejecución directa en el navegador y ejercicios autocorregibles.

**Sitio publicado en GitHub Pages:** https://nicojjl.github.io/python-book-es/

## Funcionalidades principales

- **Python 3 en el navegador (Pyodide):** edita y ejecuta código directamente sin instalar nada.
- **Juez local anti-trampa (Pyodide + AST):** valida los resultados de cada caso de prueba (incluyendo `input()` simulado) y analiza el árbol sintáctico (`ast` y `tokenize`) para evitar soluciones tramposas.
- **Autoguardado de borradores y progreso:** guarda automáticamente tu código en progreso, ejercicios resueltos y lecciones completadas en `localStorage`.
- **Widgets interactivos:** simulador de ejecución paso a paso, visualizador de índices de listas, demo en vivo de mutaciones (`append`, `insert`, `pop`, `remove`, `del`), comparador `sort()` vs `sorted()` y juego de `IndexError`.
- **4 temas visuales:** *Papel* (`paper`), *Claro* (`light`), *Oscuro* (`coal`) y *Noche* (`ayu`).
- **Temporizador Pomodoro integrado:** reloj compacto en el topbar con anillo SVG, presets, duración configurable y alerta sonora con Web Audio API.

## Cómo ejecutarlo en local

1. Clona o descarga este repositorio.
2. Inicia un servidor HTTP estático en la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

3. Abre `http://localhost:8000` en tu navegador.
