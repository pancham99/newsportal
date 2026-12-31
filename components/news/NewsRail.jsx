import SectionHeading from "../ui/SectionHeading";
import AdSlot from "../ui/AdSlot";
import { RankedItem, RowCard } from "./cards";
import { uniqueBySlug } from "../../lib/api/news";

/**
 * Right-hand column for article and listing pages: trending list, an ad and
 * the latest stories. `exclude` holds slugs already shown in the main column.
 */
export default function NewsRail({ trending = [], latest = [], exclude = [] }) {
  const trendingItems = uniqueBySlug(trending, exclude).slice(0, 5);
  const latestItems = uniqueBySlug(latest, [...exclude, ...trendingItems]).slice(0, 5);

  return (
    <aside className="flex flex-col gap-6">
      {trendingItems.length > 0 && (
        <section className="card p-4">
          <SectionHeading title="ट्रेंडिंग" />
          <ol className="flex flex-col gap-4">
            {trendingItems.map((item, index) => (
              <li key={item.slug}>
                <RankedItem item={item} rank={index + 1} />
              </li>
            ))}
          </ol>
        </section>
      )}

      <AdSlot format="rectangle" />

      {latestItems.length > 0 && (
        <section className="card p-4">
          <SectionHeading title="ताज़ा खबरें" href="/topnews" />
          <ul className="flex flex-col gap-4">
            {latestItems.map((item) => (
              <li key={item.slug}>
                <RowCard item={item} showCategory />
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}
