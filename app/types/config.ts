import type { BreadcrumbItem, ButtonProps, CommandPaletteGroup, ContentSearchLink, FooterColumn, NavigationMenuItem } from '@nuxt/ui'
import type { ArticleCopyOptions, ArticleLayoutDefaults, BlogArticleCategoryDefaults, BlogArticleLayoutOptions } from './article'
import type { CollectionName, PageCollectionName } from './content'

export type * from './article'
export type { CollectionName, ContentLink, PageCollectionName } from './content'

export type ActionButton = ButtonProps & {
  /** Built-in type for a dynamic GitHub link (URL resolved from app.meta.github) */
  action?: 'github-edit' | 'report-github-issue'
}

// Kept in sync with Nuxt Content by the packed consumer's type check.
type SQLOperator = '=' | '>=' | '<=' | '>' | '<' | '<>' | 'IN' | 'NOT IN' | 'BETWEEN' | 'NOT BETWEEN' | 'IS NULL' | 'IS NOT NULL' | 'LIKE' | 'NOT LIKE'

export interface QueryConfig {
  fields?: string[]
  where?: { field: string, operator: SQLOperator, value?: unknown }[]
  order?: { field: string, direction: 'ASC' | 'DESC' } | false
}

/** App-config badge fields independent of the theme types generated from App Config. */
export interface ArticleCategoryBadgeOptions {
  label?: string | number
  color?: string
  variant?: BlogArticleCategoryDefaults['variant']
  icon?: string
  ui?: Record<string, string | Record<string, boolean>>
}

export interface ArticleCollectionOptions {
  query?: QueryConfig
  list?: {
    itemsPerPage?: number
    labelAll?: string
    noResultsMessage?: string
    noResultsIcon?: string
  }
  categories?: Partial<Record<string, ArticleCategoryBadgeOptions>>
  layout?: ArticleCollectionLayoutOptions
}

export interface ArticleCollectionLayoutOptions {
  showHeader?: boolean
  showToc?: boolean
  showCategory?: boolean
  showDates?: boolean
  showLocation?: boolean
  showAuthors?: boolean
  showLinks?: boolean
  breadcrumbs?: BreadcrumbItem[]
  backButton?: false | Pick<ButtonProps, 'icon' | 'label' | 'to'>
  copyButton?: false | ArticleCopyOptions
  separator?: false | { buttons?: ActionButton[], separator?: string }
  surround?: false | { show?: boolean, prevIcon?: string, nextIcon?: string }
}
export interface SearchCollectionConfig {
  /** Page collection included in both generated search indexes. */
  name: PageCollectionName
  /** Filters applied before navigation and search sections are generated. */
  where?: QueryConfig['where']
  /** Optional stable ordering for generated entries. */
  order?: QueryConfig['order']
}

export interface SearchConfig {
  title?: string
  description?: string
  placeholder?: string
  resultLimit?: number
  links?: ContentSearchLink[]
  groups?: CommandPaletteGroup[]
  /** Shared-cache policy for dynamic search endpoints. Set to false to disable caching. */
  cache?: false | {
    /** CDN/proxy cache lifetime in seconds. Browser responses always revalidate. */
    sharedMaxAge?: number
    /** Time in seconds a shared cache may serve stale data while refreshing. */
    staleWhileRevalidate?: number
  }
  error?: {
    title?: string
    description?: string
    retryLabel?: string
  }
  /** Opt-in page collections exposed by the generated public search indexes. */
  collections?: SearchCollectionConfig[]
}
/**
 * Consumer-owned app config fields can be added through declaration merging.
 *
 * @example
 * declare module '@happydesigns/ui/types' {
 *   interface HAppConfigExtensions {
 *     contact?: { email?: string }
 *   }
 * }
 */
export interface HAppConfigExtensions {}

export interface HAppConfigInput extends HAppConfigExtensions {
  meta?: {
    copyright?: {
      copyrightYear?: number
      copyrightHolder?: string
      copyrightHomepage?: string
    }
    socials?: ButtonProps[]
    github?: {
      repo?: string
      branch?: string
      dir?: string
    }
  }
  links?: {
    header?: NavigationMenuItem[]
    footer?: FooterColumn[]
  }
  search?: SearchConfig
  content?: { userCollection?: CollectionName, layout?: Pick<ArticleLayoutDefaults, 'showHeader' | 'showToc'> }
  toc?: { title?: string }
  articleLayout?: ArticleLayoutDefaults
  blogArticleLayout?: BlogArticleLayoutOptions
  articleCollections?: Partial<Record<PageCollectionName, ArticleCollectionOptions>>
  icons?: Record<string, string>
  date?: {
    locale?: string
    options?: Intl.DateTimeFormatOptions
    datetimeOptions?: Intl.DateTimeFormatOptions
  }
}
export interface HAppConfig extends HAppConfigInput {
  meta: NonNullable<HAppConfigInput['meta']>
  links: NonNullable<HAppConfigInput['links']>
  search: SearchConfig
  content: NonNullable<HAppConfigInput['content']>
  toc: NonNullable<HAppConfigInput['toc']>
  icons: Record<string, string>
  date: NonNullable<HAppConfigInput['date']>
}
