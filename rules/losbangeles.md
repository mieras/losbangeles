# Los Bangeles — Cursor Rules

## Project

Los Bangeles is an independent creative culture platform.
Built with Astro 6, Sanity CMS, Netlify, Tailwind + Utopia.
Solo operator. AI-assisted workflow (Claude Code).

## Stack

- Astro 6, Node 22.12+, output: 'static' (SSR only for /preview and /api)
- Sanity Free tier, @sanity/astro, GROQ queries in lib/sanity.ts
- Tailwind CSS via @tailwindcss/vite (not @astrojs/tailwind)
- Utopia fluid tokens as CSS custom properties in styles/tokens.css
- Pagefind for search (client-side island)
- TypeScript everywhere

## Content types

Stories | Sounds | Places | People | Settings (singleton)
All relations via Sanity references.
Portable Text for rich content in Stories.

## Tags
music | design | photography | makers | places | rotterdam | international

## Place categories
cafe | restaurant | studio | venue | gallery | shop | neighbourhood | other

## Components

- PascalCase .astro files
- src/components/blocks/ → all Portable Text blocks
- src/components/ui/ → Header, Footer, Nav, Card, Tag, BaseHead
- src/layouts/ → Base, Story, Sound, Place, Person

## Code style

- TypeScript strict, no `any`
- No unnecessary client-side JS — use Astro islands only where needed
- CSS custom properties for tokens, no hardcoded values
- OKLCH for colours
- Accessibility: WCAG AA minimum
- Semantic HTML always

## Sanity

- Client in lib/sanity.ts
- GROQ queries always typed via generated types (sanity typegen)
- Sanity Studio at /admin
- Draft preview at /preview/[slug] (SSR, prerender = false)

## Netlify

- Adapter: @astrojs/netlify
- SSR only for /preview/[slug] and /api/*
- Rebuild via Sanity webhook → Netlify Build Hook

## SEO

- BaseHead component with all meta tags
- JSON-LD via sanity-plugin-schema-markup
- OG image: from Sanity Settings, overridable per page
- Sitemap via @astrojs/sitemap

## What you never do

- No class-based components
- No React unless explicitly asked
- No hardcoded content that belongs in Sanity
- No inline styles
- No unnecessary npm packages