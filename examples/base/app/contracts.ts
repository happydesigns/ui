import type { ArticleView, PageCollectionName, QueryConfig } from '@happydesigns/ui/types'
import type { HSiteSearch } from '#components'

const runtimeName: PageCollectionName = 'pages'
type Operator = NonNullable<QueryConfig['where']>[number]['operator']
const range: Operator = 'NOT BETWEEN'
resolvePageHeader({ path: '/partial' })
// @ts-expect-error Collection identifiers must be strings.
const invalidName: PageCollectionName = 2
// @ts-expect-error No arbitrary SQL operators in a base-only app.
const invalidOperator: Operator = 'UNKNOWN'
// @ts-expect-error Missing alternative text.
const invalidImage: ArticleView['image'] = { src: '/test.png' }
// @ts-expect-error Missing target ID even without Nuxt Content's TocLink declaration.
const invalidContents: ArticleView['contents'] = [{ text: 'Section', depth: 2 }]
// @ts-expect-error A navigation item needs a path to match its search files.
const invalidNavigation: InstanceType<typeof HSiteSearch>['$props']['navigation'] = [{ title: 'Unlinked' }]
void [range, invalidName, runtimeName, invalidOperator, invalidImage, invalidContents, invalidNavigation]
