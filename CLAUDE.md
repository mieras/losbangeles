# Los Bangeles — Claude Instructions

See AGENTS.md first.

## Before coding
1. Read AGENTS.md
2. Read the relevant doc in docs/
3. Ask what's needed before writing

## Sanity
- Schemas in src/sanity/schemas/
- Run `sanity typegen generate` after schema changes
- GROQ queries in lib/sanity.ts, always typed

## Netlify
- Adapter: @astrojs/netlify
- SSR only for /preview/[slug] and /api/*
- Public Sanity IDs: `sanity.public.ts` (not .env)
- Secrets in .env: SANITY_API_TOKEN, SANITY_PREVIEW_TOKEN, NETLIFY_BUILD_HOOK

## Styling
- Tailwind via @tailwindcss/vite
- All tokens from styles/tokens.css (Utopia)
- Colours as OKLCH in tokens.css

## After each task
- Update relevant doc in docs/
- Run `astro check`
- Run `astro build` before calling it done