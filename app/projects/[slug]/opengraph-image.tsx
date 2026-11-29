import { notFound } from "next/navigation";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { getNumber, getProject, getProjects } from "@/lib/projects";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return renderOg({ kicker: `Project No. ${getNumber(slug)}`, title: p.title.length > 60 ? p.title.slice(0, 57) + "…" : p.title });
}
