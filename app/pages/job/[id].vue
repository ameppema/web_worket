<script setup lang="ts">
// Shared offer (task EW1): summary plus one button to the visitor's store.
const route = useRoute()
const { locale } = useSiteLocale()
const t = useT()

const id = String(route.params.id)
const { data: job, error } = await useFetch(`/api/job/${encodeURIComponent(id)}`, { key: `job-${id}` })

const available = computed(() => job.value?.status === 'available')

const heading = computed(() => {
    if (available.value) return job.value!.title!
    return error.value ? t.value.job.errorTitle : t.value.job.goneTitle
})

const body = computed(() => {
    if (available.value) return job.value!.details
    return error.value ? t.value.job.errorText : t.value.job.goneText
})

const until = computed(() => job.value?.expires_at
    ? new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' })
            .format(new Date(job.value.expires_at))
    : '')

// What WhatsApp and friends show in the link preview. Offers are temporary and
// written by users, so search engines must not index them.
useSeoMeta({
    title: () => `${heading.value} · Worket`,
    description: () => body.value || t.value.job.cta,
    ogTitle: () => available.value && job.value!.city ? `${heading.value} · ${job.value!.city}` : heading.value,
    ogDescription: () => body.value || t.value.job.cta,
    ogSiteName: 'Worket',
    ogType: 'website',
    ogImage: () => job.value?.image,
    ogImageType: 'image/png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    robots: 'noindex, nofollow',
})
</script>

<template>
    <section class="grow flex items-center py-16">
        <UContainer class="max-w-2xl">
            <article class="rounded-3xl bg-white p-8 sm:p-10 shadow-sm">
                <p v-if="available" class="text-sm font-medium text-worket-red">
                    {{ t.job.eyebrow }}<template v-if="job?.city"> · {{ job.city }}</template>
                </p>
                <h1 class="mt-2 font-display text-3xl sm:text-4xl font-bold text-worket-black break-words">
                    {{ heading }}
                </h1>
                <p v-if="body" class="mt-4 text-lg text-worket-black/80 whitespace-pre-line break-words">
                    {{ body }}
                </p>
                <p v-if="available && until" class="mt-4 text-sm text-worket-black/60">
                    {{ t.job.until }} {{ until }}
                </p>

                <!-- Plain link: `/app` is a server route that picks the store -->
                <a
                    href="/app"
                    class="mt-8 flex w-full justify-center rounded-full bg-worket-black px-7 py-4 text-lg font-medium text-white transition-transform hover:scale-[1.02]"
                >{{ t.job.cta }}</a>
                <p v-if="available" class="mt-3 text-center text-sm text-worket-black/60">
                    {{ t.job.note }}
                </p>
            </article>
        </UContainer>
    </section>
</template>
