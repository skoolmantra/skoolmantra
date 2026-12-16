import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WHATS_NEW_ITEMS, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return WHATS_NEW_ITEMS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(WHATS_NEW_ITEMS, slug);
  if (!item) return { title: "Update Not Found — SkoolMantra" };
  return {
    title: `${item.title} — What's New | SkoolMantra`,
    description: item.summary,
  };
}

export default async function WhatsNewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(WHATS_NEW_ITEMS, slug);
  if (!item) notFound();

  const related = WHATS_NEW_ITEMS.filter((w) => w.slug !== item.slug).slice(
    0,
    3
  );

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/whats-new"
      backLabel="All Product Highlights"
      related={related}
      basePath="/whats-new"
    />
  );
}
