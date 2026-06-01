import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { sanityApiVersion, sanityDataset, sanityProjectId } from '../../sanity.public'

export const client = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: true,
})

const builder = imageUrlBuilder(client)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlForImage(source: any) {
  return builder.image(source)
}

// --- Queries ---

export async function getSettings() {
  return client.fetch(`*[_type == "settings"][0]`)
}

export async function getStories() {
  return client.fetch(`
    *[_type == "story" && status == "published"] | order(publishedAt desc) {
      _id, title, slug, format, publishedAt, excerpt,
      heroImage, tags,
      "author": author->{ name, slug, avatar },
    }
  `)
}

export async function getStory(slug: string) {
  return client.fetch(`
    *[_type == "story" && slug.current == $slug][0] {
      _id, title, slug, format, publishedAt, excerpt,
      heroImage, content, tags, aiAssisted,
      "author": author->{ name, slug, avatar, bio },
      "subjects": subjects[]->{ name, slug, avatar, bio },
      "places": places[]->{ name, slug, city, heroImage },
      "relatedStories": relatedStories[]->{ title, slug, format, heroImage, excerpt },
      seo,
    }
  `, { slug })
}

export async function getSounds() {
  return client.fetch(`
    *[_type == "sound" && status == "published"] | order(publishedAt desc) {
      _id, title, slug, format, publishedAt, coverImage, tags,
      "artist": artist->{ name, slug },
    }
  `)
}

export async function getSound(slug: string) {
  return client.fetch(`
    *[_type == "sound" && slug.current == $slug][0] {
      _id, title, slug, format, publishedAt,
      coverImage, embed, embedType, tracklist, intro, tags,
      "artist": artist->{ name, slug, avatar, bio },
      seo,
    }
  `, { slug })
}

export async function getPlaces() {
  return client.fetch(`
    *[_type == "place" && status == "published"] | order(name asc) {
      _id, name, slug, city, country, category, heroImage,
    }
  `)
}

export async function getPlace(slug: string) {
  return client.fetch(`
    *[_type == "place" && slug.current == $slug][0] {
      _id, name, slug, city, country, category, address,
      description, heroImage, images, website,
      "addedBy": addedBy->{ name, slug },
      "relatedStories": relatedStories[]->{ title, slug, format, heroImage, excerpt },
    }
  `, { slug })
}

export async function getPeople() {
  return client.fetch(`
    *[_type == "person" && status == "published"] | order(name asc) {
      _id, name, slug, role, avatar, city, country, isEditor,
    }
  `)
}

export async function getPerson(slug: string) {
  return client.fetch(`
    *[_type == "person" && slug.current == $slug][0] {
      _id, name, slug, role, bio, avatar, city, country,
      website, instagram, isEditor,
    }
  `, { slug })
}
