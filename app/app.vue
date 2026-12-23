<script setup lang="ts">
// `<html lang>`, canonical and hreflang tags for the current locale.
const localeHead = useLocaleHead()

useHead(() => ({
  title: 'Worket',
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link,
  meta: localeHead.value.meta,
}))

const { dimensions } = useDimensions()

onMounted(() => {
  if (import.meta.client) {
    dimensions.value.width = window.innerWidth
    dimensions.value.height = window.innerHeight

    window.addEventListener('resize', () => {
        dimensions.value.width = window.innerWidth
        dimensions.value.height = window.innerHeight
    })
  }
})
</script>

<template>
  <UApp>
    <div class="bg-worket-cream min-h-[100svh] flex flex-col overflow-x-clip">
      <WorketHeader />
      <main class="grow flex flex-col">
        <NuxtPage />
      </main>
      <WorketFooter />
    </div>
  </UApp>
</template>