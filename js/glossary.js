(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  let cache = null;
  let loadPromise = null;
  let activePopover = null;
  let lastTrigger = null;

  function loadTerms() {
    if (cache) return Promise.resolve(cache);
    if (loadPromise) return loadPromise;
    loadPromise = fetch("data/glossary.json")
      .then((res) => (res.ok ? res.json() : []))
      .then((list) => {
        cache = Array.isArray(list) ? list : [];
        return cache;
      })
      .catch(() => {
        cache = [];
        return cache;
      });
    return loadPromise;
  }

  function closePopover({ returnFocus = false } = {}) {
    if (activePopover) {
      activePopover.remove();
      activePopover = null;
    }
    if (returnFocus && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function openPopover(btn, item) {
    closePopover({ returnFocus: false });
    lastTrigger = btn;

    const pop = document.createElement("div");
    pop.id = "glossary-popover";
    pop.className = "glossary-popover";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", `Definición: ${item.term}`);

    const header = document.createElement("div");
    header.className = "glossary-pop-header";

    const title = document.createElement("strong");
    title.textContent = item.term + " ";
    const enSpan = document.createElement("span");
    enSpan.setAttribute("lang", "en");
    enSpan.className = "glossary-pop-en";
    enSpan.textContent = `(${item.en})`;
    title.appendChild(enSpan);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "code-btn glossary-pop-close";
    closeBtn.setAttribute("aria-label", "Cerrar definición");
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => closePopover({ returnFocus: true }));

    header.append(title, closeBtn);

    const defP = document.createElement("p");
    defP.className = "glossary-pop-def";
    defP.textContent = item.definition;

    const pre = document.createElement("pre");
    pre.className = "glossary-pop-code";
    const code = document.createElement("code");
    code.textContent = item.example;
    pre.appendChild(code);

    const link = document.createElement("a");
    link.href = `#${item.lesson}`;
    link.className = "glossary-pop-link";
    link.textContent = `Ir a la lección fuente: ${item.lessonTitle || item.lesson}`;
    link.addEventListener("click", () => closePopover({ returnFocus: false }));

    pop.append(header, defP, pre, link);
    document.body.appendChild(pop);
    activePopover = pop;

    const rect = btn.getBoundingClientRect();
    const top = Math.min(window.innerHeight - 230, rect.bottom + 8);
    const left = Math.min(window.innerWidth - 330, Math.max(12, rect.left));
    pop.style.top = `${Math.max(12, top)}px`;
    pop.style.left = `${left}px`;

    closeBtn.focus();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activePopover) {
      e.preventDefault();
      closePopover({ returnFocus: true });
    }
  });

  document.addEventListener("click", (e) => {
    if (!activePopover) return;
    if (activePopover.contains(e.target) || e.target.closest(".glossary-term-btn")) return;
    closePopover({ returnFocus: false });
  });

  function enhanceArticle(article) {
    if (!article) return;
    closePopover({ returnFocus: false });
    loadTerms().then((terms) => {
      if (!terms.length || !article.isConnected) return;
      const sorted = [...terms].sort((a, b) => b.term.length - a.term.length);
      const used = new Set();
      const targets = article.querySelectorAll("p, li, td");
      const SKIP = "code, pre, a, button, h1, h2, h3, h4, .tldr-box, .quiz-container, .exercise-mount, .project-review-kit";

      for (const el of targets) {
        if (used.size >= 8) break;
        if (el.closest(SKIP)) continue;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        let n;
        while ((n = walker.nextNode())) {
          if (!n.parentElement?.closest(SKIP) && n.nodeValue && n.nodeValue.trim().length > 2) {
            textNodes.push(n);
          }
        }
        for (const tn of textNodes) {
          if (used.size >= 8) break;
          const val = tn.nodeValue;
          for (const item of sorted) {
            if (used.has(item.id)) continue;
            const esc = item.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const rx = new RegExp(`(^|[^\\p{L}\\p{N}_])(${esc})(?=[^\\p{L}\\p{N}_]|$)`, "iu");
            const m = rx.exec(val);
            if (!m) continue;
            used.add(item.id);
            const idx = m.index + m[1].length;
            const matched = m[2];
            const frag = document.createDocumentFragment();
            if (idx > 0) frag.appendChild(document.createTextNode(val.slice(0, idx)));
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "glossary-term-btn";
            btn.dataset.glossaryId = item.id;
            btn.setAttribute("aria-haspopup", "dialog");
            btn.textContent = matched;
            btn.addEventListener("click", () => openPopover(btn, item));
            frag.appendChild(btn);
            const rest = val.slice(idx + matched.length);
            if (rest) frag.appendChild(document.createTextNode(rest));
            tn.replaceWith(frag);
            break;
          }
        }
      }
    });
  }

  function renderPage(article) {
    if (!article) return;
    closePopover({ returnFocus: false });
    article.replaceChildren();

    const h1 = document.createElement("h1");
    h1.textContent = "Glosario contextual de Python";
    h1.setAttribute("tabindex", "-1");

    const intro = document.createElement("p");
    intro.textContent = "Términos clave del libro con su equivalente en inglés, definición en una frase, ejemplo mínimo y enlace directo a la lección fuente.";

    const filterWrap = document.createElement("div");
    filterWrap.className = "glossary-filter-wrap";

    const label = document.createElement("label");
    label.setAttribute("for", "glossary-filter-input");
    label.className = "sr-only";
    label.textContent = "Filtrar términos del glosario";

    const input = document.createElement("input");
    input.id = "glossary-filter-input";
    input.type = "search";
    input.className = "glossary-filter-input";
    input.placeholder = "Buscar término en español o inglés (ej. dataclass, scope, SQL)...";

    const countEl = document.createElement("p");
    countEl.className = "glossary-count";
    countEl.setAttribute("role", "status");
    countEl.setAttribute("aria-live", "polite");

    const list = document.createElement("div");
    list.className = "glossary-grid";

    filterWrap.append(label, input);
    article.append(h1, intro, filterWrap, countEl, list);

    loadTerms().then((terms) => {
      const renderList = (q) => {
        const needle = (q || "").trim().toLowerCase();
        const filtered = needle
          ? terms.filter((t) =>
              t.term.toLowerCase().includes(needle) ||
              t.en.toLowerCase().includes(needle) ||
              t.definition.toLowerCase().includes(needle)
            )
          : terms;
        countEl.textContent = `Mostrando ${filtered.length} de ${terms.length} términos.`;
        list.replaceChildren();
        for (const item of filtered) {
          const card = document.createElement("article");
          card.className = "glossary-card";

          const h2 = document.createElement("h2");
          h2.className = "glossary-card-title";
          h2.textContent = item.term + " ";
          const en = document.createElement("span");
          en.setAttribute("lang", "en");
          en.className = "glossary-pop-en";
          en.textContent = `(${item.en})`;
          h2.appendChild(en);

          const p = document.createElement("p");
          p.textContent = item.definition;

          const pre = document.createElement("pre");
          const code = document.createElement("code");
          code.textContent = item.example;
          pre.appendChild(code);

          const a = document.createElement("a");
          a.href = `#${item.lesson}`;
          a.className = "glossary-card-link";
          a.textContent = `Lección fuente: ${item.lessonTitle || item.lesson}`;

          card.append(h2, p, pre, a);
          list.appendChild(card);
        }
      };
      renderList("");
      input.addEventListener("input", () => renderList(input.value));
      h1.focus({ preventScroll: true });
    });
  }

  PyBook.glossary = {
    loadTerms,
    enhanceArticle,
    renderPage,
    closePopover
  };
})();
