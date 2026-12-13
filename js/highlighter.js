(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const PYTHON_TOKEN_RE =
    /(#[^\n]*)|((?:[fFrRbB]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(and|as|assert|break|case|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|match|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b|\b(print|input|int|float|str|bool|len|type|range|round|abs|sum|min|max|list|dict|set|tuple|enumerate|zip|sorted|open)\b|\b(\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|(==|!=|<=|>=|\/\/|\*\*|\+=|-=|\*=|\/=|[+\-*/%=<>])/g;

  const AUTO_PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  const CLOSERS = new Set([")", "]", "}", '"', "'"]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const htmlFragments = new WeakMap();

  function fragment(markup) {
    const value = Object.freeze({ toString: () => markup });
    htmlFragments.set(value, markup);
    return value;
  }

  function renderHtmlValue(value) {
    if (Array.isArray(value)) return value.map(renderHtmlValue).join("");
    return htmlFragments.get(value) ?? escapeHtml(value ?? "");
  }

  function html(strings, ...values) {
    return fragment(strings.reduce((markup, part, i) =>
      markup + (i > 0 ? renderHtmlValue(values[i - 1]) : "") + part, ""));
  }

  // El formato del ejercicio solo admite etiquetas tipográficas completas sin atributos.
  html.exerciseText = (value) => fragment(escapeHtml(value ?? "")
    .replace(/&lt;(\/?(?:code|em|strong|br))\s*\/?&gt;/gi, "<$1>")
    .replace(/&amp;((?:lt|gt|amp|quot|nbsp|apos|#\d+|#x[\da-f]+);)/gi, "&$1"));

  html.codeMessage = (value) => html`${String(value ?? "").split(/`([^`]+)`/g)
    .map((part, i) => i % 2 ? html`<code>${part}</code>` : part)}`;

  html.python = (code) => fragment(highlightPython(code));

  function highlightPython(code) {
    const src = String(code || "");
    PYTHON_TOKEN_RE.lastIndex = 0;
    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = PYTHON_TOKEN_RE.exec(src)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(src.slice(lastIndex, match.index));
      }

      let cls = "";
      if (match[1] !== undefined) cls = "tok-comment";
      else if (match[2] !== undefined) cls = "tok-string";
      else if (match[3] !== undefined) cls = "tok-keyword";
      else if (match[4] !== undefined) cls = "tok-builtin";
      else if (match[5] !== undefined) cls = "tok-number";
      else if (match[6] !== undefined) cls = "tok-func";
      else if (match[7] !== undefined) cls = "tok-op";

      out += `<span class="${cls}">${escapeHtml(match[0])}</span>`;
      lastIndex = PYTHON_TOKEN_RE.lastIndex;
    }

    if (lastIndex < src.length) {
      out += escapeHtml(src.slice(lastIndex));
    }
    if (src.endsWith("\n")) {
      out += "\n";
    }
    return out;
  }

  function autoResizeTextarea(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = `${Math.max(textarea.scrollHeight, 72)}px`;
  }

  function renderGutterNumbers(gutterEl, code) {
    const count = Math.max(1, String(code || "").split("\n").length);
    let out = "";
    for (let i = 1; i <= count; i++) {
      out += i + (i < count ? "\n" : "");
    }
    gutterEl.textContent = out;
  }

  function setupHighlightedEditor(textarea) {
    const wrap = document.createElement("div");
    wrap.className = "code-editor-wrap has-gutter";

    const gutter = document.createElement("pre");
    gutter.className = "code-gutter";
    gutter.setAttribute("aria-hidden", "true");

    const stage = document.createElement("div");
    stage.className = "code-editor-stage";

    const pre = document.createElement("pre");
    pre.className = "code-highlight";
    pre.setAttribute("aria-hidden", "true");

    const codeEl = document.createElement("code");
    pre.appendChild(codeEl);

    const helpId = `editor-help-${Math.random().toString(36).slice(2, 8)}`;
    const helpEl = document.createElement("div");
    helpEl.id = helpId;
    helpEl.className = "sr-only";
    helpEl.textContent =
      "Pulsa Escape y luego Tab para salir del editor, Control más M para activar o desactivar la indentación con Tab, Control más barra para comentar líneas, o Control más Enter para ejecutar.";

    textarea.parentNode.insertBefore(wrap, textarea);
    stage.appendChild(pre);
    stage.appendChild(textarea);
    wrap.appendChild(gutter);
    wrap.appendChild(stage);
    wrap.appendChild(helpEl);

    const prevDesc = textarea.getAttribute("aria-describedby");
    textarea.setAttribute("aria-describedby", prevDesc ? `${prevDesc} ${helpId}` : helpId);

        textarea.setAttribute("autocapitalize", "off");
    textarea.setAttribute("autocorrect", "off");
    textarea.setAttribute("autocomplete", "off");
    textarea.setAttribute("spellcheck", "false");
    const symBar = document.createElement("div");
    symBar.className = "code-symbol-bar";
    symBar.setAttribute("role", "toolbar");
    symBar.setAttribute("aria-label", "Símbolos rápidos de Python");
    [":", "(", ")", "[", "]", "{", "}", "\"", "\x27", "_", "#"].forEach((sym) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "code-symbol-btn";
      b.textContent = sym;
      b.setAttribute("aria-label", "Insertar " + sym);
      b.addEventListener("mousedown", (ev) => ev.preventDefault());
      b.addEventListener("click", () => {
        const val = textarea.value;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.focus();
        textarea.value = val.slice(0, start) + sym + val.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + sym.length;
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
      });
      symBar.appendChild(b);
    });
    wrap.appendChild(symBar);
    const syncScroll = () => {
      pre.scrollTop = textarea.scrollTop;
      pre.scrollLeft = textarea.scrollLeft;
      gutter.scrollTop = textarea.scrollTop;
    };

    const sync = () => {
      codeEl.innerHTML = html.python(textarea.value);
      renderGutterNumbers(gutter, textarea.value);
      autoResizeTextarea(textarea);
      syncScroll();
    };

    const setValAndCursor = (val, selStart, selEnd) => {
      textarea.value = val;
      textarea.selectionStart = selStart;
      textarea.selectionEnd = selEnd !== undefined ? selEnd : selStart;
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
    };

    textarea.addEventListener("input", sync);
    textarea.addEventListener("scroll", syncScroll);
    let tabCaptures = true;
    let escapePressed = false;
    textarea.addEventListener("blur", () => {
      escapePressed = false;
    });

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        escapePressed = true;
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "m") {
        e.preventDefault();
        tabCaptures = !tabCaptures;
        escapePressed = false;
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        const pg = textarea.closest(".code-playground");
        const runBtn = pg && pg.querySelector(".run-btn");
        if (runBtn && !runBtn.disabled) {
          e.preventDefault();
          runBtn.click();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "/") {
        e.preventDefault();
        const val = textarea.value;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const lineStart = val.lastIndexOf("\n", start - 1) + 1;
        const lineEndIdx = val.indexOf("\n", end);
        const lineEnd = lineEndIdx === -1 ? val.length : lineEndIdx;
        const block = val.slice(lineStart, lineEnd);
        const lines = block.split("\n");
        const allCommented = lines.every((l) => !l.trim() || /^\s*#/.test(l));
        const toggled = lines
          .map((l) => {
            if (!l.trim()) return l;
            return allCommented ? l.replace(/^(\s*)#\s?/, "$1") : l.replace(/^(\s*)/, "$1# ");
          })
          .join("\n");
        setValAndCursor(val.slice(0, lineStart) + toggled + val.slice(lineEnd), lineStart, lineStart + toggled.length);
        return;
      }
      if (e.key === "Tab") {
        if (!tabCaptures || escapePressed) {
          escapePressed = false;
          return;
        }
        e.preventDefault();
        const val = textarea.value;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const hasSelection = start !== end && val.slice(start, end).includes("\n");
        if (e.shiftKey || hasSelection) {
          const lineStart = val.lastIndexOf("\n", start - 1) + 1;
          const lineEndIdx = val.indexOf("\n", end);
          const lineEnd = lineEndIdx === -1 ? val.length : lineEndIdx;
          const lines = val.slice(lineStart, lineEnd).split("\n");
          let deltaStart = 0;
          const nextLines = lines.map((l, idx) => {
            if (e.shiftKey) {
              const m = l.match(/^ {1,4}/);
              const rm = m ? m[0].length : 0;
              if (idx === 0) deltaStart = -rm;
              return l.slice(rm);
            }
            if (idx === 0) deltaStart = 4;
            return "    " + l;
          });
          const joined = nextLines.join("\n");
          const newStart = Math.max(lineStart, start + deltaStart);
          const newEnd = lineStart + joined.length;
          setValAndCursor(val.slice(0, lineStart) + joined + val.slice(lineEnd), newStart, hasSelection ? newEnd : newStart);
        } else {
          setValAndCursor(val.slice(0, start) + "    " + val.slice(end), start + 4);
        }
        return;
      }
      escapePressed = false;

      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        const val = textarea.value;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const lineStart = val.lastIndexOf("\n", start - 1) + 1;
        const beforeCursor = val.slice(lineStart, start);
        const indentMatch = beforeCursor.match(/^(\s*)/);
        let indent = indentMatch ? indentMatch[1] : "";
        const codeOnly = beforeCursor.replace(/#.*$/, "").trimEnd();
        if (codeOnly.endsWith(":")) {
          indent += "    ";
        }
        const insertion = "\n" + indent;
        setValAndCursor(val.slice(0, start) + insertion + val.slice(end), start + insertion.length);
        return;
      }

      if (e.key === "Backspace" && textarea.selectionStart === textarea.selectionEnd) {
        const val = textarea.value;
        const pos = textarea.selectionStart;
        if (pos > 0 && AUTO_PAIRS[val[pos - 1]] && val[pos] === AUTO_PAIRS[val[pos - 1]]) {
          e.preventDefault();
          setValAndCursor(val.slice(0, pos - 1) + val.slice(pos + 1), pos - 1);
          return;
        }
        const lineStart = val.lastIndexOf("\n", pos - 1) + 1;
        const before = val.slice(lineStart, pos);
        if (before.length >= 2 && /^ +$/.test(before)) {
          e.preventDefault();
          const rm = before.length % 4 === 0 ? 4 : before.length % 4;
          setValAndCursor(val.slice(0, pos - rm) + val.slice(pos), pos - rm);
          return;
        }
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && (AUTO_PAIRS[e.key] || CLOSERS.has(e.key))) {
        const val = textarea.value;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        if (start === end && CLOSERS.has(e.key) && val[start] === e.key) {
          e.preventDefault();
          textarea.selectionStart = textarea.selectionEnd = start + 1;
          return;
        }
        if (AUTO_PAIRS[e.key]) {
          const nextChar = val[end] || "";
          const isQuote = e.key === '"' || e.key === "'";
          const prevChar = start > 0 ? val[start - 1] : "";
          if (start !== end) {
            e.preventDefault();
            const sel = val.slice(start, end);
            setValAndCursor(val.slice(0, start) + e.key + sel + AUTO_PAIRS[e.key] + val.slice(end), start + 1, end + 1);
            return;
          }
          if ((!isQuote || !/[A-Za-z0-9_"'\\]/.test(prevChar)) && (!nextChar || /[\s)\]}:,]/.test(nextChar))) {
            e.preventDefault();
            setValAndCursor(val.slice(0, start) + e.key + AUTO_PAIRS[e.key] + val.slice(end), start + 1);
            return;
          }
        }
      }
    });

    sync();
    return { sync };
  }

  PyBook.escapeHtml = escapeHtml;
  if (typeof PyBook.html === "function" && typeof PyBook.raw === "function") {
    for (const h of ["python", "codeMessage", "exerciseText"]) {
      PyBook.html[h] = (value) => PyBook.raw(html[h](value));
    }
  } else {
    PyBook.html = html;
  }
  PyBook.highlightPython = highlightPython;
  PyBook.autoResizeTextarea = autoResizeTextarea;
  PyBook.setupHighlightedEditor = setupHighlightedEditor;
})();
