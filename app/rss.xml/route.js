import { getLatestNews, getRecentNews, uniqueBySlug } from "../../lib/api/news";
import { escapeXml, isValidSitemapSlug } from "../../utils/sitemapHelpers";
import { getImageUrl } from "../../utils/imageUrl";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  EDITORIAL_TEAM,
  LOGO_URL,
  absoluteUrl,
  newsPath,
} from "../../config/site";

export const revalidate = 600;

export async function GET() {
  const [latest, recent] = await Promise.all([getLatestNews(), getRecentNews()]);
  const items = uniqueBySlug([...latest, ...recent])
    .filter((item) => isValidSitemapSlug(item.slug))
    .slice(0, 50);

  const itemsXml = items
    .map((item) => {
      const link = escapeXml(absoluteUrl(newsPath(item.slug)));
      const published = new Date(item.publishedAt || Date.now()).toUTCString();
      const image = item.image ? getImageUrl(item.image, 1200) : LOGO_URL;

      return `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${published}</pubDate>
      <description>${escapeXml(item.summary)}</description>
      ${item.category ? `<category>${escapeXml(item.category)}</category>` : ""}
      <dc:creator>${escapeXml(item.writerName || EDITORIAL_TEAM)}</dc:creator>
      <media:content url="${escapeXml(image)}" medium="image" />
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>hi</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <copyright>Copyright ${new Date().getFullYear()} ${escapeXml(SITE_NAME)}</copyright>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=600",
    },
  });
}
