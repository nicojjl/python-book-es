import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import grade from "../js/certamen-grade.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "js/storage.js"), "utf8"), { window });
const { isCertamenModuleId } = window.PyBook.storage;

const htmlTags = new Set(["p", "ol", "ul", "li", "pre", "code", "strong", "em", "h3", "h4"]);
const svgTags = new Set(["svg", "g", "title", "desc", "path", "rect", "circle", "line", "polyline", "polygon", "text"]);
const svgAttrs = {
  xmlns: /^http:\/\/www\.w3\.org\/2000\/svg$/,
  viewBox: /^-?[\d.]+(?: +-?[\d.]+){3}$/,
  d: /^[MmLlHhVvCcSsQqTtAaZz\d., +\-]+$/,
  points: /^[\d., +\-]+$/,
  fill: /^(?:none|currentColor|#[\da-fA-F]{3}|#[\da-fA-F]{6})$/,
  stroke: /^(?:none|currentColor|#[\da-fA-F]{3}|#[\da-fA-F]{6})$/,
};
for (const name of ["x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "width", "height", "stroke-width"]) {
  svgAttrs[name] = /^-?\d+(?:\.\d+)?$/;
}

function safeMarkup(markup, svg = false) {
  if (typeof markup !== "string" || !markup.trim()) return false;
  const stack = [];
  let roots = 0;
  for (const part of markup.split(/(<[^<>]*>)/)) {
    if (!part.startsWith("<")) {
      if (part.includes("<") || (svg && stack.length === 0 && part.trim())) return false;
      continue;
    }
    const tag = /^<(\/?)([a-z][a-z0-9]*)([^<>]*?)(\/?)>$/.exec(part);
    if (!tag) return false;
    const [, closing, name, attrs, selfClosing] = tag;
    if (!(svg ? svgTags : htmlTags).has(name)) return false;
    if (closing) {
      if (attrs || selfClosing || stack.pop() !== name) return false;
      continue;
    }
    if (svg) {
      if (stack.length === 0 && (name !== "svg" || ++roots > 1 || selfClosing)) return false;
      if (stack.length > 0 && name === "svg") return false;
      let remaining = attrs;
      const seen = new Set();
      while (remaining.trim()) {
        const attr = /^\s+([\w-]+)="([^"]*)"/.exec(remaining);
        if (!attr || seen.has(attr[1]) || !Object.hasOwn(svgAttrs, attr[1]) || !svgAttrs[attr[1]].test(attr[2])) return false;
        seen.add(attr[1]);
        remaining = remaining.slice(attr[0].length);
      }
    } else if (attrs || selfClosing) return false;
    if (!selfClosing) stack.push(name);
  }
  return stack.length === 0 && (!svg || roots === 1);
}

function check(condition, label) {
  if (!condition) throw new Error(label);
}

function nonempty(text) {
  return typeof text === "string" && text.trim().length > 0;
}

export function parseCertamen(source, moduleId) {
  check(isCertamenModuleId(moduleId), "Módulo no habilitado para certamen");
  const match = /^\s*export\s+default\s+(\{[\s\S]*\})\s*;?\s*$/.exec(source);
  check(match, "Usa export default seguido de un objeto JSON");
  const data = JSON.parse(match[1]);
  check(data.moduleId === moduleId && nonempty(data.titulo), "moduleId o titulo inválido");
  check(data.duracion === 90, "La duración debe ser 90 minutos");
  check(data.revision === undefined || Number.isSafeInteger(data.revision) && data.revision >= 1, "Revisión inválida");
  const prior = Object.entries(data.revisiones || {});
  check(prior.length === (data.revision ?? 1) - 1, "Faltan revisiones anteriores");
  for (const [revision, problemas] of prior) {
    check(/^[1-9]\d*$/.test(revision) && Number(revision) < data.revision, "Revisión anterior inválida");
    parseCertamen("export default " + JSON.stringify({ moduleId, titulo: data.titulo, duracion: 90, problemas }), moduleId);
  }
  check(Array.isArray(data.problemas) && data.problemas.length === 2, "Se requieren dos problemas");
  for (const [index, problem] of data.problemas.entries()) {
    check(problem?.verificador === undefined || nonempty(problem.verificador), "Verificador inválido");
    const label = `Problema ${index + 1}`;
    check(problem && nonempty(problem.titulo), `${label}: falta titulo`);
    check(safeMarkup(problem.enunciado_html_seguro), `${label}: enunciado HTML vacío o fuera de la lista permitida`);
    check(problem.imagenSvg === undefined || safeMarkup(problem.imagenSvg, true), `${label}: SVG fuera de la lista permitida`);
    check(typeof problem.codigoInicial === "string" && nonempty(problem.solucionReferencia), `${label}: código inicial o solución inválidos`);
    if (problem.variables !== undefined) {
      check(Array.isArray(problem.variables) && problem.variables.length > 0 &&
        problem.variables.every(name => typeof name === "string" && /^[a-z][a-z0-9_]*$/.test(name)) &&
        new Set(problem.variables).size === problem.variables.length, `${label}: variables de prueba inválidas`);
    }
    const cases = problem.testsOcultos;
    check(Array.isArray(cases) && cases.length >= 5, `${label}: se requieren al menos cinco casos`);
    const inputs = new Set();
    const kinds = new Set();
    for (const test of cases) {
      check(test?.obligatorio === undefined || typeof test.obligatorio === "boolean", `${label}: caso obligatorio inválido`);
      check(test && ["normal", "borde"].includes(test.tipo), `${label}: tipo de caso inválido`);
      check(Array.isArray(test.inputs) && test.inputs.every(value => typeof value === "string") &&
        typeof test.expectedOutput === "string", `${label}: entrada o salida esperada inválida`);
      check(!problem.variables || test.inputs.length === problem.variables.length, `${label}: faltan valores para las variables`);
      const key = JSON.stringify(test.inputs);
      check(!inputs.has(key), `${label}: entradas duplicadas`);
      inputs.add(key);
      kinds.add(test.tipo);
    }
    check(kinds.size === 2, `${label}: deben existir casos normales y de borde`);
  }
  return data;
}

export function readCertamenCatalog() {
  const directory = path.join(root, "data/certamenes");
  const files = fs.readdirSync(directory).filter(name => name.endsWith(".js")).sort();
  return files.map(file => {
    try {
      return parseCertamen(fs.readFileSync(path.join(directory, file), "utf8"), path.basename(file, ".js"));
    } catch (error) {
      throw new Error(`${file}: ${error.message}`, { cause: error });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const catalog = readCertamenCatalog();
  // Umbral provisional de publicación. El criterio de aprobación se calibra aparte.
  const minimumPerProblem = 25;
  for (const exam of catalog) {
    for (const [index, problem] of exam.problemas.entries()) {
      const outputs = new Set(problem.testsOcultos.map(test => test.expectedOutput));
      // Una salida fija que no coincide con ningún caso siempre obtiene cero.
      const scores = await Promise.all([...outputs].map(rawOutput =>
        grade.gradeProblem(problem, "", async () => ({ ok: true, rawOutput }))));
      const max = Math.max(...scores);
      const label = `${exam.moduleId} P${index + 1}`;
      console.log(`${label} · máximo con salida fija: ${max.toFixed(2)}/50`);
      if (max >= minimumPerProblem) {
        console.error(`${label} · la salida fija alcanza el umbral de ${minimumPerProblem}/50.`);
        process.exitCode = 1;
      }
    }
  }
  if (!process.exitCode) console.log(`✅ validate-certamenes OK (${catalog.length} certámenes publicados en el catálogo).`);
}
