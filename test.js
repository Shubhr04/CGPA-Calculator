const assert = require("assert");
const { cgpa, attendance } = require("./logic");

assert.strictEqual(cgpa([{ credits: 4, points: 10 }, { credits: 2, points: 7 }]).sgpa, 9);
assert.strictEqual(cgpa([{ credits: 20, points: 9 }], 7, 20).cgpa, 8);
assert.strictEqual(cgpa([]).sgpa, null);
assert.strictEqual(attendance(60, 100, 75).need, 60);
assert.strictEqual(attendance(90, 100, 75).canMiss, 20);
assert.deepStrictEqual(attendance(75, 100, 75), { percent: 75, need: 0, canMiss: 0 });
console.log("All tests passed");
