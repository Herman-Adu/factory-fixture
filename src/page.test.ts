import assert from "node:assert/strict";
import { it } from "node:test";

import { renderPage, summarise } from "./page.ts";

/** Reads the hex background and text colour from the CSS rule for `selector`. */
function badgeColours(selector: string): { background: string; color: string } {
  const rule = renderPage().match(
    new RegExp(`\\${selector} \\{[^}]*background: (#[0-9a-f]{6}); color: (#[0-9a-f]{6});`),
  );
  assert.ok(rule?.[1] && rule[2], `no colours found for ${selector}`);
  return { background: rule[1], color: rule[2] };
}

/** WCAG 2 relative luminance of a `#rrggbb` colour. */
function luminance(hex: string): number {
  const channel = (start: number): number => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

it("renders a whole document with a language, title, viewport and one heading", () => {
  const page = renderPage();
  assert.match(page, /^<!doctype html>\n<html lang="en">/);
  assert.match(page, /<title>Service status<\/title>/);
  assert.match(page, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.deepEqual(page.match(/<h1.*<\/h1>/g), ["<h1>Service status</h1>"]);
  assert.match(page, /<\/html>\n$/);
});

it("says under the heading how many services are up", () => {
  assert.match(renderPage(), /<\/h1>\s*<p>1 of 3 services is up<\/p>/);
});

it("works the count out from the services", () => {
  const up = { status: "Up" } as const;
  const slow = { status: "Slow" } as const;
  const down = { status: "Down" } as const;
  assert.equal(summarise([slow, down]), "0 of 2 services are up");
  assert.equal(summarise([slow, up, down, down]), "1 of 4 services is up");
  assert.equal(summarise([up, up, slow]), "2 of 3 services are up");
});

it("lists each service as closed details, with its name and badge as the summary", () => {
  const list = renderPage().match(/<ul[^>]*>(.*)<\/ul>/s)?.[1] ?? "";
  const items = list.match(/<li>.*?<\/li>/gs)?.map((item) => item.replace(/\n\s*/g, ""));
  assert.deepEqual(items, [
    '<li><details><summary><span>Website</span> <span class="badge">Up</span></summary>' +
      "<p>Pages load as usual.</p></details></li>",
    '<li><details><summary><span>Search</span> <span class="badge badge--warn" role="status">Slow</span></summary>' +
      "<p>Results can take up to ten seconds.</p></details></li>",
    '<li><details><summary><span>Payments</span> <span class="badge badge--error" role="alert">Down</span></summary>' +
      "<p>Card payments fail. Orders are kept and can be paid for later.</p></details></li>",
  ]);
});

it("gives each badge its own colours with a contrast of at least 4.5:1", (t) => {
  const badges = [".badge", ".badge--warn", ".badge--error"].map(badgeColours);
  assert.equal(new Set(badges.map(({ background }) => background)).size, 3);
  assert.equal(new Set(badges.map(({ color }) => color)).size, 3);
  for (const { background, color } of badges) {
    const ratio = contrast(background, color);
    t.diagnostic(`${color} on ${background}: ${ratio.toFixed(2)}:1`);
    assert.ok(ratio >= 4.5, `${color} on ${background} is ${ratio.toFixed(2)}:1`);
  }
});
