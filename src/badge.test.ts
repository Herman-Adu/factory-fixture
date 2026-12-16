import assert from "node:assert/strict";
import { it } from "node:test";

import { renderBadge } from "./badge.ts";

it("renders the label in a badge", () => {
  assert.equal(renderBadge("New"), '<span class="badge">New</span>');
});

it("renders a warn badge with its class and status role", () => {
  assert.equal(
    renderBadge("Low disk", "warn"),
    '<span class="badge badge--warn" role="status">Low disk</span>',
  );
});

it("escapes HTML in the label", () => {
  const label = `<b title="x">Tom & Jo's</b>`;
  const escaped = "&lt;b title=&quot;x&quot;&gt;Tom &amp; Jo&#39;s&lt;/b&gt;";
  assert.equal(renderBadge(label), `<span class="badge">${escaped}</span>`);
  assert.equal(
    renderBadge(label, "warn"),
    `<span class="badge badge--warn" role="status">${escaped}</span>`,
  );
});
