<script setup lang="ts">
const collection = useAppConfig().app.articleCollections?.page
</script>

<template>
  <UApp>
    {{ collection?.list?.labelAll }}
    <HCopyButton label="Copy URL" />
  </UApp>
</template>
