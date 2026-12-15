import assert from "node:assert/strict";
import { it } from "node:test";

import { greet, shout, shoutAll, slugify } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

it("shouts", () => {
  assert.equal(shout("Ada"), "HELLO, ADA");
});

it("shouts every name", () => {
  assert.deepEqual(shoutAll(["Ada", "Bo"]), ["HELLO, ADA", "HELLO, BO"]);
});

it("slugifies text", () => {
  assert.equal(slugify("Hello  World"), "hello-world");
});
