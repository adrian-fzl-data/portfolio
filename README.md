# Portfolio — Adrián Fernández López

Next.js (App Router) + TypeScript + Tailwind CSS 4 + Motion. Everything is statically generated and ready for Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Add a project

Create one file in `content/projects/`, for example `my-project.mdx`. The file name becomes the URL (`/projects/my-project`). It appears in the gallery automatically.

```mdx
---
title: "Churn prediction for a telecom operator"
summary: "One or two sentences used as the abstract on the card and the page."
tags: ["Classification", "XGBoost", "Python"]
repo: "https://github.com/adrian-fzl-data/my-project"
image: "/projects/my-project.png"
imageCaption: "Optional text shown under the figure (Fig. 1)."
status: complete        # placeholder | in-progress | complete
date: 2026-03-01
---

## Problem
...
## Data
...
## Techniques and tools
...
## Results
...
```

- Use `##` headings. They get numbered automatically and fill the "Contents" list in the margin. The four above are the suggested structure, but you can add more.
- Put the image in `public/projects/` (PNG, JPG, WebP or SVG, ideally 8:5, e.g. 1600×1000) and reference it as `/projects/<file>`.
- Tables, lists, code blocks and blockquotes (rendered as margin notes) work in the body.
- Article numbers (No. 01, 02…) follow date order from the oldest, so existing numbers never change.
- `status: placeholder` hides the page from Google and from the sitemap. Delete `example-project.mdx` when you have real projects.

## Change the CV

Replace `public/cv.pdf` with your file, keeping the name. The button text ("PDF · 1 page") lives in `content/dictionaries/en.ts` (`cvMeta`); update it if the page count changes.

## Edit the texts

All site copy is in `content/dictionaries/en.ts` (home text, buttons, labels, footer). Edit values there; nothing else needs to change.

To add Spanish later: copy that file to `es.ts`, translate it, and register it in `lib/i18n.ts`. Components already read their copy through `getDictionary()`.

Other places you may want to touch:

| What | Where |
| --- | --- |
| GitHub / LinkedIn URLs | `lib/site.ts` |
| Colours (light and dark) | top of `app/globals.css` |
| Fonts | `app/layout.tsx` (Fraunces, JetBrains Mono via `next/font`) |
| Hero figure data | `lib/figure.ts` |
| Open Graph image design | `lib/og.tsx` |

## Deploy

Push to GitHub and import the repository in Vercel. Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) so canonical links and the Open Graph image use your domain; on Vercel it falls back to the production URL automatically.

## Quality checks

`scripts/shots.mjs` takes Playwright screenshots (390px and 1440px, light and dark) of every page against a running server (`npm run build && npm start`, then `node scripts/shots.mjs`). Lighthouse: `npx lighthouse http://localhost:3000 --view`.
