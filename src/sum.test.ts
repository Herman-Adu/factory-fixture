import assert from "node:assert/strict";
import { it } from "node:test";

import { sum } from "./sum.ts";

it("totals the values", () => {
  assert.equal(sum([1, 2, 3]), 6);
});

it("totals an empty array as zero", () => {
  assert.equal(sum([]), 0);
});
