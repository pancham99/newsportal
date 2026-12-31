import "server-only";
import { cache } from "react";
import { base_api_url } from "../../config/config";

/** How long (seconds) each kind of data may be served from cache. */
export const REVALIDATE = {
  article: 60,
  feed: 120,
  listing: 300,
  taxonomy: 3600,
  sitemap: 3600,
};

const TIMEOUT_MS = 10000;

/**
 * GET for server components, route handlers and metadata.
 *
 * - Calls for the same path within one render share a single request (React cache).
 * - Next.js reuses the response for `revalidate` seconds across requests.
 * - Returns `null` on any failure, so callers render an empty state instead of crashing.
 *   A 404 is an expected answer ("no such article") and is not logged.
 */
export const apiGet = cache(async (path, revalidate = REVALIDATE.listing) => {
  try {
    const res = await fetch(`${base_api_url}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`[api] GET ${path} -> ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error(`[api] GET ${path} failed: ${error.message}`);
    return null;
  }
});
