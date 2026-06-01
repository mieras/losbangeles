# Architecture

## Stack
Astro 6 · Sanity Free · Netlify Pro · Tailwind + Utopia · Pagefind

Configured in `astro.config.mjs`: `@tailwindcss/vite` (not `@astrojs/tailwind`), `@astrojs/netlify` adapter, `output: 'static'`. Global styles: `src/styles/global.css`.

## Rendering
- Default: static (output: 'static')
- SSR only: /preview/[slug], /api/newsletter
- Add `export const prerender = false` for SSR routes
- Dynamic islands: search, filters, newsletter signup
- Rebuild: Sanity webhook → Netlify Build Hook

## Sitemap
/ · /stories · /stories/[slug] · /sounds · /sounds/[slug]
/places · /places/[slug] · /people · /people/[slug]
/about · /newsletter · /privacy · /terms · /admin · /preview/[slug]

## Structure
src/pages/ · src/components/blocks/ · src/components/ui/
src/layouts/ · src/lib/sanity.ts · src/styles/tokens.css
docs/ · AGENTS.md · CLAUDE.md · SPEC.md

## Env vars

**Public (committed):** `sanity.public.ts` — projectId, dataset, apiVersion, studio path. Used in `astro.config.mjs` and `sanity.config.ts` because config runs before Vite loads `.env`.

**Secrets (`.env` / Netlify):** `SANITY_API_TOKEN`, `SANITY_PREVIEW_TOKEN`, `NETLIFY_BUILD_HOOK` — only via `import.meta.env` in server code (preview routes, API). Never `process.env` in `astro.config.mjs`.