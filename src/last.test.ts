import assert from "node:assert/strict";
import { it } from "node:test";

import { last } from "./last.ts";

it("returns the last element", () => {
  assert.equal(last([3, 1, 2]), 2);
});

it("returns undefined for an empty array", () => {
  assert.equal(last([]), undefined);
});

it("leaves the given array unchanged", () => {
  const items = [3, 1, 2];
  last(items);
  assert.deepEqual(items, [3, 1, 2]);
});
