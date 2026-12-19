<script setup lang="ts">
const route = useRoute()

if (!LOCALES.includes(route.params.locale as Locale)) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Page not found',
    })
}

// Legal pages come from Supabase (`legal_documents`, task EB10) via the cached
// server route, not from `web/content`.
const { data: page, error } = await useFetch(
    `/api/legal/${route.params.locale}/${route.params.slug}`,
    { key: `legal-${route.params.locale}-${route.params.slug}` },
)

if (error.value || !page.value) {
    throw createError({
        statusCode: error.value?.statusCode ?? 404,
        statusMessage: error.value?.statusCode === 404 || !error.value ? 'Page not found' : 'Legal source unavailable',
    })
}

useHead({ title: () => page.value?.title })
</script>

<template>
    <div v-if="page" class="bg-white grow py-24">
        <UContainer class="prose mx-auto text-xl">
            <MDC :value="page.body_md" />
        </UContainer>
    </div>
</template>
