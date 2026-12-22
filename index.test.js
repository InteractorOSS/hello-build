const test = require("node:test");
const assert = require("node:assert");
const { greeting, goodMorning, goodbye, goodNight } = require("./index.js");

test("greeting names the person", () => {
  assert.strictEqual(greeting("Build"), "Hello, Build");
});

test("goodMorning wishes the person good morning", () => {
  assert.strictEqual(goodMorning("Build"), "Good morning, Build");
});

test("goodbye bids the person farewell", () => {
  assert.strictEqual(goodbye("Build"), "Goodbye, Build");
});

test("goodNight wishes the person good night", () => {
  assert.strictEqual(goodNight("Build"), "Good night, Build");
});
