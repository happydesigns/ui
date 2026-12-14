import type { PageHeaderProps } from '@nuxt/ui'

interface PageSummary {
  title?: string
  description?: string
}

// Accept both typed documents and supplied records with extra fields.
type PageSource = PageSummary & (object | Record<string, unknown>)

export default function resolvePageHeader(page: PageSource | null | undefined): PageHeaderProps | null {
  if (!page) {
    return null
  }

  const { header } = page as { header?: Partial<PageHeaderProps> }

  return {
    ...header,
    title: header?.title ?? page.title,
    description: header?.description ?? page.description,
  }
}
