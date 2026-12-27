import { cache } from "react";
import { base_api_url } from "../config/config";

/**
 * Cached GET for server components. Calls for the same path within one render
 * share a single request, and Next.js reuses the response for `revalidate` seconds.
 * Returns null when the API fails, so callers can render their empty state.
 */
export const fetchApi = cache(async (path, revalidate = 300) => {
  try {
    const res = await fetch(`${base_api_url}${path}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`API ${path} failed:`, res.status);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error(`API ${path} failed:`, error.message);
    return null;
  }
});
