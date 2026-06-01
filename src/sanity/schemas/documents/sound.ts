import { defineType, defineField } from 'sanity'

const FORMATS = ['guestmix', 'playlist', 'radio-set', 'track']
const EMBED_TYPES = ['soundcloud', 'mixcloud', 'youtube', 'bandcamp', 'spotify']
const TAGS = ['music', 'design', 'photography', 'makers', 'places', 'rotterdam', 'international']
const STATUSES = ['draft', 'published', 'archived']

export const sound = defineType({
  name: 'sound',
  title: 'Sound',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'format', title: 'Format', type: 'string', options: { list: FORMATS }, validation: (r) => r.required() }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: STATUSES }, initialValue: 'draft' }),
    defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
    defineField({ name: 'artist', title: 'Artist', type: 'reference', to: [{ type: 'person' }] }),
    defineField({ name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'embed', title: 'Embed URL', type: 'url' }),
    defineField({ name: 'embedType', title: 'Embed Type', type: 'string', options: { list: EMBED_TYPES } }),
    defineField({
      name: 'tracklist',
      title: 'Tracklist',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'position', title: 'Position', type: 'number' },
          { name: 'artist', title: 'Artist', type: 'string' },
          { name: 'title', title: 'Title', type: 'string' },
          { name: 'label', title: 'Label', type: 'string' },
        ],
        preview: { select: { title: 'title', subtitle: 'artist' } },
      }],
    }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 4 }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: TAGS },
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'format', media: 'coverImage' },
  },
})
