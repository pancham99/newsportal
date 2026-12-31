import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../../components/ui/JsonLd";
import ListingPage from "../../../../components/news/ListingPage";
import { getStateNews, getRailData } from "../../../../lib/api/news";
import { pageMetadata, breadcrumbSchema, collectionSchema } from "../../../../lib/seo";
import { safeDecode } from "../../../../lib/format";
import { STATE_PAGES, statePath } from "../../../../config/site";

function texts(state) {
  return {
    title: `${state} समाचार: ${state} की ताज़ा खबरें`,
    heading: `${state} की ताज़ा खबरें`,
    description: `${state} की ताज़ा खबरें, ब्रेकिंग न्यूज़ और लाइव अपडेट हिंदी में। ${state} के हर ज़िले और शहर की बड़ी खबर Top Briefing पर पढ़ें।`,
  };
}

export async function generateMetadata({ params }) {
  const { state: raw } = await params;
  const state = safeDecode(raw);
  const { title, description } = texts(state);
  const items = await getStateNews(state);

  return pageMetadata({
    title,
    description,
    path: statePath(state),
    image: items[0]?.image,
    imageAlt: title,
    keywords: [state, `${state} समाचार`, `${state} न्यूज़`, `${state} की ताज़ा खबर`, "राज्य समाचार"],
    // Keep empty state pages out of the index until they have stories.
    index: items.length > 0,
  });
}

export default async function StatePage({ params }) {
  const { state: raw } = await params;
  const state = safeDecode(raw);

  const [items, rail] = await Promise.all([getStateNews(state), getRailData()]);
  if (!STATE_PAGES.includes(state) && items.length === 0) notFound();

  const { title, heading, description } = texts(state);
  const path = statePath(state);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: state, path }]),
          collectionSchema({ name: title, description, path, items }),
        ]}
      />
      <ListingPage
        title={heading}
        description={description}
        crumbs={[{ name: "राज्य" }, { name: state }]}
        items={items}
        rail={rail}
        emptyTitle={`${state} की कोई खबर अभी उपलब्ध नहीं है।`}
      >
        <nav aria-label="राज्य चुनें" className="mb-5">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {STATE_PAGES.map((name) => (
              <li key={name} className="shrink-0">
                <Link
                  href={statePath(name)}
                  aria-current={name === state ? "page" : undefined}
                  className={name === state ? "chip !border-brand-600 !bg-brand-600 !text-white" : "chip"}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </ListingPage>
    </>
  );
}
