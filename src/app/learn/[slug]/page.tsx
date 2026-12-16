import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEARN_GUIDES, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return LEARN_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(LEARN_GUIDES, slug);
  if (!item) return { title: "Guide Not Found — SkoolMantra" };
  return {
    title: `${item.title} — Learn | SkoolMantra`,
    description: item.summary,
  };
}

export default async function LearnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(LEARN_GUIDES, slug);
  if (!item) notFound();

  const related = LEARN_GUIDES.filter((g) => g.slug !== item.slug).slice(0, 3);

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/learn"
      backLabel="All Workflow Guides"
      related={related}
      basePath="/learn"
    />
  );
}
