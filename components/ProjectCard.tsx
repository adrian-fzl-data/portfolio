import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";
import type { Dictionary } from "@/content/dictionaries/en";
import { cn } from "@/lib/utils";

interface Props {
  project: ProjectMeta;
  number: string;
  wide?: boolean;
  t: Dictionary["projects"];
  priority?: boolean;
}

/** One entry in the index, laid out like a table-of-contents card in a journal. */
export function ProjectCard({ project, number, wide, t, priority }: Props) {
  const year = project.date.slice(0, 4);
  return (
    <article className={cn("card rule-t group relative pt-4", wide && "md:col-span-2 md:grid md:grid-cols-2 md:gap-x-10")}>
      <div className={cn(wide && "md:order-2")}>
        <div className="mono flex items-center justify-between text-muted">
          <span>
            {t.number} <span className="text-ink">{number}</span>
          </span>
          <span className="status" data-s={project.status}>
            {t.status[project.status]}
          </span>
        </div>
        {project.image && (
          <figure className="mt-4">
            <div className="plate relative aspect-[8/5] overflow-hidden">
              <Image
                src={project.image}
                alt=""
                fill
                priority={priority}
                sizes={wide ? "(min-width:768px) 600px, 100vw" : "(min-width:768px) 600px, 100vw"}
                className="object-cover"
              />
            </div>
          </figure>
        )}
      </div>
      <div className={cn("mt-5", wide && "md:order-1 md:mt-9 md:flex md:flex-col")}>
        <h2 className={cn("title text-[1.7rem] sm:text-3xl", wide && "md:text-[2.6rem]")}>
          <Link
            href={`/projects/${project.slug}`}
            className="card-title after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-3 max-w-[34rem] text-pretty text-muted" style={{ fontSize: "1.0625rem" }}>
          {project.summary}
        </p>
        <p className="mono-sm mt-5 text-muted">
          <span className="mono mr-2 text-ink">{t.keywords}</span>
          {project.tags.map((tag) => (
            <span key={tag} className="tag mr-2 inline-block">
              {tag}
              <span aria-hidden="true">;</span>
            </span>
          ))}
        </p>
        <p className="mono mt-5 flex items-center gap-3 text-muted md:mt-auto md:pt-6">
          <span>{year}</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{t.read}</span>
          <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
        </p>
      </div>
    </article>
  );
}
