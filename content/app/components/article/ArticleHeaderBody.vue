<script setup lang="ts">
import type { ContentLink, PageCollectionName } from '../../../../app/types/content'
import { useArticleCollectionOptions } from '../../internal/articleCollectionOptions'

interface HeaderBodyPage {
  path?: string
  authors?: string[]
  links?: ContentLink[]
}

const props = defineProps<{
  page?: HeaderBodyPage
  collection?: PageCollectionName
}>()

const { layout } = useArticleCollectionOptions(() => props.collection || 'article')
</script>

<template>
  <div class="mt-4 all:flex flex-wrap items-center gap-3">
    <HAuthors v-if="layout.showAuthors" :authors="page?.authors" />
    <HLinks v-if="layout.showLinks && page?.links?.length" :links="page.links" />
    <slot />
  </div>
</template>
