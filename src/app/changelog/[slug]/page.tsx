import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHANGELOG_ENTRIES, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return CHANGELOG_ENTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(CHANGELOG_ENTRIES, slug);
  if (!item) return { title: "Release Not Found — SkoolMantra" };
  return {
    title: `${item.title} — Changelog | SkoolMantra`,
    description: item.summary,
  };
}

export default async function ChangelogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(CHANGELOG_ENTRIES, slug);
  if (!item) notFound();

  const related = CHANGELOG_ENTRIES.filter((c) => c.slug !== item.slug).slice(
    0,
    3
  );

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/changelog"
      backLabel="All Releases"
      related={related}
      basePath="/changelog"
    />
  );
}
