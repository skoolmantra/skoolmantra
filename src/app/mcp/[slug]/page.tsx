import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MCP_DOCS, findResourceBySlug } from "@/config/resources-data";
import { ResourceDetailLayout } from "@/components/resources/ResourceDetailLayout";

export function generateStaticParams() {
  return MCP_DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findResourceBySlug(MCP_DOCS, slug);
  if (!item) return { title: "MCP Doc Not Found — SkoolMantra" };
  return {
    title: `${item.title} — MCP | SkoolMantra`,
    description: item.summary,
  };
}

export default async function McpDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findResourceBySlug(MCP_DOCS, slug);
  if (!item) notFound();

  const related = MCP_DOCS.filter((d) => d.slug !== item.slug);

  return (
    <ResourceDetailLayout
      item={item}
      backHref="/mcp"
      backLabel="All MCP Documentation"
      related={related}
      basePath="/mcp"
    />
  );
}
