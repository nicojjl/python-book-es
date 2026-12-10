import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { parse } from "acorn";

const root = fileURLToPath(new URL("../", import.meta.url));

function* scripts(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const file = dir + "/" + entry.name;
    if (entry.isDirectory()) yield* scripts(file);
    else if (/\.[cm]?js$/.test(entry.name)) yield file;
  }
}

function propertyName(node) {
  return node?.type === "MemberExpression" ? (node.computed ? node.property.value : node.property.name) : undefined;
}

export function safelyRendered(node) {
  if (!node) return false;
  if (node.type === "Literal") return typeof node.value === "string";
  if (node.type === "TemplateLiteral") return node.expressions.every((expression) =>
    expression.type === "CallExpression" && expression.callee.name === "escapeHtml");
  if (node.type === "TaggedTemplateExpression") return node.tag.name === "html";
  if (node.type === "CallExpression") return node.callee.object?.name === "html" && propertyName(node.callee) === "python";
  if (node.type === "ConditionalExpression") return safelyRendered(node.consequent) && safelyRendered(node.alternate);
  return false;
}

export function* scanSinks(file, raw) {
  const source = raw.replace(/\r\n?/g, "\n");
  const program = parse(source, { ecmaVersion: "latest", sourceType: "module", locations: true });
  function* scan(node, scope) {
    if (!node?.type) return;
    if (/Function/.test(node.type)) scope = node;
    const assignment = node.type === "AssignmentExpression" && propertyName(node.left) === "innerHTML";
    const insertion = node.type === "CallExpression" && propertyName(node.callee) === "insertAdjacentHTML";
    if (assignment || insertion) {
      const target = assignment ? node.left : node.callee;
      const value = assignment ? node.right : node.arguments[1];
      const key = createHash("sha256").update(file + "\0")
        .update(source.slice(node.start, node.end) + "\0")
        .update(source.slice(scope.start, scope.end)).digest("hex").slice(0, 20);
      yield {
        file, line: node.loc.start.line, target: source.slice(target.start, target.end),
        rhs: value ? source.slice(value.start, value.end) : "",
        key, safe: (!assignment || node.operator === "=") && safelyRendered(value),
      };
    }

    for (const value of Object.values(node)) {
      if (Array.isArray(value)) {
        for (const child of value) yield* scan(child, scope);
      } else yield* scan(value, scope);
    }
  }
  yield* scan(program, program);
}

export function inventory() {
  return ["app.js", ...scripts("js")].sort().flatMap((file) =>
    [...scanSinks(file, fs.readFileSync(path.join(root, file), "utf8"))]);
}

function run() {
  const docs = fs.readFileSync(path.join(root, "docs/AUDITORIA_HTML.md"), "utf8");
  const reviewed = new Set([...docs.matchAll(/^\| .* \| A \| .*<!-- revisión:([\da-f]{20}) -->/gm)].map((item) => item[1]));
  const sinks = inventory();
  const failures = sinks.filter(({ safe, key }) => !safe && !reviewed.has(key));
  assert.deepEqual(failures.map(({ file, line, target }) => `${file}:${line} ${target}`), [],
    "Escritura HTML sin escape ni revisión de contenido propio. Usa html o textContent.");
  const active = new Set(sinks.filter((sink) => !sink.safe).map((sink) => sink.key));
  assert.deepEqual([...reviewed].filter((key) => !active.has(key)), [], "Sobran revisiones HTML en el inventario");

  for (const source of [
    'el.innerHTML = `<p>${query}</p>`;',
    'el["innerHTML"] = fragmento;',
    'el.insertAdjacentHTML("beforeend", `<p>${dato}</p>`);',
    'el.innerHTML += "<p>anexo</p>";',
  ]) assert.equal([...scanSinks("fixture.js", source)][0]?.safe, false, source);
  for (const source of [
    'el.innerHTML = html`<p>${query}</p>`;',
    'el.innerHTML = `<p>${escapeHtml(query)}</p>`;',
    'el.insertAdjacentHTML("beforeend", "<p>fijo</p>");',
    'el.innerHTML = html.python(code);',
  ]) assert.equal([...scanSinks("fixture.js", source)][0]?.safe, true, source);

  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "js/highlighter.js"), "utf8"), sandbox);
  const { html } = sandbox.window.PyBook;
  const sample = '<img onerror>';
  assert.equal(String(html`<mark>${sample}</mark>`), "<mark>&lt;img onerror&gt;</mark>");
  assert.equal(String(html`<div>${[html`<em>${sample}</em>`, sample]}</div>`),
    "<div><em>&lt;img onerror&gt;</em>&lt;img onerror&gt;</div>");
  assert.equal(String(html.exerciseText(`<code>&lt;</code>${sample}`)),
    "<code>&lt;</code>&lt;img onerror&gt;");

  console.log(`✅ test:html-sinks OK (${sinks.length} escrituras HTML, ${reviewed.size} de código propio revisadas).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
