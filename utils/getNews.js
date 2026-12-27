import { fetchApi } from "./api";

export async function getNews(slug) {
  const data = await fetchApi(`/api/news/details/${encodeURIComponent(slug)}`, 60);
  return data || { news: null, relatedNews: [] };
}
