export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const LOCALE_LABELS: Record<Locale, string> = {
    es: 'ES',
    en: 'EN',
}

/** The current locale, taken from the `/es` or `/en` URL prefix (@nuxtjs/i18n). */
export const useSiteLocale = () => {
    const { locale: current } = useI18n()
    const locale = computed(() => current.value as Locale)

    return { locale, locales: LOCALES }
}
