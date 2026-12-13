# predmet-site

Prototype of the new predmet.group website: home page with unit search and project pages.

- Stack: Astro 5, static build, no backend.
- Data: `src/data/projects.ts`. All units, prices, yields and dates there are **sample data** until real figures arrive.
- Photos in `public/img` are low-res copies from the current site, to be replaced with originals.
- Plan of pages and blocks: [docs/PLAN.md](docs/PLAN.md).

## Run

```sh
npm ci
npx astro dev     # http://localhost:4321
npx astro build   # output in dist/, links are relative
```

Pushes to `main` deploy to GitHub Pages via `.github/workflows/pages.yml`.
