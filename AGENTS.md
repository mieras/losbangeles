# Los Bangeles — Agent Instructions

## Read first

Before writing any code, read these files:

1. **`DESIGN.md`** — visual identity, colour tokens, type scale, spacing, do's and don'ts
2. **`docs/architecture.md`** — stack, rendering modes, project structure
3. **`docs/conventions.md`** — naming, code style, CSS rules
4. The relevant doc in `docs/` for your task (content-types, design-system, workflows)

## Core rules

- No inline styles, no hardcoded values — always use tokens from `DESIGN.md`
- No Tailwind numeric spacing (`p-4`, `m-8`) — use named tokens (`p-m`, `gap-l`)
- TypeScript strict, no `any`
- Semantic HTML, WCAG AA minimum
- One component per file, single-purpose
- `astro check` + `astro build` must pass before calling a task done

## Design tokens quick ref

Colours: `--color-black` · `--color-white` · `--color-cream`
Type: `text-xs` → `text-4xl` (fluid Utopia scale, see `DESIGN.md §3`)
Space: `p-3xs` → `p-3xl` (fluid Utopia scale, see `DESIGN.md §4`)
Font: `font-sans` (Neue Haas Grotesk Display Pro)

## After each task

- Update the relevant doc in `docs/`
- Run `astro check`
- Run `astro build`
