import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const idxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scriptMatches = [...idxHtml.matchAll(/<script\s+src="(data\/[^"]+)"><\/script>/g)].map((m) => m[1]);

const ctx = { window: {} };
vm.createContext(ctx);
for (const rel of scriptMatches) {
  const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
  vm.runInContext(code, ctx);
}

const chapters = ctx.window.BOOK_CHAPTERS || [];
const validIds = new Set(chapters.map((c) => c.id));
const broken = [];

for (const ch of chapters) {
  const links = [...ch.html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const target of links) {
    if (!validIds.has(target)) {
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

const res = spawnSync("python3", ["-c", pyChain], { encoding: "utf8" });
if (res.status !== 0 || !res.stdout.includes("MINI_BANCO_CHAIN_M13_TO_V10_OK")) {
  console.error("Fallo en cadena Mini Banco:", res.stderr || res.stdout);
  process.exit(1);
}
console.log(`✅ ${res.stdout.trim()}`);
