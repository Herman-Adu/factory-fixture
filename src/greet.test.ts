import assert from "node:assert/strict";
import { it } from "node:test";

import { greet, initials, shout, shoutAll } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

it("shouts", () => {
  assert.equal(shout("Ada"), "HELLO, ADA");
});

it("shouts every name", () => {
  assert.deepEqual(shoutAll(["Ada", "Bo"]), ["HELLO, ADA", "HELLO, BO"]);
});

it("takes the initials of a name", () => {
  assert.equal(initials("ada lovelace"), "AL");
  assert.equal(initials("Bo"), "B");
});
