## Mousam Website

#### Tech Stack
 - [Astro](https://astro.build/) (static site, no UI framework; the few interactive parts are small scripts inside their components)
 - Tailwind CSS 3

Needs Node.js 22.23 or newer.

#### Developer Options

Install dependencies
> npm install

Run locally (http://localhost:4321/mousam/)
> npm run dev

Build to `dist/` and preview it
> npm run build && npm run preview

Deploy to gh-pages
> npm run deploy  (only collaborators can deploy)

GitHub Pages runs Jekyll, which skips folders that start with an underscore, so `astro.config.mjs` puts the built files in `assets/` instead of Astro's default `_astro/`.

#### Branding and SEO

 - The page title, description and social-card text are in `SITE` in `src/data/site.ts`; `src/layouts/Layout.astro` turns them into the meta tags, Open Graph and Twitter cards and structured data.
 - `src/assets/mousam.svg` is a copy of the app icon (`data/icons/hicolor/scalable/apps/io.github.amit9838.mousam.svg`). The PNG icons in `public/` are made from it, and `public/og-image.jpg` (1200x630) is the link-preview image.
 - `src/pages/sitemap.xml.ts` builds the sitemap, dated from the newest release. Search engines only read `robots.txt` from a domain's root, so a project site on GitHub Pages has none; submit the sitemap in Search Console instead.

