import assert from "node:assert/strict";
import { it } from "node:test";

import { greet } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});
