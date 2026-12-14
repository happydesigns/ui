<script setup lang="ts">
import type { ArticleLayoutProps } from '@happydesigns/ui/types'

if (Object.hasOwn(useAppConfig(), 'variants'))
  throw new Error('The base layer registered Content variant defaults.')

const articleProps = {
  article: {
    title: 'Base layer consumer',
    contents: [{ id: 'packed-section', depth: 2, text: 'Packed section' }],
  },
  section: { label: 'Articles', to: '/' },
  back: { label: 'Back to privacy', to: '/privacy' },
  navigation: { next: { label: 'Next packed article', to: '/contact' } },
  options: {
    footerLinks: [{ label: 'Packed source link', to: '/contact#source' }],
  },
} satisfies ArticleLayoutProps
</script>

<template>
  <HBlogArticleLayout v-bind="articleProps" :details="{ category: 'News', authors: [{ name: 'Fixture author' }] }">
    <h2 id="packed-section">
      Body from the consuming app
    </h2>
  </HBlogArticleLayout>
</template>
