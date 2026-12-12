<script setup lang="ts">
definePageMeta({ layout: false })
</script>

<template>
  <NuxtLayout
    name="event-article"
    :article="{ title: 'Packed event' }"
    :event-options="{ backLabel: 'Back to this event' }"
  >
    <template #reports>
      <p>Report from the consumer</p>
    </template>
  </NuxtLayout>
</template>
