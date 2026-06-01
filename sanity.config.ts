import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { sanityDataset, sanityProjectId } from './sanity.public'
import { schemas } from './src/sanity/schemas'

export default defineConfig({
  name: 'los-bangeles',
  title: 'Los Bangeles',
  projectId: sanityProjectId,
  dataset: sanityDataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Stories').schemaType('story').child(S.documentTypeList('story')),
            S.listItem().title('Sounds').schemaType('sound').child(S.documentTypeList('sound')),
            S.listItem().title('Places').schemaType('place').child(S.documentTypeList('place')),
            S.listItem().title('People').schemaType('person').child(S.documentTypeList('person')),
            S.divider(),
            S.listItem()
              .title('Settings')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('settings')),
          ]),
    }),
  ],
  schema: {
    types: schemas,
  },
})
