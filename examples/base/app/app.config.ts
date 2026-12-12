export default defineAppConfig({
  app: {
    articleLayout: {
      copyUrl: { label: 'Copy packed article URL' },
      tocTitle: 'Packed article contents',
    },
    blogArticleLayout: {
      defaults: { tocTitle: 'Packed blog contents', copyUrl: { icon: 'i-lucide-copy' } },
      categories: { News: { label: 'Packed category badge', color: 'primary' } },
    },
    layouts: {
      eventArticle: { backLabel: 'Back to events', reportsTitle: 'Event reports' },
    },
    search: {
      title: 'Find a page',
      links: [{ label: 'Privacy', to: '/privacy' }],
      groups: [{ id: 'pages', items: [{ label: 'Contact', to: '/contact' }] }],
    },
  },
})
