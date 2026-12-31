/**
 * Every backend route the site talks to, in one place.
 * Nothing outside lib/api should contain an "/api/..." string.
 */
const enc = encodeURIComponent;

export const ENDPOINTS = {
  news: {
    grouped: "/api/all/news", // { news: { [category]: Article[] } }
    latest: "/api/latest/news", // { latestNews: Article[] }
    recent: "/api/news/recent/news", // { recentNews: Article[] }
    popular: "/api/popular/news", // { popularNews: Article[] }
    breaking: "/api/breaking", // { news: Article[] }
    trending: "/api/trending", // { news: Article[] }
    sitemap: "/api/sitemap/news", // { news: { slug, updatedAt }[] }
    details: (slug) => `/api/news/details/${enc(slug)}`, // { news, relatedNews }
    byState: (state) => `/api/news/state/${enc(state)}`, // { news: Article[] }
    search: (query) => `/api/search/news?search=${enc(query)}`, // { news: Article[] }
    trackVisit: "/api/news/click",
  },
  categories: "/api/category/all", // { categories: { category, count }[] }
  media: {
    banners: "/api/banner/getall", // { banners: [] }
    videos: "/api/video/getall", // { data: [] }
    youtube: "/api/youtube/getall", // { data: { title, videoUrl }[] }
  },
  comments: {
    list: (newsId) => `/api/comment/get/${enc(newsId)}`,
    add: "/api/comment/add",
    remove: (commentId) => `/api/comment/delete/${enc(commentId)}`,
  },
  likes: {
    status: (newsId) => `/api/like/${enc(newsId)}`,
    toggle: "/api/like/toggle",
  },
  // The backend really does spell these routes "sing" and "sinup".
  user: {
    login: "/api/user/sing",
    signup: "/api/user/sinup",
  },
  subscriber: "/api/add/subscriber",
  fcmToken: "/api/fcm/save-token",
};
