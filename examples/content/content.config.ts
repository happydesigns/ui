import { articleCollectionIndexes, collectionSchemas, contentImageSchema, createPageSectionSchema } from '@happydesigns/ui/schemas'
import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

const landingSchema = createPageSectionSchema({
  image: contentImageSchema.optional(),
})

export default defineContentConfig({
  collections: {
    catalog: defineCollection({
      type: 'data',
      source: 'data/**/*.yml',
      schema: z.object({ title: z.string() }),
    }),
    article: defineCollection({
      type: 'page',
      source: 'articles/**/*.md',
      indexes: articleCollectionIndexes,
      schema: collectionSchemas.article,
    }),
    configuredArticle: defineCollection({
      type: 'page',
      source: 'configured-articles/**/*.md',
      schema: collectionSchemas.article,
    }),
    fragment: defineCollection({
      type: 'page',
      source: {
        include: 'snippets/**/*.md',
        prefix: '/snippets',
      },
    }),
    sitePage: defineCollection({
      type: 'page',
      source: {
        include: 'pages/**/*.md',
        prefix: '/',
      },
      schema: collectionSchemas.content.extend({
        landing: landingSchema.optional(),
      }),
    }),
  },
})
