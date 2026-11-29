import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { getDictionary } from "@/lib/i18n";
import { getNumber, getProjects } from "@/lib/projects";

const dict = getDictionary();
const t = dict.projects;

export const metadata: Metadata = {
  title: dict.meta.projectsTitle,
  description: dict.meta.projectsDescription,
  alternates: { canonical: "/projects" },
  openGraph: { title: dict.meta.projectsTitle, description: dict.meta.projectsDescription, url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  // With an odd count the first entry spans the full row, so the grid never ends on an orphan.
  const featureFirst = projects.length % 2 === 1;
  return (
    <PageTransition>
      <div className="wrap pt-10 md:pt-16">
        <header className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <p className="mono rise text-muted lg:col-span-12">
            {t.kicker} <span aria-hidden="true">/</span> {t.count(projects.length)}
          </p>
          <h1
            className="display rise text-[clamp(3.4rem,12vw,9rem)] lg:col-span-7"
            style={{ ["--d" as string]: 1 }}
          >
            {t.title}
          </h1>
          <p
            className="lede rise max-w-[30rem] text-muted lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3"
            style={{ ["--d" as string]: 2 }}
          >
            {t.lede}
          </p>
        </header>

        {projects.length === 0 ? (
          <p className="mono mt-20 text-muted">{t.empty}</p>
        ) : (
          <div className="mt-14 grid gap-x-10 gap-y-14 md:mt-20 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal
                key={p.slug}
                className={featureFirst && i === 0 ? "md:col-span-2" : undefined}
                delay={i % 2 ? 0.08 : 0}
                immediate={i < 2}
              >
                <ProjectCard
                  project={p}
                  number={getNumber(p.slug)}
                  wide={featureFirst && i === 0}
                  t={t}
                  priority={i < 2}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
