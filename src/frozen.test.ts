import assert from "node:assert/strict";
import { it } from "node:test";

import { salute } from "./frozen.ts";

it("salutes as 'Dear <name>,'", () => {
  assert.equal(salute("Ada"), "Dear Ada,");
});
