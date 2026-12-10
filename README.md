# MohamedAbayazidP

Portfolio of Mohamed Abayazid, Front-End Developer & SEO Specialist.
Vite + React 19 + TypeScript + Tailwind CSS + Framer Motion. Ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # sitemap + typecheck + build + per-route metadata pages
npm run preview
```

## Deploy on Vercel

1. Push this folder to a GitHub repo named `MohamedAbayazidP`.
2. On vercel.com choose **Add New → Project**, import the repo. Vercel detects Vite; `vercel.json` already sets the build command, output folder, SPA rewrite and cache headers.
3. Click **Deploy**.

## Before you go live (2 minutes)

- **Domain:** edit `url` in `site.config.json` to your real Vercel/custom domain. The canonical tags, Open Graph tags, JSON-LD, `sitemap.xml` and `robots.txt` are all generated from it at build time.
- **CV button:** put `Mohamed-Abayazid-CV.pdf` inside `public/`. The "Download CV" button appears automatically when the file exists.
- **Search Console:** add your site and submit `/sitemap.xml`.
- **Lahazat link:** project links use `https://lahazatmoments.vercel.app/`; change it in `src/data/projects.ts` if the domain changes.

## Where to edit content

| What | File |
| --- | --- |
| Name, email, WhatsApp, social links, domain | `site.config.json` |
| Journey chapters, service loop, process, certifications, skills | `src/data/content.ts` |
| Projects and case-study cards | `src/data/projects.ts` |
| Service pages | `src/data/services.ts` |
| Colors (dark + light) | `src/index.css` (`:root` tokens) |
| Routes included in sitemap + static metadata | `scripts/routes.mjs` |

## Performance and SEO notes

- Hero image is WebP and preloaded; project images are WebP and lazy-loaded.
- Inner pages are code-split; only `transform` and `opacity` are animated; `prefers-reduced-motion` is respected.
- Every route gets its own static HTML with the correct `<title>`, description, canonical and Open Graph tags (`scripts/postbuild.mjs`), plus runtime tags via react-helmet-async.
- JSON-LD: Person, WebSite, BreadcrumbList, Service, CreativeWork.
