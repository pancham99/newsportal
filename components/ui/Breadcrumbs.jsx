import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

/** `items`: `{ name, href? }[]` after Home. The last item is the current page. */
export default function Breadcrumbs({ items = [] }) {
  const crumbs = items.filter((item) => item?.name);

  return (
    <nav aria-label="ब्रेडक्रंब" className="py-3 text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-ink-muted">
        <li>
          <Link href="/" className="flex items-center gap-1 font-medium text-brand-600 hover:underline">
            <FiHome aria-hidden="true" /> होम
          </Link>
        </li>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.name} className="flex min-w-0 items-center gap-1">
              <FiChevronRight aria-hidden="true" className="shrink-0 text-gray-400" />
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="font-medium text-brand-600 hover:underline">
                  {crumb.name}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="line-clamp-1">
                  {crumb.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
