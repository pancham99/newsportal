import Link from "next/link";
import SectionHeading from "../components/ui/SectionHeading";
import { StoryCard } from "../components/news/cards";
import { getLatestNews } from "../lib/api/news";

export const metadata = {
  title: "पेज नहीं मिला",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const latest = await getLatestNews();

  return (
    <div className="site-container py-10">
      <div className="card px-6 py-12 text-center">
        <p className="text-6xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-ink">यह पेज नहीं मिला</h1>
        <p className="mx-auto mt-2 max-w-md text-ink-muted">
          हो सकता है यह खबर हटा दी गई हो या लिंक गलत हो। नीचे ताज़ा खबरें पढ़ें या खोज कर देखें।
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-brand">
            होम पेज पर जाएं
          </Link>
          <Link href="/search" className="chip !px-4 !py-2 font-bold">
            खबरें खोजें
          </Link>
        </div>
      </div>

      {latest.length > 0 && (
        <section className="mt-10">
          <SectionHeading title="ताज़ा खबरें" href="/topnews" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {latest.slice(0, 4).map((item) => (
              <li key={item.slug} className="flex">
                <StoryCard item={item} as="h3" className="w-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
