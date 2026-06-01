# Content Types

Schemas in src/sanity/schemas/. Run `sanity typegen generate` after changes.

## Stories
format: long-read | five-questions | 24-hours-in | drops
title, slug, format, status, publishedAt, author→People, subjects→People[],
places→Places[], tags, excerpt, heroImage, content (PT), seo, aiAssisted

## Sounds
format: guestmix | playlist | radio-set | track
title, slug, format, status, publishedAt, artist→People, coverImage,
embed, embedType, tracklist (PT), intro, tags, seo

## Places
category: cafe | restaurant | studio | venue | gallery | shop | neighbourhood | other
name, slug, city, country, category, address, description,
heroImage, images[], website, addedBy→People, status

## People
role: subject | author | contributor | artist | photographer
name, slug, role[], bio, avatar, city, country, website, instagram,
isEditor (bool), status

## Settings (singleton)
siteTitle, siteTagline, siteDescription, favicon, ogImage,
footerText, socialLinks, newsletterText, newsletterUrl,
privacyText (PT), termsText (PT), seo

## Portable Text blocks
Paragraph, Heading, Pull Quote, Blockquote, Intro Block, Divider
Image, Gallery, Video Embed, Audio Embed
Person Card, Place Card, Story Card, Sound Card
Q&A Block, Tracklist, Caption Block

## Tags
music | design | photography | makers | places | rotterdam | international