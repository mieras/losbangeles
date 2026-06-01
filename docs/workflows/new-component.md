# New component

- UI component → src/components/ui/
- Portable Text block → src/components/blocks/

1. Create src/components/[folder]/[Name].astro
2. Type props with TypeScript interface
3. Use CSS custom properties (no hardcoded values)
4. Alt text on all images
5. Test keyboard navigation if interactive
6. Add PT block to PortableText.astro switch

## Template

---
interface Props { }
const { } = Astro.props;
---
<div class=""><!-- markup --></div>