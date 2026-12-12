<script setup lang="ts">
import type { ActionButton } from '../../types/config'
import { useSeparatorButtonTarget } from '../../internal/useSeparatorButtonTarget'

const props = defineProps<{
  stem?: string
  extension?: string
  buttons?: ActionButton[]
  separator?: string
}>()

const target = useSeparatorButtonTarget(props)
const hasButtons = computed(() => props.buttons?.some(target))
</script>

<template>
  <USeparator v-if="!hasButtons" class="mt-8" />
  <div v-else class="@container all:flex items-center gap-3 mt-8">
    <USeparator class="min-w-4 flex-1" decorative />
    <div class="all:flex min-w-0 flex-col @xl:flex-row flex-wrap justify-center items-center gap-x-2 text-sm text-muted @max-xl:[&>span]:sr-only">
      <HSeparatorButtons :stem="stem" :extension="extension" :buttons="buttons" :separator="separator" />
    </div>
    <USeparator class="min-w-4 flex-1" decorative />
  </div>
</template>
