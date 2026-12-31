import SectionHeading from "../ui/SectionHeading";
import { StoryCard, RowCard, BulletItem } from "./cards";
import { categoryLabel, categoryPath } from "../../config/site";

/** Wide block: one large story on the left, a list of smaller ones beside it. */
export function CategoryBlock({ category, items = [] }) {
  if (!items.length) return null;
  const [lead, ...rest] = items;

  return (
    <section aria-label={categoryLabel(category)}>
      <SectionHeading title={categoryLabel(category)} href={categoryPath(category)} />
      <div className="grid gap-4 md:grid-cols-2">
        <StoryCard
          item={lead}
          showCategory={false}
          showSummary
          imageWidth={640}
          sizes="(max-width: 768px) 100vw, 420px"
        />
        <ul className="flex flex-col gap-4">
          {rest.slice(0, 4).map((item) => (
            <li key={item.slug}>
              <RowCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Narrow block for multi-column rows: one thumbnail story, then headlines. */
export function CompactCategoryBlock({ category, items = [] }) {
  if (!items.length) return null;
  const [lead, ...rest] = items;

  return (
    <section aria-label={categoryLabel(category)} className="card p-4">
      <SectionHeading title={categoryLabel(category)} href={categoryPath(category)} />
      <RowCard item={lead} />
      {rest.length > 0 && (
        <ul className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
          {rest.slice(0, 3).map((item) => (
            <li key={item.slug}>
              <BulletItem item={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
