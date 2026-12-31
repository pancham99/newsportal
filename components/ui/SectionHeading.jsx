import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

/**
 * Section title with the red marker bar and an optional "see all" link.
 * `as` sets the heading level so each page keeps a sensible outline.
 */
export default function SectionHeading({ title, href, as: Tag = "h2", light = false, className = "" }) {
  const titleClass = `text-xl font-extrabold leading-none sm:text-[1.375rem] ${
    light ? "text-white" : "text-ink"
  }`;

  return (
    <div
      className={`mb-4 flex items-center justify-between gap-3 border-b-2 pb-2 ${
        light ? "border-white/15" : "border-gray-200"
      } ${className}`}
    >
      <Tag className={`relative pl-3 ${titleClass}`}>
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-full bg-brand-600" />
        {href ? (
          <Link href={href} className="hover:text-brand-600">
            {title}
          </Link>
        ) : (
          title
        )}
      </Tag>

      {href && (
        <Link
          href={href}
          aria-label={`${title} की सभी खबरें`}
          className={`flex shrink-0 items-center gap-0.5 text-sm font-bold ${
            light ? "text-white/80 hover:text-white" : "text-brand-600 hover:text-brand-700"
          }`}
        >
          और देखें <FiChevronRight aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
