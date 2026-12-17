(function () {
  "use strict";

  const namespace = "http://www.w3.org/1998/Math/MathML";
  const indexed = String.raw`(?:[A-Za-zα-ωΑ-Ω]_)\w+|[A-Za-zα-ωΑ-Ω]_\{[^{}\n]+\}|[A-NP-Zxyz]\d+|[A-Za-zα-ωΑ-Ω][₀-₉]+`;
  const variable = String.raw`(?:${indexed}|[A-Za-zα-ωΑ-Ω])(?:\*|\^[A-Za-z0-9]+)?`;
  const number = String.raw`\$?-?\d+(?:[.,]\d+)?`;
  const fractionPart = String.raw`(?:∂(?:${indexed}|[A-Za-z])|${indexed}|${number})`;
  const fraction = String.raw`${fractionPart}\s*/\s*${fractionPart}`;
  const simpleFraction = new RegExp(String.raw`^(${fractionPart})\s*/\s*(${fractionPart})$`, "u");
  const tuple = String.raw`\(\s*(?:${variable}|${number})(?:\s*,\s*(?:${variable}|${number}))+\s*\)`;
  const group = String.raw`\((?:[\d\s.,+−*/|^-]|${indexed})+\)`;
  const collection = String.raw`(?:\{\s*${number}(?:\s*,\s*${number})*\s*\}|\[\s*${number}(?:\s*,\s*${number})*\s*\])`;
  const atom = String.raw`(?:(?:${variable})?${tuple}|${number}(?:\s?${indexed}|(?=[a-z]\b)[a-z]|\s?${group})?|${indexed}(?:\s+${indexed})?|${variable}|${group}(?:\s*${indexed})?|\|(?:${indexed}|${number}|[A-Za-z])\||[A-Za-z]\(\s*(?:${indexed}|${number}|[A-Za-z])\s*\)|\bA\s*x\b|${collection})`;
  const operand = String.raw`(?:${atom})(?:\s*[+−*/·-]\s*(?:${atom}))*`;
  const aggregate = String.raw`(?:sum|∑)(?:_\{[^{}\n]+\}|_[A-Za-z0-9]+)?(?:\s+${indexed})+`;
  const relation = String.raw`(?:<=>|<=|>=|!=|→|->|≤|≥|≠|∈|∉|=|<|>|\b(?:not in|in)\b)`;
  const side = String.raw`(?:${aggregate}|${operand})`;
  const expression = new RegExp(
    String.raw`⟦([^⟧]+)⟧|\x60([^\x60\n]+)\x60|(?<![\p{L}\d_])(?:(?:scipy\.optimize(?:\.(?:linprog|milp))?|linprog|milp)\b()|(?:\b(?:min|max)\s+)?${side}(?:\s*${relation}\s*${side})+|${aggregate}|${tuple}|${indexed}|[A-Za-z]\*|[A-Za-z]\^\d+|(?:${number}\s*(?:kW|kg|h|TB)\s*(?:<=|>=|≤|≥|<|>)\s*${number}\s*(?:kW|kg|h|TB))|(?:<=|>=|!=|≤|≥|≠|=|<|>)\s*${number}|<=|>=|!=|≤|≥|≠|=|(?<=\s)[<>](?=\s)|->|→)(?![\p{L}\d_])`,
    "gu"
  );

  function element(tag, ...children) {
    const node = document.createElementNS(namespace, tag);
    node.append(...children);
    return node;
  }

  function line(source) {
    const row = element("mrow");
    source = source.replace(/[₀-₉]+/gu, (digits) => "_" + [...digits].map((digit) => "₀₁₂₃₄₅₆₇₈₉".indexOf(digit)).join(""));
    source = source.replace(/\bsum(?=_|\s)/g, "∑").replace(/\bnot in\b/g, "∉").replace(/\bin\b/g, "∈");
    const tokens = new RegExp(fraction + "|" + /\[\s*\[[^\]]+\](?:\s*,\s*\[[^\]]+\])*\s*\]|\[[\d, .;−-]+\]|[\p{L}∑]+(?:_(?:\{[^}]+\}|[A-Za-z0-9]+)|\d+)?(?:\^[A-Za-z0-9]+|\*(?![\p{L}\d(]))?|\d+(?:[.,]\d+)?|<=>|<=|>=|!=|<-|->|[^\s]/u.source, "gu");
    for (const [token] of source.matchAll(tokens)) {
      const divided = simpleFraction.exec(token);
      if (divided) {
        row.append(element("mfrac", line(divided[1]), line(divided[2])));
        continue;
      }
      if (token.startsWith("[") && token.endsWith("]")) {
        const rows = token.startsWith("[[") ? [...token.matchAll(/\[([^\[\]]+)\]/g)].map((match) => match[1]) : token.slice(1, -1).split(";");
        row.append(element("mrow", element("mo", "["), element("mtable", ...rows.map((cells) =>
          element("mtr", ...cells.split(",").map((cell) => element("mtd", line(cell)))
        ))), element("mo", "]")));
        continue;
      }
      const identifier = /^([\p{L}∑]+)(?:_(\{[^}]+\}|[A-Za-z0-9]+)|(\d+))?(?:\^([A-Za-z0-9]+)|(\*))?$/u.exec(token);
      if (identifier) {
        const [, base, namedSub, digits, power, star] = identifier;
        const sup = power || star;
        const sub = namedSub || digits;
        let part = element(base === "∑" ? "mo" : "mi", base);
        if (sub) part = sup
          ? element(base === "∑" ? "munderover" : "msubsup", part, line(sub.replace(/^\{|\}$/g, "")), line(sup))
          : element("msub", part, line(sub.replace(/^\{|\}$/g, "")));
        if (sup && !sub) part = element("msup", part, element(star ? "mo" : "mi", sup));
        row.append(part);
      } else {
        const symbols = { "<=": "≤", ">=": "≥", "<=>": "⇔", "!=": "≠", "->": "→", "<-": "←", "-": "−", "*": "·" };
        row.append(element(/^\d/.test(token) ? "mn" : "mo", symbols[token] || token));
      }
    }
    return row;
  }

  function typeset(source, block = false) {
    const lines = source.trim().split(/\n|\s+\|\s+(?=[EX]\d)/u);
    const value = lines.length === 1 ? line(lines[0]) :
      element("mtable", ...lines.map((text) => {
        const alignment = /<=>|<=|>=|!=|≤|≥|≠|=/.exec(text);
        const equal = alignment?.index ?? -1;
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
        if (parent?.closest("math, textarea, script, style, svg, select, [data-opt-python]")) continue;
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
          if (match[2] || match[3] !== undefined) {
            const snippet = document.createElement("code");
            snippet.textContent = match[2] || match[0];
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
