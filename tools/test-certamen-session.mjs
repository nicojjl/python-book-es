import assert from "node:assert/strict";
import sessionApi from "../js/certamen-session.js";
let now = 500;
let record = {};
const storage = {
  KEYS: { CERTAMEN_ATTEMPTS: { key: "attempts" } },
  get: () => structuredClone(record),
  set: (_, value) => { record = structuredClone(value); return true; },
};
const options = { storage, moduleId: "m1", now: () => now, makeId: () => "id",
  exam: { duracion: 90, problemas: [{ codigoInicial: "a" }, { codigoInicial: "b" }] } };
const session = sessionApi.createSession(options);
const attempt = session.start();
assert.equal(attempt.revision, 1);
assert.equal(attempt.fin_absoluto, 5400500);
session.save("id", ["x", "y"]);
const resumed = sessionApi.createSession({ ...options, exam: { ...options.exam, revision: 2 } });
assert.equal(resumed.start().revision, 1);
assert.deepEqual(resumed.start().codigos, ["x", "y"]);
assert.equal(resumed.attempts().length, 1);
now = attempt.fin_absoluto;
assert.equal(sessionApi.remaining(attempt, now), 0);
session.save("id", ["late", "late"]);
assert.deepEqual(resumed.freeze("id", ["late", "late"]).codigos, ["x", "y"]);
assert.equal(resumed.freeze("id", ["late", "late"]).entrega_iniciada, true);
console.log("✅ test-certamen-session OK.");
