import assert from "node:assert/strict";
import { it } from "node:test";

import { greet, repeat, shout, shoutAll } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

it("shouts", () => {
  assert.equal(shout("Ada"), "HELLO, ADA");
});

it("shouts every name", () => {
  assert.deepEqual(shoutAll(["Ada", "Bo"]), ["HELLO, ADA", "HELLO, BO"]);
});

it("repeats the name", () => {
  assert.equal(repeat("Ada", 3), "Ada Ada Ada");
});
