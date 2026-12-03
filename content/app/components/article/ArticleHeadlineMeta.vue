<script setup lang="ts">
import type { PageCollectionName } from '../../../../app/types/content'
import { useArticleCollectionOptions } from '../../internal/articleCollectionOptions'

interface HeadlineMetaPage {
  path?: string
  category?: string
  date?: string
  dateEnd?: string
  location?: {
    name?: string
    url?: string
  }
}

const props = defineProps<{
  page?: HeadlineMetaPage
  collection?: PageCollectionName
}>()

const { layout } = useArticleCollectionOptions(() => props.collection || 'article')

const showCategory = computed(() => layout.value.showCategory && Boolean(props.page?.category))
const showDates = computed(() => layout.value.showDates && Boolean(props.page?.date))
const showLocation = computed(() => layout.value.showLocation && Boolean(props.page?.location?.name))
</script>

<template>
  <div class="all:flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
    <HCategory v-if="showCategory" :category="page?.category" />

    <span v-if="showCategory && showDates" class="all:hidden sm:inline opacity-50">&middot;</span>
    <HDates v-if="showDates" :date="page?.date" :date-end="page?.dateEnd" />

    <span v-if="(showCategory || showDates) && showLocation" class="all:hidden sm:inline opacity-50">&middot;</span>
    <HLocation v-if="showLocation" :location="page?.location" />
  </div>
</template>
