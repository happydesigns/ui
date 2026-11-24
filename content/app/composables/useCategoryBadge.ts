import type { MaybeRefOrGetter } from 'vue'
import { computed, toValue } from 'vue'
import { resolveCategoryBadge, useArticleCollectionOptions } from '../internal/articleCollectionOptions'

/**
 * Resolves a category badge reactively using the selected collection's options.
 *
 * @param category - The reactive category string to resolve.
 * @param collection - The collection to resolve categories for. Defaults to 'article'.
 * @returns A computed property containing the resolved badge configuration.
 */
export function useCategoryBadge(
  category: MaybeRefOrGetter<string | undefined | null>,
  collection: MaybeRefOrGetter<string> = 'article',
) {
  const { categories } = useArticleCollectionOptions(collection)
  return computed(() => resolveCategoryBadge(categories.value, toValue(category) || ''))
}
