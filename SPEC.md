# Los Bangeles — Project Spec

Reference document for Claude Code and Cursor. Always include as context.

## Stack

- Framework: Astro 6 (Node 22.12+)
- CMS: Sanity (Free tier)
- Hosting: Netlify Pro (via All This)
- Deployment: GitHub (via All This) → Netlify
- Styling: Tailwind CSS + Utopia (fluid type & spacing)
- Search: Pagefind
- Newsletter: Rumi Cat (later)
- SEO: sanity-plugin-seo + sanity-plugin-schema-markup

## Rendering

- Default: static (output: 'static')
- SSR exceptions: /preview/[slug], /api/newsletter
- Dynamic islands: search bar, filters, newsletter signup
- Rebuild: Sanity webhook → Netlify Build Hook

## Content types

### Stories
format: long-read | five-questions | 24-hours-in | drops
fields: title, slug, format, status, publishedAt, author (→People),
        subjects (→People[]), places (→Places[]), tags, excerpt,
        heroImage, content (Portable Text), seo, aiAssisted, relatedStories

### Sounds
format: guestmix | playlist | radio-set | track
fields: title, slug, format, status, publishedAt, artist (→People),
        coverImage, embed, embedType, tracklist, intro, tags, seo

### Places
category: cafe | restaurant | studio | venue | gallery | shop | neighbourhood | other
fields: name, slug, city, country, category, address, description,
        heroImage, images[], website, addedBy (→People), relatedStories, status

### People
role: subject | author | contributor | artist | photographer
fields: name, slug, role[], bio, avatar, city, country, website,
        instagram, isEditor (boolean), status

### Settings (singleton)
fields: siteTitle, siteTagline, siteDescription, favicon, ogImage,
        footerText, socialLinks (instagram, soundcloud, youtube),
        newsletterText, newsletterUrl, privacyText, termsText, seo

## Portable Text blocks

Text: Paragraph, Heading (H2-H4), Pull Quote, Blockquote, Intro Block, Divider
Media: Image, Gallery, Video Embed, Audio Embed
Relations: Person Card, Place Card, Story Card, Sound Card
Specials: Q&A Block, Tracklist, Caption Block

## Sitemap

/                    Home
/stories             Overview (filter: tag + format)
/stories/[slug]      Detail
/sounds              Overview
/sounds/[slug]       Detail
/places              Overview
/places/[slug]       Detail
/people              Overview
/people/[slug]       Profile
/about               About
/newsletter          Newsletter
/privacy             Privacy (from Settings)
/terms               Terms (from Settings)
/admin               Sanity Studio
/preview/[slug]      Draft preview (SSR)
404                  Not found

## Project structure

src/
  pages/           → routes
  components/
    blocks/        → Portable Text blocks
    ui/            → Header, Footer, Nav, Card, Tag, BaseHead
  layouts/         → Base, Story, Sound, Place, Person
  lib/
    sanity.ts      → client + GROQ queries
    utils.ts
  styles/
    global.css
    tokens.css     → Utopia tokens as CSS custom properties

## Naming conventions

- Components: PascalCase (.astro)
- Utilities: camelCase (.ts)
- Routes: kebab-case
- Sanity schemas: camelCase
- CSS tokens: --fluid-* (Utopia), --color-* (colours), --space-* (spacing)

## Tags

music | design | photography | makers | places | rotterdam | international

## SEO

- OG image: global default in Settings, overridable per page
- JSON-LD: Article (stories), Person (people), Place (places), MusicRecording (sounds)
- Sitemap: @astrojs/sitemap
- CSP: csp: true in astro.config