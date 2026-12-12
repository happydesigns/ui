import { defineCollection, defineContentConfig } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    page: defineCollection({ type: 'page', source: 'pages/**/*.md' }),
  },
})
