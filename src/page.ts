import { renderBadge } from "./badge.ts";

const STYLES = `
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; background: #ffffff; color: #1f2937; font-family: system-ui, sans-serif; line-height: 1.5; }
      main { max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; }
      h1 { margin: 0 0 1rem; font-size: 1.75rem; line-height: 1.2; }
      ul { margin: 0; padding: 0; list-style: none; }
      li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 0.75rem 0; border-top: 1px solid #d1d5db; }
      .badge { padding: 0.125rem 0.625rem; border-radius: 1rem; background: #dbeafe; color: #1e40af; font-size: 0.875rem; font-weight: 600; }
      .badge--warn { background: #fef3c7; color: #78350f; }
      .badge--error { background: #fee2e2; color: #991b1b; }
    `;

/**
 * Renders the status page as a whole HTML document, with its CSS inline. The list has
 * `role="list"` because Safari drops the list semantics of a list without markers.
 */
export function renderPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Service status</title>
    <style>${STYLES}</style>
  </head>
  <body>
    <main>
      <h1>Service status</h1>
      <ul role="list">
        <li><span>Website</span> ${renderBadge("Up")}</li>
        <li><span>Search</span> ${renderBadge("Slow", "warn")}</li>
        <li><span>Payments</span> ${renderBadge("Down", "error")}</li>
      </ul>
    </main>
  </body>
</html>
`;
}
