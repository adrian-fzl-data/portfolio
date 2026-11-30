import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FitFigure } from "@/components/FitFigure";
import { PageTransition } from "@/components/PageTransition";
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

const t = getDictionary().home;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Data Science and Engineering student",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Oviedo" },
  sameAs: [site.links.github, site.links.linkedin],
};

export default function Home() {
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap grid gap-x-8 pb-4 pt-10 md:pt-16 lg:grid-cols-12 lg:pt-20">
        <p className="mono rise text-muted lg:col-span-12" style={{ ["--d" as string]: 0 }}>
          {t.kicker} <span aria-hidden="true">/</span> 2026
        </p>

        <h1
          className="display rise mt-6 text-[clamp(3.4rem,15vw,9.25rem)] lg:col-span-7 lg:mt-8 lg:text-[clamp(4rem,9.6vw,9.25rem)]"
          style={{ ["--d" as string]: 1 }}
        >
          <span className="mb-[0.1em] block text-[0.34em] italic font-light tracking-normal text-muted">
            {t.greeting}
          </span>
          <span className="block">Adrián</span>
          <span className="block lg:pl-[0.55em]">
            <em>Fernández</em>
          </span>
          <span className="block">López.</span>
        </h1>

        <section
          aria-labelledby="abstract"
          className="rise mt-12 grid gap-y-4 sm:grid-cols-[7rem_1fr] sm:gap-x-6 lg:col-span-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] lg:mt-16"
          style={{ ["--d" as string]: 3 }}
        >
          <h2 id="abstract" className="mono pt-1.5 text-muted">
            {t.abstractLabel}
          </h2>
          <div>
            <p className="lede max-w-[34rem]">{t.abstract}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="solid">
                <Link href="/projects">
                  {getDictionary().home.projectsButton}
                  <ArrowIcon />
                </Link>
              </Button>
              <Button asChild className="btn-dl">
                <a href={t.cvFile} download={t.cvDownloadName}>
                  {t.cvButton}
                  <span className="btn-meta">{t.cvMeta}</span>
                  <DownloadIcon />
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-x-8">
              <p className="mono text-muted">{t.elsewhere}</p>
              <ul className="flex flex-wrap gap-x-6">
                <li>
                  <a className="social mono-sm" href={site.links.github} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon />
                    <span>{t.github}</span>
                  </a>
                </li>
                <li>
                  <a className="social mono-sm" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon />
                    <span>{t.linkedin}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <figure
          className="rise mt-16 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-2 lg:mt-6 lg:self-center"
          style={{ ["--d" as string]: 4 }}
        >
          <FitFigure alt={t.figureAlt} />
          <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 border-t border-rule pt-3">
            <b>{t.figureLabel}</b>
            <span>{t.figureCaption}</span>
          </figcaption>
          <p className="mono-sm mt-3 text-muted">
            <sup className="text-accent">†</sup> {t.marginNote}
          </p>
        </figure>
      </div>

      <section aria-labelledby="about" className="wrap rise pb-4 pt-12 lg:pt-16" style={{ ["--d" as string]: 5 }}>
        <h2 id="about" className="mono text-muted">
          {t.aboutLabel}
        </h2>
        <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.about.map((item) => (
            <div key={item.label} className="border-t border-rule pt-3">
              <h3 className="mono text-muted">{item.label}</h3>
              <p className="mt-2 max-w-[34rem] text-pretty">{item.text}</p>
            </div>
          ))}
          <div className="border-t border-rule pt-3">
            <h3 className="mono text-muted">{t.nowLabel}</h3>
            <ul className="mt-2 grid max-w-[34rem] list-disc gap-1.5 pl-5 marker:text-muted">
              {t.now.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
