import assert from "node:assert/strict";
import { it } from "node:test";

import { median } from "./median.ts";

it("returns the middle value of an odd count", () => {
  assert.equal(median([3, 1, 2]), 2);
});

it("returns the mean of the two middle values of an even count", () => {
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

it("returns NaN for an empty array", () => {
  assert.equal(median([]), NaN);
});

it("compares the values as numbers", () => {
  assert.equal(median([10, 9, 1]), 9);
});

it("leaves the given array unchanged", () => {
  const values = [3, 1, 2];
  median(values);
  assert.deepEqual(values, [3, 1, 2]);
});
