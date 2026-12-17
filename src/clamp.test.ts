import assert from "node:assert/strict";
import { it } from "node:test";

import { clamp } from "./clamp.ts";

it("leaves a value inside the range unchanged", () => {
  assert.equal(clamp(5, 0, 10), 5);
});

it("raises a value below the range to min", () => {
  assert.equal(clamp(-1, 0, 10), 0);
});

it("lowers a value above the range to max", () => {
  assert.equal(clamp(11, 0, 10), 10);
});
