import JsonLd from "../../components/ui/JsonLd";
import ListingPage from "../../components/news/ListingPage";
import {
  getBreakingNews,
  getLatestNews,
  getRecentNews,
  getPopularNews,
  getTrendingNews,
  uniqueBySlug,
} from "../../lib/api/news";
import { pageMetadata, breadcrumbSchema, collectionSchema } from "../../lib/seo";

const PATH = "/topnews";
const TITLE = "टॉप न्यूज़: आज की बड़ी खबरें";
const DESCRIPTION =
  "आज की सबसे बड़ी खबरें एक जगह — देश, दुनिया, राजनीति, खेल, मनोरंजन और बिज़नेस की ताज़ा ब्रेकिंग न्यूज़ और लाइव अपडेट हिंदी में।";

async function getTopNews() {
  const [latest, recent, breaking, popular, trending] = await Promise.all([
    getLatestNews(),
    getRecentNews(),
    getBreakingNews(),
    getPopularNews(),
    getTrendingNews(),
  ]);
  const items = uniqueBySlug([...latest, ...recent, ...breaking, ...popular]);
  return { items, rail: { trending, latest: [] } };
}

export async function generateMetadata() {
  const { items } = await getTopNews();
  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: items[0]?.image,
    imageAlt: TITLE,
    keywords: ["टॉप न्यूज़", "आज की बड़ी खबरें", "ब्रेकिंग न्यूज़", "ताज़ा खबर", "Top News Hindi"],
  });
}

export default async function TopNewsPage() {
  const { items, rail } = await getTopNews();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "टॉप न्यूज़", path: PATH }]),
          collectionSchema({ name: TITLE, description: DESCRIPTION, path: PATH, items }),
        ]}
      />
      <ListingPage
        title="आज की बड़ी खबरें"
        description={DESCRIPTION}
        crumbs={[{ name: "टॉप न्यूज़" }]}
        items={items}
        rail={rail}
      />
    </>
  );
}
