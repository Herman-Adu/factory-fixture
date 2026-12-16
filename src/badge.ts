/** A small piece of UI: a status badge rendered as an HTML string. */
export function renderBadge(label: string): string {
  return `<span class="badge">${label}</span>`;
}
