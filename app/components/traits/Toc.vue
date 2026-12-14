<script setup lang="ts">
import type { ArticleTocLink } from '../../types/article'

defineProps<{
  links?: ArticleTocLink[]
  title?: string
}>()

const appConfig = useAppConfig()
</script>

<template>
  <UContentToc
    v-if="links?.length"
    :links="links"
    :title="title || appConfig.app.toc?.title"
  />
</template>
