import { defineType, defineField } from 'sanity'

const CATEGORIES = ['cafe', 'restaurant', 'studio', 'venue', 'gallery', 'shop', 'neighbourhood', 'other']
const STATUSES = ['draft', 'published', 'archived']

export const place = defineType({
  name: 'place',
  title: 'Place',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'city', title: 'City', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'country', title: 'Country', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Category', type: 'string', options: { list: CATEGORIES }, validation: (r) => r.required() }),
    defineField({ name: 'address', title: 'Address', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({ name: 'website', title: 'Website', type: 'url' }),
    defineField({ name: 'addedBy', title: 'Added By', type: 'reference', to: [{ type: 'person' }] }),
    defineField({
      name: 'relatedStories',
      title: 'Related Stories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'story' }] }],
    }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: STATUSES }, initialValue: 'draft' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'city', media: 'heroImage' },
  },
})
