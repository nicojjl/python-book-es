import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pilot = require(path.join(ROOT, "ingles/js/pilot-telemetry.js"));

// Sin opt-in explícito, no registra datos
const offState = { schemaVersion: 1, optIn: false, records: [] };
assert.equal(pilot.recordItemAttempt({ itemId: "B2-A-1", level: "B2", correct: true, timeSpentMs: 5000 }, offState), false);
assert.equal(offState.records.length, 0);

// Con opt-in voluntario, clasifica ítems demasiado fáciles, difíciles, ambiguos y saludables
const onState = { schemaVersion: 1, optIn: true, records: [] };
for (let i = 0; i < 3; i++) {
  pilot.recordItemAttempt({ itemId: "easy-1", level: "A2", section: "Reading", correct: true, timeSpentMs: 4000 }, onState);
  pilot.recordItemAttempt({ itemId: "hard-1", level: "C1", section: "Use of English", correct: false, timeSpentMs: 45000 }, onState);
}
pilot.recordItemAttempt({ itemId: "amb-1", level: "B2", section: "Reading", correct: false, timeSpentMs: 95000 }, onState);
pilot.recordItemAttempt({ itemId: "amb-1", level: "B2", section: "Reading", correct: true, timeSpentMs: 110000 }, onState);
pilot.recordItemAttempt({ itemId: "ok-1", level: "B1", section: "Listening", correct: true, timeSpentMs: 30000 }, onState);
pilot.recordItemAttempt({ itemId: "ok-1", level: "B1", section: "Listening", correct: false, timeSpentMs: 35000 }, onState);
pilot.recordItemAttempt({ itemId: "ok-1", level: "B1", section: "Listening", correct: true, timeSpentMs: 28000 }, onState);

const exp = pilot.exportAnonymousPilotJson(onState.records);
assert.equal(exp.anonymous, true);
assert.equal(exp.protocol, "docs/PILOTO_INGLES.md");
assert.equal(exp.summary.flaggedTooEasy, 1);
assert.equal(exp.summary.flaggedTooHard, 1);
assert.equal(exp.summary.flaggedAmbiguous, 1);
assert.equal(exp.items.find((x) => x.itemId === "ok-1").flag, "saludable");

// Verifica ausencia de PII
const serialized = JSON.stringify(exp);
assert.ok(!/email|nombre|name|user|ip|cookie/i.test(serialized));

console.log("✅ test-pilot-telemetry OK (opt-in, anonimato y calibración verificados)");
