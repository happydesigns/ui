export default defineNuxtConfig({
  compatibilityDate: '2026-07-10',
  nitro: { prerender: { routes: ['/api/navigation.json', '/api/search.json'] } },
  studio: { ai: false, development: { sync: false } },
  extends: ['@happydesigns/ui/content'],
})
