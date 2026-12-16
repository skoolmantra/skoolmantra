import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(ARTICLES, slug);
  if (!item) return { title: "Article Not Found — SkoolMantra" };
  return {
    title: `${item.title} — Articles | SkoolMantra`,
    description: item.summary,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(ARTICLES, slug);
  if (!item) notFound();

  const related = ARTICLES.filter((a) => a.slug !== item.slug).slice(0, 3);

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/articles"
      backLabel="All Articles"
      related={related}
      basePath="/articles"
    />
  );
}
