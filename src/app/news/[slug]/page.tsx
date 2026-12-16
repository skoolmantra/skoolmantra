import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEWS_ITEMS, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return NEWS_ITEMS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(NEWS_ITEMS, slug);
  if (!item) return { title: "News Not Found — SkoolMantra" };
  return {
    title: `${item.title} — News | SkoolMantra`,
    description: item.summary,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(NEWS_ITEMS, slug);
  if (!item) notFound();

  const related = NEWS_ITEMS.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/news"
      backLabel="All News"
      related={related}
      basePath="/news"
    />
  );
}
