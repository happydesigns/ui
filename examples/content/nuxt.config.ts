export default defineNuxtConfig({
  icon: { fallbackToApi: false, clientBundle: { icons: ['lucide:link', 'lucide:arrow-left', 'lucide:calendar', 'lucide:copy'] } },
  compatibilityDate: '2026-07-10',
  extends: ['@happydesigns/ui/content'],
  css: ['~/assets/css/main.css'],
  ui: { theme: { colors: ['primary', 'secondary', 'info', 'success', 'warning', 'error', 'club'] } },
  variants: { registry: { workshop: { extends: 'event' } } },
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      routes: ['/packed', '/supplied', '/articles', '/articles/first', '/configured-articles/first', '/api/navigation.json', '/api/search.json'],
    },
  },
})
