# arnavkrishnan.github.io

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # static site in dist/, plus the search index (Pagefind)
```

Pushing to `main` builds and deploys automatically (`.github/workflows/deploy.yml`).

## Where things live

- `src/pages/`: one file per page; the folders match the URLs (`robotics/i/`, `robotics/ii/`, `aden/`)
- `src/data/site.ts`: the site tree. The top menu, hub pages, breadcrumbs and ←/→ links are all built from it, so a new page goes here too
- `src/layouts/`: the page shell (nav, content column, footer) shared by every page
- `src/components/`: `DocCard` (PDF + embedded HTML), `Carousel`, `Hub` (a hub page's button rows), `Menu` (dropdowns), `SubHeader` (breadcrumbs), `ShaftModels` (3D viewer)
- `src/styles/site.css`: shared styles, including the `.btn` button look
- `public/`: images, videos, documents, served as-is
- `astro.config.mjs`: redirects from the old URLs
