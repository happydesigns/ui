import type { contentImageSchema } from '@happydesigns/ui/schemas'
import type { ArticleView, CollectionName, PageCollectionName, QueryConfig } from '@happydesigns/ui/types'
import type { Collections, PageCollectionItemBase, PageCollections, SQLOperator } from '@nuxt/content'
import type { ContentSearchProps, ContentTocLink } from '@nuxt/ui'
import type { output } from 'zod'
import type { HSiteSearch } from '#components'

type Assert<T extends true> = T
type Same<A, B> = [A, B] extends [B, A] ? true : false
export type Contracts = [
  Assert<Same<NonNullable<QueryConfig['where']>[number]['operator'], SQLOperator>>,
  Assert<Same<NonNullable<ArticleView['image']>, output<typeof contentImageSchema>>>,
  Assert<Same<NonNullable<ArticleView['contents']>, ContentTocLink[]>>,
  Assert<Same<InstanceType<typeof HSiteSearch>['$props']['navigation'], ContentSearchProps['navigation']>>,
  Assert<Same<Extract<CollectionName, keyof Collections>, keyof Collections>>,
  Assert<Same<Extract<PageCollectionName, keyof Collections>, keyof PageCollections>>,
  Assert<Same<Extract<CollectionName, 'catalog'>, 'catalog'>>,
  Assert<Same<Extract<PageCollectionName, 'catalog'>, never>>,
  Assert<Same<Extract<PageCollectionName, 'fragment'>, 'fragment'>>,
]

declare const page: Partial<PageCollectionItemBase>
resolvePageHeader(page)
