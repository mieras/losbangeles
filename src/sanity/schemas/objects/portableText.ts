import { defineType, defineField } from 'sanity'

// --- Custom block types ---

export const pullQuote = defineType({
  name: 'pullQuote',
  title: 'Pull Quote',
  type: 'object',
  fields: [
    defineField({ name: 'text', title: 'Quote', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({ name: 'attribution', title: 'Attribution', type: 'string' }),
  ],
  preview: { select: { title: 'text' } },
})

export const introBlock = defineType({
  name: 'introBlock',
  title: 'Intro Block',
  type: 'object',
  fields: [
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 4, validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'text' } },
})

export const divider = defineType({
  name: 'divider',
  title: 'Divider',
  type: 'object',
  fields: [
    defineField({ name: 'style', title: 'Style', type: 'string', options: { list: ['line', 'dots'], layout: 'radio' }, initialValue: 'line' }),
  ],
  preview: { prepare: () => ({ title: '— Divider —' }) },
})

export const imageBlock = defineType({
  name: 'imageBlock',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({ name: 'alt', title: 'Alt Text', type: 'string' }),
    defineField({ name: 'size', title: 'Size', type: 'string', options: { list: ['normal', 'wide', 'full'], layout: 'radio' }, initialValue: 'normal' }),
  ],
  preview: { select: { title: 'caption', media: 'image' } },
})

export const gallery = defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'object',
  fields: [
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [
        { name: 'caption', title: 'Caption', type: 'string' },
        { name: 'alt', title: 'Alt Text', type: 'string' },
      ]}],
    }),
    defineField({ name: 'layout', title: 'Layout', type: 'string', options: { list: ['grid', 'strip'], layout: 'radio' }, initialValue: 'grid' }),
  ],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  preview: { prepare: (s: any) => ({ title: `Gallery (${s.images?.length ?? 0} images)` }) },
})

export const videoEmbed = defineType({
  name: 'videoEmbed',
  title: 'Video Embed',
  type: 'object',
  fields: [
    defineField({ name: 'url', title: 'URL (YouTube / Vimeo)', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
  ],
  preview: { select: { title: 'url' } },
})

export const audioEmbed = defineType({
  name: 'audioEmbed',
  title: 'Audio Embed',
  type: 'object',
  fields: [
    defineField({ name: 'url', title: 'URL (SoundCloud / Bandcamp)', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
  ],
  preview: { select: { title: 'url' } },
})

export const personCard = defineType({
  name: 'personCard',
  title: 'Person Card',
  type: 'object',
  fields: [
    defineField({ name: 'person', title: 'Person', type: 'reference', to: [{ type: 'person' }], validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'person.name', media: 'person.avatar' } },
})

export const placeCard = defineType({
  name: 'placeCard',
  title: 'Place Card',
  type: 'object',
  fields: [
    defineField({ name: 'place', title: 'Place', type: 'reference', to: [{ type: 'place' }], validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'place.name', media: 'place.heroImage' } },
})

export const storyCard = defineType({
  name: 'storyCard',
  title: 'Story Card',
  type: 'object',
  fields: [
    defineField({ name: 'story', title: 'Story', type: 'reference', to: [{ type: 'story' }], validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'story.title', media: 'story.heroImage' } },
})

export const soundCard = defineType({
  name: 'soundCard',
  title: 'Sound Card',
  type: 'object',
  fields: [
    defineField({ name: 'sound', title: 'Sound', type: 'reference', to: [{ type: 'sound' }], validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'sound.title', media: 'sound.coverImage' } },
})

export const qaBlock = defineType({
  name: 'qaBlock',
  title: 'Q&A Block',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Q&A pairs',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'question', title: 'Question', type: 'string' },
          { name: 'answer', title: 'Answer', type: 'text', rows: 4 },
        ],
        preview: { select: { title: 'question' } },
      }],
    }),
  ],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  preview: { prepare: (s: any) => ({ title: `Q&A (${s.items?.length ?? 0} items)` }) },
})

export const tracklist = defineType({
  name: 'tracklist',
  title: 'Tracklist',
  type: 'object',
  fields: [
    defineField({
      name: 'tracks',
      title: 'Tracks',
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
  ],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  preview: { prepare: (s: any) => ({ title: `Tracklist (${s.tracks?.length ?? 0} tracks)` }) },
})

export const captionBlock = defineType({
  name: 'captionBlock',
  title: 'Caption Block',
  type: 'object',
  fields: [
    defineField({ name: 'text', title: 'Caption Text', type: 'text', rows: 2, validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'text' } },
})

// --- Portable Text body definition ---

export const storyPortableText = [
  {
    type: 'block',
    styles: [
      { title: 'Normal', value: 'normal' },
      { title: 'H2', value: 'h2' },
      { title: 'H3', value: 'h3' },
      { title: 'H4', value: 'h4' },
      { title: 'Blockquote', value: 'blockquote' },
    ],
    marks: {
      decorators: [
        { title: 'Bold', value: 'strong' },
        { title: 'Italic', value: 'em' },
      ],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [{ name: 'href', title: 'URL', type: 'url' }],
        },
      ],
    },
  },
  { type: 'pullQuote' },
  { type: 'introBlock' },
  { type: 'divider' },
  { type: 'imageBlock' },
  { type: 'gallery' },
  { type: 'videoEmbed' },
  { type: 'audioEmbed' },
  { type: 'personCard' },
  { type: 'placeCard' },
  { type: 'storyCard' },
  { type: 'soundCard' },
  { type: 'qaBlock' },
  { type: 'tracklist' },
  { type: 'captionBlock' },
]
