/**
 * All user-facing copy lives here. To add a language, copy this file to
 * `es.ts`, translate the values, and register it in `lib/i18n.ts`.
 */
const en = {
  meta: {
    siteTitle: "Adrián Fernández López",
    titleTemplate: "%s — Adrián Fernández López",
    description:
      "Data Science and Engineering student at the University of Oviedo, framing real-world problems, analysing data and building models that turn it into better decisions.",
    projectsTitle: "Projects",
    projectsDescription:
      "Selected data science projects: problem, data, methods and results.",
  },
  nav: {
    home: "Index",
    projects: "Projects",
    skip: "Skip to content",
    menuLabel: "Primary",
    theme: "Toggle colour theme",
  },
  home: {
    kicker: "Portfolio",
    greeting: "Hi, I'm",
    name: "Adrián Fernández López.",
    abstractLabel: "Abstract",
    abstract:
      "Data Science and Engineering student at the University of Oviedo, passionate about framing real-world problems, analysing data and building models that turn it into better decisions.",
    projectsButton: "Projects",
    cvButton: "Download CV",
    cvMeta: "PDF · 2 pages",
    cvFile: "/cv.pdf",
    cvDownloadName: "Adrian-Fernandez-Lopez-CV.pdf",
    elsewhere: "Elsewhere",
    github: "GitHub",
    linkedin: "LinkedIn",
    figureLabel: "Fig. 1",
    figureCaption:
      "Noisy observations and a fitted model, with a 90% band. Every problem starts as scatter; the work is finding the curve.",
    figureAlt:
      "Scatter plot of noisy data points with a smooth fitted curve and uncertainty band.",
    marginNote: "Fitted with local regression. Axes unitless by design.",
  },
  projects: {
    kicker: "Index of work",
    title: "Projects",
    lede: "Each project is written up like a short paper: the problem, the data, the methods and what came out of it.",
    count: (n: number) => `${n} ${n === 1 ? "entry" : "entries"}`,
    number: "No.",
    keywords: "Keywords",
    read: "Read article",
    empty: "No projects yet. Add an MDX file to content/projects/.",
    status: {
      placeholder: "Placeholder",
      "in-progress": "In progress",
      complete: "Complete",
    },
  },
  project: {
    back: "All projects",
    abstract: "Abstract",
    keywords: "Keywords",
    repository: "View repository",
    repositoryMeta: "GitHub",
    contents: "Contents",
    figure: "Fig.",
    published: "Date",
    state: "Status",
    previous: "Previous",
    next: "Next",
    placeholderNotice:
      "Placeholder entry. This page shows the template; replace it with a real project.",
  },
  notFound: {
    kicker: "Error 404",
    title: "This page is not in the index.",
    body: "The address may have changed, or the article was never published.",
    action: "Back to the index",
  },
  footer: {
    colophon: "Colophon",
    typeset: "Set in Fraunces and JetBrains Mono.",
    built: "Built with Next.js, Tailwind CSS and Motion, statically generated and hosted on Vercel.",
    rights: "© 2026 Adrián Fernández López",
    toTop: "Back to top",
  },
};

export type Dictionary = typeof en;
export default en;
