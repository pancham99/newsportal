import { SITE_URL } from "../config/site";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Search results and the login screen are not content pages.
        disallow: ["/search", "/authPage"],
      },
    ],
    host: SITE_URL,
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-news.xml`],
  };
}
