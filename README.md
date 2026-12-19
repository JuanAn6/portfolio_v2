# portfolio_v2

Personal portfolio of Juan Antonio García Jiménez, live at <https://juanangarcia.net>. Built with [Astro](https://astro.build) 5 (static output) and [Tailwind CSS](https://tailwindcss.com) 4, and served by Cloudflare Workers static assets.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at <http://localhost:4321/> |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run cf:dev` | Build and serve through Wrangler, with Cloudflare's headers and 404 handling |
| `npx astro check` | Typecheck `.astro` and `.ts` files |

## Internal links

The site is served from the domain root, so `base` is `/`, in dev as well as production. Even so, **build every internal link from `import.meta.env.BASE_URL`**, so that `base` in `astro.config.mjs` stays the only line to change if the site ever moves to a subpath:

```astro
<a href={`${import.meta.env.BASE_URL}${lang}/projects`}>…</a>
```

## Languages

Spanish, English and Catalan, under `/es/…`, `/en/…` and `/ca/…`. The root `/` shows the English home page without redirecting; change `rootLanguage` in `src/i18n/index.ts` to use another language there.

Translations are plain objects in `src/i18n/`. `es.ts` is the source of truth: the other dictionaries are typed as `typeof es`, so a missing or misspelled key fails `npx astro check` rather than rendering `undefined`.

To add a locale:

1. Add it to `locales` in `astro.config.mjs`
2. Add it to `Language` in `src/types/language.type.ts`
3. Create `src/i18n/<lang>.ts` typed as `typeof es`
4. Register it in `dictionaries` in `src/i18n/index.ts`
5. Add its label to `languageOptions` in every dictionary
6. Create `src/content/projects_<lang>.ts` and register it in `src/content/projects.ts`
7. Add its text and link to `src/pages/404.astro`

## Projects

Project entries are typed arrays in `src/content/projects_es.ts`, `projects_en.ts` and `projects_ca.ts` (plain TypeScript, not Astro content collections), kept in sync by hand. The first one gets the full-width card on the projects page, and the first two are featured on the home page.

Detail pages are hand-built page + component pairs under `src/pages/[lang]/projects/` and `src/components/projects/`; `example_project` is the template. A project's `link` field points at one, e.g. `example_project/info`, and `show_link` decides whether it is linked.

## Styling

Tailwind is configured in `src/styles/global.css`; there is no `tailwind.config.js`. The colour roles defined there switch between the light and dark themes on their own.

## Deployment

Pushing to `main` makes Cloudflare Workers Builds build and publish the site. The GitHub Actions workflow in `.github/workflows/ci.yml` only typechecks and builds; it does not deploy.
