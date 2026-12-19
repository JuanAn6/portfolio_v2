# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Dev server at `localhost:4321/` |
| `npm run build` | Static build to `./dist/` |
| `npm run preview` | Serve the built site locally (Astro's preview) |
| `npm run cf:dev` | Build, then serve `dist/` through Wrangler — reproduces Cloudflare's asset serving, `_headers` and the 404 handling |
| `npm run deploy` | Build and `wrangler deploy` by hand (normally unnecessary; see below) |
| `npx astro check` | Typecheck; also runs in CI before the build |

There is no test suite, linter, or formatter. `astro check` is the only automated gate.

## Architecture

Static Astro 5 site (no adapter, no SSR) building a personal portfolio, deployed to **Cloudflare Workers static assets** by Cloudflare's own Workers Builds on every push to `main`. [.github/workflows/ci.yml](.github/workflows/ci.yml) only typechecks and builds — it does not deploy.

### Deploying: no worker, only assets

[wrangler.jsonc](wrangler.jsonc) deliberately has **no `main`**. The site is fully static, so Wrangler uploads `dist/` as assets and Cloudflare serves them directly — no Worker invocation, no compute cost.

This matters because of a failure mode already hit once: if an adapter (`@astrojs/cloudflare`) is ever added, Astro emits a `dist/_worker.js/` directory, and without a `main` entry Wrangler tries to upload that server bundle as *public* assets and aborts with `Uploading a Pages _worker.js directory as an asset`. The fix in that case is to add `"main": "./dist/_worker.js/index.js"` — **never** an empty `.assetsignore`, which merely silences the check and publishes the server code.

`assets.not_found_handling` is `"404-page"`, which serves `dist/404.html` from [src/pages/404.astro](src/pages/404.astro). That page lives outside `[lang]/`, so it has no `Astro.params.lang` and cannot use `BaseLayout`; it is standalone and spells out every locale by hand.

[public/_headers](public/_headers) sets caching (immutable for the hashed `/_astro/*` bundles, revalidate-always for HTML) and a few security headers. Wrangler reads it from the root of `dist/` and does not serve it as an asset.

### The base path

`base` is `/` in [astro.config.mjs](astro.config.mjs) — Cloudflare serves the site at the root of the domain. It was `/portfolio_v2/` while the site lived on a GitHub Pages project subpath; if the deploy target ever moves back, that is the single line to change, and it must stay **identical in dev and production**. An earlier `NODE_ENV` conditional here (`/` in dev, subpath in prod) hid three bugs that only appeared once deployed: a 404 at the site root, a language switcher that silently did nothing, and a 404 favicon. Don't reintroduce it.

That portability only holds because **every internal link is built from `import.meta.env.BASE_URL`**, as [Header.astro](src/components/Header.astro) does. Keep it that way even though `BASE_URL` is currently just `/`. This applies inside client `<script>` blocks too — Vite inlines `BASE_URL` there (see the language switcher in [BaseLayout.astro](src/layouts/BaseLayout.astro)). Relative links (`./technical`) are also wrong: Astro builds directory-style URLs, so they resolve one level too deep.

### The site root

`/` does not redirect: [src/pages/index.astro](src/pages/index.astro) renders the same [HomePage.astro](src/components/HomePage.astro) as `/[lang]/`, in English (`rootLanguage` in [src/i18n/index.ts](src/i18n/index.ts)), with its canonical URL pointing at `/en/`. Every link on it leads to a localized route. Having no `[lang]` param, the root is why shared components get the language from `resolveLang(Astro.params.lang)` rather than from a bare cast.

`i18n.routing.redirectToDefaultLocale` stays explicitly `false`. With `prefixDefaultLocale: true`, Astro's own `/` redirect returns a bodyless response that a **static** build cannot write to disk, so the site root would 404. If you ever see `(file not created, response body was empty)` in build output, this is why.

### i18n

Spanish (default), English and Catalan, routed under `/es/…`, `/en/…` and `/ca/…`. Astro's `i18n` config handles routing; the translation layer is hand-rolled but centralized in [src/i18n/index.ts](src/i18n/index.ts), which is the only place that knows the locale list:

- `getTranslations(lang)` returns the dictionary; `getStaticPaths` is shared by every page under `[lang]/` via `export { getStaticPaths } from "…/i18n"`.
- [es.ts](src/i18n/es.ts) is the source of truth. [en.ts](src/i18n/en.ts) and [ca.ts](src/i18n/ca.ts) are annotated `typeof es`, so a missing or misspelled key is a build error rather than `undefined` rendered to a visitor. Keep that annotation on any new locale. `languageOptions` is the one dictionary entry that is *not* translated: every locale lists the language names in their own language (Español / English / Català), so the switcher stays readable to someone stuck on a locale they cannot read.
- `BaseLayout`, `Header`, and `ProjectCard` all derive `lang` from `Astro.params` (through `resolveLang`) rather than taking it as a prop — that's the convention, and it's why the `<html lang>` attribute can't be forgotten. `BaseLayout` takes optional `title`/`description` props only.

Adding a locale touches: `locales` in [astro.config.mjs](astro.config.mjs), the `Language` union in [src/types/language.type.ts](src/types/language.type.ts), a new `src/i18n/<lang>.ts`, the `dictionaries` map in [src/i18n/index.ts](src/i18n/index.ts), a `languageOptions` entry in each dictionary, a `src/content/projects_<lang>.ts` wired into `projectsByLang` in [projects.ts](src/content/projects.ts), and the hand-written locale block in [404.astro](src/pages/404.astro). Pages and the switcher derive everything else.

### Legal pages

Spanish LSSICE requires a reachable legal notice, so every page carries a [Footer.astro](src/components/Footer.astro) with the copyright line and links to [/[lang]/legal](src/pages/[lang]/legal.astro) (aviso legal) and [/[lang]/sitemap](src/pages/[lang]/sitemap.astro). The route slugs stay untranslated so one file serves all locales; only the text is per-locale. The owner identification data (name, NIF, location, email, domain) is locale-independent and lives in [src/content/legal.ts](src/content/legal.ts) — the dictionary supplies the labels, that file the values. There is deliberately no cookie banner and no privacy policy: the site sets no analytics cookies (only localStorage for theme and language, exempt under art. 22.2) and has no contact form, just a mailto: link. **Adding a contact form would change that** — it would require a privacy policy and an unticked consent checkbox.

### Styling

Tailwind v4 via the `@tailwindcss/vite` plugin, configured CSS-first in [src/styles/global.css](src/styles/global.css), which `BaseLayout` imports. Dark mode is a **class** strategy defined there by `@custom-variant dark (&:where(.dark, .dark *))`, toggled on `<html>` by an inline script in `BaseLayout`'s `<head>` (reads `localStorage.theme`, falls back to `prefers-color-scheme`) and flipped by [ThemeToggle.astro](src/components/ThemeToggle.astro). The inline script must stay in `<head>` and stay `is:inline` to avoid a flash of the wrong theme.

There is no `tailwind.config.js`: Tailwind v4 is configured entirely in `global.css`.

#### The design system

Modern and quiet: Geist for everything, Geist Mono for dates and tags, rounded surfaces with a soft shadow, and a steel-blue accent. Fonts are self-hosted through `@fontsource-variable/*`; don't load them from Google Fonts. `global.css` has three parts:

1. **Colour roles** — `--c-*` custom properties on `:root`, redefined on `:root.dark`. Write the dark override as `:root.dark`, **not** `:where(.dark)`: `:where()` has zero specificity and the `:root` block above it wins, which silently kills the dark theme.
2. **`@theme inline`** — exposes the roles as Tailwind utilities (`bg-paper`, `bg-surface`, `text-ink`, `text-muted`, `text-steel-text`, `border-rule`, `bg-primary`, `shadow-soft`). **These need no `dark:` variant** — the token swap does it. The `steel-100…900` ramp is fixed in both themes. Don't use stock palette colors (`bg-gray-200` and friends).
3. **`reveal`** — a utility that fades an element in on scroll with CSS `animation-timeline: view()`. No JS; it is inert under `prefers-reduced-motion` and in browsers without support.

There are no component classes: shared looks live in Astro components, styled with utilities — [Card](src/components/Card.astro) (`flush` for full-bleed images), [Button](src/components/Button.astro) (a link; `primary`/`secondary`), [Tag](src/components/Tag.astro), [Section](src/components/Section.astro) (an `h2` plus an `action` slot) and [PageTitle](src/components/PageTitle.astro) (the `h1`). Solid buttons use `bg-primary` (steel 700 on light), not `bg-steel`: text over the accent fails AA contrast on the light theme. Icons are Lucide at stroke-width 1.5.

### Content and layouts

Projects are typed `Project[]` arrays in [src/content/projects_es.ts](src/content/projects_es.ts) / [projects_en.ts](src/content/projects_en.ts) / [projects_ca.ts](src/content/projects_ca.ts) — plain TypeScript, **not** Astro content collections, despite living in `src/content/`. One file per locale, kept in sync by hand; `getProjects(lang)` in [src/content/projects.ts](src/content/projects.ts) picks the right array, so adding a locale means adding a file and wiring it there. `img` is an imported `ImageMetadata` (not `.src`), because the cards render it through `astro:assets`, which emits resized WebP. The school project has no screenshot yet, so its cover is a drawn one, `src/assets/imgs/school.svg`. The first project in the array gets the full-width card on the catalog (so does the last one when the count is even, to avoid a gap in the grid), and the first two are the featured ones on the home page.

Per-project detail pages are hand-built page + component pairs (see [src/pages/\[lang\]/projects/example_project/](src/pages/[lang]/projects/example_project/) with `info`/`technical` tabs and matching components in [src/components/projects/](src/components/projects/)), not generated from the arrays. `example_project` is lorem ipsum scaffolding serving as the template; a project's `link` field points at such a page (e.g. `example_project/info`).

Every real project page is **written as data instead** (only `example_project` is still a hand-built pair, kept as the old scaffolding): an `Article` — a list of `title` / `subtitle` / `paragraph` / `quote` / `image` / `code` blocks typed in [src/types/article.type.ts](src/types/article.type.ts) — that [ArticleRenderer.astro](src/components/projects/ArticleRenderer.astro) draws. One file per project and locale in `src/content/<project>_article_<lang>.ts`, collected by `<project>_article.ts` into a `Record<Language, ProjectArticles>` holding an `info` and a `technical` article — `school`, `file_manager`, `library_manager` and `charts_3d`. A page is three lines: it hands that record's entry to [ProjectArticlePage.astro](src/components/projects/ProjectArticlePage.astro), which is the whole frame (layout, header, tabs, renderer). Notes on it:

- Each `title` opens a section: on wide screens its heading stays sticky on the left while the blocks run on the right. Text is plain, as on the legal page; quotes, images and code listings are `Card`s. A `quote`'s `icon` is the *inside* of a Tabler icon — the `<path>`s only, kept in [article_icons.ts](src/content/article_icons.ts); the renderer supplies the `<svg>` wrapper so the house stroke-width of 1.5 is not up to whoever pastes the icon.
- Screenshots live in `public/projects/<project>/`, **not** `src/assets/`: a capture that has not been taken yet is then a 404 and not a build error. Until it is taken the block carries `pending: true` and the renderer draws a marker spelling out `captureUrl` (the screen it comes from) and where the file goes.
- Article files must not live in a *folder* under `src/content/` — Astro auto-generates a (deprecated) content collection for any directory there. Flat files, `<project>_article_<lang>.ts`, keep it quiet.

`show_technical` on the project card is what says the technical write-up exists; `ProjectHeader` hides that tab when it is `false`, because the page behind it has not been written. The tabs on a project page come from [ProjectHeader.astro](src/components/projects/ProjectHeader.astro), which marks the active one with `aria-current="page"` — that attribute, not a class, is what fills it. Their labels are `projects.tab_info` / `projects.tab_technical` in the dictionaries. The header nav works the same way.
