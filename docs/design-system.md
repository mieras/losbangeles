# Design System

## Approach

Utopia tokens configured via SCSS (`utopia-core-scss`) and compiled to CSS custom properties.
Tailwind CSS 4 consumes the tokens via `@theme inline` in `global.css`.

Never paste generated CSS from utopia.fyi — update `tokens.scss` directly.

## Utopia config

Parameters live in `src/styles/tokens.scss`:

- Min viewport: 360px · Max viewport: 1920px
- Min font size: 18px · Max font size: 20px
- Min scale: 1.2 · Max scale: 1.25
- Positive steps: 8 · Negative steps: 3
- Prefix: `fs-` · Relative to: viewport

Space scale:
- Positive steps: 1.5, 2, 3, 4, 6
- Negative steps: 0.75, 0.5, 0.25, 0.1
- Custom sizes: s-l · Prefix: `space-`

## Tokens

Generated CSS vars (from SCSS compilation):

```
--fs--3 … --fs-8       (type scale)
--space-3xs … --space-5xl, --space-s-l  (space scale)
```

## Tailwind integration

In `src/styles/global.css`, `@theme inline` maps Utopia vars to Tailwind utilities:

| Tailwind class | CSS var        |
|----------------|----------------|
| `text-xs`      | `var(--fs--2)` |
| `text-sm`      | `var(--fs--1)` |
| `text-base`    | `var(--fs-0)`  |
| `text-lg`      | `var(--fs-1)`  |
| `text-xl`      | `var(--fs-2)`  |
| `text-2xl`     | `var(--fs-3)`  |
| `text-3xl`     | `var(--fs-4)`  |
| `text-4xl`     | `var(--fs-5)`  |
| `p-s`, `m-s`… | `var(--space-s)` |
| `p-m`, `m-m`… | `var(--space-m)` |
| …etc           | …etc           |

No `tailwind.config.mjs` — Tailwind v4 is CSS-first.

## Fonts

Base font: **Neue Haas Grotesk Display Pro** via CDN (cdnfonts.com).
Loaded in `global.css`, applied via `--font-sans` CSS var.
Body gets `font-family: var(--font-sans)` by default via `@layer base`.

Serif / mono: TBD — consider Astro 6 Fonts API (`experimental.fonts`) for self-hosting.

## Colours (OKLCH)

TBD — define after visual direction is set.

```css
:root {
  --color-black:  oklch(10% 0 0);
  --color-white:  oklch(98% 0 0);
  --color-cream:  oklch(95% 0.02 90);
  /* accent TBD */
}
```

## Typography usage

- Body text: `text-base` (--fs-0)
- Small / captions: `text-sm`, `text-xs`
- Lead / intro: `text-lg`
- Subheadings: `text-xl`, `text-2xl`
- Display: `text-3xl` and up
- Line length: `max-w-[65ch]` on text containers
- Line height body: 1.5–1.7
