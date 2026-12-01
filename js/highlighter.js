(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const PYTHON_TOKEN_RE =
    /(#[^\n]*)|((?:[fFrRbB]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(and|as|assert|break|case|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|match|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b|\b(print|input|int|float|str|bool|len|type|range|round|abs|sum|min|max|list|dict|set|tuple|enumerate|zip|sorted|open)\b|\b(\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|(==|!=|<=|>=|\/\/|\*\*|\+=|-=|\*=|\/=|[+\-*/%=<>])/g;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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

  function setupHighlightedEditor(textarea) {
    const wrap = document.createElement("div");
    wrap.className = "code-editor-wrap";

    const pre = document.createElement("pre");
    pre.className = "code-highlight";
    pre.setAttribute("aria-hidden", "true");

    const codeEl = document.createElement("code");
    pre.appendChild(codeEl);

    const helpId = `editor-help-${Math.random().toString(36).slice(2, 8)}`;
    const helpEl = document.createElement("div");
    helpEl.id = helpId;
    helpEl.className = "sr-only";
    helpEl.textContent = "Pulsa Escape y luego Tab para salir del editor, o Control más M para activar o desactivar la indentación con Tab.";

    textarea.parentNode.insertBefore(wrap, textarea);
    wrap.appendChild(pre);
    wrap.appendChild(textarea);
    wrap.appendChild(helpEl);

    const prevDesc = textarea.getAttribute("aria-describedby");
    textarea.setAttribute("aria-describedby", prevDesc ? `${prevDesc} ${helpId}` : helpId);

    const syncScroll = () => {
      pre.scrollTop = textarea.scrollTop;
      pre.scrollLeft = textarea.scrollLeft;
    };

    const sync = () => {
      codeEl.innerHTML = highlightPython(textarea.value);
      autoResizeTextarea(textarea);
      syncScroll();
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
      if (e.key === "Tab") {
        if (!tabCaptures || escapePressed) {
          escapePressed = false;
          return;
        }
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value =
          textarea.value.substring(0, start) +
          "    " +
          textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 4;
        sync();
      } else {
        escapePressed = false;
      }
    });

    sync();
    return { sync };
  }

  PyBook.escapeHtml = escapeHtml;
  PyBook.highlightPython = highlightPython;
  PyBook.autoResizeTextarea = autoResizeTextarea;
  PyBook.setupHighlightedEditor = setupHighlightedEditor;
})();
