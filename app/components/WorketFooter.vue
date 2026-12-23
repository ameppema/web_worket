<script setup lang="ts">
const { navLinks, legalLinks } = useSiteLinks()
const t = useT()
</script>

<template>
    <footer class="bg-worket-black text-white dark">
        <UContainer class="py-14">
            <div class="flex flex-col gap-10 md:flex-row md:justify-between">
                <!-- brand -->
                <div class="max-w-xs">
                    <WorketLogo class="h-9 text-white" solid />
                    <p class="mt-4 text-white/60">{{ t.footer.tagline }}</p>
                    <div class="mt-6 flex flex-wrap gap-3">
                        <AppStoreButton label="App Store" size="md" tone="light" class="w-48 justify-center" />
                        <AppStoreButton store="google" label="Google Play" size="md" tone="light" class="w-48 justify-center" />
                    </div>
                </div>

                <!-- link columns -->
                <div class="flex flex-col gap-10 sm:flex-row sm:gap-20">
                    <div>
                        <h3 class="font-display font-semibold text-white">Worket</h3>
                        <ul class="mt-4 space-y-2.5">
                            <li v-for="link in navLinks" :key="link.to">
                                <NuxtLink :to="link.to" class="text-white/60 hover:text-white transition-colors">
                                    {{ link.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="font-display font-semibold text-white">Legal</h3>
                        <ul class="mt-4 space-y-2.5">
                            <li v-for="link in legalLinks" :key="link.to">
                                <NuxtLink :to="link.to" class="text-white/60 hover:text-white transition-colors">
                                    {{ link.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="mt-12 border-t border-white/10 pt-6 text-sm text-white/40">
                © {{ new Date().getFullYear() }} Worket. {{ t.footer.rights }}
            </div>
        </UContainer>
    </footer>
</template>
