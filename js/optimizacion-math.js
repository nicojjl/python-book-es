(function () {
  "use strict";

  const namespace = "http://www.w3.org/1998/Math/MathML";
  const variable = String.raw`(?:[xyzabcEIZ]\d+|[A-Za-zα-ωΑ-Ω]_(?:[A-Za-z0-9]+|\{[^}]+\})|[xyzZ])`;
  const term = String.raw`(?:-?\d+(?:[.,]\d+)?\s*)?(?:${variable})|-?\d+(?:[.,]\d+)?`;
  const sum = String.raw`(?:${term})(?:\s*[+−-]\s*(?:${term}))*`;
  const expression = new RegExp(
    String.raw`⟦([^⟧]+)⟧|\x60([^\x60\n]+)\x60|(?<![\p{L}\d])(?:(?:${sum})(?:\s*(?:<=|>=|≤|≥|=|<|>)\s*(?:${sum}))+|${variable.replace("|[xyzZ]", "")})(?![\p{L}\d])`,
    "gu"
  );

  function element(tag, ...children) {
    const node = document.createElementNS(namespace, tag);
    node.append(...children);
    return node;
  }

  function line(source) {
    const row = element("mrow");
    source = source.replace(/\bsum(?=_)/g, "∑").replace(/\bnot in\b/g, "∉").replace(/\bin\b/g, "∈");
    const tokens = /\[\s*\[[^\]]+\](?:\s*,\s*\[[^\]]+\])*\s*\]|\[[\d, .;−-]+\]|[\p{L}∑]+(?:_(?:\{[^}]+\}|[A-Za-z0-9]+)|\d+)?(?:\^[A-Za-z0-9]+)?|\d+(?:[.,]\d+)?|<=>|<=|>=|<-|->|[^\s]/gu;
    for (const [token] of source.matchAll(tokens)) {
      if (token.startsWith("[") && token.endsWith("]")) {
        const rows = token.startsWith("[[") ? [...token.matchAll(/\[([^\[\]]+)\]/g)].map((match) => match[1]) : token.slice(1, -1).split(";");
        row.append(element("mrow", element("mo", "["), element("mtable", ...rows.map((cells) =>
          element("mtr", ...cells.split(",").map((cell) => element("mtd", line(cell)))
        ))), element("mo", "]")));
        continue;
      }
      const identifier = /^([\p{L}∑]+)(?:_(\{[^}]+\}|[A-Za-z0-9]+)|(\d+))?(?:\^([A-Za-z0-9]+))?$/u.exec(token);
      if (identifier) {
        const [, base, namedSub, digits, sup] = identifier;
        const sub = namedSub || digits;
        let part = element(base === "∑" ? "mo" : "mi", base);
        if (sub) part = sup
          ? element(base === "∑" ? "munderover" : "msubsup", part, line(sub.replace(/^\{|\}$/g, "")), line(sup))
          : element("msub", part, line(sub.replace(/^\{|\}$/g, "")));
        if (sup && !sub) part = element("msup", part, element("mi", sup));
        row.append(part);
      } else {
        const symbols = { "<=": "≤", ">=": "≥", "<=>": "⇔", "->": "→", "<-": "←", "-": "−", "*": "·" };
        row.append(element(/^\d/.test(token) ? "mn" : "mo", symbols[token] || token));
      }
    }
    return row;
  }

  function typeset(source, block = false) {
    const lines = source.trim().split(/\n|\s+\|\s+(?=[EX]\d)/u);
    const value = lines.length === 1 ? line(lines[0]) :
      element("mtable", ...lines.map((text) => {
        const equal = text.indexOf("=");
        const cells = equal < 0 ? [text] : [text.slice(0, equal), text.slice(equal)];
        return element("mtr", ...cells.map((cell, index) => {
          const node = element("mtd", line(cell));
          node.setAttribute("columnalign", index === 0 && cells.length > 1 ? "right" : "left");
          return node;
        }));
      }));
    const math = element("math", value);
    if (block) math.setAttribute("display", "block");
    return math;
  }

  let observer;
  function mount(article) {
    observer?.disconnect();

    function update() {
      if (document.body.dataset.course !== "optimizacion") {
        observer.disconnect();
        return;
      }
      for (const node of article.querySelectorAll("[data-opt-math]")) {
        const source = node.textContent;
        if (node.querySelector("math")) continue;
        if (/^(?:for |def |import |from |assert )/m.test(source.trim())) {
          const code = document.createElement("code");
          const pre = document.createElement("pre");
          code.textContent = source;
          pre.append(code);
          node.replaceChildren(pre);
          node.removeAttribute("data-opt-math");
        } else {
          node.replaceChildren(typeset(source, node.dataset.optMath === "block"));
        }
      }
      const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
      const candidates = [];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent?.closest("math, textarea, script, style, svg, select")) continue;
        if (parent?.closest("pre") && !parent.closest(".opt-stepper")) continue;
        candidates.push(node);
      }
      for (const node of candidates) {
        const content = node.data;
        const matches = [...content.matchAll(expression)];
        if (!matches.length) continue;
        const code = node.parentElement.closest("code");
        if (code && (/\b(?:for|print|return|all|range|import|def)\b/.test(content) || matches[0][0] !== content.trim())) continue;
        const fragment = document.createDocumentFragment();
        let cursor = 0;
        for (const match of matches) {
          fragment.append(content.slice(cursor, match.index));
          if (match[2]) {
            const snippet = document.createElement("code");
            snippet.textContent = match[2];
            fragment.append(snippet);
          } else {
            fragment.append(typeset(match[1] || match[0]));
          }
          cursor = match.index + match[0].length;
        }
        fragment.append(content.slice(cursor));
        if (code) code.classList.add("opt-math-code");
        node.replaceWith(fragment);
      }
      observer.takeRecords();
    }

    observer = new MutationObserver(update);
    observer.observe(article, { childList: true, characterData: true, subtree: true });
    update();
  }

  window.PyBook.optMath = { mount };
})();
