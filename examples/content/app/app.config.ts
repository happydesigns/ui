import type { ArticleCollectionOptions, SearchConfig } from '@happydesigns/ui/types'

export default defineAppConfig({
  app: {
    meta: { github: { repo: 'example/site', branch: 'docs', dir: 'pages' } },
    links: {
      footer: [{ label: 'Packed resources', children: [{ label: 'Visit packed page', to: '/packed' }] }],
    },
    articleLayout: { showHeader: false, showToc: false, copyUrl: { label: 'Base copy label' } },
    articleCollections: {
      article: {
        query: { order: { field: 'date', direction: 'DESC' } },
        list: { labelAll: 'All packed articles' },
        categories: {
          Open: { label: 'Typed category', color: 'club' },
        },
      } satisfies ArticleCollectionOptions,
      configuredArticle: {
        layout: {
          showHeader: true,
          showCategory: true,
          breadcrumbs: [{ label: 'Configured articles', to: '/articles' }],
          copyButton: { icon: 'i-lucide-link', label: 'Typed copy action' },
          separator: false,
        },
      } satisfies ArticleCollectionOptions,
    },
    toc: { title: 'Collection article contents' },
    search: {
      collections: [{ name: 'article', where: [{ field: 'published', operator: '=', value: true }] }],
    } satisfies SearchConfig,
  },
  fixture: {
    label: 'Typed consumer config',
  },
  variants: {
    backButton: { config: { backButton: { icon: 'i-lucide-arrow-left' } } },
    copyButton: { config: { copyButton: { icon: 'i-lucide-link', label: 'Copy collection article' } } },
    article: {
      config: {
        categories: {
          Open: { label: 'Legacy open category' },
          Club: {
            label: 'Consumer category',
            color: 'club',
            ui: { base: { 'tracking-wide': true } },
          },
        },
        query: { order: { field: 'date', direction: 'ASC' as const } },
      },
    },
    workshop: {
      config: {
        list: { labelAll: 'All workshops' },
        query: { fields: ['title', 'description', 'date', 'published'], order: { field: 'date', direction: 'ASC' } },
      },
    },
    content: {
      config: {
        ownerSettings: {
          label: 'Typed app-config-only variant value',
        },
      },
    },
  },
  ui: {
    colors: {
      primary: 'green',
      club: 'blue',
    },
    footerColumns: { slots: { root: 'xl:grid-cols-2' } },
    pageHero: {
      slots: {
        title: 'text-balance',
      },
    },
  },
})
