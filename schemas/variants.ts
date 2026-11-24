import { defineVariantRegistry } from '@happydesigns/config-variants/schemas'

/**
 * Legacy variant registry used by the Nuxt Content layer at runtime.
 */
export const variantRegistry = defineVariantRegistry({
  // Data features — schema only, no config
  dates: {},
  authors: {},
  category: {},
  published: {},
  header: {},
  toc: {},
  links: {},
  location: {},
  layout: {},
  separatorButtons: {},

  // UI features — values are supplied through app.config.ts.
  user: {},
  backButton: {},
  copyButton: {},
  separator: {},
  surround: {},

  // Collection variants — extends chains defined here for graph generation
  snippet: {},
  article: {
    extends: ['dates', 'authors', 'category', 'published', 'header', 'toc', 'surround', 'copyButton', 'separator', 'backButton'],
    config: {},
  },
  event: {
    extends: ['dates', 'location', 'category', 'links', 'published', 'header', 'toc', 'surround', 'copyButton', 'separator', 'backButton'],
    config: {},
  },
  content: {
    extends: ['layout', 'header', 'toc'],
    config: {},
  },
})
