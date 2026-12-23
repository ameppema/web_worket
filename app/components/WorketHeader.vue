<script setup lang="ts">
const { locale, locales } = useSiteLocale()
const { navLinks, legalLinks } = useSiteLinks()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const t = useT()
</script>

<template>
    <header class="bg-worket-cream/80 backdrop-blur py-4 md:py-5 sticky top-0 z-50 border-b border-worket-black/5">
        <UContainer class="flex justify-between items-center gap-4 px-6">
            <NuxtLink :to="localePath('/')" class="shrink-0">
                <WorketLogo class="h-8 md:h-9 text-worket-black" />
            </NuxtLink>

            <!-- desktop section nav -->
            <nav class="hidden lg:flex items-center gap-8">
                <NuxtLink
                    v-for="link in navLinks"
                    :key="link.to"
                    :to="link.to"
                    class="text-worket-black/70 font-medium hover:text-worket-red transition-colors"
                >
                    {{ link.label }}
                </NuxtLink>
            </nav>

            <div class="flex items-center gap-2">
                <div class="flex items-center text-sm font-semibold md:mr-3">
                    <template v-for="(code, i) in locales" :key="code">
                        <NuxtLink
                            :to="switchLocalePath(code)"
                            class="transition-colors"
                            :class="code === locale ? 'text-worket-red' : 'text-worket-black/40 hover:text-worket-black'"
                        >
                            {{ LOCALE_LABELS[code] }}
                        </NuxtLink>
                        <span v-if="i < locales.length - 1" class="mx-1.5 text-worket-black/20">/</span>
                    </template>
                </div>

                <span class="hidden md:inline-flex">
                    <AppStoreButton store="any" :label="t.nav.download" size="md" />
                </span>

                <WorketModal>
                    <UButton
                        class="lg:hidden"
                        variant="ghost"
                        color="neutral"
                        :ui="{ leadingIcon: 'size-8' }"
                        icon="lucide:menu"
                    />
                    <template #body>
                        <div class="flex flex-col text-center gap-2">
                            <NuxtLink
                                v-for="link in navLinks"
                                :key="link.to"
                                :to="link.to"
                                class="p-3 rounded-full font-bold text-worket-black"
                            >
                                {{ link.label }}
                            </NuxtLink>
                            <div class="my-2 border-t border-worket-black/10" />
                            <NuxtLink
                                v-for="link in legalLinks"
                                :key="link.to"
                                :to="link.to"
                                class="p-3 rounded-full text-worket-black/70"
                            >
                                {{ link.label }}
                            </NuxtLink>
                        </div>
                    </template>
                </WorketModal>
            </div>
        </UContainer>
    </header>
</template>
