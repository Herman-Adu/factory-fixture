import assert from "node:assert/strict";
import { it } from "node:test";

import { compact } from "./compact.ts";

it("removes null and undefined, keeping the order", () => {
  assert.deepEqual(compact([1, null, 2, undefined]), [1, 2]);
});

it("keeps other falsy values", () => {
  assert.deepEqual(compact([0, null, "", undefined, false]), [0, "", false]);
});

it("leaves the given array unchanged", () => {
  const items = [1, null, 2, undefined];
  compact(items);
  assert.deepEqual(items, [1, null, 2, undefined]);
});
