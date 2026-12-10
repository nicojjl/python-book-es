(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function normalizeSearchText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function findNormalizedRange(text, normQuery) {
    if (!normQuery) return null;
    const raw = String(text || "");
    let norm = "";
    const normToRaw = [];
    for (let i = 0; i < raw.length; i++) {
      const piece = raw[i]
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
      for (let j = 0; j < piece.length; j++) {
        norm += piece[j];
        normToRaw.push(i);
      }
    }
    const idx = norm.indexOf(normQuery);
    if (idx < 0) return null;
    const startRaw = normToRaw[idx];
    const endRaw = normToRaw[idx + normQuery.length - 1] + 1;
    return {
      start: startRaw,
      end: endRaw
    };
  }

  function highlightMatch(text, normQuery) {
    const rawText = String(text || "");
    const range = findNormalizedRange(rawText, normQuery);
    if (!range) return PyBook.html`${rawText}`;
    const before = rawText.slice(0, range.start);
    const hit = rawText.slice(range.start, range.end);
    const after = rawText.slice(range.end);
    return PyBook.html`${before}<mark>${hit}</mark>${after}`;
  }

  function initSearch() {
    const ctx = PyBook._ctx;
    if (!ctx) return;
    const { els, manifest, chapters, html } = ctx;

    let searchWorker;
    let workerReady = false;
    let debounceTimer;
    let latestQuery = 0;
    let activeResultIdx = -1;

    function assetUrl(file) {
      const url = new URL(file, document.baseURI);
      const hash = manifest?.assetHashes?.[file];
      if (hash) url.searchParams.set("v", hash);
      return url.href;
    }

    function ensureSearchWorker() {
      if (searchWorker) return searchWorker;
      try {
        searchWorker = new Worker(assetUrl("js/search.worker.mjs"), { type: "module" });
      } catch {
        els.searchStatus.textContent = "No se pudo iniciar el buscador.";
        return null;
      }
      searchWorker.addEventListener("error", () => {
        searchWorker.terminate();
        searchWorker = null;
        workerReady = false;
        if (!els.searchBar.classList.contains("hidden")) {
          els.searchStatus.textContent = "No se pudo iniciar el buscador.";
        }
      });
      searchWorker.addEventListener("message", ({ data }) => {
        if (data.type === "ready") workerReady = true;
        if (els.searchBar.classList.contains("hidden")) return;
        if (data.type === "ready" && !els.searchInput.value.trim()) {
          els.searchStatus.textContent = "";
        } else if (data.type === "error" && (data.id === latestQuery || (data.id === undefined && !els.searchInput.value.trim()))) {
          els.searchStatus.textContent = "No se pudo cargar el índice de búsqueda.";
        } else if (data.type === "results" && data.id === latestQuery) {
          workerReady = true;
          renderSearchResults(data);
        }
      });
      return searchWorker;
    }

    function setActiveResult(nextIdx) {
      const items = Array.from(els.searchResults.querySelectorAll(".search-result-item"));
      if (!items.length) {
        activeResultIdx = -1;
        return;
      }
      const clamped = ((nextIdx % items.length) + items.length) % items.length;
      activeResultIdx = clamped;
      items.forEach((el, i) => {
        const isSel = i === clamped;
        el.classList.toggle("is-active", isSel);
        el.setAttribute("aria-selected", isSel ? "true" : "false");
        if (isSel) el.scrollIntoView({ block: "nearest" });
      });
    }

    function renderSearchResults({ query, total, matches }) {
      const rawQuery = els.searchInput.value.trim();
      if (total === 0) {
        els.searchStatus.textContent = `Sin resultados para "${rawQuery}".`;
      } else if (total > matches.length) {
        els.searchStatus.textContent = `${total} resultados (mostrando los primeros ${matches.length})`;
      } else {
        els.searchStatus.textContent = `${total} ${total === 1 ? "resultado" : "resultados"}`;
      }

      PyBook.setSafeHtml(els.searchResults, matches.length
        ? html`${matches.map(({ id, title, snippet }) => html`
            <a class="search-result-item" role="option" aria-selected="false" href="#${id}">
              <div class="search-result-title">${highlightMatch(title, query)}</div>
              <div class="search-result-snippet">${highlightMatch(snippet, query)}</div>
            </a>
          `)}`
        : html`<div class="search-result-snippet">Sin resultados para "${rawQuery}".</div>`);
    }

    function cancelSearchQuery({ clearResults = true } = {}) {
      clearTimeout(debounceTimer);
      latestQuery++;
      searchWorker?.postMessage({ type: "cancel", id: latestQuery });
      activeResultIdx = -1;
      if (clearResults) els.searchResults.replaceChildren();
    }

    function scheduleSearch() {
      cancelSearchQuery();
      const query = els.searchInput.value.trim();
      els.searchStatus.textContent = query && !workerReady ? "Preparando búsqueda..." : "";
      if (!query) return;

      const id = latestQuery;
      debounceTimer = setTimeout(() => {
        ensureSearchWorker()?.postMessage({
          type: "query", id, query, url: assetUrl("data/search-index.json"),
        });
      }, 120);
    }

    function openSearchBar() {
      els.searchBar.classList.remove("hidden");
      els.searchToggle.setAttribute("aria-expanded", "true");
      els.searchInput.focus();
      if (els.searchInput.value.trim()) {
        scheduleSearch();
      } else if (!workerReady) {
        els.searchStatus.textContent = "Preparando búsqueda...";
        ensureSearchWorker()?.postMessage({ type: "load", url: assetUrl("data/search-index.json") });
      }
    }

    function closeSearchBar({ returnFocus = false } = {}) {
      els.searchBar.classList.add("hidden");
      els.searchToggle.setAttribute("aria-expanded", "false");
      cancelSearchQuery({ clearResults: false });
      els.searchStatus.textContent = "";
      if (returnFocus) {
        els.searchToggle.focus();
      } else if (document.activeElement === els.searchInput) {
        els.searchInput.blur();
      }
    }

    els.searchToggle.addEventListener("click", () => {
      if (els.searchBar.classList.contains("hidden")) {
        openSearchBar();
      } else {
        closeSearchBar({ returnFocus: true });
      }
    });

    els.searchInput.addEventListener("input", scheduleSearch);

    els.searchInput.addEventListener("keydown", (e) => {
      const items = els.searchResults.querySelectorAll(".search-result-item");
      if (e.key === "ArrowDown") {
        if (items.length) {
          e.preventDefault();
          setActiveResult(activeResultIdx + 1);
        }
      } else if (e.key === "ArrowUp") {
        if (items.length) {
          e.preventDefault();
          setActiveResult(activeResultIdx <= 0 ? items.length - 1 : activeResultIdx - 1);
        }
      } else if (e.key === "Enter") {
        if (items.length) {
          e.preventDefault();
          const chosen = activeResultIdx >= 0 ? items[activeResultIdx] : items[0];
          if (chosen) {
            chosen.click();
          }
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeSearchBar({ returnFocus: true });
      }
    });

    els.searchResults.addEventListener("click", (e) => {
      const item = e.target.closest(".search-result-item");
      if (!item) return;
      e.preventDefault();
      const targetHash = item.getAttribute("href");
      closeSearchBar({ returnFocus: false });
      if (targetHash) {
        window.location.hash = targetHash;
      }
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchBar();
        return;
      }

      if (e.key === "/" && !inInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        openSearchBar();
        return;
      }

      if (e.key === "Escape" && !els.searchBar.classList.contains("hidden")) {
        e.preventDefault();
        closeSearchBar({ returnFocus: true });
        return;
      }

      if (inInput) return;

      if (e.key === "ArrowLeft" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === ctx.currentChapterId);
        if (idx > 0) {
          window.location.hash = `#${chapters[idx - 1].id}`;
        }
      } else if (e.key === "ArrowRight" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === ctx.currentChapterId);
        if (idx >= 0 && idx < chapters.length - 1) {
          window.location.hash = `#${chapters[idx + 1].id}`;
        }
      }
    });
  }

  PyBook.search = {
    normalizeSearchText,
    findNormalizedRange,
    highlightMatch,
    initSearch
  };
})();
