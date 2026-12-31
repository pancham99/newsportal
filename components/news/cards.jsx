import Link from "next/link";
import NewsImage from "../ui/NewsImage";
import { newsPath, categoryLabel } from "../../config/site";
import { timeAgo, toIso } from "../../lib/format";

/**
 * The card vocabulary used across the site. Each card is one link wrapping the
 * image and headline, so the whole card is a single, large tap target.
 * `as` sets the heading level of the headline.
 */

function Meta({ item, showCategory = false, className = "" }) {
  const when = timeAgo(item.publishedAt);
  if (!when && !(showCategory && item.category)) return null;
  return (
    <p className={`meta flex flex-wrap items-center gap-x-2 ${className}`}>
      {showCategory && item.category && (
        <span className="font-bold text-brand-600">{categoryLabel(item.category)}</span>
      )}
      {when && <time dateTime={toIso(item.publishedAt)}>{when}</time>}
    </p>
  );
}

/** Large lead story: big image with the headline over a dark gradient. */
export function LeadCard({ item, as: Tag = "h2", priority = false, className = "" }) {
  return (
    <Link href={newsPath(item.slug)} className={`group relative block overflow-hidden rounded-lg ${className}`}>
      <NewsImage
        src={item.image}
        alt={item.title}
        width={800}
        ratio="aspect-[4/3] sm:aspect-video"
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 620px"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-4 pt-16 sm:p-5 sm:pt-24">
        {item.category && (
          <span className="mb-2 inline-block rounded bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">
            {categoryLabel(item.category)}
          </span>
        )}
        <Tag className="text-xl font-extrabold leading-snug text-white group-hover:underline sm:text-[1.75rem] sm:leading-tight">
          {item.title}
        </Tag>
        {item.summary && (
          <p className="mt-2 hidden text-sm leading-relaxed text-white/85 line-clamp-2 sm:block">
            {item.summary}
          </p>
        )}
        <time dateTime={toIso(item.publishedAt)} className="mt-2 block text-xs text-white/70">
          {timeAgo(item.publishedAt)}
        </time>
      </div>
    </Link>
  );
}

/** Image on top, headline below. The default card for grids. */
export function StoryCard({
  item,
  as: Tag = "h3",
  showCategory = true,
  showSummary = false,
  imageWidth = 400,
  sizes = "(max-width: 640px) 100vw, 300px",
  className = "",
}) {
  return (
    <Link href={newsPath(item.slug)} className={`group card flex flex-col overflow-hidden ${className}`}>
      <NewsImage src={item.image} alt={item.title} width={imageWidth} sizes={sizes} />
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Tag className="headline text-base line-clamp-3">{item.title}</Tag>
        {showSummary && item.summary && (
          <p className="text-sm leading-relaxed text-ink-muted line-clamp-2">{item.summary}</p>
        )}
        <Meta item={item} showCategory={showCategory} className="mt-auto pt-1" />
      </div>
    </Link>
  );
}

/** Small thumbnail beside the headline. Used in lists and rails. */
export function RowCard({ item, as: Tag = "h3", showCategory = false, className = "" }) {
  return (
    <Link href={newsPath(item.slug)} className={`group flex gap-3 ${className}`}>
      <NewsImage
        src={item.image}
        alt={item.title}
        width={240}
        ratio="standard"
        sizes="112px"
        className="w-28 shrink-0 rounded-md"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Tag className="headline text-[0.9375rem] line-clamp-3">{item.title}</Tag>
        <Meta item={item} showCategory={showCategory} />
      </div>
    </Link>
  );
}

/** Text-only headline with a rank number. Used for trending lists. */
export function RankedItem({ item, rank, as: Tag = "h3", light = false }) {
  return (
    <Link href={newsPath(item.slug)} className="group flex items-start gap-3">
      <span
        aria-hidden="true"
        className={`w-7 shrink-0 text-3xl font-extrabold leading-none ${
          light ? "text-white/30" : "text-brand-600/40"
        } transition-colors group-hover:text-brand-600`}
      >
        {rank}
      </span>
      <div className="min-w-0 flex-1">
        <Tag
          className={`text-[0.9375rem] font-bold leading-snug line-clamp-3 transition-colors ${
            light ? "text-white group-hover:text-brand-100" : "text-ink group-hover:text-brand-600"
          }`}
        >
          {item.title}
        </Tag>
        <Meta item={item} showCategory className={`mt-1 ${light ? "!text-white/60" : ""}`} />
      </div>
    </Link>
  );
}

/** Text-only headline with a bullet. Used for dense "more headlines" lists. */
export function BulletItem({ item, as: Tag = "h3" }) {
  return (
    <Link href={newsPath(item.slug)} className="group flex items-start gap-2.5">
      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
      <Tag className="headline text-[0.9375rem] line-clamp-2">{item.title}</Tag>
    </Link>
  );
}
