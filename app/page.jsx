import Link from "next/link";
import Image from "next/image";
import JsonLd from "../components/ui/JsonLd";
import SectionHeading from "../components/ui/SectionHeading";
import AdSlot from "../components/ui/AdSlot";
import BreakingTicker from "../components/news/BreakingTicker";
import VideoStrip from "../components/news/VideoStrip";
import { LeadCard, StoryCard, RowCard, RankedItem } from "../components/news/cards";
import { CategoryBlock, CompactCategoryBlock } from "../components/news/CategoryBlocks";
import { getHomePageData, uniqueBySlug } from "../lib/api/news";
import { pageMetadata, collectionSchema } from "../lib/seo";
import { getImageUrl } from "../utils/imageUrl";
import { SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, STATE_PAGES, statePath } from "../config/site";

/** How many category sections sit beside the rail before the video band. */
const FEATURED_CATEGORIES = 6;

export async function generateMetadata() {
  const { latest } = await getHomePageData();
  const lead = latest[0];

  return pageMetadata({
    title: SITE_TITLE,
    absoluteTitle: true,
    description: SITE_DESCRIPTION,
    path: "/",
    image: lead?.image,
    imageAlt: lead?.title,
    keywords: [
      "Top Briefing",
      "Hindi News",
      "हिंदी न्यूज़",
      "ताज़ा खबर",
      "ब्रेकिंग न्यूज़",
      "आज की खबर",
      "India News",
      "Breaking News in Hindi",
    ],
  });
}

function PromoBanner({ banners }) {
  const { desktop, mobile } = banners;
  if (!desktop && !mobile) return null;

  const picture = (banner, className, width) =>
    banner && (
      <div className={`relative overflow-hidden rounded-lg bg-gray-200 ${className}`}>
        <Image
          src={getImageUrl(banner.image, width)}
          alt={banner.title || ""}
          fill
          sizes={`${width}px`}
          className="object-cover"
        />
      </div>
    );

  return (
    <div className="mb-4">
      {picture(desktop || mobile, "hidden aspect-[6/1] md:block", 1240)}
      {picture(mobile || desktop, "aspect-[3/1] md:hidden", 800)}
    </div>
  );
}

export default async function HomePage() {
  const { latest, recent, breaking, trending, popular, byCategory, videos, banners } =
    await getHomePageData();

  // One pool of the newest stories, without repeats, feeds the whole top block.
  const pool = uniqueBySlug([...latest, ...recent]);
  const [lead, ...others] = pool;
  const secondary = others.slice(0, 2);
  const headlines = others.slice(2, 7);
  const topSlugs = [lead, ...secondary, ...headlines].filter(Boolean);

  const trendingItems = uniqueBySlug(trending, [lead, ...secondary]).slice(0, 5);
  const freshItems = uniqueBySlug([...others.slice(7), ...popular, ...breaking], topSlugs).slice(0, 8);
  const popularItems = uniqueBySlug(popular, [lead]).slice(0, 4);

  const categories = Object.entries(byCategory).map(([name, items]) => [
    name,
    uniqueBySlug(items, [lead, ...secondary]),
  ]);
  const featured = categories.slice(0, FEATURED_CATEGORIES);
  const compact = categories.slice(FEATURED_CATEGORIES);

  const tickerItems = breaking.length ? breaking : pool.slice(0, 8);

  return (
    <>
      <JsonLd
        data={collectionSchema({
          name: SITE_TITLE,
          description: SITE_DESCRIPTION,
          path: "",
          items: pool,
        })}
      />

      <div className="site-container pt-4">
        <h1 className="sr-only">{SITE_NAME}: ताज़ा हिंदी खबरें और ब्रेकिंग न्यूज़</h1>

        <PromoBanner banners={banners} />
        <BreakingTicker items={tickerItems} />

        {/* ── Top stories ── */}
        {lead ? (
          <section
            aria-label="मुख्य खबरें"
            className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_300px_300px]"
          >
            <div>
              <LeadCard item={lead} priority />
              {secondary.length > 0 && (
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {secondary.map((item) => (
                    <li key={item.slug} className="flex">
                      <StoryCard item={item} as="h2" className="w-full" sizes="(max-width: 640px) 100vw, 300px" />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {headlines.length > 0 && (
              <div className="card p-4 lg:col-start-2 xl:col-start-auto">
                <SectionHeading title="बड़ी खबरें" href="/topnews" />
                <ul className="flex flex-col divide-y divide-gray-100">
                  {headlines.map((item) => (
                    <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                      <RowCard item={item} showCategory />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {trendingItems.length > 0 && (
              <div className="rounded-lg bg-ink p-4 lg:col-span-2 xl:col-span-1">
                <SectionHeading title="ट्रेंडिंग" light />
                <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                  {trendingItems.map((item, index) => (
                    <li key={item.slug}>
                      <RankedItem item={item} rank={index + 1} light />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        ) : (
          <div className="card mt-4 px-6 py-14 text-center">
            <p className="text-lg font-bold">खबरें अभी लोड नहीं हो सकीं।</p>
            <p className="mt-2 text-sm text-ink-muted">कृपया कुछ देर बाद पेज दोबारा खोलें।</p>
          </div>
        )}

        <AdSlot format="horizontal" className="mt-6" />

        {/* ── More big stories (popular + breaking) ── */}
        {freshItems.length >= 4 && (
          <section aria-label="चर्चा में" className="mt-8">
            <SectionHeading title="चर्चा में" href="/topnews" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {freshItems.map((item) => (
                <li key={item.slug} className="flex">
                  <StoryCard item={item} className="w-full" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Category sections with rail ── */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col gap-10">
            {featured.map(([name, items]) => (
              <CategoryBlock key={name} category={name} items={items} />
            ))}
          </div>

          <aside className="flex flex-col gap-6">
            {popularItems.length > 0 && (
              <section className="card p-4">
                <SectionHeading title="सबसे ज़्यादा पढ़ी गईं" />
                <ul className="flex flex-col gap-4">
                  {popularItems.map((item) => (
                    <li key={item.slug}>
                      <RowCard item={item} showCategory />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <aside aria-label="विज्ञापन" className={`card min-w-0 overflow-hidden p-2 `}>
                <p className="mb-1 text-center text-[11px] uppercase tracking-wider text-gray-400">विज्ञापन</p>
                {/* <AdBanner adSlot={ADSENSE_SLOT} adFormat={format} /> */}

                <div
                  className={`adsense-wrapper flex w-full min-w-0 flex-col items-center justify-center overflow-hidden rounded-sm bg-gray-50/50 text-center `}
                >
                  <a
                    href="https://www.netmeds.com/?source_attribution=NMS-Email&utm_source=NMSCus-Email&utm_medium=EmailB&utm_campaign=PB30DEC26EMAIL"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label=""
                    className="ad-fade block w-full max-w-[420px] overflow-hidden rounded-md transition-opacity hover:opacity-90 active:opacity-80"
                  >
                    <Image
                      src="/netmadnewyer.png"
                      alt="netmadnewyer"
                      width="420"
                      height="420"
                      sizes="(max-width: 480px) 100vw, 420px"
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </a>

                </div>
              </aside>

            {/* <AdSlot format="rectangle" /> */}

            <section className="card p-4">
              <SectionHeading title="अपने राज्य की खबरें" />
              <ul className="flex flex-wrap gap-2">
                {STATE_PAGES.map((state) => (
                  <li key={state}>
                    <Link href={statePath(state)} className="chip">
                      {state}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <div className="lg:sticky lg:top-16">
              <AdSlot format="rectangle" />

              


            </div>
          </aside>
        </div>
      </div>

      {/* ── Video band ── */}
      {videos.length > 0 && (
        <section aria-label="वीडियो" className="mt-10 bg-ink py-8">
          <div className="site-container">
            <SectionHeading title="वीडियो" light />
            <VideoStrip videos={videos.slice(0, 4)} />
          </div>
        </section>
      )}

      {/* ── Remaining categories ── */}
      {compact.length > 0 && (
        <div className="site-container mt-10">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {compact.map(([name, items]) => (
              <CompactCategoryBlock key={name} category={name} items={items} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
