/**
 * Reject malformed slugs (single characters, character-by-character dash
 * segments, spaces, XML/URL unsafe characters) so they never reach a sitemap.
 */
export function isValidSitemapSlug(slug) {
  const trimmed = String(slug || "").trim();
  if (trimmed.length < 3) return false;

  if (/[&<>"'\s]/.test(trimmed)) return false;
  if (/[;:!?]/.test(trimmed)) return false;

  const segments = trimmed.split("-").filter(Boolean);
  if (segments.length >= 10) {
    const singleCharSegments = segments.filter((segment) => [...segment].length === 1).length;
    if (singleCharSegments / segments.length > 0.6) return false;
  }

  return true;
}

/** Escapes text for use inside XML elements and attributes. */
export function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
