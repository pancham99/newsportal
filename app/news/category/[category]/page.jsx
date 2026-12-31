import { notFound } from "next/navigation";
import JsonLd from "../../../../components/ui/JsonLd";
import ListingPage from "../../../../components/news/ListingPage";
import { getCategories, getCategoryNews, getRailData } from "../../../../lib/api/news";
import { pageMetadata, breadcrumbSchema, collectionSchema } from "../../../../lib/seo";
import { safeDecode } from "../../../../lib/format";
import { categoryLabel, categoryPath } from "../../../../config/site";

function texts(category) {
  const label = categoryLabel(category);
  return {
    label,
    title: `${label} समाचार: ${label} की ताज़ा खबरें`,
    heading: `${label} की ताज़ा खबरें`,
    description: `${label} की ताज़ा खबरें, ब्रेकिंग न्यूज़ और लाइव अपडेट हिंदी में। ${category} से जुड़ी हर बड़ी खबर सबसे पहले Top Briefing पर पढ़ें।`,
  };
}

export async function generateMetadata({ params }) {
  const { category: raw } = await params;
  const category = safeDecode(raw);
  const [{ title, description, label }, items] = [texts(category), await getCategoryNews(category)];

  return pageMetadata({
    title,
    description,
    path: categoryPath(category),
    image: items[0]?.image,
    imageAlt: title,
    keywords: [label, category, `${label} समाचार`, `${label} न्यूज़`, `${label} की ताज़ा खबर`, "Hindi News"],
    // An empty section has nothing worth indexing.
    index: items.length > 0,
  });
}

export default async function CategoryPage({ params }) {
  const { category: raw } = await params;
  const category = safeDecode(raw);

  const [items, rail, categories] = await Promise.all([
    getCategoryNews(category),
    getRailData(),
    getCategories(),
  ]);

  // Unknown section with no stories: a real 404 instead of a thin page.
  // (If the category list itself failed to load, we don't guess.)
  const known = categories.length === 0 || categories.some((c) => c.name === category);
  if (!known && items.length === 0) notFound();

  const { title, heading, description, label } = texts(category);
  const path = categoryPath(category);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: label, path }]),
          collectionSchema({ name: title, description, path, items }),
        ]}
      />
      <ListingPage
        title={heading}
        description={description}
        crumbs={[{ name: label }]}
        items={items}
        rail={rail}
        emptyTitle={`${label} में अभी कोई नई खबर उपलब्ध नहीं है।`}
      />
    </>
  );
}
