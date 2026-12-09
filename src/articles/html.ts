const MARKERS = [
  "__SEO_TITLE__",
  "__SEO_DESCRIPTION__",
  "__SEO_CANONICAL__",
  "__SEO_TYPE__",
  "__SEO_ALTERNATES__",
  "__SEO_JSONLD__",
  "__SEO_IMAGE__",
  "__LANG_TR__",
  "__LANG_EN__",
] as const;

export function neutralizeMarkers(value: string): string {
  let next = value.replaceAll("\u0000", "");

  for (const marker of MARKERS) {
    if (next.includes(marker)) {
      next = next.replaceAll(marker, marker.toLowerCase());
    }
  }

  return next;
}

export function escapeHtml(value: string): string {
  return neutralizeMarkers(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}
