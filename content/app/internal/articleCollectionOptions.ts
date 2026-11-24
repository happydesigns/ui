import type { BadgeProps } from '@nuxt/ui'
import type { MaybeRefOrGetter } from 'vue'
import type { ArticleCollectionOptions, HAppConfigInput } from '../../../app/types/config'
import { computed, toValue } from 'vue'
import { contentVariantDefaults } from '../../variant-defaults'
import { resolveArticleQuery } from '../utils/resolveArticleQuery'

export function useArticleCollectionOptions(collection: MaybeRefOrGetter<string>) {
  const appConfig = useAppConfig()
  const { config: legacy, features } = useVariant(collection)
  const configured = computed(() => {
    const collections = appConfig.app.articleCollections as HAppConfigInput['articleCollections']
    return collections?.[toValue(collection)]
  })

  const list = computed(() => ({ ...legacy.value.list, ...configured.value?.list }))
  // Config Variants widens nested UI slots. Pass their stored values through to Nuxt UI.
  const categories = computed(() => ({
    ...legacy.value.categories as ArticleCollectionOptions['categories'],
    ...configured.value?.categories,
  }))
  const legacyQuery = computed(() => resolveArticleQuery(legacy.value.query))
  const surroundQuery = computed(() => {
    const configuredQuery = configured.value?.query
    return configuredQuery ? { ...legacyQuery.value, ...configuredQuery } : legacyQuery.value
  })
  const order = computed(() => configured.value?.query?.order ?? legacyQuery.value?.order)
  const where = computed(() => configured.value?.query?.where ?? legacyQuery.value?.where?.filter(filter => filter.field !== 'published') ?? [])
  const user = computed(() => legacy.value.user)

  const layout = computed(() => {
    const options = configured.value?.layout
    const active = features.value
    const defaults = contentVariantDefaults
    return {
      showHeader: options?.showHeader ?? active.has('header'),
      showToc: options?.showToc ?? active.has('toc'),
      showAuthors: options?.showAuthors ?? active.has('authors'),
      showLinks: options?.showLinks ?? active.has('links'),
      showCategory: options?.showCategory ?? active.has('category'),
      showDates: options?.showDates ?? active.has('dates'),
      showLocation: options?.showLocation ?? active.has('location'),
      breadcrumbs: options?.breadcrumbs ?? legacy.value.breadcrumbs ?? [],
      backButton: resolveLayoutControl(options?.backButton, active.has('backButton'), legacy.value.backButton, defaults.backButton.config.backButton),
      copyButton: resolveLayoutControl(options?.copyButton, active.has('copyButton'), legacy.value.copyButton, defaults.copyButton.config.copyButton),
      separator: resolveLayoutControl(options?.separator, active.has('separator'), legacy.value.separator, defaults.separator.config.separator),
      surround: resolveLayoutControl(options?.surround, active.has('surround'), legacy.value.surround, defaults.surround.config.surround),
    }
  })

  return { list, categories, order, where, user, layout, surroundQuery }
}

function resolveLayoutControl<T extends object>(
  options: T | false | undefined,
  legacyEnabled: boolean,
  legacy: Partial<NoInfer<T>> | undefined,
  defaults: Partial<NoInfer<T>>,
): Partial<T> | false | undefined {
  if (options === undefined)
    return legacyEnabled ? legacy : false

  return options === false ? false : { ...defaults, ...legacy, ...options }
}

export function resolveCategoryBadge(categories: NonNullable<ArticleCollectionOptions['categories']>, key: string): BadgeProps {
  const configured = key && Object.hasOwn(categories, key) ? categories[key] : undefined
  return (configured as BadgeProps | undefined) ?? { label: key, color: 'primary' }
}
