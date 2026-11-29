import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects()
    .filter((p) => p.status !== "placeholder")
    .map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: p.date || undefined }));
  return [{ url: site.url }, { url: `${site.url}/projects` }, ...projects];
}
