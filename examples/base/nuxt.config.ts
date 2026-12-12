export default defineNuxtConfig({
  icon: { fallbackToApi: false, clientBundle: { icons: ['lucide:link', 'lucide:calendar', 'lucide:copy'] } },
  compatibilityDate: '2026-07-10',
  extends: ['@happydesigns/ui'],
  css: ['~/assets/css/main.css'],
})
