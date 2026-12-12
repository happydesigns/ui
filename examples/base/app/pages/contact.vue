<template>
  <HBlogArticleLayout
    :article="{ title: 'Contact page', toc: false }"
    :defaults="[{ copyUrl: false }]"
    :options="{ showToc: true, copyUrl: {} }"
  >
    <template #toc>
      <nav aria-label="Custom contents">
        <a href="#source">Source</a>
      </nav>
    </template>
    <p id="source">
      Contact page source
    </p>
  </HBlogArticleLayout>
</template>
