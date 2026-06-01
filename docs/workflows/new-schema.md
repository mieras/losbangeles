# New Sanity schema

1. Create src/sanity/schemas/[name].ts
2. Add to src/sanity/schemas/index.ts
3. Restart Studio (sanity dev)
4. Run `sanity typegen generate`
5. Add GROQ query in lib/sanity.ts
6. Build page or component

## Template

import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'name',
  title: 'Name',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
  ],
});

## Singleton (Settings)

S.listItem().title('Settings').child(
  S.document().schemaType('settings').documentId('settings')
)