import type { BadgeProps } from '@nuxt/ui'
import type { MaybeRefOrGetter } from 'vue'
import type { ArticleCollectionOptions, HAppConfigInput } from '../../../app/types/config'
import { computed, toValue } from 'vue'
import { resolveArticleQuery } from '../utils/resolveArticleQuery'

export function useArticleCollectionOptions(collection: MaybeRefOrGetter<string>) {
  const appConfig = useAppConfig()
  const { config: legacy } = useVariant(collection)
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
  const order = computed(() => configured.value?.query?.order ?? legacyQuery.value?.order)
  const where = computed(() => configured.value?.query?.where ?? legacyQuery.value?.where?.filter(filter => filter.field !== 'published') ?? [])
  const user = computed(() => legacy.value.user)

  return { list, categories, order, where, user }
}

export function resolveCategoryBadge(categories: NonNullable<ArticleCollectionOptions['categories']>, key: string): BadgeProps {
  const configured = key && Object.hasOwn(categories, key) ? categories[key] : undefined
  return (configured as BadgeProps | undefined) ?? { label: key, color: 'primary' }
}
