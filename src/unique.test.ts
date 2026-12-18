import assert from "node:assert/strict";
import { it } from "node:test";

import { unique } from "./unique.ts";

it("removes duplicates, keeping first occurrence order", () => {
  assert.deepEqual(unique([1, 2, 1, 3, 2]), [1, 2, 3]);
});

it("returns an empty list for an empty list", () => {
  assert.deepEqual(unique([]), []);
});
