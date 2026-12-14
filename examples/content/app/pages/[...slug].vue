<script setup lang="ts">
definePageMeta({
  variant: 'content',
  validate: isContentPageRoute,
})
</script>

<template>
  <HContentPage collection="sitePage" />
</template>
