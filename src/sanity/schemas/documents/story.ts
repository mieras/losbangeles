import { defineType, defineField } from 'sanity'
import { storyPortableText } from '../objects/portableText'

const FORMATS = ['long-read', 'five-questions', '24-hours-in', 'drops']
const TAGS = ['music', 'design', 'photography', 'makers', 'places', 'rotterdam', 'international']
const STATUSES = ['draft', 'published', 'archived']

export const story = defineType({
  name: 'story',
  title: 'Story',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'format', title: 'Format', type: 'string', options: { list: FORMATS }, validation: (r) => r.required() }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: STATUSES }, initialValue: 'draft' }),
    defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
    defineField({ name: 'author', title: 'Author', type: 'reference', to: [{ type: 'person' }] }),
    defineField({
      name: 'subjects',
      title: 'Subjects',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'person' }] }],
    }),
    defineField({
      name: 'places',
      title: 'Places',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'place' }] }],
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: TAGS },
    }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3 }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: storyPortableText,
    }),
    defineField({ name: 'aiAssisted', title: 'AI Assisted', type: 'boolean', initialValue: false }),
    defineField({
      name: 'relatedStories',
      title: 'Related Stories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'story' }] }],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'format', media: 'heroImage' },
  },
})
