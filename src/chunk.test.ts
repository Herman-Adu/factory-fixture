import assert from "node:assert/strict";
import { it } from "node:test";

import { chunk } from "./chunk.ts";

it("splits the items in order, with a shorter last chunk", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

it("splits an empty list into no chunks", () => {
  assert.deepEqual(chunk([], 3), []);
});
