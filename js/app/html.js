(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function fallbackEscapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeEscape(val) {
    if (typeof PyBook.escapeHtml === "function") {
      return PyBook.escapeHtml(val);
    }
    return fallbackEscapeHtml(val);
  }

  class RawHtml {
    constructor(value) {
      this.value = value == null ? "" : String(value);
    }
    toString() {
      return this.value;
    }
  }

  function raw(value) {
    if (value instanceof RawHtml) return value;
    return new RawHtml(value);
  }

  function formatPart(part) {
    if (part == null || part === false) return "";
    if (part instanceof RawHtml) return part.value;
    if (Array.isArray(part)) {
      return part.map(formatPart).join("");
    }
    return safeEscape(String(part));
  }

  function html(strings, ...values) {
    let out = "";
    for (let i = 0; i < strings.length; i++) {
      out += strings[i];
      if (i < values.length) {
        out += formatPart(values[i]);
      }
    }
    return new RawHtml(out);
  }

  function setSafeHtml(el, content) {
    if (!el) return;
    if (content instanceof RawHtml) {
      el.innerHTML = content.value;
    } else {
      el.textContent = content == null ? "" : String(content);
    }
  }

  // El resaltador se carga antes y devuelve fragmentos de su propia plantilla.
  const highlighterHtml = PyBook.html;
  for (const helper of ["python", "codeMessage", "exerciseText"]) {
    if (typeof highlighterHtml?.[helper] === "function") {
      html[helper] = (value) => raw(highlighterHtml[helper](value));
    }
  }

  PyBook.raw = raw;
  PyBook.html = html;
  PyBook.RawHtml = RawHtml;
  PyBook.setSafeHtml = setSafeHtml;
  if (typeof PyBook.escapeHtml !== "function") {
    PyBook.escapeHtml = fallbackEscapeHtml;
  }
})();
