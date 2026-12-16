const assert = require("node:assert/strict");
const test = require("node:test");

test("import and require expose the same functions", async () => {
  const required = require("superbstring");
  const imported = await import("superbstring");

  assert.deepEqual(
    Object.keys(imported).filter((name) => name !== "default").sort(),
    Object.keys(required).sort()
  );
  assert.equal(imported.default, undefined, "import should load the ES module build");
  assert.equal(imported.slugify("Hello World"), "hello-world");
});

test("the CommonJS file path stays importable", () => {
  assert.equal(require("superbstring/dist/index.js"), require("superbstring"));
});
