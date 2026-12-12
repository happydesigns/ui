import type { QueryConfig } from '../../../app/types/config'

// Inherited app config can widen the direction to a string and make fields optional.
export interface VariantArticleQuery extends Omit<QueryConfig, 'order'> {
  order?: { field?: string, direction?: string } | false
}

/** An inherited config can contain a partial sort. Only send complete orders to Nuxt Content. */
export function resolveArticleQuery(query?: VariantArticleQuery): QueryConfig | undefined {
  if (!query)
    return undefined

  const { order } = query
  if (!order)
    return { ...query, order }

  const { field, direction } = order
  return {
    ...query,
    order: typeof field === 'string' && field.trim() && (direction === 'ASC' || direction === 'DESC')
      ? { field, direction }
      : undefined,
  }
}
