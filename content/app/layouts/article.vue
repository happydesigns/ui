<script setup lang="ts" generic="C extends PageCollectionName = 'article'">
import type { BreadcrumbItem } from '@nuxt/ui'
import type { ArticleLayoutOptions, ArticleView } from '../../../app/types/article'
import type { PageCollectionName } from '../../../app/types/content'
import { useArticleCollectionOptions } from '../internal/articleCollectionOptions'

const props = defineProps<{
  path?: string
  collection?: C
}>()

const route = useRoute()
const collection = computed(() => props.collection ?? 'article')
const surroundCollection = computed<PageCollectionName>(() => collection.value)

const { data: page } = await usePageContent({
  path: () => props.path,
  collection: () => collection.value,
})

const { layout, surroundQuery } = useArticleCollectionOptions(collection)
const tocEnabled = computed(() => !page.value || !('toc' in page.value) || page.value.toc !== false)

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `${collection.value} ${props.path || route.path} not found`,
    fatal: true,
  })
}

usePageSeo(page)

const article = computed<ArticleView | undefined>(() => {
  const document = page.value
  if (!document)
    return undefined

  return {
    title: document.title,
    description: document.description,
    header: resolvePageHeader(document) ?? undefined,
  }
})
const options = computed<ArticleLayoutOptions>(() => ({
  showHeader: layout.value.showHeader,
  showToc: layout.value.showToc && tocEnabled.value,
}))

const breadcrumbsBase = computed(() => layout.value.breadcrumbs as BreadcrumbItem[])

const currentBreadcrumb = computed<BreadcrumbItem>(() => ({
  label: page.value?.title,
  to: page.value?.path,
}))

const backLink = computed(() => {
  const backButton = layout.value.backButton
  if (backButton === false)
    return null

  const lastBreadcrumb = breadcrumbsBase.value.at(-1)

  if (!lastBreadcrumb && !backButton)
    return null

  return { ...lastBreadcrumb, ...backButton }
})
</script>

<template>
  <HArticleLayout v-if="page && article" :article="article" :options="options">
    <template #metadata>
      <HBreadcrumbs :items="breadcrumbsBase" :current="currentBreadcrumb" />
      <HArticleHeadlineMeta :page="page" :collection="collection" />
    </template>

    <template #header>
      <HArticleHeaderBody :page="page" :collection="collection">
        <slot name="header" />
      </HArticleHeaderBody>
    </template>

    <slot />

    <template #actions>
      <div v-if="layout.backButton !== false || layout.copyButton !== false" class="all:flex items-center justify-between mt-12">
        <HBackButton v-if="backLink" v-bind="backLink" />
        <div class="all:flex justify-end items-center gap-1.5 ml-auto">
          <HCopyButton v-if="layout.copyButton !== false" v-bind="layout.copyButton" />
        </div>
      </div>
    </template>

    <template #footer>
      <HSeparator
        v-if="layout.separator !== false"
        :stem="page.stem"
        :extension="page.extension"
        v-bind="layout.separator"
      />
      <HSurround
        v-if="layout.surround !== false"
        :collection="surroundCollection"
        v-bind="layout.surround"
        :query="surroundQuery"
      />
    </template>

    <template #toc>
      <HToc :links="page.body?.toc?.links" :title="page.body?.toc?.title" />
    </template>
  </HArticleLayout>
</template>
