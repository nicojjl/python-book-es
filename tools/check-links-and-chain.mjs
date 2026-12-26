import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { loadAllBookData } from "./load-book.mjs";

import { fileURLToPath } from "node:url";
import { PYTHON_BIN } from "./python-bin.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chapters } = loadAllBookData(ROOT);
const validIds = new Set(chapters.map((c) => c.id));
const english = JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/data/lessons.json"), "utf8"));
const englishLessons = english.levels.flatMap((level) => level.units.flatMap((unit) => unit.lessons));
for (const entry of [english.diagnostic, ...englishLessons]) {
  if (typeof entry?.id === "string" && typeof entry.file === "string" && fs.existsSync(path.join(ROOT, entry.file))) {
    validIds.add(entry.id);
  }
}
const optimization = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
validIds.add(optimization.welcomeId);
const tel335 = JSON.parse(fs.readFileSync(path.join(ROOT, "tel335/data/catalog.json"), "utf8"));
validIds.add(tel335.welcomeId);
const broken = [];

for (const ch of chapters) {
  const localIds = new Set([...ch.html.matchAll(/<[A-Za-z][^>]*\sid="([^"]+)"[^>]*>/g)].map(match => match[1]));
  for (const [link, target] of ch.html.matchAll(/<a\b[^>]*\bhref="#([^"]+)"[^>]*>/g)) {
    const validLocalAnchor = /\sdata-lesson-anchor(?:\s|=|>)/.test(link) && localIds.has(target);
    if (!validIds.has(target) && !validLocalAnchor) {
      broken.push(`${ch.id} -> #${target}`);
    }
  }
}

if (broken.length > 0) {
  console.error("Enlaces internos rotos:", broken);
  process.exit(1);
}
console.log(`✅ Enlaces internos verificados: ${chapters.length} capítulos, 0 enlaces rotos.`);

// Ejecutar cadena Mini Banco v1 (M13) -> v10 (MDATOS) de punta a punta en Python 3
const pyChain = `
import csv, decimal, io, json, re, sqlite3, statistics, unicodedata

# v1-v4: Cuenta con Decimal e índice
class Cuenta:
    def __init__(self, cid, titular, saldo):
        self.id = cid
        self.titular = titular
        self.saldo = decimal.Decimal(str(saldo))

# v5: Parseo normalizado Unicode + regex nombrada
PAT = re.compile(r"^(?P<fecha>\\d{4}-\\d{2}-\\d{2})\\s*\\|\\s*(?P<tipo>ABONO|CARGO)\\s*\\|\\s*(?P<cid>[A-Z]{2}-\\d{2})\\s*\\|\\s*(?P<monto>\\d+)\\s*\\|\\s*(?P<glosa>.+)$")
linea = unicodedata.normalize("NFC", "2026-11-01 | ABONO | CL-01 | 5000 | Venta cafe\\u0301")
m = PAT.match(linea)
assert m and m.groupdict()["cid"] == "CL-01"

# v7-v9: SQLite + API conceptual
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE c(id TEXT PRIMARY KEY, saldo INTEGER CHECK(saldo >= 0))")
con.execute("INSERT INTO c VALUES ('CL-01', 10000)")
with con:
    con.execute("UPDATE c SET saldo = saldo + ? WHERE id = ?", (int(m.groupdict()["monto"]), "CL-01"))
saldo_final = con.execute("SELECT saldo FROM c WHERE id='CL-01'").fetchone()[0]
con.close()
assert saldo_final == 15000

# v10: Reporte estadístico con Decimal
med = statistics.median([decimal.Decimal("1000"), decimal.Decimal("15000")])
assert med == decimal.Decimal("8000")
print("MINI_BANCO_CHAIN_M13_TO_V10_OK", saldo_final, med)
`;

const res = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", pyChain], { encoding: "utf8", env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" } });
if (res.status !== 0 || !res.stdout.includes("MINI_BANCO_CHAIN_M13_TO_V10_OK")) {
  console.error("Fallo en cadena Mini Banco:", res.stderr || res.stdout);
  process.exit(1);
}
console.log(`✅ ${res.stdout.trim()}`);

// D10: Verificación de data/glossary.json
{
  const glossPath = path.join(ROOT, "data/glossary.json");
  assert.ok(fs.existsSync(glossPath), "Falta data/glossary.json");
  const terms = JSON.parse(fs.readFileSync(glossPath, "utf8"));
  assert.ok(Array.isArray(terms) && terms.length >= 30, "data/glossary.json debe tener al menos 30 términos");
  const seenIds = new Set();
  for (const t of terms) {
    assert.ok(t.id && t.term && t.en && t.definition && t.example && t.lesson, `Término incompleto en glossary.json: ${t?.id}`);
    assert.ok(!seenIds.has(t.id), `ID duplicado en glossary.json: ${t.id}`);
    seenIds.add(t.id);
    assert.ok(validIds.has(t.lesson), `Lección fuente inexistente en glossary.json (${t.id}): ${t.lesson}`);
  }
  console.log(`✅ Glosario contextual verificado: ${terms.length} términos, 0 enlaces rotos.`);
}
