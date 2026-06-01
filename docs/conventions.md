# Conventions

## Naming
- Components: PascalCase .astro
- Utilities: camelCase .ts
- Routes: kebab-case
- Schemas: camelCase
- Tokens: --fluid-* --color-* --space-*

## Code
- TypeScript strict, no `any`
- No React unless asked
- No inline styles, no hardcoded values
- Astro islands only where interactivity is needed
- One component per file, single-purpose

## Sanity
- One schema file per type
- GROQ in lib/sanity.ts, always typed
- `sanity typegen generate` after schema changes

## CSS
- Tailwind for utilities
- CSS custom properties for all tokens
- OKLCH for colours

## Accessibility
- Semantic HTML always
- WCAG AA minimum
- Alt text from Sanity alt field
- Never remove focus-visible styles

## Git
Conventional commits: feat: · fix: · chore: · docs: