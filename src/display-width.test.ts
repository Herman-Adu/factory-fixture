import assert from "node:assert/strict";
import { it } from "node:test";

import { displayWidth } from "./display-width.ts";

it("counts one column per ordinary character", () => {
  assert.equal(displayWidth("abc"), 3);
});

it("counts two columns for a wide character", () => {
  assert.equal(displayWidth("古"), 2);
});

it("counts no columns for a combining mark", () => {
  assert.equal(displayWidth("e\u0301"), 1);
});

it("counts empty text as zero", () => {
  assert.equal(displayWidth(""), 0);
});
