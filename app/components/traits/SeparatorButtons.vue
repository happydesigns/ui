<script setup lang="ts">
import type { ActionButton } from '../../types/config'
import { useSeparatorButtonTarget } from '../../internal/useSeparatorButtonTarget'

const props = withDefaults(defineProps<{
  stem?: string
  extension?: string
  buttons?: ActionButton[]
  separator?: string
}>(), {
  buttons: () => [],
})

const target = useSeparatorButtonTarget(props)
const buttons = computed(() =>
  props.buttons.flatMap((btn) => {
    const { action: _action, ...buttonProps } = btn
    const to = target(btn)
    return to ? [{ ...buttonProps, to }] : []
  }),
)
</script>

<template>
  <template v-for="(btn, index) in buttons" :key="index">
    <span v-if="index > 0 && separator">{{ separator }}</span>
    <UButton
      variant="link"
      color="neutral"
      :ui="{ leadingIcon: 'size-4', base: 'max-w-full', label: 'text-center whitespace-normal wrap-anywhere' }"
      v-bind="btn"
    />
  </template>
</template>
