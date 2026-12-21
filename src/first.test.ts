import assert from "node:assert/strict";
import { it } from "node:test";

import { first } from "./first.ts";

it("returns the first element", () => {
  assert.equal(first([3, 1, 2]), 3);
});

it("returns undefined for an empty array", () => {
  assert.equal(first([]), undefined);
});

it("leaves the given array unchanged", () => {
  const items = [3, 1, 2];
  first(items);
  assert.deepEqual(items, [3, 1, 2]);
});
