<script setup lang="ts">
const { data: override } = await useArticleList({
  collection: 'article',
  sort: { field: 'date', direction: 'ASC' },
  itemsPerPage: 1,
})
</script>

<template>
  <div>
    <h1>Articles</h1>
    <HArticleList collection="article" />
    <p data-test="explicit-list-sort">
      {{ override.articles[0]?.title }}
    </p>
  </div>
</template>
