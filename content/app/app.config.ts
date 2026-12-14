import type { Collections, PageCollections } from '@nuxt/content'
import type { HAppConfigInput } from '../../app/types/config'
import { contentVariantDefaults } from '../variant-defaults'

declare module '../../app/types/content' {
  interface HCollections extends Collections {}
  interface HPageCollections extends PageCollections {}
}

// Keep optional collection settings in Nuxt's inferred config for installed layers.
const articleCollections: NonNullable<HAppConfigInput['articleCollections']> = {}

export default defineAppConfig({
  app: { articleCollections },
  variants: contentVariantDefaults,
})
