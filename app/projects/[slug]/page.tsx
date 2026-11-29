import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { PageTransition } from "@/components/PageTransition";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Button } from "@/components/ui/button";
import { ArrowIcon, GitHubIcon } from "@/components/icons";
import { mdxComponents } from "@/components/mdx";
import { getDictionary } from "@/lib/i18n";
import { getNumber, getProject, getProjects } from "@/lib/projects";

const dict = getDictionary();
const t = dict.project;

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    keywords: p.tags,
    alternates: { canonical: `/projects/${p.slug}` },
    robots: p.status === "placeholder" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title: p.title,
      description: p.summary,
      url: `/projects/${p.slug}`,
      publishedTime: p.date || undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const all = getProjects();
  const idx = all.findIndex((x) => x.slug === p.slug);
  const newer = all[idx - 1];
  const older = all[idx + 1];
  const year = p.date.slice(0, 7);

  return (
    <PageTransition>
      <ReadingProgress />
      <article className="wrap pt-8 md:pt-12">
        <Link
          href="/projects"
          transitionTypes={["nav-back"]}
          className="mono ulink inline-flex min-h-11 items-center text-muted"
        >
          ← {t.back}
        </Link>

        <header className="mt-6 grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <p className="mono rise text-muted lg:col-span-12">
            No. <span className="text-ink">{getNumber(p.slug)}</span> <span aria-hidden="true">/</span>{" "}
            <span className="status" data-s={p.status}>
              {dict.projects.status[p.status]}
            </span>{" "}
            <span aria-hidden="true">/</span> {year}
          </p>
          <h1 className="display rise text-[clamp(2.6rem,8vw,6.6rem)] lg:col-span-10" style={{ ["--d" as string]: 1 }}>
            {p.title}
          </h1>

          <div
            className="rise grid gap-y-5 sm:grid-cols-[7rem_1fr] sm:gap-x-6 lg:col-span-9 lg:col-start-1 lg:grid-cols-[7rem_minmax(0,40rem)]"
            style={{ ["--d" as string]: 2 }}
          >
            <h2 className="mono pt-1.5 text-muted">{t.abstract}</h2>
            <div>
              <p className="lede">{p.summary}</p>
              <p className="mono-sm mt-5 text-muted">
                <span className="mono mr-2 text-ink">{t.keywords}</span>
                {p.tags.map((tag) => (
                  <span key={tag} className="tag mr-2 inline-block">
                    {tag}
                    <span aria-hidden="true">;</span>
                  </span>
                ))}
              </p>
              {p.repo && (
                <Button asChild className="mt-8" variant="solid">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon />
                    {t.repository}
                    <span className="btn-meta">{t.repositoryMeta}</span>
                  </a>
                </Button>
              )}
              {p.status === "placeholder" && (
                <p className="mono-sm mt-6 border-l-2 border-accent pl-3 text-muted">{t.placeholderNotice}</p>
              )}
            </div>
          </div>
        </header>

        {p.image && (
          <figure className="rise mt-14 max-w-4xl lg:mt-20" style={{ ["--d" as string]: 3 }}>
            <div className="plate relative aspect-[8/5] overflow-hidden">
              <Image src={p.image} alt="" fill priority sizes="(min-width:1280px) 1200px, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 lg:max-w-2xl">
              <b>{t.figure} 1</b>
              <span>{p.imageCaption ?? p.title}</span>
            </figcaption>
          </figure>
        )}

        <div className="mt-16 gap-x-10 lg:grid lg:grid-cols-[13rem_minmax(0,41rem)_1fr] xl:gap-x-16">
          <aside className="mb-10 lg:mb-0">
            <nav aria-label={t.contents} className="lg:sticky lg:top-8">
              <p className="mono text-muted">{t.contents}</p>
              <ol className="mono-sm mt-3 grid gap-1.5">
                {p.headings.map((h, i) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="ulink inline-flex min-h-6 gap-3" style={{ paddingBottom: 0 }}>
                      <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="prose-paper">
            <MDXRemote source={p.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </div>
        </div>

        <nav aria-label="Articles" className="rule-t mt-24 grid gap-6 pt-6 sm:grid-cols-2">
          {older ? (
            <Link href={`/projects/${older.slug}`} transitionTypes={["nav-back"]}>
              <p className="mono text-muted">← {t.previous}</p>
              <p className="title mt-1 text-2xl">{older.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/projects/${newer.slug}`} transitionTypes={["nav-forward"]} className="sm:text-right">
              <p className="mono text-muted">{t.next} →</p>
              <p className="title mt-1 text-2xl">{newer.title}</p>
            </Link>
          ) : (
            <Link href="/projects" className="sm:text-right">
              <p className="mono text-muted">
                {t.back} <ArrowIcon className="ml-1 inline size-3" />
              </p>
            </Link>
          )}
        </nav>
      </article>
    </PageTransition>
  );
}
