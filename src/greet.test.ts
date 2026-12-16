import assert from "node:assert/strict";
import { it } from "node:test";

import { greet, repeat, shout, shoutAll, truncate } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

it("shouts", () => {
  assert.equal(shout("Ada"), "HELLO, ADA");
});

it("shouts every name", () => {
  assert.deepEqual(shoutAll(["Ada", "Bo"]), ["HELLO, ADA", "HELLO, BO"]);
});

it("repeats the text, joined by a single space", () => {
  assert.equal(repeat("hi", 3), "hi hi hi");
});

it("repeats zero times as an empty string", () => {
  assert.equal(repeat("hi", 0), "");
});

it("leaves text that fits unchanged", () => {
  assert.equal(truncate("hello", 10), "hello");
});

it("truncates longer text with an ellipsis", () => {
  assert.equal(truncate("hello world", 6), "hello…");
});
