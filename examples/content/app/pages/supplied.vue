<script setup lang="ts">
definePageMeta({ variant: 'content' })

const { data: page } = await usePageContent({
  collection: 'sitePage',
  path: '/packed',
})
</script>

<template>
  <HContentPage
    :page="page"
    collection="sitePage"
    path="/does-not-exist"
  />
</template>
