<template>
  <UApp>
    <HSiteHeader title="Example site" :items="[{ label: 'Events', to: '/event' }]">
      <template #right>
        <UContentSearchButton label="Search pages" />
      </template>
      <template #body-after>
        <UButton to="/status" label="Service updates" />
      </template>
    </HSiteHeader>
    <NuxtPage />
    <HFooterColumns :columns="[{ label: 'Site', children: [{ label: 'Service status', to: '/status' }] }]" />
    <HSiteSearch
      :navigation="[{ path: '/event', title: 'Open workshop' }]"
      :files="[{ id: '/event', title: 'Open workshop', titles: [], content: 'Event dates', level: 1 }]"
    />
  </UApp>
</template>
