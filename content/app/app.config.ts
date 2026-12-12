import type { HAppConfigInput } from '../../app/types/config'
import { contentVariantDefaults } from '../variant-defaults'

// Keep optional collection settings in Nuxt's inferred config for installed layers.
const articleCollections: NonNullable<HAppConfigInput['articleCollections']> = {}

export default defineAppConfig({
  app: { articleCollections },
  variants: contentVariantDefaults,
})
