import {
  SITE_URL,
  SITE_NAME,
  SITE_LOCALE,
  SITE_DESCRIPTION,
  EDITORIAL_TEAM,
  TWITTER_HANDLE,
  LOGO_URL,
  LOGO_SIZE,
  SOCIAL_LINKS,
  CONTACT_EMAIL,
  absoluteUrl,
  newsPath,
} from "../config/site";
import { getImageUrl } from "../utils/imageUrl";
import { toIso } from "./format";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const GOOGLE_BOT = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
};

/** Absolute, https, social-card sized image URL (falls back to the logo). */
export function socialImage(image) {
  return image ? getImageUrl(image, 1200) : LOGO_URL;
}

/**
 * Builds the Next.js metadata object for a page.
 *
 * `title` is the page's own title — the root layout appends " | Top Briefing".
 * Pass `absoluteTitle` to use the title exactly as given.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description = SITE_DESCRIPTION,
  path = "/",
  image,
  imageAlt,
  keywords,
  type = "website",
  index = true,
  article,
}) {
  const url = absoluteUrl(path === "/" ? "" : path) || SITE_URL;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = socialImage(image);
  const images = [
    image
      ? { url: imageUrl, width: 1200, height: 675, alt: imageAlt || title }
      : { url: imageUrl, width: LOGO_SIZE, height: LOGO_SIZE, alt: SITE_NAME },
  ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, googleBot: GOOGLE_BOT }
      : { index: false, follow: true },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images,
      ...(article
        ? {
            publishedTime: toIso(article.publishedAt),
            modifiedTime: toIso(article.updatedAt || article.publishedAt),
            authors: [article.writerName || EDITORIAL_TEAM],
            section: article.category || undefined,
            tags: article.keywords || [],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

/* ── JSON-LD builders ────────────────────────────────────── */

const publisher = () => ({
  "@type": "NewsMediaOrganization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL, width: LOGO_SIZE, height: LOGO_SIZE },
});

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    ...publisher(),
    alternateName: ["TopBriefing", "topbriefing.in"],
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAIL,
    foundingDate: "2023",
    inLanguage: "hi-IN",
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: "TopBriefing",
    url: SITE_URL,
    inLanguage: "hi-IN",
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

/** `crumbs`: `{ name, path }[]` after Home; the last one is the current page. */
export function breadcrumbSchema(crumbs) {
  const items = [{ name: "होम", path: "" }, ...crumbs.filter((c) => c?.name)];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function newsArticleSchema(article, { description, words }) {
  const url = absoluteUrl(newsPath(article.slug));
  const image = article.image
    ? [getImageUrl(article.image, 1200), getImageUrl(article.image, 800)]
    : [LOGO_URL];

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: article.title.slice(0, 110),
    description,
    image,
    datePublished: toIso(article.publishedAt),
    dateModified: toIso(article.updatedAt || article.publishedAt),
    author: [
      {
        "@type": article.writerName ? "Person" : "Organization",
        name: article.writerName || EDITORIAL_TEAM,
        url: SITE_URL,
      },
    ],
    publisher: publisher(),
    isPartOf: { "@id": WEBSITE_ID },
    articleSection: article.category || undefined,
    keywords: article.keywords?.length ? article.keywords.join(", ") : undefined,
    wordCount: words || undefined,
    inLanguage: "hi-IN",
    isAccessibleForFree: true,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-summary"],
    },
  };
}

/** CollectionPage + ItemList for category, state and "top news" listings. */
export function collectionSchema({ name, description, path, items }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "hi-IN",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.slice(0, 20).map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(newsPath(item.slug)),
        name: item.title,
      })),
    },
  };
}
