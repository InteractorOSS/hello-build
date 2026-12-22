const test = require("node:test");
const assert = require("node:assert");
const { greeting } = require("./index.js");

test("greeting names the person", () => {
  assert.strictEqual(greeting("Build"), "Hello, Build");
});
