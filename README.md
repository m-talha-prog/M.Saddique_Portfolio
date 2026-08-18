# Dr. Muhammad Saddique — Portfolio Website

A premium, single-page portfolio built with **React + Vite + Tailwind CSS**.

## Before you deploy — 2 things to fix

1. **Domain.** Every `https://yourdomain.com` reference (in `index.html`'s
   meta tags/canonical/JSON-LD, `public/robots.txt`, `public/sitemap.xml`)
   is a placeholder. Once you have the real domain, find-and-replace
   `yourdomain.com` across those files.
2. **LinkedIn URL.** The source profile didn't include a LinkedIn link, so
   `src/data/profile.js` has a placeholder
   (`REPLACE-WITH-LINKEDIN-USERNAME`) in the `identity.linkedin` field —
   update it there, and it will update everywhere (Contact, Footer, and
   the JSON-LD `sameAs` field in `index.html`).

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview   # optional local check of the production build
```

Output goes to `dist/`.

## Editing content

All factual content (name, title, career history, education,
certifications, expertise copy, contact details) lives in one place:

```
src/data/profile.js
```

Edit it there rather than inside individual components — every section
reads from this file.

## Deploying to Vercel

**Option A — GitHub → Vercel (recommended)**

1. Push this project to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite. Framework preset: **Vite**, build command
   `npm run build`, output directory `dist` (already set in
   `vercel.json`).
4. Deploy. Vercel gives you a `*.vercel.app` URL immediately.
5. Add your custom domain under **Project → Settings → Domains**, then
   update the `yourdomain.com` placeholders above and redeploy.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## Structure

```
src/
├── components/     One component per section (Hero, Expertise, etc.)
├── data/
│   └── profile.js  All factual content — single source of truth
├── hooks/
│   └── useReveal.js  Scroll-reveal animation hook (IntersectionObserver)
├── assets/images/  Optimized portrait images (WebP + JPEG fallback)
├── App.jsx
├── main.jsx
└── index.css
public/
├── robots.txt
├── sitemap.xml
├── favicon.svg
├── 404.html
└── og-image.jpg    Social sharing preview image
```

## Notes on content accuracy

Every statistic, employer, date, credential and skill on this site comes
directly from the professional profile supplied for this project. No
figures, achievements, clients, or services were invented. If you add
new content later, keep that standard.
