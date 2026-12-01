import 'dotenv/config'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID

if (!projectId) {
  throw new Error(
    'Set SANITY_STUDIO_PROJECT_ID to the project ID from Sanity Manage before starting or deploying the studio.',
  )
}

export default defineConfig({
  name: 'dollish-beauty',
  title: 'Dollish Beauty',
  projectId,
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Dollish Beauty')
          .items([
            S.listItem()
              .title('Website content')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('dollishBeautySite'),
              ),
          ]),
    }),
  ],
  schema: {types: schemaTypes},
})
