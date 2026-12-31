import "server-only";
import { apiGet, REVALIDATE } from "./server";
import { ENDPOINTS } from "./endpoints";
import { CATEGORY_ORDER, HIDDEN_CATEGORIES } from "../../config/site";

/* ── Normalisers ─────────────────────────────────────────── */

const list = (value) => (Array.isArray(value) ? value : []);

/**
 * The slim shape every card on the site renders. Feeds such as "recent" and
 * "popular" ship the full article HTML with every item; dropping it here keeps
 * that weight out of the page payload.
 */
export function toCard(item) {
  if (!item || !item.slug || !item.title) return null;
  return {
    id: String(item._id || item.slug),
    slug: String(item.slug).trim(),
    title: String(item.title).trim(),
    image: item.image || "",
    category: item.category || "",
    writerName: (item.writerName || "").replace(/\s+/g, " ").trim(),
    summary: item.shortDescription || "",
    publishedAt: item.createdAt || item.date || null,
  };
}

const toCards = (items) => list(items).map(toCard).filter(Boolean);

/** Removes repeats (by slug) while keeping first-seen order. */
export function uniqueBySlug(items, exclude = []) {
  const seen = new Set(exclude.map((item) => (typeof item === "string" ? item : item?.slug)));
  return items.filter((item) => {
    if (!item || seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

const byNewest = (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);

function sortCategories(names) {
  const rank = (name) => {
    const index = CATEGORY_ORDER.indexOf(name);
    return index === -1 ? CATEGORY_ORDER.length : index;
  };
  return [...names].sort((a, b) => rank(a) - rank(b));
}

/* ── Feeds ───────────────────────────────────────────────── */

export async function getLatestNews() {
  const data = await apiGet(ENDPOINTS.news.latest, REVALIDATE.feed);
  return toCards(data?.latestNews);
}

export async function getRecentNews() {
  const data = await apiGet(ENDPOINTS.news.recent, REVALIDATE.feed);
  return toCards(data?.recentNews);
}

export async function getPopularNews() {
  const data = await apiGet(ENDPOINTS.news.popular, REVALIDATE.listing);
  return toCards(data?.popularNews);
}

export async function getBreakingNews() {
  const data = await apiGet(ENDPOINTS.news.breaking, REVALIDATE.feed);
  return toCards(data?.news);
}

export async function getTrendingNews() {
  const data = await apiGet(ENDPOINTS.news.trending, REVALIDATE.feed);
  return toCards(data?.news);
}

/** `{ [category]: Card[] }`, categories in navigation order. */
export async function getNewsByCategoryMap() {
  const data = await apiGet(ENDPOINTS.news.grouped, REVALIDATE.listing);
  const grouped = data?.news && typeof data.news === "object" ? data.news : {};
  const result = {};
  for (const name of sortCategories(Object.keys(grouped))) {
    if (HIDDEN_CATEGORIES.includes(name)) continue;
    const cards = toCards(grouped[name]);
    if (cards.length) result[name] = cards;
  }
  return result;
}

/* ── Taxonomy ────────────────────────────────────────────── */

/** `{ name, count }[]` in navigation order, without placeholder categories. */
export async function getCategories() {
  const data = await apiGet(ENDPOINTS.categories, REVALIDATE.taxonomy);
  const categories = list(data?.categories)
    .filter((c) => c?.category && !HIDDEN_CATEGORIES.includes(c.category))
    .map((c) => ({ name: c.category, count: Number(c.count) || 0 }));
  const order = sortCategories(categories.map((c) => c.name));
  return order.map((name) => categories.find((c) => c.name === name));
}

/* ── Listings ────────────────────────────────────────────── */

/**
 * Stories for one category, newest first.
 *
 * The backend has no paginated "by category" route yet, so this
 * combines the grouped feed with every other feed, filtered to the category.
 * When such a route exists, this function is the only thing that has to change.
 */
export async function getCategoryNews(category) {
  const [grouped, latest, recent, popular, trending, breaking] = await Promise.all([
    getNewsByCategoryMap(),
    getLatestNews(),
    getRecentNews(),
    getPopularNews(),
    getTrendingNews(),
    getBreakingNews(),
  ]);
  const others = [...latest, ...recent, ...trending, ...breaking, ...popular].filter(
    (item) => item.category === category
  );
  return uniqueBySlug([...(grouped[category] || []), ...others]).sort(byNewest);
}

export async function getStateNews(state) {
  const data = await apiGet(ENDPOINTS.news.byState(state), REVALIDATE.listing);
  return toCards(data?.news).sort(byNewest);
}

export async function searchNews(query, limit = 30) {
  const q = String(query || "").trim();
  if (!q) return [];
  const data = await apiGet(ENDPOINTS.news.search(q), REVALIDATE.feed);
  return uniqueBySlug(toCards(data?.news)).sort(byNewest).slice(0, limit);
}

/* ── Single article ──────────────────────────────────────── */

/** `{ article, related }`; `article` is null when the slug does not exist. */
export async function getArticle(slug) {
  const data = await apiGet(ENDPOINTS.news.details(slug), REVALIDATE.article);
  const news = data?.news;
  if (!news || !news.title) return { article: null, related: [] };

  return {
    article: {
      id: String(news._id || ""),
      slug: String(news.slug || slug).trim(),
      title: String(news.title).trim(),
      image: news.image || "",
      category: news.category || "",
      writerName: (news.writerName || "").replace(/\s+/g, " ").trim(),
      summary: news.shortDescription || news.metaDescription || "",
      bodyHtml: news.description || "",
      keywords: list(news.keywords).filter(Boolean),
      publishedAt: news.createdAt || news.date || null,
      updatedAt: news.updatedAt || news.createdAt || news.date || null,
    },
    related: toCards(data?.relatedNews).filter((item) => item.slug !== news.slug),
  };
}

/* ── Media ───────────────────────────────────────────────── */

function youtubeId(url) {
  const match = String(url || "").match(
    /(?:youtube\.com\/(?:embed\/|shorts\/|watch\?v=)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : null;
}

/** `{ id, title, videoId }[]` — only videos with a usable YouTube id. */
export async function getYoutubeVideos() {
  const data = await apiGet(ENDPOINTS.media.youtube, REVALIDATE.listing);
  return list(data?.data)
    .map((video) => ({
      id: String(video._id || video.videoUrl),
      title: video.title || "",
      videoId: youtubeId(video.videoUrl),
    }))
    .filter((video) => video.videoId);
}

/** Active promotional banners as `{ desktop, mobile }` (either may be null). */
export async function getBanners() {
  const data = await apiGet(ENDPOINTS.media.banners, REVALIDATE.listing);
  const banners = list(data?.banners).filter((b) => b?.image && b.status !== "inactive");
  return {
    desktop: banners.find((b) => b.device === "desktop") || null,
    mobile: banners.find((b) => b.device === "mobile") || null,
  };
}

/* ── Sitemap ─────────────────────────────────────────────── */

export async function getSitemapNews() {
  const data = await apiGet(ENDPOINTS.news.sitemap, REVALIDATE.sitemap);
  return list(data?.news);
}

/* ── Page-level bundles ──────────────────────────────────── */

/** Everything the home page needs, fetched in parallel. */
export async function getHomePageData() {
  const [latest, recent, breaking, trending, popular, byCategory, videos, banners] =
    await Promise.all([
      getLatestNews(),
      getRecentNews(),
      getBreakingNews(),
      getTrendingNews(),
      getPopularNews(),
      getNewsByCategoryMap(),
      getYoutubeVideos(),
      getBanners(),
    ]);
  return { latest, recent, breaking, trending, popular, byCategory, videos, banners };
}

/** Stories for the right-hand rail shown on article and listing pages. */
export async function getRailData() {
  const [trending, latest] = await Promise.all([getTrendingNews(), getLatestNews()]);
  return { trending, latest };
}
