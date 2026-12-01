# Cómo contribuir a `python-book-es`

¡Gracias por tu interés en mejorar este libro interactivo de Python en español!

## Flujo de trabajo

1. Crea una rama descriptiva desde `main` (por ejemplo, `fix/typo-m3`).
2. Realiza cambios mínimos y atómicos usando prefijos convencionales (`fix:`, `feat:`, `docs:`, `style:`, `test:`, `chore:`, `ci:`).
3. **No renombres ni renumeres** los `id` existentes de lecciones ni de ejercicios (`ej-*`), ni las claves de `localStorage`, ya que el progreso guardado de los estudiantes depende de ellos.
4. Si modificas capítulos, ejercicios, CSS o JavaScript, regenera los artefactos estáticos y ejecuta toda la suite antes de abrir un Pull Request:

```bash
npm run build
npm test
```

Asegúrate de que `npm test` termine con código `0`.

## Licencias al contribuir

Al enviar una contribución a este repositorio, aceptas que:
- Tus cambios en **código** (HTML, CSS, JavaScript y scripts en `tools/`) se publiquen bajo la licencia **MIT** ([`LICENSE`](LICENSE)).
- Tus cambios en **contenido educativo** (textos de lecciones, ejercicios y pistas) se publiquen bajo la licencia **CC BY 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).
