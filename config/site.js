/**
 * Single source of truth for site identity, navigation and URLs.
 * Every canonical URL, JSON-LD block, sitemap and feed is built from SITE_URL,
 * so the host can never drift between "www" and non-"www" again.
 */
export const SITE_URL = (
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://www.topbriefing.in"
).replace(/\/$/, "");

export const SITE_NAME = "Top Briefing";
export const SITE_TITLE = "Top Briefing - ताज़ा हिंदी खबरें, ब्रेकिंग न्यूज़ और लाइव अपडेट";
export const SITE_DESCRIPTION =
  "Top Briefing पर पढ़ें ताज़ा हिंदी खबरें, ब्रेकिंग न्यूज़, भारत, दुनिया, राजनीति, खेल, मनोरंजन, बिज़नेस और टेक की लाइव अपडेट।";
export const SITE_LOCALE = "hi_IN";
export const SITE_LANGUAGE = "hi";
export const EDITORIAL_TEAM = "Top Briefing Editorial Team";
export const CONTACT_EMAIL = "contact@topbriefing.in";
export const TWITTER_HANDLE = "@topbriefing";

export const LOGO_PATH = "/topbrefing-mobile.png";
export const LOGO_URL = `${SITE_URL}${LOGO_PATH}`;
export const LOGO_SIZE = 500;

export const ADSENSE_CLIENT = "ca-pub-8439565499673815";
export const ADSENSE_SLOT = "8002892607";

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/people/Top-Briefing/61552965021716/" },
  { name: "Instagram", href: "https://www.instagram.com/topbriefing/" },
  { name: "YouTube", href: "https://www.youtube.com/results?search_query=topbriefing" },
  { name: "X", href: "https://x.com/topbriefing" },
];

/** Preferred order of categories in the navigation and on the home page. */
export const CATEGORY_ORDER = [
  "राष्ट्रीय",
  "राजनीति",
  "अंतरराष्ट्रीय",
  "खेल",
  "मनोरंजन",
  "बाज़ार",
  "प्रौद्योगिकी",
  "शिक्षा",
  "स्वास्थ्य",
  "लाइफस्टाइल",
  "अपराध",
  "भक्ति",
  "राशि",
  "मौसम",
  "यात्रा",
];

/** Short, reader-friendly labels for categories whose stored name is long. */
export const CATEGORY_LABELS = {
  "राष्ट्रीय": "भारत",
  "अंतरराष्ट्रीय": "दुनिया",
  "बाज़ार": "बिज़नेस",
  "प्रौद्योगिकी": "टेक",
  "भक्ति": "धर्म",
  "राशि": "राशिफल",
};

/** Category names the API returns that are not real sections. */
export const HIDDEN_CATEGORIES = ["all", "ALL", "latest"];

export const STATE_PAGES = [
  "बिहार",
  "उत्तर प्रदेश",
  "दिल्ली",
  "मध्य प्रदेश",
  "राजस्थान",
  "महाराष्ट्र",
  "गुजरात",
  "कर्नाटक",
  "तमिलनाडु",
  "पश्चिम बंगाल",
];

export const COMPANY_LINKS = [
  { name: "हमारे बारे में", href: "/about" },
  { name: "संपर्क करें", href: "/contact" },
  { name: "हमारे लिए लिखें", href: "/WriteForUs" },
  { name: "प्राइवेसी पॉलिसी", href: "/privacy" },
  { name: "नियम और अस्वीकरण", href: "/terms" },
];

export const STATIC_SITEMAP_PAGES = [
  { path: "", changeFrequency: "hourly", priority: 1 },
  { path: "/topnews", changeFrequency: "hourly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  { path: "/WriteForUs", changeFrequency: "monthly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

/* ── URL helpers ─────────────────────────────────────────── */

export const categoryLabel = (category) => CATEGORY_LABELS[category] || category;

export const newsPath = (slug) => `/news/${encodeURIComponent(String(slug || "").trim())}`;
export const categoryPath = (category) => `/news/category/${encodeURIComponent(category)}`;
export const statePath = (state) => `/news/state/${encodeURIComponent(state)}`;
export const searchPath = (query) => `/search?q=${encodeURIComponent(query)}`;

export const absoluteUrl = (path = "") =>
  `${SITE_URL}${path && !path.startsWith("/") ? `/${path}` : path}`;
