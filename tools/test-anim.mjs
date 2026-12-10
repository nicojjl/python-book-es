import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { computeSwPayload } from "./build-sw.mjs";

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)+$/;
const kinds = new Set(["trace", "timeline", "flow", "table", "compare"]);
const dir = "data/anim";
const defined = new Set();
let bytes = 0;
for (const name of fs.readdirSync(dir).filter((item) => item.endsWith(".json"))) {
  const source = fs.readFileSync(path.join(dir, name), "utf8");
  const size = Buffer.byteLength(source);
  assert(size < 8000, name + ": máximo 8 KB por archivo");
  bytes += size;
  const moduleId = path.basename(name, ".json");
  const entries = JSON.parse(source);
  assert(Array.isArray(entries) && entries.length > 0, name + ": se esperaba una lista de animaciones");
  for (const item of entries) {
    const { id, title, kind: defaultKind, code, steps } = item;
    assert(idPattern.test(id) && id.split("-")[0] === moduleId && !defined.has(id), name + ": ID inválido o repetido");
    defined.add(id);
    assert(typeof title === "string" && title.trim() && kinds.has(defaultKind), id + ": título o vista inválidos");
    assert(Array.isArray(code) && code.every((line) => typeof line === "string"), id + ": código inválido");
    assert(Array.isArray(steps) && steps.length >= 1 && steps.length <= 12, id + ": máximo 12 pasos");
    for (const { kind = defaultKind, line, vars, out, say, items, columns, rows, predict, order } of steps) {
      assert(kinds.has(kind), id + ": vista de paso no admitida");
      if (order) {
        const keys = new Set(order.map(({ id }) => id));
        assert(Array.isArray(order) && keys.size === order.length && order.every(({ id, label, requires }) =>
          typeof label === "string" && Array.isArray(requires) && requires.every((dep) => keys.has(dep) && dep !== id)), id + ": receta inválida");
      }
      assert(typeof say === "string" && say.trim() && say.trim().split(/\s+/).length <= 15, id + ": máximo 15 palabras por paso");
      if (kind === "trace" || line !== undefined) {
        assert(Number.isInteger(line) && line >= 1 && line <= code.length, id + ": línea inexistente");
      }
      if (vars !== undefined) {
        assert(vars && typeof vars === "object" && !Array.isArray(vars) && Object.keys(vars).length <= 8, id + ": máximo 8 variables");
      }
      if (kind === "trace") assert(typeof out === "string", id + ": salida acumulada inválida");
      if (!order && ["flow", "timeline", "compare"].includes(kind)) {
        assert(Array.isArray(items) && items.length && items.every(({ label, detail, active, start, end, underline }) =>
          typeof label === "string" && typeof detail === "string" && (active === undefined || typeof active === "boolean") &&
          (underline === undefined || kind === "flow" && typeof underline === "string" && underline.length > 0 && detail.includes(underline)) &&
          (kind !== "timeline" || Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start)), id + ": elementos de vista inválidos");
      }
      if (kind === "table") {
        assert(Array.isArray(columns) && columns.length && columns.every((column) => typeof column === "string") &&
          Array.isArray(rows) && rows.every((row) => Array.isArray(row) && row.length === columns.length), id + ": tabla inválida");
      }
      if (predict !== undefined) {
        const { q, options, answer, why } = predict;
        assert(typeof q === "string" && q.trim() && typeof why === "string" && why.trim() &&
          Array.isArray(options) && options.length >= 2 && options.every((option) => typeof option === "string" && option.trim()) &&
          Number.isInteger(answer) && answer >= 0 && answer < options.length, id + ": predicción inválida");
      }
    }
  }
}
assert(bytes < 250000, "data/anim excede 250 KB");
const used = new Set();
for (const name of fs.readdirSync("content", { recursive: true }).filter((file) => file.endsWith(".html"))) {
  const html = fs.readFileSync(path.join("content", name), "utf8");
  for (const [, id] of html.matchAll(/\bdata-anim=["']([^"']+)["']/g)) used.add(id);
}
assert.deepEqual(used, defined, "Los montajes de content/ deben coincidir con las animaciones");
const sw = computeSwPayload();
const isAnimation = (file) => /stepper\.js|^data\/anim\//.test(file);
assert(!sw.precacheShell.some(isAnimation), "El stepper o sus datos se precachean al iniciar");
assert(sw.offlineDataAssets.some((file) => file.startsWith("js/widgets/stepper.js?v=")), "Falta el motor en el paquete offline");
for (const id of defined) {
  assert(sw.offlineDataAssets.some((file) => file.startsWith("data/anim/" + id.split("-")[0] + ".json?v=")), "Faltan datos en el paquete offline");
}
console.log("✅ test:anim OK: " + defined.size + " animaciones, " + bytes + " B y carga diferida.");
