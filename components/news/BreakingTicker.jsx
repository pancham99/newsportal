import Link from "next/link";
import { newsPath } from "../../config/site";

/**
 * Scrolling breaking-news strip. Pure CSS: every headline is a real link in
 * the server HTML, it pauses on hover/focus, and it stops moving for readers
 * who prefer reduced motion.
 */
export default function BreakingTicker({ items = [] }) {
  if (!items.length) return null;

  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item.slug} className="flex items-center whitespace-nowrap">
          <Link
            href={newsPath(item.slug)}
            tabIndex={hidden ? -1 : undefined}
            className="px-4 text-sm font-semibold text-ink hover:text-brand-600"
          >
            {item.title}
          </Link>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-600" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="ब्रेकिंग न्यूज़" className="card flex items-stretch overflow-hidden">
      <p className="flex shrink-0 items-center gap-2 bg-brand-600 px-3 text-sm font-extrabold text-white sm:px-4">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        ब्रेकिंग
      </p>
      <div className="ticker no-scrollbar min-w-0 flex-1 overflow-hidden py-2.5">
        <div className="ticker-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
