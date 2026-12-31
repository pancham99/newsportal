/**
 * Date and text formatting. All dates are shown in Indian Standard Time
 * regardless of where the server runs.
 */
const TIME_ZONE = "Asia/Kolkata";

const dateFormatter = new Intl.DateTimeFormat("hi-IN", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const weekdayFormatter = new Intl.DateTimeFormat("hi-IN", {
  timeZone: TIME_ZONE,
  weekday: "long",
});

function toDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "31 दिसंबर 2026" */
export function formatDate(value) {
  const date = toDate(value);
  return date ? dateFormatter.format(date) : "";
}

/** "31 दिसंबर 2026, 07:44 PM IST" */
export function formatDateTime(value) {
  const date = toDate(value);
  if (!date) return "";
  return `${dateFormatter.format(date)}, ${timeFormatter.format(date).toUpperCase()} IST`;
}

/** "गुरुवार, 31 दिसंबर 2026" */
export function formatToday(value = new Date()) {
  const date = toDate(value);
  return date ? `${weekdayFormatter.format(date)}, ${dateFormatter.format(date)}` : "";
}

/** "5 मिनट पहले" for the last day, otherwise the plain date. */
export function timeAgo(value, now = Date.now()) {
  const date = toDate(value);
  if (!date) return "";
  const minutes = Math.floor((now - date.getTime()) / 60000);
  if (minutes < 1) return "अभी-अभी";
  if (minutes < 60) return `${minutes} मिनट पहले`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} घंटे पहले`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} दिन पहले`;
  return formatDate(date);
}

export function toIso(value) {
  const date = toDate(value);
  return date ? date.toISOString() : undefined;
}

/* ── Text ────────────────────────────────────────────────── */

const ENTITIES = { "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

export function stripHtml(html) {
  return String(html || "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
}

/** Cuts on a word boundary and adds an ellipsis only when something was removed. */
export function truncate(text, max = 155) {
  const clean = String(text || "").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export function wordCount(text) {
  return String(text || "").split(/\s+/).filter(Boolean).length;
}

/** Minutes to read, assuming ~200 words a minute; never less than 1. */
export function readingMinutes(text) {
  return Math.max(1, Math.round(wordCount(text) / 200));
}

/** Decodes a route param that may or may not arrive percent-encoded. */
export function safeDecode(value) {
  try {
    return decodeURIComponent(String(value || ""));
  } catch {
    return String(value || "");
  }
}
