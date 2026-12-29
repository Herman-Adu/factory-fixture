import { renderBadge } from "./badge.ts";

type Service = {
  name: string;
  status: "Up" | "Slow" | "Down";
  /** What the status means for the person reading the page. */
  detail: string;
};

const SERVICES: Service[] = [
  { name: "Website", status: "Up", detail: "Pages load as usual." },
  { name: "Search", status: "Slow", detail: "Results can take up to ten seconds." },
  {
    name: "Payments",
    status: "Down",
    detail: "Card payments fail. Orders are kept and can be paid for later.",
  },
];

const TONES = { Up: "info", Slow: "warn", Down: "error" } as const;

const STYLES = `
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; background: #ffffff; color: #1f2937; font-family: system-ui, sans-serif; line-height: 1.5; }
      main { max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; }
      h1 { margin: 0 0 0.25rem; font-size: 1.75rem; line-height: 1.2; }
      p { margin: 0; }
      h1 + p { margin-bottom: 1rem; }
      ul { margin: 0; padding: 0; list-style: none; }
      li { border-top: 1px solid #d1d5db; }
      summary { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; padding: 0.75rem 0.25rem; list-style: none; cursor: pointer; }
      summary::-webkit-details-marker { display: none; }
      summary::before { content: ""; width: 0.5rem; height: 0.5rem; border: solid #4b5563; border-width: 0 2px 2px 0; transform: rotate(-45deg); }
      details[open] > summary::before { transform: rotate(45deg); }
      summary:focus-visible { outline: 2px solid #1e40af; outline-offset: 2px; }
      summary .badge { margin-left: auto; }
      details p { padding: 0 0.25rem 0.75rem 1.75rem; }
      .badge { padding: 0.125rem 0.625rem; border-radius: 1rem; background: #dbeafe; color: #1e40af; font-size: 0.875rem; font-weight: 600; }
      .badge--warn { background: #fef3c7; color: #78350f; }
      .badge--error { background: #fee2e2; color: #991b1b; }
    `;

/** Says how many of the services are up, as in "1 of 3 services is up". */
export function summarise(services: Pick<Service, "status">[]): string {
  const up = services.filter(({ status }) => status === "Up").length;
  return `${up} of ${services.length} services ${up === 1 ? "is" : "are"} up`;
}

function renderService({ name, status, detail }: Service): string {
  return `
        <li>
          <details>
            <summary><span>${name}</span> ${renderBadge(status, TONES[status])}</summary>
            <p>${detail}</p>
          </details>
        </li>`;
}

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
      <p>${summarise(SERVICES)}</p>
      <ul role="list">${SERVICES.map(renderService).join("")}
      </ul>
    </main>
  </body>
</html>
`;
}
