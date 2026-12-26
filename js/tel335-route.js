(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const PROGRESS_KEY = "pybook_tel335_progress_v1";
  const ATTEMPTS_KEY = "pybook_tel335_attempts_v1";
  const LESSON_ID = "tel335-m01-l1";
  const WELCOME_ID = "tel335-bienvenida";

  const STEPS = [
    {
      num: 1,
      id: "url",
      short: "URL",
      title: "Análisis de la URL",
      layer: "Navegador",
      protocol: "Sintaxis URI / URL",
      input: "https://biblio.faronorte.example:443/catalogo?q=redes&page=2#resultados",
      output: "esquema=https, host=biblio.faronorte.example, puerto=443, ruta=/catalogo, query=?q=redes&page=2, fragmento=#resultados (local)",
      detail:
        "Antes de usar la red, el navegador descompone la dirección. Deduce el puerto 443 por defecto para HTTPS y guarda #resultados solo en memoria local: el fragmento nunca se envía en la petición HTTP.",
      failure: "URL mal formada o esquema no soportado: el navegador ni siquiera consulta DNS.",
    },
    {
      num: 2,
      id: "dns",
      short: "DNS",
      title: "Resolución DNS",
      layer: "Cliente → Resolver DNS",
      protocol: "DNS (UDP/TCP 53 o DoH/DoT)",
      input: "Nombre de dominio: biblio.faronorte.example",
      output: "Dirección IP ficticia (RFC 5737): 203.0.113.42",
      detail:
        "El navegador revisa primero su caché y la del sistema operativo. Si no tiene la IP, consulta al resolver recursivo hasta obtener 203.0.113.42 (dirección reservada para ejemplos en documentación).",
      failure: "NXDOMAIN o timeout de DNS: no hay IP, así que no se abre TCP ni se envía HTTP.",
    },
    {
      num: 3,
      id: "tcp",
      short: "TCP",
      title: "Conexión TCP (3 vías)",
      layer: "Cliente ↔ Servidor (puerto 443)",
      protocol: "TCP (SYN → SYN-ACK → ACK)",
      input: "IP destino 203.0.113.42, puerto 443",
      output: "Canal bidireccional fiable y ordenado listo para datos",
      detail:
        "El cliente envía SYN, el servidor responde SYN-ACK y el cliente confirma con ACK. Si ya existía una conexión persistente (keep-alive), este paso puede reutilizarse. En HTTP/3, QUIC sobre UDP sustituye a TCP.",
      failure: "Connection refused o timeout: el servidor no escucha en ese puerto o un cortafuegos bloquea el tráfico.",
    },
    {
      num: 4,
      id: "tls",
      short: "TLS",
      title: "Negociación TLS (HTTPS)",
      layer: "Cliente ↔ Servidor",
      protocol: "TLS 1.3 sobre TCP",
      input: "Saludo TLS + certificado digital de biblio.faronorte.example",
      output: "Sesión cifrada con claves simétricas temporales",
      detail:
        "El navegador comprueba que el certificado sea vigente, esté firmado por una autoridad confiable y coincida con biblio.faronorte.example. Luego acuerdan claves para cifrar la petición y la respuesta HTTP.",
      failure: "Certificado vencido o dominio no coincidente: el navegador detiene el envío y no transmite la petición HTTP.",
    },
    {
      num: 5,
      id: "request",
      short: "Petición HTTP",
      title: "Envío de la petición HTTP",
      layer: "Cliente → Servidor (dentro del túnel TLS)",
      protocol: "HTTP/1.1 (GET)",
      input: "Ruta + query + cabeceras (sin fragmento #resultados)",
      output: "GET /catalogo?q=redes&page=2 HTTP/1.1 con Host, Accept y User-Agent",
      detail:
        "Ya con el canal cifrado, el navegador manda la línea de petición y sus cabeceras. Como es un GET de consulta, no lleva cuerpo y omite #resultados.",
      failure: "Cabecera Host ausente o petición mal formada: el servidor puede responder 400 Bad Request.",
    },
    {
      num: 6,
      id: "response",
      short: "Respuesta",
      layer: "Servidor → Cliente",
      protocol: "HTTP/1.1 (200 OK)",
      input: "GET /catalogo?q=redes&page=2",
      output: "HTTP/1.1 200 OK + cabeceras + documento HTML",
      detail:
        "El servidor web enruta /catalogo al controlador, consulta los registros ficticios filtrados por q=redes (página 2), arma la respuesta con estado 200 OK, Content-Type, Cache-Control y el cuerpo HTML.",
      failure: "404 Not Found si la ruta no existe; 500/502 si falla la aplicación o un servidor intermedio.",
    },
    {
      num: 7,
      id: "render",
      short: "Renderizado",
      layer: "Navegador",
      protocol: "HTML / CSS / DOM / CSSOM",
      input: "Flujo de bytes HTML y subrecursos declarados",
      output: "Vista pintada en pantalla y desplazamiento a #resultados",
      detail:
        "El navegador lee el HTML, construye el DOM y el CSSOM, descarga estilos o scripts necesarios, pinta la interfaz y por último busca el elemento con id=\"resultados\" para desplazar la vista.",
      failure: "Si el HTML no incluye id=\"resultados\", la página carga bien (200 OK) pero no hace el salto local.",
    },
  ];

  const URL_PARTS = [
    { part: "https://", name: "Esquema", sent: "Define TLS y puerto 443 por defecto", role: "Indica el protocolo de comunicación." },
    { part: "biblio.faronorte.example", name: "Dominio (host)", sent: "Sí, en DNS y cabecera Host", role: "Identifica al servidor lógico (dominio ficticio RFC 2606)." },
    { part: ":443", name: "Puerto", sent: "Se usa al abrir TCP", role: "Puerta numérica donde escucha HTTPS." },
    { part: "/catalogo", name: "Ruta (path)", sent: "Sí, en la línea de petición", role: "Indica qué recurso o vista solicita el cliente." },
    { part: "?q=redes&page=2", name: "Consulta (query)", sent: "Sí, junto a la ruta", role: "Envía filtros y paginación en pares clave=valor." },
    { part: "#resultados", name: "Fragmento (hash)", sent: "No se envía al servidor", role: "Marca una sección interna que el navegador ubica al final." },
  ];

  const CASES = [
    {
      id: "A",
      title: "Escenario A · Error NXDOMAIN",
      signal: "El resolver DNS responde NXDOMAIN para biblio.faronorte.example.",
      question: "¿Se abrió una conexión TCP o se envió la petición HTTP?",
      diagnosis: "No. Sin dirección IP no es posible iniciar TCP, TLS ni HTTP. La falla ocurrió en el paso 2 (DNS): conviene revisar ortografía del dominio o configuración DNS.",
      layer: "Paso 2 · DNS",
    },
    {
      id: "B",
      title: "Escenario B · Certificado TLS vencido",
      signal: "DNS devolvió 203.0.113.42, TCP completó SYN/SYN-ACK/ACK, pero TLS falla con certificate expired.",
      question: "¿Llegó el servidor a recibir la consulta ?q=redes&page=2?",
      diagnosis: "No. DNS (paso 2) y TCP (paso 3) sí funcionaron, pero el navegador abortó en el paso 4 (TLS) para proteger al usuario; la petición HTTP nunca salió.",
      layer: "Paso 4 · TLS",
    },
    {
      id: "C",
      title: "Escenario C · Respuesta HTTP/1.1 404 Not Found",
      signal: "La usuaria escribió /catalgo en vez de /catalogo y recibió 404 Not Found desde 203.0.113.42.",
      question: "¿Qué capas sí funcionaron correctamente antes del 404?",
      diagnosis: "DNS, TCP, TLS, el envío de la petición y el servidor HTTP funcionaron. El problema es de ruta inexistente en el paso 6 (respuesta del servidor).",
      layer: "Paso 6 · Servidor / Ruta",
    },
    {
      id: "D",
      title: "Escenario D · 200 OK sin salto a #resultados",
      signal: "La respuesta es HTTP/1.1 200 OK y la lista se ve, pero la ventana no baja a la sección de resultados.",
      question: "¿Por qué el servidor no «redirigió» al fragmento?",
      diagnosis: "El servidor jamás recibe #resultados (se queda en el navegador en el paso 1). Si el HTML devuelto no define id=\"resultados\", el navegador no puede saltar en el paso 7.",
      layer: "Pasos 1 y 7 · Navegador",
    },
  ];

  const ORDER_CORRECT = [
    { id: "o-url", label: "Separar la URL y retener #resultados localmente" },
    { id: "o-dns", label: "Resolver biblio.faronorte.example a 203.0.113.42 (DNS)" },
    { id: "o-tcp", label: "Abrir conexión TCP de 3 vías hacia el puerto 443" },
    { id: "o-tls", label: "Validar el certificado y cifrar el canal (TLS)" },
    { id: "o-http", label: "Enviar GET /catalogo?q=redes&page=2 y recibir 200 OK" },
    { id: "o-render", label: "Construir DOM/CSSOM y desplazarse a #resultados" },
  ];

  const INITIAL_ORDER_IDS = ["o-tcp", "o-url", "o-http", "o-dns", "o-render", "o-tls"];

  const QUIZ = [
    {
      id: "q1",
      prompt: "1. ¿Qué parte de https://biblio.faronorte.example:443/catalogo?q=redes&page=2#resultados no viaja al servidor en la petición HTTP?",
      options: [
        {
          id: "a",
          text: "?q=redes&page=2",
          ok: false,
          fb: "Incorrecto. La cadena de consulta sí viaja en la línea de petición para que el servidor filtre resultados.",
        },
        {
          id: "b",
          text: "#resultados",
          ok: true,
          fb: "Correcto. El fragmento se conserva en el navegador y se usa al final para ubicar id=\"resultados\".",
        },
        {
          id: "c",
          text: "/catalogo",
          ok: false,
          fb: "Incorrecto. La ruta es indispensable para que el servidor sepa qué recurso devolver.",
        },
      ],
    },
    {
      id: "q2",
      prompt: "2. Si un usuario recibe HTTP/1.1 404 Not Found desde 203.0.113.42, ¿qué se puede concluir?",
      options: [
        {
          id: "a",
          text: "Falló la resolución DNS y no se encontró ninguna IP.",
          ok: false,
          fb: "Incorrecto. Si hubiera fallado DNS, no existiría ninguna respuesta HTTP del servidor.",
        },
        {
          id: "b",
          text: "DNS, TCP y TLS funcionaron; el servidor no halló la ruta solicitada.",
          ok: true,
          fb: "Correcto. Un código 404 es una respuesta HTTP válida: el canal llegó al servidor, pero la ruta no existe.",
        },
        {
          id: "c",
          text: "El certificado TLS venció antes de enviar la petición.",
          ok: false,
          fb: "Incorrecto. Si TLS hubiera fallado, el navegador no habría enviado la petición ni recibido un 404.",
        },
      ],
    },
    {
      id: "q3",
      prompt: "3. ¿Qué diferencia principal hay entre TCP y TLS en una petición HTTPS?",
      options: [
        {
          id: "a",
          text: "TCP traduce dominios a IP y TLS construye el DOM.",
          ok: false,
          fb: "Incorrecto. Quien traduce dominios es DNS y quien construye el DOM es el navegador.",
        },
        {
          id: "b",
          text: "TCP crea un canal fiable de bytes; TLS verifica identidad y cifra el tráfico HTTP.",
          ok: true,
          fb: "Correcto. TCP asegura transporte ordenado y TLS protege confidencialidad, integridad y autenticidad.",
        },
        {
          id: "c",
          text: "TLS reemplaza completamente la necesidad de puerto o dirección IP.",
          ok: false,
          fb: "Incorrecto. En HTTP/1.1 y HTTP/2, TLS corre sobre una conexión TCP hacia una IP y un puerto.",
        },
      ],
    },
    {
      id: "q4",
      prompt: "4. En el ticket ficticio BFN-204, cuando el resolver devuelve NXDOMAIN, ¿qué respuesta HTTP genera el servidor?",
      options: [
        {
          id: "a",
          text: "Ninguna: sin IP el navegador nunca contacta al servidor.",
          ok: true,
          fb: "Correcto. NXDOMAIN ocurre en el paso DNS, antes de abrir TCP o enviar HTTP.",
        },
        {
          id: "b",
          text: "HTTP/1.1 404 Not Found.",
          ok: false,
          fb: "Incorrecto. Un 404 lo genera el servidor HTTP cuando sí fue contactado; con NXDOMAIN no hay contacto.",
        },
        {
          id: "c",
          text: "HTTP/1.1 500 Internal Server Error.",
          ok: false,
          fb: "Incorrecto. Un 500 indica un error dentro del servidor; en NXDOMAIN la petición ni siquiera salió hacia él.",
        },
      ],
    },
  ];

  function getCompletedSet() {
    const raw = PyBook.storage?.get(PROGRESS_KEY, []);
    return new Set(Array.isArray(raw) ? raw : []);
  }

  function saveCompletedSet(set) {
    PyBook.storage?.set(PROGRESS_KEY, [...set]);
  }

  function getAttempts() {
    const saved = PyBook.storage?.get(ATTEMPTS_KEY, null);
    if (saved && typeof saved === "object") {
      return {
        order: Array.isArray(saved.order) && saved.order.length === ORDER_CORRECT.length ? saved.order : [...INITIAL_ORDER_IDS],
        orderChecked: Boolean(saved.orderChecked),
        answers: saved.answers && typeof saved.answers === "object" ? { ...saved.answers } : {},
      };
    }
    return { order: [...INITIAL_ORDER_IDS], orderChecked: false, answers: {} };
  }

  function saveAttempts(state) {
    PyBook.storage?.set(ATTEMPTS_KEY, state);
  }

  function updateSidebarStats(catalog) {
    const total = (catalog?.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0) || 1;
    const validIds = new Set((catalog?.modules || []).flatMap((m) => (m.lessons || []).map((l) => l.id)));
    const doneSet = getCompletedSet();
    const count = validIds.size ? [...validIds].filter((id) => doneSet.has(id)).length : [...doneSet].filter((id) => id === LESSON_ID).length;
    const summaryEl = document.getElementById("tel335-progress-summary");
    const barEl = document.getElementById("tel335-progress-bar");
    if (summaryEl) summaryEl.textContent = `TEL-335: ${count}/${total}`;
    if (barEl) barEl.style.width = `${Math.round((count * 100) / total)}%`;
  }

  function ensureTel335Catalog() {
    const ctx = PyBook._ctx;
    if (!ctx) return Promise.resolve(null);
    if (ctx.tel335Catalog) return Promise.resolve(ctx.tel335Catalog);
    if (ctx.tel335CatalogPromise) return ctx.tel335CatalogPromise;
    ctx.tel335CatalogPromise = fetch("tel335/data/catalog.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        ctx.tel335Catalog = data || {
          welcomeId: WELCOME_ID,
          course: { code: "TEL-335", title: "Desarrollo Web, APIs y Clientes Móviles", pilot: true, plannedModules: [] },
          modules: [],
        };
        ctx.tel335Lessons = (ctx.tel335Catalog.modules || []).flatMap((m) => m.lessons || []);
        updateSidebarStats(ctx.tel335Catalog);
        return ctx.tel335Catalog;
      });
    return ctx.tel335CatalogPromise;
  }

  function setPrevNext(prevItem, nextItem) {
    const els = PyBook._ctx?.els;
    if (!els) return;
    if (prevItem && els.prevLink) {
      els.prevLink.href = `#${prevItem.id}`;
      if (els.prevTitle) els.prevTitle.textContent = prevItem.title;
      els.prevLink.classList.remove("hidden");
    } else if (els.prevLink) {
      els.prevLink.classList.add("hidden");
    }
    if (nextItem && els.nextLink) {
      els.nextLink.href = `#${nextItem.id}`;
      if (els.nextTitle) els.nextTitle.textContent = nextItem.title;
      els.nextLink.classList.remove("hidden");
    } else if (els.nextLink) {
      els.nextLink.classList.add("hidden");
    }
  }

  function renderTel335Outline(catalog) {
    const ctx = PyBook._ctx;
    if (!ctx || !catalog) return PyBook.raw("");
    const { expandedNodes, html, raw } = ctx;
    const doneSet = getCompletedSet();
    const isWelcome = ctx.currentChapterId === (catalog.welcomeId || WELCOME_ID);
    const parts = [
      html`
        <li>
          <div class="nav-row ${isWelcome ? "active" : ""}" data-chapter-row="${WELCOME_ID}">
            <span class="nav-caret-spacer" aria-hidden="true"></span>
            <a href="#${WELCOME_ID}" class="nav-label" data-id="${WELCOME_ID}"${raw(isWelcome ? ' aria-current="page"' : "")}>Bienvenida y piloto</a>
          </div>
        </li>
      `,
    ];

    for (const mod of catalog.modules || []) {
      const modExpanded = expandedNodes.has(mod.id);
      const lessons = mod.lessons || [];
      const modDone = lessons.length > 0 && lessons.every((l) => doneSet.has(l.id));
      const rows = lessons.map((lesson) => {
        const isCurrent = lesson.id === ctx.currentChapterId;
        const mark = doneSet.has(lesson.id) ? "✓" : "";
        return html`
          <li>
            <div class="nav-row ${isCurrent ? "active" : ""}" data-chapter-row="${lesson.id}">
              <span class="nav-caret-spacer" aria-hidden="true"></span>
              <a href="#${lesson.id}" class="nav-label" data-id="${lesson.id}"${raw(isCurrent ? ' aria-current="page"' : "")}>${lesson.shortTitle}</a>
              <span class="nav-status-icon" aria-hidden="true">${mark}</span>
            </div>
          </li>
        `;
      });
      parts.push(html`
        <li class="nav-group ${modExpanded ? "is-expanded" : ""}" data-node-id="${mod.id}">
          <div class="nav-row is-module">
            <button type="button" class="nav-toggle-caret" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="nav-children-${mod.id}" aria-label="Expandir o colapsar ${mod.title}">▸</button>
            <button type="button" class="nav-module-btn" aria-expanded="${modExpanded ? "true" : "false"}" aria-controls="nav-children-${mod.id}">${mod.title}</button>
            <span class="nav-status-icon" aria-hidden="true">${modDone ? "✓" : ""}</span>
          </div>
          <ul id="nav-children-${mod.id}" class="nav-list nav-children">${rows}</ul>
        </li>
      `);
    }
    return html`${parts}`;
  }

  function renderWelcome(catalog) {
    const ctx = PyBook._ctx;
    const { els, html, raw } = ctx;
    const doneSet = getCompletedSet();
    const lessons = (catalog.modules || []).flatMap((m) => m.lessons || []);
    const doneCount = lessons.filter((l) => doneSet.has(l.id)).length;
    const planned = (catalog.course?.plannedModules || []).map((name) => html`<li>${name}</li>`);
    const moduleCards = (catalog.modules || []).map((mod) => {
      const items = (mod.lessons || []).map((lesson) => {
        const isDone = doneSet.has(lesson.id);
        return html`
          <li class="opt-syllabus-item ${isDone ? "is-done" : ""}">
            <a href="#${lesson.id}" class="opt-syllabus-link">
              <span class="opt-syllabus-code">${lesson.code}</span>
              <span class="opt-syllabus-title">${lesson.rawTitle} (${lesson.durationMinutes} min)</span>
              <span class="opt-syllabus-status" aria-label="${isDone ? "Completada" : "Pendiente"}">${isDone ? "✓" : "→"}</span>
            </a>
          </li>
        `;
      });
      return html`
        <details class="opt-module-card" open>
          <summary class="opt-module-summary">
            <span class="opt-module-summary-main">
              <span class="opt-module-title">${mod.title}</span>
              <span class="opt-module-meta">${mod.description}</span>
            </span>
            <span class="opt-badge opt-badge-official">Piloto activo</span>
          </summary>
          <ul class="opt-syllabus-list">${items}</ul>
        </details>
      `;
    });

    PyBook.setSafeHtml(
      els.article,
      html`
        <section class="opt-welcome tel335-welcome">
          <header class="opt-hero">
            <p class="opt-eyebrow">${catalog.course?.code || "TEL-335"} · Piloto remoto</p>
            <h1>Desarrollo Web, APIs y Clientes Móviles</h1>
            <p class="opt-lead">
              Esta rama contiene únicamente la clase piloto de 25 minutos sobre el recorrido completo de una petición web, desde la URL hasta la respuesta renderizada.
            </p>
            <div class="opt-stats-row">
              <span class="opt-stat-chip"><strong>Clases publicadas:</strong> ${lessons.length} (piloto)</span>
              <span class="opt-stat-chip"><strong>Progreso:</strong> ${doneCount}/${lessons.length}</span>
              <span class="opt-stat-chip"><strong>Duración del piloto:</strong> 25 min</span>
            </div>
            <div class="opt-hero-actions">
              <a class="code-btn opt-primary-btn" href="#${LESSON_ID}">Abrir clase piloto (M01 · C1)</a>
            </div>
          </header>

          <section aria-labelledby="tel335-disponibles">
            <h2 id="tel335-disponibles">Contenido disponible en este piloto</h2>
            <div class="opt-syllabus-grid">${moduleCards}</div>
          </section>

          <section class="callout" aria-labelledby="tel335-temario-previsto">
            <h2 id="tel335-temario-previsto">Temario previsto del curso (no publicado aún)</h2>
            <p>Los siguientes temas se abordarán por lotes solo después de aprobar este piloto:</p>
            <ul class="tel335-planned-list">${planned}</ul>
          </section>
          ${raw("")}
        </section>
      `
    );

    setPrevNext(null, { id: LESSON_ID, title: "M01 · C1 · De la URL a la respuesta" });
    return "TEL-335 · Piloto";
  }

  function renderDiagramSvg() {
    const boxes = [
      { x: 14, y: 34, w: 94, h: 66, step: STEPS[0], sub: "sin #hash" },
      { x: 124, y: 34, w: 94, h: 66, step: STEPS[1], sub: "203.0.113.42" },
      { x: 234, y: 34, w: 94, h: 66, step: STEPS[2], sub: "SYN/ACK :443" },
      { x: 344, y: 34, w: 94, h: 66, step: STEPS[3], sub: "cert + cifrado" },
      { x: 454, y: 34, w: 98, h: 66, step: STEPS[4], sub: "GET /catalogo" },
      { x: 568, y: 34, w: 98, h: 66, step: STEPS[5], sub: "200 OK + HTML" },
      { x: 682, y: 34, w: 104, h: 66, step: STEPS[6], sub: "DOM + #hash" },
    ];
    const arrows = boxes.slice(0, -1).map((b, idx) => {
      const next = boxes[idx + 1];
      const x1 = b.x + b.w;
      const x2 = next.x - 2;
      const y = b.y + b.h / 2;
      return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="tel335-svg-arrow" marker-end="url(#tel335-head)" />`;
    }).join("");
    const nodes = boxes.map((b) => `
      <g class="tel335-svg-node" data-step="${b.step.num}" tabindex="0" role="button" aria-label="Paso ${b.step.num}: ${b.step.title}">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" />
        <text x="${b.x + b.w / 2}" y="${b.y + 20}" text-anchor="middle" class="tel335-svg-num">Paso ${b.step.num}</text>
        <text x="${b.x + b.w / 2}" y="${b.y + 39}" text-anchor="middle" class="tel335-svg-title">${b.step.short}</text>
        <text x="${b.x + b.w / 2}" y="${b.y + 56}" text-anchor="middle" class="tel335-svg-sub">${b.sub}</text>
      </g>
    `).join("");

    return `
      <svg class="tel335-diagram-svg" viewBox="0 0 800 164" width="800" height="164" role="img" aria-labelledby="tel335-svg-title tel335-svg-desc">
        <title id="tel335-svg-title">Recorrido de una petición web en siete pasos</title>
        <desc id="tel335-svg-desc">Diagrama de izquierda a derecha que conecta los 7 pasos de la petición ficticia https://biblio.faronorte.example:443/catalogo?q=redes&amp;page=2#resultados: 1 URL, 2 DNS hacia 203.0.113.42, 3 TCP en puerto 443, 4 TLS, 5 petición HTTP GET sin fragmento, 6 respuesta HTTP 200 OK con HTML y 7 renderizado con salto local a #resultados. La misma secuencia completa aparece en texto debajo del diagrama.</desc>
        <defs>
          <marker id="tel335-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="tel335-svg-arrowhead" />
          </marker>
        </defs>
        <rect x="8" y="10" width="106" height="122" rx="10" class="tel335-zone tel335-zone-client" />
        <text x="61" y="25" text-anchor="middle" class="tel335-zone-label">Navegador</text>
        <rect x="120" y="10" width="438" height="122" rx="10" class="tel335-zone tel335-zone-net" />
        <text x="339" y="25" text-anchor="middle" class="tel335-zone-label">Red y negociación segura</text>
        <rect x="562" y="10" width="110" height="122" rx="10" class="tel335-zone tel335-zone-server" />
        <text x="617" y="25" text-anchor="middle" class="tel335-zone-label">Servidor</text>
        <rect x="676" y="10" width="116" height="122" rx="10" class="tel335-zone tel335-zone-client" />
        <text x="734" y="25" text-anchor="middle" class="tel335-zone-label">Navegador</text>
        ${arrows}
        ${nodes}
        <path d="M 61 102 C 61 148, 734 148, 734 102" fill="none" class="tel335-fragment-arc" stroke-dasharray="5 4" />
        <text x="398" y="152" text-anchor="middle" class="tel335-fragment-label">#resultados permanece local en el navegador (nunca se envía al servidor)</text>
      </svg>
    `;
  }

  function renderLesson() {
    const ctx = PyBook._ctx;
    const { els, html, raw } = ctx;
    const state = getAttempts();

    const urlRows = URL_PARTS.map((item) => html`
      <tr>
        <th scope="row"><code>${item.part}</code></th>
        <td>${item.name}</td>
        <td>${item.sent}</td>
        <td>${item.role}</td>
      </tr>
    `);

    const stepButtons = STEPS.map((step) => html`
      <button type="button" class="tel335-step-btn" data-step-select="${step.num}" aria-pressed="${step.num === 1 ? "true" : "false"}">
        ${step.num}. ${step.short}
      </button>
    `);

    const textAltItems = STEPS.map((step) => html`
      <li>
        <strong>Paso ${step.num} · ${step.title} (${step.layer}).</strong>
        <span>Protocolo: ${step.protocol}.</span>
        <span>Entrada: <code>${step.input}</code>.</span>
        <span>Salida: <code>${step.output}</code>.</span>
        <span>${step.detail}</span>
        <span><em>Fallo típico:</em> ${step.failure}</span>
      </li>
    `);

    const caseCards = CASES.map((c) => html`
      <article class="opt-meta-card tel335-case-card">
        <h3>${c.title}</h3>
        <p><strong>Evidencia ficticia:</strong> ${c.signal}</p>
        <p><strong>Pregunta:</strong> ${c.question}</p>
        <details class="tel335-details">
          <summary>Ver diagnóstico razonado</summary>
          <p><strong>Capa afectada:</strong> ${c.layer}.</p>
          <p>${c.diagnosis}</p>
        </details>
      </article>
    `);

    const quizBlocks = QUIZ.map((q) => {
      const chosen = state.answers[q.id] || "";
      const optionRows = q.options.map((opt) => html`
        <label class="tel335-quiz-option">
          <input type="radio" name="tel335-${q.id}" value="${opt.id}" data-quiz-id="${q.id}"${raw(chosen === opt.id ? " checked" : "")} />
          <span>${opt.text}</span>
        </label>
      `);
      return html`
        <fieldset class="tel335-quiz-card" data-quiz-card="${q.id}">
          <legend>${q.prompt}</legend>
          <div class="tel335-quiz-options">${optionRows}</div>
          <p class="tel335-quiz-feedback" id="tel335-fb-${q.id}" role="status" aria-live="polite"></p>
        </fieldset>
      `;
    });

    PyBook.setSafeHtml(
      els.article,
      html`
        <div class="opt-lesson-shell tel335-lesson">
          <header class="opt-hero tel335-header">
            <p class="opt-eyebrow">TEL-335 · Módulo 1 · Clase 1 (Piloto)</p>
            <h1>El recorrido de una petición web: desde la URL hasta la respuesta</h1>
            <p class="opt-lead">
              Sigue paso a paso qué ocurre entre que una estudiante ficticia pulsa Enter en el navegador y aparece la lista de libros en pantalla.
            </p>
            <div class="opt-stats-row" aria-label="Distribución de los 25 minutos">
              <span class="opt-stat-chip"><strong>Total:</strong> 25 min</span>
              <span class="opt-stat-chip"><strong>Planteamiento:</strong> 5 min</span>
              <span class="opt-stat-chip"><strong>Explicación visual:</strong> 8 min</span>
              <span class="opt-stat-chip"><strong>Análisis de caso:</strong> 7 min</span>
              <span class="opt-stat-chip"><strong>Práctica:</strong> 5 min</span>
            </div>
            <p class="tel335-data-note">
              Todos los nombres, dominios (<code>.example</code> según RFC 2606) y la IP <code>203.0.113.42</code> (RFC 5737) son ficticios.
            </p>
          </header>

          <section id="tel335-sec-1" aria-labelledby="tel335-h-1">
            <h2 id="tel335-h-1">1. Planteamiento (5 min)</h2>
            <p>
              Imagina que <strong>Camila Rojas</strong> (ejemplo ficticio) escribe en su navegador:
            </p>
            <pre><code>https://biblio.faronorte.example:443/catalogo?q=redes&amp;page=2#resultados</code></pre>
            <p>
              Cuando la consulta funciona, ve la página 2 de libros sobre redes y la ventana salta automáticamente a la sección <em>Resultados</em>. Cuando falla, decir «no funciona internet» impide arreglar el problema: necesitamos distinguir si falló el análisis de la URL, el DNS, TCP, TLS, el servidor o el propio HTML.
            </p>
            <p>
              <strong>Meta de aprendizaje:</strong> al terminar estos 25 minutos podrás identificar las partes de una URL, ordenar los siete hitos del recorrido cliente-red-servidor y ubicar en qué capa se originó un fallo con evidencia HTTP/TLS/DNS.
            </p>
            <div class="tel335-table-wrap">
              <table class="tel335-table">
                <caption>Partes de la URL ficticia de Biblioteca Faro Norte</caption>
                <thead>
                  <tr>
                    <th scope="col">Fragmento</th>
                    <th scope="col">Componente</th>
                    <th scope="col">¿Viaja al servidor?</th>
                    <th scope="col">Función</th>
                  </tr>
                </thead>
                <tbody>${urlRows}</tbody>
              </table>
            </div>
          </section>

          <section id="tel335-sec-2" aria-labelledby="tel335-h-2">
            <h2 id="tel335-h-2">2. Explicación visual (8 min)</h2>
            <p>
              Recorre los siete hitos con los botones o haciendo clic (o pulsando <kbd>Enter</kbd>) sobre cada caja del diagrama. Debajo encontrarás la alternativa textual equivalente completa.
            </p>
            <figure class="tel335-diagram-figure" aria-labelledby="tel335-fig-caption">
              <div class="tel335-diagram-scroll">${raw(renderDiagramSvg())}</div>
              <figcaption id="tel335-fig-caption">
                Diagrama original en SVG del flujo completo de una petición HTTPS (HTTP/1.1 clásico sobre TCP + TLS). Sin imágenes generativas.
              </figcaption>
            </figure>

            <div class="tel335-stepper-controls" role="group" aria-label="Seleccionar paso del diagrama">${stepButtons}</div>
            <div id="tel335-step-panel" class="callout tel335-step-panel" role="status" aria-live="polite"></div>

            <details class="tel335-details tel335-text-alt" open>
              <summary>Alternativa textual equivalente al diagrama (7 pasos)</summary>
              <p>Si no ves el diagrama SVG o prefieres leer en orden lineal, esta lista describe exactamente la misma secuencia, entradas, salidas y fallos:</p>
              <ol class="tel335-alt-list">${textAltItems}</ol>
            </details>

            <div class="tel335-table-wrap">
              <table class="tel335-table">
                <caption>Nota de evolución: HTTP/1.1, HTTP/2 y HTTP/3</caption>
                <thead>
                  <tr>
                    <th scope="col">Versión</th>
                    <th scope="col">Transporte</th>
                    <th scope="col">Qué cambia respecto al diagrama clásico</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">HTTP/1.1</th>
                    <td>TCP + TLS</td>
                    <td>Peticiones en texto plano sobre el canal cifrado; coincide exactamente con los pasos 1–7.</td>
                  </tr>
                  <tr>
                    <th scope="row">HTTP/2</th>
                    <td>TCP + TLS</td>
                    <td>Multiplexa varias peticiones en paralelo sobre una sola conexión TCP y comprime cabeceras.</td>
                  </tr>
                  <tr>
                    <th scope="row">HTTP/3</th>
                    <td>QUIC (UDP + TLS 1.3)</td>
                    <td>Integra transporte y cifrado en QUIC para reducir la espera inicial y evitar bloqueos entre flujos.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="tel335-sec-3" aria-labelledby="tel335-h-3">
            <h2 id="tel335-h-3">3. Análisis de un caso (7 min)</h2>
            <p>
              En el ticket ficticio <strong>BFN-204</strong> de Biblioteca Faro Norte se capturó una petición y una respuesta exitosas como línea base:
            </p>
            <div class="opt-meta-grid tel335-http-pair">
              <article class="opt-meta-card">
                <h3>Petición HTTP (enviada en el paso 5)</h3>
                <pre><code>GET /catalogo?q=redes&amp;page=2 HTTP/1.1
Host: biblio.faronorte.example
Accept: text/html
User-Agent: NavegadorEjemplo/1.0</code></pre>
                <p>Observa que <code>#resultados</code> no aparece en la primera línea ni en las cabeceras.</p>
              </article>
              <article class="opt-meta-card">
                <h3>Respuesta HTTP (recibida en el paso 6)</h3>
                <pre><code>HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: public, max-age=60
Content-Length: 1248

&lt;!doctype html&gt;&lt;html lang="es"&gt;...
&lt;section id="resultados"&gt;...&lt;/section&gt;</code></pre>
                <p><code>Content-Type</code> indica que el cuerpo es HTML en UTF-8 y <code>id="resultados"</code> permite el salto local.</p>
              </article>
            </div>
            <p>Ahora analiza cuatro síntomas distintos del mismo ticket ficticio antes de abrir cada diagnóstico:</p>
            <div class="opt-meta-grid">${caseCards}</div>
          </section>

          <section id="tel335-sec-4" aria-labelledby="tel335-h-4">
            <h2 id="tel335-h-4">4. Práctica con retroalimentación (5 min)</h2>
            <p>
              Comprueba lo aprendido con dos actividades breves. Tus respuestas se guardan localmente en este navegador.
            </p>

            <h3>Actividad A · Ordena los 6 hitos del recorrido</h3>
            <p>Usa los botones <strong>Subir</strong> y <strong>Bajar</strong> (compatibles con teclado) para ordenar desde la URL inicial hasta el renderizado final.</p>
            <ol id="tel335-order-list" class="tel335-order-list"></ol>
            <div class="tel335-action-row">
              <button type="button" id="tel335-check-order" class="code-btn opt-primary-btn">Comprobar orden</button>
              <button type="button" id="tel335-reset-order" class="code-btn">Mezclar de nuevo</button>
            </div>
            <p id="tel335-order-feedback" class="tel335-quiz-feedback" role="status" aria-live="polite"></p>

            <h3>Actividad B · Diagnóstico rápido (4 preguntas)</h3>
            <div class="tel335-quiz-list">${quizBlocks}</div>

            <div id="tel335-practice-summary" class="callout tel335-summary" role="status" aria-live="polite"></div>
            <div class="tel335-action-row">
              <button type="button" id="tel335-finish-lesson" class="code-btn opt-primary-btn">Marcar clase como completada</button>
              <a href="#${WELCOME_ID}" class="code-btn">Volver al inicio de TEL-335</a>
            </div>
          </section>
        </div>
      `
    );

    wireLessonInteractions(state);
    setPrevNext({ id: WELCOME_ID, title: "TEL-335 · Bienvenida y piloto" }, null);
    return "TEL-335 · M01 · C1 · De la URL a la respuesta";
  }

  function wireLessonInteractions(initialState) {
    const els = PyBook._ctx?.els;
    if (!els?.article) return;
    const article = els.article;
    const state = {
      order: [...initialState.order],
      orderChecked: Boolean(initialState.orderChecked),
      answers: { ...initialState.answers },
    };

    const stepPanel = article.querySelector("#tel335-step-panel");
    const selectStep = (num) => {
      const step = STEPS.find((s) => s.num === Number(num)) || STEPS[0];
      article.querySelectorAll(".tel335-step-btn").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(Number(btn.dataset.stepSelect) === step.num));
      });
      article.querySelectorAll(".tel335-svg-node").forEach((g) => {
        g.classList.toggle("is-active", Number(g.dataset.step) === step.num);
      });
      if (stepPanel) {
        PyBook.setSafeHtml(
          stepPanel,
          PyBook.html`
            <div class="callout-title">Paso ${step.num} de ${STEPS.length} · ${step.title} (${step.layer})</div>
            <p>${step.detail}</p>
            <p><strong>Protocolo:</strong> ${step.protocol} · <strong>Salida:</strong> <code>${step.output}</code></p>
            <p><strong>Si falla aquí:</strong> ${step.failure}</p>
          `
        );
      }
    };

    article.querySelectorAll(".tel335-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectStep(btn.dataset.stepSelect));
    });
    article.querySelectorAll(".tel335-svg-node").forEach((node) => {
      node.addEventListener("click", () => selectStep(node.dataset.step));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectStep(node.dataset.step);
        }
      });
    });
    selectStep(1);

    const orderListEl = article.querySelector("#tel335-order-list");
    const orderFeedbackEl = article.querySelector("#tel335-order-feedback");
    const summaryEl = article.querySelector("#tel335-practice-summary");
    const byId = new Map(ORDER_CORRECT.map((item) => [item.id, item]));
    const correctIds = ORDER_CORRECT.map((item) => item.id);

    const isOrderExact = () => state.order.every((id, idx) => id === correctIds[idx]);

    const updateSummary = () => {
      if (!summaryEl) return;
      const orderOk = state.orderChecked && isOrderExact();
      const quizCorrect = QUIZ.filter((q) => {
        const picked = q.options.find((o) => o.id === state.answers[q.id]);
        return Boolean(picked?.ok);
      }).length;
      const quizAnswered = QUIZ.filter((q) => Boolean(state.answers[q.id])).length;
      const score = (orderOk ? 1 : 0) + quizCorrect;
      const maxScore = 1 + QUIZ.length;
      const passed = score >= 4;
      PyBook.setSafeHtml(
        summaryEl,
        PyBook.html`
          <div class="callout-title">Resumen de verificación de la práctica</div>
          <p>
            <strong>Ordenamiento:</strong> ${state.orderChecked ? (orderOk ? "correcto (1/1)" : "pendiente de ajustar (0/1)") : "sin comprobar aún"} ·
            <strong>Preguntas:</strong> ${quizCorrect}/${QUIZ.length} correctas (${quizAnswered}/${QUIZ.length} respondidas) ·
            <strong>Total:</strong> ${score}/${maxScore}.
          </p>
          <p>${passed ? "Excelente: demostraste comprensión del recorrido completo. Ya puedes marcar la clase como completada." : "Revisa la retroalimentación de cada punto pendiente hasta lograr al menos 4/5."}</p>
        `
      );
    };

    const renderOrderFeedback = () => {
      if (!orderFeedbackEl) return;
      if (!state.orderChecked) {
        orderFeedbackEl.textContent = "";
        orderFeedbackEl.className = "tel335-quiz-feedback";
        return;
      }
      const wrongPositions = [];
      state.order.forEach((id, idx) => {
        if (id !== correctIds[idx]) wrongPositions.push(idx + 1);
      });
      if (!wrongPositions.length) {
        orderFeedbackEl.textContent = "Orden correcto: URL → DNS → TCP → TLS → HTTP → renderizado y salto local.";
        orderFeedbackEl.className = "tel335-quiz-feedback is-ok";
      } else {
        const firstIdx = wrongPositions[0] - 1;
        const expected = ORDER_CORRECT[firstIdx];
        orderFeedbackEl.textContent = `Aún hay pasos fuera de lugar (${wrongPositions.length} posiciones distintas). En la posición ${firstIdx + 1} debería ir: «${expected.label}».`;
        orderFeedbackEl.className = "tel335-quiz-feedback is-err";
      }
    };

    const renderOrderList = () => {
      if (!orderListEl) return;
      const itemsHtml = state.order.map((id, idx) => {
        const item = byId.get(id);
        const mark = state.orderChecked ? (id === correctIds[idx] ? "✓" : "↺") : "";
        return PyBook.html`
          <li class="tel335-order-item">
            <span class="tel335-order-label"><strong>${idx + 1}.</strong> ${item?.label || id}</span>
            <span class="tel335-order-actions">
              <span class="tel335-order-mark" aria-hidden="true">${mark}</span>
              <button type="button" class="code-btn" data-move-dir="-1" data-move-idx="${idx}" aria-label="Subir paso ${idx + 1}: ${item?.label || id}"${PyBook.raw(idx === 0 ? " disabled" : "")}>Subir</button>
              <button type="button" class="code-btn" data-move-dir="1" data-move-idx="${idx}" aria-label="Bajar paso ${idx + 1}: ${item?.label || id}"${PyBook.raw(idx === state.order.length - 1 ? " disabled" : "")}>Bajar</button>
            </span>
          </li>
        `;
      });
      PyBook.setSafeHtml(orderListEl, PyBook.html`${itemsHtml}`);
      orderListEl.querySelectorAll("button[data-move-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.moveIdx);
          const dir = Number(btn.dataset.moveDir);
          const target = idx + dir;
          if (target < 0 || target >= state.order.length) return;
          const next = [...state.order];
          [next[idx], next[target]] = [next[target], next[idx]];
          state.order = next;
          state.orderChecked = false;
          saveAttempts(state);
          renderOrderList();
          renderOrderFeedback();
          updateSummary();
          const refocused = orderListEl.querySelector(`button[data-move-dir="${dir}"][data-move-idx="${target}"]`);
          refocused?.focus();
        });
      });
    };

    renderOrderList();
    renderOrderFeedback();

    article.querySelector("#tel335-check-order")?.addEventListener("click", () => {
      state.orderChecked = true;
      saveAttempts(state);
      renderOrderList();
      renderOrderFeedback();
      updateSummary();
    });

    article.querySelector("#tel335-reset-order")?.addEventListener("click", () => {
      state.order = [...INITIAL_ORDER_IDS];
      state.orderChecked = false;
      saveAttempts(state);
      renderOrderList();
      renderOrderFeedback();
      updateSummary();
    });

    const paintQuizFeedback = (quizId) => {
      const q = QUIZ.find((item) => item.id === quizId);
      const fbEl = article.querySelector(`#tel335-fb-${quizId}`);
      if (!q || !fbEl) return;
      const opt = q.options.find((o) => o.id === state.answers[quizId]);
      if (!opt) {
        fbEl.textContent = "";
        fbEl.className = "tel335-quiz-feedback";
        return;
      }
      fbEl.textContent = opt.fb;
      fbEl.className = `tel335-quiz-feedback ${opt.ok ? "is-ok" : "is-err"}`;
    };

    QUIZ.forEach((q) => paintQuizFeedback(q.id));
    article.querySelectorAll("input[data-quiz-id]").forEach((input) => {
      input.addEventListener("change", () => {
        state.answers[input.dataset.quizId] = input.value;
        saveAttempts(state);
        paintQuizFeedback(input.dataset.quizId);
        updateSummary();
      });
    });

    article.querySelector("#tel335-finish-lesson")?.addEventListener("click", () => {
      const done = getCompletedSet();
      done.add(LESSON_ID);
      saveCompletedSet(done);
      updateSidebarStats(PyBook._ctx?.tel335Catalog);
      PyBook.nav?.renderSidebar?.();
      PyBook.progress?.updateProgressUI?.();
      PyBook.announce?.("Clase piloto de TEL-335 marcada como completada");
    });

    updateSummary();
  }

  async function renderTel335Route(chapterId, myToken) {
    const ctx = PyBook._ctx;
    if (!ctx) return false;
    const { els, expandedNodes } = ctx;
    const catalog = await ensureTel335Catalog();
    if (myToken !== undefined && myToken !== ctx.activeRenderToken) return false;

    const targetId = chapterId === WELCOME_ID || chapterId === LESSON_ID ? chapterId : WELCOME_ID;
    ctx.currentChapterId = targetId;
    document.body.dataset.course = "tel335";
    expandedNodes.add("course-tel335");
    expandedNodes.add("tel335-m01");

    let pageTitle = "TEL-335 · Piloto";
    if (targetId === LESSON_ID) {
      pageTitle = renderLesson();
    } else {
      pageTitle = renderWelcome(catalog);
    }

    if (els.topbarTitle) els.topbarTitle.textContent = pageTitle;
    document.title = `${pageTitle} — LibroInteractivo`;
    updateSidebarStats(catalog);
    PyBook.nav?.renderSidebar?.();
    PyBook.progress?.updateProgressUI?.();

    const wasInitial = ctx.isInitialPageLoad;
    ctx.isInitialPageLoad = false;
    if (!wasInitial) {
      const h1 = els.article?.querySelector("h1");
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      }
      PyBook.announce?.(`Vista cargada: ${pageTitle}`);
    }
    return true;
  }

  function toggleTel335Complete() {
    const ctx = PyBook._ctx;
    if (!ctx || typeof ctx.currentChapterId !== "string" || !ctx.currentChapterId.startsWith("tel335-")) return false;
    if (ctx.currentChapterId === WELCOME_ID) return false;
    const done = getCompletedSet();
    const willBeDone = !done.has(ctx.currentChapterId);
    if (willBeDone) done.add(ctx.currentChapterId);
    else done.delete(ctx.currentChapterId);
    saveCompletedSet(done);
    updateSidebarStats(ctx.tel335Catalog);
    PyBook.nav?.renderSidebar?.();
    PyBook.progress?.updateProgressUI?.();
    PyBook.announce?.(willBeDone ? "Clase de TEL-335 marcada como completada" : "Clase de TEL-335 desmarcada");
    return true;
  }

  PyBook._ensureTel335Catalog = ensureTel335Catalog;
  PyBook._renderTel335Outline = renderTel335Outline;
  PyBook._renderTel335Route = renderTel335Route;
  PyBook._toggleTel335Complete = toggleTel335Complete;
  PyBook._tel335Data = { PROGRESS_KEY, ATTEMPTS_KEY, LESSON_ID, WELCOME_ID, STEPS, URL_PARTS, CASES, ORDER_CORRECT, INITIAL_ORDER_IDS, QUIZ };
})();
