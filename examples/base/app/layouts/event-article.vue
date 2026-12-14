<script setup lang="ts">
import type { ArticleView } from '@happydesigns/ui/types'
import type { EventOptions } from '~/types/event-options'

const props = defineProps<{ article: ArticleView, eventOptions?: Partial<EventOptions> }>()
const defaults: EventOptions = { backLabel: 'Overview', reportsTitle: 'Reports' }
const appConfig = useAppConfig()
const settings = useLayoutOptions(defaults, () => [appConfig.app.layouts?.eventArticle, props.eventOptions])
</script>

<template>
  <HArticleLayout :article="article" :back="{ label: settings.backLabel, to: '/' }">
    <slot />
    <section v-if="$slots.reports">
      <h2>{{ settings.reportsTitle }}</h2>
      <slot name="reports" />
    </section>
  </HArticleLayout>
</template>
