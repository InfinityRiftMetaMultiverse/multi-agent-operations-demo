const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "A-131": ["done", "Research agent finished, sources checked"],
  "A-132": ["review", "Finance agent prepared $640"],
  "A-133": ["done", "Finance agent paid $30"],
  "A-134": ["stop", "Sales agent stopped"],
  "A-135": ["done", "Research agent resumed at step 3"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 0 changes A-133", () => {
  const row = run(0).find((r) => r.id === "A-133");
  assert.deepEqual([row.result, row.out], ["review", "Finance agent prepared $30"]);
});
