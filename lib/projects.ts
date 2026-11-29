import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export type ProjectStatus = "placeholder" | "in-progress" | "complete";

export interface ProjectMeta {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  repo?: string;
  image?: string;
  imageCaption?: string;
  status: ProjectStatus;
  date: string;
}

export interface Project extends ProjectMeta {
  content: string;
  headings: { id: string; text: string }[];
}

const DIR = path.join(process.cwd(), "content", "projects");

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parse(file: string): Project {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const headings = [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({
    text: m[1].trim(),
    id: slugify(m[1]),
  }));
  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    repo: data.repo ? String(data.repo) : undefined,
    image: data.image ? String(data.image) : undefined,
    imageCaption: data.imageCaption ? String(data.imageCaption) : undefined,
    status: (data.status as ProjectStatus) ?? "complete",
    // gray-matter parses bare YAML dates into Date objects
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    content,
    headings,
  };
}

/** All projects, newest first. Add a file to content/projects/ and it appears.
 *  Entries with status "placeholder" stay in the folder but are hidden from the site. */
export const getProjects = cache((): Project[] => {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parse)
    .filter((p) => p.status !== "placeholder")
    .sort((a, b) => b.date.localeCompare(a.date));
});

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

/** Article number counts from the oldest entry, so numbers never shift when new work is added. */
export function getNumber(slug: string) {
  const ordered = [...getProjects()].reverse();
  return String(ordered.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
}
