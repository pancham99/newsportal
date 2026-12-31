import { getSitemapNews, getCategories, getStateNews } from "../lib/api/news";
import { isValidSitemapSlug } from "../utils/sitemapHelpers";
import {
  STATIC_SITEMAP_PAGES,
  STATE_PAGES,
  absoluteUrl,
  newsPath,
  categoryPath,
  statePath,
} from "../config/site";

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();
  const [news, categories, stateNews] = await Promise.all([
    getSitemapNews(),
    getCategories(),
    Promise.all(STATE_PAGES.map((state) => getStateNews(state))),
  ]);

  const staticEntries = STATIC_SITEMAP_PAGES.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const categoryEntries = categories
    .filter((category) => category.count > 0)
    .map((category) => ({
      url: absoluteUrl(categoryPath(category.name)),
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.8,
    }));

  // Only list state pages that actually have stories (empty ones are noindex).
  const stateEntries = STATE_PAGES.filter((_, index) => stateNews[index].length > 0).map((state) => ({
    url: absoluteUrl(statePath(state)),
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const seen = new Set();
  const newsEntries = [];
  for (const item of news) {
    const slug = String(item?.slug || "").trim();
    if (!isValidSitemapSlug(slug) || seen.has(slug)) continue;
    seen.add(slug);

    const modified = item?.updatedAt ? new Date(item.updatedAt) : now;
    newsEntries.push({
      url: absoluteUrl(newsPath(slug)),
      lastModified: Number.isNaN(modified.getTime()) ? now : modified,
      changeFrequency: "daily",
      priority: 0.7,
    });
  }

  return [...staticEntries, ...categoryEntries, ...stateEntries, ...newsEntries];
}
