import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/ui/JsonLd";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import NewsImage from "../../../components/ui/NewsImage";
import SectionHeading from "../../../components/ui/SectionHeading";
import AdSlot from "../../../components/ui/AdSlot";
import ArticleBody from "../../../components/news/ArticleBody";
import ShareBar from "../../../components/news/ShareBar";
import NewsRail from "../../../components/news/NewsRail";
import CommentForm from "../../../components/CommentForm";
import { StoryCard } from "../../../components/news/cards";
import { getArticle, getRailData } from "../../../lib/api/news";
import { pageMetadata, newsArticleSchema, breadcrumbSchema } from "../../../lib/seo";
import {
  formatDateTime,
  toIso,
  stripHtml,
  truncate,
  wordCount,
  readingMinutes,
  safeDecode,
} from "../../../lib/format";
import {
  EDITORIAL_TEAM,
  absoluteUrl,
  newsPath,
  categoryPath,
  categoryLabel,
  searchPath,
} from "../../../config/site";

/** Plain-text summary used for the meta description and structured data. */
function describe(article, plainBody) {
  return truncate(article.summary || plainBody, 160);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { article } = await getArticle(safeDecode(slug));

  if (!article) {
    return { title: "खबर नहीं मिली", robots: { index: false, follow: true } };
  }

  return pageMetadata({
    title: article.title,
    description: describe(article, stripHtml(article.bodyHtml)),
    path: newsPath(article.slug),
    image: article.image,
    imageAlt: article.title,
    keywords: article.keywords.slice(0, 12),
    type: "article",
    article,
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const [{ article, related }, rail] = await Promise.all([
    getArticle(safeDecode(slug)),
    getRailData(),
  ]);

  // A missing story must be a real 404, not an empty page that gets indexed.
  if (!article) notFound();

  const plainBody = stripHtml(article.bodyHtml);
  const description = describe(article, plainBody);
  const url = absoluteUrl(newsPath(article.slug));
  const wasUpdated =
    article.updatedAt &&
    article.publishedAt &&
    new Date(article.updatedAt) - new Date(article.publishedAt) > 5 * 60 * 1000;

  const crumbs = [
    article.category && { name: categoryLabel(article.category), href: categoryPath(article.category) },
    { name: article.title },
  ].filter(Boolean);

  return (
    <div className="site-container pb-4">
      <JsonLd
        data={[
          newsArticleSchema(article, { description, words: wordCount(plainBody) }),
          breadcrumbSchema([
            article.category && { name: categoryLabel(article.category), path: categoryPath(article.category) },
            { name: article.title, path: newsPath(article.slug) },
          ].filter(Boolean)),
        ]}
      />

      <Breadcrumbs items={crumbs} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <article className="card overflow-hidden">
            <header className="px-4 pt-5 sm:px-7 sm:pt-7">
              {article.category && (
                <Link
                  href={categoryPath(article.category)}
                  className="inline-block rounded bg-brand-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-brand-700"
                >
                  {categoryLabel(article.category)}
                </Link>
              )}

              <h1 className="mt-3 text-[1.625rem] font-extrabold leading-snug text-ink sm:text-4xl sm:leading-tight">
                {article.title}
              </h1>

              {article.summary && (
                <p className="article-summary mt-3 text-lg leading-relaxed text-ink-soft">{article.summary}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-gray-100 py-3">
                <div className="text-sm text-ink-muted">
                  <p className="font-bold text-ink">{article.writerName || EDITORIAL_TEAM}</p>
                  <p className="mt-0.5 flex flex-wrap gap-x-2">
                    {article.publishedAt && (
                      <time dateTime={toIso(article.publishedAt)}>{formatDateTime(article.publishedAt)}</time>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{readingMinutes(plainBody)} मिनट में पढ़ें</span>
                  </p>
                  {wasUpdated && (
                    <p className="mt-0.5">
                      अपडेट: <time dateTime={toIso(article.updatedAt)}>{formatDateTime(article.updatedAt)}</time>
                    </p>
                  )}
                </div>
                <ShareBar url={url} title={article.title} />
              </div>
            </header>

            {article.image && (
              <figure className="mt-5 sm:px-7">
                <NewsImage
                  src={article.image}
                  alt={article.title}
                  width={1200}
                  priority
                  zoom={false}
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="sm:rounded-lg"
                />
              </figure>
            )}

            <div className="px-4 py-6 sm:px-7">
              <ArticleBody html={article.bodyHtml} />

              {article.keywords.length > 0 && (
                <div className="mt-8 border-t border-gray-100 pt-5">
                  <h2 className="kicker mb-3">संबंधित विषय</h2>
                  <ul className="flex flex-wrap gap-2">
                    {article.keywords.slice(0, 10).map((keyword) => (
                      <li key={keyword}>
                        <Link href={searchPath(keyword)} rel="nofollow" className="chip">
                          {keyword}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                <p className="text-sm font-bold text-ink">यह खबर शेयर करें</p>
                <ShareBar url={url} title={article.title} />
              </div>
            </div>
          </article>

          <AdSlot className="mt-6" />

          <section aria-label="प्रतिक्रिया" className="mt-6">
            <CommentForm news={{ _id: article.id }} />
          </section>

          {related.length > 0 && (
            <section aria-label="संबंधित खबरें" className="mt-8">
              <SectionHeading title="ये भी पढ़ें" />
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {related.slice(0, 6).map((item) => (
                  <li key={item.slug} className="flex">
                    <StoryCard item={item} showCategory={false} className="w-full" />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <NewsRail trending={rail.trending} latest={rail.latest} exclude={[article, ...related]} />
      </div>
    </div>
  );
}
