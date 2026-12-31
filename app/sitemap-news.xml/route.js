import { getLatestNews, getRecentNews, uniqueBySlug } from "../../lib/api/news";
import { escapeXml, isValidSitemapSlug } from "../../utils/sitemapHelpers";
import { SITE_NAME, absoluteUrl, newsPath } from "../../config/site";
import { toIso } from "../../lib/format";

export const revalidate = 600;

/** Google News only accepts articles published in the last two days. */
const MAX_AGE_MS = 48 * 60 * 60 * 1000;

export async function GET() {
  const [latest, recent] = await Promise.all([getLatestNews(), getRecentNews()]);
  const cutoff = Date.now() - MAX_AGE_MS;

  const items = uniqueBySlug([...latest, ...recent]).filter((item) => {
    const published = new Date(item.publishedAt || 0).getTime();
    return isValidSitemapSlug(item.slug) && published >= cutoff;
  });

  const urls = items
    .map(
      (item) => `
  <url>
    <loc>${escapeXml(absoluteUrl(newsPath(item.slug)))}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(SITE_NAME)}</news:name>
        <news:language>hi</news:language>
      </news:publication>
      <news:publication_date>${toIso(item.publishedAt)}</news:publication_date>
      <news:title>${escapeXml(item.title)}</news:title>
    </news:news>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=600",
    },
  });
}
