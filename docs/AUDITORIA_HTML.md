# Auditoría de escrituras HTML

Alcance: `app.js` y todos los JavaScript bajo `js/`, incluidos `js/widgets/`. Se revisaron **197 escrituras** de `innerHTML` o `insertAdjacentHTML`. La lectura de `art.innerHTML` se documenta junto a la inserción del artículo.

| Clase | Origen | Escrituras |
| --- | --- | ---: |
| A | Contenido editorial propio, estructura fija o simulaciones con datos controlados por el código | 148 |
| B | Metadatos de catálogos, manifiestos y ejercicios | 5 |
| C | Entrada del usuario o valores derivados de ella, incluidos resultados de Python, errores y respaldos | 44 |

- `PyBook.html` escapa las interpolaciones por defecto. Los fragmentos generados por el propio helper y por el resaltador se componen sin una segunda codificación. Las interpolaciones de datos se usan en texto o atributos entre comillas. Los enlaces dinámicos apuntan a hashes internos.
- `html.exerciseText` admite `code`, `em`, `strong` y `br` sin atributos en enunciados y pistas. Las demás etiquetas se muestran literalmente. Los artículos de lección son documentos editoriales controlados por el repositorio.
- El modal Leitner interpolaba directamente contadores restaurados desde un respaldo. El tag escapa los contadores y los identificadores. Los errores de importación se muestran en diálogos nativos o mediante `textContent`.
- `npm run test:a11y` analiza las escrituras con Acorn. Rechaza construcciones nuevas sin escape. Para las construcciones propias de clase A que ya existían, la huella incluye la escritura y su función contenedora. Esta comprobación requiere revisión manual de las fuentes externas a esa función.

## Inventario por escritura

| Ubicación | Destino | Clase | Procedencia y tratamiento |
| --- | --- | --- | --- |
| [`app.js:517`](../app.js#L517) | `els.nav.innerHTML` | B | Catálogos de Inglés, metadatos y encabezados de capítulos |
| [`app.js:707`](../app.js#L707) | `codeEl.innerHTML` | A | Código editorial del artículo, resaltado con escape |
| [`app.js:731`](../app.js#L731) | `header.innerHTML` | B | Nombres de archivo del material de clase |
| [`app.js:835`](../app.js#L835) | `debugPanel.innerHTML` | C | Mensaje de error del trazador |
| [`app.js:1087`](../app.js#L1087) | `els.article.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`app.js:1094`](../app.js#L1094) | `els.article.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`app.js:1136`](../app.js#L1136) | `els.article.innerHTML` | C | Mensaje de error del cargador de Inglés |
| [`app.js:1224`](../app.js#L1224) | `els.article.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`app.js:1229`](../app.js#L1229) | `els.article.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`app.js:1266`](../app.js#L1266) | `warn.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`app.js:1414`](../app.js#L1414) | `els.searchResults.innerHTML` | C | Consulta y fragmentos del buscador, escapados antes de componer mark |
| [`app.js:1559`](../app.js#L1559) | `toast.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/backup.js:264`](../js/backup.js#L264) | `banner.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/backup.js:280`](../js/backup.js#L280) | `toast.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/backup.js:557`](../js/backup.js#L557) | `modal.innerHTML` | C | Identificadores y contadores de Leitner del JSON importado |
| [`js/highlighter.js:139`](../js/highlighter.js#L139) | `codeEl.innerHTML` | C | Código escrito en el editor, resaltado con escape |
| [`js/judge.js:223`](../js/judge.js#L223) | `container.innerHTML` | B | Metadatos, archivos, enunciado y guía del ejercicio |
| [`js/judge.js:351`](../js/judge.js#L351) | `debugPanel.innerHTML` | C | Mensaje del trazador |
| [`js/judge.js:375`](../js/judge.js#L375) | `hintsListEl.innerHTML` | B | Pistas con formato tipográfico permitido |
| [`js/judge.js:569`](../js/judge.js#L569) | `reportEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/judge.js:669`](../js/judge.js#L669) | `reportEl.innerHTML` | C | Entradas, salida de Python y resultados del juez y análisis de estilo |
| [`js/judge.js:707`](../js/judge.js#L707) | `reportEl.innerHTML` | C | Mensaje de error de ejecución o evaluación |
| [`js/pomodoro/ui.js:20`](../js/pomodoro/ui.js#L20) | `pickerEl.insertAdjacentHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/pomodoro/ui.js:23`](../js/pomodoro/ui.js#L23) | `document.body.insertAdjacentHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/pomodoro/ui.js:466`](../js/pomodoro/ui.js#L466) | `colorSwatchesEl.innerHTML` | A | Vaciado del contenedor |
| [`js/pomodoro/ui.js:486`](../js/pomodoro/ui.js#L486) | `courseChipsEl.innerHTML` | A | Vaciado del contenedor |
| [`js/pomodoro/ui.js:558`](../js/pomodoro/ui.js#L558) | `dayEntriesEl.innerHTML` | A | Vaciado del contenedor |
| [`js/pomodoro/ui.js:602`](../js/pomodoro/ui.js#L602) | `calGridEl.innerHTML` | A | Vaciado del contenedor |
| [`js/pomodoro/ui.js:681`](../js/pomodoro/ui.js#L681) | `dotsEl.innerHTML` | A | Vaciado del contenedor |
| [`js/pyodide.js:64`](../js/pyodide.js#L64) | `panelEl.innerHTML` | C | Nombres y contenido del VFS |
| [`js/pyodide.js:297`](../js/pyodide.js#L297) | `bar.innerHTML` | C | Texto de input devuelto por Python |
| [`js/pyodide.js:358`](../js/pyodide.js#L358) | `panelEl.innerHTML` | C | Contador y estados deducidos de la salida de unittest |
| [`js/pyodide.js:394`](../js/pyodide.js#L394) | `panelEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/pyodide.js:502`](../js/pyodide.js#L502) | `panelEl.innerHTML` | C | Código, variables, funciones, errores, narración y salida del trazador |
| [`js/widgets/core.js:119`](../js/widgets/core.js#L119) | `container.innerHTML` | A | Controles y configuración propia de la terminal simulada <!-- revisión:d2054fade2e30622dae6 --> |
| [`js/widgets/core.js:238`](../js/widgets/core.js#L238) | `container.innerHTML` | A | Cuadros y pseudocódigo propios de la animación <!-- revisión:4b1e9e2cba39a581ba7d --> |
| [`js/widgets/core.js:342`](../js/widgets/core.js#L342) | `container.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/core.js:382`](../js/widgets/core.js#L382) | `hlEl.innerHTML` | C | Texto consultado y posiciones de regex devueltas por Python |
| [`js/widgets/core.js:536`](../js/widgets/core.js#L536) | `recEl.innerHTML` | B | Identificadores y títulos de las lecciones declaradas en los quizzes |
| [`js/widgets/core.js:538`](../js/widgets/core.js#L538) | `recEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod0.js:42`](../js/widgets/mod0.js#L42) | `listEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:c554b00dfa5ce111e04a --> |
| [`js/widgets/mod1.js:62`](../js/widgets/mod1.js#L62) | `gridEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:751de5837b46eef2c1e7 --> |
| [`js/widgets/mod1.js:72`](../js/widgets/mod1.js#L72) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod1.js:173`](../js/widgets/mod1.js#L173) | `charsEl.innerHTML` | C | Texto libre y rangos de corte |
| [`js/widgets/mod1.js:186`](../js/widgets/mod1.js#L186) | `codeEl.innerHTML` | C | Texto libre y rangos de corte |
| [`js/widgets/mod1.js:242`](../js/widgets/mod1.js#L242) | `groupsEl.innerHTML` | C | Controles numéricos de división |
| [`js/widgets/mod1.js:244`](../js/widgets/mod1.js#L244) | `cardsEl.innerHTML` | C | Controles numéricos de división |
| [`js/widgets/mod1.js:260`](../js/widgets/mod1.js#L260) | `box.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod1.js:285`](../js/widgets/mod1.js#L285) | `box.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:2bc9a1034c6501cf976b --> |
| [`js/widgets/mod10.js:23`](../js/widgets/mod10.js#L23) | `tlBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod10.js:80`](../js/widgets/mod10.js#L80) | `pfBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:6d1395c9dcb1f1154665 --> |
| [`js/widgets/mod10.js:118`](../js/widgets/mod10.js#L118) | `lcBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:34a154b2b218f70c1a3f --> |
| [`js/widgets/mod10.js:159`](../js/widgets/mod10.js#L159) | `tddBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:602bdf36d0665f44ef79 --> |
| [`js/widgets/mod10.js:275`](../js/widgets/mod10.js#L275) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod10.js:276`](../js/widgets/mod10.js#L276) | `statusEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:dcfc6a52cd2b6893d06a --> |
| [`js/widgets/mod11.js:40`](../js/widgets/mod11.js#L40) | `baBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:b2b8f3292a957b0d3eef --> |
| [`js/widgets/mod11.js:75`](../js/widgets/mod11.js#L75) | `vennBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod11.js:106`](../js/widgets/mod11.js#L106) | `lgBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:55aecf93cbc9f3461c34 --> |
| [`js/widgets/mod11.js:125`](../js/widgets/mod11.js#L125) | `matchBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod11.js:189`](../js/widgets/mod11.js#L189) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod11.js:190`](../js/widgets/mod11.js#L190) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:c968fbd8781b2c4b215d --> |
| [`js/widgets/mod11.js:201`](../js/widgets/mod11.js#L201) | `legendEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod12.js:30`](../js/widgets/mod12.js#L30) | `legbBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:0463328e2680327af33f --> |
| [`js/widgets/mod12.js:53`](../js/widgets/mod12.js#L53) | `sgBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:1cd5e41f7bcad1e2fe8a --> |
| [`js/widgets/mod12.js:80`](../js/widgets/mod12.js#L80) | `decoBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:3b42bc840f8c6804ea96 --> |
| [`js/widgets/mod12.js:97`](../js/widgets/mod12.js#L97) | `genBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:5383bb13c12bc3c32472 --> |
| [`js/widgets/mod12.js:123`](../js/widgets/mod12.js#L123) | `gvlBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:5b1d276b5546b9fa8987 --> |
| [`js/widgets/mod12.js:164`](../js/widgets/mod12.js#L164) | `recBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:aa480fc9f889fe400dd9 --> |
| [`js/widgets/mod13.js:24`](../js/widgets/mod13.js#L24) | `vecBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod13.js:47`](../js/widgets/mod13.js#L47) | `mroBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod13.js:56`](../js/widgets/mod13.js#L56) | `mroGame.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod14.js:24`](../js/widgets/mod14.js#L24) | `finBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:8153c82fd6ab3aae8f40 --> |
| [`js/widgets/mod15.js:39`](../js/widgets/mod15.js#L39) | `treeEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:609492f77b3ddc81e99d --> |
| [`js/widgets/mod15.js:52`](../js/widgets/mod15.js#L52) | `dbgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:5715d8b40f915b38b901 --> |
| [`js/widgets/mod15.js:69`](../js/widgets/mod15.js#L69) | `view.innerHTML` | C | Código editable y variables del trabajador Pyodide |
| [`js/widgets/mod15.js:92`](../js/widgets/mod15.js#L92) | `detEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod15.js:106`](../js/widgets/mod15.js#L106) | `tcEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod15.js:120`](../js/widgets/mod15.js#L120) | `ptEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod15.js:125`](../js/widgets/mod15.js#L125) | `gitEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod16.js:21`](../js/widgets/mod16.js#L21) | `bigoEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod16.js:39`](../js/widgets/mod16.js#L39) | `barsEl.innerHTML` | C | Tamaño numérico de la entrada |
| [`js/widgets/mod16.js:47`](../js/widgets/mod16.js#L47) | `bgGame.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod16.js:64`](../js/widgets/mod16.js#L64) | `linEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:8ff2344352b79652e95b --> |
| [`js/widgets/mod16.js:121`](../js/widgets/mod16.js#L121) | `bstEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:a6e637290a93cb5d913e --> |
| [`js/widgets/mod16.js:135`](../js/widgets/mod16.js#L135) | `graphEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod17.js:20`](../js/widgets/mod17.js#L20) | `fmtEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod17.js:51`](../js/widgets/mod17.js#L51) | `phEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod18.js:21`](../js/widgets/mod18.js#L21) | `tlEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod18.js:32`](../js/widgets/mod18.js#L32) | `tgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod18.js:48`](../js/widgets/mod18.js#L48) | `raceEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:ad24a89c4991ca6ae7cf --> |
| [`js/widgets/mod18.js:69`](../js/widgets/mod18.js#L69) | `mpEl.innerHTML` | C | Cantidad de procesos ajustada en el control |
| [`js/widgets/mod18.js:84`](../js/widgets/mod18.js#L84) | `asyncEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:100`](../js/widgets/mod2.js#L100) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:16614da93c30911c6c70 --> |
| [`js/widgets/mod2.js:179`](../js/widgets/mod2.js#L179) | `idxCells.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:a5e9fa1c1878f18ca401 --> |
| [`js/widgets/mod2.js:191`](../js/widgets/mod2.js#L191) | `idxReadout.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod2.js:215`](../js/widgets/mod2.js#L215) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:3e221dfe48cac4fb1361 --> |
| [`js/widgets/mod2.js:227`](../js/widgets/mod2.js#L227) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod2.js:229`](../js/widgets/mod2.js#L229) | `poppedEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:318`](../js/widgets/mod2.js#L318) | `el.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:2dc2f1a91667cd9edab5 --> |
| [`js/widgets/mod2.js:330`](../js/widgets/mod2.js#L330) | `origBadgeEl.innerHTML` | A | Vaciado del contenedor |
| [`js/widgets/mod2.js:332`](../js/widgets/mod2.js#L332) | `resCellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:341`](../js/widgets/mod2.js#L341) | `origBadgeEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:344`](../js/widgets/mod2.js#L344) | `outEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod2.js:347`](../js/widgets/mod2.js#L347) | `origBadgeEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:349`](../js/widgets/mod2.js#L349) | `resCellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:350`](../js/widgets/mod2.js#L350) | `outEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod2.js:353`](../js/widgets/mod2.js#L353) | `origBadgeEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:355`](../js/widgets/mod2.js#L355) | `resCellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod2.js:356`](../js/widgets/mod2.js#L356) | `outEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod2.js:375`](../js/widgets/mod2.js#L375) | `boundsBox.innerHTML` | C | Índice numérico del detector de límites |
| [`js/widgets/mod3.js:34`](../js/widgets/mod3.js#L34) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:8631001a8bd1f392c326 --> |
| [`js/widgets/mod3.js:97`](../js/widgets/mod3.js#L97) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod3.js:149`](../js/widgets/mod3.js#L149) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod3.js:184`](../js/widgets/mod3.js#L184) | `cellsEl.innerHTML` | C | Rango numérico elegido |
| [`js/widgets/mod3.js:185`](../js/widgets/mod3.js#L185) | `codeEl.innerHTML` | C | Rango numérico elegido |
| [`js/widgets/mod3.js:208`](../js/widgets/mod3.js#L208) | `codeEl.innerHTML` | C | Expresión del selector |
| [`js/widgets/mod3.js:209`](../js/widgets/mod3.js#L209) | `cellsEl.innerHTML` | C | Expresión del selector |
| [`js/widgets/mod3.js:238`](../js/widgets/mod3.js#L238) | `cellsEl.innerHTML` | C | Rangos numéricos de la demostración |
| [`js/widgets/mod3.js:247`](../js/widgets/mod3.js#L247) | `codeEl.innerHTML` | C | Rangos numéricos de la demostración |
| [`js/widgets/mod3.js:273`](../js/widgets/mod3.js#L273) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod3.js:274`](../js/widgets/mod3.js#L274) | `origEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:0bc9b3721a9618e3dac4 --> |
| [`js/widgets/mod3.js:277`](../js/widgets/mod3.js#L277) | `newEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:7af902f8de0765ad6bad --> |
| [`js/widgets/mod3.js:377`](../js/widgets/mod3.js#L377) | `codeEl.innerHTML` | C | Campos numéricos del constructor de rangos |
| [`js/widgets/mod3.js:380`](../js/widgets/mod3.js#L380) | `cellsEl.innerHTML` | C | Campos numéricos del constructor de rangos |
| [`js/widgets/mod3.js:381`](../js/widgets/mod3.js#L381) | `msgEl.innerHTML` | C | Campos numéricos del constructor de rangos |
| [`js/widgets/mod3.js:393`](../js/widgets/mod3.js#L393) | `cellsEl.innerHTML` | C | Campos numéricos del constructor de rangos |
| [`js/widgets/mod3.js:396`](../js/widgets/mod3.js#L396) | `cellsEl.innerHTML` | C | Campos numéricos del constructor de rangos |
| [`js/widgets/mod3.js:432`](../js/widgets/mod3.js#L432) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod3.js:434`](../js/widgets/mod3.js#L434) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:cd06679d73e2f79fe708 --> |
| [`js/widgets/mod3.js:449`](../js/widgets/mod3.js#L449) | `msgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod3.js:451`](../js/widgets/mod3.js#L451) | `msgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod3.js:453`](../js/widgets/mod3.js#L453) | `msgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:db324163f7aa97acd071 --> |
| [`js/widgets/mod4.js:74`](../js/widgets/mod4.js#L74) | `cardsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:b213769f34557ad9e7bf --> |
| [`js/widgets/mod4.js:118`](../js/widgets/mod4.js#L118) | `resEl.innerHTML` | C | Operandos escritos y operador elegido |
| [`js/widgets/mod4.js:146`](../js/widgets/mod4.js#L146) | `linesEl.innerHTML` | C | Edad numérica |
| [`js/widgets/mod4.js:189`](../js/widgets/mod4.js#L189) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod4.js:191`](../js/widgets/mod4.js#L191) | `optsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:cf09c0b91321653aceba --> |
| [`js/widgets/mod4.js:332`](../js/widgets/mod4.js#L332) | `outEl.innerHTML` | C | Operador elegido y expresión derivada |
| [`js/widgets/mod4.js:388`](../js/widgets/mod4.js#L388) | `panelsEl.innerHTML` | C | Edad numérica y estado de las ramas |
| [`js/widgets/mod5.js:35`](../js/widgets/mod5.js#L35) | `gridEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod5.js:48`](../js/widgets/mod5.js#L48) | `statusEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:52`](../js/widgets/mod5.js#L52) | `statusEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:75`](../js/widgets/mod5.js#L75) | `gridEl.innerHTML` | C | Claves y valores escritos en el diccionario |
| [`js/widgets/mod5.js:84`](../js/widgets/mod5.js#L84) | `codeEl.innerHTML` | C | Claves y valores escritos en el diccionario |
| [`js/widgets/mod5.js:133`](../js/widgets/mod5.js#L133) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:134`](../js/widgets/mod5.js#L134) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:ad1f43a480677dd39605 --> |
| [`js/widgets/mod5.js:138`](../js/widgets/mod5.js#L138) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:139`](../js/widgets/mod5.js#L139) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:71841fb439dfa0a675fc --> |
| [`js/widgets/mod5.js:143`](../js/widgets/mod5.js#L143) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:144`](../js/widgets/mod5.js#L144) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:57f8e76bfee2f0e67d60 --> |
| [`js/widgets/mod5.js:149`](../js/widgets/mod5.js#L149) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod5.js:150`](../js/widgets/mod5.js#L150) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:6bd8c1e60eb3b07775e0 --> |
| [`js/widgets/mod5.js:192`](../js/widgets/mod5.js#L192) | `promptEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod6.js:36`](../js/widgets/mod6.js#L36) | `cardsEl.innerHTML` | C | Operandos numéricos de división y resto |
| [`js/widgets/mod6.js:137`](../js/widgets/mod6.js#L137) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod6.js:139`](../js/widgets/mod6.js#L139) | `optsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:74d6c17f79dc76ecae0e --> |
| [`js/widgets/mod6.js:172`](../js/widgets/mod6.js#L172) | `srcEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:d35fd00526603e0adff2 --> |
| [`js/widgets/mod6.js:175`](../js/widgets/mod6.js#L175) | `dstEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:bd720a27f3972fc76106 --> |
| [`js/widgets/mod6.js:249`](../js/widgets/mod6.js#L249) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod6.js:252`](../js/widgets/mod6.js#L252) | `cellsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:692c84322ab7611f2785 --> |
| [`js/widgets/mod6.js:282`](../js/widgets/mod6.js#L282) | `msgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod7.js:55`](../js/widgets/mod7.js#L55) | `gridEl.innerHTML` | C | Argumento de texto libre |
| [`js/widgets/mod7.js:93`](../js/widgets/mod7.js#L93) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:120`](../js/widgets/mod7.js#L120) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:147`](../js/widgets/mod7.js#L147) | `outEl.innerHTML` | C | Cadena de texto libre |
| [`js/widgets/mod7.js:151`](../js/widgets/mod7.js#L151) | `outEl.innerHTML` | C | Cadena de texto libre |
| [`js/widgets/mod7.js:164`](../js/widgets/mod7.js#L164) | `el.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:6a5569836c2f3610e782 --> |
| [`js/widgets/mod7.js:171`](../js/widgets/mod7.js#L171) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:175`](../js/widgets/mod7.js#L175) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:209`](../js/widgets/mod7.js#L209) | `callEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:210`](../js/widgets/mod7.js#L210) | `resEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:238`](../js/widgets/mod7.js#L238) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:332`](../js/widgets/mod7.js#L332) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod7.js:342`](../js/widgets/mod7.js#L342) | `outEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:367a3c1fed8e6c5c8504 --> |
| [`js/widgets/mod8.js:31`](../js/widgets/mod8.js#L31) | `moldBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:a78ad4fa926c7f4f4afc --> |
| [`js/widgets/mod8.js:65`](../js/widgets/mod8.js#L65) | `factoryBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:77222ee5b25717b95644 --> |
| [`js/widgets/mod8.js:123`](../js/widgets/mod8.js#L123) | `carBox.innerHTML` | C | Distancia numérica acumulada |
| [`js/widgets/mod8.js:183`](../js/widgets/mod8.js#L183) | `inhBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod8.js:235`](../js/widgets/mod8.js#L235) | `whoBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:1b22028fb02273d5ab33 --> |
| [`js/widgets/mod8.js:299`](../js/widgets/mod8.js#L299) | `stdBox.innerHTML` | C | Salida de Pyodide del laboratorio de módulos |
| [`js/widgets/mod8.js:359`](../js/widgets/mod8.js#L359) | `pep8Box.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:3f675ea97d0fc8ee60fc --> |
| [`js/widgets/mod8.js:451`](../js/widgets/mod8.js#L451) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod8.js:460`](../js/widgets/mod8.js#L460) | `cardsEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:afbe341621388eb8334a --> |
| [`js/widgets/mod9.js:31`](../js/widgets/mod9.js#L31) | `treeBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:a4462eb2f1899ac57683 --> |
| [`js/widgets/mod9.js:69`](../js/widgets/mod9.js#L69) | `readerBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:96c45ac2913c4f6a78dd --> |
| [`js/widgets/mod9.js:105`](../js/widgets/mod9.js#L105) | `modesBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod9.js:143`](../js/widgets/mod9.js#L143) | `tryBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:1647f3d6a63762c39a32 --> |
| [`js/widgets/mod9.js:189`](../js/widgets/mod9.js#L189) | `catchBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:2951a98d5b06c16d24c9 --> |
| [`js/widgets/mod9.js:218`](../js/widgets/mod9.js#L218) | `jsonBox.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz |
| [`js/widgets/mod9.js:313`](../js/widgets/mod9.js#L313) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod9.js:315`](../js/widgets/mod9.js#L315) | `codeEl.innerHTML` | A | Código fijo de la demostración, resaltado con escape |
| [`js/widgets/mod9.js:319`](../js/widgets/mod9.js#L319) | `msgEl.innerHTML` | A | Plantilla, datos fijos o estados discretos propios de la interfaz <!-- revisión:7b739d3db83aaaef70ad --> |

| `js/app/html.js:59` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:8f278768c30d9e7f5981 --> |
| `js/app/nav.js:8` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:4e2a3f9ad96b3a3d536c --> |
| `js/app/render.js:82` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:440c7e65ccfb116619ec --> |

| `js/judge.js:465` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:566b45559fb05ed86e90 --> |
| `js/judge.js:516` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:6c0ccbaf048f686a6065 --> |
| `js/judge.js:568` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:a5a4e30baf56fe842803 --> |



| `js/judge.js:389` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:4f711af73be0bc9fd4eb --> |
| `js/judge.js:898` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:4c2a8f54cb042a8c8282 --> |

| `js/backup.js:611` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:5317f15fd9e130b40208 --> |


| `js/app/render.js:490` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:f3adb57dec0d07ad2c15 --> |
| `js/app/render.js:714` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:ed771ecb78a3314a0d01 --> |
| `js/mexam.js:142` | A | Contenido propio de LibroInteractivo revisado <!-- revisión:23eff8077f0634e785a9 --> |
