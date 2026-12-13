#!/usr/bin/env node
/**
 * Pruebas unitarias de saneamiento XSS (T5):
 *  - PyBook.html / PyBook.setSafeHtml / PyBook.search.highlightMatch
 *  - Importación de respaldo JSON con payload <img src=x onerror=alert(1)>
 *  - Nombres de archivo y contenido en el VFS de Pyodide con payload XSS
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAYLOAD = '<img src=x onerror=alert(1)>';

console.log("=== TESTS DE SANEAMIENTO XSS E INVENTARIO innerHTML (T5) ===");

function makeMockElement(tagName = "div") {
  return {
    tagName: tagName.toUpperCase(),
    className: "",
    id: "",
    dataset: {},
    attributes: {},
    style: {},
    isConnected: true,
    _innerHTML: "",
    _textContent: "",
    children: [],
    classList: {
      _set: new Set(),
      add(...c) { c.forEach((x) => this._set.add(x)); },
      remove(...c) { c.forEach((x) => this._set.delete(x)); },
      toggle(c, f) { if (f === undefined) f = !this._set.has(c); if (f) this._set.add(c); else this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    appendChild(ch) { this.children.push(ch); return ch; },
    insertBefore(ch) { this.children.push(ch); return ch; },
    get innerHTML() { return this._innerHTML; },
    set innerHTML(v) { this._innerHTML = String(v); },
    get textContent() { return this._textContent; },
    set textContent(v) { this._textContent = String(v); }
  };
}

function makeSandbox() {
  const localMap = new Map();
  const sb = {
    console,
    setTimeout,
    clearTimeout,
    URL,
    Blob,
    navigator: {},
    location: { hash: "", pathname: "/" },
    localStorage: {
      getItem: (k) => (localMap.has(k) ? localMap.get(k) : null),
      setItem: (k, v) => localMap.set(k, String(v)),
      removeItem: (k) => localMap.delete(k)
    },
    document: {
      createElement: (t) => makeMockElement(t),
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {},
      body: makeMockElement("body"),
      documentElement: makeMockElement("html")
    },
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
    CustomEvent: function CustomEvent(name, opts) { this.type = name; this.detail = opts?.detail; }
  };
  sb.window = sb;
  return sb;
}

// 1. PyBook.html y PyBook.search.highlightMatch
{
  const sb = makeSandbox();
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/app/html.js"), "utf8"), sb);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/app/search.js"), "utf8"), sb);

  const safeFrag = sb.PyBook.html`<div class="q">${PAYLOAD}</div>`;
  assert.ok(!safeFrag.toString().includes("<img"), "PyBook.html debe escapar etiquetas <img");
  assert.ok(safeFrag.toString().includes("&lt;img src=x onerror=alert(1)&gt;"));

  const hl = sb.PyBook.search.highlightMatch(`Resultado: ${PAYLOAD}`, "onerror");
  const hlStr = hl.toString();
  assert.ok(!hlStr.includes("<img"), "highlightMatch debe escapar antes de envolver en <mark>");
  assert.ok(hlStr.includes("<mark>onerror</mark>"), "highlightMatch debe conservar el <mark> seguro");
  console.log("  ✅ PyBook.html y highlightMatch neutralizan <img src=x onerror=alert(1)>");
}

// 2. Importación de respaldo JSON con payload XSS en claves y títulos
{
  const sb = makeSandbox();
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/storage.js"), "utf8"), sb);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/eval.js"), "utf8"), sb);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/backup.js"), "utf8"), sb);

  const adapter = sb.PyBook.backup.createEvalStorageAdapter(sb.PyBook.storage);
  const maliciousSnapshot = JSON.stringify({
    schema: "pybook_progress_export_v1",
    version: 1,
    completed: [PAYLOAD],
    solved: [PAYLOAD],
    hints: { [PAYLOAD]: 1 },
    leitner: {
      version: 1,
      boxes: {
        [PAYLOAD]: { box: 1, hits: 0, misses: 1, lastReviewed: Date.now() }
      }
    }
  });
  const imported = sb.PyBookEval.importProgressSnapshot(maliciousSnapshot, adapter);
  assert.ok(imported.ok, "importProgressSnapshot debe procesar el JSON válido sin ejecutar scripts");
  const backupSrc = fs.readFileSync(path.join(ROOT, "js/backup.js"), "utf8");
  assert.match(backupSrc, /PyBook\.setSafeHtml\(modal,\s*PyBook\.html\x60/, "backup.js debe usar PyBook.setSafeHtml + PyBook.html en el modal Leitner");
  assert.match(backupSrc, /data-leitner-ok="\$\{id\}"/, "backup.js debe interpolar id dentro de PyBook.html");
  assert.match(backupSrc, /data-leitner-label="\$\{target\.label\}"/, "backup.js debe interpolar target.label dentro de PyBook.html");
  console.log("  ✅ backup.js + eval.js importan JSON con payload XSS sin ejecución y escapan IDs/etiquetas");
}

// 3. VFS de Pyodide con nombre de archivo y contenido maliciosos
{
  const sb = makeSandbox();
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/highlighter.js"), "utf8"), sb);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/storage.js"), "utf8"), sb);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/pyodide.js"), "utf8"), sb);

  sb.PyBook.storage.set("pybook_vfs_v1", {
    [`${PAYLOAD}.py`]: `print("${PAYLOAD}")`
  });
  const panel = makeMockElement("div");
  sb.PyBook.renderVfsPanel(panel);
  assert.ok(!panel.innerHTML.includes("<img"), "renderVfsPanel debe escapar nombres y contenido de archivos VFS");
  assert.ok(panel.innerHTML.includes("&lt;img src=x onerror=alert(1)&gt;.py"));
  console.log("  ✅ pyodide.js renderVfsPanel escapa nombres de archivo y contenido del VFS");
}

console.log("\n✅ test:xss OK.");
