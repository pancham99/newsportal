import Link from "next/link";
import Breadcrumbs from "../ui/Breadcrumbs";
import AdSlot from "../ui/AdSlot";
import NewsRail from "./NewsRail";
import { LeadCard, StoryCard } from "./cards";

/**
 * Shared layout for category, state, search and "top news" pages:
 * heading, one lead story, a grid of the rest, and the right-hand rail.
 */
export default function ListingPage({
  title,
  description,
  crumbs,
  items = [],
  rail = {},
  emptyTitle = "अभी यहां कोई खबर उपलब्ध नहीं है।",
  emptyHint = "कृपया थोड़ी देर बाद देखें या दूसरे सेक्शन की ताज़ा खबरें पढ़ें।",
  children,
}) {
  const [lead, ...rest] = items;

  return (
    <div className="site-container pb-4">
      <Breadcrumbs items={crumbs} />

      <header className="mb-5 border-b-2 border-gray-200 pb-3">
        <h1 className="relative pl-3 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 rounded-full bg-brand-600" />
          {title}
        </h1>
        {description && <p className="mt-2 max-w-3xl text-[0.9375rem] text-ink-muted">{description}</p>}
      </header>

      {children}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          {items.length === 0 ? (
            <div className="card px-6 py-14 text-center">
              <p className="text-lg font-bold text-ink">{emptyTitle}</p>
              <p className="mt-2 text-sm text-ink-muted">{emptyHint}</p>
              <Link href="/" className="btn-brand mt-5">
                होम पेज पर जाएं
              </Link>
            </div>
          ) : (
            <>
              <LeadCard item={lead} priority />
              {rest.length > 0 && (
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {rest.map((item) => (
                    <li key={item.slug} className="flex">
                      <StoryCard item={item} as="h2" showSummary className="w-full" />
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
          <AdSlot className="mt-6" />
        </div>

        <NewsRail trending={rail.trending} latest={rail.latest} exclude={items} />
      </div>
    </div>
  );
}
