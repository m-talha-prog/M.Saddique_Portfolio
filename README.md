# Dr. Muhammad Saddique — Portfolio Website

A premium, single-page portfolio built with **React + Vite + Tailwind CSS**.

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

