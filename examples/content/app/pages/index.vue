<script setup lang="ts">
import type { ContentLink, PageCollectionName } from '@happydesigns/ui/types'
import type { VariantConfigOf } from '#nuxt-variants'

const fragmentCollection: PageCollectionName = 'fragment'
const links: ContentLink[] = [{ label: 'Typed content link', to: '/' }]
type FixtureConfig = ReturnType<typeof useAppConfig>['fixture']
const fixtureLabel: FixtureConfig['label'] = 'Typed consumer config'
type ContentVariantConfig = VariantConfigOf<'content'>
const ownerSettingsLabel: NonNullable<ContentVariantConfig['ownerSettings']>['label'] = 'Typed app-config-only variant value'
const { footerLinks } = useFooterLinks()
const { config: inherited } = useVariant(ref<'article' | 'workshop'>('workshop'))
const consumerCategory = useCategoryBadge('Club', 'article')
const typedCategory = useCategoryBadge('Open', 'article')
void fixtureLabel
void ownerSettingsLabel
</script>

<template>
  <div>
    <HSiteHeader :items="[{ label: 'Home', to: '/' }]">
      <template #title>
        Packed consumer
      </template>
    </HSiteHeader>
    <h1>Packed consumer fixture</h1>
    <p data-test="consumer-badge">
      {{ consumerCategory?.label }}
    </p>
    <p data-test="typed-badge">
      {{ typedCategory.label }}
    </p>
    <HLinks :links="links" />
    <p data-test="workshop">
      {{ inherited.list?.labelAll }} · {{ inherited.list?.itemsPerPage }}
    </p>
    <HSurround collection="article" :query="inherited.query" />
    <section data-test="actions">
      <HSeparator :buttons="[{ label: 'Open', to: '/packed' }, { label: 'Read', to: '/supplied' }]" separator="or" />
    </section>
    <section data-test="github">
      <HSeparator
        stem="guide" extension="yaml" :buttons="[
          { action: 'github-edit', label: 'Edit' },
          { action: 'report-github-issue', label: 'Report' },
        ]"
      />
    </section>
    <section data-test="unavailable">
      <HSeparator :buttons="[{ action: 'github-edit', label: 'Edit' }]" />
    </section>
    <footer data-test="footer">
      <HFooterColumns :columns="footerLinks" :lg-cols="2">
        <template #right>
          <HSnippet :collection="fragmentCollection" path="/snippets/packed" />
        </template>
      </HFooterColumns>
    </footer>
    <UContentSearchButton label="Search articles" />
    <HContentSearch />
  </div>
</template>
