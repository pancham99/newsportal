import ListingPage from "../../components/news/ListingPage";
import { searchNews, getRailData } from "../../lib/api/news";

/** Reads the query from `?q=` (and the old `?value=` links still work). */
async function readQuery(searchParams) {
  const params = await searchParams;
  const raw = params?.q ?? params?.value ?? "";
  return String(Array.isArray(raw) ? raw[0] : raw).trim().slice(0, 100);
}

export async function generateMetadata({ searchParams }) {
  const query = await readQuery(searchParams);
  return {
    title: query ? `"${query}" के लिए खोज परिणाम` : "खबरें खोजें",
    description: "Top Briefing पर अपनी पसंद की खबरें खोजें।",
    // Search results are endless thin variations — keep them out of the index.
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }) {
  const query = await readQuery(searchParams);
  const [items, rail] = await Promise.all([searchNews(query), getRailData()]);

  return (
    <ListingPage
      title={query ? `"${query}" के लिए खोज परिणाम` : "खबरें खोजें"}
      description={
        query
          ? items.length
            ? `${items.length} खबरें मिलीं।`
            : undefined
          : "ऊपर दिए सर्च बॉक्स में कोई शब्द लिखकर खबरें खोजें।"
      }
      crumbs={[{ name: "खोज" }]}
      items={items}
      rail={rail}
      emptyTitle={query ? `"${query}" से जुड़ी कोई खबर नहीं मिली।` : "आप क्या खोजना चाहते हैं?"}
      emptyHint={
        query
          ? "शब्द की वर्तनी जांचें या कोई दूसरा शब्द आज़माएं।"
          : "जैसे: चुनाव, क्रिकेट, शेयर बाज़ार, मौसम।"
      }
    />
  );
}
