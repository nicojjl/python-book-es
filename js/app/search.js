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

    let searchIndex = null;
    let searchIndexPromise = null;
    let debounceTimer = null;
    let activeResultIdx = -1;

    function ensureSearchIndex() {
      if (searchIndex) return Promise.resolve(searchIndex);
      if (searchIndexPromise) return searchIndexPromise;
      const hash = manifest?.assetHashes?.["data/search-index.json"];
      const url = hash ? `data/search-index.json?v=${encodeURIComponent(hash)}` : "data/search-index.json";
      searchIndexPromise = fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((items) => {
          searchIndex = (Array.isArray(items) ? items : []).map((item) => ({
            ...item,
            normTitle: normalizeSearchText(item.title),
            normText: normalizeSearchText(item.text)
          }));
          return searchIndex;
        })
        .catch((err) => {
          searchIndexPromise = null;
          throw err;
        });
      return searchIndexPromise;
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

    function runSearchQuery() {
      const rawQuery = els.searchInput.value.trim();
      const q = normalizeSearchText(rawQuery);
      activeResultIdx = -1;

      if (!q) {
        if (els.searchStatus) els.searchStatus.textContent = "";
        els.searchResults.textContent = "";
        return;
      }

      if (!searchIndex) {
        if (els.searchStatus) els.searchStatus.textContent = "Preparando búsqueda...";
        els.searchResults.textContent = "";
        ensureSearchIndex()
          .then(() => runSearchQuery())
          .catch(() => {
            if (els.searchStatus) {
              els.searchStatus.textContent = "No se pudo cargar el índice de búsqueda.";
            }
          });
        return;
      }

      const titleMatches = [];
      const bodyMatches = [];

      for (const item of searchIndex) {
        const titleHit = item.normTitle.includes(q);
        const bodyRange = findNormalizedRange(item.text, q);
        if (!titleHit && !bodyRange) continue;

        let snippet = "";
        if (bodyRange) {
          const start = Math.max(0, bodyRange.start - 45);
          const end = Math.min(item.text.length, bodyRange.end + 85);
          snippet =
            (start > 0 ? "..." : "") +
            item.text.slice(start, end) +
            (end < item.text.length ? "..." : "");
        } else {
          snippet = item.text.slice(0, 115) + (item.text.length > 115 ? "..." : "");
        }

        const entry = { item, snippet };
        if (titleHit) titleMatches.push(entry);
        else bodyMatches.push(entry);
      }

      const matches = [...titleMatches, ...bodyMatches].slice(0, 20);
      const totalFound = titleMatches.length + bodyMatches.length;

      if (els.searchStatus) {
        if (totalFound === 0) {
          els.searchStatus.textContent = `Sin resultados para "${rawQuery}".`;
        } else if (totalFound > matches.length) {
          els.searchStatus.textContent = `${totalFound} resultados (mostrando los primeros ${matches.length})`;
        } else {
          els.searchStatus.textContent = `${totalFound} ${totalFound === 1 ? "resultado" : "resultados"}`;
        }
      }

      PyBook.setSafeHtml(
        els.searchResults,
        matches.length
          ? html`${matches.map(
              ({ item, snippet }) => html`
                <a class="search-result-item" role="option" aria-selected="false" href="#${item.id}">
                  <div class="search-result-title">${highlightMatch(item.title, q)}</div>
                  <div class="search-result-snippet">${highlightMatch(snippet, q)}</div>
                </a>
              `
            )}`
          : html`<div class="search-result-snippet">Sin resultados para "${rawQuery}".</div>`
      );
    }

    function openSearchBar() {
      els.searchBar.classList.remove("hidden");
      els.searchToggle.setAttribute("aria-expanded", "true");
      els.searchInput.focus();
      if (!searchIndex) {
        ensureSearchIndex().catch(() => {});
      }
      if (els.searchInput.value.trim()) {
        runSearchQuery();
      }
    }

    function closeSearchBar({ returnFocus = false } = {}) {
      if (els.searchBar.classList.contains("hidden")) return;
      els.searchBar.classList.add("hidden");
      els.searchToggle.setAttribute("aria-expanded", "false");
      els.searchResults.textContent = "";
      if (els.searchStatus) els.searchStatus.textContent = "";
      activeResultIdx = -1;
      if (returnFocus) {
        els.searchToggle.focus();
      }
    }

    els.searchToggle.addEventListener("click", () => {
      if (els.searchBar.classList.contains("hidden")) {
        openSearchBar();
      } else {
        closeSearchBar({ returnFocus: true });
      }
    });

    els.searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(runSearchQuery, 90);
    });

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
