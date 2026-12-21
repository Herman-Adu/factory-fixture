/** Escapes `&` first, so the entities added after it are not escaped again. */
function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const TONE_ATTRIBUTES = {
  info: 'class="badge"',
  warn: 'class="badge badge--warn" role="status"',
  error: 'class="badge badge--error" role="alert"',
};

/**
 * A small piece of UI: a status badge rendered as an HTML string. The label is HTML-escaped.
 * A `"warn"` badge carries `role="status"` so assistive tech announces it; an `"error"` badge
 * carries `role="alert"` so it is announced at once.
 */
export function renderBadge(label: string, tone: "info" | "warn" | "error" = "info"): string {
  return `<span ${TONE_ATTRIBUTES[tone]}>${escapeHtml(label)}</span>`;
}
