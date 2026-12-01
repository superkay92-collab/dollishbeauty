import 'dotenv/config'
import {defineCliConfig} from 'sanity/cli'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID

if (!projectId) {
  throw new Error(
    'Set SANITY_STUDIO_PROJECT_ID to the project ID from Sanity Manage before running Sanity CLI commands.',
  )
}

export default defineCliConfig({
  api: {
    projectId,
    dataset: 'production',
  },
  studioHost: 'dollishbeauty-admin',
})
