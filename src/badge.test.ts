import assert from "node:assert/strict";
import { it } from "node:test";

import { renderBadge } from "./badge.ts";

it("renders the label in a badge", () => {
  assert.equal(renderBadge("New"), '<span class="badge">New</span>');
});
