/** Escapes `&` first, so the entities added after it are not escaped again. */
function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * A small piece of UI: a status badge rendered as an HTML string. The label is HTML-escaped.
 * A `"warn"` badge carries `role="status"` so assistive tech announces it.
 */
export function renderBadge(label: string, tone: "info" | "warn" = "info"): string {
  const attributes = tone === "warn" ? 'class="badge badge--warn" role="status"' : 'class="badge"';
  return `<span ${attributes}>${escapeHtml(label)}</span>`;
}
