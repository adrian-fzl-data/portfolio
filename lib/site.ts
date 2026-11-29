const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Adrián Fernández López",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  links: {
    github: "https://github.com/adrian-fzl-data",
    linkedin: "https://www.linkedin.com/in/adrian-fzl-data",
  },
};
