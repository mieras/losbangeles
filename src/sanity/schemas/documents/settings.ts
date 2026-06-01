import { defineType, defineField } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  fields: [
    defineField({ name: 'siteTitle', title: 'Site Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'siteTagline', title: 'Site Tagline', type: 'string' }),
    defineField({ name: 'siteDescription', title: 'Site Description', type: 'text', rows: 2 }),
    defineField({ name: 'favicon', title: 'Favicon', type: 'image' }),
    defineField({ name: 'ogImage', title: 'Default OG Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'footerText', title: 'Footer Text', type: 'string' }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'instagram', title: 'Instagram', type: 'url' },
        { name: 'soundcloud', title: 'SoundCloud', type: 'url' },
        { name: 'youtube', title: 'YouTube', type: 'url' },
      ],
    }),
    defineField({ name: 'newsletterText', title: 'Newsletter Text', type: 'text', rows: 2 }),
    defineField({ name: 'newsletterUrl', title: 'Newsletter URL', type: 'url' }),
    defineField({
      name: 'privacyText',
      title: 'Privacy Policy',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'termsText',
      title: 'Terms & Conditions',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({ name: 'seo', title: 'Default SEO', type: 'seo' }),
  ],
  preview: {
    prepare: () => ({ title: 'Settings' }),
  },
})
