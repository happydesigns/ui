import { z } from 'zod'
import { authorsTrait, categoryTrait, datesTrait, headerTrait, layoutTrait, linksTrait, locationTrait, publishedTrait, tocTrait, userTrait } from './traits'

const pageFields = { ...headerTrait.schema.shape, ...tocTrait.schema.shape }
const editorialPageFields = { ...publishedTrait.schema.shape, ...pageFields }

/**
 * Source-agnostic schemas for consumer-owned Nuxt Content collections.
 *
 * Collection names, sources, prefixes and any project-specific schema fields
 * intentionally remain in the consuming application's `content.config.ts`.
 */
export const collectionSchemas = {
  content: z.object({ ...layoutTrait.schema.shape, ...pageFields }),
  article: z.object({
    ...datesTrait.schema.shape,
    ...authorsTrait.schema.shape,
    ...categoryTrait.schema.shape,
    ...editorialPageFields,
  }),
  event: z.object({
    ...datesTrait.schema.shape,
    ...locationTrait.schema.shape,
    ...categoryTrait.schema.shape,
    ...linksTrait.schema.shape,
    ...editorialPageFields,
  }),
  user: userTrait.schema,
}
