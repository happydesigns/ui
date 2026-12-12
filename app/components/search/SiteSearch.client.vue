<script setup lang="ts">
import type { CommandPaletteGroup, ContentSearchProps } from '@nuxt/ui'

// Nuxt UI imports its navigation type from the optional Nuxt Content package.
interface SearchNavigationItem {
  title: string
  path: string
  stem?: string
  page?: false
  children?: SearchNavigationItem[]
  [key: string]: unknown
}

const props = defineProps<Pick<ContentSearchProps, 'files' | 'loading' | 'groups'> & {
  navigation?: SearchNavigationItem[]
}>()
const appConfig = useAppConfig()
const search = computed(() => appConfig.app.search)
const searchTerm = ref('')
const groups = computed<CommandPaletteGroup[]>(() => [
  ...props.groups ?? [],
  ...search.value.groups ?? [],
])
</script>

<template>
  <UContentSearch
    v-model:search-term="searchTerm"
    :title="search.title"
    :description="search.description"
    :placeholder="search.placeholder"
    :links="search.links"
    :groups="groups"
    :files="props.files"
    :navigation="props.navigation"
    :loading="props.loading"
    :fuse="{ resultLimit: search.resultLimit }"
  />
</template>
