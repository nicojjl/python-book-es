import assert from "node:assert/strict";
import access from "../js/certamen-access.js";

const lessons = [{ id: "m1-l1", title: "Variables", exercises: [{ id: "e1", title: "Ejercicio" }] }];
const input = { lessons, completed: new Set(), solved: new Set(), attempts: [] };
assert.equal(access.getAccess(input).missing.length, 2);
assert.equal(access.getAccess(input).canStart, false);
input.completed.add("m1-l1");
assert.equal(access.getAccess(input).missing[0].exerciseId, "e1");
input.solved.add("e1");
assert.equal(access.getAccess(input).canStart, true);
assert.equal(access.getAccess({ ...input, attempts: [{ estado: "en_curso" }] }).canStart, false);
const attempts = Array.from({ length: 3 }, () => ({ estado: "entregado", total: 59 }));
assert.equal(access.getAccess({ ...input, attempts }).available, 0);
assert.equal(access.getAccess({ ...input, attempts }).passed, false);
attempts[2].total = 60;
assert.equal(access.getAccess({ ...input, attempts }).passed, true);
console.log("✅ test-certamen-access OK.");
