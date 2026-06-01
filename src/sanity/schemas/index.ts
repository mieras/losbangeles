import { story } from './documents/story'
import { sound } from './documents/sound'
import { place } from './documents/place'
import { person } from './documents/person'
import { settings } from './documents/settings'
import { seo } from './objects/seo'
import {
  pullQuote,
  introBlock,
  divider,
  imageBlock,
  gallery,
  videoEmbed,
  audioEmbed,
  personCard,
  placeCard,
  storyCard,
  soundCard,
  qaBlock,
  tracklist,
  captionBlock,
} from './objects/portableText'

export const schemas = [
  // Documents
  story,
  sound,
  place,
  person,
  settings,
  // Shared objects
  seo,
  // Portable Text blocks
  pullQuote,
  introBlock,
  divider,
  imageBlock,
  gallery,
  videoEmbed,
  audioEmbed,
  personCard,
  placeCard,
  storyCard,
  soundCard,
  qaBlock,
  tracklist,
  captionBlock,
]
