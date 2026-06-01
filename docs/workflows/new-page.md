# New page

1. Create src/pages/[name].astro
2. Choose layout: Base / Story / Sound / Place / Person
3. Add GROQ query in lib/sanity.ts if needed
4. Pass SEO props to <BaseHead>
5. Add to navigation if needed
6. For SSR: add `export const prerender = false`

## Template

---
import Base from '../layouts/Base.astro';
---
<Base title="" description="">
  <main><!-- content --></main>
</Base>