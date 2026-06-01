import { defineType, defineField } from 'sanity'

const ROLES = ['subject', 'author', 'contributor', 'artist', 'photographer']
const STATUSES = ['draft', 'published', 'archived']

export const person = defineType({
  name: 'person',
  title: 'Person',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({
      name: 'role',
      title: 'Role(s)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: ROLES },
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: 'bio', title: 'Bio', type: 'text', rows: 4 }),
    defineField({ name: 'avatar', title: 'Avatar', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'city', title: 'City', type: 'string' }),
    defineField({ name: 'country', title: 'Country', type: 'string' }),
    defineField({ name: 'website', title: 'Website', type: 'url' }),
    defineField({ name: 'instagram', title: 'Instagram handle', type: 'string' }),
    defineField({ name: 'isEditor', title: 'Is Editor', type: 'boolean', initialValue: false }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: STATUSES }, initialValue: 'draft' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'avatar' },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: Array.isArray(subtitle) ? subtitle.join(', ') : subtitle,
      media,
    }),
  },
})
